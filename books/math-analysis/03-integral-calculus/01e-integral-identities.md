---
id: ch-calc-integral-identities
title: 定积分的对称性、积分中值定理与华里士公式
---

# 定积分的对称性、积分中值定理与华里士公式

计算

$$
I=\int_0^1\frac{x^2}{x^2+(1-x)^2}\dif x.
$$ {numbered=false}

分母是两个平方的和，不会为零。按上一章的办法，可以先做除法，再把分母配方。不过在动手前，先看 $x=1/4$ 与 $x=3/4$ 这两点。被积函数在这两点的值分别是 $1/10$ 与 $9/10$。和恰好为 $1$，是巧合吗？

记被积函数为 $f$。把 $x$ 换成 $1-x$，分母的两项互换，分子则从第一项变成第二项。因此对每个 $x\in[0,1]$ 都有

$$
f(x)+f(1-x)=1.
$$ {numbered=false}

![单位正方形内一条递增曲线通过中心。在四分之一和四分之三处画出两根竖线，长度分别为十分之一和十分之九](../assets/figures/calc-reflect.svg) {#fig-calc-reflect caption="绕正方形中心旋转半周，曲线与自身重合，曲线下方的区域恰好填满上方的区域。两根竖线的长度之和等于正方形的边长。"}

几何上看，曲线把正方形分成面积相等的两块。要用积分证明这一点，关键在于说明从右往左读这些函数值时，为什么得到的仍是同一个积分。

## 把区间上的点两两配对 {#sec-calc-reflect}

### 区间再现公式

::: proposition {#prop-calc-symmetry-wallis title="区间反射与区间再现公式（King’s rule）"}
设 $a<b$，$f$ 在 $[a,b]$ 上黎曼可积。记 $r(x)=a+b-x$。则 $f(r(x))$ 在同一区间上也黎曼可积，且

$$
\begin{aligned}
&\int_a^b f(x)\dif x\\
&\quad=\int_a^b f(r(x))\dif x.
\end{aligned}
$$ {#eq-calc-reflect}
:::

::: proof
先看连续情形。作代换 $t=a+b-x$，从 $x=a$ 到 $x=b$，$t$ 从 $b$ 减到 $a$。由 @ref(eq-calc-sub, text="定积分换元公式")，

$$
\begin{aligned}
\int_a^b f(r(x))\dif x
&=-\int_b^a f(t)\dif t\\
&=\int_a^b f(t)\dif t.
\end{aligned}
$$ {numbered=false}

对一般黎曼可积函数，直接考察 @ref(eq-calc-tagged-sum, text="带标记的黎曼和")。任取一个划分，每段 $[u,v]$ 上选点 $\eta$。反射后得到小区间 $[r(v),r(u)]$，标记点为 $r(\eta)$。由于

$$
r(u)-r(v)=v-u,
$$ {numbered=false}

每段的长度不变。反射后各段次序颠倒，重新从左到右排列仍是 $[a,b]$ 的一个划分，细度也不变。于是 $f\circ r$ 的每个黎曼和都恰好是 $f$ 在反射后划分上的黎曼和。细度趋零时，后者与取样无关地趋于 $\int_a^b f$，故前者也有同一个极限。
:::

将原式和反射后的式子相加再除以 $2$，得到

$$
\begin{aligned}
&\int_a^b f(x)\dif x\\
&=\frac12\int_a^b\big(f(x)+f(r(x))\big)\dif x.
\end{aligned}
$$ {#eq-calc-reflect-pair}

现在回到章首。括号里恒为 $1$，所以 $2I=\int_0^1 1\dif x=1$，即 $I=1/2$。积分限给出的配对使我们省去了求原函数这一步。

::: example {#exa-calc-reflect-exp title="对称点上的指数互为倒数"}
设 $h>0$。求 $\int_{-h}^h(1+\mathrm e^x)^{-1}\dif x$。这里 $r(x)=-x$，且

$$
\begin{aligned}
&\frac1{1+\mathrm e^x}+\frac1{1+\mathrm e^{-x}}\\
&\quad=\frac{1+\mathrm e^x}{1+\mathrm e^x}=1.
\end{aligned}
$$ {numbered=false}

积分等于区间长度的一半，即 $h$。被积函数本身既非奇函数也非偶函数，减去常数 $1/2$ 后却是奇函数。
:::

### 奇偶性与平移后的中心

记 $c=(a+b)/2$，$d=(b-a)/2$。左右两半分别平移或反射到 $[0,d]$，可得

$$
\begin{aligned}
&\int_a^b f(x)\dif x\\
&=\int_0^d\big(f(c-t)+f(c+t)\big)\dif t.
\end{aligned}
$$ {numbered=false}

这里用到了 @ref(thm-calc-riemann-add, text="区间可加性")。平移与反射一样，都保留小区间的长度和划分的细度。

若 $f(c-t)=f(c+t)$，两半积分相等，算一半再加倍即可。若 $f(c-t)=-f(c+t)$，两半积分相消。特别地，在 $[-d,d]$ 上，

$$
\begin{aligned}
&\int_{-d}^d f(x)\dif x\\
&=\begin{cases}
2\int_0^d f(x)\dif x,& f\text{ 为偶函数},\\
0,& f\text{ 为奇函数}.
\end{cases}
\end{aligned}
$$ {numbered=false}

应用这些公式之前，必须确认积分存在。$1/x$ 在原点两侧取相反值，却在零点附近无界，不能据此断言它在 $[-1,1]$ 上的通常积分为零。对称截去两侧等长的小段属于后面的 @ref(def-calc-improper-integral, text="反常积分") 与主值问题。

::: exercise {#ex-calc-reflect-center title="中心不在原点"}
计算 $\int_1^5\big(7+(x-3)\mathrm e^{(x-3)^2}\big)\dif x$。若把右端改为 $6$，还能把含指数的部分直接消掉吗？

**提示**　围绕 $3$ 比较等距两点。
:::

::: solution {fold="closed"}
在 $[1,5]$ 上，$3-t$ 与 $3+t$ 处的指数相同，系数相反。含指数的部分积分为零，常数项给出 $7(5-1)=28$。换成 $[1,6]$ 后还多出 $[5,6]$，这一段上含指数的项为正，其积分为 $(\mathrm e^9-\mathrm e^4)/2$，不能消去。
:::

### 反射使一次因子变成常数

设 $w$ 连续，且 $w(a+b-x)=w(x)$。令 $J=\int_a^b xw(x)\dif x$。对整个被积函数作反射得

$$
\begin{aligned}
J&=\int_a^b(a+b-x)w(x)\dif x\\
&=(a+b)\int_a^b w(x)\dif x-J.
\end{aligned}
$$ {numbered=false}

所以

$$
\begin{aligned}
&\int_a^b xw(x)\dif x\\
&\quad=c\int_a^b w(x)\dif x.
\end{aligned}
$$ {#eq-calc-reflect-moment}

也可以直接看出 $(x-c)w(x)$ 关于中心的两侧相消。这里没有除以 $\int_a^b w$，所以即使 $w$ 变号或者积分为零，等式仍然成立。

::: example {#exa-calc-reflect-sine title="正弦相同的两个角"}
若 $f$ 在 $[0,1]$ 上连续，则 $w(x)=f(\sin x)$ 在 $[0,\pi]$ 上满足 $w(\pi-x)=w(x)$。于是

$$
\begin{aligned}
&\int_0^\pi x f(\sin x)\dif x\\
&\quad=\frac\pi2\int_0^\pi f(\sin x)\dif x.
\end{aligned}
$$ {#eq-calc-reflect-sine}

取 $f(u)=u^2$，由 $\sin^2 x=(1-\cos 2x)/2$ 得 $\int_0^\pi\sin^2 x\dif x=\pi/2$，故 $\int_0^\pi x\sin^2 x\dif x=\pi^2/4$。一次因子 $x$ 已被它与反射点的平均值取代。
:::

::: exercise {#ex-calc-reflect-square title="能把二次因子也换成中心值吗"}
设 $w$ 连续、非负且关于 $c$ 对称。比较 $\int_a^b x^2w(x)\dif x$ 和 $c^2\int_a^b w(x)\dif x$，其中 $a<b$。若 $w$ 不恒为零，二者能相等吗？

**提示**　把 $x^2$ 按 $x-c$ 展开。
:::

::: solution {fold="closed"}
展开 $x^2=c^2+2c(x-c)+(x-c)^2$，中间一项乘以 $w$ 后积分为零。两式之差为 $\int_a^b(x-c)^2w(x)\dif x\ge0$。若 $w$ 不恒为零，由连续性，存在一小段使 $w>0$，其中能找到异于 $c$ 的点。因此被积函数连续非负且不恒为零，由 @ref(ex-calc-270) 可知差严格为正。
:::

## 一个周期从哪里算起 {#sec-calc-period-integral}

反射把积分区间翻转过来。周期性则允许把区间平移。长度恰为一个周期时，起点可以任意选择。

::: proposition {#prop-calc-period-integral title="一个周期上的积分与起点无关"}
设 $T>0$，$f$ 在实线上满足 $f(x+T)=f(x)$，且在每个有界闭区间上黎曼可积。则对任意 $a\in\RR$，

$$
\begin{aligned}
&\int_a^{a+T}f(x)\dif x\\
&\quad=\int_0^T f(x)\dif x.
\end{aligned}
$$ {#eq-calc-period-integral}
:::

::: proof
记 $A(x)=\int_0^x f(t)\dif t$。由带方向的区间可加性，

$$
\begin{aligned}
&A(a+T)\\
&=A(T)+\int_T^{a+T} f(t)\dif t\\
&=A(T)+\int_0^a f(s+T)\dif s\\
&=A(T)+A(a).
\end{aligned}
$$ {numbered=false}

第二步把整个区间平移 $-T$。这一步也适用于 $a<0$，只要保留积分方向。移项得 $A(a+T)-A(a)=A(T)$，即为所求。
:::

若 $f$ 连续，也可以直接对 $A(a+T)-A(a)$ 求导。由 @ref(thm-calc-ftc, text="微积分基本定理")，导数为 $f(a+T)-f(a)=0$。这给出了另一种证明，也解释了 @ref(ex-calc-266, text="周期函数的原函数") 的结论。$A$ 以 $T$ 为周期，当且仅当一个周期上的积分为零。

::: example {#exa-calc-period-abs title="先认出绝对值改变了周期"}
对任意实数 $a$，求 $\int_a^{a+3\pi}|\sin x|\dif x$。因为 $|\sin(x+\pi)|=|\sin x|$，可以取 $T=\pi$。区间恰能拆成三个整周期，每个周期的积分都是 $\int_0^\pi\sin x\dif x=2$，故总和为 $6$。
:::

::: exercise {#ex-calc-period-converse title="从积分反推周期"}
设 $f$ 在实线上连续，$T>0$。若 $\int_a^{a+T} f(x)\dif x$ 对所有实数 $a$ 都取同一个值，证明 $T$ 是 $f$ 的周期。若只要求黎曼可积，结论是否仍成立？

**提示**　先对起点求导，再考虑改变一点的函数值。
:::

::: solution {fold="closed"}
连续时，对起点求导得 $f(a+T)-f(a)=0$，故结论成立。若令 $f(0)=1$，其余点处 $f(x)=0$，则每个有界闭区间上的积分都是零，因为单点改值不改变黎曼积分。但对任意 $T>0$，$f(T)\ne f(0)$，所以不能反推周期性。
:::

## 加权平均能否在某一点取到 {#sec-calc-weighted-mean}

一根细杆占据区间 $[a,b]$，位置 $x$ 处的线密度为 $g(x)\ge0$，温度为 $f(x)$。按长度求平均时，等长的两段所占的分量相同。若按质量平均，长度为 $\Delta x$ 的小段所占的分量就近似为 $g(x)\Delta x$。于是总质量 $W=\int_a^b g(x)\dif x$ 为正时，按质量计算的平均温度为

$$
\overline f_g=\frac1W\int_a^b f(x)g(x)\dif x.
$$ {numbered=false}

这个数一定是杆上某处的温度吗？关键在于两件事。权重的符号决定平均值能否留在最低温度与最高温度之间，温度的连续性保证中间的温度都能取到。

::: theorem {#thm-calc-weighted-mean title="积分第一中值定理"}
设 $a<b$，$f,g$ 在 $[a,b]$ 上连续，且 $g$ 在整个区间上不变号，即 $g\ge0$ 或 $g\le0$。则存在 $\xi\in(a,b)$ 使

$$
\begin{aligned}
&\int_a^b f(x)g(x)\dif x\\
&\quad=f(\xi)\int_a^b g(x)\dif x.
\end{aligned}
$$ {#eq-calc-weighted-mean}

特别地，令 $g\equiv1$，得

$$
\frac1{b-a}\int_a^b f(x)\dif x=f(\xi).
$$ {#eq-calc-integral-mean}
:::

::: proof
若 $g\le0$，把它换成 $-g$，等式两边同时变号即可。只需证明 $g\ge0$ 的情形。

若 $W=0$，连续非负函数 $g$ 只能恒为零，否则它在某个小区间上有正的下界，积分就为正。此时等式两边均为零，任意内点都可以，但不能把它写成两个积分的商。

设 $W>0$。由最值定理，$f$ 在闭区间上有最小值 $m$ 与最大值 $M$。逐点有 $mg\le fg\le Mg$，由 @ref(prop-calc-riemann-order, text="积分的保序性") 得

$$
mW\le\int_a^b fg\dif x\le MW.
$$ {numbered=false}

除以 $W$，得 $m\le\overline f_g\le M$。若两个不等号都严格，则在取到最小值和最大值的两点之间，由 @ref(thm-calc-ivt, text="介值定理") 得到一个内点 $\xi$ 满足 $f(\xi)=\overline f_g$。

若 $\overline f_g=m$，则 $(f-m)g$ 连续非负且积分为零，所以处处为零。因 $W>0$ 且 $g$ 连续，必有内点 $\xi$ 满足 $g(\xi)>0$。在该点只能有 $f(\xi)=m$。若 $\overline f_g=M$，对 $(M-f)g$ 作同样的论证。这也包括 $m=M$ 的情形。
:::

普通平均值公式还可以由微分中值定理得到。对 $F(x)=\int_a^x f(t)\dif t$，割线斜率为积分平均值，而某个内点的切线斜率为 $F'(\xi)=f(\xi)$。加权情形的证明则允许 $g$ 在一整段上为零。

::: example {#exa-calc-mean-rod title="同一根杆上的两种平均值"}
取 $[0,1]$ 上的温度 $f(x)=x^2$ 和线密度 $g(x)=2x$。按长度平均，得 $\int_0^1 x^2\dif x=1/3$，对应的位置为 $1/\sqrt3$。按质量平均，因总质量为 $1$，有

$$
\overline f_g=\int_0^1 2x^3\dif x=\frac12.
$$ {numbered=false}

对应的位置变成 $1/\sqrt2$。右端较热也较重，所以按质量平均的结果更大。两次取到平均值的位置都不是区间中点。这里位置唯一是因为 $x^2$ 在此区间严格递增。
:::

::: example {#exa-calc-mean-signed title="总权重为正仍可能失效"}
在 $[0,1]$ 上取 $f(x)=x$、$g(x)=5x-2$。权函数在 $2/5$ 处变号。计算得

$$
\begin{aligned}
\int_0^1 g(x)\dif x&=\frac52-2=\frac12,\\
\int_0^1 xg(x)\dif x&=\frac53-1=\frac23.
\end{aligned}
$$ {numbered=false}

两者相除，要求 $f(\xi)=4/3$，超出了 $f$ 的值域。问题出在 $g<0$ 的区域上，乘以 $g$ 会使原来的不等号反向。
:::

::: exercise {#ex-calc-mean-zero title="两种积分为零的情形"}
仍取 $[0,1]$ 和 $f(x)=x$。比较 $g\equiv0$ 与 $g(x)=2x-1$。两者的积分都为零，是否都能找到满足 @ref(eq-calc-weighted-mean) 的点？

**提示**　直接比较等式两边，不作除法。
:::

::: solution {fold="closed"}
$g\equiv0$ 时，两边都为零，每个内点都合适。若 $g(x)=2x-1$，右边恒为零，左边为 $\int_0^1(2x^2-x)\dif x=2/3-1/2=1/6$，无论怎样选点都不能相等。第二个权函数的正负部分互相抵消，乘上 $x$ 后抵消关系被破坏。
:::

回看 @ref(eq-calc-rem-average, text="泰勒积分余项中的加权平均")。其中 $w_n(s)=(n+1)(1-s)^n$ 连续非负且积分为 $1$。因此当 $f^{(n+1)}$ 连续时，平均值就是某个 $0<s<1$ 处的 $f^{(n+1)}(a+sh)$。只要 $h\ne0$，点 $a+sh$ 就严格介于 $a$ 与 $a+h$ 之间，无论步长是正是负。

## 从正弦幂的积分到华里士公式 {#sec-calc-wallis}

### 分部一次，指数降低两阶

上一章用倍角公式计算了四次幂的积分。若要求正弦的一百次幂在四分之一周期内的积分，逐次降幂会产生许多不同频率的项。换一个目标，先把一百次幂的积分与九十八次幂的积分联系起来。

对整数 $n\ge0$，令

$$
I_n=\int_0^{\pi/2}\sin^n x\dif x.
$$ {#eq-calc-wallis-def}

零次幂按常数 $1$ 处理。用 @ref(eq-calc-reflect) 作反射 $x\mapsto\pi/2-x$，得

$$
I_n=\int_0^{\pi/2}\cos^n x\dif x.
$$ {numbered=false}

先算出两个初值 $I_0=\pi/2$、$I_1=[-\cos x]_0^{\pi/2}=1$。

::: proposition {#prop-calc-wallis-step title="正弦幂积分的递推"}
对整数 $n\ge2$，

$$
I_n=\frac{n-1}{n}I_{n-2}.
$$ {#eq-calc-wallis-step}
:::

::: proof
将 $\sin^n x$ 拆成 $\sin^{n-1}x$ 与 $\sin x$，让后一项与 $\dif x$ 一起积分。在 @ref(eq-calc-ibp, text="分部积分公式") 中取 $u=\sin^{n-1}x$、$v=-\cos x$，则 $u'=(n-1)\sin^{n-2}x\cos x$。上端 $\cos(\pi/2)=0$，下端 $\sin^{n-1}0=0$，故边界项为零。剩下

$$
\begin{aligned}
&I_n\\
&=(n-1)\!\int_0^{\pi/2}\!\sin^{n-2}x\cos^2x\dif x\\
&=(n-1)(I_{n-2}-I_n).
\end{aligned}
$$ {numbered=false}

第二步用 $\cos^2x=1-\sin^2x$。把右边的 $-(n-1)I_n$ 移到左边，得到 $nI_n=(n-1)I_{n-2}$，即得递推式。
:::

若 $n=1$，此时 $u$ 恒为 $1$，下端乘积等于 $-1$，边界项恰好给出整个积分。不能把 $n=1$ 代入递推式，更不能用系数为零来忽略没有定义的 $I_{-1}$。

### 两个初值分别确定一列数

一次递推跨过两个指数，所以偶数阶最终回到 $I_0$，奇数阶最终回到 $I_1$。用**双阶乘**记下每次隔一个整数的连乘。规定 $0!!=1!!=1$，对 $k\ge2$ 定义 $k!!=k(k-2)!!$。例如 $6!!=6\cdot4\cdot2$，$5!!=5\cdot3\cdot1$。

::: theorem {#thm-calc-wallis title="华里士积分公式（Wallis 公式，又称点火公式）"}
正弦幂与余弦幂在 $[0,\pi/2]$ 上的积分可按指数的奇偶性分别写出。下式第一行取整数 $m\ge1$，第二行取整数 $m\ge0$。

$$
\begin{aligned}
I_{2m}&=\frac{(2m-1)!!}{(2m)!!}\frac\pi2,\\
I_{2m+1}&=\frac{(2m)!!}{(2m+1)!!}.
\end{aligned}
$$ {#eq-calc-wallis}
:::

::: proof
对 $m\ge1$，逐次应用递推式，

$$
\begin{aligned}
I_{2m}&=I_0\prod_{k=1}^m\frac{2k-1}{2k},\\
I_{2m+1}&=I_1\prod_{k=1}^m\frac{2k}{2k+1}.
\end{aligned}
$$ {numbered=false}

第一行的分子从 $1$ 连乘奇数到 $2m-1$，分母从 $2$ 连乘偶数到 $2m$。第二行的分子恰是第一行的分母，分母则从 $3$ 连乘奇数到 $2m+1$。将这些乘积写成双阶乘，代入初值即得。$n=1$ 时，奇数公式直接给出 $0!!/1!!=1$，也与初值一致。
:::

::: example {#exa-calc-wallis-check title="偶数阶和奇数阶的结果"}
按递推式，

$$
\begin{aligned}
I_2&=\tfrac12 I_0=\pi/4,\\
I_4&=\tfrac34 I_2=3\pi/16,\\
I_3&=\tfrac23 I_1=2/3,\\
I_5&=\tfrac45 I_3=8/15.
\end{aligned}
$$ {numbered=false}

由反射与对称性，$\int_0^\pi\cos^4 x\dif x=2I_4=3\pi/8$。这与 @ref(ex-calc-trig-fourth, text="降幂公式的计算") 相符。
:::

::: exercise {#ex-calc-wallis-mixed title="多出一个余弦平方"}
计算 $\int_0^{\pi/2}\sin^6 x\cos^2 x\dif x$。进一步写出把 $6$ 换成任意非负整数 $n$ 后的结果。

**提示**　先用余弦平方把原式化成两个指数相差两阶的正弦幂积分之差。
:::

::: solution {fold="closed"}
一般地，由 $\cos^2x=1-\sin^2x$，所求为

$$
\begin{aligned}
I_n-I_{n+2}
&=\left(1-\frac{n+1}{n+2}\right)I_n\\
&=\frac{I_n}{n+2}.
\end{aligned}
$$ {numbered=false}

取 $n=6$，由 $I_6=(5/6)I_4=5\pi/32$，所求为 $5\pi/256$。
:::

## 相邻的积分怎样夹住圆周率 {#sec-calc-wallis-product}

递推式告诉我们同一奇偶性的两项怎样比较。要把含 $\pi$ 的偶数阶和不含 $\pi$ 的奇数阶联系起来，可以直接比较图形。对 $0<x<\pi/2$ 有 $0<\sin x<1$，每多乘一次正弦，函数值都会减小。

![在零到直角之间，正弦三次幂、四次幂、五次幂从上到下排列，三条曲线只在两端重合](../assets/figures/calc-wallis.svg) {#fig-calc-wallis caption="在每个内点，四次幂的高度介于三次幂和五次幂之间。上下两条曲线的积分之比由递推式给出，中间曲线的积分含有圆周率。"}

::: theorem {#thm-calc-wallis-product title="华里士乘积与有限步的误差界"}
对整数 $m\ge1$，记

$$
W_m=\prod_{k=1}^m\frac{4k^2}{4k^2-1}.
$$ {#eq-calc-wallis-product}

则

$$
W_m<\frac\pi2<\frac{2m+1}{2m}W_m.
$$ {#eq-calc-wallis-bounds}

特别地，$\lim_{m\to\infty}W_m=\pi/2$。
:::

::: proof
对相邻三项积分，因被积函数之差在内部连续且严格为正，有

$$
I_{2m+1}<I_{2m}<I_{2m-1}.
$$ {numbered=false}

由 @ref(eq-calc-wallis-step)，$I_{2m+1}=2m I_{2m-1}/(2m+1)$。把右端的 $I_{2m-1}$ 写成 $I_{2m+1}$ 的倍数，再将不等式各项同除以正数 $I_{2m}$，整理得

$$
\frac{2m}{2m+1}<\frac{I_{2m+1}}{I_{2m}}<1.
$$ {numbered=false}

把 @ref(eq-calc-wallis) 的两种表达式代入中项，

$$
\begin{aligned}
&\frac{I_{2m+1}}{I_{2m}}\\
&=\frac2\pi\frac{((2m)!!)^2}{(2m+1)!!(2m-1)!!}\\
&=\frac2\pi W_m.
\end{aligned}
$$ {numbered=false}

最后一步把分母中从 $3$ 开始和从 $1$ 开始的两列奇数逐项相乘。第 $k$ 对的乘积为 $(2k+1)(2k-1)=4k^2-1$，对应的分子为 $(2k)^2$。代回不等式并整理即得上下界。又 $0<\pi/2-W_m<W_m/(2m)<\pi/(4m)$，右端趋于零，由 @ref(thm-calc-seq-squeeze, text="数列的夹逼定理") 得所述极限。
:::

::: exercise {#ex-calc-wallis-bounds title="前三个因子给出多宽的区间"}
用 $W_3$ 给出 $\pi$ 的有理数上下界，并计算区间的宽度。

**提示**　先求 $\pi/2$ 的界，再把两端都乘以 $2$。
:::

::: solution {fold="closed"}
前三个因子的积为 $(4/3)(16/15)(36/35)=256/175$。故

$$
\frac{512}{175}<\pi<\frac{512}{150}.
$$ {numbered=false}

宽度为 $W_3/3=256/525$。一般地，$\pi$ 的上下界之差为 $W_m/m$。因为 $W_m\to\pi/2$，增加到两倍的因子数，区间宽度大约减半。
:::

先做 @ref(ex-calc-38) 和 @ref(ex-calc-307) 至 @ref(ex-calc-314)。在 @ref(ch-lab-03-integrals, text="一元积分实验") 第 19–21 组中，比较配对取样、权重变号与华里士乘积的误差。下一章讨论 @ref(def-calc-improper-integral, text="反常积分")，其中对称截断与两侧独立取极限的差别尤其重要。
