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

推导矩阵微分时常用的基本微分法则（《The Matrix Cookbook》中微分记作 $\partial$，与常规全微分 $\mathrm{d}$ 同义）：

$$
\begin{aligned}
\mathrm{d}\mathbf{A} &= \mathbf{0} \qquad \left(\mathbf{A} \text{ 为常矩阵}\right) \\
\mathrm{d}\left(\alpha \mathbf{X}\right) &= \alpha\,\mathrm{d}\mathbf{X} \\
\mathrm{d}\left(\mathbf{X} + \mathbf{Y}\right) &= \mathrm{d}\mathbf{X} + \mathrm{d}\mathbf{Y} \\
\mathrm{d}\tr\left(\mathbf{X}\right) &= \tr\left(\mathrm{d}\mathbf{X}\right) \\
\mathrm{d}\left(\mathbf{X}\mathbf{Y}\right) &= \left(\mathrm{d}\mathbf{X}\right)\mathbf{Y} + \mathbf{X}\left(\mathrm{d}\mathbf{Y}\right) \\
\mathrm{d}\left(\mathbf{X} \circ \mathbf{Y}\right) &= \left(\mathrm{d}\mathbf{X}\right) \circ \mathbf{Y} + \mathbf{X} \circ \left(\mathrm{d}\mathbf{Y}\right) \\
\mathrm{d}\left(\mathbf{X} \otimes \mathbf{Y}\right) &= \left(\mathrm{d}\mathbf{X}\right) \otimes \mathbf{Y} + \mathbf{X} \otimes \left(\mathrm{d}\mathbf{Y}\right) \\
\mathrm{d}\left(\mathbf{X}^{-1}\right) &= -\mathbf{X}^{-1}\left(\mathrm{d}\mathbf{X}\right)\mathbf{X}^{-1} \\
\mathrm{d}\det\left(\mathbf{X}\right) &= \tr\left(\adj\left(\mathbf{X}\right)\,\mathrm{d}\mathbf{X}\right) = \det\left(\mathbf{X}\right)\tr\left(\mathbf{X}^{-1}\,\mathrm{d}\mathbf{X}\right) \\
\mathrm{d}\ln\left\lvert \det\left(\mathbf{X}\right) \right\rvert &= \tr\left(\mathbf{X}^{-1}\,\mathrm{d}\mathbf{X}\right) \\
\mathrm{d}\left(\mathbf{X}^{\mathrm{T}}\right) &= \left(\mathrm{d}\mathbf{X}\right)^{\mathrm{T}}, \qquad \mathrm{d}\left(\mathbf{X}^{\mathrm{H}}\right) = \left(\mathrm{d}\mathbf{X}\right)^{\mathrm{H}}
\end{aligned}
$$

### 行列式、逆矩阵与特征值求导 {#sec-notes-ma-det-inv-eig-deriv}

设标量 $x$、可逆方阵 $\mathbf{X}, \mathbf{Y}$ 及维数相容常数矩阵 $\mathbf{A}, \mathbf{B}$：

$$
\begin{aligned}
\frac{\partial \det\left(\mathbf{Y}\right)}{\partial x} &= \det\left(\mathbf{Y}\right)\tr\left(\mathbf{Y}^{-1}\frac{\partial \mathbf{Y}}{\partial x}\right), \qquad
\frac{\partial \mathbf{Y}^{-1}}{\partial x} = -\mathbf{Y}^{-1}\frac{\partial \mathbf{Y}}{\partial x}\mathbf{Y}^{-1} \\
\frac{\partial \det\left(\mathbf{X}\right)}{\partial \mathbf{X}} &= \det\left(\mathbf{X}\right)\mathbf{X}^{-\mathrm{T}}, \qquad
\frac{\partial \ln\left\lvert \det\left(\mathbf{X}\right) \right\rvert}{\partial \mathbf{X}} = \mathbf{X}^{-\mathrm{T}} \\
\frac{\partial \det\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)}{\partial \mathbf{X}} &= \det\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)\mathbf{X}^{-\mathrm{T}}, \qquad
\frac{\partial \det\left(\mathbf{X}^k\right)}{\partial \mathbf{X}} = k\det\left(\mathbf{X}^k\right)\mathbf{X}^{-\mathrm{T}} \\
\frac{\partial \det\left(\mathbf{X}^{\mathrm{T}}\mathbf{A}\mathbf{X}\right)}{\partial \mathbf{X}} &= \det\left(\mathbf{X}^{\mathrm{T}}\mathbf{A}\mathbf{X}\right)\left[\mathbf{A}\mathbf{X}\left(\mathbf{X}^{\mathrm{T}}\mathbf{A}\mathbf{X}\right)^{-1} + \mathbf{A}^{\mathrm{T}}\mathbf{X}\left(\mathbf{X}^{\mathrm{T}}\mathbf{A}^{\mathrm{T}}\mathbf{X}\right)^{-1}\right] \\
\frac{\partial \ln\det\left(\mathbf{X}^{\mathrm{T}}\mathbf{X}\right)}{\partial \mathbf{X}} &= 2\mathbf{X}\left(\mathbf{X}^{\mathrm{T}}\mathbf{X}\right)^{-1} = 2\left(\mathbf{X}^+\right)^{\mathrm{T}} \qquad \left(\mathbf{X} \text{ 满列秩}\right) \\
\frac{\partial \mathbf{a}^{\mathrm{T}}\mathbf{X}^{-1}\mathbf{b}}{\partial \mathbf{X}} &= -\mathbf{X}^{-\mathrm{T}}\mathbf{a}\mathbf{b}^{\mathrm{T}}\mathbf{X}^{-\mathrm{T}}, \qquad
\frac{\partial \tr\left(\mathbf{A}\mathbf{X}^{-1}\mathbf{B}\right)}{\partial \mathbf{X}} = -\mathbf{X}^{-\mathrm{T}}\mathbf{A}^{\mathrm{T}}\mathbf{B}^{\mathrm{T}}\mathbf{X}^{-\mathrm{T}}
\end{aligned}
$$

若 $\mathbf{W} = \mathbf{A}^{-1}$，则对任意可微标量函数 $J\left(\mathbf{A}\right)$ 有逆矩阵链式法则 $\frac{\partial J}{\partial \mathbf{A}} = -\mathbf{A}^{-\mathrm{T}}\frac{\partial J}{\partial \mathbf{W}}\mathbf{A}^{-\mathrm{T}}$。对实对称矩阵 $\mathbf{A}$ 的单重特征对 $\left(\lambda_i, \mathbf{v}_i\right)$（$\mathbf{v}_i^{\mathrm{T}}\mathbf{v}_i = 1$），一阶微分为（证明见 @ref(math-algebra::prop-ma-eig-diff, text="Hellmann–Feynman 谱灵敏度公式")）：

$$
\mathrm{d}\lambda_i = \mathbf{v}_i^{\mathrm{T}}\left(\mathrm{d}\mathbf{A}\right)\mathbf{v}_i, \qquad
\mathrm{d}\mathbf{v}_i = \left(\lambda_i \mathbf{I} - \mathbf{A}\right)^+\left(\mathrm{d}\mathbf{A}\right)\mathbf{v}_i
$$

### 向量、标量形式、迹与范数求导 {#sec-notes-ma-scalar-trace-deriv}

常用向量与标量二次型求导：

$$
\begin{aligned}
\frac{\partial \mathbf{x}^{\mathrm{T}}\mathbf{a}}{\partial \mathbf{x}} &= \frac{\partial \mathbf{a}^{\mathrm{T}}\mathbf{x}}{\partial \mathbf{x}} = \mathbf{a}, \qquad
\frac{\partial \mathbf{x}^{\mathrm{T}}\mathbf{B}\mathbf{x}}{\partial \mathbf{x}} = \left(\mathbf{B} + \mathbf{B}^{\mathrm{T}}\right)\mathbf{x}, \qquad
\frac{\partial^2 \left(\mathbf{x}^{\mathrm{T}}\mathbf{B}\mathbf{x}\right)}{\partial \mathbf{x}\,\partial \mathbf{x}^{\mathrm{T}}} = \mathbf{B} + \mathbf{B}^{\mathrm{T}} \\
\frac{\partial \mathbf{a}^{\mathrm{T}}\mathbf{X}\mathbf{b}}{\partial \mathbf{X}} &= \mathbf{a}\mathbf{b}^{\mathrm{T}}, \qquad
\frac{\partial \mathbf{a}^{\mathrm{T}}\mathbf{X}^{\mathrm{T}}\mathbf{b}}{\partial \mathbf{X}} = \mathbf{b}\mathbf{a}^{\mathrm{T}}, \qquad
\frac{\partial \mathbf{b}^{\mathrm{T}}\mathbf{X}^{\mathrm{T}}\mathbf{D}\mathbf{X}\mathbf{c}}{\partial \mathbf{X}} = \mathbf{D}^{\mathrm{T}}\mathbf{X}\mathbf{b}\mathbf{c}^{\mathrm{T}} + \mathbf{D}\mathbf{X}\mathbf{c}\mathbf{b}^{\mathrm{T}} \\
\frac{\partial}{\partial \mathbf{s}}\left(\mathbf{x} - \mathbf{A}\mathbf{s}\right)^{\mathrm{T}}\mathbf{W}\left(\mathbf{x} - \mathbf{A}\mathbf{s}\right) &= -2\mathbf{A}^{\mathrm{T}}\mathbf{W}\left(\mathbf{x} - \mathbf{A}\mathbf{s}\right), \qquad
\frac{\partial}{\partial \mathbf{A}}\left(\mathbf{x} - \mathbf{A}\mathbf{s}\right)^{\mathrm{T}}\mathbf{W}\left(\mathbf{x} - \mathbf{A}\mathbf{s}\right) = -2\mathbf{W}\left(\mathbf{x} - \mathbf{A}\mathbf{s}\right)\mathbf{s}^{\mathrm{T}} \quad \left(\mathbf{W} = \mathbf{W}^{\mathrm{T}}\right) \\
\frac{\partial \left\| \mathbf{x} - \mathbf{a} \right\|_2}{\partial \mathbf{x}} &= \frac{\mathbf{x} - \mathbf{a}}{\left\| \mathbf{x} - \mathbf{a} \right\|_2}, \qquad
\frac{\partial}{\partial \mathbf{x}}\left(\frac{\mathbf{x} - \mathbf{a}}{\left\| \mathbf{x} - \mathbf{a} \right\|_2}\right) = \frac{\mathbf{I}}{\left\| \mathbf{x} - \mathbf{a} \right\|_2} - \frac{\left(\mathbf{x} - \mathbf{a}\right)\left(\mathbf{x} - \mathbf{a}\right)^{\mathrm{T}}}{\left\| \mathbf{x} - \mathbf{a} \right\|_2^3} \\
\frac{\partial}{\partial \mathbf{x}}\left(\frac{\mathbf{x}^{\mathrm{T}}\mathbf{A}^{\mathrm{T}}\mathbf{A}\mathbf{x}}{\mathbf{x}^{\mathrm{T}}\mathbf{B}^{\mathrm{T}}\mathbf{B}\mathbf{x}}\right) &= 2\frac{\mathbf{A}^{\mathrm{T}}\mathbf{A}\mathbf{x}}{\mathbf{x}^{\mathrm{T}}\mathbf{B}^{\mathrm{T}}\mathbf{B}\mathbf{x}} - 2\frac{\left(\mathbf{x}^{\mathrm{T}}\mathbf{A}^{\mathrm{T}}\mathbf{A}\mathbf{x}\right)\mathbf{B}^{\mathrm{T}}\mathbf{B}\mathbf{x}}{\left(\mathbf{x}^{\mathrm{T}}\mathbf{B}^{\mathrm{T}}\mathbf{B}\mathbf{x}\right)^2}
\end{aligned}
$$

> [!NOTE]
>
> 《The Matrix Cookbook》2012 版公式 (95) 与 (252) 第一项分母误印为 $\mathbf{x}^{\mathrm{T}}\mathbf{B}\mathbf{B}\mathbf{x}$（漏写转置），上式已修正为 $\mathbf{x}^{\mathrm{T}}\mathbf{B}^{\mathrm{T}}\mathbf{B}\mathbf{x}$。

常用迹求导公式（若 $F\left(\mathbf{X}\right)$ 为解析矩阵函数且标量导数为 $f = F'$，则 $\frac{\partial \tr\left(F\left(\mathbf{X}\right)\right)}{\partial \mathbf{X}} = f\left(\mathbf{X}\right)^{\mathrm{T}}$）：

$$
\begin{aligned}
\frac{\partial \tr\left(\mathbf{X}\right)}{\partial \mathbf{X}} &= \mathbf{I}, \qquad
\frac{\partial \tr\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)}{\partial \mathbf{X}} = \mathbf{A}^{\mathrm{T}}\mathbf{B}^{\mathrm{T}}, \qquad
\frac{\partial \tr\left(\mathbf{A}\mathbf{X}^{\mathrm{T}}\mathbf{B}\right)}{\partial \mathbf{X}} = \mathbf{B}\mathbf{A} \\
\frac{\partial \tr\left(\mathbf{X}^{\mathrm{T}}\mathbf{B}\mathbf{X}\right)}{\partial \mathbf{X}} &= \left(\mathbf{B} + \mathbf{B}^{\mathrm{T}}\right)\mathbf{X}, \qquad
\frac{\partial \tr\left(\mathbf{X}\mathbf{B}\mathbf{X}^{\mathrm{T}}\right)}{\partial \mathbf{X}} = \mathbf{X}\left(\mathbf{B} + \mathbf{B}^{\mathrm{T}}\right), \qquad
\frac{\partial \tr\left(\mathbf{A}\mathbf{X}\mathbf{B}\mathbf{X}^{\mathrm{T}}\mathbf{C}\right)}{\partial \mathbf{X}} = \mathbf{A}^{\mathrm{T}}\mathbf{C}^{\mathrm{T}}\mathbf{X}\mathbf{B}^{\mathrm{T}} + \mathbf{C}\mathbf{A}\mathbf{X}\mathbf{B} \\
\frac{\partial \left\| \mathbf{X} \right\|_{\mathrm{F}}^2}{\partial \mathbf{X}} &= \frac{\partial \tr\left(\mathbf{X}^{\mathrm{T}}\mathbf{X}\right)}{\partial \mathbf{X}} = 2\mathbf{X}, \qquad
\frac{\partial \tr\left(\mathbf{X}^k\right)}{\partial \mathbf{X}} = k\left(\mathbf{X}^{k-1}\right)^{\mathrm{T}}, \qquad
\frac{\partial \tr\left(\mathbf{A}\mathbf{X}^k\right)}{\partial \mathbf{X}} = \sum_{r=0}^{k-1}\left(\mathbf{X}^r\mathbf{A}\mathbf{X}^{k-r-1}\right)^{\mathrm{T}} \\
\frac{\partial \tr\left(\mathbf{A} \otimes \mathbf{X}\right)}{\partial \mathbf{X}} &= \tr\left(\mathbf{A}\right)\mathbf{I}, \qquad
\frac{\partial \tr\left(\mathbf{X} \otimes \mathbf{X}\right)}{\partial \mathbf{X}} = 2\tr\left(\mathbf{X}\right)\mathbf{I}
\end{aligned}
$$

### 结构化矩阵求导 {#sec-notes-ma-structured-deriv}

若 $\mathbf{A}$ 具有线性约束结构，记结构矩阵 $\mathbf{S}^{ij} = \frac{\partial \mathbf{A}}{\partial A_{ij}}$、无约束梯度 $\mathbf{G} = \frac{\partial f}{\partial \mathbf{A}}$，则 $\frac{\mathrm{d} f}{\mathrm{d} A_{ij}} = \tr\left(\mathbf{G}^{\mathrm{T}}\mathbf{S}^{ij}\right)$（详见 @ref(math-algebra::sec-ma-structured-complex-calc, text="结构化矩阵求导与复矩阵微积分")）：

- **对称矩阵**（$\mathbf{X} = \mathbf{X}^{\mathrm{T}}$）：$\mathbf{S}^{ij} = \mathbf{J}^{ij} + \mathbf{J}^{ji} - \mathbf{J}^{ij}\mathbf{J}^{ij}$，故 $\frac{\mathrm{d} f}{\mathrm{d} \mathbf{X}} = \mathbf{G} + \mathbf{G}^{\mathrm{T}} - \mathbf{G} \circ \mathbf{I}$（例如 $\frac{\mathrm{d}\ln\det\left(\mathbf{X}\right)}{\mathrm{d}\mathbf{X}} = 2\mathbf{X}^{-1} - \mathbf{X}^{-1} \circ \mathbf{I}$）。
- **对角矩阵**：$\frac{\mathrm{d} f}{\mathrm{d} \mathbf{X}} = \mathbf{G} \circ \mathbf{I}$。
- **Toeplitz 矩阵**：每条平行对角线上无约束梯度元素之和赋予该对角线各位置；若同时对称，再套用对称法则。

## 矩阵求逆与伪逆 {#sec-notes-ma-inverses}

### 精确求逆恒等式与近似 {#sec-notes-ma-inv-identities}

系统理论与证明参见 @ref(math-algebra::thm-ma-woodbury, text="Woodbury 恒等式") 与 @ref(math-algebra::prop-ma-searle-block-inv, text="Searle 与分块求逆恒等式")：

$$
\begin{aligned}
\left(\mathbf{A} + \mathbf{U}\mathbf{B}\mathbf{V}\right)^{-1} &= \mathbf{A}^{-1} - \mathbf{A}^{-1}\mathbf{U}\left(\mathbf{B}^{-1} + \mathbf{V}\mathbf{A}^{-1}\mathbf{U}\right)^{-1}\mathbf{V}\mathbf{A}^{-1} \qquad \text{（Woodbury）} \\
\left(\mathbf{A} + \mathbf{b}\mathbf{c}^{\mathrm{T}}\right)^{-1} &= \mathbf{A}^{-1} - \frac{\mathbf{A}^{-1}\mathbf{b}\mathbf{c}^{\mathrm{T}}\mathbf{A}^{-1}}{1 + \mathbf{c}^{\mathrm{T}}\mathbf{A}^{-1}\mathbf{b}} \qquad \text{（Sherman–Morrison）} \\
\left(\mathbf{I} + \mathbf{A}\mathbf{B}\right)^{-1}\mathbf{A} &= \mathbf{A}\left(\mathbf{I} + \mathbf{B}\mathbf{A}\right)^{-1}, \qquad
\left(\mathbf{A}^{-1} + \mathbf{B}^{-1}\right)^{-1} = \mathbf{A}\left(\mathbf{A} + \mathbf{B}\right)^{-1}\mathbf{B} \\
\left(\mathbf{P}^{-1} + \mathbf{B}^{\mathrm{T}}\mathbf{R}^{-1}\mathbf{B}\right)^{-1}\mathbf{B}^{\mathrm{T}}\mathbf{R}^{-1} &= \mathbf{P}\mathbf{B}^{\mathrm{T}}\left(\mathbf{B}\mathbf{P}\mathbf{B}^{\mathrm{T}} + \mathbf{R}\right)^{-1} \qquad \left(\mathbf{P}, \mathbf{R} \succ \mathbf{0}\right)
\end{aligned}
$$

当谱半径 $\rho\left(\mathbf{A}\right) < 1$ 时有 Neumann 级数 $\displaystyle \left(\mathbf{I} - \mathbf{A}\right)^{-1} = \sum_{n=0}^{\infty}\mathbf{A}^n$；当 $\sigma^2$ 充分小时有一阶微扰近似 $\left(\mathbf{Q} + \sigma^2 \mathbf{M}\right)^{-1} \approx \mathbf{Q}^{-1} - \sigma^2\mathbf{Q}^{-1}\mathbf{M}\mathbf{Q}^{-1}$。

### 广义逆与 Moore–Penrose 伪逆 {#sec-notes-ma-pinv}

任意满足 $\mathbf{A}\mathbf{A}^{-}\mathbf{A} = \mathbf{A}$ 的矩阵 $\mathbf{A}^{-}$ 称为广义逆（不唯一）；唯一同时满足 $\mathbf{A}\mathbf{A}^{+}\mathbf{A} = \mathbf{A}$、$\mathbf{A}^{+}\mathbf{A}\mathbf{A}^{+} = \mathbf{A}^{+}$ 且 $\mathbf{A}\mathbf{A}^{+}$ 与 $\mathbf{A}^{+}\mathbf{A}$ 均 Hermitian 的矩阵称为 Moore–Penrose 伪逆 $\mathbf{A}^{+}$（详见 @ref(math-algebra::prop-ma-pinv-props, text="Moore–Penrose 伪逆性质")）：

- 满列秩：$\mathbf{A}^{+} = \left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right)^{-1}\mathbf{A}^{\mathrm{H}}$（左逆）；满行秩：$\mathbf{A}^{+} = \mathbf{A}^{\mathrm{H}}\left(\mathbf{A}\mathbf{A}^{\mathrm{H}}\right)^{-1}$（右逆）。
- 一般秩亏矩阵：经 SVD $\mathbf{A} = \mathbf{U}_r\boldsymbol{\Sigma}_r\mathbf{V}_r^{\mathrm{H}}$ 得 $\mathbf{A}^{+} = \mathbf{V}_r\boldsymbol{\Sigma}_r^{-1}\mathbf{U}_r^{\mathrm{H}}$；经满秩分解 $\mathbf{A} = \mathbf{C}\mathbf{D}$ 得 $\mathbf{A}^{+} = \mathbf{D}^{\mathrm{H}}\left(\mathbf{D}\mathbf{D}^{\mathrm{H}}\right)^{-1}\left(\mathbf{C}^{\mathrm{H}}\mathbf{C}\right)^{-1}\mathbf{C}^{\mathrm{H}}$。
- 常用恒等式：$\tr\left(\mathbf{A}\mathbf{A}^{+}\right) = \tr\left(\mathbf{A}^{+}\mathbf{A}\right) = \rank\left(\mathbf{A}\right)$（对任意秩均成立）、$\left(\mathbf{A} \otimes \mathbf{B}\right)^{+} = \mathbf{A}^{+} \otimes \mathbf{B}^{+}$。注意一般不满足 $\left(\mathbf{A}\mathbf{B}\right)^{+} = \mathbf{B}^{+}\mathbf{A}^{+}$，且幂等矩阵仅在 Hermitian（正交投影）时才满足 $\mathbf{A}^{+} = \mathbf{A}$。

## 复矩阵微积分与复和求逆 {#sec-notes-ma-complex}

对复变量 $z = x + \mathrm{i}y$ 及其共轭 $z^* = x - \mathrm{i}y$，定义 Wirtinger 广义复导数与共轭复导数（详见 @ref(math-algebra::sec-ma-structured-complex-calc, text="Wirtinger 复矩阵微积分")）：

$$
\frac{\partial f}{\partial z} = \frac{1}{2}\left(\frac{\partial f}{\partial \operatorname{Re} z} - \mathrm{i}\frac{\partial f}{\partial \operatorname{Im} z}\right), \qquad
\frac{\partial f}{\partial z^*} = \frac{1}{2}\left(\frac{\partial f}{\partial \operatorname{Re} z} + \mathrm{i}\frac{\partial f}{\partial \operatorname{Im} z}\right)
$$

对实值函数 $f\left(\mathbf{Z}\right) \in \mathbb{R}$，最速上升复梯度为 $\nabla_{\mathbf{Z}} f = 2\frac{\partial f}{\partial \mathbf{Z}^*} = \frac{\partial f}{\partial \operatorname{Re}\mathbf{Z}} + \mathrm{i}\frac{\partial f}{\partial \operatorname{Im}\mathbf{Z}}$。例如 $\nabla_{\mathbf{X}}\tr\left(\mathbf{X}\mathbf{X}^{\mathrm{H}}\right) = 2\mathbf{X}$，且

$$
\begin{aligned}
\frac{\partial \det\left(\mathbf{X}^{\mathrm{H}}\mathbf{A}\mathbf{X}\right)}{\partial \mathbf{X}} &= \det\left(\mathbf{X}^{\mathrm{H}}\mathbf{A}\mathbf{X}\right)\left[\left(\mathbf{X}^{\mathrm{H}}\mathbf{A}\mathbf{X}\right)^{-1}\mathbf{X}^{\mathrm{H}}\mathbf{A}\right]^{\mathrm{T}}, \\
\frac{\partial \det\left(\mathbf{X}^{\mathrm{H}}\mathbf{A}\mathbf{X}\right)}{\partial \mathbf{X}^*} &= \det\left(\mathbf{X}^{\mathrm{H}}\mathbf{A}\mathbf{X}\right)\mathbf{A}\mathbf{X}\left(\mathbf{X}^{\mathrm{H}}\mathbf{A}\mathbf{X}\right)^{-1}
\end{aligned}
$$

复和求逆：设 $\mathbf{A}, \mathbf{B} \in \mathbb{R}^{n \times n}$，取实数 $t$ 使 $\mathbf{E} = \mathbf{A} + t\mathbf{B}$ 可逆并令 $\mathbf{F} = \mathbf{B} - t\mathbf{A}$，则

$$
\left(\mathbf{A} + \mathrm{i}\mathbf{B}\right)^{-1} = \left(\mathbf{E} + \mathbf{F}\mathbf{E}^{-1}\mathbf{F}\right)^{-1}\left[\left(\mathbf{I} - t\mathbf{F}\mathbf{E}^{-1}\right) - \mathrm{i}\left(t\mathbf{I} + \mathbf{F}\mathbf{E}^{-1}\right)\right]
$$

## 线性方程组与矩阵分解 {#sec-notes-ma-sol-decomp}

- **线性方程组** $\mathbf{A}\mathbf{x} = \mathbf{b}$（增广矩阵 $\mathbf{B} = \left[\mathbf{A},\; \mathbf{b}\right]$）：$\rank\left(\mathbf{A}\right) = \rank\left(\mathbf{B}\right) = m$ 唯一解；$\rank\left(\mathbf{A}\right) = \rank\left(\mathbf{B}\right) < m$ 无穷多解；$\rank\left(\mathbf{A}\right) < \rank\left(\mathbf{B}\right)$ 无解。超定或欠定情形下，$\mathbf{x}_{\min} = \mathbf{A}^{+}\mathbf{b}$ 同时最小化 $\left\| \mathbf{A}\mathbf{x} - \mathbf{b} \right\|_2$ 与解范数 $\left\| \mathbf{x} \right\|_2$。
- **线性矩阵方程**：Sylvester 方程 $\mathbf{A}\mathbf{X} + \mathbf{X}\mathbf{B} = \mathbf{C}$ 对应 $\vecop\left(\mathbf{X}\right) = \left(\mathbf{I} \otimes \mathbf{A} + \mathbf{B}^{\mathrm{T}} \otimes \mathbf{I}\right)^{-1}\vecop\left(\mathbf{C}\right)$；多项线性方程 $\displaystyle \sum_k \mathbf{A}_k\mathbf{X}\mathbf{B}_k = \mathbf{C}$ 对应 $\displaystyle \vecop\left(\mathbf{X}\right) = \left(\sum_k \mathbf{B}_k^{\mathrm{T}} \otimes \mathbf{A}_k\right)^{-1}\vecop\left(\mathbf{C}\right)$（详见 @ref(math-algebra::sec-ma-products-equations, text="矩阵方程与向量化")）。
- **三角分解族**：顺序主子式非零的方阵有唯一 $\mathbf{A} = \mathbf{L}\mathbf{U} = \mathbf{L}\mathbf{D}\mathbf{M}^{\mathrm{T}}$；对称非奇异情形退化为 $\mathbf{A} = \mathbf{L}\mathbf{D}\mathbf{L}^{\mathrm{T}}$；对称正定情形对应 Cholesky 分解 $\mathbf{A} = \mathbf{L}\mathbf{L}^{\mathrm{T}}$（详见 @ref(math-algebra::sec-ma-decompositions, text="核心矩阵分解")）。

## 随机向量矩与多元高斯恒等式 {#sec-notes-ma-stats-gauss}

设随机向量 $\mathbf{x}$ 的均值为 $\mathbf{m}$、协方差矩阵为 $\mathbf{M}$（概率论基础参见 @ref(math-probability::sec-prob-multivariate, text="多维随机变量与多元正态分布")）：

$$
\begin{aligned}
\EE\left[\mathbf{A}\mathbf{x} + \mathbf{b}\right] &= \mathbf{A}\mathbf{m} + \mathbf{b}, \qquad
\operatorname{Var}\left(\mathbf{A}\mathbf{x}\right) = \mathbf{A}\mathbf{M}\mathbf{A}^{\mathrm{T}}, \qquad
\operatorname{Cov}\left(\mathbf{A}\mathbf{x}, \mathbf{B}\mathbf{y}\right) = \mathbf{A}\operatorname{Cov}\left(\mathbf{x}, \mathbf{y}\right)\mathbf{B}^{\mathrm{T}} \\
\EE\left[\mathbf{x}\mathbf{x}^{\mathrm{T}}\right] &= \mathbf{M} + \mathbf{m}\mathbf{m}^{\mathrm{T}}, \qquad
\EE\left[\mathbf{x}^{\mathrm{T}}\mathbf{A}\mathbf{x}\right] = \tr\left(\mathbf{A}\mathbf{M}\right) + \mathbf{m}^{\mathrm{T}}\mathbf{A}\mathbf{m} \\
\EE\left[\left(\mathbf{A}\mathbf{x} + \mathbf{a}\right)^{\mathrm{T}}\left(\mathbf{B}\mathbf{x} + \mathbf{b}\right)\right] &= \tr\left(\mathbf{A}\mathbf{M}\mathbf{B}^{\mathrm{T}}\right) + \left(\mathbf{A}\mathbf{m} + \mathbf{a}\right)^{\mathrm{T}}\left(\mathbf{B}\mathbf{m} + \mathbf{b}\right)
\end{aligned}
$$

对于多元高斯分布 $\mathbf{x} \sim \mathcal{N}\left(\mathbf{m}, \boldsymbol{\Sigma}\right)$（$\mathbf{x} \in \mathbb{R}^D$，$\boldsymbol{\Sigma} \succ \mathbf{0}$）：

- **二次型方差**：$\operatorname{Var}\left(\mathbf{x}^{\mathrm{T}}\mathbf{A}\mathbf{x}\right) = \frac{1}{2}\tr\left(\left[\left(\mathbf{A} + \mathbf{A}^{\mathrm{T}}\right)\boldsymbol{\Sigma}\right]^2\right) + \mathbf{m}^{\mathrm{T}}\left(\mathbf{A} + \mathbf{A}^{\mathrm{T}}\right)\boldsymbol{\Sigma}\left(\mathbf{A} + \mathbf{A}^{\mathrm{T}}\right)\mathbf{m}$；若 $\mathbf{A}$ 对称且 $\boldsymbol{\Sigma} = \sigma^2 \mathbf{I}$，退化为 $2\sigma^4\tr\left(\mathbf{A}^2\right) + 4\sigma^2\mathbf{m}^{\mathrm{T}}\mathbf{A}^2\mathbf{m}$。
- **密度梯度与海森**：$\frac{\partial p\left(\mathbf{x}\right)}{\partial \mathbf{x}} = -p\left(\mathbf{x}\right)\boldsymbol{\Sigma}^{-1}\left(\mathbf{x} - \mathbf{m}\right)$，$\frac{\partial^2 p}{\partial \mathbf{x}\,\partial \mathbf{x}^{\mathrm{T}}} = p\left(\mathbf{x}\right)\left[\boldsymbol{\Sigma}^{-1}\left(\mathbf{x} - \mathbf{m}\right)\left(\mathbf{x} - \mathbf{m}\right)^{\mathrm{T}}\boldsymbol{\Sigma}^{-1} - \boldsymbol{\Sigma}^{-1}\right]$。
- **白化、卡方与微分熵**：$\mathbf{z} = \boldsymbol{\Sigma}^{-1/2}\left(\mathbf{x} - \mathbf{m}\right) \sim \mathcal{N}\left(\mathbf{0}, \mathbf{I}\right)$，$\left(\mathbf{x} - \mathbf{m}\right)^{\mathrm{T}}\boldsymbol{\Sigma}^{-1}\left(\mathbf{x} - \mathbf{m}\right) \sim \chi_D^2$，微分熵 $H\left(\mathbf{x}\right) = \frac{1}{2}\ln\det\left(2\pi\mathrm{e}\boldsymbol{\Sigma}\right)$。
- **分块条件分布（舒尔补）**：设 $\mathbf{x} = \begin{bmatrix} \mathbf{x}_a \\ \mathbf{x}_b \end{bmatrix}$，$\boldsymbol{\Sigma} = \begin{bmatrix} \boldsymbol{\Sigma}_a & \boldsymbol{\Sigma}_c \\ \boldsymbol{\Sigma}_c^{\mathrm{T}} & \boldsymbol{\Sigma}_b \end{bmatrix}$，则 $\mathbf{x}_a \mid \mathbf{x}_b \sim \mathcal{N}\left(\boldsymbol{\mu}_a + \boldsymbol{\Sigma}_c\boldsymbol{\Sigma}_b^{-1}\left(\mathbf{x}_b - \boldsymbol{\mu}_b\right),\; \boldsymbol{\Sigma}_a - \boldsymbol{\Sigma}_c\boldsymbol{\Sigma}_b^{-1}\boldsymbol{\Sigma}_c^{\mathrm{T}}\right)$。
- **双高斯密度乘积**：$\mathcal{N}_{\mathbf{x}}\left(\mathbf{m}_1, \boldsymbol{\Sigma}_1\right)\mathcal{N}_{\mathbf{x}}\left(\mathbf{m}_2, \boldsymbol{\Sigma}_2\right) = c_c\,\mathcal{N}_{\mathbf{x}}\left(\mathbf{m}_c, \boldsymbol{\Sigma}_c\right)$，其中 $\boldsymbol{\Sigma}_c^{-1} = \boldsymbol{\Sigma}_1^{-1} + \boldsymbol{\Sigma}_2^{-1}$，$\mathbf{m}_c = \boldsymbol{\Sigma}_c\left(\boldsymbol{\Sigma}_1^{-1}\mathbf{m}_1 + \boldsymbol{\Sigma}_2^{-1}\mathbf{m}_2\right)$，$c_c = \mathcal{N}_{\mathbf{m}_1}\left(\mathbf{m}_2, \boldsymbol{\Sigma}_1 + \boldsymbol{\Sigma}_2\right)$。
- **矩阵正定分布（Wishart 与逆 Wishart）**：中心 Wishart 分布 $\mathbf{M} \sim \mathcal{W}_P\left(\boldsymbol{\Sigma}, m\right)$ 满足 $\EE\left[\mathbf{M}\right] = m\boldsymbol{\Sigma}$；逆 Wishart 分布 $\mathbf{M} \sim \mathcal{W}_P^{-1}\left(\boldsymbol{\Sigma}, m\right)$ 密度正比于 $\det\left(\mathbf{M}\right)^{-\left(m + P + 1\right)/2}\exp\left(-\frac{1}{2}\tr\left(\boldsymbol{\Sigma}\mathbf{M}^{-1}\right)\right)$，其均值 $\EE\left[\mathbf{M}\right] = \frac{\boldsymbol{\Sigma}}{m - P - 1}$（$m > P + 1$；原书 2012 版式 (344) 指数误印为 $-\left(m - P - 1\right)/2$，此处已修正）。

## 特殊矩阵 {#sec-notes-ma-special}

### Hermitian 矩阵 {#sec-notes-ma-hermitian}

对于复方阵 $\mathbf{A} \in \mathbb{C}^{n \times n}$，若 $\mathbf{A} = \mathbf{A}^{\mathrm{H}}$，即其元素满足 $a_{ij} = \overline{a_{ji}}$，则称 $\mathbf{A}$ 为 **Hermitian 矩阵**（共轭对称矩阵 / 埃尔米特矩阵，详见 @ref(math-algebra::sec-ma-algebra-special, text="矩阵代数与特殊矩阵类")）。

显然，如果矩阵是实矩阵，Hermitian 矩阵与实对称矩阵等价。任意复方阵均可唯一分解为 $\mathbf{A} = \mathbf{B} + \mathrm{i}\mathbf{C}$，其中 $\mathbf{B} = \frac{\mathbf{A} + \mathbf{A}^{\mathrm{H}}}{2}$ 与 $\mathbf{C} = \frac{\mathbf{A} - \mathbf{A}^{\mathrm{H}}}{2\mathrm{i}}$ 均为 Hermitian 矩阵；反 Hermitian 矩阵（$\mathbf{A} = -\mathbf{A}^{\mathrm{H}}$）的特征值均为纯虚数。

### 分块矩阵、单元素矩阵与常见结构矩阵 {#sec-notes-ma-more-special}

- **分块矩阵与舒尔补**：设 $\mathbf{C}_1 = \mathbf{A}_{11} - \mathbf{A}_{12}\mathbf{A}_{22}^{-1}\mathbf{A}_{21}$、$\mathbf{C}_2 = \mathbf{A}_{22} - \mathbf{A}_{21}\mathbf{A}_{11}^{-1}\mathbf{A}_{12}$，则 $\det\begin{bmatrix} \mathbf{A}_{11} & \mathbf{A}_{12} \\ \mathbf{A}_{21} & \mathbf{A}_{22} \end{bmatrix} = \det\left(\mathbf{A}_{22}\right)\det\left(\mathbf{C}_1\right) = \det\left(\mathbf{A}_{11}\right)\det\left(\mathbf{C}_2\right)$，显式逆见 @ref(math-algebra::eq-ma-block-inv, text="分块矩阵显式求逆")。
- **单元素矩阵 $\mathbf{J}^{ij} = \mathbf{e}_i\mathbf{e}_j^{\mathrm{T}}$**：$\tr\left(\mathbf{A}\mathbf{J}^{ij}\right) = \left(\mathbf{A}^{\mathrm{T}}\right)_{ij}$，$\tr\left(\mathbf{A}\mathbf{J}^{ij}\mathbf{B}\right) = \left(\mathbf{A}^{\mathrm{T}}\mathbf{B}^{\mathrm{T}}\right)_{ij}$，$\tr\left(\mathbf{A}\mathbf{J}^{ji}\mathbf{B}\right) = \left(\mathbf{B}\mathbf{A}\right)_{ij}$，$\mathbf{x}^{\mathrm{T}}\mathbf{A}\mathbf{J}^{ij}\mathbf{B}\mathbf{x} = \left(\mathbf{A}^{\mathrm{T}}\mathbf{x}\mathbf{x}^{\mathrm{T}}\mathbf{B}^{\mathrm{T}}\right)_{ij}$。
- **幂等 / 二阶幂零 / 对合矩阵的仿射函数**：见 @ref(math-algebra::eq-ma-func-special, text="特殊矩阵闭式函数")；对幂等矩阵 $\mathbf{A}^2 = \mathbf{A}$，恒有 $\rank\left(\mathbf{A}\right) = \tr\left(\mathbf{A}\right)$ 且 $\mathbf{I} - \mathbf{A}$ 亦幂等。
- **正定矩阵与 Schur 乘积**：$\mathbf{A} \succ \mathbf{0} \iff \exists$ 可逆矩阵 $\mathbf{B}$ 使 $\mathbf{A} = \mathbf{B}\mathbf{B}^{\mathrm{T}}$；Hadamard 不等式 $\displaystyle \det\left(\mathbf{A}\right) \leq \prod_i A_{ii}$；两半正定矩阵的 Hadamard 积仍半正定（@ref(math-algebra::thm-ma-schur-prod, text="Schur 乘积定理")）。
- **DFT、循环、Toeplitz 与 Vandermonde 矩阵**：DFT 矩阵 $\left(\mathbf{W}_N\right)_{kn} = \mathrm{e}^{-\mathrm{i}2\pi kn/N}$ 满足 $\mathbf{W}_N^{-1} = \frac{1}{N}\mathbf{W}_N^*$，任意循环矩阵均可被 $\mathbf{W}_N$ 对角化；Toeplitz 矩阵乘法与求逆复杂度分别为 $O\left(n\log n\right)$ 与 $O\left(n^2\right)$；Vandermonde 矩阵行列式为 $\displaystyle \det\left(\mathbf{V}\right) = \prod_{i > j}\left(v_i - v_j\right)$。

## 矩阵函数、算子与范数速查 {#sec-notes-ma-funcs-ops}

- **解析矩阵函数**：$f\left(\mathbf{A}\mathbf{B}\right)\mathbf{A} = \mathbf{A}\,f\left(\mathbf{B}\mathbf{A}\right)$；相似不变性 $f\left(\mathbf{U}\mathbf{B}\mathbf{U}^{-1}\right) = \mathbf{U}\,f\left(\mathbf{B}\right)\mathbf{U}^{-1}$；矩阵指数满足 $\det\left(\mathrm{e}^{\mathbf{A}}\right) = \mathrm{e}^{\tr\left(\mathbf{A}\right)}$ 与 $\frac{\mathrm{d}}{\mathrm{d} t}\tr\left(\mathrm{e}^{t\mathbf{A}}\right) = \tr\left(\mathbf{A}\mathrm{e}^{t\mathbf{A}}\right)$（详见 @ref(math-algebra::sec-ma-matrix-functions, text="矩阵函数与矩阵指数")）。
- **Kronecker 积与 $\vecop$ 算子**：$\left(\mathbf{A} \otimes \mathbf{B}\right)\left(\mathbf{C} \otimes \mathbf{D}\right) = \mathbf{A}\mathbf{C} \otimes \mathbf{B}\mathbf{D}$，$\vecop\left(\mathbf{A}\mathbf{X}\mathbf{B}\right) = \left(\mathbf{B}^{\mathrm{T}} \otimes \mathbf{A}\right)\vecop\left(\mathbf{X}\right)$，$\tr\left(\mathbf{A}^{\mathrm{T}}\mathbf{B}\right) = \vecop\left(\mathbf{A}\right)^{\mathrm{T}}\vecop\left(\mathbf{B}\right)$，对 $n \times n$ 方阵 $\mathbf{A}$ 与 $m \times m$ 方阵 $\mathbf{B}$ 有 $\det\left(\mathbf{A} \otimes \mathbf{B}\right) = \det\left(\mathbf{A}\right)^m \det\left(\mathbf{B}\right)^n$，且 $\mathbf{a}^{\mathrm{T}}\mathbf{X}\mathbf{B}\mathbf{X}^{\mathrm{T}}\mathbf{c} = \vecop\left(\mathbf{X}\right)^{\mathrm{T}}\left(\mathbf{B}^{\mathrm{T}} \otimes \mathbf{c}\mathbf{a}^{\mathrm{T}}\right)\vecop\left(\mathbf{X}\right)$（原书式 (516) 指数误写作秩、式 (524) 漏写 $\mathbf{B}$ 的转置，此处均已修正）。
- **范数与秩不等式**：诱导 $p$-范数 $\left\| \mathbf{A} \right\|_p = \max_{\left\| \mathbf{x} \right\|_p = 1}\left\| \mathbf{A}\mathbf{x} \right\|_p$（原书式 (539) 误多出 $1/p$ 次幂）；六种矩阵范数的完整等价上界表见 @ref(math-algebra::tab-ma-norm-equiv-grid, text="六种常用矩阵范数等价上界表")；Sylvester 秩不等式为 $\rank\left(\mathbf{A}\right) + \rank\left(\mathbf{B}\right) - n \leq \rank\left(\mathbf{A}\mathbf{B}\right) \leq \min\left\{\rank\left(\mathbf{A}\right), \rank\left(\mathbf{B}\right)\right\}$。
- **线性变换下的 Dirac $\delta$ 积分**：方阵可逆时 $\displaystyle \int p\left(\mathbf{s}\right)\delta\left(\mathbf{x} - \mathbf{A}\mathbf{s}\right)\,\mathrm{d}\mathbf{s} = \frac{1}{\left\lvert \det\left(\mathbf{A}\right) \right\rvert}p\left(\mathbf{A}^{-1}\mathbf{x}\right)$（原书式 (547) 漏写行列式绝对值）；满列秩高瘦矩阵时，若 $\mathbf{x} = \mathbf{A}\mathbf{A}^{+}\mathbf{x}$ 则值为 $\frac{1}{\sqrt{\det\left(\mathbf{A}^{\mathrm{T}}\mathbf{A}\right)}}p\left(\mathbf{A}^{+}\mathbf{x}\right)$，否则为 $0$。

