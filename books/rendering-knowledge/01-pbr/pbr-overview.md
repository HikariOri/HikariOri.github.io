---
id: ch-rk-pbr-overview
title: "Physically Based Rendering（PBR 核心概念）"
tags: ["pbr", "rendering"]
---

# Physically Based Rendering（PBR 核心概念）

## 一句话解释

**Physically Based Rendering（PBR）是一套用物理上合理的光照、材质和能量约束来生成图像的渲染方法。**

它的目标不是「完全模拟真实世界」，而是让材质在不同灯光、视角和环境下表现稳定、可信，并且让美术参数更接近真实材质属性。

## 直觉理解

不使用复杂术语时，可以把 PBR 理解为：

**不要为每盏灯、每个场景、每个角度单独调材质，而是让材质像真实物体一样对光做出一致反应。**

传统做法里，一个「塑料球」可能在 A 场景里调得很好，但换一张 HDR 环境贴图、换一个角度或换一个灯光强度后就不对了。PBR 想把材质拆成更稳定的属性：

- 它本身是什么颜色；
- 它是不是金属；
- 表面有多粗糙；
- 它反射多少光；
- 光从哪个方向来，又从哪个方向看。

这样，一个材质不再只是「当前截图里看起来对」，而是尽量在各种光照条件下都保持合理。

## 为什么需要它

### 核心问题

PBR 解决的是：

**如何让材质、灯光和相机视角解耦，使资产在不同环境中保持一致、可信、可复用。**

没有 PBR 时，常见问题是：

- 美术用 `SpecularColor`、`SpecularPower` 之类参数反复调高光，但这些参数和真实材质属性关系弱。
- 同一个材质在室内、室外、HDRI、点光、面积光下表现差异很大。
- 材质库难以复用，换场景就要重调。
- 多个材质模型并存，金属、塑料、布料、涂层各自一套参数，工作流复杂。
- 直接光和环境光下的材质响应不一致。

### 现有方法的不足

传统经验模型可以便宜地做出「像高光」的效果，例如 Phong 或 Blinn-Phong，但它们通常缺少这些约束：

- 不保证能量守恒，可能反射出比入射光更多的能量。
- Fresnel 效应不自然，掠射角反射常常不对。
- 粗糙度、高光大小、反射强度容易混在一个参数里。
- 非金属和金属材质的差异需要靠美术经验手调。
- 难以和 IBL、材质分层、G-Buffer、面积光等现代渲染系统稳定结合。

PBR 的价值就是把这些经验调参收束成一组更物理、更稳定的规则。

## 正式定义

### 它是什么

Physically Based Rendering 是一类渲染方法的统称。它通常要求材质和光照模型尽量满足：

- **能量守恒**：表面反射和散射出去的能量不应大于入射能量。
- **Fresnel 效应**：表面反射率随视角变化，掠射角通常反射更强。
- **BRDF 合理性**：反射函数非负、尽量满足互易性，并能描述不同入射/出射方向的光能分布。
- **物理语义参数**：材质参数接近真实属性，如 base color、roughness、metallic、IOR、clearcoat。
- **光照一致性**：直接光、面积光和环境光下使用一致的材质语义。

在实时渲染中，PBR 常常指 **metallic-roughness 工作流 + microfacet BRDF + IBL** 这一套工程化组合。

### PBR 与 PBS

Strictly speaking：

- **Physically Based Rendering（PBR）** 更偏整个渲染系统，包括光源、材质、相机、积分、色彩管理等。
- **Physically Based Shading（PBS）** 更偏材质和光照模型，尤其是 BRDF / BSDF。

在游戏引擎和 DCC 工具里，两者经常混用。这里把 PBR 当作更大的概念，把 PBS 看作 PBR 的核心组成部分。

## 核心原理

### 1. 用 BRDF 描述材质如何反射光

BRDF 回答的问题是：

**给定一个入射方向和一个观察方向，表面会把多少入射光反射到观察方向？**

在 PBR 中，材质不只是一个颜色贴图，而是一个反射函数。这个函数会受到法线、视线、光线、粗糙度、金属度、Fresnel、几何遮蔽等因素影响。

### 2. 能量守恒限制 diffuse 和 specular 的分配

真实表面不会凭空制造能量。入射光到达表面后，一部分被镜面反射，一部分进入表面内部后以漫反射形式散射出来，另一部分可能被吸收。

因此 PBR 里常见的思路是：

- Fresnel 决定某个角度下有多少光进入 specular；
- 剩余能量才进入 diffuse；
- 金属通常没有传统意义上的 diffuse，反射颜色会被 baseColor 染色；
- 非金属有 diffuse，且 $F_0$ 通常较低。

### 3. Microfacet 把粗糙表面看作许多微小镜面

Microfacet 模型把粗糙表面看作大量朝向不同的小镜面。一个粗糙表面不是「没有镜面反射」，而是小镜面朝向分散，导致高光变宽、变暗、尾部更长。

Cook-Torrance / GGX [@cook1982reflectance; @trowbridge1975average; @walter2007microfacet] 是现代实时 PBR 最常见的组合（细节拆解参见 @ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF — DFG 项")）：

- $D$：微表面法线分布，决定高光形状，见 @ref(ch-rk-pbr-ndf, text="PBR 法线分布函数 NDF")；
- $F$：Fresnel，决定角度相关反射率，见 @ref(ch-rk-pbr-optics-fresnel, text="PBR 光学与 Fresnel")；
- $G$：几何遮蔽/阴影，决定微表面之间的遮挡，见 @ref(ch-rk-pbr-geometry-g, text="PBR 几何遮蔽函数 G")。

### 4. Roughness 是表面微结构的主要艺术控制

Roughness 控制微表面法线分布的宽度：

- roughness 低：小镜面方向集中，高光小而锐利；
- roughness 高：小镜面方向分散，高光大而柔，反射更模糊。

Disney [@burley2012physically] 和 UE4 [@karis2013real] 都使用类似的重参数化：

$$
\alpha = \mathrm{roughness}^2
$$ {#eq-rk-pbr-roughness-remap}

这样 roughness 滑杆在视觉上更接近感知线性，也更适合材质插值和 layer blending。

### 5. Metallic-Roughness 工作流把常见错误封装掉

实时 PBR 中常见参数是：

- `BaseColor`
- `Metallic`
- `Roughness`
- `Normal`
- `AmbientOcclusion`

它的好处不是最物理，而是更不容易调错：

- 非金属的反射率通常由模型约束，不让美术随意画成彩色高反射。
- 金属的 specular 被 baseColor 染色，diffuse 基本消失。
- Roughness 成为主要的高光形状控制，不再把颜色和高光强度混在一起。

### 6. IBL 和面积光是 PBR 材质的重要配套

PBR 材质需要合理的光照环境。一个 plausible shiny material 如果只被点光照亮，高光可能只是一个很小的亮点；美术可能会错误地提高 roughness 去「假装灯变大」，这会破坏材质本身。

因此现代 PBR 系统通常需要：

- HDR 环境贴图；
- diffuse irradiance（常借助低阶球谐表示，见 @ref(ch-rk-prt, text="Precomputation-Based Rendering")）；
- specular prefiltered environment map；
- BRDF LUT（见 @ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4")）；
- 物理衰减或近似物理衰减的光源；
- 面积光或面积光近似。

## 数学表达 {#sec-rk-pbr-math}

### 渲染方程的表面反射形式

渲染方程由 Kajiya 提出 [@kajiya1986rendering]，球面立体角积分基础可参阅 @ref(math-analysis::sec-va-surface-integrals, text="曲面积分") 与 @ref(math-probability::sec-prob-monte-carlo, text="蒙特卡洛方法")：

$$
L_o\left(\mathbf{p}, \omega_o\right) = L_e\left(\mathbf{p}, \omega_o\right) + \int_{\Omega} f_r\left(\mathbf{p}, \omega_i, \omega_o\right) L_i\left(\mathbf{p}, \omega_i\right) \left(\mathbf{n} \cdot \omega_i\right) \, \mathrm{d}\omega_i
$$ {#eq-rk-pbr-rendering-eq}

符号含义：

- $L_o$：从点 $\mathbf{p}$ 沿观察方向 $\omega_o$ 离开的辐射亮度。
- $L_e$：表面自发光项。
- $f_r$：BRDF，描述入射光如何反射到观察方向。
- $L_i$：从入射方向 $\omega_i$ 到达表面的光。
- $\mathbf{n}$：表面法线。
- $\Omega$：法线半球方向集合。

### Lambert Diffuse

$$
f_d = \frac{c_{\mathrm{diff}}}{\pi}
$$ {#eq-rk-pbr-lambert}

符号含义：

- $c_{\mathrm{diff}}$：漫反射颜色或 diffuse albedo。
- $\pi$：归一化项，使半球积分满足能量约束。

### Cook-Torrance Microfacet Specular

[@cook1982reflectance; @walter2007microfacet]：

$$
f_s\left(\mathbf{l}, \mathbf{v}\right) = \frac{D\left(\mathbf{h}\right) F\left(\mathbf{v}, \mathbf{h}\right) G\left(\mathbf{l}, \mathbf{v}, \mathbf{h}\right)}{4\left(\mathbf{n} \cdot \mathbf{l}\right)\left(\mathbf{n} \cdot \mathbf{v}\right)}
$$ {#eq-rk-pbr-cook-torrance}

符号含义：

- $\mathbf{l}$：光照方向。
- $\mathbf{v}$：观察方向。
- $\mathbf{h}$：半程向量。
- $D$：Normal Distribution Function。
- $F$：Fresnel 项。
- $G$：Geometry / Masking-Shadowing 项。

### GGX / Trowbridge-Reitz NDF

[@trowbridge1975average; @walter2007microfacet]：

$$
D\left(\mathbf{h}\right) = \frac{\alpha^2}{\pi \left[ \left(\mathbf{n} \cdot \mathbf{h}\right)^2 \left(\alpha^2 - 1\right) + 1 \right]^2}
$$ {#eq-rk-pbr-ggx}

$$
\alpha = \mathrm{roughness}^2
$$

### Schlick Fresnel

[@schlick1994inexpensive]：

$$
F\left(\mathbf{v}, \mathbf{h}\right) = F_0 + \left(1 - F_0\right)\left(1 - \mathbf{v} \cdot \mathbf{h}\right)^5
$$ {#eq-rk-pbr-schlick}

符号含义：

- $F_0$：正入射时的反射率。
- $\mathbf{v} \cdot \mathbf{h}$：视线与半程向量的夹角余弦。

## 推导过程

1. 从渲染方程开始，目标是计算某个表面点沿观察方向的出射光。
2. 把表面反射行为封装进 BRDF：漫反射项描述进入表面后重新散射的光，镜面项描述表面反射。
3. 对 diffuse 使用 Lambert 或更复杂的 diffuse 模型，保证能量归一化。
4. 对 specular 使用 microfacet：用 $D$ 表示微表面朝向分布，用 $F$ 表示角度相关反射，用 $G$ 表示微表面遮蔽。
5. 用 roughness 控制 $D$ 的宽度，用 metallic 决定 diffuse/specular 的能量分配和颜色来源。
6. 在实时系统中，对直接光逐光源计算，对 IBL 使用预积分、prefiltered cubemap 和 BRDF LUT 近似积分。

## 图示

```mermaid
flowchart TD
    A["材质参数<br/>BaseColor / Metallic / Roughness"] --> B["BRDF"]
    C["几何信息<br/>Normal / View / Light"] --> B
    D["直接光<br/>Point / Directional / Area"] --> E["Lighting Integral"]
    F["环境光<br/>IBL / Prefiltered Cubemap / BRDF LUT"] --> E
    B --> E
    E --> G["出射光 Lo"]
    G --> H["Tone Mapping / Color Management"]
    H --> I["最终像素颜色"]
```

```mermaid
flowchart LR
    A["入射光"] --> B{"表面"}
    B --> C["Specular<br/>表面反射"]
    B --> D["Diffuse<br/>进入表面后散射"]
    B --> E["Absorption<br/>被吸收"]
    C --> F["Fresnel 控制角度变化"]
    D --> G["BaseColor 控制颜色"]
```

## 示例

### 简单示例

同一个红色塑料球：

- 在传统经验模型中，可能需要分别调 diffuse、specular color、shininess，换灯光后还要重新调。
- 在 PBR 中，可以设置 `BaseColor = red`、`Metallic = 0`、`Roughness = 0.4`，材质会在不同光照下保持更稳定的塑料感。

### 实际示例

UE4 早期 PBR 模型使用：

- Lambert diffuse；
- Cook-Torrance microfacet specular；
- GGX / Trowbridge-Reitz NDF；
- Schlick Fresnel；
- Split-Sum IBL；
- `BaseColor / Metallic / Roughness / Cavity` 材质参数。

这个组合成为许多实时引擎和 DCC 工具的工程基线。

### 反例

把一个非金属木头材质的 specular 画成强烈彩色反射，或者让 roughness 和高光颜色一起承担「看起来更亮」的功能，都不是好的 PBR 工作流。

正确做法通常是：

- 木头的 base color 可以有颜色；
- 非金属的 $F_0$ 应保持在合理范围；
- 高光形状主要由 roughness 控制；
- 明暗主要由光照、曝光、材质 albedo 和环境反射共同决定。

## 代码实现

```text
function ShadePBR(surface, light, view):
    n = normalize(surface.normal)
    v = normalize(view.position - surface.position)
    l = normalize(light.position - surface.position)
    h = normalize(v + l)

    baseColor = surface.baseColor
    metallic = surface.metallic
    roughness = clamp(surface.roughness, 0.04, 1.0)
    alpha = roughness * roughness

    F0 = mix(vec3(0.04), baseColor, metallic)
    F = FresnelSchlick(F0, dot(v, h))
    D = GGX(alpha, dot(n, h))
    G = SmithGeometry(alpha, dot(n, v), dot(n, l))

    specular = D * F * G / max(4 * dot(n, v) * dot(n, l), epsilon)

    # 教学/LearnOpenGL 常见能量分配启发式；UE4/Disney 直接使用 baseColor * (1 - metallic) / PI
    kd = (1 - F) * (1 - metallic)
    diffuse = kd * baseColor / PI

    return (diffuse + specular) * light.radiance * max(dot(n, l), 0)
```

注意事项：

- 伪代码中调用的是几何遮蔽函数 `SmithGeometry`（即 $G$ 项），随后显式除以 $4\left(\mathbf{n} \cdot \mathbf{v}\right)\left(\mathbf{n} \cdot \mathbf{l}\right)$；若引擎实现使用已经把分母吸收进去的可见性函数 $V = \frac{G}{4\left(\mathbf{n} \cdot \mathbf{l}\right)\left(\mathbf{n} \cdot \mathbf{v}\right)}$（如 `Vis_SmithJointApprox`），则不能再次除以 $4\left(\mathbf{n} \cdot \mathbf{v}\right)\left(\mathbf{n} \cdot \mathbf{l}\right)$，否则会造成双重除法。
- `kd = (1 - F) * (1 - metallic)` 属于常见教学/实时启发式写法（将单方向微表面 Fresnel $F\left(\mathbf{v}, \mathbf{h}\right)$ 近似用于漫反射能量扣减）；UE4 [@karis2013real] 与 Disney [@burley2012physically] 并未对漫反射项乘以 $1 - F$，而是直接按 `1 - metallic` 抑制金属漫反射，再由粗糙度/Disney Diffuse 单独刻画边缘响应。
- 这只是直接光的简化伪代码，没有处理 IBL、clearcoat、sheen、subsurface、multiple scattering compensation、tone mapping 等。
- 实际引擎会对数值稳定性、能量补偿、shadowing、normal map、AO、reflection probe 和 color space 做更多处理。

## 在实际系统中的作用

- 提供统一材质语言，让材质资产能跨场景复用。
- 降低美术调参自由度中的错误空间，减少不物理的高光和颜色。
- 让直接光、IBL、面积光和材质分层使用同一套参数语义。
- 支撑现代引擎的 metallic-roughness 工作流。
- 让资产库、look development、材质层、G-Buffer 和后处理流程更稳定。
- 为真实感渲染中的 shadow、reflection、global illumination、tone mapping 提供一致基础。

## 在我的项目中的应用

- 项目：**图形学知识库**
- 使用位置：理解 @ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4")、@ref(ch-rk-disney-pbs, text="Physically-Based Shading at Disney") 和后续实时渲染笔记。
- 最终决策：先以 UE4 风格 metallic-roughness PBR 作为实时渲染基线，再单独研究 Disney Principled BRDF 中的 clearcoat、sheen、subsurface 等扩展。

潜在实践：

- 实现一个最小 PBR shader demo：direct GGX + prefiltered IBL + BRDF LUT。
- 对比 Lambert、Disney diffuse、Oren-Nayar 在粗糙材质上的表现。
- 对比 Blinn-Phong 和 GGX 在高 roughness / grazing angle 下的高光尾部。

## 容易混淆的概念

### 与 **Phong Shading** 的区别

| 对比项 | Physically Based Rendering | Phong / Blinn-Phong |
|---|---|---|
| 定义 | 一套物理合理的材质、光照和渲染系统 | 经验光照模型 |
| 参数语义 | BaseColor、Metallic、Roughness、IOR 等接近材质属性 | Diffuse、Specular、Shininess 等更偏视觉调参 |
| 能量约束 | 通常考虑能量守恒和 Fresnel | 通常不严格考虑 |
| 使用场景 | 现代实时引擎、离线渲染、DCC 材质系统 | 教学、简单实时渲染、老式管线 |

### 与 **Path Tracing** 的区别

| 对比项 | Physically Based Rendering | Path Tracing |
|---|---|---|
| 定义 | 物理合理的渲染理念和模型集合 | 一种用随机路径积分求解光传输的算法 |
| 重点 | 材质、光照、能量、参数语义 | 全局光照积分求解 |
| 是否必须离线 | 不必须，实时 PBR 很常见 | 通常成本更高，但也可实时近似 |
| 关系 | Path tracing 可以使用 PBR 材质 | Path tracing 是实现 PBR 的一种方式 |

### 与 **Disney Principled BRDF** 的区别

| 对比项 | Physically Based Rendering | Disney Principled BRDF |
|---|---|---|
| 定义 | 更大的渲染范式 | Disney 提出的一套 principled 材质模型 |
| 作用 | 约束整个渲染系统 | 提供可艺术指导的 BRDF 参数化 |
| 使用场景 | 游戏引擎、离线渲染、DCC 工具 | Disney 生产、Blender/glTF/UE 等工作流的思想来源 |

### 与 **Image-Based Lighting** 的区别

| 对比项 | Physically Based Rendering | Image-Based Lighting |
|---|---|---|
| 定义 | 物理合理的材质和光照系统 | 使用环境贴图表示周围入射光 |
| 作用 | 决定材质如何响应光 | 提供来自环境的光照输入 |
| 使用场景 | 整个 shading/rendering 系统 | diffuse irradiance、specular reflection、lookdev proofing |

## 常见误解

### 误解一：PBR 等于照片级真实

错误理解：

只要用了 PBR shader，画面就一定真实。

正确理解：

PBR 只是让材质和光照响应更合理。最终画面还取决于模型、贴图、灯光、曝光、色彩管理、阴影、GI、后处理和美术方向。

### 误解二：PBR 等于严格物理

错误理解：

PBR 参数必须全部是可测量的真实物理量，不能有艺术控制。

正确理解：

Disney 明确强调 principled 模型需要直觉参数和艺术指导。生产中的 PBR 通常是 physically plausible，而不是 physically exact。

### 误解三：Metallic 可以随便画灰

错误理解：

`Metallic = 0.5` 表示一种「半金属」材料。

正确理解：

对大多数纯材质来说 metallic 更接近二值：金属是 1，非金属是 0。中间值常用于材质混合、边缘污染、贴图过滤或真实混合材料，但不应随便用来调亮。

### 误解四：Roughness 是反射强度

错误理解：

roughness 越高，反射越少。

正确理解：

roughness 主要控制反射分布形状。粗糙表面会把反射能量分散到更宽的方向范围里，看起来更暗更模糊，但不等于能量凭空消失。

### 误解五：用了 PBR 就不需要好灯光

错误理解：

材质物理合理后，灯光随便打也会好看。

正确理解：

PBR 材质非常依赖合理光照。IBL、面积光、曝光、色彩管理和 shadow 都会直接影响最终可信度。

## 优点

- 材质跨场景、跨光照更稳定。
- 参数更接近真实材质属性，美术工作流更统一。
- 易于建立可复用材质库。
- 与 HDR、IBL、面积光、材质分层、G-Buffer 等现代渲染系统兼容。
- 减少传统经验参数带来的错误调法。
- 能同时服务离线渲染和实时渲染，只是近似程度不同。

## 局限性

- PBR 不保证真实，只保证更合理；输入贴图和灯光错误时依旧会错。
- 实时 PBR 依赖大量近似，例如 Split-Sum IBL、prefiltered cubemap、BRDF LUT、shadow approximation。
- 常见 metallic-roughness 模型对布料、皮肤、头发、薄膜干涉、半透明、次表面散射等材质不够完整。
- 多层材质、clearcoat、sheen、subsurface、iridescence 需要额外模型和能量处理。
- 色彩管理、单位、曝光、HDR 范围不正确时，PBR 参数也会失去意义。
- 物理合理参数可能限制艺术夸张，需要在风格化项目中主动设计偏离规则的方式。

## 适用场景

- 现代游戏引擎材质系统。
- 影视动画和离线渲染材质开发。
- DCC 工具和材质库制作。
- glTF / USD 等资产交换工作流。
- IBL look development。
- 需要跨环境复用材质的实时可视化、数字孪生、AR/VR。

不太适合单独解决：

- 完整全局光照；
- 复杂体渲染；
- 风格化 NPR；
- 需要艺术上故意违背物理的材质。

## 来源与证据

### 来源一

- 来源：@ref(ch-rk-disney-pbs, text="Physically-Based Shading at Disney")
- 位置：第 12-15 页 / Section 5.1-5.4
- 支持的结论：PBR/PBS 在生产中不是追求严格物理参数，而是设计少量、直觉、稳定、可插值的 principled 参数；roughness、GGX/GTR、sheen、clearcoat 等来自实测 BRDF 和生产需求。

### 来源二

- 来源：@ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4")
- 位置：第 1-5 页 / Introduction / Diffuse BRDF / Microfacet Specular BRDF / IBL
- 支持的结论：实时 PBR 的关键是把少量材质参数、Cook-Torrance + GGX、Split-Sum IBL、材质分层和面积光近似组合成一个可实时运行的工程系统。

### 来源三

- 来源：@ref(ch-rk-rendering-pipeline, text="细说图形学渲染管线")
- 位置：第 20-27 页 / Fragment Shader / Textures / Normal Mapping；第 29-31 页 / Shadows
- 支持的结论：PBR 通常发生在片段着色器/像素处理阶段，并依赖纹理、法线、阴影、环境光等管线输入。

## 不同来源的观点

### 共同结论

- PBR 的重点不是单个公式，而是一整套材质、光照和工作流约束。
- Roughness 是现代 PBR 中最核心的艺术参数之一。
- GGX / Trowbridge-Reitz 的长尾 specular 比传统 Blinn-Phong 更适合真实材质。
- 材质参数必须可控、稳定、可插值，才能用于真实生产。
- IBL 和面积光是 PBR 材质可信的重要配套。

### 存在差异的地方

- Disney 更关注离线电影生产、实测 BRDF、材质层和艺术指导，因此参数更丰富，例如 sheen、clearcoat、anisotropic。
- UE4 更关注实时性能、G-Buffer 成本和美术易用性，因此基础参数更少，使用 Split-Sum IBL 等工程近似。
- 入门渲染管线文章更多解释 PBR 所在的管线位置，不深入 BRDF 推导和生产工作流。

### 我的判断

PBR 最重要的不是「用了哪条 GGX 公式」，而是把以下几件事合在一起：

- 合理的 BRDF；
- 物理语义的材质参数；
- 稳定的 IBL 和直接光处理；
- 线性/HDR/曝光/色彩管理；
- 美术能理解并复用的工作流。

只实现其中一项，不能算完整的 PBR 系统。

## 尚未解决的问题

- [ ] Disney Principled BRDF、UE4 BRDF、Blender Principled BSDF、glTF metallic-roughness 的参数语义有哪些精确差异？
- [ ] 实时引擎中 multiple scattering energy compensation 如何影响高 roughness 金属？
- [ ] Direct lighting 和 IBL 中 roughness remap 的差异应该怎样统一验证？
- [ ] Clearcoat、sheen、subsurface、iridescence 在现代 PBR 中应如何组合并保持能量合理？
- [ ] PBR 材质在 3D Gaussian Splatting 或点基渲染中的进阶表达（基础框架已整理见 @ref(ch-rk-gaussian-pbr, text="Gaussian PBR") 与 @ref(ch-rk-relightable-3dgs, text="Relightable 3D Gaussians")），如何进一步实现实时动态重光照？

## 相关概念与延伸阅读

### 前置知识

- @ref(ch-rk-rendering-pipeline, text="细说图形学渲染管线") · @ref(games101-shading::sec-texel-post, text="GAMES101：着色与纹理")
- @ref(ch-rk-games101, text="GAMES101 核心知识精要") · @ref(games101-materials-and-appearances::sec-texel-post, text="GAMES101：材质与外观")
- @ref(math-analysis::sec-va-surface-integrals, text="曲面积分") · @ref(math-probability::sec-prob-monte-carlo, text="蒙特卡洛方法")

### 组成部分

- @ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF — DFG 项")
- @ref(ch-rk-pbr-ndf, text="PBR 法线分布函数 NDF")
- @ref(ch-rk-pbr-optics-fresnel, text="PBR 光学与 Fresnel")
- @ref(ch-rk-pbr-geometry-g, text="PBR 几何遮蔽函数 G")
- @ref(ch-rk-disney-pbs, text="Physically-Based Shading at Disney")
- @ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4")

### 延伸与专题导航

- 本书主题地图：@ref(ch-rk-pbr-map, text="PBR 白皮书知识地图") · @ref(ch-rk-pbr-whitepaper-index, text="毛星云《PBR 白皮书》阅读索引")
- 3DGS 结合：@ref(ch-rk-gaussian-pbr, text="Gaussian PBR") · @ref(ch-rk-relightable-3dgs, text="Relightable 3D Gaussians")
- 预计算光照：@ref(ch-rk-prt, text="Precomputation-Based Rendering")
- 站内专题与速查：@ref(physically-based-rendering::sec-texel-post, text="基于物理的渲染（PBR）") · @ref(notes::ch-notes-ue4-real-shading, text="UE4 实时着色速查笔记")
- 经典教材与论文：[@pharr2023pbrt] · [@akenine2018rtr4] · [@cook1982reflectance] · [@heitz2014understanding]
