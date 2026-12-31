---
id: ch-calc-riemann
title: 黎曼和与黎曼可积性
---

# 黎曼和与黎曼可积性

上一章的 @ref(exa-calc-cart-position, text="小车") 在前三秒的速度为 $v(t)=2t-2$，位移为 $3$ 米。现在只看速度记录，每秒读一次数，用这个读数乘以一秒，估计该秒内的位移。

每秒开始时读数，三项之和是 $-2+0+2=0$。每秒结束时读数，得到 $0+2+4=6$。若在每秒正中读数，恰得 $-1+1+3=3$。为什么三种做法相差这么大？把记录间隔缩短，能保证任意读法都接近同一个答案吗？

## 从黎曼和到定积分 {#sec-calc-riemann}

### 允许长短不同的时间段

设 $a<b$。在 $[a,b]$ 中插入有限个分点，按从小到大的顺序排成

$$
P\colon a=x_0<x_1<\cdots<x_n=b.
$$ {numbered=false}

称 $P$ 为一个**划分**。记第 $i$ 段为 $J_i=[x_{i-1},x_i]$，宽度为 $\Delta x_i=x_i-x_{i-1}$。取最长一段的宽度作为划分的**细度**（mesh），记为

$$
\lVert P\rVert=\max_{1\le i\le n}\Delta x_i.
$$ {numbered=false}

我们希望每段都短。段数再多，若把新增的分点都放在前半程，后半程的速度仍然只读了一次。细度能检出这种遗漏。

::: definition {#def-calc-riemann-integral title="黎曼和与黎曼定积分"}
设实函数 $f$ 在 $[a,b]$ 上有界。在每个 $J_i$ 中任取一个采样点 $\xi_i$，允许取端点。用 $\xi$ 表示这一组选择，称

$$
S(f,P,\xi)=\sum_{i=1}^n f(\xi_i)\Delta x_i
$$ {#eq-calc-tagged-sum}

为相应的**黎曼和**（Riemann sum）。若有实数 $I$，使得对每个 $\varepsilon>0$，都能找到 $\delta>0$，对每个满足 $\lVert P\rVert<\delta$ 的划分和每组采样点均有

$$
|S(f,P,\xi)-I|<\varepsilon,
$$ {numbered=false}

就称 $f$ 在 $[a,b]$ 上**黎曼可积**，记作 $f\in\mathcal R([a,b])$。称 $I$ 为 $f$ 在该区间上的**定积分**，写作

$$
\begin{aligned}
&\int_a^b f(x)\dif x=I,\\
&I=\lim_{\lVert P\rVert\to0} S(f,P,\xi).
\end{aligned}
$$ {#eq-calc-riemann-sum}
:::

每一项是宽为 $\Delta x_i$ 的矩形的带符号面积，横轴下方的部分算负。若 $f$ 是速度，各项的单位是长度。计算路程时要对速率 $|f|$ 作和。

定义里的 $\delta$ 在看到划分和采样点以前就得选好。这样的 $I$ 至多有一个。若 $I$ 和 $I'$ 都满足定义，取两个细度限制中较小的一个，把区间等分到符合这个限制。任取一组采样点，同一个和与两个数的距离都小于 $\varepsilon$，所以 $|I-I'|<2\varepsilon$。由 $\varepsilon$ 的任意性知 $I=I'$。

::: example {#exa-calc-riemann-cart title="用中点读数校准任意读数"}
在任一小段 $[u,w]$ 上，中点读数乘以时长恰为

$$
\begin{aligned}
&(u+w-2)(w-u)\\
&\quad=(w^2-2w)-(u^2-2u).
\end{aligned}
$$ {numbered=false}

在 $[0,3]$ 上逐段相加，中间分点的两项相消，所以无论怎样划分，中点和都是 $3$。这里用到的是速度关于时间为一次函数，不能由此断言任意速度的中点和都恰好等于位移。

若改在任意时刻 $\xi_i$ 读数，它与本段中点的距离至多为段长的一半。速度变化率是 $2$，读数之差至多为段长 $\Delta t_i$。简记 $S=S(v,P,\xi)$，则

$$
\begin{aligned}
|S-3|
&\le\sum_i(\Delta t_i)^2\\
&\le\lVert P\rVert\sum_i\Delta t_i\\
&=3\lVert P\rVert.
\end{aligned}
$$ {#eq-calc-cart-mesh}

选 $\delta=\varepsilon/3$ 即满足定义。全程误差的估计只用到了最长的一段和总时长。
:::

::: exercise {#ex-calc-riemann-long title="只加密前半程"}
把 $[0,1]$ 的前半段等分成 $n$ 段，后半段整段保留。对 $f(x)=x$，前半段的采样方式固定，仅将后半段的采样点从左端换到右端。和改变多少？这能否证明 $f$ 不可积？

**提示**　比较两个和的最后一项，再求细度。
:::

::: solution {fold="closed"}
差为 $(1-1/2)\cdot(1/2)=1/4$，与 $n$ 无关。但是所有划分的细度都等于 $1/2$，它们不满足细度趋于零的要求。这个差不能否定可积性。
:::

### 一列和能告诉我们什么

若已知可积，任取一列细度趋于零的划分，每次任意取样，所得的和都趋于积分值。因为定义给定 $\delta$ 后，从某项起每个划分都合格。反过来，若给定的 $I$ 不满足定义，就有某个固定的 $\varepsilon_0>0$，对每个正整数 $k$，都能取到细度小于 $1/k$ 的划分及一组采样点，使和与 $I$ 的距离至少为 $\varepsilon_0$。这说明用数列检验时必须涵盖所有这样的选择。

::: example {#exa-calc-riemann-dirichlet title="每次取右端点都得到同一个数"}
在 $[0,1]$ 上，令狄利克雷函数 $D$ 在有理点取 $1$，在无理点取 $0$。等分成 $n$ 段，右端点都是有理数，和恒为 $1$。但在第 $i$ 段取

$$
\xi_i=\frac{i-1+\sqrt{2}/2}{n},
$$ {numbered=false}

每个采样点都在段内且是无理数，和恒为 $0$。两列划分的细度都是 $1/n$，因而不存在符合定义的 $I$。
:::

要证明可积，能不能用有限个量同时控制一个划分上的所有取样？在每段中把函数的上下界找出来，就能给和圈定一个范围。

## 用上下和量出取样的影响 {#sec-calc-darboux}

::: definition {#def-calc-darboux title="达布上下和与振幅"}
对有界函数 $f$ 和划分 $P$，记

$$
m_i=\inf_{J_i} f,\qquad M_i=\sup_{J_i} f.
$$ {numbered=false}

称 $\omega_i=M_i-m_i$ 为 $f$ 在 $J_i$ 上的**振幅**。以两种高度分别作和，得到**达布下和**与**达布上和**（Darboux sums）

$$
\begin{aligned}
L(f,P)&=\sum_i m_i\Delta x_i,\\
U(f,P)&=\sum_i M_i\Delta x_i.
\end{aligned}
$$ {numbered=false}

固定 $f$ 时简记为 $L(P),U(P)$。两者之差记为

$$
\begin{aligned}
W(P)&=U(P)-L(P)\\
&=\sum_i\omega_i\Delta x_i.
\end{aligned}
$$ {#eq-calc-darboux-gap}
:::

逐项比较就有 $L(P)\le S(f,P,\xi)\le U(P)$。每段的振幅还要乘以宽度才计入 $W(P)$。很短的几段即使振幅大，也可能对总和影响很小。

::: example {#exa-calc-darboux-square title="四个矩形能把面积夹多紧"}
将 $[0,1]$ 四等分，$f(x)=x^2$ 递增，故左右端点分别给出下和与上和。各高度以 $1/16$ 为单位，宽度都是 $1/4$，于是

$$
\begin{aligned}
L(P)&=\frac{0+1+4+9}{64}=\frac7{32},\\
U(P)&=\frac{1+4+9+16}{64}=\frac{15}{32}.
\end{aligned}
$$ {numbered=false}

上和多出的面积为 $1/4$。最后一段与第一段一样宽，对差的贡献却是第一段的七倍。
:::

![抛物线下的四个下矩形和各段从下界到上界的色带，色带由左到右逐渐变高](../assets/figures/calc-riemann-bands.svg) {#fig-calc-riemann-bands caption="每段内，抛物线从色带的左下角升到右上角。四块色带的面积之和就是上和与下和之差。"}

::: exercise {#ex-calc-riemann-split title="只许再加一个分点"}
在图中第一段或最后一段的中点插入一个分点，分别能使 $W$ 减少多少？

**提示**　单调函数在两半段上的振幅之和等于原振幅。
:::

::: solution {fold="closed"}
若原振幅为 $\omega$，原贡献为 $\omega/4$。两半段的宽度都是 $1/8$，合计贡献为 $\omega/8$，减少 $\omega/8$。两段的振幅分别为 $1/16$ 与 $7/16$，故第一种选择减少 $1/128$，第二种减少 $7/128$。
:::

### 上下和是否都能取到

在 $[0,1)$ 上令 $f(x)=x$，另令 $f(1)=0$。只分一段时，上和为 $1$，却没有一个采样点给出这个和。我们需要的是可以任意接近上界。

::: proposition {#prop-calc-darboux-extrema title="固定划分时黎曼和的确界"}
固定 $P$，让各段独立取样。所有黎曼和的下确界为 $L(P)$，上确界为 $U(P)$。
:::

::: proof
记 $\ell=b-a$。任给 $\eta>0$，由 @ref(thm-calc-sup-approx, text="确界的逼近刻画")，在每段取 $\xi_i$ 使 $M_i-f(\xi_i)<\eta/\ell$。于是

$$
\begin{aligned}
0&\le U(P)-S(f,P,\xi)\\
&<(\eta/\ell)\sum_i\Delta x_i=\eta.
\end{aligned}
$$ {numbered=false}

结合 $U(P)$ 是上界即得上确界结论。另选一组点使 $f(\xi_i)-m_i<\eta/\ell$，同样得到下确界结论。
:::

### 加入分点能保证什么

若划分 $R$ 包含 $P$ 的全部分点，称 $R$ 是 $P$ 的**加细**。把某段切为两段，每一小段的下确界都不小于原下确界，两段的宽度之和仍是原宽度，所以下和不会减小。同理上和不会增大。重复有限次得到

$$
\begin{aligned}
L(P)&\le L(R),\\
U(P)&\ge U(R).
\end{aligned}
$$ {#eq-calc-darboux-refine}

任取两个划分 $P,Q$，把分点合在一起、去重排序，得到公共加细 $R=P\cup Q$。因 $L(P)\le L(R)$、$L(R)\le U(R)$ 且 $U(R)\le U(Q)$，总有 $L(P)\le U(Q)$，即使两组分点互不包含也成立。

由 @ref(ax-calc-completeness, text="上确界原理")，所有下和有上确界，所有上和有下确界。称这两个数为下积分和上积分。每个上和都是全部下和的上界，因此下和的上确界又是全体上和的下界。于是

$$
\underline I=\sup_P L(P)
\le\inf_Q U(Q)=\overline I.
$$ {numbered=false}

::: exercise {#ex-calc-riemann-finer title="细度更小，上和一定更小吗"}
对 $[0,1]$ 上的 $f(x)=x$，比较分点为 $0,1/2,1$ 的划分 $P$ 和分点为 $0,2/5,4/5,1$ 的划分 $Q$。算出上和后，说明能否直接用 @ref(eq-calc-darboux-refine)。

**提示**　检查 $1/2$ 是否保留。若想检验标题中的猜想，再试取仅在 $1/2$ 处跳跃的函数。
:::

::: solution {fold="closed"}
$U(P)=3/4$，$U(Q)=(4+8+5)/25=17/25$。虽然后者更小，但 $Q$ 不含 $1/2$，不能直接用加细结论。

改取 $x\le1/2$ 时为 $0$、$x>1/2$ 时为 $1$ 的函数。此时 $U(P)=1/2$，而 $Q$ 的后两段上确界都为 $1$，故 $U(Q)=3/5$。细度虽从 $1/2$ 降到 $2/5$，上和却增大了。
:::

## 达布判据 {#sec-calc-riemann-criterion}

::: theorem {#thm-calc-darboux title="黎曼可积的达布判据"}
设 $f$ 在 $[a,b]$ 上有界。下列条件等价。

1. $f$ 黎曼可积。
2. 对每个 $\varepsilon>0$，存在一个划分 $P$ 使 $W(P)<\varepsilon$。
3. 下积分等于上积分。

条件成立时，两个积分的公共值就是黎曼积分 $I$。对任意划分与任意取样都有

$$
|S(f,P,\xi)-I|\le W(P).
$$ {#eq-calc-darboux-error}
:::

第二条只要求为每个精度找出一个合适的划分，第一条却要求所有足够细的划分都有效。连接这两条的关键在于，一组固定的旧分点只能切开有限多个新小段。

::: proof
**由第一条得第二条。** 对误差 $\varepsilon/3$ 取定义中的 $\delta$，取一个细度小于 $\delta$ 的等分划分 $P$。其所有黎曼和都落在以 $I$ 为中心、半径为 $\varepsilon/3$ 的区间中。由 @ref(prop-calc-darboux-extrema)，取确界后有

$$
\begin{aligned}
L(P)&\ge I-\varepsilon/3,\\
U(P)&\le I+\varepsilon/3.
\end{aligned}
$$ {numbered=false}

故 $W(P)\le 2\varepsilon/3<\varepsilon$。这里取确界后只保留弱不等号。

**第二条与第三条等价。** 对每个 $P$，

$$
L(P)\le\underline I\le\overline I\le U(P).
$$ {numbered=false}

若外侧的差能任意小，内侧的差只能为零。反过来，设两积分同为 $I$。取划分 $P_1$ 使 $L(P_1)>I-\varepsilon/2$，另取 $P_2$ 使 $U(P_2)<I+\varepsilon/2$。由加细的单调性，公共加细同时满足这两个不等式，故上下和之差小于 $\varepsilon$。

**由第二、三条回到第一条。** 固定一个满足 $W(P)<\varepsilon/2$ 的划分，记它有 $k$ 个内分点。任给另一个划分 $Q$，考虑 $R=P\cup Q$。由加细的单调性，$W(R)\le W(P)$。

从 $Q$ 变到 $R$ 时，只有内部含有旧分点的段才被切开。至多有 $k$ 个这样的段，每段宽度不超过 $\lVert Q\rVert$。取 $B>0$ 使 $|f|\le B$。被切开的各段原振幅至多为 $2B$，分割后的贡献非负，其余各段的贡献不变。记 $h=\lVert Q\rVert$，于是

$$
\begin{aligned}
W(Q)&\le W(R)+2Bkh\\
&\le W(P)+2Bkh.
\end{aligned}
$$ {#eq-calc-crossing-bound}

若 $k>0$，只要 $\lVert Q\rVert<\varepsilon/(4Bk)$ 就有 $W(Q)<\varepsilon$。若 $k=0$，后一项恒为零，任取 $\delta>0$ 即可。由于 $I$ 和任意 $S(f,Q,\xi)$ 都在 $[L(Q),U(Q)]$ 内，二者的距离至多为 $W(Q)$，这同时给出了误差界和黎曼和的极限。由极限唯一性，公共值即所求积分。
:::

![上排旧划分有两个内分点，中排八等分的第三和第六小段各含一个旧分点，下排为合并后的公共加细](../assets/figures/calc-riemann-crossings.svg) {#fig-calc-riemann-crossings caption="沿虚线把 P 的分点插入 Q。只有两段需要重新估计。若某个旧分点恰落在新分点上，它不会再切开任何一段。"}

::: example {#exa-calc-riemann-crossings title="把图中的误差界算得更细"}
图中 $P$ 的内分点是 $0.3,0.7$，$Q$ 是八等分。两段合计宽度 $1/4$。若已知 $0\le f\le1$，振幅至多为 $1$，所以 $W(Q)\le W(P)+1/4$。这里用函数值实际所在区间的长度代替了 $2B$。若改成十等分，两处分点都保留，直接有 $W(Q)\le W(P)$。
:::

::: exercise {#ex-calc-riemann-criterion title="找到一列好划分是否够用"}
若有一列划分 $P_n$ 使 $W(P_n)\to0$，但不知道其细度是否趋于零，能否断定可积？若只知每个 $P_n$ 上选定的一组黎曼和收敛呢？

**提示**　逐字比较达布判据的第二条与黎曼和的定义。
:::

::: solution {fold="closed"}
第一问可以。对任意 $\varepsilon>0$，取足够大的 $n$ 就有 $W(P_n)<\varepsilon$。例如常数函数始终只取一段也满足要求。第二问不可以。@ref(exa-calc-riemann-dirichlet) 中即使细度趋于零，取右端点也无法检出另一组采样点给出的不同极限。
:::

## 哪些函数可积 {#sec-calc-riemann-classes}

### 连续函数与单调函数

::: theorem {#thm-calc-riemann-classes title="闭区间上的两类可积函数"}
实函数 $f$ 在 $[a,b]$ 上连续，或在其上单调，都足以保证黎曼可积。
:::

::: proof
**连续情形。** 由 @ref(thm-calc-evt, text="最值定理")，$f$ 有界且在每个闭子区间上都能取到最大值与最小值。给定 $\varepsilon>0$，由 @ref(thm-calc-heine-cantor, text="海涅–康托尔定理")，可取同一个 $\delta>0$，使距离小于 $\delta$ 的任意两点的函数值之差的绝对值小于 $\varepsilon/(b-a)$。当细度小于 $\delta$ 时，将此结论用在每段的两个最值点上，得

$$
W(P)<\frac{\varepsilon}{b-a}\sum_i\Delta x_i
=\varepsilon.
$$ {numbered=false}

**单调情形。** 单调函数受两个端点值约束，因而有界。若 $f$ 单调不减，每段振幅为 $f(x_i)-f(x_{i-1})$。求和后中间值全部抵消。记 $h=\lVert P\rVert$，则

$$
\begin{aligned}
W(P)&\le h\sum_i\omega_i\\
&=h[f(b)-f(a)].
\end{aligned}
$$ {#eq-calc-monotone-gap}

若单调不增，把端点差改为 $f(a)-f(b)$。两种情形下等分区间并令段数增大，就能使右边任意小，由 @ref(thm-calc-darboux) 得证。
:::

连续性让每一段的振幅都小。单调函数可能在一点跳跃，含跳跃的段再短，振幅也未必小。此时起作用的是各段振幅之和固定。

::: example {#exa-calc-riemann-step title="读数突变的时刻"}
在 $[0,1]$ 上，开关在时刻 $c\in(0,1)$ 接通。令 $H(x)$ 在 $x<c$ 时取 $0$，在 $x\ge c$ 时取 $1$。它单调不减，因而可积。取分点 $0,c-h,c,1$，其中 $0<h<c$。只有 $[c-h,c]$ 上的振幅为 $1$。于是

$$
1-c\le\int_0^1 H(x)\dif x\le1-c+h.
$$ {numbered=false}

令 $h$ 趋于零，积分为 $1-c$。虽然 $c$ 是分点，左边那段仍包含 $c$，不能直接说每段都是常值。
:::

::: exercise {#ex-calc-riemann-lipschitz title="采样多密才够"}
设 $|f(x)-f(y)|\le K|x-y|$，其中 $K>0$。证明在 $[a,b]$ 上每种取样的积分误差都不超过 $K(b-a)\lVert P\rVert$。将它用于章首小车，比较 @ref(eq-calc-cart-mesh)。

**提示**　先对每段的两个最值点应用假设。
:::

::: solution {fold="closed"}
给定条件保证连续，从而可积。每段有 $\omega_i\le K\Delta x_i$，所以 $W(P)\le K\sum_i(\Delta x_i)^2$。用细度替换每项中的一个宽度，再利用 @ref(eq-calc-darboux-error) 即得结论。小车的 $K=2$，一般估计给出 $6\lVert P\rVert$。直接与中点比较只要一半，因为中点读数在这个例子中恰能给出各段的准确位移。
:::

### 有限个间断点

::: theorem {#thm-calc-riemann-finite title="隔开有限个间断点"}
若 $f$ 在 $[a,b]$ 上有界，且至多有有限个间断点，则 $f$ 黎曼可积。
:::

::: proof
没有间断点时结论已证。设有 $r\ge1$ 个间断点，且 $|f|\le B$，其中 $B>0$。给定 $\varepsilon>0$，在每个间断点两侧各取一小段，端点处只向区间内取。因为点数有限，可以使所得的 $r$ 个闭区间两两不交，每个长度小于 $\varepsilon/(4Br)$，且除原区间的端点外，截断处都是连续点。

把这些短区间的端点都列为分点。短区间上的振幅至多为 $2B$，故它们对上下和之差的总贡献小于 $\varepsilon/2$。剩下的各段连同截断处都是闭区间，且不含间断点。若有 $s$ 个这样的非退化区间，且 $s>0$，由连续情形可将每个再细分，使各自的上下和之差小于 $\varepsilon/(2s)$。

合并分点后，全部贡献之和小于 $\varepsilon$。由达布判据得证。
:::

::: example {#exa-calc-riemann-oscillation title="端点附近无限次振荡"}
令 $f(0)=0$，在 $0<x\le1$ 时令 $f(x)=\sin(1/x)$。无论把 $[0,h]$ 取多短，令 $1/x$ 分别取足够大的 $\pi/2+2k\pi$ 和 $3\pi/2+2k\pi$，就能得到 $1$ 和 $-1$。这一段的振幅始终为 $2$，对上下和之差的贡献却只有 $2h$。在 $[h,1]$ 上用连续性即可。

若改成 $1/x$ 并在零点补值，函数在每个 $[0,h]$ 上都无界。此时连有限的上和都写不出。涉及无界函数的 @ref(def-calc-improper-integral, text="反常积分") 还要另取极限。
:::

### 积分与原函数的关系

在 @ref(exa-calc-primitive-jump, text="上一章的跳跃例子") 中，函数在零点两侧分别为 $-1$ 和 $1$。不管在零点给什么实数值，它在 $[-1,1]$ 上都可积，却不可能在整个区间上有原函数。因此用面积累积来定义积分，能处理一些无法逐点恢复导数的函数。

反过来，处处有界也不够。狄利克雷函数在每个非退化区间上都同时取 $0$ 和 $1$，所以 $[0,1]$ 上任一划分的 $W$ 恒为 $1$。若改用测度描述哪些点的取值可以忽略，就进入 @ref(sec-mt-lebesgue-integral, text="勒贝格积分") 的范围。

## 积分怎样随函数和区间改变 {#sec-calc-riemann-laws}

### 线性、保序与绝对值

以下简写 $\int_a^b f$ 表示 $\int_a^b f(x)\dif x$。常数函数的每个黎曼和都是常数乘以区间长度，故 $\int_a^b c=c(b-a)$。

::: proposition {#prop-calc-riemann-order title="线性与保序性"}
若 $f,g$ 在 $[a,b]$ 上可积，$\alpha,\beta$ 为实数，则 $\alpha f+\beta g$ 可积，并且

$$
\begin{aligned}
&\int_a^b(\alpha f+\beta g)\\
&\quad=\alpha\int_a^b f+\beta\int_a^b g.
\end{aligned}
$$ {#eq-calc-riemann-linear}

若在整个区间上 $f\le g$，则 $\int_a^b f\le\int_a^b g$。
:::

::: proof
在同一划分上使用同一组采样点，有限和满足所述线性等式和大小关系。线性组合有界。记两函数的积分为 $I_f,I_g$，对应的和简记为 $S_f,S_g$。由三角不等式，$\alpha S_f+\beta S_g$ 与 $\alpha I_f+\beta I_g$ 的距离不超过

$$
|\alpha|\,|S_f-I_f|+|\beta|\,|S_g-I_g|.
$$ {numbered=false}

只要取两个细度限制中较小的一个，就能让两个误差同时小于 $\varepsilon/(1+|\alpha|+|\beta|)$，故上式小于 $\varepsilon$。保序性则由 $S_f\le S_g$ 沿等分右端点和取极限得到。
:::

绝对值有一个额外问题。要用保序性比较 $f$ 与 $|f|$，必须先知道 $|f|$ 也可积。由反三角不等式，

$$
\big||f(x)|-|f(y)|\big|\le |f(x)-f(y)|.
$$ {numbered=false}

在任一小段取遍 $x,y$，右边不超过该段上 $f$ 的振幅。左边的上确界等于 $|f|$ 的振幅，因为可分别逼近其上确界与下确界。因此 $|f|$ 的上下和之差不超过 $f$ 的，由达布判据知它可积。再对 $-|f|\le f\le |f|$ 积分，若另有 $|f|\le B$，就得

$$
\left|\int_a^b f\right|
\le\int_a^b |f|\le B(b-a).
$$ {#eq-calc-riemann-abs}

对速度而言，这正是位移的绝对值不超过路程，而路程不超过速率上界乘以时间。

::: exercise {#ex-calc-riemann-spike title="只改一个点"}
在 $[a,b]$ 上令 $p(c)=A$，其余点取零，其中 $c\in[a,b]$。由黎曼和直接证明 $\int_a^b p=0$，再说明改动可积函数的有限个点对积分有什么影响。

**提示**　若 $c$ 恰为内分点，有几段能选它作采样点？
:::

::: solution {fold="closed"}
只有包含 $c$ 的段可能贡献非零项，至多两段，故 $|S(p,P,\xi)|\le 2|A|\lVert P\rVert$。细度趋于零时右边趋于零。每改一点相当于加上一个这样的函数，其中 $A$ 为新旧值之差。有限次使用线性性，仍可积且积分值不变。
:::

### 区间可加性与方向

::: theorem {#thm-calc-riemann-add title="区间的拆分与拼接"}
设 $a<c<b$，$f$ 在 $[a,b]$ 上有界。它在整个区间上可积，当且仅当它在 $[a,c]$ 与 $[c,b]$ 上分别可积。此时

$$
\int_a^b f=\int_a^c f+\int_c^b f.
$$ {#eq-calc-riemann-add}
:::

::: proof
若整段可积，取一个上下和之差小于 $\varepsilon$ 的划分，再插入 $c$，差不会增大。新差等于两边的差之和，且两项非负，所以每边的差都小于 $\varepsilon$，两边分别可积。

若两边可积，各取一个差小于 $\varepsilon/2$ 的划分。拼接后的差小于 $\varepsilon$，整段便可积。

最后，将左右区间分别等分成 $n$ 段，取各自的右端点。拼接后细度为 $\max(c-a,b-c)/n$，趋于零。每次拼接所得的黎曼和等于两边的和相加，取极限即得公式。
:::

为了从右向左计算增量，约定

$$
\int_a^a f=0,\qquad
\int_b^a f=-\int_a^b f.
$$ {numbered=false}

这样，只要 $f$ 在包含三个端点的区间上可积，@ref(eq-calc-riemann-add) 对任意次序仍成立。例如当 $a<b<c$ 时，从 $\int_a^c f=\int_a^b f+\int_b^c f$ 移项即可。反向积分时保序不等式也要反向，估计绝对值时则用区间的实际长度。

::: example {#exa-calc-riemann-displacement title="再算一次小车的路程"}
在 $[0,1]$ 和 $[1,3]$ 上分别用 @ref(exa-calc-riemann-cart) 的中点求和法，得到速度积分分别为 $-1$ 和 $4$。相加得到位移 $3$。第一段速度非正，第二段非负，故对速率积分得到 $-(-1)+4=5$。这解释了整段位移为什么丢失了转向的信息。
:::

固定起点 $a$，让终点移动，令 $F(x)=\int_a^x f(t)\dif t$。由区间可加性，$F(x+h)-F(x)$ 恰为从 $x$ 到 $x+h$ 的积分。除以 $h$ 后得到这一小段的平均值。它什么时候趋于 $f(x)$？下一章的 @ref(thm-calc-ftc, text="微积分基本定理") 将从这里出发。

做 @ref(ex-calc-40) 和 @ref(ex-calc-267) 至 @ref(ex-calc-274)。再用 @ref(ch-lab-03-integrals, text="一元积分实验") 第 4–6 组比较取样方式、局部加细与间断点的影响。
