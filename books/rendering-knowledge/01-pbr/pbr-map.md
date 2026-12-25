---
id: ch-rk-pbr-map
title: "PBR 白皮书知识地图"
tags: ["pbr", "rendering", "whitepaper"]
---

# PBR 白皮书知识地图

> 以毛星云《PBR 白皮书》公开五章为阅读主线，链接本书内独立概念笔记与论文精读，详见 @ref(ch-rk-pbr-whitepaper-index, text="毛星云《PBR 白皮书》阅读索引")；另可对照博客综述 @ref(physically-based-rendering::sec-texel-post, text="基于物理的渲染（PBR）") 与 @ref(games101-materials-and-appearances::sec-texel-post, text="GAMES101：材质与外观")。

## 1. 基础 {#sec-rk-pbr-map-basics}

- @ref(ch-rk-pbr-overview, text="Physically Based Rendering")：整体渲染框架、能量守恒、线性空间与渲染方程 [@kajiya1986rendering; @pharr2023pbrt; @akenine2018rtr4]
- @ref(ch-rk-pbr-optics-fresnel, text="PBR 光学与 Fresnel")：折射率、$F_0$、Fresnel [@schlick1994inexpensive]、金属与电介质
- @ref(ch-rk-games101, text="GAMES101 核心知识精要")：辐射度量、渲染方程、路径追踪与颜色空间入门

## 2. 核心微平面 BRDF {#sec-rk-pbr-map-dfg}

- @ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF — DFG 项")：$D$、$F$、$G$ 之间的关系与微平面反射框架 [@cook1982reflectance; @walter2007microfacet]
- @ref(ch-rk-pbr-ndf, text="PBR 法线分布函数 NDF")：GGX [@trowbridge1975average; @walter2007microfacet]、Beckmann、GTR [@burley2012physically]、各向异性
- @ref(ch-rk-pbr-geometry-g, text="PBR 几何遮蔽函数 G")：Smith、高度相关联合遮蔽、白炉测试 [@heitz2014understanding]

## 3. Disney、UE4 与材质工作流 {#sec-rk-pbr-map-workflow}

- @ref(ch-rk-disney-pbs, text="Physically-Based Shading at Disney")：MERL 100 实测数据 [@matusik2003data]、Disney Diffuse、GTR、Clearcoat、Sheen 与材质分层 [@burley2012physically]
- @ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4")：Metallic-Roughness 参数化、Split-Sum IBL 与代表点面积光 [@karis2013real]（另见实践速查 @ref(notes::ch-notes-ue4-real-shading, text="UE4 实时着色速查笔记")）
- @ref(ch-rk-prt, text="Precomputation-Based Rendering")：球谐光照与预计算辐射度传输，连接 diffuse IBL 与 light probe [@ramamoorthi2009precomputation]

## 4. 与已有 3DGS 知识的联系 {#sec-rk-pbr-map-3dgs}

- @ref(ch-rk-gaussian-pbr, text="Gaussian PBR")：将 PBR 材质参数映射到 Gaussian primitive
- @ref(ch-rk-relightable-3dgs, text="Relightable 3D Gaussians")：基于 Gaussian 级 PBR 与 BVH 光线追踪的可重光照 3DGS [@gao2024relightable]
- @ref(ch-rk-gaussian-cluster, text="Gaussian Cluster")：与材质无关但影响大场景调度和 LOD
- @ref(ch-rk-gs-normal-rendering, text="Gaussian Splat 法线渲染笔记")：从 3D 协方差矩阵推导法线与 shader 工程实现

## 5. 原文与延伸阅读 {#sec-rk-pbr-map-refs}

- [毛星云 PBR 白皮书](https://github.com/QianMo/PBR-White-Paper)
- @ref(ch-rk-pbr-whitepaper-index, text="毛星云《PBR 白皮书》阅读索引")
- 进阶主题（待扩展）：多次散射能量补偿、IBL 预积分与 White Furnace 数值验证脚本（数值积分基础可参考 @ref(math-numerical-analysis::sec-na-quadrature, text="数值积分") 与 @ref(math-probability::sec-prob-monte-carlo, text="蒙特卡洛方法")）
