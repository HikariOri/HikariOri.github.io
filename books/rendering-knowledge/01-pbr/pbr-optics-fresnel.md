---
id: ch-rk-pbr-optics-fresnel
title: "PBR 光学与 Fresnel"
tags: ["pbr", "rendering", "whitepaper"]
---

# PBR 光学与 Fresnel

## 一句话解释

Fresnel 描述界面反射率如何随入射角与材料的光学性质变化，是 @ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF — DFG 项") 中 $F$ 项的来源 [@pharr2023pbrt; @akenine2018rtr4]。

## 核心概念 {#sec-rk-fresnel-concepts}

- **电介质**：反射与透射通常并存；无吸收、非磁性、法向入射时可用实折射率估算 $F_0$。
- **导体（金属）**：需要复折射率（折射率与消光系数）描述吸收；金属 $F_0$ 常具有明显的 RGB 颜色。
- **$F_0$**：法向入射时的反射率，不是所有角度下的固定反射率。
- **掠射角**：理想平滑界面反射率通常升高；微表面宏观平均还受几何遮蔽影响。

## 公式 {#sec-rk-fresnel-formulas}

对非吸收介质、法向入射：

$$
F_0 = \left( \frac{\eta_1 - \eta_2}{\eta_1 + \eta_2} \right)^2
$$ {#eq-rk-fresnel-f0}

Schlick 五次近似 [@schlick1994inexpensive]：

$$
F\left(\theta\right) \approx F_0 + \left(1 - F_0\right)\left(1 - \cos\theta\right)^5
$$ {#eq-rk-fresnel-schlick}

其中角度应针对微表面法线（常用半角向量 $\mathbf{h}$）计算。该近似并非对任意导体与复杂界面都精确；实时引擎常进一步用球面高斯近似加速幂次计算 [@karis2013real]。

## 工程注意 {#sec-rk-fresnel-engineering}

- 金属度工作流常用非金属 $F_0$ 的近似默认值（如 $0.04$），但具体数值依材质和引擎而异 [@karis2013real; @burley2012physically]。
- BaseColor 的 sRGB 输入要转换到线性空间参与光照；法线、粗糙度、金属度等数据贴图不应按颜色贴图做 sRGB 解码。
- Fresnel 只描述界面反射比例，不等于完整 BRDF，也不单独保证能量守恒。

## 关联

- 书内章节：@ref(ch-rk-pbr-overview, text="Physically Based Rendering") · @ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF — DFG 项") · @ref(ch-rk-pbr-map, text="PBR 白皮书知识地图")
- 延伸阅读：@ref(physically-based-rendering::sec-texel-post, text="基于物理的渲染（PBR）") · @ref(games101-materials-and-appearances::sec-texel-post, text="GAMES101：材质与外观")

## 来源

- [白皮书第二章：PBR 核心理论与渲染光学原理](https://github.com/QianMo/PBR-White-Paper/blob/master/content/part%202/README.md)
