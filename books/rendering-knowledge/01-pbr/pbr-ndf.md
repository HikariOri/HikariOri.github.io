---
id: ch-rk-pbr-ndf
title: "PBR 法线分布函数 NDF"
tags: ["pbr", "rendering", "whitepaper"]
---

# PBR 法线分布函数 NDF

## 一句话解释
NDF $D(m)$ 表示微表面法线的统计面积分布，决定镜面高光的形状与长尾特征，而非直接表示最终像素亮度。

## 归一化
对上半球微表面法线 $m$：
$$
\int_{\Omega^+}D(m)(n\cdot m)\,d\omega_m=1
$$
这是投影面积归一化；不可简单将 $D$ 对立体角的积分设为 1。

## 各向同性 GGX / Trowbridge-Reitz
$$
D_{GGX}(n,h)=\frac{\alpha^2}{\pi[(n\cdot h)^2(\alpha^2-1)+1]^2}
$$
$alpha$ 是分布宽度参数；常见引擎采用 $\alpha=\mathrm{roughness}^2$，但这是工作流约定，不是 GGX 的数学定义。

## 模型对比
| 模型 | 直观特征 | 注意 |
|---|---|---|
| Blinn-Phong | 经典指数型高光 | 需注意正确归一化 |
| Beckmann | 与高斯斜率分布相关 | 高光尾部相对较短 |
| GGX | 较长高光尾部 | 实时 PBR 常见 |
| GTR | 可调节尾部形态 | Disney 可用于不同反射波瓣 |
| 各向异性 GGX | 沿切线方向宽度不同 | 需要可靠的切线基 |

## 工程问题
- 粗糙度与法线贴图的高频变化会引起高光闪烁，需要过滤或高光抗锯齿策略。
- NDF 不能单独保证 BRDF 能量守恒；必须考虑 Fresnel 与 Geometry。
- 多高光波瓣可以拟合复杂测量材质，但增加参数与计算成本。

## 关联
@ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF - DFG") · @ref(ch-rk-pbr-geometry-g, text="PBR 几何遮蔽函数 G") · @ref(ch-rk-pbr-overview, text="Physically Based Rendering")

## 来源
[白皮书第四章：法线分布函数](https://github.com/QianMo/PBR-White-Paper/blob/master/content/part%204/README.md)
