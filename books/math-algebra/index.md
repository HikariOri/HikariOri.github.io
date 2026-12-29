---
id: math-algebra
title: 代数学
subtitle: Algebra
author: Yao Jie
date: 2026-12-23
updated: 2026-12-26
tags:
  - 数学
  - 代数学
  - 线性代数
  - 矩阵分析
  - 抽象代数
  - 矩阵微积分
  - 张量
summary: 从方程组和线性空间出发，研究矩阵分析、矩阵微积分、抽象代数与多重线性代数。
bibliography: references.bib
parts:
  - 01-linear-algebra
  - 02-matrix-analysis
  - 04-matrix-calculus
  - 03-abstract-algebra
  - 05-multilinear-algebra
---

# 代数学

从 [线性代数](parts/part-la.html) 开始。先用消元判断方程有几组解，再用 [线性空间](chapters/ch-la-spaces.html) 解释为什么同一套方法也能用于多项式和函数。学过基础运算的读者可以直接看 [换基](chapters/ch-la-maps.html#sec-la-change-basis) 和 [最小二乘](chapters/ch-la-projection.html#sec-la-least-squares)。

| 想继续研究的问题 | 阅读入口 | 建议先修 |
| --- | --- | --- |
| 矩阵的谱、范数与扰动有什么关系？ | [矩阵分析](parts/part-ma.html) | 线性代数 |
| 改动一个矩阵元素，误差如何变化？ | [矩阵微积分](parts/part-mc.html) | 线性代数与多元微分 |
| 不同运算有哪些共同规律？ | [抽象代数](parts/part-alg.html) | 集合与映射 |
| 怎样处理多个输入之间的线性关系？ | [多重线性代数与张量](parts/part-tensor.html) | 线性映射与对偶空间 |

## 常用公式与图形学例子

- **坐标与几何**　[仿射变换与齐次坐标](chapters/ch-la-maps.html#sec-la-affine-graphics) 解释平移为什么只改变点。[圆锥曲线的中心与主轴](chapters/ch-la-decompositions.html#sec-la-conic-axes) 用配方和正交变换求椭圆的半轴。
- **矩阵计算**　查 [迹与低阶行列式](chapters/ch-ma-algebra-norms.html#sec-ma-trace-det)、[范数换算表](chapters/ch-ma-algebra-norms.html#tab-ma-norm-equiv-grid)、[伪逆](chapters/ch-ma-spectral-decomp.html#def-ma-pinv)、[低秩更新](chapters/ch-ma-psd-perturbation.html#thm-ma-woodbury) 和 [复矩阵求逆](chapters/ch-ma-algebra-norms.html#sec-ma-real-complex-inv)。
- **求导与向量化**　先看 [迹与残差的梯度](chapters/ch-mc-gradients.html#tab-la-matrix-calculus) 和 [行列式与逆矩阵的梯度](chapters/ch-mc-gradients.html#tab-ma-mat-grads)。需要把矩阵展开成列向量时，参看 [克罗内克积与向量化](chapters/ch-ma-products-equations-num.html#prop-ma-kronecker)。
- **随机向量**　[高斯密度与二次型](chapters/ch-ma-nonnegative-frontiers.html#sec-ma-gaussian-identities) 讨论白化、条件分布和密度相乘。[线性变换下的密度](chapters/ch-ma-nonnegative-frontiers.html#sec-ma-linear-density) 区分整个空间的体积与子空间的体积。
- **张量运算**　用[斜基下的点积](chapters/ch-la-pca-tensors.html#exa-tensor-metric)辨认需要配对的指标。[切片求和](chapters/ch-tensor-contractions.html#fig-tensor-slices)和[数组运算对照表](chapters/ch-tensor-contractions.html#tab-la-einsum)可用于核对输出轴。比较[两种张量秩](chapters/ch-tensor-contractions.html#exa-tensor-rank-gap)时，先区分展开矩阵的秩与纯张量的最少项数。
