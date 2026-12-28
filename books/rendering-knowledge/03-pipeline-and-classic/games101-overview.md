---
id: ch-rk-games101
title: "GAMES101 核心知识精要"
tags: ["course-notes", "computer-graphics"]
---

# GAMES101 核心知识精要

## 一句话总结

这份 GAMES101 汇编笔记是一张计算机图形学入门地图：从线性代数、变换和概率出发，经过光栅化、反走样、着色、纹理、几何表示和网格处理，再进入光线追踪、辐射度量、渲染方程、路径追踪、材质外观，最后补充相机、颜色和动画，把「如何用数学和物理把三维世界生成二维图像」串成完整体系。

## 为什么阅读

- 它覆盖了计算机图形学入门最核心的骨架，比只读某个渲染专题更适合作为知识地图。
- 之前整理过 @ref(ch-rk-rendering-pipeline, text="细说图形学渲染管线")、@ref(ch-rk-rasterizing-curves, text="A Rasterizing Algorithm for Drawing Curves")、@ref(ch-rk-pbr-overview, text="Physically Based Rendering") 和 @ref(ch-rk-prt, text="Precomputation-Based Rendering")，这份笔记可以把这些主题放回 GAMES101 的整体框架里。
- 它同时讲实时渲染和离线渲染：前半部分偏光栅化管线，后半部分偏物理渲染和路径追踪。
- 它包含公式、算法伪代码和直觉解释，适合后续拆成概念笔记。

## 文章要解决的问题

### 背景

计算机图形学要解决的是：如何用计算机描述几何、相机、光照、材质和运动，并把它们变成屏幕上的图像。这个过程横跨数学、物理、感知和工程实现。

这份笔记按照 GAMES101 的课程结构，从最基础的向量、矩阵和概率开始，逐步搭建完整渲染流程：

- 几何如何表示和变换；
- 三维对象如何投影到二维屏幕；
- 三角形如何变成像素；
- 像素颜色如何由光照和材质决定；
- 遮挡、阴影、走样和纹理过滤如何处理；
- 更真实的全局光照如何用光线追踪和路径追踪求解；
- 相机、颜色和动画如何把图像生成连接到真实感知和运动。

### 核心问题

如何从三维场景生成一张可信的二维图像？

这个问题可以拆成几层：

- 形状层：如何表示点、曲线、曲面、网格、隐式几何和显式几何？
- 变换层：如何把模型坐标变到世界、相机、裁剪和屏幕空间？
- 离散层：如何把连续几何和连续信号采样成像素，并减少走样？
- 光照层：如何从局部反射模型过渡到物理正确的渲染方程？
- 算法层：如何在速度、存储、噪声和真实感之间做取舍？

### 现有做法的不足

- 只学光栅化容易知道「怎么画三角形」，但不理解真实光照和材质的物理意义。
- 只学路径追踪容易知道「怎么积分」，但不理解实时管线为什么要用采样、Z Buffer、纹理过滤和 shader。
- 只背公式容易失去主线；GAMES101 的价值在于把公式放到从模型到图像的流程里。
- 课程笔记本身是汇编型材料，适合复习和建立地图，但很多高级主题只概览，需要继续读专项资料。

## 文章结构 {#sec-rk-g101-structure}

1. 第一部分数学知识：线性代数、变换、视图/投影和概率基础（分章笔记见 @ref(math-algebra::part-la, text="代数学：线性代数")、@ref(games101-transformation::sec-texel-post, text="GAMES101：变换")、@ref(quaternions-and-3d-rotation::sec-texel-post, text="四元数与三维旋转")）。
2. 第二部分光栅化：屏幕空间、三角形光栅化、反走样、采样、Z Buffer（见 @ref(games101-rasterization::sec-texel-post, text="GAMES101：光栅化")）。
3. 第三部分着色：Blinn-Phong、着色频率、实时管线、纹理映射、环境贴图、凹凸贴图、阴影贴图（见 @ref(games101-shading::sec-texel-post, text="GAMES101：着色与纹理")）。
4. 第四部分几何：隐式/显式几何、Bézier 曲线曲面、Loop / Catmull-Clark 细分、网格简化（见 @ref(games101-geometry::sec-texel-post, text="GAMES101：几何")）。
5. 第五部分光线追踪：Shadow Mapping、Whitted-style ray tracing、BVH、辐射度量、渲染方程 [@kajiya1986rendering]、路径追踪、材质与高级光传输（见 @ref(games101-ray-tracing::sec-texel-post, text="GAMES101：光线追踪")、@ref(games101-materials-and-appearances::sec-texel-post, text="GAMES101：材质与外观")、@ref(games101-advanced-rendering::sec-texel-post, text="GAMES101：高级光传输")）。
6. 第六部分其他知识：相机、镜头、光场、颜色系统、关键帧动画、物理模拟、粒子、动力学和流体模拟（见 @ref(games101-cameras-lenses-light-fields::sec-texel-post, text="GAMES101：相机、透镜与光场")、@ref(games101-color-and-perception::sec-texel-post, text="GAMES101：颜色与感知")、@ref(games101-animation::sec-texel-post, text="GAMES101：动画与模拟")）。

## 核心观点

1. 图形学不是一个单点算法，而是一条从几何、相机、采样、着色到成像的管线。
2. 变换矩阵、齐次坐标和投影是三维世界进入屏幕空间的基础。
3. 光栅化的核心是快速近似：三角形覆盖、深度测试、采样和纹理过滤共同决定图像质量。
4. 着色模型从经验的 Blinn-Phong 走向物理的 BRDF、渲染方程和微表面模型。
5. 光线追踪和路径追踪用更统一的物理模型处理反射、折射、阴影和全局光照，但代价是采样噪声和计算成本。
6. 相机、颜色和动画说明图形学最终不只是几何和光照，还要符合真实成像、人眼感知和时间连续性。

## 内容概述

### 整体思路

这份笔记可以整理成两条互相补充的主线：

```mermaid
flowchart TD
    A["数学基础<br/>向量 / 矩阵 / 概率"] --> B["几何变换<br/>模型 / 视图 / 投影"]
    B --> C["光栅化管线<br/>三角形 / 采样 / Z Buffer"]
    C --> D["局部着色<br/>Blinn-Phong / 纹理 / Shader"]
    D --> E["实时图像"]

    A --> F["辐射度量<br/>Radiance / Irradiance / BRDF"]
    F --> G["渲染方程"]
    G --> H["光线追踪 / 路径追踪"]
    H --> I["全局光照图像"]
```

前一条主线解释实时渲染如何高效把三角形画到屏幕上；后一条主线解释真实感渲染如何从物理光传输出发求解图像。

### 输入／前提

- 三维模型：点、三角形网格、曲线曲面、隐式几何或显式几何。
- 相机参数：位置、朝向、FOV、焦距、光圈、传感器。
- 材质参数：漫反射、镜面反射、BRDF、法线分布、折射率、菲涅耳项。
- 光照信息：点光源、面光源、环境贴图、发光物体或全局光传输。
- 图像输出：屏幕空间、像素、颜色空间、采样率。

### 处理流程／论述线索

1. 用向量和矩阵描述空间、方向和变换。
2. 用齐次坐标统一平移、旋转、缩放和投影。
3. 把三维模型变换到屏幕空间，并用三角形光栅化生成像素覆盖。
4. 用采样、滤波、MSAA、Mipmap、各向异性过滤减少走样。
5. 用局部光照模型和 shader 为像素计算颜色。
6. 用几何表示、曲线曲面和网格操作构造更复杂的形状。
7. 用光线追踪处理可见性、阴影、反射、折射和全局光照。
8. 用辐射度量、BRDF 和渲染方程建立物理正确的光照模型。
9. 用蒙特卡洛路径追踪近似求解高维积分。
10. 补充相机、颜色和动画，把渲染结果连接到成像、感知和运动。

### 输出／结论

- 一套图形学入门知识框架。
- 一条实时渲染管线的核心流程。
- 一条物理渲染与路径追踪的核心流程。
- 多个可拆分的概念节点：变换、投影、光栅化、反走样、着色、纹理、BRDF、渲染方程、路径追踪、BVH、相机、颜色、动画。

## 关键内容

### 1. 向量、矩阵和齐次坐标是图形学的基础语言

**作者的观点：**

向量用于描述位置差、方向、法线和光线方向；矩阵用于描述变换；齐次坐标把平移和线性变换统一到同一种矩阵乘法中。

**我的理解：**

图形学里的很多操作看起来不同，例如移动模型、旋转相机、投影到屏幕、插值纹理，但底层都是「把一个空间中的量变到另一个空间」。齐次坐标的关键好处是让复杂变换可以组合成一个矩阵。

**出处：** Chapter 1 / Chapter 2 / Equation 2.20-2.27

### 2. 变换链条决定三维世界如何进入屏幕

**作者的观点：**

图形从模型到屏幕需要经过模型变换、视图变换、投影变换和视口变换。相机可以通过相对运动思想变换到标准位置；投影分为正交投影和透视投影。

**我的理解：**

这部分是理解渲染管线的骨架。模型变换回答「物体在哪里」，视图变换回答「相机怎么看」，投影变换回答「三维如何压成二维」，视口变换回答「规范坐标如何落到像素」。后面所有光栅化和着色都建立在这个空间转换结果上。

**出处：** Chapter 2 / Chapter 4.1 / Equation 2.35-2.40 / Equation 4.1

### 3. 光栅化是把连续三角形离散成像素

**作者的观点：**

光栅化把物体绘制到屏幕上。三角形是最基本的多边形，具有清晰的内外定义，并且可以通过顶点属性插值得到内部属性。三角形光栅化可以通过判断像素中心是否在三角形内部来完成。

**我的理解：**

光栅化的本质是采样：连续三角形在屏幕上覆盖一个区域，但屏幕只能显示离散像素，所以要对像素中心或多个采样点判断覆盖关系。这里立刻引出了走样问题，也引出了 MSAA、过滤和 Mipmap。

**出处：** Chapter 4 / Equation 4.2

### 4. 反走样的核心是先滤波再采样

**作者的观点：**

走样来自高频信号和低频采样之间的不匹配。反走样的基本思路是在采样前对信号进行模糊或低通滤波，实际中可用 MSAA 近似。

**我的理解：**

这部分是图形学中非常重要的信号处理入口。锯齿、摩尔纹、车轮效应本质上都是采样率不足导致的 artifacts。提高分辨率是一种办法，但更普遍的办法是过滤高频，避免频谱重叠。

**出处：** Chapter 5.1-5.5

### 5. Z Buffer 是实时可见性处理的关键

**作者的观点：**

画家算法需要排序，而且遇到循环遮挡会失效。Z Buffer 为每个像素维护当前最近深度和颜色，遍历三角形时只更新更近的片段。

**我的理解：**

Z Buffer 的价值在于把全局排序问题变成局部逐像素比较。它非常适合硬件并行，也解释了为什么现代实时管线可以高速处理大量三角形。

**出处：** Chapter 5.7 / Z Buffer pseudo-code

### 6. Blinn-Phong 是局部经验着色模型

**作者的观点：**

Blinn-Phong 将着色拆成环境光、漫反射和高光三部分。漫反射遵循 Lambert 余弦定律，高光用半程向量和指数项控制高光集中程度。

**我的理解：**

Blinn-Phong 不追求完整物理正确，而是提供一个直观、便宜、可控的局部模型。它适合解释传统实时着色，但没有处理遮挡、互反射、能量守恒和真实材质响应。

**出处：** Chapter 6 / Equation 6.1-6.5

### 7. 纹理是「内存 + 查询 + 过滤」

**作者的观点：**

纹理可以看作表面上定义的漫反射系数，也可以用于环境贴图、凹凸贴图、位移贴图和阴影贴图。纹理太小会出现马赛克，纹理太大又会走样，因此需要双线性插值、Mipmap、三线性插值和各向异性过滤。

**我的理解：**

纹理不只是图片贴到模型上，而是把复杂数据存成可查询函数。纹理映射最核心的工程问题是：一个屏幕像素对应纹理上的哪个区域？如果只取一个 texel，就会在放大或缩小时产生问题。

**出处：** Chapter 8 / Equation 8.1-8.6

### 8. 几何表示在「容易生成」和「容易判断」之间取舍

**作者的观点：**

隐式几何容易判断点是否在表面上，但不直观；显式几何容易枚举和绘制点，但难以判断空间点是否属于表面。曲线曲面、点云、Polygon Mesh、CSG、距离函数和 fractals 都是不同表示方式。

**我的理解：**

几何表示的选择会影响整个管线。光栅化天然喜欢三角网格，ray marching 喜欢距离函数，建模工具喜欢曲线曲面，仿真和重建可能喜欢点云或隐式场。

**出处：** Chapter 9 / Chapter 10 / Chapter 11

### 9. 光线追踪用几何求交统一处理可见性

**作者的观点：**

光线追踪从相机向像素发射光线，求与场景的交点，再根据反射、折射和 shadow ray 计算颜色。由于直接和所有物体求交代价过高，需要 AABB、空间划分和 BVH 等加速结构。

**我的理解：**

光线追踪把「看到什么」和「光如何传播」转化成光线与几何的求交问题。它比光栅化更自然地处理反射、折射和阴影，但核心代价也集中在大量求交上，所以 BVH 是实际可用性的关键。

**出处：** Chapter 13 / Equation 13.1-13.12 / BVH pseudo-code

### 10. 渲染方程把真实感渲染写成光传输积分

**作者的观点：**

Radiance、Irradiance、Intensity 和 BRDF 为物理光照提供精确定义。渲染方程把出射 radiance 写成自发光和所有入射方向反射贡献的积分。

**我的理解：**

这是从经验模型进入物理模型的关键。Blinn-Phong 是「我给你一个公式算亮度」，渲染方程则是「所有方向来的光经过材质反射后贡献到某个出射方向」。路径追踪就是在求这个积分和递归光传输。

**出处：** Chapter 14 / Equation 14.11-14.17

### 11. 路径追踪用蒙特卡洛积分求解渲染方程

**作者的观点：**

渲染方程包含积分和递归。蒙特卡洛积分可以用随机采样估计积分；路径追踪每条路径只采样一个方向，通过每像素多样本平均避免指数爆炸；俄罗斯轮盘赌用于无偏地终止递归；光源采样可以显著降低噪声。

**我的理解：**

路径追踪的核心不是「递归发很多光线」，而是「用随机路径估计光传输积分」。它的质量来自统计收敛，问题也来自统计噪声。光源采样、重要性采样和后续高级采样方法都是围绕降低方差展开。

**出处：** Chapter 15 / Equation 15.1-15.6 / Path tracing pseudo-code

### 12. 材质由 BRDF 和更复杂的散射模型描述

**作者的观点：**

BRDF 描述某个入射方向的光在某个出射方向上反射多少。Lambertian、glossy、refractive、Fresnel、microfacet、anisotropic material 都可以放到材质外观框架中；半透明材质需要从 BRDF 扩展到 BSSRDF。

**我的理解：**

材质不是简单的颜色，而是方向相关的光传输函数。微表面模型特别重要，因为它把粗糙度、法线分布、菲涅耳和几何遮挡统一在一个物理直觉里，也连接到了现代 PBR。

**出处：** Chapter 16 / Chapter 17.2 / Equation 16.2 / Equation 16.8 / Equation 17.1-17.2

### 13. 相机、颜色和动画把图像生成连接到感知和时间

**作者的观点：**

小孔成像、薄透镜、曝光、景深和光场描述成像过程；颜色来自人眼对光谱的感知而不是波长本身；动画和物理模拟描述场景随时间变化。

**我的理解：**

这些章节提醒我：图形学输出的不是抽象矩阵，而是给人看的图像和运动。相机模型影响景深、运动模糊和曝光；颜色空间影响显示与感知；动画模拟影响时间一致性和物体可信度。

**出处：** Chapter 18 / Chapter 19 / Chapter 20

## 关键公式／模型 {#sec-rk-g101-formulas}

### 齐次坐标下的平移

向量与矩阵运算基础参见 @ref(math-algebra::sec-la-vector-ops, text="向量运算")、@ref(math-algebra::sec-la-matrix-ops, text="矩阵运算") 与 @ref(math-algebra::sec-la-affine-graphics, text="仿射变换与齐次坐标")：

$$
\begin{bmatrix}
x' \\
y' \\
w'
\end{bmatrix}
=
\begin{bmatrix}
1 & 0 & t_x \\
0 & 1 & t_y \\
0 & 0 & 1
\end{bmatrix}
\begin{bmatrix}
x \\
y \\
1
\end{bmatrix}
$$

符号含义：

- 点用 $\left(x, y, 1\right)^{\mathrm{T}}$ 表示。
- 向量用 $\left(x, y, 0\right)^{\mathrm{T}}$ 表示，因此不受平移影响。

出处：Chapter 2.1.2 / Equation 2.20

### 视口变换

$$
\mathbf{M}_{\mathrm{viewport}} =
\begin{bmatrix}
\frac{\mathrm{width}}{2} & 0 & 0 & \frac{\mathrm{width}}{2} \\
0 & \frac{\mathrm{height}}{2} & 0 & \frac{\mathrm{height}}{2} \\
0 & 0 & 1 & 0 \\
0 & 0 & 0 & 1
\end{bmatrix}
$$

符号含义：

- 将规范坐标 $\left[-1, 1\right]^2$ 映射到屏幕坐标 $\left[0, \mathrm{width}\right] \times \left[0, \mathrm{height}\right]$。

出处：Chapter 4.1 / Equation 4.1

### 三角形内部测试

$$
\mathrm{inside}\left(t, x, y\right) =
\begin{cases}
1, & \text{point}\left(x, y\right) \text{ in triangle } t \\
0, & \text{otherwise}
\end{cases}
$$

符号含义：

- 可以用叉乘判断点是否在三角形每条边同侧。
- 实际光栅化常对像素中心 $\left(x + 0.5, y + 0.5\right)$ 采样。

出处：Chapter 4.2 / Equation 4.2

### Blinn-Phong 反射模型

$$
\begin{aligned}
L &= L_a + L_d + L_s \\
  &= k_a I_a + k_d \frac{I}{r^2} \max\left(0, \mathbf{n} \cdot \mathbf{l}\right) + k_s \frac{I}{r^2} \max\left(0, \mathbf{n} \cdot \mathbf{h}\right)^p
\end{aligned}
$$ {#eq-rk-g101-blinn-phong}

符号含义：

- $L_a$：环境光项。
- $L_d$：漫反射项。
- $L_s$：高光项。
- $\mathbf{h} = \frac{\mathbf{v} + \mathbf{l}}{\left\|\mathbf{v} + \mathbf{l}\right\|}$：半程向量。
- $p$：高光指数，越大高光越集中。

出处：Chapter 6 / Equation 6.5

### 重心坐标插值

$$
\left(x, y\right) = \alpha \mathbf{A} + \beta \mathbf{B} + \gamma \mathbf{C}, \qquad \alpha + \beta + \gamma = 1, \quad \alpha, \beta, \gamma \ge 0
$$

$$
V = \alpha V_A + \beta V_B + \gamma V_C
$$ {#eq-rk-g101-barycentric}

符号含义：

- $\left(\alpha, \beta, \gamma\right)$ 是三角形内点的重心坐标。
- $V$ 可以是颜色、法线、纹理坐标或其他顶点属性。

出处：Chapter 8.2 / Equation 8.1

### 渲染方程

[@kajiya1986rendering; @pharr2023pbrt]（球面立体角积分参见 @ref(math-analysis::sec-va-surface-integrals, text="曲面积分") 与 @ref(math-analysis::sec-calc-intn, text="多元积分")）：

$$
L_o\left(\mathbf{p}, \omega_o\right) = L_e\left(\mathbf{p}, \omega_o\right) + \int_{\Omega^+} L_i\left(\mathbf{p}, \omega_i\right) f_r\left(\mathbf{p}, \omega_i, \omega_o\right) \left(\mathbf{n} \cdot \omega_i\right) \, \mathrm{d}\omega_i
$$ {#eq-rk-g101-rendering-eq}

符号含义：

- $L_o$：出射 radiance。
- $L_e$：自发光。
- $L_i$：入射 radiance。
- $f_r$：BRDF。
- $\mathbf{n} \cdot \omega_i$：余弦项。

出处：Chapter 14.5 / Equation 14.13

### 蒙特卡洛积分

数学推导参见 @ref(math-probability::sec-prob-monte-carlo, text="蒙特卡洛方法")：

$$
\int_{a}^{b} f\left(x\right) \, \mathrm{d}x \approx \frac{1}{N} \sum_{i=1}^{N} \frac{f\left(X_i\right)}{p\left(X_i\right)}
$$ {#eq-rk-g101-monte-carlo}

符号含义：

- $X_i \sim p\left(x\right)$：按概率密度 $p$ 采样。
- 样本越多，估计通常越稳定。
- 采样必须发生在积分域内。

出处：Chapter 15.1 / Equation 15.2

### 微表面 BRDF

[@cook1982reflectance; @walter2007microfacet]（展开分析参见 @ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF — DFG 项")）：

$$
f\left(\mathbf{i}, \mathbf{o}\right) = \frac{F\left(\mathbf{i}, \mathbf{h}\right) G\left(\mathbf{i}, \mathbf{o}, \mathbf{h}\right) D\left(\mathbf{h}\right)}{4\left(\mathbf{n} \cdot \mathbf{i}\right)\left(\mathbf{n} \cdot \mathbf{o}\right)}
$$ {#eq-rk-g101-microfacet}

符号含义：

- $F$：菲涅耳项。
- $G$：几何遮挡项。
- $D$：微表面法线分布。
- $\mathbf{h}$：半程向量。

出处：Chapter 16.5 / Equation 16.8

### 薄透镜方程

$$
\frac{1}{f} = \frac{1}{z_o} + \frac{1}{z_i}
$$ {#eq-rk-g101-thin-lens}

符号含义：

- $f$：焦距。
- $z_o$：物距。
- $z_i$：像距。

出处：Chapter 18.4.1 / Equation 18.3

## 示例代码或操作流程

### 光栅化管线

```text
for each vertex:
    transform model space -> world space
    transform world space -> camera space
    project camera space -> clip / NDC space
    viewport transform -> screen space

for each triangle:
    compute screen-space bounding box
    for each pixel sample in bounding box:
        if sample is inside triangle:
            interpolate attributes with barycentric coordinates
            if depth passes Z Buffer:
                shade sample
                update framebuffer and depth buffer
```

代码作用：

- 将几何变换、三角形覆盖、深度测试和着色串成实时渲染主流程。

注意事项：

- 插值要考虑透视校正。
- 反走样需要多个采样点或后处理方法。
- Z Buffer 解决可见性，但不自动解决软阴影和间接光照。

### 路径追踪流程

```text
shade(p, wo):
    sample a point x on the light
    if segment p -> x is not blocked:
        accumulate direct lighting

    with Russian roulette probability:
        sample one direction wi on hemisphere
        trace ray from p along wi
        if hit non-emissive object q:
            accumulate shade(q, -wi) * BRDF * cosine / pdf / P_RR

    return direct + indirect
```

代码作用：

- 用直接光源采样和递归间接光估计渲染方程。

注意事项：

- 单条路径估计噪声很大，需要每像素多样本平均。
- Russian roulette 用概率终止递归，同时通过除以概率保持期望不变。
- 光源采样比单纯半球均匀采样更适合小光源场景。

## 重要图片或图表

- Figure 2.3：透视投影与正交投影对比，说明近大远小来自投影方式。
- Figure 4.1：屏幕空间示意，定义像素坐标、像素中心和屏幕范围。
- Figure 5.1-5.5：反走样、傅立叶变换和频谱重叠，说明走样的信号处理原因。
- Figure 6.1-6.3：Blinn-Phong 中法线、观察方向、光照方向、半程向量和三项光照。
- Figure 8.1：重心坐标的面积解释，是属性插值的关键图。
- Figure 8.5-8.7：Mipmap 层级计算、局限和各向异性过滤。
- Figure 10.1-10.2：de Casteljau 算法生成 Bezier 曲线。
- Figure 13.2-13.6：AABB、空间划分、KD-Tree 和 BVH 加速结构。
- Figure 14.1-14.3：立体角、Radiance 和 BRDF 的定义。
- Figure 15.1-15.2：间接光照递归和光源采样。
- Figure 18.1-18.11：FOV、曝光、薄透镜、景深和光场。
- Figure 19.1-19.8：SPD、人眼响应、CIE RGB/XYZ、HSV、Lab、CMYK。
- Figure 20.1-20.8：质点弹簧、骨骼动力学和数值积分稳定性。

说明：

这份 PDF 的图主要用于建立直觉，尤其是投影、采样、光线求交、BRDF 和相机章节。后续如果拆概念笔记，可以优先为重心坐标、Mipmap、BVH、渲染方程和薄透镜保存关键截图。

## 案例与效果

### 文中案例

- 三角形光栅化：通过像素中心采样判断三角形覆盖。
- MSAA：把一个像素拆成多个子采样点，平均覆盖结果。
- Z Buffer：每个像素记录最近深度，解决多三角形遮挡。
- Shader：用 OpenGL 风格的 diffuse shader 展示逐像素/逐顶点着色。
- Mipmap：用图像金字塔解决远处纹理的走样。
- Bezier 曲线：用 de Casteljau 算法递归线性插值得到曲线点。
- BVH：递归划分物体包围盒，加速 ray-scene intersection。
- Path Tracing：用蒙特卡洛采样求解渲染方程。
- Thin Lens：通过透镜随机采样模拟景深。
- Mass-Spring System：用弹簧和阻尼模拟布料。

### 主要结论

- 实时渲染管线强调速度和可并行性，核心是变换、光栅化、深度测试、纹理和局部着色。
- 物理渲染强调真实光传输，核心是 radiance、BRDF、渲染方程和蒙特卡洛积分。
- 几何、采样、材质、相机和颜色不是独立主题，它们共同决定最终图像的形状、亮度、细节、噪声和感知效果。

### 我的判断

- 这份笔记最适合作为总览和复习材料，不适合作为某个专题的最终权威来源。
- 对于公式推导和工程细节，后续应查原课程讲义、作业代码或专项论文。
- 它的价值在于帮助我确定「某个概念在图形学地图中的位置」。

## 局限性

### 作者说明的局限

- Shadow Mapping 只适合点光源硬阴影，浮点深度比较和 shadow map 分辨率都会带来问题。
- 光栅化难以自然处理全局光照、软阴影、光泽反射和间接光照。
- Mipmap 只适合近似正方形区域查询，对斜向或细长 footprint 会过度模糊。
- Whitted-style ray tracing 对 glossy 和 diffuse global illumination 表达不足。
- 路径追踪存在采样噪声，需要更多样本和更好的采样策略。
- Euler 方法简单但可能不稳定，模拟误差会随步长和时间积累。

### 我发现的局限

- 这份笔记是课程内容的压缩整理，很多章节只是概念入口，例如高级光传输、BSSRDF、毛发、织物、流体模拟都没有深入展开。
- 文中部分术语有少量拼写或翻译小问题，例如 Catmull-Clark、BRDF 等，需要后续概念笔记中统一校正。
- 课程属于图形学入门框架，现代实时渲染中的 ReSTIR、DDGI、实时 ray tracing、neural rendering 等内容不在覆盖范围内。

## 重要摘录

> 光栅化指的是将物体绘制到屏幕上。

出处：Chapter 4

> 颜色，应该是人对于不同光线的感知。

出处：Chapter 19

## 可信度与时效性

- 作者是否具备相关经验：GAMES101 是 Lingqi Yan 的现代计算机图形学入门课程，内容结构完整，覆盖图形学核心基础。
- 是否引用可靠来源／是否来自权威课程：这份 PDF 是课程笔记汇编，适合学习和复习；具体论文级细节仍需查原始讲义、教材或论文。
- 软件／API 版本：只涉及少量 OpenGL shader 示例，不依赖具体版本。
- 内容是否可能过时：基础数学、光栅化、BRDF、渲染方程、路径追踪等长期有效；实时渲染前沿和工业实践已经继续发展。
- 是否经过实际验证：课程包含经典算法和伪代码，但这份笔记本身不是完整工程实现，需要配合作业或 demo 验证。

## 我的理解

### 新学到的内容

- GAMES101 的主线不是「渲染算法合集」，而是从数学到图像的完整生成链条。
- 采样和滤波贯穿了光栅化、纹理、路径追踪、相机成像和颜色表示。
- 渲染方程是后半部分的中心，BRDF、路径追踪、材质、全局光照都围绕它展开。
- 相机和颜色章节提醒我，最终图像质量不仅由渲染算法决定，还由成像模型和人眼感知决定。

### 这篇文章改变了我哪些认识

- 以前容易把光栅化和光线追踪看成两条割裂路线；现在更像是两种不同的可见性和光传输近似方式。
- Z Buffer、Mipmap、BVH、Russian roulette 这些技术虽然属于不同章节，但都在解决同一类问题：如何用有限计算近似连续世界。
- PBR 和路径追踪不是凭空出现的，它们建立在 radiance、BRDF、能量守恒和蒙特卡洛积分这些基础概念上。

### 可以应用到哪里

- 建立计算机图形学知识地图。
- 复习渲染管线、shader、纹理过滤和 Z Buffer。
- 学习路径追踪、BRDF 和渲染方程前的基础准备。
- 为图形学概念笔记拆分主题。
- 对照 @ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4") 和 @ref(ch-rk-disney-pbs, text="Physically-Based Shading at Disney") 理解现代 PBR。

### 没有解释清楚的地方

- 透视校正插值、法线变换矩阵、clip space 裁剪等工程细节需要补充。
- 纹理过滤只讲了基本 Mipmap 和各向异性，现代 GPU 采样细节可以另查资料。
- 路径追踪只给了基础版本，MIS、BRDF 重要性采样、NEE、denoising 等需要另读。
- 动画与模拟章节偏概览，布料、流体、刚体约束和数值稳定性都需要更深入来源。

## 不理解的问题

- [ ] 透视校正插值的完整推导如何从齐次坐标得到？
- [ ] Mipmap 的 footprint 估计在 GPU 中具体如何由纹理坐标微分得到？
- [ ] BVH 构建中 SAH 和简单中位数划分在真实场景中的差距有多大？
- [ ] 路径追踪中的 MIS 如何统一光源采样和 BRDF 采样？
- [ ] 微表面模型中的 $D$、$F$、$G$ 在 Disney BRDF 和 UE4 中分别如何选型？
- [ ] Position-Based Dynamics 为什么在游戏物理中常用，它和隐式积分的关系是什么？

## 需要实际验证

- [ ] 实现一个最小光栅化器：三角形覆盖、重心坐标、Z Buffer、Blinn-Phong。
- [ ] 实现纹理采样：nearest、bilinear、Mipmap、trilinear，对比远处纹理走样。
- [ ] 实现一个最小 BVH ray tracer，对比无加速和有 BVH 的求交数量。
- [ ] 实现基础 path tracer：直接光源采样、俄罗斯轮盘赌、Lambertian BRDF。
- [ ] 用薄透镜模型渲染景深，观察光圈、焦距和焦平面的影响。
- [ ] 做一个质点弹簧布料小实验，对比显式欧拉、隐式欧拉和 PBD 稳定性。

## 站内分章精读与延伸阅读

### GAMES101 完整分章笔记

- 基础数学与变换：@ref(math-algebra::part-la, text="代数学：线性代数") · @ref(games101-transformation::sec-texel-post, text="GAMES101：变换") · @ref(quaternions-and-3d-rotation::sec-texel-post, text="四元数与三维旋转")
- 光栅化与着色：@ref(games101-rasterization::sec-texel-post, text="GAMES101：光栅化") · @ref(games101-shading::sec-texel-post, text="GAMES101：着色与纹理")
- 几何与光线追踪：@ref(games101-geometry::sec-texel-post, text="GAMES101：几何") · @ref(games101-ray-tracing::sec-texel-post, text="GAMES101：光线追踪")
- 材质与高级光传输：@ref(games101-materials-and-appearances::sec-texel-post, text="GAMES101：材质与外观") · @ref(games101-advanced-rendering::sec-texel-post, text="GAMES101：高级光传输")
- 成像、感知与动画：@ref(games101-cameras-lenses-light-fields::sec-texel-post, text="GAMES101：相机、透镜与光场") · @ref(games101-color-and-perception::sec-texel-post, text="GAMES101：颜色与感知") · @ref(games101-animation::sec-texel-post, text="GAMES101：动画与模拟")

### 本书相关章节与数学基础

- **书内专题**：@ref(ch-rk-rendering-pipeline, text="细说图形学渲染管线") · @ref(ch-rk-rasterizing-curves, text="A Rasterizing Algorithm for Drawing Curves") · @ref(ch-rk-pbr-overview, text="Physically Based Rendering") · @ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF — DFG 项") · @ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4") · @ref(ch-rk-disney-pbs, text="Physically-Based Shading at Disney") · @ref(ch-rk-prt, text="Precomputation-Based Rendering")
- **数学前置**：@ref(math-algebra::sec-la-vector-ops, text="向量运算") · @ref(math-algebra::sec-la-matrix-ops, text="矩阵运算") · @ref(math-analysis::sec-calc-intn, text="多元积分") · @ref(math-analysis::sec-va-surface-integrals, text="曲面积分") · @ref(math-analysis::sec-ca-fourier, text="傅里叶分析") · @ref(math-probability::sec-prob-monte-carlo, text="蒙特卡洛方法") · @ref(math-algebra::sec-la-affine-graphics, text="仿射变换与齐次坐标")
- **参考文献**：[@kajiya1986rendering] · [@pharr2023pbrt] · [@akenine2018rtr4] · [@cook1982reflectance] · [@walter2007microfacet]

## 后续行动

- [ ] 结合 @ref(games101-ray-tracing::sec-texel-post, text="GAMES101：光线追踪") 与 @ref(games101-advanced-rendering::sec-texel-post, text="GAMES101：高级光传输") 补充 MIS、NEE 与实时降噪实验代码。
- [ ] 在个人光栅化小项目中补全透视校正插值、Mipmap 与 BVH 加速基准测试。
