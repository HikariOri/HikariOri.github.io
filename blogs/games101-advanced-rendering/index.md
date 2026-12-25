---
title: "高级渲染主题"
date: 2023-07-16
author: "Lemon"
categories: "GAMES101"
tags: ["计算机图形学", "高级渲染"]
series: "GAMES101"
seriesOrder: 8
description: "简单介绍下一些较高级的渲染方法"
---

# 高级渲染主题

> [!NOTE]
> 本文梳理无偏 / 有偏高级光线传播算法（BDPT / MLT / Photon Mapping / VCM / IR）、非表面与复杂外观建模以及程序化外观。课程总览见 @ref(rendering-knowledge::ch-rk-games101, text="GAMES101 核心知识精要")；实时全局光照进阶见 @ref(rendering-knowledge::ch-rk-prt, text="预计算辐射传输（PRT）")；PBR 基础见 @ref(physically-based-rendering::sec-texel-post, text="Physically Based Rendering")；前后篇分别为 @ref(games101-color-and-perception::sec-texel-post, text="GAMES101：颜色与感知") 与 @ref(games101-cameras-lenses-light-fields::sec-texel-post, text="GAMES101：相机、镜头和光场")。

## 高级光线传播

高级光线传播方法有如下几种：

- 无偏光线传播方法
  - Bidirectional path tracing（BDPT）：双向路径追踪；
  - Metropolis light transport（MLT）。
- 有偏光线传播方法
  - Photon mapping：光子映射；
  - Vertex connection and merging（VCM）。
- Instant radiosity（VPL / many light methods）

### 有偏与无偏蒙特卡洛估计

**无偏**（Unbiased）蒙特卡洛估计指的是不论我们选取多少样本进行估计，得到的期望值和正确值一样。

**有偏**（Biased）蒙特卡洛估计指的是如果我们取样后得到的估计值与要预测的真实值存在系统偏差，那么我们认为这是一个有偏估计。当我们采样数趋于无穷大时，如果估计值能收敛到正确值，则说明该有偏估计具有一致性（consistent）。

### Bidirectional Path Tracing

BDPT 指的是我们分别从光源和眼睛（摄像机）引出半路径，并将半路径的终点连接起来形成完整路径。这种方法非常适用于光源处光照传播路径比较复杂的情况。但是实现困难并且渲染非常慢，是一种无偏的估计。

![](assets/img-001.png)

### Metropolis Light Transport

MLT 使用马尔可夫链的方法进行采样：从当前采样点依据某种 PDF 跳到下一个采样点。

这种采样方式可以很容易地采样到某一条有效路径的邻近路径。其主要思想是，当一条路径可以到达光源时，那么邻近的路径也大概率可以到达光源。非常适用于困难场景的渲染，尤其是 SDS（Specular-Diffuse-Specular）路径。

但是很难估计收敛速度，每一个像素的收敛速度也不一样。由于局部扰动探索不均匀，画面在未完全收敛时会比较「脏」，因此很难直接应用到动画上。MLT 也是无偏估计。

![](assets/img-002.png)

### Photon Mapping

光子映射是一个分为两步的方法，是一种有偏估计，适合于 SDS 路径以及焦散（caustics）效果：

1. 从光源出发射出光子，当光子打到漫反射表面时停止并记录光子位置；
2. 从摄像机射出半路径，直到路径打到漫反射表面上。

我们需要通过局部密度估计来计算单位面积内光子数的多少，光子密度越高的地方应当越亮。对于任意一个着色点，我们选取邻近的 $N$ 个距离最近的光子，使用 $N$ 除以这些光子所占的面积 $\Delta A$ 就可以得到该点的局部密度。

![](assets/img-003.png)

为什么这是一个有偏的方法？如果 $N$ 太少易产生噪声，而 $N$ 太多又会过度模糊。只有当发射的光子数趋于无穷大时，$\Delta A$ 才趋近于 $\mathrm{d}A$；只要采样是有限的，得到的密度估计就会存在偏差，因此它是有偏但一致的估计。

### Vertex Connection and Merging

VCM 是一种结合了双向路径追踪和光子映射的方法。其主要思想是在双向路径追踪中，如果两条半路径的端点并未重合但距离足够近，也可以通过光子映射的思想将它们合并（Merge）。VCM 是一种有偏估计。

![](assets/img-004.png)

### Instant Radiosity（IR）

IR 最主要的思想是认为被光源照亮的表面本身可以当作一个小光源。从光源发射光线打到一些表面后，交点就成为新的虚拟点光源（VPL），之后就可以将这些虚拟点光源当作光源直接照亮场景。优点是渲染速度快并且在漫反射场景中表现得很好；缺点是不能很好地处理光滑镜面 / 光泽反射材质，且容易在 VPL 过近处出现高亮噪点。

![](assets/img-005.png)

## 高级外观建模（Advanced Appearance Modeling）

此节会介绍：

- Non-surface models（非表面模型）
  - Participating media（散射介质）
  - Hair / fur / fiber（BCSDF，毛发）
  - Granular material（颗粒材质）
- Surface models（表面模型）
  - Translucent material（BSSRDF）
  - Cloth（织物）
  - Detailed material（non-statistical BRDF）
- Procedural appearance

### Non-surface models

#### Participating media

对于一些散射介质，例如云、雾，我们认为它们是非表面模型。它们不存在一个明确的表面，而是由许多散射小颗粒组成的。任何一束光通过散射介质时，都会发生（部分）吸收或者散射。

![](assets/img-006.png)

我们采用**相位函数**（Phase Function）去描述在某一点光的散射强度与散射角度的关系。

![](assets/img-007.png)

在渲染散射介质时：

- Randomly choose a direction to bounce;
- Randomly choose a distance to go straight;
- At each 'shading point', connect to the light.

![](assets/img-008.png)

#### Hair / fur / fiber

光线与头发的作用不是简单的光线和表面的作用，首先将一根头发视为一个细圆柱体。

在 Kajiya-Kay 模型中，我们认为一束光射到头发上后，头发会将光线散射为一个圆锥。Kajiya-Kay 模型做出来的效果比较粗糙。

![](assets/img-009.png)

在 Marschner 模型中，我们将头发视为能够透光的「玻璃」圆柱，光线应该分为三部分，分别是：

- R：光线直接反射光；
- TT：光线经过两次折射后穿出的透射光；
- TRT：光线折射进入头发后经过一次介质内反射再折射出的光线。

![](assets/img-010.png)

以上模型对于人类毛发已经有了很好的表现，但是对于动物毛发来说表现并不够好。这是因为动物毛发不是单层结构，其内部还包含一层毛髓质（Medulla），因此引入双层圆柱模型（Double Cylinder Model）来对动物毛发进行建模。

![](assets/img-011.png)

在这个模型中我们额外增加了两种光：

- $\mathrm{TT}^s$：经过了中间毛髓质散射的 TT 光线；
- $\mathrm{TRT}^s$：经过了中间毛髓质散射的 TRT 光线。

这样 5 种光线结合在一起得到的毛发会更加真实。

#### Granular Material

粒状材质是由大量细小颗粒组成的材质，例如谷物、沙子、调味料等。这类材质通常也可以结合程序化建模或统计方法进行渲染。

![](assets/img-012.png)

### Surface models

#### Translucent Material

Translucent（半透明）材质指的是能够发生次表面散射的材质，光线可以从表面某一点进入并在另一点出射，例如玉石、牛奶、皮肤和水母都是典型的 Translucent 材质。

一条光在半透明材质上入射后，出射光的起点并不一定在入射点上（Subsurface Scattering），因此我们需要对 BRDF 进行拓展。

![](assets/img-013.png)

此时 BRDF 就拓展为了 **BSSRDF**（Bidirectional Scattering-Surface Reflectance Distribution Function），我们需要同时引入入射位置与出射位置参数，不仅对角度积分，还要对表面面积积分。BSSRDF 的定义为：

$$
S\left(x_i, \omega_i, x_o, \omega_o\right)
$$

渲染方程要修正为：

$$
L\left(x_o, \omega_o\right) = \int_{A} \int_{H^2} S\left(x_i, \omega_i, x_o, \omega_o\right) L_i\left(x_i, \omega_i\right) \cos\theta_i \, \mathrm{d}\omega_i \, \mathrm{d}A
$$

![](assets/img-014.png)

在偶极近似（Dipole Approximation）中，可以等效地认为一束光射入半透明材质表面相当于在介质外部和内部各放置一个虚拟点光源。

![](assets/img-015.png)

#### Cloth

织物的结构具有明显的层级：首先，多根纤维（Fiber）缠绕形成一股线（Ply），多股线（Ply）再相互缠绕形成一根纱线（Yarn）。

![](assets/img-016.png)

布料主要有两种编织工艺：一种是机织（Woven），通过纱线之间的经纬交错得到布料；另一种是针织（Knitted），类似于织毛衣的过程。

![](assets/img-017.png)

不同的布料有不同的外观模型，常见的渲染方法有：

- Render as Surface
  - Given the weaving pattern, calculate the overall behavior
  - Render using a BRDF
- Render as Participating Media
  - Properties of individual fibers & their distribution → scattering parameters
  - Render as a participating medium
- Render as Actual Fibers
  - Render every fiber explicitly

> 对于天鹅绒等绒毛立起明显的布料，直接使用传统表面 BRDF 并不合适。

### 真实世界模型

传统渲染器渲染出的画面有时显得不够真实，一个重要原因是材质表面过于完美。实际生活中的物体表面往往带有细微划痕，这些高频细节会让物体看起来更真实。

![](assets/img-018.png)

我们可以用微表面模型的法线分布来刻画这种情况：在微表面法线分布上引入划痕对应的高频法线贴图，就可以产生带有划痕的反射效果。但直接用路径追踪对这种高频法线采样时，光线很难恰好命中光源，导致极高方差。

![](assets/img-019.png)

因此，解决方案是针对每个像素覆盖的表面区域计算局部统计法线分布 $\mathcal{P}\text{-NDF}$，再利用该像素对应的 NDF 进行路径追踪。

![](assets/img-020.png)

此外，目前研究比较前沿的方向还包括基于波动光学（Wave Optics）的渲染（考虑衍射与干涉效应）。

## 程序化生成

程序化外观（Procedural Appearance）指的是不显式存储贴图，而是通过噪声函数动态计算表面材质属性。木纹、大理石、陶瓷等都可以利用噪声函数进行程序化生成。

不仅可以定义 2 维噪声，也可以定义 3 维实体噪声：当物体被切割时，3 维噪声能够自然且连续地计算出切面上的纹理。

例如下面这个简化的噪声阈值示例：

```cpp
if noise(x, y, z) > threshold:
    reflectance = 1
else:
    reflectance = 0
```
