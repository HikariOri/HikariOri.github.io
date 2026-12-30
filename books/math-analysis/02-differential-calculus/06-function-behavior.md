---
id: ch-calc-function-behavior
title: 函数的单调性与极值
---

# 函数的单调性与极值

一个质点在直线上运动。以经过原点的某一刻为计时零点，观察从 $t=-1/2$ 到 $t=3/2$ 的一段运动。它的位置和速度分别为

$$
\begin{aligned}
s\left(t\right)&=t^3\left(4-3t\right),\\
v\left(t\right)&=12t^2\left(1-t\right).
\end{aligned}
$$ {#eq-calc-two-stops}

质点在 $t=0$ 和 $t=1$ 两次静止。它在哪一刻折返？在这段时间里，什么时候走到了最右边，什么时候走到了最左边？

在零的左右两侧附近，速度都为正。在 $1$ 的左侧附近速度为正，右侧为负。要由这些符号判断一整段时间里的运动方向，需要把每一时刻的速度和任意两个时刻的位置联系起来。

## 从导数的符号判断单调性 {#sec-calc-function-behavior}

### 任取两点比较函数值

::: definition {#def-calc-function-monotone title="函数的单调性（monotonicity）"}
设 $f$ 定义在区间 $I$ 上。对任意 $u,v\in I$，只要 $u<v$ 就有

$$
f\left(u\right)\leq f\left(v\right),
$$ {numbered=false}

则称 $f$ 在 $I$ 上**单调不减**。若总有 $f\left(u\right)<f\left(v\right)$，则称它**严格递增**。反向比较函数值，分别得到**单调不增**和**严格递减**。
:::

有些书用「单调递增」表示允许取等号的情形。沿用第一篇数列的约定，本章用「不减」明确表示允许相等。

::: theorem {#thm-calc-monotone-derivative title="导数符号与单调性"}
设区间 $I$ 至少含有两点，$f$ 在 $I$ 上连续，在它的内部可导。

1. $f$ 在 $I$ 上单调不减，当且仅当在每个内点都有 $f'\geq0$。
2. $f$ 在 $I$ 上单调不增，当且仅当在每个内点都有 $f'\leq0$。
3. 若在每个内点都有 $f'>0$，则 $f$ 在 $I$ 上严格递增。若在每个内点都有 $f'<0$，则 $f$ 在 $I$ 上严格递减。
:::

::: proof
任取 $u,v\in I$ 且 $u<v$。整个 $\left[u,v\right]$ 都包含在 $I$ 中。由 @ref(thm-calc-mvt, text="拉格朗日中值定理")，存在 $u<c<v$，使

$$
\frac{f\left(v\right)-f\left(u\right)}{v-u}
=f'\left(c\right).
$$ {#eq-calc-monotone-increment}

由于 $v-u>0$，分子与右边同号。若内部处处有 $f'\geq0$，则 $f\left(v\right)\geq f\left(u\right)$。若内部处处有 $f'>0$，则 $f\left(v\right)>f\left(u\right)$。这也说明了为什么比较时可以取到属于 $I$ 的端点，求导却只用到内点。

反过来，设 $f$ 单调不减，$x$ 是任一内点。取充分小的非零 $h$，使 $x+h\in I$。当 $h>0$ 时增量非负，当 $h<0$ 时增量非正，故两侧都有

$$
\frac{f\left(x+h\right)-f\left(x\right)}h\geq0.
$$ {numbered=false}

令 $h\to0$，由可导性得 $f'\left(x\right)\geq0$。将已经证明的结论用于 $-f$，即得不增与严格递减的相应结论。
:::

若 $f$ 严格递增，上述差商都为正，取极限后却可能等于零。例如 $f\left(x\right)=x^3$ 在实线上严格递增，在零处的差商 $h^2$ 就趋于零。

::: exercise {#ex-calc-monotone-gap title="导数为负的两段能否合并"}
设 $f\left(x\right)=1/x$。在每个有定义的点，导数都为负。若任取定义域中的两点 $u<v$，是否总有 $f\left(u\right)>f\left(v\right)$？

**提示**　选取符号相反的两个数，检查中值定理所需的闭区间。
:::

::: solution {fold="closed"}
取 $u=-1$、$v=1$，则 $f\left(u\right)=-1<1=f\left(v\right)$。区间 $\left[-1,1\right]$ 含有零，函数在零处没有定义，无法在这一区间上应用中值定理。由 $f'\left(x\right)=-1/x^2<0$ 可知，函数在两个区间 $\left(-\infty,0\right)$ 和 $\left(0,+\infty\right)$ 上各自严格递减。
:::

### 零导数能出现在哪里

若 $f'\geq0$，两个不同的点何时会有相同的函数值？设 $u<v$ 且 $f\left(u\right)=f\left(v\right)$。由单调不减性，凡 $u<t<v$ 都有

$$
f\left(u\right)\leq f\left(t\right)\leq f\left(v\right).
$$ {numbered=false}

首尾相等，中间的值只能与它们相等。图像上就有了一整段水平线。

::: proposition {#prop-calc-strict-monotone title="严格递增的充要条件"}
在 @ref(thm-calc-monotone-derivative) 的连续与可导假设下，$f$ 在 $I$ 上严格递增，当且仅当以下两条同时成立。

1. 所有内点处 $f'\geq0$。
2. 每当 $u,v\in I$ 且 $u<v$，都能在 $\left(u,v\right)$ 内找到一点 $t$ 使 $f'\left(t\right)>0$。
:::

::: proof
若严格递增，第一条已证。再对任意 $u<v$ 用 @ref(eq-calc-monotone-increment)，左边为正，取 $t=c$ 就得到第二条。

反之，第一条保证函数单调不减。若有 $u<v$ 使两端函数值相同，由上面的比较，$f$ 在 $\left[u,v\right]$ 上为常数，于是内部导数恒为零，与第二条矛盾。
:::

因此只需排除导数在某个非空开区间上恒为零的情形。若导数非负，且只有有限多个零点，每个开区间内总能选到一个避开这些零点的点。判别严格递减时，对 $-f$ 用同一方法。

::: example {#exa-calc-two-stops title="同样静止，只有一次折返"}
对 @ref(eq-calc-two-stops) 中的位置函数，先算

$$
\begin{aligned}
s'\left(t\right)
&=3t^2\left(4-3t\right)-3t^3\\
&=12t^2\left(1-t\right).
\end{aligned}
$$ {numbered=false}

在 $\left[-1/2,1\right]$ 内部，导数非负，且只在 $0$ 处为零。由 @ref(prop-calc-strict-monotone)，位置在这整个区间上严格递增。经过 $t=0$ 时质点仍沿原方向继续运动。在 $\left[1,3/2\right]$ 内部，导数为负，故位置严格递减。折返发生在 $t=1$。

两段在 $1$ 处相接，故最右位置是 $s\left(1\right)=1$。最左位置只可能在两个端点取得。比较

$$
\begin{aligned}
s\left(-1/2\right)&=-11/16,\\
s\left(3/2\right)&=-27/16,
\end{aligned}
$$ {numbered=false}

可知质点在观察结束时到达最左位置。
:::

![位置在零时刻经过水平切线后继续上升，到时刻一才开始下降。图下方标明各段速度的符号](../assets/figures/calc-two-stops.svg) {#fig-calc-two-stops caption="两条水平切线分别经过 (0, 0) 和 (1, 1)。在下方的速度符号图中，沿时间轴读过两个零点，只有第二个零点的两侧异号。"}

::: exercise {#ex-calc-monotone-end title="端点可以随意补值吗"}
设 $f\left(x\right)=x$ 对 $0<x\leq1$ 成立，另定 $f\left(0\right)=a$。求使 $f$ 在 $\left[0,1\right]$ 上严格递增的所有 $a$。其中哪些值使函数在零处连续？

**提示**　需要比较 $a$ 和每个正的 $x$。注意 $x$ 可以任意小。
:::

::: solution {fold="closed"}
正数之间的比较已经满足要求。若 $a\leq0$，则对每个 $0<x\leq1$ 都有 $a<x$。若 $a>0$，取 $x=\min\left\{a/2,1\right\}$，就有 $0<x<a$，递增性被破坏。因此所求条件是 $a\leq0$。

右极限为零，只有 $a=0$ 使函数连续。可见端点连续保证了能把内部的导数判据用于包含端点的区间。遇到不连续的端点，还可以直接比较函数值。
:::

## 局部极值的判别 {#sec-calc-extremum-tests}

@ref(def-calc-local-extremum, text="局部极值") 只比较附近的函数值。质点在折返处的位置可能比附近各时刻都靠右，以后却仍有可能越过这里。求局部极值有两步，先列出可能的点，再判断每个点附近的变化。

### 临界点和导数变号

::: definition {#def-calc-critical-point title="驻点与临界点（critical point）"}
设 $c$ 属于 $f$ 的定义域。若 $f'\left(c\right)=0$，称 $c$ 为**驻点**。驻点和定义域内导数不存在的点统称为**临界点**。
:::

这里用通常的双侧导数。讨论区间上的极值时，将属于区间的端点单列，内部再查临界点。由 @ref(lem-calc-fermat, text="费马引理")，内点若是局部极值点，则要么不可导，要么可导且导数为零。反过来，@ref(exa-calc-two-stops) 中的 $t=0$ 就是一个没有局部极值的驻点。

::: theorem {#thm-calc-first-test title="一阶导数判别法"}
设 $f$ 在内点 $c$ 处连续，在 $c$ 的某个去心邻域内可导。以下各条的左右两侧都指充分靠近 $c$ 的两个开区间。

1. 若左侧 $f'>0$，右侧 $f'<0$，则 $c$ 是严格局部极大值点。
2. 若左侧 $f'<0$，右侧 $f'>0$，则 $c$ 是严格局部极小值点。
3. 若两侧均有 $f'>0$ 或两侧均有 $f'<0$，则 $c$ 不是局部极值点。
:::

::: proof
第一种情形下，在所给邻域内任取 $u<c<v$。由可导性知 $f$ 在去心邻域内连续，加上在 $c$ 处的连续性，便可在 $\left[u,c\right]$ 和 $\left[c,v\right]$ 上分别应用 @ref(thm-calc-monotone-derivative)。前一段严格递增，后一段严格递减，所以

$$
f\left(u\right)<f\left(c\right),\qquad
f\left(v\right)<f\left(c\right).
$$ {numbered=false}

这就给出了严格局部极大值。第二种情形对 $-f$ 用第一条。第三种情形下，若两侧导数都为正，则有

$$
f\left(u\right)<f\left(c\right)<f\left(v\right).
$$ {numbered=false}

导数都为负时两个不等号同时反向。无论哪种情况，任意靠近 $c$ 都有比 $f\left(c\right)$ 大的值和比它小的值。
:::

若将第一条的符号放宽为左侧非负、右侧非正，同样可得局部极大值，但可能取等号。例如函数在 $c$ 附近为常数时，$c$ 同时是局部极大值点与局部极小值点，两个极值都不严格。

::: example {#exa-calc-cusp-slope title="斜率跳过零的折点"}
令 $f\left(x\right)=\left\lvert x\right\rvert+x/2$。在原点左侧，$f\left(x\right)=-x/2$，导数为 $-1/2$。在右侧，$f\left(x\right)=3x/2$，导数为 $3/2$。

函数在原点连续，左右导数不同，因而原点是不可导的临界点。两侧导数由负变正，故 $0$ 是严格局部极小值点。若只解 $f'\left(x\right)=0$，一个点也找不到。
:::

实际画符号图时，先标出定义域的边界、内部不可导点和导数的全部零点。剩下的每个开区间内，若导数连续且不为零，由介值定理它不会改变符号，这时取一点就足够。导数即使不连续，也有 @ref(ex-calc-218, text="介值性")。若还没有排除其他零点，少数几个采样值就不能代表整段。

::: exercise {#ex-calc-extremum-jump title="两侧的符号都对，结论为什么变了"}
在 $x\ne0$ 时令 $f\left(x\right)=-\left\lvert x\right\rvert$，另令 $f\left(0\right)=-1$。判断原点两侧的导数符号和零处的极值类型。

**提示**　直接比较 $0<\left\lvert x\right\rvert<1$ 时的函数值和 $f\left(0\right)$。
:::

::: solution {fold="closed"}
在左侧 $f\left(x\right)=x$，导数为 $1$。在右侧 $f\left(x\right)=-x$，导数为 $-1$。但若 $0<\left\lvert x\right\rvert<1$，则

$$
f\left(x\right)=-\left\lvert x\right\rvert>-1=f\left(0\right).
$$ {numbered=false}

故在零处有严格局部极小值。两侧的函数值都趋于零，零处的取值却是 $-1$，缺少判别法所要求的连续性。
:::

### 用二阶导数判断一阶导数怎样过零

设 $f'\left(c\right)=0$。若 $f'$ 在 $c$ 处可导，它在这里的差商就是 $f'\left(c+h\right)/h$。只要这个差商趋于非零的数，就能知道 $f'\left(c+h\right)$ 在两侧各是什么符号。

::: theorem {#thm-calc-second-test title="二阶导数判别法"}
设 $f$ 在 $c$ 的一个开邻域内可导，$f'\left(c\right)=0$，并且 $f''\left(c\right)$ 存在。

- 若 $f''\left(c\right)>0$，则 $c$ 是严格局部极小值点。
- 若 $f''\left(c\right)<0$，则 $c$ 是严格局部极大值点。
:::

::: proof
设 $A=f''\left(c\right)>0$。由 @ref(def-calc-higher-derivative, text="二阶导数的定义")，

$$
\lim_{h\to0}\frac{f'\left(c+h\right)}h=A.
$$ {numbered=false}

取误差 $A/2$，存在 $\delta>0$，当 $0<\left\lvert h\right\rvert<\delta$ 时，

$$
\frac{f'\left(c+h\right)}h>\frac A2>0.
$$ {numbered=false}

故 $h<0$ 时 $f'\left(c+h\right)<0$，$h>0$ 时 $f'\left(c+h\right)>0$。由 $f$ 在 $c$ 处可导知它在该点连续。应用 @ref(thm-calc-first-test)，即得严格局部极小值。若 $f''\left(c\right)<0$，则 $-f$ 的二阶导数在 $c$ 处为正，故 $f$ 在此取得严格局部极大值。
:::

这里只用到 $f'$ 在 $c$ 处的一个极限，没有假定 $f''$ 在附近连续。若已知 $f''\left(c\right)>0$ 却未核对驻点条件，结论同样可能落空。例如 $\mathrm e^x$ 的二阶导数处处为正，而一阶导数也处处为正，函数严格递增。

::: example {#exa-calc-critical-log title="一次局部判断能说明多少"}
在 $x>0$ 上令 $F\left(x\right)=x-\ln x$。有

$$
F'\left(x\right)=\frac{x-1}x,\quad
F''\left(x\right)=\frac1{x^2}.
$$ {numbered=false}

由 $F'\left(1\right)=0$ 和 $F''\left(1\right)=1$ 知 $1$ 是严格局部极小值点。若要比较所有正数处的函数值，还需再走一步。

从一阶导数看，$F$ 在 $\left(0,1\right]$ 上严格递减，在 $\left[1,+\infty\right)$ 上严格递增。因此每个 $x>0$ 都满足 $F\left(x\right)\geq F\left(1\right)=1$，且只有 $x=1$ 取等。移项得到

$$
\ln x\leq x-1,\qquad x>0.
$$ {#eq-calc-log-support}

这也解释了 @ref(eq-calc-log-normalized, text="上一章的对数近似") 为什么总是偏大或恰好相等。将这里的自变量换成 $1+t$，可见 $\ln\left(1+t\right)\leq t$ 在整个 $t>-1$ 上都成立。
:::

::: exercise {#ex-calc-second-inconclusive title="二阶导数也为零时"}
设 $f\left(x\right)=x^4\left(1-x\right)$。计算零处的一、二阶导数，判断零处的局部极值类型。它也是全局最值点吗？

**提示**　检查 $1-x$ 在零附近的符号，再试 $x=2$。
:::

::: solution {fold="closed"}
求导得 $f'\left(x\right)=4x^3-5x^4$、$f''\left(x\right)=12x^2-20x^3$，两者在零处都等于零。若 $0<\left\lvert x\right\rvert<1$，则 $x^4>0$ 且 $1-x>0$，故 $f\left(x\right)>0=f\left(0\right)$。这是严格局部极小值。由于 $f\left(2\right)=-16$，它不是全局最小值，也不可能是全局最大值。

换成 $-f$，零处就有严格局部极大值。换成 $x^3$，零处没有极值。三者在零处的一、二阶导数完全相同。
:::

## 在整个区间上求最值 {#sec-calc-absolute-extrema}

### 为什么要把端点也列出来

若对定义域中的每个 $x$ 都有 $f\left(x\right)\leq f\left(c\right)$，则 $f\left(c\right)$ 是**全局最大值**，$c$ 是**全局最大值点**。反向比较得到全局最小值与最小值点。最大值作为一个数是唯一的，取得它的点却可以有多个。

::: proposition {#prop-calc-extrema-candidates title="闭区间上的最值候选点"}
设 $a<b$，$f$ 在 $\left[a,b\right]$ 上连续。它的最大值和最小值都能取到，且所有最值点都在以下三类点中。

1. 两个端点 $a,b$。
2. 开区间 $\left(a,b\right)$ 内的驻点。
3. 开区间 $\left(a,b\right)$ 内不可导的点。
:::

::: proof
由 @ref(thm-calc-evt, text="闭区间最值定理") 知最大值与最小值都能取到。任取一个最值点 $c$。若它不在端点，就在内部，且也必为局部极值点。若 $f$ 在 $c$ 处可导，由费马引理知 $f'\left(c\right)=0$。若不可导，便属于第三类。这就列尽了所有可能。
:::

当候选点只有有限多个时，逐一代入，比较所得的函数值，并把所有取到最大值、最小值的点分别记下。若某一整段都是驻点，可先用中值定理说明该段函数值相同，再与其他候选值比较。

::: example {#exa-calc-absolute-corners title="两个折点、一个驻点和两个端点"}
求 $f\left(x\right)=\left\lvert x^2-1\right\rvert$ 在 $\left[-2,3/2\right]$ 上的最值。

函数连续。先去掉绝对值。在 $\left\lvert x\right\rvert>1$ 时，$f\left(x\right)=x^2-1$，导数为 $2x$。在 $\left\lvert x\right\rvert<1$ 时，$f\left(x\right)=1-x^2$，导数为 $-2x$。因此内部只有一个驻点 $0$。在 $-1$ 和 $1$ 两处，左导数均为 $-2$，右导数均为 $2$，两个折点都要保留。

比较五个候选点的函数值，得

$$
\begin{aligned}
f\left(-2\right)&=3,\\
f\left(-1\right)&=f\left(1\right)=0,\\
f\left(0\right)&=1,\qquad f\left(3/2\right)=5/4.
\end{aligned}
$$ {numbered=false}

最大值为 $3$，只在左端点取得。最小值为 $0$，在两个折点同时取得。驻点 $0$ 的左侧附近导数为正，右侧附近为负，故在那里有严格局部极大值 $1$，但它小于两个端点的函数值。
:::

![绝对值曲线的两个折点同在横轴上，局部峰顶低于左右端点，左端点最高](../assets/figures/calc-absolute-corners.svg) {#fig-calc-absolute-corners caption="横轴上的两个折点给出相同的最小值。水平虚线经过中间的驻点，越过这条线的两段曲线说明局部极大值未必是全局最大值。"}

::: exercise {#ex-calc-deleted-end title="删去左端点后"}
把 @ref(exa-calc-absolute-corners) 的区间改成 $\left(-2,3/2\right]$。最小值、最大值和上确界各有什么变化？

**提示**　找一列仍在区间内且趋于 $-2$ 的点。
:::

::: solution {fold="closed"}
两个折点仍在区间内，所以最小值仍为 $0$。原最大值 $3$ 只在被删去的点取得，现在处处有 $f\left(x\right)<3$。取 $x_n=-2+1/n$，则 $x_n$ 属于新区间，且由原函数在 $-2$ 处连续，

$$
f\left(x_n\right)\to f\left(-2\right)=3.
$$ {numbered=false}

任何小于 $3$ 的数都会被某个 $f\left(x_n\right)$ 超过。因此上确界仍是 $3$，却没有最大值。
:::

### 先确定允许取值的范围

::: example {#exa-calc-closest-point title="垂足在线段外时"}
点 $P=\left(2,0\right)$ 到直线 $y=x$ 上的点 $Q=\left(x,x\right)$ 有多远？若 $Q$ 只能在线段 $0\leq x\leq b$ 上移动，其中 $b>0$，哪个位置最近？

距离非负，平方在非负半轴上严格递增，所以可直接比较距离的平方

$$
\begin{aligned}
D\left(x\right)&=\left(x-2\right)^2+x^2\\
&=2\left(x-1\right)^2+2.
\end{aligned}
$$ {numbered=false}

导数为 $4\left(x-1\right)$。若 $b\geq1$，最小值在 $x=1$ 取得，最近点为 $\left(1,1\right)$，距离为 $\sqrt2$。这正是垂足，因为向量 $\left(1,-1\right)$ 与直线方向 $\left(1,1\right)$ 的内积为零。

若 $0<b<1$，唯一的导数零点在线段外。此时 $D$ 在允许区间上严格递减，最近点为右端点 $\left(b,b\right)$，距离为 $\sqrt{2\left(b-1\right)^2+2}$。配方也能看出，在线段上只需选一个最接近 $1$ 的 $x$。
:::

::: exercise {#ex-calc-farthest-point title="最远点何时有两个"}
在上例的同一条线段上，哪些点离 $P$ 最远？对所有 $b>0$ 分类讨论。

**提示**　利用单调性把比较范围缩到两端，计算 $D\left(b\right)-D\left(0\right)$。
:::

::: solution {fold="closed"}
若 $b\leq1$，距离平方在全段严格递减。若 $b>1$，它先严格递减再严格递增。两种情况下最大值都只能在端点取得。由

$$
D\left(b\right)-D\left(0\right)=2b\left(b-2\right)
$$ {numbered=false}

可知，$0<b<2$ 时只有 $\left(0,0\right)$ 最远，$b>2$ 时只有 $\left(b,b\right)$ 最远。$b=2$ 时两端同为最远点，距离都等于 $2$。
:::

在 @ref(ex-calc-29, text="纸盒容积问题") 中，两个端点都对应退化的盒子。可以把体积公式延拓到闭区间求最值，最后必须回到原来的可行范围，检查最优位置是否允许。更一般的局部最优和全局最优问题见 @ref(math-optimization::ex-opt-2, text="《最优化》的局部最优与全局最优习题")。

复习时先做 @ref(ex-calc-21)、@ref(ex-calc-25)、@ref(ex-calc-29)、@ref(ex-calc-30)，再做 @ref(ex-calc-227) 至 @ref(ex-calc-234)。@ref(ch-lab-01-mathematical-analysis, text="导数与微分实验") 第 16–18 组可用来核对两次静止、并列最值和裁剪尺寸。

本章用 $f'$ 的符号判断 $f$ 的增减。把同样的方法用于 $f'$，就能由 $f''$ 的符号判断切线斜率怎样变化。下一章研究这种变化与 @ref(sec-calc-convexity, text="曲线弯曲方向") 的关系。
