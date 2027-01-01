---
id: ch-calc-series-transforms
title: 数项级数与部分和
---

# 数项级数与部分和

两个人从同一点沿直线向前走。第一个人第一步走半米，以后每步走上一步的一半。第二个人第 $n$ 步走 $1/n$ 米。无论给定多短的一段距离，过一段时间，两个人的单步长度都会小于它。他们各自能走出一米、十米、一百米吗？

先记下走完前 $N$ 步时的位置。第一个人走了

$$
\frac12+\frac14+\cdots+\frac1{2^N}
=1-\frac1{2^N}
$$ {numbered=false}

米。把左边乘以 $2$ 再减去原式，中间各项就消去了。他始终走不到一米，但可以任意接近一米。第二个人的步长也趋于零，却能走出任意远。要看出差别，关键在于从第 $N$ 步以后，**连续许多步合在一起**还能走多远。

## 无穷和由部分和定义 {#sec-calc-series}

::: definition {#def-calc-series title="数项级数、部分和与级数的和"}
给定实数列 $(a_n)_{n\ge1}$，称形式和

$$
\sum_{n=1}^{\infty}a_n=a_1+a_2+\cdots
$$ {numbered=false}

为**数项级数**（series），$a_n$ 为它的通项。前 $N$ 项的和称为第 $N$ 个**部分和**（partial sum），记为

$$
S_N=\sum_{n=1}^N a_n,\qquad S_0=0.
$$ {#eq-calc-partial-sum}

若部分和数列有有限极限 $S$，称级数**收敛**，称 $S$ 为级数的和，写作 $\sum_{n=1}^\infty a_n=S$。否则称级数**发散**。
:::

同一个求和符号既可以表示要研究的级数，也可以在已知收敛时表示它的和。计算时先写有限和，就能知道每一步是在做有限次加法，还是在取极限。

### 从增量恢复位置，从位置读出增量

相邻部分和只有最后一项不同，所以

$$
a_n=S_n-S_{n-1},\qquad n\ge1.
$$ {#eq-calc-series-difference}

给定任意一列实数 $S_1,S_2,\ldots$，补上 $S_0=0$，用上式定义 $a_n$，则从 $a_1$ 到 $a_N$ 相加恰好得到 $S_N$。因此，部分和本身可以像一般数列那样振荡、无界或者收敛。

::: example {#exa-calc-series-osc title="有界的部分和"}
级数 $1-1+1-1+\cdots$ 的偶数项部分和 $S_{2m}=0$，奇数项部分和 $S_{2m-1}=1$。由 @ref(prop-calc-subsequence-limit, text="收敛数列的子列性质")，它发散。只把相邻两项配成一对再求和，看到的是偶数项部分和，漏掉了每对中途达到的位置。
:::

::: proposition {#prop-calc-series-term title="级数收敛的必要条件"}
若 $\sum_{n=1}^\infty a_n$ 收敛，则 $a_n\to0$。
:::

::: proof
设 $S_n\to S$。因为 $n-1$ 也趋于无穷，所以 $S_{n-1}\to S$。由 @ref(eq-calc-series-difference) 和 @ref(thm-calc-seq-arithmetic, text="数列极限的减法法则")，$a_n\to S-S=0$。
:::

由逆否命题，只要通项不趋于零，就能断定级数发散。这称为**通项判别法**。例如 $n/(2n+1)\to1/2$，所以以它为通项的级数发散。若通项趋零，收敛性还要另行判断。

::: exercise {#ex-calc-series-start title="别忘了第一个增量"}
已知对每个 $n\ge1$，部分和为 $S_n=2+1/n$。求通项与级数的和。能否把 $n=1$ 直接代入相邻两式相减所得的公式？

**提示**　题给的式子只对正下标成立。
:::

::: solution {fold="closed"}
$a_1=S_1=3$。当 $n\ge2$ 时，

$$
a_n=\frac1n-\frac1{n-1}=-\frac1{n(n-1)}.
$$ {numbered=false}

这个表达式在 $n=1$ 时没有定义。约定的 $S_0=0$ 不能用 $2+1/n$ 算出。由 $S_n\to2$，级数的和为 $2$。
:::

### 改动有限项与逐项相加

固定 $k$，对 $N>k$ 有

$$
\sum_{n=k+1}^N a_n=S_N-S_k.
$$ {numbered=false}

右边只差一个常数，故去掉前 $k$ 项不改变敛散性。若原和为 $S$，去掉后和为 $S-S_k$。同样，改动有限项不改变敛散性，收敛时总和要加上这些项各自改变量的和。

::: proposition {#prop-calc-series-linear title="收敛级数的线性运算"}
若 $\sum a_n=A$、$\sum b_n=B$ 都收敛，且 $\alpha,\beta$ 为常数，则

$$
\begin{aligned}
&\sum_{n=1}^\infty(\alpha a_n+\beta b_n)\\
&\quad=\alpha A+\beta B.
\end{aligned}
$$ {numbered=false}
:::

::: proof
记两个级数的部分和为 $A_N,B_N$。有限和可以逐项相加、提出常数，故左边的部分和等于 $\alpha A_N+\beta B_N$。对两边取极限即得结论。
:::

这里要求拆出的两列部分和各自有有限极限。下面的裂项求和正好说明，先在有限和内相减可以保留逐项抵消的关系。

## 两种能写出余项的级数 {#sec-calc-series-exact}

若级数收敛到 $S$，截取前 $N$ 项之后剩下的和称为**余项**，记为

$$
R_N=S-S_N=\sum_{n=N+1}^\infty a_n.
$$ {#eq-calc-series-tail}

这里 $R_N$ 带符号，近似值的绝对误差为 $|R_N|$。若级数发散，就没有这样一个实数 $S$ 可供相减。

### 等比级数的起始下标

::: theorem {#thm-calc-geometric-series title="等比级数（几何级数）"}
设 $a,r\in\RR$。从 $n=0$ 起求和，首项取 $a$，以后每项等于前一项乘 $r$。若 $a=0$，则对每个 $r$，级数都收敛到零。若 $a\ne0$，则级数收敛当且仅当 $|r|<1$，此时

$$
\sum_{n=0}^{\infty} ar^n=\frac a{1-r}.
$$ {#eq-calc-geometric-sum}

这里把零次幂这一项约定为 $1$，也包括 $r=0$ 的情形。
:::

::: proof
$a=0$ 时各项全为零。以下设 $a\ne0$。若 $|r|\ge1$，则 $|ar^n|\ge|a|>0$，通项不趋于零，由 @ref(prop-calc-series-term) 知级数发散。

若 $|r|<1$，记**前 $N$ 项**的和为 $G_N$，于是最后一项的下标为 $N-1$。将 $G_N$ 乘以 $r$，每一项都向后移一位。逐项相减得

$$
\begin{aligned}
G_N-rG_N&=a-ar^N,\\
G_N&=\frac{a(1-r^N)}{1-r}.
\end{aligned}
$$ {numbered=false}

由 @ref(exa-calc-geometric-limit, text="公比的幂趋于零")，令 $N\to\infty$ 即得所求。
:::

由总和减去有限和可得前 $N$ 项以后的余项

$$
R_N=\frac{ar^N}{1-r},\qquad |r|<1.
$$ {#eq-calc-geometric-tail}

若说的是“加到下标 $N$”，从 $0$ 开始已经加了 $N+1$ 项，余项的分子要写成 $ar^{N+1}$。

::: example {#exa-calc-geometric-alternate title="在极限两侧交替逼近"}
取 $a=1$、$r=-1/2$。前四个部分和依次为 $1,1/2,3/4,5/8$，总和为 $2/3$。此时

$$
R_N=\frac23\left(-\frac12\right)^N.
$$ {numbered=false}

奇数项部分和偏大，偶数项部分和偏小。每多加一项，误差的绝对值就减半。
:::

![以项数为横轴，前八个部分和交替落在三分之二上方和下方。每点到水平虚线的竖直距离依次减半](../assets/figures/calc-series-geo.svg) {#fig-calc-series-geo caption="公比为负二分之一。横坐标记已经相加的项数。竖线段标出绝对误差，横向虚线表示级数的和。"}

::: exercise {#ex-calc-geometric-count title="误差严格小于千分之一"}
上例至少需要取多少项，才能使绝对误差严格小于 $10^{-3}$？最后保留的项的下标是多少？

**提示**　比较 $3\cdot2^N$ 与 $2000$。
:::

::: solution {fold="closed"}
条件是 $2/(3\cdot2^N)<1/1000$，即 $3\cdot2^N>2000$。取 $N=9$ 时左边为 $1536$，取 $N=10$ 时为 $3072$。它随 $N$ 严格增加，故最少取 $10$ 项，最后下标为 $9$。
:::

### 裂项相消要留下两端

::: proposition {#prop-calc-telescoping title="裂项相消级数"}
设 $a_n=b_n-b_{n+1}$。则 $\sum_{n=1}^\infty a_n$ 收敛当且仅当 $(b_n)$ 有有限极限。若 $b_n\to L$，则和为 $b_1-L$，余项为 $b_{N+1}-L$。
:::

::: proof
把前 $N$ 项写成两个有限和的差，

$$
\begin{aligned}
S_N&=\sum_{n=1}^N b_n-\sum_{n=2}^{N+1}b_n\\
&=b_1-b_{N+1}.
\end{aligned}
$$ {numbered=false}

若 $b_n\to L$，则 $S_N\to b_1-L$。反过来，若 $S_N\to S$，则 $b_{N+1}=b_1-S_N\to b_1-S$。最后用总和减去 $S_N$ 得余项。
:::

::: example {#exa-calc-series-telescope title="每次添上的量与还差的量"}
取 $b_n=1/n$。由于

$$
\frac1{n(n+1)}=\frac1n-\frac1{n+1},
$$ {numbered=false}

前 $N$ 项之和为 $1-1/(N+1)$，总和为 $1$，余项为 $1/(N+1)$。当 $N=100$ 时，第 $100$ 项只有 $1/10100$，余项却是它的 $100$ 倍。只检查最后一项的大小，可能严重低估总误差。

若把右边的两个分式分别加到无穷，再将所得的数相减，会遇到两个发散的调和级数。上面的消项发生在**同一个有限上限**之内。
:::

::: exercise {#ex-calc-series-root title="相邻的平方根"}
判断以下级数的收敛性。

$$
\sum_{n=1}^\infty\frac1{\sqrt{n+1}+\sqrt n}.
$$ {numbered=false}

**提示**　有理化后检查最后留下的边界项。
:::

::: solution {fold="closed"}
通项为 $\sqrt{n+1}-\sqrt n$，所以 $S_N=\sqrt{N+1}-1$，趋于正无穷。通项虽趋于零，消项后留下的右端却无界，故级数发散。
:::

## 柯西准则与调和级数 {#sec-calc-series-cauchy}

若能猜出总和，就可以直接估计余项。更多时候，我们连极限是否存在都不知道。此时只用两个**有限**部分和的差，便能提出一个不依赖未知总和的条件。

::: theorem {#thm-calc-series-cauchy title="级数的柯西收敛准则"}
级数 $\sum_{n=1}^\infty a_n$ 收敛当且仅当对任意 $\varepsilon>0$，存在正整数 $N$，使得对所有整数 $m>n\ge N$ 都有

$$
\left|\sum_{k=n+1}^{m}a_k\right|<\varepsilon.
$$ {#eq-calc-series-cauchy}
:::

::: proof
左边恰好等于 $|S_m-S_n|$。所给条件就是部分和数列为柯西列。由 @ref(thm-calc-cauchy, text="实数列的柯西收敛准则")，这等价于部分和有有限极限。
:::

特别取 $m=n+1$，便得到通项趋零。若预先固定项数 $h$，取 $m=n+h$，通项趋零也足以保证这 $h$ 项的和趋零。但柯西准则中的 $N$ 要对**所有长度**同时有效。这个区别在 @ref(thm-calc-integral-cauchy, text="反常积分的柯西准则") 中也出现过。

要否定准则，只需找出某个固定的 $\varepsilon_0>0$，使得无论 $N$ 多大，都能找到 $m>n\ge N$，使这段和的绝对值至少为 $\varepsilon_0$。

::: example {#exa-calc-harmonic title="调和级数为什么发散"}
记 $H_n=\sum_{k=1}^n1/k$。考察从第 $n+1$ 项到第 $2n$ 项的增量。这一段有 $n$ 项，每项都不小于 $1/(2n)$，故

$$
H_{2n}-H_n\ge n\cdot\frac1{2n}=\frac12.
$$ {#eq-calc-harmonic-block}

取 $\varepsilon_0=1/2$ 即知柯西条件不成立。进一步，令 $n$ 依次取 $1,2,4,\ldots,2^{j-1}$，把这些不等式相加得 $H_{2^j}\ge1+j/2$。由于 $H_n$ 单调增加，整个数列趋于正无穷。章首第二个人确实能走出任意远。
:::

![用小柱表示第二项到第十六项的倒数。按末项下标二、四、八、十六分成四组，每组中的等高底部矩形总面积均为二分之一](../assets/figures/calc-harmonic-blocks.svg) {#fig-calc-harmonic-blocks caption="每根柱的宽度取一个单位。每组用末项作共同下界。组内柱数翻倍，下界的高度减半，加重着色部分的总面积始终等于二分之一。"}

::: exercise {#ex-calc-series-fixed title="只检查两个相邻的部分和够吗"}
若 $|S_{n+1}-S_n|\to0$，是否可以断言 $(S_n)$ 收敛？若改为对每个固定的正整数 $h$ 都有 $|S_{n+h}-S_n|\to0$ 呢？

**提示**　对调和级数分别估计固定长度和随起点变化的长度。
:::

::: solution {fold="closed"}
两者都不能。对 $S_n=H_n$，有 $0<H_{n+h}-H_n\le h/(n+1)$。固定 $h$ 后上界趋零，当然也包括 $h=1$。但若取 $h=n$，差始终不小于 $1/2$。因此找不到一个对所有 $h$ 同时有效的起始下标。
:::

### 分组时，组内发生了什么

取一列严格递增的整数 $0=n_0<n_1<n_2<\cdots$。保持原次序，将第 $n_{j-1}+1$ 项到第 $n_j$ 项合成一组。分组后前 $j$ 组的和正是 $S_{n_j}$。若原级数收敛，分组后必收敛到同一个和，因为只取了部分和的一个子列。

反过来，一般不能由组末位置推出全部位置的极限，@ref(exa-calc-series-osc) 就是反例。但对非负项，组内的位置只会向前移，这时可以利用单调性。

::: proposition {#prop-calc-series-positive title="非负项级数的有界性判据"}
设 $a_n\ge0$。则 $\sum a_n$ 收敛当且仅当部分和有上界。如果某个保持次序的分组给出收敛级数，则原级数也收敛，且和相同。
:::

::: proof
由 $S_{n+1}-S_n=a_{n+1}\ge0$，部分和单调不减。若有上界，由 @ref(thm-calc-mct, text="单调有界收敛定理") 即得收敛。反过来，收敛数列必有界。

若组末的部分和收敛，它们有共同上界。对任意 $N$，可取 $j$ 使 $n_j\ge N$，于是 $S_N\le S_{n_j}$。这个上界也控制所有部分和，所以原级数收敛。组末子列的极限就是全列的极限。
:::

::: example {#exa-calc-p-series title="每组项数翻倍时，幂函数衰减得够快吗"}
对实数 $p$，考察 $p$ 级数

$$
\sum_{n=1}^\infty\frac1{n^p}.
$$ {numbered=false}

若 $p\le1$，每项都不小于 $1/n$，故部分和无上界。

若 $p>1$，把首项留下，按 $2^j<n\le2^{j+1}$ 分组，$j=0,1,\ldots$。第一个这样的组只有第 $2$ 项。一般地，组内有 $2^j$ 项，每项不超过 $2^{-jp}$，故

$$
\sum_{n=2^j+1}^{2^{j+1}}\frac1{n^p}
\le 2^{j(1-p)}.
$$ {numbered=false}

右边关于 $j$ 构成等比数列，公比 $2^{1-p}$ 在 $0$ 与 $1$ 之间。由 @ref(eq-calc-geometric-sum)，所有组末部分和都不超过

$$
1+\frac1{1-2^{1-p}}.
$$ {numbered=false}

故原级数收敛。综上，$p$ 级数恰在 $p>1$ 时收敛。这与 @ref(eq-calc-p-infty, text="无穷远处的幂积分") 有相同的分界点。
:::

::: exercise {#ex-calc-series-pair title="每两项一组的逆命题"}
设 $a_n\to0$，而且将相邻两项依次合并所得的级数 $\sum_{k=1}^\infty(a_{2k-1}+a_{2k})$ 收敛到 $S$。证明原级数也收敛到 $S$。若不要求通项趋零，结论还成立吗？

**提示**　先考察偶数项部分和，再补上缺失的奇数项部分和。
:::

::: solution {fold="closed"}
已知 $S_{2k}\to S$，故 $S_{2k-1}=S_{2k}-a_{2k}\to S$。给定任意误差，两列部分和从某个共同的 $k$ 起都在误差范围内，它们合起来覆盖所有足够靠后的下标，所以 $S_n\to S$。若去掉通项趋零的条件，可取 $a_n=(-1)^{n-1}$，每一组的和均为零，原级数却发散。
:::

## 绝对收敛、条件收敛与重排 {#sec-calc-series-absolute}

当有正项也有负项时，走过的总路程与最后的位移可能有很大差别。若总路程有限，不管怎样安排步子的先后，走完足够多的指定步子后，剩下的路程都很短。这个观察能解释何时可以交换求和次序。

::: definition {#def-calc-series-absolute title="绝对收敛与条件收敛"}
若 $\sum |a_n|$ 收敛，称 $\sum a_n$ **绝对收敛**。若 $\sum a_n$ 收敛而 $\sum |a_n|$ 发散，称 $\sum a_n$ **条件收敛**。
:::

::: proposition {#prop-calc-series-absolute title="绝对收敛蕴含收敛"}
每个绝对收敛的实数项级数都收敛，且余项满足

$$
|R_N|\le\sum_{k=N+1}^\infty |a_k|.
$$ {#eq-calc-series-absolute-tail}
:::

::: proof
对任何 $m>n$，三角不等式给出

$$
\left|\sum_{k=n+1}^m a_k\right|
\le\sum_{k=n+1}^m |a_k|.
$$ {numbered=false}

由绝对值级数的柯西条件，当 $n$ 充分大时，对所有 $m>n$，右边都小于预先指定的任意正数。于是原级数也满足柯西条件，故收敛。现在固定 $n=N$，使 $m\to\infty$，两边的极限均存在，便得所述估计。
:::

### 一个依靠抵消才收敛的级数

::: example {#exa-calc-alternating-log title="交错调和级数"}
把调和级数的偶数项改成负数。记前 $N$ 项之和为 $A_N$，下面证明

$$
\sum_{n=1}^\infty\frac{(-1)^{n-1}}n=\ln2.
$$ {#eq-calc-alternating-log}

注意到 $1/n=\int_0^1 x^{n-1}\dif x$。这样一来，$A_N$ 就是一个有限等比和的积分。对 $0\le x\le1$，

$$
\sum_{k=0}^{N-1}(-x)^k
=\frac1{1+x}-\frac{(-x)^N}{1+x}.
$$ {numbered=false}

等式两边从 $0$ 到 $1$ 积分。左边只有有限项，可以逐项积分。由 @ref(thm-calc-ftc, text="微积分基本定理")，

$$
\begin{aligned}
A_N&=\int_0^1\sum_{k=0}^{N-1}(-x)^k\dif x\\
&=\ln2-(-1)^N\int_0^1\frac{x^N}{1+x}\dif x.
\end{aligned}
$$ {numbered=false}

因为 $0<1/(1+x)\le1$，所以

$$
\begin{aligned}
0&<(-1)^N(\ln2-A_N)\\
&\le\int_0^1 x^N\dif x=\frac1{N+1}.
\end{aligned}
$$ {#eq-calc-alternating-log-bound}

右端趋于零，从而 $A_N\to\ln2$。取绝对值后得到调和级数，故这是条件收敛。这里在 $x=1$ 处用到的仍是有限恒等式。若直接写无穷等比展开，公比为 $-1$ 时连收敛都不能保证。
:::

### 什么时候能改变项的次序

**重排**是指给正整数集到自身的一个双射 $\sigma$，依次取 $a_{\sigma(1)},a_{\sigma(2)},\ldots$。双射保证每个原下标都出现且恰好出现一次。即使两项的值相等，也要分别按下标计算。与分组不同，重排后的部分和一般不再是原部分和的子列。

::: theorem {#thm-calc-rearrange title="绝对收敛级数重排不改变和"}
若 $\sum a_n$ 绝对收敛到 $S$，则任意重排 $\sum a_{\sigma(n)}$ 仍绝对收敛到 $S$。
:::

::: proof
记 $T_m=\sum_{k=1}^m a_{\sigma(k)}$。任给 $\varepsilon>0$，由绝对收敛，取 $N$ 使

$$
\sum_{k=N+1}^\infty |a_k|<\frac{\varepsilon}{2}.
$$ {numbered=false}

要让新和中包含原来的前 $N$ 项，须等到其中最迟出现的一项也已出现。取

$$
M=\max_{1\le k\le N}\sigma^{-1}(k).
$$ {numbered=false}

当 $m\ge M$ 时，从 $T_m$ 中扣掉 $S_N$，剩下的每项原下标都大于 $N$，且互不重复。因此 $|T_m-S_N|$ 至多等于上面的绝对值尾和。由 @ref(eq-calc-series-absolute-tail)，$|S-S_N|$ 也不超过这个尾和。故

$$
\begin{aligned}
&|T_m-S|\\
&\le |T_m-S_N|+|S_N-S|\\
&<\varepsilon.
\end{aligned}
$$ {numbered=false}

这就证明了重排后收敛到 $S$。把刚才的论证再用于非负项级数 $\sum |a_n|$，得重排后的绝对值级数也收敛，且绝对值之和保持不变。
:::

::: exercise {#ex-calc-series-permute title="等到哪一步才收齐前面的项"}
按 $2,1,4,3,6,5,\ldots$ 的次序重排。若想收齐原来的前 $N$ 项，最少要取多少项？对这种重排，原级数只要收敛，和就不变吗？

**提示**　分奇偶讨论。比较两种次序的偶数项部分和，再看相邻位置。
:::

::: solution {fold="closed"}
若 $N$ 为偶数，正好在第 $N$ 步收齐。若 $N$ 为奇数，第 $N$ 个位置放的是原第 $N+1$ 项，原第 $N$ 项要到下一步才出现，故需 $N+1$ 步。

设原级数收敛到 $S$。重排后 $T_{2k}=S_{2k}\to S$，而 $T_{2k-1}=S_{2k}-a_{2k-1}$。因 $a_{2k-1}\to0$，奇数项部分和也趋于 $S$。因此这种交换对每个收敛级数都保持和。绝对收敛定理保证的是**任意**重排都保持和。
:::

把交错调和级数按“两个正项、一个负项”依次重排，情况就不同了。@ref(ex-calc-338) 将用有限部分和算出新极限。先做 @ref(ex-calc-52) 和 @ref(ex-calc-331) 至 @ref(ex-calc-337)，再配合 @ref(ch-lab-04-series, text="级数实验") 检查尾段和与重排。下一步从 @ref(tab-calc-series-tests, text="收敛判别法表") 出发，研究怎样通过比较、比值与根值判断正项级数的敛散性。
