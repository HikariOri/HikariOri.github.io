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

### 总体协方差为单位阵，样本特征值会靠近 1 吗

假设每次观测都给出 $500$ 个独立标准正态变量。只观测 $250$ 次，即使已知均值为零，样本协方差也至少有 $250$ 个零特征值。增加到 $2000$ 次后，秩的限制消失了。最大的特征值还会显著超过 $1$ 吗？

把一个 $m$ 阶实对称矩阵的每个特征值按重数各记一次，在每处放质量 $1/m$，得到**经验谱分布** $\mu_m=m^{-1}\sum_i\delta_{\lambda_i}$。弱收敛指对每个有界连续函数 $g$，平均值 $\sum_i g\left(\lambda_i\right)/m$ 收敛到极限分布下的积分。下面引用两条极限定律，先辨认随机性来自对称矩阵本身，还是来自数据矩阵的乘积。

::: theorem {#thm-ma-rmt-laws title="Wigner 半圆定律与 Marchenko–Pastur 定律"}
**对称矩阵**　从实对称随机阵列的左上角取 $n$ 阶方块，除以 $\sqrt n$ 得 $\mathbf{W}_n$。设上三角各元独立，严格上三角同分布，均值为零、方差为一，对角元同分布、均值为零、方差有限。则 $\mathbf{W}_n$ 的经验谱分布几乎必然弱收敛到半圆分布，密度在 $[-2,2]$ 上为

$$
\rho\left(x\right)=\frac{\sqrt{4-x^2}}{2\pi},
$$ {#eq-ma-wigner}

在区间外为零。

**样本二阶矩**　从独立同分布的实阵列取 $p\times n$ 块 $\mathbf{X}$，元素均值为零、方差为一。每列是一次观测。若 $p,n$ 同时趋于无穷且 $p/n\to c\in\left(0,\infty\right)$，则 $\mathbf{S}=\mathbf{X}\mathbf{X}^{\mathsf{T}}/n$ 的经验谱分布几乎必然弱收敛到如下分布。令

$$
\lambda_\pm=\left(1\pm\sqrt c\right)^2.
$$ {#eq-ma-mp-bounds}

在 $\lambda_-<x<\lambda_+$ 上，连续部分的密度为

$$
f_c\left(x\right)=\frac{\sqrt{\left(\lambda_+-x\right)\left(x-\lambda_-\right)}}{2\pi cx},
$$ {numbered=false}

在区间外为零。若 $c>1$，还要在零点加上质量 $1-1/c$。
:::

证明可参阅 [Tao 的半圆律讲义](https://terrytao.wordpress.com/2010/02/02/254a-notes-4-the-semi-circular-law/)和 [Yaskov 的样本协方差论证](https://arxiv.org/abs/1506.04922)。两种归一化都让典型特征值保持在常数尺度。对称情形下 $\tr \mathbf{W}_n^2$ 是所有元素的平方和，故其期望除以 $n$ 趋于 $1$。样本情形下直接有 $\EE \mathbf{S}=\mathbf{I}_p$。反过来，单位协方差只保证各分量方差为一且两两不相关，不能据此断定独立。

::: example {#exa-ma-mp-edge title="一半质量去了哪里"}
开头两组样本的维数比分别为 $2$ 和 $1/4$。第一组的连续部分只占一半，另一半在零点。事实上高斯数据几乎必然满列秩，见 @ref(ex-ma-138)。画图时若删去零值后把直方图面积归一为一，就会把连续密度放大一倍。第二组的极限区间是 $[1/4,9/4]$。即使总体没有优势方向，大量样本特征值仍可偏离 $1$。实际两端见 @ref(ex-ma-140)。
:::

::: exercise {#ex-ma-mp-zero title="端点为零就有原子吗"}
取 $c=1$，求 $f_c\left(x\right)$ 在零点右侧的渐近式。它是否给零点正的概率质量？

**提示**　先估计区间 $\left(0,\varepsilon\right)$ 上的积分。
:::

::: solution {fold="closed"}
此时 $f_1\left(x\right)=\sqrt{4-x}/\left(2\pi\sqrt x\right)$，渐近于 $1/\left(\pi\sqrt x\right)$。积分渐近于 $2\sqrt\varepsilon/\pi$，趋于零。密度无界仍可积。由定律中原子项的条件，零点本身质量为零。
:::

**谱的边缘**　只改一个特征值，上述平均值至多改变 $2\sup|g|/m$，即使把这个特征值移到很远也一样。因此不能仅由弱收敛判定最大特征值的极限。@ref(ex-ma-142) 考察一个优势方向何时能被样本识别，@ref(ex-ma-144) 比较重尾分布对谱主体和边缘的影响。

实高斯正交系综（GOE）取归一化后对角元方差 $2/n$、非对角元方差 $1/n$。复埃尔米特情形有高斯酉系综（GUE）。若直接取独立高斯元素组成方阵（Ginibre 系综），特征值可以是复数，半圆律便不适用。高斯样本的 $\mathbf{X}\mathbf{X}^{\mathsf{T}}$ 则是威沙特矩阵。实验 9 用对称特征值算法比较前述两个实模型。

### 正定矩阵之间的距离

若测量单位改变，协方差 $\mathbf{A},\mathbf{B}$ 同时变为 $\mathbf{G}\mathbf{A}\mathbf{G}^{\mathsf{T}},\mathbf{G}\mathbf{B}\mathbf{G}^{\mathsf{T}}$，其中 $\mathbf{G}$ 可逆。普通弗罗贝尼乌斯距离会随单位改变。要比较相对变化，先把 $\mathbf{A}$ 白化成单位阵，记 $\mathbf{C}=\mathbf{A}^{-1/2}\mathbf{B}\mathbf{A}^{-1/2}$。$\mathbf{C}$ 的特征值是方程 $\det\left(\mathbf{B}-\lambda \mathbf{A}\right)=0$ 的根。合同变换只给行列式乘上 $\left(\det \mathbf{G}\right)^2$，故这些比值不变。

在实对称正定锥上，用 $\tr\left(\mathbf{A}^{-1}\mathbf{H}\mathbf{A}^{-1}\mathbf{K}\right)$ 度量点 $\mathbf{A}$ 处两个对称速度 $\mathbf{H},\mathbf{K}$ 的内积。引用[仿射不变度量下的测地线公式](https://arxiv.org/abs/2405.20784)，距离和连接两点的等速最短曲线（$0\le t\le1$）为

$$
\begin{aligned}
d_{\mathrm{R}}\left(\mathbf{A},\mathbf{B}\right)&=\lVert\log \mathbf{C}\rVert_{\mathrm{F}},\\
\gamma\left(t\right)&=\mathbf{A}^{1/2}\mathbf{C}^t \mathbf{A}^{1/2}.
\end{aligned}
$$ {#eq-ma-spd-geom}

对角化 $\mathbf{C}$ 可见距离平方是各个特征值对数的平方和，交换倍增与减半不改变距离。又因 $\det \mathbf{C}=\det \mathbf{B}/\det \mathbf{A}$，沿曲线有 $\det\gamma\left(t\right)=\left(\det \mathbf{A}\right)^{1-t}\left(\det \mathbf{B}\right)^t$。例如 $\mathbf{A}=\diag\left(4,1\right)$、$\mathbf{B}=\diag\left(1,4\right)$ 时，两端行列式均为 $4$。测地中点 $2\mathbf{I}$ 仍有行列式 $4$，直线中点 $2.5\mathbf{I}$ 的行列式却是 $6.25$。

将中点记为 $\mathbf{A}\#\mathbf{B}$。对 $\mathbf{C}$ 的每个特征值 $u>0$，由 $\left(\sqrt u-1\right)^2\ge0$ 得 $2u/\left(1+u\right)\le\sqrt u\le\left(1+u\right)/2$。在同一正交基中逐项比较，再用 $\mathbf{A}^{1/2}$ 作合同变换，便得

$$
\begin{aligned}
2\left(\mathbf{A}^{-1}+\mathbf{B}^{-1}\right)^{-1}&\preceq \mathbf{A}\#\mathbf{B}\\
&\preceq\tfrac12\left(\mathbf{A}+\mathbf{B}\right).
\end{aligned}
$$ {numbered=false}

这里左端用到了 $\mathbf{A}^{-1/2}\left(\mathbf{I}+\mathbf{C}^{-1}\right)\mathbf{A}^{-1/2}=\mathbf{A}^{-1}+\mathbf{B}^{-1}$，推导没有假定 $\mathbf{A},\mathbf{B}$ 交换。

### 选择一组基，还是选择一个子空间

把 $k$ 个标准正交列向量依次排成 $\mathbf{X}\in\RR^{n\times k}$，约束 $\mathbf{X}^{\mathsf{T}}\mathbf{X}=\mathbf{I}_k$ 定义了 Stiefel 流形。沿可微曲线求导，速度 $\mathbf{Z}$ 必须满足 $\mathbf{X}^{\mathsf{T}}\mathbf{Z}+\mathbf{Z}^{\mathsf{T}}\mathbf{X}=0$。这个条件也充分，构造见 @ref(ex-ma-147)。

若只记录列空间，$\mathbf{X}$ 和 $\mathbf{X}\mathbf{Q}$ 对任意 $k$ 阶正交阵 $\mathbf{Q}$ 表示同一点。所得空间称为 Grassmann 流形。投影 $\mathbf{X}\mathbf{X}^{\mathsf{T}}$ 与基的选择无关。比较两组标架 $\mathbf{X},\mathbf{Y}$ 时，换基只会在 $\mathbf{X}^{\mathsf{T}}\mathbf{Y}$ 两侧乘正交矩阵，其奇异值保持不变。由于正交投影不增加长度，可定义主角

$$
\theta_i=\arccos\sigma_i\left(\mathbf{X}^{\mathsf{T}}\mathbf{Y}\right)\in[0,\pi/2].
$$ {numbered=false}

例如一条直线的两个反向单位向量相距 $2$，主角却为零。@ref(ex-ma-148) 将这个比较推广到两个平面。更一般的距离约定见 [Edelman、Arias 与 Smith 的正交约束几何](https://arxiv.org/abs/physics/9806030)。

### 两次小旋转的次序

矩阵李群的乘法和求逆都是光滑映射，单位元处的切空间配以交换子 $[\mathbf{A},\mathbf{B}]=\mathbf{A}\mathbf{B}-\mathbf{B}\mathbf{A}$，称为其李代数。对 $\mathrm{SO}\left(n\right)$，在 $\mathbf{I}$ 处微分正交约束得到 $\mathbf{A}^{\mathsf{T}}=-\mathbf{A}$。反过来，若 $\mathbf{A}$ 反对称，则 $\left(e^{t\mathbf{A}}\right)^{\mathsf{T}}=e^{-t\mathbf{A}}$，故指数是正交阵。行列式连续且从 $1$ 出发，只能恒为 $1$。曲线初速度为 $\mathbf{A}$，这就找到了全部切向量。

若先做 $e^{t\mathbf{B}}$ 再做 $e^{t\mathbf{A}}$，在单位阵附近取主对数。记 $\mathbf{U}=\mathbf{A}+\mathbf{B}$、$\mathbf{D}=[\mathbf{A},\mathbf{B}]$、$F=[\mathbf{A}-\mathbf{B},\mathbf{D}]$，并令 $\mathbf{Z}\left(t\right)=e^{t\mathbf{A}}e^{t\mathbf{B}}$，Baker–Campbell–Hausdorff 公式的前三阶为

$$
\begin{aligned}
\log \mathbf{Z}\left(t\right)&=t\mathbf{U}+\tfrac{t^2}2 \mathbf{D}\\
&\quad+\tfrac{t^3}{12}F+O\left(t^4\right).
\end{aligned}
$$ {#eq-ma-bch}

可直接核算。记乘积中前三次幂的系数为 $\mathbf{U}=\mathbf{A}+\mathbf{B}$、$\mathbf{V}=\mathbf{U}^2/2+\mathbf{D}/2$ 和 $\mathbf{W}=\left(\mathbf{A}^3+\mathbf{B}^3\right)/6+\left(\mathbf{A}^2\mathbf{B}+\mathbf{A}\mathbf{B}^2\right)/2$。取 $\mathbf{X}=\mathbf{Z}\left(t\right)-\mathbf{I}$，代入 $\log\left(\mathbf{I}+\mathbf{X}\right)$ 的幂级数，二次系数是 $\mathbf{V}-\mathbf{U}^2/2$，三次系数为 $\mathbf{W}-\left(\mathbf{U}\mathbf{V}+\mathbf{V}\mathbf{U}\right)/2+\mathbf{U}^3/3$。按乘积次序展开即得上式。交换两次旋转，二次项反号。三维算例见 @ref(ex-ma-150)，轴角与四元数见 @ref(sec-la-lie-quaternions)。

## 主成分分析、高斯模型与矩阵运算的适用条件 {#sec-ma-applications}

### 最大方差与最小重建误差

本节改用**每行一个样本**的约定。将 $n>1$ 个样本逐列减去样本均值，得 $\mathbf{X}\in\RR^{n\times p}$。沿单位方向 $v$ 的得分向量是 $\mathbf{X}v$，样本方差为 $v^{\mathsf{T}}\mathbf{S}v$，其中 $\mathbf{S}=\mathbf{X}^{\mathsf{T}}\mathbf{X}/\left(n-1\right)$。由瑞利商的极值性质，最大方差方向是最大特征值对应的单位特征向量。

保留 $k$ 个方向，记正交标架为 $\mathbf{V}_k$，投影为 $\mathbf{P}=\mathbf{V}_k\mathbf{V}_k^{\mathsf{T}}$。逐行作正交分解可得

$$
\begin{aligned}
\lVert \mathbf{X}-\mathbf{X}\mathbf{P}\rVert_{\mathrm{F}}^2
&=\lVert \mathbf{X}\rVert_{\mathrm{F}}^2-\lVert \mathbf{X}\mathbf{V}_k\rVert_{\mathrm{F}}^2,\\
\lVert \mathbf{X}\mathbf{V}_k\rVert_{\mathrm{F}}^2&=\left(n-1\right)\tr\left(\mathbf{V}_k^{\mathsf{T}}\mathbf{S}\mathbf{V}_k\right).
\end{aligned}
$$ {numbered=false}

在 $\mathbf{S}$ 的特征基中，迹是特征值的加权和，权重为各单位特征向量投影后的长度平方。权重介于零和一之间，总和为 $\tr \mathbf{P}=k$。因此让最大的 $k$ 项各取权重 $1$即可达到上界。若截断处两侧特征值相等，最优子空间也可能不唯一。

写 $\mathbf{X}=\mathbf{U}\mathbf{D}\mathbf{V}^{\mathsf{T}}$，则 $\mathbf{S}=\mathbf{V}\mathbf{D}^{\mathsf{T}}\mathbf{D}\mathbf{V}^{\mathsf{T}}/\left(n-1\right)$。主轴可取 $\mathbf{V}$ 的前几列，得分是 $\mathbf{U}\mathbf{D}$ 的相应列。当总方差非零时，解释方差比为 $\sigma_i^2/\sum_j\sigma_j^2$。对照 @ref(ex-ma-153) 检查得分、重建和误差。

### 为什么协方差估计的分母有两种

设原始观测 $y_i$ 独立同分布于非退化高斯总体。对任意正定精度矩阵 $\mathbf{P}=\Sigma^{-1}$，把 $y_i-\mu$ 拆成 $y_i-\bar y$ 与 $\bar y-\mu$，交叉项求和为零。剩下与均值有关的项为 $n\left(\bar y-\mu\right)^{\mathsf{T}}\mathbf{P}\left(\bar y-\mu\right)$，故均值估计为 $\bar y$。略去常数并乘以 $2/n$，负对数似然变成

$$
\begin{aligned}
\mathbf{T}&=\mathbf{X}^{\mathsf{T}}\mathbf{X}/n,\\
\mathbf{L}\left(\mathbf{P}\right)&=-\log\det \mathbf{P}+\tr\left(\mathbf{T}\mathbf{P}\right).
\end{aligned}
$$ {numbered=false}

由 @ref(tab-ma-mat-grads) 得梯度 $\mathbf{T}-\mathbf{P}^{-1}$，沿非零对称方向 $\mathbf{H}$ 的二阶导数为 $\lVert \mathbf{P}^{-1/2}\mathbf{H}\mathbf{P}^{-1/2}\rVert_{\mathrm{F}}^2>0$。若 $\mathbf{T}$ 正定，唯一极大似然估计为 $\widehat\Sigma=\mathbf{T}$。若 $\mathbf{T}u=0$ 且 $u$ 为单位向量，取 $\mathbf{P}=\mathbf{I}+tuu^{\mathsf{T}}$，迹项不变而 $-\log\det \mathbf{P}=-\log\left(1+t\right)$ 无下界，正定锥内便没有极大似然解。

::: exercise {#ex-ma-center-cost title="估计一个均值的代价"}
若只假设样本独立同分布且二阶矩有限，证明 $\EE\left(\mathbf{X}^{\mathsf{T}}\mathbf{X}\right)=\left(n-1\right)\Sigma$。

**提示**　将中心化前后的离差平方和相减，再求期望。
:::

::: solution {fold="closed"}
令 $z_i=y_i-\mu$。展开得到 $\mathbf{X}^{\mathsf{T}}\mathbf{X}=\sum_i z_i z_i^{\mathsf{T}}-n\bar z\bar z^{\mathsf{T}}$。第一项期望为 $n\Sigma$。由独立性，$\bar z$ 的协方差为 $\Sigma/n$，且均值为零，故第二项期望为 $\Sigma$。这解释了无偏估计为何除以 $n-1$。已知均值时直接用 $z_i$，分母可取 $n$。
:::

### 随机向量的矩与高斯密度 {#sec-ma-gaussian-identities}

设实随机向量 $x,y$ 有有限二阶矩，记 $\mu=\EE x$、$\Sigma=\operatorname{Cov}\left(x\right)$。将随机向量写成均值与中心化部分之和，立即得到

$$
\begin{aligned}
\EE[\mathbf{A}x+a]&=\mathbf{A}\mu+a,\\
\EE[xx^{\mathsf{T}}]&=\Sigma+\mu\mu^{\mathsf{T}},\\
\operatorname{Cov}\left(\mathbf{A}x,\mathbf{B}y\right)&=\mathbf{A}\operatorname{Cov}\left(x,y\right)\mathbf{B}^{\mathsf{T}}.
\end{aligned}
$$ {numbered=false}

计算两个仿射变换的内积时，记 $u=\mathbf{A}x+a$、$v=\mathbf{B}x+b$。利用 $u^{\mathsf{T}}v=\tr\left(vu^{\mathsf{T}}\right)$ 和迹的线性性，有

$$
\begin{aligned}
\EE[u^{\mathsf{T}}v]
&=\left(\EE u\right)^{\mathsf{T}}\left(\EE v\right)+\tr\left(\mathbf{A}^{\mathsf{T}}\mathbf{B}\Sigma\right),\\
\EE[x^{\mathsf{T}}\mathbf{A}x]
&=\mu^{\mathsf{T}}\mathbf{A}\mu+\tr\left(\mathbf{A}\Sigma\right).
\end{aligned}
$$ {numbered=false}

第二式取 $u=x$、$v=\mathbf{A}x$，对任意相容的实方阵 $\mathbf{A}$ 成立。要算二次型的方差，还需要四阶矩。若 $x$ 服从高斯分布，令 $\mathbf{H}=\left(\mathbf{A}+\mathbf{A}^{\mathsf{T}}\right)/2$，则 $x^{\mathsf{T}}\mathbf{A}x=x^{\mathsf{T}}\mathbf{H}x$，且 [@petersen-matrix-cookbook]

$$
\begin{aligned}
\operatorname{Var}\left(x^{\mathsf{T}}\mathbf{A}x\right)
&=2\tr\left(\left(\mathbf{H}\Sigma\right)^2\right)\\
&\quad+4\mu^{\mathsf{T}}\mathbf{H}\Sigma \mathbf{H}\mu.
\end{aligned}
$$ {numbered=false}

为看清这两项的来源，写 $x=\mu+\Sigma^{1/2}z$，其中 $z$ 为标准正态向量。一次项与二次项的协方差由奇数阶矩为零而消失。一次项 $2\mu^{\mathsf{T}}\mathbf{H}\Sigma^{1/2}z$ 的方差给出第二项。把 $\Sigma^{1/2}\mathbf{H}\Sigma^{1/2}$ 正交对角化后，二次项成为独立标准正态变量平方的加权和。每个平方的方差为 $2$，权重平方和为 $\tr\left(\left(\mathbf{H}\Sigma\right)^2\right)$。例如 $\mu=0$、$\Sigma=\sigma^2 \mathbf{I}$ 时，方差为 $2\sigma^4\lVert \mathbf{H}\rVert_{\mathrm F}^2$。

**白化与微分熵**　对 $d$ 维高斯向量，设 $\Sigma\succ0$，则白化后的 $\Sigma^{-1/2}\left(x-\mu\right)$ 服从标准正态分布。它的长度是马氏距离，长度的平方服从 $\chi_d^2$ 分布，均值为 $d$。将此均值代入负对数密度的期望，按 @ref(math-probability::def-prob-entropy) 取自然对数，得到

$$
h\left(x\right)=\tfrac12\log\det\Sigma+\tfrac d2\log\left(2\pi e\right).
$$ {numbered=false}

再设 $p$ 为该高斯密度，$w=\Sigma^{-1}\left(x-\mu\right)$。先对对数密度求导得 $\nabla_x\log p=-w$，再用乘积法则得

$$
\begin{aligned}
\nabla_x p&=-p w,\\
\nabla_x^2 p&=p\left(ww^{\mathsf{T}}-\Sigma^{-1}\right).
\end{aligned}
$$ {numbered=false}

**给定部分观测**　把联合高斯向量分为 $x_a,x_b$，相应的协方差分块为 $\begin{bmatrix}\mathbf{A}&\mathbf{C}\\C^{\mathsf{T}}&\mathbf{B}\end{bmatrix}$。若 $\mathbf{B}$ 可逆，令 $\mathbf{K}=\mathbf{C}\mathbf{B}^{-1}$。残差 $x_a-\mathbf{K}x_b$ 与 $x_b$ 的互协方差为 $\mathbf{C}-\mathbf{K}\mathbf{B}=0$，由联合高斯性可知两者独立。因此给定 $x_b$ 后，$x_a$ 的条件分布仍为高斯分布，参数为

$$
\begin{aligned}
\mu_{a\mid b}&=\mu_a+\mathbf{K}\left(x_b-\mu_b\right),\\
\Sigma_{a\mid b}&=\mathbf{A}-\mathbf{K}\mathbf{C}^{\mathsf{T}}.
\end{aligned}
$$ {numbered=false}

这里的条件协方差正是 $\mathbf{B}$ 的舒尔补，参见 @ref(math-probability::thm-prob-mvn-properties)。

**合并两份高斯信息**　用 $\phi\left(x;m,\mathbf{S}\right)$ 表示均值为 $m$、协方差为 $\mathbf{S}\succ0$ 的高斯密度。把两个同维密度相乘，指数内的二次项与一次项分别相加。记 $\mathbf{P}_i=\mathbf{S}_i^{-1}$、$p_i\left(x\right)=\phi\left(x;m_i,\mathbf{S}_i\right)$，配方可得

$$
\begin{aligned}
\mathbf{S}&=\left(\mathbf{P}_1+\mathbf{P}_2\right)^{-1},\\
m&=\mathbf{S}\left(\mathbf{P}_1m_1+\mathbf{P}_2m_2\right),\\
p_1\left(x\right)p_2\left(x\right)&=c\,\phi\left(x;m,\mathbf{S}\right).
\end{aligned}
$$ {numbered=false}

对 $x$ 积分可求比例常数。左侧积分是两个独立高斯向量之差在零点的密度，所以 $c=\phi\left(m_1;m_2,\mathbf{S}_1+\mathbf{S}_2\right)$。若把协方差本身也作为随机矩阵，可参看 @ref(math-probability::sec-prob-wishart, text="威沙特与逆威沙特分布")。

### 线性变换把密度搬到哪里 {#sec-ma-linear-density}

设 $s\in\RR^k$ 有密度 $p$，令 $x=\mathbf{A}s$。用狄拉克 $\delta$ 表示推前测度时，$\int p\left(s\right)\delta\left(x-\mathbf{A}s\right)\,\dif s$ 的含义是用任意测试函数 $\varphi$ 对它积分，所得结果为 $\int\varphi\left(\mathbf{A}s\right)p\left(s\right)\,\dif s$。若 $\mathbf{A}$ 是可逆方阵，按 @ref(math-probability::thm-prob-jacobian) 换元，得到密度

$$
p_x\left(x\right)=\frac{p\left(\mathbf{A}^{-1}x\right)}{|\det \mathbf{A}|}.
$$ {numbered=false}

若 $\mathbf{A}$ 的行数大于列数且满列秩，所有概率质量都在 $k$ 维列空间中。它在整个输出空间中没有通常的密度。作薄 QR 分解 $\mathbf{A}=\mathbf{Q}\mathbf{R}$，在正交坐标 $\mathbf{Q}^{\mathsf{T}}x=\mathbf{R}s$ 中换元。由 $|\det \mathbf{R}|=\sqrt{\det\left(\mathbf{A}^{\mathsf{T}}\mathbf{A}\right)}$，对满足 $x=\mathbf{A}\mathbf{A}^+x$ 的点，相对于列空间内的 $k$ 维体积，密度为

$$
p_{\mathrm{im}}\left(x\right)=\frac{p\left(\mathbf{A}^+x\right)}{\sqrt{\det\left(\mathbf{A}^{\mathsf{T}}\mathbf{A}\right)}}.
$$ {numbered=false}

例如 $s\mapsto\left(s,2s\right)$ 把单位区间拉成长度为 $\sqrt5$ 的线段。沿直线的每单位弧长所分得的概率密度就是 $p\left(s\right)/\sqrt5$。

若 $\mathbf{A}$ 满行秩且列数更多，先取正交矩阵 $[\mathbf{Q}_1,\mathbf{Q}_2]$，让 $\mathbf{Q}_2$ 的列张成核。写 $s=\mathbf{Q}_1u+\mathbf{Q}_2v$，则 $x=\left(\mathbf{A}\mathbf{Q}_1\right)u$。正交换元保持体积，先对 $v$ 积分，再对 $u$ 作方阵换元，得到

$$
p_x\left(x\right)=\frac{\int p\left(\mathbf{A}^+x+\mathbf{Q}_2v\right)\,\dif v}{\sqrt{\det\left(\mathbf{A}\mathbf{A}^{\mathsf{T}}\right)}}.
$$ {numbered=false}

这里 $\mathbf{Q}_1\left(\mathbf{A}\mathbf{Q}_1\right)^{-1}x$ 是与核正交的解，故等于 $\mathbf{A}^+x$。例如只保留第一坐标时，分母为一，积分正是求边缘密度。

### 计算前先检查哪些条件

从 @ref(tab-ma-pitfalls) 选一行，试着给等式补足条件或找一个二阶反例。下一章在 @ref(sec-ma-data-applications) 讨论投影、滤波与方差最小化时，仍会用到这些区别。

::: table {#tab-ma-pitfalls caption="从矩阵运算的条件判断结论"}
| 问题 | 判断依据 |
| --- | --- |
| 平方的交叉项能合并吗 | $\mathbf{A}\mathbf{B}+\mathbf{B}\mathbf{A}$ 等于 $2\mathbf{A}\mathbf{B}$ 当且仅当两者交换。 |
| 指数能拆开吗 | 交换是充分条件。若要对所有小参数都能拆开，比较二次项可知也必须交换。 |
| 行列式和求逆能按加法分配吗 | 取两个二阶单位阵，其和的行列式为 $4$，逆为 $\mathbf{I}/2$。 |
| 可逆就能对角化吗 | 非平凡的若尔当块在特征值非零时可逆，特征向量仍不足。 |
| 元素为正就正定吗 | 二阶全一矩阵有零特征值。正定还要求埃尔米特性和二次型严格为正。 |
| 奇异值等于特征值吗 | 正规矩阵的奇异值是特征值的模，按大小重排。 |
| 行列式小或残差小能说明精度吗 | 缩放单位阵不改变条件数。病态方程即使残差小，解也可能不准。 |
| 半正定序能平方吗 | 交换时可以逐项比较。一般情形见 @ref(ex-ma-71)。 |
| 矩阵指数逐项算吗 | 零矩阵的指数为单位阵，逐元素取指数会得到全一矩阵。 |
| 渐近稳定意味着长度单调下降吗 | @ref(exa-ma-transient-peak) 中的非正规系统会先放大某些初值。 |
:::
