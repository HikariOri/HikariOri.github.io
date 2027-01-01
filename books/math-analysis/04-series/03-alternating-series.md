---
id: ch-calc-series-signs
title: 交错级数与分部求和
---

# 交错级数与分部求和

把 $1,-1,1,-1,\ldots$ 依次乘以 $1,1/2,1/3,1/4,\ldots$，得到 @ref(exa-calc-alternating-log, text="交错调和级数")。它的和是 $\ln 2$。如果把系数换成周期重复的 $1,1,-2$，就得到

$$
1+\frac12-\frac23+\frac14+\frac15-\frac26+\cdots.
$$ {numbered=false}

这次相邻两项未必异号。每三个系数相加虽然为零，乘上不同的倒数后，每组都有剩余。这些剩余会积累到多大？

先看符号严格交替时，部分和怎样从两侧逼近极限。再把系数的部分和写进计算式，看看抵消与权重的变化怎样共同控制误差。这正是 @ref(tab-calc-series-tests, text="判别法表") 最后两行的联系[@apostol-calculus; @rudin-pma]。

## 相邻部分和夹住级数的和 {#sec-calc-alternating}

给定非负数列 $(b_n)$，称

$$
\begin{aligned}
&\sum_{n=1}^\infty(-1)^{n-1}b_n\\
&=b_1-b_2+b_3-b_4+\cdots
\end{aligned}
$$ {numbered=false}

为**交错级数**。这里允许个别项为零。称 $b_n$ 为第 $n$ 项的振幅。若首项带负号，可先将整个级数乘以 $-1$。记前 $N$ 项之和为 $S_N$，约定 $S_0=0$。

::: proposition {#prop-calc-leibniz-series title="莱布尼茨交错级数判别法（Alternating Series Test）"}
设 $b_n\ge0$，$b_{n+1}\le b_n$，且 $b_n\to0$。则交错级数收敛。记和为 $S$，余项为 $R_N=S-S_N$，则

$$
0\le(-1)^N R_N\le b_{N+1}.
$$ {#eq-calc-leibniz-error}

因而 $|R_N|\le b_{N+1}$。余项若非零，它的符号就是第一个未取项的符号。
:::

::: proof
将相邻两步放在一起看，一次向右的移动之后紧跟一次向左的移动。要看出单调性，可以每隔两步比较一次。对 $m\ge1$，

$$
\begin{aligned}
&S_{2m}-S_{2m-2}\\
&\quad=b_{2m-1}-b_{2m}\ge0,\\
&S_{2m+1}-S_{2m-1}\\
&\quad=b_{2m+1}-b_{2m}\le0.
\end{aligned}
$$ {numbered=false}

偶数下标的部分和单调不减，奇数下标的部分和单调不增。又有

$$
0=S_0\le S_{2m}\le S_{2m-1}\le S_1,
$$ {numbered=false}

其中中间的不等式来自 $S_{2m-1}-S_{2m}=b_{2m}\ge0$。由 @ref(thm-calc-mct, text="单调有界收敛定理")，两列各有有限极限。它们的差 $b_{2m}$ 趋于零，故极限相同，记为 $S$。给定任意正的误差限，奇偶两列从某个共同的组号起都在误差范围内，因此 $S_N\to S$。

偶数下标的部分和都不超过 $S$，奇数下标的部分和都不小于 $S$。当 $N$ 为偶数时，

$$
\begin{aligned}
0\le S-S_N&\le S_{N+1}-S_N\\
&=b_{N+1}.
\end{aligned}
$$ {numbered=false}

当 $N$ 为奇数时，

$$
\begin{aligned}
0\le S_N-S&\le S_N-S_{N+1}\\
&=b_{N+1}.
\end{aligned}
$$ {numbered=false}

合并这两种情形即得 @ref(eq-calc-leibniz-error)。
:::

若 $b_n$ 从第 $K$ 项起才单调不增，去掉前 $K-1$ 项即可判定收敛。估计余项时要检查的是从 $b_{N+1}$ 起的单调性。若这段严格递减，奇偶两列各自严格单调，$S$ 严格落在两个相邻部分和之间。

::: example {#exa-calc-leibniz-midpoint title="用两个部分和估计一个数"}
对交错调和级数，$S_2=1/2$，$S_3=5/6$，故 $1/2<\ln2<5/6$。再加一项得到 $S_4=7/12$，下界向右移动，原来的上界仍有效。

一般地，$S$ 落在以 $S_N,S_{N+1}$ 为端点的区间内，区间长度是 $b_{N+1}$。若用中点

$$
\begin{aligned}
C_N&=\frac{S_N+S_{N+1}}2\\
&=S_N+\frac{(-1)^N}2 b_{N+1}
\end{aligned}
$$ {#eq-calc-alternating-center}

近似 $S$，则 $|S-C_N|\le b_{N+1}/2$。例如 $C_2=2/3$，只看区间就知道误差不超过 $1/6$。中点用到了第 $N+1$ 项，只需把这一项的一半加到 $S_N$ 上。
:::

![交错调和级数相邻部分和给出的六个区间。左端点与右端点轮流向内移动，每个区间都包含自然对数 ln 2](../assets/figures/calc-alternating-bounds.svg) {#fig-calc-alternating-bounds caption="第 N 行的两端是第 N 个部分和与下一个部分和。偶数下标在左，奇数下标在右。竖虚线标出共同的极限。"}

::: exercise {#ex-calc-alternating-equality title="两端都能取等号吗"}
令 $b_1=1$，$b_{2k}=b_{2k+1}=1/(k+1)$，$k\ge1$。求级数的和，并检查 @ref(eq-calc-leibniz-error) 的两端能否取等号。

**提示**　从第二项起观察每一对相邻项。
:::

::: solution {fold="closed"}
$b_n$ 非负、单调不增且趋于零，故级数收敛。每一对 $-b_{2k}+b_{2k+1}$ 恰好抵消，所以 $S_{2k+1}=1$，从而 $S=1$。奇数下标的余项为零。偶数下标有 $S_{2k}=1-b_{2k}$，故 $R_{2k}=b_{2k}=b_{2k+1}$。即使所有 $b_n$ 都为正，两端也都能取等号。
:::

### 判断收敛以后还要检查什么

::: example {#exa-calc-alternating-p title="交错的幂次倒数"}
考察 $\sum_{n=1}^\infty(-1)^{n-1}/n^p$，$p$ 为实数。

- 若 $p\le0$，通项的绝对值不小于 $1$，级数发散。
- 若 $p>0$，$1/n^p$ 单调递减到零，故交错级数收敛。
- 取绝对值得到 @ref(exa-calc-p-series, text="第一章的幂次倒数级数")，它只在 $p>1$ 时收敛。

所以 $0<p\le1$ 时为条件收敛，$p>1$ 时为绝对收敛。莱布尼茨判别法本身并不区分这两种收敛。
:::

::: example {#exa-calc-alternating-unbalanced title="正负交替且通项趋零仍可能发散"}
令 $b_{2k-1}=1/k$，$b_{2k}=1/(2k)$。两列振幅都趋于零，但每对相加后剩下 $1/(2k)$。于是

$$
S_{2m}=\frac12\sum_{k=1}^m\frac1k
\longrightarrow+\infty.
$$ {numbered=false}

当 $k>1$ 时，下一项的振幅 $1/(k+1)$ 比 $1/(2k)$ 大。这种回升反复出现，无法从某一项起用单调性把奇偶部分和夹在一起。
:::

::: exercise {#ex-calc-alternating-eventual title="先找递减的起点"}
设 $b_n=n/2^n$。证明交错级数收敛。用前六项作近似时，误差朝哪个方向？给出误差上界，并判断是否绝对收敛。

**提示**　检查 $b_{n+1}/b_n$，再比较 $S_6$、$S_7$ 与 $S$。
:::

::: solution {fold="closed"}
比值 $(n+1)/(2n)$ 在 $n=1$ 时等于 $1$，以后小于 $1$，且极限为 $1/2$。由 @ref(thm-calc-series-ratio, text="比值判别法")，$\sum b_n$ 收敛，所以原级数绝对收敛，且 $b_n\to0$。第七项为正，之后振幅严格递减，因此 $S_6$ 偏小，$0<S-S_6<7/128$。
:::

## 分部求和怎样保留抵消 {#sec-calc-summation-parts}

在章首的第二个级数里，若先对每一项取绝对值，系数 $1,1,-2$ 的抵消就消失了。要利用这种抵消，自然要把系数的**部分和**留下来。记

$$
A_0=0,\qquad A_n=\sum_{k=1}^n a_k.
$$ {numbered=false}

写 $a_k=A_k-A_{k-1}$，再把差分从 $A_k$ 移到另一个因子 $b_k$ 上。这与 @ref(thm-calc-ibp, text="分部积分") 把导数从一个因子移到另一个因子相对应。

::: theorem {#thm-calc-summation-parts title="分部求和公式（Abel summation）"}
给定两个实数列 $(a_k)$ 和 $(b_k)$，对每个正整数 $n$ 有

$$
\begin{aligned}
&\sum_{k=1}^n a_k b_k\\
&=A_n b_n\\
&\quad+\sum_{k=1}^{n-1} A_k(b_k-b_{k+1}).
\end{aligned}
$$ {#eq-calc-summation-parts}

这里约定空和为零。
:::

::: proof
将 $a_k$ 换成两个部分和之差，得到

$$
\begin{aligned}
&\sum_{k=1}^n a_k b_k\\
&=\sum_{k=1}^n A_k b_k\\
&\quad-\sum_{k=1}^n A_{k-1}b_k.
\end{aligned}
$$ {numbered=false}

第二个和的下标减一后为 $\sum_{j=0}^{n-1}A_j b_{j+1}$。它的首项因 $A_0=0$ 消失。第一个和的末项 $A_n b_n$ 没有配对项，余下的每个 $A_k$ 对应的系数恰为 $b_k-b_{k+1}$。
:::

::: example {#exa-calc-summation-layers title="竖着加和横着加"}
取 $(a_1,a_2,a_3,a_4)=(2,-3,2,1)$，权重依次为 $7,5,4,1$。直接相乘求和得 $14-15+8+1=8$。也可将四个权重画成一排宽度为一的柱子，按高度切成四层。

最上方厚度为 $2$ 的一层只覆盖第一根柱子，贡献为 $2A_1$。下一层厚度为 $1$，覆盖前两根柱子，贡献为 $A_2$。再往下两层的贡献依次是 $3A_3$、$A_4$。由于部分和为 $2,-1,1,2$，总贡献为

$$
2A_1+A_2+3A_3+A_4=8.
$$ {numbered=false}

这里每根柱子的单位面积都要乘以相应的 $a_k$。第二根柱子的系数为负，因此一层的贡献也可以为负。
:::

![四根柱子高度为七、五、四、一。横切后每层覆盖前若干根柱，厚度依次为二、一、三、一，分别乘以前一、二、三、四个系数的和](../assets/figures/calc-summation-layers.svg) {#fig-calc-summation-layers caption="柱高是权重，柱下方标出系数。横切时，每层厚度乘以这一层所覆盖的系数之和。最底层对应边界项。"}

::: exercise {#ex-calc-summation-boundary title="边界项能否省去"}
有人把公式的末项 $A_n b_n$ 直接换成 $A_n b_{n+1}$。取 $a_k=1$ 和 $b_k=k$ 检查这个改动，再给出含 $A_n b_{n+1}$ 的正确公式。

**提示**　将 $A_n b_n$ 拆成两项。
:::

::: solution {fold="closed"}
此时 $A_n=n$，只改边界项会使右端增加 $n[(n+1)-n]=n$。应写 $A_n b_n=A_n b_{n+1}+A_n(b_n-b_{n+1})$，把第二项并入求和号内，得到

$$
\begin{aligned}
&\sum_{k=1}^n a_k b_k\\
&=A_n b_{n+1}\\
&\quad+\sum_{k=1}^{n} A_k(b_k-b_{k+1}).
\end{aligned}
$$ {numbered=false}
:::

### 从任意起点重新计数

要应用 @ref(thm-calc-series-cauchy, text="级数的柯西准则")，需要估计从 $p$ 到 $q$ 的和。固定起点 $p$，对 $k\ge p$，把这一段的部分和记为

$$
B_k=\sum_{j=p}^k a_j=A_k-A_{p-1}.
$$ {numbered=false}

特别地，$B_{p-1}$ 按空和取零。对这段重新使用分部求和，得到

$$
\begin{aligned}
&\sum_{k=p}^q a_k b_k\\
&=B_q b_q\\
&\quad+\sum_{k=p}^{q-1} B_k(b_k-b_{k+1}).
\end{aligned}
$$ {#eq-calc-summation-block}

若改用 $A_k$，把 $B_k=A_k-A_{p-1}$ 代回上式，所有含 $-A_{p-1}$ 的项合起来是

$$
\begin{aligned}
&-A_{p-1} b_q\\
&\quad-A_{p-1}\sum_{k=p}^{q-1}(b_k-b_{k+1}),
\end{aligned}
$$ {numbered=false}

即 $-A_{p-1}b_p$。这就是不能丢掉的左端点边界项。

::: lemma {#lem-calc-dirichlet-bound title="递减权重下的有限和估计"}
设 $b_p\ge b_{p+1}\ge\cdots\ge b_q\ge0$，并且 $p\le k\le q$ 时均有 $|B_k|\le D$。则

$$
\left|\sum_{k=p}^q a_k b_k\right|
\le D b_p.
$$ {#eq-calc-dirichlet-bound}
:::

::: proof
@ref(eq-calc-summation-block) 右侧的 $b_q$ 和各个差 $b_k-b_{k+1}$ 都非负，且

$$
b_q+\sum_{k=p}^{q-1}(b_k-b_{k+1})=b_p.
$$ {numbered=false}

对右端各项取绝对值，以 $D$ 代替每个 $|B_k|$，得到所给的界。这里先把 $a_j$ 累加成 $B_k$ 才取绝对值，因而保留了系数之间的抵消。
:::

::: exercise {#ex-calc-dirichlet-double title="从头算与从中间算"}
已知 $|A_k|\le M$ 对所有 $k$ 成立。能否在任意一段都直接取 $D=M$？证明 $D=2M$ 总是可行，并举例说明常数 $2$ 不能普遍减小。

**提示**　考虑从 $-M$ 一步跳到 $M$ 的部分和。
:::

::: solution {fold="closed"}
由 $|B_k|\le|A_k|+|A_{p-1}|\le2M$ 得到这个界。取 $M>0$，令 $a_1=-M$，$a_2=2M$，其余各项为零。则 $A_1=-M$，从 $A_2$ 起恒为 $M$，而从 $p=2$ 起算，$B_2=2M$。取 $q=2$、$b_2=1$ 即知估计中的常数也不能减小。
:::

## 狄利克雷判别法 {#sec-calc-dirichlet-series}

::: theorem {#thm-calc-dirichlet-series title="狄利克雷判别法（Dirichlet test）"}
设 $A_n=\sum_{k=1}^n a_k$ 有界，实数列 $(b_n)$ 单调且趋于零。则 $\sum_{n=1}^\infty a_n b_n$ 收敛。若 $|A_n|\le M$，则其余项满足

$$
|R_N|\le2M|b_{N+1}|.
$$ {#eq-calc-dirichlet-tail}
:::

::: proof
若 $b_n$ 不增，因其极限为零，必有 $b_n\ge0$。若 $b_n$ 不减，则 $b_n\le0$，可用 $-b_n$ 代替 $b_n$，只会使各段和变号。故只需证明非负不增的情形。

对任意 $q\ge p\ge1$，由 $|A_k-A_{p-1}|\le2M$ 及 @ref(lem-calc-dirichlet-bound)，

$$
\left|\sum_{k=p}^q a_kb_k\right|\le2M b_p.
$$ {numbered=false}

给定 $\varepsilon>0$，由 $2M b_p\to0$，存在 $P$，使 $p\ge P$ 时右端小于 $\varepsilon$。这个 $P$ 与终点 $q$ 无关，故由柯西准则知级数收敛。再固定 $p=N+1$，令 $q\to\infty$，便得余项估计。
:::

若已知任意一段的系数和的绝对值都不超过 $D$，就可直接用 $D|b_{N+1}|$ 估计余项。例如 $a_k=(-1)^{k-1}$ 时，一段和只能是 $0,1,-1$，取 $D=1$ 即得莱布尼茨的误差上界。若进一步看一段内的各个 $B_k$，它们只取零和 $(-1)^{p-1}$。由 @ref(eq-calc-summation-block) 的非负权重，还能读出非零余项的符号。

::: example {#exa-calc-period-three title="两个正项后面跟一个负项"}
回到章首，令 $a_n$ 依次重复 $1,1,-2$。从 $A_0$ 开始，部分和依次是

$$
0,1,2,0,1,2,0,\ldots
$$ {numbered=false}

因此 $|A_k-A_{p-1}|\le2$。取 $b_n=1/n$，由狄利克雷判别法知 $\sum a_n/n$ 收敛，且 $|R_N|\le2/(N+1)$。取绝对值后，每项都不小于 $1/n$，故原级数条件收敛。

若恰好加完 $m$ 个周期，则 $A_{3m}=0$。从下一项重新起算的部分和只取 $0,1,2$，所以 @ref(eq-calc-summation-block) 右端非负。令终点趋于无穷，得到更具体的结论

$$
0\le R_{3m}\le\frac2{3m+1}.
$$ {numbered=false}

这样既控制了整组的剩余，也保证了停在组内时的部分和趋于同一个极限。
:::

::: exercise {#ex-calc-periodic-shift title="同一个周期，从不同位置截断"}
上例若停在第 $3m+2$ 项，部分和偏大还是偏小？若停在第 $3m+1$ 项，能否用比 $2/(3m+2)$ 更小的误差上界？

**提示**　分别从 $A_{3m+2}=2$ 和 $A_{3m+1}=1$ 开始量位移。
:::

::: solution {fold="closed"}
停在第 $3m+2$ 项时，以后各个 $B_k=A_k-2$ 都非正，且首个 $B_{3m+3}=-2$。因为 $1/k-1/(k+1)>0$，当终点至少为 $3m+4$ 时，分部求和式中首个差分项是固定的负数，其余各项均非正。令终点趋于无穷可知余项严格为负，故部分和偏大。

停在第 $3m+1$ 项时，$B_k=A_k-1$ 只能为 $-1,0,1$。取 $D=1$，由 @ref(eq-calc-dirichlet-bound) 得 $|R_{3m+1}|\le1/(3m+2)$。
:::

### 三角函数的抵消

::: example {#exa-calc-series-sine title="正弦的部分和为什么有界"}
固定实数 $x$，考察 $\sum_{k=1}^\infty\sin(kx)/k$。若 $x$ 是 $2\pi$ 的整数倍，各项都为零。否则 $\sin(x/2)\ne0$，用积化和差公式写成

$$
\begin{aligned}
&2\sin(x/2)\sin(kx)\\
&=\cos((k-1/2)x)\\
&\quad-\cos((k+1/2)x).
\end{aligned}
$$ {numbered=false}

从 $k=p$ 加到 $q$，右端只留下第一个和最后一个余弦之差，其绝对值不超过 $2$。两边取绝对值再除以 $2|\sin(x/2)|$，记 $D_x=1/|\sin(x/2)|$，便有

$$
\left|\sum_{k=p}^q\sin(kx)\right|
\le D_x.
$$ {#eq-calc-series-sine-block}

取 $p=1$ 即知系数的部分和有界。由狄利克雷判别法，所给级数收敛。再利用上式对任意起点都有效，得到

$$
|R_N(x)|\le\frac{D_x}{N+1}.
$$ {#eq-calc-series-sine-tail}

这个界与 $x$ 有关。若 $0<\delta<\pi$，且 $\delta\le x\le2\pi-\delta$，则 $|\sin(x/2)|\ge\sin(\delta/2)$，从而 $D_x\le1/\sin(\delta/2)$。因此在这整个区间上，同一个截断下标就能保证指定精度。若让 $x$ 任意接近零，这个估计会变差。仅凭估计变差，还不能断言不存在更好的界。@ref(ex-calc-354) 将直接考察一段和。
:::

这里用余弦之差抵消中间项，与 @ref(thm-calc-sinc, text="狄利克雷积分") 中利用正弦函数的有界原函数来估计尾积分的思路相同。后续的 @ref(sec-calc-fourier, text="傅里叶级数") 还会遇到这样的振荡。

## 阿贝尔判别法 {#sec-calc-abel-series}

如果权重只趋于某个常数 $L$，可以先把常数部分分离出来。剩下的 $b_n-L$ 仍可使用狄利克雷判别法，但常数部分要求我们重新检查 $\sum a_n$ 本身。

::: theorem {#thm-calc-abel-series title="阿贝尔判别法（Abel test）"}
若实项级数 $\sum a_n$ 收敛，且实数列 $(b_n)$ 单调有界，则 $\sum a_n b_n$ 收敛。
:::

::: proof
由单调有界收敛定理，存在有限极限 $L=\lim b_n$。先写有限和，

$$
\begin{aligned}
&\sum_{k=1}^n a_k b_k\\
&=L\sum_{k=1}^n a_k\\
&\quad+\sum_{k=1}^n a_k(b_k-L).
\end{aligned}
$$ {#eq-calc-abel-split}

第一项有有限极限。又因 $\sum a_n$ 收敛，其部分和必有界，而 $b_k-L$ 单调趋于零，故由 @ref(thm-calc-dirichlet-series) 知第二项也有有限极限。两项相加即得结论。
:::

::: example {#exa-calc-abel-shift title="一个趋于一的权重"}
取 $a_n=(-1)^{n-1}/n$，$b_n=n/(n+1)$。前者构成交错调和级数，后者单调增加且以 $1$ 为上界。阿贝尔判别法给出乘积级数收敛。利用 $a_nb_n=(-1)^{n-1}/(n+1)$，还可以求出和。若原级数的部分和为 $H_n^*$，则

$$
\begin{aligned}
\sum_{k=1}^n a_k b_k&=1-H_{n+1}^*\\
&\longrightarrow1-\ln2.
\end{aligned}
$$ {numbered=false}

若只知 $a_n$ 的部分和有界，取 $a_n=(-1)^{n-1}$、$b_n=1$，乘积的通项就不趋于零。常数部分不能仅靠部分和有界来处理。
:::

::: exercise {#ex-calc-abel-bounded title="权重有界就够了吗"}
令 $a_n=(-1)^{n-1}/n$。找一列正的有界权重，使 $\sum a_nb_n$ 发散。若已知 $\sum a_n$ 绝对收敛，任何有界权重是否都能使乘积级数收敛？

**提示**　只把正项的权重加倍。
:::

::: solution {fold="closed"}
取奇数下标的权重为 $2$，偶数下标的权重为 $1$。每两项之和为

$$
\frac2{2k-1}-\frac1{2k}>\frac1{2k}.
$$ {numbered=false}

偶数下标的部分和无上界，故乘积级数发散。若 $\sum |a_n|$ 收敛，且 $|b_n|\le C$，则 $|a_nb_n|\le C|a_n|$，由 @ref(thm-calc-series-comparison, text="比较判别法") 即知乘积级数绝对收敛。
:::

回看两条判据，若只知道系数的部分和有界，先检查单调权重是否趋于零。若已知系数级数收敛，单调权重可以留下一个非零极限。遇到只在尾部满足假设的情形，先去掉有限个起始项。乘积级数收敛后，仍需另作判断才能区分绝对收敛与条件收敛。

可先做 @ref(ex-calc-54) 与 @ref(ex-calc-347) 至 @ref(ex-calc-354)，再用 @ref(ch-lab-04-series, text="级数实验") 检查余项、分部求和与正弦加权和。当 $x$ 不再固定，要求对所有 $x$ 同时控制误差，就进入了 @ref(def-calc-uniform-conv, text="一致收敛") 的问题。
