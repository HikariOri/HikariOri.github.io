---
title: "材质与外观"
date: 2023-07-16
author: "Lemon"
categories: "GAMES101"
tags: ["计算机图形学", "材质", "外观"]
series: "GAMES101"
seriesOrder: 6
description: "介绍什么是材质，什么是外观，以及它们的决定因素是什么"
---

# 材质与外观

> [!NOTE]
> 本文梳理漫反射、反射折射、菲涅尔项、微表面 BRDF 及 BRDF 的性质与测量。课程总览见 @ref(rendering-knowledge::ch-rk-games101, text="GAMES101 核心知识精要")；更深入的 PBR 光学与微表面理论见 @ref(physically-based-rendering::sec-texel-post, text="Physically Based Rendering")、@ref(rendering-knowledge::ch-rk-pbr-optics-fresnel, text="光学基础与菲涅尔项") 与 @ref(rendering-knowledge::ch-rk-pbr-microfacet-dfg, text="微表面理论与 DFG 项详解")；前后篇分别为 @ref(games101-ray-tracing::sec-texel-post, text="GAMES101：光线追踪") 与 @ref(games101-color-and-perception::sec-texel-post, text="GAMES101：颜色与感知")。

材质与外观是渲染物体时非常重要的属性之一，光线的传播和材质具有密切的关系。

> 外观是光线与材质共同作用的结果。

## 材质的定义

在渲染方程中，分析各个参数可以知道材质和 BRDF 具有密切的关系。BRDF 定义了物体的材质属性。下图中，从左到右依次是：漫反射材质、光泽表面材质以及折射材质。

![漫反射材质、光泽表面材质以及折射材质](assets/img-001.png)

> 材质 = BRDF。

### 漫反射材质

漫反射材质（Diffuse / Lambertian Material）的性质是当一束光线从任意方向射向材质表面时，将会向各个方向均匀地反射光。

对于漫反射材质，其 BRDF 为常数 $f_r$。假设入射光均匀，反射方程为：

$$
\begin{aligned}
L_o\left(\omega_o\right) &= \int_{H^2} f_r L_i\left(\omega_i\right) \cos\theta_i \, \mathrm{d}\omega_i \\
&= f_r L_i \int_{H^2} \cos\theta_i \, \mathrm{d}\omega_i \\
&= \pi f_r L_i
\end{aligned}
$$

若材质不吸收能量（$L_o = L_i$），则：

$$
f_r = \frac{1}{\pi}
$$

引入漫反射率（albedo）$\rho$ 来表示颜色与能量的衰减：

$$
f_r = \frac{\rho}{\pi}
$$

其中 $\rho \in \left[0, 1\right]$。

> 漫反射率一方面可以表示能量的衰减，另外一方面也可表示颜色。

## 光泽表面材质和折射材质

**光泽表面材质**（Glossy material）：一般表示的是金属等光泽材质。这些材质相比于理想镜面没有那么光滑，但是依然可以产生非常类似于镜面反射的效果（光线的出射方向非常集中）。

**折射材质**（Ideal reflective / refractive material）：可以折射一定量的光线。这种材质通常是透明材质，例如玻璃和水。

### 反射与折射

#### 反射定律

反射定律（Reflection Law）：入射角等于出射角。

![反射定律](assets/img-002.png)

由出射角等于入射角可知：

$$
\begin{aligned}
\omega_o + \omega_i &= 2\cos\theta \, \vec{n} = 2\left(\omega_i \cdot \vec{n}\right)\vec{n} \\
\omega_o &= -\omega_i + 2\left(\omega_i \cdot \vec{n}\right)\vec{n}
\end{aligned}
$$

如果从平面上方往下看，入射光线和反射光线在方位角上方向完全相反，也就是 $\phi_o = \left(\phi_i + \pi\right) \bmod 2\pi$。

#### 折射定律

折射定律（Snell's Law）反映了折射角和入射角的关系。

![折射定律](assets/img-003.png)

折射定律的公式如下：

$$
\eta_i \sin\theta_i = \eta_t \sin\theta_t
$$

其中 $\eta$ 是材质的折射率。如果从平面上方往下看，两条光线在方位角上方向是相反的。

常见材质的折射率如下表所示：

|      材质       | $\eta$  |
| :-------------: | :-----: |
|      真空       |   1.0   |
| 空气（海平面）  | 1.00029 |
| 水（20 摄氏度） |  1.333  |
|      玻璃       | 1.5–1.6 |
|      钻石       |  2.42   |

根据折射定律，我们在知道入射角、法线方向以及材质折射率的时候就可以求出折射角：

$$
\begin{aligned}
\cos\theta_t &= \sqrt{1 - \sin^2\theta_t} \\
&= \sqrt{1 - \left(\frac{\eta_i}{\eta_t}\right)^2 \sin^2\theta_i} \\
&= \sqrt{1 - \left(\frac{\eta_i}{\eta_t}\right)^2 \left(1 - \cos^2\theta_i\right)}
\end{aligned}
$$

根号下为非负数才有实数解。如果 $\frac{\eta_i}{\eta_t} > 1$，也就是说当入射介质的折射率大于折射（透射）介质的折射率时，在入射角大于临界角的情况下会发生全反射现象。下图是一个全反射的例子：

![全反射](assets/img-004.png)

## 菲涅耳项（Fresnel Reflection / Term）

在现实生活中，我们发现有这样的现象：当我们在不同的视角下观察同一表面时，反射强度会发生变化。如下图所示，当我们从不同的视角观察桌子时，桌子对书本的反射程度各不相同，这就是菲涅耳项带来的结果。

![菲涅耳带来的结果](assets/img-012.png)

对于导体和非导体，菲涅耳项满足：

- 对于非导体（绝缘体），入射光线与表面越接近掠射（入射角越大），被反射出去的光线越多。下图是非导体的反射率和入射角的关系图：

![非导体的反射率和入射角的关系](assets/img-005.png)

- 对于导体，在各个入射角度下都会有很高的反射率，且反射率与入射角关系不像非导体那样剧烈。下图是导体的反射率和入射角的关系图：

![导体的反射率和入射角](assets/img-006.png)

菲涅耳项的准确计算公式为：

$$
\begin{gathered}
R_{\mathrm{s}} = \left|\frac{n_1 \cos\theta_{\mathrm{i}} - n_2 \cos\theta_{\mathrm{t}}}{n_1 \cos\theta_{\mathrm{i}} + n_2 \cos\theta_{\mathrm{t}}}\right|^2 = \left|\frac{n_1 \cos\theta_{\mathrm{i}} - n_2 \sqrt{1 - \left(\frac{n_1}{n_2} \sin\theta_{\mathrm{i}}\right)^2}}{n_1 \cos\theta_{\mathrm{i}} + n_2 \sqrt{1 - \left(\frac{n_1}{n_2} \sin\theta_{\mathrm{i}}\right)^2}}\right|^2 \\
R_{\mathrm{p}} = \left|\frac{n_1 \cos\theta_{\mathrm{t}} - n_2 \cos\theta_{\mathrm{i}}}{n_1 \cos\theta_{\mathrm{t}} + n_2 \cos\theta_{\mathrm{i}}}\right|^2 = \left|\frac{n_1 \sqrt{1 - \left(\frac{n_1}{n_2} \sin\theta_{\mathrm{i}}\right)^2} - n_2 \cos\theta_{\mathrm{i}}}{n_1 \sqrt{1 - \left(\frac{n_1}{n_2} \sin\theta_{\mathrm{i}}\right)^2} + n_2 \cos\theta_{\mathrm{i}}}\right|^2
\end{gathered}
$$

$R_{\mathrm{s}}$ 和 $R_{\mathrm{p}}$ 分别是 s 偏振光和 p 偏振光对应的菲涅耳反射率，将它们平均一下可得到非偏振光的菲涅耳项：

$$
R_{\text{eff}} = \frac{1}{2}\left(R_{\mathrm{s}} + R_{\mathrm{p}}\right)
$$

上述精确计算较为复杂，在图形学中通常使用 Schlick 近似：

$$
\begin{aligned}
R\left(\theta\right) &= R_0 + \left(1 - R_0\right)\left(1 - \cos\theta\right)^5 \\
R_0 &= \left(\frac{n_1 - n_2}{n_1 + n_2}\right)^2
\end{aligned}
$$

## 微表面模型（Microfacet Material）

微表面模型是更接近物理的材质描述。我们认为**宏观表面**（Macroscale）是平坦且粗糙的，但是**微表面**（Microsurface）是凹凸不平但局部光滑的（每一个微小面元都是理想镜面），整体的光线反射情况应当是所有微表面反射情况的统计总和。从近处看是几何，从远处看就是一种材质。

对于微表面材质，我们使用法线分布来描述其粗糙程度：如果是光滑的表面，那么微表面法线分布比较集中；否则，法线会分散在各个方向。

![法线分布与材质效果](assets/img-007.png)

在微表面模型下，BRDF 可以写作：

$$
f\left(\mathbf{i}, \mathbf{o}\right) = \frac{\mathbf{F}\left(\mathbf{i}, \mathbf{h}\right) \mathbf{G}\left(\mathbf{i}, \mathbf{o}, \mathbf{h}\right) \mathbf{D}\left(\mathbf{h}\right)}{4\left(\mathbf{n} \cdot \mathbf{i}\right)\left(\mathbf{n} \cdot \mathbf{o}\right)}
$$

其中，$\mathbf{F}\left(\mathbf{i}, \mathbf{h}\right)$ 是菲涅耳项，$\mathbf{D}\left(\mathbf{h}\right)$ 是微表面法线沿半程向量 $\mathbf{h}$ 方向的分布函数（NDF），$\mathbf{G}\left(\mathbf{i}, \mathbf{o}, \mathbf{h}\right)$ 是几何项（Shadowing-Masking），用于刻画微表面内部相互遮挡所造成的能量衰减。自遮挡容易发生在几乎与反射面平行的掠射方向（Grazing angle）。

## 材质的分类

将材质分类为**各向同性材质**（Isotropic Material）和**各向异性材质**（Anisotropic Material）：

- **各向同性材质**（Isotropic Material）：各个方位角方向上微表面法线分布一致的材质，满足 $f_r\left(\theta_i, \phi_i; \theta_r, \phi_r\right) = f_r\left(\theta_i, \theta_r, \phi_r - \phi_i\right)$。
- **各向异性材质**（Anisotropic Material）：不同方位角方向上法线分布不一致的材质，即 $f_r\left(\theta_i, \phi_i; \theta_r, \phi_r\right)$ 依赖绝对方位角 $\phi_i, \phi_r$，无法化简为仅依赖 $\phi_r - \phi_i$ 的形式，常见于拉丝金属、丝绸与尼龙材料。

## BRDF 的性质

- 非负性（Non-negativity）

$$
f_r\left(\omega_i \rightarrow \omega_r\right) \ge 0
$$

- 线性（Linearity）

$$
L_r\left(\mathrm{p}, \omega_r\right) = \int_{H^2} f_r\left(\mathrm{p}, \omega_i \rightarrow \omega_r\right) L_i\left(\mathrm{p}, \omega_i\right) \cos\theta_i \, \mathrm{d}\omega_i
$$

![线性](assets/img-008.png)

- 可逆性（Reciprocity principle）

$$
f_r\left(\omega_r \rightarrow \omega_i\right) = f_r\left(\omega_i \rightarrow \omega_r\right)
$$

![可逆性](assets/img-009.png)

- 能量守恒（Energy conservation）

$$
\forall \omega_r, \quad \int_{H^2} f_r\left(\omega_i \rightarrow \omega_r\right) \cos\theta_i \, \mathrm{d}\omega_i \le 1
$$

- 各向同性 vs. 各向异性

  对于各向同性，BRDF 仅依赖方位角差，结合可逆性进一步有：

$$
\begin{aligned}
f_r\left(\theta_i, \phi_i; \theta_r, \phi_r\right) &= f_r\left(\theta_i, \theta_r, \phi_r - \phi_i\right) \\
  &= f_r\left(\theta_r, \theta_i, \phi_i - \phi_r\right) \\
  &= f_r\left(\theta_i, \theta_r, \left|\phi_r - \phi_i\right|\right)
\end{aligned}
$$

  对于各向异性，BRDF 依赖绝对方位角 $\phi_i, \phi_r$，无法化简为 $\left|\phi_r - \phi_i\right|$ 的形式，但仍满足基本互易性 $f_r\left(\theta_i, \phi_i; \theta_r, \phi_r\right) = f_r\left(\theta_r, \phi_r; \theta_i, \phi_i\right)$。

## BRDF 的测量

我们希望准确地测量真实世界材质的 BRDF。如下图所示，我们可以通过测角反射仪（Gonioreflectometer）实验测量某一种材质的 BRDF：

![BRDF 的测量](assets/img-010.png)

我们可以通过这样的装置得到各个入射方向和出射方向的 BRDF，测量的伪代码如下：

```cpp
foreach outgoing direction wo
    move light to illuminate surface with a thin beam from wo
    for each incoming direction wi
        move sensor to be at direction wi from surface
        measure incident radiance
```

## 参考资料

- [Everything has Fresnel](http://filmicworlds.com/blog/everything-has-fresnel/)
