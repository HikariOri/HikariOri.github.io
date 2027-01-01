---
id: ch-calc-series-functions
title: 函数列与一致收敛
---

# 函数列与一致收敛

在 $0\le x<1$ 上用零近似 $x^n$，要求误差小于 $1/100$。若取 $x=1/2$，算到 $n=7$ 就够了。若取 $x=9/10$，则 $(9/10)^{43}\approx0.01078$，$(9/10)^{44}\approx0.00970$，要到 $n=44$ 才第一次达到要求。现在把问题倒过来。先选好一个整数 $N$，再让别人任取 $x$。能保证从第 $N$ 项起误差都合格吗？

上一章有两次类似的选择。@ref(ex-calc-353) 中，给定误差之后，求和的截断下标可以对整个区间 $[0,1]$ 通用。@ref(ex-calc-354) 中，无论把下标取得多大，总能找到一个点，使正弦级数接下来的一段和仍大于 $1/4$。要说明两者的差别，先把每个部分和看成一个函数。

## 谁先选定，点还是下标 {#sec-calc-pointwise}

设 $E\subseteq\RR$ 非空。对每个正整数 $n$，给定一个函数 $f_n:E\to\RR$，就得到一个**函数列** $(f_n)$。固定 $n$ 看到的是一条函数图像，固定 $x$ 得到的则是一列实数

$$
f_1(x),\ f_2(x),\ \ldots,\ f_n(x),\ \ldots
$$ {numbered=false}

::: definition {#def-calc-pointwise title="逐点收敛（pointwise convergence）"}
若对每个 $x\in E$，数列 $(f_n(x))$ 都收敛到 $f(x)$，就称 $(f_n)$ 在 $E$ 上**逐点收敛**于 $f$。换言之，对每个 $x\in E$ 和每个 $\varepsilon>0$，存在正整数 $N=N(x,\varepsilon)$，使所有 $n\ge N$ 都满足

$$
|f_n(x)-f(x)|<\varepsilon.
$$ {numbered=false}
:::

逐点极限由数列极限的唯一性逐点确定。求出候选函数后，还可以问能否对所有点采用同一个起始下标[@apostol-calculus; @rudin-pma]。

::: definition {#def-calc-uniform-conv title="一致收敛（uniform convergence）"}
若对每个 $\varepsilon>0$，存在正整数 $N=N(\varepsilon)$，使得对一切 $n\ge N$ 及一切 $x\in E$ 都有

$$
|f_n(x)-f(x)|<\varepsilon,
$$ {numbered=false}

则称 $(f_n)$ 在 $E$ 上**一致收敛**于 $f$，记作 $f_n\rightrightarrows f$。这里 $N$ 可以依赖于集合 $E$，不能依赖于其中的点 $x$。
:::

比较两种定义中量词的次序。给定 $\varepsilon>0$，下面两行的量词后面都接同一个条件 $|f_n(x)-f(x)|<\varepsilon$。

- 逐点收敛的量词次序为 $\forall x\in E\;\exists N\;\forall n\ge N$。
- 一致收敛的量词次序为 $\exists N\;\forall x\in E\;\forall n\ge N$。

后一种选择当然也适用于任何一个固定点。因此一致收敛必蕴含逐点收敛。若逐点极限为 $f$，就不可能通过改选另一个极限函数来获得一致收敛。

在图像上，沿 $f$ 的图像向上、向下各平移 $\varepsilon$，形成两条边界。一致收敛要求从某一项起，每一条图像都**整条**落在两条边界之间。逐点收敛只要求沿每一条固定的竖线观察时，交点最终落在这条竖线上的允许范围内。

::: example {#exa-calc-uniform-powers title="同一列幂函数，三个定义域"}
设 $f_n(x)=x^n$。在 $[0,1)$ 上，每个固定的 $x$ 都满足 $x^n\to0$。回到章首的问题，无论选定哪个 $N$，取

$$
x_N=2^{-1/N}\in[0,1),
$$ {numbered=false}

就有 $f_N(x_N)=1/2$。这已经违反了误差小于 $1/100$ 的要求，故收敛不一致。

若预先限定 $0\le x\le r<1$，则 $0\le x^n\le r^n$。由 @ref(exa-calc-geometric-limit, text="等比数列的极限")，可以选 $N$ 使 $r^N<\varepsilon$。对任意 $n\ge N$ 和 $x\in[0,r]$，都有 $x^n\le r^n\le r^N<\varepsilon$。故在每个这样的闭区间上一致收敛于零。

若把右端点 $1$ 加回来，则 $f_n(1)=1$。在 $[0,1]$ 上，逐点极限为

$$
f(x)=\begin{cases}
0,&0\le x<1,\\
1,&x=1.
\end{cases}
$$ {#eq-calc-powers-limit}

右端点本身的误差恒为零。阻碍一致收敛的仍然是那些任意靠近 $1$ 而小于 $1$ 的点 $x_N$。
:::

![幂函数的三条图像在高度为二分之一处与水平虚线相交。幂次增大，交点向右端点靠近](../assets/figures/calc-uniform-powers.svg) {#fig-calc-uniform-powers caption="幂次依次取 1、4、16。固定任意小于 1 的横坐标观察，高度都趋于零。沿虚线上的交点移动，高度始终为二分之一。"}

::: exercise {#ex-calc-finite-uniform title="只有有限个点时"}
设 $E=\{x_1,\ldots,x_m\}$。证明在 $E$ 上逐点收敛必一致收敛。若 $E$ 只是可数无限集，这个推论还成立吗？

**提示**　对固定误差，把每个点所需的起始下标列出来。再考虑上例中所有 $x_N$ 组成的集合。
:::

::: solution {fold="closed"}
给定 $\varepsilon>0$，逐点收敛给出每个 $x_i$ 处的下标 $N_i$。取 $N=\max\{N_1,\ldots,N_m\}$，则 $n\ge N$ 时，所有点的误差同时小于 $\varepsilon$。

在可数无限集 $E=\{2^{-1/k}:k\ge1\}$ 上，$x^n$ 逐点趋于零，但对每个 $n$，点 $2^{-1/n}$ 处的函数值仍为 $1/2$。无穷多个起始下标未必有共同的上界。
:::

## 怎样量出整条图像的误差 {#sec-calc-uniform-sup}

### 上确界与最大值

记

$$
d_n=\sup_{x\in E}|f_n(x)-f(x)|.
$$ {#eq-calc-uniform-distance}

若误差在 $E$ 上无界，约定 $d_n=+\infty$。若差函数有界，也常写成 $d_n=\|f_n-f\|_\infty$，称为差函数的**上确界范数**。即使 $f_n$ 与 $f$ 各自无界，它们的差也可能有界。

::: theorem {#thm-calc-uniform-sup title="一致收敛的上确界判据"}
函数列 $(f_n)$ 在 $E$ 上一致收敛于 $f$，当且仅当 $d_n\to0$。
:::

::: proof
设函数列一致收敛于 $f$。给定 $\varepsilon>0$，取 $N$ 使 $n\ge N$ 时每个点的误差都小于 $\varepsilon/2$。于是 $\varepsilon/2$ 是这些误差的一个上界，故

$$
0\le d_n\le\varepsilon/2<\varepsilon.
$$ {numbered=false}

反过来，若 $d_n\to0$，给定 $\varepsilon>0$，取 $N$ 使 $n\ge N$ 时 $d_n<\varepsilon$。对每个 $x\in E$，有 $|f_n(x)-f(x)|\le d_n<\varepsilon$。这个 $N$ 对全体 $x$ 都有效。
:::

第一步预留一半误差，是因为上确界未必能取到。对 $[0,1)$ 上的 $x^n$，每个函数值都严格小于 $1$，但固定 $n$ 让 $x\to1^-$ 就能任意接近 $1$，所以 $d_n=1$。把定义域换成 $[0,1]$，用 @ref(eq-calc-powers-limit) 计算误差，仍有 $d_n=1$，而且仍无最大误差。此时区间虽闭，误差函数在右端点却不连续，不能套用 @ref(thm-calc-evt, text="最值定理")。

::: example {#exa-calc-uniform-abs title="用光滑曲线逼近折角"}
在整条实轴上取 $f_n(x)=\sqrt{x^2+1/n^2}$。对固定的 $x$，极限为 $|x|$。为寻找对所有 $x$ 有效的界，先有理化，

$$
\begin{aligned}
&0\le\sqrt{x^2+1/n^2}-|x|\\
&=\frac{1/n^2}{\sqrt{x^2+1/n^2}+|x|}\\
&\le\frac1n.
\end{aligned}
$$ {numbered=false}

最后一步用到分母至少为 $1/n$。在 $x=0$ 取到等号，故 $d_n=1/n$。这里不需要截短实轴。即使在无界区间上，也能保证整条图像同时接近目标。
:::

::: exercise {#ex-calc-uniform-domain title="同一个误差式在不同集合上"}
设 $f_n(x)=x+x/n$，$f(x)=x$。在 $[-3,3]$ 与 $\RR$ 上分别求 $d_n$，判断两种收敛性。

**提示**　固定 $n$ 后再让 $|x|$ 增大。
:::

::: solution {fold="closed"}
对每个固定的实数 $x$，误差 $|x|/n\to0$，故两个集合上都有逐点收敛。在 $[-3,3]$ 上，$d_n=3/n\to0$，收敛一致。在 $\RR$ 上，每个 $d_n$ 都为 $+\infty$。例如取 $x=n$，误差始终为 $1$，故收敛不一致。
:::

### 用移动的点否定一致收敛

把一致收敛的量词逐个否定，得到如下条件。存在**固定的** $\varepsilon_0>0$，使得对每个 $N$，都能找到 $n\ge N$ 和 $x\in E$ 满足

$$
|f_n(x)-f(x)|\ge\varepsilon_0.
$$ {#eq-calc-uniform-negation}

这里的 $x$ 可以随 $n$ 改变，也不要求每个足够大的 $n$ 都能找到这样的点。

::: proposition {#prop-calc-uniform-moving title="移动取样点判据"}
$f_n$ 在 $E$ 上一致收敛于 $f$，当且仅当对任意点列 $x_n\in E$，都有

$$
f_n(x_n)-f(x_n)\longrightarrow0.
$$ {#eq-calc-uniform-moving}
:::

::: proof
一致收敛时，每个 $x_n$ 处的误差都不超过 $d_n$，故结论成立。

反过来，若收敛不一致，按 @ref(eq-calc-uniform-negation) 取 $\varepsilon_0$。从 $N=1$ 开始选择 $n_1$ 和 $x_{n_1}$。已选到 $n_j$ 后，令 $N=n_j+1$ 再选，得到严格递增的下标和相应的点，误差都至少为 $\varepsilon_0$。在其余下标处随意填入 $E$ 的一个固定点，便得到一列 $x_n$，其误差有一个子列不趋于零。这与题设矛盾。
:::

::: example {#exa-calc-uniform-tent title="每个固定点最终都看不到的尖峰"}
在 $[0,1]$ 上，对每个 $n\ge2$ 令

$$
\begin{aligned}
&h_n(x)\\
&=\max\{1-|nx-1|,0\}.
\end{aligned}
$$ {#eq-calc-uniform-tent}

它在 $[0,1/n]$ 上从零线性升到 $1$，在 $[1/n,2/n]$ 上又降到零，其余地方为零。固定 $x>0$，只要 $n\ge2/x$ 就有 $h_n(x)=0$。在 $x=0$ 处也恒为零。因此逐点极限是连续的零函数。

取 $x_n=1/n$，则 $h_n(x_n)=1$，所以不一致收敛。这里每个 $h_n$ 和极限函数都连续，定义域也是有界闭区间。若只在有限多个固定点观测，等到下标足够大，测得的误差会全是零，真正的最大误差却一直为 $1$。
:::

![两个相同坐标系上画出下标四和三十二的三角形尖峰。两图中的峰高相同，下图的尖峰完全落在前两个网格点之间](../assets/figures/calc-uniform-tents.svg) {#fig-calc-uniform-tents caption="圆点是八等分网格上的读数。上图恰好取到峰顶，下图所有读数都是零。虚线标出同一高度。"}

::: exercise {#ex-calc-uniform-subsequence title="只在一部分下标上出现尖峰"}
在 $[0,1]$ 上，令 $g_n$ 在偶数下标时等于上例的 $h_n$，在奇数下标时恒为零。求逐点极限和 $d_n$。是否存在一列点 $x_n$，使得每个充分大的 $n$ 都有 $g_n(x_n)\ge1/2$？

**提示**　把 $d_n$ 的奇偶两个子列分开看。
:::

::: solution {fold="closed"}
奇数下标时函数恒为零，偶数下标时每个固定点处的值最终为零，故逐点极限也是零。奇数下标有 $d_n=0$，偶数下标有 $d_n=1$，因此 $d_n$ 不趋于零。所问的点列不存在，因为所有奇数下标都不满足要求。要否定一致收敛，只需在任意靠后的某个偶数下标取 $x_n=1/n$ 即可。
:::

## 不知道极限函数时怎样判定 {#sec-calc-uniform-cauchy}

若已知极限函数，就可以直接估计 $d_n$。但计算一列逐次近似时，极限函数往往正是所求。此时能比较的是两次近似之间的差。和实数列一样，两次近似的下标必须能够独立变化。

::: theorem {#thm-calc-uniform-cauchy title="一致柯西准则"}
实值函数列 $(f_n)$ 在 $E$ 上一致收敛于某个实值函数，当且仅当对每个 $\varepsilon>0$，都存在正整数 $N$，使得对所有 $m,n\ge N$ 和所有 $x\in E$ 都有

$$
|f_m(x)-f_n(x)|<\varepsilon.
$$ {#eq-calc-uniform-cauchy}
:::

::: proof
若 $f_n\rightrightarrows f$，给定 $\varepsilon>0$，选 $N$ 使 $n\ge N$ 时所有点的误差都小于 $\varepsilon/2$。于是对 $m,n\ge N$ 和 $x\in E$，

$$
\begin{aligned}
&|f_m(x)-f_n(x)|\\
&\le |f_m(x)-f(x)|\\
&\quad+|f(x)-f_n(x)|<\varepsilon.
\end{aligned}
$$ {numbered=false}

反过来，先固定任意一个 $x\in E$。由所给条件，$(f_n(x))$ 是实数柯西列。由 @ref(thm-calc-cauchy, text="实数的柯西收敛准则")，它有有限极限。对每个点这样定义

$$
f(x)=\lim_{m\to\infty}f_m(x).
$$ {numbered=false}

到这里得到的是逐点收敛。为了证明一致收敛，重新给定 $\varepsilon>0$，在一致柯西条件中用 $\varepsilon/2$ 选取对所有点都有效的 $N$。固定任意 $n\ge N$ 和 $x\in E$，令 $m\to\infty$，得到

$$
\begin{aligned}
&|f(x)-f_n(x)|\\
&=\lim_{m\to\infty}|f_m(x)-f_n(x)|\\
&\le\varepsilon/2<\varepsilon.
\end{aligned}
$$ {numbered=false}

取极限后严格不等号可能变成等号，这正是先取 $\varepsilon/2$ 的原因。虽然取极限时固定了 $x$，先前选好的 $N$ 并未改变。因此结论对所有点同时成立。
:::

::: example {#exa-calc-uniform-step title="修正量的上界逐次减半"}
在 $E$ 上任取实值函数 $f_1$，按下式逐次修正，

$$
\begin{aligned}
&f_{k+1}(x)\\
&=f_k(x)+2^{-k}\sin(f_k(x)).
\end{aligned}
$$ {numbered=false}

即使不知道最后的函数是什么，也能估计 $m>n$ 时两次近似之间的差，

$$
\begin{aligned}
&|f_m(x)-f_n(x)|\\
&\le\sum_{k=n}^{m-1}2^{-k}\\
&\le 2^{1-n}.
\end{aligned}
$$ {numbered=false}

这里把相邻差累加，并使用了 @ref(eq-calc-geometric-sum, text="等比级数求和公式")。上界既不含 $x$ 也不含 $m$，且随 $n$ 趋于零，故存在一致极限 $f$。再令 $m\to\infty$，得到 $|f(x)-f_n(x)|\le2^{1-n}$。例如取 $n=11$，绝对误差就不超过 $1/1024$。
:::

::: exercise {#ex-calc-uniform-adjacent title="相邻两条图像靠近就够了吗"}
设 $f_n(x)=x^n$，$0\le x\le1$。证明相邻两项之差的绝对值一致趋于零。再直接用 $f_n$ 与 $f_{2n}$ 的差否定一致柯西条件。

**提示**　求 $x^n(1-x)$ 的最大值。比较相隔 $n$ 步的两项时，令 $x^n=1/2$。
:::

::: solution {fold="closed"}
相邻差的绝对值为 $x^n(1-x)$。它在两端都为零，内部导数为 $x^{n-1}[n-(n+1)x]$，在 $x=n/(n+1)$ 处由正变负。故最大值为

$$
\left(\frac{n}{n+1}\right)^n\frac1{n+1}
\le\frac1{n+1}\to0.
$$ {numbered=false}

但令 $x_n=2^{-1/n}$，就有 $f_n(x_n)-f_{2n}(x_n)=1/2-1/4=1/4$。取 $\varepsilon=1/4$，无论给出什么起始下标，都能在它以后找到这样一对下标。相邻差的估计没有控制任意多步的总变化。
:::

## 连续性怎样传到极限 {#sec-calc-uniform-continuity-limit}

若 $f_n$ 在 $x_0$ 附近变化很小，要说明 $f$ 也如此，可以从 $f(x_0)$ 走到 $f_n(x_0)$，沿同一条近似曲线走到 $f_n(x)$，最后回到 $f(x)$。第一步和第三步都要靠近似精度来控制。难点在于选取近似曲线时，邻近的点 $x$ 还没有确定。

::: theorem {#thm-calc-uniform-continuous title="连续函数的一致极限"}
设 $f_n\rightrightarrows f$ 于 $E$，且每个 $f_n$ 都在 $x_0\in E$ 处连续。则 $f$ 在 $x_0$ 处连续。特别地，若每个 $f_n$ 在 $E$ 上连续，则 $f$ 在 $E$ 上连续。
:::

::: proof
给定 $\varepsilon>0$。先由一致收敛选定一个下标 $k$，使每个 $y\in E$ 都满足 $|f_k(y)-f(y)|<\varepsilon/3$。现在只考察这一个固定的连续函数 $f_k$。由 @ref(def-calc-continuity, text="一点处的连续性")，存在 $\delta>0$，使 $x\in E$ 且 $|x-x_0|<\delta$ 时，

$$
|f_k(x)-f_k(x_0)|<\varepsilon/3.
$$ {numbered=false}

对这样的 $x$，在三角不等式中插入这两个函数值，

$$
\begin{aligned}
&|f(x)-f(x_0)|\\
&\le |f(x)-f_k(x)|\\
&\quad+|f_k(x)-f_k(x_0)|\\
&\quad+|f_k(x_0)-f(x_0)|\\
&<\varepsilon.
\end{aligned}
$$ {#eq-calc-uniform-three}

因此 $f$ 在 $x_0$ 处连续。若每一点都满足假设，就可逐点应用此结论。
:::

这里允许 $\delta$ 依赖于已经固定的 $k$。若只有逐点收敛，在 $x_0$ 处选出的 $k$ 未必能在邻近的 $x$ 处控制第一项。@ref(exa-calc-uniform-powers) 中每个 $x^n$ 都连续，极限却在 $1$ 处间断，正好说明这一点。

::: exercise {#ex-calc-uniform-continuous-limit title="一致连续性也能传到极限吗"}
若每个 $f_n$ 都在 $E$ 上一致连续，且 $f_n$ 在 $E$ 上一致收敛于 $f$，证明 $f$ 在 $E$ 上一致连续。是否需要所有 $f_n$ 共用同一个 $\delta$？

**提示**　把 @ref(eq-calc-uniform-three) 中的 $x_0$ 换成任意第二个点 $y$。
:::

::: solution {fold="closed"}
给定 $\varepsilon>0$，先选 $k$ 使所有点的近似误差都小于 $\varepsilon/3$。再由 $f_k$ 的 @ref(def-calc-uniform-continuity, text="一致连续性") 选 $\delta>0$，使任意 $x,y\in E$ 只要满足 $|x-y|<\delta$，就有 $|f_k(x)-f_k(y)|<\varepsilon/3$。把 $f_k(x)$ 和 $f_k(y)$ 插入 $f(x)-f(y)$，三项绝对值之和小于 $\varepsilon$。这个 $\delta$ 与点对无关。只用了一个 $f_k$ 的一致连续性，无需事先为所有下标选同一个 $\delta$。
:::

### 连续性以外的两个问题

::: example {#exa-calc-uniform-riemann title="逐点极限甚至可能不再黎曼可积"}
在 $[0,1]$ 上，令 $g_n$ 在所有既约分母不超过 $n$ 的有理点取 $1$，在其余点取 $0$。固定 $n$ 时，这样的有理点只有有限个，因为每个分母 $q\le n$ 至多对应 $q+1$ 个分子。由 @ref(thm-calc-riemann-finite, text="有限个间断点时的可积性")，每个 $g_n$ 都黎曼可积。

固定一个有理点，从下标达到它的既约分母起，函数值恒为 $1$。无理点处函数值恒为零。故逐点极限就是 @ref(exa-calc-riemann-dirichlet, text="狄利克雷函数")。每个非退化小区间都含有有理点和无理点，所以任意划分的上下和之差都是 $1$。由 @ref(thm-calc-darboux, text="达布判据")，极限函数不黎曼可积。
:::

::: example {#exa-calc-uniform-derivative title="光滑图像的一致极限可以有折角"}
回到 @ref(exa-calc-uniform-abs)。每个 $f_n$ 都可微，且

$$
f_n'(x)=\frac{x}{\sqrt{x^2+1/n^2}}.
$$ {numbered=false}

在零点，所有 $f_n'(0)$ 都为零。但一致极限 $|x|$ 在零点的左、右导数分别为 $-1$ 和 $1$，没有导数。一致收敛控制的是高度差，差商还要除以趋于零的水平距离。若要逐项求导，通常还要检查导数列是否一致收敛。
:::

## 函数项级数的部分和 {#sec-calc-series-uniform}

给定函数 $u_k:E\to\RR$，令

$$
S_n(x)=\sum_{k=1}^n u_k(x).
$$ {numbered=false}

若 $S_n$ 在 $E$ 上逐点收敛于 $S$，就称函数项级数 $\sum u_k$ 逐点收敛于 $S$。若 $S_n$ 在 $E$ 上一致收敛于 $S$，就称该级数**一致收敛**于 $S$。

::: corollary {#cor-calc-series-uniform-cauchy title="函数项级数的一致柯西准则"}
级数 $\sum u_k$ 在 $E$ 上一致收敛，当且仅当对每个 $\varepsilon>0$，存在正整数 $N$，使一切 $m>n\ge N$ 和所有 $x\in E$ 满足

$$
\left|\sum_{k=n+1}^m u_k(x)\right|<\varepsilon.
$$ {#eq-calc-series-uniform-cauchy}
:::

::: proof
上式左端等于 $|S_m(x)-S_n(x)|$。交换两下标不改变绝对值，两下标相等时差为零。因此这就是对部分和列应用 @ref(thm-calc-uniform-cauchy) 的条件。
:::

::: example {#exa-calc-uniform-sine title="同一正弦级数在不同区间上"}
对 $\sum_{k=1}^\infty\sin(kx)/k$，上章已证逐点收敛。固定 $0<\delta<\pi$。由 @ref(eq-calc-series-sine-tail, text="正弦级数的余项估计")，在 $[\delta,2\pi-\delta]$ 上有

$$
\begin{aligned}
&|S(x)-S_n(x)|\\
&\le\frac1{(n+1)\sin(\delta/2)}.
\end{aligned}
$$ {numbered=false}

右端与 $x$ 无关且趋于零，故收敛一致。由于各个部分和连续，和函数在这个区间上连续。

但在 $[0,\pi]$ 上，取 $x_n=\pi/(4n)$，当 $n<k\le2n$ 时，$kx_n$ 介于 $\pi/4$ 与 $\pi/2$ 之间。因此

$$
\begin{aligned}
&\sum_{k=n+1}^{2n}\frac{\sin(kx_n)}k\\
&\ge n\frac{\sqrt2}{2}\frac1{2n}
=\frac{\sqrt2}4.
\end{aligned}
$$ {numbered=false}

这就是 @ref(ex-calc-354) 的估计。任取 $N$，都可选 $n\ge N$、$m=2n$ 和上述 $x_n$，使一致柯西条件对 $\varepsilon=1/4$ 失效。即使删掉 $0$，这些取样点仍都在 $(0,\pi]$ 内，故在这个半开区间上也不一致收敛。
:::

::: exercise {#ex-calc-uniform-terms title="通项趋于零也要一致吗"}
若函数项级数一致收敛，证明 $u_n$ 一致趋于零。反过来，通项一致趋于零能否保证一个已经逐点收敛的级数一致收敛？

**提示**　在一致柯西条件中只取一项，再检查上例。
:::

::: solution {fold="closed"}
给定 $\varepsilon>0$，取一致柯西条件给出的 $N$。对每个 $n\ge N+1$，取尾段从第 $n$ 项到第 $n$ 项，得到对所有点都成立的 $|u_n(x)|<\varepsilon$。所以通项一致趋于零。反向结论不成立。上例中 $|\sin(nx)/n|\le1/n$ 在整个实轴上成立，可是级数在 $[0,\pi]$ 上仅逐点收敛。
:::

做 @ref(ex-calc-60) 的函数列部分和 @ref(ex-calc-355) 至 @ref(ex-calc-362)，再用 @ref(ch-lab-04-series, text="级数实验") 比较固定网格与移动取样点的读数。若每项的绝对值都能用一个与 $x$ 无关的数控制，就有机会把函数项级数的尾部估计交给数项级数。下一章的 @ref(thm-calc-weierstrass-m, text="魏尔斯特拉斯优级数判别法") 正是这样做的。
