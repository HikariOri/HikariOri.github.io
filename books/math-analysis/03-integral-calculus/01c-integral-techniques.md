---
id: ch-calc-integral-techniques
title: 换元积分法
---

# 换元积分法

一个探头沿直轨移动。以某一时刻为计时零点，在 $-1\le x\le1$ 这段时间里，探头的位置是 $u=x^2$，速度是 $2x$。它从位置 $1$ 退到原点，再沿原路回到 $1$。经过位置 $u$ 时，探头的读数为 $1+u$。

在零点把行程分开，再把两段时间各自细分。每小段都用起点的读数乘以这一段的位移，求和后让最长的时间间隔趋于零，就得到下面的 $I$。若改乘以每小段走过的距离，就得到 $J$。事实上，在 $[x_i,x_{i+1}]$ 上，位移恰等于中点时刻的速度 $(x_i+x_{i+1})$ 乘以时间间隔，而路程是这个乘积的绝对值。中点速度与起点速度之差至多为这一段的时间间隔，故把速度也换成起点值并不改变和的极限。

$$
\begin{aligned}
I&=\int_{-1}^1(1+x^2)\,2x\dif x,\\
J&=\int_{-1}^1(1+x^2)\,2|x|\dif x.
\end{aligned}
$$ {numbered=false}

令 $u=x^2$，两端都变成 $1$。这样算来，两个积分都应该是零吗？可第二个被积函数除零点外处处为正。要弄清这一步能用在哪里，先看换元时导数起什么作用。

## 从链式法则读出换元公式 {#sec-calc-sub-direct}

### 不定积分中怎样认出新变量

设 $F'=f$ 在开区间 $J$ 上成立，$g$ 在区间 $I$ 上可导，且 $g(I)\subset J$。由 @ref(thm-calc-chain-rule, text="链式法则")，

$$
\frac{\dif}{\dif x}F(g(x))=f(g(x))g'(x).
$$ {numbered=false}

因此第一章的 @ref(eq-calc-primitive-chain, text="复合函数积分公式") 可以分两步用。先取 $u=g(x)$，找出 $f(u)$ 的一个原函数 $F(u)$，再代回 $u=g(x)$，得到

$$
\begin{aligned}
&\int f(g(x))g'(x)\dif x\\
&\quad=F(g(x))+C.
\end{aligned}
$$ {#eq-calc-sub-indef}

这称为**第一类换元法**，也叫凑微分法。写 $\dif u=g'(x)\dif x$，是把链式法则中的内层导数连同积分变量一起记下。这里从未除以 $g'(x)$，因而既不要求它处处非零，也不要求知道怎样从 $u$ 解出 $x$。

::: example {#exa-calc-sub-power title="与内层导数只差一个常数因子"}
求 $\int x(1+x^2)^5\dif x$。把五次幂展开需要逐项积分。若把括号看成一个整体，令 $u=1+x^2$，则 $\dif u=2x\dif x$。原式中的 $x\dif x$ 恰好对应 $\dif u/2$，于是

$$
\begin{aligned}
&\int x(1+x^2)^5\dif x\\
&\quad=\frac12\int u^5\dif u\\
&\quad=\frac{(1+x^2)^6}{12}+C.
\end{aligned}
$$ {numbered=false}

第二行用 $u$ 计算，最后一行已换回 $x$。求导检验时，幂次给出因子 $6$，内层给出 $2x$，与分母 $12$ 合起来正好留下 $x$。这个验证也包括 $x=0$。
:::

::: example {#exa-calc-sub-rewrite title="还剩一个旧变量怎么办"}
在实线上求 $\int\frac{x^3}{1+x^2}\dif x$。令 $u=1+x^2$，先留下 $x\dif x$，剩下的 $x^2$ 就是 $u-1$。因此

$$
\begin{aligned}
&\int\frac{x^3}{1+x^2}\dif x\\
&=\frac12\int\frac{u-1}{u}\dif u\\
&=\frac12(u-\ln u)+C.
\end{aligned}
$$ {numbered=false}

由于 $u\ge1$，对数可直接写成 $\ln u$。代回后将常数 $1/2$ 并入积分常数，得

$$
\frac12\big(x^2-\ln(1+x^2)\big)+C.
$$ {numbered=false}

若一开始就写 $x=\sqrt{u-1}$，会无故排除负半轴。这里需要的是 $x^2$，从头到尾都不必决定 $x$ 的符号。
:::

::: exercise {#ex-calc-sub-nested title="先认哪一层"}
在 $x>0$ 上求

$$
\int\frac{\ln x}{x(1+\ln^2 x)}\dif x.
$$ {numbered=false}

分别试用 $u=\ln x$ 和 $v=1+\ln^2 x$。

**提示**　检查每个新变量的导数能从原式中取走哪些因子。
:::

::: solution {fold="closed"}
取 $u=\ln x$ 时，$\dif u=\dif x/x$，剩下 $\int u/(1+u^2)\dif u$。再令 $v=1+u^2$，得 $\tfrac12\int\dif v/v$。直接选第二种换元时，$\dif v=2(\ln x)\dif x/x$，一步得到同一个积分。因 $v\ge1$，答案是 $\tfrac12\ln(1+\ln^2 x)+C$。
:::

### 定积分的上下限也要换

::: theorem {#thm-calc-sub title="定积分换元公式（substitution）"}
设 $a<b$，$g$ 在 $[a,b]$ 上连续可导，$f$ 在包含 $g([a,b])$ 的区间 $J$ 上连续。则

$$
\begin{aligned}
&\int_a^b f(g(x))g'(x)\dif x\\
&\quad=\int_{g(a)}^{g(b)} f(u)\dif u.
\end{aligned}
$$ {#eq-calc-sub}

允许 $g$ 递减、改变单调方向或为常数。
:::

::: proof
由连续函数的最值定理和介值定理，$g([a,b])$ 是闭区间 $[m,M]$。若 $m=M$，则 $g$ 恒为常数，左边被积函数为零，右边两限相同，等式成立。

设 $m<M$。若有必要，在 $m$ 左边把 $f$ 延拓为常数 $f(m)$，在 $M$ 右边延拓为常数 $f(M)$，记所得连续函数为 $\tilde f$。这一步让链式法则在 $g$ 取到最值时也可以直接使用。令

$$
F(u)=\int_m^u\tilde f(s)\dif s.
$$ {numbered=false}

由 @ref(thm-calc-ftc, text="微积分基本定理")，$F'=\tilde f$。所以 $F(g(x))$ 的导数恰为左边的被积函数。该被积函数连续，应用 @ref(eq-calc-ftc, text="牛顿–莱布尼茨公式") 得

$$
\begin{aligned}
&\int_a^b f(g(x))g'(x)\dif x\\
&=F(g(b))-F(g(a))\\
&=\int_{g(a)}^{g(b)} f(u)\dif u.
\end{aligned}
$$ {numbered=false}

最后一步只用到 $[m,M]$ 内的函数值。端点差已经决定了积分方向，所以不必先比较 $g(a)$ 和 $g(b)$ 的大小。
:::

若原来的上下限次序相反，交换两端后等式两边同时变号，公式仍成立。计算时可以从头到尾用新变量和新上下限，也可以求出原函数后代回原变量再代入原上下限。两种写法不能混用。

::: example {#exa-calc-sub-reverse title="递减换元中的负号"}
计算 $\int_0^1 (3-2x)^{-2}\dif x$。令 $u=3-2x$，有 $\dif u=-2\dif x$。当 $x$ 从 $0$ 走到 $1$，$u$ 从 $3$ 降到 $1$。故

$$
\begin{aligned}
&\int_0^1\frac{\dif x}{(3-2x)^2}\\
&=-\frac12\int_3^1 u^{-2}\dif u\\
&=\frac12\int_1^3 u^{-2}\dif u\\
&=\frac12\left(1-\frac13\right)=\frac13.
\end{aligned}
$$ {numbered=false}

第二行的负号来自微分。第三行改成从小到大积分，又产生一个负号。若只改上下限的次序而漏记变号，就会给正函数算出负积分。
:::

::: exercise {#ex-calc-sub-limits title="两个端点相同，能直接换吗"}
有人对 $\int_{-1}^1\frac{2x}{x^2-1/4}\dif x$ 取 $u=x^2$，用新上下限相等断言积分为零。找出公式的哪个条件没有满足。

**提示**　写出 $x^2$ 的全部取值，而不只写两个端点值。
:::

::: solution {fold="closed"}
$g([-1,1])=[0,1]$。函数 $f(u)=1/(u-1/4)$ 在其中的 $1/4$ 处没有定义。原被积函数在 $x=\pm1/2$ 附近无界，不能作通常的黎曼积分。新上下限都是 $1$ 并不能消除中途经过的奇点。
:::

## 变量折返时，哪些量会抵消 {#sec-calc-sub-direction}

### 位移与走过的距离

回到章首。令 $f(u)=1+u$，$g(x)=x^2$。在积分 $I$ 中，因子 $2x$ 正是 $g'(x)$。由 @ref(eq-calc-sub) 直接得到

$$
I=\int_1^1(1+u)\dif u=0.
$$ {numbered=false}

若在零点把原区间分为两段，就能看见抵消的过程。左段从 $1$ 走到 $0$，右段从 $0$ 回到 $1$，同一位置的读数相同，位移的符号相反。

![平方函数左支从一降到零，右支从零升到一。下方两条有向线段按时间顺序标出两次通过同一位置区间的方向](../assets/figures/calc-sub-turn.svg) {#fig-calc-sub-turn caption="上图沿横轴从左向右读。下图把每一段经过的位置画在同一把刻度尺上。两次通过的位置相同，方向相反。"}

在 $J$ 中乘的是 $|g'(x)|$。左段上 $2|x|=-2x$，右段上 $2|x|=2x$。于是

$$
\begin{aligned}
J&=-\int_1^0(1+u)\dif u\\
&\quad+\int_0^1(1+u)\dif u\\
&=2\int_0^1(1+u)\dif u=3.
\end{aligned}
$$ {numbered=false}

这里的 $2$ 记录了每个内部位置都被经过两次。若只对位置区间 $[0,1]$ 积分一次，得到的 $3/2$ 是单程的累积量。

### 每段按长度计算

::: proposition {#prop-calc-sub-absolute title="单调区间上的长度换元"}
在 @ref(thm-calc-sub) 的条件下，若 $g$ 单调，记两个端点值中较小者为 $p$，较大者为 $q$，则

$$
\begin{aligned}
&\int_a^b f(g(x))|g'(x)|\dif x\\
&\quad=\int_p^q f(u)\dif u.
\end{aligned}
$$ {#eq-calc-sub-absolute}
:::

::: proof
若 $g$ 单调不减，由差商的符号知 $g'\ge0$，结论就是定积分换元公式。若 $g$ 单调不增，$g'\le0$，绝对值使左边比带方向的积分多一个负号。右边相应地将从 $q$ 到 $p$ 的积分变为从 $p$ 到 $q$ 的积分。常数情形两边均为零。
:::

若可以分成有限个单调段，逐段应用这个结论，再由区间可加性求和。各段在新变量下覆盖的区间可能重叠，重叠部分要按经过次数计算。绝对值只加在导数上，读数 $f$ 自身的正负仍然保留。

::: exercise {#ex-calc-sub-repeat title="折返后又走了一段"}
让章首探头继续走到 $x=2$。分别求从 $x=-1$ 到 $x=2$ 的带方向累积量和按路程累积的量。

**提示**　位置区间 $[0,1]$ 和 $[1,4]$ 各经过几次？
:::

::: solution {fold="closed"}
令 $P(u)=u+u^2/2$，则 $P(0)=0$，$P(1)=3/2$，$P(4)=12$。带方向的积分是 $P(4)-P(1)=21/2$。按路程累积时先从 $1$ 到 $0$ 计入 $3/2$，再从 $0$ 到 $4$ 计入 $12$，合计 $27/2$。两种结果相差 $3$，正好是 $[0,1]$ 上单程积分的两倍。
:::

以后在 @ref(eq-calc-change-var, text="多元积分换元公式") 中，会看到雅可比行列式的绝对值。那里按面积或体积计量，若用坐标描述一个区域一次，还要防止同一部分被重复覆盖。这里比较 $I$ 和 $J$，正好能看清方向与重复次数是两个不同的问题。

## 主动把原变量写成参数的函数 {#sec-calc-sub-inverse}

### 可以不对反函数求导吗

若原式含有 $\sqrt{x}$，与其去寻找 $1/(2\sqrt{x})$ 这个因子，不如令 $x=t^2$，$t\ge0$。这类先选 $x=\varphi(t)$ 来改变被积函数形状的做法，称为**第二类换元法**。

对定积分，仍用 @ref(eq-calc-sub)，只是这次从公式的右边读向左边。设 $\varphi$ 在以 $\alpha,\beta$ 为两端的闭区间上连续可导，$f$ 在其值域上连续，且 $\varphi(\alpha)=a$，$\varphi(\beta)=b$。于是

$$
\begin{aligned}
&\int_a^b f(x)\dif x\\
&\quad=\int_\alpha^\beta
f(\varphi(t))\varphi'(t)\dif t.
\end{aligned}
$$ {#eq-calc-sub-param}

只要这条参数路径符合条件，就不需要求出整个区间上的反函数。即使 $\alpha>\beta$，也应从对应于 $a$ 的参数走向对应于 $b$ 的参数。

::: example {#exa-calc-sub-square-root title="让平方根变成一次式"}
计算 $\int_0^1(1+\sqrt{x})^{-1}\dif x$。取 $x=t^2$，从 $t=0$ 走到 $t=1$。在这一段 $\sqrt{t^2}=t$，故

$$
\begin{aligned}
&\int_0^1\frac{\dif x}{1+\sqrt x}\\
&=\int_0^1\frac{2t}{1+t}\dif t\\
&=2\int_0^1\left(1-\frac1{1+t}\right)\dif t\\
&=2-2\ln 2.
\end{aligned}
$$ {numbered=false}

反函数 $t=\sqrt{x}$ 在零处没有有限右导数。这一计算只用到了 $x=t^2$ 的导数，变换后的被积函数在零处连续。
:::

::: exercise {#ex-calc-sub-negative title="选负的平方根分支"}
仍令 $x=t^2$，但让 $t$ 从 $0$ 走到 $-1$，重算上一例。若把 $\sqrt{t^2}$ 直接写成 $t$，会出现什么问题？

**提示**　先在 $[-1,0]$ 上化简根号，再看定积分的方向。
:::

::: solution {fold="closed"}
这一支上 $\sqrt{t^2}=-t$，因此

$$
\begin{aligned}
&\int_0^{-1}\frac{2t}{1-t}\dif t\\
&\quad=\left[-2t-2\ln(1-t)\right]_0^{-1}\\
&\quad=2-2\ln2.
\end{aligned}
$$ {numbered=false}

若误写成 $t$，分母 $1+t$ 会在 $-1$ 变成零。这是丢失绝对值凭空引入的奇点。
:::

### 不定积分怎样换回来

若要把用 $t$ 写出的原函数变为 $x$ 的函数，需要给每个 $x$ 指定一个对应的 $t$。通常选一个严格单调的分支，在这一支上记反函数为 $\psi$。如果 $\varphi'(t)\ne0$，就可以用 @ref(thm-calc-inverse-derivative, text="反函数求导法则") 检验代回的结果。但当分母可能为零时，还有一种证明。

::: proposition {#prop-calc-sub-back title="单调分支上的原函数"}
设 $\varphi$ 在开区间 $T$ 上连续可导且严格单调，$f$ 在 $\varphi(T)$ 上连续。若 $H$ 在 $T$ 上满足

$$
H'(t)=f(\varphi(t))\varphi'(t),
$$ {numbered=false}

则 $H(\psi(x))$ 是 $f$ 在 $\varphi(T)$ 上的原函数，其中 $\psi=\varphi^{-1}$。
:::

::: proof
任选 $t_0\in T$，令 $x_0=\varphi(t_0)$。对给定的 $x\in\varphi(T)$，取 $t=\psi(x)$。由牛顿–莱布尼茨公式和 @ref(eq-calc-sub-param)，

$$
\begin{aligned}
&H(t)-H(t_0)\\
&=\int_{t_0}^t f(\varphi(s))\varphi'(s)\dif s\\
&=\int_{x_0}^x f(y)\dif y.
\end{aligned}
$$ {numbered=false}

左边换回 $H(\psi(x))-H(t_0)$。右边由 @ref(thm-calc-ftc-point, text="连续点处的求导法则") 可知导数为 $f(x)$，所以左边也有这个导数。整个证明没有求 $\psi'$。
:::

::: example {#exa-calc-sub-cubic title="反函数不可导，代回的结果却可导"}
在实线上取 $x=t^3$，考虑 $\int \sqrt[3]{x}\dif x$。此时 $\varphi'(0)=0$，立方根在零处不可导。代换后被积函数变成 $3t^3$，可取 $H(t)=3t^4/4$。代回得到

$$
P(x)=\frac34\big(\sqrt[3]{x}\big)^4.
$$ {numbered=false}

在 $x=0$ 处不能直接对外层四次幂和内层立方根套链式法则。用差商检查，对 $h\ne0$ 有

$$
\frac{P(h)-P(0)}h=\frac34\sqrt[3]{h}\to0.
$$ {numbered=false}

这正是 $f(0)$。导数为零会妨碍用倒数求反函数的导数，却不妨碍上面的积分恒等式成立。
:::

## 三角换元与根号的符号 {#sec-calc-sub-trig}

设 $a>0$。为什么遇到 $\sqrt{a^2-x^2}$ 会想到正弦，而遇到 $\sqrt{x^2+a^2}$ 会想到正切？先把根号里的两项凑成一个三角恒等式，再看换元带来的导数是否能与根式相消。选好恒等式之后，还要选好角的范围。

### 平方差与半圆

取 $x=a\sin\theta$，限制 $-\pi/2\le\theta\le\pi/2$。正弦在这段严格递增，恰好把区间映到 $[-a,a]$，而且 $\cos\theta\ge0$，所以

$$
\begin{aligned}
\sqrt{a^2-x^2}
&=a\sqrt{\cos^2\theta}\\
&=a|\cos\theta|=a\cos\theta.
\end{aligned}
$$ {numbered=false}

若 $\theta$ 取在另一支，最后一个等号未必成立。图中用同一条竖线截圆，上下两点具有相同的横坐标，纵坐标却互为相反数。

![半径为 a 的圆上两点横坐标相同，上半圆点的纵坐标是正平方根，下半圆点的纵坐标为负。角从正纵轴向右量起](../assets/figures/calc-sub-semicircle.svg) {#fig-calc-sub-semicircle caption="从正纵轴向右量角，横坐标为 a sin θ，纵坐标为 a cos θ。根号取非负值，所以在下半圆要把纵坐标变号。"}

::: example {#exa-calc-sub-disk title="用换元计算四分之一圆的面积"}
取 $x$ 从 $0$ 走到 $a$，相应的 $\theta$ 从 $0$ 走到 $\pi/2$。由 $\dif x=a\cos\theta\dif\theta$，

$$
\begin{aligned}
&\int_0^a\sqrt{a^2-x^2}\dif x\\
&=a^2\int_0^{\pi/2}\cos^2\theta\dif\theta\\
&=\frac{a^2}2\int_0^{\pi/2}(1+\cos 2\theta)\dif\theta\\
&=\frac{\pi a^2}4.
\end{aligned}
$$ {numbered=false}

最后一步用了 $\sin(2\theta)/2$ 在两端都为零。尽管 $\dif x/\dif\theta$ 在末端为零，换元仍然有效。这里从积分算出面积，可以与几何公式核对。若要保留任意终点，见 @ref(ex-calc-36)。
:::

::: exercise {#ex-calc-sub-other-arc title="从下半圆也能算出同一面积吗"}
仍计算上一例的积分。取 $x=a\sin\theta$，但从 $\theta=\pi$ 走到 $\pi/2$。逐项说明根式、微分和上下限的符号。

**提示**　在第二象限中 $\cos\theta\le0$。
:::

::: solution {fold="closed"}
根式为 $-a\cos\theta$，微分仍为 $a\cos\theta\dif\theta$。相乘后多出一个负号，反向的积分限又抵消它，得到

$$
\begin{aligned}
&-a^2\int_\pi^{\pi/2}\cos^2\theta\dif\theta\\
&\quad=a^2\int_{\pi/2}^\pi\cos^2\theta\dif\theta.
\end{aligned}
$$ {numbered=false}

用 $\cos^2\theta=(1+\cos 2\theta)/2$，结果仍为 $\pi a^2/4$。若根号内开平方时漏掉绝对值，就会得到负面积。
:::

### 平方和与正切

对 $x^2+a^2$，取 $x=a\tan\theta$，其中 $-\pi/2<\theta<\pi/2$。这一支覆盖实线，且 $\sec\theta>0$，故

$$
\begin{aligned}
\sqrt{x^2+a^2}&=a\sec\theta,\\
\dif x&=a\sec^2\theta\dif\theta.
\end{aligned}
$$ {numbered=false}

::: example {#exa-calc-sub-tangent title="分母中根式的三次方"}
用上述换元，原式中的正割因子消去两次，留下余弦，

$$
\begin{aligned}
&\int\frac{\dif x}{(x^2+a^2)^{3/2}}\\
&=\frac1{a^2}\int\cos\theta\dif\theta\\
&=\frac1{a^2}\sin\theta+C.
\end{aligned}
$$ {numbered=false}

由 $\sin\theta=\tan\theta/\sec\theta$，代回得到

$$
\frac{x}{a^2\sqrt{x^2+a^2}}+C.
$$ {numbered=false}

这个形式也适用于 $x<0$。此时 $\sin\theta$ 为负，不能把它一律写成直角三角形中两个正边长的比。
:::

### 根号内自变量的平方在前

对 $\sqrt{x^2-a^2}$，实数范围分为 $x\ge a$ 与 $x\le-a$ 两支。为同时控制正割与正切的符号，可以让 $0\le\theta<\pi/2$，分别用 $x=a\sec\theta$ 和 $x=-a\sec\theta$。两支上根式都等于 $a\tan\theta$，但微分的符号相反。

::: example {#exa-calc-sub-secant title="根式倒数在两支上的原函数"}
求 $\int \dif x/\sqrt{x^2-a^2}$。根号在分母中，要排除 $x=\pm a$，故两支都取 $0<\theta<\pi/2$。记 $r=\sqrt{x^2-a^2}$。

在 $x>a$ 时，$\dif x=a\sec\theta\tan\theta\dif\theta$。除以 $r=a\tan\theta$ 后只剩 $\sec\theta\dif\theta$。由 @ref(exa-calc-primitive-sec, text="正割的原函数")，可取

$$
\ln(\sec\theta+\tan\theta)=\ln\frac{x+r}{a}.
$$ {numbered=false}

在 $x<-a$ 时，$\dif x=-a\sec\theta\tan\theta\dif\theta$，所以原函数变为

$$
-\ln(\sec\theta+\tan\theta)
=-\ln\frac{r-x}{a}.
$$ {numbered=false}

由 $(x+r)(x-r)=a^2$ 及 $x+r<0$ 知 $|x+r|=a^2/(r-x)$。因此负半轴上的结果也可写成 $\ln(|x+r|/a)$。最后把 $-\ln a$ 并入常数，得到两支通用的写法

$$
\ln\left|x+\sqrt{x^2-a^2}\right|+C.
$$ {numbered=false}

两支的常数可独立选取。第一章 @ref(prop-calc-log-root) 由求导核对这个公式，这里从三角换元找到了它的来历。
:::

::: exercise {#ex-calc-sub-secant-negative title="负半轴上上下限的次序"}
计算 $\int_{-5}^{-3} \dif x/\sqrt{x^2-4}$。取 $x=-2\sec\theta$，说明为什么 $x$ 增大时 $\theta$ 反而减小。

**提示**　可用两个端点的正割值和正切值，无须算出角度的小数。
:::

::: solution {fold="closed"}
在 $0<\theta<\pi/2$ 上，正割严格递增，乘以 $-2$ 后严格递减。起点对应 $\sec\theta=5/2$，终点对应 $3/2$。由 $\tan^2\theta=\sec^2\theta-1$，正切值分别为 $\sqrt{21}/2$ 和 $\sqrt5/2$。对 $-\sec\theta$ 求积分后代入两端，得

$$
\ln\frac{5+\sqrt{21}}{3+\sqrt5}.
$$ {numbered=false}

结果为正，与原被积函数为正、原积分方向从左到右相符。
:::

先做 @ref(ex-calc-32) 和 @ref(ex-calc-36)，再做 @ref(ex-calc-283) 至 @ref(ex-calc-290)。@ref(ch-lab-03-integrals, text="一元积分实验") 第 10–12 组分别检查折返、圆弧分支和负半轴的积分方向。

本章从复合函数的导数得到换元公式。若已知一个因子容易求原函数，另一个因子求导后更简单，可以改从乘积的导数出发，得到 @ref(eq-calc-ibp, text="分部积分公式")。
