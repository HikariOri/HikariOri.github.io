---
id: ch-rk-relightable-3dgs
title: "Relightable 3D Gaussians（论文精读）"
tags: ["arxiv-2023"]
---

# Relightable 3D Gaussians（论文精读）

## 一句话总结

作者 [@gao2024relightable] 想把原始 3D Gaussian Splatting [@kerbl2023gaussians] 从只能复现训练光照下外观的显式辐射场，扩展成一套可以做 PBR、阴影和重光照的点云图形管线。其核心是**在每个 Gaussian 上增加 normal、BRDF、间接光和 visibility，并在 Gaussian 级别执行 PBR，再用点云 BVH Ray Tracing 预计算遮挡关系**。

## 为什么阅读

- 我想理解 3DGS 如何从 Novel View Synthesis 扩展到材质分解、PBR 和真实重光照（PBR 理论基础见 @ref(ch-rk-pbr-overview, text="Physically Based Rendering") 与 @ref(physically-based-rendering::sec-texel-post, text="基于物理的渲染（PBR）")）。
- 我正在关注 UE 中的 3D Gaussian 点云渲染，这篇论文的 Point-based Ray Tracing 和 BVH Visibility 对工程实现很有参考价值（BVH 基础见 @ref(games101-ray-tracing::sec-texel-post, text="GAMES101：光线追踪")）。
- 论文试图把显式点云表示的易编辑性和 Inverse Rendering 的材质/光照分解结合起来，正好对应「3DGS 资产能否进入传统图形管线」这个问题。

## 论文要解决的问题

### 背景

3D Gaussian Splatting [@kerbl2023gaussians] 使用大量显式的 3D Gaussian primitive 表示场景（多维高斯分布基础参见 @ref(math-probability::sec-prob-multivariate, text="多维随机变量与多元正态分布")，四元数旋转参见 @ref(quaternions-and-3d-rotation::sec-texel-post, text="四元数与三维旋转")），能够高速完成高质量 Novel View Synthesis。

但原始 3DGS 中的颜色通常是通过 SH 等方式直接拟合出来的，训练时的材质、光照、阴影被混在一起。因此它更像一种外观缓存：

- 可以快速重建训练光照下的视角变化；
- 不容易换灯光；
- 不容易得到真实阴影；
- 不容易进行材质编辑；
- 也不容易在组合新场景后重新计算遮挡关系。

传统 Inverse Rendering / Relighting 方法多基于 NeRF、SDF 或 Mesh。它们可以估计 BRDF 和光照，但隐式表示编辑困难，Mesh 提取也可能带来额外误差。

### 核心问题

如何仅从多视角图像中重建一个可重光照的 3D Gaussian 点云，让每个 Gaussian 不只是带颜色，而是带：

- 几何信息：Normal；
- 材质信息：Albedo、Roughness；
- 光照信息：Per-Gaussian Indirect Light 与全局 Environment Map；
- 可见性信息：用于阴影和遮挡的 Visibility。

最终目标是让 3DGS 不只会「看起来像训练图像」，还可以在新环境光、新物体组合和新视角下进行 PBR 渲染。

### 现有方法的不足

- 原始 3DGS 的颜色是外观拟合结果，不显式分解材质和光照，因此无法真实 Relighting。
- 直接在点云上估计 Normal 很困难，因为 Gaussian 点云稀疏且是软表示，点中心不一定严格落在物体表面。
- 基于隐式场的 Inverse Rendering 常依赖全局 MLP 或 Incident Light Field，在百万级 Gaussian 上每轮优化都查询光照场会很重。
- 点云没有天然的三角面片交点，传统 Mesh Ray Tracing 不能直接套用到半透明 3D Gaussian。
- Direct Light、Indirect Light、Albedo 之间存在强歧义，如果没有 Visibility 和正则约束，材质/光照分解容易不稳定。

## 核心贡献

1. 提出 **Relightable 3D Gaussians** [@gao2024relightable]，在每个 3D Gaussian 上增加 Normal、BRDF 参数和 Incident Light 表示，用 Gaussian 级 PBR + Alpha Blending 进行可微渲染（概念整理见 @ref(ch-rk-gaussian-pbr, text="Gaussian PBR")）。
2. 提出基于 **Bounding Volume Hierarchy** 的 Point-based Ray Tracing，用于对 3D Gaussian 点云进行 Visibility 预计算，从而在 Relighting 中产生更可信的阴影和遮挡。
3. 展示一条完全基于离散点表示的图形管线，可以从多视角图像重建材质与光照，并支持 Relighting、Editing、Ray Tracing 和多物体组合。

## 方法概述

### 整体思路

论文将训练和渲染管线分为两个阶段：

- **Geometry Stage**：先按照 3DGS 优化点云几何与外观，同时为每个 Gaussian 学习 Normal，并通过深度、法线、Mask 和深度不确定性约束提升几何质量。
- **Material and Lighting Stage**：固定几何，使用预计算 Visibility，在每个 Gaussian 上优化 Albedo、Roughness、Indirect Light 和全局 Environment Map（数值优化基础参见 @ref(math-optimization::ch-opt-numerical, text="数值优化算法")）。

整体上类似：

```mermaid
flowchart TD
    A[多视角图像] --> B[Vanilla 3DGS 优化]
    B --> C[增加并优化 Gaussian Normal]
    C --> D[构建 Gaussian BVH]
    D --> E[预计算 Per-Gaussian Visibility]
    E --> F[优化 BRDF 和 Lighting]
    F --> G[Gaussian 级 PBR]
    G --> H[Alpha Blending 得到 PBR Image]
    H --> I[Novel View Synthesis 和 Relighting]
```

关键设计选择是：PBR 不在每个像素或隐式表面交点上做，而是在 Gaussian primitive 上做。

这样可以避免每轮优化都对全局 Incident Light Field 做大量查询，同时保留 3DGS 的显式可编辑性。

### 输入

- 多视角 RGB 图像。
- 相机参数。
- 可选 Object Mask。
- 初始 3DGS 点云优化所需的数据。
- 训练时固定光照下的观测图像。

### 处理流程

1. **初始化并增强几何**：以 Vanilla 3DGS 表示场景，每个 Gaussian 从 $\left\{\boldsymbol{\mu}, \boldsymbol{q}, \boldsymbol{s}, o, \boldsymbol{c}\right\}$ 扩展出 Normal $\boldsymbol{n}$。
2. **优化 Normal**：渲染 Depth Map 和 Normal Map，用 Depth 推导 Pseudo Normal，并让渲染 Normal 与 Pseudo Normal 保持一致。
3. **改进点云几何分布**：使用 Normal Gradient-based Densification，让薄结构和细节区域产生更多 Gaussian；使用 Depth Uncertainty Loss 让 Gaussian 更贴近真实表面。
4. **构建 BVH 并预计算 Visibility**：对 Gaussian Bounding Box 构建 Binary Radix Tree / BVH，通过点云 Ray Tracing 估计每个 Gaussian 在半球方向上的遮挡。
5. **优化材质和光照**：固定几何，给每个 Gaussian 优化 Albedo $\boldsymbol{b}$、Roughness $r$、3 阶 SH 表示的 Indirect Light $\boldsymbol{l}$，并优化全局 16×32 Environment Map $\boldsymbol{l}_{\mathrm{env}}$。
6. **Gaussian 级 PBR 与 Splatting**：对每个 Gaussian 在半球上采样 64 条 Incident Direction，用 Rendering Equation 求 PBR Color $\boldsymbol{c}'$，再走 3DGS 的 Rasterization 和 Alpha Blending 得到最终图像。

### 输出

- 一个可重光照的 3D Gaussian 点云。
- Normal Map、Depth Map、Ambient Occlusion / Visibility Map。
- Albedo、Roughness、Global Environment Map、Indirect Lighting。
- 新视角 PBR 渲染结果。
- 新环境光下的 Relighting 结果。
- 多物体组合后的真实阴影效果。

## 关键内容 {#sec-rk-r3dg-methods}

### 1. Relightable 3D Gaussian 的参数化

**内容：**

原始 3DGS 中第 $i$ 个 Gaussian 主要由以下参数表示：

$$
P_i = \left\{\boldsymbol{\mu}_i, \boldsymbol{q}_i, \boldsymbol{s}_i, o_i, \boldsymbol{c}_i\right\}
$$

论文将其扩展为：

$$
P_i = \left\{\boldsymbol{\mu}_i, \boldsymbol{q}_i, \boldsymbol{s}_i, o_i, \boldsymbol{c}_i, \boldsymbol{n}_i, \boldsymbol{b}_i, r_i, \boldsymbol{l}_i\right\}
$$ {#eq-rk-r3dg-param}

其中 $\boldsymbol{n}_i$ 是 Normal，$\boldsymbol{b}_i$ 是 Albedo，$r_i$ 是 Roughness，$\boldsymbol{l}_i$ 是 Per-Gaussian Indirect Light。此外，场景还包含一个全局 Environment Map $\boldsymbol{l}_{\mathrm{env}}$，用于表示 Direct Light。

**我的理解：**

这一步是全文最重要的抽象。

作者没有把 3DGS 转成 Mesh，也没有把光照藏进一个 MLP，而是把材质和局部光照直接作为 Gaussian 的属性。

这让 Gaussian 更像传统图形管线里的可渲染 Primitive，也让编辑、复制和组合物体变得更自然。

**出处：** 第 5–8 页 / Section 3.2–3.3 / Figure 2 / Equation 7–10

### 2. Geometry Enhancement

**内容：**

作者为每个 Gaussian 增加一个待优化的 Normal 属性，并通过渲染得到的 Depth Map 推导 Pseudo Normal。

渲染 Normal 和 Pseudo Normal 之间使用一致性损失约束：

$$
\mathcal L_n = \|\mathcal N - \tilde{\mathcal N}\|_2
$$

此外还引入：

- Normal Gradient-based Densification；
- Depth Distribution Constraint；
- Object Mask Constraint。

**我的理解：**

如果 Normal 不准，后面的 BRDF 和 PBR 都会被带偏。

论文没有简单地对 Gaussian 中心做点云法线估计，因为 Gaussian 是软的，中心不一定在表面上。它选择直接把 Normal 当作可优化属性，再用渲染出来的 Depth 推回几何一致性。

这更符合 3DGS 的特点：不强行把它当成传统点云，而是利用可微渲染过程反过来约束几何。

**出处：** 第 5–6 页 / Section 3.2 / Equation 3–6

### 3. Gaussian 级 PBR

**内容：**

论文不在像素级别做 PBR，也不先提取 Mesh 表面，而是先为每个 Gaussian 计算 PBR Color $\boldsymbol{c}'$，再通过 3DGS 的 Rasterization 和 Alpha Blending 合成图像。

对每个 Gaussian，作者在半球上采样 $N_s = 64$ 个入射方向，用数值积分近似 Rendering Equation。

**我的理解：**

这是一个很工程化的取舍。

它牺牲了一些连续表面的精确性，但换来了更直接的 GPU 点云渲染路径。对实时系统来说，这比把 3DGS 先 Mesh 化或再套一个 MLP 光照场更接近可落地方案。

**出处：** 第 7–8 页 / Section 3.3 / Figure 2 / Equation 10

### 4. Light Modeling

**内容：**

作者把 Incident Light 拆成两部分：

- 全局共享的 Direct Light，用 16×32 Environment Map 表示；
- 每个 Gaussian 独立的 Indirect Light，用 3 阶 Spherical Harmonics 表示。

入射光写作：

$$
L_i(\omega_i)=V(\omega_i)\cdot L_{direct}(\omega_i)+L_{indirect}(\omega_i)
$$

其中 $V(\omega_i)$ 是通过 Point-based Ray Tracing 得到的 Visibility。

**我的理解：**

这个拆分是为了解决材质和光照的歧义。

如果所有光照都交给 Per-Gaussian 表示，它会太自由，容易把材质、阴影和间接光混在一起。加入全局 Environment Map 和 Visibility，相当于给 Direct Light 一个更物理的解释。

**出处：** 第 7 页 / Section 3.3 / Equation 9

### 5. Point-based Ray Tracing

**内容：**

作者为 Gaussian Bounding Box 构建 BVH。Ray Traversal 时递归测试 BVH Node，直到叶节点对应某个 Gaussian。

由于 3D Gaussian 是半透明软体，不像三角形那样只有一个明确交点，作者对沿射线的 3D 高斯密度 $\exp\left(-\frac{1}{2}\left(\mathbf{r}_o + t\mathbf{r}_d - \boldsymbol{\mu}\right)^{\mathrm{T}} \boldsymbol{\Sigma}^{-1} \left(\mathbf{r}_o + t\mathbf{r}_d - \boldsymbol{\mu}\right)\right)$ 关于参数 $t$ 求极值，取 Gaussian 对射线贡献最大的点作为等效交点：

$$
\mathbf{r}_x = \mathbf{r}_o + t_j \mathbf{r}_d
$$

$$
t_j = \frac{\left(\boldsymbol{\mu} - \mathbf{r}_o\right)^{\mathrm{T}} \boldsymbol{\Sigma}^{-1} \mathbf{r}_d}{\mathbf{r}_d^{\mathrm{T}} \boldsymbol{\Sigma}^{-1} \mathbf{r}_d}
$$ {#eq-rk-r3dg-ray-t}

然后用该点上的 $\alpha_j$ 近似这个 Gaussian 对射线透射率的影响。

**我的理解：**

这部分是论文最有工程参考价值的地方。

传统 Ray Tracing 依赖 Mesh Intersection，而这里需要处理半透明 Gaussian 的累积遮挡。作者没有追求精确连续积分，而是用贡献峰值点近似，这样可以把问题转化成更接近传统 BVH Traversal 的形式。

**出处：** 第 8–10 页 / Section 4.1 / Figure 3 / Equation 13–15

### 6. Visibility Pre-computation

**内容：**

论文将优化分为两阶段。第一阶段优化带 Normal 的 3DGS 几何；随后通过 Point-based Ray Tracing 预计算每个 Gaussian 在半球方向上的 Visibility；第二阶段固定几何，只优化材质和光照。

由于目标是静态场景，Visibility 可以提前计算并写入后续 PBR 渲染过程。

**我的理解：**

Visibility 是这篇论文能产生阴影的关键。

如果只估计 Environment Map 和 Per-Gaussian Indirect SH，模型可以拟合训练图像，但新光照下遮挡关系会很弱。BVH Ray Tracing 让 Direct Light 受到遮挡，避免 Relighting 变成简单的整体换色。

**出处：** 第 10 页 / Section 4.2–4.3

## 关键公式 {#sec-rk-r3dg-formulas}

### Rendering Equation

[@kajiya1986rendering]：

$$
L_o\left(\omega_o, \mathbf{x}\right) = \int_{\Omega} f\left(\omega_o, \omega_i, \mathbf{x}\right) L_i\left(\omega_i, \mathbf{x}\right) \left(\omega_i \cdot \mathbf{n}\right) \, \mathrm{d}\omega_i
$$

### Incident Light Decomposition

$$
L_i\left(\omega_i\right) = V\left(\omega_i\right) \cdot L_{\mathrm{direct}}\left(\omega_i\right) + L_{\mathrm{indirect}}\left(\omega_i\right)
$$ {#eq-rk-r3dg-incident}

### Gaussian 级 PBR Color

$$
\boldsymbol{c}'\left(\omega_o\right) = \sum_{i=1}^{N_s} \left(f_d + f_s\left(\omega_o, \omega_i\right)\right) L_i\left(\omega_i\right) \left(\omega_i \cdot \mathbf{n}\right) \Delta \omega_i
$$ {#eq-rk-r3dg-pbr-color}

### Ray-Gaussian 等效交点

$$
\mathbf{r}_x = \mathbf{r}_o + t_j \mathbf{r}_d, \qquad t_j = \frac{\left(\boldsymbol{\mu} - \mathbf{r}_o\right)^{\mathrm{T}} \boldsymbol{\Sigma}^{-1} \mathbf{r}_d}{\mathbf{r}_d^{\mathrm{T}} \boldsymbol{\Sigma}^{-1} \mathbf{r}_d}
$$

### Transmittance 累积

$$
T_i = \left(1 - \alpha_{i-1}\right) T_{i-1}, \qquad T_1 = 1
$$ {#eq-rk-r3dg-transmittance}

符号含义：

| 符号 | 含义 |
| --- | --- |
| $\mathbf{x}$ | Gaussian 对应的空间点或表面位置 |
| $\mathbf{n}$ | Gaussian 的 Normal |
| $\omega_o$ | 出射方向 / View Direction |
| $\omega_i$ | 入射光方向 |
| $f$ | BRDF（论文采用简化 Disney BRDF [@burley2012physically]） |
| $f_d$ | Diffuse BRDF 项 |
| $f_s$ | Specular BRDF 项 |
| $L_i$ | 入射 Radiance |
| $L_o$ | 出射 Radiance |
| $V\left(\omega_i\right)$ | 方向 $\omega_i$ 上的 Visibility |
| $L_{\mathrm{direct}}$ | 全局 Environment Map 表示的直接光 |
| $L_{\mathrm{indirect}}$ | 每个 Gaussian 自己的间接光，用 3 阶 SH 表示 |
| $\boldsymbol{c}'$ | Gaussian 的 PBR Color |
| $N_s$ | 半球采样方向数，实验中为 64 |
| $\mathbf{r}_o$ | Ray Origin |
| $\mathbf{r}_d$ | Ray Direction |
| $\boldsymbol{\Sigma}$ | 3D Gaussian 的协方差矩阵（其逆 $\boldsymbol{\Sigma}^{-1}$ 为精度矩阵） |
| $\alpha_i$ | 第 $i$ 个 Gaussian 对射线的 Alpha 贡献 |
| $T_i$ | 累积透射率 |

出处：第 6–10 页 / Section 3.3–4.1 / Equation 7、9、10、13、14、15

## 实验与结果

### 实验设计

- 数据集／场景：
  - NeRF Synthetic，用于评估 PBR 下的 Novel View Synthesis。
  - Synthetic4Relight，用于评估材质分解、Novel View Synthesis 和 Relighting。
  - Mip-NeRF 360 中的真实场景示例，用于展示真实场景 Relighting。
- 对比方法：
  - Point-based Rendering 方法：NPBG、NPBG++、FreqPCR、Vanilla 3DGS。
  - Relightable / Inverse Rendering 方法：PhySG、NeILF++、Nvdiffrec、NerFactor、Nvdiffrec-MC、InvRender、TensoIR。
- 评价指标：
  - PSNR。
  - SSIM。
  - LPIPS。
  - Roughness MSE。
  - 训练时间。
- 训练设置：
  - 第一阶段训练 30,000 iterations。
  - 第二阶段训练 10,000 iterations。
  - Normal Gradient Densification 阈值 $T_n = 2 \times 10^{-9}$。
  - 第二阶段每个 Gaussian 采样 $N_s = 64$ 条 Incident Rays。
- 硬件环境：
  - 论文未明确列出具体 GPU / CPU 环境。

### 主要结果

- 在 NeRF Synthetic 的 Novel View Synthesis 上，R3DG 平均 PSNR / SSIM / LPIPS 为：
  - 31.22；
  - 0.959；
  - 0.039。
- R3DG 低于 Vanilla 3DGS 的 33.88 / 0.970 / 0.031，但 Vanilla 3DGS 不支持 Relighting。
- 与 PhySG、NeILF++、Nvdiffrec 等 Relightable 方法相比，R3DG 的 Novel View Synthesis 质量明显更高。
- 在 Synthetic4Relight 上，R3DG 的 Relighting 指标为：
  - PSNR 31.00；
  - SSIM 0.964；
  - LPIPS 0.050。
- 在 Synthetic4Relight 上，R3DG 的训练时间约为 0.90 小时，比 TensoIR、Nvdiffrec-MC、InvRender 和 NerFactor 更快。
- 在材质估计上，R3DG 的 Albedo SSIM / LPIPS 为 0.951 / 0.058，感知质量较好；但 Albedo PSNR 和 Roughness MSE 并不是所有指标中最优。
- 在 Mip-NeRF 360 的 Garden、Kitchen 等真实场景上，R3DG 能展示新环境光下的阴影效果。
- 消融实验表明：
  - Normal Gradient Densification 能提升细节区域 Normal；
  - Direct + Indirect 的完整光照模型比只用 Environment Map 更能产生 Relighting 阴影；
  - Depth Uncertainty Loss 能降低深度分布不确定性，并改善 Ambient Occlusion。

### 我的判断

- 这篇论文的价值不在于全面超过 Vanilla 3DGS 的重建指标，而在于提出了一个可以进入图形管线的 Relightable 3DGS 表示。
- 性能优势来自显式 Gaussian 表示：不需要像隐式场那样频繁查询 MLP，也不需要先提取 Mesh。
- 对实时渲染和 UE 插件而言，最值得复用的是：
  - Per-Gaussian Material Attributes；
  - Gaussian-level PBR；
  - BVH Visibility Pre-computation。
- 方法仍然偏离线 Inverse Rendering。两阶段训练、Visibility 预计算和每 Gaussian 采样 PBR 都说明它还不是一个可直接处理任意动态场景的 Runtime 方案。
- 如果要工程落地，可能需要把第二阶段 PBR 改造成 Deferred / Clustered / Tiled 版本，并重新设计 Per-Gaussian 材质、SH、Visibility 的 GPU Memory Layout。

## 局限性

### 作者说明的局限

- 当前管线主要针对静态物体或静态场景。
- 大规模场景中点数量高，每个点都采样 Rays 并执行 PBR 会拖慢优化。
- 作者认为 Deferred Rendering 可能缓解大规模场景的性能问题。
- 几何方面还可以引入 MVS，以获得更准确的几何表示。

### 我发现的局限

- Visibility 是预计算的，适合静态场景；如果运行时移动物体、改变几何或大量编辑组合关系，可能需要重新计算 Visibility。
- 第二阶段固定几何，如果第一阶段 Normal / Depth 有误，材质和光照会在错误几何上被迫补偿。
- 论文对 Visibility 的存储格式、采样密度和显存开销解释不够细，工程实现时这可能是主要成本。
- Per-Gaussian Indirect SH 具有较强表达能力，可能仍会吸收一部分材质或直接光误差，材质-光照歧义没有被彻底解决。
- 结果展示证明了 Relighting 可行，但还没有覆盖动态光源、动态物体、超大室外场景或游戏引擎中的实时交互编辑。

## 重要摘录

> "editing, tracing, and relighting."

我的翻译：

> 编辑、追踪和重光照。

出处：Abstract

## 我的理解

### 这篇论文改变了我哪些认识

- 3DGS 不一定只能作为高质量 Billboard / Splat 外观缓存，也可以通过额外属性扩展成更接近传统图形 Primitive 的资产表示。
- Relighting 的关键不只是 BRDF 分解，还必须解决 Visibility。没有 Visibility，新光照下很难得到可信阴影。
- 点云也可以构建 Ray Tracing 管线，但它的 Intersection 和 Transmittance 模型必须适配半透明 Gaussian，而不能直接照搬 Mesh。
- Gaussian-level PBR 是一种实用折中：它不是最精确的表面 PBR，但更贴合 3DGS 的数据结构和渲染路径。
- 如果 3DGS 要进入游戏引擎，后续需要形成类似：
  - Material Attribute Baking；
  - Visibility Cache；
  - PBR Shader；
  - BVH / Acceleration Structure；
  - Dynamic Relighting；
  - Streaming 和 LOD 的完整系统。

### 可以应用到哪里

- UE / 实时引擎中的可重光照 3DGS 资产。
- 3DGS 扫描资产的材质拆分：Albedo、Roughness、Normal、AO。
- 静态物体库的组合、重布光和阴影合成。
- 离线把 Photogrammetry / NeRF / 3DGS 资产转成更适合图形管线使用的中间表示。
- 为 Gaussian Primitive 构建 BVH、Visibility Cache 和 PBR Shader。
- 将 3DGS 与传统环境光、IBL、阴影和材质系统连接起来。

## 不理解的问题

- 每个 Gaussian 的 Visibility 具体如何离散化、存储和压缩？论文说在 Normal 半球上预计算，但没有给出很细的工程布局。
- Ray-Gaussian Intersection 采用贡献峰值点近似，在很扁、很大的 Gaussian 上是否会导致 Visibility 偏差？
- 多物体组合后丢弃原 Indirect Lighting，只保留 Direct Visibility 参与 Relighting，这对强 Inter-reflection 场景会损失多少真实感？
- 如果 Scene Scale 很大，BVH 构建、更新和 Per-Gaussian Visibility Cache 的总成本如何控制？
- 论文中的 Visibility 采样方向是否与 PBR 的 Fibonacci Sampling 完全共享？
- 如果运行时环境光快速变化，是否仍然可以复用预计算 Visibility？
- 对动态物体或非刚性物体，Point-based BVH 是否需要每帧重建？
- Per-Gaussian Indirect Light 在多物体组合后如何处理才不会残留原场景光照？

## 需要验证

- 查看作者代码是否公开。
- 确认 Visibility Cache 的实际数据结构。
- 验证 Eq. 13–15 的 Ray-Gaussian Transmittance 近似能否直接移植到现有 UE Gaussian Renderer。
- 在项目中先复现 Normal / Depth Rendering，再实现 AO / Visibility 可视化。
- 比较 Gaussian-level PBR 与 Screen-space / Deferred PBR 的性能差异。
- 测试只使用 Direct Light + Visibility，而不使用 Per-Gaussian Indirect Light 时的画质变化。
- 测试不同 Visibility 采样方向数对阴影质量和显存的影响。
- 评估 BVH 构建和 Visibility 预计算在百万级 Gaussian 上的耗时。

## 产生或更新的概念笔记

- @ref(ch-rk-gaussian-pbr, text="Gaussian PBR")
- @ref(ch-rk-gs-normal-rendering, text="Gaussian Splat 法线渲染笔记")
- @ref(ch-rk-pbr-overview, text="Physically Based Rendering")
- @ref(ch-rk-disney-pbs, text="Physically-Based Shading at Disney")
- @ref(ch-rk-prt, text="Precomputation-Based Rendering")（球谐与预计算可见性对照）

## 相关资料与延伸阅读

- [Relightable3DGaussian 项目页](https://nju-3dv.github.io/projects/Relightable3DGaussian/)
- 书内联动：@ref(ch-rk-virtualized-3dgs, text="Virtualized 3D Gaussians") · @ref(ch-rk-gaussian-cluster, text="Gaussian Cluster") · @ref(ch-rk-pbr-map, text="PBR 白皮书知识地图")
- 站内专题与数学基础：@ref(physically-based-rendering::sec-texel-post, text="基于物理的渲染（PBR）") · @ref(games101-ray-tracing::sec-texel-post, text="GAMES101：光线追踪") · @ref(quaternions-and-3d-rotation::sec-texel-post, text="四元数与三维旋转") · @ref(math-probability::sec-prob-multivariate, text="多维随机变量与多元正态分布") · @ref(math-optimization::ch-opt-numerical, text="数值优化算法")
- 参考文献：[@gao2024relightable] · [@kerbl2023gaussians] · [@kajiya1986rendering] · [@burley2012physically]

## 后续行动

- 围绕 **Point-Based Ray Tracing** 与 **Visibility Pre-computation** 整理工程实现笔记（核心概念已汇总于 @ref(ch-rk-gaussian-pbr, text="Gaussian PBR")）。
- 阅读 NeILF / NeILF++，理解 Neural Incident Light Field 与本文 Per-Gaussian Indirect SH 的差别。
- 阅读 TensoIR、InvRender、Nvdiffrec，对比不同 Inverse Rendering 表示的工程成本。
- 查看 R3DG 官方代码中的 Visibility Pre-computation 和 BVH 实现。
- 在 UE 插件里设计一个最小实验：只增加 Normal + Albedo + Roughness Buffer，不做完整训练，先验证 PBR Shader 路径。
- 在已有 Gaussian Renderer 中增加 Depth / Normal 输出（协方差法线提取见 @ref(ch-rk-gs-normal-rendering, text="Gaussian Splat 法线渲染笔记")）。
- 实现一个离线 AO / Visibility 烘焙实验，验证点云 BVH 是否足够稳定。
- 调研后续是否有 R3DG 的实时化、大场景化或动态 Relighting 改进工作。
