---
id: ch-rk-prt
title: "Precomputation-Based Rendering（综述精读）"
tags: ["survey"]
---

# Precomputation-Based Rendering（综述精读）

## 一句话总结

Ravi Ramamoorthi 这篇综述 [@ramamoorthi2009precomputation] 把预计算渲染和 Precomputed Radiance Transfer（PRT）[@sloan2002precomputed] 整理成一套统一视角：利用光传输对光照的线性性，把固定几何、材质或视角下昂贵的阴影、互反射和环境光响应离线算成传输函数或矩阵，再在运行时把动态光照投影到球谐、wavelet [@ng2003allfrequency]、PCA [@sloan2003clustered] 等基底中，用点积或矩阵向量乘法快速重建画面。

## 为什么阅读

- 这篇文章把 @ref(ch-rk-pbr-overview, text="Physically Based Rendering")、渲染方程 [@kajiya1986rendering]、环境光照、球谐光照和实时全局光照联系到同一个框架中（高级光传输对照见 @ref(games101-advanced-rendering::sec-texel-post, text="GAMES101：高级光传输")）。
- PRT 是理解 light probe、irradiance volume、baked lighting、relighting 和实时 GI 近似的重要历史来源，也与 @ref(ch-rk-relightable-3dgs, text="Relightable 3D Gaussians") 中的预计算可见性与 SH 间接光照一脉相承。
- 它不是只讲某个算法，而是讲「哪些量可以固定、哪些量可以动态变化、预计算能换来什么、又会牺牲什么」。
- 对我理解现代实时渲染中的预积分、预过滤、缓存、压缩和动态更新边界很有帮助。

## 文章要解决的问题

### 背景

离线渲染可以用路径追踪、全局光照、复杂 BRDF 和精细阴影得到高质量图像，但一次渲染通常需要分钟到小时。实时渲染希望每秒生成几十帧以上，却很难直接承担完整的光照积分、可见性计算、互反射和高频材质响应。

很多交互式场景并不是所有属性都在每一帧变化。比如：

- 几何可以固定，只有环境光变化；
- 相机可以变化，但材质和几何固定；
- 电影 lighting design 中，视角、几何和材质常常固定，主要反复修改灯光；
- 游戏角色或道具可以局部变形，但大量遮挡关系和材质仍有可利用的相干性。

这为预计算提供了空间：把不会变化的部分提前算好，把会变化的部分留到运行时组合。

### 核心问题

如何在保持交互速度的同时，让动态光照、环境光、软阴影、互反射、光泽高光、材质编辑和局部动态几何尽可能接近离线渲染质量？

更具体地说：

- 如何把渲染方程中昂贵的光传输部分拆出来预计算？
- 如何表示动态环境光，使运行时只需要少量系数？
- 如何压缩每个顶点、像素或区域的传输函数，避免存储爆炸？
- 如何在固定几何之外进一步支持变化视角、材质和几何？

### 现有做法的不足

- 传统实时渲染主要依赖少量点光源和局部着色，难以表现复杂环境照明、软阴影和全局光照。
- 每次光照变化都重新离线渲染，无法用于交互式 lighting design 或游戏运行时。
- 只用球谐低阶系数可以高效表示漫反射低频光照，但无法表现尖锐阴影、太阳光、细小遮挡和高光。
- 全频方法可以表现高频效果，但会带来更大的存储、压缩和运行时组合成本。
- 预计算天然依赖固定属性；当光照、视角、材质和几何都自由变化时，可利用的相干性会急剧减少。

## 文章结构

1. 先从光传输线性性、反射方程、渲染方程和图像 relighting 说明预计算为什么可行。
2. 再介绍 environment map、球面卷积和 spherical harmonics，为低频环境光 PRT 做数学铺垫。
3. 接着讲 Sloan 等人的 PRT：为每个点预计算对光照基函数的传输响应，运行时与光照系数做点积。
4. 然后把 relighting 抽象成矩阵向量乘法，讨论 wavelet 全频表示和 CPCA 等传输压缩方法。
5. 之后讨论动态光照、变化视角、材质编辑和动态几何等扩展。
6. 最后总结 PRT 在 lighting design、局部光源、体积散射、理论工具和工业使用中的扩展，并给出未来研究方向。

## 核心观点

1. 预计算渲染的基础是光传输对入射光照的线性性：不同光源或光照基函数的响应可以先算出来，运行时再线性组合。
2. PRT 的本质是把渲染问题拆成「离线求传输」和「在线组合光照」，用存储和固定假设换取实时高质量光照。
3. 基底选择决定了能表示的频率范围：球谐适合低频漫反射，wavelet 适合稀疏和高频光照，PCA/CPCA 适合压缩相干的传输数据。
4. PRT 最困难的地方不是单个公式，而是自由度组合爆炸；光照、视角、材质和几何越动态，预计算越难复用。
5. PRT 虽然不能解决所有实时渲染问题，但它把很多离线效果第一次带入实时域，也推动了后来的球谐光照、光照缓存和预计算思想。

## 内容概述

### 整体思路

文章的整体脉络可以概括为：

```mermaid
flowchart TD
    A["固定场景属性<br/>几何 / 材质 / 视角 / 局部结构"] --> B["选择光照或传输基底<br/>SH / wavelet / PCA"]
    B --> C["离线渲染或积分<br/>得到每个基函数的响应"]
    C --> D["形成传输函数或传输矩阵"]
    D --> E["压缩与存储<br/>稀疏化 / CPCA / 局部低秩"]
    F["运行时动态光照"] --> G["投影为基底系数"]
    E --> H["点积或矩阵向量乘法"]
    G --> H
    H --> I["实时 relighting / shadow / GI"]
```

它不是把渲染方程完全实时求解，而是把渲染方程中对固定属性重复出现的部分提前变成可复用数据。

### 输入／前提

- 场景中至少有一部分属性固定，例如几何、材质、视角、局部变形模式或灯光类型。
- 光照可以表示为某种基底的线性组合，例如 environment map 的像素基、球谐基、wavelet 基或局部光源基。
- 离线阶段可以承担较高成本，用路径追踪、光线追踪或全局光照算法求每个基函数对应的响应。
- 运行时只需要快速更新动态变量，例如环境光方向分布、局部光源强度、视角或少量材质参数。

### 处理流程／论述线索

1. 从渲染方程说明光传输算子对光照是线性的。
2. 将任意光照分解为基函数的线性组合。
3. 对每个基函数离线计算图像、顶点或像素的响应。
4. 运行时使用同一组系数把这些响应线性组合起来。
5. 为了减少运行时和存储成本，引入球谐、wavelet、矩阵压缩、PCA 和 clustered PCA。
6. 在此基础上逐步放宽「固定光照之外其他都固定」的假设，支持变化视角、BRDF 编辑、局部变形、刚体运动和体积/次表面效果。

### 输出／结论

- PRT 可以把静态或半静态场景中的复杂光照效果搬到实时域，尤其适合动态环境光、软阴影、互反射和低频全局光照。
- 球谐 PRT 简洁、高效、工业可用，但主要覆盖低频效果。
- 全频 PRT 能表示尖锐阴影和高光，但实现、压缩、存储和动态视角支持更复杂。
- 未来实时渲染很可能不是纯 PRT 或纯实时追踪，而是预计算、可编程硬件和实时 ray tracing 的组合。

## 关键内容

### 1. 光传输线性性是整个方法的根

**作者的观点：**

如果固定几何、材质、相机或其他场景属性，那么最终辐射亮度对入射光照是线性的。也就是说，若光照可以写成多个基光照的加权和，那么最终图像也可以写成对应基图像的同样加权和。

**我的理解：**

这相当于把渲染器看成一个「光照输入 -> 图像输出」的线性系统。离线阶段对一组 basis light 分别渲染，运行时只要知道当前光照在这些 basis 上的系数，就可以把预渲染结果混合出来。

这个思想和很多现代实时渲染做法很像：不是每次都算完整积分，而是先把系统响应表格化、基底化或纹理化。

**出处：** Section 1 / Section 2.3 / Equation 2.5-2.7

### 2. 反射方程和渲染方程给出了预计算的对象

**作者的观点：**

反射方程描述表面一点对入射光的局部反射，渲染方程进一步把其他表面的出射亮度作为当前点的入射光，并通过几何项和可见性项耦合整个场景。用算子形式写，场景中的全局光传输可以被看成一个传输算子。

**我的理解：**

PRT 预计算的不是「某一张光照贴图」这么简单，而是在固定条件下把渲染方程中的传输关系打包起来。这个传输关系包含 BRDF、法线余弦、可见性、阴影，甚至多次互反射。

所以 PRT 更接近「把渲染方程的一部分离线求成一个可查询的线性算子」，而不是单纯的烘焙贴图。

**出处：** Section 2.1 / Section 2.2 / Equation 2.1-2.4

### 3. Environment map 和球谐把复杂自然光照变成少量系数

**作者的观点：**

自然光照往往来自大范围环境，而不是少数点光源。Environment map 可以表示远处光照的方向分布；对漫反射物体而言，表面 irradiance 等价于环境光与 half-cosine kernel 在球面上的卷积（正交函数展开与频域卷积数学基础参见 @ref(math-analysis::sec-ca-fourier, text="傅里叶分析") 与 @ref(math-differential-equations::sec-de-series-sl, text="级数解与 Sturm-Liouville 理论")）。这个卷积是强低通的，因此低阶球谐已经能近似大部分漫反射光照。

**我的理解：**

球谐光照的直觉是：漫反射表面本身会把高频光照「糊掉」。如果只关心漫反射或很宽的光泽反射，不需要完整保存环境贴图的每个像素，只要保存低频形状。文章提到 Lambertian half-cosine kernel 的能量主要集中在前 3 个频带（$l = 0, 1, 2$，即 2 阶 SH，共 9 个系数）。

这也是为什么很多引擎中的 diffuse IBL、light probe、irradiance volume 都使用低阶 SH。

**出处：** Section 3.1-3.3 / Equation 3.1-3.5 / Figure 3.4-3.5

### 4. Sloan PRT 把每个点对光照基函数的响应预计算出来

**作者的观点：**

经典 PRT [@sloan2002precomputed] 在每个顶点或表面点存储 transfer coefficient。运行时把环境光投影到同一组球谐基底中，再对每个点做一次光照系数和传输系数的点积，即可得到包含阴影和互反射影响的结果。

**我的理解：**

在普通 SH irradiance 中，SH 主要表示光照和漫反射卷积；在 PRT 中，每个点的 transfer 还可以包含该点的遮挡、局部几何、自阴影和多次反弹。也就是说，PRT 把「某个点从各方向接收光的能力」做成了一个方向函数。

这很像为每个顶点存一个「方向性的可见性/传输指纹」。动态环境光来了以后，只要问：当前环境光和这个指纹有多匹配？

**出处：** Section 4.1-4.2 / Equation 4.1-4.6 / Figure 4.1

### 5. Relighting 可以抽象成矩阵向量乘法

**作者的观点：**

如果把光照离散成向量 $\mathbf{L}$，把图像像素或模型顶点的输出亮度写成向量 $\mathbf{B}$，固定场景的传输可以写成矩阵 $\mathbf{T}$。于是 relighting 就变成：

$$
\mathbf{B} = \mathbf{T} \mathbf{L}
$$ {#eq-rk-prt-matrix}

**我的理解：**

这个抽象非常重要。它把 PRT 从「某个 SH shader 技巧」提升为一个普遍框架：只要能把渲染结果写成固定传输矩阵乘动态输入，就可以讨论基底、稀疏性、低秩、矩阵压缩、局部聚类和采样重建（SVD 与 PCA 降维基础参见 @ref(math-algebra::sec-la-svd, text="奇异值分解") 与 @ref(math-statistics::sec-la-pca, text="主成分分析")）。

运行时快不快，取决于 $\mathbf{T}$ 的表示是否足够小、足够稀疏，或者能不能被分块低秩近似。

**出处：** Section 5.1 / Equation 5.1

### 6. 球谐、wavelet 和 CPCA 分别对应不同频率与压缩策略

**作者的观点：**

球谐适合低频环境光和漫反射；wavelet [@ng2003allfrequency] 更适合 all-frequency relighting，因为它能同时处理小光源、尖锐阴影和较大范围光照的稀疏表示；传输矩阵本身也需要压缩，clustered PCA（CPCA）[@sloan2003clustered] 利用局部区域内传输函数的相干性来降低存储和计算量。

**我的理解：**

可以把几种表示方式理解成不同的取舍：

- SH：系数少、运行快、适合低频，不适合尖锐阴影和镜面高光。
- Wavelet：能抓住局部高频，适合 all-frequency，但数据结构和 GPU 实现更复杂。
- PCA/CPCA：不改变物理问题，而是压缩「很多点的传输函数很像」这一事实。

这也说明 PRT 的瓶颈往往不在单点公式，而在整个模型的传输数据规模。

**出处：** Section 5.2 / Section 5.3

### 7. 动态视角、材质和几何会让预计算自由度迅速膨胀

**作者的观点：**

早期 PRT 主要支持动态光照，之后的方法逐步支持变化视角、BRDF 编辑和动态几何。但同时动态改变光照、视角、材质和几何非常困难，因为每增加一个自由度，都可能需要在更高维空间中预计算。

**我的理解：**

PRT 最核心的限制就是「必须有东西不变」。如果什么都变，预计算就没有复用对象。作者在讨论中说得很直接：当场景每帧完全不同且没有相干性时，预计算基本就失去意义。

这也解释了为什么 PRT 更适合静态环境、固定材质、可控动画模式、lighting design 或低频探针，而不是完全动态开放世界里的所有光照问题。

**出处：** Section 6.1-6.4

### 8. PRT 的影响不止在实时渲染，也扩展到设计和理论工具

**作者的观点：**

PRT 方法被扩展到电影 lighting design、局部光源、近场光照、体积散射、次表面散射、植物叶片、BRDF 编辑、normal map filtering 和一些不直接依赖预计算的数学方法中。

**我的理解：**

这说明 PRT 的价值不只是「某个 2000 年代实时算法」。它提供了一种思维方式：把高成本物理过程拆成可重用的线性或近似线性模块，再用合适的基底、压缩和运行时组合恢复结果。

这个思想仍然能迁移到今天的实时 GI、神经表示、预过滤材质、缓存式光照和交互式设计工具中。

**出处：** Section 7

## 关键公式／模型 {#sec-rk-prt-formulas}

### 反射方程

曲面积分与球面积分基础参见 @ref(math-analysis::sec-va-surface-integrals, text="曲面积分")：

$$
B\left(\mathbf{x}, \omega_o\right) = E\left(\mathbf{x}, \omega_o\right) + \int_{\Omega_{2\pi}} \rho\left(\mathbf{x}, \omega_i, \omega_o\right) L_i\left(\mathbf{x}, \omega_i\right) \left(\omega_i \cdot \mathbf{n}\right) \, \mathrm{d}\omega_i
$$ {#eq-rk-prt-reflectance}

符号含义：

- $B\left(\mathbf{x}, \omega_o\right)$：从位置 $\mathbf{x}$ 沿观察方向 $\omega_o$ 出射的辐射亮度。
- $E\left(\mathbf{x}, \omega_o\right)$：表面自身发光。
- $\rho\left(\mathbf{x}, \omega_i, \omega_o\right)$：BRDF。
- $L_i\left(\mathbf{x}, \omega_i\right)$：从方向 $\omega_i$ 入射到点 $\mathbf{x}$ 的光。
- $\left(\omega_i \cdot \mathbf{n}\right)$：入射方向与法线的余弦项。

出处：Section 2.1 / Equation 2.1

### 渲染方程的算子形式

[@kajiya1986rendering]：

$$
B\left(\mathbf{x}, \omega_o\right) = E\left(\mathbf{x}, \omega_o\right) + \int_{S} \rho\left(\mathbf{x}, \omega_i, \omega_o\right) B\left(\mathbf{y}, -\omega_i\right) G\left(\mathbf{x}, \mathbf{y}\right) V\left(\mathbf{x}, \mathbf{y}\right) \, \mathrm{d}A
$$ {#eq-rk-prt-rendering-area}

可以写成：

$$
B = E + K\left(\rho\right) G B
$$

进一步有：

$$
B = \left(I - K\left(\rho\right) G\right)^{-1} E
$$

作者把其中的全局传输写成传输算子：

$$
T = \left(I - K\left(\rho\right) G\right)^{-1}, \qquad B = T E
$$ {#eq-rk-prt-operator}

符号含义：

- $G\left(\mathbf{x}, \mathbf{y}\right)$：几何项，描述两点之间的距离和方向余弦影响。
- $V\left(\mathbf{x}, \mathbf{y}\right)$：可见性项，判断两点之间是否被遮挡。
- $K\left(\rho\right)$：由 BRDF 决定的反射算子。
- $T$：包含多次反射的光传输算子。

出处：Section 2.2 / Equation 2.2-2.4

### 基图像 relighting

对每个光照基函数 $L_j$ 离线渲染：

$$
B_j = T L_j
$$

运行时若动态光照可写为：

$$
L\left(\omega_i\right) \approx \sum_j \alpha_j L_j\left(\omega_i\right)
$$

则最终图像可写为：

$$
B \approx \sum_j \alpha_j B_j
$$

符号含义：

- $L_j$：第 $j$ 个光照基函数。
- $B_j$：该基函数对应的预计算图像或响应。
- $\alpha_j$：当前动态光照在该基函数上的系数。

出处：Section 2.3 / Equation 2.5-2.7

### PRT transfer coefficient

在远场环境光和可见性函数下，Lambertian PRT [@sloan2002precomputed] 可写为：

$$
B\left(\mathbf{x}\right) = \int L\left(\omega_i\right) V\left(\mathbf{x}, \omega_i\right) \rho \max\left(\omega_i \cdot \mathbf{n}\left(\mathbf{x}\right), 0\right) \, \mathrm{d}\omega_i
$$

将光照展开到球谐基：

$$
L\left(\omega_i\right) = \sum_j \alpha_j Y_j\left(\omega_i\right)
$$

每个点的传输系数为：

$$
T_j\left(\mathbf{x}\right) = \int Y_j\left(\omega_i\right) V\left(\mathbf{x}, \omega_i\right) \rho \max\left(\omega_i \cdot \mathbf{n}\left(\mathbf{x}\right), 0\right) \, \mathrm{d}\omega_i
$$ {#eq-rk-prt-transfer}

运行时：

$$
B\left(\mathbf{x}\right) = \sum_j \alpha_j T_j\left(\mathbf{x}\right)
$$ {#eq-rk-prt-dot}

符号含义：

- $Y_j$：第 $j$ 个球谐基函数。
- $T_j\left(\mathbf{x}\right)$：点 $\mathbf{x}$ 对该光照基函数的预计算响应。
- $V\left(\mathbf{x}, \omega_i\right)$：点 $\mathbf{x}$ 朝方向 $\omega_i$ 的可见性。

出处：Section 4.2 / Equation 4.2-4.6

### Relighting 矩阵形式

$$
\mathbf{B} = \mathbf{T} \mathbf{L}
$$

符号含义：

- $\mathbf{L}$：离散化后的光照向量。
- $\mathbf{B}$：所有像素或顶点的输出亮度向量。
- $\mathbf{T}$：固定场景属性下的 light transport matrix。

出处：Section 5.1

## 示例代码或操作流程

```text
offline_precompute(scene, basis):
    freeze geometry / material / optional view

    for each surface point x:
        for each lighting basis function Y_j:
            T_j(x) = integrate_over_directions(
                Y_j(direction)
                * visibility(x, direction)
                * brdf_or_diffuse_term(x, direction)
                * cosine_term(x, direction)
                + optional_interreflection
            )

    compress transport coefficients if needed
    store T_j(x) per vertex / texel / cluster

runtime_render(dynamic_environment):
    alpha = project_lighting_to_basis(dynamic_environment)

    for each visible point x:
        radiance = dot(alpha, T(x))
        shade_or_interpolate(radiance)
```

代码作用：

- 离线阶段把固定场景对每个光照基函数的响应算出来。
- 运行时只把当前光照转换为基底系数，再与预计算传输系数做点积。
- 若使用 wavelet 或 CPCA，`T(x)` 可能不是完整系数数组，而是稀疏系数、局部 PCA 权重或分块低秩表示。

注意事项：

- 基底必须同时用于离线传输和运行时光照投影。
- 如果光照中有很强的高频成分，低阶 SH 会明显模糊阴影和高光。
- 若几何、材质或视角变化超出预计算假设，结果会失真或需要更高维预计算。

## 重要图片或图表

- Figure 1.1：展示 PRT 能处理的动态环境光、软阴影、BRDF 编辑、全局光照和动态效果，是文章动机的视觉总览。
- Figure 2.1：渲染方程中的几何项、可见性、BRDF 和入射/出射方向关系。
- Figure 3.1-3.2：真实环境光照和 cubemap environment map，说明为什么自然光照比少数点光源复杂。
- Figure 3.4：球谐基函数的形状，帮助理解 SH 如何表示球面函数。
- Figure 3.5：Lambertian kernel 的球谐系数衰减，解释为什么低阶 SH 对漫反射有效。
- Figure 4.1：经典 PRT 算法示意，展示预计算 transfer vector 与运行时光照系数点积。
- Figure 5.1-5.5：wavelet relighting、矩阵传输和 clustered PCA 的压缩思路。
- Figure 6.1-6.8：变化视角、材质编辑、动态几何和 shadow field 等扩展案例。
- Figure 7.1：PRT 在 lighting design、局部光源和 translucent materials 中的扩展效果。

说明：

这些图不是装饰，而是分别对应文章的几个关键抽象层级：渲染方程、环境光表示、传输函数、矩阵压缩和动态扩展。

## 案例与效果

### 文中案例

- 图像 relighting：对同一场景在不同光照下快速重建画面。
- Environment map lighting：用 HDR 环境贴图提供自然照明。
- Sloan PRT：在固定几何上实时改变低频环境光，并保留软阴影和互反射。
- Wavelet all-frequency relighting：支持更尖锐的阴影和高频光照。
- CPCA transport compression：降低传输矩阵存储和运行时计算。
- Lighting design：电影制作中固定视角、几何和材质，交互式修改灯光。
- Local lighting / near-field lighting：尝试把 PRT 从远场环境光扩展到局部光源。
- Subsurface / volumetric effects：把预计算思想用于次表面散射和雾气等体积效果。

### 主要结论

- PRT 可以在某些固定假设下把离线质量的复杂光照效果带到实时域。
- 最成功、最实用的方向之一是低频球谐光照，因为它计算和存储都足够轻。
- 全频效果、动态几何、动态材质和局部光源仍是难点。
- 预计算方法不会独立解决所有实时真实感渲染问题，更可能与实时 ray tracing 和 GPU 硬件方法结合。

### 我的判断

- 这篇综述非常适合作为 PRT 的总入口；它比单篇 Sloan PRT 论文 [@sloan2002precomputed] 更适合建立全局地图。
- 文章归属 *Foundations and Trends in Computer Graphics and Vision* 2007 卷期并于 2009 年正式出版（2007/2009）[@ramamoorthi2009precomputation]，技术语境早于现代硬件 ray tracing、DDGI、ReSTIR、neural rendering 等方法，因此「未来方向」需要结合今天技术重新评估。
- 但核心抽象仍然有效：只要系统存在可复用的固定部分，就可以考虑预计算、基底化、压缩和运行时重组。

## 局限性

### 作者说明的局限

- PRT 依赖固定属性；完全动态光照、视角、材质和几何同时变化时很难处理。
- 低阶 SH 主要适合低频光照，无法准确表示尖锐阴影、太阳光、高频环境细节和镜面高光。
- All-frequency PRT 存储成本高，实现复杂，在当时的图形硬件上不够轻便。
- 动态场景通常只能处理局部变形或刚体对象，难以统一支持复杂角色动画和全局形变。
- 局部光源和近场光照比远场 environment map 更难预计算和复用。
- 预计算时间本身也是问题，尤其是全局光照和大规模传输矩阵。

### 我发现的局限

- 文章的「实时」标准和硬件背景属于 2000 年代中后期，不能直接代表今天的实时 ray tracing 和 GPU compute 条件。
- 文章主要从传统基函数和矩阵压缩角度讨论，没有覆盖后来神经辐射场、神经 light transport、DDGI、RTX path tracing 等方向。
- PRT 强调线性光传输，但很多现代材质、后处理、参与介质和时域重建管线中会混入非线性步骤，需要额外判断是否还能套用这个框架。

## 重要摘录

> The central idea is the linearity of light transport.

出处：Section 1

> Precomputed radiance transfer is to find a middle ground.

出处：Section 6.4

## 可信度与时效性

- 作者是否具备相关经验：Ravi Ramamoorthi 是球谐光照、环境光照和 PRT 相关方向的重要研究者，文章也总结了作者及同时期大量工作。
- 是否引用可靠来源／是否来自权威课程：文章发表于 Foundations and Trends in Computer Graphics and Vision，属于系统综述，引用覆盖 Sloan PRT、Ng all-frequency relighting、CPCA、BRDF editing、shadow fields 等关键工作。
- 软件／API 版本：不涉及具体软件版本，讨论的是渲染理论、算法和当时 GPU 可编程管线。
- 内容是否可能过时：算法历史和数学框架仍然重要；硬件性能、实时 ray tracing、工业实践和未来方向已经明显变化。
- 是否经过实际验证：文章引用了多篇 SIGGRAPH/EGSR 等研究和工业教程，并讨论了视频游戏、lighting design 和软件实现中的采用情况。

## 我的理解

### 新学到的内容

- PRT 可以从三个层级理解：基图像组合、每点 transfer function、全局 transport matrix。
- SH 漫反射有效，不只是因为「方便」，而是因为 Lambertian convolution 本身强低通。
- All-frequency PRT 的主要挑战不是「不会算」，而是传输数据太大，且变化视角/材质/几何会让压缩和复用变难。
- CPCA 的关键直觉是局部表面上的传输函数往往相似，可以聚类后做低维表示。

### 这篇文章改变了我哪些认识

- 以前容易把 PRT 理解成一种旧式实时阴影技术；读完后更像是一个通用的「线性系统预计算」框架。
- 预计算不是和实时 ray tracing 对立，而是和硬件实时计算一起构成取舍空间。
- 渲染中的很多「缓存」和「预过滤」都可以回到同一个问题：哪些自由度固定，哪些自由度动态，剩下的维度能否被压缩。

### 可以应用到哪里

- Light probe / irradiance volume / SH lighting 的理论理解。
- 静态场景或半静态角色的动态环境光照。
- 离线或工具侧的 lighting design 快速反馈。
- 材质、BRDF 或 BTF 设计中的快速重光照预览。
- 研究实时 GI 时，用来分析某个方法到底预计算了哪部分 light transport。

### 没有解释清楚的地方

- 不同 all-frequency 方法在真实引擎中工程复杂度的比较还不够直观。
- 局部光源扩展只做了综述式介绍，具体实现需要继续读对应论文。
- 动态角色和现代硬件 ray tracing 结合的路线，文章受时代限制没有展开。

## 不理解的问题

- [ ] Wavelet triple-product 在实现上如何高效遍历非零项？
- [ ] CPCA 的聚类边界在动画或视角变化中会不会造成可见 discontinuity？
- [ ] 如果把 PRT 和现代 DDGI / RTXDI / ReSTIR GI 放在一起比较，哪些效果仍然更适合预计算？
- [ ] Neural light transport 是否可以被看成 PRT 中 transport compression 的现代版本？

## 需要实际验证

- [ ] 实现一个最小 SH PRT demo：固定模型、动态 HDR environment map、每顶点 9 或 25 个 transfer coefficient。
- [ ] 对比 9 系数（$l \le 2$）、16 系数（$l \le 3$）、25 系数（$l \le 4$）SH 在环境光和软阴影上的误差。
- [ ] 做一个小实验：同一模型的 transfer matrix 用 PCA / clustered PCA 压缩，看存储和误差如何变化。
- [ ] 观察尖锐太阳光下 SH PRT 的 artifacts，再与 wavelet 或 shadow map 方案对比。

## 相关资料与延伸阅读

- **书内章节**：@ref(ch-rk-pbr-overview, text="Physically Based Rendering") · @ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4") · @ref(ch-rk-disney-pbs, text="Physically-Based Shading at Disney") · @ref(ch-rk-rendering-pipeline, text="细说图形学渲染管线") · @ref(ch-rk-relightable-3dgs, text="Relightable 3D Gaussians")
- **站内专题与数学基础**：@ref(games101-advanced-rendering::sec-texel-post, text="GAMES101：高级光传输") · @ref(math-analysis::sec-ca-fourier, text="傅里叶分析") · @ref(math-differential-equations::sec-de-series-sl, text="级数解与 Sturm-Liouville 理论") · @ref(math-algebra::sec-la-svd, text="奇异值分解") · @ref(math-statistics::sec-la-pca, text="主成分分析") · @ref(math-analysis::sec-va-surface-integrals, text="曲面积分")
- **参考文献**：[@ramamoorthi2009precomputation] · [@sloan2002precomputed] · [@ng2003allfrequency] · [@sloan2003clustered] · [@kajiya1986rendering]

## 后续行动

- [ ] 单独整理球谐基函数与 diffuse irradiance 的 9 系数（$l \le 2$）闭式推导。
- [ ] 对照 Sloan et al. (2002) [@sloan2002precomputed]、Ng et al. (2003) [@ng2003allfrequency] 与 CPCA (2003) [@sloan2003clustered] 原文补全 wavelet / compression 实现细节。
