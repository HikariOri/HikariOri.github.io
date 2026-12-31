---
id: ch-calc-rational-trig
title: 有理函数与三角函数的积分
---

# 有理函数与三角函数的积分

把分母中的常数从 $1$ 改成 $0$，再改成 $-1$，下面三个积分的算法会怎样变？

$$
\int\frac{\dif x}{x^2+1},\quad
\int\frac{\dif x}{x^2},\quad
\int\frac{\dif x}{x^2-1}.
$$ {numbered=false}

第一题的一个原函数是 $\arctan x$，第二题可以直接用幂函数公式得到 $-1/x$。第三题的分母有两个不同的实根。把两个简单分式相减，便能凑出常数分子，

$$
\frac1{x-1}-\frac1{x+1}=\frac{2}{x^2-1}.
$$ {numbered=false}

因此第三题只需求两个对数的差。这就解释了 @ref(tab-calc-inverse-integrals, text="第一章积分表") 中平方和与平方差的原函数为什么形状不同。

![同一条抛物线上下平移后，分别与横轴没有交点、在原点相切、在负一和一处相交](../assets/figures/calc-rat-roots.svg) {#fig-calc-rat-roots caption="这里画的是分母。看它在实轴上有没有零点、零点是否重合，再决定能否拆成不同的一次因子。"}

若分母同时含有一次因子、重因子和没有实根的二次因子，能不能仍把积分拆成几种基本类型？先解决这个问题。之后再把圆上的点用一条直线的斜率表示，许多三角函数的积分也就归入同一类。

## 从一个分式拆出几个简单分式 {#sec-calc-rat-split}

### 先做除法，保留原来的定义域

设 $P,Q$ 为实系数多项式，$Q$ 不是零多项式。**有理函数**在这里按给定表达式 $P(x)/Q(x)$ 讨论，先记下使 $Q(x)=0$ 的所有实数。在余下的每个区间上分别求原函数。

由 @ref(math-algebra::thm-alg-poly-division, text="多项式带余除法")，可唯一地写成

$$
\begin{aligned}
P&=SQ+R,\\
\frac P Q&=S+\frac R Q.
\end{aligned}
$$ {numbered=false}

余式 $R$ 为零或次数小于 $Q$ 的次数。多项式 $S$ 逐项积分，余下只需处理**真分式**。这一步也能检查答案。真分式在 $|x|\to\infty$ 时趋于零，若原分式不趋于零，就不可能只用有限个真分式相加还原它。

::: example {#exa-calc-rat-divide title="先取出多项式部分"}
计算 $\int (x^3+2x+1)/(x^2+1)\dif x$。用 $x$ 乘分母，再从分子减去这个乘积，余下 $x+1$。于是

$$
\begin{aligned}
&\frac{x^3+2x+1}{x^2+1}\\
&\quad=x+\frac{x}{x^2+1}+\frac1{x^2+1}.
\end{aligned}
$$ {numbered=false}

中间一项的分子是分母导数的一半，最后一项给出反正切。全体原函数为

$$
\begin{aligned}
&\frac{x^2}2+\frac12\ln(x^2+1)\\
&\quad+\arctan x+C.
\end{aligned}
$$ {numbered=false}

这里 $x^2+1>0$，一个常数就能表示整条实线上的自由度。
:::

::: exercise {#ex-calc-rat-hole title="约分能否把两段接起来"}
求 $(x^2-1)/(x-1)$ 在原定义域上的全体原函数。若要求原函数能连续延拓到 $x=1$，答案有何变化？

**提示**　先写出约分前排除的点。
:::

::: solution {fold="closed"}
在 $x<1$ 和 $x>1$ 两段上，被积函数都等于 $x+1$，故原函数均为 $x^2/2+x$ 加常数。由 @ref(thm-calc-primitive-family, text="区间上的原函数族")，两段的常数可以独立选取。左右极限分别为 $3/2$ 加相应的常数，所以连续延拓当且仅当两个常数相等。此时补上这个共同极限，就得到多项式 $x+1$ 在实线上的一个原函数。
:::

### 不同的实根与重复的实根

把真分式拆成分母只含一种不可约因子的幂、分子次数低于该因子次数的分式之和，称为**部分分式分解**（partial fraction decomposition）。

::: example {#exa-calc-rat-simple title="为什么可以代入分母的零点"}
求 $\int_0^1\frac{2x+3}{(x+1)(x+3)}\dif x$。试写

$$
\begin{aligned}
&\frac{2x+3}{(x+1)(x+3)}\\
&\quad=\frac A{x+1}+\frac B{x+3}.
\end{aligned}
$$ {numbered=false}

通分以后，要求的是多项式恒等式

$$
2x+3=A(x+3)+B(x+1).
$$ {numbered=false}

这个等式在 $x=-1,-3$ 仍有意义。分别代入得 $1=2A$、$-3=-2B$。两边至多一次，在两点相等就恒等。代回原积分得

$$
\begin{aligned}
&\frac12[\ln(x+1)]_0^1\\
&\quad+\frac32[\ln(x+3)]_0^1\\
&=\frac12\ln2+\frac32\ln\frac43.
\end{aligned}
$$ {numbered=false}

两处代入只发生在清除分母之后。原分式在这两点从未被赋值。
:::

若有重复的因子，简单照搬这一步只能确定最高次幂所对应的系数。

::: example {#exa-calc-rat-repeat title="重因子为什么要逐次列出"}
考虑 $1/((x-1)^2(x+2))$。为免漏项，写成

$$
\frac A{x-1}+\frac B{(x-1)^2}+\frac D{x+2}.
$$ {numbered=false}

清除分母，得到

$$
\begin{aligned}
1&=A(x-1)(x+2)\\
&\quad+B(x+2)+D(x-1)^2.
\end{aligned}
$$ {numbered=false}

代入 $1,-2$ 得 $B=1/3$、$D=1/9$。比较 $x^2$ 的系数得 $A+D=0$，故 $A=-1/9$。剩下的差至多一次且在两点为零，等式确实成立。若漏列 $A/(x-1)$，二次项就无法抵消。

对各项积分，得到

$$
\frac19\ln\left|\frac{x+2}{x-1}\right|
-\frac1{3(x-1)}+C.
$$ {numbered=false}

这里用到了 $\int(x-1)^{-2}\dif x=-(x-1)^{-1}+C$。常数在 $-2,1$ 隔开的三个区间上各自选取。
:::

::: exercise {#ex-calc-rat-coeff title="再求一次导数"}
不用比较最高次项系数，试对上例清除分母后的恒等式求导，在 $x=1$ 处求出 $A$。为什么仅把 $x=1$ 代入两次没有用？

**提示**　看 $(x-1)^2$ 的一阶导数在 $1$ 处的值。
:::

::: solution {fold="closed"}
求导后为 $0=A(2x+1)+B+2D(x-1)$。代入 $1$ 得 $3A+B=0$，故 $A=-1/9$。重复代入原式只能得到同一个条件 $3B=1$。求导后，含一个 $x-1$ 的项留下了系数，而含两个的项仍为零。
:::

## 分解为何存在且唯一 {#sec-calc-rat-proof}

前面两例可以直接通分验证。遇到更高次的分母时，需要先知道应列出哪些项。以下证明只用多项式除法与互素性，读者也可以先看结论和后面的积分方法。

分子、分母同除以分母的首项系数，使分母成为首一多项式。根据 @ref(thm-ca-fta, text="代数学基本定理")，非常数多项式在复数范围可分解为一次因子的乘积。实系数保证非实根及其共轭根的重数相同，因为对整个因式分解取共轭后多项式不变。把 $h\pm a\mathrm i$（$a>0$）配成一对，得到实因子 $(x-h)^2+a^2$。于是只需考虑实一次因子和没有实根的实二次因子。以下结论从已经给出的分解出发。

::: theorem {#thm-calc-rat-parts title="实有理函数的部分分式分解"}
设 $Q=q_1^{m_1}\cdots q_r^{m_r}$，其中 $r\ge1$，$q_i$ 是两两不同的首一实不可约多项式，$m_i$ 为正整数。若 $\deg R<\deg Q$，则有唯一分解

$$
\frac RQ=\sum_{i=1}^r\sum_{j=1}^{m_i}
\frac{A_{ij}}{q_i^j}.
$$ {#eq-calc-rat-parts}

每个 $A_{ij}$ 都是次数低于 $q_i$ 的多项式。这里约定零多项式的次数为 $-\infty$，所以也允许某些分子为零。也就是说，一次因子的每个幂上放常数，二次因子的每个幂上放至多一次的多项式。
:::

::: proof
**先分开互素的分母。** 设 $Q=UV$，$U,V$ 互素。由 @ref(math-algebra::prop-alg-poly-bezout, text="多项式贝祖等式")，有多项式 $L,M$ 使 $LU+MV=1$。我们要找

$$
R=AV+BU
$$ {numbered=false}

且 $\deg A<\deg U$、$\deg B<\deg V$。把 $RM$ 除以 $U$，写成 $RM=HU+A$。于是

$$
\begin{aligned}
R&=RLU+RMV\\
&=AV+(RL+HV)U.
\end{aligned}
$$ {numbered=false}

令 $B=RL+HV$。因 $R$ 和 $AV$ 的次数都小于 $\deg U+\deg V$，$BU=R-AV$ 也满足这一限制，故 $\deg B<\deg V$。两边除以 $UV$ 就得 $A/U+B/V$。

若另有一组 $A_1,B_1$，两式相减可知 $U$ 整除 $(A-A_1)V$。把 $LU+MV=1$ 乘以 $A-A_1$，左边的两项都能被 $U$ 整除，故 $U$ 整除 $A-A_1$。次数限制迫使 $A=A_1$，进而 $B=B_1$。逐次把一种因子的全部幂与其余部分分开，就唯一得到若干个形如 $N/q^m$ 的真分式。

**再分开同一因子的各次幂。** 用 $q$ 除 $N$，写成 $N=qN_1+A_m$，余式次数低于 $q$。于是

$$
\frac{N}{q^m}=\frac{A_m}{q^m}+\frac{N_1}{q^{m-1}}.
$$ {numbered=false}

因 $\deg N<m\deg q$，有 $\deg N_1<(m-1)\deg q$。重复除法直到最后一个分子次数低于 $q$。每一步的余式都是唯一的，反过来将各项通分，最高次幂上的分子必是第一步的余式，依次类推。故分解存在且唯一。
:::

::: exercise {#ex-calc-rat-form title="只列形式，不解方程"}
分母为 $(x-2)^2(x^2+1)^2$。给出真分式分解的一般形式，数一数有几个待定系数。为什么不能把二次因子上面的分子都限制为常数？

**提示**　单独考察 $x/(x^2+1)$ 的分解。
:::

::: solution {fold="closed"}
应列

$$
\begin{aligned}
&\frac A{x-2}+\frac B{(x-2)^2}\\
&\quad+\frac{Cx+D}{x^2+1}
+\frac{Ex+F}{(x^2+1)^2}.
\end{aligned}
$$ {numbered=false}

共六个系数。把 $x/(x^2+1)$ 扩分到题给的分母，就得到一个相应的真分式。由唯一性，它必须有 $C=1$，其余系数为零。只列常数就不能表示这个例子。
:::

## 一次因子和二次因子怎样积分 {#sec-calc-rat-quadratic}

对于一次因子，令 $y=x-h$。分母只有一次幂时，原函数含 $\ln|y|$。对于整数 $j\ge2$，

$$
\int\frac{\dif y}{y^j}=-\frac1{(j-1)y^{j-1}}+C.
$$ {numbered=false}

### 二次因子先配方

设 $q(x)=(x-h)^2+a^2$，$a>0$。任意一次分子都可以拆成

$$
Bx+D=\frac B2 q'(x)+(Bh+D).
$$ {numbered=false}

前一项配合分母 $q^j$，用 $u=q(x)$ 化为刚才的幂或对数。后一项只需计算常数分子，令 $y=x-h$ 后，先从 $j=1$ 开始，

$$
\int\frac{\dif y}{y^2+a^2}
=\frac1a\arctan\frac ya+C.
$$ {numbered=false}

::: example {#exa-calc-rat-quadratic title="一个分式给出两类原函数"}
求 $\int\frac{3x+1}{x^2-2x+5}\dif x$。令 $q=(x-1)^2+4$，则 $3x+1=3(x-1)+4$。因此

$$
\begin{aligned}
&\int\frac{3x+1}{q}\dif x\\
&=\frac32\int\frac{q'}q\dif x+4\int\frac{\dif x}q\\
&=\frac32\ln q+2\arctan\frac{x-1}2+C.
\end{aligned}
$$ {numbered=false}

求导时，反正切项给出 $4/q$，正好补足对数项所缺的常数分子。
:::

### 二次因子有重数时

记 $J_j(y)=\int_0^y(t^2+a^2)^{-j}\dif t$，其中 $j\ge1$、$a>0$。已经知道 $J_1(y)=a^{-1}\arctan(y/a)$。要降低分母的幂次，可以寻找一个求导后同时出现相邻两个幂次的函数。

::: proposition {#prop-calc-rat-recur title="二次因子幂的降次"}
对整数 $j\ge2$，有

$$
\begin{aligned}
&2(j-1)a^2J_j(y)\\
&=\frac y{(y^2+a^2)^{j-1}}\\
&\quad+(2j-3)J_{j-1}(y).
\end{aligned}
$$ {#eq-calc-rat-recur}
:::

::: proof
令 $q=t^2+a^2$。对 $t/q^{j-1}$ 求导，分子会出现 $t^2$，再用 $t^2=q-a^2$ 消去它，

$$
\begin{aligned}
&\frac{\dif}{\dif t}\frac{t}{q^{j-1}}\\
&=\frac1{q^{j-1}}-\frac{2(j-1)t^2}{q^j}\\
&=\frac{2(j-1)a^2}{q^j}-\frac{2j-3}{q^{j-1}}.
\end{aligned}
$$ {numbered=false}

从 $0$ 到 $y$ 积分，左边给出端点差 $y/(y^2+a^2)^{j-1}$。将含 $J_{j-1}$ 的项移到等号左边，即得递推式。
:::

::: example {#exa-calc-rat-square title="平方和的平方"}
取 $a=1,j=2$，由 @ref(eq-calc-rat-recur) 得

$$
J_2(y)=\frac12\left(\frac y{1+y^2}+\arctan y\right).
$$ {numbered=false}

因此 $\int_0^1(1+t^2)^{-2}\dif t=1/4+\pi/8$。用 $t=\tan\theta$ 核对，微分消去两个正割因子，结果为 $\int_0^{\pi/4}\cos^2\theta\dif\theta$。用 $\cos^2\theta=(1+\cos 2\theta)/2$ 积分，得到相同的值。
:::

至此，每个实有理函数在其定义域的各个区间上，都能用有理函数、对数和反正切的有限组合写出原函数。实际计算的难点往往在分母的因式分解，定理并没有给出任意高次方程的根式解法。

::: exercise {#ex-calc-rat-derivative title="同一个重因子，两种分子"}
求 $\int\frac{2x+1}{(1+x^2)^2}\dif x$。哪一部分不需要降次公式？

**提示**　先拆出 $2x$。
:::

::: solution {fold="closed"}
分子 $2x$ 配合 $\dif x$ 是 $\dif(1+x^2)$，这部分的一个原函数是 $-1/(1+x^2)$。分子为 $1$ 的部分用上例的 $J_2$。合并得到

$$
\frac{x-2}{2(1+x^2)}+\frac12\arctan x+C.
$$ {numbered=false}
:::

## 三角幂的奇偶性决定怎样换元 {#sec-calc-trig-powers}

### 正弦和余弦的乘积

先考虑非负整数 $m,n$ 和积分

$$
\int\sin^m x\cos^n x\dif x.
$$ {numbered=false}

若 $m=2k+1$，留下一份 $\sin x\dif x$，把另外 $2k$ 个正弦因子配成 $k$ 对。令 $u=\cos x$，得到

$$
-\int(1-u^2)^ku^n\dif u.
$$ {numbered=false}

若 $n$ 为奇数，同理留出 $\cos x\dif x$，令 $u=\sin x$，这次没有负号。两者都是奇数时，通常从指数较小的那一种中留出一份微分，这样要展开的二项式次数较低。

::: example {#exa-calc-trig-odd title="留下一份微分"}
求 $\int\sin^3 x\cos^4 x\dif x$。令 $u=\cos x$，把 $\sin^3 x$ 写成 $(1-u^2)\sin x$，得

$$
\begin{aligned}
&-\int(1-u^2)u^4\dif u\\
&=-\frac{u^5}5+\frac{u^7}7+C\\
&=-\frac{\cos^5 x}5+\frac{\cos^7 x}7+C.
\end{aligned}
$$ {numbered=false}

若改令 $u=\sin x$，取走一个余弦后还剩 $\cos^3 x$，要从 $1-u^2$ 开平方并判断符号。这里选余弦作新变量便能在整条实线上完成计算。
:::

若 $m,n$ 都为偶数，就没有现成的一份微分。用

$$
\begin{aligned}
\sin^2 x&=\tfrac12(1-\cos 2x),\\
\cos^2 x&=\tfrac12(1+\cos 2x)
\end{aligned}
$$ {numbered=false}

把乘积改写为 $\cos 2x$ 的多项式，次数至多是 $(m+n)/2$。对每一项，奇次幂可按上法处理，正偶次幂继续降幂。幂次逐步下降，角度却在加倍，积分时别漏掉内层导数的倒数。

::: example {#exa-calc-trig-even title="两次倍角与一个常数项"}
因 $2\sin x\cos x=\sin 2x$，

$$
\begin{aligned}
\sin^2x\cos^2x
&=\frac14\sin^2 2x\\
&=\frac{1-\cos4x}8.
\end{aligned}
$$ {numbered=false}

于是

$$
\begin{aligned}
&\int\sin^2x\cos^2x\dif x\\
&\quad=\frac x8-\frac{\sin4x}{32}+C.
\end{aligned}
$$ {numbered=false}

在 $[0,\pi/2]$ 上，正弦项两端都为零，定积分为 $\pi/16$。虽然被积函数有周期，原函数却每过一个周期就增加 $\pi/16$。
:::

::: exercise {#ex-calc-trig-fourth title="四次幂的平均值"}
不用华里士公式，计算 $\int_0^\pi\cos^4 x\dif x$，并求区间上的平均值。

**提示**　将 $\cos^2 x$ 的降幂公式平方，再处理 $\cos^2 2x$。
:::

::: solution {fold="closed"}
由 $(1+\cos2x)^2/4$ 展开并降幂得

$$
\begin{aligned}
\cos^4x&=\frac38+\frac12\cos2x\\
&\quad+\frac18\cos4x.
\end{aligned}
$$ {numbered=false}

两个余弦项的原函数分别为 $\sin2x/4$ 与 $\sin4x/32$，在两端都为零。故积分为 $3\pi/8$，除以区间长 $\pi$ 得平均值 $3/8$。
:::

### 正切和正割的乘积

对非负整数次幂的 $\tan^m x\sec^n x$，在 $\cos x\ne0$ 的区间上，先找 $\sec^2 x\dif x$ 或 $\sec x\tan x\dif x$。

- $n$ 是正偶数时，留下 $\sec^2 x\dif x$，把剩余的正割成对改成 $1+\tan^2 x$，令 $u=\tan x$。
- $m$ 是奇数且 $n\ge1$ 时，留下 $\sec x\tan x\dif x$，把剩余的正切成对改成 $\sec^2 x-1$，令 $u=\sec x$。

例如 $\int\tan^3 x\sec^3 x\dif x$ 用第二种选法化为 $\int(u^2-1)u^2\dif u$，故得 $\sec^5 x/5-\sec^3 x/3+C$。若找不到这两种搭配，可以尝试分部积分，见 @ref(ex-calc-304)。下面还有一种通用的有理化方法。

## 用半角正切把圆上的问题化成有理积分 {#sec-calc-trig-half}

### 用一条直线的斜率表示圆上的点

设 $P=(\cos x,\sin x)$，连接单位圆上的定点 $A=(-1,0)$ 与 $P$。当 $P\ne A$ 时，直线 $AP$ 的斜率为

$$
\begin{aligned}
t&=\frac{\sin x}{1+\cos x}\\
&=\frac{2\sin(x/2)\cos(x/2)}{2\cos^2(x/2)}\\
&=\tan\frac x2.
\end{aligned}
$$ {numbered=false}

![从单位圆最左点 A 连接右上方的 P，直线在纵轴上截得高度 t。圆心角是 x，直线与横轴的夹角是 x 的一半](../assets/figures/calc-rat-half.svg) {#fig-calc-rat-half caption="从 A 到纵轴的水平距离恰为 1，所以截距 t 就是斜率。图中 P 的坐标为 (3/5, 4/5)，斜率为 1/2。圆上只有 A 不能由有限斜率表示。"}

记圆上点的坐标为 $(X,Y)$。把 $Y=t(1+X)$ 代入 $X^2+Y^2=1$ 并提取因子 $X+1$，得

$$
(X+1)\big((1+t^2)X+t^2-1\big)=0.
$$ {numbered=false}

第一根 $X=-1$ 对应定点 $A$。取另一根，再代回直线方程，就给出了正弦和余弦。又 $\dif t/\dif x=(1+t^2)/2$，合起来便是**半角正切代换**，

$$
\begin{aligned}
\sin x&=\frac{2t}{1+t^2},\\
\cos x&=\frac{1-t^2}{1+t^2},\\
\dif x&=\frac{2}{1+t^2}\dif t.
\end{aligned}
$$ {#eq-calc-trig-half}

在 $((2k-1)\pi,(2k+1)\pi)$ 上，$k$ 为整数，$t$ 严格递增，取遍整条实线。若被积函数由 $\sin x,\cos x$ 及实常数经有限次四则运算得到，代入上式后，连同微分就化为 $t$ 的有理式。还要排除原式无定义的点。这个方法针对正弦与余弦的有理式，不能把 $\sin(x^2)$ 等任意含三角函数的表达式都化为有理函数。

### 换元漏掉的点未必是原式的奇点

::: example {#exa-calc-trig-period title="首尾的斜率相同，积分为什么不为零"}
计算

$$
I=\int_0^{2\pi}\frac{\dif x}{2+\cos x}.
$$ {numbered=false}

分母介于 $1$ 与 $3$ 之间，积分一定为正。若只看 $t=\tan(x/2)$ 的端点值，两端都是零。但在 $x=\pi$ 处，$t$ 从左侧趋于正无穷，从右侧趋于负无穷，不能在整个闭区间直接应用 @ref(thm-calc-sub, text="换元公式")。

在不经过 $\pi$ 的每一段上，先计算

$$
\begin{aligned}
2+\cos x&=\frac{3+t^2}{1+t^2},\\
\frac{\dif x}{2+\cos x}&=\frac{2\dif t}{3+t^2}.
\end{aligned}
$$ {numbered=false}

故两段上都可取原函数

$$
\begin{aligned}
H(x)&=\frac2{\sqrt3}\arctan\frac{t}{\sqrt3},\\
t&=\tan(x/2).
\end{aligned}
$$ {numbered=false}

$H(0)=H(2\pi)=0$。由反正切的两端极限，

$$
\begin{aligned}
\lim_{x\to\pi^-}H(x)&=\pi/\sqrt3,\\
\lim_{x\to\pi^+}H(x)&=-\pi/\sqrt3.
\end{aligned}
$$ {numbered=false}

对 $0<\delta<\pi$，先算从 $0$ 到 $\pi-\delta$ 和从 $\pi+\delta$ 到 $2\pi$ 的两个积分。两段的端点差分别为 $H(\pi-\delta)$ 和 $-H(\pi+\delta)$。中间漏掉的积分在 $0$ 与 $2\delta$ 之间，故令 $\delta\to0^+$ 得

$$
I=\frac\pi{\sqrt3}+\frac\pi{\sqrt3}
=\frac{2\pi}{\sqrt3}.
$$ {numbered=false}

原积分始终是普通的黎曼积分。这里分段是由于斜率不能在整圈上连续选取。若想用一个原函数走完全程，须先把右段的常数调好。
:::

::: exercise {#ex-calc-trig-patch title="怎样把两支原函数接起来"}
上例中要求 $F(0)=0$，在 $\pi$ 左边取 $F=H$，右边取 $F=H+c$。求 $c$ 和 $F(\pi)$，证明补好后 $F$ 在 $\pi$ 处也有正确的导数。

**提示**　先配平两侧极限，再对每一侧的差商使用中值定理。
:::

::: solution {fold="closed"}
连续性要求 $F(\pi)=\pi/\sqrt3=-\pi/\sqrt3+c$，即 $c=2\pi/\sqrt3$。对充分小的 $h\ne0$，$F$ 在以 $\pi$ 和 $\pi+h$ 为端点的闭区间上连续，在内部可导。由中值定理，差商等于 $1/(2+\cos\xi)$，其中 $\xi$ 在两端之间。令 $h\to0$，差商趋于 $1/(2+\cos\pi)=1$。所以接好的函数在该点也满足原函数的要求。
:::

做 @ref(ex-calc-34)、@ref(ex-calc-35) 和 @ref(ex-calc-299) 至 @ref(ex-calc-306)。配合 @ref(ch-lab-03-integrals, text="一元积分实验") 第 16–18 组，检查重因子的系数、三角幂的取样与半角代换的两侧极限。只求定积分时，有时可以利用 @ref(prop-calc-symmetry-wallis, text="区间对称性") 或 @ref(eq-calc-wallis-step, text="递推关系") 省去寻找原函数的步骤。
