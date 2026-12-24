---
id: ch-rk-virtualized-3dgs
title: "Virtualized 3D Gaussians（论文精读）"
tags: ["siggraph-2025"]
---

# Virtualized 3D Gaussians（论文精读）

## 一句话总结

作者想给 3D Gaussian Splatting [@kerbl2023gaussians] 做一套类似于 UE5 Nanite [@karis2021nanite] 的 LOD 系统：近处使用更多高斯，远处使用更少但经过优化的高斯，从而让包含上亿高斯的大场景也能实时渲染。其核心是**离线构建多层 Cluster，运行时根据屏幕覆盖面积动态选择合适的层级**（核心概念另拆解见 @ref(ch-rk-gaussian-cluster, text="Gaussian Cluster") 与 @ref(ch-rk-screen-space-footprint, text="Screen-Space Footprint")）。

## 为什么阅读

- 我想在 UE 中实现一个渲染 3D Gaussian 点云的插件，目前渲染大场景时遇到了性能瓶颈。
- 我希望了解如何把传统 3DGS 从「单个场景渲染」扩展为支持大量资产实例的实时场景系统。
- 论文的方法和 UE5 Nanite [@karis2021nanite] 的 Cluster、LOD、虚拟化几何思路高度相似，具有直接的工程参考价值。

## 论文要解决的问题

### 背景

3D Gaussian Splatting [@kerbl2023gaussians] 使用大量显式的 3D Gaussian primitive 表示场景。单个高质量资产通常就包含几十万甚至数百万个高斯。

3DGS 的显式表示很适合做数字资产：

- 可以平移、旋转和缩放；
- 可以复制出多个实例；
- 可以把树、人、建筑等资产组合成大型场景；
- 相比 NeRF，更接近游戏引擎中的传统资产系统。

但是，当一个场景中同时放置数百或数千个 3DGS 资产时，视锥体内的高斯数量可能达到上亿，原始 3DGS 渲染器很难继续维持实时帧率。

### 核心问题

原始 3DGS 主要通过可见性判断来过滤高斯，但没有真正的 LOD 系统。

即使一个远处物体在屏幕上只占几十个像素，它内部的数十万个高斯仍可能参与：

- 投影；
- 屏幕空间半径计算；
- tile 分配；
- 排序；
- Alpha Blending。

因此，很多高斯虽然可见，却提供了超过屏幕分辨率和人眼感知能力的细节，形成大量无意义的渲染开销。

### 现有方法的不足

- 原始 3DGS 把所有可见 Gaussian 看作近似相同的重要性，只做 visibility filtering，不做层次细节选择。
- 简单按照屏幕半径裁掉较小高斯，会在资产上形成孔洞，严重时远处物体会整体消失。
- 已有 3DGS LOD 方法通常面向单个固定的大型 NVS 场景，而不是可以任意平移、旋转、缩放和实例化的独立资产。
- H3DG [@kerbl2024hierarchical] 依赖原始采集视图优化层次结构，并在运行时进行层级插值，选择和渲染开销较高。
- 传统方法缺少一套类似 Nanite [@karis2021nanite] 的「资产离线构建 + 运行时 Cluster 选择」流程。

## 核心贡献

1. 提出一套面向 3DGS 资产和组合场景的 **Cluster-based LOD 系统**，可以在约一亿个 Gaussian 的场景中显著减少实际栅格化的高斯数量。
2. 提出 **Local Splatting** 简化方法，在局部多视角下优化粗层 Gaussian，使减少后的高斯尽量保持原始 Cluster Group 的视觉外观。
3. 提出基于屏幕空间 **Footprint** 的运行时并行选择方法，通过用户设置的容忍度 $\tau$，动态平衡画质和性能。
4. 构建包含 DonutSea、Forest、Crowd 和 Temples 的大型组合场景数据集，用于评估 3DGS 资产级 LOD 系统。

## 方法概述

### 整体思路

论文将系统分为两个阶段：

- **Offline Build Stage**：对每个 3DGS 资产预先构建多层 Cluster。
- **Online Selection Stage**：运行时根据相机、分辨率和容忍度，选择适合当前屏幕尺寸的 Cluster。

整体上类似：

```mermaid
flowchart TD
    A[原始 3DGS 资产] --> B[空间聚类]
    B --> C[生成最细层 Cluster]
    C --> D[两两分组并进行 Local Splatting]
    D --> E[生成多层 Cluster Bundle]
    E --> F[运行时计算屏幕 Footprint]
    F --> G[选择适当层级的 Cluster]
    G --> H[只栅格化被选中的 Gaussian]
```

### 输入

- 一个已经重建完成的 3DGS 资产。
- 每个 Gaussian 包含位置、尺度、旋转、颜色和不透明度等属性。
- 当前相机的 View Matrix。
- 当前渲染分辨率。
- 用户定义的 Footprint Tolerance $\tau$。

### 处理流程

1. **生成最细层 Cluster**：根据 Gaussian 的空间位置，使用 Binary Median Split 将资产划分为多个局部 Cluster。论文默认每个 Cluster 包含约 4096 个 Gaussian。
2. **构建更粗的 Cluster 层级**：将两个相邻 Cluster 组成一个 Cluster Group，取出其中约 8192 个 Gaussian，简化为约 4096 个 Gaussian。
3. **使用 Local Splatting 优化粗层 Gaussian**：在 Cluster Group 周围生成多个随机虚拟视角，分别渲染原始高斯和简化高斯，通过可微渲染优化简化后的 Gaussian 属性。
4. **重复构建层级**：每一层的 Cluster 数量大约减半，直到只剩少量最粗 Cluster，形成树状层次结构。
5. **运行时计算 Footprint**：将 Cluster Group 的包围球投影到屏幕，估计其覆盖的像素面积。
6. **并行选择 Cluster**：选择满足 $F_c \leq \tau < F_p$ 的 Cluster，其中 $F_c$ 是当前 Cluster 的 Footprint，$F_p$ 是其父层 Cluster 的 Footprint。
7. **栅格化选择结果**：将选中的 Cluster 中的 Gaussian 交给原始 3DGS Rasterizer 进行渲染。

### 输出

- 每个资产对应一个包含全部 LOD 层级的 Cluster Bundle。
- 每帧得到一组符合当前相机和分辨率要求的 Selected Clusters。
- 最终只栅格化这些 Cluster 中的 Gaussian。

## 关键内容

### 1. 最细层 Cluster 的生成

**内容：**

作者首先按照 Gaussian 中心的空间位置进行 Binary Median Split，将一个包含大量 Gaussian 的资产划分成若干数量相近的局部 Cluster。

实验默认每个 Cluster 包含：

$$
n_{G \in C} = 4096
$$

个 Gaussian。

**我的理解：**

这相当于先把一个高斯资产切成很多空间小块。

Cluster 不是语义分割，不会主动识别树干、树叶或人物身体部位，只保证同一 Cluster 中的高斯在空间上相对接近。

选择 4096 作为 Cluster 大小，是在以下因素之间进行平衡：

- Cluster 太小：运行时管理和选择开销较高；
- Cluster 太大：LOD 粒度太粗，局部区域难以独立选择；
- 固定数量有利于 GPU 批处理和存储布局。

**出处：** 第 4 页 / Section 3.1 / Figure 3

### 2. Cluster 的逐层合并和简化

**内容：**

两个相邻 Cluster 组成一个 Cluster Group：

$$
2 \times 4096 = 8192
$$

作者从这 8192 个 Gaussian 中保留尺度与不透明度影响较大的约一半 Gaussian，并把尺度扩大 $2^{1/6}$ 倍，作为粗层的初始化。

随后通过 Local Splatting 将其优化成一个约含 4096 个 Gaussian 的父层 Cluster。

**我的理解：**

这里的「合并」不是把两个 Cluster 的数据简单拼接或平均，而是：

> 用一个更少的 Gaussian 集合，重新拟合两个子 Cluster 的整体渲染外观。

父 Cluster 中的 Gaussian 虽然来自原始 Gaussian 的初始化，但经过优化后，其位置、尺度、颜色和不透明度可能都已经改变。

**出处：** 第 4 页 / Section 3.2 / Figure 4、Figure 6

### 3. Local Splatting

**内容：**

作者在每个 Cluster Group 周围生成 640 个随机 Pseudo-view：

- 相机朝向 Cluster Group 中心；
- 相机距离约为包围球半径的 4 倍；
- 渲染分辨率为 $64 \times 64$；
- 同时渲染原始 Gaussian 和简化 Gaussian；
- 通过图像误差和 Alpha 误差优化简化 Gaussian；
- 位置学习率设置为 $1.6 \times 10^{-5}$；
- 关闭原始 3DGS 的 Adaptive Density Control。

**我的理解：**

Local Splatting 本质上是一种局部外观蒸馏：

- 原始的 8192 个 Gaussian 是 Teacher；
- 简化后的 4096 个 Gaussian 是 Student；
- Student 不要求参数与 Teacher 一一对应；
- 只要求从多个观察方向看起来尽量一致。

这种方法比随机删除或参数平均更合理，因为 Gaussian 的最终贡献依赖投影、深度顺序、覆盖范围和 Alpha 累积。

**出处：** 第 4 页 / Section 3.2 / Figure 4；第 8 页 / Section 5.4.1

### 4. Footprint

**内容：**

作者为每个 Cluster Group 计算包围球，并将其投影到屏幕空间。投影后近似椭圆的像素面积被定义为 Footprint。

Footprint 会受到以下因素影响：

- Cluster 世界空间半径；
- Cluster 到相机的距离；
- 相机焦距；
- 屏幕分辨率；
- 资产实例缩放。

**我的理解：**

Footprint 不是单个 Gaussian 的屏幕半径，而是一个局部 Cluster Group 在屏幕上占据多少像素。

对于 Gaussian 数量相近的 Cluster：

- Footprint 越大，说明这一层在屏幕上被放得越大，当前细节可能不足；
- Footprint 越小，说明这一层已经提供了足够甚至过多的细节。

因此它比单纯用世界空间距离选择 LOD 更合理。

**出处：** 第 4–5 页 / Section 3.3 / Figure 5

### 5. 并行 Cluster 选择

**内容：**

每个 Cluster 保存：

- 自己对应的中心和半径；
- 父层对应的中心和半径。

运行时可以为每个 Cluster 并行计算当前层和父层的 Footprint，并判断：

$$
F_c \leq \tau < F_p
$$

满足条件时选择当前 Cluster。

**我的理解：**

这条规则表示：

- 当前层已经足够精细；
- 父层仍然太粗；
- 因此当前层刚好是满足质量要求的最低成本层级。

该设计避免从根节点开始进行串行树遍历，更适合使用 GPU Compute Shader 并行处理。

**出处：** 第 5 页 / Section 3.4 / Figure 6

### 6. 跨层混合选择

**内容：**

运行时并不是为整个资产统一选择某一个 LOD 层，而是可以同时选择来自不同层级的 Cluster。

**我的理解：**

同一个树资产中：

- 靠近相机的树冠可以使用细层 Cluster；
- 距离较远的树枝可以使用粗层 Cluster；
- 一个资产内部可以同时存在多个 LOD。

这比传统「整个物体切换 LOD0、LOD1、LOD2」更加精细，也更接近 Nanite 的 Cluster Cut。

**出处：** 第 14 页 / Appendix B.1 / Figure 16

## 关键公式 {#sec-rk-v3dg-formulas}

### Cluster Group 的中心

$$
\mathbf{c}_w = \frac{1}{N_G} \sum_{g \in G} \mathbf{p}_g
$$

### Cluster Group 的半径

$$
r = \max_{g \in G} \left\| \mathbf{p}_g - \mathbf{c}_w \right\|
$$

### 屏幕空间 Footprint

透视投影变换基础参见 @ref(games101-transformation::sec-texel-post, text="GAMES101：变换")，完整数值推导参见 @ref(ch-rk-screen-space-footprint, text="Screen-Space Footprint")。根据焦距参数的坐标系单位，屏幕像素面积 $F$ 有两种等价写法（切忌把 $\frac{w h}{4}$ 与像素焦距同时相乘导致重复缩放）：

- **NDC 焦距形式**（$f_x^{\mathrm{ndc}}, f_y^{\mathrm{ndc}}$ 为投影矩阵对角元，即 NDC 单位焦距，$a$ 为投影椭圆在 $[-1, 1]^2$ NDC 中的面积）：

$$
F = \frac{a}{4} w h \approx \frac{w h}{4} \pi \frac{r^2}{z_v^2} f_x^{\mathrm{ndc}} f_y^{\mathrm{ndc}}
$$ {#eq-rk-v3dg-footprint-ndc}

- **像素焦距形式**（$f_x = \frac{w}{2} f_x^{\mathrm{ndc}}, \, f_y = \frac{h}{2} f_y^{\mathrm{ndc}}$，已吸收 $\frac{w h}{4}$ 因子）：

$$
F \approx \pi \frac{r^2}{z_v^2} f_x f_y
$$ {#eq-rk-v3dg-footprint-px}

### Cluster 选择条件

$$
F_c \leq \tau < F_p
$$ {#eq-rk-v3dg-select}

符号含义：

| 符号 | 含义 |
| --- | --- |
| $\mathbf{p}_g$ | 单个 Gaussian 的世界空间位置 |
| $N_G$ | Cluster Group 中的 Gaussian 数量 |
| $\mathbf{c}_w$ | Cluster Group 的世界空间中心 |
| $r$ | Cluster Group 的包围球半径 |
| $z_v$ | Cluster Group 中心在相机空间中的深度 |
| $f_x^{\mathrm{ndc}}, f_y^{\mathrm{ndc}}$ | NDC 空间焦距参数（投影矩阵缩放项） |
| $f_x, f_y$ | 像素单位焦距参数（$f_x = \frac{w}{2} f_x^{\mathrm{ndc}}$，$f_y = \frac{h}{2} f_y^{\mathrm{ndc}}$） |
| $w, h$ | 渲染图像的宽度和高度 |
| $a$ | 包围球投影到 NDC 后近似椭圆的面积 |
| $F$ | Cluster Group 在屏幕上占据的近似像素数量 |
| $F_c$ | 当前 Cluster 对应的 Footprint |
| $F_p$ | 父层 Cluster 对应的 Footprint |
| $\tau$ | 用户设置的 Footprint Tolerance |

出处：第 4–5 页 / Figure 5 / Section 3.3–3.4

## 实验与结果

### 实验设计

- 数据集／场景：
  - DonutSea：1 种资产，2048 个实例，约 9344 万个 Gaussian。
  - Forest：8 种树资产，400 个实例，约 1.26 亿个 Gaussian。
  - Crowd：16 种人物资产，400 个实例，约 1.34 亿个 Gaussian。
  - Temples：1 种塔资产，100 个实例，约 1.35 亿个 Gaussian。
- 对比方法：
  - Vanilla 3DGS [@kerbl2023gaussians]。
  - gsplat Radius Clipping。
  - H3DG [@kerbl2024hierarchical]。
  - 3DGS-SSAA 作为高质量参考结果。
- 评价指标：
  - 被选择的 Gaussian 数量和比例。
  - FPS 和加速比。
  - FLIP 感知误差。
  - 部分实验使用 PSNR。
- 硬件环境：
  - 单张 NVIDIA A800 80 GB。
  - 渲染分辨率为 1920×1080。
  - 水平视场角 $\mathrm{fov}_x = \pi / 4$。
  - Rasterizer 使用 gsplat。

### 主要结果

- 在 Forest 场景中，Near、Middle、Far 三个距离下：
  - 原始 3DGS 需要渲染约 41M、67M、96M 个 Gaussian；
  - V3DG 只需要约 25M、29M、27M 个 Gaussian。
- 四个组合场景在 Far Distance 下分别获得约：
  - 1.86×；
  - 3.48×；
  - 5.28×；
  - 2.94× 的加速。
- 在最远相对距离处，平均加速约为 6.19×。
- 随着相机后退，原始 3DGS 的可见 Gaussian 数量持续增加，而 V3DG 选择的 Gaussian 数量相对稳定。
- 与简单 Radius Clipping 相比，V3DG 不容易在物体上产生孔洞，也不会轻易让远处资产整体消失。
- 在 SimpleForest 上与 H3DG 对比：
  - V3DG Full FPS：190.04；
  - H3DG Full FPS：33.23；
  - V3DG FLIP：0.0170；
  - H3DG FLIP：0.0315。
- Local Splatting 迭代次数增加主要改善视觉质量，对选中 Gaussian 比例和加速比影响不大。
- 增大 $\tau$ 会选择更粗层 Cluster，速度更快，但过大时画质下降。

### 我的判断

- 论文证明了 Cluster-based LOD 对大型组合 3DGS 场景确实有效。
- 性能提升主要来自减少 Gaussian 的投影、排序和 Rasterization 数量。
- 论文的优势不只是「删除高斯」，而是先用 Local Splatting 创建经过预滤波的低 LOD 表示，因此同时带来一定的抗锯齿效果（3DGS 抗锯齿可对照 Mip-Splatting [@yu2024mipsplatting]）。
- 近距离下收益较小，甚至可能因为 Cluster Selection 引入额外开销。
- 论文结果在 A800 80 GB 上获得，不能直接推断消费级显卡上的绝对帧率。
- 对 UE 插件而言，最值得复用的是架构思路，而不是直接照搬 Python + gsplat 实现。

## 局限性

### 作者说明的局限

- Cluster Bundle 需要保存全部层级，存储空间接近原始资产的两倍。
- 当前所谓的 Virtualized 主要是在内存中进行自适应选择，没有真正实现磁盘到内存或显存的 Streaming。
- 测试场景仍然比较简单，尚未达到完整生产级数字世界的复杂度。
- 简化会抑制部分高频细节。
- 不同层级切换时可能出现 Popping 和 Temporal Artifact。
- 近距离下 Cluster Selection 的额外开销可能造成轻微性能下降。
- 目前只支持刚性资产运动，不支持人物骨骼动画等资产内部变形。

### 我发现的局限

- 离线构建开销较大，每个 Cluster Group 都需要多视角可微渲染优化。
- 实验主要使用 0 阶球谐颜色，尚不清楚高阶 SH 和强视角相关外观在简化后的稳定性。
- 论文没有完整评估 CPU 调度、GPU 数据上传、显存碎片、IO 带宽和 Streaming Stall。
- 使用包围球近似 Cluster 的屏幕范围，面对细长或非均匀分布的 Cluster 时可能比较保守。
- 全局使用统一 $\tau$，没有考虑：
  - 物体重要性；
  - 屏幕中心和边缘；
  - 运动速度；
  - 注视点；
  - 游戏玩法相关优先级。
- 论文主要评价单帧 FLIP，缺少更系统的时间稳定性指标。
- 论文没有完整解决 UE 中真正需要的 Cluster 分页、GPU Driven Rendering、Indirect Dispatch 和资源生命周期管理。

## 重要摘录

> "selectively rendering only perceivable 3D Gaussians and no more."

我的翻译：

> 只渲染人眼能够感知到的 3D Gaussian，不多渲染。

出处：第 10 页 / Section 6 Conclusion and Discussion

## 我的理解

### 这篇论文改变了我哪些认识

- 3DGS 大场景的性能瓶颈不能只从 Rasterizer 优化，还需要从数据表示和 LOD 层次上解决。
- 对 3DGS 做 LOD 不能只是删除较小 Gaussian，而应该生成经过外观预滤波的粗层表示。
- Cluster 比单个 Gaussian 更适合作为：
  - LOD 单位；
  - GPU 调度单位；
  - Streaming 单位；
  - Culling 单位。
- LOD 不应该只根据相机距离决定，而应该根据实际屏幕覆盖面积、分辨率、焦距和实例缩放共同决定。
- 适当减少远处 Gaussian 不只能够提速，也可以减少欠采样导致的闪烁和混叠。
- 3DGS 要真正进入游戏引擎，需要形成类似：
  - Asset Build；
  - Cluster Hierarchy；
  - GPU Selection；
  - Streaming；
  - Indirect Rendering；
  - Temporal Stabilization 的完整系统。

### 可以应用到哪里

- UE 3DGS 插件的大场景 LOD。
- 多个 3DGS 资产实例组成的森林、城市或人群。
- 编辑器导入阶段的 Gaussian Cluster 构建。
- GPU Compute Shader 并行 Cluster Selection。
- GPU Driven Gaussian Rendering。
- Cluster 级显存 Streaming。
- VR 和 XR 中根据屏幕分辨率或注视点动态调整 LOD。
- 在 UE 中结合 TAA/TSR 减轻 LOD 切换产生的 Popping。
- 使用 Cluster 作为后续 Occlusion Culling 和资源分页单位。

## 不理解的问题

- Binary Median Split 每次具体如何选择切分轴，是最长轴、方差最大轴，还是固定顺序？
- 「Scale × Opacity」中的 Scale 如何从三维尺度向量转换成标量？
- Local Splatting 使用的完整 RGB Loss 是 L1、SSIM，还是两者组合？
- 640 个 Pseudo-view 是每次迭代重新采样，还是提前固定？
- 每个 Cluster Group 是否独立优化，构建阶段如何进行 GPU 批处理？
- 父子 Cluster 的具体索引和内存布局是什么？
- 论文如何处理最细层 Gaussian 数量不能被 4096 整除的情况？
- Bounding Sphere 是否考虑 Gaussian 自身尺度，还是只考虑 Gaussian 中心？
- 高阶球谐颜色在 Local Splatting 中如何优化？
- 运行时多个层级 Cluster 同时选择时，如何避免边界处重复覆盖或遗漏？
- 在实例存在非均匀缩放时，Footprint 公式应如何调整？
- $\tau$ 在不同 FOV、分辨率和硬件之间是否需要重新标定？

## 需要验证

- 查看作者代码。
- 验证 Binary Median Split 的具体实现。
- 验证关键 Footprint 公式的坐标系和单位。
- 检查包围球是否包含 Gaussian 的实际尺度。
- 检查 Local Splatting 的完整 Loss。
- 使用一个小型 3DGS 资产复现 Offline Build。
- 对比直接删除一半 Gaussian 和 Local Splatting 的效果。
- 在项目中复现 Cluster-based LOD。
- 将 Online Selection 改写为 GPU Compute Shader。
- 在 UE 中测试不同 $\tau$ 对 FPS 和画质的影响。
- 测试消费级显卡上的显存占用和实际性能。
- 验证 TAA 或 TSR 是否能够缓解 Cluster LOD Popping。

## 产生或更新的概念笔记

- @ref(ch-rk-gaussian-cluster, text="Gaussian Cluster")
- @ref(ch-rk-screen-space-footprint, text="Screen-Space Footprint")

## 相关资料与延伸阅读

- **书内联动**：@ref(ch-rk-relightable-3dgs, text="Relightable 3D Gaussians") · @ref(ch-rk-gaussian-pbr, text="Gaussian PBR") · @ref(ch-rk-gs-normal-rendering, text="Gaussian Splat 法线渲染笔记")
- **变换与投影基础**：@ref(games101-transformation::sec-texel-post, text="GAMES101：变换") · @ref(games101-cameras-lenses-light-fields::sec-texel-post, text="GAMES101：相机、透镜与光场") · @ref(ch-rk-rendering-pipeline, text="细说图形学渲染管线")
- **参考文献**：[@kerbl2023gaussians] · [@kerbl2024hierarchical] · [@yu2024mipsplatting] · [@karis2021nanite]

## 后续行动

- 补充 **Local Splatting** 的可微优化细节笔记（@ref(ch-rk-gaussian-cluster, text="Gaussian Cluster") 与 @ref(ch-rk-screen-space-footprint, text="Screen-Space Footprint") 已成章）。
- 阅读 H3DG [@kerbl2024hierarchical]，比较其层次结构与插值机制。
- 阅读 Nanite Cluster Build 和 Cluster Cut Selection [@karis2021nanite]。
- 查看 V3DG 官方代码中的 Build 与 Select 流程。
- 先在 Python 中跑通单资产离线构建。
- 为 UE 插件设计 Cluster Bundle 文件格式。
- 在 UE 中实现 CPU 版本的 Footprint Selection。
- 将选择过程迁移到 Compute Shader。
- 使用 Indirect Dispatch 或间接绘制提交选中 Gaussian。
- 加入 Cluster 级 Streaming 和显存预算管理。
- 使用 TAA/TSR、滞回阈值或交叉淡化缓解 LOD 切换。
- 在真实的大型 3DGS 场景中测量 GPU 时间、显存、排序数量和 FPS。
