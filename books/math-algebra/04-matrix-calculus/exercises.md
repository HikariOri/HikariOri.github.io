---
id: ch-mc-exercises
title: "矩阵微积分习题与解答"
---

# 矩阵微积分习题与解答

## 向量求导与矩阵梯度

::: exercise {#ex-la-97 title="梯度与海森矩阵"}
已知 $f\left(x, y\right) = x^2 + 3xy + 2y^2 - 4x$，求梯度与海森矩阵，计算它们在 $\left(1, 2\right)$ 处的值，并判断函数是否为凸函数。
:::

::: solution {fold="closed"}
梯度 $\nabla f = \left(2x + 3y - 4,\; 3x + 4y\right)^{\mathsf{T}}$，在 $\left(1, 2\right)$ 处为 $\left(4, 11\right)^{\mathsf{T}}$；海森矩阵为

$$
\mathbf{H} = \begin{bmatrix} 2 & 3 \\ 3 & 4 \end{bmatrix},
$$ {numbered=false}

因 $\det\left(\mathbf{H}\right) = -1 < 0$，海森矩阵不定，故函数非凸。
:::

::: exercise {#ex-la-98 title="雅可比矩阵"}
已知 $\mathbf{f}\left(x, y\right) = \left(xy,\; x^2 + y^2,\; \mathrm{e}^x\right)^{\mathsf{T}}$，求雅可比矩阵及 $\mathbf{J}_{\mathbf{f}}\left(0, 2\right)$，说明该雅可比矩阵的形状与几何含义。
:::

::: solution {fold="closed"}
雅可比矩阵及其在 $\left(0, 2\right)$ 处的值（形状 $3 \times 2$）为

$$
\mathbf{J}_{\mathbf{f}}\left(x, y\right) = \begin{bmatrix} y & x \\ 2x & 2y \\ \mathrm{e}^x & 0 \end{bmatrix}, \qquad
  \mathbf{J}_{\mathbf{f}}\left(0, 2\right) = \begin{bmatrix} 2 & 0 \\ 0 & 4 \\ 1 & 0 \end{bmatrix},
$$ {numbered=false}

将二维输入空间的微小扰动线性映射到三维输出空间。
:::

::: exercise {#ex-la-99 title="链式法则与反向传播"}
设 $\mathbf{z} = \mathbf{W}\mathbf{x} + \mathbf{b}$，$L = \frac{1}{2}\left\lVert \mathbf{z} - \mathbf{y} \right\rVert_2^2$，其中 $\mathbf{W} \in \RR^{m \times n}$，$\mathbf{x} \in \RR^n$，$\mathbf{b}, \mathbf{y} \in \RR^m$。分别推导 $\frac{\partial L}{\partial \mathbf{z}}$、$\frac{\partial L}{\partial \mathbf{W}}$、$\frac{\partial L}{\partial \mathbf{b}}$、$\frac{\partial L}{\partial \mathbf{x}}$，并核对每个梯度的形状。
:::

::: solution {fold="closed"}
记残差 $\mathbf{r} = \mathbf{W}\mathbf{x} + \mathbf{b} - \mathbf{y} \in \RR^m$，则 $\nabla_{\mathbf{z}} L = \mathbf{r} \in \RR^m$，$\nabla_{\mathbf{W}} L = \mathbf{r}\mathbf{x}^{\mathsf{T}} \in \RR^{m \times n}$，$\nabla_{\mathbf{b}} L = \mathbf{r} \in \RR^m$，$\nabla_{\mathbf{x}} L = \mathbf{W}^{\mathsf{T}} \mathbf{r} \in \RR^n$。
:::

::: exercise {#ex-la-100 title="二次型求导"}
对一般实方阵 $\mathbf{A}$，证明 $\nabla_{\mathbf{x}} \left(\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x}\right) = \left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)\mathbf{x}$，求其海森矩阵，并说明当 $\mathbf{A}$ 对称时公式如何简化。
:::

::: solution {fold="closed"}
取微分 $\mathrm{d}f = \left(\mathrm{d}\mathbf{x}\right)^{\mathsf{T}} \mathbf{A} \mathbf{x} + \mathbf{x}^{\mathsf{T}} \mathbf{A} \dif \mathbf{x} = \left(\left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)\mathbf{x}\right)^{\mathsf{T}} \dif \mathbf{x}$，得 $\nabla f = \left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)\mathbf{x}$ 与 $\mathbf{H} = \mathbf{A} + \mathbf{A}^{\mathsf{T}}$；若 $\mathbf{A}$ 对称则简化为 $2\mathbf{A}\mathbf{x}$ 与 $2\mathbf{A}$。
:::

::: exercise {#ex-la-101 title="迹技巧求矩阵梯度"}
设 $f\left(\mathbf{X}\right) = \tr\left(\mathbf{X}^{\mathsf{T}} \mathbf{A} \mathbf{X} \mathbf{B}\right)$（$\mathbf{A}, \mathbf{B}$ 为维度兼容的常量方阵），利用矩阵微分与迹的循环不变性推导 $\nabla_{\mathbf{X}} f$；当 $\mathbf{A}, \mathbf{B}$ 均对称时进一步化简。
:::

::: solution {fold="closed"}
由 $\mathrm{d}f = \tr\left(\left(\mathrm{d}\mathbf{X}\right)^{\mathsf{T}} \mathbf{A} \mathbf{X} \mathbf{B} + \mathbf{X}^{\mathsf{T}} \mathbf{A} \left(\mathrm{d}\mathbf{X}\right) \mathbf{B}\right) = \tr\left(\left(\mathbf{A}\mathbf{X}\mathbf{B} + \mathbf{A}^{\mathsf{T}} \mathbf{X} \mathbf{B}^{\mathsf{T}}\right)^{\mathsf{T}} \dif \mathbf{X}\right)$ 得 $\nabla_{\mathbf{X}} f = \mathbf{A}\mathbf{X}\mathbf{B} + \mathbf{A}^{\mathsf{T}} \mathbf{X} \mathbf{B}^{\mathsf{T}}$；若 $\mathbf{A}, \mathbf{B}$ 均对称则简化为 $2\mathbf{A}\mathbf{X}\mathbf{B}$。
:::

::: exercise {#ex-la-102 title="逆矩阵与对数行列式微分"}
证明 $\mathrm{d}\left(\mathbf{X}^{-1}\right) = -\mathbf{X}^{-1}\left(\mathrm{d}\mathbf{X}\right) \mathbf{X}^{-1}$ 与 $\mathrm{d}\log\det\left(\mathbf{X}\right) = \tr\left(\mathbf{X}^{-1}\dif \mathbf{X}\right)$。对 $\mathbf{X} = \diag\left(2, 3\right)$ 与

$$
\mathbf{E} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix},
$$ {numbered=false}

  求上述两个函数沿方向 $\mathbf{E}$ 的方向导数。
:::

::: solution {fold="closed"}
理论证明见@ref(prop-la-logdet-diff)。代入数值计算得 $D\log\det\left(\mathbf{X}\right)\left[\mathbf{E}\right] = \tr\left(\mathbf{X}^{-1} \mathbf{E}\right) = \frac{1}{2} + \frac{4}{3} = \frac{11}{6}$，以及

$$
D\left(\mathbf{X}^{-1}\right)\left[\mathbf{E}\right] = -\mathbf{X}^{-1} \mathbf{E} \mathbf{X}^{-1} = \begin{bmatrix} -\frac{1}{4} & -\frac{1}{3} \\ -\frac{1}{2} & -\frac{4}{9} \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-la-103 title="Fréchet 导数与克罗内克积雅可比"}
给定 $F\left(\mathbf{X}\right) = \mathbf{X}^3$，求 $DF\left(\mathbf{X}\right)\left[\mathbf{E}\right]$；再对 $G\left(\mathbf{X}\right) = \mathbf{X}^2$ 求 Fréchet 导数，并用克罗内克积写出 $\frac{\partial \vecop\left(G\left(\mathbf{X}\right)\right)}{\partial \vecop\left(\mathbf{X}\right)}$。解释为何一般不能把 $D\left(\mathbf{X}^3\right)\left[\mathbf{E}\right]$ 写作 $3\mathbf{X}^2 \mathbf{E}$。
:::

::: solution {fold="closed"}
$DF\left(\mathbf{X}\right)\left[\mathbf{E}\right] = \mathbf{E} \mathbf{X}^2 + \mathbf{X} \mathbf{E} \mathbf{X} + \mathbf{X}^2 \mathbf{E}$；$DG\left(\mathbf{X}\right)\left[\mathbf{E}\right] = \mathbf{E}\mathbf{X} + \mathbf{X}\mathbf{E}$，向量化雅可比矩阵为 $\mathbf{J}_G = \mathbf{X}^{\mathsf{T}} \otimes \mathbf{I} + \mathbf{I} \otimes \mathbf{X}$。由于矩阵乘法一般不可交换，各项无法合并为 $3\mathbf{X}^2 \mathbf{E}$。
:::

::: exercise {#ex-la-104 title="JVP、VJP 与 HVP"}
设 $\mathbf{f}\left(x, y\right) = \left(x^2 + y,\; xy\right)^{\mathsf{T}}$，在点 $\left(1, 2\right)$ 处求雅可比矩阵。给定 $\mathbf{v} = \left(1, -1\right)^{\mathsf{T}}$，$\mathbf{w} = \left(2, 3\right)^{\mathsf{T}}$，分别求 $\mathbf{J}\mathbf{v}$ 与 $\mathbf{w}^{\mathsf{T}} \mathbf{J}$。再对 $L\left(x, y\right) = x^2 + xy + y^2$ 计算海森–向量积 $\left(\nabla^2 L\right)\mathbf{v}$。
:::

::: solution {fold="closed"}
在 $\left(1, 2\right)$ 处雅可比矩阵为

$$
\mathbf{J} = \begin{bmatrix} 2 & 1 \\ 2 & 1 \end{bmatrix},
$$ {numbered=false}

故 $\mathbf{J}\mathbf{v} = \left(1, 1\right)^{\mathsf{T}}$，$\mathbf{w}^{\mathsf{T}} \mathbf{J} = \left(10, 5\right)$；对 $L$ 有 $\mathbf{H} = \left[\begin{smallmatrix} 2 & 1 \\ 1 & 2 \end{smallmatrix}\right]$，故 $\mathbf{H}\mathbf{v} = \left(1, -1\right)^{\mathsf{T}}$。
:::

## 从迹到谱的微分

::: exercise {#ex-ma-81 title="基础矩阵梯度"}
假设所有矩阵维数相容且 $\mathbf{A}, \mathbf{B}$ 为常数矩阵，利用微分法与迹技巧分别计算下列函数对 $\mathbf{X}$ 的梯度：

$$
\begin{aligned}
f_1\left(\mathbf{X}\right) &= \tr\left(\mathbf{A}\mathbf{X}\right), \\
f_2\left(\mathbf{X}\right) &= \tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{X}\right), \\
f_3\left(\mathbf{X}\right) &= \left\lVert \mathbf{X} - \mathbf{A} \right\rVert_{\mathrm{F}}^2, \\
f_4\left(\mathbf{X}\right) &= \tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{X}\right), \\
f_5\left(\mathbf{X}\right) &= \tr\left(\mathbf{A}\mathbf{X}^{\mathsf{T}}\mathbf{B}\mathbf{X}\right).
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
由微分法与迹循环性得：$\nabla_{\mathbf{X}} f_1 = \mathbf{A}^{\mathsf{T}}$，$\nabla_{\mathbf{X}} f_2 = 2\mathbf{X}$，$\nabla_{\mathbf{X}} f_3 = 2\left(\mathbf{X} - \mathbf{A}\right)$，$\nabla_{\mathbf{X}} f_4 = \left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)\mathbf{X}$，$\nabla_{\mathbf{X}} f_5 = \mathbf{B}\mathbf{X}\mathbf{A} + \mathbf{B}^{\mathsf{T}}\mathbf{X}\mathbf{A}^{\mathsf{T}}$。
:::

::: exercise {#ex-ma-82 title="二次型梯度与 Hessian"}
设 $f\left(\mathbf{x}\right) = \frac{1}{2}\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x} - \mathbf{b}^{\mathsf{T}}\mathbf{x} + c$，其中

$$
\mathbf{A} = \begin{bmatrix} 4 & 2 \\ 2 & 3 \end{bmatrix}, \qquad
    \mathbf{b} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}.
$$ {numbered=false}

1. 求梯度；
2. 求 Hessian 矩阵；
3. 判断函数凸性；
4. 求全局极小值点；
5. 令 $c = 0$，求最小值。
:::

::: solution {fold="closed"}
$\nabla f\left(\mathbf{x}\right) = \mathbf{A}\mathbf{x} - \mathbf{b}$，$\nabla^2 f\left(\mathbf{x}\right) = \mathbf{A} \succ \mathbf{0}$，故函数严格凸；全局极小值点为 $\mathbf{x}^* = \mathbf{A}^{-1}\mathbf{b} = \left(-\frac{1}{8}, \frac{3}{4}\right)^{\mathsf{T}}$，$c = 0$ 时最小值为 $-\frac{11}{16}$。
:::

::: exercise {#ex-ma-83 title="双侧矩阵最小二乘"}
考虑 $f\left(\mathbf{X}\right) = \frac{1}{2}\left\lVert \mathbf{A}\mathbf{X}\mathbf{B} - \mathbf{C} \right\rVert_{\mathrm{F}}^2$。

1. 使用微分法推导梯度；
2. 求驻点满足的矩阵方程；
3. 推导 Hessian 作为矩阵线性算子的表达式；
4. 使用 Kronecker 积写出向量化 Hessian；
5. 当 $\mathbf{A}$ 满列秩、$\mathbf{B}$ 满行秩时，证明该优化问题具有唯一极小值点。
:::

::: solution {fold="closed"}
记残差 $\mathbf{R} = \mathbf{A}\mathbf{X}\mathbf{B} - \mathbf{C}$，由 $\mathrm{d}f = \tr\left(\mathbf{R}^{\mathsf{T}}\mathbf{A}\left(\mathrm{d}\mathbf{X}\right)\mathbf{B}\right)$ 得梯度 $\nabla_{\mathbf{X}} f = \mathbf{A}^{\mathsf{T}}\mathbf{R}\mathbf{B}^{\mathsf{T}}$，驻点方程为 $\mathbf{A}^{\mathsf{T}}\mathbf{A}\mathbf{X}\mathbf{B}\mathbf{B}^{\mathsf{T}} = \mathbf{A}^{\mathsf{T}}\mathbf{C}\mathbf{B}^{\mathsf{T}}$；Hessian 线性算子为 $\mathcal{H}\left[\mathbf{E}\right] = \mathbf{A}^{\mathsf{T}}\mathbf{A}\mathbf{E}\mathbf{B}\mathbf{B}^{\mathsf{T}}$，向量化 Hessian 为 $\left(\mathbf{B}\mathbf{B}^{\mathsf{T}}\right) \otimes \left(\mathbf{A}^{\mathsf{T}}\mathbf{A}\right)$。当 $\mathbf{A}$ 满列秩且 $\mathbf{B}$ 满行秩时两因子均正定，其 Kronecker 积正定，故极小值点唯一。
:::

::: exercise {#ex-ma-84 title="逆矩阵与行列式求导"}
设

$$
\mathbf{A}\left(t\right) = \begin{bmatrix} t + 2 & 1 \\ 1 & t + 3 \end{bmatrix}, \qquad t > 0.
$$ {numbered=false}

  分别用直接计算与矩阵微分公式两种方法计算：

$$
\frac{\mathrm{d} }{\mathrm{d} t}\mathbf{A}^{-1}\left(t\right), \qquad
    \frac{\mathrm{d} }{\mathrm{d} t}\det\left(\mathbf{A}\left(t\right)\right), \qquad
    \frac{\mathrm{d} }{\mathrm{d} t}\log\det\left(\mathbf{A}\left(t\right)\right), \qquad
    \frac{\mathrm{d}^{2} }{\mathrm{d} t^{2}}\log\det\left(\mathbf{A}\left(t\right)\right).
$$ {numbered=false}
:::

::: solution {fold="closed"}
$\det\left(\mathbf{A}\left(t\right)\right) = t^2 + 5t + 5$；因 $\mathbf{A}'\left(t\right) = \mathbf{I}_2$，有 $\frac{\mathrm{d} }{\mathrm{d} t}\mathbf{A}^{-1}\left(t\right) = -\mathbf{A}^{-2}\left(t\right)$，$\frac{\mathrm{d} }{\mathrm{d} t}\det\left(\mathbf{A}\left(t\right)\right) = 2t + 5$，$\frac{\mathrm{d} }{\mathrm{d} t}\log\det\left(\mathbf{A}\left(t\right)\right) = \tr\left(\mathbf{A}^{-1}\left(t\right)\right) = \frac{2t + 5}{t^2 + 5t + 5}$，$\frac{\mathrm{d}^{2} }{\mathrm{d} t^{2}}\log\det\left(\mathbf{A}\left(t\right)\right) = -\tr\left(\mathbf{A}^{-2}\left(t\right)\right) = -\frac{2t^2 + 10t + 15}{\left(t^2 + 5t + 5\right)^2}$。
:::

::: exercise {#ex-ma-85 title="对数行列式障碍函数"}
设 $\mathbf{X} \succ \mathbf{0}$，定义 $f\left(\mathbf{X}\right) = -\log\det\left(\mathbf{X}\right)$。

1. 求梯度；
2. 求梯度的方向导数；
3. 证明二阶方向导数为 $D^2 f\left(\mathbf{X}\right)\left[\mathbf{H}, \mathbf{H}\right] = \tr\left(\mathbf{X}^{-1}\mathbf{H}\mathbf{X}^{-1}\mathbf{H}\right)$；
4. 当 $\mathbf{H} \neq \mathbf{0}$ 为实对称矩阵时，证明该量严格为正；
5. 解释该函数为何可用作半正定规划的障碍函数（Barrier Function）。
:::

::: solution {fold="closed"}
在对称正定矩阵锥上，$\nabla_{\mathbf{X}} f = -\mathbf{X}^{-1}$；梯度方向导数为 $\mathbf{X}^{-1}\mathbf{H}\mathbf{X}^{-1}$；二阶方向导数为 $D^2 f\left(\mathbf{X}\right)\left[\mathbf{H}, \mathbf{H}\right] = \tr\left(\mathbf{X}^{-1}\mathbf{H}\mathbf{X}^{-1}\mathbf{H}\right) = \left\lVert \mathbf{X}^{-1/2}\mathbf{H}\mathbf{X}^{-1/2} \right\rVert_{\mathrm{F}}^2 > 0$（$\mathbf{H} \neq \mathbf{0}$）。该函数严格凸且当 $\mathbf{X}$ 趋近半正定锥边界（$\det\left(\mathbf{X}\right) \to 0^+$）时趋于 $+\infty$，是内点法求解 SDP 的标准障碍函数。
:::

::: exercise {#ex-ma-86 title="Fréchet 导数"}
求下列矩阵函数在方向 $\mathbf{E}$ 上的 Fréchet 导数：$F_1\left(\mathbf{A}\right) = \mathbf{A}^2$，$F_2\left(\mathbf{A}\right) = \mathbf{A}^3$，$F_3\left(\mathbf{A}\right) = \mathbf{A}^{-1}$，$F_4\left(\mathbf{A}\right) = \mathbf{A}^k$。进一步证明

$$
L_{\mathbf{A}^k}\left(\mathbf{A}, \mathbf{E}\right) = \sum_{j=0}^{k-1} \mathbf{A}^j\mathbf{E}\mathbf{A}^{k-1-j},
$$ {numbered=false}

  并说明在何种条件下它可简化为 $k\mathbf{A}^{k-1}\mathbf{E}$。
:::

::: solution {fold="closed"}
$DF_1\left(\mathbf{A}\right)\left[\mathbf{E}\right] = \mathbf{A}\mathbf{E} + \mathbf{E}\mathbf{A}$，$DF_2\left(\mathbf{A}\right)\left[\mathbf{E}\right] = \mathbf{A}^2\mathbf{E} + \mathbf{A}\mathbf{E}\mathbf{A} + \mathbf{E}\mathbf{A}^2$，$DF_3\left(\mathbf{A}\right)\left[\mathbf{E}\right] = -\mathbf{A}^{-1}\mathbf{E}\mathbf{A}^{-1}$；展开 $\left(\mathbf{A} + \varepsilon\mathbf{E}\right)^k$ 取一次项即证 $\displaystyle L_{\mathbf{A}^k}\left(\mathbf{A}, \mathbf{E}\right) = \sum_{j=0}^{k-1} \mathbf{A}^j\mathbf{E}\mathbf{A}^{k-1-j}$。当 $\mathbf{A}\mathbf{E} = \mathbf{E}\mathbf{A}$ 时，各项合并为 $k\mathbf{A}^{k-1}\mathbf{E}$。
:::

::: exercise {#ex-ma-87 title="特征值与特征向量微分"}
设

$$
\mathbf{A}\left(t\right) = \begin{bmatrix} 2 & t \\ t & 1 \end{bmatrix}.
$$ {numbered=false}

1. 求两个特征值关于 $t$ 的函数；
2. 求特征值的一阶和二阶导数；
3. 在 $t = 0$ 处验证 $\lambda_i'\left(t\right) = \mathbf{v}_i\left(t\right)^{\mathsf{T}}\mathbf{A}'\left(t\right)\mathbf{v}_i\left(t\right)$；
4. 取连续且第一分量为正的归一化主特征向量，求其在 $t = 0$ 处的导数；
5. 讨论若两个特征值发生重合，特征向量求导公式会出现何种问题。
:::

::: solution {fold="closed"}
特征值为 $\lambda_{\pm}\left(t\right) = \left(3 \pm \sqrt{1 + 4t^2}\right) / 2$；$\lambda_{\pm}'\left(t\right) = \pm 2t / \sqrt{1 + 4t^2}$，$\lambda_{\pm}''\left(t\right) = \pm 2 / \left(1 + 4t^2\right)^{3/2}$；在 $t = 0$ 处 $\lambda_{\pm}'\left(0\right) = 0$，与 $\mathbf{v}_i\left(0\right)^{\mathsf{T}}\mathbf{A}'\left(0\right)\mathbf{v}_i\left(0\right) = 0$ 一致；主特征向量在 $t = 0$ 处的导数为 $\left(0, 1\right)^{\mathsf{T}}$。若特征值重合，分母 $\lambda_i - \lambda_j = 0$ 导致一阶特征向量导数奇异，单个特征向量不再唯一确定。
:::

::: exercise {#ex-ma-88 title="矩阵指数的 Fréchet 导数"}
证明矩阵指数的 Fréchet 导数积分表示与分块矩阵恒等式：

$$
D\exp\left(\mathbf{A}\right)\left[\mathbf{E}\right] = \int_0^1 \mathrm{e}^{\left(1 - s\right)\mathbf{A}}\mathbf{E}\mathrm{e}^{s\mathbf{A}}\dif s, \qquad
    \exp\begin{bmatrix} \mathbf{A} & \mathbf{E} \\ \mathbf{0} & \mathbf{A} \end{bmatrix}
    = \begin{bmatrix} \mathrm{e}^{\mathbf{A}} & D\exp\left(\mathbf{A}\right)\left[\mathbf{E}\right] \\ \mathbf{0} & \mathrm{e}^{\mathbf{A}} \end{bmatrix}.
$$ {numbered=false}

  进一步设计 Python 数值实验验证 $\left(\mathrm{e}^{\mathbf{A} + h\mathbf{E}} - \mathrm{e}^{\mathbf{A}}\right) / h \to D\exp\left(\mathbf{A}\right)\left[\mathbf{E}\right]$，并研究截断误差与浮点舍入误差随 $h$ 变化的规律。
:::

::: solution {fold="closed"}
将幂级数展开中 $\left(\mathbf{A} + \varepsilon\mathbf{E}\right)^k$ 的一阶项改写为 Beta 型积分，或验证分块矩阵幂 $\displaystyle \left[\begin{smallmatrix} \mathbf{A} & \mathbf{E} \\ \mathbf{0} & \mathbf{A} \end{smallmatrix}\right]^k = \left[\begin{smallmatrix} \mathbf{A}^k & \sum_{j=0}^{k-1} \mathbf{A}^j\mathbf{E}\mathbf{A}^{k-1-j} \\ \mathbf{0} & \mathbf{A}^k \end{smallmatrix}\right]$ 再求和即同时证明两式。数值差分中截断误差为 $O\left(h\right)$、舍入误差为 $O\left(\varepsilon_{\mathrm{mach}} / h\right)$，最优步长约为 $h \sim \varepsilon_{\mathrm{mach}}^{1/2} \approx 10^{-8}$。
:::

## 实验核对

::: exercise {#ex-la-136 title="自动微分实验：矩阵梯度数值验证"}
考虑矩阵损失函数 $L\left(\mathbf{X}\right) = \frac{1}{2}\left\lVert \mathbf{A}\mathbf{X} - \mathbf{B} \right\rVert_{\mathrm{F}}^2 + \frac{\lambda}{2}\left\lVert \mathbf{X} \right\rVert_{\mathrm{F}}^2$（$\mathbf{A} \in \RR^{5 \times 3},\; \mathbf{X} \in \RR^{3 \times 2},\; \mathbf{B} \in \RR^{5 \times 2}$）：

1. 手动推导解析梯度 $\nabla_{\mathbf{X}} L$ 与海森算子 $H\left[\mathbf{E}\right]$；
2. 设计中心差分公式 $\left(L\left(\mathbf{X} + h \mathbf{E}_{ij}\right) - L\left(\mathbf{X} - h \mathbf{E}_{ij}\right)\right) / \left(2h\right)$ 数值近似每个分量偏导；
3. 比较解析梯度、数值差分梯度与自动微分梯度，并分析改变步长 $h$ 时截断误差与舍入误差的权衡规律。
:::

::: solution {fold="closed"}
解析梯度为 $\nabla_{\mathbf{X}} L = \mathbf{A}^{\mathsf{T}}\left(\mathbf{A}\mathbf{X} - \mathbf{B}\right) + \lambda \mathbf{X}$，海森算子为 $H\left[\mathbf{E}\right] = \mathbf{A}^{\mathsf{T}} \mathbf{A} \mathbf{E} + \lambda \mathbf{E}$（向量化海森矩阵为 $\mathbf{I}_2 \otimes \left(\mathbf{A}^{\mathsf{T}} \mathbf{A} + \lambda \mathbf{I}_3\right)$）。用标准基矩阵 $\mathbf{E}_{ij}$ 计算中心差分并与自动微分及解析梯度比对，在双精度下当步长取 $h \approx 10^{-5}$ 至 $10^{-6}$ 时误差最小。注意纯二次损失的三阶导数为零，故中心差分无截断误差；若在目标函数中追加非线性四次项 $\displaystyle \gamma \sum_{i,j} X_{ij}^4$ 再扫描步长 $h \in \left[10^{-12}, 10^{-1}\right]$，即可清晰观测到典型的 U 形总误差曲线：步长过大时受 $O\left(h^2\right)$ 截断误差主导，步长过小时受 $O\left(\epsilon_{\mathrm{mach}} / h\right)$ 浮点相消舍入误差主导。
:::
