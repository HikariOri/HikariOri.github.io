---
id: ch-mc-exercises
title: "矩阵微积分习题与解答"
---

# 矩阵微积分习题与解答

## 向量求导与矩阵梯度

::: exercise {#ex-la-97 title="梯度与海森矩阵"}
设 $f\left(x,y\right)=x^2+3xy+2y^2-4x$。求梯度与海森矩阵，计算它们在 $\left(1,2\right)$ 处的值，并判断函数是否凸。

**提示**　对两个一阶偏导分别求导，再检查海森矩阵的行列式。
:::

::: solution {fold="closed"}
对 $x$ 求偏导得到 $2x+3y-4$，对 $y$ 求偏导得到 $3x+4y$。因此

$$
\begin{aligned}
\nabla f\left(x,y\right)&=\begin{bmatrix}2x+3y-4\\3x+4y\end{bmatrix},\\
\mathbf{H}_f\left(x,y\right)&=\begin{bmatrix}2&3\\3&4\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

在 $\left(1,2\right)$ 处梯度是 $\begin{bmatrix}4\\11\end{bmatrix}$，海森矩阵保持不变。它的行列式为 $8-9=-1$，两个实特征值异号。沿负特征值对应的方向限制到直线上会得到开口向下的抛物线，所以函数不凸。

也可直接取 $\left(x,y\right)=\left(3t,-2t\right)$，此时 $f\left(3t,-2t\right)=-t^2-12t$。在 $t=\pm1$ 处的函数值平均为 $-1$，小于中点处的 $0$，违反凸性要求。
:::

::: exercise {#ex-la-98 title="雅可比矩阵"}
设 $F\left(x,y\right)=\begin{bmatrix}xy\\x^2+y^2\\\mathrm{e}^x\end{bmatrix}$。求雅可比矩阵及其在 $\left(0,2\right)$ 处的值，说明矩阵的形状与几何含义。若输入速度为 $\begin{bmatrix}1\\-1\end{bmatrix}$，输出速度是多少？

**提示**　分别固定一个自变量，对另一个求导，所得两列各有三个分量。
:::

::: solution {fold="closed"}
对 $x$ 求导给出第一列，对 $y$ 求导给出第二列。于是

$$
\begin{aligned}
\mathbf{J}_F\left(x,y\right)&=\begin{bmatrix}y&x\\2x&2y\\\mathrm{e}^x&0\end{bmatrix},\\
\mathbf{J}_F\left(0,2\right)&=\begin{bmatrix}2&0\\0&4\\1&0\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

这个 $3\times2$ 矩阵把输入平面中的速度送到三维空间。两列线性无关，它们张成经过像点 $\begin{bmatrix}0\\4\\1\end{bmatrix}$ 的切平面的方向空间。输出速度为第一列减第二列，即 $\begin{bmatrix}2\\-4\\1\end{bmatrix}$。

本篇实验 1 还取目标 $\mathbf{b}=\begin{bmatrix}-1\\5\\-1\end{bmatrix}$，考察损失 $\tfrac12\left\lVert F-\mathbf{b}\right\rVert_2^2$。在上述点，输出梯度为 $\begin{bmatrix}1\\-1\\2\end{bmatrix}$。由 @ref(eq-la-backprop)，输入梯度为 $\begin{bmatrix}4\\-4\end{bmatrix}$。与各自空间的速度做内积，分别得到 $2+4+2=8$ 和 $4+4=8$。
:::

::: exercise {#ex-la-99 title="链式法则与反向传播"}
设 $\mathbf{z}=\mathbf{W}\mathbf{x}+\mathbf{b}$，$L=\tfrac12\left\lVert \mathbf{z}-\mathbf{y}\right\rVert_2^2$，其中 $\mathbf{W}\in\RR^{m\times n}$，$\mathbf{x}\in\RR^n$，$\mathbf{b},\mathbf{y}\in\RR^m$。把 $\mathbf{y}$ 视为常量，分别求关于 $\mathbf{z},\mathbf{W},\mathbf{b},\mathbf{x}$ 的梯度并核对形状。

**提示**　先写 $\dif L$，再分别只改变偏置、输入或矩阵的一个元素。
:::

::: solution {fold="closed"}
令 $\mathbf{r}=\mathbf{z}-\mathbf{y}$。展开残差平方得到 $\dif L=\mathbf{r}^{\mathsf{T}}\dif \mathbf{z}$，故 $\nabla_{\mathbf{z}}L=\mathbf{r}\in\RR^m$。微分仿射映射得

$$
\dif \mathbf{z}=\left(\dif \mathbf{W}\right)\mathbf{x}+\mathbf{W}\,\dif \mathbf{x}+\dif \mathbf{b}.
$$ {numbered=false}

只改偏置时 $\dif \mathbf{z}=\dif \mathbf{b}$，故 $\nabla_{\mathbf{b}}L=\mathbf{r}\in\RR^m$。只改输入时 $\dif L=\mathbf{r}^{\mathsf{T}}\mathbf{W}\,\dif \mathbf{x}$，故由 @ref(eq-la-backprop) 得 $\nabla_{\mathbf{x}}L=\mathbf{W}^{\mathsf{T}}\mathbf{r}\in\RR^n$。

只改 $W_{ij}$ 时，只有第 $i$ 个输出分量改变，增量为 $x_j\,\dif W_{ij}$。因此

$$
\begin{aligned}
\frac{\partial L}{\partial W_{ij}}&=r_ix_j,\\
\nabla_{\mathbf{W}}L&=\mathbf{r}\mathbf{x}^{\mathsf{T}}\in\RR^{m\times n}.
\end{aligned}
$$ {numbered=false}

外积的因子次序由行列下标决定。即使 $m=n$，颠倒次序通常也会把不同元素的偏导互换。
:::

::: exercise {#ex-la-100 title="二次型求导"}
给定一般实方阵 $\mathbf{A}$，设 $q\left(\mathbf{x}\right)=\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x}$。证明梯度为 $\left(\mathbf{A}+\mathbf{A}^{\mathsf{T}}\right)\mathbf{x}$，求海森矩阵。若 $\mathbf{A}$ 对称，结果如何简化？

**提示**　展开 $q\left(\mathbf{x}+\mathbf{h}\right)$，将两个一次项都写成 $\mathbf{h}^{\mathsf{T}}$ 左乘某个向量的形式。
:::

::: solution {fold="closed"}
先按扰动的次数整理各项。

$$
\begin{aligned}
&q\left(\mathbf{x}+\mathbf{h}\right)-q\left(\mathbf{x}\right)\\
&=\mathbf{h}^{\mathsf{T}}\mathbf{A}\mathbf{x}+\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{h}+\mathbf{h}^{\mathsf{T}}\mathbf{A}\mathbf{h}\\
&=\mathbf{h}^{\mathsf{T}}\left(\mathbf{A}+\mathbf{A}^{\mathsf{T}}\right)\mathbf{x}+\mathbf{h}^{\mathsf{T}}\mathbf{A}\mathbf{h}.
\end{aligned}
$$ {numbered=false}

第二个一次项是标量，转置不改变其值。最后一项的绝对值不超过 $\left\lVert \mathbf{A}\right\rVert_2\left\lVert \mathbf{h}\right\rVert_2^2$，故一次项就是全微分。于是

$$
\begin{aligned}
\nabla q\left(\mathbf{x}\right)&=\left(\mathbf{A}+\mathbf{A}^{\mathsf{T}}\right)\mathbf{x},\\
\mathbf{H}_q\left(\mathbf{x}\right)&=\mathbf{A}+\mathbf{A}^{\mathsf{T}}.
\end{aligned}
$$ {numbered=false}

对称时分别化为 $2\mathbf{A}\mathbf{x}$ 和 $2\mathbf{A}$。反对称时两者都为零，这与 $q$ 恒为零一致。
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

::: exercise {#ex-ma-82 title="二次型的梯度与最小值"}
设 $f\left(\mathbf{x}\right)=\tfrac12 \mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x}-\mathbf{b}^{\mathsf{T}}\mathbf{x}+c$，其中

$$
\mathbf{A}=\begin{bmatrix}4&2\\2&3\end{bmatrix},\quad \mathbf{b}=\begin{bmatrix}1\\2\end{bmatrix}.
$$ {numbered=false}

求梯度和海森矩阵，判断凸性并求全局极小点。取 $c=0$ 时最小值是多少？

**提示**　先用 @ref(ex-la-100) 的对称情形，再利用驻点方程化简函数值。
:::

::: solution {fold="closed"}
二次项前的 $1/2$ 恰好抵消求导产生的因子 $2$。因此 $\nabla f\left(\mathbf{x}\right)=\mathbf{A}\mathbf{x}-\mathbf{b}$，海森矩阵为 $\mathbf{A}$。顺序主子式为 $4$ 和 $12-4=8$，故 $\mathbf{A}$ 正定，函数严格凸。

驻点方程为 $4x_1+2x_2=1$ 和 $2x_1+3x_2=2$。第二式乘二再减第一式，得 $4x_2=3$。代回得 $\mathbf{x}_*=\begin{bmatrix}-1/8\\3/4\end{bmatrix}$。对任意增量 $\mathbf{h}$ 展开，利用 $\mathbf{A}\mathbf{x}_*=\mathbf{b}$ 消去一次项，得到

$$
f\left(\mathbf{x}_*+\mathbf{h}\right)-f\left(\mathbf{x}_*\right)=\tfrac12 \mathbf{h}^{\mathsf{T}}\mathbf{A}\mathbf{h}.
$$ {numbered=false}

右端对非零增量严格为正，故这是唯一全局极小点。取 $c=0$，最小值为 $-\mathbf{b}^{\mathsf{T}}\mathbf{x}_*/2=-11/16$。
:::

::: exercise {#ex-ma-83 title="双侧矩阵最小二乘"}
考察 $f\left(\mathbf{X}\right) = \frac{1}{2}\left\lVert \mathbf{A}\mathbf{X}\mathbf{B} - \mathbf{C} \right\rVert_{\mathrm{F}}^2$。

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
特征值为 $\lambda_{\pm}\left(t\right) = \left(3 \pm \sqrt{1 + 4t^2}\right) / 2$；$\lambda_{\pm}'\left(t\right) = \pm 2t / \sqrt{1 + 4t^2}$，$\lambda_{\pm}''\left(t\right) = \pm 2 / \left(1 + 4t^2\right)^{3/2}$；在 $t = 0$ 处 $\lambda_{\pm}'\left(0\right) = 0$，与 $\mathbf{v}_i\left(0\right)^{\mathsf{T}}\mathbf{A}'\left(0\right)\mathbf{v}_i\left(0\right) = 0$ 一致；主特征向量在 $t = 0$ 处的导数为 $\left(0, 1\right)^{\mathsf{T}}$。本题的两个特征值始终相异。一般情况下，若特征值重合，单特征向量的求导公式出现零分母，不能直接使用。重特征空间内基的选取不唯一，不能由此断定每一种选取都不可微。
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
考察矩阵损失函数 $L\left(\mathbf{X}\right) = \frac{1}{2}\left\lVert \mathbf{A}\mathbf{X} - \mathbf{B} \right\rVert_{\mathrm{F}}^2 + \frac{\lambda}{2}\left\lVert \mathbf{X} \right\rVert_{\mathrm{F}}^2$（$\mathbf{A} \in \RR^{5 \times 3},\; \mathbf{X} \in \RR^{3 \times 2},\; \mathbf{B} \in \RR^{5 \times 2}$）：

1. 手动推导解析梯度 $\nabla_{\mathbf{X}} L$ 与海森算子 $H\left[\mathbf{E}\right]$；
2. 记 $g\left(t\right)=L\left(X+tE_{ij}\right)$，用中心差分 $\frac{g\left(h\right)-g\left(-h\right)}{2h}$ 近似第 $\left(i,j\right)$ 个偏导数；
3. 比较解析梯度、数值差分梯度与自动微分梯度，并分析改变步长 $h$ 时截断误差与舍入误差的权衡规律。
:::

::: solution {fold="closed"}
解析梯度为 $\nabla_{\mathbf{X}} L = \mathbf{A}^{\mathsf{T}}\left(\mathbf{A}\mathbf{X} - \mathbf{B}\right) + \lambda \mathbf{X}$，海森算子为 $H\left[\mathbf{E}\right] = \mathbf{A}^{\mathsf{T}} \mathbf{A} \mathbf{E} + \lambda \mathbf{E}$（向量化海森矩阵为 $\mathbf{I}_2 \otimes \left(\mathbf{A}^{\mathsf{T}} \mathbf{A} + \lambda \mathbf{I}_3\right)$）。令 $g\left(t\right)=L\left(X+tE_{ij}\right)$。由于 $g$ 是至多二次的多项式，常数项和二次项在中心差分中恰好抵消。精确算术下，任意 $h\ne0$ 都得到 $g'\left(0\right)$。浮点运算中，过小的步长会使两个接近的函数值相减而损失有效数字，不能预先指定普遍最优的步长。自动微分结果应与解析梯度在舍入误差范围内一致。

若另加四次项 $\gamma\sum_{i,j}X_{ij}^4$，相应梯度分量增加 $4\gamma X_{ij}^3$，中心差分还会多出 $4\gamma X_{ij}h^2$。此时才有非零的二阶截断误差（假设 $\gamma X_{ij}\ne0$）。
:::
