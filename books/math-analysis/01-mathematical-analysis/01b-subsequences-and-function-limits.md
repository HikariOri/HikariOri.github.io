---
id: ch-calc-subsequences
title: 子列、柯西列与收敛判据
---

# 子列、柯西列与收敛判据

上一章的 @ref(fig-calc-seq-band, text="交替数列") 每次换到原点的另一侧，离原点的距离趋于零。现在把每个点沿原方向再移远一个单位，得到

$$
x_n=\left(-1\right)^n\left(1+\frac1n\right).
$$ {#eq-calc-two-branches}

前四项是 $-2,3/2,-4/3,5/4$。每隔一项读一次，若从第一项开始，读数接近 $-1$。若从第二项开始，读数接近 $1$。这两种读法合起来能说明原数列的什么性质？

![奇数项从负二向负一靠近，偶数项从二分之三向一靠近](../assets/figures/calc-subsequence-branches.svg) {#fig-calc-subsequence-branches caption="横轴保留原下标。方点与圆点各自靠近一条虚线，任意删去开头有限项，两种点都还会出现。"}

## 子列与子列极限 {#sec-calc-subsequences}

::: definition {#def-calc-subsequence title="子列与子列极限"}
设 $\left(a_n\right)$ 是实数列，$\left(n_k\right)_{k\geq1}$ 是严格递增的正整数列，即

$$
1\leq n_1<n_2<\cdots<n_k<\cdots.
$$ {numbered=false}

称 $\left(a_{n_k}\right)_{k\geq1}$ 为原数列的一个**子列**（subsequence）。若 $a_{n_k}\to L$，称 $L$ 为原数列的一个**子列极限**（subsequential limit），也称为极限点。
:::

这里 $k$ 表示选出的第几项，$n_k$ 表示它在原列中的位置。由 $n_1\geq1$ 和 $n_{k+1}\geq n_k+1$ 归纳得 $n_k\geq k$。所以只要 $k>N$，选出的项一定来自原列下标大于 $N$ 的部分。

严格递增的要求加在下标上。对 @ref(exa-calc-seq-squares, text="平方下标取一、其余取零的数列")，取 $n_k=k^2$ 得到常数列 $1$，取 $n_k=k^2+1$ 得到常数列 $0$。每次都选了新的位置，尽管值一直相同。若允许反复选同一位置，就能从 $a_n=1/n$ 一直读出 $a_1=1$，丢掉原列趋于零的信息。

::: proposition {#prop-calc-subsequence-limit title="收敛数列的子列"}
若 $a_n\to L$，则它的每个子列都收敛到 $L$。
:::

::: proof
给定 $\varepsilon>0$，按 @ref(def-calc-seq-limit) 取正整数 $N$，使 $n>N$ 时 $\left\lvert a_n-L\right\rvert<\varepsilon$。对任意子列，当 $k>N$ 时有 $n_k\geq k>N$，代入原估计得

$$
\left\lvert a_{n_k}-L\right\rvert<\varepsilon.
$$ {numbered=false}

同一个 $N$ 对所有子列都有效。
:::

因此，找到两个极限不同的子列，就证明了原数列发散。否则，两个子列都应收敛到原列的极限，与 @ref(thm-calc-seq-unique, text="极限的唯一性") 矛盾。

::: example {#exa-calc-two-limits title="按奇偶下标分开计算"}
对 @ref(eq-calc-two-branches)，由 $1/n\to0$ 和刚证的命题，有

$$
\begin{aligned}
x_{2k-1}&=-1-\frac1{2k-1}\to-1,\\
x_{2k}&=1+\frac1{2k}\to1.
\end{aligned}
$$ {numbered=false}

故 $\left(x_n\right)$ 发散。事实上这就是全部子列极限。任一收敛子列中，奇下标和偶下标至少有一种出现无穷多次。只保留这一种，就从该子列中又选出一个子列。它既保持第一次选出的子列的极限，又是上述两列之一的子列，故极限只能是 $-1$ 或 $1$。
:::

为什么最后一步可以连续抽两次？若第二次取的位置依次为 $k_1<k_2<\cdots$，相应的原下标为 $n_{k_1}<n_{k_2}<\cdots$，仍严格递增。

::: exercise {#ex-calc-parity-cover title="奇偶两列的极限相同时"}
设 $a_{2k-1}\to L$ 且 $a_{2k}\to L$。证明 $a_n\to L$。若把两个下标换成 $2k$ 和 $3k$，还能推出同样的结论吗？

**提示**　先为两个子列选共同的 $k$ 的界，再换算成原下标的界。
:::

::: solution {fold="closed"}
给定 $\varepsilon>0$，分别按此误差取两个子列的下标界，以较大者为 $K$。若 $n>2K$，无论 $n=2k$ 还是 $n=2k-1$，都有 $k>K$。于是 $\left\lvert a_n-L\right\rvert<\varepsilon$。

后两个子列漏掉了无穷多个位置。令 $a_n$ 在 $n=6j+1$（$j\in\NN$）时为 $1$，其余为 $0$。下标为 $2k$ 和 $3k$ 的项全为零，另一子列 $a_{6k+1}$ 却恒为 $1$，故全列发散。
:::

### 怎样选出趋近指定点的子列

::: proposition {#prop-calc-subsequence-neighborhood title="子列极限的邻域刻画"}
实数 $L$ 是 $\left(a_n\right)$ 的子列极限，当且仅当对每个 $\varepsilon>0$ 和每个正整数 $N$，都存在 $n$ 满足

$$
n>N,\qquad \left\lvert a_n-L\right\rvert<\varepsilon.
$$ {numbered=false}

也就是说，$L$ 的每个开邻域中都有无穷多个下标对应的项。
:::

::: proof
**必要性**　若 $a_{n_k}\to L$，取 $K$ 使 $k>K$ 时误差小于 $\varepsilon$。给定 $N$，再选 $k>\max\left\{K,N\right\}$，则 $n_k\geq k>N$。

**充分性**　取 $n_0=1$ 作为起始下标界。第 $k$ 步把误差取为 $1/k$，把 $N$ 取为 $n_{k-1}$。由假设能选到 $n_k>N$，使 $\left\lvert a_{n_k}-L\right\rvert<1/k$。这些下标严格递增，由 @ref(thm-calc-seq-squeeze, text="夹逼定理") 得 $a_{n_k}\to L$。
:::

两种极限的差别在于，一条尾列中有**一项**落入指定邻域就能继续抽取，而原列收敛要求有一条尾列的**每一项**都落入该邻域。这里的邻域包含中心 $L$，所以常数列也有子列极限。

## 闭区间套与有界数列的抽取 {#sec-calc-nested-intervals}

还不知道该选哪个 $L$ 时，可以先缩小它可能所在的区间。每次缩小后都要有足够多的项可供选择。这样能否确定一个共同的点？

::: theorem {#thm-calc-nested-intervals title="闭区间套定理（nested interval theorem）"}
设 $I_k=\left[\alpha_k,\beta_k\right]$ 是非空有界闭区间，且对每个 $k\geq1$ 有 $I_{k+1}\subseteq I_k$。则所有区间的交非空。交集恰含一点当且仅当 $\beta_k-\alpha_k\to0$。
:::

::: proof
**交集的两个端点**　由包含关系，左端点单调不减，右端点单调不增。所有端点都在 $I_1$ 内。由 @ref(thm-calc-mct) 得

$$
\begin{aligned}
\alpha_k&\to A=\sup_{k\geq1}\alpha_k,\\
\beta_k&\to B=\inf_{k\geq1}\beta_k.
\end{aligned}
$$ {numbered=false}

对 $\alpha_k\leq\beta_k$ 用 @ref(thm-calc-seq-order, text="保序性")，得 $A\leq B$。若 $A\leq x\leq B$，则对每个 $k$ 有

$$
\alpha_k\leq A\leq x\leq B\leq\beta_k.
$$ {numbered=false}

因此 $x$ 属于每个 $I_k$。反过来，若 $x$ 属于每个 $I_k$，它就是所有左端点的上界和所有右端点的下界，故 $A\leq x\leq B$。这就证明了

$$
\bigcap_{k=1}^{\infty} I_k=\left[A,B\right]\ne\varnothing.
$$ {numbered=false}

**交点的唯一性**　由差的极限法则，$\beta_k-\alpha_k\to B-A$。交集只有一个点等价于 $B-A=0$，也就等价于长度趋于零。
:::

::: example {#exa-calc-nested-edges title="缩短区间时哪些条件起作用"}
区间 $\left[0,1+1/k\right]$ 逐次严格缩短，交集仍为 $\left[0,1\right]$，因为长度趋于 $1$。把它换成 $\left(0,1/k\right]$，长度趋于零，交集却为空。唯一可能的公共点 $0$ 被删去了，而任给 $x>0$，取 $k>1/x$ 就有 $1/k<x$。

若允许无界闭区间，$\left[k,+\infty\right)$ 也逐次嵌套，却没有公共实数。任给实数 $x$，按 @ref(thm-calc-archimedean) 取 $k>x$ 即可排除它。
:::

### 二分时保留哪些项

::: theorem {#thm-calc-bw title="波尔查诺–魏尔斯特拉斯定理（Bolzano–Weierstrass theorem）"}
每个有界实数列都有收敛子列。
:::

::: proof
**构造区间套**　取有界闭区间 $I_1=\left[\alpha_1,\beta_1\right]$ 包含 $\left(a_n\right)$ 的全部项。对任意区间 $I$ 记

$$
J\left(I\right)=\left\{n\in\NN^+\mid a_n\in I\right\}.
$$ {numbered=false}

已知 $J\left(I_k\right)$ 无限，令 $c_k=\left(\alpha_k+\beta_k\right)/2$，把 $I_k$ 分成两个闭区间

$$
\left[\alpha_k,c_k\right],\qquad
\left[c_k,\beta_k\right].
$$ {numbered=false}

两半的下标集之并正是 $J\left(I_k\right)$。若两者都有限，并集也有限，矛盾。中点即使被两边同时计入也不影响推理。选下标集无限的一半作为 $I_{k+1}$，若两边都可以，就任选一边。

这样从 $I_1$ 出发，每一步都能继续，且

$$
\beta_k-\alpha_k
=\frac{\beta_1-\alpha_1}{2^{k-1}}\to0.
$$ {numbered=false}

由 @ref(thm-calc-nested-intervals)，区间套有唯一公共点 $L$，两列端点都趋于 $L$。

**依次抽取**　取 $n_1=1$。已有 $n_{k-1}$ 时，$J\left(I_k\right)$ 中至多有 $n_{k-1}$ 个下标不超过它，故总能选到 $n_k>n_{k-1}$ 使 $a_{n_k}\in I_k$。于是

$$
\begin{aligned}
\alpha_k&\leq a_{n_k}\leq\beta_k,\\
\left\lvert a_{n_k}-L\right\rvert
&\leq\beta_k-\alpha_k.
\end{aligned}
$$ {numbered=false}

由夹逼定理，$a_{n_k}\to L$。
:::

若某个值出现无穷多次，直接按它出现的下标就能得到常数子列。上述证明也包含这种情形。若要求所选的半区间含无穷多个**不同的值**，仅取 $0,1$ 的数列在第一步就无法处理。

::: example {#exa-calc-bw-choice title="同一数列可以有不同的二分选择"}
对章首的 $\left(x_n\right)$ 取 $I_1=\left[-2,2\right]$。第一刀切在 $0$，两边各有无穷多个下标。选右半，再选含有无穷多个偶数项的半区间，依次得到

$$
\begin{aligned}
I_2&=\left[0,2\right],& I_3&=\left[1,2\right],\\
I_4&=\left[1,3/2\right],& I_5&=\left[1,5/4\right].
\end{aligned}
$$ {numbered=false}

按 @ref(fig-calc-bw-halves) 中的选法，从 $k=3$ 起，$I_k=\left[1,1+2^{3-k}\right]$。它的左半仍含所有充分靠后的偶数项，因为只要偶数 $n\geq 2^{k-2}$，就有 $1/n\leq2^{2-k}$。故可一直保留左端点 $1$，抽出的子列趋于 $1$。第一步若选左半，则从第二项起所选下标都为奇数，所得子列趋于 $-1$。
:::

![五个逐次折半的区间和按下标一、二、四、六、八选出的五个点](../assets/figures/calc-bw-halves.svg) {#fig-calc-bw-halves caption="从第二行起，每行保留上一行的一半。点表示当行选取的项。第三行的区间仍含第二项，但下标 2 已用过。虚线经过唯一公共点 1。"}

::: exercise {#ex-calc-bw-first title="每次都选区间中最早的一项"}
在 @ref(fig-calc-bw-halves) 中，若每次都从原列开头寻找落在当前区间的第一项，前五次得到哪些下标？怎样改成合法的抽取规则？

**提示**　注意第四个区间包含右端点。
:::

::: solution {fold="closed"}
依次得到 $1,2,2,2,4$。第二项等于 $3/2$，仍在第四个区间内，到第五个区间才被排除。下标重复，不能这样定义子列。

每次从上次选取的下标的下一位开始找。前五次得到 $1,2,4,6,8$。每一步所需的下标都存在，因为删去有限多个下标后，当前区间对应的下标集仍无限。
:::

## 柯西条件与收敛性 {#sec-calc-cauchy}

要用极限定义检验收敛，通常得先猜出一个候选值。若只有一串近似值，能否只比较它们彼此的距离，就判断是否存在极限？同在半径为 $\varepsilon/2$ 的开区间内的两点，相距一定小于 $\varepsilon$。这提示我们考察整条尾列中任意两项的距离。

::: definition {#def-calc-cauchy title="柯西列"}
称实数列 $\left(a_n\right)$ 为**柯西列**（Cauchy sequence），若对每个 $\varepsilon>0$，都存在正整数 $N$，使一切正整数 $m,n>N$ 满足

$$
\left\lvert a_m-a_n\right\rvert<\varepsilon.
$$ {#eq-calc-cauchy}
:::

把 $m,n>N$ 写成 $m>N$ 和 $n>N$，就能看清两个下标的选择范围。下列两式中的下标均取正整数。柯西条件是

$$
\begin{gathered}
\forall\varepsilon>0,\quad \exists N,\\
\forall m>N,\quad\forall n>N,\\
\left\lvert a_m-a_n\right\rvert<\varepsilon.
\end{gathered}
$$ {numbered=false}

它的否定是

$$
\begin{gathered}
\exists\varepsilon_0>0,\quad\forall N,\\
\exists m>N,\quad\exists n>N,\\
\left\lvert a_m-a_n\right\rvert\geq\varepsilon_0.
\end{gathered}
$$ {#eq-calc-not-cauchy}

在第一式中，选 $N$ 时还不知道两项相隔多远。在第二式中，要先定下一个正的间距，再对每个 $N$ 找出一对相距至少这么远的项。章首的数列可取 $\varepsilon_0=2$，在每条尾列中各取一个奇下标和一个偶下标即可。

::: example {#exa-calc-harmonic-gap title="任意固定步长的变化量都趋于零"}
令 $\displaystyle H_n=\sum_{j=1}^n1/j$。若步长 $p$ 是固定的正整数，则

$$
\begin{aligned}
0<H_{n+p}-H_n
&=\sum_{j=1}^{p}\frac1{n+j}\\
&\leq\frac{p}{n+1}.
\end{aligned}
$$ {numbered=false}

右端趋于零，特别地，相邻两项之差趋于零。但若步长也取为 $n$，和式有 $n$ 项，每一项至少是 $1/\left(2n\right)$，故

$$
H_{2n}-H_n\geq n\cdot\frac1{2n}=\frac12.
$$ {numbered=false}

对任意 $N$，取 $n=N+1$、$m=2n$，便验证了 @ref(eq-calc-not-cauchy)，其中 $\varepsilon_0=1/2$。固定步长时为误差选出的 $N$ 可以依赖于 $p$，柯西条件要求一个 $N$ 同时适用于所有步长。
:::

### 由一项控制尾列

::: lemma {#lem-calc-cauchy-bounded title="柯西列有界"}
若实数列 $\left(a_n\right)$ 是柯西列，则存在 $M>0$ 使每个 $n$ 都满足 $\left\lvert a_n\right\rvert\leq M$。
:::

::: proof
取 $\varepsilon=1$，按柯西条件选出 $N$。固定 $m=N+1$。对每一个 $n>N$，由三角不等式得

$$
\begin{aligned}
\left\lvert a_n\right\rvert
&\leq\left\lvert a_n-a_{N+1}\right\rvert
+\left\lvert a_{N+1}\right\rvert\\
&<1+\left\lvert a_{N+1}\right\rvert.
\end{aligned}
$$ {numbered=false}

将右端与前 $N$ 项的绝对值一起取最大值，就得到全列的界。这里必须选一项已在尾列中的项，柯西条件对 $a_N$ 没有给出这一估计。
:::

::: lemma {#lem-calc-cauchy-subsequence title="从一个收敛子列推出全列收敛"}
若 $\left(a_n\right)$ 是柯西列，且有一个子列 $a_{n_k}\to L$，则 $a_n\to L$。
:::

::: proof
给定 $\varepsilon>0$。先用柯西条件选 $N$，使尾列中任意两项相距小于 $\varepsilon/2$。再用子列的收敛性选 $K$，使 $k>K$ 时有 $\left\lvert a_{n_k}-L\right\rvert<\varepsilon/2$。

固定一个 $k>\max\left\{K,N\right\}$，于是 $n_k\geq k>N$。这一项既靠近 $L$，又在刚选出的尾列中。对任意 $n>N$，都有

$$
\begin{aligned}
\left\lvert a_n-L\right\rvert
&\leq\left\lvert a_n-a_{n_k}\right\rvert
+\left\lvert a_{n_k}-L\right\rvert\\
&<\varepsilon/2+\varepsilon/2=\varepsilon.
\end{aligned}
$$ {numbered=false}

不必要求 $n$ 和 $n_k$ 谁更大，所以这一项可以用来估计整条尾列。
:::

::: theorem {#thm-calc-cauchy title="柯西收敛准则（Cauchy criterion）"}
实数列收敛当且仅当它是柯西列。
:::

::: proof
**必要性**　若 $a_n\to L$，给定 $\varepsilon>0$，按误差 $\varepsilon/2$ 选取 $N$。对 $m,n>N$，有

$$
\begin{aligned}
\left\lvert a_m-a_n\right\rvert
&\leq\left\lvert a_m-L\right\rvert
+\left\lvert a_n-L\right\rvert\\
&<\varepsilon.
\end{aligned}
$$ {numbered=false}

**充分性**　设 $\left(a_n\right)$ 满足柯西条件。由 @ref(lem-calc-cauchy-bounded) 它有界，由 @ref(thm-calc-bw) 它有一个收敛到某个实数 $L$ 的子列。应用 @ref(lem-calc-cauchy-subsequence)，即得 $a_n\to L$。
:::

这样，@ref(exa-calc-harmonic-gap) 已经证明 $\left(H_n\right)$ 发散。反过来，若能给出一个与步长无关的估计，就有可能在不知道极限值的情况下证明收敛。

::: example {#exa-calc-increment-bound title="把相邻误差累加到任意远"}
已知从第 $1$ 步起总有 $\left\lvert a_{j+1}-a_j\right\rvert\leq2^{-j}$。设 $m>n$，将差逐项相加，用有限等比和公式得

$$
\begin{aligned}
\left\lvert a_m-a_n\right\rvert
&\leq\sum_{j=n}^{m-1}\left\lvert a_{j+1}-a_j\right\rvert\\
&\leq\sum_{j=n}^{m-1}2^{-j}\\
&=2^{1-n}-2^{1-m}<2^{1-n}.
\end{aligned}
$$ {numbered=false}

给定 $\varepsilon>0$，由 @ref(exa-calc-geometric-limit) 取 $N$ 使 $2^{-N}<\varepsilon$。只要 $m>n>N$，末项上界就不超过 $2^{-N}$。若 $n>m$ 就交换两者，相等时差为零。因此数列收敛。

记极限为 $L$。固定 $n$，让 $m$ 趋于无穷，由 @ref(ex-calc-seq-abs) 和保序性得

$$
\left\lvert L-a_n\right\rvert\leq2^{1-n}.
$$ {numbered=false}

这里不能保留严格不等号。若 $a_n=2^{1-n}$，每步的变化量恰为 $2^{-n}$，极限为零，误差恰好达到这个上界。
:::

::: exercise {#ex-calc-cauchy-stop title="误差严格小于千分之一"}
仅凭上例的相邻误差条件，最早从第几项起能保证到极限的距离严格小于 $1/1000$？若只要求相邻两项相距小于 $1/1000$ 呢？

**提示**　比较 $2^9$、$2^{10}$ 与 $1000$，并检查取等的例子。
:::

::: solution {fold="closed"}
因为 $512<1000<1024$，故 $2^{1-n}<1/1000$ 从 $n=11$ 起成立。相邻误差上界 $2^{-n}$ 则从 $n=10$ 起就小于 $1/1000$。取 $a_n=2^{1-n}$ 同时达到这两个界，故两个起点均不能提前。
:::

### 在有理数中寻找极限

::: example {#exa-calc-rational-cauchy title="二分端点在有理数中没有极限"}
取第一章 @ref(eq-calc-root-bracket, text="二分区间") 的有理端点 $a_j,b_j$，从 $j=0$ 开始。任给正有理数 $\varepsilon$，取正整数 $N$ 使 $2^{-N}<\varepsilon$。当 $m,n>N$ 时，两个左端点都在 $\left[a_N,b_N\right]$ 中，故

$$
\left\lvert a_m-a_n\right\rvert
\leq b_N-a_N=2^{-N}<\varepsilon.
$$ {numbered=false}

这证明左端点列在 $\QQ$ 中是柯西列。对右端点列，甚至对每一步任选的区间内有理数，估计都成立。

若左端点在 $\QQ$ 中收敛到 $r$，它在 $\RR$ 中也收敛到 $r$。事实上，对任意正实数误差，可先由 @ref(thm-calc-rational-density) 选一个更小的正有理数误差，再应用有理数中的收敛定义。但由 @ref(prop-calc-square-sup) 和区间宽度趋零，左端点在 $\RR$ 中收敛到 $\sqrt2$。极限唯一迫使 $r=\sqrt2$，这与 $r\in\QQ$ 矛盾。
:::

在 @ref(math-foundations::sec-num-cauchy, text="用有理柯西列构造实数") 时，左右端点之差趋于零，因而代表同一个实数。那里从 $m,n\geq N$ 开始比较，这里从 $m,n>N$ 开始比较，平移下标界即可互换。上述充分性证明中，真正需要实数完备性的一步是从有界列中取得一个**在所选数域内收敛**的子列。

## 上极限与下极限 {#sec-calc-limsup}

把 @ref(fig-calc-subsequence-branches) 的开头几项遮住，余下各点仍分成上下两支。若用一个闭区间容纳余下的所有纵坐标，这个区间最短能有多长？让遮住的项越来越多，这两个端点各自趋向哪里？

### 尾列的最小闭区间

::: definition {#def-calc-tail-bounds title="上极限与下极限"}
设 $\left(a_n\right)$ 有界。对每个正整数 $N$，记

$$
\begin{aligned}
T_N&=\left\{a_n\mid n>N\right\},\\
u_N&=\sup T_N,\\
l_N&=\inf T_N.
\end{aligned}
$$ {#eq-calc-tail-bounds}

称下面两个数分别为数列的**上极限**（limit superior）和**下极限**（limit inferior） [@rudin-pma]。

$$
\begin{aligned}
\limsup_{n\to\infty}a_n
&=\lim_{N\to\infty}u_N\\
&=\inf_{N\geq1}u_N,\\
\liminf_{n\to\infty}a_n
&=\lim_{N\to\infty}l_N\\
&=\sup_{N\geq1}l_N.
\end{aligned}
$$ {#eq-calc-limsup}
:::

这些量都存在。每个 $T_N$ 非空，且全列的上下界也是它的界。由于 $T_{N+1}\subseteq T_N$，有

$$
l_N\leq l_{N+1}\leq u_{N+1}\leq u_N.
$$ {numbered=false}

由 @ref(thm-calc-mct) 得到定义中的两个等式。记上极限为 $U$，下极限为 $D$。每个包含 $T_N$ 的闭区间都必须包含 $\left[l_N,u_N\right]$。这些最小闭区间组成区间套，由 @ref(thm-calc-nested-intervals) 的证明，其交恰为 $\left[D,U\right]$。

::: example {#exa-calc-tail-parity title="按尾列的起点计算两个端点"}
对章首的数列，$n>N$ 的第一个偶数记为 $e$，第一个奇数记为 $o$。偶数项递减且为正，奇数项递增且为负，所以

$$
u_N=1+\frac1e,\qquad l_N=-1-\frac1o.
$$ {numbered=false}

例如 $N=4$ 时，$e=6$、$o=5$，最小闭区间是 $\left[-6/5,7/6\right]$。由于 $e,o>N$，两个倒数均小于 $1/N$，故 $U=1$、$D=-1$。交集含 $0$，但每一项到 $0$ 的距离都大于 $1$。交集中的点未必都是子列极限。
:::

### 哪些端点一定是子列极限

::: theorem {#thm-calc-extreme-limits title="最大与最小子列极限"}
对有界实数列，上极限是所有子列极限中的最大值，下极限是其中的最小值。
:::

::: proof
**限制所有子列极限**　若 $a_{n_k}\to L$，先固定 $N$。当 $k>N$ 时，$n_k>N$，故 $l_N\leq a_{n_k}\leq u_N$。让 $k$ 趋于无穷，得 $l_N\leq L\leq u_N$。这对每个 $N$ 都成立，再让 $N$ 趋于无穷，得 $D\leq L\leq U$。

**逼近上端点**　$u_N$ 可能取不到。令 $n_0=0$，第 $k$ 步取 $N_k=\max\left\{k,n_{k-1}\right\}$。由 @ref(thm-calc-sup-approx) 对 $T_{N_k}$ 选 $n_k>N_k$，使

$$
u_{N_k}-\frac1k<a_{n_k}\leq u_{N_k}.
$$ {numbered=false}

这里 $N_k\geq k$ 保证所考察的尾列足够靠后，而 $N_k\geq n_{k-1}$ 保证抽取的下标严格递增。由 $U\leq u_{N_k}\leq u_k$ 可得

$$
U-\frac1k<a_{n_k}\leq u_k.
$$ {numbered=false}

两端都趋于 $U$，故 $U$ 确实是某个子列的极限。

**逼近下端点**　对 $\left(-a_n\right)$ 应用刚证的结论。由 @ref(prop-calc-bound-duality) 其尾列上确界为 $-l_N$，上极限为 $-D$。于是存在子列 $-a_{m_k}\to-D$，取相反数即得 $a_{m_k}\to D$。
:::

::: exercise {#ex-calc-unattained-tail title="每条尾列都取不到上确界"}
设 $a_n=1-1/n$。求 $u_N,l_N$ 和上下极限。能否为每个 $N$ 选到 $n>N$ 使 $a_n=u_N$？

**提示**　下端看第一项，上端用任意小的正误差检验。
:::

::: solution {fold="closed"}
数列严格递增，尾列的第一项给出 $l_N=1-1/\left(N+1\right)$。每项都小于 $1$，任给 $\varepsilon>0$，选 $n>\max\left\{N,1/\varepsilon\right\}$ 就有 $a_n>1-\varepsilon$。所以 $u_N=1$，且没有一项等于它。两个端点都趋于 $1$，上下极限均为 $1$。
:::

### 尾列的宽度与收敛

::: theorem {#thm-calc-tail-criterion title="有界实数列的收敛判据"}
对有界实数列，以下条件等价。

1. 原列收敛。
2. 所有收敛子列的极限相同。
3. 上极限与下极限相等。
4. 尾列的宽度 $u_N-l_N$ 趋于零。

条件成立时，公共端点就是原列的极限。
:::

::: proof
由 @ref(prop-calc-subsequence-limit)，第一条推出第二条。由 @ref(thm-calc-extreme-limits)，两端都是子列极限，故第二条推出第三条。又 $u_N-l_N\to U-D$，所以第三、四条等价。最后，若 $D=U$，对

$$
l_N\leq a_{N+1}\leq u_N
$$ {numbered=false}

用夹逼定理，得到 $a_{N+1}\to U$。添回首项不改变极限，故第一条成立。
:::

宽度也可以直接用来检验柯西条件。若 $u_N-l_N<\varepsilon$，则下标超过 $N$ 的任意两项相距都小于 $\varepsilon$。反过来，若尾列中任意两项相距小于 $\varepsilon/2$，固定 $n>N$，则 $a_n+\varepsilon/2$ 是 $T_N$ 的上界。于是对每个 $n>N$ 有

$$
u_N-\varepsilon/2\leq a_n.
$$ {numbered=false}

左端是下界，故 $u_N-\varepsilon/2\leq l_N$，即 $u_N-l_N\leq\varepsilon/2<\varepsilon$。先把误差减半，是因为取确界时严格不等号可能丢失。

::: exercise {#ex-calc-unique-unbounded title="只有一个子列极限却发散"}
令 $a_{2k}=0$、$a_{2k-1}=k$。证明它只有一个实数子列极限，说明 @ref(thm-calc-tail-criterion) 的哪一步需要有界性。

**提示**　一个收敛子列能保留无穷多个奇数位置吗？
:::

::: solution {fold="closed"}
偶数项给出子列极限 $0$。若一个子列含无穷多个奇数位置，相应的 $k$ 无上界，该子列无界，由 @ref(prop-calc-seq-bounded) 知它不能收敛。因此每个收敛子列最终恒为零。原列却无界，必发散。

第二条推出第三条时要把两个端点都实现为实数子列极限。本题每条尾列都无上界，缺少实数上端点。
:::

### 无界数列的约定

在 @ref(tab-calc-series-tests, text="级数的根值判别法") 中，要取上极限的数列可能无界。将 $\RR$ 扩充为 $\overline{\RR}=\RR\cup\left\{-\infty,+\infty\right\}$，约定每个实数 $x$ 都满足 $-\infty<x<+\infty$。非空无上界集的上确界为 $+\infty$，非空无下界集的下确界为 $-\infty$。用 @ref(eq-calc-limsup) 中的确界式定义一般数列的上下极限。

若原列无上界，删去有限项后仍无上界，所有 $u_N$ 都等于 $+\infty$。若原列有上界，$u_N$ 都是实数，随 $N$ 单调不增。它们有下界时按单调收敛定理趋于下确界，若没有下界，就会低于任意指定的实数且此后一直低于它，即趋于 $-\infty$。取相反数就得到 $l_N$ 的相应结论。

上下极限相等且为有限值时，原列必有界，否则至少一个端点是无穷，故仍可用上面的收敛判据。若下极限为 $+\infty$，则任给实数 $M$，总有 $l_N>M$，于是 $n>N$ 时 $a_n>M$。反过来，若最终有 $a_n>M+1$，则相应的 $l_N\geq M+1$。所以 $a_n\to+\infty$ 当且仅当下极限为 $+\infty$，此时上极限也为 $+\infty$。同理可判定趋于 $-\infty$ 的情形。这两种情形均不算收敛到实数，不能用两个无穷量相减来计算宽度。

## 实数完备性的等价形式 {#sec-calc-completeness-cycle}

在实数中，我们从 @ref(ax-calc-completeness, text="上确界原理") 出发，逐步证明了上述判据。若要说不同的完备性原理等价，就要说明改换起点后，哪些结论还能使用。

::: theorem {#thm-calc-completeness-cycle title="阿基米德有序域中的完备性"}
设 $F$ 是满足 @ref(thm-calc-archimedean, text="阿基米德性质") 的有序域。以下各条中的确界、公共点和极限均要求属于 $F$，误差取 $F$ 中的正数。下列五条等价。

1. 每个非空且上有界的子集有上确界。
2. 每个单调不减且上有界的数列收敛。
3. 每个由非空有界闭区间组成的区间套都有公共点。
4. 每个有界数列都有收敛子列。
5. 每个柯西列都收敛。
:::

::: proof
**由第一条到第二条**　使用 @ref(thm-calc-mct) 的第一段证明。这里只需用上确界的定义和逼近刻画。

**由第二条到第三条**　左端点列由假设收敛，右端点列取相反数后也满足假设。设两端点的极限为 $A,B$。固定 $k$，对每个 $j\geq k$ 都有

$$
\alpha_k\leq\alpha_j\leq\beta_j\leq\beta_k.
$$ {numbered=false}

令 $j$ 趋于无穷，保序性给出 $\alpha_k\leq A\leq B\leq\beta_k$。故 $A$ 是公共点。这里无需预先知道端点集有确界。

**由第三条到第四条**　按 @ref(thm-calc-bw) 的方法逐次二分，再按严格递增的下标抽取子列。第三条给出公共点 $L$。若初始长度为 $d$，则

$$
\left\lvert a_{n_k}-L\right\rvert
\leq d/2^{k-1}\leq d/k.
$$ {numbered=false}

最后一步用 $2^{k-1}\geq k$。由阿基米德性质，$d/k\to0$。这就够了，不用先证明两列端点收敛。

**由第四条到第五条**　柯西列的有界性和从一个收敛子列推出全列收敛的两个引理都只用三角不等式及下标选择。中间抽取子列的一步正由第四条保证。

**由第五条回到第二条**　设 $\left(a_n\right)$ 单调不减且有上界 $b$。若它不满足柯西条件，由 @ref(eq-calc-not-cauchy) 存在固定的 $\varepsilon_0>0$。从 $r_1=1$ 开始，每次在 $r_j$ 之后取 $m>n>r_j$，使

$$
a_m-a_n\geq\varepsilon_0.
$$ {numbered=false}

这一步可交换两个下标，再用单调性去掉绝对值。令 $r_{j+1}=m$，则 $a_{r_{j+1}}\geq a_{r_j}+\varepsilon_0$。归纳得

$$
a_{r_j}\geq a_1+\left(j-1\right)\varepsilon_0.
$$ {numbered=false}

按阿基米德性质可选 $j$ 使右端超过 $b$，矛盾。因此原列是柯西列，由第五条知它收敛。

**由第二条回到第一条**　@ref(ex-calc-153) 已在同样的域假设下给出证明。二分时保留一个尚非上界的左端点和一个上界右端点。只对左端点列用第二条，再用宽度趋零证明共同极限为最小上界。这个方向没有借用第三条。
:::

在实数中，阿基米德性质由上确界原理推出。反向论证时把它列为共同前提，就可以在尚未得到上确界原理时使用整数的无界性。

可用 @ref(ch-lab-01-real-limits, text="确界与逼近实验") 的实验 7–9 核对二分抽取、步长和尾列端点。配套习题见 @ref(ex-calc-154) 至 @ref(ex-calc-161)。下一章考察 @ref(sec-calc-function-limits, text="函数极限")。在定义域内选两列点，都趋于同一点 $a$，且每一项都避开 $a$。若对应的两列函数值趋于不同的数，就能断定函数在 $a$ 处没有极限。@ref(thm-calc-heine-bridge, text="海涅定理") 将说明这里为什么要考察所有允许的趋近方式。
