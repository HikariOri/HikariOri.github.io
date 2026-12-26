---
id: ch-la-calculus-opt
title: "从方向导数到雅可比矩阵"
---

# 从方向导数到雅可比矩阵

在 @ref(thm-la-ols) 中，我们从正交条件得到正规方程。这次沿任意方向微调输入，观察误差平方和的一阶变化，再从导数推出同一条等式 [@petersen-matrix-cookbook; @deisenroth-mml; @boyd-vandenberghe-convex]。

## 用方向导数读出梯度 {#sec-la-mat-calc}

### 梯度、雅可比矩阵与海森矩阵

依据输入与输出对象的阶数不同，多维函数的导数自然呈现为标量、向量、矩阵乃至高阶张量，具体分类如 @ref(tab-la-deriv-types) 所示。

::: table {#tab-la-deriv-types caption="标量、向量与矩阵函数的导数类型总览"}
| **函数类型** | **输入** | **输出** | **一阶导数形态** |
| --- | --- | --- | --- |
| $f \colon \RR \to \RR$ | 标量 | 标量 | 标量导数 $f'\left(x\right)$ |
| $f \colon \RR^n \to \RR$ | 向量 | 标量 | 梯度列向量 $\nabla_{\mathbf{x}} f \in \RR^n$ |
| $\mathbf{f} \colon \RR \to \RR^m$ | 标量 | 向量 | 切向量 $\frac{\mathrm{d} \mathbf{f}}{\mathrm{d} t} \in \RR^m$ |
| $\mathbf{f} \colon \RR^n \to \RR^m$ | 向量 | 向量 | 雅可比矩阵 $\mathbf{J}_{\mathbf{f}} \in \RR^{m \times n}$ |
| $f \colon \RR^{m \times n} \to \RR$ | 矩阵 | 标量 | 梯度矩阵 $\nabla_{\mathbf{X}} f \in \RR^{m \times n}$ |
| $F \colon \RR^n \to \RR^{m \times p}$ | 向量 | 矩阵 | 三阶导数张量 |
| $F \colon \RR^{m \times n} \to \RR^{p \times q}$ | 矩阵 | 矩阵 | 四阶导数张量（或向量化后的 $\left(pq\right) \times \left(mn\right)$ 雅可比阵） |
:::

对可微标量场 $f \colon \RR^n \to \RR$，梯度（Gradient）定义为由全部一阶偏导排成的列向量：

$$
\nabla_{\mathbf{x}} f\left(\mathbf{x}\right) = \begin{bmatrix} \frac{\partial f}{\partial x_1} \\ \vdots \\ \frac{\partial f}{\partial x_n} \end{bmatrix} \in \RR^n.
$$ {numbered=false}

在标准欧氏内积下，一阶全微分为 $\mathrm{d}f = \left(\nabla_{\mathbf{x}} f\right)^{\mathsf{T}} \dif \mathbf{x}$；由柯西–施瓦茨不等式可知，非零梯度垂直于函数等值面，并指向局部增长速率最快的方向。

对可微向量值映射 $\mathbf{f} \colon \RR^n \to \RR^m$，雅可比矩阵（Jacobian Matrix）汇集了全部偏导数：

$$
\mathbf{J}_{\mathbf{f}}\left(\mathbf{x}\right) = \begin{bmatrix}
    \frac{\partial f_1}{\partial x_1} & \cdots & \frac{\partial f_1}{\partial x_n} \\
    \vdots & \ddots & \vdots \\
    \frac{\partial f_m}{\partial x_1} & \cdots & \frac{\partial f_m}{\partial x_n}
  \end{bmatrix} \in \RR^{m \times n},
$$ {numbered=false}

它给出了非线性映射在 $\mathbf{x}$ 附近的最佳局部线性近似：$\mathbf{f}\left(\mathbf{x} + \Delta\mathbf{x}\right) = \mathbf{f}\left(\mathbf{x}\right) + \mathbf{J}_{\mathbf{f}}\left(\mathbf{x}\right)\Delta\mathbf{x} + o\left(\left\lVert \Delta\mathbf{x} \right\rVert_2\right)$。当 $m = n$ 时，雅可比行列式 $\det\left(\mathbf{J}_{\mathbf{f}}\right)$ 刻画局部有向体积伸缩倍率，对应多元微积分换元因子 $\mathrm{d}\mathbf{y} = \left\lvert \det\left(\mathbf{J}_{\mathbf{f}}\right) \right\rvert \dif \mathbf{x}$，这正是概率密度变量变换与归一化流（Normalizing Flow）的核心公式。

对二阶可微标量函数 $f \colon \RR^n \to \RR$，其二阶偏导数构成海森矩阵（Hessian Matrix）$\mathbf{H}_f\left(\mathbf{x}\right) = \nabla^2 f\left(\mathbf{x}\right) \in \RR^{n \times n}$，分量为 $\left(\mathbf{H}_f\right)_{ij} = \frac{\partial^2 f}{\partial x_i \partial x_j}$。当二阶偏导连续时，由施瓦茨混合偏导对称定理，$\mathbf{H}_f$ 必为实对称矩阵，从而可通过二阶泰勒展开刻画函数的局部曲率：

$$
f\left(\mathbf{x} + \Delta\mathbf{x}\right) = f\left(\mathbf{x}\right) + \nabla f\left(\mathbf{x}\right)^{\mathsf{T}} \Delta\mathbf{x} + \frac{1}{2}\Delta\mathbf{x}^{\mathsf{T}} \mathbf{H}_f\left(\mathbf{x}\right) \Delta\mathbf{x} + o\left(\left\lVert \Delta\mathbf{x} \right\rVert_2^2\right).
$$ {#eq-la-taylor2}

::: example {#ex-la-gradient-ols title="从误差的一阶变化读出梯度"}
取 $f\left(\mathbf x\right)=\frac12\left\|\mathbf A\mathbf x-\mathbf b\right\|_2^2$，令 $\mathbf r=\mathbf A\mathbf x-\mathbf b$。沿任意方向 $\mathbf h$ 移动 $t$ 步，展开平方得到

$$
\begin{aligned}
f\left(\mathbf x+t\mathbf h\right)-f\left(\mathbf x\right)
&=t\mathbf r^{\mathsf T}\mathbf A\mathbf h\\
&\quad+\frac{t^2}{2}\left\|\mathbf A\mathbf h\right\|_2^2.
\end{aligned}
$$ {numbered=false}

一次项中与 $\mathbf h$ 做点积的向量是 $\mathbf A^{\mathsf T}\mathbf r$。令梯度为零，便得到 @ref(eq-la-ols)。此时二次项非负，故是全局最小点。若 $\mathbf h$ 位于核中，沿它移动任意距离都不会改变目标值。
:::

### Fréchet 导数、链式法则与常用向量求导

在一般赋范矩阵空间上，导数最统一且无歧义的定义是 Fréchet 导数：若存在有界线性算子 $DF\left(\mathbf{X}\right)$ 使得对任意微小扰动 $\mathbf{E}$ 满足

$$
F\left(\mathbf{X} + \mathbf{E}\right) = F\left(\mathbf{X}\right) + DF\left(\mathbf{X}\right)\left[\mathbf{E}\right] + o\left(\left\lVert \mathbf{E} \right\rVert\right),
$$ {numbered=false}

则称 $DF\left(\mathbf{X}\right)$ 为 $F$ 在 $\mathbf{X}$ 处的 Fréchet 导数，对应全微分记作 $\mathrm{d}F = DF\left(\mathbf{X}\right)\left[\mathrm{d}\mathbf{X}\right]$。例如，对矩阵平方映射 $F\left(\mathbf{X}\right) = \mathbf{X}^2$，展开 $\left(\mathbf{X} + \mathbf{E}\right)^2 = \mathbf{X}^2 + \mathbf{X}\mathbf{E} + \mathbf{E}\mathbf{X} + \mathbf{E}^2$，立得 $DF\left(\mathbf{X}\right)\left[\mathbf{E}\right] = \mathbf{X}\mathbf{E} + \mathbf{E}\mathbf{X}$；由于矩阵乘法一般不交换，绝不可误写作 $2\mathbf{X}\mathbf{E}$。

对于复合映射 $\mathbf{y} = \mathbf{f}\left(\mathbf{x}\right)$ 与 $\mathbf{z} = \mathbf{g}\left(\mathbf{y}\right)$，链式法则直接对应雅可比矩阵的乘积 $\mathbf{J}_{\mathbf{z}, \mathbf{x}} = \mathbf{J}_{\mathbf{z}, \mathbf{y}} \mathbf{J}_{\mathbf{y}, \mathbf{x}}$。特别地，当最终输出为标量损失 $L\left(\mathbf{y}\right)$ 时，利用 $\mathrm{d}L = \left(\nabla_{\mathbf{y}} L\right)^{\mathsf{T}} \dif \mathbf{y} = \left(\nabla_{\mathbf{y}} L\right)^{\mathsf{T}} \mathbf{J}_{\mathbf{y}, \mathbf{x}} \dif \mathbf{x} = \left(\mathbf{J}_{\mathbf{y}, \mathbf{x}}^{\mathsf{T}} \nabla_{\mathbf{y}} L\right)^{\mathsf{T}} \dif \mathbf{x}$，即得深度学习反向传播的核心递推式：

$$
\nabla_{\mathbf{x}} L = \mathbf{J}_{\mathbf{y}, \mathbf{x}}^{\mathsf{T}} \nabla_{\mathbf{y}} L.
$$ {#eq-la-backprop}

常见向量函数的梯度与雅可比矩阵归纳于 @ref(tab-la-vector-calculus)（其中 $\mathbf{A}, \mathbf{a}, \mathbf{b}$ 均为与 $\mathbf{x}$ 无关的常量）。此外，对非零向量的单位化映射 $\mathbf{y} = \mathbf{x} / \left\lVert \mathbf{x} \right\rVert_2$，直接求微分可得其雅可比矩阵为

$$
\mathbf{J}_{\mathbf{y}}\left(\mathbf{x}\right) = \frac{1}{\left\lVert \mathbf{x} \right\rVert_2} \mathbf{I} - \frac{\mathbf{x}\mathbf{x}^{\mathsf{T}}}{\left\lVert \mathbf{x} \right\rVert_2^3}
  = \frac{1}{\left\lVert \mathbf{x} \right\rVert_2}\left(\mathbf{I} - \mathbf{y}\mathbf{y}^{\mathsf{T}}\right),
$$ {numbered=false}

其几何含义恰是将微小扰动正交投影到垂直于 $\mathbf{y}$ 的单位球切平面上并按半径倒数缩放。

::: table {#tab-la-vector-calculus caption="常用向量函数的梯度与雅可比矩阵（列向量与分子布局约定）"}
| **函数表达式** | **梯度 $\nabla_{\mathbf{x}} f$ 或雅可比矩阵 $\mathbf{J}$** |
| --- | --- |
| $\mathbf{a}^{\mathsf{T}} \mathbf{x}$ | $\mathbf{a}$ |
| $\mathbf{A}\mathbf{x} + \mathbf{b}$ | $\mathbf{J} = \mathbf{A}$ |
| $\mathbf{x}^{\mathsf{T}} \mathbf{x}$ | $2\mathbf{x}$ |
| $\left\lVert \mathbf{x} \right\rVert_2$（$\mathbf{x} \neq \mathbf{0}$） | $\mathbf{x} / \left\lVert \mathbf{x} \right\rVert_2$ |
| $\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x}$（一般方阵 $\mathbf{A}$） | $\left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)\mathbf{x}$ |
| $\frac{1}{2}\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x}$（$\mathbf{A} = \mathbf{A}^{\mathsf{T}}$） | $\mathbf{A}\mathbf{x}$ |
| $\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2$ | $2 \mathbf{A}^{\mathsf{T}} \left(\mathbf{A}\mathbf{x} - \mathbf{b}\right)$ |
| $\frac{1}{2}\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2$ | $\mathbf{A}^{\mathsf{T}} \left(\mathbf{A}\mathbf{x} - \mathbf{b}\right)$ |
:::

::: exercise {#ex-la-gradient-check title="零梯度一定意味着误差为零吗？"}
取 @ref(ex-la-running-ls) 的数据，验证输入 $\left(1,1\right)^{\mathsf T}$ 处的最小二乘目标梯度为零，求目标值。沿用本章的二分之一系数。
:::

::: solution {fold="closed"}
拟合值为 $\left(3,6\right)^{\mathsf T}$，减去读数得 $\left(2,-1\right)^{\mathsf T}$。它与矩阵两列都正交，梯度为零。目标值为 $5/2$，仍有无法消除的误差。
:::

优化算法还需要判断方向和步长。正定二次目标的步长上界见 @ref(math-optimization::ex-la-step-boundary)，带不等式约束时见 @ref(math-optimization::ch-opt-duality, text="对偶与 KKT 条件")。
