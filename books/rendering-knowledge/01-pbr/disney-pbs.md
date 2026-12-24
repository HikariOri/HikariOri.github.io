---
id: ch-rk-disney-pbs
title: "Physically-Based Shading at Disney（论文精读）"
tags: ["siggraph-2012"]
---

# Physically-Based Shading at Disney（论文精读）

## 一句话总结

Brent Burley 这篇 SIGGRAPH 2012 课程讲义 [@burley2012physically] 总结了 Disney 如何从 MERL 100 实测 BRDF [@matusik2003data] 中提炼出一套「principled」材质模型：不用追求严格物理参数，而是用少量 0–1 的直觉参数、GTR/GGX specular、经验 diffuse retroreflection、sheen、clearcoat 和材质 layer，得到既稳定、可插值、可艺术指导，又能用于《Wreck-It Ralph》生产的统一 BRDF。

## 为什么阅读

- UE4 的 `BaseColor / Metallic / Roughness` 工作流明显受 Disney principled BRDF 启发 [@karis2013real]，读它能理解现代 PBR 材质参数背后的源头。
- 这篇文章不是只给公式，而是从实测 BRDF、工具、艺术家控制和生产经验出发，解释为什么要这样设计材质模型。
- 我希望把 Disney BRDF 与 @ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4") 及 @ref(physically-based-rendering::sec-texel-post, text="基于物理的渲染（PBR）") 对照起来，看离线动画电影和实时引擎分别做了哪些取舍。

## 文章要解决的问题

### 背景

Disney 在《Tangled》中已经成功使用了物理化的头发 shading，但其他材质仍依赖传统 ad-hoc 模型和点光源。这样会导致：

- 头发和普通材质的光照响应不一致；
- 材质参数复杂，艺术家需要大量调试；
- 不同环境和灯光下材质表现不稳定；
- look development 和 lighting 之间容易反复返工。

作者希望为更广泛的材质建立一套统一、可控、可生产的物理化 shading 模型。

### 核心问题

如何设计一个既基于实测材料和物理 BRDF，又足够简单、直觉、稳定、可插值、可用于材质分层的反射模型？

更具体地说，这套模型需要：

- 覆盖常见非金属、金属、塑料、涂层、布料等材质；
- 参数足够少，且最好都在 0–1 范围；
- 能让艺术家直接控制，而不是要求他们理解 IOR 等物理量；
- 对任意参数组合都尽量保持 plausible；
- 能在生产中作为材质库和 layer stack 的基础。

### 现有做法的不足

- 让艺术家在多个 BRDF 模型之间选择，会重新带来 parameter explosion。
- 传统 Lambert diffuse 很少能匹配 MERL 数据中的真实 diffuse 变化。
- Beckmann、Blinn-Phong、Gaussian 等传统 specular distribution 的尾部太短，无法表现很多光滑材质的长尾高光。
- 只用严格物理参数，比如 IOR，不够直觉，不适合日常艺术指导。
- 很多 measured BRDF 拟合模型适合数据拟合，但不适合直接操作和材质分层。

## 文章结构

1. 先说明为什么 Disney 需要统一的物理化材质模型。
2. 用 microfacet 框架描述 BRDF，并介绍 MERL 100 与 Disney BRDF Explorer。
3. 从 MERL 数据中观察 diffuse、specular D/F/G、fabric、iridescence 和数据异常。
4. 提出 Disney 「principled」 BRDF 的设计原则、参数和模型细节。
5. 说明材质 layering 与 parameter blending 如何用于《Wreck-It Ralph》生产。
6. 在附录中给出 BRDF 模型历史、GTR 分布推导和 v3 addenda。

## 核心观点

1. 「Physically based」 不等于「只暴露物理参数」；生产系统更需要少量、直觉、稳定的 principled 参数。
2. 实测 BRDF 显示真实材质的 diffuse 和 specular 都比传统模型复杂，尤其是 diffuse retroreflection 和 specular long tail。
3. 粗糙度是连接 diffuse、specular、layer blending 和艺术控制的关键参数，应使用感知更线性的映射。
4. 材质模型必须可插值，否则材质 mask、mipmap、layer blending 都会产生不稳定或不 plausible 的中间结果。
5. 统一 BRDF 的收益不只是画面真实，还包括材质库、交互式 look development、IBL proofing 和 lighting 返工减少。

## 内容概述

### 整体思路

文章的思路可以概括为：

```mermaid
flowchart TD
    A["研究 MERL 100 实测 BRDF"] --> B["用 BRDF Explorer 观察数据"]
    B --> C["发现 diffuse/specular 模型缺口"]
    C --> D["制定 principled 设计原则"]
    D --> E["设计少量直觉参数"]
    E --> F["构建 Disney BRDF"]
    F --> G["支持材质 layer 和参数插值"]
    G --> H["用于 Wreck-It Ralph 生产"]
```

### 输入／前提

- MERL 100 isotropic BRDF 实测数据。
- microfacet BRDF 框架：$D$、$F$、$G$ 与 diffuse 项。
- Disney 自研 BRDF Explorer，用于比较 measured BRDF 与 analytic BRDF。
- 生产需求：艺术家可控、材质库复用、layer blending、IBL 和 area lights。

### 处理流程／论述线索

1. 将各种 BRDF 放在 microfacet 框架下理解。
2. 用 image slice、polar plot、albedo plot 等方式观察 MERL 数据。
3. 归纳真实材质中的 diffuse retroreflection、specular long tail、grazing Fresnel、fabric sheen 等特征。
4. 基于「principled」原则设计参数，而不是直接暴露严格物理量。
5. 为 diffuse、specular、clearcoat、sheen、anisotropy 等部分分别选择模型。
6. 让所有参数可以 spatially varying，并支持材质 layer mask 插值。
7. 在 Wreck-It Ralph 的 look development 和 lighting 中验证生产价值。

### 输出／结论

- 一套 Disney principled BRDF 参数化。
- 一个可交互编辑和对比 BRDF 的 Disney BRDF Explorer。
- 一套材质 layer 工作流，即 Principled Layers。
- 对实时 PBR 和后续 glTF/Blender/UE 等 metallic-roughness 工作流有深远影响的设计思想。

## 关键内容

### 1. Disney 选择的是「principled」，不是「strictly physical」

**作者的观点：**

作者明确说，这套模型需要可艺术指导，不一定严格物理正确。因此模型遵循五条原则：

1. 使用直觉参数，而不是纯物理参数。
2. 参数数量尽量少。
3. 参数在 plausible 范围内最好是 0–1。
4. 有意义时允许参数超出 plausible 范围。
5. 所有参数组合都应尽量 robust 和 plausible。

**我的理解：**

这正是 Disney BRDF 后来影响巨大的原因。它不是一个「最会拟合 MERL 数据」的模型，而是一个「艺术家可以每天使用」的材质语言。

严格物理模型可能会暴露 IOR、absorption coefficient、mean free path 等参数，但对普通材质创作来说，这些参数太间接。Principled BRDF 把它们压缩成 baseColor、metallic、roughness、clearcoat 等更接近创作意图的控制。

**出处：** 第 12 页 / Section 5.1

### 2. MERL 数据说明 Lambert diffuse 并不够真实

**作者的观点：**

MERL 数据中很少有材料表现为纯 Lambertian diffuse。很多材料在 grazing retroreflection 处会变暗或变亮，而且这种变化与 roughness 强相关：

- smooth surface 更容易在边缘出现 diffuse shadow；
- rough surface 更容易出现 retroreflective peak。

作者认为普通 diffuse Fresnel 只会让边缘更暗，而无法解释粗糙表面的 retroreflection 增强。

**我的理解：**

这解释了 Disney diffuse 模型为什么不是简单 Lambert。真实 diffuse 并不是「常数反照率」，它会受表面粗糙结构、Fresnel refraction、次表面散射等影响。

不过 Disney 没有引入复杂的 full subsurface model，而是用一个 roughness 驱动的经验项去近似这种变化。这个取舍很典型：观察来自实测数据，最终模型服务于生产控制。

**出处：** 第 5–7 页 / Section 4.1；第 14 页 / Section 5.3

### 3. Specular 分布需要长尾，GTR 是对 GGX/TR 的推广

**作者的观点：**

MERL 材质中的 specular lobe 往往有很长的尾部。Beckmann、Blinn-Phong、Gaussian 这类传统分布很难同时匹配尖峰和长尾。GGX/Trowbridge-Reitz 已经有较长尾部，但对一些材料仍不够。

因此作者提出 Generalized-Trowbridge-Reitz（GTR）：

$$
D_{GTR} =
\frac{c}
{(\alpha^2 \cos^2\theta_h + \sin^2\theta_h)^\gamma}
$$

其中 $\gamma=2$ 对应 TR/GGX，$\gamma=1$ 更接近 Berry 分布，有更长尾部。

Disney BRDF 使用两个固定 specular lobes：

- primary specular：GTR2，可各向异性，可用于金属；
- clearcoat specular：GTR1，各向同性，非金属，尾部更宽。

**我的理解：**

UE4 后来采用 GGX，是从这个方向继续工程化。Disney 这里更灵活：主 lobe 用 GGX/GTR2，clearcoat 用 GTR1 表示薄涂层带来的宽尾反射。

GTR 的价值在于让 specular tail 成为模型的一部分，而不是靠额外的 hack 或多层 ad-hoc 高光堆出来。

**出处：** 第 7–8 页 / Section 4.2；第 14–15 页 / Section 5.4；第 24–26 页 / Appendix B

### 4. Roughness 使用平方映射，让插值更接近感知线性

**作者的观点：**

Disney 将微表面分布参数映射为：

$$
\alpha = roughness^2
$$

原因是如果不做这个映射，匹配 shiny materials 时需要非常小且不直觉的 roughness 值；同时，在粗糙和光滑材质之间插值时，很容易始终得到偏粗糙的结果。

**我的理解：**

这是现代 PBR 中非常重要的「小公式」。它不是单纯数学方便，而是为了让 UI slider、材质插值、mask 过滤和 layer blending 更稳定。

也就是说，roughness 的语义首先是艺术控制，其次才被映射进微表面模型。

**出处：** 第 15 页 / Section 5.4 / Figure 16、Figure 19

### 5. Disney 参数集是一个可生产的材质语言

**作者的观点：**

最终模型包含一个 color 参数和十个 scalar 参数：

- `baseColor`
- `subsurface`
- `metallic`
- `specular`
- `specularTint`
- `roughness`
- `anisotropic`
- `sheen`
- `sheenTint`
- `clearcoat`
- `clearcoatGloss`

其中 metallic 在线性混合 dielectric 与 metallic 两种模型；metallic 模型没有 diffuse，并且 incident specular 被 baseColor 染色。specular 代替显式 IOR，在正常范围内映射到 incident specular $[0,0.08]$，大致对应 IOR $[1.0,1.8]$。

**我的理解：**

这个参数集比 UE4 的基础材质更丰富：Disney 保留了 `specularTint`、`anisotropic`、`sheen`、`clearcoat` 等创作控制，而 UE4 为了实时 deferred 和 G-Buffer 成本做了更多删减。

这也说明「principled」不是「参数越少越好」，而是在每个参数都有明确生产价值时才加入。

**出处：** 第 12–13 页 / Section 5.2

### 6. Sheen 来自布料的 grazing 反射缺口

**作者的观点：**

MERL fabric samples 在 grazing angles 有更强、常带颜色的反射。作者在 addenda 中说明，sheen 用一个近似 Schlick Fresnel 形状的额外 lobe 表示：

$$
sheen \cdot (1-\cos\theta_d)^5
$$

并通过 `sheenTint` 将其向 baseColor 染色。

**我的理解：**

Sheen 不是「又一个普通高光」，而是专门补 cloth/fiber 在轮廓处的柔亮反射。它解释了为什么布料材质不能只靠 diffuse + GGX specular 得到自然效果。

**出处：** 第 10–11 页 / Section 4.5；第 26 页 / Addenda / Sheen details

### 7. Clearcoat 是一个特殊的第二 specular lobe

**作者的观点：**

Clearcoat 表示覆盖在基础材质上的薄涂层，例如 polyurethane。它固定 IOR 为 1.5，通过 `clearcoat` 控制强度，通过 `clearcoatGloss` 控制光泽。Clearcoat 使用 isotropic GTR1 lobe，整体能量 scale 对应 $[0,0.25]$。

作者没有从 base layer 中扣除能量，因为这个 layer 的能量相对较小；当 clearcoat 为 0 时，该 lobe 不产生计算成本。

**我的理解：**

这是一个很实用的 production lobe。很多真实材质不是单层表面，而是「底材 + 清漆/涂层」。如果只用一个 roughness 和一个 specular lobe，很难同时表现底材的粗糙反射和涂层的清晰反射。

**出处：** 第 15–16 页 / Section 5.4、5.6；第 26–27 页 / Addenda / Specular G revisited

### 8. 材质参数必须能插值，才能支持 layer workflow

**作者的观点：**

Disney 决定所有参数都需要 spatially varying，因为艺术家需要用 mask 在同一表面上混合不同材料。mask 会被过滤，边缘的中间值也必须保持 plausible。

由于参数都归一化并尽量感知线性，material interpolation 变得稳定。这进一步带来了材质 preset library 和 Photoshop-like layer stack 的工作流。

**我的理解：**

这点和 UE4 文章里的「Perceptually Linear」高度一致。PBR 材质模型不是孤立 shader，而是要服务于贴图、mipmap、mask、材质函数和材质库。

如果参数混合不稳定，材质 layering 就会变成灾难：中间区域可能能量爆炸、变灰、变黑或出现不符合材质语义的状态。

**出处：** 第 16–17 页 / Section 5.7 / Figure 19、Figure 20

### 9. 统一 BRDF 改变了 look development 与 lighting 协作方式

**作者的观点：**

《Wreck-It Ralph》中几乎所有材质都使用 Principled Layers，除了头发仍使用 Tangled 的 hair model。统一模型带来：

- Material Designer 可以使用 g-buffer 进行快速 image-based relighting；
- 材质 preset library 更简单；
- 材质 layer 可以像 Photoshop layer stack 一样构建；
- 所有资产都要用多种 IBL 和旋转 turntable proofing；
- look development 返工显著减少。

Lighting 侧也需要 area lights 和 IBL。作者强调，如果用 point light 照一个 plausible shiny material，高光会只是一个小点；让灯光师通过提高 roughness 来假装面积光，会破坏 PBR 范式。

**我的理解：**

这部分非常重要：材质模型的成功依赖灯光模型同步升级。物理 plausible 材质放在不 plausible 的 lighting 里，会逼迫艺术家破坏材质参数。

这也是为什么 UE4 文章同样强调 area lights、inverse-square falloff 和 IBL。

**出处：** 第 17–19 页 / Section 6.1、6.2

## 关键公式／模型 {#sec-rk-disney-formulas}

### Microfacet BRDF

[@cook1982reflectance; @walter2007microfacet]（组件拆解见 @ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF — DFG 项")）：

$$
f\left(\mathbf{l}, \mathbf{v}\right) = f_d + \frac{D\left(\theta_h\right) F\left(\theta_d\right) G\left(\theta_l, \theta_v\right)}{4 \cos\theta_l \cos\theta_v}
$$ {#eq-rk-disney-microfacet}

### Disney Diffuse

[@burley2012physically]：

$$
f_d = \frac{\mathrm{baseColor}}{\pi} \left[ 1 + \left(F_{D90} - 1\right)\left(1 - \cos\theta_l\right)^5 \right] \left[ 1 + \left(F_{D90} - 1\right)\left(1 - \cos\theta_v\right)^5 \right]
$$ {#eq-rk-disney-diffuse}

$$
F_{D90} = 0.5 + 2 \, \mathrm{roughness} \, \cos^2\theta_d
$$

### GTR Distribution

[@burley2012physically]（NDF 对比见 @ref(ch-rk-pbr-ndf, text="PBR 法线分布函数 NDF")）：

$$
D_{\mathrm{GTR}}\left(\theta_h\right) = \frac{c}{\left(\alpha^2 \cos^2\theta_h + \sin^2\theta_h\right)^\gamma}
$$

当 $\gamma \neq 1$ 且 $\alpha \neq 1$ 时，其归一化形式为：

$$
D_{\mathrm{GTR}}\left(\theta_h\right) = \frac{\left(\gamma - 1\right)\left(\alpha^2 - 1\right)}{\pi \left(1 - \left(\alpha^2\right)^{1 - \gamma}\right) \left(1 + \left(\alpha^2 - 1\right)\cos^2\theta_h\right)^\gamma}
$$ {#eq-rk-disney-gtr}

当 $\gamma = 1$（即 Clearcoat 使用的 GTR1 / Berry 分布，且 $\alpha \neq 1$）时，上式取 $\gamma \to 1$ 的极限得到：

$$
D_{\mathrm{GTR1}}\left(\theta_h\right) = \frac{\alpha^2 - 1}{\pi \ln\left(\alpha^2\right) \left(1 + \left(\alpha^2 - 1\right)\cos^2\theta_h\right)}
$$ {#eq-rk-disney-gtr1}

此外，当 $\alpha = 1$（完全均匀粗糙极限）时，对任意 $\gamma$ 均有 $D_{\mathrm{GTR}}\left(\theta_h\right) = \frac{1}{\pi}$。

### GTR2 / GGX

取 $\gamma = 2$ 即退化为 Trowbridge-Reitz / GGX [@trowbridge1975average; @walter2007microfacet]：

$$
D_{\mathrm{GTR2}}\left(\theta_h\right) = \frac{\alpha^2}{\pi \left(1 + \left(\alpha^2 - 1\right)\cos^2\theta_h\right)^2}
$$ {#eq-rk-disney-gtr2}

### Roughness Mapping

$$
\alpha = \mathrm{roughness}^2
$$

### Schlick Fresnel

[@schlick1994inexpensive]（光学推导见 @ref(ch-rk-pbr-optics-fresnel, text="PBR 光学与 Fresnel")）：

$$
F_{\mathrm{Schlick}} = F_0 + \left(1 - F_0\right)\left(1 - \cos\theta_d\right)^5
$$

### Primary Specular G 的原始 remap

$$
\alpha_g = \left(0.5 + \frac{\mathrm{roughness}}{2}\right)^2
$$

注意：v3 addenda 中作者说明，基于 Heitz 后来的分析 [@heitz2014understanding]，他们已经去掉 primary specular 的这个 ad-hoc Smith G remap，改用更正确的 Smith shadowing（详见 @ref(ch-rk-pbr-geometry-g, text="PBR 几何遮蔽函数 G")）。Clearcoat 仍使用特殊的 GTR1 lobe 和 ad-hoc G factor。

### Anisotropic 参数化

$$
\mathrm{aspect} = \sqrt{1 - 0.9 \, \mathrm{anisotropic}}
$$

$$
\alpha_x = \frac{\mathrm{roughness}^2}{\mathrm{aspect}}, \qquad \alpha_y = \mathrm{roughness}^2 \, \mathrm{aspect}
$$

### Sheen

$$
f_{\mathrm{sheen}} \propto \mathrm{sheen} \, \left(1 - \cos\theta_d\right)^5
$$

符号含义：

| 符号 | 含义 |
|---|---|
| $l$ | light vector |
| $v$ | view vector |
| $h$ | half vector |
| $\theta_l$ | light vector 与 surface normal 的夹角 |
| $\theta_v$ | view vector 与 surface normal 的夹角 |
| $\theta_h$ | half vector 与 surface normal 的夹角 |
| $\theta_d$ | light/view 与 half vector 的 difference angle |
| $D$ | microfacet distribution |
| $F$ | Fresnel reflection coefficient |
| $G$ | masking-shadowing / geometric attenuation |
| $\alpha$ | microfacet roughness 参数 |
| $\gamma$ | GTR 分布尾部形状参数 |
| $F_0$ | normal incidence specular reflectance |

出处：第 1–2 页 / Section 2；第 14–16 页 / Section 5.3–5.6；第 24–27 页 / Appendix B / Addenda

## 示例代码或操作流程

概念性 Disney BRDF 评估流程：

```text
function EvaluateDisneyBRDF(params, n, l, v):
    h = normalize(l + v)

    baseColor = params.baseColor
    roughness = params.roughness
    metallic = params.metallic

    alpha = roughness * roughness

    diffuse = DisneyDiffuse(
        baseColor,
        roughness,
        dot(n, l),
        dot(n, v),
        dot(l, h)
    )

    primarySpecular = GTR2Specular(
        alpha,
        params.anisotropic,
        FresnelSchlick(F0),
        SmithG
    )

    clearcoat = params.clearcoat *
        GTR1Clearcoat(params.clearcoatGloss)

    sheen = params.sheen *
        pow(1 - dot(l, h), 5)

    return BlendMetallic(
        diffuse,
        primarySpecular,
        clearcoat,
        sheen,
        metallic
    )
```

代码作用：

- 表达 Disney BRDF 的主要组成：diffuse、primary specular、clearcoat、sheen。
- 强调 roughness 先映射为 $\alpha=roughness^2$。
- 强调 metallic 会切换/混合 dielectric 与 metallic 行为，而不是简单调高高光。

注意事项：

- 这不是原文代码，只是根据文章模型整理的伪代码。
- 实际实现需要处理能量、采样、PDF、各向异性坐标、IBL integration 和多重重要性采样。

## 重要图片或图表

- Figure 3：BRDF image slice 的坐标直觉，解释 specular peak、Fresnel peak、diffuse、retroreflection 在图上的位置。
- Figure 6：MERL 100 的 retroreflective response，展示 roughness 与 grazing retroreflection 的关系。
- Figure 9：MERL chrome 与 GGX/Beckmann/Blinn-Phong 的 specular tail 对比。
- Figure 10：MERL 材质的 Fresnel response。
- Figure 16：Disney BRDF 各参数从 0 到 1 的视觉效果。
- Figure 19：在金色金属和蓝色橡胶之间插值，展示参数可插值性。
- Figure 20：Principled Layers shader editor。
- Figure 21：《Wreck-It Ralph》生产画面。

说明：

- 这篇文章的图非常重要，尤其是 Figure 3、Figure 16、Figure 19，分别对应 BRDF 数据理解、参数语义和 layer blending。

## 案例与效果

### 文中案例

- MERL 100：用于观察 measured BRDF 中的 diffuse、specular、fabric、iridescence 和数据异常。
- Chrome sample：用于说明传统 specular distribution 尾部太短。
- Fabric samples：用于说明 sheen / grazing tint 的必要性。
- Color-changing paints：用于说明 iridescence 可以看作 specular hue 随角度变化。
- Wreck-It Ralph：Disney Principled Layers 的实际生产案例。

### 主要结论

- Lambert diffuse 对很多真实材质过于简单。
- GGX/GTR2 比传统 Blinn-Phong/Beckmann 更适合长尾 specular，但 clearcoat 仍需要更宽尾的 GTR1。
- 材质参数应能稳定插值，才能支持 filtered masks 和 layer blending。
- Area lights 和 IBL 对 PBR 材质是必要配套，否则艺术家会错误修改材质来补偿灯光。
- 统一 BRDF 显著改善了 look development 效率和材质一致性。

### 我的判断

- 这篇文章是现代 PBR 材质工作流的源头之一，比单纯 BRDF 公式更重要的是「参数设计哲学」。
- Disney 方案比 UE4 基础材质更接近离线生产需求，保留更多 lobes；UE4 则把它进一步压缩成实时引擎可承受的形式。
- 对 UE 插件或自研渲染器而言，最值得复用的是：参数可插值、roughness 感知映射、clearcoat/sheen 作为可选 lobe、材质库 layer workflow。

## 局限性

### 作者说明的局限

- Subsurface 参数只是 BRDF 形状近似，不能替代完整 subsurface transport。
- 当时缺少直觉可控、能与 BRDF 匹配的 subsurface model。
- Cloth 反射仍有更深入建模空间。
- Iridescence 还没有正式纳入基础模型，只是认为可以通过 specular hue variation 增加。
- 早期 primary specular 的 Smith G remap 在 v3 addenda 中被作者修正，说明原始 G 项带有经验性。

### 我发现的局限

- 参数很多，虽然都直觉，但比 UE4 的基础实时材质成本高。
- Clearcoat 没有从 base layer 扣除能量，是一个实用但不严格能量守恒的近似。
- Sheen 主要针对 fabric grazing reflectance，无法覆盖复杂织物的全部反射结构。
- MERL 100 数据本身存在 extrapolation、capture artifact、subsurface baked-in 等问题，不能过拟合。
- 文章没有系统讨论实时 IBL split-sum 这类工程近似，更多面向离线/电影生产。

## 重要摘录

> "principled"

出处：第 12 页 / Section 5.1

> "Intuitive rather than physical parameters"

出处：第 12 页 / Section 5.1

> "Photoshop layer stack"

出处：第 18 页 / Section 6.1

## 可信度与时效性

- 作者是否具备相关经验：Brent Burley 来自 Walt Disney Animation Studios，内容来自 Disney 在《Wreck-It Ralph》中的实际生产经验。
- 是否引用可靠来源／是否来自权威课程：来自 SIGGRAPH 2012 PBR 课程讲义，引用 Cook-Torrance、Schlick、Smith、Walter、MERL 100 等经典来源。
- 软件／API 版本：这不是软件 API 文档，而是 Disney 2012/2014 版本的 BRDF 课程笔记。
- 内容是否可能过时：核心 principled 思想仍然非常重要；但 G 项、subsurface、cloth、iridescence、energy compensation 等现代实现已经有后续改进。
- 是否经过实际验证：已在 Disney 《Wreck-It Ralph》生产中使用；但如果用于实时引擎，需要重新评估性能、IBL 近似和 G-Buffer 成本。

## 我的理解

### 新学到的内容

- Disney BRDF 的设计不是从「物理参数完整性」出发，而是从「可艺术指导且 robust」的原则出发。
- MERL 数据显示 diffuse 也有明显方向性，尤其是 roughness 相关的 grazing retroreflection。
- GTR 可以看作对 GGX/Trowbridge-Reitz 的推广，clearcoat 使用 GTR1 是为了更宽的尾部。
- 材质模型能否被 mask/filter/layer 稳定插值，是生产可用性的核心标准。
- PBR 材质必须配合 IBL 和 area lights，否则会逼迫艺术家破坏材质参数。

### 这篇文章改变了我哪些认识

- 「Principled」 的重点不是把所有物理现象做完，而是把足够多的真实现象封装成少量稳定参数。
- BaseColor/Metallic/Roughness 的流行不是偶然，而是来自 measured material、artist control 和 layer workflow 的共同约束。
- Clearcoat 和 Sheen 不是高级装饰参数，而是对真实材质中常见额外 lobe 的结构化表达。
- 真正可用的 PBR 系统要同时解决：BRDF、参数 UI、材质库、lookdev 工具、IBL proofing、lighting workflow。

### 可以应用到哪里

- UE / 自研渲染器的材质模型设计。
- 对比 Disney Principled BRDF、UE4 Shading Model、Blender Principled BSDF、glTF metallic-roughness。
- 设计材质 layer 系统和 preset library。
- 为布料材质增加 sheen lobe。
- 为车漆、塑料、清漆木头等材质增加 clearcoat lobe。
- 用 MERL 数据或 BRDF Explorer 评估自定义 BRDF。
- 设计 PBR 材质教学内容，解释 roughness、metallic、specular、clearcoat 的语义。

### 没有解释清楚的地方

- Principled Layers 在实际 Disney renderer 中的完整采样策略没有展开。
- Clearcoat 与 base layer 的能量关系主要按经验处理，没有严格分层推导。
- Subsurface 参数如何与真正的 subsurface transport 统一，作者也列为未来工作。
- Iridescence 只提出方向，没有具体模型。
- 文章没有给出完整生产 renderer 中各 lobe 的 MIS / PDF / sampling 权重实现。

## 不理解的问题

- [ ] Disney 原始 renderer 中 diffuse、primary specular、clearcoat、sheen 的采样概率如何分配？
- [ ] Clearcoat 不从 base layer 扣能量时，在哪些材质上会出现明显能量偏高？
- [ ] v3 中取消 primary specular 的 ad-hoc G remap 后，最终参数语义是否发生变化？
- [ ] Disney 的 `specular` 参数与 UE 的 `Specular` 输入、Blender 的 Specular IOR Level 是否一一对应？
- [ ] Sheen tint 向 baseColor 靠拢的具体插值方式是什么？
- [ ] Disney 的 subsurface 参数在现代 Blender Principled BSDF 中如何演化？
- [ ] GTR1 clearcoat 和现代多层 microfacet clearcoat 模型在视觉上差异有多大？
- [ ] 如果用于实时 IBL，GTR1 clearcoat 应该如何预滤波和查表？

## 需要实际验证

- [ ] 下载或查看 Disney BRDF Explorer。
- [ ] 在小 shader 中实现 Disney diffuse retroreflection。
- [ ] 对比 Lambert、Oren-Nayar、Disney diffuse 在 grazing retroreflection 下的差异。
- [ ] 实现 GTR1、GTR2，并对比 tail 的宽度。
- [ ] 实现 clearcoat lobe，观察它对车漆/清漆木材的影响。
- [ ] 实现 sheen lobe，观察布料轮廓处的表现。
- [ ] 对比 Disney Principled BRDF 与 UE4 的删减版模型。
- [ ] 查看 Blender Principled BSDF v1/v2 如何继承和修改 Disney 模型。

## 产生或更新的概念笔记

- @ref(ch-rk-pbr-overview, text="Physically Based Rendering")
- @ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF — DFG 项")
- @ref(ch-rk-pbr-ndf, text="PBR 法线分布函数 NDF")（含 GGX / GTR 对比）
- @ref(ch-rk-pbr-optics-fresnel, text="PBR 光学与 Fresnel")
- @ref(ch-rk-pbr-geometry-g, text="PBR 几何遮蔽函数 G")
- @ref(ch-rk-pbr-map, text="PBR 白皮书知识地图")

## 相关资料与延伸阅读

- @ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4") · @ref(notes::ch-notes-ue4-real-shading, text="UE4 实时着色速查笔记")
- @ref(physically-based-rendering::sec-texel-post, text="基于物理的渲染（PBR）") · @ref(games101-materials-and-appearances::sec-texel-post, text="GAMES101：材质与外观")
- 参考文献：[@burley2012physically] · [@matusik2003data] · [@cook1982reflectance] · [@trowbridge1975average] · [@walter2007microfacet] · [@schlick1994inexpensive] · [@heitz2014understanding]

## 后续行动

- [ ] 针对 Clearcoat 与 Sheen 多层能量守恒做定量白炉测试实验。
- [ ] 对照本节与 @ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4") 的参数取舍，整理实时引擎裁剪对照表。
- [ ] 查看 Disney BRDF Explorer 的源码和示例 BRDF。
- [ ] 做一个最小 Disney BRDF shader demo。
- [ ] 阅读 Blender Principled BSDF v2 的后续实现变化。
