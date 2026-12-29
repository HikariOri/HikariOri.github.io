---
id: ch-ma-nonnegative-frontiers
title: "非负矩阵、结构化矩阵、随机矩阵与现代应用"
---

# 非负矩阵、结构化矩阵、随机矩阵与现代应用

一名旅客在两个站点间往返，每步必到另一个站点。若起点等概率地取两个站点，分布始终不变。若从第一个站点出发，分布却永远在两个状态之间交替。为什么同一个转移矩阵既有唯一的平稳分布，又不能使所有初始分布趋于它？

本章先从矩阵幂读出有向图中的行走路线，再考察矩阵的稀疏性和对角线结构，最后用图拉普拉斯矩阵判断连通性。需要复习的工具是 @ref(thm-ma-neumann-gelfand) 中的谱半径公式和级数、@ref(thm-ma-jordan) 中的若尔当块以及 @ref(thm-ma-courant-fischer) 中的变分原理。后半章讨论随机矩阵、矩阵几何与应用。

## 非负矩阵、结构化矩阵与谱图理论 {#sec-ma-nonnegative-structured}

### 从正元素到有向图

对实方阵 $\mathbf{A}=\left(a_{ij}\right)$，本节用 $\mathbf{A}\ge0$ 表示每个 $a_{ij}\ge0$，用 $\mathbf{A}>0$ 表示每个 $a_{ij}>0$。向量不等式也逐分量理解。半正定性 $\mathbf{A}\succeq0$ 则要求实对称矩阵的二次型处处非负。考察下列两个矩阵 [@horn-johnson-matrix]。

$$
\mathbf{S}=\begin{bmatrix}0&1\\1&0\end{bmatrix},\qquad
\mathbf{L}=\begin{bmatrix}1&-1\\-1&1\end{bmatrix}.
$$ {numbered=false}

$\mathbf{S}$ 逐项非负，却有特征值 $-1$。$\mathbf{L}$ 有负元素，但二次型为 $\left(x_1-x_2\right)^2$。这两个例子分别否定了两个方向的蕴涵。

::: definition {#def-ma-primitive title="不可约与本原"}
设 $\mathbf{A}\ge0$ 为 $n$ 阶方阵，$n\ge1$。若 $a_{ij}>0$，就从顶点 $i$ 向顶点 $j$ 画一条有向边。若每个顶点都能沿有向边到达其他各点，称图强连通，称 $\mathbf{A}$ 不可约（irreducible）。若存在同一个正整数 $k$ 使 $\mathbf{A}^k>0$，称 $\mathbf{A}$ 本原（primitive）。
:::

对 $k\ge1$，$\left(\mathbf{A}^k\right)_{ij}$ 是从 $i$ 到 $j$ 恰走 $k$ 步的所有走法的权重之和，每条走法的权重是沿途边权的乘积。顶点和边可以重复。该结论由矩阵乘法按最后一步归纳可得。由于各项非负，有一种这样的走法就能使该元素严格为正。

若从某个顶点出发只能到达真子集（计入起点），把这个子集排在最后，就得到左下块为零的非平凡分块上三角矩阵。反过来，出现这样的零块时，后组顶点无法到达前组。由此得到不可约性的等价判据，即不能通过同时置换行列化为这种形式。

::: example {#exa-ma-alternating title="互相可达与同时可达"}
章首的转移矩阵是 $\mathbf{S}$。从一个站点到另一个站点需要奇数步，回到原点需要偶数步。它不可约，但不本原。若每步有一半概率原地等候，转移矩阵变为 $\left(\mathbf{I}_2+\mathbf{S}\right)/2$，一步就能从任意起点到达任意终点。
:::

### 谱半径为什么是特征值

::: theorem {#thm-ma-pf title="佩龙–弗罗贝尼乌斯定理（Perron–Frobenius theorem）"}
设 $\mathbf{A}\ge0$，记 $r=\rho\left(\mathbf{A}\right)$。

1. 存在非零向量 $\mathbf{v}\ge0$ 满足 $\mathbf{A}\mathbf{v}=r\mathbf{v}$。
2. 若 $\mathbf{A}$ 不可约且非零，则 $r>0$ 是代数单根，有严格正的左、右特征向量。所有非负右特征向量都是同一个正向量的正倍数。
3. 若 $\mathbf{A}$ 本原，则其余特征值的模都严格小于 $r$。
4. 对任意 $\mathbf{x}>0$，令 $q_i=\left(\mathbf{A}\mathbf{x}\right)_i/x_i$，则有科拉茨–维兰特界（Collatz–Wielandt bounds）

$$
\min_i q_i\le r\le\max_i q_i.
$$ {#eq-ma-pf-bounds}

取 $\mathbf{x}=\mathbf{1}$（分量全为一的列向量），上下界就是最小与最大行和。
:::

::: proof
**构造非负特征向量**　先取满足 $\left|\lambda\right|=r$ 的特征值和相应的复特征向量 $\mathbf{z}$。将它缩放到最大分量模为一。逐项取模得 $\mathbf{u}=\left|\mathbf{z}\right|$，于是

$$
0\le \mathbf{u}\le\mathbf{1},\qquad
\mathbf{A}\mathbf{u}\ge\left|\mathbf{A}\mathbf{z}\right|=r\mathbf{u}.
$$ {numbered=false}

对实数 $t>r$，由 @ref(thm-ma-neumann-gelfand) 得

$$
\begin{aligned}
\mathbf{y}\left(t\right)&=\left(t\mathbf{I}-\mathbf{A}\right)^{-1}\mathbf{1}\\
&=\sum_{k=0}^\infty\frac{\mathbf{A}^k\mathbf{1}}{t^{k+1}}
\ge\frac{\mathbf{u}}{t-r}.
\end{aligned}
$$ {numbered=false}

最后一步用到 $\mathbf{A}^k\mathbf{1}\ge r^k\mathbf{u}$，其中第零项直接由 $\mathbf{1}\ge \mathbf{u}$ 得到。当 $t$ 从右侧趋于 $r$ 时，$\left\|\mathbf{y}\left(t\right)\right\|_1$ 趋于无穷。将 $\mathbf{y}\left(t\right)$ 除以这个范数，所得向量非负且分量和为一。取 $t_j=r+1/j$，其中 $j$ 为正整数。在这个紧集中，归一化向量列有收敛子列，记极限为 $\mathbf{v}$。把 $\left(t\mathbf{I}-\mathbf{A}\right)\mathbf{y}\left(t\right)=\mathbf{1}$ 同除以该范数再取极限，即得 $\mathbf{A}\mathbf{v}=r\mathbf{v}$，且 $\mathbf{v}$ 的分量和仍为一。

**严格正性与唯一方向**　设 $\mathbf{A}$ 不可约且非零。任一非负特征向量若有一个零分量，特征方程在这一行说明其所有出邻点的分量也为零。沿边传播将得到零向量，矛盾。故 $\mathbf{v}>0$，又因 $\mathbf{A}$ 至少有一个正元素，$r>0$。转置将边反向，强连通性不变，故也有 $\mathbf{w}>0$ 满足 $\mathbf{w}^{\mathsf{T}}\mathbf{A}=r\mathbf{w}^{\mathsf{T}}$。若 $\mathbf{A}\mathbf{x}=\mu\mathbf{x}$ 且 $\mathbf{x}>0$，左乘 $\mathbf{w}^{\mathsf{T}}$ 就得到 $\mu=r$。

对 $r$ 的任意实特征向量 $\mathbf{x}$，取 $\displaystyle c=\min_i x_i/v_i$。则 $\mathbf{x}-c\mathbf{v}$ 非负且至少一个分量为零，只能为零。对复特征向量分别考察实部和虚部，得到特征空间为一维。

**代数单重性**　若 $r$ 仍有长度至少为二的若尔当链，适当缩放后有 $\left(\mathbf{A}-r\mathbf{I}\right)\mathbf{h}=\mathbf{v}$。左乘 $\mathbf{w}^{\mathsf{T}}$ 得 $0=\mathbf{w}^{\mathsf{T}}\mathbf{v}>0$，矛盾。

**排除同模特征值**　若 $\mathbf{A}^k>0$，则 $\mathbf{A}$ 不可约且非零。沿用开头的 $\mathbf{z},\mathbf{u}$，向量 $\mathbf{A}^k\mathbf{u}-r^k\mathbf{u}$ 非负且与 $\mathbf{w}$ 正交，故为零。因此每行都有

$$
\left|\left(\mathbf{A}^k\mathbf{z}\right)_i\right|=\left(\mathbf{A}^k\mathbf{u}\right)_i.
$$ {numbered=false}

左侧是所有 $z_j$ 的严格正权重组合的模。三角不等式取等意味着所有非零分量同相。乘以同一单位复数后，$\mathbf{z}$ 成为非负向量，故其特征值只能是 $r$。

**上下界**　对一般非负矩阵，将第一步用于 $\mathbf{A}^{\mathsf{T}}$，得到非零非负左特征向量 $\mathbf{w}$。令 $a=\min_i q_i$、$b=\max_i q_i$。将 $a\mathbf{x}\le \mathbf{A}\mathbf{x}\le b\mathbf{x}$ 左乘 $\mathbf{w}^{\mathsf{T}}$，再除以正数 $\mathbf{w}^{\mathsf{T}}\mathbf{x}$，即得结论。
:::

::: example {#exa-ma-pf-tighten title="用一次矩阵乘法改进行和界"}
取 $\mathbf{A}=\begin{bmatrix}1&2\\1&1\end{bmatrix}$。行和给出 $2\le r\le3$。再取 $\mathbf{x}=\mathbf{A}\mathbf{1}$，则 $\mathbf{x}$ 的分量为 $3,2$，$\mathbf{A}\mathbf{x}$ 的分量为 $7,5$。新界为 $7/3\le r\le5/2$，确实夹住特征值 $1+\sqrt2$。
:::

::: exercise {#ex-ma-pf-reducible title="为什么要假设不可约"}
考察 $\mathbf{A}=\begin{bmatrix}1&1\\0&1\end{bmatrix}$。找出谱半径和对应的全部非负特征向量。哪几条加强结论失效？
:::

::: solution {fold="closed"}
谱半径为 $1$，是二重根。特征方程要求第二分量为零，故非负特征向量恰为第一坐标向量的正倍数。它们都不严格为正。图中从顶点 $2$ 无法到达顶点 $1$，所以不能使用不可约情形的结论。
:::

### 平稳分布与矩阵幂的极限 {#sec-ma-stochastic}

有限状态马尔可夫链（Markov chain）中，若 $p_{ij}$ 表示从状态 $i$ 到 $j$ 的一步转移概率，则 $\mathbf{P}\ge0$ 且 $\mathbf{P}\mathbf{1}=\mathbf{1}$，称 $\mathbf{P}$ 为行随机矩阵（row-stochastic matrix）。行概率向量按 $\mathbf{p}_{k+1}=\mathbf{p}_k\mathbf{P}$ 更新。若把分布写成列向量，则使用列随机矩阵 $\mathbf{C}=\mathbf{P}^{\mathsf{T}}$，有

$$
\mathbf{1}^{\mathsf{T}}\mathbf{C}=\mathbf{1}^{\mathsf{T}},\qquad
\mathbf{p}_{k+1}^{\mathsf{T}}=\mathbf{C}\mathbf{p}_k^{\mathsf{T}}.
$$ {numbered=false}

这里的「随机」描述概率归一化约束。@ref(sec-ma-rmt-geometry) 中的随机矩阵（random matrix）指元素为随机变量的矩阵，两种性质可以分别成立，也可以同时成立。

由行和界，$\rho\left(\mathbf{P}\right)=1$。平稳分布（stationary distribution）是满足 $\boldsymbol\pi \mathbf{P}=\boldsymbol\pi$ 的行概率向量。若 $\mathbf{P}$ 不可约，@ref(thm-ma-pf) 保证它唯一且严格为正。对章首的 $\mathbf{S}$，平稳分布为 $\begin{bmatrix}1/2&1/2\end{bmatrix}$，但 $\mathbf{S}^2=\mathbf{I}_2$，矩阵幂没有极限。

**何时消除周期**　不可约链中，状态 $i$ 的周期是所有正返回步数的最大公因数。若在某个状态周期为一，称这条不可约链非周期（aperiodic）。对有限不可约链，这等价于 $\mathbf{P}$ 本原。

为了说明这个等价关系，若 $\mathbf{P}^k>0$，则 $\mathbf{P}^{k+1}=\mathbf{P}\mathbf{P}^k>0$，每个状态都有两个相邻的返回步数。反过来，设某个状态的周期为一，取一个返回步数 $d$。所有返回步数模 $d$ 的余数构成加法封闭的有限集合，含零且每个余数的负元都能用重复相加得到。它是模 $d$ 的子群。由最大公因数为一和贝祖等式，这些余数覆盖所有剩余类。每类取一个返回步数，再任意加上 $d$ 的非负整数倍，便得到全部充分大的步数。任意两点之间都能先到这个状态，再返回若干步，最后去终点。点对只有有限多个，可统一选取足够大的步数，故相应的矩阵幂严格为正。

**幂的极限**　若 $\mathbf{P}$ 本原，令 $\mathbf{E}_0=\mathbf{1}\boldsymbol\pi$。则 $\mathbf{P}\mathbf{E}_0=\mathbf{E}_0\mathbf{P}=\mathbf{E}_0^2=\mathbf{E}_0$。在 $\mathbf{1}$ 张成的直线上 $\mathbf{P}-\mathbf{E}_0$ 为零，在 $\ker\boldsymbol\pi$ 上与 $\mathbf{P}$ 相同。这两个不变子空间互补。由 @ref(thm-ma-pf)，后一个限制的全部特征值模小于一，故

$$
\mathbf{P}^k-\mathbf{E}_0=\left(\mathbf{P}-\mathbf{E}_0\right)^k\to0,\qquad k\ge1.
$$ {numbered=false}

对 $n\ge2$，令 $s$ 为其余特征值模的最大值，称 $1-s$ 为绝对谱间隔。若 $s>0$，由若尔当块的幂可知误差至多为 $O\left(k^{h-1}s^k\right)$，其中 $h$ 为模等于 $s$ 的特征值所对应的最大块阶数。若 $s=0$，则 $\mathbf{P}-\mathbf{E}_0$ 幂零，有限步就达到极限。具体初值可能消去某个特征方向，见 @ref(ex-ma-115)。

::: exercise {#ex-ma-lazy-two title="增加停留概率后还会振荡吗"}
给章首的两个站点各加上停留概率 $a$，转移矩阵为 $\mathbf{P}=a\mathbf{I}_2+\left(1-a\right)\mathbf{S}$，$0\le a\le1$。从第一个站点出发，求第 $k$ 步两个站点概率之差，讨论振荡和收敛。
:::

::: solution {fold="closed"}
每一步将两概率之差乘以 $2a-1$，初始差为一。故第 $k$ 步的差为 $\left(2a-1\right)^k$（第零步直接取一）。当 $0<a<1/2$ 时，差交替变号并衰减。$a=1/2$ 时一步达到均匀分布。$1/2<a<1$ 时差单调趋零。$a=0$ 时永远交替，$a=1$ 时永远停在起点。
:::

网页排序（PageRank）在每一步以概率 $\alpha$ 沿链接走，以概率 $1-\alpha$ 重新均匀选择网页。用列随机约定，给没有出链的网页也先配上均匀概率列，得到 $\mathbf{C}$。当 $0<\alpha<1$ 时，

$$
\mathbf{G}=\alpha \mathbf{C}+\frac{1-\alpha}{n}\mathbf{1}\mathbf{1}^{\mathsf{T}}>0.
$$ {numbered=false}

因此 $\mathbf{G}$ 有唯一平稳概率列向量。对分量和为零的误差 $\mathbf{e}$，有 $\mathbf{G}\mathbf{e}=\alpha \mathbf{C}\mathbf{e}$。由 $\left\|\mathbf{C}\right\|_1=1$，一步后的误差范数不超过原来的 $\alpha$ 倍，实际衰减可以更快，见 @ref(ex-ma-119)。

### 非奇异 M 矩阵与非负解

设 $\mathbf{B}\ge0$，$s>\rho\left(\mathbf{B}\right)$，称 $\mathbf{A}=s\mathbf{I}-\mathbf{B}$ 为非奇异 M 矩阵（nonsingular M-matrix）。由 @ref(thm-ma-neumann-gelfand)，

$$
\mathbf{A}^{-1}=\frac1s\sum_{k=0}^\infty\left(\mathbf{B}/s\right)^k\ge0.
$$ {numbered=false}

所以当 $\mathbf{b}\le \mathbf{c}$ 时，$\mathbf{A}^{-1}\mathbf{b}\le \mathbf{A}^{-1}\mathbf{c}$。这说明离散方程的右端逐项增加时，解也不会减小。对列昂惕夫投入产出模型（Leontief model），若投入矩阵 $\mathbf{B}$ 的谱半径小于一，则需求 $\mathbf{d}\ge0$ 产生的总产出为 $\displaystyle\sum_{k=0}^\infty \mathbf{B}^k\mathbf{d}$。首项为最终需求，此后每一项表示上一轮产出所需的新增投入。见 @ref(ex-ma-120)。

### 稀疏存储与差分矩阵 {#sec-ma-sparse-grid}

对 $n$ 阶稀疏矩阵（sparse matrix），记非零元个数为 $z$。坐标格式（COO）记录每个非零元的行号、列号和值。压缩稀疏行格式（CSR）按行连续存放非零值及列号，用 $n+1$ 个偏移量标出各行的起点和最后一行的终点。压缩稀疏列格式（CSC）则交换行列的角色。

::: example {#exa-ma-csr title="行指针怎样表示空行"}
设 $\mathbf{A}=\begin{bmatrix}2&0&-1\\0&0&0\\0&3&0\end{bmatrix}$。下标从零开始，CSR 的值数组为 $\left(2,-1,3\right)$，列号为 $\left(0,2,1\right)$，行指针为 $\left(0,2,2,3\right)$。第二行从偏移量 $2$ 开始，到 $2$ 之前结束，没有非零元。乘以列向量 $\mathbf{x}$ 时，该行的输出为零。
:::

一次稀疏矩阵向量乘法按行累加，只需 $O\left(n+z\right)$ 次运算。消元时，原来为零的位置可能出现非零元，称为填充（fill-in）。因此输入矩阵的非零元个数不能单独决定分解所需的存储量和时间。

考察 @ref(ex-ma-104) 的一维三对角矩阵 $\mathbf{T}_n$，主对角元为 $2$，上下副对角元为 $-1$。把端点值固定为 $x_0=x_{n+1}=0$，则

$$
\left(\mathbf{T}_n\mathbf{x}\right)_j=2x_j-x_{j-1}-x_{j+1}.
$$ {numbered=false}

取 $\theta_k=k\pi/\left(n+1\right)$，令第 $j$ 个分量为 $\sin\left(j\theta_k\right)$，两个端点自动为零。由正弦加法公式得到

$$
\lambda_k=2-2\cos\theta_k,\qquad 1\le k\le n.
$$ {numbered=false}

这 $n$ 个数互异且为正，故已得到全部特征值。$\mathbf{T}_n$ 只有 $3n-2$ 个非零元，然而最小特征值随 $n$ 增大而趋于零。@ref(ex-ma-132) 计算其条件数，@ref(ex-ma-136) 进一步比较二维网格上的求解方法。

### 平移结构与傅里叶分解 {#sec-ma-circulant}

托普利兹矩阵（Toeplitz matrix）的元素 $t_{ij}=t_{i-j}$ 只依赖行列指标之差。等间隔观测弱平稳实过程时，协方差只依赖时间差，故协方差矩阵具有这种结构。汉克尔矩阵（Hankel matrix）则满足 $h_{ij}=h_{i+j}$，沿反对角线取值相同。把托普利兹矩阵的列倒序，便得到汉克尔矩阵。

**循环卷积**　以下行列均从零开始编号。若 $\mathbf{C}_{ij}=c_{\left(i-j\right)\bmod n}$，称 $\mathbf{C}$ 为循环矩阵（circulant matrix），其第一列为 $\mathbf{c}$。每一行都由上一行向右循环移动一位得到。矩阵向量乘积是循环卷积（circular convolution）

$$
\left(\mathbf{C}\mathbf{x}\right)_j=\sum_{\ell=0}^{n-1}c_\ell x_{\left(j-\ell\right)\bmod n}.
$$ {numbered=false}

::: proposition {#prop-ma-circulant title="循环矩阵的共同特征基"}
令 $\omega=\mathrm e^{-2\pi\mathrm i/n}$。单位化离散傅里叶变换（DFT）矩阵 $\mathbf{F}$ 及循环矩阵的分解为

$$
\begin{aligned}
\mathbf{F}_{jk}&=\omega^{jk}/\sqrt n,\\
\mathbf{C}&=\mathbf{F}^{\mathrm{H}}\Lambda \mathbf{F},\\
\Lambda_{kk}&=\sum_{\ell=0}^{n-1}c_\ell\omega^{k\ell}.
\end{aligned}
$$ {#eq-ma-circulant-fft}

其中 $\Lambda$ 为对角矩阵，特征值依次是第一列的未单位化 DFT。
:::

::: proof
由有限几何级数，$\displaystyle\sum_{j=0}^{n-1}\omega^{j\left(k-h\right)}$ 在 $k=h$ 时为 $n$，在两个不同的列号上为零，故 $\mathbf{F}$ 酉。将 $\mathbf{F}^{\mathrm{H}}$ 的第 $k$ 列记为 $\mathbf{u}_k$，其第 $j$ 个分量为 $\omega^{-jk}/\sqrt n$。代入循环卷积式，利用 $\omega^n=1$ 得

$$
\left(\mathbf{C}\mathbf{u}_k\right)_j=\frac{\omega^{-jk}}{\sqrt n}
\sum_{\ell=0}^{n-1} c_\ell\omega^{k\ell}.
$$ {numbered=false}

因此 $\mathbf{C}\mathbf{F}^{\mathrm{H}}=\mathbf{F}^{\mathrm{H}}\Lambda$。右乘 $\mathbf{F}$ 即得分解。
:::

同阶循环矩阵共用这个酉基，因而彼此交换。若采用 $\mathbf{W}=\sqrt n \mathbf{F}$，则 $\mathbf{W}^{-1}=\mathbf{W}^{\mathrm{H}}/n$。先计算 $\mathbf{W}\mathbf{c},\mathbf{W}\mathbf{x}$，逐项相乘后作逆变换，就得到 $\mathbf{C}\mathbf{x}$。快速傅里叶变换（FFT）可将这次乘法的运算量降至 $O\left(n\log n\right)$。

::: example {#exa-ma-toeplitz-wrap title="补零怎样避免首尾混叠"}
设 $\mathbf{T}=\begin{bmatrix}2&5\\3&2\end{bmatrix}$。二阶循环矩阵的两个非对角元必须相同，无法同时放下 $3$ 和 $5$。改用三阶循环矩阵，有

$$
\begin{bmatrix}2&5&3\\3&2&5\\5&3&2\end{bmatrix}
\begin{bmatrix}1\\4\\0\end{bmatrix}
=\begin{bmatrix}22\\11\\17\end{bmatrix}.
$$ {numbered=false}

前两个分量正是所求乘积。一般地，将 $t_0,\ldots,t_{n-1}$ 后接 $t_{1-n},\ldots,t_{-1}$，作为 $2n-1$ 阶循环矩阵的第一列。此时负下标与非负下标模 $2n-1$ 后互不重合，左上 $n$ 阶子块就是 $\mathbf{T}$。输入末尾补 $n-1$ 个零，乘完取前 $n$ 项即可。
:::

这种嵌入给出快速乘法。求解 $\mathbf{T}\mathbf{x}=\mathbf{b}$ 时，补出的方程通常不能同时满足。正定实对称托普利兹方程可用莱文森递推（Levinson recursion）逐阶求解，运算量为 $O\left(n^2\right)$ [@golub-vanloan]。

### 插值矩阵与节点间距

把次数小于 $n$ 的多项式按 $1,x,\ldots,x^{n-1}$ 展开，在节点 $x_i$ 处求值，就得到范德蒙德矩阵（Vandermonde matrix）$\mathbf{V}_{ij}=x_i^{j-1}$，这里从一开始编号。由 @ref(ex-ma-131) 的归纳证明，

$$
\det\left(\mathbf{V}\right)=\prod_{1\le i<j\le n}\left(x_j-x_i\right).
$$ {numbered=false}

不同节点保证插值多项式唯一，但系数未必对数据误差稳定。以 $0,h$ 两点为例，直线斜率为 $\left(y_2-y_1\right)/h$，第二个读数的误差会被放大 $1/\left|h\right|$ 倍。高次插值还要留意幂基各列的尺度，可以先把节点缩放到 $\left[-1,1\right]$，再考虑切比雪夫多项式等正交多项式基。

### 图拉普拉斯矩阵与连通性 {#sec-ma-graph-energy}

::: definition {#def-ma-graph-lap title="图拉普拉斯矩阵与代数连通度"}
设无向图有 $n$ 个顶点，权重满足 $w_{ij}=w_{ji}\ge0$、$w_{ii}=0$。仅当 $w_{ij}>0$ 时才把两点视为相邻。记 $\mathbf{W}=\left(w_{ij}\right)$，$\displaystyle d_i=\sum_j w_{ij}$，度矩阵 $\mathbf{D}=\diag\left(d_1,\ldots,d_n\right)$。图拉普拉斯矩阵（graph Laplacian）定义为

$$
\mathbf{L}=\mathbf{D}-\mathbf{W}.
$$ {#eq-ma-graph-lap}

当 $n\ge2$ 时，按升序并计重数排列特征值，称第二小特征值 $\lambda_2$ 为代数连通度（algebraic connectivity）。相应的非零特征向量称为费德勒向量（Fiedler vector）。
:::

按定义 $\mathbf{L}\mathbf{1}=0$。将二次型中对应 $i,j$ 和 $j,i$ 的项配对，得

$$
\begin{aligned}
\mathbf{x}^{\mathsf{T}}\mathbf{L}\mathbf{x}
&=\sum_i d_i x_i^2-\sum_{i,j}w_{ij}x_ix_j\\
&=\sum_{i<j}w_{ij}\left(x_i-x_j\right)^2.
\end{aligned}
$$ {#eq-ma-edge-energy}

每条无向边恰计一次，故 $\mathbf{L}\succeq0$。若 $\mathbf{L}\mathbf{x}=0$，每条正权边的两个端点必取相同的值，沿路径传递可知每个连通分量内取值恒定。反过来，分量内为常数时，$\displaystyle\left(\mathbf{L}\mathbf{x}\right)_i=\sum_j w_{ij}\left(x_i-x_j\right)=0$。每个连通分量的指示向量给出一个独立的自由度，孤立点也各算一个分量。实对称矩阵可正交对角化，故零特征值的重数等于分量数，图连通当且仅当 $\lambda_2>0$（$n\ge2$）。

::: exercise {#ex-ma-free-end title="同是路径，端点为什么不同"}
三点路径的边权均为一。将图拉普拉斯矩阵 $\mathbf{L}$ 与 @ref(ex-ma-104) 的 $\mathbf{T}_3$ 相比，写出两个二次型之差。哪一个矩阵有零特征值？
:::

::: solution {fold="closed"}
路径两端的度为一，故 $\mathbf{T}_3-\mathbf{L}=\diag\left(1,0,1\right)$。差分矩阵的能量多出 $x_1^2+x_3^2$，对应两端与固定零边界的连接。图上常向量的能量为零，所以 $\mathbf{L}$ 奇异。对 $\mathbf{T}_3$，要使能量为零，三个分量须相等且两端为零，故只有零向量满足，$\mathbf{T}_3$ 正定。
:::

**桥边与谱聚类**　由 @ref(thm-ma-courant-fischer)，在与常向量正交的单位向量中，最小能量等于 $\lambda_2$。若两组顶点之间只有一条权重很小的边，同组内取常数、组间取不同值就能使能量很小。谱聚类（spectral clustering）利用低特征值对应的向量为顶点赋予坐标。在 @ref(ex-ma-135) 的对称图中，仅用费德勒向量的符号就能分组。一般图中可能出现零分量或重特征值，不能指望符号总能给出唯一划分。

::: example {#exa-ma-bridge-energy title="两组三角形之间的一条桥"}
将两个三角形各自的三条边赋权一，再用一条权重为 $\varepsilon>0$ 的桥边相连。在左边三个点上取 $1/\sqrt6$，右边三个点上取 $-1/\sqrt6$。这个单位向量与常向量正交。只有桥边贡献能量，故

$$
0<\lambda_2\le\varepsilon\left(2/\sqrt6\right)^2
=\frac{2\varepsilon}{3}.
$$ {numbered=false}

图仍然连通，但 $\lambda_2$ 可以任意接近零。@ref(ex-ma-135) 将求出精确曲线，并检验这个上界在桥边很弱时有多接近实际值。
:::

## 随机矩阵理论与矩阵流形几何 {#sec-ma-rmt-geometry}

### 随机矩阵模型、Wigner 半圆律与 Marchenko–Pastur 定律

随机矩阵理论（Random Matrix Theory，RMT）结合概率论与矩阵谱理论，研究当矩阵元素为随机变量时，高维矩阵的经验谱分布 $\displaystyle \mu_n \coloneqq \frac{1}{n}\sum_{i=1}^{n}\delta_{\lambda_i}$ 与极端特征值的确定性极限规律。核心随机矩阵系综包括：对称或埃尔米特独立元素 Wigner 矩阵（经典高斯特例为正交系综 GOE、酉系综 GUE 与辛系综 GSE）、一般非埃尔米特高斯 Ginibre 系综、多元高斯样本 Gram 构成的 Wishart 矩阵、Haar 均匀随机正交矩阵、随机图矩阵以及低秩信号叠加高维噪声的尖峰协方差模型（Spiked Covariance Model）。

::: theorem {#thm-ma-rmt-laws title="Wigner 半圆定律与 Marchenko–Pastur 定律"}
1. （Wigner 半圆定律）设 $n$ 阶实对称随机矩阵 $\mathbf{W}_n$ 的上三角元素相互独立、均值为零，非对角元方差为 $1/n$，并假设对角元方差为 $O\left(1/n\right)$，且对任意固定正整数 $k$，$\sqrt{n}W_{ij}$ 的 $k$ 阶绝对矩关于 $n,i,j$ 一致有界（例如 GOE 中非对角元服从 $\mathcal{N}\left(0, 1/n\right)$、对角元服从 $\mathcal{N}\left(0, 2/n\right)$）。当 $n \to \infty$ 时，$\mathbf{W}_n$ 的经验谱分布几乎必然弱收敛于 Wigner 半圆分布，其密度函数为

$$
\rho_{\mathrm{sc}}\left(x\right) = \frac{1}{2\pi}\sqrt{4 - x^2}, \qquad \left\lvert x \right\rvert \leq 2
$$ {#eq-ma-wigner}

（区间外为零）。

2. （Marchenko–Pastur 定律）设数据矩阵 $\mathbf{X} \in \RR^{p \times n}$ 的元素独立同分布、均值为零、方差为 $1$，构造样本协方差矩阵 $\mathbf{S} = \frac{1}{n}\mathbf{X}\mathbf{X}^{\mathsf{T}}$。当维数与样本量同步趋于无穷且长宽比 $p / n \to c > 0$ 时，$\mathbf{S}$ 的经验谱分布几乎必然弱收敛于 Marchenko–Pastur 分布，其连续部分支撑区间为

$$
\lambda_{\pm} = \left(1 \pm \sqrt{c}\right)^2,
$$ {#eq-ma-mp-bounds}

区间 $\left[\lambda_-, \lambda_+\right]$ 上的连续谱密度为

$$
f_{\mathrm{MP}}\left(\lambda\right) = \frac{\sqrt{\left(\lambda_+ - \lambda\right)\left(\lambda - \lambda_-\right)}}{2\pi c\lambda};
$$ {numbered=false}

此外，当 $c > 1$（维数超过样本数）时，在原点 $\lambda = 0$ 处还存在质量为 $1 - 1/c$ 的概率原子（对应秩亏引起的大量零特征值）。
:::

Marchenko–Pastur 定律说明了高维样本协方差矩阵的谱偏差：即便总体真实协方差矩阵是纯粹的单位矩阵 $\mathbf{I}_p$（变量完全独立同方差），只要维数 $p$ 与样本量 $n$ 同阶，样本协方差矩阵的特征值也会从 $1$ 剧烈扩散至整个区间 $\left[\left(1 - \sqrt{c}\right)^2, \left(1 + \sqrt{c}\right)^2\right]$。因此在金融资产组合建模中，绝不能把样本协方差的较大特征值盲目解读为真实经济因子，必须借助收缩估计或随机矩阵谱去噪加以校正。围绕这两大支柱，现代 RMT 还发展出非埃尔米特圆律（Circular Law）、刻画极端特征值涨落的 Tracy–Widom 分布、独立随机矩阵和的矩阵 Bernstein 集中不等式、刻画尖峰信号何时脱离噪声海的 BBP 相变（Baik–Ben Arous–Péché Phase Transition）、自由概率论以及不依赖元素具体分布形态的普适性理论（Universality）。

### 矩阵流形与矩阵李群

众多矩阵优化与统计问题并非定义在平坦欧氏空间，而是约束在光滑弯曲的矩阵流形（Matrix Manifold）上。全体 $n$ 阶实对称正定矩阵构成的开凸锥 $\mathbb{S}_{++}^n \coloneqq \left\{\mathbf{A} \in \RR^{n \times n} \mid \mathbf{A}^{\mathsf{T}} = \mathbf{A},\; \mathbf{A} \succ \mathbf{0}\right\}$ 可赋予仿射不变黎曼度量（Affine-Invariant Riemannian Metric），两点间的测地距离、唯一连接测地线与 $t = \frac{1}{2}$ 处的矩阵几何平均分别为

$$
d_{\mathrm{R}}\left(\mathbf{A}, \mathbf{B}\right) = \left\lVert \log\left(\mathbf{A}^{-1/2}\mathbf{B}\mathbf{A}^{-1/2}\right) \right\rVert_{\mathrm{F}}, \qquad
    \gamma\left(t\right) = \mathbf{A}^{1/2}\left(\mathbf{A}^{-1/2}\mathbf{B}\mathbf{A}^{-1/2}\right)^t \mathbf{A}^{1/2},
$$ {#eq-ma-spd-geom}

其中 $\mathbf{A} \# \mathbf{B} \coloneqq \gamma\left(1/2\right)$ 满足著名的调和–几何–算术均值 Loewner 不等式 $2\left(\mathbf{A}^{-1} + \mathbf{B}^{-1}\right)^{-1} \preceq \mathbf{A} \# \mathbf{B} \preceq \frac{1}{2}\left(\mathbf{A} + \mathbf{B}\right)$。相比欧氏线性插值，测地线插值保持行列式对数线性变化并避免“膨胀效应”，广泛应用于脑电协方差分析与扩散张量磁共振成像。

另两类核心正交约束流形是 Stiefel 流形与 Grassmann 流形。Stiefel 流形 $\operatorname{St}\left(n, k\right) \coloneqq \left\{\mathbf{X} \in \RR^{n \times k} \mid \mathbf{X}^{\mathsf{T}}\mathbf{X} = \mathbf{I}_k\right\}$ 参数化 $\RR^n$ 中所有由 $k$ 个标准正交向量组成的有序标架，维数为 $nk - \frac{1}{2}k\left(k + 1\right)$，其点 $\mathbf{X}$ 处切空间为 $T_{\mathbf{X}}\operatorname{St}\left(n, k\right) = \left\{\mathbf{Z} \mid \mathbf{X}^{\mathsf{T}}\mathbf{Z} + \mathbf{Z}^{\mathsf{T}}\mathbf{X} = \mathbf{0}\right\}$；例如主成分分析正是 $\operatorname{St}\left(n, k\right)$ 上的最大化问题 $\max_{\mathbf{X}^{\mathsf{T}}\mathbf{X} = \mathbf{I}_k}\tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{S}\mathbf{X}\right)$，可用黎曼梯度下降与回缩映射（Retraction）求解。若忽略正交基的旋转选择而只关心其张成的 $k$ 维子空间本身，便得到商流形——Grassmann 流形 $\operatorname{Gr}\left(n, k\right)$；两个子空间的标准正交基矩阵 $\mathbf{X}, \mathbf{Y}$ 之间的主角 $\theta_1, \dots, \theta_k \in \left[0, \pi/2\right]$ 由 $\mathbf{X}^{\mathsf{T}}\mathbf{Y}$ 的奇异值 $\sigma_i\left(\mathbf{X}^{\mathsf{T}}\mathbf{Y}\right) = \cos\theta_i$ 唯一确定。

同时具有群乘法结构与光滑流形结构的矩阵集合称为矩阵李群（Matrix Lie Group），代表包括一般线性群 $\mathrm{GL}\left(n\right)$、特殊线性群 $\mathrm{SL}\left(n\right)$、正交群 $\mathrm{O}\left(n\right)$、旋转群 $\mathrm{SO}\left(n\right)$、酉群 $\mathrm{U}\left(n\right)$、特殊酉群 $\mathrm{SU}\left(n\right)$ 与刚体运动群 $\mathrm{SE}\left(n\right)$。李群在单位元 $\mathbf{I}$ 处的切空间构成相应的李代数（Lie Algebra），配备交换子（李括号）$\left[\mathbf{A}, \mathbf{B}\right] \coloneqq \mathbf{A}\mathbf{B} - \mathbf{B}\mathbf{A}$（满足反对称性与 Jacobi 恒等式）。例如旋转群 $\mathrm{SO}\left(n\right)$ 的李代数是反对称矩阵空间 $\mathfrak{so}\left(n\right) = \left\{\mathbf{A} \in \RR^{n \times n} \mid \mathbf{A}^{\mathsf{T}} = -\mathbf{A}\right\}$，矩阵指数给出从李代数映入李群的指数映射 $\exp \colon \mathfrak{so}\left(n\right) \to \mathrm{SO}\left(n\right)$。当 $\mathbf{A}, \mathbf{B}$ 足够小且不交换时，指数乘积的合成由 Baker–Campbell–Hausdorff（BCH）公式刻画：

$$
\log\left(\mathrm{e}^{\mathbf{A}}\mathrm{e}^{\mathbf{B}}\right)
  = \mathbf{A} + \mathbf{B} + \frac{1}{2}\left[\mathbf{A}, \mathbf{B}\right]
    + \frac{1}{12}\left[\mathbf{A}, \left[\mathbf{A}, \mathbf{B}\right]\right]
    + \frac{1}{12}\left[\mathbf{B}, \left[\mathbf{B}, \mathbf{A}\right]\right] + \cdots,
$$ {#eq-ma-bch}

在量子力学、刚体姿态控制与机器人运动学中具有核心地位。

## 跨学科应用、常见误区与知识体系总结 {#sec-ma-applications}

### 主成分分析与高斯协方差估计

把 $n>1$ 个样本按行排好，每一列减去该列的样本均值，得 $X\in\RR^{n\times p}$。沿单位向量 $v$ 投影后，样本方差为 $v^{\mathsf T}Sv$，其中 $S=X^{\mathsf T}X/(n-1)$。主成分分析（PCA）先找方差最大的方向，再依次在已选方向的正交补中重复这一过程。由瑞利商的极值性质，可以选 $S$ 的一组正交归一特征向量。

写出完整奇异值分解 $X=U D V^{\mathsf T}$，就有 $S=V D^{\mathsf T}D V^{\mathsf T}/(n-1)$。因此主轴可取 $V$ 的列，方差为 $\sigma_i^2/(n-1)$，不足 $p$ 项时以零补齐。只要总方差大于零，第 $i$ 个方向的解释方差比就是 $\sigma_i^2/\sum_j\sigma_j^2$。

若原始样本独立同分布于均值未知的非退化高斯分布，均值的极大似然估计是样本均值。代回负对数似然，略去常数并乘以 $2/n$，得

$$
\begin{aligned}
T&=X^{\mathsf T}X/n,\\
L(\Sigma)&=\log\det\Sigma+\tr(T\Sigma^{-1}).
\end{aligned}
$$ {numbered=false}

用 @ref(tab-ma-mat-grads) 对精度矩阵 $P=\Sigma^{-1}$ 求导，得 $T-P^{-1}$。若 $T$ 正定，目标函数关于 $P$ 严格凸，故唯一最优解是 $\widehat\Sigma=T$。这里分母为 $n$，样本协方差 $S$ 为了无偏才改用 $n-1$。若 $T$ 奇异，沿核方向把协方差特征值压向零，迹项可保持不变而对数行列式趋于负无穷，正定锥内没有极大似然解。

### 随机向量的矩与高斯密度 {#sec-ma-gaussian-identities}

设实随机向量 $x,y$ 有有限二阶矩，记 $\mu=\EE x$、$\Sigma=\operatorname{Cov}(x)$。将随机向量写成均值与中心化部分之和，立即得到

$$
\begin{aligned}
\EE[Ax+a]&=A\mu+a,\\
\EE[xx^{\mathsf T}]&=\Sigma+\mu\mu^{\mathsf T},\\
\operatorname{Cov}(Ax,By)&=A\operatorname{Cov}(x,y)B^{\mathsf T}.
\end{aligned}
$$ {numbered=false}

计算两个仿射变换的内积时，记 $u=Ax+a$、$v=Bx+b$。利用 $u^{\mathsf T}v=\tr(vu^{\mathsf T})$ 和迹的线性性，有

$$
\begin{aligned}
\EE[u^{\mathsf T}v]
&=(\EE u)^{\mathsf T}(\EE v)+\tr(A^{\mathsf T}B\Sigma),\\
\EE[x^{\mathsf T}Ax]
&=\mu^{\mathsf T}A\mu+\tr(A\Sigma).
\end{aligned}
$$ {numbered=false}

第二式取 $u=x$、$v=Ax$，对任意相容的实方阵 $A$ 成立。要算二次型的方差，还需要四阶矩。若 $x$ 服从高斯分布，令 $H=(A+A^{\mathsf T})/2$，则 $x^{\mathsf T}Ax=x^{\mathsf T}Hx$，且 [@petersen-matrix-cookbook]

$$
\begin{aligned}
\operatorname{Var}(x^{\mathsf T}Ax)
&=2\tr((H\Sigma)^2)\\
&\quad+4\mu^{\mathsf T}H\Sigma H\mu.
\end{aligned}
$$ {numbered=false}

为看清这两项的来源，写 $x=\mu+\Sigma^{1/2}z$，其中 $z$ 为标准正态向量。一次项与二次项的协方差由奇数阶矩为零而消失。一次项 $2\mu^{\mathsf T}H\Sigma^{1/2}z$ 的方差给出第二项。把 $\Sigma^{1/2}H\Sigma^{1/2}$ 正交对角化后，二次项成为独立标准正态变量平方的加权和。每个平方的方差为 $2$，权重平方和为 $\tr((H\Sigma)^2)$。例如 $\mu=0$、$\Sigma=\sigma^2 I$ 时，方差为 $2\sigma^4\lVert H\rVert_{\mathrm F}^2$。

**白化与微分熵**　对 $D$ 维高斯向量，设 $\Sigma\succ0$，则白化后的 $\Sigma^{-1/2}(x-\mu)$ 服从标准正态分布。它的长度是马氏距离，长度的平方服从 $\chi_D^2$ 分布，均值为 $D$。将此均值代入负对数密度的期望，按 @ref(math-probability::def-prob-entropy) 取自然对数，得到

$$
h(x)=\tfrac12\log\det\Sigma+\tfrac D2\log(2\pi e).
$$ {numbered=false}

再设 $p$ 为该高斯密度，$w=\Sigma^{-1}(x-\mu)$。先对对数密度求导得 $\nabla_x\log p=-w$，再用乘积法则得

$$
\begin{aligned}
\nabla_x p&=-p w,\\
\nabla_x^2 p&=p(ww^{\mathsf T}-\Sigma^{-1}).
\end{aligned}
$$ {numbered=false}

**给定部分观测**　把联合高斯向量分为 $x_a,x_b$，相应的协方差分块为 $\left[\begin{smallmatrix}A&C\\C^{\mathsf T}&B\end{smallmatrix}\right]$。若 $B$ 可逆，令 $K=CB^{-1}$。残差 $x_a-Kx_b$ 与 $x_b$ 的互协方差为 $C-KB=0$，由联合高斯性可知两者独立。因此给定 $x_b$ 后，$x_a$ 的条件分布仍为高斯分布，参数为

$$
\begin{aligned}
\mu_{a\mid b}&=\mu_a+K(x_b-\mu_b),\\
\Sigma_{a\mid b}&=A-KC^{\mathsf T}.
\end{aligned}
$$ {numbered=false}

这里的条件协方差正是 $B$ 的舒尔补，参见 @ref(math-probability::thm-prob-mvn-properties)。

**合并两份高斯信息**　用 $\phi(x;m,S)$ 表示均值为 $m$、协方差为 $S\succ0$ 的高斯密度。把两个同维密度相乘，指数内的二次项与一次项分别相加。记 $P_i=S_i^{-1}$、$p_i(x)=\phi(x;m_i,S_i)$，配方可得

$$
\begin{aligned}
S&=(P_1+P_2)^{-1},\\
m&=S(P_1m_1+P_2m_2),\\
p_1(x)p_2(x)&=c\,\phi(x;m,S).
\end{aligned}
$$ {numbered=false}

对 $x$ 积分可求比例常数。左侧积分是两个独立高斯向量之差在零点的密度，所以 $c=\phi(m_1;m_2,S_1+S_2)$。若把协方差本身也作为随机矩阵，可参看 @ref(math-probability::sec-prob-wishart, text="威沙特与逆威沙特分布")。

### 线性变换把密度搬到哪里 {#sec-ma-linear-density}

设 $s\in\RR^k$ 有密度 $p$，令 $x=As$。用狄拉克 $\delta$ 表示推前测度时，$\int p(s)\delta(x-As)\,\dif s$ 的含义是用任意测试函数 $\varphi$ 对它积分，所得结果为 $\int\varphi(As)p(s)\,\dif s$。若 $A$ 是可逆方阵，按 @ref(math-probability::thm-prob-jacobian) 换元，得到密度

$$
p_x(x)=\frac{p(A^{-1}x)}{|\det A|}.
$$ {numbered=false}

若 $A$ 的行数大于列数且满列秩，所有概率质量都在 $k$ 维列空间中。它在整个输出空间中没有通常的密度。作薄 QR 分解 $A=QR$，在正交坐标 $Q^{\mathsf T}x=Rs$ 中换元。由 $|\det R|=\sqrt{\det(A^{\mathsf T}A)}$，相对于列空间内的 $k$ 维体积，密度为

$$
p_{\mathrm{im}}(x)=\frac{p(A^+x)}{\sqrt{\det(A^{\mathsf T}A)}},
\qquad x=AA^+x.
$$ {numbered=false}

例如 $s\mapsto(s,2s)$ 把单位区间拉成长度为 $\sqrt5$ 的线段。沿直线的每单位弧长所分得的概率密度就是 $p(s)/\sqrt5$。

### 金融、物理、深度学习与滤波中的矩阵分析

在金融数学与风险管理中，资产收益向量 $\mathbf{r}$ 的协方差矩阵 $\boldsymbol{\Sigma}$ 决定权重 $\mathbf{w}$ 下的组合方差二次型 $\sigma_p^2 = \mathbf{w}^{\mathsf{T}}\boldsymbol{\Sigma}\mathbf{w}$。在权重和约束 $\mathbf{1}^{\mathsf{T}}\mathbf{w} = 1$（允许卖空且 $\boldsymbol{\Sigma} \succ \mathbf{0}$）下，马科维茨全局最小方差组合具有封闭解

$$
\mathbf{w}_{\mathrm{GMV}} = \frac{\boldsymbol{\Sigma}^{-1}\mathbf{1}}{\mathbf{1}^{\mathsf{T}}\boldsymbol{\Sigma}^{-1}\mathbf{1}}.
$$ {numbered=false}

面对高维样本协方差矩阵的病态性，金融工程普遍采用线性收缩估计 $\widehat{\boldsymbol{\Sigma}}_{\mathrm{shrink}} = \left(1 - \alpha\right)\mathbf{S} + \alpha\mathbf{T}$（$\mathbf{T} \succ \mathbf{0}$）与低秩加对角因子协方差模型 $\boldsymbol{\Sigma} = \mathbf{B}\mathbf{F}\mathbf{B}^{\mathsf{T}} + \mathbf{D}$，并借助 Woodbury 恒等式高效求逆。

在微分方程与物理建模中，连续线性系统 $\dot{\mathbf{x}} = \mathbf{A}\mathbf{x}$ 渐近稳定当且仅当所有特征值实部严格为负，离散系统 $\mathbf{x}_{k+1} = \mathbf{A}\mathbf{x}_k$ 渐近稳定当且仅当 $\rho\left(\mathbf{A}\right) < 1$；临界情形必须检验若尔当块（虚轴上的非平凡若尔当块会导致多项式增长）。一维 Poisson 方程 $-u''\left(x\right) = f\left(x\right)$ 经中心有限差分离散化为三对角系统 $\mathbf{A}_x\mathbf{u} = \mathbf{f}$，二维离散拉普拉斯算子则优雅地表示为 Kronecker 和 $\mathbf{A}_{2\mathrm{D}} = \mathbf{I} \otimes \mathbf{A}_x + \mathbf{A}_y \otimes \mathbf{I}$。在有限维量子力学中，量子态 $\left\lvert \psi \right\rangle \in \CC^n$ 的时间演化由薛定谔方程 $\mathrm{i}\hbar\frac{\mathrm{d} }{\mathrm{d} t}\left\lvert \psi \right\rangle = \mathbf{H}\left\lvert \psi \right\rangle$ 支配；由于哈密顿量 $\mathbf{H} = \mathbf{H}^{\mathrm{H}}$ 为埃尔米特矩阵，演化算子 $\mathbf{U}\left(t\right) = \mathrm{e}^{-\mathrm{i}\mathbf{H}t/\hbar}$ 必为酉矩阵从而守恒总概率；混态由迹为 $1$ 的半正定密度矩阵 $\boldsymbol{\rho} \succeq \mathbf{0}$ 描述，其信息不确定性由冯·诺依曼熵 $S\left(\boldsymbol{\rho}\right) = -\tr\left(\boldsymbol{\rho}\log\boldsymbol{\rho}\right)$ 刻画。

在深度学习与状态估计中，深度网络 $\mathbf{h}_{l+1} = \phi\left(\mathbf{W}_l\mathbf{h}_l + \mathbf{b}_l\right)$ 的跨层总雅可比矩阵 $\mathbf{J} = \mathbf{J}_{L-1}\cdots\mathbf{J}_1\mathbf{J}_0$（$\mathbf{J}_l = \mathbf{D}_l\mathbf{W}_l$）受范数次乘性约束 $\displaystyle \left\lVert \mathbf{J} \right\rVert_2 \leq \prod_{l}\left\lVert \mathbf{J}_l \right\rVert_2$，这直接解释了梯度消失与梯度爆炸机制，并催生了正交初始化、谱归一化以及大语言模型微调中的低秩适配技术（LoRA：$\mathbf{W}' = \mathbf{W} + \mathbf{B}\mathbf{A}$，$\rank\left(\mathbf{B}\mathbf{A}\right) \leq r$）。在动态系统滤波中，线性高斯状态空间模型 $\mathbf{x}_k = \mathbf{A}\mathbf{x}_{k-1} + \mathbf{w}_k$、$\mathbf{y}_k = \mathbf{H}\mathbf{x}_k + \mathbf{v}_k$（噪声协方差 $\mathbf{Q}, \mathbf{R}$）由卡尔曼滤波递归估计：预测步 $\hat{\mathbf{x}}_k^- = \mathbf{A}\hat{\mathbf{x}}_{k-1}$、$\mathbf{P}_k^- = \mathbf{A}\mathbf{P}_{k-1}\mathbf{A}^{\mathsf{T}} + \mathbf{Q}$；增益 $\mathbf{K}_k = \mathbf{P}_k^-\mathbf{H}^{\mathsf{T}}\left(\mathbf{H}\mathbf{P}_k^-\mathbf{H}^{\mathsf{T}} + \mathbf{R}\right)^{-1}$；状态更新 $\hat{\mathbf{x}}_k = \hat{\mathbf{x}}_k^- + \mathbf{K}_k\left(\mathbf{y}_k - \mathbf{H}\hat{\mathbf{x}}_k^-\right)$；协方差更新采用数值上严格保对称与半正定性的 Joseph 形式：

$$
\mathbf{P}_k = \left(\mathbf{I} - \mathbf{K}_k\mathbf{H}\right)\mathbf{P}_k^-\left(\mathbf{I} - \mathbf{K}_k\mathbf{H}\right)^{\mathsf{T}} + \mathbf{K}_k\mathbf{R}\mathbf{K}_k^{\mathsf{T}}.
$$ {numbered=false}

### 常见非交换误区与核心思想总览

学习矩阵分析最容易犯的错误，是将实数标量算术的习惯直觉不加条件地套用到矩阵空间。@ref(tab-ma-pitfalls)集中辨析了最常见的十六类误区。

::: table {#tab-ma-pitfalls caption="矩阵分析中的常见概念与运算误区辨析"}
| **常见误区或错误推广** | **严格数学事实与修正理解** |
| --- | --- |
| $\mathbf{A}\mathbf{B} = \mathbf{B}\mathbf{A}$ 与 $\left(\mathbf{A} + \mathbf{B}\right)^2 = \mathbf{A}^2 + 2\mathbf{A}\mathbf{B} + \mathbf{B}^2$ | 矩阵乘法一般不交换；展开式为 $\mathbf{A}^2 + \mathbf{A}\mathbf{B} + \mathbf{B}\mathbf{A} + \mathbf{B}^2$ |
| $\mathrm{e}^{\mathbf{A} + \mathbf{B}} = \mathrm{e}^{\mathbf{A}}\mathrm{e}^{\mathbf{B}}$ | 一般不成立；仅当 $\mathbf{A}\mathbf{B} = \mathbf{B}\mathbf{A}$ 时恒成立 |
| $\det\left(\mathbf{A} + \mathbf{B}\right) = \det\left(\mathbf{A}\right) + \det\left(\mathbf{B}\right)$；$\left(\mathbf{A} + \mathbf{B}\right)^{-1} = \mathbf{A}^{-1} + \mathbf{B}^{-1}$ | 行列式与求逆均非线性，上述两式一般完全不成立 |
| 所有方阵均可对角化；所有矩阵均有逆 | 可对角化当且仅当特征多项式在所选域上分裂且每个特征值均满足 $m_g = m_a$；仅非奇异方阵有经典逆 |
| 特征值全正即正定；元素全正即正定 | 正定首先要求埃尔米特对称；逐元素正与 Loewner 正定无关 |
| 奇异值等于特征值 | 一般不同；仅正规矩阵满足 $\sigma_i\left(\mathbf{A}\right) = \left\lvert \lambda_i\left(\mathbf{A}\right) \right\rvert$ |
| 行列式极小即病态；残差极小即解准确 | 病态由条件数 $\kappa\left(\mathbf{A}\right)$ 衡量；病态系统残差小但前向误差可极大 |
| $\mathbf{A} \succeq \mathbf{B} \succeq \mathbf{0} \implies \mathbf{A}^2 \succeq \mathbf{B}^2$ | 一般不成立；$x^2$ 不是算子单调函数，需 $0 < p \leq 1$ 方成立 |
| 矩阵指数等于逐元素取指数 | 矩阵函数基于幂级数或谱演算，与逐元素运算截然不同 |
| 特征值实部全负则轨迹单调衰减 | 非正规矩阵在渐近衰减前仍可产生剧烈瞬态增长 |
:::

纵观本部分全部六章，矩阵分析的庞大理论大厦实则由十个相互支撑的核心思想统领：以分解拆解复杂变换，以谱揭示内在模态，以几何（内积、正交与投影）赋予直观结构，以范数衡量距离与误差，以正定性刻画能量与凸性，以低秩逼近提炼主干信息，以微分与 Fréchet 导数分析灵敏度，以扰动理论界定误差放大，以数值稳定算法落地大规模计算，并以随机矩阵揭示高维集体规律。真正掌握矩阵分析的标志，是在面对任意具体矩阵时，能同时洞察其线性变换结构、谱与奇异值分布、正定性、条件数、扰动敏感性及其背后的真实物理或数据系统含义。
