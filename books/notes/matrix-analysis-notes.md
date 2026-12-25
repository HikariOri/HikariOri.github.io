---
id: ch-notes-matrix-analysis
title: "矩阵分析笔记"
tags: ["矩阵分析", "数学"]
---

# 矩阵分析笔记

> 本笔记整理自《The Matrix Cookbook》常用恒等式速查。更系统的证明与推导可参阅 @ref(math-algebra::part-ma, text="代数学：矩阵分析")、@ref(math-algebra::sec-ma-matrix-calculus, text="矩阵微分与梯度") 以及基础篇 @ref(ch-notes-la-matrix, text="线性代数与矩阵分析基础")。

## 基础 {#sec-notes-ma-basics}

基本转置、共轭转置与求逆性质（参见 @ref(math-algebra::sec-la-matrix-ops, text="矩阵运算与克罗内克积")）：

$$
\begin{aligned}
\left(\mathbf{A}\mathbf{B}\right)^{-1} &= \mathbf{B}^{-1}\mathbf{A}^{-1} \\
\left(\mathbf{A}\mathbf{B}\mathbf{C}\cdots\right)^{-1} &= \cdots\mathbf{C}^{-1}\mathbf{B}^{-1}\mathbf{A}^{-1} \\
\left(\mathbf{A}^{\mathrm{T}}\right)^{-1} &= \left(\mathbf{A}^{-1}\right)^{\mathrm{T}} \\
\left(\mathbf{A} + \mathbf{B}\right)^{\mathrm{T}} &= \mathbf{A}^{\mathrm{T}} + \mathbf{B}^{\mathrm{T}} \\
\left(\mathbf{A}\mathbf{B}\right)^{\mathrm{T}} &= \mathbf{B}^{\mathrm{T}}\mathbf{A}^{\mathrm{T}} \\
\left(\mathbf{A}\mathbf{B}\mathbf{C}\cdots\right)^{\mathrm{T}} &= \cdots\mathbf{C}^{\mathrm{T}}\mathbf{B}^{\mathrm{T}}\mathbf{A}^{\mathrm{T}} \\
\left(\mathbf{A}^{\mathrm{H}}\right)^{-1} &= \left(\mathbf{A}^{-1}\right)^{\mathrm{H}} \\
\left(\mathbf{A} + \mathbf{B}\right)^{\mathrm{H}} &= \mathbf{A}^{\mathrm{H}} + \mathbf{B}^{\mathrm{H}} \\
\left(\mathbf{A}\mathbf{B}\right)^{\mathrm{H}} &= \mathbf{B}^{\mathrm{H}}\mathbf{A}^{\mathrm{H}} \\
\left(\mathbf{A}\mathbf{B}\mathbf{C}\cdots\right)^{\mathrm{H}} &= \cdots\mathbf{C}^{\mathrm{H}}\mathbf{B}^{\mathrm{H}}\mathbf{A}^{\mathrm{H}}
\end{aligned}
$$

### Trace {#sec-notes-ma-trace}

$$
\begin{aligned}
\tr\left(\mathbf{A}\right) &= \sum_i A_{ii} \\
\tr\left(\mathbf{A}\right) &= \sum_i \lambda_i, \qquad \lambda_i \text{ 为 } \mathbf{A} \text{ 的特征值} \\
\tr\left(\mathbf{A}\right) &= \tr\left(\mathbf{A}^{\mathrm{T}}\right) \\
\tr\left(\mathbf{A}\mathbf{B}\right) &= \tr\left(\mathbf{B}\mathbf{A}\right) \\
\tr\left(\mathbf{A} + \mathbf{B}\right) &= \tr\left(\mathbf{A}\right) + \tr\left(\mathbf{B}\right) \\
\tr\left(\mathbf{A}\mathbf{B}\mathbf{C}\right) &= \tr\left(\mathbf{B}\mathbf{C}\mathbf{A}\right) = \tr\left(\mathbf{C}\mathbf{A}\mathbf{B}\right) \\
\mathbf{a}^{\mathrm{T}}\mathbf{a} &= \tr\left(\mathbf{a}\mathbf{a}^{\mathrm{T}}\right)
\end{aligned}
$$

### Determinant {#sec-notes-ma-det}

设 $\mathbf{A}$ 为 $n \times n$ 方阵（行列式系统理论见 @ref(math-algebra::sec-la-rank-det, text="秩、四大基本子空间与行列式")）：

$$
\begin{aligned}
\det\left(\mathbf{A}\right) &= \prod_{i} \lambda_i, \qquad \lambda_i \text{ 为 } \mathbf{A} \text{ 的特征值} \\
\det\left(c\mathbf{A}\right) &= c^n \det\left(\mathbf{A}\right), \qquad \mathbf{A} \in \mathbb{R}^{n \times n} \\
\det\left(\mathbf{A}^{\mathrm{T}}\right) &= \det\left(\mathbf{A}\right) \\
\det\left(\mathbf{A}\mathbf{B}\right) &= \det\left(\mathbf{A}\right)\det\left(\mathbf{B}\right) \\
\det\left(\mathbf{A}^{-1}\right) &= \frac{1}{\det\left(\mathbf{A}\right)} \\
\det\left(\mathbf{A}^k\right) &= \left[\det\left(\mathbf{A}\right)\right]^k \\
\det\left(\mathbf{I} + \mathbf{u}\mathbf{v}^{\mathrm{T}}\right) &= 1 + \mathbf{u}^{\mathrm{T}}\mathbf{v}
\end{aligned}
$$ {#eq-notes-ma-det-props}

对于 $n = 2$：

$$
\det\left(\mathbf{I} + \mathbf{A}\right) = 1 + \det\left(\mathbf{A}\right) + \tr\left(\mathbf{A}\right)
$$

对于 $n = 3$：

$$
\det\left(\mathbf{I} + \mathbf{A}\right) = 1 + \det\left(\mathbf{A}\right) + \tr\left(\mathbf{A}\right) + \frac{1}{2}\left[\tr\left(\mathbf{A}\right)\right]^2 - \frac{1}{2}\tr\left(\mathbf{A}^2\right)
$$

对于 $n = 4$：

$$
\begin{aligned}
\det\left(\mathbf{I} + \mathbf{A}\right) &= 1 + \det\left(\mathbf{A}\right) + \tr\left(\mathbf{A}\right) \\
&\quad + \frac{1}{2}\left[\tr\left(\mathbf{A}\right)\right]^2 - \frac{1}{2}\tr\left(\mathbf{A}^2\right) \\
&\quad + \frac{1}{6}\left[\tr\left(\mathbf{A}\right)\right]^3 - \frac{1}{2}\tr\left(\mathbf{A}\right)\tr\left(\mathbf{A}^2\right) + \frac{1}{3}\tr\left(\mathbf{A}^3\right)
\end{aligned}
$$

对于充分小的 $\varepsilon$，有二阶展开近似（$O\left(\varepsilon^3\right)$ 项略去）：

$$
\det\left(\mathbf{I} + \varepsilon \mathbf{A}\right) \approx 1 + \varepsilon \tr\left(\mathbf{A}\right) + \frac{1}{2}\varepsilon^2 \left[\tr\left(\mathbf{A}\right)\right]^2 - \frac{1}{2}\varepsilon^2 \tr\left(\mathbf{A}^2\right)
$$

### $2 \times 2$ 的特例 {#sec-notes-ma-2x2}

考虑 $2 \times 2$ 矩阵 $\mathbf{A}$：

$$
\mathbf{A} = \begin{bmatrix}
A_{11} & A_{12} \\
A_{21} & A_{22}
\end{bmatrix}
$$

行列式与迹：

$$
\begin{aligned}
\det\left(\mathbf{A}\right) &= A_{11}A_{22} - A_{12}A_{21} \\
\tr\left(\mathbf{A}\right) &= A_{11} + A_{22}
\end{aligned}
$$

特征值（参见 @ref(math-algebra::sec-la-eigenvalues, text="特征值、特征向量与谱定理")）：

$$
\begin{aligned}
\lambda^2 - \lambda\,\tr\left(\mathbf{A}\right) + \det\left(\mathbf{A}\right) &= 0 \\
\lambda_{1,2} &= \frac{\tr\left(\mathbf{A}\right) \pm \sqrt{\left[\tr\left(\mathbf{A}\right)\right]^2 - 4\det\left(\mathbf{A}\right)}}{2} \\
\lambda_1 + \lambda_2 = \tr\left(\mathbf{A}\right), &\qquad \lambda_1 \lambda_2 = \det\left(\mathbf{A}\right)
\end{aligned}
$$

逆矩阵（当 $\det\left(\mathbf{A}\right) \neq 0$ 时）：

$$
\mathbf{A}^{-1} = \frac{1}{\det\left(\mathbf{A}\right)}\begin{bmatrix}
A_{22} & -A_{12} \\
-A_{21} & A_{11}
\end{bmatrix}
$$

## Derivatives {#sec-notes-ma-derivatives}

本节讨论关于矩阵 $\mathbf{X}$ 求导的基本规则（完整矩阵微积分体系见 @ref(math-algebra::sec-la-mat-calc, text="向量与矩阵微积分") 与 @ref(math-algebra::sec-ma-matrix-calculus, text="矩阵微分与 Fréchet 导数")）。除非另有说明，均假设 $\mathbf{X}$ 无特殊结构约束，即其各元素相互独立（非对称、非 Toeplitz、非正定等），基本假设写作：

$$
\frac{\partial X_{kl}}{\partial X_{ij}} = \delta_{ik}\delta_{lj}
$$

对于向量求导（分子布局），分量形式为

$$
\left[\frac{\partial \mathbf{x}}{\partial y}\right]_i = \frac{\partial x_i}{\partial y}, \qquad
\left[\frac{\partial x}{\partial \mathbf{y}}\right]_i = \frac{\partial x}{\partial y_i}, \qquad
\left[\frac{\partial \mathbf{x}}{\partial \mathbf{y}}\right]_{ij} = \frac{\partial x_i}{\partial y_j}
$$

> [!NOTE]
>
> 上述公式说明：向量对标量求导和标量对向量求导均逐分量求导，结果是一个新向量；向量对向量求导则分别从两个向量中选取元素逐对求偏导，再将结果排成雅可比矩阵。布局约定详见 @ref(ch-notes-la-matrix, text="线性代数与矩阵分析基础")。

推导矩阵微分时常用的基本线性法则（《The Matrix Cookbook》中微分记作 $\partial$，与常规全微分 $\mathrm{d}$ 同义）：

$$
\begin{aligned}
\mathrm{d}\mathbf{A} &= \mathbf{0} \qquad \left(\mathbf{A} \text{ 为常矩阵}\right) \\
\mathrm{d}\left(\alpha \mathbf{X}\right) &= \alpha\,\mathrm{d}\mathbf{X} \\
\mathrm{d}\left(\mathbf{X} + \mathbf{Y}\right) &= \mathrm{d}\mathbf{X} + \mathrm{d}\mathbf{Y}
\end{aligned}
$$

## 特殊矩阵 {#sec-notes-ma-special}

### Hermitian 矩阵 {#sec-notes-ma-hermitian}

对于复方阵 $\mathbf{A} \in \mathbb{C}^{n \times n}$，若 $\mathbf{A} = \mathbf{A}^{\mathrm{H}}$，即其元素满足 $a_{ij} = \overline{a_{ji}}$，则称 $\mathbf{A}$ 为 **Hermitian 矩阵**（共轭对称矩阵 / 埃尔米特矩阵，详见 @ref(math-algebra::sec-ma-algebra-special, text="矩阵代数与特殊矩阵类")）。

显然，如果矩阵是实矩阵，Hermitian 矩阵与实对称矩阵等价。
