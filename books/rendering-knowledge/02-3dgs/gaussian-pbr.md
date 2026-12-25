---
id: ch-rk-gaussian-pbr
title: "Gaussian PBR"
tags: ["3dgs", "pbr", "rendering"]
---

# Gaussian PBR

## 一句话解释

**Gaussian PBR 是把 Physically Based Rendering 从传统 Mesh 表面或像素表面，移动到每个 3D Gaussian primitive 上执行的渲染方式。**

在 @ref(ch-rk-relightable-3dgs, text="Relightable 3D Gaussians") [@gao2024relightable] 中，每个 Gaussian 不再只保存位置、尺度、不透明度和颜色 [@kerbl2023gaussians]，而是额外保存 Normal、Albedo、Roughness、Indirect Light 和 Visibility。渲染时先为每个 Gaussian 计算 PBR Color，再通过 3DGS 的 Splatting 和 Alpha Blending 合成最终图像。

## 直觉理解

不使用复杂术语时，可以把它理解为：

**不再把 Gaussian 当作一个只会发出固定颜色的小椭球，而是把它当作一个会根据材质、法线、灯光和遮挡改变外观的小表面片。**

原始 3DGS 更像这样：

```text
Gaussian = 位置 + 形状 + 透明度 + 拟合出来的颜色
```

Gaussian PBR 更像这样：

```text
Gaussian = 位置 + 形状 + 透明度 + 法线 + 材质 + 光照 + 可见性
```

因此，同一个 Gaussian 点云在不同环境光下可以呈现不同外观，而不是永远停留在训练图像中的那套光照和阴影。

## 为什么需要它

### 核心问题

Gaussian PBR 解决的是：

**如何让 3D Gaussian Splatting 表示的场景支持材质分解、PBR 着色和重光照。**

原始 3DGS 可以高质量地复现训练视角和训练光照，但它通常把以下因素混在一个颜色表示里：

- 材质本身的颜色；
- 光源颜色和强度；
- 阴影；
- 间接光；
- 视角相关高光；
- 训练图像中的曝光和外观偏差。

当这些因素混在一起时，场景很难被重新布光，也很难像传统游戏资产一样接入 PBR 材质系统。

### 现有方法的不足

没有 Gaussian PBR 时，3DGS 容易遇到以下困难：

- 换一张 HDR Environment Map 后，物体不会自然改变光照响应。
- 阴影被烘在颜色里，组合新场景后无法重新产生正确遮挡。
- Albedo、Roughness、Normal 等材质属性没有显式表示。
- 视角相关颜色不等于真实 BRDF，高光和材质容易被混合拟合。
- 如果先把 3DGS 转成 Mesh 再做 PBR，会引入表面提取误差和额外管线复杂度。
- 如果用全局 Neural Incident Light Field 为每个空间点查询光照，百万级 Gaussian 上的优化和渲染成本会很高。

Gaussian PBR 的目标是在保留 3DGS 显式点基表示的同时，让它具备类似传统 PBR 资产的材质和光照语义。

## 正式定义

### 它是什么

Gaussian PBR 是一种以 3D Gaussian primitive 为着色单位的 PBR 方法。

设第 $i$ 个原始 3D Gaussian 为：

$$
P_i =
\{
\boldsymbol{\mu}_i,
\boldsymbol{q}_i,
\boldsymbol{s}_i,
o_i,
\boldsymbol{c}_i
\}
$$

其中：

- $\boldsymbol{\mu}_i$ 是中心位置；
- $\boldsymbol{q}_i$ 是旋转；
- $\boldsymbol{s}_i$ 是尺度；
- $o_i$ 是不透明度；
- $\boldsymbol{c}_i$ 是原始外观颜色或 SH 颜色。

Gaussian PBR 将其扩展为：

$$
P_i =
\{
\boldsymbol{\mu}_i,
\boldsymbol{q}_i,
\boldsymbol{s}_i,
o_i,
\boldsymbol{c}_i,
\boldsymbol{n}_i,
\boldsymbol{b}_i,
r_i,
\boldsymbol{l}_i
\}
$$

其中：

- $\boldsymbol{n}_i$ 是 Gaussian Normal；
- $\boldsymbol{b}_i$ 是 Albedo；
- $r_i$ 是 Roughness；
- $\boldsymbol{l}_i$ 是 Per-Gaussian Indirect Light。

此外，场景还包含一个全局环境光：

$$
\boldsymbol{l}_{env}
$$

在渲染时，系统先为每个 Gaussian 计算基于 BRDF 和入射光的 PBR Color：

$$
\boldsymbol{c}'_i
$$

然后再使用 3DGS 的 Rasterization 和 Alpha Blending 把这些 Gaussian 的 PBR Color 合成为像素颜色。

### 与传统 PBR 的位置差异

传统实时 PBR 通常发生在像素或片段上：

```text
Mesh Surface → Rasterization → Pixel / Fragment → PBR Shading
```

Gaussian PBR 发生在 Gaussian primitive 上：

```text
3D Gaussian → Gaussian-level PBR Color → Splatting → Alpha Blending
```

也就是说，Gaussian PBR 的着色中心不是传统三角网格表面采样点，而是一个个 3D Gaussian。

## 核心原理

### 1. 把 Gaussian 从外观颜色扩展为材质载体

原始 3DGS 的颜色 $\boldsymbol{c}_i$ 更接近训练图像外观的拟合结果。它并不告诉系统：

- 这个点本身是什么颜色；
- 表面有多粗糙；
- 真实法线朝哪里；
- 哪些方向的光被遮挡；
- 哪些光来自环境，哪些来自间接反射。

Gaussian PBR 把这些信息拆出来，让每个 Gaussian 成为带材质属性的渲染 primitive。

**我的理解：**

这一步是 3DGS 从「图像重建表示」走向「图形资产表示」的关键。

原始颜色适合复现图像，但不适合编辑和重光照；材质属性虽然更难估计，但更适合进入传统图形管线。

### 2. 先计算 Gaussian 的 PBR Color，再做 Alpha Blending

R3DG 的核心选择是：先在每个 Gaussian 上执行 PBR，得到 $\boldsymbol{c}'_i$，再像原始 3DGS 那样投影到屏幕并 Alpha Blending。

流程是：

```text
Gaussian Attributes
    ↓
BRDF + Incident Light + Visibility
    ↓
Per-Gaussian PBR Color
    ↓
Rasterization / Splatting
    ↓
Alpha Blending
    ↓
PBR Image
```

**我的理解：**

这避免了每个像素都去查询一个全局光照场，也避免了先从 3DGS 中提取 Mesh 表面。

代价是 PBR 发生在离散 Gaussian 上，而不是严格连续的几何表面上，因此对 Normal、Depth 分布和 Gaussian 尺度质量非常敏感。

### 3. 用 BRDF 描述每个 Gaussian 对光的响应

每个 Gaussian 使用 BRDF 来描述材质如何把入射光反射到观察方向。

R3DG 使用简化 Disney BRDF，把反射分成：

- Diffuse Term；
- Specular Term。

其中材质主要由以下参数控制：

- Albedo $\boldsymbol{b}_i$；
- Roughness $r_i$；
- Normal $\boldsymbol{n}_i$；
- View Direction $\omega_o$；
- Incident Direction $\omega_i$。

**我的理解：**

这使 Gaussian 的颜色不再是固定结果，而是由材质和灯光共同决定。

这也意味着如果只估计颜色而不估计材质，3DGS 很难成为可重光照资产。

### 4. 把入射光拆成直接光和间接光

R3DG 将入射光写成：

$$
L_i(\omega_i)=
V(\omega_i)
\cdot
L_{direct}(\omega_i)
+
L_{indirect}(\omega_i)
$$

其中：

- $L_{direct}$ 是全局 Environment Map；
- $L_{indirect}$ 是每个 Gaussian 自己的间接光；
- $V(\omega_i)$ 是方向 $\omega_i$ 上的 Visibility。

**我的理解：**

这个拆分是为了抑制材质和光照的歧义。

如果所有光照都交给 Per-Gaussian 参数表示，它很容易把阴影、材质颜色和间接光全混在一起。加入全局环境光和 Visibility，可以让直接光更有物理解释。

### 5. Visibility 是重光照可信度的关键

如果没有 Visibility，Gaussian PBR 只能知道「光从哪里来」，但不知道「这束光是否被遮挡」。

R3DG 使用 Point-based Ray Tracing 预计算每个 Gaussian 在半球方向上的 Visibility。这样在新环境光下：

- 被其他物体挡住的方向不会收到直接光；
- 多物体组合后可以重新形成阴影；
- Ambient Occlusion 可以从 Visibility 中得到。

**我的理解：**

BRDF 决定材质怎么反光，Visibility 决定光能不能到达。

如果缺少 Visibility，Gaussian PBR 容易退化成「按材质换个颜色」，很难产生可信阴影。

## 数学表达 {#sec-rk-gpbr-math}

### Gaussian 参数扩展

原始 3DGS [@kerbl2023gaussians]（四元数旋转见 @ref(quaternions-and-3d-rotation::sec-texel-post, text="四元数与三维旋转")，多元高斯分布见 @ref(math-probability::sec-prob-multivariate, text="多维随机变量与多元正态分布")）：

$$
P_i = \left\{ \boldsymbol{\mu}_i, \boldsymbol{q}_i, \boldsymbol{s}_i, o_i, \boldsymbol{c}_i \right\}
$$

Relightable / PBR Gaussian [@gao2024relightable]：

$$
P_i = \left\{ \boldsymbol{\mu}_i, \boldsymbol{q}_i, \boldsymbol{s}_i, o_i, \boldsymbol{c}_i, \boldsymbol{n}_i, \boldsymbol{b}_i, r_i, \boldsymbol{l}_i \right\}
$$ {#eq-rk-gpbr-param}

### Rendering Equation

[@kajiya1986rendering]：

$$
L_o\left(\omega_o, \boldsymbol{x}\right) = \int_{\Omega} f\left(\omega_o, \omega_i, \boldsymbol{x}\right) L_i\left(\omega_i, \boldsymbol{x}\right) \left(\omega_i \cdot \boldsymbol{n}\right) \, \mathrm{d}\omega_i
$$

### Incident Light Decomposition

$$
L_i\left(\omega_i\right) = V\left(\omega_i\right) \cdot L_{\mathrm{direct}}\left(\omega_i\right) + L_{\mathrm{indirect}}\left(\omega_i\right)
$$ {#eq-rk-gpbr-incident}

### Gaussian 级 PBR Color

$$
\boldsymbol{c}'\left(\omega_o\right) = \sum_{k=1}^{N_s} \left( f_d + f_s\left(\omega_o, \omega_k\right) \right) L_i\left(\omega_k\right) \left(\omega_k \cdot \boldsymbol{n}\right) \Delta\omega_k
$$ {#eq-rk-gpbr-color}

### Alpha Blending

$$
\mathcal{C}' = \sum_{i=1}^{N} T_i \alpha_i \boldsymbol{c}'_i, \qquad T_i = \prod_{j=1}^{i-1} \left(1 - \alpha_j\right)
$$ {#eq-rk-gpbr-blending}

### 符号含义

| 符号 | 含义 |
| --- | --- |
| $P_i$ | 第 $i$ 个 3D Gaussian |
| $\boldsymbol{\mu}_i$ | Gaussian 中心位置 |
| $\boldsymbol{q}_i$ | Gaussian 旋转 |
| $\boldsymbol{s}_i$ | Gaussian 尺度 |
| $o_i$ | Gaussian 不透明度 |
| $\boldsymbol{c}_i$ | 原始 3DGS 外观颜色 |
| $\boldsymbol{n}_i$ | Gaussian Normal |
| $\boldsymbol{b}_i$ | Albedo |
| $r_i$ | Roughness |
| $\boldsymbol{l}_i$ | Per-Gaussian Indirect Light |
| $\boldsymbol{l}_{\mathrm{env}}$ | 全局 Environment Map |
| $\omega_o$ | 出射方向 / View Direction |
| $\omega_i$ | 入射方向 |
| $f$ | BRDF（基于简化 Disney BRDF [@burley2012physically]） |
| $f_d$ | Diffuse BRDF 项 |
| $f_s$ | Specular BRDF 项 |
| $L_i$ | 入射 Radiance |
| $L_o$ | 出射 Radiance |
| $V\left(\omega_i\right)$ | 入射方向上的 Visibility |
| $L_{\mathrm{direct}}$ | 直接光 |
| $L_{\mathrm{indirect}}$ | 间接光 |
| $\boldsymbol{c}'_i$ | 第 $i$ 个 Gaussian 的 PBR Color |
| $N_s$ | 半球采样方向数 |
| $\Delta\omega_k$ | 第 $k$ 个采样方向对应的立体角权重 |
| $N$ | 沿射线排序后参与合成的 Gaussian 数量 |
| $\alpha_i$ | 第 $i$ 个 Gaussian 对当前像素的 Alpha 贡献 |
| $T_i$ | 前方 Gaussian 累积后的透射率 |
| $\mathcal{C}'$ | 最终 PBR 图像颜色 |

出处：@ref(ch-rk-relightable-3dgs, text="Relightable 3D Gaussians") 第 4–10 页 / Section 3–4 / Equation 2、7、9、10

## 推导过程

1. **从原始 3DGS 表示开始**

    原始 3DGS 中，每个 Gaussian 有位置、旋转、尺度、不透明度和颜色：

$$
P_i = \left\{ \boldsymbol{\mu}_i, \boldsymbol{q}_i, \boldsymbol{s}_i, o_i, \boldsymbol{c}_i \right\}
$$

2. **发现颜色无法支持重光照**

    $\boldsymbol{c}_i$ 是训练图像外观的拟合结果，里面混合了材质、光照和阴影。

    如果要换光照，需要把它拆成更稳定的属性。

3. **为 Gaussian 增加几何和材质属性**

    每个 Gaussian 增加：

    - Normal $\boldsymbol{n}_i$；
    - Albedo $\boldsymbol{b}_i$；
    - Roughness $r_i$；
    - Indirect Light $\boldsymbol{l}_i$。

4. **用 Visibility 建立直接光遮挡关系**

    使用 Point-based Ray Tracing 得到：

$$
V_i\left(\omega\right)
$$

    表示第 $i$ 个 Gaussian 从方向 $\omega$ 接收直接光时是否被遮挡。

5. **将入射光拆成直接光和间接光**

$$
L_i\left(\omega\right) = V_i\left(\omega\right) L_{\mathrm{direct}}\left(\omega\right) + L_{\mathrm{indirect}, i}\left(\omega\right)
$$

6. **在 Gaussian 上近似渲染方程**

    对半球方向采样，把积分改成求和：

$$
\int_{\Omega} \rightarrow \sum_{k=1}^{N_s}
$$

7. **得到每个 Gaussian 的 PBR Color**

$$
\boldsymbol{c}'_i = \operatorname{PBR}\left( \boldsymbol{n}_i, \boldsymbol{b}_i, r_i, V_i, L_{\mathrm{direct}}, L_{\mathrm{indirect}, i} \right)
$$

8. **回到 3DGS Rasterizer**

    把 $\boldsymbol{c}'_i$ 当作该 Gaussian 的颜色，继续进行投影、排序、Tile Rasterization 和 Alpha Blending。

## 图示

```mermaid
flowchart TD
    A["多视角图像"] --> B["Vanilla 3DGS 优化"]
    B --> C["Gaussian Geometry<br/>位置 / 尺度 / 旋转 / 不透明度"]
    C --> D["优化 Normal"]
    D --> E["Point-based Ray Tracing"]
    E --> F["Per-Gaussian Visibility"]
    D --> G["BRDF 参数<br/>Albedo / Roughness"]
    F --> H["Gaussian-level PBR"]
    G --> H
    I["Direct Light<br/>Environment Map"] --> H
    J["Indirect Light<br/>Per-Gaussian SH"] --> H
    H --> K["PBR Color"]
    K --> L["3DGS Splatting"]
    L --> M["Alpha Blending"]
    M --> N["PBR Image / Relighting"]
```

也可以画成更短的运行时理解：

```text
材质属性 + 法线 + 光照 + 可见性
            ↓
      Gaussian PBR Color
            ↓
       3DGS Alpha Blending
            ↓
          最终图像
```

## 示例

### 简单示例

假设有一个红色哑光 Gaussian：

- Albedo $\boldsymbol{b}=(1,0,0)$；
- Roughness $r=0.8$；
- Normal $\boldsymbol{n}$ 朝上；
- Environment Map 从上方照亮；
- Visibility $V=1$。

它会表现为一个被上方环境光照亮的红色粗糙表面片。

如果把光照换到侧面，Gaussian 的亮度和高光方向会跟着改变，而不是保持训练图像中的固定颜色。

### 实际示例

在 R3DG 中，一个物体由大量 Relightable 3D Gaussians 组成。每个 Gaussian 都有自己的：

- Normal；
- Albedo；
- Roughness；
- Indirect Light；
- Visibility。

当把多个物体组合到一个新场景中时，系统可以重新通过 Point-based Ray Tracing 计算遮挡关系，再用新的 Environment Map 做 Relighting。

这使得点云组合场景能够产生类似传统图形管线中的阴影和重布光效果。

### 反例

如果只把原始 3DGS 的颜色 $\boldsymbol{c}_i$ 调亮或乘上一张环境颜色，并不能算 Gaussian PBR。

原因是：

- 没有显式 BRDF；
- 没有 Albedo / Roughness；
- 没有 Normal 控制入射角；
- 没有 Visibility 控制阴影；
- 换光照后只是颜色变化，不是真正的材质响应变化。

## 代码实现

以下是概念性的 Gaussian PBR 伪代码：

```text
function ComputeGaussianPBR(Gaussian, ViewDirection, EnvironmentMap):

    n = normalize(Gaussian.Normal)
    v = normalize(ViewDirection)

    albedo = Gaussian.Albedo
    roughness = Gaussian.Roughness
    indirectSH = Gaussian.IndirectLightSH

    result = float3(0, 0, 0)

    for each sample direction wi on hemisphere(n):

        visibility =
            SampleVisibility(Gaussian.VisibilityCache, wi)

        directLight =
            visibility *
            SampleEnvironment(EnvironmentMap, wi)

        indirectLight =
            EvaluateSH(indirectSH, wi)

        incidentLight =
            directLight + indirectLight

        brdf =
            EvaluateBRDF(
                albedo,
                roughness,
                n,
                wi,
                v
            )

        result +=
            brdf *
            incidentLight *
            max(dot(n, wi), 0) *
            sampleWeight

    return result
```

然后进入 3DGS 合成：

```text
function RenderPixel(GaussiansSortedFrontToBack):

    color = float3(0, 0, 0)
    transmittance = 1

    for each Gaussian in GaussiansSortedFrontToBack:

        alpha = ComputeProjectedAlpha(Gaussian)

        pbrColor =
            ComputeGaussianPBR(
                Gaussian,
                ViewDirection,
                EnvironmentMap
            )

        color +=
            transmittance *
            alpha *
            pbrColor

        transmittance *=
            1 - alpha

    return color
```

注意：

- 实际实现中不会每个像素都重新计算所有 Gaussian 的 PBR。
- R3DG 的思想是先对 Gaussian 求 PBR Color，再让 Rasterizer 做 Splatting。
- Visibility 通常预计算，否则运行时成本很高。
- 大规模场景中需要考虑 Deferred、Tiled 或 Clustered 的改造。

## 在实际系统中的作用

- 让 3DGS 场景支持重光照。
- 将训练图像中的颜色拆解为材质和光照。
- 让 Gaussian 可以保存 Albedo、Roughness、Normal 等 PBR 语义。
- 为点云资产接入传统图形管线提供中间表示。
- 让多物体组合后可以重新计算阴影和遮挡。
- 为 Gaussian 资产的材质编辑、环境光替换和 IBL 提供基础。
- 让 3DGS 不再只是 Novel View Synthesis 表示，而可以向可编辑资产靠近。

## 在我的项目中的应用

- 项目：**UE 3D Gaussian Splatting 插件**
- 使用位置：
  - Gaussian 数据格式扩展。
  - Normal / Depth 输出 Pass。
  - Gaussian Material Attribute Buffer。
  - PBR Shader 或 Compute Shading Pass。
  - Environment Map / IBL 接入。
  - Offline Visibility / AO Baking。
  - Relighting Debug View。
- 最终决策：
  - 第一版不直接实现完整 R3DG 训练，只先支持 Gaussian 资产携带 Normal、Albedo、Roughness。
  - 先实现可视化：Normal、Albedo、Roughness、AO。
  - 再实现最小 Direct Lighting + Environment Lighting。
  - Visibility 先使用离线 AO 或低分辨率方向采样缓存。
  - 后续再评估 Point-based BVH Ray Tracing 和 Per-Gaussian Visibility Cache。

建议分阶段实现：

```text
Stage 1: 读取并显示 Normal / Albedo / Roughness
Stage 2: Gaussian-level PBR Direct Lighting
Stage 3: Environment Map Lighting
Stage 4: AO / Visibility Cache
Stage 5: Relighting 和多物体组合阴影
```

## 容易混淆的概念

### 与 @ref(ch-rk-pbr-overview, text="Physically Based Rendering") 的区别

| 对比项 | Gaussian PBR | Physically Based Rendering |
|---|---|---|
| 定义 | 在 3D Gaussian primitive 上执行 PBR | 更广义的物理化渲染方法 |
| 着色单位 | Gaussian | Pixel、Surface Point、Path Vertex 等 |
| 依赖几何 | 软点云 / Gaussian Primitive | Mesh、Surface、Volume 都可以 |
| 主要目标 | 让 3DGS 可重光照 | 让材质和光照响应物理合理 |
| 使用场景 | Relightable 3DGS、点基渲染 | 游戏引擎、离线渲染、DCC 材质系统 |

### 与 **3D Gaussian Splatting** 的区别

| 对比项 | Gaussian PBR | 原始 3D Gaussian Splatting |
|---|---|---|
| Gaussian 颜色 | 由 BRDF 和光照计算得到 | 直接优化外观颜色或 SH |
| 是否可重光照 | 可以 | 通常不可以 |
| 是否显式材质 | 是，包含 Albedo / Roughness 等 | 通常没有 |
| 是否需要 Normal | 需要 | 原始 NVS 不一定需要 |
| 阴影来源 | Visibility / Ray Tracing | 通常被烘在颜色里 |
| 目标 | 可编辑、可重光照的点云资产 | 高质量 Novel View Synthesis |

### 与 **Inverse Rendering** 的区别

| 对比项 | Gaussian PBR | Inverse Rendering |
|---|---|---|
| 定义 | 一种在 Gaussian 上执行 PBR 的表示和渲染方式 | 从图像反推几何、材质和光照的任务 |
| 关系 | 可以作为 Inverse Rendering 的输出表示 | 可以用来训练 Gaussian PBR 所需属性 |
| 输入重点 | Gaussian 属性、光照、Visibility | 多视角图像和监督信号 |
| 输出重点 | PBR 渲染结果 | Normal、BRDF、Lighting、Visibility 等 |

### 与 **Point-Based Ray Tracing** 的区别

| 对比项 | Gaussian PBR | Point-Based Ray Tracing |
|---|---|---|
| 定义 | 对 Gaussian 执行基于材质和光照的着色 | 在点基 / Gaussian 表示上追踪射线 |
| 作用 | 计算 $\boldsymbol{c}'_i$ | 计算 Visibility、AO、遮挡 |
| 是否必须运行时执行 | 不一定 | R3DG 中主要用于预计算 |
| 关系 | 需要 Visibility 才能产生可信阴影 | 为 Gaussian PBR 提供 Visibility |

### 与 Deferred PBR 的区别

| 对比项 | Gaussian PBR | Deferred PBR |
|---|---|---|
| 着色单位 | Gaussian Primitive | 屏幕像素 / G-Buffer |
| 数据来源 | Per-Gaussian 材质属性 | Pixel G-Buffer 属性 |
| 优点 | 贴合 3DGS 数据结构 | 贴合传统实时渲染管线 |
| 难点 | Gaussian 与表面不完全一致 | 半透明 Splatting 和多层混合较难 |
| 适合场景 | Relightable 3DGS | Mesh / Surface-heavy 场景 |

## 常见误解

### 误解一

错误理解：只要给 3DGS 加一张颜色贴图或乘一个环境光颜色，就是 Gaussian PBR。

正确理解：

Gaussian PBR 至少需要显式材质参数、法线和光照模型。只调整外观颜色没有真正分解材质和光照。

### 误解二

错误理解：Gaussian PBR 等价于把 3DGS 转成 Mesh 后做 PBR。

正确理解：

Gaussian PBR 的核心是直接在 Gaussian primitive 上做 PBR，不依赖 Mesh 提取。Mesh 化可以是另一条路线，但会改变表示和管线。

### 误解三

错误理解：有 BRDF 就能自然产生阴影。

正确理解：

BRDF 决定表面如何反射到达的光，Visibility 决定光是否能到达。没有 Visibility，Relighting 很难产生可信遮挡和阴影。

### 误解四

错误理解：Per-Gaussian Indirect Light 越强越好。

正确理解：

Per-Gaussian Indirect Light 表达力太强时，可能会吸收材质和直接光误差，导致分解不稳定。它需要与全局 Environment Map、Visibility 和正则约束配合。

### 误解五

错误理解：Gaussian PBR 可以直接实时处理任意动态场景。

正确理解：

R3DG 的 Visibility 依赖静态场景预计算。动态物体、动态拓扑或大规模交互编辑会要求更新 Visibility 和加速结构，成本可能很高。

## 优点

- 保留 3DGS 显式表示和可编辑性。
- 不需要先把 Gaussian 点云转成 Mesh。
- 可以支持重光照和材质编辑。
- 可以表达 Albedo、Roughness、Normal 等图形管线常见属性。
- 与 Environment Map、BRDF、AO、Visibility 等 PBR 组件兼容。
- 比全局 Neural Field 查询更贴合 Gaussian 数据结构。
- 可以与 Point-based Ray Tracing 结合，产生新光照下的阴影。
- 有潜力把 3DGS 资产接入实时引擎材质系统。

## 局限性

### 论文说明的局限

- 当前管线主要面向静态物体和静态场景。
- 大规模场景中每个 Gaussian 都采样 Rays 并执行 PBR，会拖慢优化。
- 作者认为 Deferred Rendering 可能是未来缓解大规模性能问题的方向。
- 几何质量仍可通过 MVS 等方法进一步提升。

### 我发现的局限

- Gaussian 的中心和尺度不一定对应真实表面点，PBR 的几何基础比 Mesh 表面更弱。
- Normal 估计质量会直接影响材质和光照分解。
- Visibility Cache 需要额外存储，采样方向数越多显存越高。
- 动态场景需要更新 BVH 和 Visibility，成本不明确。
- Per-Gaussian Indirect Light 可能保留原场景光照，使组合场景的间接光不完全一致。
- Gaussian 级 PBR 和屏幕像素级 PBR 的结果不完全等价。
- 大规模场景可能需要 Deferred / Tiled / Clustered 改造，不能直接照搬论文训练管线。

### 改进方向

- 将 Gaussian PBR 改造成 Deferred Shading：先输出多层或合成后的 G-Buffer，再做屏幕空间 PBR。
- 对 Visibility Cache 使用方向压缩、SH、Octahedral Map 或低秩表示。
- 将 Per-Gaussian Indirect Light 与 Scene-level GI 分离，避免原场景光照残留。
- 使用 MVS 或 Surface-aligned Gaussian 改善 Normal 和几何一致性。
- 与 Cluster-based LOD 结合，只对当前可见或重要 Cluster 计算高质量 PBR。

## 适用场景

- Relightable 3D Gaussian Splatting。
- 静态物体扫描资产重光照。
- 多物体组合后的阴影和环境光重估计。
- 3DGS 材质分解和可编辑资产构建。
- 数字孪生和产品展示中的环境光替换。
- 游戏引擎中 3DGS 资产的 PBR 化实验。
- 离线烘焙 Gaussian Albedo / Roughness / Normal / AO。
- 研究点基表示如何接入传统 PBR 管线。

不太适合单独解决：

- 完整动态 GI。
- 大规模动态可变形场景。
- 高精度镜面反射和折射。
- 强透明、体积散射、头发、布料等复杂材质。
- 需要严格几何交点的 Ray Tracing 效果。

## 来源与证据

### 来源一

- 来源：@ref(ch-rk-relightable-3dgs, text="Relightable 3D Gaussians") [@gao2024relightable]
- 位置：第 5–8 页 / Section 3.2–3.3 / Figure 2 / Equation 7–10
- 支持的结论：
  - 每个 Gaussian 会增加 Normal、BRDF 参数和 Incident Light。
  - PBR Color 在 Gaussian 级别计算。
  - 计算后的 PBR Color 再通过 Alpha Blending 合成图像。
  - Direct Light 使用全局 Environment Map，Indirect Light 使用 Per-Gaussian 表示。

### 来源二

- 来源：@ref(ch-rk-relightable-3dgs, text="Relightable 3D Gaussians") [@gao2024relightable]
- 位置：第 8–10 页 / Section 4.1–4.3 / Figure 3 / Equation 13–15
- 支持的结论：
  - Gaussian PBR 需要 Visibility 才能产生可信阴影。
  - 作者使用 BVH 上的 Point-based Ray Tracing 预计算 Visibility。
  - Visibility 用于直接光遮挡和多物体组合后的 Relighting。

### 来源三

- 来源：@ref(ch-rk-pbr-overview, text="Physically Based Rendering")
- 位置：数学表达 / 核心原理
- 支持的结论：
  - PBR 的基础是 Rendering Equation [@kajiya1986rendering]、BRDF、Normal、入射光和出射光。
  - Roughness、Albedo、Fresnel、Specular、Diffuse 等参数决定材质光照响应。
  - Gaussian PBR 是把这些 PBR 组件应用到 Gaussian primitive 上，而不是改变 PBR 的基本思想。

## 不同来源的观点

### 共同结论

- PBR 的核心是把材质和光照响应建模为可解释的物理近似。
- 3DGS 的原始外观颜色不足以支持真实重光照。
- 要让 3DGS 可重光照，必须引入 Normal、BRDF 和光照分解。
- Visibility 是阴影和遮挡可信度的关键。

### 存在差异的地方

- 传统 PBR 通常基于 Mesh Surface 或 Pixel G-Buffer。
- R3DG 将 PBR 移到 Gaussian primitive 级别。
- 传统引擎的 PBR 常依赖实时光源、Shadow Map、Reflection Probe 和 G-Buffer。
- R3DG 依赖离线优化、Point-based Ray Tracing 和预计算 Visibility。
- 传统 PBR 的材质通常由美术创建；Gaussian PBR 中的材质通常需要从多视角图像反演得到。

### 我的判断

- Gaussian PBR 是 3DGS 进入游戏引擎材质系统的重要方向，但它还不是成熟生产方案。
- 第一阶段工程落地不应追求完整 R3DG，而应先解决：
  - Normal 输出（参见 @ref(ch-rk-gs-normal-rendering, text="Gaussian Splat 法线渲染笔记")）；
  - Albedo / Roughness 存储；
  - 最小 PBR Shader；
  - AO / Visibility 可视化。
- 真正困难的部分不是 BRDF 公式，而是：
  - Gaussian 几何是否足够像表面；
  - Visibility 如何存储和更新；
  - 间接光如何避免残留原场景；
  - 如何在大规模场景中控制每 Gaussian PBR 成本。
- 长期看，Gaussian PBR 需要和 @ref(ch-rk-gaussian-cluster, text="Gaussian Cluster")、@ref(ch-rk-screen-space-footprint, text="Screen-Space Footprint")、@ref(ch-rk-virtualized-3dgs, text="Virtualized 3D Gaussians") 结合，才可能成为实时系统。

## 尚未解决的问题

- Per-Gaussian Visibility 应该用多少个方向采样才够？
- Visibility Cache 应该使用二值、灰度 Transmittance，还是 SH / Octahedral 压缩？
- Gaussian PBR 是否应该发生在 Primitive 级，还是应该转成某种 Deferred G-Buffer 后在像素级执行？
- 对强镜面物体，Per-Gaussian Roughness 和 Normal 是否足够表达高频反射？
- 多物体组合后，原有 Per-Gaussian Indirect Light 应该如何更新或丢弃？
- 动态光源是否只需要更新 Direct Light，还是也要更新 Indirect Light？
- 动态物体和非刚性变形下，Point-based BVH 和 Visibility 如何实时更新？
- 在 UE 中，Gaussian PBR 应该接入现有 Material / Lighting 系统，还是独立实现专用 Pass？
- Gaussian 的透明 Alpha Blending 与传统 Deferred PBR 的 G-Buffer 写入如何兼容？
- 如果同时使用 Cluster-based LOD，粗层 Gaussian 的材质属性如何从细层聚合？

## 相关概念与延伸导航

- **PBR 理论基础**：@ref(ch-rk-pbr-overview, text="Physically Based Rendering") · @ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF — DFG 项") · @ref(ch-rk-disney-pbs, text="Physically-Based Shading at Disney") · @ref(ch-rk-pbr-map, text="PBR 白皮书知识地图") · @ref(physically-based-rendering::sec-texel-post, text="基于物理的渲染（PBR）")
- **3DGS 专题联动**：@ref(ch-rk-relightable-3dgs, text="Relightable 3D Gaussians") · @ref(ch-rk-gs-normal-rendering, text="Gaussian Splat 法线渲染笔记") · @ref(ch-rk-gaussian-cluster, text="Gaussian Cluster") · @ref(ch-rk-screen-space-footprint, text="Screen-Space Footprint") · @ref(ch-rk-virtualized-3dgs, text="Virtualized 3D Gaussians")
- **预计算与数学基础**：@ref(ch-rk-prt, text="Precomputation-Based Rendering") · @ref(quaternions-and-3d-rotation::sec-texel-post, text="四元数与三维旋转") · @ref(math-probability::sec-prob-multivariate, text="多维随机变量与多元正态分布") · @ref(math-optimization::ch-opt-numerical, text="数值优化算法")
- **参考文献**：[@gao2024relightable] · [@kerbl2023gaussians] · [@burley2012physically] · [@kajiya1986rendering]
