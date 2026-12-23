---
id: ch-rk-pbr-map
title: "PBR 白皮书知识地图"
tags: ["pbr", "rendering", "whitepaper"]
---

# PBR 白皮书知识地图

> 以毛星云《PBR 白皮书》公开五章为阅读主线，链接仓库内独立概念笔记。@ref(ch-rk-pbr-whitepaper-index, text="毛星云 PBR 白皮书 - 阅读索引")

## 1. 基础
- @ref(ch-rk-pbr-overview, text="Physically Based Rendering")：整体渲染框架
- @ref(ch-rk-pbr-optics-fresnel, text="PBR 光学与 Fresnel")：折射率、F0、Fresnel、金属与电介质
- 线性空间、能量守恒、渲染方程（后续可拆分为独立笔记）

## 2. 核心微平面 BRDF
- @ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF - DFG")：D、F、G 之间的关系
- @ref(ch-rk-pbr-ndf, text="PBR 法线分布函数 NDF")：GGX、Beckmann、GTR、各向异性
- @ref(ch-rk-pbr-geometry-g, text="PBR 几何遮蔽函数 G")：Smith、联合遮蔽、白炉测试

## 3. Disney 与材质工作流
- Disney Diffuse、GTR、Schlick Fresnel、Smith GGX
- 金属度/粗糙度参数化、分层材质与多波瓣
- 待整理：Disney Principled BRDF 的独立深入笔记

## 4. 与已有 3DGS 知识的联系
- @ref(ch-rk-gaussian-pbr, text="Gaussian PBR")：将 PBR 材质参数映射到 Gaussian primitive
- @ref(ch-rk-gaussian-cluster, text="Gaussian Cluster")：与材质无关但影响大场景调度和 LOD
- @ref(ch-rk-gs-normal-rendering, text="gaussian-splat-normal-rendering-note")：法线推导与 shader 工程实现

## 5. 原文
- [毛星云 PBR 白皮书](https://github.com/QianMo/PBR-White-Paper)
- @ref(ch-rk-pbr-whitepaper-index, text="毛星云 PBR 白皮书 - 阅读索引")

## 待补充
- 渲染方程与 BxDF 分类
- Disney Principled BRDF 参数及实现差异
- IBL 分割和积分近似
- White Furnace 数值测试代码
