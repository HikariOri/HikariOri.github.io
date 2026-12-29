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
设 $\mathbf{X}\in\RR^{m\times n}$，常量方阵 $\mathbf{A},\mathbf{B}$ 的阶数分别为 $m,n$。用微分法与迹的循环性质求 $f\left(\mathbf{X}\right)=\tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{X}\mathbf{B}\right)$ 的梯度。当两矩阵均对称时，结果如何简化？

**提示**　先将 $\mathbf{X}^{\mathsf{T}}$ 和 $\mathbf{X}$ 两个位置的贡献分开，再把各项整理成 @ref(eq-la-mat-grad-def) 的形式。
:::

::: solution {fold="closed"}
沿方向 $\mathbf{H}$ 改变输入。对乘积求微分，两项分别为

$$
\begin{aligned}
T_1&=\tr\left(\mathbf{H}^{\mathsf{T}}\mathbf{A}\mathbf{X}\mathbf{B}\right),\\
T_2&=\tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{H}\mathbf{B}\right).
\end{aligned}
$$ {numbered=false}

第一项等于 $\left\langle \mathbf{A}\mathbf{X}\mathbf{B},\mathbf{H}\right\rangle_{\mathrm{F}}$。第二项将最后的 $\mathbf{B}$ 循环移至最前，系数变为 $\mathbf{B}\mathbf{X}^{\mathsf{T}}\mathbf{A}$。转置这个系数并相加得

$$
\nabla_{\mathbf{X}} f=\mathbf{A}\mathbf{X}\mathbf{B}+\mathbf{A}^{\mathsf{T}}\mathbf{X}\mathbf{B}^{\mathsf{T}}.
$$ {numbered=false}

若 $\mathbf{A},\mathbf{B}$ 都对称，两项相同，梯度化为 $2\mathbf{A}\mathbf{X}\mathbf{B}$。若只知道其中一个对称，另一因子的转置通常仍须保留。
:::

::: exercise {#ex-la-102 title="逆矩阵与对数行列式微分"}
证明可逆矩阵的逆满足 $\dif\left(\mathbf{X}^{-1}\right)=-\mathbf{X}^{-1}\left(\dif \mathbf{X}\right)\mathbf{X}^{-1}$，并在 $\det \mathbf{X}>0$ 时证明 $\dif\log\det \mathbf{X}=\tr\left(\mathbf{X}^{-1}\dif \mathbf{X}\right)$。取

$$
\mathbf{X}=\diag\left(2,3\right),\quad \mathbf{E}=\begin{bmatrix}1&2\\3&4\end{bmatrix},
$$ {numbered=false}

求两个函数沿 $\mathbf{E}$ 的方向导数。

**提示**　对恒等式 $\mathbf{X}\mathbf{X}^{-1}=\mathbf{I}$ 求微分。求对数行列式时先把 $\mathbf{X}$ 从行列式中提出。
:::

::: solution {fold="closed"}
逆映射在可逆矩阵集合上可微，见 @ref(prop-ma-inv-det-diff)。令 $\mathbf{U}=\mathbf{X}^{-1}$。由 $\left(\dif \mathbf{X}\right)\mathbf{U}+\mathbf{X}\,\dif \mathbf{U}=0$，左乘 $\mathbf{U}$ 就得到 $\dif \mathbf{U}=-\mathbf{U}\left(\dif \mathbf{X}\right)\mathbf{U}$。

取 $\mathbf{M}=\mathbf{U}\mathbf{E}$，记 $d\left(t\right)=\det\left(\mathbf{I}+t\mathbf{M}\right)$。由行列式对各列的多线性，$\det\left(\mathbf{I}+t\mathbf{M}\right)$ 的一次项来自恰好取一列扰动而其余列均取单位阵。每列贡献相应的对角元，故

$$
\begin{aligned}
d\left(t\right)&=1+t\tr \mathbf{M}+O\left(t^2\right),\\
\log d\left(t\right)&=t\tr \mathbf{M}+O\left(t^2\right).
\end{aligned}
$$ {numbered=false}

因 $\mathbf{X}+t\mathbf{E}=\mathbf{X}\left(\mathbf{I}+t\mathbf{M}\right)$，在 $t=0$ 附近两因子行列式都为正。取对数相加，方向导数就是 $\tr\left(\mathbf{U}\mathbf{E}\right)$。由于方向任意，这给出所求微分公式。

数值代入时，左右各乘一次 $\mathbf{U}$，依次把行与列按 $1/2,1/3$ 缩放，得到

$$
-\mathbf{U}\mathbf{E}\mathbf{U}=\begin{bmatrix}-1/4&-1/3\\-1/2&-4/9\end{bmatrix}.
$$ {numbered=false}

对数行列式的方向导数为 $1/2+4/3=11/6$。也可直接对 $\log\left(6+11t-2t^2\right)$ 在零点求导核对。
:::

::: exercise {#ex-la-103 title="Fréchet 导数与克罗内克积雅可比"}
给定 $F\left(\mathbf{X}\right) = \mathbf{X}^3$，求 $DF\left(\mathbf{X}\right)\left[\mathbf{E}\right]$；再对 $G\left(\mathbf{X}\right) = \mathbf{X}^2$ 求 Fréchet 导数，并用克罗内克积写出 $\frac{\partial \vecop\left(G\left(\mathbf{X}\right)\right)}{\partial \vecop\left(\mathbf{X}\right)}$。解释为何一般不能把 $D\left(\mathbf{X}^3\right)\left[\mathbf{E}\right]$ 写作 $3\mathbf{X}^2 \mathbf{E}$。
:::

::: solution {fold="closed"}
$DF\left(\mathbf{X}\right)\left[\mathbf{E}\right] = \mathbf{E} \mathbf{X}^2 + \mathbf{X} \mathbf{E} \mathbf{X} + \mathbf{X}^2 \mathbf{E}$；$DG\left(\mathbf{X}\right)\left[\mathbf{E}\right] = \mathbf{E}\mathbf{X} + \mathbf{X}\mathbf{E}$，向量化雅可比矩阵为 $\mathbf{J}_G = \mathbf{X}^{\mathsf{T}} \otimes \mathbf{I} + \mathbf{I} \otimes \mathbf{X}$。由于矩阵乘法一般不可交换，各项无法合并为 $3\mathbf{X}^2 \mathbf{E}$。
:::

::: exercise {#ex-la-104 title="JVP、VJP 与 HVP"}
设 $F\left(x,y\right)=\begin{bmatrix}x^2+y\\xy\end{bmatrix}$，在 $\left(1,2\right)$ 处求雅可比矩阵。取 $\mathbf{v}=\begin{bmatrix}1\\-1\end{bmatrix}$、$\mathbf{w}=\begin{bmatrix}2\\3\end{bmatrix}$，求 $\mathbf{J}\mathbf{v}$ 和 $\mathbf{w}^{\mathsf{T}}\mathbf{J}$。另对 $L\left(x,y\right)=x^2+xy+y^2$ 求海森–向量积 $\left(\nabla^2 L\right)\mathbf{v}$。

**提示**　先分清左乘的行向量和右乘的列向量。海森–向量积也可通过对方向导数再求梯度得到。
:::

::: solution {fold="closed"}
按行排入两个输出分量的偏导得

$$
\mathbf{J}_F\left(x,y\right)=\begin{bmatrix}2x&1\\y&x\end{bmatrix}.
$$ {numbered=false}

在给定点两行都为 $\begin{bmatrix}2&1\end{bmatrix}$，所以

$$
\mathbf{J}\mathbf{v}=\begin{bmatrix}1\\1\end{bmatrix},\quad \mathbf{w}^{\mathsf{T}}\mathbf{J}=\begin{bmatrix}10&5\end{bmatrix}.
$$ {numbered=false}

检查得 $\mathbf{w}^{\mathsf{T}}\left(\mathbf{J}\mathbf{v}\right)=5=\left(\mathbf{w}^{\mathsf{T}}\mathbf{J}\right)\mathbf{v}$。若按列梯度约定回传，则应把第二个结果转置。

另有 $\nabla L=\begin{bmatrix}2x+y\\x+2y\end{bmatrix}$，沿 $\mathbf{v}$ 的方向导数为 $x-y$。再求梯度得 $\begin{bmatrix}1\\-1\end{bmatrix}$，与直接左乘海森矩阵 $\begin{bmatrix}2&1\\1&2\end{bmatrix}$ 所得结果一致。
:::

## 从迹到谱的微分

::: exercise {#ex-ma-81 title="基础矩阵梯度"}
在每一小题中，$\mathbf{A},\mathbf{B}$ 都是尺寸相容的常量矩阵。用微分法与迹技巧求下列函数对 $\mathbf{X}$ 的梯度。

$$
\begin{aligned}
f_1&=\tr\left(\mathbf{A}\mathbf{X}\right),\\
f_2&=\tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{X}\right),\\
f_3&=\left\lVert \mathbf{X}-\mathbf{A}\right\rVert_{\mathrm{F}}^2,\\
f_4&=\tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{X}\right),\\
f_5&=\tr\left(\mathbf{A}\mathbf{X}^{\mathsf{T}}\mathbf{B}\mathbf{X}\right).
\end{aligned}
$$ {numbered=false}

**提示**　将 $\mathbf{X}$ 替换为 $\mathbf{X}+t\mathbf{H}$，逐项收集 $t$ 的一次系数。最后一题先把首因子循环移到最后。
:::

::: solution {fold="closed"}
第一式的一次项系数为 $\tr\left(\mathbf{A}\mathbf{H}\right)=\left\langle \mathbf{A}^{\mathsf{T}},\mathbf{H}\right\rangle_{\mathrm{F}}$。第二式的两个一次项系数相加为 $2\tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{H}\right)$。第三式把第二式的 $\mathbf{X}$ 换成 $\mathbf{X}-\mathbf{A}$，扰动仍为 $\mathbf{H}$。故

$$
\begin{aligned}
\nabla f_1&=\mathbf{A}^{\mathsf{T}},\\
\nabla f_2&=2\mathbf{X},\\
\nabla f_3&=2\left(\mathbf{X}-\mathbf{A}\right).
\end{aligned}
$$ {numbered=false}

第四式的两个贡献为 $\tr\left(\mathbf{H}^{\mathsf{T}}\mathbf{A}\mathbf{X}\right)$ 与 $\tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{H}\right)$，分别给出 $\mathbf{A}\mathbf{X}$ 和 $\mathbf{A}^{\mathsf{T}}\mathbf{X}$。第五式写成 $\tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{B}\mathbf{X}\mathbf{A}\right)$，与 @ref(ex-la-101) 比较，要交换两个常量矩阵的角色。于是

$$
\begin{aligned}
\nabla f_4&=\left(\mathbf{A}+\mathbf{A}^{\mathsf{T}}\right)\mathbf{X},\\
\nabla f_5&=\mathbf{B}\mathbf{X}\mathbf{A}+\mathbf{B}^{\mathsf{T}}\mathbf{X}\mathbf{A}^{\mathsf{T}}.
\end{aligned}
$$ {numbered=false}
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
设 $\mathbf{X}$ 为 $m\times n$ 矩阵，$\mathbf{A}$ 为 $p\times m$ 矩阵，$\mathbf{B}$ 为 $n\times q$ 矩阵，$\mathbf{C}$ 为 $p\times q$ 矩阵。考察

$$
f\left(\mathbf{X}\right)=\tfrac12\left\lVert \mathbf{A}\mathbf{X}\mathbf{B}-\mathbf{C}\right\rVert_{\mathrm{F}}^2.
$$ {numbered=false}

求梯度、驻点方程及海森算子。用克罗内克积给出按列向量化后的海森矩阵。若 $\mathbf{A}$ 满列秩且 $\mathbf{B}$ 满行秩，证明全局极小点存在且唯一。

**提示**　先写出残差沿 $\mathbf{E}$ 的变化。把海森算子与 $\mathbf{E}$ 做内积，检查何时得到零。
:::

::: solution {fold="closed"}
记 $\mathbf{R}=\mathbf{A}\mathbf{X}\mathbf{B}-\mathbf{C}$，则 $\dif \mathbf{R}=\mathbf{A}\left(\dif \mathbf{X}\right)\mathbf{B}$。将 $\mathbf{B}$ 移到迹的最前方得

$$
\begin{aligned}
\dif f&=\tr\left(\mathbf{B}\mathbf{R}^{\mathsf{T}}\mathbf{A}\,\dif \mathbf{X}\right),\\
\nabla_{\mathbf{X}} f&=\mathbf{A}^{\mathsf{T}}\mathbf{R}\mathbf{B}^{\mathsf{T}}.
\end{aligned}
$$ {numbered=false}

令 $\mathbf{P}=\mathbf{A}^{\mathsf{T}}\mathbf{A}$、$\mathbf{Q}=\mathbf{B}\mathbf{B}^{\mathsf{T}}$。令梯度为零得到驻点方程 $\mathbf{P}\mathbf{X}\mathbf{Q}=\mathbf{A}^{\mathsf{T}}\mathbf{C}\mathbf{B}^{\mathsf{T}}$。梯度沿 $\mathbf{E}$ 的变化给出海森算子

$$
\mathcal{H}\left[\mathbf{E}\right]=\mathbf{P}\mathbf{E}\mathbf{Q}.
$$ {numbered=false}

由 @ref(prop-la-vec-kron) 和 $\mathbf{Q}^{\mathsf{T}}=\mathbf{Q}$，按列向量化后的海森矩阵为 $\mathbf{Q}\otimes \mathbf{P}$，维数为 $mn\times mn$。

在给定秩条件下，$\mathbf{P},\mathbf{Q}$ 正定，故驻点存在且等于 $\mathbf{X}_*=\mathbf{P}^{-1}\mathbf{A}^{\mathsf{T}}\mathbf{C}\mathbf{B}^{\mathsf{T}}\mathbf{Q}^{-1}$。展开驻点附近的平方，交叉项为零，得

$$
\begin{aligned}
&2\left(f\left(\mathbf{X}_*+\mathbf{E}\right)-f\left(\mathbf{X}_*\right)\right)\\
&=\left\langle \mathbf{E},\mathcal{H}\left[\mathbf{E}\right]\right\rangle_{\mathrm{F}}\\
&=\left\lVert \mathbf{A}\mathbf{E}\mathbf{B}\right\rVert_{\mathrm{F}}^2.
\end{aligned}
$$ {numbered=false}

若右端为零，左乘 $\mathbf{A}$ 的左逆、右乘 $\mathbf{B}$ 的右逆便得 $\mathbf{E}=0$，从而极小点唯一。反之，若 $\mathbf{A}\mathbf{u}=0$ 或 $\mathbf{B}^{\mathsf{T}}\mathbf{v}=0$ 存在非零解，可选非零 $\mathbf{u},\mathbf{v}$ 使 $\mathbf{E}=\mathbf{u}\mathbf{v}^{\mathsf{T}}$ 满足 $\mathbf{A}\mathbf{E}\mathbf{B}=0$。沿该方向移动不改变目标值。
:::

::: exercise {#ex-ma-84 title="逆矩阵与行列式求导"}
设 $t>0$，令

$$
\mathbf{A}\left(t\right)=\begin{bmatrix}t+2&1\\1&t+3\end{bmatrix}.
$$ {numbered=false}

分别用直接计算和矩阵微分公式求逆矩阵与行列式的一阶导数，再求对数行列式的一阶、二阶导数。

**提示**　直接计算时，分子矩阵和分母都依赖 $t$。用微分公式时，注意 $\mathbf{A}'\left(t\right)=\mathbf{I}$。
:::

::: solution {fold="closed"}
**直接求导**　记 $d=\det \mathbf{A}$，$\mathbf{M}=\adj \mathbf{A}$，则

$$
\begin{aligned}
d&=t^2+5t+5,\\
\mathbf{M}&=\begin{bmatrix}t+3&-1\\-1&t+2\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

故 $d'=2t+5$，$d''=2$，$\mathbf{M}'=\mathbf{I}$。由 $\mathbf{A}^{-1}=\mathbf{M}/d$ 和商法则，

$$
\begin{aligned}
\left(\mathbf{A}^{-1}\right)'&=\frac{d\mathbf{I}-d'\mathbf{M}}{d^2},\\
\left(\log d\right)'&=\frac{2t+5}{d},\\
\left(\log d\right)''&=\frac{2d-\left(2t+5\right)^2}{d^2}\\
&=-\frac{2t^2+10t+15}{d^2}.
\end{aligned}
$$ {numbered=false}

**矩阵微分**　由 $\mathbf{A}'=\mathbf{I}$ 和 @ref(prop-ma-inv-det-diff) 得

$$
\begin{aligned}
\left(\mathbf{A}^{-1}\right)'&=-\mathbf{A}^{-2},\\
d'&=d\tr\left(\mathbf{A}^{-1}\right)=\tr \mathbf{M},\\
\left(\log d\right)'&=\tr\left(\mathbf{A}^{-1}\right),\\
\left(\log d\right)''&=-\tr\left(\mathbf{A}^{-2}\right).
\end{aligned}
$$ {numbered=false}

直接相乘得 $\mathbf{M}^2=\left(2t+5\right)\mathbf{M}-d\mathbf{I}$，所以 $-\mathbf{A}^{-2}=-\mathbf{M}^2/d^2$ 与第一种算法的逆矩阵导数相同。又 $\tr \mathbf{M}=2t+5$，$\tr\left(\mathbf{M}^2\right)=\left(t+3\right)^2+\left(t+2\right)^2+2$，代回即得同样的三个标量结果。
:::

::: exercise {#ex-ma-85 title="对数行列式障碍函数"}
在实对称正定锥上，令 $f\left(\mathbf{X}\right)=-\log\det \mathbf{X}$。在对称矩阵空间的弗罗贝尼乌斯内积下求梯度及其沿对称方向 $\mathbf{H}$ 的导数。证明二阶方向导数为

$$
\begin{aligned}
&D^2 f\left(\mathbf{X}\right)\left[\mathbf{H},\mathbf{H}\right]\\
&=\tr\left(\mathbf{X}^{-1}\mathbf{H}\mathbf{X}^{-1}\mathbf{H}\right),
\end{aligned}
$$ {numbered=false}

并证明它在非零方向上严格为正。解释负对数行列式为何适合作半正定规划的障碍函数。

**提示**　先用逆矩阵的微分公式。判断迹的符号时，构造含 $\mathbf{X}^{-1/2}$ 的对称矩阵。
:::

::: solution {fold="closed"}
正定矩阵的逆仍对称。由 @ref(eq-la-logdet-diff)，梯度为 $-\mathbf{X}^{-1}$，本身就属于对称矩阵空间。再按 @ref(eq-ma-diff-inv) 沿方向 $\mathbf{H}$ 求导，得到

$$
D\left(\nabla f\right)\left(\mathbf{X}\right)\left[\mathbf{H}\right]=\mathbf{X}^{-1}\mathbf{H}\mathbf{X}^{-1}.
$$ {numbered=false}

将它与 $\mathbf{H}$ 做内积。令 $\mathbf{S}=\mathbf{X}^{-1/2}\mathbf{H}\mathbf{X}^{-1/2}$，则 $\mathbf{S}$ 对称，循环换序得

$$
\begin{aligned}
&D^2 f\left(\mathbf{X}\right)\left[\mathbf{H},\mathbf{H}\right]\\
&=\tr\left(\mathbf{X}^{-1}\mathbf{H}\mathbf{X}^{-1}\mathbf{H}\right)\\
&=\tr\left(\mathbf{S}^2\right)=\left\lVert \mathbf{S}\right\rVert_{\mathrm{F}}^2.
\end{aligned}
$$ {numbered=false}

因 $\mathbf{X}^{-1/2}$ 可逆，非零 $\mathbf{H}$ 必给出非零 $\mathbf{S}$，所以沿任一非平凡线段二阶导数严格为正，函数严格凸。若正定矩阵趋于一个奇异半正定矩阵，行列式由正侧趋于零，负对数趋于正无穷。内点法可将此函数乘正系数加入最小化目标，惩罚靠近边界的点。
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

::: exercise {#ex-la-136 title="自动微分与矩阵梯度的数值验证"}
取 $\mathbf{A}\in\RR^{5\times3}$、$\mathbf{X}\in\RR^{3\times2}$、$\mathbf{B}\in\RR^{5\times2}$，给定 $\lambda\ge0$。考察正则化损失

$$
L\left(\mathbf{X}\right)=\tfrac12\left\lVert \mathbf{A}\mathbf{X}-\mathbf{B}\right\rVert_{\mathrm{F}}^2
+\tfrac{\lambda}{2}\left\lVert \mathbf{X}\right\rVert_{\mathrm{F}}^2.
$$ {numbered=false}

1. 推导梯度与海森算子。
2. 令 $g\left(t\right)=L\left(\mathbf{X}+t\mathbf{E}_{ij}\right)$，用中心差分近似每个偏导数。
3. 比较解析梯度、自动微分与不同步长的中心差分。再加入四次项 $\gamma\displaystyle\sum_{i,j}X_{ij}^4$，观察截断误差与舍入误差的变化。

**提示**　先把 $g$ 展开成一元多项式。对二次项和四次项分别检查差分时哪些幂次会抵消。
:::

::: solution {fold="closed"}
**解析计算**　由 @ref(ex-la-trace-trick) 和范数平方的梯度，

$$
\begin{aligned}
\nabla L&=\mathbf{A}^{\mathsf{T}}\left(\mathbf{A}\mathbf{X}-\mathbf{B}\right)+\lambda \mathbf{X},\\
\mathcal{H}\left[\mathbf{E}\right]&=\mathbf{A}^{\mathsf{T}}\mathbf{A}\mathbf{E}+\lambda \mathbf{E}.
\end{aligned}
$$ {numbered=false}

按列向量化后，海森矩阵为 $\mathbf{I}_2\otimes\left(\mathbf{A}^{\mathsf{T}}\mathbf{A}+\lambda \mathbf{I}_3\right)$。

**中心差分**　固定 $i,j$，则 $g\left(t\right)=a+bt+ct^2$，其中 $b=\left(\nabla L\right)_{ij}$。对任意非零 $h$，精确算术下有

$$
\frac{g\left(h\right)-g\left(-h\right)}{2h}=b.
$$ {numbered=false}

加入四次项后，第 $i,j$ 个梯度分量增加 $4\gamma X_{ij}^3$。展开 $\left(X_{ij}\pm h\right)^4$，相减再除以 $2h$，还多出 $4\gamma X_{ij}h^2$。这就是相对于新梯度的截断误差。

**实测比较**　实验 5 用 NumPy 的默认随机数生成器，种子为 136，依次生成 $\mathbf{A},\mathbf{B},\mathbf{X}$ 的独立标准正态元素，取 $\lambda=0.2$。前向自动微分每次用一个 $\mathbf{E}_{ij}$ 作为输入方向。两组实验中，自动微分与解析梯度的最大分量误差均约为 $1.8\times10^{-15}$。下表列出中心差分与相应解析梯度的最大分量绝对误差。

| 步长 | 仅二次项 | 加四次项，$\gamma=0.05$ |
| --- | --- | --- |
| $1$ | $1.8\times10^{-15}$ | $2.9\times10^{-1}$ |
| $10^{-2}$ | $6.3\times10^{-14}$ | $2.9\times10^{-5}$ |
| $10^{-4}$ | $1.8\times10^{-11}$ | $2.8\times10^{-9}$ |
| $10^{-5}$ | $2.4\times10^{-10}$ | $2.6\times10^{-10}$ |
| $10^{-8}$ | $2.1\times10^{-7}$ | $2.2\times10^{-7}$ |
| $10^{-10}$ | $1.3\times10^{-5}$ | $1.9\times10^{-5}$ |

二次损失的差分没有截断误差。含四次项时，在舍入误差尚小的区间，步长缩小十倍，主导误差约降为百分之一。继续缩小时，两个相近的损失值相减会损失有效数字。本次含四次项的试验在所列步长中以 $10^{-5}$ 误差最小，换数据或浮点精度后应重新检验。
:::
