---
id: ch-calc-integration-by-parts
title: 分部积分法与泰勒积分余项
---

# 分部积分法与泰勒积分余项

在单位正方形里画一条抛物线 $y=x^2$。曲线下方的面积是 $\int_0^1 x^2\dif x=1/3$。若从水平方向量，曲线左边的区域在高度 $y$ 处宽 $\sqrt y$，恰好填满余下的部分。因此不用求平方根的原函数，也知道

$$
\int_0^1\sqrt y\dif y
=1-\int_0^1x^2\dif x=\frac23.
$$ {numbered=false}

![单位正方形沿抛物线分开。竖条从底边到曲线，横条从左边到曲线，两条在曲线上同一点相接](../assets/figures/calc-ibp-area.svg) {#fig-calc-ibp-area caption="下方按竖条累积，左上方按横条累积。沿曲线从原点走到右上角，两种累积量的和是整个正方形的面积。"}

在第二块面积的积分中作换元 $y=x^2$，宽度 $\sqrt y$ 变成 $x$，高度的微分变成 $\dif(x^2)=2x\dif x$。于是上面的面积关系也可以写成

$$
\int_0^1 x^2\dif x+\int_0^1 x\dif(x^2)=1.
$$ {numbered=false}

两个因子 $x$ 与 $x^2$ 轮流出现在微分号后面。这正是乘积求导法则中的两项。换一条曲线，甚至让函数取负值，面积的解释可能需要修改，导数的恒等式却仍然可以用。

## 把导数从一个因子移到另一个因子 {#sec-calc-ibp-rule}

### 乘积的两端怎样出现

::: theorem {#thm-calc-ibp title="分部积分公式（integration by parts）"}
设 $a<b$，$u,v$ 在 $[a,b]$ 上连续可导。则

$$
\begin{aligned}
&\int_a^b u(x)v'(x)\dif x\\
&\quad=[u(x)v(x)]_a^b\\
&\qquad-\int_a^b u'(x)v(x)\dif x.
\end{aligned}
$$ {#eq-calc-ibp}

这里 $[uv]_a^b=u(b)v(b)-u(a)v(a)$，称为**边界项**。
:::

::: proof
由 @ref(eq-calc-algebra-rules, text="乘积求导法则")，$(uv)'=u'v+uv'$。两项连续，在区间上积分，由 @ref(eq-calc-ftc, text="牛顿–莱布尼茨公式") 得

$$
\begin{aligned}
[uv]_a^b
&=\int_a^b u'v\dif x+\int_a^b uv'\dif x.
\end{aligned}
$$ {numbered=false}

移走右边第一项就得到公式。交换积分限时两个积分与边界项同时变号，故反向积分也适用。两限相同时三项都为零。
:::

把 $v'(x)\dif x$ 记作 $\dif v$，同样记 $\dif u=u'(x)\dif x$，便有

$$
\int_a^b u\dif v=[uv]_a^b-\int_a^b v\dif u.
$$ {numbered=false}

章首取 $u=x^2$，$v=x$，边界项就是正方形的面积。一般情形中，即使一个因子在某一端为零，仍要计算另一端的乘积。

证明还给出了放宽条件的办法。若 $u,v$ 在闭区间连续、内部可导，且 $u'v,uv'$ 在两端补上适当的有限值后都黎曼可积，则它们的和也可积。对 $uv$ 用 @ref(thm-calc-ftc-integrable, text="可积导数的积分公式") 即可。仅有内部可导还不够，例如在 $[0,1]$ 上取 $u=1$、$v=\sqrt x$，则 $uv'=1/(2\sqrt x)$ 无界。此时须另按 @ref(def-calc-improper-integral, text="反常积分") 考察极限。

::: example {#ex-calc-ftc title="牛顿–莱布尼茨公式与分部积分"}
求 $\int_0^2 x^2\dif x$ 与 $\int_1^{\mathrm e}\ln x\dif x$。第一题能直接认出原函数，

$$
\int_0^2x^2\dif x=\left[\frac{x^3}3\right]_0^2
=\frac83.
$$ {numbered=false}

第二题只有一个对数。把它写成 $\ln x\cdot1$，让对数求导，把 $1$ 积成 $x$，两者相乘就消去了分母。取 $u=\ln x$、$\dif v=\dif x$，得

$$
\begin{aligned}
&\int_1^{\mathrm e}\ln x\dif x\\
&=[x\ln x]_1^{\mathrm e}-\int_1^{\mathrm e}x\cdot\frac1x\dif x\\
&=\mathrm e-(\mathrm e-1)=1.
\end{aligned}
$$ {numbered=false}

下端的乘积为零，上端的乘积为 $\mathrm e$。若漏掉边界项，就会给非负函数算出负积分。
:::

::: exercise {#ex-calc-ibp-shift title="原函数多加一个常数"}
在上一例中改取 $v=x-\mathrm e$，使上端的乘积为零。重算对数积分，并解释一般地把 $v$ 换成 $v+c$ 为何不改变结果。

**提示**　同时追踪边界项和剩余积分中的 $c$。
:::

::: solution {fold="closed"}
两端乘积都为零，原积分等于

$$
\begin{aligned}
-\int_1^{\mathrm e}\frac{x-\mathrm e}{x}\dif x
&=\mathrm e\ln\mathrm e-(\mathrm e-1)\\
&=1.
\end{aligned}
$$ {numbered=false}

一般地，边界项增加 $c[u]_a^b$，被减去的积分增加 $c\int_a^b u'\dif x=c[u]_a^b$，两项相消。这个自由度可以用来简化端点计算。
:::

### 不定积分中的常数

在开区间上设 $u,v$ 连续可导。若 $W'=vu'$，就有 $(uv-W)'=uv'$。因此全体原函数为 $uv-W+C$。常把这一关系简写成

$$
\int u\dif v=uv-\int v\dif u.
$$ {#eq-calc-ibp-indef}

实际计算时，先为 $\dif v$ 选一个原函数 $v$，为剩余积分也选一个原函数，最后在每个区间上加一次任意常数。

::: example {#exa-calc-ibp-atan title="分部以后再换元"}
求 $\int\arctan x\dif x$。和对数一样，反正切的导数是有理函数。取 $u=\arctan x$，$v=x$，计算时先保留记号 $u$，得

$$
\begin{aligned}
&\int\arctan x\dif x\\
&=xu-\int\frac{x}{1+x^2}\dif x\\
&=xu-\frac12\ln(1+x^2)+C.
\end{aligned}
$$ {numbered=false}

代回后得到 $x\arctan x-\tfrac12\ln(1+x^2)+C$。最后一步用 @ref(eq-calc-sub-indef, text="换元法")，内层 $1+x^2$ 的导数正好是分子的两倍。求导验算时，乘积多出的一项 $x/(1+x^2)$ 被对数的导数抵消。
:::

::: exercise {#ex-calc-ibp-choice title="同样的乘积，先积哪一个"}
求 $\int x\cos x\dif x$。若先把 $x$ 积成 $x^2/2$，剩下的积分有什么变化？

**提示**　比较两种选法下多项式的次数。
:::

::: solution {fold="closed"}
取 $u=x$、$v=\sin x$，得 $x\sin x-\int\sin x\dif x=x\sin x+\cos x+C$。若取 $u=\cos x$、$v=x^2/2$，就要再加上 $\tfrac12\int x^2\sin x\dif x$，多项式的次数反而上升。两种分解都成立，第一种只需一次分部。
:::

## 重复分部，何时停下来 {#sec-calc-ibp-repeat}

### 次数逐次下降

::: example {#exa-calc-ibp-recursion title="把一族积分化到同一个初值"}
对整数 $m\ge0$，记

$$
A_m(x)=\int_0^x t^m\mathrm e^t\dif t.
$$ {numbered=false}

取固定的下限，每个 $A_m$ 都是确定的函数。初值 $A_0(x)=\mathrm e^x-1$。当 $m\ge1$ 时，令 $u=t^m$、$v=\mathrm e^t$。下端乘积为零，因而

$$
\begin{aligned}
&A_m(x)\\
&\quad=x^m\mathrm e^x-mA_{m-1}(x).
\end{aligned}
$$ {#eq-calc-ibp-recur}

依次代入 $m=1,2$，得到

$$
\begin{aligned}
A_1(x)&=(x-1)\mathrm e^x+1,\\
A_2(x)&=(x^2-2x+2)\mathrm e^x-2.
\end{aligned}
$$ {numbered=false}

两式在 $x=0$ 都取零。若把递推式一直用到 $m=0$，就会漏掉 $A_0$ 的下端值，还会写出未定义的 $A_{-1}$。
:::

多项式的次数每次下降一阶，有限步后必定结束。若两个因子分别是指数与三角函数，求导再多次也不会使它们消失。这时要看原积分会以什么系数回来。

### 原积分再次出现

::: example {#exa-calc-ibp-cycle title="两次分部得到一个方程"}
令

$$
\begin{aligned}
I(x)&=\int_0^x\mathrm e^t\cos t\dif t,\\
J(x)&=\int_0^x\mathrm e^t\sin t\dif t.
\end{aligned}
$$ {numbered=false}

两次都让三角函数求导，把指数函数积分。注意余弦在下端为 $1$，正弦在下端为 $0$。分别得到

$$
\begin{aligned}
I(x)&=\mathrm e^x\cos x-1+J(x),\\
J(x)&=\mathrm e^x\sin x-I(x).
\end{aligned}
$$ {numbered=false}

代入第一式，右边出现 $-I(x)$。移项后

$$
2I(x)=\mathrm e^x(\cos x+\sin x)-1.
$$ {numbered=false}

所以 $\mathrm e^x\cos x$ 的全体原函数是 $\tfrac12\mathrm e^x(\cos x+\sin x)+C$。若直接用不定积分列方程，必须保留常数的自由度，不能据此确定唯一的原函数。
:::

::: exercise {#ex-calc-ibp-loop title="为什么有时只得到恒等式"}
对 $I(x)$ 第一次仍按上例分部，第二次却把 $J$ 中的 $\sin t$ 积成 $-\cos t$。能求出 $I$ 吗？

**提示**　看代入后右边的 $I$ 带什么符号。
:::

::: solution {fold="closed"}
第二次得到 $J(x)=-\mathrm e^x\cos x+1+I(x)$。代入第一式后只剩 $I(x)=I(x)$。这次把第一次转移的导数又移了回去。若化简得到 $I=B+cI$，只有 $c\ne1$ 时才可以除以 $1-c$ 求出 $I$。
:::

## 一次近似漏掉了多少位移 {#sec-calc-ibp-motion}

车在时刻 $t$ 的位置为 $f(t)$，速度为 $f'(t)$，加速度为 $f''(t)$。设 $f$ 在所考察的区间上二阶连续可导。从 $a$ 行驶到 $x>a$，若按初速度匀速行驶，位移应为 $(x-a)f'(a)$。实际位移是 $\int_a^x f'(t)\dif t$。怎样在这个积分里单独取出初速度的贡献？

对 $u=f'(t)$、$\dif v=\dif t$，特意选 $v=t-x$。它在终点为零，在起点为 $a-x$。于是

$$
\begin{aligned}
&f(x)-f(a)\\
&=[(t-x)f'(t)]_a^x\\
&\quad-\int_a^x(t-x)f''(t)\dif t\\
&=(x-a)f'(a)\\
&\quad+\int_a^x(x-t)f''(t)\dif t.
\end{aligned}
$$ {#eq-calc-ibp-motion}

在时刻 $t$ 增加的速度，还能影响随后 $x-t$ 这么长的时间。这就是加速度前面的权重。下图取 $a=0$、$x=1$，把两种加速方式放在一起比较。

![第一幅图中两条加速度直线分别从二降到零、从零升到二。第二幅图中较早加速的车在整个内部时段速度更大，阴影为速度差的积分](../assets/figures/calc-ibp-motion.svg) {#fig-calc-ibp-motion caption="两车从静止出发。上图两条直线下的面积相同，所以末速度相同。下图两条速度曲线之间的面积，正是两车在这一秒内的位移差。"}

::: example {#exa-calc-ibp-early title="相同的末速度，不同的位移"}
两车初速度为零。在 $[0,1]$ 上，甲的加速度为 $2(1-t)$，乙的加速度为 $2t$。积分得速度分别为 $2t-t^2$ 与 $t^2$，末速度都是 $1$。用 @ref(eq-calc-ibp-motion) 求位移，

$$
\begin{aligned}
s_{\text{甲}}&=2\int_0^1(1-t)^2\dif t=\frac23,\\
s_{\text{乙}}&=2\int_0^1(t-t^2)\dif t=\frac13.
\end{aligned}
$$ {numbered=false}

甲早加速，领先的距离为 $1/3$。也可以直接积分速度差 $2t(1-t)$ 复核。
:::

::: exercise {#ex-calc-ibp-end title="若只知道末速度"}
改用末速度 $f'(x)$ 估计位移，写出实际位移减估计值的积分公式。若加速度非负且 $a<x$，两种估计各偏向哪一侧？

**提示**　让 $v$ 在起点消失。
:::

::: solution {fold="closed"}
取 $v=t-a$，得

$$
\begin{aligned}
&f(x)-f(a)-(x-a)f'(x)\\
&\quad=-\int_a^x(t-a)f''(t)\dif t.
\end{aligned}
$$ {numbered=false}

当 $f''\ge0$ 时，右边非正，按末速度估计给出上界。按初速度估计时，由 @ref(eq-calc-ibp-motion) 余项非负，得到下界。加速度恒为零时两者都精确。
:::

## 泰勒多项式的积分余项 {#sec-calc-integral-rem}

### 每次取出一个端点值

上面的位移公式也适用于一般的二阶连续可导函数。移去常数项和一次项，余下的是 $f''$ 的加权积分。若再分部一次，怎样让边界项只含 $f''(a)$？把 $x$ 固定，对变量 $t$ 积分，选取在 $t=x$ 处消失的原函数，

$$
\int(x-t)\dif t=-\frac{(x-t)^2}2+C.
$$ {numbered=false}

取 $C=0$，下端给出二次项，剩余积分中出现三阶导数。这一步可以重复，幂次每升一阶就要多除以一个整数。

::: proposition {#prop-calc-integral-rem title="泰勒公式的积分余项（integral remainder）"}
设 $n\ge0$ 为整数，$f$ 在含 $a,x$ 的闭区间上有直到 $n+1$ 阶的连续导数。沿用 @ref(eq-calc-taylor, text="有限阶泰勒公式") 的记号，令

$$
\begin{aligned}
P_n(x;a)&=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k,\\
R_n(x;a)&=f(x)-P_n(x;a).
\end{aligned}
$$ {numbered=false}

对固定的 $x$，记 $K_0(t)=1$，当 $j\ge1$ 时记 $K_j(t)=(x-t)^j/j!$。则

$$
\begin{aligned}
&R_n(x;a)\\
&=\int_a^x K_n(t)f^{(n+1)}(t)\dif t.
\end{aligned}
$$ {#eq-calc-integral-rem}

$n=0$ 时权函数恒为 $1$，包括 $t=x$ 处。
:::

::: proof
固定 $a,x$，简记 $R_j=R_j(x;a)$，$P_j=P_j(x;a)$。当 $j\ge1$ 时，对 $t$ 求导有 $K_j'=-K_{j-1}$，而且 $K_j(x)=0$。这两条性质分别决定剩余积分的符号和边界项的取值。

当 $n=0$ 时，由牛顿–莱布尼茨公式，

$$
R_0=f(x)-f(a)=\int_a^x f'(t)\dif t.
$$ {numbered=false}

设 $n\ge1$，结论对 $n-1$ 成立。在归纳假设的积分中取 $u=f^{(n)}(t)$，$v=-K_n(t)$，则 $v'=K_{n-1}$。由 @ref(eq-calc-ibp)，

$$
\begin{aligned}
R_{n-1}
&=\int_a^x K_{n-1}(t)f^{(n)}(t)\dif t\\
&=\left[-K_n(t)f^{(n)}(t)\right]_a^x\\
&\quad+\int_a^x K_n(t)f^{(n+1)}(t)\dif t.
\end{aligned}
$$ {numbered=false}

上端贡献为零，下端项变号后得到

$$
K_n(a)f^{(n)}(a)=P_n-P_{n-1}.
$$ {numbered=false}

从两边扣去这一项，左边变成 $f(x)-P_n=R_n$，右边仅余所求积分。归纳完成。

若 $x<a$，证明中的每个积分都按从 $a$ 到 $x$ 的方向计算，边界项仍是终值减初值。若 $x=a$，多项式等于 $f(a)$，积分也为零。
:::

::: exercise {#ex-calc-ibp-left title="向左展开时的两个符号"}
取 $f(t)=t^3$，中心 $a=1$，目标点 $x=0$。用积分余项求二次近似的误差，再直接计算复核。

**提示**　$(0-t)^2$ 非负，积分的方向是什么？
:::

::: solution {fold="closed"}
$f'''=6$，故 $R_2(0;1)=3\int_1^0 t^2\dif t=-1$。直接计算 $P_2(0;1)=1+3(-1)+3(-1)^2=1$，按定义，真实值减去近似值得 $0-1=-1$。只看权函数的符号会漏掉反向积分的负号。
:::

### 把方向集中在一个因子里

设 $h=x-a\ne0$，取 $t=a+sh$。无论 $h$ 正负，$s$ 都从 $0$ 走到 $1$。由 @ref(eq-calc-sub-param, text="定积分换元公式")，$x-t=h(1-s)$，$\dif t=h\dif s$。令

$$
w_n(s)=(n+1)(1-s)^n.
$$ {numbered=false}

这个权函数在 $[0,1]$ 上非负，积分为 $[-(1-s)^{n+1}]_0^1=1$。令 $G(s)=f^{(n+1)}(a+sh)$，则

$$
\begin{aligned}
B_n&=\int_0^1 w_n(s)G(s)\dif s,\\
R_n(x;a)&=\frac{h^{n+1}}{(n+1)!}B_n.
\end{aligned}
$$ {#eq-calc-rem-average}

$B_n$ 是沿这一段的高阶导数的加权平均。若整段上 $m\le f^{(n+1)}\le M$，乘以 $w_n$ 再积分得 $m\le B_n\le M$。乘回 $h^{n+1}/(n+1)!$ 时，若因子为负，上下界须互换。特别地，若 $|f^{(n+1)}|\le L$，则

$$
|R_n(x;a)|\le\frac{L|h|^{n+1}}{(n+1)!}.
$$ {numbered=false}

这也给出 @ref(eq-calc-taylor-bound, text="第二篇的误差界")，并且可以利用导数在不同位置的大小进一步改进它。

### 与另外两种余项的关系

**拉格朗日余项。** 取 $m,M$ 为整段上导数的最小值与最大值。若两者相等，任取内点即可。否则，连续性保证导数在某个内部小区间上严格大于 $m$，在另一个内部小区间上严格小于 $M$。由于 $w_n$ 在内部为正，积分比较给出 $m<B_n<M$。由介值定理，存在严格介于 $a$ 与 $x$ 之间的 $\xi$，使 $B_n=f^{(n+1)}(\xi)$。代回即得 @ref(eq-calc-lagrange-rem)。

这个推导用了 $n+1$ 阶导数连续。第二篇 @ref(thm-calc-taylor) 只要求直到 $n$ 阶的导数连续、内部的 $n+1$ 阶导数存在，适用范围更广。

**佩亚诺余项。** 固定 $n\ge1$，若在中心的一个闭邻域上满足本章条件，可取统一的 $L$。将误差界除以 $|h|^n$，右边为 $L|h|/(n+1)!$，随 $h\to0$ 趋零，所以 $R_n=o(h^n)$。@ref(thm-calc-taylor-peano, text="佩亚诺公式") 本身只需 $f^{(n-1)}$ 在中心附近存在且在中心可导，无须再多求一阶导数。

若固定 $x$ 而让 $n$ 增大，各阶导数的界也会变。要断言函数等于它的 @ref(sec-calc-taylor-series, text="泰勒级数")，还得证明这时 $R_n(x;a)\to0$。

## 用权重估计误差 {#sec-calc-ibp-error}

::: example {#exa-calc-ibp-log title="给对数近似夹出上下界"}
对 $h>0$，用 $h$ 近似 $\ln(1+h)$。取 $f(t)=\ln(1+t)$，$a=0$。由 $f''(t)=-1/(1+t)^2$ 得

$$
h-\ln(1+h)=\int_0^h\frac{h-t}{(1+t)^2}\dif t.
$$ {numbered=false}

在 $[0,h]$ 上，把 $1/(1+t)^2$ 分别换成最小值 $1/(1+h)^2$ 与最大值 $1$。因 $\int_0^h(h-t)\dif t=h^2/2$，得到

$$
\frac{h^2}{2(1+h)^2}
\le h-\ln(1+h)\le\frac{h^2}2.
$$ {numbered=false}

估计值偏大，且已知偏大量的范围。例如 $h=1/10$ 时，偏大量在 $1/242$ 与 $1/200$ 之间。
:::

::: example {#exa-calc-ibp-sine title="导数在起点消失时"}
用 $x$ 近似 $\sin x$，取 $x>0$。若只用 $|\sin t|\le1$，一次余项界为 $x^2/2$。但 $f''(0)=0$，在起点附近用 $1$ 代替 $|\sin t|$ 很粗。由中值定理 $|\sin t|\le t$（$t\ge0$），故

$$
\begin{aligned}
|x-\sin x|
&\le\int_0^x(x-t)t\dif t\\
&=\frac{x^3}2-\frac{x^3}3=\frac{x^3}6.
\end{aligned}
$$ {numbered=false}

由奇性，负半轴上只要把右边换成 $|x|^3/6$。在 $x=0.1$ 弧度处，误差至多 $1/6000$。同一多项式也恰好是正弦的二次泰勒多项式，用二次拉格朗日余项可独立核对。
:::

::: exercise {#ex-calc-ibp-exp title="二次近似在哪一侧偏大"}
用 $1+h+h^2/2$ 近似 $\mathrm e^h$。在 $-1/2\le h\le0$ 上，判断误差方向并证明绝对误差不超过 $1/48$。换成 $0<h\le1/2$ 后，原来的上界还能保证吗？

**提示**　比较 $\mathrm e^{sh}$ 与 $1$，并检查 $h^3$ 的符号。
:::

::: solution {fold="closed"}
由 @ref(eq-calc-rem-average)，$R_2=h^3B_2/6$。左侧区间上 $0<B_2\le1$，余项非正，故近似值不小于真值，绝对误差至多 $(1/2)^3/6=1/48$。右侧区间上，除 $s=0$ 外都有 $\mathrm e^{sh}>1$，故 $B_2>1$。近似值偏小，且在 $h=1/2$ 处误差严格大于 $1/48$。这时可用 $\mathrm e^{1/2}/48$ 作统一上界。
:::

先做 @ref(ex-calc-33)、@ref(ex-calc-37) 和 @ref(ex-calc-291) 至 @ref(ex-calc-298)。配合 @ref(ch-lab-03-integrals, text="一元积分实验") 第 13–15 组，检验边界项、加速时机和反向展开。下一章将用 @ref(eq-calc-rat-recur, text="另一个降次公式") 处理二次因子的幂。以后还会用分部积分研究 @ref(eq-calc-wallis, text="正弦幂积分的递推")。
