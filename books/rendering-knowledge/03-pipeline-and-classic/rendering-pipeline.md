---
id: ch-rk-rendering-pipeline
title: "细说图形学渲染管线（阅读笔记）"
tags: ["rendering-pipeline", "rasterization", "real-time-rendering"]
---

# 细说图形学渲染管线（阅读笔记）

## 一句话总结

这篇中文图形学入门文章把实时渲染管线 [@akenine2018rtr4] 从顶点输入、坐标变换、图元组装、屏幕映射、光栅化、片段着色，到测试混合串成一条完整链路，并顺带介绍了纹理、法线贴图、抗锯齿、Shadow Map、Early-Z、隐藏面消除、Alpha 混合和颜色空间等常见渲染概念。

## 为什么阅读

- 我需要一张「3D 场景如何变成 2D 图像」的总地图，把后续 PBR、GPU Driven、LOD、Shadow、MSAA 等主题放回管线中的具体位置（配合课程笔记 @ref(ch-rk-games101, text="GAMES101 核心知识精要")、@ref(games101-transformation::sec-texel-post, text="GAMES101：变换") 与 @ref(games101-rasterization::sec-texel-post, text="GAMES101：光栅化") 阅读效果更佳）。
- 文章覆盖面很宽，适合快速建立术语索引：哪些阶段可编程，哪些阶段硬件固定，哪些阶段只是可配置。
- 这篇文章能帮助区分 fragment 和 pixel、viewport 和 screen、裁剪和裁切、深度测试和 Early-Z 这些容易混在一起的概念。

## 文章要解决的问题

### 背景

渲染管线是实时图形学的骨架。一个场景通常包含虚拟相机、3D 物体、材质、纹理和光源，但最终屏幕只能显示二维像素。GPU 管线要完成两件核心任务：

- 把物体的 3D 坐标一步步变换到屏幕空间；
- 为可能显示在屏幕上的片段计算颜色，并通过测试与混合决定最终像素。

### 核心问题

文章想回答的是：一个顶点数据进入 GPU 后，经过哪些阶段才会变成屏幕上的颜色？每个阶段分别负责坐标、几何、采样、着色、可见性和混合中的哪一部分？

### 现有做法的不足

- 初学者容易把「渲染管线」背成阶段列表，却不知道每个阶段解决的具体问题。
- OpenGL、DirectX、《Real-Time Rendering》[@akenine2018rtr4] 和不同教程对阶段边界的划分并不完全一致，尤其是透视除法、视口变换、像素处理等位置。
- 很多概念在工程里相互影响：Alpha Test 会影响 Early-Z，透明排序会影响混合正确性，Depth Buffer 精度会影响 Z-Fighting。

## 文章结构

1. 先给出管线总览，并说明 OpenGL 式细分管线与《Real-Time Rendering》四阶段划分的关系。
2. 再讲顶点数据、顶点着色器、坐标变换、着色方式、曲面细分、几何着色器、图元组装和屏幕映射。
3. 接着讲光栅化、线段/多边形扫描转换、片段着色器、Phong/Blinn-Phong、纹理和法线贴图。
4. 然后讲抗锯齿、Shadow Map、测试与混合、Early-Z、模板/深度测试、Z-Fighting、隐藏面消除。
5. 最后补充 Alpha 混合、OIT、颜色空间和抖动。

## 核心观点

1. 渲染管线的核心是「数据逐阶段变换」：前一阶段的输出会成为后一阶段的输入。
2. 管线的两大任务是几何投影和像素着色；前者决定物体落到哪里，后者决定看到什么颜色。
3. 并非所有阶段都可编程：顶点、曲面细分、几何、片段着色器可编程；测试混合高度可配置；图元组装、光栅化、透视除法等更多由硬件完成。
4. 性能优化的基本方向是尽早丢弃无贡献的数据：视锥剔除、背面剔除、裁剪、Early-Z、HiZ、遮挡剔除都服务于这个目标。
5. 半透明和阴影是管线中最容易暴露「顺序、精度、采样」问题的部分。

## 内容概述

### 整体思路

文章的主线可以整理为：

```mermaid
flowchart TD
    A["顶点数据 / Input Assembler"] --> B["顶点着色器"]
    B --> C["曲面细分：Hull / Tessellator / Domain"]
    C --> D["几何着色器"]
    D --> E["图元组装：裁剪 / 背面剔除"]
    E --> F["屏幕映射：透视除法 / 视口变换"]
    F --> G["光栅化：三角形设置 / 遍历 / 插值"]
    G --> H["片段着色器：光照 / 纹理 / 阴影"]
    H --> I["测试：裁切 / Alpha / 模板 / 深度"]
    I --> J["混合：Alpha Blending / OIT"]
    J --> K["颜色缓冲 / Framebuffer"]
```

《Real-Time Rendering》[@akenine2018rtr4] 的四阶段划分则更粗：

```mermaid
flowchart LR
    A["Application"] --> B["Geometry Processing"]
    B --> C["Rasterization"]
    C --> D["Pixel Processing"]
```

两种划分粒度不同，但功能大体一致：应用阶段准备和剔除数据，几何阶段处理顶点和投影，光栅化阶段生成片段，像素阶段着色、测试和混合。

### 输入／前提

- 场景数据：网格顶点、索引、法线、UV、顶点颜色、材质、纹理、光源和相机。
- 图元类型：点、线、线段条带、三角形等。
- 变换矩阵：Model、View、Projection、Viewport（矩阵运算基础参见 @ref(math-algebra::sec-la-matrix-ops, text="矩阵运算") 与 @ref(math-algebra::sec-la-affine-graphics, text="仿射变换与齐次坐标")）。
- GPU 状态：剔除、深度测试、模板测试、混合、裁切区域、纹理采样方式等。

### 处理流程／论述线索

1. 应用程序准备顶点属性和图元类型，把数据送入管线。
2. 顶点着色器把局部坐标变到裁剪空间，并可进行逐顶点着色。
3. 可选的曲面细分和几何着色器增加、修改或丢弃几何。
4. 图元组装进行裁剪、背面剔除和屏幕映射。
5. 光栅化把连续图元离散成片段，并插值颜色、法线、UV、深度等属性。
6. 片段着色器进行光照、纹理采样、法线贴图、阴影计算等。
7. 测试与混合决定片段是否写入颜色缓冲，以及如何与已有颜色合成。

### 输出／结论

- 最终输出是 framebuffer 中的像素颜色。
- fragment 只是 pixel 的候选者；只有通过后续测试并写入缓冲后，才成为最终像素。
- 管线阶段的划分可变，但理解每个阶段的职责比记住某一种划分更重要。

## 关键内容 {#sec-rk-rp-stages}

### 1. 管线是一条职责链，而不是单纯的阶段列表

**作者的观点：**

文章开头把渲染管线概括为顶点输入、顶点着色器、曲面细分、几何着色器、图元组装、裁剪剔除、光栅化、片段着色器、测试混合。每个阶段都把上一阶段的输出作为自己的输入。

作者也提醒，管线并没有唯一权威的划分方式。例如透视除法和视口变换可以被一些资料归到图元组装，也可以被归到光栅化前后的屏幕映射。

**我的理解：**

最重要的不是背阶段名，而是知道每个阶段「改变了什么」：

- 顶点阶段改变坐标空间；
- 组装/裁剪阶段改变几何集合；
- 光栅化阶段改变数据粒度，从图元变成片段；
- 片段阶段改变颜色和可见性；
- 混合阶段改变写入 framebuffer 的方式。

这样理解之后，不同教材的阶段划分差异就不会造成太多困扰。

**出处：** 第 1-5 页 / 管线总览；第 13 页 / Screen Mapping

### 2. 坐标变换是顶点阶段的主干

**作者的观点：**

顶点从局部空间开始，经 Model、View、Projection 变换进入裁剪空间，再经过透视除法进入 NDC，最后通过视口变换得到窗口坐标。

文章特别提到法线变换：如果只有平移，不需要变换法线；如果只有旋转，可以直接乘旋转矩阵；如果有非均匀缩放，需要使用矩阵逆的转置来变换法线。

**我的理解：**

坐标空间是管线理解的地基。很多后续技术其实都在问「这个数据现在在哪个空间」：

- Shadow Map 要把片段位置变到光源空间；
- Normal Map 要决定在切线空间还是世界空间计算光照；
- Picking 要逆向走投影和视口变换；
- Culling 要在世界空间、观察空间或裁剪空间做相交测试。

法线不能像位置一样直接用同一个矩阵处理，是因为法线代表的是「垂直关系」而不是点的位置。非均匀缩放会破坏这种垂直关系，所以要用 inverse-transpose 修正。

**出处：** 第 6-10 页 / Coordinate Transform；第 13-14 页 / Perspective Division & Viewport Transform

### 3. 光栅化把连续图元变成离散片段

**作者的观点：**

光栅化是扫描转换过程：把变换到屏幕空间的图元离散化为片段。在《Real-Time Rendering》[@akenine2018rtr4] 的标准划分中，光栅化由 **Triangle Setup（三角形设置）** 与 **Triangle Traversal（三角形遍历）** 两个子阶段组成：

- **Triangle Setup（三角形设置）**：根据屏幕空间三角形顶点计算边方程（edge equations）、包围盒以及属性插值所需的平面梯度/差分数据（注意区分于光栅化之前的 Primitive Assembly / 图元组装）；
- **Triangle Traversal（三角形遍历）**：利用边方程测试三角形覆盖了哪些像素/子采样点，为被覆盖的采样点生成片段，并执行顶点属性的透视校正插值（perspective-correct interpolation），为片段着色器准备输入数据。

**我的理解：**

光栅化是从「几何世界」进入「采样世界」的关键边界。锯齿、MSAA、纹理过滤、mipmap、coverage、centroid sampling 都是因为连续图元和离散采样点之间存在落差（曲线光栅化扩展见 @ref(ch-rk-rasterizing-curves, text="A Rasterizing Algorithm for Drawing Curves")）。

这里也能解释 fragment 和 pixel 的区别：fragment 带着插值后的属性进入片段着色器，但它还可能被深度、模板、Alpha 等测试丢弃。

**出处：** 第 15-19 页 / Rasterization

### 4. 片段着色器是大多数视觉效果发生的地方

**作者的观点：**

片段着色器在 DirectX 中也叫 Pixel Shader，用来决定屏幕上像素的最终颜色。文章在这一部分介绍了 Phong、Blinn-Phong、纹理映射、法线贴图和 Shadow Map。

Phong 光照模型将光照拆为环境光、漫反射和镜面反射；Blinn-Phong 用半角向量改善 Phong 高光不连续的问题。纹理映射则通过 UV 将 texel 映射到片段上，配合寻址和滤波方式控制采样结果。

**我的理解：**

片段着色器是「每个候选像素如何被解释」的阶段。一个片段的输入不只是位置，还有法线、UV、材质参数、深度等；输出也不只是颜色，很多现代管线会输出 G-Buffer、法线、速度、材质 ID 等中间结果。

这篇文章主要讲传统 forward-style 的入门管线，后续若接 UE4 PBR 或 Disney BRDF，就可以把 BRDF、IBL、Shadow、Normal Map 都放在片段着色器/像素处理这个责任区里理解。

**出处：** 第 20-27 页 / Fragment Shader / Textures / Normal Mapping

### 5. 可见性测试的目标是少算无贡献片段

**作者的观点：**

测试混合阶段包括裁切测试、Alpha 测试、模板测试和深度测试。没有通过测试的片段会被丢弃，通过测试的片段才进入混合。

文章进一步介绍了 Early-Z 和 HiZ：通常深度/模板测试发生在片段着色器之后，这会浪费被遮挡片段的着色成本；Early-Z 尝试在片段着色器之前做深度剔除，但如果片段着色器修改深度，或使用 discard/clip 之类 Alpha Test，可能会让 Early-Z 失效。HiZ 则以 tile 为粒度做更粗的深度测试。

**我的理解：**

实时渲染性能很大一部分来自「尽早拒绝」。CPU 端的视锥剔除、GPU 前段的裁剪/背面剔除、像素前的 Early-Z、tile 粒度的 HiZ、场景级遮挡剔除，本质都在减少进入昂贵 shading 的工作量。

Alpha Test 是一个很好的反例：它看似只是丢弃透明片段，但因为丢弃逻辑发生在片段着色器里，可能破坏硬件提前深度优化。

**出处：** 第 32-38 页 / Tests & Blending / Early-Z / Depth Test / HSR

### 6. 半透明渲染的问题来自混合的顺序依赖

**作者的观点：**

Alpha 混合用于实现半透明效果。场景中既有不透明物体又有半透明物体时，通常先从前到后渲染不透明物体，再从后到前渲染半透明物体。半透明混合与顺序强相关，因此需要画家算法或顺序无关透明 OIT。

文章还介绍了 Depth Peeling：逐层剥离与相机距离最近、第二近、第三近的层，但每层通常需要一个 pass；Dual Depth Peeling 能在每个 pass 同时剥离最近和最远层，减少 pass 数。

**我的理解：**

不透明物体的深度测试是「谁更近谁赢」，而半透明物体需要「背后的颜色参与计算」，所以不能简单依赖普通 Z-Buffer 完成全部可见性问题。

这也是透明渲染长期麻烦的根源：它同时要求正确的可见性、正确的混合顺序和可接受的性能。

**出处：** 第 4 页 / 管线总览中的透明说明；第 43-44 页 / Alpha Blending / OIT

## 关键公式／模型 {#sec-rk-rp-formulas}

### 坐标变换链

$$
\mathbf{p}_{\mathrm{clip}} = \mathbf{P}\mathbf{V}\mathbf{M}\mathbf{p}_{\mathrm{local}}, \qquad \mathbf{p}_{\mathrm{ndc}} = \frac{\mathbf{p}_{\mathrm{clip}}.xyz}{\mathbf{p}_{\mathrm{clip}}.w}
$$ {#eq-rk-rp-mvp}

符号含义：

- $\mathbf{M}$：Model Matrix，把局部空间变到世界空间。
- $\mathbf{V}$：View Matrix，把世界空间变到观察空间。
- $\mathbf{P}$：Projection Matrix，把观察空间变到裁剪空间。
- $\mathbf{p}_{\mathrm{ndc}}$：标准化设备坐标，随后会经视口变换映射到窗口坐标。

出处：第 6-14 页 / Coordinate Transform / Screen Mapping

### 法线变换

$$
\mathbf{n}' = \operatorname{normalize}\left(\left(\mathbf{M}^{-1}\right)^{\mathrm{T}} \mathbf{n}\right)
$$ {#eq-rk-rp-normal-transform}

符号含义：

- $\mathbf{M}$：参与表面变换的模型矩阵或其线性 $3 \times 3$ 部分。
- $\mathbf{n}$：原始法线。
- $\mathbf{n}'$：变换后的法线。

注意：当模型有非均匀缩放时，不能简单用 $\mathbf{M}$ 直接变换法线。

出处：第 6-7 页 / Coordinate Transform

### 常见 Alpha 混合

$$
\mathbf{C}_{\mathrm{out}} = \mathbf{C}_{\mathrm{src}} \alpha + \mathbf{C}_{\mathrm{dst}}\left(1 - \alpha\right)
$$ {#eq-rk-rp-alpha-blend}

符号含义：

- $\mathbf{C}_{\mathrm{src}}$：当前片段颜色。
- $\mathbf{C}_{\mathrm{dst}}$：颜色缓冲中已有颜色。
- $\alpha$：当前片段不透明度。

出处：第 43 页 / Alpha Blending

### Shadow Map 深度比较

在标准深度约定（近平面深度值更小，如 $[0, 1]$ 或 $[-1, 1]$ 中 $z$ 越大离光源越远）下：

$$
d\left(\mathbf{p}\right) > s\left(\mathbf{p}\right) \Rightarrow \mathbf{p} \text{ in shadow}
$$ {#eq-rk-rp-shadow-map}

符号含义：

- $d\left(\mathbf{p}\right)$：当前像素从光源视角得到的深度。
- $s\left(\mathbf{p}\right)$：Shadow Map 中该位置记录的最近深度。

实际工程中通常会加入 bias 来缓解 shadow acne；若管线采用 Reversed-Z 深度约定（近平面为 $1$、远平面为 $0$），上述比较符号反向为 $d\left(\mathbf{p}\right) < s\left(\mathbf{p}\right)$。

出处：第 29-31 页 / Shadows

## 示例代码或操作流程

```text
for each frame:
    collect visible objects on CPU
    upload vertex/index/material/texture data

    for each draw call:
        vertex shader:
            transform local position to clip space
            output attributes for interpolation

        optional stages:
            tessellate or expand/discard primitives

        primitive assembly:
            clip primitives outside frustum
            cull back-facing triangles if enabled
            perform perspective division and viewport transform

        rasterizer:
            find covered samples
            interpolate attributes into fragments

        fragment shader:
            sample textures
            evaluate lighting/shadow/normal mapping
            output fragment color

        tests and blending:
            apply scissor/alpha/stencil/depth tests
            blend with framebuffer if enabled
```

代码作用：

这段伪代码把文章的各章节重新排列成一次 draw call 的实际工作流，用来帮助定位每个概念属于管线中的哪个位置。

注意事项：

- Early-Z、HiZ 等优化不是标准管线阶段，是否发生取决于硬件、状态和 shader 行为。
- 透明物体通常不能和不透明物体完全使用同一套排序和深度写入策略。
- 屏幕映射阶段在不同资料中可能被归类到不同阶段，理解其发生在光栅化前即可。

## 重要图片或图表

文章中值得回看的图主要有：

- 渲染管线总览图：帮助建立阶段顺序。
- 坐标变换流程图：Local、World、View、Clip、NDC、Window 的关系。
- 正交投影与透视投影示意图：解释近大远小与透视除法。
- Flat / Gouraud / Phong Shading 对比图：展示逐顶点与逐片段着色差异。
- 背面剔除与 winding order 图：解释 CW/CCW 判断。
- 光栅化覆盖采样图：解释 fragment、coverage、MSAA。
- Normal Map 的 object space / tangent space 对比图：解释为什么切线空间法线贴图通常偏蓝。
- Shadow Map、shadow acne、PCF 图：解释阴影判断和软化。
- Early-Z / HiZ 图：解释提前剔除的性能意义。
- Alpha Blending 与 OIT 图：解释透明排序和 Depth Peeling。

说明：

这篇文章图很多，但源笔记不直接嵌入截图；后续如果要做概念笔记，可以再为关键概念单独截取图。

## 案例与效果

### 文中案例

- 曲面细分：根据距离相机远近动态增加三角形细节，实现 GPU 侧 LOD，并节省高模存储成本。
- 几何着色器：把点扩展成四边形，可用于 Billboards 等效果。
- Back-Face Culling：通过 winding order 判断正反面，减少约一半不必要图元，但半透明或双面材质需要谨慎。
- MSAA：多个 coverage sample 判断边缘覆盖率，但片段着色通常只算一次，因此比 SSAA 便宜。
- Shadow Map：从光源视角渲染深度，再在正常渲染时比较深度判断阴影。
- Early-Z：在片段着色器前做深度剔除，避免被遮挡片段执行昂贵光照。
- OIT / Depth Peeling：通过多 pass 逐层剥离透明层，减少透明排序困难。
- Dithering：用空间分辨率换取灰度或颜色精度。

### 主要结论

- 渲染管线的每个阶段都在不断减少、变换或解释数据。
- 坐标空间、采样、可见性和混合顺序是理解实时渲染的四个关键线索。
- 许多「高级效果」并不是孤立技术，而是插在管线中的特定位置解决特定问题。

### 我的判断

这篇文章适合作为图形学管线的广覆盖入门索引。它不适合当作某个具体技术的权威推导来源，但非常适合快速知道某个概念属于哪个管线阶段，以及和哪些其他概念有关。

## 局限性

### 作者说明的局限

- 作者承认渲染管线并非严格按文章中的方式划分，不同教材和 API 会采用不同粒度。
- 透视除法和视口变换属于哪个阶段没有唯一权威说法。
- Early-Z Culling 不是标准管线阶段，而是硬件厂商的优化，并不保证一定生效。

### 我发现的局限

- 文章覆盖面很广，但很多章节是概念性介绍，没有深入推导，例如透视校正插值、深度精度分布、PCF、OIT 和颜色空间。
- 文中关于「用索引避免共享顶点重复」处提到 VBO，严格来说索引复用主要对应 Index Buffer / EBO / IBO，VBO 只是顶点数据缓冲。
- 文章更接近 OpenGL 经典管线视角，没有覆盖现代渲染中常见的 mesh shader、compute-driven culling、deferred/clustered/forward+、render graph、ray tracing 等内容。
- 部分术语有小错字或翻译不统一，例如「透射除法」应理解为「透视除法」，但不影响主旨。

## 重要摘录

> 「片段是像素的候选者」

出处：第 5 页 / Rasterization overview

> 「渲染管线并非严格这样划分」

出处：第 4 页 / 管线划分说明

## 可信度与时效性

- 作者是否具备相关经验：作者以图形学教程形式整理大量 OpenGL / DirectX / RTR 相关知识，适合作为学习材料，但不是标准文档或论文。
- 是否引用可靠来源／是否来自权威课程：引用了《Real-Time Rendering, Fourth Edition》、Khronos OpenGL Wiki、LearnOpenGL、Scratchapixel、OpenGL Tutorial、DirectX 12 入门书等资料。
- 软件／API 版本：主要是 OpenGL 经典管线和 DirectX 概念，偏传统实时渲染入门。
- 内容是否可能过时：基础管线、坐标变换、光栅化、深度测试、Alpha 混合等仍然有效；但现代 GPU 管线和高级渲染架构已经扩展很多。
- 是否经过实际验证：文章包含 API 调用和常见工程现象，但我的阅读只做了文本理解，没有运行 OpenGL 示例验证。

## 我的理解

### 新学到的内容

- 用「数据粒度变化」理解管线很有帮助：顶点到图元，图元到片段，片段到像素。
- fragment 与 pixel 的差别来自后续测试；fragment 不是最终屏幕像素。
- Early-Z 的价值和限制可以和 Alpha Test、discard、深度写入联系起来理解。
- 透明渲染困难不是因为 Alpha 公式复杂，而是因为混合结果依赖顺序。

### 这篇文章改变了我哪些认识

- 管线阶段边界不必死记，重点是知道某个操作发生在光栅化前还是后、在 shader 中还是固定功能中。
- 许多看似独立的技术其实在服务同一个目标：减少无效片段、改善采样质量、修正坐标空间或处理顺序依赖。
- 入门阶段可以先建立全局图，再逐个深入公式和 API 细节。

### 可以应用到哪里

- 阅读 @ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4")、@ref(ch-rk-disney-pbs, text="Physically-Based Shading at Disney") 这类 PBR 文章时，用来定位 BRDF、IBL、Normal Map、Shadow、G-Buffer 在管线中的位置。
- 学习 GPU Driven Rendering 时，用来理解 CPU/GPU 剔除、LOD、遮挡剔除为什么重要。
- 调试渲染问题时，用来判断问题属于坐标变换、插值、采样、深度、模板、混合还是颜色空间。

### 没有解释清楚的地方

- 透视校正插值只提到概念，没有展开公式。
- 深度缓冲的非线性分布只做了直观说明，没有连接 reversed-Z、floating-point depth 等现代实践。
- MSAA 与延迟渲染不兼容的问题讲得比较简略，后续需要结合 G-Buffer per-sample shading 或 TAA 等方案再看。
- OIT 只介绍了 Depth Peeling，现代 weighted blended OIT、per-pixel linked list 等方法没有展开。

## 不理解的问题

- [ ] OpenGL、DirectX、Vulkan 对 NDC 的 z 范围、屏幕坐标原点和深度映射有哪些具体差异？
- [ ] 透视校正插值的完整推导是什么，为什么要插值 $attribute / w$ 再除回来？
- [ ] Early-Z 在现代 GPU 上具体有哪些失效条件，和 depth pre-pass、alpha-to-coverage 的关系是什么？
- [ ] Deferred Rendering 下 MSAA 的常见解决方案有哪些？
- [ ] Reversed-Z、floating-point depth、logarithmic depth 如何改善 Z-Fighting？
- [ ] Mesh Shader 如何替代或重组传统 Vertex / Geometry / Tessellation 阶段？

## 需要实际验证

- [ ] 写一个最小 OpenGL 示例，显示 Local -> World -> View -> Clip -> NDC -> Window 的坐标变化。
- [ ] 对一个非均匀缩放的模型分别用普通矩阵和 inverse-transpose 变换法线，比较光照结果。
- [ ] 实验开启/关闭 Early-Z 相关条件，例如 discard、修改 gl_FragDepth、depth pre-pass。
- [ ] 比较 SSAA、MSAA、FXAA、TAA 在几何边缘和 shader aliasing 上的差异。
- [ ] 实现一个最简单的 Shadow Map，并观察 bias、PCF、分辨率对 acne 和 peter-panning 的影响。

## 相关资料与延伸阅读

- **书内章节**：@ref(ch-rk-games101, text="GAMES101 核心知识精要") · @ref(ch-rk-rasterizing-curves, text="A Rasterizing Algorithm for Drawing Curves") · @ref(ch-rk-pbr-overview, text="Physically Based Rendering") · @ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4") · @ref(ch-rk-disney-pbs, text="Physically-Based Shading at Disney") · @ref(ch-rk-screen-space-footprint, text="Screen-Space Footprint")
- **站内专题**：@ref(games101-transformation::sec-texel-post, text="GAMES101：变换") · @ref(games101-rasterization::sec-texel-post, text="GAMES101：光栅化") · @ref(games101-shading::sec-texel-post, text="GAMES101：着色与纹理") · @ref(math-algebra::sec-la-affine-graphics, text="仿射变换与齐次坐标") · @ref(math-algebra::sec-la-matrix-ops, text="矩阵运算")
- **参考文献**：[@akenine2018rtr4] · [@pharr2023pbrt]

## 后续行动

- [ ] 结合现代 GPU 架构补充 Mesh Shader、Reversed-Z 与 Deferred / Clustered Shading 对比笔记。
- [ ] 查阅 Khronos OpenGL Wiki 的 Rendering Pipeline Overview，对照核对不同 API 的裁剪空间深度约定。
- [ ] 补一张本地管线总览图，把 PBR、Normal Map、Shadow Map、MSAA、OIT 都标到对应阶段。
