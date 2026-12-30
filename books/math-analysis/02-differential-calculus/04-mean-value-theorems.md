---
id: ch-calc-mean-value
title: 微分中值定理
---

# 微分中值定理

两个质点沿同一条直线运动，位置分别是 $s\left(t\right)=t^3$ 和 $r\left(t\right)=t$。它们在 $t=0$ 时从原点出发，在 $t=1$ 时同时到达位置 $1$。在这段时间内，第一个质点的平均速度为 $1$，第二个质点的速度始终为 $1$。什么时候两者的瞬时速度相等？

解 $3t^2=1$ 得到 $t=1/\sqrt3$。若只知道两个质点的起点相同、终点相同，位置随时间连续，且在途中每一时刻都有速度，能否断定途中一定有一刻速度相等？

考察两个位置之差。它在两端为零。如果中途曾经拉开距离，我们就去找两者相距最远的时刻。这样，比较速度的问题就归结为求极值时导数应当满足什么条件。

## 从局部极值到区间上的变化 {#sec-calc-mean-value}

### 费马引理与单侧差商

::: definition {#def-calc-local-extremum title="局部极值（local extremum）"}
设 $f$ 是定义在区间 $I$ 上的实函数，$c\in I$。若存在 $\delta>0$，使一切满足 $\left\lvert x-c\right\rvert<\delta$ 的 $x\in I$ 都有

$$
f\left(x\right)\leq f\left(c\right),
$$ {numbered=false}

就称 $c$ 是**局部极大值点**，$f\left(c\right)$ 是**局部极大值**。将不等号反向得到**局部极小值**的定义。若对这些 $x$ 中所有异于 $c$ 的点都成立严格不等式，就称相应的局部极值为**严格局部极值**。
:::

比较的范围由定义域和邻域共同决定。闭区间左端点只和右侧的点比较。要把两侧的信息合在一起，就需要内点。

::: lemma {#lem-calc-fermat title="费马引理（Fermat's theorem）"}
若 $c$ 是区间 $I$ 的内点，$f$ 在 $c$ 处可导，且在此处取得局部极值，则 $f'\left(c\right)=0$。
:::

::: proof
先设 $c$ 是局部极大值点。缩小定义中的 $\delta$，使 $\left(c-\delta,c+\delta\right)\subseteq I$。对 $0<\left\lvert h\right\rvert<\delta$，差商

$$
Q_c\left(h\right)
=\frac{f\left(c+h\right)-f\left(c\right)}h
$$ {numbered=false}

的分子非正。当 $h>0$ 时，差商非正。当 $h<0$ 时，除以负数要将不等号反向，差商非负。分别令 $h\to0^+$ 和 $h\to0^-$，由 @ref(def-calc-one-sided-derivative, text="单侧导数的定义") 和极限的保序性得

$$
\begin{aligned}
f'_+\left(c\right)&=\lim_{h\to0^+}Q_c\left(h\right)\leq0,\\
f'_-\left(c\right)&=\lim_{h\to0^-}Q_c\left(h\right)\geq0.
\end{aligned}
$$ {numbered=false}

可导性保证左、右导数等于同一个数。这个数既非负又非正，只能为零。若 $c$ 是局部极小值点，对 $-f$ 使用已证的结论，得 $-f'\left(c\right)=0$。
:::

证明只要求在 $c$ 这一点可导。导数为零的点称为**驻点**（stationary point）。要判断驻点是否为极值点，仍需比较附近的函数值。

::: example {#exa-calc-fermat-boundary title="分点在中间、在端点和在折点"}
用单位线段的两段作邻边，矩形面积为 $A\left(t\right)=t\left(1-t\right)$，其中 $0\leq t\leq1$。由

$$
A\left(t\right)=\frac14-\left(t-\frac12\right)^2
$$ {numbered=false}

知最大值在 $1/2$ 处取得，确有 $A'\left(1/2\right)=0$。两个端点都是最小值点，但由 @ref(eq-calc-area-increment) 得 $A'_+\left(0\right)=1$、$A'_-\left(1\right)=-1$。各自只有一侧的不等式。

若改为考察两段长度之差的绝对值 $\left\lvert 2t-1\right\rvert$，最小值出现在内点 $1/2$。此处左、右导数分别为 $-2$ 和 $2$，故不可导。
:::

::: exercise {#ex-calc-flat-extrema title="同一个导数值，三种局部性态"}
对正整数 $n\geq2$，判断 $x^n$ 与 $-x^n$ 在原点是否取得局部极值。能否单凭原点处的导数判断？

**提示**　分别看零点两侧的函数值与零的大小关系。
:::

::: solution {fold="closed"}
两函数在零处的导数都为零。若 $n$ 为偶数，则 $x\ne0$ 时 $x^n>0$，故前者在零处取得严格极小值，后者取得严格极大值。若 $n$ 为奇数，则每个零点邻域内都有正、负两种函数值，两者在零处都没有极值。导数值相同，三种情形都可能出现。
:::

### 罗尔定理怎样保证内点存在

下文凡写 $\left[a,b\right]$ 均设 $a<b$。闭区间上的连续性包括 $a$ 处右连续、$b$ 处左连续。开区间内可导对端点的导数没有要求。

::: theorem {#thm-calc-rolle title="罗尔定理（Rolle's theorem）"}
若 $f$ 在 $\left[a,b\right]$ 上连续，在 $\left(a,b\right)$ 内可导，且 $f\left(a\right)=f\left(b\right)$，则至少存在一点 $c\in\left(a,b\right)$，使 $f'\left(c\right)=0$。
:::

::: proof
由 @ref(thm-calc-evt, text="闭区间上的最值定理")，$f$ 在区间上取得最大值 $M$ 与最小值 $m$。

若 $M=m$，则 $f$ 为常函数，任一内点都符合要求。若 $M>m$，记两个端点的共同函数值为 $v$。此时 $M>v$ 或 $m<v$ 至少有一个成立。前一种情形下最大值不可能在端点取得，后一种情形下最小值不可能在端点取得。

于是总有一个内点 $c$ 取得全区间的最值，因而也取得局部极值。由内点可导和 @ref(lem-calc-fermat) 得 $f'\left(c\right)=0$。
:::

回到两个质点。令 $F=s-r$，则 $F\left(0\right)=F\left(1\right)=0$。由罗尔定理，存在 $0<c<1$ 使 $F'\left(c\right)=0$，即 $s'\left(c\right)=r'\left(c\right)$。若两者中途分开过，可在 $F$ 的最大值和最小值中选绝对值较大者。这就说明了章首为什么考虑相距最远的时刻。

::: example {#exa-calc-rolle-zeros title="三个零点之间的两条水平切线"}
考察 $F\left(x\right)=x^3-x$。它在 $-1,0,1$ 处为零。分别在 $\left[-1,0\right]$ 和 $\left[0,1\right]$ 上用罗尔定理，得到两个不同的导数零点。解 $3x^2-1=0$，正好得到 $-1/\sqrt3$ 和 $1/\sqrt3$。

一般地，若 $f$ 在区间上连续、内部可导，有 $k+1$ 个不同的零点，按从小到大排列后，相邻两点之间各有一个导数零点。这 $k$ 个开区间两两不交，故至少得到 $k$ 个不同的导数零点。反过来，限制导数零点的个数，就能限制原函数零点的个数。
:::

::: exercise {#ex-calc-rolle-hypotheses title="罗尔定理的三个假设"}
在 $\left[0,1\right]$ 上分别考察下列函数。每例缺少哪个假设？内部有导数为零的点吗？

1. $f\left(x\right)=x$。
2. $f\left(x\right)=x$（$x<1$），但 $f\left(1\right)=0$。
3. $f\left(x\right)=\left\lvert 2x-1\right\rvert$。

**提示**　先比较端点值，再检查端点处的连续性和内部的可导性。
:::

::: solution {fold="closed"}
第一例端点值不同，内部导数恒为 $1$。第二例两端都取零，但在 $1$ 处左极限为 $1$，与函数值不同，内部导数仍恒为 $1$。第三例连续且端点值相等，唯一的最低点 $1/2$ 却是折点。它的左侧导数恒为 $-2$，右侧恒为 $2$。三个例子中都找不到导数为零的内点。
:::

## 拉格朗日中值定理 {#sec-calc-lagrange-mvt}

### 怎样让辅助函数的端点值相等

若只知道一个质点的位置 $f\left(t\right)$，仍可以为它选一个同行者。让另一个质点以恒定速度从相同的起点出发，恰好同时到达同一终点。这个速度由总位移和总时间唯一确定。画在位置与时间的坐标平面上，匀速运动的图像就是连接两个端点的割线。

::: theorem {#thm-calc-mvt title="拉格朗日中值定理（mean value theorem）"}
设 $f$ 在 $\left[a,b\right]$ 上连续，在 $\left(a,b\right)$ 内可导。则至少存在一点 $c\in\left(a,b\right)$，使

$$
f'\left(c\right)=\frac{f\left(b\right)-f\left(a\right)}{b-a}.
$$ {#eq-calc-mvt}
:::

::: proof
记割线斜率为 $q$，割线上的纵坐标为 $\ell\left(x\right)$。从函数值中减去这个纵坐标，得到有符号的高度差

$$
\begin{aligned}
q&=\frac{f\left(b\right)-f\left(a\right)}{b-a},\\
\ell\left(x\right)&=f\left(a\right)+q\left(x-a\right),\\
\varphi\left(x\right)&=f\left(x\right)-\ell\left(x\right).
\end{aligned}
$$ {#eq-calc-subtract-secant}

一次函数或常函数 $\ell$ 连续且可导，故 $\varphi$ 在闭区间上连续、内部可导。由 $\ell\left(a\right)=f\left(a\right)$ 和

$$
\ell\left(b\right)=f\left(a\right)+q\left(b-a\right)=f\left(b\right)
$$ {numbered=false}

可知 $\varphi\left(a\right)=\varphi\left(b\right)=0$。由 @ref(thm-calc-rolle) 取一个内点 $c$，使

$$
0=\varphi'\left(c\right)=f'\left(c\right)-q.
$$ {numbered=false}

代回 $q$ 即得 @ref(eq-calc-mvt)。
:::

![上图为立方曲线、割线和与割线平行的切线，下图为曲线减去割线后的高度差](../assets/figures/calc-mvt-gap.svg) {#fig-calc-mvt-gap caption="两图共用横坐标。上图在 c 处曲线与割线的纵向距离最大。下图的纵坐标是带符号的高度差，在同一位置达到最小值，切线水平。"}

中值定理中的 $c$ 必须在两端之间，具体位置由函数和区间共同决定 [@rudin-pma]。@ref(fig-calc-mvt-gap) 中 $c=1/\sqrt3$，而中点的导数是 $3/4$。@ref(exa-calc-rolle-zeros) 还说明符合条件的点可以有多个。证明中没有用到 $f'$ 连续，也没有假定 $f'$ 在端点有定义。

::: example {#exa-calc-mvt-area title="二次函数为什么总能取中点"}
设 $f\left(t\right)=At^2+Bt+C$。分解平方差可得

$$
\begin{aligned}
\frac{f\left(b\right)-f\left(a\right)}{b-a}
&=A\left(a+b\right)+B\\
&=f'\left(\frac{a+b}2\right).
\end{aligned}
$$ {numbered=false}

当 $A\ne0$ 时，$f'$ 是斜率非零的一次函数，中点是唯一的解。当 $A=0$ 时，任一内点都可取。第一章的矩形面积正是 $A=-1$、$B=1$、$C=0$ 的情形。由 $t=1/4$ 向右移 $0.01$，中点处的变化率为 $1-2\times0.255=0.49$，恰好等于 @ref(eq-calc-area-increment, text="那一步的平均变化率")。
:::

::: exercise {#ex-calc-mvt-root title="端点没有有限导数"}
对 $f\left(x\right)=\sqrt x$ 在 $\left[0,b\right]$（$b>0$）上应用拉格朗日中值定理，求出所有符合条件的点。零处的右导数存在吗？

**提示**　只在 $0<x<b$ 时使用求导公式。
:::

::: solution {fold="closed"}
平方根在闭区间上连续，内部导数为 $1/\left(2\sqrt x\right)$。割线斜率为 $\sqrt b/b=1/\sqrt b$。令两者相等，得 $2\sqrt c=\sqrt b$，唯一解 $c=b/4$ 的确在内部。零处右差商为 $1/\sqrt h$，当 $h\to0^+$ 时趋于正无穷，所以没有有限右导数。这不影响定理的使用。
:::

### 从一个未知的内点得到可用的界

把 @ref(eq-calc-mvt) 改写成增量形式，得

$$
f\left(b\right)-f\left(a\right)=f'\left(c\right)\left(b-a\right).
$$ {#eq-calc-mvt-increment}

与 @ref(eq-calc-diff-expansion, text="起点处的线性近似") 相比，这里给出的是精确等式，但导数的取值位置通常未知。只要能控制整个开区间上的导数，就可以消去这个未知量。

::: proposition {#prop-calc-mvt-bounds title="由导数的界估计函数增量"}
设 $f$ 在区间 $I$ 上连续，在内部可导。若存在实数 $m,M$，使每个内点处都满足 $m\leq f'\leq M$，则对 $I$ 中任意 $u<v$ 有

$$
\begin{aligned}
m\left(v-u\right)&\leq f\left(v\right)-f\left(u\right)\\
&\leq M\left(v-u\right).
\end{aligned}
$$ {#eq-calc-increment-bounds}
:::

::: proof
因为 $I$ 是区间，$\left[u,v\right]\subseteq I$。在这个闭区间上用 @ref(eq-calc-mvt-increment)，得某个 $u<c<v$ 使

$$
f\left(v\right)-f\left(u\right)=f'\left(c\right)\left(v-u\right).
$$ {numbered=false}

将 $m\leq f'\left(c\right)\leq M$ 同乘正数 $v-u$ 即得结论。若只知道导数的一侧界，同理得到增量的相应一侧界。
:::

**误差的传递**　若 $\left\lvert f'\right\rvert\leq K$，取 $m=-K$、$M=K$，并允许交换两点，得

$$
\left\lvert f\left(v\right)-f\left(u\right)\right\rvert
\leq K\left\lvert v-u\right\rvert.
$$ {#eq-calc-mvt-lipschitz}

两点重合时等式两边均为零。这正是 @ref(def-calc-holder, text="利普希茨连续") 的估计。这里直接假定导数有界，无需导数连续。若 $K=0$，上式说明 $f$ 在整个区间上为常数。

**两函数的比较**　若 $f,g$ 都满足命题中的连续、可导条件，且内部处处有 $f'=g'$，对 $f-g$ 取 $K=0$ 就知道二者只差一个常数。以后讨论 @ref(def-calc-antiderivative, text="原函数") 时，正要用到这个结论。

::: example {#exa-calc-log-bounds title="两端的倒数怎样夹住对数增量"}
设 $0<u<v$。自然对数在正半轴上可导，故在 $\left[u,v\right]$ 上满足中值定理的假设。可取 $u<c<v$ 使

$$
\ln v-\ln u=\frac{v-u}c.
$$ {numbered=false}

因为三个数都为正，取倒数后有 $1/v<1/c<1/u$。令 $u=1$、$v=1+x$，就得到对 $x>0$ 成立的严格估计

$$
\frac{x}{1+x}<\ln\left(1+x\right)<x.
$$ {#eq-calc-mvt-log}

例如用 $0.01$ 近似 $\ln 1.01$，一定偏大，误差小于

$$
\frac1{100}-\frac1{101}=\frac1{10100}.
$$ {numbered=false}

这里严格性来自 $c$ 在内部以及倒数的严格大小关系。对数的导数已由 @ref(prop-calc-important-limits, text="重要极限") 推出，此处用它估计有限增量。
:::

::: exercise {#ex-calc-mvt-domain title="删去一个点后常数还相同吗"}
设 $f$ 在 $\RR\setminus\left\{0\right\}$ 上可导且 $f'$ 恒为零。能否断言 $f$ 是常函数？若 $f$ 能在零处连续补值呢？

**提示**　先在每个半轴内任取两点。检查跨过原点的闭区间。
:::

::: solution {fold="closed"}
同一半轴内的两点之间可以用中值定理，故 $f$ 在负半轴上恒等于某个 $A$，在正半轴上恒等于某个 $B$。取 $A=0$、$B=1$ 就得到反例。若两点分属不同半轴，它们之间的闭区间包含零，而 $f$ 在零处没有定义。

若能连续补值，左极限 $A$ 和右极限 $B$ 都等于补入的函数值，故 $A=B$，补值后在全实线上为常数。
:::

### 导数没有零点时

若区间内两点的函数值相同，罗尔定理就会在两点之间给出一个导数零点。于是，一个在区间上连续、在内部可导且导数处处非零的函数，在区间上必为单射。这可以用来证明方程的解至多有一个。要证明恰好有一个解，还须另证存在性，见 @ref(ex-calc-24)。

::: exercise {#ex-calc-mvt-residual title="用方程左端的值估计根的误差"}
已知 $r$ 是方程 $x^3+x-1=0$ 的实根。若 $u$ 是近似值，证明

$$
\left\lvert u-r\right\rvert\leq\left\lvert u^3+u-1\right\rvert.
$$ {numbered=false}

取 $u=0.68$，能保证误差小于 $0.005$ 吗？

**提示**　先处理 $u=r$。其余情形在 $u$ 与 $r$ 之间估计导数的下界。
:::

::: solution {fold="closed"}
令 $F\left(x\right)=x^3+x-1$。若 $u=r$，两边为零。否则多项式在两点间满足中值定理的条件，存在严格介于两者之间的 $c$，使

$$
\begin{aligned}
\left\lvert F\left(u\right)\right\rvert
&=\left\lvert F\left(u\right)-F\left(r\right)\right\rvert\\
&=\left(3c^2+1\right)\left\lvert u-r\right\rvert\\
&\geq\left\lvert u-r\right\rvert.
\end{aligned}
$$ {numbered=false}

代入得 $F\left(0.68\right)=-0.005568$。单凭刚求的界还不够。注意 $F\left(1/2\right)<0<F\left(1\right)$，由 @ref(thm-calc-ivt) 知区间内有根。因 $F'>0$，由罗尔定理知根唯一，故 $r>1/2$。现在 $u,r$ 都大于 $1/2$，于是 $3c^2+1>7/4$。回代得

$$
\left\lvert u-r\right\rvert<\frac47\cdot0.005568<0.005.
$$ {numbered=false}

缩小导数的估计范围就能给出所需的保证。
:::

## 柯西中值定理 {#sec-calc-cauchy-mvt}

### 两个变化量要在同一点比较

沿上一章的参数曲线运动，横坐标为 $g\left(t\right)$，纵坐标为 $f\left(t\right)$。若想比较纵向位移与横向位移，能否找到一个时刻，使两方向的速度之比恰好等于位移之比？

记两个增量为

$$
\begin{aligned}
\Delta f&=f\left(b\right)-f\left(a\right),\\
\Delta g&=g\left(b\right)-g\left(a\right).
\end{aligned}
$$ {numbered=false}

分别对两函数使用拉格朗日中值定理，只能得到

$$
\begin{aligned}
\Delta f&=f'\left(c_1\right)\left(b-a\right),\\
\Delta g&=g'\left(c_2\right)\left(b-a\right).
\end{aligned}
$$ {numbered=false}

两个点是分别选出的。为了让导数在同一点取值，须把两个函数放进**同一个**辅助函数里。

::: theorem {#thm-calc-cauchy-mvt title="柯西中值定理（Cauchy's mean value theorem）"}
设 $f,g$ 在 $\left[a,b\right]$ 上连续，在 $\left(a,b\right)$ 内可导。则存在 $c\in\left(a,b\right)$，使

$$
\Delta f\,g'\left(c\right)=\Delta g\,f'\left(c\right).
$$ {#eq-calc-cauchy-cross}

若在开区间内处处有 $g'\ne0$，则 $g\left(b\right)\ne g\left(a\right)$，且上式可写成

$$
\frac{f'\left(c\right)}{g'\left(c\right)}
=\frac{f\left(b\right)-f\left(a\right)}{g\left(b\right)-g\left(a\right)}.
$$ {#eq-calc-cauchy-mvt}
:::

::: proof
**选系数**　想对 $Ag-Bf$ 用罗尔定理，就要使它的端点增量 $A\Delta g-B\Delta f$ 为零。取 $A=\Delta f$、$B=\Delta g$，得到

$$
\psi\left(t\right)=\Delta f\,g\left(t\right)-\Delta g\,f\left(t\right).
$$ {numbered=false}

这两个系数与 $t$ 无关。因此 $\psi$ 在闭区间上连续、内部可导，且

$$
\begin{aligned}
\psi\left(b\right)&=\psi\left(a\right)\\
&=f\left(b\right)g\left(a\right)-f\left(a\right)g\left(b\right).
\end{aligned}
$$ {numbered=false}

由 @ref(thm-calc-rolle) 得某个内点 $c$ 使 $\psi'\left(c\right)=0$。将两项分别求导再移项，就得到 @ref(eq-calc-cauchy-cross)。即使两个增量都为零，这个等式仍成立，此时任一内点都可以取。

**检查两个分母**　若 $g'$ 在内部处处非零，必有 $\Delta g\ne0$。否则对 $g$ 用罗尔定理，将得到一个导数为零的内点。同时，刚才选出的 $c$ 在内部，所以 $g'\left(c\right)\ne0$。等式两边同除以 $\Delta g\,g'\left(c\right)$，得到 @ref(eq-calc-cauchy-mvt)。
:::

取 $g\left(t\right)=t$ 就还原拉格朗日中值定理。若进一步有 $\Delta f=0$，便得到罗尔定理的结论。证明时按相反的顺序推进，因为端点值相等的情形可以直接用最值定理处理。

::: example {#exa-calc-mvt-parametric title="同一段运动，三个不同的时刻"}
仍令 $0\leq t\leq1$，取 $f\left(t\right)=t^3$、$g\left(t\right)=t^2$。两个增量都是 $1$。分别看纵、横坐标对时间的变化，两个平均变化率也都是 $1$。解方程得

$$
\begin{aligned}
3c_1^2=1&\ \Rightarrow\ c_1=1/\sqrt3,\\
2c_2=1&\ \Rightarrow\ c_2=1/2.
\end{aligned}
$$ {numbered=false}

若考察 $x=t^2$、$y=t^3$ 描出的曲线，$g$ 严格递增，内部有 $g'\left(t\right)=2t>0$。由 @ref(eq-calc-parametric-first, text="参数曲线的斜率公式")，

$$
\frac{\dif y}{\dif x}=\frac{3t^2}{2t}=\frac32t.
$$ {numbered=false}

要使它等于割线斜率 $1$，必须取 $c=2/3$，此时切点为 $\left(4/9,8/27\right)$。横向速度和纵向速度都为 $4/3$。它们各自都不等于 $1$，比值却恰好是 $1$。
:::

![三个随时间变化的量先后达到一，横向速度在二分之一处，纵向速度在根号三分之一处，速度比在三分之二处](../assets/figures/calc-mvt-times.svg) {#fig-calc-mvt-times caption="三行用同一时间刻度。前两行比较速度与各自的平均速度。第三行比较同一时刻的速度比与位移比，空心点表示零时刻的比值无定义。"}

::: exercise {#ex-calc-mvt-zero-speed title="端点横坐标不同，能否直接相除"}
取 $f\left(t\right)=t^2$、$g\left(t\right)=t^3$，区间为 $\left[-1,1\right]$。求出所有满足 @ref(eq-calc-cauchy-cross) 的内点。有没有内点满足 @ref(eq-calc-cauchy-mvt)？

**提示**　先算两个增量。在确认分母非零以前保留乘积形式。
:::

::: solution {fold="closed"}
这里 $\Delta f=0$、$\Delta g=2$。乘积形式化为 $0=4c$，唯一解为 $c=0$。此处 $g'\left(0\right)=0$，导数比没有定义。

对 $c\ne0$，导数比为 $2/\left(3c\right)$，永不等于增量比 $0$。所以即使 $\Delta g\ne0$，也可能找不到满足比值形式的点。
:::

### 当区间缩向一个端点

设 $f,g$ 在 $\left[a,b\right]$ 上连续，内部可导且 $g'$ 在内部处处非零。固定 $a$，让右端点 $x$ 从右侧趋向 $a$。对每个 $a<x<b$，都有某个 $a<c_x<x$ 使

$$
\frac{f\left(x\right)-f\left(a\right)}{g\left(x\right)-g\left(a\right)}
=\frac{f'\left(c_x\right)}{g'\left(c_x\right)}.
$$ {#eq-calc-mvt-shrinking}

无须解出 $c_x$。由 $0<c_x-a<x-a$ 知，$x\to a^+$ 时，任何这样的 $c_x$ 都趋于 $a$。若导数比在 $a$ 处有右极限 $L$，给定误差后，只要 $x$ 在相应的右邻域内，$c_x$ 也在其中，所以上式左端也趋于 $L$。当 $f\left(a\right)=g\left(a\right)=0$ 时，左端就是函数比。下一章的 @ref(thm-calc-lhopital, text="洛必达法则") 将讨论怎样处理只在去心邻域内给出的函数。

计算可先做 @ref(ex-calc-23)、@ref(ex-calc-211) 和 @ref(ex-calc-215)，再用 @ref(ch-lab-01-mathematical-analysis, text="导数与微分实验") 第 10–12 组核对割线、根的误差和速度比。证明可从 @ref(ex-calc-24) 开始，用 @ref(ex-calc-212) 至 @ref(ex-calc-214) 练习选区间和估计增量，再做 @ref(ex-calc-216) 至 @ref(ex-calc-218)。
