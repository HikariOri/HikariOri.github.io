---
id: ch-la-calculus-opt
title: "矩阵微积分与优化理论"
---

# 矩阵微积分与优化理论

在 @ref(thm-la-ols) 中，我们从正交条件得到正规方程。这次沿任意方向微调输入，观察误差平方和的一阶变化，再从导数推出同一条等式 [@petersen-matrix-cookbook; @deisenroth-mml; @boyd-vandenberghe-convex]。

## 向量与矩阵微积分 {#sec-la-mat-calc}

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

### 矩阵梯度、迹技巧与核心矩阵微分

对标量值矩阵函数 $f \colon \RR^{m \times n} \to \RR$，其矩阵梯度 $\nabla_{\mathbf{X}} f \in \RR^{m \times n}$ 按分量定义为 $\left(\nabla_{\mathbf{X}} f\right)_{ij} = \frac{\partial f}{\partial X_{ij}}$。与逐分量求偏导的繁琐展开相比，利用弗罗贝尼乌斯内积 $\left\langle \mathbf{A}, \mathbf{B} \right\rangle_{\mathrm{F}} = \tr\left(\mathbf{A}^{\mathsf{T}} \mathbf{B}\right)$，将一阶全微分改写为标准内积形态，便能一步直接读出矩阵梯度：

$$
\begin{aligned}
\mathrm{d}f &= \sum_{i,j} \frac{\partial f}{\partial X_{ij}} \dif X_{ij} \\
  &= \tr\left(\left(\nabla_{\mathbf{X}} f\right)^{\mathsf{T}} \dif \mathbf{X}\right) \\
  &= \left\langle \nabla_{\mathbf{X}} f, \mathrm{d}\mathbf{X} \right\rangle_{\mathrm{F}}.
\end{aligned}
$$ {#eq-la-mat-grad-def}

配合迹的线性性与循环不变性（@ref(prop-la-trace-cyclic)），这套方法常被称为“迹技巧（Trace Trick）”。

::: example {#ex-la-trace-trick title="利用迹技巧求矩阵最小二乘梯度"}
设 $f\left(\mathbf{X}\right) = \left\lVert \mathbf{A}\mathbf{X} - \mathbf{B} \right\rVert_{\mathrm{F}}^2 = \tr\left(\left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)^{\mathsf{T}} \left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)\right)$。对两端取微分并利用 $\tr\left(\mathbf{M}^{\mathsf{T}}\right) = \tr\left(\mathbf{M}\right)$ 与循环不变性：

$$
\begin{aligned}
\mathrm{d}f &= \tr\left(\left(\mathrm{d}\mathbf{X}\right)^{\mathsf{T}} \mathbf{A}^{\mathsf{T}} \left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)\right) + \tr\left(\left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)^{\mathsf{T}} \mathbf{A} \dif \mathbf{X}\right) \\
           &= 2\tr\left(\left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)^{\mathsf{T}} \mathbf{A} \dif \mathbf{X}\right) = \tr\left(\left[2 \mathbf{A}^{\mathsf{T}} \left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)\right]^{\mathsf{T}} \dif \mathbf{X}\right).
\end{aligned}
$$ {numbered=false}

对照@ref(eq-la-mat-grad-def) 立即读出 $\nabla_{\mathbf{X}} f = 2 \mathbf{A}^{\mathsf{T}} \left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)$，整个推导无须任何分量指标。
:::

在多元高斯极大似然估计、信息几何与半正定优化中，最核心的矩阵微分公式涉及逆矩阵与对数行列式[@petersen-matrix-cookbook]。

::: proposition {#prop-la-logdet-diff title="逆矩阵与对数行列式的微分及梯度公式"}
设 $\mathbf{X} \in \RR^{n \times n}$ 为可逆方阵（对数行列式公式假设 $\det\left(\mathbf{X}\right) > 0$）。则有

$$
\mathrm{d}\left(\mathbf{X}^{-1}\right) = -\mathbf{X}^{-1}\left(\mathrm{d}\mathbf{X}\right) \mathbf{X}^{-1}, \qquad
      \mathrm{d}\log\det\left(\mathbf{X}\right) = \tr\left(\mathbf{X}^{-1}\dif \mathbf{X}\right), \qquad
      \nabla_{\mathbf{X}} \log\det\left(\mathbf{X}\right) = \mathbf{X}^{-\mathsf{T}}.
$$ {#eq-la-logdet-diff}
:::

::: proof
对恒等式 $\mathbf{X} \mathbf{X}^{-1} = \mathbf{I}_n$ 两端取全微分，应用乘积法则得 $\left(\mathrm{d}\mathbf{X}\right) \mathbf{X}^{-1} + \mathbf{X}\,\mathrm{d}\left(\mathbf{X}^{-1}\right) = \mathbf{0}$，移项并左乘 $\mathbf{X}^{-1}$ 立得 $\mathrm{d}\left(\mathbf{X}^{-1}\right) = -\mathbf{X}^{-1}\left(\mathrm{d}\mathbf{X}\right) \mathbf{X}^{-1}$。

对于对数行列式，先证明在单位矩阵处的一阶展开：对任意方阵 $\mathbf{E}$ 与微小实数 $\varepsilon$，由莱布尼茨展开@ref(eq-la-det) 可见，$\det\left(\mathbf{I}_n + \varepsilon \mathbf{E}\right)$ 中 $\varepsilon$ 的一次项仅来源于主对角线乘积 $\displaystyle \prod_{i=1}^n \left(1 + \varepsilon E_{ii}\right) = 1 + \varepsilon \sum_{i=1}^n E_{ii} + O\left(\varepsilon^2\right)$（任何非恒等置换至少选取两个非对角元，贡献 $O\left(\varepsilon^2\right)$），故

$$
\det\left(\mathbf{I}_n + \varepsilon \mathbf{E}\right) = 1 + \varepsilon \tr\left(\mathbf{E}\right) + O\left(\varepsilon^2\right).
$$ {numbered=false}

由此对可逆矩阵 $\mathbf{X}$ 及扰动 $\varepsilon \mathbf{H}$ 计算行列式：

$$
\begin{aligned}
\det\left(\mathbf{X} + \varepsilon \mathbf{H}\right) &= \det\left(\mathbf{X}\right)\det\left(\mathbf{I}_n + \varepsilon \mathbf{X}^{-1} \mathbf{H}\right) \\
  &= \det\left(\mathbf{X}\right)\left(1 + \varepsilon \tr\left(\mathbf{X}^{-1} \mathbf{H}\right) + O\left(\varepsilon^2\right)\right),
\end{aligned}
$$ {numbered=false}

即雅可比行列式微分公式 $\mathrm{d}\det\left(\mathbf{X}\right) = \det\left(\mathbf{X}\right)\tr\left(\mathbf{X}^{-1}\dif \mathbf{X}\right)$。再由复合微分法则得

$$
\mathrm{d}\log\det\left(\mathbf{X}\right) = \frac{\mathrm{d}\det\left(\mathbf{X}\right)}{\det\left(\mathbf{X}\right)} = \tr\left(\mathbf{X}^{-1}\dif \mathbf{X}\right) = \tr\left(\left(\mathbf{X}^{-\mathsf{T}}\right)^{\mathsf{T}} \dif \mathbf{X}\right).
$$ {numbered=false}

对照@ref(eq-la-mat-grad-def) 即读出 $\nabla_{\mathbf{X}} \log\det\left(\mathbf{X}\right) = \mathbf{X}^{-\mathsf{T}}$。
:::

其余高频使用的矩阵梯度与矩阵微分公式整理于 @ref(tab-la-matrix-calculus) 以便速查。

::: table {#tab-la-matrix-calculus caption="常用矩阵梯度与矩阵微分速查表（参考[@petersen-matrix-cookbook]，除 $\\mathbf{X}, \\mathbf{Y}$ 外均为常量）"}
| **标量函数 $f\left(\mathbf{X}\right)$** | **矩阵梯度 $\nabla_{\mathbf{X}} f$** | **矩阵表达式** | **微分 $\mathrm{d}$** |
| --- | --- | --- | --- |
| $\tr\left(\mathbf{X}\right)$ | $\mathbf{I}$ | $\mathbf{X} + \mathbf{Y}$ | $\mathrm{d}\mathbf{X} + \mathrm{d}\mathbf{Y}$ |
| $\tr\left(\mathbf{A}\mathbf{X}\right)$ | $\mathbf{A}^{\mathsf{T}}$ | $\mathbf{X}\mathbf{Y}$ | $\left(\mathrm{d}\mathbf{X}\right)\mathbf{Y} + \mathbf{X}\dif \mathbf{Y}$ |
| $\tr\left(\mathbf{A}^{\mathsf{T}} \mathbf{X}\right)$ | $\mathbf{A}$ | $\mathbf{X}^{\mathsf{T}}$ | $\left(\mathrm{d}\mathbf{X}\right)^{\mathsf{T}}$ |
| $\tr\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)$ | $\mathbf{A}^{\mathsf{T}} \mathbf{B}^{\mathsf{T}}$ | $\mathbf{X}^{-1}$ | $-\mathbf{X}^{-1}\left(\mathrm{d}\mathbf{X}\right)\mathbf{X}^{-1}$ |
| $\tr\left(\mathbf{X}^{\mathsf{T}} \mathbf{X}\right) = \left\lVert \mathbf{X} \right\rVert_{\mathrm{F}}^2$ | $2\mathbf{X}$ | $\tr\left(\mathbf{X}\right)$ | $\tr\left(\mathrm{d}\mathbf{X}\right)$ |
| $\tr\left(\mathbf{X}^2\right)$ | $2\mathbf{X}^{\mathsf{T}}$ | $\det\left(\mathbf{X}\right)$ | $\det\left(\mathbf{X}\right)\tr\left(\mathbf{X}^{-1}\dif \mathbf{X}\right)$ |
| $\tr\left(\mathbf{X}^{\mathsf{T}} \mathbf{A} \mathbf{X}\right)$ | $\left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)\mathbf{X}$ | $\log\det\left(\mathbf{X}\right)$ | $\tr\left(\mathbf{X}^{-1}\dif \mathbf{X}\right)$ |
| $\tr\left(\mathbf{X} \mathbf{A} \mathbf{X}^{\mathsf{T}}\right)$ | $\mathbf{X}\left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)$ | $\mathbf{X}^2$ | $\left(\mathrm{d}\mathbf{X}\right)\mathbf{X} + \mathbf{X}\dif \mathbf{X}$ |
| $\tr\left(\mathbf{X}^{\mathsf{T}} \mathbf{A} \mathbf{X} \mathbf{B}\right)$ | $\mathbf{A}\mathbf{X}\mathbf{B} + \mathbf{A}^{\mathsf{T}} \mathbf{X} \mathbf{B}^{\mathsf{T}}$ | $\mathbf{X}^k$（$k \in \NN^+$） | $\displaystyle \sum_{i=0}^{k-1} \mathbf{X}^i \left(\mathrm{d}\mathbf{X}\right) \mathbf{X}^{k-1-i}$ |
| $\left\lVert \mathbf{A}\mathbf{X} - \mathbf{B} \right\rVert_{\mathrm{F}}^2$ | $2\mathbf{A}^{\mathsf{T}}\left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)$ | $\det\left(\mathbf{X}\right)$（梯度） | $\adj\left(\mathbf{X}\right)^{\mathsf{T}} = \det\left(\mathbf{X}\right)\mathbf{X}^{-\mathsf{T}}$ |
| $\left\lVert \mathbf{X}\mathbf{A} - \mathbf{B} \right\rVert_{\mathrm{F}}^2$ | $2\left(\mathbf{X}\mathbf{A} - \mathbf{B}\right)\mathbf{A}^{\mathsf{T}}$ | $\log\det\left(\mathbf{X}\right)$（梯度） | $\mathbf{X}^{-\mathsf{T}}$ |
| $\tr\left(\mathbf{X}^{-1}\right)$ | $-\left(\mathbf{X}^{-2}\right)^{\mathsf{T}}$ | $\mathbf{A}\mathbf{X}\mathbf{B}$（向量化雅可比） | $\frac{\partial \vecop\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)}{\partial \vecop\left(\mathbf{X}\right)} = \mathbf{B}^{\mathsf{T}} \otimes \mathbf{A}$ |
:::

借助@ref(prop-la-vec-kron)，对矩阵线性映射 $\mathbf{Y} = \mathbf{A}\mathbf{X}\mathbf{B}$ 立得其向量化雅可比矩阵为 $\mathbf{B}^{\mathsf{T}} \otimes \mathbf{A}$。在实际的大规模科学计算与深度学习框架（如自动微分系统）中，由于参数维数高达数百万乃至数千亿，显式存储完整雅可比或海森矩阵是不可能的；现代自动微分转而沿着计算图传播三种无矩阵算子：

- 雅可比–向量积（JVP）：计算 $\mathbf{J}\mathbf{v}$，对应前向模式自动微分（Forward-Mode AD），一次遍历求得输入沿方向 $\mathbf{v}$ 的输出方向导数，适合输入维数远小于输出维数的映射；
- 向量–雅可比积（VJP）：计算 $\mathbf{v}^{\mathsf{T}} \mathbf{J}$（即 $\mathbf{J}^{\mathsf{T}} \mathbf{v}$），对应反向模式自动微分（Reverse-Mode AD，亦即反向传播），一次反向遍历即求得标量损失对全部参数的梯度，适合输出维数极小的机器学习训练；
- 海森–向量积（HVP）：通过一次前向与一次反向复合自动微分直接计算 $\mathbf{H}\mathbf{v} = \nabla\left(\left(\nabla f\right)^{\mathsf{T}} \mathbf{v}\right)$，以与单次梯度相仿的开销驱动共轭梯度牛顿法等大规模二阶优化。

## 线性代数视角下的优化理论 {#sec-la-optimization}

### 凸性、二阶极值判别与一二阶算法

在无约束光滑优化 $\min_{\mathbf{x} \in \RR^n} f\left(\mathbf{x}\right)$ 中，一阶必要条件要求极小点为驻点 $\nabla f\left(\mathbf{x}^*\right) = \mathbf{0}$。将二阶泰勒展开 @ref(eq-la-taylor2) 应用于驻点处，立见海森矩阵的定性主导了局部几何形态：若 $\mathbf{H}_f\left(\mathbf{x}^*\right) \succ \mathbf{0}$，则 $\mathbf{x}^*$ 为严格局部极小点；若 $\mathbf{H}_f\left(\mathbf{x}^*\right) \prec \mathbf{0}$，则为严格局部极大点；若 $\mathbf{H}_f\left(\mathbf{x}^*\right)$ 不定，则同时存在上升与下降方向，必为鞍点；若 $\mathbf{H}_f\left(\mathbf{x}^*\right)$ 半定但奇异，则二阶判别法失效，须考察更高阶展开。

在开凸集 $D \subseteq \RR^n$ 上，二阶连续可微函数 $f$ 为凸函数当且仅当海森矩阵处处半正定，即 $\forall \mathbf{x} \in D,\; \nabla^2 f\left(\mathbf{x}\right) \succeq \mathbf{0}$；若处处严格正定则 $f$ 严格凸[@boyd-vandenberghe-convex]。对于凸函数，任意局部极小点自动是全局极小点。以最核心的二次凸函数 $f\left(\mathbf{x}\right) = \frac{1}{2}\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} + \mathbf{b}^{\mathsf{T}} \mathbf{x} + c$（$\mathbf{A} = \mathbf{A}^{\mathsf{T}}$）为例，其梯度为 $\mathbf{A}\mathbf{x} + \mathbf{b}$，海森矩阵恒为 $\mathbf{A}$；当 $\mathbf{A} \succ \mathbf{0}$ 时存在唯一全局极小点 $\mathbf{x}^* = -\mathbf{A}^{-1}\mathbf{b}$。

梯度下降法（Gradient Descent）沿负梯度方向迭代更新：

$$
\mathbf{x}_{k+1} = \mathbf{x}_k - \alpha \nabla f\left(\mathbf{x}_k\right), \qquad \alpha > 0.
$$ {numbered=false}

将其作用于正定二次目标 $f\left(\mathbf{x}\right) = \frac{1}{2}\left(\mathbf{x} - \mathbf{x}^*\right)^{\mathsf{T}} \mathbf{A} \left(\mathbf{x} - \mathbf{x}^*\right)$（$\mathbf{A} \succ \mathbf{0}$，特征值 $\lambda_{\max} = \lambda_1 \geq \dots \geq \lambda_n = \lambda_{\min} > 0$），记误差 $\mathbf{e}_k = \mathbf{x}_k - \mathbf{x}^*$，则 $\mathbf{e}_{k+1} = \left(\mathbf{I} - \alpha \mathbf{A}\right)\mathbf{e}_k$。由谱@ref(thm-la-spectral)，迭代对任意初值收敛于 $\mathbf{x}^*$ 当且仅当 $\rho\left(\mathbf{I} - \alpha \mathbf{A}\right) = \max_i \left\lvert 1 - \alpha \lambda_i \right\rvert < 1$，解得步长充要条件为

$$
0 < \alpha < \frac{2}{\lambda_{\max}\left(\mathbf{A}\right)}.
$$ {#eq-la-gd-step}

::: example {#ex-la-step-boundary title="为什么步长上界不能取等号？"}
令 $f\left(x,y\right)=\left(x^2+4y^2\right)/2$。梯度为 $\left(x,4y\right)^{\mathsf T}$，更新后两个坐标分别乘以 $1-\alpha$ 和 $1-4\alpha$。步长取 $1/2$ 时，第二个因子等于 $-1$。从 $\left(0,1\right)$ 出发，只会在两个点之间往返。步长取 $1/4$ 时，第二个分量一步归零，第一个分量每步缩为原来的 $3/4$。
:::

进一步，使最坏方向收缩因子 $\max\left\{\left\lvert 1 - \alpha \lambda_{\min} \right\rvert, \left\lvert 1 - \alpha \lambda_{\max} \right\rvert\right\}$ 最小化的最优固定步长为 $\alpha^* = \frac{2}{\lambda_{\max} + \lambda_{\min}}$，对应最优收缩率为

$$
\rho_{\mathrm{opt}} = \frac{\lambda_{\max} - \lambda_{\min}}{\lambda_{\max} + \lambda_{\min}} = \frac{\kappa_2\left(\mathbf{A}\right) - 1}{\kappa_2\left(\mathbf{A}\right) + 1}.
$$ {numbered=false}

可见当海森矩阵高度病态（$\kappa_2\left(\mathbf{A}\right) \gg 1$）时，等值线呈极度狭长的椭球，梯度下降将沿窄谷剧烈“之字形”震荡、收敛极慢。

牛顿法（Newton's Method）利用二阶曲率信息校正下降方向：在当前点求解线性系统 $\mathbf{H}_f\left(\mathbf{x}_k\right)\Delta\mathbf{x}_k = -\nabla f\left(\mathbf{x}_k\right)$ 并更新 $\mathbf{x}_{k+1} = \mathbf{x}_k + \Delta\mathbf{x}_k$。对正定二次函数，牛顿法一步直达全局极小点；对一般强凸光滑函数，在极小点附近具有局部二次收敛速度。然而牛顿法每次迭代需计算并分解 $n \times n$ 海森矩阵，且在非凸区域海森不定会丧失下降保证，因此工程中衍生出一系列以不同线性代数近似为核心的现代优化算法，归纳于 @ref(tab-la-opt-algos)。

::: table {#tab-la-opt-algos caption="常见连续优化算法及其核心线性代数工具"}
| **优化算法** | **核心线性代数机制与特征** |
| --- | --- |
| 梯度下降（GD） | 仅依赖一阶梯度 $\nabla f$，单步 $O\left(n\right)$，收敛率受制于条件数 $\kappa\left(\mathbf{H}\right)$ |
| 牛顿法（Newton） | 求解海森系统 $\mathbf{H}_f \Delta\mathbf{x} = -\nabla f$，局部二次收敛 |
| 高斯–牛顿法（Gauss–Newton） | 针对非线性最小二乘，用半正定矩阵 $\mathbf{J}^{\mathsf{T}} \mathbf{J}$ 近似海森矩阵 |
| Levenberg–Marquardt | 引入阻尼项 $\left(\mathbf{J}^{\mathsf{T}} \mathbf{J} + \lambda \mathbf{I}\right)$，在梯度下降与高斯–牛顿间平滑插值 |
| 拟牛顿法（BFGS / L-BFGS） | 利用割线方程对海森逆作秩二正定更新（L-BFGS 仅存最近数对向量） |
| 非线性共轭梯度（NCG） | 构造近似共轭搜索方向，兼顾内存效率与加速收敛 |
| 信赖域法（Trust Region） | 在球域 $\left\lVert \Delta\mathbf{x} \right\rVert_2 \leq \Delta_k$ 内极小化局部二次模型，天然处理不定海森 |
| 二次规划 / 半正定规划（QP / SDP） | 在线性约束或勒夫纳锥约束 $\mathbf{X} \succeq \mathbf{0}$ 下极小化目标函数 |
:::

### 拉格朗日乘子与 KKT 最优性条件

对于包含等式与不等式约束的一般非线性规划问题

$$
\min_{\mathbf{x} \in \RR^n} f\left(\mathbf{x}\right)
  \qquad \text{s.t.} \qquad
  g_i\left(\mathbf{x}\right) \leq 0 \; \left(i = 1, \dots, m\right), \quad h_j\left(\mathbf{x}\right) = 0 \; \left(j = 1, \dots, p\right),
$$ {#eq-la-constrained-opt}

引入对偶乘子向量 $\boldsymbol{\lambda} \in \RR^m$ 与 $\boldsymbol{\nu} \in \RR^p$，构造拉格朗日函数

$$
\mathcal{L}\left(\mathbf{x}, \boldsymbol{\lambda}, \boldsymbol{\nu}\right) = f\left(\mathbf{x}\right) + \sum_{i=1}^m \lambda_i g_i\left(\mathbf{x}\right) + \sum_{j=1}^p \nu_j h_j\left(\mathbf{x}\right).
$$ {numbered=false}

当仅有等式约束时，在约束雅可比矩阵 $\mathbf{J}_{\mathbf{h}}\left(\mathbf{x}^*\right)$ 行满秩（线性无关约束资格 LICQ）下，目标函数梯度必须正交于约束流形的切空间，亦即落入约束梯度的张成空间内，从而存在乘子 $\boldsymbol{\nu}^*$ 使 $\nabla_{\mathbf{x}} f\left(\mathbf{x}^*\right) + \mathbf{J}_{\mathbf{h}}\left(\mathbf{x}^*\right)^{\mathsf{T}} \boldsymbol{\nu}^* = \mathbf{0}$。

存在不等式约束时，卡罗需–库恩–塔克（Karush–Kuhn–Tucker, KKT）条件将最优性完整刻画为四组条件：

1. 驻点条件（Stationarity）：$\nabla_{\mathbf{x}} \mathcal{L}\left(\mathbf{x}^*, \boldsymbol{\lambda}^*, \boldsymbol{\nu}^*\right) = \mathbf{0}$；
2. 原始可行性（Primal Feasibility）：$g_i\left(\mathbf{x}^*\right) \leq 0$（$i = 1, \dots, m$）且 $h_j\left(\mathbf{x}^*\right) = 0$（$j = 1, \dots, p$）；
3. 对偶可行性（Dual Feasibility）：$\lambda_i^* \geq 0$（$i = 1, \dots, m$）；
4. 互补松弛性（Complementary Slackness）：$\lambda_i^* g_i\left(\mathbf{x}^*\right) = 0$（$i = 1, \dots, m$）。

互补松弛性直观表达了约束的“开关机制”：若第 $i$ 个不等式约束严格非活跃（$g_i\left(\mathbf{x}^*\right) < 0$），则该约束未起阻挡作用，必有 $\lambda_i^* = 0$；仅当约束在边界处活跃（$g_i\left(\mathbf{x}^*\right) = 0$）时，才允许对应非负乘子提供法向支撑力。在适当约束资格（如凸问题中的 Slater 条件）下，KKT 条件是局部最优的必要条件；当目标函数 $f$ 与不等式约束 $g_i$ 均为凸函数且等式约束 $h_j$ 为仿射函数时，KKT 条件同时构成全局最优的充分必要条件[@boyd-vandenberghe-convex]。

::: exercise {#ex-la-gradient-check title="零梯度一定意味着误差为零吗？"}
取 @ref(ex-la-running-ls) 的数据，验证输入 $\left(1,1\right)^{\mathsf T}$ 处的最小二乘目标梯度为零，求目标值。沿用本章的二分之一系数。
:::

::: solution {fold="closed"}
拟合值为 $\left(3,6\right)^{\mathsf T}$，减去读数得 $\left(2,-1\right)^{\mathsf T}$。它与矩阵两列都正交，梯度为零。目标值为 $5/2$，仍有无法消除的误差。
:::
