---
id: ch-mc-structured
title: "结构化求导与矩阵函数的微分（选读）"
---

# 结构化求导与矩阵函数的微分（选读）

同时改变一个对称矩阵的两个非对角元，损失的变化率是 $6$。把梯度写成对称矩阵时，为什么两个位置却各填 $3$？区别在于，我们可以把输入看成一组独立参数，也可以把它看成带有弗罗贝尼乌斯内积的矩阵。先写出允许的扰动，就能分清两种计算。

本章沿用 @ref(def-mc-frobenius-grad) 的内积约定。前半章讨论实值目标，后半章将矩阵函数的导数写成作用于扰动的线性映射，并用它计算矩阵指数和特征向量的变化率。

## 允许的扰动

### 独立参数的偏导数与子空间上的梯度 {#sec-ma-structured-complex-calc}

设 $\mathbf{X}$ 由实参数 $\theta_1,\ldots,\theta_p$ 决定，参数到矩阵的映射可微。设实值函数 $f$ 在整个矩阵空间中该点的邻域内可微，记无约束梯度为 $\mathbf{G}$。若只改变 $\theta_k$，每个矩阵元素的变化率组成矩阵 $\mathbf{S}_k=\partial \mathbf{X}/\partial\theta_k$。由链式法则，

$$
\frac{\partial \left(f\circ \mathbf{X}\right)}{\partial\theta_k}
=\left\langle \mathbf{G},\mathbf{S}_k\right\rangle_{\mathrm{F}}.
$$ {#eq-ma-struct-deriv}

若参数直接出现在若干位置，$\mathbf{S}_k$ 在这些位置取一，其他位置取零。内积就把这些位置的贡献相加。如果有的元素等于 $-\theta_k$ 或 $2\theta_k$，相应位置的系数也要改为 $-1$ 或 $2$。

另一方面，若所有允许的扰动构成线性子空间 $V$，受限梯度 $\mathbf{G}_V$ 必须属于 $V$，并对每个 $\mathbf{H}\in V$ 满足

$$
\left\langle \mathbf{G}_V,\mathbf{H}\right\rangle_{\mathrm{F}}=\left\langle \mathbf{G},\mathbf{H}\right\rangle_{\mathrm{F}}.
$$ {numbered=false}

这等价于 $\mathbf{G}-\mathbf{G}_V$ 与 $V$ 正交。因此 $\mathbf{G}_V$ 是 $\mathbf{G}$ 到 $V$ 的正交投影。特别地，若一组非零的 $\mathbf{S}_k$ 两两正交且张成 $V$，则投影公式为

$$
\mathbf{G}_V=\sum_k
\frac{\left\langle \mathbf{G},\mathbf{S}_k\right\rangle_{\mathrm{F}}}{\left\lVert \mathbf{S}_k\right\rVert_{\mathrm{F}}^2}\mathbf{S}_k.
$$ {numbered=false}

分子就是参数偏导数。分母描述单位参数增量在矩阵空间里造成了多大的变化。若这些方向不正交，就需要解相应的格拉姆方程组，不能逐项除以各自的长度平方。

::: example {#exa-mc-tied title="同一个变化率，两个不同的数"}
设 $f\left(\mathbf{X}\right)=\left\langle \mathbf{G},\mathbf{X}\right\rangle_{\mathrm{F}}$，其中

$$
\mathbf{G}=\begin{bmatrix}1&2\\4&5\end{bmatrix},\quad
\mathbf{X}\left(\theta\right)=\begin{bmatrix}1&\theta\\\theta&1\end{bmatrix}.
$$ {numbered=false}

直接代入得到 $f\left(\mathbf{X}\left(\theta\right)\right)=6+6\theta$，所以参数偏导数为 $6$。允许的方向由 $\mathbf{S}=\begin{bmatrix}0&1\\1&0\end{bmatrix}$ 张成。由于 $\left\lVert \mathbf{S}\right\rVert_{\mathrm{F}}^2=2$，投影为 $3\mathbf{S}$。它与 $\mathbf{S}$ 的内积恰好为 $6$。若将两个位置都填成 $6$ 再取内积，会重复计算一次。
:::

::: proposition {#prop-ma-struct-grad title="对称、对角与托普利茨矩阵的独立参数偏导数"}
设实方阵 $\mathbf{X}$ 的无约束梯度为 $\mathbf{G}$。用 $\mathbf{D}$ 表示把每个独立参数的偏导数填回它所占的所有位置得到的矩阵，固定位置填零。以下三种结构均按每组位置共用一个参数来表示。

1. 实对称矩阵中，上下三角的镜像位置共用参数。记 $\circ$ 为逐元素乘积，则

$$
\mathbf{D}=\mathbf{G}+\mathbf{G}^{\mathsf{T}}-\mathbf{G}\circ \mathbf{I}.
$$ {#eq-ma-sym-deriv}

2. 对角矩阵中，$\mathbf{D}=\mathbf{G}\circ \mathbf{I}$。
3. 托普利茨矩阵（Toeplitz matrix）中，$X_{ij}=\theta_{j-i}$，每个参数的偏导数为相应对角线上 $G_{ij}$ 的和。若另有对称约束，主对角线以外还要加上镜像对角线的贡献。
:::

::: proof
记 $\mathbf{E}_{ij}=\mathbf{e}_i\mathbf{e}_j^{\mathsf{T}}$。对称矩阵的一个非对角参数对应方向 $\mathbf{E}_{ij}+\mathbf{E}_{ji}$，内积给出 $G_{ij}+G_{ji}$。对角参数的方向只有 $\mathbf{E}_{ii}$，贡献为 $G_{ii}$，故从两矩阵之和中扣除一次对角项。若只允许对角扰动，则保留这些对角项即可。

托普利茨矩阵的参数方向在 $j-i=k$ 的全部位置上为一，其余为零。代入 @ref(eq-ma-struct-deriv) 就得到沿该对角线的和。对称时把两条对角线的指示矩阵相加，主对角线单独计一次。
:::

**怎样得到受限梯度**　对称矩阵空间中，一个非对角参数占两个位置，对角参数占一个位置，投影为 $\left(\mathbf{G}+\mathbf{G}^{\mathsf{T}}\right)/2$。对角矩阵空间中投影恰等于 $\mathbf{D}$。托普利茨矩阵空间中则把每组的和除以位置数，即在同组位置填入平均值。三者都可以用 @ref(ex-mc-invisible-skew) 中的内积思路验算。

::: exercise {#ex-mc-toeplitz-mean title="一条副对角线与它的镜像"}
设无约束梯度为

$$
\mathbf{G}=\begin{bmatrix}1&2&3\\4&5&6\\7&12&0\end{bmatrix}.
$$ {numbered=false}

若只允许实对称托普利茨扰动，按离主对角线的距离 $0,1,2$ 排列，求三个独立参数的偏导数，再求受限梯度。

**提示**　三个参数分别占据几个位置？用全一矩阵作一次方向检验。
:::

::: solution {fold="closed"}
主对角线贡献 $1+5+0=6$。距离一的四项贡献 $2+4+6+12=24$，距离二的两项贡献 $3+7=10$。依次除以 $3,4,2$，得到投影

$$
\mathbf{G}_V=\begin{bmatrix}2&6&5\\6&2&6\\5&6&2\end{bmatrix}.
$$ {numbered=false}

三个参数同时以单位速度增加时，变化率为 $6+24+10=40$。将投影矩阵的九项求和也得 $40$。
:::

**对称变量的驻点**　取 $f\left(\mathbf{X}\right)=\tr\left(\mathbf{A}\mathbf{X}\right)$。无约束梯度为 $\mathbf{A}^{\mathsf{T}}$，故 @ref(eq-ma-sym-deriv) 给出 $\mathbf{D}=\mathbf{A}+\mathbf{A}^{\mathsf{T}}-\mathbf{A}\circ \mathbf{I}$。若 $f\left(\mathbf{X}\right)=\log\det \mathbf{X}$，$\mathbf{X}$ 对称且行列式为正，则

$$
\mathbf{D}=2\mathbf{X}^{-1}-\mathbf{X}^{-1}\circ \mathbf{I}.
$$ {numbered=false}

这时对称空间的梯度是 $\mathbf{X}^{-1}$。无论采用参数偏导还是受限梯度，驻点条件都等价于 $\mathbf{G}+\mathbf{G}^{\mathsf{T}}=0$。若 $\mathbf{G}$ 本来就对称，则进一步等价于 $\mathbf{G}=0$。例如 @ref(sec-ma-applications) 的高斯协方差估计中，目标为 $\log\det\Sigma+\tr\left(\mathbf{T}\Sigma^{-1}\right)$，其中 $\mathbf{T}$ 对称。由 @ref(tab-ma-mat-grads)，在正定点得到的梯度 $\Sigma^{-1}-\Sigma^{-1}\mathbf{T}\Sigma^{-1}$ 已对称，可直接令它为零求驻点。

### 复变量的两个偏导与一个实梯度

设 $z=x+\mathrm{i}y$。函数 $f$ 可以取复值，假设它作为实变量 $\left(x,y\right)$ 的函数可微。把 $\dif z=\dif x+\mathrm{i}\dif y$ 和 $\dif\bar z=\dif x-\mathrm{i}\dif y$ 相加、相减，解出 $\dif x,\dif y$，再代入 $f_x\,\dif x+f_y\,\dif y$。所得两个系数称为 Wirtinger 偏导数 [@petersen-matrix-cookbook]。

$$
\begin{aligned}
\frac{\partial f}{\partial z}&=\tfrac12\left(f_x-\mathrm{i}f_y\right),\\
\frac{\partial f}{\partial\bar z}&=\tfrac12\left(f_x+\mathrm{i}f_y\right).
\end{aligned}
$$ {#eq-ma-wirtinger}

计算时可把 $z,\bar z$ 当作形式上独立的变量。实际扰动仍满足 $\dif\bar z=\overline{\dif z}$。沿实参数 $t$ 的路径 $z\left(t\right)$，链式法则为

$$
\frac{\dif f}{\dif t}
=\frac{\partial f}{\partial z}z'
+\frac{\partial f}{\partial\bar z}\overline{z'}.
$$ {numbered=false}

当 $f$ 全纯时，第二项的系数为零。若 $f$ 还取实值，则 $f_x,f_y$ 都为实数，$f_x+\mathrm{i}f_y=0$ 迫使二者都为零。所以在连通开集上，处处全纯的实值函数只能是常数。实际优化中的实值损失往往需要同时考虑两项。

对复矩阵 $\mathbf{Z}=\mathbf{U}+\mathrm{i}\mathbf{V}$ 逐元素应用 @ref(eq-ma-wirtinger)。本章用 $\overline{\mathbf{Z}}$ 表示逐项共轭，$\mathbf{Z}^{\mathsf{H}}$ 表示共轭转置，二者的形状可能不同。若 $f$ 取实值，在复矩阵空间上采用实内积 $\operatorname{Re}\tr\left(\mathbf{G}^{\mathsf{H}}\mathbf{H}\right)$。由实部和虚部的两个梯度得

$$
\begin{aligned}
\nabla_{\mathbf{Z}}f
&=\nabla_{\mathbf{U}}f+\mathrm{i}\nabla_{\mathbf{V}}f\\
&=2\frac{\partial f}{\partial\overline{\mathbf{Z}}}.
\end{aligned}
$$ {#eq-ma-complex-grad}

事实上，展开 $\operatorname{Re}\tr\left(\left(\nabla_{\mathbf{Z}}f\right)^{\mathsf{H}}\dif \mathbf{Z}\right)$，恰得 $\left\langle\nabla_{\mathbf{U}}f,\dif \mathbf{U}\right\rangle_{\mathrm{F}}+\left\langle\nabla_{\mathbf{V}}f,\dif \mathbf{V}\right\rangle_{\mathrm{F}}$。所以当梯度非零时，把它按弗罗贝尼乌斯范数单位化就得到最速上升的单位方向。使用其他复梯度约定时，先比较微分中的系数。

::: example {#exa-mc-complex-energy title="沿实轴和虚轴分别检查因子二"}
对 $f\left(\mathbf{Z}\right)=\tr\left(\mathbf{Z}\mathbf{Z}^{\mathsf{H}}\right)$，每项为 $z\bar z$，对 $z$ 和 $\bar z$ 的偏导分别为 $\bar z$ 和 $z$，故梯度为 $2\mathbf{Z}$。当某一元素等于 $1+2\mathrm{i}$ 时，单独给它加 $t$ 或 $\mathrm{i}t$，模平方分别增加 $2t+t^2$ 或 $4t+t^2$。两个一次项系数恰是 $2+4\mathrm{i}$ 的实部和虚部。实验 6 同时检验这个例子与 @ref(exa-mc-tied)。
:::

### 分开计算复二次型中两处变量的贡献

设 $\mathbf{X}\in\CC^{m\times n}$，$\mathbf{A}$ 是 $m$ 阶复常矩阵。令 $\mathbf{G}=\mathbf{X}^{\mathsf{H}}\mathbf{A}\mathbf{X}$，$h=\det \mathbf{G}$。即使 $h$ 取复值，行列式仍是矩阵元素的多项式，@ref(eq-ma-jacobi) 的余子式公式仍成立。记 $\mathbf{C}=\adj \mathbf{G}$，将

$$
\dif \mathbf{G}=\left(\dif\overline{\mathbf{X}}\right)^{\mathsf{T}}\mathbf{A}\mathbf{X}+\mathbf{X}^{\mathsf{H}}\mathbf{A}\,\dif \mathbf{X}
$$ {numbered=false}

代入 $\dif h=\tr\left(\mathbf{C}\,\dif \mathbf{G}\right)$，把两种扰动分别移至最右边，得到

$$
\begin{aligned}
\dif h&=\tr\left(\mathbf{C}\mathbf{X}^{\mathsf{H}}\mathbf{A}\,\dif \mathbf{X}\right)\\
&\quad+\tr\left(\left(\mathbf{A}\mathbf{X}\mathbf{C}\right)^{\mathsf{T}}\dif\overline{\mathbf{X}}\right).
\end{aligned}
$$ {numbered=false}

读取偏导系数时使用普通转置。若 $\mathbf{G}$ 可逆，令 $\mathbf{K}=\mathbf{G}^{-1}$，则 $\mathbf{C}=h\mathbf{K}$，于是

$$
\begin{aligned}
\frac{\partial h}{\partial \mathbf{X}}
&=h\left(\mathbf{K}\mathbf{X}^{\mathsf{H}}\mathbf{A}\right)^{\mathsf{T}},\\
\frac{\partial h}{\partial\overline{\mathbf{X}}}
&=h\mathbf{A}\mathbf{X}\mathbf{K}.
\end{aligned}
$$ {#eq-ma-complex-det-deriv}

当 $\mathbf{G}$ 奇异时，直接使用上面的 $\mathbf{C}$。仅有 $\mathbf{X}$ 满列秩还不够。例如 $\mathbf{A}=\diag\left(1,-1\right)$、$\mathbf{X}=\begin{bmatrix}1\\1\end{bmatrix}$ 时 $\mathbf{G}=0$。若 $\mathbf{A}$ 为埃尔米特矩阵，则 $\mathbf{G}$ 也为埃尔米特矩阵，$h$ 为实值。在这个条件下可按实值目标的约定读出梯度 $2\mathbf{A}\mathbf{X}\mathbf{C}$。复矩阵求逆的实数实现另见 @ref(sec-ma-real-complex-inv)。

## 从标量梯度到线性算子

### 矩阵函数的弗雷歇导数

@ref(sec-ma-matrix-functions) 说明了怎样定义矩阵函数。现在给定 $\mathbf{A}$ 和误差 $\mathbf{E}$，要估计整个输出矩阵会改变多少。输出的各个分量都有自己的微分，可以把这些微分合在同一个线性映射里。

::: definition {#def-ma-frechet title="矩阵函数的 Fréchet 导数"}
设 $F$ 在 $\CC^{n\times n}$ 的开集上取值于 $\CC^{n\times n}$。若存在复线性算子 $L_F\left(\mathbf{A},\cdot\right)$，当 $\mathbf{E}$ 趋于零时有

$$
\begin{aligned}
&F\left(\mathbf{A}+\mathbf{E}\right)-F\left(\mathbf{A}\right)\\
&=L_F\left(\mathbf{A},\mathbf{E}\right)+o\left(\left\lVert \mathbf{E}\right\rVert_{\mathrm{F}}\right),
\end{aligned}
$$ {#eq-ma-frechet}

则这个算子是 $F$ 在 $\mathbf{A}$ 处的弗雷歇导数。它作用在 $\mathbf{E}$ 上的值也记为 $DF\left(\mathbf{A}\right)\left[\mathbf{E}\right]$。实矩阵空间中相应要求实线性。
:::

这里的线性性取决于标量域。逐项共轭是实线性映射，但将输入乘 $\mathrm{i}$ 后输出会乘 $-\mathrm{i}$，所以它没有上述复线性导数。上一节的实值损失则一直在实向量空间中求微分。

::: example {#ex-mc-square title="矩阵平方映射的微分"}
设 $F\left(\mathbf{X}\right)=\mathbf{X}^2$，则

$$
\begin{aligned}
&F\left(\mathbf{X}+\mathbf{H}\right)-F\left(\mathbf{X}\right)\\
&=\mathbf{X}\mathbf{H}+\mathbf{H}\mathbf{X}+\mathbf{H}^2.
\end{aligned}
$$ {numbered=false}

由于 $\left\lVert \mathbf{H}^2\right\rVert_{\mathrm{F}}\le\left\lVert \mathbf{H}\right\rVert_{\mathrm{F}}^2$，前两项给出线性映射。取 $\mathbf{X}=\diag\left(1,2\right)$，$\mathbf{H}=\mathbf{E}_{12}$。此时 $\mathbf{X}\mathbf{H}=\mathbf{H}$，$\mathbf{H}\mathbf{X}=2\mathbf{H}$，故导数作用在 $\mathbf{H}$ 上得到 $3\mathbf{H}$。直接写成 $2\mathbf{X}\mathbf{H}$ 会少一项 $\mathbf{H}$。
:::

::: exercise {#ex-mc-square-check title="可交换扰动下的方向导数"}
沿用上例，改取 $\mathbf{H}=\diag\left(0,1\right)$，能否把平方映射的导数写成 $2\mathbf{X}\mathbf{H}$？若要求这一简写对每个扰动都成立，$\mathbf{X}$ 必须满足什么条件？

**提示**　先要求 $\mathbf{X}$ 与每个 $\mathbf{E}_{ii}$ 交换，再考虑 $\mathbf{E}_{ij}$。
:::

::: solution {fold="closed"}
两对角阵交换，故 $\mathbf{X}\mathbf{H}+\mathbf{H}\mathbf{X}=2\mathbf{X}\mathbf{H}=\diag\left(0,4\right)$。若简写对所有 $\mathbf{H}$ 成立，则 $\mathbf{X}$ 与所有矩阵交换。与每个 $\mathbf{E}_{ii}$ 交换迫使第 $i$ 行和第 $i$ 列的非对角元都为零。此时 $\mathbf{X}$ 是对角阵，与 $\mathbf{E}_{ij}$ 交换又要求 $X_{ii}=X_{jj}$。所以 $\mathbf{X}$ 必须是单位阵的标量倍数，这一条件也充分。
:::

### 分块指数怎样同时给出函数值和导数

对正整数次幂，把因子中恰好一个 $\mathbf{A}$ 换成 $\mathbf{E}$，就是导数的一项。由 @ref(ex-ma-86) 可知

$$
D\left(\mathbf{A}^k\right)\left[\mathbf{E}\right]=\sum_{j=0}^{k-1}\mathbf{A}^j\mathbf{E}\mathbf{A}^{k-1-j}.
$$ {numbered=false}

同样的和也出现在分块上三角矩阵的幂中。这给出一种计算矩阵指数导数的方法。

::: proposition {#prop-mc-exp-block title="矩阵指数的分块公式与积分公式"}
令 $\mathbf{A},\mathbf{E}$ 为同阶方阵，记 $\mathbf{L}=D\exp\left(\mathbf{A}\right)\left[\mathbf{E}\right]$，则

$$
\begin{gathered}
\exp\begin{bmatrix}\mathbf{A}&\mathbf{E}\\0&\mathbf{A}\end{bmatrix}
=\begin{bmatrix}\mathrm{e}^{\mathbf{A}}&\mathbf{L}\\0&\mathrm{e}^{\mathbf{A}}\end{bmatrix},\\
\mathbf{L}=\int_0^1\mathrm{e}^{\left(1-s\right)\mathbf{A}}\mathbf{E}\mathrm{e}^{s\mathbf{A}}\,\dif s.
\end{gathered}
$$ {#eq-ma-frechet-exp}
:::

::: proof
**比较幂级数**　记左边的分块指数中的原矩阵为 $\mathbf{M}$。令 $\mathbf{B}_k$ 为 $\mathbf{M}^k$ 的右上块。由 $\mathbf{M}^{k+1}=\mathbf{M}^k\mathbf{M}$ 得

$$
\mathbf{B}_0=0,\quad \mathbf{B}_{k+1}=\mathbf{A}^k\mathbf{E}+\mathbf{B}_k\mathbf{A}.
$$ {numbered=false}

这与幂函数导数的乘积递推相同，初值也相同。因此 $\mathbf{B}_k=D\left(\mathbf{A}^k\right)\left[\mathbf{E}\right]$。在 $\left\lVert \mathbf{A}\right\rVert_2\le r$ 的球内，微分项除以 $k!$ 后的谱范数至多为 $r^{k-1}\left\lVert \mathbf{E}\right\rVert_2/\left(k-1\right)!$，从 $k=1$ 起可求和。故能逐项求导，得到指数的右上块为 $\mathbf{L}$。

**求右上块**　记 $\mathrm{e}^{t\mathbf{M}}$ 的右上块为 $\mathbf{Y}\left(t\right)$。根据 @ref(prop-ma-expm)，把分块微分方程的右上块单独写出，有

$$
\mathbf{Y}'=\mathbf{A}\mathbf{Y}+\mathbf{E}\mathrm{e}^{t\mathbf{A}},\quad \mathbf{Y}\left(0\right)=0.
$$ {numbered=false}

左乘 $\mathrm{e}^{-t\mathbf{A}}$ 后，乘积法则给出

$$
\frac{\dif}{\dif t}\left(\mathrm{e}^{-t\mathbf{A}}\mathbf{Y}\right)
=\mathrm{e}^{-t\mathbf{A}}\mathbf{E}\mathrm{e}^{t\mathbf{A}}.
$$ {numbered=false}

从零积到一，再左乘 $\mathrm{e}^{\mathbf{A}}$，即得 $\mathbf{Y}\left(1\right)=\mathbf{L}$ 的积分表示。
:::

若 $\mathbf{A}\mathbf{E}=\mathbf{E}\mathbf{A}$，则 $\mathbf{E}$ 也与 $\mathbf{A}$ 的指数交换，积分中的矩阵恒为 $\mathrm{e}^{\mathbf{A}}\mathbf{E}$。一般情形不能把 $\mathbf{E}$ 从两侧指数之间移走。对角矩阵上的非交换例子和差分误差见 @ref(ex-ma-88)。

### 单特征值与单位特征向量的变化率

特征向量可以任意缩放。要研究其导数，先固定长度和局部符号。例如 $\mathbf{A}\left(t\right)$ 恒为对角阵时，若随意把同一单位特征向量反复换号，差商就不能反映矩阵本身的变化。以下只讨论实对称矩阵的单特征值。

::: proposition {#prop-ma-eig-diff title="单特征值与特征向量的一阶微分"}
设 $\mathbf{A}\left(t\right)$ 为连续可微的实对称矩阵族。在 $t_0$ 处，取一组标准正交特征向量 $\mathbf{v}_j$，对应特征值为 $\lambda_j$，其中 $\lambda_i$ 为单特征值。则在 $t_0$ 附近可选取连续可微的特征对 $\lambda_i\left(t\right),\mathbf{v}_i\left(t\right)$，使向量长度为一且与 $\mathbf{v}_i\left(t_0\right)$ 的内积为正。下式各量均取在 $t_0$ 处。

$$
\begin{aligned}
\lambda_i'&=\mathbf{v}_i^{\mathsf{T}}\mathbf{A}'\mathbf{v}_i,\\
\mathbf{v}_i'&=\sum_{j\ne i}
\frac{\mathbf{v}_j^{\mathsf{T}}\mathbf{A}'\mathbf{v}_i}{\lambda_i-\lambda_j}\mathbf{v}_j\\
&=\left(\lambda_i\mathbf{I}-\mathbf{A}\right)^+\mathbf{A}'\mathbf{v}_i.
\end{aligned}
$$ {#eq-ma-eig-diff}

第一式称为 Hellmann–Feynman 公式。其余特征值之间允许相等。
:::

::: proof
**局部可微性**　把 $\mathbf{A}\left(t\right)\mathbf{v}-\lambda \mathbf{v}=0$ 与 $\left(\mathbf{v}^{\mathsf{T}}\mathbf{v}-1\right)/2=0$ 合成 $n+1$ 个方程。固定 $t=t_0$，对未知量 $\left(\mathbf{v},\lambda\right)$ 的增量 $\left(\mathbf{h},\mu\right)$ 线性化。若增量在该线性映射的核内，就有

$$
\begin{aligned}
\left(\mathbf{A}-\lambda_i\mathbf{I}\right)\mathbf{h}-\mu \mathbf{v}_i&=0,\\
\mathbf{v}_i^{\mathsf{T}}\mathbf{h}&=0.
\end{aligned}
$$ {numbered=false}

左乘第一式以 $\mathbf{v}_i^{\mathsf{T}}$ 可知 $\mu=0$。因 $\lambda_i$ 单重，第一式迫使 $\mathbf{h}$ 平行于 $\mathbf{v}_i$，第二式又使二者正交，故 $\mathbf{h}=0$。该线性映射在同维空间之间可逆。由隐函数定理，经过给定特征对的局部分支连续可微。将邻域取得足够小，所要求的内积即为正。

**特征值的导数**　对特征方程求导，得

$$
\mathbf{A}'\mathbf{v}_i+\mathbf{A}\mathbf{v}_i'
=\lambda_i'\mathbf{v}_i+\lambda_i\mathbf{v}_i'.
$$ {numbered=false}

左乘 $\mathbf{v}_i^{\mathsf{T}}$，由对称性有 $\mathbf{v}_i^{\mathsf{T}}\mathbf{A}=\lambda_i\mathbf{v}_i^{\mathsf{T}}$，含 $\mathbf{v}_i'$ 的项抵消，即得第一式。

**特征向量的导数**　归一化条件给出 $\mathbf{v}_i^{\mathsf{T}}\mathbf{v}_i'=0$。对 $j\ne i$，左乘求导后的方程以 $\mathbf{v}_j^{\mathsf{T}}$，得到

$$
\left(\lambda_i-\lambda_j\right)\mathbf{v}_j^{\mathsf{T}}\mathbf{v}_i'
=\mathbf{v}_j^{\mathsf{T}}\mathbf{A}'\mathbf{v}_i.
$$ {numbered=false}

分母均非零，按正交基展开便得到第二式。算子 $\lambda_i\mathbf{I}-\mathbf{A}$ 的伪逆在 $\mathbf{v}_i$ 上为零，在 $\mathbf{v}_j$ 上乘以 $1/\left(\lambda_i-\lambda_j\right)$，故也得到最后一式。
:::

对 $n\ge2$，记 $\delta=\displaystyle\min_{j\ne i}\left\lvert\lambda_i-\lambda_j\right\rvert$。由伪逆的谱范数得 $\left\lVert \mathbf{v}_i'\right\rVert_2\le\left\lVert \mathbf{A}'\right\rVert_2/\delta$。间隔越小，可能的变化越快。若 $\mathbf{A}'\mathbf{v}_i$ 与 $\mathbf{v}_i$ 平行，分子中的交叉内积全为零，特征向量的一阶变化仍为零。

::: exercise {#ex-mc-gap-rate title="特征值不动时，方向是否也不动"}
设 $g>0$，$\mathbf{A}\left(t\right)=\begin{bmatrix}1+g&t\\t&1\end{bmatrix}$。取零点处第一分量为正的单位主特征向量。求 $t=0$ 时最大特征值和相应单位向量的一阶导数。若令 $g=0$，最大特征值还可微吗？

**提示**　检查 $\mathbf{A}'\left(0\right)$ 的对角元和非对角元分别出现在 @ref(eq-ma-eig-diff) 的哪里。
:::

::: solution {fold="closed"}
在零点取 $\mathbf{v}_1=\mathbf{e}_1,\mathbf{v}_2=\mathbf{e}_2$，间隔为 $g$。由于 $\mathbf{A}'\left(0\right)$ 对角元为零，最大特征值导数为零。非对角元为一，故 $\mathbf{v}_1'\left(0\right)=\mathbf{e}_2/g$。实验 7 将间隔从 $1$ 缩到 $0.01$，单位向量的变化速率从 $1$ 增至 $100$。

若 $g=0$，两个特征值分支为 $1+t,1-t$，按大小排序后最大值为 $1+\left\lvert t\right\rvert$，在原点不可微。两条未排序的分支却各自可微。重根处应先说明跟踪哪一个量，再讨论其变化率。
:::
