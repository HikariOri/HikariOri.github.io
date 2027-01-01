---
id: ch-calc-series-topics
title: 正项级数的收敛判别法
---

# 正项级数的收敛判别法

把调和级数的每一项再除以一个随 $n$ 增大的数。从 $n=2$ 起，比较

$$
\sum\frac1{n\ln n}
,\qquad
\sum\frac1{n(\ln n)^2}.
$$ {numbered=false}

两者的通项与 $1/n$ 之比都趋于零。再把第二个级数的通项除以第一个的通项，得到的 $1/\ln n$ 也趋于零。这些比较能说明哪一个收敛吗？

@ref(prop-calc-series-positive, text="非负项级数的有界性判据") 把问题归结为给所有部分和找一个共同上界。往往不必先算出部分和。若能用一个已知收敛的级数从上方控制每一项，或用一块面积控制许多项的和，就能得到所需的上界。有时同一个估计还告诉我们，截断以后离准确值有多远。

## 比较的方向 {#sec-calc-series-comparison}

称各项 $a_n>0$ 的级数为**正项级数**。比较部分和时允许有零项，作分母时才需要严格大于零。下文说某个条件**最终成立**，是说存在一个下标，从这一项起条件处处成立。删去开头有限项不改变敛散性，因此各判据只需在尾部验证[@apostol-calculus; @rudin-pma]。

::: theorem {#thm-calc-series-comparison title="比较判别法"}
设从 $n=N$ 起有 $0\le a_n\le Cb_n$，其中 $C>0$ 是与 $n$ 无关的常数。

1. 若 $\sum b_n$ 收敛，则 $\sum a_n$ 收敛。
2. 若 $\sum a_n$ 发散，则 $\sum b_n$ 发散。
:::

::: proof
对于 $m\ge N$，

$$
0\le\sum_{n=N}^m a_n
\le C\sum_{n=N}^m b_n.
$$ {numbered=false}

若右端有有限极限，它作为非减数列就以此极限为上界。中间的部分和也单调不减且有上界，故收敛。第二个结论是第一个的逆否命题。
:::

用收敛级数作**上界**，用发散级数作**下界**。将方向弄反会怎样？$1/n^2\le 1/n$ 的左边给出收敛级数，右边给出发散级数。仅知道比调和级数小，不能据此判断收敛。

::: example {#exa-calc-series-oscillatory-factor title="系数起伏时的上下界"}
取 $a_n=(2+(-1)^n)/n^p$，$p$ 为实数。系数在 $1$ 与 $3$ 之间交替，故

$$
\frac1{n^p}\le a_n\le\frac3{n^p}.
$$ {numbered=false}

由 @ref(exa-calc-p-series, text="上章的分组估计")，当 $p>1$ 时右侧给出收敛的上界，当 $p\le1$ 时左侧给出发散的下界。尽管 $a_n$ 与 $1/n^p$ 的比值没有极限，仍能断定两级数同敛散。
:::

### 用极限找常数

若只想知道一个分式有多大，直接确定上下界有时比求极限费力。极限给出的邻域本身就能提供一对界。

::: theorem {#thm-calc-series-limit-comparison title="极限比较判别法"}
设最终有 $a_n\ge0$、$b_n>0$，且 $a_n/b_n\to L$。

1. 若 $0<L<+\infty$，则两级数同敛散。
2. 若 $L=0$，则由 $\sum b_n$ 收敛可推出 $\sum a_n$ 收敛。
3. 若 $L=+\infty$，则由 $\sum b_n$ 发散可推出 $\sum a_n$ 发散。
:::

::: proof
第一种情形，取误差限 $L/2$。从某项起，

$$
\frac L2 b_n\le a_n\le\frac{3L}2 b_n.
$$ {numbered=false}

右边的比较说明 $\sum b_n$ 收敛时 $\sum a_n$ 收敛，左边的比较给出逆向推论。若 $L=0$，最终有 $a_n\le b_n$。若 $L=+\infty$，最终有 $a_n\ge b_n$。分别用 @ref(thm-calc-series-comparison) 即得。
:::

::: example {#exa-calc-series-radical title="相减消去的主项"}
判断 $\sum_{n=1}^\infty (\sqrt{n^2+1}-n)$ 的敛散性。根号内略大于 $n^2$，但只写 $\sqrt{n^2+1}\sim n$ 无法确定相减后还剩多少。先有理化，再与 $1/n$ 比较，

$$
\begin{aligned}
\frac{\sqrt{n^2+1}-n}{1/n}
&=\frac{n}{\sqrt{n^2+1}+n}\\
&=\frac1{\sqrt{1+1/n^2}+1}\\
&\longrightarrow\frac12.
\end{aligned}
$$ {numbered=false}

所以该级数与调和级数同样发散。这里比较的是相减后所得的整个通项。
:::

::: exercise {#ex-calc-series-one-sided title="比值为零时能否反推"}
设 $b_n=1/n$。各举一例使 $a_n/b_n\to0$ 且 $\sum a_n$ 分别收敛、发散。暂不使用章首的两个级数。

**提示**　发散的例子可以在 $2^j\le n<2^{j+1}$ 上把 $1/n$ 除以 $j$。
:::

::: solution {fold="closed"}
收敛时取 $a_n=1/n^2$。发散时令 $a_1=1$，从 $j=1$ 起在提示所给的区间内取 $a_n=1/(jn)$。当 $n\to\infty$ 时，组号 $j$ 也趋于无穷，故比值 $1/j\to0$。但一组有 $2^j$ 项，每项至少为 $1/(j2^{j+1})$，一组之和至少为 $1/(2j)$。组末部分和因而无上界，原级数发散。
:::

## 比值判别法与几何衰减 {#sec-calc-series-ratio}

面对阶乘或连乘式，先试着用后一项除以前一项。若每走一步至多保留原来的固定比例 $q<1$，接下来的整段就能用等比级数控制。

::: theorem {#thm-calc-series-ratio title="达朗贝尔比值判别法"}
设 $a_n$ 最终为正，记 $r_n=a_{n+1}/a_n$。

若存在 $0<q<1$，使 $n\ge N$ 时 $r_n\le q$ 且 $a_n>0$，则 $\sum a_n$ 收敛。对满足 $m+1\ge N$ 的正整数 $m$，有

$$
R_m=\sum_{n=m+1}^\infty a_n
\le\frac{a_{m+1}}{1-q}.
$$ {#eq-calc-series-ratio-tail}

若最终 $r_n\ge1$，则 $\sum a_n$ 发散。
:::

::: proof
第一种情形下，从第一个未取的项逐步相乘，得到

$$
a_{m+1+k}\le a_{m+1}q^k
\qquad(k\ge0).
$$ {numbered=false}

由 @ref(eq-calc-geometric-sum, text="等比级数求和公式") 和比较判别法，尾部收敛。把上述不等式从 $k=0$ 加到任意有限上限，再取极限，得到余项估计。

第二种情形下，尾部各项都不小于尾部的第一项，而这一项为正。通项不趋于零，由 @ref(prop-calc-series-term, text="通项判别法") 知级数发散。
:::

由此得到常用的极限形式。若 $r_n\to r<1$，可在 $r$ 与 $1$ 之间取 $q$，从某项起就有 $r_n\le q$。若 $r>1$，包括 $r=+\infty$，则从某项起 $r_n>1$。即使比值没有极限，$\limsup r_n<1$ 也足以保证收敛，$\liminf r_n>1$ 足以保证发散。事实上，前一种情形可取 $\limsup r_n<q<1$，从某个 $N$ 起便有 $\sup_{n\ge N}r_n<q$。后一种情形则有某个 $N$ 使 $\inf_{n\ge N}r_n>1$。

当 $r=1$ 时，极限本身不能判定。对 $a_n=1/n^p$，比值为 $(n/(n+1))^p$，无论 $p=1$ 还是 $p=2$，它都小于 $1$ 且趋于 $1$。仅仅每一步都变小，未必能找到一个小于 $1$ 的共同上界。

::: example {#exa-calc-series-factorial title="从比值算出截断误差"}
用前六项近似 $\sum_{n=1}^\infty 2^n/n!$，误差能否小于 $1/25$？由 $r_n=2/(n+1)\to0$ 知级数收敛。第一个未取的项是 $a_7=8/315$。从 $r_7=a_8/a_7$ 起，相邻比值至多为 $2/8=1/4$，所以直接从 $a_7$ 作等比比较可得

$$
R_6\le\frac{8/315}{1-1/4}
=\frac{32}{945}<\frac1{25}.
$$ {numbered=false}

这里无需知道准确和。若把极限 $0$ 当作比值的上界，就会误以为只需保留第一个漏掉的项。
:::

::: exercise {#ex-calc-series-ratio-bound title="怎样选取共同的比值上界"}
对 $a_n=n/2^n$，证明从 $n=3$ 起比值不超过 $2/3$，并给出 $R_{10}$ 的上界。能否把 $2/3$ 换成 $1/2$？

**提示**　把比值写成常数与一个正小量的和。
:::

::: solution {fold="closed"}
$r_n=(n+1)/(2n)=1/2+1/(2n)$。当 $n\ge3$ 时，第二项至多为 $1/6$，故可取 $q=2/3$。由 @ref(eq-calc-series-ratio-tail)，

$$
R_{10}\le 3a_{11}=\frac{33}{2048}.
$$ {numbered=false}

每个比值都严格大于 $1/2$，所以无论从哪一项开始，都不能用 $1/2$ 作上界。
:::

## 根值判别法与上极限 {#sec-calc-series-root}

比值衡量相邻两项的变化。如果某些步子特别大，接下来的步子又特别小，单看一步可能看不出长期趋势。对非负项写 $u_n=\sqrt[n]{a_n}$，则 $a_n=u_n^n$。要使 $a_n\le q^n$，恰好只需 $u_n\le q$。这还避免了除以可能为零的前一项。

::: theorem {#thm-calc-series-root title="柯西根值判别法"}
设 $a_n\ge0$，令

$$
\rho=\limsup_{n\to\infty}\sqrt[n]{a_n}.
$$ {#eq-calc-series-root}

若 $\rho<1$，则 $\sum a_n$ 收敛。若 $\rho>1$，包括 $\rho=+\infty$，则 $\sum a_n$ 发散。若 $\rho=1$，单凭这个值无法判定。
:::

::: proof
由 @ref(eq-calc-limsup, text="上极限的尾部上确界表示")，$\rho$ 是 $U_N=\sup_{n\ge N}u_n$ 的极限。

若 $\rho<1$，取 $\rho<q<1$。存在 $N$ 使 $U_N<q$，故从第 $N$ 项起 $a_n\le q^n$。与收敛的等比级数比较即得收敛。

若 $\rho>1$，取有限实数 $q$ 使 $1<q<\rho$。每个尾部都有 $U_N\ge\rho>q$，因此必有某个 $n\ge N$ 满足 $u_n>q$。逐次在上次选出的下标之后再取，就得到无穷多个下标使 $a_n>q^n>1$。通项不趋于零，级数发散。

最后，对 $a_n=1/n^p$，有

$$
\ln u_n=-p\frac{\ln n}n\longrightarrow0.
$$ {numbered=false}

这里可用 @ref(thm-calc-lhopital, text="洛必达法则") 求 $\lim_{x\to\infty}(\ln x)/x$，导数之比为 $1/x$。故 $u_n\to1$。取 $p=1,2$ 分别得到发散和收敛的级数。
:::

::: example {#exa-calc-series-alternating-bases title="相邻比值无界，级数仍收敛"}
对 $k=1,2,\ldots$，令

$$
a_n=\begin{cases}
4^{-n},&n=2k-1,\\
2^{-n},&n=2k.
\end{cases}
$$ {numbered=false}

从奇数下标走到下一个偶数下标，比值是 $4^n/2^{n+1}=2^{n-1}$。从偶数下标走到下一个奇数下标，比值是 $2^n/4^{n+1}=2^{-n-2}$。于是 $\limsup r_n=+\infty$，$\liminf r_n=0$。大的比值可能只说明前一项特别小。

根值 $u_n$ 在 $1/4$ 与 $1/2$ 之间交替，虽没有极限，上极限却是 $1/2$，因而级数收敛。也可以直接验算 $a_n\le 2^{-n}$。
:::

![同一数列的相邻比值取二为底的对数后沿奇偶下标向两侧分开，根值则始终为四分之一或二分之一](../assets/figures/calc-series-roots.svg) {#fig-calc-series-roots caption="上图纵坐标为相邻比值以二为底的对数，零线表示比值等于一。下图的根值在每个尾部都以二分之一为上确界。"}

对任意实项级数 $\sum c_n$，把上述两种方法用于 $a_n=|c_n|$。若得到收敛，就是原级数绝对收敛，因而 @ref(prop-calc-series-absolute, text="原级数也收敛")。在比值最终不小于 $1$（且分母为正）或根值上极限大于 $1$ 的情形下，证明给出的是 $|c_n|$ 不趋于零，所以原级数也发散。一般地，仅知绝对值级数发散不能得出这个结论，交错调和级数就是反例。

::: exercise {#ex-calc-series-root-zeros title="每隔一项就遇到零"}
令 $a_{2k}=3^{-k}$，$a_{2k-1}=0$，$k\ge1$。用根值判别法判断敛散性，再直接求和。

**提示**　偶数下标开的是 $2k$ 次方根。
:::

::: solution {fold="closed"}
奇数下标的根值为零，偶数下标的根值为 $3^{-1/2}$。每个尾部都含有偶数下标，所以上极限为 $1/\sqrt3<1$，级数收敛。前 $2m$ 项的和为 $\sum_{k=1}^m 3^{-k}$，趋于 $(1/3)/(1-1/3)=1/2$。奇数下标的部分和等于前一个偶数下标的部分和，故全级数的和是 $1/2$。
:::

::: exercise {#ex-calc-series-root-spikes title="很少出现的大项"}
若 $n$ 为平方数，令 $a_n=2^n$，其余下标令 $a_n=2^{-n}$。能否略去那些越来越稀疏的平方数下标再判别？

**提示**　每个尾部都有平方数下标。
:::

::: solution {fold="closed"}
不能。根值在平方数下标为 $2$，在其他下标为 $1/2$，上极限为 $2$。级数发散。直接看通项也有 $a_{k^2}=2^{k^2}\to+\infty$。略去这无穷多项后剩下的级数却由 $\sum 2^{-n}$ 控制而收敛。
:::

## 积分判别法与余项 {#sec-calc-series-integral}

章首两个级数的相邻比值都趋于 $1$。例如 $\ln(n+1)/\ln n=1+\ln(1+1/n)/\ln n\to1$。要比较这样缓慢变化的项，可以把每一项看成宽为 $1$ 的矩形面积。只要知道函数在相邻整数之间如何变化，就能比较矩形与曲边图形的面积。

::: theorem {#thm-calc-series-integral title="积分判别法"}
设 $K$ 为正整数，$f$ 在 $[K,+\infty)$ 上连续、非负且单调不增，$a_n=f(n)$。则 $\sum_{n=K}^\infty a_n$ 与 $\int_K^\infty f(x)\dif x$ 同敛散。收敛时，对整数 $N\ge K$，有

$$
\begin{aligned}
&\int_{N+1}^\infty f(x)\dif x\\
&\le R_N\\
&\le\int_N^\infty f(x)\dif x,
\end{aligned}
$$ {#eq-calc-series-integral-tail}

其中 $R_N=\sum_{n=N+1}^\infty f(n)$。
:::

::: proof
固定 $k\ge K+1$。在 $[k-1,k]$ 上，函数值都不小于 $f(k)$。在 $[k,k+1]$ 上，函数值都不大于 $f(k)$。所以

$$
\begin{aligned}
\int_k^{k+1} f(x)\dif x
&\le f(k)\\
&\le\int_{k-1}^k f(x)\dif x.
\end{aligned}
$$ {numbered=false}

把同一高度的矩形放到整数 $k$ 的不同侧，便得到方向相反的两个比较。固定整数 $m>N\ge K$，对 $k=N+1,\ldots,m$ 求和得

$$
\begin{aligned}
&\int_{N+1}^{m+1} f(x)\dif x\\
&\le\sum_{k=N+1}^{m} f(k)\\
&\le\int_N^m f(x)\dif x.
\end{aligned}
$$ {#eq-calc-series-integral-finite}

取 $N=K$。若反常积分收敛，右端有共同上界，故中间的非负项级数收敛。反过来，若级数收敛，左边的积分就有共同上界。对任意实数 $t\ge K+1$，取整数 $m\ge t$。由非负性，积分到 $t$ 不超过积分到 $m+1$。所以截断积分随 $t$ 单调不减且有界，存在有限极限。加回 $[K,K+1]$ 上的积分即得所求。

在收敛情形下，固定任意 $N\ge K$，让 $m\to\infty$，有限和不等式就给出了余项的两侧估计。
:::

![把同一组三个矩形从取样点左边移到右边，矩形顶边从曲线下方移到曲线上方](../assets/figures/calc-series-rectangles.svg) {#fig-calc-series-rectangles caption="取函数为平方倒数，矩形高依次取第三、第四、第五项。上图把矩形放在取样点左侧，得到和的上界。下图向右平移一格，得到下界。"}

::: example {#exa-calc-series-log-test title="调和级数除以多大的对数因子才收敛"}
对实数 $p$，考虑

$$
\sum_{n=2}^\infty\frac1{n(\ln n)^p}.
$$ {#eq-calc-series-log-test}

令 $f(x)=1/[x(\ln x)^p]$。它在 $x>1$ 时连续且为正。为避免把负指数的情形漏掉，计算

$$
\frac{f'(x)}{f(x)}
=-\frac1x\left(1+\frac p{\ln x}\right).
$$ {numbered=false}

取整数 $K\ge2$ 使 $\ln K>|p|$。从 $K$ 起导数为负。对 $T>K$，作代换 $u=\ln x$，

$$
\int_K^T\frac{\dif x}{x(\ln x)^p}
=\int_{\ln K}^{\ln T}\frac{\dif u}{u^p}.
$$ {numbered=false}

由 @ref(thm-calc-p-integrals, text="幂积分的敛散性")，右端在 $T\to\infty$ 时有有限极限当且仅当 $p>1$。这也是原级数收敛的充要条件。章首第一个级数发散，第二个收敛。
:::

::: example {#exa-calc-series-slow-tail title="收敛很慢时，先估计所需的项数"}
取上例的 $p=2$。此时 $f$ 从 $2$ 起就严格递减。将积分算出得

$$
\frac1{\ln(N+1)}\le R_N\le\frac1{\ln N}.
$$ {#eq-calc-series-log-tail}

要使 $R_N<1/10$，必须有 $N+1>\mathrm e^{10}$，而取 $N>\mathrm e^{10}$ 就足够。由 $\mathrm e^{10}\approx22026.466$，$N\le22025$ 一定不够，$N=22027$ 一定够。仅凭这对界还不能断定 $N=22026$ 是否够用。@ref(ex-calc-346) 将用凸性解决这个问题。注意 $N$ 是最后一个下标，从 $2$ 起只加了 $N-1$ 项。
:::

::: exercise {#ex-calc-series-tail-width title="区间的宽度"}
在积分判别法的收敛情形下，证明余项上界与下界之差不超过 $f(N)$。若以两界的平均值近似余项，误差如何？

**提示**　两段反常积分在无穷远处的部分相同。
:::

::: solution {fold="closed"}
两界之差为 $\int_N^{N+1}f(x)\dif x$。在这个单位区间上，$0\le f(x)\le f(N)$，所以差不超过 $f(N)$。余项落在两界之间，到区间中点的距离不超过区间宽度的一半。因此用两界的平均值补到部分和上，所得总和的绝对误差不超过 $f(N)/2$。
:::

::: exercise {#ex-calc-series-integral-sampling title="只在整数上取样会漏掉什么"}
取 $f(x)=\sin^2(\pi x)$，$x\ge1$。比较 $\sum_{n=1}^\infty f(n)$ 与 $\int_1^\infty f(x)\dif x$ 的敛散性。哪一个条件失效了？

**提示**　计算每个单位区间上的积分。
:::

::: solution {fold="closed"}
每个整数上的函数值都是零，级数的和为零。由 $\sin^2(\pi x)=(1-\cos(2\pi x))/2$，每个整数端点的单位区间上的积分为 $1/2$，故积分到整数 $m$ 时得到 $(m-1)/2$，反常积分发散。函数连续非负，但无论从何处开始都不会单调不增，取样点之间的峰被全部漏掉了。
:::

## 怎样选择判别法 {#sec-calc-series-tests}

遇到一个级数，先检查通项是否趋于零。若希望证明收敛，先辨认它和哪种熟悉的级数接近。分式与根式常便于比较，连乘式先看比值，整项有 $n$ 次幂时先看根值。比值与根值都落在临界值时，仍可尝试分组或积分。

::: table {#tab-calc-series-tests caption="数项级数常用判别法与使用条件"}
| 判别法 | 要检查的条件 |
| --- | --- |
| 比较 | 非负项用收敛的上界或发散的下界。 |
| 极限比较 | 两正项之比趋于有限正数时同敛散。 |
| 比值 | 正项的相邻比值极限小于一则收敛，大于一则发散。 |
| 根值 | 非负项的根值上极限小于一则收敛，大于一则发散。 |
| 积分 | 最终连续、非负且不增的函数，其整数取样之和与反常积分同敛散。 |
| 莱布尼茨 | 正负交错，绝对值单调不增且趋于零，则收敛。 |
| 狄利克雷与阿贝尔 | 乘积级数可用部分和与单调因子控制，见下文。 |
:::

表中最后两行涉及正负抵消。对 $\sum a_nb_n$，@ref(thm-calc-dirichlet-series, text="狄利克雷判别法") 要求 $a_n$ 的部分和有界且 $b_n$ 单调趋于零。@ref(thm-calc-abel-series, text="阿贝尔判别法") 要求 $\sum a_n$ 收敛且 $b_n$ 单调有界。两者都能推出乘积级数收敛。例如在傅里叶级数中，三角函数的部分和有时能给出所需的界。下一章从 @ref(prop-calc-leibniz-series, text="交错级数的余项") 继续讨论抵消的作用。

先做 @ref(ex-calc-53) 和 @ref(ex-calc-339) 至 @ref(ex-calc-346)。在 @ref(ch-lab-04-series, text="级数实验") 中比较相邻比值与根值，检验矩形面积给出的上下界，再观察两个对数级数在有限区间上增长得有多慢。
