---
title: "Physically Based Rendering"
date: 2026-10-24
author: "Lemon"
categories: "渲染"
tags: ["PBR"]
description: "PBR 综述"
---

# Physically Based Rendering

> [!NOTE]
> 本文梳理 PBR 的辐射度量学与渲染方程基础。关于微表面理论与工业界 PBR 实践的完整体系，可结合专题笔记 @ref(rendering-knowledge::ch-rk-pbr-overview, text="PBR 核心概念综述")、@ref(rendering-knowledge::ch-rk-pbr-map, text="PBR 知识图谱") 及 @ref(rendering-knowledge::ch-rk-pbr-whitepaper-index, text="PBR 白皮书索引") 阅读；入门前置课程笔记见 @ref(games101-ray-tracing::sec-texel-post, text="GAMES101：光线追踪") 与 @ref(games101-materials-and-appearances::sec-texel-post, text="GAMES101：材质与外观")。

## 综述

本文以 GAMES202 和毛星云的 *基于物理的渲染（PBR）白皮书* 为主要参考。

毛星云在 *基于物理的渲染（PBR）白皮书* 中引用了大量文献，本文也会以这些文献作为参考。

本文档会随着本人对渲染的深入了解持续更新。

主要参考文献：

《SIGGRAPH Course: Physically Based Shading in Theory and Practice》系列的 PPT 和 Note 等资料：

- [SIGGRAPH 2010 Course | Physically-Based Shading Models in Film and Game Production](http://renderwonk.com/publications/s2010-shading-course/)
- [SIGGRAPH 2012 Course | Practical Physically Based Shading in Film and Game Production](https://blog.selfshadow.com/publications/s2012-shading-course/)
- [SIGGRAPH 2013 Course | Physically Based Shading in Theory and Practice](https://blog.selfshadow.com/publications/s2013-shading-course/)
- [SIGGRAPH 2014 Course | Physically Based Shading in Theory and Practice](https://blog.selfshadow.com/publications/s2014-shading-course/)
- [SIGGRAPH 2015 Course | Physically Based Shading in Theory and Practice](https://blog.selfshadow.com/publications/s2015-shading-course/)
- [SIGGRAPH 2016 Course | Physically Based Shading in Theory and Practice](https://blog.selfshadow.com/publications/s2016-shading-course/)
- [SIGGRAPH 2017 Course | Physically Based Shading in Theory and Practice](https://blog.selfshadow.com/publications/s2017-shading-course/)

一些相关的著作：

- [《Physically Based Rendering: From Theory to Implementation, Third Edition》](https://www.pbr-book.org/)：这本书主要专注离线渲染，实时渲染只能用到里面很少的一部分。
- 《Real-Time Rendering 4th》中 PBR 的相关章节。

## Solid Angle

$$
\omega = \frac{A}{r^2} \left[\mathrm{sr}\right]
$$

![立体角示意](assets/img-001.png)

单位立体角由以下公式得到：

![单位立体角示意](assets/img-002.png)

$$
\begin{aligned}
\mathrm{d}A &= \left(r \, \mathrm{d}\theta\right)\left(r \sin\theta \, \mathrm{d}\phi\right) \\
&= r^2 \sin\theta \, \mathrm{d}\theta \, \mathrm{d}\phi \\
\mathrm{d}\omega &= \frac{\mathrm{d}A}{r^2} = \sin\theta \, \mathrm{d}\theta \, \mathrm{d}\phi
\end{aligned}
$$

这里的 $\mathrm{d}A$ 是半径为 $r$ 的球面上的面微分，该面积垂直于所考察的方向。

- $\mathrm{d}\omega$：微分立体角，也叫单位立体角，单位 $\mathrm{sr}$。
- $\mathrm{d}A$：球面面微分，单位 $\mathrm{m}^2$。
- $r$：球面半径，单位 $\mathrm{m}$。

整个球面的立体角是：

$$
\Omega = \int_{S^2} \mathrm{d}\omega = \int_{0}^{2\pi} \int_{0}^{\pi} \sin\theta \, \mathrm{d}\theta \, \mathrm{d}\phi = 4\pi
$$

## 辐射度量学

### Radiant Flux

$$
\Phi = \frac{\mathrm{d}Q}{\mathrm{d}t} \left[\mathrm{W} = \mathrm{Watt}\right]\left[\mathrm{lm} = \mathrm{lumen}\right]
$$

- $\Phi$：Radiant Flux（辐射通量），单位 $\mathrm{W}$。
- $Q$：Radiant Energy（辐射能量），单位 $\mathrm{J}$。
- $t$：时间，单位 $\mathrm{s}$。

它表示单位时间内传递的辐射能量，可以视为光源发出的总辐射功率。

### Radiant Intensity

$$
I\left(\omega\right) = \frac{\mathrm{d}\Phi}{\mathrm{d}\omega} \left[\frac{\mathrm{W}}{\mathrm{sr}}\right]\left[\frac{\mathrm{lm}}{\mathrm{sr}} = \mathrm{cd} = \mathrm{candela}\right]
$$

- $I$：辐射强度，单位 $\mathrm{W}/\mathrm{sr}$。
- $\mathrm{d}\Phi$：朝着某个方向发射出的辐射通量。
- $\mathrm{d}\omega$：该方向对应的单位立体角。

表示光源每单位立体角发出多少辐射功率。

对于各向同性点光源（$I$ 为常数），在整个球面 $S^2$ 上对 $\mathrm{d}\omega$ 积分：

$$
\begin{aligned}
\Phi &= \int_{S^2} \mathrm{d}\Phi \\
&= \int_{S^2} I \, \mathrm{d}\omega \\
&= 4\pi I
\end{aligned}
$$

也就是说：

$$
I = \frac{\Phi}{4\pi}
$$

### Irradiance

$$
E\left(\mathbf{p}\right) = \frac{\mathrm{d}\Phi\left(\mathbf{p}\right)}{\mathrm{d}A} \left[\frac{\mathrm{W}}{\mathrm{m}^2}\right]\left[\frac{\mathrm{lm}}{\mathrm{m}^2} = \mathrm{lux}\right]
$$

- $E$：辐照度，单位 $\mathrm{W}/\mathrm{m}^2$。
- $\mathrm{d}A$：接收光能的表面微分面积（要求垂直于光线方向或在积分中通过 $\cos\theta$ 投影）。

辐照度描述一个表面实际接收到的光能密度。

Lambert 余弦定律可以使用 Irradiance 来解释。

假设光线以 Radiant Flux $\Phi$ 均匀向外发出，一个球面上的 Irradiance 和这个球的半径成平方反比。假设在半径为 1 的球面上的 Irradiance 为 $E$，则在半径为 $r$ 的球面上的 Irradiance 为：

$$
\begin{aligned}
E' &= \frac{\Phi}{4\pi r^2} \\
&= \frac{E}{r^2}
\end{aligned}
$$

### Radiance

![辐亮度示意图](assets/img-003.png)

$$
L\left(\mathbf{p}, \omega\right) \equiv \frac{\mathrm{d}^2 \Phi\left(\mathbf{p}, \omega\right)}{\mathrm{d}\omega \, \mathrm{d}A \cos\theta} \, \left[\frac{\mathrm{W}}{\mathrm{sr} \cdot \mathrm{m}^2}\right]\left[\frac{\mathrm{cd}}{\mathrm{m}^2} = \frac{\mathrm{lm}}{\mathrm{sr} \cdot \mathrm{m}^2} = \mathrm{nit}\right]
$$

- $L$：辐亮度，单位 $\mathrm{W}/\left(\mathrm{m}^2 \cdot \mathrm{sr}\right)$。
- $\mathrm{d}A\cos\theta$：垂直于光照或观察方向的投影面积。

辐亮度描述某个位置、某个方向上的辐射能量密度。

渲染其实就是要计算：表面上一点 $\mathbf{p}$ 沿着观察方向 $\omega_o$ 离开的辐亮度 $L_o$。

从入射角度来说（Incident Radiance），可以认为 Radiance 是单位立体角下的 Irradiance：

$$
L\left(\mathbf{p}, \omega\right) = \frac{\mathrm{d}E\left(\mathbf{p}\right)}{\mathrm{d}\omega \cos\theta}
$$

从出射角度来说（Exiting Radiance），可以认为 Radiance 是单位投影面积下的 Intensity：

$$
L\left(\mathbf{p}, \omega\right) = \frac{\mathrm{d}I\left(\mathbf{p}, \omega\right)}{\mathrm{d}A \cos\theta}
$$

对于来自各个方向的入射辐射，有：

$$
\begin{aligned}
E\left(\mathbf{p}\right) &= \int_{H^2} L_i\left(\omega_i\right) \cos\theta \, \mathrm{d}\omega_i \\
&= \int_{H^2} L_i\left(\omega_i\right) \max\left\{0, \mathbf{n} \cdot \omega_i\right\} \, \mathrm{d}\omega_i
\end{aligned}
$$

![对 L 在半球上的积分](assets/img-004.png)

其中：

- $L_i$：入射方向的辐亮度。
- $\omega_i$：入射方向。
- $\mathbf{n}$：$\mathbf{p}$ 处的表面法线。

## 渲染方程与反射方程

$$
L_o\left(\mathbf{p}, \omega_o\right) = L_e\left(\mathbf{p}, \omega_o\right) + \int_{H^2} f_r\left(\mathbf{p}, \omega_i, \omega_o\right) L_i\left(\mathbf{p}, \omega_i\right) \cos\theta_i \, \mathrm{d}\omega_i
$$

|    符号    |                 含义                 |
| :--------: | :----------------------------------: |
|   $L_o$    |              出射辐亮度              |
|   $L_e$    |             自发光辐亮度             |
|   $f_r$    |                 BRDF                 |
|   $L_i$    |              入射辐亮度              |
| $\omega_i$ |               入射方向               |
| $\omega_o$ |               出射方向               |
| $\theta_i$ |      入射方向与表面法线的夹角        |
|   $H^2$    | 入射半球（与法线在同一方向的半球面） |

此公式说明：出射光 = 自发光 + 所有入射光照在材质表面之后反射的总和（不考虑透射）。

如果不考虑自发光项，一般称之为反射方程（因为只描述了光的反射），也就是说，反射方程的公式是：

$$
L_o\left(\mathbf{p}, \omega_o\right) = \int_{H^2} f_r\left(\mathbf{p}, \omega_i, \omega_o\right) L_i\left(\mathbf{p}, \omega_i\right) \cos\theta_i \, \mathrm{d}\omega_i
$$

### BRDF（Bidirectional Reflectance Distribution Function）

BRDF 是一个描述表面上一点反射特性的函数：它将从 $\omega_i$ 方向入射并在微分面积 $\mathrm{d}A$ 上接收到的微分辐照度 $\mathrm{d}E_i$，映射到任意出射方向 $\omega_o$ 上的微分辐亮度 $\mathrm{d}L_o$。

> 一个点会接收来自四面八方的光照（来自四面八方的 Radiance），全部加到一起就是这个点的 Irradiance。另外，这个点还会向四面八方发射光 / 能量（也就是 Radiance），我们要计算的就是这个发射出去的 Radiance。
> 也就是说，我们可以将反射分为两步：
>
> 1. 光线入射到某一点，得到了一部分能量。
> 2. 这个点将得到的能量发射出去。

BRDF 表示从每个方向入射的光有多少反射到每个出射方向 $\omega_o$。

![BRDF 示意](assets/img-005.png)

BRDF 的定义如下：

$$
\begin{aligned}
f_r\left(\omega_i, \omega_o\right) &= \frac{\mathrm{d}L_o\left(\omega_o\right)}{\mathrm{d}E_i\left(\omega_i\right)} \\
  &= \frac{\mathrm{d}L_o\left(\omega_o\right)}{L_i\left(\omega_i\right) \cos\theta_i \, \mathrm{d}\omega_i} \, \left[\frac{1}{\mathrm{sr}}\right]
\end{aligned}
$$

#### BRDF 的性质

- 非负性（Non-negativity）

$$
f_r\left(\omega_i, \omega_o\right) \ge 0
$$

- 线性（Linearity）

![BRDF 的线性](assets/img-006.png)

- 可逆性（Reciprocity principle，亥姆霍兹互易性）

$$
f_r\left(\omega_o, \omega_i\right) = f_r\left(\omega_i, \omega_o\right)
$$

![BRDF 的可逆性](assets/img-007.png)

- 能量守恒（Energy conservation）

$$
\forall \omega_o, \quad \int_{H^2} f_r\left(\omega_i, \omega_o\right) \cos\theta_i \, \mathrm{d}\omega_i \le 1
$$

- 各向同性（Isotropic）vs. 各向异性（Anisotropic）

  **各向同性**：材质绕法线旋转后反射特性不变，BRDF 仅依赖入射与出射方向的相对方位角差：

$$
f_r\left(\theta_i, \phi_i; \theta_o, \phi_o\right) = f_r\left(\theta_i, \theta_o, \phi_o - \phi_i\right)
$$

  结合可逆性进一步得到对称形式：

$$
\begin{aligned}
f_r\left(\theta_i, \theta_o, \phi_o - \phi_i\right) &= f_r\left(\theta_o, \theta_i, \phi_i - \phi_o\right) \\
  &= f_r\left(\theta_i, \theta_o, \left|\phi_o - \phi_i\right|\right)
\end{aligned}
$$

  **各向异性**：材质表面存在方向性微结构（如拉丝金属、丝绸、头发），BRDF 依赖入射与出射的绝对方位角 $\phi_i, \phi_o$，无法化简为仅依赖 $\left|\phi_o - \phi_i\right|$ 的形式，但仍满足基本互易性 $f_r\left(\theta_i, \phi_i; \theta_o, \phi_o\right) = f_r\left(\theta_o, \phi_o; \theta_i, \phi_i\right)$。

## Cook–Torrance 微表面 BRDF

微表面（Microfacet）模型将粗糙表面视为由大量朝向各异的微小理想镜面（microfacet）组成。在实时渲染与离线渲染中，基于物理的反射通常拆分为漫反射项与镜面反射项之和：

$$
f_r\left(\mathbf{l}, \mathbf{v}\right) = k_d f_{\text{diffuse}} + f_{\text{specular}}\left(\mathbf{l}, \mathbf{v}\right)
$$

其中最经典的镜面反射项即 **Cook–Torrance 微表面 BRDF**：

$$
f_{\text{Cook-Torrance}}\left(\mathbf{l}, \mathbf{v}\right) = \frac{D\left(\mathbf{h}\right) F\left(\mathbf{v}, \mathbf{h}\right) G\left(\mathbf{l}, \mathbf{v}, \mathbf{h}\right)}{4\left(\mathbf{n} \cdot \mathbf{l}\right)\left(\mathbf{n} \cdot \mathbf{v}\right)}
$$

其中 $\mathbf{h} = \frac{\mathbf{l} + \mathbf{v}}{\left\|\mathbf{l} + \mathbf{v}\right\|}$ 为半程向量，三项的物理意义如下：

- **$D\left(\mathbf{h}\right)$（法线分布函数，NDF）**：描述微表面法线朝向半程向量 $\mathbf{h}$ 的统计分布密度（常见模型包括 GGX / Trowbridge-Reitz、Beckmann 等）。详见 @ref(rendering-knowledge::ch-rk-pbr-ndf, text="法线分布函数（NDF）")。
- **$F\left(\mathbf{v}, \mathbf{h}\right)$（菲涅尔项，Fresnel）**：描述不同入射角下光线被反射与折射的比例，实时渲染中常用 Schlick 近似。详见 @ref(rendering-knowledge::ch-rk-pbr-optics-fresnel, text="光学基础与菲涅尔项")。
- **$G\left(\mathbf{l}, \mathbf{v}, \mathbf{h}\right)$（几何遮蔽函数，Geometry）**：描述微表面之间的自阴影（shadowing）与自遮挡（masking）导致的能量衰减，常见 Smith 联合遮蔽模型。详见 @ref(rendering-knowledge::ch-rk-pbr-geometry-g, text="几何遮蔽函数（G 项）")。

关于 Cook–Torrance 公式的完整推导、$D / F / G$ 各主流模型的对比分析，以及 Disney Principled BRDF 与 UE4 工程落地的详细笔记，请参阅：

- @ref(rendering-knowledge::ch-rk-pbr-microfacet-dfg, text="微表面理论与 DFG 项详解")
- @ref(rendering-knowledge::ch-rk-pbr-overview, text="PBR 核心概念综述")
- @ref(rendering-knowledge::ch-rk-pbr-whitepaper-index, text="PBR 白皮书索引")
- @ref(rendering-knowledge::ch-rk-pbr-map, text="PBR 知识图谱")
