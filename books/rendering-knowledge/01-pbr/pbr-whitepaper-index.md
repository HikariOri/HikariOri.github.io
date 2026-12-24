---
id: ch-rk-pbr-whitepaper-index
title: "毛星云《基于物理的渲染（PBR）白皮书》阅读索引"
tags: ["pbr", "rendering", "whitepaper"]
---

# 毛星云《基于物理的渲染（PBR）白皮书》阅读索引

> 这是一份独立整理的学习索引，而非原文转载。原始项目：[QianMo/PBR-White-Paper](https://github.com/QianMo/PBR-White-Paper)（MIT License）。阅读时以原文为准。延伸系统教材可参阅 [@pharr2023pbrt] 与 [@akenine2018rtr4]。

## 已公开章节 {#sec-rk-wp-chapters}

1. [知识体系概览](https://github.com/QianMo/PBR-White-Paper/blob/master/content/part%201/README.md)：微平面、能量守恒、渲染方程 [@kajiya1986rendering]、材质与环境光照。
2. [光学基础](https://github.com/QianMo/PBR-White-Paper/blob/master/content/part%202/README.md)：折射率、吸收与散射、Fresnel [@schlick1994inexpensive]、金属与电介质。
3. [Disney Principled BRDF/BSDF](https://github.com/QianMo/PBR-White-Paper/blob/master/content/part%203/README.md)：测量材质 [@matusik2003data]、参数化、Diffuse、GTR、Fresnel、Smith [@burley2012physically]。
4. [NDF](https://github.com/QianMo/PBR-White-Paper/blob/master/content/part%204/README.md)：GGX [@trowbridge1975average; @walter2007microfacet]、Beckmann、GTR、各向异性与高光抗锯齿。
5. [几何函数](https://github.com/QianMo/PBR-White-Paper/blob/master/content/part%205/README.md)：Smith $G_1$ / $G_2$、高度相关遮蔽、白炉测试 [@heitz2014understanding]。

## 学习路线 {#sec-rk-wp-roadmap}

@ref(ch-rk-pbr-overview, text="Physically Based Rendering") → @ref(ch-rk-pbr-optics-fresnel, text="PBR 光学与 Fresnel") → @ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF — DFG 项") → @ref(ch-rk-pbr-ndf, text="PBR 法线分布函数 NDF") → @ref(ch-rk-pbr-geometry-g, text="PBR 几何遮蔽函数 G") → @ref(ch-rk-disney-pbs, text="Physically-Based Shading at Disney") → @ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4") → @ref(ch-rk-pbr-map, text="PBR 白皮书知识地图")

## 使用原则 {#sec-rk-wp-principles}

- 概念与推导用自己的语言重述；不将单个公式当作完整模型。
- 区分物理精确表达、实时渲染近似与引擎特定约定（可对照 @ref(physically-based-rendering::sec-texel-post, text="基于物理的渲染（PBR）") 与 @ref(notes::ch-notes-ue4-real-shading, text="UE4 实时着色速查笔记")）。
- 文章中列出的未来主题不等于已有完整章节。
