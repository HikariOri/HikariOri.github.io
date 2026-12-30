---
id: ch-calc-sequences
title: 数列极限与收敛性
---

# 数列极限与收敛性

第 $n$ 次测量时，把一条长为 $1$ 的线段分成 $n$ 等份。从数轴原点向右或向左量一份，所得的坐标分别是 $1/n$ 和 $-1/n$。若奇数次向左、偶数次向右，就得到

$$
-1,\quad \frac12,\quad -\frac13,\quad
\frac14,\quad -\frac15,\quad \ldots
$$ {numbered=false}

这些点来回换边，离原点的距离却越来越小。若要求距离严格小于 $1/4$，从哪一项起可以保证此后再也不出界？如果把误差换成任意小的正数，还能给出这样的保证吗？

## 误差带与数列极限 {#sec-calc-limits}

### 一次选定下标，控制所有后续项

**实数列**（real sequence）是从正整数集 $\NN^+$ 到 $\RR$ 的映射。记它在 $n$ 处的值为 $a_n$，称为第 $n$ 项。数列记作 $\left(a_n\right)_{n\geq 1}$，也简记作 $\left(a_n\right)$。不同下标可以对应同一个值。数列记录了取值的先后次序和重复情况，它的值域只记录哪些数出现过。

在平面上画出点 $\left(n,a_n\right)$。给定实数 $L$ 和正数 $\varepsilon$，点到水平线 $y=L$ 的距离小于 $\varepsilon$ 等价于

$$
L-\varepsilon<a_n<L+\varepsilon.
$$ {numbered=false}

两条边界线之间的开带称为**误差带**。图上只画整数下标对应的点，两个点之间并没有别的项。

::: definition {#def-calc-seq-limit title="数列极限"}
设 $\left(a_n\right)$ 是实数列，$L\in\RR$。若对每个 $\varepsilon>0$，都存在正整数 $N$，使得对所有正整数 $n>N$ 都有

$$
\left\lvert a_n-L\right\rvert<\varepsilon,
$$ {#eq-calc-seq-error}

就称数列**收敛**（converge）到 $L$，称 $L$ 为它的**极限**（limit），记作

$$
\lim_{n\to\infty}a_n=L
\quad\text{或}\quad a_n\to L.
$$ {numbered=false}

若不存在这样的实数 $L$，就称该数列**发散**（diverge）。
:::

把三个量词写在一起，约定 $N,n$ 都取正整数，便得到

$$
\begin{gathered}
\forall\varepsilon>0,\quad \exists N,\quad \forall n,\\
n>N\ \Longrightarrow\
\left\lvert a_n-L\right\rvert<\varepsilon.
\end{gathered}
$$ {numbered=false}

先给出允许的误差，再选 $N$，最后检查任意的 $n>N$。因此 $N$ 可以依赖于 $\varepsilon$，但不能看过要检查的 $n$ 才选。把 $a_{N+1},a_{N+2},\ldots$ 称为一条**尾列**。收敛到 $L$，就是以 $L$ 为中心的每条误差带都能容纳一整条尾列。

![交替数列的第四项落在上边界，第五项起全部落在两条虚线之间](../assets/figures/calc-seq-band.svg) {#fig-calc-seq-band caption="横轴是下标，纵轴是带符号的位置。误差限取四分之一，落在边界上的第四项仍不合格。"}

::: example {#exa-calc-seq-cutoff title="怎样找出最后一个不合格的下标"}
章首的数列满足 $a_n=\left(-1\right)^n/n$。因为 $\left\lvert a_n\right\rvert=1/n$，故

$$
\left\lvert a_n-0\right\rvert<\varepsilon
\ \Leftrightarrow\ n>\frac{1}{\varepsilon}.
$$ {numbered=false}

令 $p=\left\lfloor 1/\varepsilon\right\rfloor$。由 @ref(lem-calc-integer-step) 有

$$
p\leq 1/\varepsilon<p+1.
$$ {numbered=false}

所有 $n\geq p+1$ 都合格。若 $p\geq 1$，则第 $p$ 项的误差至少为 $\varepsilon$，故最后一个不合格的下标正是 $p$。若 $p=0$，则从第一项起就都合格。由于定义要求 $N$ 是正整数，最小的可用值是

$$
N=\max\left\{1,p\right\}.
$$ {#eq-calc-seq-cutoff}

这就证明了 $a_n\to 0$。在 @ref(fig-calc-seq-band) 中，$\varepsilon=1/4$，可取 $N=4$，首先要检查的是 $a_5$。
:::

@ref(math-foundations::sec-lang-epsilon, text="《数学基础》的量词示例") 把开始检查的下标也记作 $N$。为免混淆，这里把它改记为 $M$，即从 $n\geq M$ 开始检查。本章用 $n>N$。已知后一种写法可取 $N$，则前一种可取 $M=N+1$。反过来，已知 $M$，可取 $N=\max\left\{1,M-1\right\}$。两种定义等价。若 $M=1$，这里舍去第一项，对收敛性没有影响。

::: exercise {#ex-calc-seq-edge title="误差允许取等号时"}
仍用章首的数列。若只要求 $\left\lvert a_n\right\rvert\leq 1/4$，最小的正整数 $N$ 是多少？若改为要求对每个正误差都有 $\left\lvert a_n-L\right\rvert\leq\varepsilon$ 的尾列，会改变极限吗？

**提示**　固定误差时先查第三、四项。比较两种定义时，可以向较弱的条件索取更小的误差。
:::

::: solution {fold="closed"}
第三项的误差为 $1/3$，第四项恰为 $1/4$，以后更小。因此最小的可用下标为 $N=3$。

严格不等式蕴含非严格不等式。反过来，给定 $\varepsilon>0$，对 $\varepsilon/2$ 使用放宽的条件。所得尾列满足 $\left\lvert a_n-L\right\rvert\leq\varepsilon/2<\varepsilon$。两种定义给出相同的极限。
:::

### 怎样否定收敛

对指定的 $L$，要否定 $a_n\to L$，必须找到**一个固定的** $\varepsilon_0>0$，使得无论给出多大的正整数 $N$，都还能找到一项满足

$$
n>N,\qquad
\left\lvert a_n-L\right\rvert\geq\varepsilon_0.
$$ {#eq-calc-seq-negation}

逐个否定量词，并把蕴含式的否定写成合取式，得到

$$
\begin{gathered}
\exists\varepsilon_0>0,\quad \forall N,\quad \exists n,\\
n>N\ \land\
\left\lvert a_n-L\right\rvert\geq\varepsilon_0.
\end{gathered}
$$ {numbered=false}

这是因为「所有后续项都在带内」的否定是「至少有一个后续项在带外或边界上」。只举出一个不合格的下标不够，换一个更大的 $N$ 就可能把它排除掉。

否定某个候选值也不等于证明发散。例如常数列 $a_n=1$ 不收敛到 $0$，却收敛到 $1$。要证明发散，须对**每一个** $L\in\RR$ 都能做到 @ref(eq-calc-seq-negation)。此时 $\varepsilon_0$ 可以依赖于 $L$。

::: example {#exa-calc-seq-squares title="相隔越来越远的例外项"}
令 $b_n$ 在 $n$ 为完全平方数时取 $1$，否则取 $0$。相邻平方数 $k^2$ 与 $\left(k+1\right)^2$ 之间恰有 $2k$ 个整数，所以数列中可以找到任意长的一串零。

任取 $L\in\RR$。若 $L\leq 1/2$，则 $1$ 到 $L$ 的距离至少为 $1/2$。若 $L>1/2$，则 $0$ 到 $L$ 的距离大于 $1/2$。

现在给定 $N$，取 $k=N+1$。下标 $k^2$ 和 $k^2+1$ 都大于 $N$，又因

$$
k^2<k^2+1<\left(k+1\right)^2,
$$ {numbered=false}

这两项依次是 $1$ 和 $0$。总有一项到 $L$ 的距离至少为 $1/2$。取 $\varepsilon_0=1/2$ 即证数列发散。它的所有项都落在 $\left[0,1\right]$ 中。
:::

![平方下标的项在一处，其余项在零处。第十项到第十五项连续为零，第十六项又回到一](../assets/figures/calc-seq-spikes.svg) {#fig-calc-seq-spikes caption="只观察第 10 至 15 项会看到连续六个零。每串零都有末项，无论把观察窗口拉得多长，仍须考虑更靠后的下标。"}

::: exercise {#ex-calc-seq-finite title="改动有限项"}
设 $a_n\to L$。另一个数列 $\left(b_n\right)$ 只在有限多个下标上与它不同。证明 $b_n\to L$。若只知道两个数列有无穷多个对应项相等，结论还成立吗？

**提示**　把改动过的下标和误差要求同时考虑。
:::

::: solution {fold="closed"}
取正整数 $K$ 大于所有改动过的下标。若没有改动，取 $K=1$。给定 $\varepsilon>0$，由 $a_n\to L$ 取 $N_1$，使 $n>N_1$ 时误差小于 $\varepsilon$。取 $N=\max\left\{K,N_1\right\}$。对每个 $n>N$ 都有 $b_n=a_n$，故误差仍小于 $\varepsilon$。

第二问不成立。取 $a_n=0$，$b_n$ 如 @ref(exa-calc-seq-squares)。两列在所有非平方下标处相等，后者却发散。
:::

## 从尾列推出的性质 {#sec-calc-seq-properties}

### 同时使用两个估计

说某个性质**最终成立**，是说存在一个正整数 $N$，当 $n>N$ 时该性质恒成立。若两个性质分别在 $n>N_1$ 和 $n>N_2$ 时成立，取两者中较大的下标，就能在同一条尾列上同时使用它们。有限多个要求也一样。

下文反复使用实数的三角不等式。把 $-\left\lvert x\right\rvert\leq x\leq\left\lvert x\right\rvert$ 与 $y$ 的同类不等式相加，便有

$$
\left\lvert x+y\right\rvert
\leq\left\lvert x\right\rvert+\left\lvert y\right\rvert.
$$ {numbered=false}

把 $x$ 写成 $\left(x-y\right)+y$，得 $\left\lvert x\right\rvert-\left\lvert y\right\rvert\leq\left\lvert x-y\right\rvert$。交换 $x,y$，再合并两式，就得到反三角不等式

$$
\bigl\lvert\,\lvert x\rvert-\lvert y\rvert\,\bigr\rvert
\leq\left\lvert x-y\right\rvert.
$$ {#eq-calc-reverse-triangle}

::: theorem {#thm-calc-seq-unique title="极限的唯一性"}
一个实数列至多有一个极限。
:::

::: proof
若 $a_n\to A$ 且 $a_n\to B$，而 $A\ne B$，取 $\varepsilon=\left\lvert A-B\right\rvert/2>0$。分别按此误差选取 $N_1,N_2$。取 $n>\max\left\{N_1,N_2\right\}$，则

$$
\begin{aligned}
\left\lvert A-B\right\rvert
&\leq\left\lvert A-a_n\right\rvert+\left\lvert a_n-B\right\rvert\\
&<2\varepsilon=\left\lvert A-B\right\rvert,
\end{aligned}
$$ {numbered=false}

矛盾。从数轴上看，两个开区间的半径都是两中心距离的一半。它们的边界在中点相接，区间本身没有公共点。
:::

::: proposition {#prop-calc-seq-bounded title="收敛数列有界"}
若 $a_n\to A$，则存在常数 $M>0$，使每个 $n\in\NN^+$ 都满足 $\left\lvert a_n\right\rvert\leq M$。
:::

::: proof
取 $\varepsilon=1$，得到 $N$。当 $n>N$ 时，

$$
\left\lvert a_n\right\rvert
\leq\left\lvert a_n-A\right\rvert+\left\lvert A\right\rvert
<1+\left\lvert A\right\rvert.
$$ {numbered=false}

前 $N$ 项尚未受到这个估计的约束。令 $B$ 为这 $N$ 项的绝对值中最大的一个。取 $M=\max\left\{B,1+\left\lvert A\right\rvert\right\}$，便同时控制了前段和尾列。
:::

因此无界数列一定发散。例如 $a_n=n$ 由 @ref(thm-calc-archimedean) 知无上界。有界数列也可能发散，如 @ref(exa-calc-seq-squares)。

### 极限与次序

::: theorem {#thm-calc-seq-order title="极限与项的大小关系"}
设 $a_n\to A$，$b_n\to B$。

1. 若 $A<B$，则最终有 $a_n<b_n$。
2. 若最终有 $a_n\leq b_n$，则 $A\leq B$。
:::

::: proof
第一条中，取分界点 $c=\left(A+B\right)/2$ 和 $\varepsilon=\left(B-A\right)/2$。对两列分别按此误差选下标，再取较大者。在共同的尾列上有

$$
a_n<A+\varepsilon=c=B-\varepsilon<b_n.
$$ {numbered=false}

第二条中，若 $A>B$，交换两列使用第一条，得到最终有 $b_n<a_n$。它与题设在共同的尾列上矛盾。
:::

常数列 $b_n=B$ 的误差恒为零，因此 $b_n\to B$。取其中一列恒为 $0$，第一条给出**保号性**。例如 $A>0$ 时，最终有 $a_n>0$。以 $A/2$ 为分界点，甚至可得 $a_n>A/2$。若 $A=0$，章首的数列说明正负号可以一直交替。

第二条称为**保序性**。即使每项都严格较小，取极限后等号也可能出现。章首已证交替列收敛到零，同一估计也证明 $1/n\to 0$，尽管 $0<1/n$ 对每一项都成立。

::: exercise {#ex-calc-seq-uniform-positive title="正项能否共用一个正下界"}
若所有 $a_n>0$ 且 $a_n\to A>0$，证明存在 $c>0$ 使每个 $a_n\geq c$。分别去掉「所有项为正」和「极限为正」，还能保证结论吗？

**提示**　先控制尾列，再回头检查前面有限项的最小值。
:::

::: solution {fold="closed"}
取 $N$ 使 $n>N$ 时 $a_n>A/2$。把 $A/2$ 和前 $N$ 项放在一起取最小值 $c$。这有限多个数全为正，故 $c>0$ 且满足要求。

若第一项为零、以后恒为 $1$，则极限为正却没有全列的正下界。若 $a_n=1/n$，则项项为正，极限为零。任给 $c>0$，取 $n>1/c$ 即有 $a_n<c$。
:::

## 极限运算与夹逼 {#sec-calc-seq-arithmetic}

### 控制和、积与商的误差

极限运算常从一个简单的观察开始。若 $a_n\to A$，则误差 $\left\lvert a_n-A\right\rvert$ 趋于零。反过来，误差趋于零也正是 $a_n\to A$ 的定义。计算时可以先猜出结果，再把误差拆成已能控制的几部分。

::: lemma {#lem-calc-seq-small title="有界因子与趋于零的因子"}
若 $u_n\to 0$ 且 $\left(v_n\right)$ 有界，则 $u_nv_n\to 0$。
:::

::: proof
取 $M>0$ 使 $\left\lvert v_n\right\rvert\leq M$ 对一切 $n$ 成立。即使 $v_n$ 恒为零，也可取 $M=1$。给定 $\varepsilon>0$，按误差 $\varepsilon/M$ 为 $\left(u_n\right)$ 选 $N$。当 $n>N$ 时，

$$
\left\lvert u_nv_n\right\rvert
\leq M\left\lvert u_n\right\rvert
<M\cdot\frac{\varepsilon}{M}=\varepsilon.
$$ {numbered=false}
:::

这里并不要求 $v_n$ 有极限。章首的数列就是 $1/n$ 与有界因子 $\left(-1\right)^n$ 的乘积。若去掉有界条件，$1/n$ 与 $n$ 的乘积恒为 $1$。

::: theorem {#thm-calc-seq-arithmetic title="数列极限的四则运算"}
设 $a_n\to A$，$b_n\to B$。则

$$
\begin{aligned}
a_n+b_n&\to A+B,\\
a_n-b_n&\to A-B,\\
a_nb_n&\to AB.
\end{aligned}
$$ {numbered=false}

若另有 $B\ne 0$，则 $b_n$ 最终非零，且 $a_n/b_n\to A/B$。商只需在分母非零的尾列上定义。
:::

::: proof
**和与差**　给定 $\varepsilon>0$。对两列都按 $\varepsilon/2$ 取下标，在共同的尾列上有

$$
\begin{aligned}
&\left\lvert \left(a_n+b_n\right)-\left(A+B\right)\right\rvert\\
&\leq\left\lvert a_n-A\right\rvert+\left\lvert b_n-B\right\rvert\\
&<\varepsilon/2+\varepsilon/2=\varepsilon.
\end{aligned}
$$ {numbered=false}

将第二个误差 $b_n-B$ 换成它的相反数，绝对值不变，就得到差的结论。

**积**　在 $a_nb_n$ 与 $AB$ 之间插入 $Ab_n$，得到

$$
\begin{aligned}
a_nb_n-AB
&=\left(a_n-A\right)b_n\\
&\quad+A\left(b_n-B\right).
\end{aligned}
$$ {numbered=false}

由 @ref(prop-calc-seq-bounded)，$\left(b_n\right)$ 有界，常数列 $A$ 也有界。两行各含一个趋于零的差，由 @ref(lem-calc-seq-small) 知两个乘积都趋于零。刚证的加法法则说明它们的和也趋于零。

**倒数与商**　设 $B\ne 0$。先取 $N_0$，使 $n>N_0$ 时 $\left\lvert b_n-B\right\rvert<\left\lvert B\right\rvert/2$。由 @ref(eq-calc-reverse-triangle) 得

$$
\begin{aligned}
\left\lvert b_n\right\rvert
&\geq\left\lvert B\right\rvert-\left\lvert b_n-B\right\rvert\\
&>\left\lvert B\right\rvert/2>0.
\end{aligned}
$$ {numbered=false}

这一步既保证倒数有定义，也限制了取倒数时误差被放大的倍数。通分得

$$
\begin{aligned}
\left\lvert\frac{1}{b_n}-\frac{1}{B}\right\rvert
&=\frac{\left\lvert b_n-B\right\rvert}{\left\lvert b_n\right\rvert\left\lvert B\right\rvert}\\
&\leq\frac{2}{B^2}\left\lvert b_n-B\right\rvert.
\end{aligned}
$$ {#eq-calc-seq-reciprocal}

给定 $\varepsilon>0$，再取 $N_1$，使 $n>N_1$ 时 $\left\lvert b_n-B\right\rvert<\varepsilon B^2/2$。当 $n>\max\left\{N_0,N_1\right\}$ 时，倒数之差的绝对值就小于 $\varepsilon$。因此 $1/b_n\to 1/B$。将它与 $a_n$ 相乘即得商的结论。若前面有分母为零的项，可在这些位置任意补值，见 @ref(ex-calc-seq-finite)。
:::

若 $B=0$，即使每个分母都非零，也不能直接将极限相除。以 $1/n$ 为分母，分别用 $1/n^2$、$1/n$、$\left(-1\right)^n/n$ 作分子。分子都趋于零，三个商却分别趋于零、恒等于 $1$、在 $-1$ 与 $1$ 之间交替。最后一个商发散，因为每条尾列都含有这两个相距 $2$ 的值，不可能同时落在半径为 $1$ 的开区间内。

### 两侧估计何时足够

::: theorem {#thm-calc-seq-squeeze title="数列的夹逼定理"}
若最终有 $u_n\leq a_n\leq v_n$，且 $u_n\to L$、$v_n\to L$，则 $a_n\to L$。
:::

::: proof
任给 $\varepsilon>0$。取 $N_0$ 使夹逼关系在 $n>N_0$ 时成立。再取 $N_1,N_2$，分别使 $u_n$ 和 $v_n$ 从相应下标之后落在以 $L$ 为中心、半径为 $\varepsilon$ 的误差带内。取三个下标中的最大者 $N$。当 $n>N$ 时，

$$
\begin{aligned}
L-\varepsilon&<u_n\leq a_n,\\
a_n&\leq v_n<L+\varepsilon.
\end{aligned}
$$ {numbered=false}

于是 $\left\lvert a_n-L\right\rvert<\varepsilon$。这里未预先假定中间的数列收敛。
:::

若最终有 $\left\lvert a_n-L\right\rvert\leq c_n$ 且 $c_n\to0$，则 $L-c_n\leq a_n\leq L+c_n$，两端都趋于 $L$，故 $a_n\to L$。这给出了从误差上界求极限的通用方法。

::: example {#exa-calc-geometric-limit title="公比的绝对值小于一"}
设 $\left\lvert q\right\rvert<1$。证明 $q^n\to0$。

$q=0$ 时每一项都是零。否则令 $h=1/\left\lvert q\right\rvert-1>0$。先证明对正整数 $n$ 有

$$
\left(1+h\right)^n\geq 1+nh.
$$ {numbered=false}

$n=1$ 时等号成立。若对 $n$ 成立，两边乘以 $1+h$，右端变为 $1+\left(n+1\right)h+nh^2$，至少是 $1+\left(n+1\right)h$，归纳完成。取倒数得

$$
\left\lvert q^n\right\rvert
\leq\frac{1}{1+nh}<\frac{1}{nh}.
$$ {numbered=false}

最右端是 $1/n$ 的常数倍，趋于零。故 $q^n\to0$，其中也包括负公比的情形。
:::

取 $q=1/2$，上一章 @ref(eq-calc-root-bracket, text="二分区间") 的宽度 $2^{-k}$ 趋于零。两端点到 $\sqrt{2}$ 的距离都不超过这个宽度，因而两列端点都趋于 $\sqrt{2}$。上一章先用确界原理确定了所逼近的实数，现在可以把每一步的误差估计读成极限结论。

::: exercise {#ex-calc-seq-abs title="从绝对值能读出多少信息"}
若 $a_n\to A$，证明 $\left\lvert a_n\right\rvert\to\left\lvert A\right\rvert$。若只知 $\left\lvert a_n\right\rvert\to c$，在 $c=0$ 和 $c>0$ 两种情形下，能否断定 $\left(a_n\right)$ 收敛？

**提示**　使用 @ref(eq-calc-reverse-triangle)，再考虑符号交替的数列。
:::

::: solution {fold="closed"}
由反三角不等式，绝对值之间的距离不超过 $\left\lvert a_n-A\right\rvert$，后者趋于零。用误差上界即得第一问。

若 $c=0$，则 $\left\lvert a_n-0\right\rvert\to0$ 本身就说明 $a_n\to0$。若 $c>0$，取 $a_n=c\left(-1\right)^n$。绝对值恒为 $c$，但任意尾列都含有 $-c$ 与 $c$。两者相距 $2c$，不可能同时处在半径为 $c$ 的开区间中。
:::

## 单调有界收敛与递推数列 {#sec-calc-seq-monotone}

夹逼时，两端的极限已经知道。碰到由递推关系给出的数列，往往容易比较相邻两项，却不清楚数列将趋向哪里。这时可以先证明极限存在。

若对每个正整数 $n$ 都有 $a_n\leq a_{n+1}$，称数列**单调不减**。把不等号反向，得到**单调不增**的定义。两者统称为单调数列。若每一步都不取等号，则分别称为严格递增或严格递减。

::: theorem {#thm-calc-mct title="单调有界收敛定理（Monotone Convergence Theorem）"}
设 $S=\left\{a_n\mid n\in\NN^+\right\}$ 为实数列的值域。

1. 若数列单调不减且上有界，则它收敛到 $\sup S$。
2. 若数列单调不增且下有界，则它收敛到 $\inf S$。
:::

::: proof
设数列单调不减。$S$ 含有 $a_1$，又有上界，由 @ref(ax-calc-completeness) 存在实数 $L=\sup S$。任给 $\varepsilon>0$，由 @ref(thm-calc-sup-approx) 可选一项 $a_N$ 使

$$
L-\varepsilon<a_N\leq L.
$$ {numbered=false}

这一步只选出一项。若 $n>N$，单调性给出 $a_n\geq a_N$，而上界性质给出 $a_n\leq L$。于是

$$
L-\varepsilon<a_N\leq a_n\leq L.
$$ {numbered=false}

故 $0\leq L-a_n<\varepsilon$，即 $a_n\to L$。

若数列单调不增且下有界，则 $\left(-a_n\right)$ 单调不减且上有界，值域是 $-S$。由第一条和 @ref(prop-calc-bound-duality) 有 $-a_n\to\sup\left(-S\right)=-\inf S$。两边取相反数即得第二条。
:::

如果数列从某一项起才单调且有界，可将之前各项都改成这一项的值。新数列全程单调且有界，由定理知它收敛。再由 @ref(ex-calc-seq-finite) 可恢复前面的有限项而不改变极限。这时计算确界要用单调尾列的值域。例如第一项为 $3$、以后恒为 $1$ 的数列，极限是 $1$，全列的上确界却是 $3$。

单调不减的数列一旦越过某条水平线，以后就不会退回线下。没有单调性，即使上确界无穷多次取到，也未必是极限。@ref(fig-calc-seq-spikes) 中每到平方下标便取到上确界 $1$，下一项又降到 $0$。

### 把递推式中的下标平移一位

若 $x_n\to L$，则 $x_{n+1}\to L$。事实上，给定正误差，选出 $N$ 使一切下标超过 $N$ 的项都满足要求。只要 $n>N$，就有 $n+1>N$，故 $x_{n+1}$ 也满足要求。反过来，若平移后收敛到 $L$，给定误差后得到的下标是 $N$，则 $n>N+1$ 时有 $n-1>N$，将 $x_n$ 看作 $x_{\left(n-1\right)+1}$ 即可。

为什么强调收敛的前提？取 $x_1=0$，令 $x_{n+1}=1-x_n$。**假如**极限存在，就有 $L=1-L$，解得 $L=1/2$。但各项在 $0$ 和 $1$ 之间交替，每一项到 $1/2$ 的距离恰为 $1/2$。这个方程只给出了可能的极限。

### 用迭代构造平方根

::: example {#exa-calc-seq-newton title="由矩形的两条边求正平方根"}
给定面积 $c>0$。若矩形的一条边长为 $x>0$，另一条边长就为 $c/x$。两边相等时 $x^2=c$。试把两条边长的平均值用作下一次的第一条边长，再按面积确定另一条边。取

$$
\begin{aligned}
x_1&=\max\left\{1,c\right\},\\
x_{n+1}&=\frac12\left(x_n+\frac{c}{x_n}\right).
\end{aligned}
$$ {#eq-calc-seq-newton}

**正性与界**　$x_1>0$，若 $x_n>0$，则右边两项都是正数，故 $x_{n+1}>0$。这样每一步都有定义。又因 $x_1\geq 1$ 且 $x_1\geq c$，有 $x_1^2\geq c$。对后续项，展开平方得

$$
\begin{aligned}
&4\left(x_{n+1}^2-c\right)\\
&=x_n^2+2c+\frac{c^2}{x_n^2}-4c\\
&=\left(x_n-\frac{c}{x_n}\right)^2\geq0.
\end{aligned}
$$ {numbered=false}

所以对每个 $n$ 都有 $x_n^2\geq c$。边长 $x_n$ 始终不小于另一条边 $c/x_n$。

**单调性**　平均值不超过较长的边。直接相减也可看出

$$
x_n-x_{n+1}=\frac{x_n^2-c}{2x_n}\geq0.
$$ {numbered=false}

数列单调不增且以 $0$ 为下界，由 @ref(thm-calc-mct) 知 $x_n\to L$，由保序性知 $L\geq0$。

**确定极限**　现在还不能把 $c/x_n$ 的极限写成 $c/L$，因为尚未排除 $L=0$。先把递推式两边乘以 $2x_n$，得

$$
2x_nx_{n+1}=x_n^2+c.
$$ {numbered=false}

由下标平移，$x_{n+1}\to L$。利用和与积的法则，两边的极限分别为 $2L^2$ 和 $L^2+c$。由唯一性，两者相等，故 $L^2=c$。因为 $c>0$，得 $L>0$。若另一正数 $r$ 也满足 $r^2=c$，则 $\left(r-L\right)\left(r+L\right)=0$ 且 $r+L>0$，故 $r=L$。这就证明了每个正实数有唯一的正平方根。
:::

取 $c=2$，从 $x_1=2$ 开始，依次得到 $x_2=3/2$、$x_3=17/12$、$x_4=577/408$。例如从第三项算第四项用到 $2/x_3=24/17$，而

$$
\frac12\left(\frac{17}{12}+\frac{24}{17}\right)
=\frac{289+288}{408}.
$$ {numbered=false}

每一步都能给出误差保证。因为 $x_n^2\geq 2$ 且 $x_n>0$，有 $x_n\geq\sqrt{2}$，从而 $2/x_n\leq\sqrt{2}$。所以

$$
0\leq x_n-\sqrt{2}\leq x_n-\frac{2}{x_n}.
$$ {#eq-calc-seq-newton-width}

第四项满足 $577^2-2\cdot408^2=1$。两边长之差为 $1/\left(408\cdot577\right)$，小于 $1/100000$。用这个分数就能检验近似值，无需求出 $\sqrt{2}$ 的小数展开。

## 从计算式中找出误差 {#sec-calc-seq-estimate}

::: example {#exa-calc-seq-cancel title="两个无界量相减"}
求 $x_n=\sqrt{n^2+n}-n$ 的极限。被减数和减数都无界，差的法则没有给出答案。把这个差看成分母为 $1$ 的分式，分子分母同乘 $\sqrt{n^2+n}+n$，利用平方差公式消去 $n^2$，得

$$
\begin{aligned}
x_n&=\frac{n}{\sqrt{n^2+n}+n}\\
&=\frac{1}{\sqrt{1+1/n}+1}.
\end{aligned}
$$ {numbered=false}

第二步用到 $n>0$。要确定分母的极限，可再次有理化。令 $r_n=\sqrt{1+1/n}$，则 $r_n\geq 1$，且

$$
0<r_n-1=\frac{1/n}{r_n+1}\leq\frac{1}{2n}.
$$ {numbered=false}

任给 $\varepsilon>0$，取正整数 $N>1/\left(2\varepsilon\right)$。当 $n>N$ 时，右端小于 $\varepsilon$，所以 $r_n\to 1$。分母趋于 $2\ne 0$，由商的法则得 $x_n\to 1/2$。
:::

要给出达到指定精度的下标，可以直接估计上例中的误差。由 $r_n\geq 1$ 及 $r_n-1\leq 1/\left(2n\right)$ 得

$$
\begin{aligned}
0\leq\frac12-x_n
&=\frac{r_n-1}{2\left(r_n+1\right)}\\
&\leq\frac{1}{8n}.
\end{aligned}
$$ {numbered=false}

当 $\varepsilon=1/1000$ 时，取 $N=125$，只要 $n>N$，误差就严格小于 $\varepsilon$。这个估计给出的是足够的下标。第 $125$ 项是否也合格，见 @ref(ex-calc-147)。

::: exercise {#ex-calc-seq-root-shift title="根号内加一个常数"}
求 $y_n=\sqrt{n^2+1}-n$ 的极限，并给出使 $\left\lvert y_n\right\rvert<1/100$ 对一切 $n>N$ 成立的一个 $N$。

**提示**　有理化后，分子还含有 $n$ 吗？
:::

::: solution {fold="closed"}
乘以共轭式后，分子只剩 $1$。由 $\sqrt{n^2+1}>n$ 得

$$
0<y_n=\frac{1}{\sqrt{n^2+1}+n}<\frac{1}{2n}.
$$ {numbered=false}

右端趋于零，故由夹逼定理得 $y_n\to0$。第 $50$ 项就已严格小于 $1/100$，以后也都满足，故可取 $N=49$。
:::

有界而不收敛的数列仍可能有规律可循。沿 @ref(fig-calc-seq-spikes) 的平方下标读，得到常数列 $1$。沿平方下标的后一项读，则得到常数列 $0$。下一章的 @ref(thm-calc-bw) 将说明，任何有界实数列都能按严格递增的下标选出一个收敛子列。

可用 @ref(ch-lab-01-real-limits, text="确界与逼近实验") 的实验 4–6 检查临界下标、平方下标和矩形边长。配套习题见 @ref(ex-calc-51) 的 (a)、(c) 及 @ref(ex-calc-147) 至 @ref(ex-calc-153)。函数的相应问题见 @ref(sec-calc-function-limits, text="函数极限") 和 @ref(sec-calc-continuity, text="连续性")。
