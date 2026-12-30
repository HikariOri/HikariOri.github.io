---
id: ch-calc-integrals
title: 原函数与不定积分
---

# 原函数与不定积分

一辆小车沿直轨运动。以秒计时，以米为长度单位。已知在 $0\leq t\leq3$ 时，速度为 $v(t)=2t-2$。能否确定第三秒末小车在轨道上的位置？

由求导公式，$s(t)=t^2-2t$ 符合速度记录，$s(t)=t^2-2t+5$ 也符合。两个答案的起点相差 $5$ 米，终点也相差 $5$ 米。虽然它们对位置的回答不同，却都给出从起点到终点的位移为 $3$ 米。

还有没有一条符合记录的运动轨迹，能给出不同的位移？要排除这种可能，得找出导数给定以后函数还剩多少选择。

## 从变化率恢复函数 {#sec-calc-int1}

### 一个原函数与全体原函数

::: definition {#def-calc-antiderivative title="原函数与不定积分"}
设 $I$ 是含有至少两个点的实区间，$f$ 在 $I$ 上有定义。若 $F$ 在 $I$ 上可导，且对每个 $x\in I$ 都有

$$
F'(x)=f(x),
$$ {#eq-calc-primitive}

则称 $F$ 是 $f$ 在 $I$ 上的一个**原函数**（antiderivative）。若 $I$ 包含某个端点，在该端点取区间内一侧的导数。

当原函数存在时，$f$ 在 $I$ 上的全体原函数称为它的**不定积分**（indefinite integral），记为 $\int f(x)\dif x$。其中 $f(x)$ 是被积函数，$\dif x$ 指明对哪个变量求原函数。
:::

判断一个候选函数是否合格，先看它能否在整个指定区间上求导，再逐点比较导数与被积函数。要确定全体答案，则需要中值定理。

::: theorem {#thm-calc-primitive-family title="区间上的原函数族"}
若 $F$ 是 $f$ 在区间 $I$ 上的一个原函数，则在这个区间上

$$
\int f(x)\dif x=F(x)+C.
$$ {#eq-calc-indef-integral}

这里 $C$ 遍取实数，称为**积分常数**。
:::

::: proof
任取常数 $C$，有 $(F+C)'=F'=f$，所以右边的每个函数都合格。

反过来，设 $G$ 也是一个原函数。令 $H=G-F$，则 $H'=0$。固定 $x_0\in I$，任取 $x\in I$ 且 $x\ne x_0$。由于 $I$ 是区间，连接这两点的整段都在 $I$ 中。$H$ 在这段上连续，在其内部可导。由 @ref(thm-calc-mvt, text="拉格朗日中值定理")，有内点 $\xi$ 使

$$
\frac{H(x)-H(x_0)}{x-x_0}=H'(\xi)=0.
$$ {numbered=false}

这就证明了 $H(x)=H(x_0)$，在 $x=x_0$ 时这个结论自然也成立。因此所有 $x$ 共用同一个常数 $C=H(x_0)$，从而 $G=F+C$。
:::

从图像上看，给出每个横坐标处的切线斜率以后，整条曲线仍可以上下平移。若再指定它经过 $(x_0,y_0)$，由 $C=y_0-F(x_0)$，就只剩下一个函数

$$
G(x)=y_0+F(x)-F(x_0).
$$ {#eq-calc-primitive-initial}

这里用到的前提是已经找到一个原函数。单凭初值不能保证原函数存在。

::: example {#exa-calc-cart-position title="位置、位移和路程"}
章首小车的位置必为 $s(t)=t^2-2t+C$。若起点是 $5$ 米，则 $C=5$，第三秒末位于 $8$ 米处。即使不知道起点，仍有

$$
s(3)-s(0)=(3+C)-C=3.
$$ {numbered=false}

速度在 $t=1$ 处由负变正。前一秒小车从 $C$ 退到 $C-1$，随后两秒从 $C-1$ 前进到 $C+3$。路程为 $1+4=5$ 米，大于位移的绝对值。计算路程要在运动方向改变处把轨迹分段。
:::

![小车的两条位置曲线相差五米，在第一秒末同时达到最低点。第三秒末各比起点高三米](../assets/figures/calc-primitive-cart.svg) {#fig-calc-primitive-cart caption="比较相同时刻两条曲线的斜率，再比较每条曲线两端的高度差。固定一个起点就选定了其中一条曲线。"}

::: exercise {#ex-calc-primitive-data title="两次测量能否同时成立"}
另一辆小车也满足章首的速度记录。测得 $s(1)=7$ 和 $s(3)=10$，两次测量是否相容？若只相信第一次测量，求起点和终点。

**提示**　先算 $s(3)-s(1)$，不必先确定积分常数。
:::

::: solution {fold="closed"}
任意一条位置曲线都满足 $s(3)-s(1)=3-(-1)=4$，测量给出的差却为 $3$，所以不相容。由 $s(1)=C-1=7$ 得 $C=8$，从而 $s(0)=8$，$s(3)=11$。
:::

### 为什么要说明区间

::: example {#exa-calc-primitive-log title="一个公式，两段互不约束的曲线"}
在 $x>0$ 时，$\ln x$ 的导数是 $1/x$。在 $x<0$ 时，$-x>0$，由链式法则，

$$
\frac{\dif}{\dif x}\ln(-x)=\frac{-1}{-x}=\frac1x.
$$ {numbered=false}

因此在任一不含零的区间上，$\ln|x|$ 都是 $1/x$ 的一个原函数。若要同时描述整个 $\RR\setminus\{0\}$ 上的所有解，可将 $F(x)$ 分段写为

$$
\begin{cases}
\ln(-x)+C_-,&x<0,\\
\ln x+C_+,&x>0.
\end{cases}
$$ {#eq-calc-primitive-branches}

在两侧分别应用 @ref(thm-calc-primitive-family) 即知没有遗漏。反过来，无论怎样独立选取 $C_-,C_+$，每个非零点附近都只用到其中一支，求导都得 $1/x$。
:::

![对数曲线在零点两侧分开。右支经过点 (1, 0)，左支有两种相差两个单位的选择](../assets/figures/calc-primitive-branches.svg) {#fig-calc-primitive-branches caption="条件 F(1) = 0 只确定右支。左支在 −1 处的高度既可取 0，也可取 2。两支之间缺少零点，无法跨过它使用中值定理。"}

绝对值让一个表达式能在两侧求值，积分常数则描述每一段还能独立平移多少。若把两段上的积分常数强制取成同一个数，就额外施加了 $F(-1)=F(1)$，这个条件无法从导数推出。

::: exercise {#ex-calc-primitive-hole title="约去因子能否合并常数"}
求 $f(x)=(x^2-1)/(x-1)$ 在原定义域上所有的原函数。若补入 $f(1)=2$ 并要求原函数在整条实线上可导，答案有何变化？

**提示**　分别考虑左右两段。可导必连续。
:::

::: solution {fold="closed"}
当 $x\ne1$ 时 $f(x)=x+1$。记 $P(x)=x^2/2+x$，则左段为 $P+C_1$，右段为 $P+C_2$，两个常数任取。补点后，原函数在 $1$ 处的左右极限必须相等，因而 $C_1=C_2=C$，且点值为 $3/2+C$。此时整条实线上的 $P+C$ 确实可导，在 $1$ 处导数为 $2$。
:::

## 从求导法则读出积分公式 {#sec-calc-primitive-rules}

### 线性组合与复合函数

已知 $F'=f$、$G'=g$ 在同一区间上成立。对常数 $\lambda,\mu$，把 @ref(thm-calc-algebra-rules, text="求导的线性法则") 用在 $\lambda F+\mu G$ 上，就有

$$
\begin{aligned}
&\int (\lambda f(x)+\mu g(x))\dif x\\
&\quad=\lambda F(x)+\mu G(x)+C.
\end{aligned}
$$ {#eq-calc-primitive-linear}

右边只需在最后加一次任意常数，因为先求得的是一个原函数，再用区间上的唯一性结论就能写出全体。即使两个系数都是零，答案也应包含所有常数函数。

乘积则不同。若试把 $FG$ 当成 $fg$ 的原函数，求导得到的是 $fG+Fg$。例如 $f=g=1$ 时，两者的一个原函数都是 $x$，但 $x^2$ 的导数是 $2x$。

复合函数要留意内层的导数。设 $u$ 在区间 $I$ 上可导，值域落在 $F'=f$ 成立的开区间中。由 @ref(thm-calc-chain-rule, text="链式法则")，

$$
\begin{aligned}
&\int f(u(x))u'(x)\dif x\\
&\quad=F(u(x))+C.
\end{aligned}
$$ {#eq-calc-primitive-chain}

这里不需要除以 $u'(x)$，所以即使它在某些点为零，公式仍然适用。若内层是 $u(x)=kx+b$，其中 $k\ne0$，被积函数少了因子 $k$ 时就把结果除以 $k$。若 $k=0$，被积函数 $f(b)$ 为常数，原函数为 $xf(b)+C$。

::: example {#exa-calc-primitive-affine title="补齐内层的常数因子"}
计算 $\int (3\cos(2x-1)-\mathrm e^{-x})\dif x$。先看两个候选函数的导数：

$$
\begin{aligned}
(\sin(2x-1))'&=2\cos(2x-1),\\
(\mathrm e^{-x})'&=-\mathrm e^{-x}.
\end{aligned}
$$ {numbered=false}

因此答案是 $\tfrac32\sin(2x-1)+\mathrm e^{-x}+C$。第一项的系数要除以 $2$，第二项前的负号已由内层求导给出。
:::

### 幂、指数与对数

下面各表列出一个原函数。写不定积分时，在每个适用区间上另加任意常数。查表可与 @ref(tab-calc-basic-derivs, text="基本求导公式") 对读。

::: table {#tab-calc-basic-integrals caption="基本积分表（一）　幂、指数与对数"}
| 被积函数 | 一个原函数 |
| --- | --- |
| $x^\alpha$，$\alpha\ne-1$ | $\dfrac{x^{\alpha+1}}{\alpha+1}$ |
| $1/x$ | $\ln\lvert x\rvert$ |
| $\mathrm e^x$ | $\mathrm e^x$ |
| $a^x$，$a>0,\ a\ne1$ | $\dfrac{a^x}{\ln a}$ |
:::

第一行对任意实指数都可在 $x>0$ 时使用。求导时幂次降一，落下的系数 $\alpha+1$ 与分母抵消。非负整数次幂还可在整条实线上用这条公式，负整数次幂须避开零。若 $\alpha=-1$，升幂后得到常数，求导得零，此时要用第二行。最后一行用到 $(a^x)'=a^x\ln a$。若 $a=1$，直接对常数 $1$ 积分得 $x+C$。

第二行和链式法则结合，给出十分常用的形式。若 $u$ 可导且在区间上处处非零，则由连续性，$u$ 在该区间上不变号。无论取 $\ln u$ 还是 $\ln(-u)$，在各自有定义时求导都得 $u'/u$。所以

$$
\int\frac{u'(x)}{u(x)}\dif x=\ln|u(x)|+C.
$$ {#eq-calc-log-primitive}

::: exercise {#ex-calc-primitive-log title="对数内的平方"}
求 $\int \frac{2x}{x^2-4}\dif x$，说明答案在哪些区间上成立。能否去掉绝对值？

**提示**　先标出分母的零点，再分段判断符号。
:::

::: solution {fold="closed"}
令 $u=x^2-4$，则 $u'=2x$。在 $(-\infty,-2)$、$(-2,2)$ 和 $(2,+\infty)$ 上分别有 $\ln|x^2-4|+C$，三段的常数独立。两外侧可写成 $\ln(x^2-4)$ 加常数，中间须写成 $\ln(4-x^2)$ 加常数。虽然 $u'(0)=0$，在零处仍能使用同一公式。
:::

### 三角函数与对数导数

::: table {#tab-calc-trig-integrals caption="基本积分表（二）　三角函数"}
| 被积函数 | 一个原函数 |
| --- | --- |
| $\sin x$ | $-\cos x$ |
| $\cos x$ | $\sin x$ |
| $\sec^2 x$ | $\tan x$ |
| $\sec x\tan x$ | $\sec x$ |
| $\tan x$ | $-\ln\lvert\cos x\rvert$ |
| $\sec x$ | $\ln\lvert\sec x+\tan x\rvert$ |
| $\csc x$ | $\ln\lvert\csc x-\cot x\rvert$ |
:::

前两行在实线上成立。第三至第六行都要求 $\cos x\ne0$，末行要求 $\sin x\ne0$。由 $\sec x=1/\cos x$ 求导得 $\sec x\tan x$。又因 $\tan x=-(\cos x)'/\cos x$，第五行正是 @ref(eq-calc-log-primitive) 的应用。

::: example {#exa-calc-primitive-sec title="正割的原函数为什么出现正切"}
要把 $\sec x$ 写成 $u'/u$，即寻找 $u'=(\sec x)u$。已知正割求导会带出正切，正切求导又给出正割的平方。把两项加起来恰有

$$
\begin{aligned}
u&=\sec x+\tan x,\\
u'&=\sec x\tan x+\sec^2 x\\
&=(\sec x)u.
\end{aligned}
$$ {numbered=false}

还须核实能否除以 $u$。因为

$$
u(\sec x-\tan x)=1,
$$ {numbered=false}

在 $\cos x\ne0$ 处两个因子都不为零。故 $\ln|\sec x+\tan x|$ 在每个适用区间上确实给出一个原函数。也可写成 $-\ln|\sec x-\tan x|$，这两个表达式逐点相等。
:::

::: exercise {#ex-calc-primitive-csc title="余割公式中的减号"}
从 $\csc x=1/\sin x$ 和 $\cot x=\cos x/\sin x$ 出发验证表中末行。若把减号改为加号，导数是什么？

**提示**　比较 $\csc^2 x-\cot^2 x$ 与 $1$。
:::

::: solution {fold="closed"}
在 $\sin x\ne0$ 时，商法则给出 $(\csc x)'=-\csc x\cot x$ 和 $(\cot x)'=-\csc^2 x$。令 $v=\csc x-\cot x$，则

$$
\begin{aligned}
v'&=-\csc x\cot x+\csc^2 x\\
&=(\csc x)v.
\end{aligned}
$$ {numbered=false}

因 $(\csc x-\cot x)(\csc x+\cot x)=1$，两因子均非零，取前一因子的绝对值再取对数，导数就是 $\csc x$。若改为加号，因绝对值内的两个式子互为倒数，取绝对值再取对数后恰好相差一个负号，导数变成 $-\csc x$。
:::

## 带参数的分母与根式 {#sec-calc-primitive-radicals}

### 先找出允许的自变量

在以下两组公式中约定 $a>0$。原来的参数若为负且只以平方出现，可以先用它的绝对值作 $a$。取正的 $a$ 使 $\sqrt{a^2}=a$，从而避免在反三角函数求导时丢失符号。

::: table {#tab-calc-inverse-integrals caption="基本积分表（三）　平方和、平方差与反三角函数"}
| 被积函数 | 一个原函数 |
| --- | --- |
| $\dfrac1{x^2+a^2}$ | $\dfrac1a\arctan\dfrac xa$ |
| $\dfrac1{x^2-a^2}$ | $\dfrac1{2a}\ln\left\lvert\dfrac{x-a}{x+a}\right\rvert$ |
| $\dfrac1{\sqrt{a^2-x^2}}$ | $\arcsin\dfrac xa$ |
:::

**平方和**　在整条实线上，$\arctan(x/a)$ 的导数为

$$
\frac{1/a}{1+(x/a)^2}=\frac{a}{x^2+a^2}.
$$ {numbered=false}

所以表中还要乘以 $1/a$。

**平方差**　先排除 $x=\pm a$。把分母分解后，利用两个简单分式之差消去分子中的 $x$：

$$
\begin{aligned}
\frac1{x-a}-\frac1{x+a}
&=\frac{(x+a)-(x-a)}{x^2-a^2}\\
&=\frac{2a}{x^2-a^2}.
\end{aligned}
$$ {numbered=false}

两项各有一个对数原函数，作差并除以 $2a$ 就得到表中第二行。它在 $(-\infty,-a)$、$(-a,a)$、$(a,+\infty)$ 三段上分别成立。中间一段分式 $(x-a)/(x+a)$ 为负，尤其要保留绝对值。

**根号下的平方差**　在 $|x|<a$ 时，由反正弦的导数，

$$
\frac{1/a}{\sqrt{1-(x/a)^2}}
=\frac1{\sqrt{a^2-x^2}}.
$$ {numbered=false}

虽然 $\arcsin(x/a)$ 在两端仍有值，被积函数在端点却没有定义。能给原函数补上连续的端点值，与能在端点求出有限导数是两个问题。

::: example {#exa-calc-primitive-square title="相差一个符号，答案相差在哪里"}
计算 $\int \frac{1}{4-x^2}\dif x$。因 $4-x^2=-(x^2-2^2)$，要将表中第二行的结果取相反数，得到

$$
\frac14\ln\left|\frac{2+x}{2-x}\right|+C.
$$ {numbered=false}

可在零处快速检查符号。此处被积函数取 $1/4$，候选函数的导数为 $(1/2+1/2)/4=1/4$。只检查一个点还不能证明恒等式，完整核对要在 $x\ne\pm2$ 时求导：

$$
\frac14\left(\frac1{2+x}+\frac1{2-x}\right)
=\frac1{4-x^2}.
$$ {numbered=false}
:::

### 两种根式如何共用一个对数

令 $r_+(x)=\sqrt{x^2+a^2}$，$r_-(x)=\sqrt{x^2-a^2}$，再令 $s(x)=\sqrt{a^2-x^2}$。写在分母中时，根式一律要求严格为正。

::: table {#tab-calc-radical-integrals caption="基本积分表（四）　含平方根的函数"}
| 被积函数 | 一个原函数 |
| --- | --- |
| $1/r_+(x)$ | $\ln\lvert x+r_+(x)\rvert$ |
| $1/r_-(x)$ | $\ln\lvert x+r_-(x)\rvert$ |
| $s(x)$ | $\dfrac{x s(x)}2+\dfrac{a^2}2\arcsin\dfrac xa$ |
:::

::: proposition {#prop-calc-log-root title="根式倒数的对数原函数"}
设 $b\ne0$ 为实常数，$r(x)=\sqrt{x^2+b}$。在 $x^2+b>0$ 的每个区间上，

$$
\frac{\dif}{\dif x}\ln|x+r(x)|=\frac1{r(x)}.
$$ {#eq-calc-log-root}
:::

::: proof
想得到分母 $r$，可以从 $r'=x/r$ 入手。它比所需的 $1/r$ 多了因子 $x$。若给 $r$ 加上 $x$，则

$$
(x+r)'=1+\frac xr=\frac{x+r}{r}.
$$ {numbered=false}

现在多出的因子恰好是被求导的函数本身。由 $(r+x)(r-x)=b\ne0$ 可知 $x+r$ 不为零，因而可以使用 @ref(eq-calc-log-primitive)。两边除以 $x+r$ 就得到结论。
:::

取 $b=a^2$，有 $r_+>|x|$，于是 $x+r_+>0$。取 $b=-a^2$，则只在 $|x|>a$ 时使用公式。此时 $0<r_-<|x|$，所以 $x+r_-$ 在右支为正，在左支为负。例如 $a=3$、$x=-5$ 时，$r_-=4$，对数里的和等于 $-1$，去掉绝对值就无法在实数中求值。

::: example {#exa-calc-primitive-semicircle title="从乘积的导数找出半圆的原函数"}
要找 $s(x)=\sqrt{a^2-x^2}$ 的原函数，先在 $|x|<a$ 上试取 $xs(x)$。由 $s'=-x/s$ 和 $x^2=a^2-s^2$，

$$
\begin{aligned}
(xs)'&=s-\frac{x^2}{s}\\
&=2s-\frac{a^2}{s}.
\end{aligned}
$$ {numbered=false}

将 $a^2/s$ 移到左边。它的原函数已在 @ref(tab-calc-inverse-integrals) 中求出，因此

$$
2s=\left(xs+a^2\arcsin\frac xa\right)'.
$$ {numbered=false}

除以 $2$ 即得 @ref(tab-calc-radical-integrals) 的最后一行。这个结果还可以连续延伸到 $x=\pm a$。若按本章的单侧导数约定，在端点与邻近内点之间对延伸后的函数用中值定理，差商就等于某个内点的 $s$ 值。内点随之趋向端点，差商趋于零，恰好等于端点的函数值 $s(\pm a)$。
:::

::: exercise {#ex-calc-primitive-zero-a title="若参数为零"}
令 $a=0$，求 $1/(x^2+a^2)$ 和 $1/\sqrt{x^2+a^2}$ 在各自定义域上的所有原函数。为什么第二个问题不能直接使用表中的对数？

**提示**　先化简被积函数，注意 $\sqrt{x^2}=|x|$。
:::

::: solution {fold="closed"}
两个定义域都是 $\RR\setminus\{0\}$。第一个被积函数是 $x^{-2}$，两段上分别取 $-1/x+C$，常数独立。第二个是 $1/|x|$，负半轴上是 $-1/x$，正半轴上是 $1/x$，所以原函数为

$$
\begin{cases}
-\ln(-x)+C_-,&x<0,\\
\ln x+C_+,&x>0.
\end{cases}
$$ {numbered=false}

在负半轴上 $x+\sqrt{x^2}=0$，原表中的对数没有定义。正半轴上它等于 $\ln(2x)$，与 $\ln x$ 只差常数 $\ln2$。至于 $\sqrt{a^2-x^2}$，当 $a=0$ 时，它只在零点有实数值，已没有可供讨论原函数的非退化区间。
:::

## 原函数何时存在 {#sec-calc-primitive-existence}

目前找到原函数，靠的是猜出候选式并求导核对。若没有猜中，不能据此断定原函数不存在。要证明不存在，可以反过来问，已知的函数有没有违反导数必须具有的性质？

### 跳跃与振荡

::: example {#exa-calc-primitive-jump title="把跳跃点补成什么值都不行"}
设 $f(x)$ 在 $x<0$ 时为 $-1$，在 $x>0$ 时为 $1$。能否挑选 $f(0)$，使它在 $(-1,1)$ 上有原函数？

若有原函数 $F$，由区间上的原函数族定理，$F$ 在零点左边必须等于 $-x+A$，右边必须等于 $x+B$。为了在零处可导，先要连续，所以 $A=B=F(0)$。但这时左导数为 $-1$，右导数为 $1$，仍然不可导。无论给 $f(0)$ 指定什么值，都无法使 $F'(0)$ 存在。
:::

也可从 @ref(ex-calc-218, text="导数的介值性") 看出障碍。若一个导数在两点分别取 $-1$ 和 $1$，就必须在两点之间取遍 $(-1,1)$ 中的每个值。补上一个点的函数值不可能填满整个区间。这条理由没有假设导数连续。

::: example {#exa-calc-primitive-oscillate title="不连续的函数也可能有原函数"}
考察

$$
F(x)=
\begin{cases}
x^2\sin(1/x),&x\ne0,\\
0,&x=0.
\end{cases}
$$ {numbered=false}

在零处，差商 $h\sin(1/h)$ 的绝对值不超过 $|h|$，所以 $F'(0)=0$。其余各点由乘积法则和链式法则得

$$
F'(x)=2x\sin(1/x)-\cos(1/x).
$$ {numbered=false}

沿 $x_k=1/(2k\pi)$ 与 $y_k=1/((2k+1)\pi)$，其中 $k$ 为正整数，导数分别恒为 $-1$ 和 $1$。这两列点都趋于零，故 $f=F'$ 在零处不连续，而 $F$ 正是它在实线上的一个原函数。这里振荡的是邻近点的斜率，过原点的割线斜率却趋于零。
:::

::: exercise {#ex-calc-primitive-join title="两个常数怎样接起来"}
在实线上求 $|x|$ 的所有原函数。若再要求 $F(-1)=2$，求 $F(1)$。

**提示**　左右两段分别积分，先用连续性联系常数，再用差商检查连接点。
:::

::: solution {fold="closed"}
在零的左边原函数为 $-x^2/2+A$，右边为 $x^2/2+B$。连续性要求 $A=B=F(0)$，记为 $C$。合起来得到 $F(x)=x|x|/2+C$。在零处差商为 $|h|/2$，趋于零，故连接点也满足要求。由 $-1/2+C=2$ 得 $C=5/2$，于是 $F(1)=3$。
:::

### 从已知原函数到构造原函数

上面的例子说明，连续性并非原函数存在的必要条件。它却是一个很有用的充分条件。对闭区间 $[a,b]$ 上的连续函数 $f$，后面的 @ref(thm-calc-ftc, text="微积分基本定理") 将给出一个满足 $F(a)=0$ 的原函数：

$$
F(x)=\int_a^x f(t)\dif t.
$$ {numbered=false}

这里 $a$ 固定，$x$ 是终点，$t$ 是积分变量。对每个给定的 $x$，右边是一个确定的数。要使这一构造不依赖于事先求出原函数，需要先用 @ref(def-calc-riemann-integral, text="黎曼和的极限") 定义定积分。这样，即使查不到合适的初等公式，仍然有途径研究原函数。

做 @ref(ex-calc-31) 和 @ref(ex-calc-259) 至 @ref(ex-calc-266)，练习核对定义域、初值和参数。@ref(ch-lab-03-integrals, text="一元积分实验") 的前三组分别检查位置差、分段常数以及对数公式在负半轴上的数值计算。
