---
id: ch-rk-ue4-real-shading
title: "Real Shading in Unreal Engine 4（论文精读）"
tags: ["siggraph-2013", "pbr", "ue4"]
---

# Real Shading in Unreal Engine 4（论文精读）

## 一句话总结

Brian Karis 这篇 SIGGRAPH 2013 课程笔记 [@karis2013real] 总结了 UE4 早期 PBR 系统的工程化取舍：用极少的材质参数、Cook-Torrance + GGX 的统一 BRDF、Split-Sum IBL 近似、可在 shader 中混合的材质分层，以及代表点面积光近似，在实时性能、艺术家工作流和物理合理性之间取得平衡。

## 为什么阅读

- UE4 的 PBR 模型是现代实时渲染里最有影响力的工程基线之一，很多引擎和 DCC 工具都沿用了 BaseColor / Metallic / Roughness 的工作流（另可对照速查笔记 @ref(notes::ch-notes-ue4-real-shading, text="UE4 实时着色速查笔记") 与综述 @ref(physically-based-rendering::sec-texel-post, text="基于物理的渲染（PBR）")）。
- 我想理解 UE 如何把离线渲染中的物理着色思想 [@burley2012physically] 压缩成可实时运行、可被美术稳定使用的材质系统。
- 这篇文章不是论文，而是一篇带有大量工程经验和公式说明的课程讲义，很适合作为 UE4 PBR 设计取舍的来源笔记。

## 文章要解决的问题

### 背景

UE4 团队希望从传统的 DiffuseColor / SpecularColor / SpecularPower 工作流转向更物理的材质和光照系统。目标不只是画面更真实，还包括：

- 支持材质分层；
- 提升美术复用和迭代效率；
- 让直接光和 IBL 下的材质表现一致；
- 让 deferred shading 中有限的 shading model 覆盖大多数真实材料；
- 保持实时性能，能够同时处理许多可见光源。

### 核心问题

如何设计一个足够简单、稳定、直觉化的实时 PBR 系统，使它：

- 对美术来说参数少且可理解；
- 对程序来说能塞进 G-Buffer、材质图和实时光照预算；
- 对物理来说尽量能量合理、跨光照环境一致；
- 对引擎来说能支持材质层混合、IBL、点光、球光和管状灯。

### 现有做法的不足

- 传统 SpecularColor / SpecularPower 参数容易让美术把材质反射率、粗糙度和小尺度遮蔽混在一起调。
- 更复杂的 diffuse BRDF 相比 Lambert 效果提升有限，但成本和 IBL 适配复杂度更高。
- 逐样本重要性采样环境贴图成本太高，UE4 需要每个 environment map 基本只取一次样。
- 简单修改 specular distribution 来模拟面积光会让高光材质显得过粗，材质外观会随光源大小改变。
- 离线式多点采样面积光不适合实时渲染。

## 文章结构

1. 先说明 UE4 新 shading/material 系统的设计目标。
2. 再展开基础 shading model：Diffuse、Specular、IBL。
3. 接着说明材质参数和材质分层工作流。
4. 最后讨论灯光 falloff、sphere light、tube light 等 lighting model 近似。

## 核心观点

1. UE4 的实时 PBR 设计重点不是追求最完整物理模型，而是在实时性能、参数直觉、材质分层和鲁棒性之间取得稳定平衡。
2. BaseColor / Metallic / Roughness / Cavity 的少参数工作流能降低美术犯错概率，并让材质 layer 更容易混合。
3. GGX + Split-Sum IBL 是 UE4 specular PBR 的关键组合：前者给出自然长尾高光，后者让环境反射能实时运行。
4. 面积光必须保持材质外观一致，否则美术会用提高 roughness 的方式错误补偿点光高光。
5. Representative point area light 不是严格积分解，但它足够便宜，并且能复用原有 BRDF。

## 内容概述

### 整体思路

文章不是提出单个算法，而是把实时 PBR 拆成一组相互配合的工程约束：

```mermaid
flowchart TD
    A["材质参数尽量少"] --> B["统一基础 BRDF"]
    B --> C["直接光与 IBL 共享参数语义"]
    C --> D["Split-Sum 预计算 IBL"]
    A --> E["材质属性结构"]
    E --> F["Shader 内材质分层"]
    B --> G["代表点面积光"]
    G --> H["球光 / 管状灯近似"]
    D --> I["UE4 实时 PBR 工作流"]
    F --> I
    H --> I
```

### 输入／前提

- 材质参数：BaseColor、Metallic、Roughness、Cavity。
- 几何与视角：法线 $n$、视线 $v$、光线 $l$、半程向量 $h$。
- 光照输入：analytic lights、environment maps、sphere lights、tube lights。
- IBL 预计算资源：按 roughness 过滤的 cubemap mip，以及以 Roughness 和 $n \cdot v$ 为输入的 2D BRDF LUT。

### 处理流程／论述线索

1. 用 Lambert 作为 diffuse BRDF，避免更复杂 diffuse 模型带来的额外 IBL 和 SH 适配成本。
2. 用 Cook-Torrance microfacet 作为 specular BRDF 框架。
3. 对 $D$ 项采用 GGX / Trowbridge-Reitz，并使用 $\alpha = Roughness^2$ 的重参数化。
4. 对 $G$ 项采用 Schlick visibility，并用 $k = \alpha / 2$ 拟合 GGX Smith；对 analytic lights 额外使用 Disney 的 roughness remap 降低过热高光。
5. 对 $F$ 项采用 Schlick Fresnel，并用 spherical Gaussian 近似替代五次幂。
6. 对 specular IBL 使用 Split-Sum：预滤波环境贴图处理光照项，2D LUT 处理 BRDF 积分项。
7. 将材质模型收敛为 BaseColor / Metallic / Roughness / Cavity，用同一套参数支持材质分层。
8. 对 area lights 使用 representative point，将面积光近似为最有贡献的一个点，再对球光和管状灯做能量归一化。

### 输出／结论

- 一个可用于 UE4 deferred renderer 的实时 PBR 基础模型。
- 一套美术可理解的材质参数和材质分层工作流。
- 一套可实时使用的 IBL 与基础面积光近似方案。

## 关键内容

### 1. UE4 的设计目标不是「最物理」，而是「可实时、可维护、可被美术稳定使用」

**作者的观点：**

文章开头列出 UE4 shading/material 系统的目标：实时性能、低复杂度、直觉接口、感知线性、易掌握、鲁棒、表现力和灵活性。

特别关键的是「Perceptually Linear」：UE4 希望支持通过 mask 混合材质层，但每个像素只能 shading 一次，所以混合参数后的 shading 应尽量接近先 shading 再混合的结果。

**我的理解：**

这解释了为什么 UE4 不追求最完整的物理参数。引擎里的材质模型必须考虑：

- 美术是否知道该怎么调；
- G-Buffer 是否装得下；
- 材质 layer 是否能直接混；
- 直接光和 IBL 是否一致；
- 参数组合是否很难产生坏结果。

这是一篇工程导向的 PBR 文章，重点不是推导新 BRDF，而是把已知模型裁成可生产的系统。

**出处：** 第 1-2 页 / Introduction

### 2. Diffuse 选择 Lambert，是一次明确的成本收益取舍

**作者的观点：**

作者评估了 Burley diffuse，但相比 Lambert 差异很小，无法 justify 额外成本；更复杂 diffuse 也难以高效用于 IBL 或 spherical harmonic lighting。

$$
f(l, v) = \frac{c_{diff}}{\pi}
$$

**我的理解：**

UE4 不是不知道更复杂 diffuse 模型，而是认为在实时预算下收益不够。尤其当系统必须支持 IBL、SH 和许多光源时，Lambert 的简单性本身就是优势。

**出处：** 第 2 页 / Diffuse BRDF / Equation 1

### 3. Specular 采用 GGX，是为了更自然的长尾高光

**作者的观点：**

UE4 使用 Cook-Torrance microfacet specular：

$$
f(l, v) = \frac{D(h)F(v,h)G(l,v,h)}{4(n \cdot l)(n \cdot v)}
$$

$D$ 项采用 GGX / Trowbridge-Reitz：

$$
D(h) =
\frac{\alpha^2}
{\pi ((n \cdot h)^2(\alpha^2 - 1) + 1)^2}
$$

并采用 Disney 的重参数化：

$$
\alpha = Roughness^2
$$

**我的理解：**

相比 Blinn-Phong，GGX 的长尾能产生更自然的粗糙反射和掠射角高光。这也是后来「现代 PBR 看起来像 PBR」的关键之一。

Roughness 平方的重参数化不是小细节，它让美术滑动 roughness 时的变化更接近感知线性。

**出处：** 第 3 页 / Microfacet Specular BRDF / Specular D / Equation 2-3

### 4. Geometry 和 Fresnel 都选择便宜近似，但注意只在适合的地方使用修正

**作者的观点：**

UE4 使用 Schlick visibility 近似 Smith GGX [@schlick1994inexpensive; @walter2007microfacet; @heitz2014understanding]，并对直接解析光源（analytic lights）与 IBL 分别设置不同的 $k$ 参数：

$$
k_{\mathrm{direct}} = \frac{\left(\mathrm{Roughness} + 1\right)^2}{8}, \qquad k_{\mathrm{IBL}} = \frac{\mathrm{Roughness}^2}{2}
$$ {#eq-rk-ue4-k-remap}

$$
G_1\left(\mathbf{v}\right) = \frac{\mathbf{n} \cdot \mathbf{v}}{\left(\mathbf{n} \cdot \mathbf{v}\right)\left(1 - k\right) + k}, \qquad G\left(\mathbf{l}, \mathbf{v}, \mathbf{h}\right) = G_1\left(\mathbf{l}\right) G_1\left(\mathbf{v}\right)
$$ {#eq-rk-ue4-g-schlick}

作者强调 Disney 的 roughness remap（即 $k_{\mathrm{direct}}$）只用于 analytic light sources；对于 IBL 应使用 $k_{\mathrm{IBL}} = \frac{\alpha}{2} = \frac{\mathrm{Roughness}^2}{2}$，否则如果把 $k_{\mathrm{direct}}$ 用于 IBL，会导致 grazing angle 过暗。

Fresnel 使用 Schlick 近似 [@schlick1994inexpensive]，但用 spherical Gaussian 替代五次幂：

$$
F\left(\mathbf{v}, \mathbf{h}\right) = F_0 + \left(1 - F_0\right) 2^{\left(-5.55473\left(\mathbf{v} \cdot \mathbf{h}\right) - 6.98316\right)\left(\mathbf{v} \cdot \mathbf{h}\right)}
$$ {#eq-rk-ue4-fresnel-sg}

**我的理解：**

这里最值得记住的不是公式本身，而是「同一个近似不一定到处可用」。UE4 为了匹配 direct lighting 和 IBL，必须区分 analytic light 的修正和 IBL 的修正，否则会在掠射角产生系统性错误。

**出处：** 第 3 页 / Specular G、Specular F / Equation 4-5

### 5. Split-Sum IBL 是 UE4 PBR 的核心工程技巧

**作者的观点：**

实时重要性采样环境贴图需要很多 sample（蒙特卡洛积分原理参见 @ref(math-probability::sec-prob-monte-carlo, text="蒙特卡洛方法")），但 UE4 每像素可能要混合多个 local reflection environment，只能负担非常少的采样。因此作者把 specular IBL 积分拆成两部分 [@karis2013real]：

$$
\frac{1}{N} \sum_{k=1}^{N} \frac{L_i\left(\mathbf{l}_k\right) f\left(\mathbf{l}_k, \mathbf{v}\right) \cos\theta_{l_k}}{p\left(\mathbf{l}_k, \mathbf{v}\right)} \approx \left( \frac{1}{N} \sum_{k=1}^{N} L_i\left(\mathbf{l}_k\right) \right) \left( \frac{1}{N} \sum_{k=1}^{N} \frac{f\left(\mathbf{l}_k, \mathbf{v}\right) \cos\theta_{l_k}}{p\left(\mathbf{l}_k, \mathbf{v}\right)} \right)
$$ {#eq-rk-ue4-split-sum}

第一项预计算到不同 roughness 的 cubemap mip 中；第二项在白色环境下积分，存成以 Roughness 和 $n \cdot v$ 为输入的 2D LUT，输出对 $F_0$ 的 scale 和 bias。

**我的理解：**

这是「把复杂积分挪到离线/预计算」的典型实时渲染做法。误差来源主要有两个：

- Split-Sum 假设光照项和 BRDF 项可以近似拆开；
- 预滤波 cubemap 假设 $n = v = r$，导致 grazing angle 下拉长反射丢失。

作者认为第二个误差比 split-sum 本身更大，但整体仍接近参考结果。

**出处：** 第 4-8 页 / Image-Based Lighting / Split Sum Approximation / Figure 3-5 / Equation 6-8

### 6. UE4 材质模型的关键是从 Specular 工作流转向 Metallic/Roughness 工作流

**作者的观点：**

基础材质参数为：

- BaseColor：单一颜色，更容易理解；
- Metallic：避免美术理解 dielectric / conductor 反射率；
- Roughness：比 gloss 更直接；
- Cavity：用于小尺度遮蔽，如 normal map 中的裂缝、缝线等。

作者特别说明最终移除了 Specular 参数。非金属的 $F_0$ 固定为 0.04；Specular 过去常被用于小尺度遮蔽，因此被更直觉的 Cavity 替代。

**我的理解：**

Metallic/Roughness 模型的强大不只是物理合理，而是把常见错误从 UI 层面移除了：

- 非金属不再随便调奇怪的彩色高光；
- 金属和非金属的反射率逻辑被封装；
- Roughness 变成主要的高光控制；
- 小尺度 AO 从 specular 强度中分离出来。

**出处：** 第 9 页 / Material Model

### 7. 材质分层依赖「少量且感知近似线性」的参数

**作者的观点：**

UE4 使用 material function 表示 layer，并增加 material attributes 数据类型，把材质输出作为单个 pin 在图中传递。Layer 可以被拖入、混合、修改并输出，类似过去使用纹理的方式。

由于材质参数集合很小且尽量感知线性，UE4 可以在 shader 内混合材质层，而不是只能离线合成。

**我的理解：**

这是本文和纯 BRDF 技术说明不同的地方：材质模型必须服务于 authoring workflow。BaseColor / Metallic / Roughness / Cavity 的简化让材质 layer 可以成为资产库，而不是每个 mesh 从头画一组参数。

代价是 shader 成本会上升，layer 数量受限；美术有时会拆 mesh 来绕过 layer 限制，导致 draw call 增加。

**出处：** 第 10-11 页 / Material Layering / Figure 6-8

### 8. 光照模型采用 inverse-square falloff，但通过 window 截断影响范围

**作者的观点：**

UE4 使用物理上更合理的 inverse-square falloff 和 lumen 亮度单位。但实时渲染需要限制 light influence radius，因此作者使用一个平滑 window 让光照过渡到 0：

$$
falloff =
\frac{saturate(1-(distance/lightRadius)^4)^2}{distance^2+1}
$$

分母中的 $1$ 用于避免靠近光源时发散，也可以作为非物理风格下的艺术控制参数。

**我的理解：**

这条公式体现了「物理正确 + 实时截断」的混合思路。半径主要用于性能和影响范围，而不应该改变灯的有效亮度，这对已经 art locked 的场景很重要。

**出处：** 第 12 页 / Lighting Model / Equation 9 / Figure 9

### 9. 面积光用 representative point，而不是直接把高光变粗

**作者的观点：**

作者比较了 billboard reflection、cone intersection、specular D modification 等方式。UE4 最终采用 representative point：在面积光表面选取对当前 shading point 贡献最大的代表点，然后用原有 BRDF 直接着色。

对 sphere light，寻找到反射射线的最近点：

$$
\mathrm{centerToRay} = \left(\mathbf{L} \cdot \mathbf{r}\right)\mathbf{r} - \mathbf{L}
$$ {#eq-rk-ue4-center-to-ray}

$$
\mathrm{closestPoint} = \mathbf{L} + \mathrm{centerToRay} \cdot \operatorname{saturate}\left(\frac{\mathrm{sourceRadius}}{\left\|\mathrm{centerToRay}\right\|}\right)
$$ {#eq-rk-ue4-closest-point}

$$
\mathbf{l} = \operatorname{normalize}\left(\mathrm{closestPoint}\right)
$$ {#eq-rk-ue4-sphere-l}

> [!NOTE]
> Karis (2013) 原文 Eq. 11 将 $\mathrm{centerToRay}$ 误写为 $\mathbf{L} - \left(\mathbf{L} \cdot \mathbf{r}\right)\mathbf{r}$（符号相反，会使 $\mathrm{closestPoint}$ 远离反射射线而非指向射线）；实际几何定义及 UE4 源码中均为从球心 $\mathbf{L}$ 指向射线上投影点 $\left(\mathbf{L} \cdot \mathbf{r}\right)\mathbf{r}$ 的向量，即 $\left(\mathbf{L} \cdot \mathbf{r}\right)\mathbf{r} - \mathbf{L}$。同时 $\mathbf{l}$ 是单位化后的代表点方向，而非向量长度。

并用 widened distribution 的归一化因子补偿能量：

$$
\mathrm{SphereNormalization} = \left(\frac{\alpha}{\alpha'}\right)^2
$$

**我的理解：**

这比直接增大 roughness 更符合材质一致性：材质仍然保持 glossy，只是光源有面积。UE4 要避免美术为了模拟面积光而把 roughness 画高，因为那会把材质和光照环境错误耦合在一起。

**出处：** 第 14-16 页 / Representative Point、Sphere Lights / Equation 10-14 / Figure 10-12

### 10. Tube light 通过线段代表点和一维能量归一化近似

**作者的观点：**

Tube light 先从 zero-radius line light 开始。线段 irradiance 在 segment 位于 horizon 上方时可解析积分；为了避免负 irradiance、除零，并匹配 length 为 0 时的 point light falloff，作者给出修正公式。

Specular 部分需要在线段上求代表点参数 $t$。作者给出 Picott 的最小角公式，也给出更便宜的最短距离近似：

$$
t = \frac{\left(\mathbf{r} \cdot \mathbf{L}_0\right)\left(\mathbf{r} \cdot \mathbf{L}_d\right) - \left(\mathbf{L}_0 \cdot \mathbf{L}_d\right)}{\left\|\mathbf{L}_d\right\|^2 - \left(\mathbf{r} \cdot \mathbf{L}_d\right)^2}
$$ {#eq-rk-ue4-tube-t}

由于 tube light 只在一个维度上扩展 specular distribution，能量归一化使用：

$$
\mathrm{LineNormalization} = \frac{\alpha}{\alpha'}
$$

**我的理解：**

这套方法能把线段和球体组合起来近似 capsule/tube light，适合荧光灯这类常见灯具。作者承认边界情况没有完全处理：公式把反射方向当作 line 而不是 ray，可能在反射方向背离线段时产生端点跳变。

**出处：** 第 16-18 页 / Tube Lights / Equation 15-20 / Figure 13

## 关键公式／模型 {#sec-rk-ue4-formulas}

### Lambert Diffuse

$$
f\left(\mathbf{l}, \mathbf{v}\right) = \frac{c_{\mathrm{diff}}}{\pi}
$$

### Cook-Torrance Microfacet Specular

[@cook1982reflectance; @walter2007microfacet]：

$$
f\left(\mathbf{l}, \mathbf{v}\right) = \frac{D\left(\mathbf{h}\right) F\left(\mathbf{v}, \mathbf{h}\right) G\left(\mathbf{l}, \mathbf{v}, \mathbf{h}\right)}{4\left(\mathbf{n} \cdot \mathbf{l}\right)\left(\mathbf{n} \cdot \mathbf{v}\right)}
$$

### GGX / Trowbridge-Reitz NDF

[@trowbridge1975average; @walter2007microfacet]：

$$
D\left(\mathbf{h}\right) = \frac{\alpha^2}{\pi \left[ \left(\mathbf{n} \cdot \mathbf{h}\right)^2\left(\alpha^2 - 1\right) + 1 \right]^2}, \qquad \alpha = \mathrm{Roughness}^2
$$

### Schlick-Smith Visibility

[@schlick1994inexpensive; @karis2013real]：

$$
k_{\mathrm{direct}} = \frac{\left(\mathrm{Roughness} + 1\right)^2}{8}, \qquad k_{\mathrm{IBL}} = \frac{\mathrm{Roughness}^2}{2}
$$

$$
G_1\left(\mathbf{v}\right) = \frac{\mathbf{n} \cdot \mathbf{v}}{\left(\mathbf{n} \cdot \mathbf{v}\right)\left(1 - k\right) + k}, \qquad G\left(\mathbf{l}, \mathbf{v}, \mathbf{h}\right) = G_1\left(\mathbf{l}\right) G_1\left(\mathbf{v}\right)
$$

### Schlick Fresnel 的 Spherical Gaussian 近似

$$
F\left(\mathbf{v}, \mathbf{h}\right) = F_0 + \left(1 - F_0\right) 2^{\left(-5.55473\left(\mathbf{v} \cdot \mathbf{h}\right) - 6.98316\right)\left(\mathbf{v} \cdot \mathbf{h}\right)}
$$

### Split-Sum Approximation

$$
\frac{1}{N}\sum_{k=1}^{N} \frac{L_i\left(\mathbf{l}_k\right) f\left(\mathbf{l}_k, \mathbf{v}\right)\cos\theta_{l_k}}{p\left(\mathbf{l}_k, \mathbf{v}\right)} \approx \left(\frac{1}{N}\sum_{k=1}^{N} L_i\left(\mathbf{l}_k\right)\right) \left(\frac{1}{N}\sum_{k=1}^{N} \frac{f\left(\mathbf{l}_k, \mathbf{v}\right)\cos\theta_{l_k}}{p\left(\mathbf{l}_k, \mathbf{v}\right)}\right)
$$

### Inverse-Square Falloff Window

$$
\mathrm{falloff} = \frac{\operatorname{saturate}\left(1 - \left(\mathrm{distance}/\mathrm{lightRadius}\right)^4\right)^2}{\mathrm{distance}^2 + 1}
$$

### Sphere Light Representative Point

修正 Karis (2013) Eq. 11 原文符号笔误后的正确形式：

$$
\mathrm{centerToRay} = \left(\mathbf{L} \cdot \mathbf{r}\right)\mathbf{r} - \mathbf{L}
$$

$$
\begin{aligned}
\mathrm{closestPoint} &= \mathbf{L} + \mathrm{centerToRay} \cdot \operatorname{saturate}\left(\frac{\mathrm{sourceRadius}}{\left\|\mathrm{centerToRay}\right\|}\right), \\
\mathbf{l} &= \operatorname{normalize}\left(\mathrm{closestPoint}\right)
\end{aligned}
$$

$$
\mathrm{SphereNormalization} = \left(\frac{\alpha}{\alpha'}\right)^2
$$

### Tube Light Line Normalization

$$
\mathrm{LineNormalization} = \frac{\alpha}{\alpha'}
$$

符号含义：

| 符号 | 含义 |
|------|------|
| $l$ | 从 shading point 指向光源的方向 |
| $v$ | 从 shading point 指向相机的方向 |
| $n$ | 表面法线 |
| $h$ | half vector |
| $r$ | reflection vector |
| $D$ | normal distribution function |
| $F$ | Fresnel 项 |
| $G$ | geometric visibility / shadowing-masking 项 |
| $F_0$ | 法线入射时的 specular reflectance |
| $\alpha$ | microfacet roughness 参数 |
| $L_i$ | 入射 radiance |
| $p(l_k,v)$ | importance sampling 的 PDF |
| $L$ | shading point 到球光中心的向量 |
| $L_0, L_1$ | shading point 到线段灯两端的向量 |
| $L_d$ | 线段方向，$L_1-L_0$ |
| $\alpha'$ | 被光源 solid angle 扩宽后的 roughness 参数 |

出处：第 2-18 页 / Equation 1-20

## 案例与效果

### 文中案例

- 案例／对比材料：
  - UE4 Infiltrator demo。
  - UE4 Elemental demo 中的冰材质经验。
  - Fortnite 作为非写实风格项目的兼容性案例。
  - 材质分层示例：锈蚀、多频率细节混合。
- 对比方法：
  - Lambert diffuse vs. Burley diffuse。
  - GGX vs. Blinn-Phong。
  - Importance-sampled specular IBL reference vs. split-sum approximation vs. complete approximation with $n=v$ assumption。
  - Billboard reflections、cone intersection、specular D modification、representative point area light。
- 观察指标：
  - 主要是视觉对比、生产可用性、美术反馈、实时成本。
  - 文中没有给出系统性的数值 benchmark。

### 主要结论

- Burley diffuse 相比 Lambert 的视觉差异较小，UE4 选择 Lambert 以降低成本。
- GGX 的长尾比 Blinn-Phong 更自然，额外成本可接受。
- Split-Sum IBL 与重要性采样参考相当接近；其中 $n=v$ 的各向同性预滤波假设是更主要的误差来源。
- 移除 Specular 参数后，材质工作流更清晰；非金属 $F_0$ 固定为 0.04。
- 材质分层显著提升了复用和质量，但 shader 成本限制了 layer 数量，部分美术可能通过拆 mesh 绕过限制，带来 draw call 风险。
- Inverse-square falloff 带来的视觉收益很大，作者认为它可能是性价比最高的改动之一。
- Representative point area light 在球光和管状灯上能保留 glossy 材质的尖锐高光，并避免通过提高 roughness 来伪造面积光。

### 我的判断

- 这篇文章的价值不在「单个公式最新」，而在于它把 PBR 真正变成了游戏引擎默认工作流。
- UE4 的选择普遍遵循：宁愿牺牲少量物理精度，也要让参数稳定、便宜、跨光源一致、适合美术生产。
- Split-Sum IBL、Metallic/Roughness 参数化和 GGX 是后续实时 PBR 普及的关键组合。
- 文章对 area light 的处理偏工程近似，不是严格积分解，但目标非常明确：足够快、材质一致、能在生产中到处使用。

## 局限性

### 作者说明的局限

- GGX IBL 预滤波假设 $n=v=r$，无法得到掠射角拉长的反射，这是 IBL 近似中较大的误差来源。
- 材质层数量受 shader 成本限制；过多 layer 可能需要离线合成或 baking 系统。
- 美术可能通过拆分 mesh 绕开 shader 内 layer 限制，导致 draw call 增加。
- 纯 deferred shading 限制了 specialized shading models；作者考虑未来使用 hybrid deferred/forward 支持更多特殊模型。
- Tube light 的代表点计算有边界情况：反射方向被当成 line 而不是 ray，可能在端点间产生突变。
- Representative point 方法目前主要用于简单形状，作者希望未来扩展到 textured quads 等更复杂光源。

### 我发现的局限

- 文中没有提供完整性能数据，很多判断依赖视觉对比和生产经验。
- 材质分层的「感知线性」更多是工程目标，没有给出系统误差分析。
- Cavity 参数把小尺度遮蔽交给美术贴图，可能与 SSAO、bent normal、ray traced AO 等后续系统产生叠加问题。
- 非金属 $F_0=0.04$ 很适合常见材质，但对水、宝石、特殊塑料等高/低 IOR 材料会欠表达。
- 各向异性、clearcoat、sheen 在基础模型中被排除，后续仍需要额外 shading model 或 forward path。
- Area light 方案不是严格能量积分，遇到大面积、复杂形状、多色纹理光源时误差会更明显。

## 重要摘录

> "Use Roughness like you used to use SpecularColor"

我的翻译：

> 像过去使用 SpecularColor 那样使用 Roughness。

出处：第 9 页 / Experiences

> "Is Metallic binary?"

我的翻译：

> Metallic 是二值的吗？

出处：第 10 页 / Experiences

## 可信度与时效性

- 作者是否具备相关经验：Brian Karis 是 Epic Games 渲染工程师，文章来自 UE4 早期 PBR 实际落地经验。
- 是否引用可靠来源／是否来自权威课程：来自 SIGGRAPH 2013 Physically Based Shading in Theory and Practice 课程笔记，并引用 Disney、Cook-Torrance、Schlick、Walter 等经典工作。
- 软件／API 版本：主要对应 UE4 早期版本和 Infiltrator demo 时期的实现，不能直接等同于当前 UE5。
- 内容是否可能过时：基础思想仍然重要，但 area light、specular occlusion、clearcoat、LTC、ray tracing 等现代实现需要另行核对。
- 是否经过实际验证：文章内容来自生产经验，但本文没有给出完整 benchmark；需要结合 UE 源码和小 demo 验证细节。

## 我的理解

### 新学到的内容

- UE4 早期 PBR 的关键不是单独选择 GGX，而是把 BRDF、IBL、材质参数、材质分层和面积光近似一起设计。
- Direct lighting 的 roughness remap 不能直接搬到 IBL，否则 grazing angle 会明显变暗。
- Specular 参数在美术工作流中容易被误用；UE4 当时用 Cavity 承接小尺度遮蔽需求，并把非金属 $F_0$ 固定为 0.04。
- 面积光如果处理不好，会反过来污染材质创作习惯，让美术用错误 roughness 去补偿点光缺陷。

### 这篇文章改变了我哪些认识

- 实时 PBR 的难点不是把物理公式搬进 shader，而是让材质参数、IBL、直接光、面积光、G-Buffer、材质分层和美术工作流形成一个闭环。
- 「少参数」不是简化主义，而是生产力和鲁棒性的核心。参数越少，越容易保证 layer blending、跨光照一致性和材质库复用。
- Metallic/Roughness 工作流成功的一个原因，是它把很多容易出错的物理知识封装掉了。
- IBL 的工业级方案不是实时做完整积分，而是用预滤波 cubemap + BRDF LUT 把大部分成本提前支付。
- 面积光对 PBR 材质很重要，因为没有面积光时，美术会通过错误提高 roughness 来修正点光产生的针尖高光。
- UE4 的 PBR 并不是「完全物理」，而是一套非常聪明的近似系统。

### 可以应用到哪里

- 设计自研渲染器或 UE 插件中的 PBR 材质参数。
- 对比 metallic/roughness 和 specular/glossiness 工作流。
- 实现 specular IBL 的 cubemap prefilter + BRDF LUT。
- 解释 UE 材质中的 BaseColor、Metallic、Roughness、Cavity/AO 含义。
- 设计可分层混合的材质库。
- 实现基础 point light、sphere light、tube light 的实时近似。
- 分析为什么 direct lighting 与 IBL 的 roughness remap 不能无脑共用。

## 不理解的问题

- [ ] UE4 当时最终采用的 Cavity 与后来的 Ambient Occlusion、Bent Normal、Specular Occlusion 在实现上如何分工？
- [ ] Specular 参数被移除后，UE4 后续版本为什么又保留了 Specular 输入，语义是否发生变化？
- [ ] 文中 2D Environment BRDF LUT 与后续 UE 版本的 BRDF integration shader 是否完全一致？
- [ ] Disney roughness remap 只用于 analytic lights，那么 UE 中 direct light 与 IBL 在边界 roughness 下的视觉一致性如何校准？
- [ ] Representative point area light 在现代 UE 的 rect light / tube light 实现中是否仍被使用，还是已被 LTC 等方法替代？
- [ ] Cavity 在 layer blending 时应该线性混合、相乘，还是按特定遮蔽模型组合？
- [ ] Metallic 在材质 layer 混合中出现 0 到 1 的中间值时，如何区分「真实混合材料」和「错误半金属」？
- [ ] Split-Sum 中 $n=v$ 假设造成的 grazing reflection 误差，有哪些现代补偿方法？

## 需要实际验证

- [ ] 查看 UE4/UE5 源码中 BRDF.ush 的 GGX、Smith、Fresnel 实现。
- [ ] 对比 UE4 早期公式与当前 UE5 的 shading model 差异。
- [ ] 自己生成一次 BRDF LUT，检查 LUT.r / LUT.g 与 $F_0$ scale/bias 的关系。
- [ ] 实现 cubemap GGX prefilter，观察 roughness mip 与参考采样的差异。
- [ ] 验证 analytic light roughness remap 用在 IBL 上是否会导致 grazing angle 过暗。
- [ ] 在小 demo 中比较 specular D modification 与 representative point sphere light。
- [ ] 查看 UE 当前对 rect light、tube light、IES、source radius/source length 的处理。
- [ ] 阅读 Disney 2012 principled BRDF，与 UE4 的删减项逐项比较。

## 产生或更新的概念笔记

- @ref(ch-rk-pbr-overview, text="Physically Based Rendering")
- @ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF — DFG 项")
- @ref(ch-rk-pbr-ndf, text="PBR 法线分布函数 NDF")
- @ref(ch-rk-pbr-optics-fresnel, text="PBR 光学与 Fresnel")
- @ref(ch-rk-pbr-geometry-g, text="PBR 几何遮蔽函数 G")
- @ref(ch-rk-pbr-map, text="PBR 白皮书知识地图")

## 相关资料与延伸阅读

- @ref(ch-rk-disney-pbs, text="Physically-Based Shading at Disney") · @ref(notes::ch-notes-ue4-real-shading, text="UE4 实时着色速查笔记")
- @ref(physically-based-rendering::sec-texel-post, text="基于物理的渲染（PBR）") · @ref(ch-rk-prt, text="Precomputation-Based Rendering")
- 数学工具：@ref(math-probability::sec-prob-monte-carlo, text="蒙特卡洛方法") · @ref(math-numerical-analysis::sec-na-quadrature, text="数值积分")
- 参考文献：[@karis2013real] · [@burley2012physically] · [@cook1982reflectance] · [@trowbridge1975average] · [@walter2007microfacet] · [@schlick1994inexpensive] · [@heitz2014understanding] · [@akenine2018rtr4]

## 后续行动

- [ ] 整理 Split-Sum IBL 预滤波与 BRDF LUT 数值精度实验记录。
- [ ] 结合 UE 源码整理当前 UE5 BRDF 实现与现代 LTC rect light 的差异。
- [ ] 做一个最小 PBR shader demo：GGX direct light + prefiltered IBL + BRDF LUT。
