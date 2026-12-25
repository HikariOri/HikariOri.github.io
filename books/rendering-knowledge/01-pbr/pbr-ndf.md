---
id: ch-rk-pbr-ndf
title: "PBR 法线分布函数 NDF"
tags: ["pbr", "rendering", "whitepaper"]
---

# PBR 法线分布函数 NDF

## 一句话解释

NDF $D\left(\mathbf{m}\right)$ 表示微表面法线的统计面积分布，决定镜面高光的形状与长尾特征，而非直接表示最终像素亮度 [@walter2007microfacet; @heitz2014understanding]。

## 归一化 {#sec-rk-ndf-norm}

对上半球微表面法线 $\mathbf{m}$（曲面积分与立体角基础见 @ref(math-analysis::sec-va-surface-integrals, text="曲面积分")）：

$$
\int_{\Omega^+} D\left(\mathbf{m}\right)\left(\mathbf{n} \cdot \mathbf{m}\right)\,\mathrm{d}\omega_m = 1
$$ {#eq-rk-ndf-norm}

这是投影面积归一化；不可简单将 $D$ 对立体角的积分设为 $1$。

## 各向同性 GGX / Trowbridge-Reitz {#sec-rk-ndf-ggx}

Trowbridge-Reitz [@trowbridge1975average]（亦称 GGX [@walter2007microfacet]）法线分布函数形式为：

$$
D_{\mathrm{GGX}}\left(\mathbf{n}, \mathbf{h}\right) = \frac{\alpha^2}{\pi \left[ \left(\mathbf{n} \cdot \mathbf{h}\right)^2 \left(\alpha^2 - 1\right) + 1 \right]^2}
$$ {#eq-rk-ggx-ndf}

$\alpha$ 是分布宽度参数；常见引擎采用 $\alpha = \mathrm{roughness}^2$ [@burley2012physically; @karis2013real]，但这是工作流约定，不是 GGX 的数学定义。

## 模型对比 {#sec-rk-ndf-comparison}

| 模型 | 直观特征 | 注意 |
| --- | --- | --- |
| Blinn-Phong | 经典指数型高光 | 需注意正确归一化 |
| Beckmann | 与高斯斜率分布相关 | 高光尾部相对较短 |
| GGX | 较长高光尾部 | 实时 PBR 常见 [@walter2007microfacet; @karis2013real] |
| GTR | 可调节尾部形态 | Disney 可用于不同反射波瓣 [@burley2012physically] |
| 各向异性 GGX | 沿切线方向宽度不同 | 需要可靠的切线基 |

## 工程问题 {#sec-rk-ndf-engineering}

- 粗糙度与法线贴图的高频变化会引起高光闪烁，需要过滤或高光抗锯齿策略。
- NDF 不能单独保证 BRDF 能量守恒；必须考虑 Fresnel 与 Geometry。
- 多高光波瓣可以拟合复杂测量材质 [@matusik2003data]，但增加参数与计算成本。

## 关联

- 书内章节：@ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF — DFG 项") · @ref(ch-rk-pbr-geometry-g, text="PBR 几何遮蔽函数 G") · @ref(ch-rk-pbr-overview, text="Physically Based Rendering") · @ref(ch-rk-disney-pbs, text="Physically-Based Shading at Disney") · @ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4")
- 延伸阅读：@ref(physically-based-rendering::sec-texel-post, text="基于物理的渲染（PBR）")

## 来源

- [白皮书第四章：法线分布函数](https://github.com/QianMo/PBR-White-Paper/blob/master/content/part%204/README.md)
