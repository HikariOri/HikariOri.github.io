---
title: "光线追踪"
date: 2023-07-16
author: "Lemon"
categories: "GAMES101"
tags: ["计算机图形学", "光线追踪"]
series: "GAMES101"
seriesOrder: 5
description: "光线追踪基本方法"
---

# 光线追踪

> [!NOTE]
> 本文梳理 Whitted-Style 光线追踪、加速结构（AABB / KD-Tree / BVH）、辐射度量学、渲染方程、蒙特卡洛积分与路径追踪。课程总览见 @ref(rendering-knowledge::ch-rk-games101, text="GAMES101 核心知识精要")；辐射度量学与 PBR 进阶见 @ref(physically-based-rendering::sec-texel-post, text="Physically Based Rendering")；蒙特卡洛积分的概率论基础见 @ref(math-probability::ch-prob-foundations, text="概率论基础与随机变量")；前后篇分别为 @ref(games101-geometry::sec-texel-post, text="GAMES101：几何") 与 @ref(games101-materials-and-appearances::sec-texel-post, text="GAMES101：材质与外观")。

光线追踪可以解决光栅化中没有很好解决的一些问题：

- 全局光照效果不好表示；
- 软阴影效果的产生；
- 光泽反射（Glossy reflection）；
- 间接光照：在漫反射场景中，有些光线在到达眼睛前反射不止一次。

光栅化是一种快速、近似的渲染方式，用于实时渲染；光线追踪是比较准确但是较慢的渲染方式，常用于离线渲染。

## 基本光线追踪方法

我们假设光线满足下面 3 点要求：

1. 光线沿直线传播；
2. 光线与光线之间「无碰撞」；
3. 光线从光源射入人眼中，但在路径反转的情况下，物理性质是不变的（光路的可逆性）。

光路可逆性（亥姆霍兹互易原理，Helmholtz Reciprocity）是几何光学的基本物理规律，也是光线追踪能够从相机反向发射光线的重要理论基础：

- 通过每像素投射一条光线生成图像；
- 通过向光源发送阴影光线来检查阴影。

视眼睛（相机）为一个点，光源为点光源。对于每一个像素，我们从眼睛向像素画出一条光线，如果光线和物体有交点（这个交点要求是光线上的第一个交点，因为后面的交点都会被第一个交点遮挡），将这个交点和光源进行连线，如果可以连接到光源（即连线上无遮挡），那么这一点会被光源照亮，在这一点上要计算着色。

![](assets/img-001.png)

![](assets/img-002.png)

## Whitted-Style 光线追踪

从眼睛沿着像素连接一条光线，我们认为光线在传播过程中会发生反射和折射，且假设反射是完美的镜面反射。将所有反射、折射点和光源连接起来，如果可以连接，则这一点会被光源照亮，那么这一点的着色要叠加到这个像素上。对于一个像素，可能对应多个被照亮的点，**需要将这些点的着色全部叠加到这个像素上**；同时光线在每次弹射中存在能量衰减，不会无限反射。

![](assets/img-003.png)

在上图中，通过了像素但还没通过反射、折射点的光线称为 primary ray，经过了反射、折射点的光线称为 secondary rays，从反射、折射点连接到光源的光线称为 shadow rays。

我们需要求出光线与物体表面的交点，才能确定反射点和折射点。

## 光线—表面求交

### 光线方程

光线方程通过其起点位置和一个方向向量定义，如下所示：

![](assets/img-004.png)

光线方程为：

$$
\mathbf{r}\left(t\right) = \mathbf{o} + t\mathbf{d}, \quad 0 \le t < \infty
$$

### 光线与隐式表面求交

先来看光线如何和球面求交，已知光线方程为：

$$
\mathbf{r}\left(t\right) = \mathbf{o} + t\mathbf{d}, \quad 0 \le t < \infty
$$

球面方程为：

$$
\mathbf{p}: \left(\mathbf{p} - \mathbf{c}\right)^2 - R^2 = 0
$$

那么光线和球面的交点满足：

$$
\left(\mathbf{o} + t\mathbf{d} - \mathbf{c}\right)^2 - R^2 = 0
$$

这是一个二次方程，可以写为：

$$
\begin{aligned}
at^2 + bt + c &= 0 \\
a &= \mathbf{d} \cdot \mathbf{d} \\
b &= 2\left(\mathbf{o} - \mathbf{c}\right) \cdot \mathbf{d} \\
c &= \left(\mathbf{o} - \mathbf{c}\right) \cdot \left(\mathbf{o} - \mathbf{c}\right) - R^2
\end{aligned}
$$

这个方程的解为：

$$
t = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

解出的 $t$ 为非负实数时，光线与球面就有交点。

对于一般的隐式表面，其方程为：

$$
\mathbf{p}: f\left(\mathbf{p}\right) = 0
$$

代入光线方程得：

$$
f\left(\mathbf{o} + t\mathbf{d}\right) = 0
$$

只要求解出的 $t$ 为非负实数，则光线与表面有交点。

### 光线与显式三角形面求交

> 对于一个封闭的曲面，我们可以通过求从某点发出的射线与曲面的交点个数来判断该点是在这个曲面的内部还是外部。如果交点个数为奇数，则该点在曲面内部；如果交点个数为偶数，则该点在曲面外部。

三角形一定处于一个平面上，光线与三角形求交分为两步：

1. 求出光线与三角形所在平面的交点；
2. 判断这个交点是否在三角形内部。

对于一个平面，我们可以使用平面的法向量和平面上的一点来表示这个平面的方程：

![](assets/img-005.png)

假设平面的法向量为 $\mathbf{N}$，平面上的一点为 $\mathbf{p}'$，则平面方程为：

$$
\mathbf{p}: \left(\mathbf{p} - \mathbf{p}'\right) \cdot \mathbf{N} = 0
$$

将光线方程代入平面方程得：

$$
\left(\mathbf{o} + t\mathbf{d} - \mathbf{p}'\right) \cdot \mathbf{N} = 0
$$

解得：

$$
t = \frac{\left(\mathbf{p}' - \mathbf{o}\right) \cdot \mathbf{N}}{\mathbf{d} \cdot \mathbf{N}}
$$

然后检查 $t$ 是否为非负实数。

### Möller–Trumbore 算法

对于 $\triangle P_0 P_1 P_2$，在三角形平面上的点满足：

$$
\mathbf{P} = \left(1 - b_1 - b_2\right)\mathbf{P}_0 + b_1\mathbf{P}_1 + b_2\mathbf{P}_2
$$

求交点得：

$$
\mathbf{O} + t\mathbf{D} = \left(1 - b_1 - b_2\right)\mathbf{P}_0 + b_1\mathbf{P}_1 + b_2\mathbf{P}_2
$$

解得：

$$
\begin{bmatrix}
t \\
b_1 \\
b_2
\end{bmatrix} = \frac{1}{\mathbf{S}_1 \cdot \mathbf{E}_1}\begin{bmatrix}
\mathbf{S}_2 \cdot \mathbf{E}_2 \\
\mathbf{S}_1 \cdot \mathbf{S} \\
\mathbf{S}_2 \cdot \mathbf{D}
\end{bmatrix}
$$

其中：

$$
\begin{aligned}
\mathbf{E}_1 &= \mathbf{P}_1 - \mathbf{P}_0 \\
\mathbf{E}_2 &= \mathbf{P}_2 - \mathbf{P}_0 \\
\mathbf{S} &= \mathbf{O} - \mathbf{P}_0 \\
\mathbf{S}_1 &= \mathbf{D} \times \mathbf{E}_2 \\
\mathbf{S}_2 &= \mathbf{S} \times \mathbf{E}_1
\end{aligned}
$$

最后检查 $t \ge 0$、$b_1 \ge 0$、$b_2 \ge 0$、$1 - b_1 - b_2 \ge 0$ 是否同时成立，成立则说明光线与三角形有有效交点。

## 光线—表面求交加速

简单的光线表面求交算法对每一个像素都需要对每一个三角形进行测试，然后找出深度最小的那个点，这个算法需要计算 $\text{\#pixels} \times \text{\#triangles}$ 次，是非常慢的。

### 包围盒（Bounding Volumes）

将物体使用一个简单的包围盒包起来，如果光线与包围盒都没有交点，则一定与这个物体表面没有交点，所以我们可以先测试包围盒，如果光线与包围盒有交点，再测试物体。

我们常用的包围盒是**轴对齐包围盒**（Axis-Aligned Bounding Box，AABB），包围盒的长宽高和坐标轴都是平行的。我们认为包围盒是 3 对无限大的平行平面围成的区域。

先来看一下 2 维情况下光线与包围盒的求交：

![](assets/img-006.png)

我们求出光线在 $x$ 方向一对平面上的两个交点以及 $y$ 方向一对平面上的两个交点，那么最终光线在包围盒内部的部分是这些交点区间的交集。

可以认为：

- 光线进入到三对平面中，才可以进入到包围盒；
- 光线离开任意一对平面，就会离开包围盒。

在 3 维的情况下，我们对每对平面求一个 $t_{\min}$ 和 $t_{\max}$，然后令 $t_{\text{enter}} = \max\left\{t_{\min}\right\}$，$t_{\text{exit}} = \min\left\{t_{\max}\right\}$。

如果 $t_{\text{exit}} < 0$，则包围盒在光线起点的「背面」；如果 $t_{\text{exit}} \ge 0$ 且 $t_{\text{enter}} < 0$，则光线起点在包围盒内。

综上所述，当 $t_{\text{enter}} < t_{\text{exit}}$ 且 $t_{\text{exit}} \ge 0$ 时，光线和包围盒有交点。

使用轴对齐包围盒可以非常快速地计算出 $t$，例如对于垂直于 $x$ 轴的平面：

![](assets/img-007.png)

$t$ 求出来为：

$$
t = \frac{\mathbf{p}'_x - \mathbf{o}_x}{\mathbf{d}_x}
$$

### 空间划分

为了可以加速光线和物体求交点，我们可以使用大小相同的网格将原本比较大的包围盒进行划分。我们进行网格划分分为以下几个步骤：

1. 找到场景中的包围盒；
2. 将包围盒划分成一个一个小格子；
3. 存储哪些小格子中包含物体（我们认为物体都是非实心的面，只记录包含面的小格子，物体内部不包含面的小格子不计入）；
4. 判断光线是否和格子相交，如果光线和某个格子相交并且这个格子中包含物体，那么我们要对存储在这个网格内的所有物体进行求交。

![](assets/img-008.png)

在这里，我们有两个假设：

1. 判断光线和格子是否相交是很快的；
2. 我们可以使用类似于光栅化直线的方式来判断光线与哪些网格是相交的。

一般来说，格子的划分不可以太稀疏也不可以太稠密，需要对格子的数量进行控制。网格的数量 $\text{\#cells} = C \times \text{\#objs}$，在 3 维情况下，$C \approx 27$。

这种划分方式对于物体分布均匀的场景比较合适。对于物体分布稀疏的场景需要多次和格子进行相交判断，这种方法相对不合适。

还有其他空间划分方法，包括八叉树（Oct-Tree）、KD 树（KD-Tree）以及 BSP 树（BSP-Tree）。

![](assets/img-009.png)

- **八叉树**（Oct-Tree）：将一个包围盒切成八块（图中是二维情况，只有 4 块）。对于每一个小格子我们会继续进行划分直到小格子中没有物体或者物体的数量比较少；
- **KD 树**（KD-Tree）：每一次都进行一次水平划分或者竖直划分，将包围盒分成两部分，形成二叉树的存储结构。沿各坐标轴交替进行划分，保证划分的空间相对均匀；
- **BSP 树**（BSP-Tree）：每一次选择一个任意方向的超平面进行划分，并不是沿着轴平行方向划分。

三种划分方法中，KD 树更常用并且使用起来比较方便，可以用二叉树来存储。在每一个二叉树节点中，我们都要储存以下信息：

- 如果是非叶子节点，需要存储划分轴、划分的位置以及孩子节点的指针；
- 如果是叶子节点，需要存储格子中包含的物体。

实际划分出的盒子均在叶子节点上。

![](assets/img-010.png)

我们通过类似于二分查找的方式计算交点：

- 如果光线和一个节点有交点，那么需要继续检测它和其子节点的交点；
- 如果光线和叶子节点有交点，那么它需要和格子内的所有物体求交点。

这种方法存在两个问题：首先，格子和一个三角形面是否相交的判断比较复杂；其次，一个物体可能会跨越多个不同的格子，需要多次存储。因此我们会使用更常用的物体划分方式。

### 物体划分

**物体划分**（Bounding Volume Hierarchy，BVH）的主要思想是对物体进行划分，并重新计算包围盒。BVH 中，每一个物体只属于一个叶子包围盒。

BVH 的划分主要分为以下几步：

1. 计算当前物体集合的包围盒；
2. 将物体组成的集合划分为两个子集合；
3. 计算每个子集合的包围盒；
4. 当叶子节点的三角形面数量足够少的时候，停止划分。

![](assets/img-011.png)

当我们进行划分的时候，也有不同的划分技巧：

1. 沿着最长的轴划分为两半（让长轴变短，分割更加均匀）；
2. 取中间的物体进行划分，可以保证两边三角形数量差不多（找到第 $k$ 个物体的算法可以在 $\mathcal{O}\left(n\right)$ 的时间内解决，被称作快速选择算法）；
3. 当包围盒中的物体数量小于一定阈值的时候停止划分。

非叶子节点存储：

- 包围盒；
- 孩子节点的指针。

叶子节点存储：

- 包围盒；
- 包围盒中的物体。

BVH 的遍历：

```cpp
Intersect(Ray ray, BVH node) {
    if (ray misses node.bbox) return;

    if (node is a leaf node) {
        test intersection with all objs;
        return closest intersection;
    }

    hit1 = Intersect(ray, node.child1);
    hit2 = Intersect(ray, node.child2);
    return the closer of hit1, hit2;
}
```

## 辐射度量学（Basic Radiometry）

### Radiant Energy And Flux

**Radiant energy**：指的是电磁辐射的能量（The energy of electromagnetic radiation），单位为焦耳，符号记为：

$$
Q \, \left[\mathrm{J} = \text{Joule}\right]
$$

**Radiant flux（power）**：指的是单位时间内的能量（The energy emitted, reflected, transmitted or received, per unit time），单位是瓦特：

$$
\Phi \equiv \frac{\mathrm{d}Q}{\mathrm{d}t} \, \left[\mathrm{W} = \mathrm{Watt}\right]\left[\mathrm{lm} = \text{lumen}\right]^*
$$

> Radiant flux 是对单位时间内流过传感器的光子数目的度量。

### Radiant Intensity

**Radiant Intensity** 指的是光源在单位立体角上的功率（The power per unit solid angle）。数学定义为：

$$
I\left(\omega\right) \equiv \frac{\mathrm{d}\Phi}{\mathrm{d}\omega} \, \left[\frac{\mathrm{W}}{\mathrm{sr}}\right]\left[\frac{\mathrm{lm}}{\mathrm{sr}} = \mathrm{cd} = \text{candela}\right]
$$

#### 立体角（Solid Angle）

在 2 维中，弧度制的定义如下：

$$
\theta = \frac{l}{r}
$$

单位为 $\mathrm{rad}$，整圆的角度为 $2\pi \, \mathrm{rad}$。

在 3 维中，立体角的定义如下：

$$
\omega = \frac{A}{r^2}
$$

![](assets/img-012.png)

单位为 $\mathrm{sr}$，整球对应的立体角为 $4\pi \, \mathrm{sr}$。

接下来我们推出微分立体角（Differential Solid Angle）的公式：

![](assets/img-013.png)

$$
\begin{aligned}
\mathrm{d}A &= \left(r \, \mathrm{d}\theta\right)\left(r \sin\theta \, \mathrm{d}\phi\right) \\
&= r^2 \sin\theta \, \mathrm{d}\theta \, \mathrm{d}\phi \\
\mathrm{d}\omega &= \frac{\mathrm{d}A}{r^2} = \sin\theta \, \mathrm{d}\theta \, \mathrm{d}\phi
\end{aligned}
$$

对整个球面的微分立体角进行积分：

$$
\Omega = \int_{S^2} \mathrm{d}\omega = \int_{0}^{2\pi} \int_{0}^{\pi} \sin\theta \, \mathrm{d}\theta \, \mathrm{d}\phi = 4\pi
$$

对于各向同性点光源，对 $\mathrm{d}\Phi$ 积分得：

$$
\begin{aligned}
\Phi &= \int_{S^2} \mathrm{d}\Phi \\
&= \int_{S^2} I \, \mathrm{d}\omega \\
&= 4\pi I
\end{aligned}
$$

所以：

$$
I = \frac{\Phi}{4\pi}
$$

### Irradiance

Irradiance：是指单位面积上所接收的功率（The power per unit area incident on a surface point）：

$$
E\left(\mathbf{x}\right) \equiv \frac{\mathrm{d}\Phi\left(\mathbf{x}\right)}{\mathrm{d}A} \, \left[\frac{\mathrm{W}}{\mathrm{m}^2}\right]\left[\frac{\mathrm{lm}}{\mathrm{m}^2} = \mathrm{lux}\right]
$$

若一束垂直截面积为 $\mathrm{d}A_{\perp}$ 的光以与表面法线成 $\theta$ 角的方向照射到表面微元 $\mathrm{d}A$ 上，由于有效投影面积 $\mathrm{d}A_{\perp} = \mathrm{d}A \cos\theta$，表面接收到的辐照度与 $\cos\theta$ 成正比，这正是 **Lambert 余弦定律**的辐射度量学解释。

假设点光源以功率 $\Phi$ 均匀向外发出光线，一个球面上的 Irradiance 和这个球的半径成平方反比。假设在半径为 $1$ 的球面上的 Irradiance 为 $E$，则在半径为 $r$ 的球面上的 Irradiance 为：

$$
\begin{aligned}
E' &= \frac{\Phi}{4\pi r^2} \\
&= \frac{E}{r^2}
\end{aligned}
$$

### Radiance

Radiance 是描述光在环境中分布的基本场量：

- Radiance 是与光线相关的量；
- 渲染就是在计算 Radiance。

![](assets/img-014.png)

Radiance 是单位立体角、单位投影面积上的功率（The power emitted, reflected, transmitted or received by a surface, per unit solid angle, per projected unit area）：

$$
L\left(\mathrm{p}, \omega\right) \equiv \frac{\mathrm{d}^2 \Phi\left(\mathrm{p}, \omega\right)}{\mathrm{d}\omega \, \mathrm{d}A \cos\theta} \, \left[\frac{\mathrm{W}}{\mathrm{sr} \cdot \mathrm{m}^2}\right]\left[\frac{\mathrm{cd}}{\mathrm{m}^2} = \frac{\mathrm{lm}}{\mathrm{sr} \cdot \mathrm{m}^2} = \mathrm{nit}\right]
$$

我们可以从两个方面来理解 Radiance：

- 从入射角度来说（Incident Radiance），我们认为 Radiance 是单位立体角下的 Irradiance：

$$
L\left(\mathrm{p}, \omega\right) = \frac{\mathrm{d}E\left(\mathrm{p}\right)}{\mathrm{d}\omega \cos\theta}
$$

> Incident radiance is the irradiance per unit solid angle arriving at the surface.

- 从出射角度来说（Exiting Radiance），我们认为 Radiance 是单位投影面积下的 Intensity：

$$
L\left(\mathrm{p}, \omega\right) = \frac{\mathrm{d}I\left(\mathrm{p}, \omega\right)}{\mathrm{d}A \cos\theta}
$$

> Exiting surface radiance is the intensity per unit projected area leaving the surface.

### Irradiance vs. Radiance

Irradiance: total power received by area $\mathrm{d}A$.

Radiance: power received by area $\mathrm{d}A$ from "direction" $\mathrm{d}\omega$.

那么 Irradiance 可以表示为 Radiance 在所有角度上的积分：

$$
\begin{aligned}
\mathrm{d}E\left(\mathrm{p}, \omega\right) &= L_i\left(\mathrm{p}, \omega\right) \cos\theta \, \mathrm{d}\omega \\
E\left(\mathrm{p}\right) &= \int_{H^2} L_i\left(\mathrm{p}, \omega\right) \cos\theta \, \mathrm{d}\omega
\end{aligned}
$$

我们这里只对上半球进行积分，下半球方向的光线对这一点没有任何贡献。

![](assets/img-015.png)

## BRDF

### BRDF 介绍

BRDF 的全称是 Bidirectional Reflectance Distribution Function，翻译过来就是双向反射分布函数。

BRDF 是一个描述表面上一点反射特性的函数：将从 $\omega_i$ 方向入射并在 $\mathrm{d}A$ 上接收到的微分辐照度 $\mathrm{d}E_i$，映射到任意出射方向 $\omega_o$ 上的微分辐亮度 $\mathrm{d}L_o$。

![](assets/img-016.png)

我们可以将反射分为两步：

1. 光线入射到某一点，得到了一部分能量；
2. 这个点将得到的能量发射出去。

Differential irradiance incoming：

$$
\mathrm{d}E\left(\omega_i\right) = L\left(\omega_i\right) \cos\theta_i \, \mathrm{d}\omega_i
$$

Differential radiance exiting（due to $\mathrm{d}E\left(\omega_i\right)$）：

$$
\mathrm{d}L_r\left(\omega_r\right)
$$

The BRDF represents how much light is reflected into each outgoing direction $\omega_r$ from each incoming direction.

![](assets/img-017.png)

BRDF 的定义如下：

$$
\begin{aligned}
f_r\left(\omega_i \rightarrow \omega_r\right) &= \frac{\mathrm{d}L_r\left(\omega_r\right)}{\mathrm{d}E_i\left(\omega_i\right)} \\
  &= \frac{\mathrm{d}L_r\left(\omega_r\right)}{L\left(\omega_i\right) \cos\theta_i \, \mathrm{d}\omega_i} \, \left[\frac{1}{\mathrm{sr}}\right]
\end{aligned}
$$

### 反射方程（The Reflection Equation）

![](assets/img-018.png)

对于某一个出射方向，对应的能量应该是所有入射方向光线的叠加，于是我们可以得到反射方程：

$$
L_r\left(\mathrm{p}, \omega_r\right) = \int_{H^2} f_r\left(\mathrm{p}, \omega_i \rightarrow \omega_r\right) L_i\left(\mathrm{p}, \omega_i\right) \cos\theta_i \, \mathrm{d}\omega_i
$$

> 反射 radiance 依赖于入射 radiance，这个入射 radiance 又依赖于另外一个点处的反射 radiance，这是一个递归的过程。

### 渲染方程（The Rendering Equation）

反射方程为：

$$
L_r\left(\mathrm{p}, \omega_r\right) = \int_{H^2} f_r\left(\mathrm{p}, \omega_i \rightarrow \omega_r\right) L_i\left(\mathrm{p}, \omega_i\right) \cos\theta_i \, \mathrm{d}\omega_i
$$

有些物体本来就会发光，于是我们加上自发光项，便得到了渲染方程：

$$
L_o\left(\mathrm{p}, \omega_o\right) = L_e\left(\mathrm{p}, \omega_o\right) + \int_{\Omega^+} L_i\left(\mathrm{p}, \omega_i\right) f_r\left(\mathrm{p}, \omega_i, \omega_o\right)\left(\mathbf{n} \cdot \omega_i\right) \, \mathrm{d}\omega_i
$$

> 注意，所有的方向向量都约定为朝外（从着色点出发）。

我们可以认为 $L_i$ 包含其他点光源、面光源以及其他物体二次反射光线，最终结果使用积分的方式进行叠加。渲染方程可以简写为：

$$
l\left(u\right) = e\left(u\right) + \int l\left(v\right) K\left(u, v\right) \, \mathrm{d}v
$$

我们可以通过算子形式进一步简化公式为：

$$
L = E + KL
$$

其中 $K$ 是反射操作符（light transport operator），上述方程在离散化后可视为线性方程，$L$、$E$ 为向量，$K$ 是 light transport matrix。

求解得：

$$
L = \left(I - K\right)^{-1} E
$$

级数（Neumann 级数）展开得：

$$
\begin{aligned}
L &= \left(I + K + K^2 + K^3 + \cdots\right) E \\
&= E + KE + K^2 E + K^3 E + \cdots
\end{aligned}
$$

每一项分别代表的是：物体直接发出的光，光源经过一次反射的光，光源经过两次反射得到的间接光照……

光栅化着色通常只计算 $E$ 和 $KE$；其中 $KE$ 对应直接光照，$K^2 E + K^3 E + \cdots$ 对应间接光照，$KE + K^2 E + K^3 E + \cdots$ 对应全局光照。

## 蒙特卡洛积分（Monte Carlo Integration）

对于任意一个函数，无论其表达式复杂与否，我们都希望能够求出这个函数的积分值。在微积分中我们学习过黎曼积分，即：分割、近似、求和、取极限，这对于表达式较为简单的函数很好操作，但对于表达式比较复杂甚至无法写出解析形式的函数来说是不可行的。对于这类函数我们可以采用数值方法求出其积分值，蒙特卡洛法就是这样的一种数值方法。

蒙特卡洛积分会进行多次随机采样，将采样点对应的函数值除以采样点对应的概率密度，然后求平均，将这个结果作为积分估计值。

对于下面这个积分：

$$
\int_{a}^{b} f\left(x\right) \, \mathrm{d}x
$$

取随机变量：

$$
X_i \sim p\left(x\right)
$$

则蒙特卡洛积分估计为：

$$
F_N = \frac{1}{N} \sum_{i = 1}^{N} \frac{f\left(X_i\right)}{p\left(X_i\right)}
$$

例如 $X_i$ 满足均匀分布：

$$
X_i \sim p\left(x\right) = \frac{1}{b - a}
$$

则蒙特卡洛积分为：

$$
F_N = \frac{b - a}{N} \sum_{i = 1}^{N} f\left(X_i\right)
$$

蒙特卡洛积分对于任何合法的概率密度分布都是成立的。使用蒙特卡洛积分要注意两点：

1. 采样的次数越多，得到的结果方差越小、越准确；
2. 对哪个变量 $x$ 进行采样，就要对对应的变量 $x$ 进行积分。

## 路径追踪（Path Tracing）

Whitted-Style 光线追踪有两个问题：

1. 只做理想镜面反射 / 折射，不能很好地表示 glossy 材质的物体。

![](assets/img-019.png)

2. 在漫反射材质之间没有继续追踪二次反射（缺乏 Color Bleeding 等间接光照效果）。

![](assets/img-020.png)

所以 Whitted-Style 光线追踪在物理上是不完整的，但渲染方程本身是精确的：

$$
L_o\left(\mathrm{p}, \omega_o\right) = L_e\left(\mathrm{p}, \omega_o\right) + \int_{\Omega^+} L_i\left(\mathrm{p}, \omega_i\right) f_r\left(\mathrm{p}, \omega_i, \omega_o\right)\left(\mathbf{n} \cdot \omega_i\right) \, \mathrm{d}\omega_i
$$

我们现在就要求解这个积分。

### 积分求解

假设我们在下面场景中渲染一个只有直接光照的像素：

![](assets/img-021.png)

我们先忽略渲染方程中的自发光项：

$$
L_o\left(\mathrm{p}, \omega_o\right) = \int_{\Omega^+} L_i\left(\mathrm{p}, \omega_i\right) f_r\left(\mathrm{p}, \omega_i, \omega_o\right)\left(\mathbf{n} \cdot \omega_i\right) \, \mathrm{d}\omega_i
$$

使用蒙特卡洛积分求出这个积分值：

$$
\int_{a}^{b} f\left(x\right) \, \mathrm{d}x \approx \frac{1}{N} \sum_{k = 1}^{N} \frac{f\left(X_k\right)}{p\left(X_k\right)}, \quad X_k \sim p\left(x\right)
$$

被积函数 $f\left(\omega_i\right)$ 是：

$$
L_i\left(\mathrm{p}, \omega_i\right) f_r\left(\mathrm{p}, \omega_i, \omega_o\right)\left(\mathbf{n} \cdot \omega_i\right)
$$

pdf 选取半球上的均匀分布：

$$
p\left(\omega_i\right) = \frac{1}{2\pi}
$$

所以积分估计值求出来为：

$$
\begin{aligned}
L_o\left(\mathrm{p}, \omega_o\right) &= \int_{\Omega^+} L_i\left(\mathrm{p}, \omega_i\right) f_r\left(\mathrm{p}, \omega_i, \omega_o\right)\left(\mathbf{n} \cdot \omega_i\right) \, \mathrm{d}\omega_i \\
&\approx \frac{1}{N} \sum_{i = 1}^{N} \frac{L_i\left(\mathrm{p}, \omega_i\right) f_r\left(\mathrm{p}, \omega_i, \omega_o\right)\left(\mathbf{n} \cdot \omega_i\right)}{p\left(\omega_i\right)}
\end{aligned}
$$

这个算法就是一个**适用于直接光照**的正确着色算法，伪代码为：

```cpp
shade(p, wo)
    Randomly choose N directions wi ~ pdf
    Lo = 0.0
    For each wi
        Trace a ray r(p, wi)
        If ray r hit the light
            Lo += (1 / N) * L_i * f_r * cosine / pdf(wi)
    Return Lo
```

### 介绍全局光照

对于间接光照，对于下图中的 $P$ 点，如果我们想要求出来自 $Q$ 点的光线，我们可以看作从 $P$ 点看向 $Q$ 点时，$Q$ 点向该方向出射的辐亮度。那么以上的伪代码可以改写为递归的形式：

![](assets/img-022.png)

伪代码为：

```cpp
shade(p, wo)
    Randomly choose N directions wi ~ pdf
    Lo = 0.0
    For each wi
        Trace a ray r(p, wi)
        If ray r hit the light
            Lo += (1 / N) * L_i * f_r * cosine / pdf(wi)
        Else If ray r hit an object at q
            Lo += (1 / N) * shade(q, -wi) * f_r * cosine / pdf(wi)
    Return Lo
```

### 介绍路径追踪

#### 指数爆炸问题

如果我们在每次弹射采样 $N$ 次，那么在经过 $r$ 次反射后，光线的数目可以达到 $N^r$ 条，会使计算量指数级增长。

![](assets/img-023.png)

当且仅当 $N = 1$ 时，才不会出现指数爆炸的情况。也就是说，对每个着色点只追踪一条光线。这样做会产生噪声，解决办法很简单：只需在每个像素中追踪更多路径（高 SPP），然后取平均即可。

```cpp
shade(p, wo)
    Randomly choose one direction wi ~ pdf(w)
    Trace a ray r(p, wi)
    If ray r hit the light
        Return L_i * f_r * cosine / pdf(wi)
    Else If ray r hit an object at q
        Return shade(q, -wi) * f_r * cosine / pdf(wi)
```

> 这就是路径追踪，即 $N = 1$；对于 $N \neq 1$ 的情况称为分布式光线追踪（Distributed Ray Tracing）。

对于路径追踪，使用如下的光线生成算法（与光线投射非常相似）：

```cpp
ray_generation(camPos, pixel)
    Uniformly choose N sample positions within the pixel
    pixel_radiance = 0.0
    For each sample in the pixel
        Shoot a ray r(camPos, cam_to_sample)
        If ray r hit the scene at p
            pixel_radiance += (1 / N) * shade(p, sample_to_cam)
    Return pixel_radiance
```

这个算法还有一个问题：递归永远不会结束。虽然物理上光线确实可以无限次弹射，但在程序里显然不行，我们必须采用无偏的方法让递归停下来。

#### 递归停止问题

引入俄罗斯轮盘赌（Russian Roulette，RR）来解决这个问题。假设光线有 $P$ 的概率继续射出，此时将返回值除以 $P$（返回 $L_o / P$）；有 $1 - P$ 的概率终止追踪，此时直接返回 $0$。

使用这种方式得到的数学期望是无偏的：$E = P \cdot \left(L_o / P\right) + \left(1 - P\right) \cdot 0 = L_o$。

引入 RR 后 `shade` 的伪代码是：

```cpp
shade(p, wo)
    Manually specify a probability P_RR
    Randomly select ksi in a uniform dist. in [0, 1]
    If (ksi > P_RR) return 0.0;

    Randomly choose ONE direction wi ~ pdf(w)
    Trace a ray r(p, wi)
    If ray r hit the light
        Return L_i * f_r * cosine / pdf(wi) / P_RR
    Else If ray r hit an object at q
        Return shade(q, -wi) * f_r * cosine / pdf(wi) / P_RR
```

> 这个算法在理论上是正确的路径追踪算法！

但在低采样率下很没有效率：

![](assets/img-024.png)

如上图所示，在 Low SPP 下噪声非常明显。

#### 对光源采样

对于同一个着色点来说，如果光源面积很大，使用较少的光线就可以击中光源；但如果光源面积很小，绝大多数随机光线都会错过光源，计算量与方差都会大幅上升。

![](assets/img-025.png)

为了解决这个问题，我们直接在光源表面上采样，这样就不会有直接光照的采样光线被浪费。

![](assets/img-026.png)

假设对面积为 $A$ 的光源均匀采样，则：

$$
\text{pdf} = \frac{1}{A} \quad \left(\int \text{pdf} \, \mathrm{d}A = 1\right)
$$

但是蒙特卡洛积分的采样必须在积分域上进行。此时积分域从立体角变成了光源面积，我们需要找到 $\mathrm{d}\omega$ 和 $\mathrm{d}A$ 之间的关系。$\mathrm{d}\omega$ 是 $\mathrm{d}A$ 在单位球面上的投影，因此：

$$
\mathrm{d}\omega = \frac{\mathrm{d}A \cos\theta'}{\left\|x' - x\right\|^2}
$$

于是就可以写出对光源面积积分的渲染方程：

$$
\begin{aligned}
L_o\left(\mathbf{x}, \omega_o\right) &= \int_{\Omega^+} L_i\left(\mathbf{x}, \omega_i\right) f_r\left(\mathbf{x}, \omega_i, \omega_o\right) \cos\theta \, \mathrm{d}\omega_i \\
&= \int_{A} L_i\left(\mathbf{x}, \omega_i\right) f_r\left(\mathbf{x}, \omega_i, \omega_o\right) \frac{\cos\theta \cos\theta'}{\left\|x' - x\right\|^2} \, \mathrm{d}A
\end{aligned}
$$

以前我们假设光线是通过均匀半球采样「意外」打中光源的，现在我们将贡献拆分为两部分：

1. 直接光照（对光源直接采样），不需要做 RR；
2. 间接光照（对半球采样其他非发光物体），需要做 RR。

![](assets/img-027.png)

对光源采样的伪代码如下：

```cpp
shade(p, wo)
    // Contribution from the light source.
    Uniformly sample the light at x' (pdf_light = 1 / A)
    L_dir = L_i * f_r * cos θ * cos θ' / |x' - p|^2 / pdf_light

    // Contribution from other reflectors.
    L_indir = 0.0
    Test Russian Roulette with probability P_RR
    Uniformly sample the hemisphere toward wi (pdf_hemi = 1 / 2pi)
    Trace a ray r(p, wi)
    If ray r hit a non-emitting object at q
        L_indir = shade(q, -wi) * f_r * cos θ / pdf_hemi / P_RR

    Return L_dir + L_indir
```

最后一件事，考虑光源与着色点之间的遮挡：

![](assets/img-028.png)

```cpp
shade(p, wo)
    // Contribution from the light source.
    L_dir = 0.0
    Uniformly sample the light at x' (pdf_light = 1 / A)
    Shoot a ray from p to x'
    If the ray is not blocked in the middle
        L_dir = L_i * f_r * cos θ * cos θ' / |x' - p|^2 / pdf_light

    // Contribution from other reflectors.
    L_indir = 0.0
    Test Russian Roulette with probability P_RR
    Uniformly sample the hemisphere toward wi (pdf_hemi = 1 / 2pi)
    Trace a ray r(p, wi)
    If ray r hit a non-emitting object at q
        L_indir = shade(q, -wi) * f_r * cos θ / pdf_hemi / P_RR

    Return L_dir + L_indir
```

**这就是最终的路径追踪算法！**

最后放一张 Cornell Box 的对比图：

![Cornell Box](assets/img-029.jpg)

（图片来源：[Cornell Box Comparison](http://www.graphics.cornell.edu/online/box/compare.html)）

左边是使用路径追踪的渲染图，右边是真实照片，可以看到渲染结果与真实照片非常接近。
