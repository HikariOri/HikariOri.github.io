---
title: 个人学习笔记
---

# 个人学习笔记

本页整理自原博客仓库的 `README.md`，收录渲染、图形学会议演讲、Unreal Engine、Shader、GPU 架构与数学参考资料。站内整理的专题书籍与知识库入口：

- @ref(rendering-knowledge::ch-rk-pbr-overview, text="图形学与渲染知识库（PBR / 3DGS / 渲染管线）")
- @ref(notes::ch-notes-ue4-real-shading, text="学习与开发笔记（UE4 / 色彩 / 矩阵速查）")
- 现代数学系列书籍：@ref(math-foundations::part-sets, text="数学基础") · @ref(math-analysis::part-calc, text="分析学") · @ref(math-algebra::part-la, text="代数学") · @ref(math-probability::part-prob, text="概率论") · @ref(math-statistics::part-stat, text="统计学") · @ref(math-number-theory::part-nt, text="数论") · @ref(math-discrete::part-dm, text="离散数学") · @ref(math-differential-equations::part-de, text="微分方程") · @ref(math-numerical-analysis::part-na, text="数值分析") · @ref(math-optimization::part-opt, text="最优化") · @ref(math-information-theory::part-it, text="信息论") · @ref(math-applied::part-crypto, text="应用数学")

## 渲染

- [Physically Based Rendering: From Theory To Implementation](https://www.pbr-book.org/)
- [Ray Tracing in One Weekend — The Book Series](https://raytracing.github.io/)
- [PBR-White-Paper](https://github.com/QianMo/PBR-White-Paper)（站内阅读索引与知识地图见 @ref(rendering-knowledge::ch-rk-pbr-map, text="PBR 白皮书知识地图")）

<details>
<summary>Real-Time Rendering 4th</summary>

- [Real-Time Rendering Resources](https://www.realtimerendering.com/)
- [Real-Time-Rendering-4th-CN](https://github.com/Morakito/Real-Time-Rendering-4th-CN)
- [Real-Time Rendering 4th 中文版在线阅读](https://www.wolai.com/fkGSwxLu2pjWD7kiBY1V7W)
- [Real-Time-Rendering-4th-Bibliography-Collection](https://github.com/QianMo/Real-Time-Rendering-4th-Bibliography-Collection)

</details>

## 会议、演讲

### GDC

- [GDC Vaults](https://gdcvault.com/browse)

<details>
<summary>想看 / 看过</summary>

- [[GDC 2024] Nanite GPU-Driven Materials](https://gdcvault.com/play/1034407/Nanite-GPU-Driven)
- [[GDC 2024] Advanced Graphics Summit: Making Connections: Real-Time Path-Traced Light Transport in Game Engines](https://www.gdcvault.com/play/1034648/Advanced-Graphics-Summit-Making-Connections)
- [[GDC 2022] Adventures with Deferred Texturing in 'Horizon Forbidden West'](https://gdcvault.com/play/1027553/Adventures-with-Deferred-Texturing-in)
- [[GDC 2021] "Alpha Point" UE5 Demo: Unlocking Artist Potential (Presented by Epic Games - Unreal Engine)](https://www.gdcvault.com/play/1027529/-Alpha-Point-UE5-Demo)
- [[GDC 2018] HDR Image Based Lighting: From Acquisition to Render](https://www.gdcvault.com/play/1025148/HDR-Image-Based-Lighting-From)

</details>

### CEDEC

- [CEDEC 官网](https://cedec.cesa.or.jp)
- [CEDEC Digital Library](https://cedil.cesa.or.jp/)

<details>
<summary>想看 / 看过</summary>

- [[CEDEC 2016] Unreal Engine 4 のレンダリングフロー総おさらい](https://www.youtube.com/watch?v=w1TjKgAX1ks)

</details>

## Unreal

> 站内 UE 学习路径与资料整理见 @ref(notes::ch-notes-unreal-learning-path, text="Unreal Engine 学习路径")、@ref(notes::ch-notes-ue-knowledge-map, text="UE 知识点总结") 与 @ref(notes::ch-notes-ue-resources, text="UE 资料汇总")。

<details>
<summary>Ben Cloward</summary>

- [Unreal Material Editor - UE4 Materials 101](https://www.youtube.com/playlist?list=PL78XDi0TS4lFlOVKsNC6LR4sCQhetKJqs)
- [Advanced Materials](https://www.youtube.com/playlist?list=PL78XDi0TS4lGqHdLQGR2GHne85i9PebbN)
- [Procedural Shapes and Patterns](https://www.youtube.com/playlist?list=PL78XDi0TS4lF5ASo3vpUFKenMkhMVeZ5y)
- [Building Worlds in Unreal Engine](https://www.youtube.com/playlist?list=PL78XDi0TS4lHwqv_PmXAdedT2SH1qeRqK)
- [Post-Process Effects for Unreal And Unity](https://www.youtube.com/playlist?list=PL78XDi0TS4lGORvoEKCyw_6dO9tzlu6Ox)

</details>

- [Elden Ring/Soulslike GAS in Unreal Engine 5](https://www.youtube.com/playlist?list=PL7VxpjcexX-CEzyB1PcSEa63Ylzu5Kj69)

## Shader 编程

<details>
<summary>GPU Gems</summary>

- [GPU Gems](https://developer.nvidia.com/gpugems/gpugems/contributors)
- [GPU Gems 2](https://developer.nvidia.com/gpugems/gpugems2/copyright)
- [GPU Gems 3](https://developer.nvidia.com/gpugems/gpugems3/contributors)

</details>

## GPU 知识

- [深入 GPU 硬件架构及运行机制](https://zhuanlan.zhihu.com/p/545056819)

## 数学参考

> 站内推导见 @ref(math-algebra::sec-la-mat-calc, text="方向导数与雅可比矩阵")、@ref(math-algebra::sec-ma-matrix-calculus, text="矩阵微分与梯度") 和 @ref(math-algebra::sec-ma-structured-complex-calc, text="结构化矩阵与复变量求导")。

<details>
<summary>矩阵求导公式的数学推导（知乎）</summary>

- [矩阵求导公式的数学推导（矩阵求导——基础篇）](https://zhuanlan.zhihu.com/p/273729929)
- [矩阵求导公式的数学推导（矩阵求导——进阶篇）](https://zhuanlan.zhihu.com/p/288541909)
- [矩阵求导的本质与分子布局、分母布局的本质（矩阵求导——本质篇）](https://zhuanlan.zhihu.com/p/263777564)

</details>

- [The Matrix Cookbook](https://www.math.uwaterloo.ca/~hwolkowi/matrixcookbook.pdf)
