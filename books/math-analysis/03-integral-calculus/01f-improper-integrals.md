---
id: ch-calc-improper
title: 反常积分与柯西主值
---

# 反常积分与柯西主值

从 $1$ 出发，沿横轴向右走。曲线 $y=1/x$ 和 $y=1/x^2$ 都越来越贴近横轴。两条曲线下方各能容纳多大的面积？

先走到 $R>1$。用 @ref(thm-calc-ftc, text="微积分基本定理") 算得

$$
\begin{aligned}
\int_1^R\frac{\dif x}{x}&=\ln R,\\
\int_1^R\frac{\dif x}{x^2}&=1-\frac1R.
\end{aligned}
$$ {numbered=false}

再从 $R$ 走到 $2R$。第一条曲线下方新增的面积总是 $\ln 2$，第二条曲线下方只增加 $1/(2R)$。宽度在加倍，高度在降低，两种变化共同决定面积。

![在横坐标一、二、四、八处分段，倒数曲线下三块面积相等，平方倒数曲线下三块面积依次减半](../assets/figures/calc-dyadic.svg) {#fig-calc-dyadic caption="两图用相同的比例尺。每次把右端点推到原来的两倍，图中标出的数是新添的面积。"}

令 $R\to+\infty$，第一个积分没有有限极限，第二个趋于 $1$。接下来要研究的，就是这样一族通常的定积分能否趋于一个确定的实数。

## 先截断，再取极限 {#sec-calc-improper-cut}

### 两种不能直接作黎曼和的情形

在有界闭区间上，@ref(ch-calc-riemann, text="黎曼积分") 要求被积函数有界。若区间无限延伸，有限划分无法覆盖整个区间。若函数在端点附近无界，无论包含端点的小区间多短，取样值都可能任意大。两种困难都可以先通过缩短积分区间来避开。

::: definition {#def-calc-improper-integral title="两类反常积分（improper integral）"}
**无穷区间。** 若对每个 $R>a$，$f$ 在 $[a,R]$ 上黎曼可积，定义

$$
\begin{aligned}
&\int_a^{+\infty} f(x)\dif x\\
&\quad=\lim_{R\to+\infty}\int_a^R f(x)\dif x.
\end{aligned}
$$ {#eq-calc-improper-int}

同样，在 $(-\infty,b]$ 上，令有限积分的下限趋于 $-\infty$，上限保持为 $b$。

**有限端点。** 设 $a<b$，$f$ 在 $a$ 的任意右邻域内无界，但在每个 $[a+h,b]$ 上黎曼可积，其中 $0<h<b-a$。定义瑕积分

$$
\begin{aligned}
&\int_a^b f(x)\dif x\\
&\quad=\lim_{h\downarrow0}\int_{a+h}^b f(x)\dif x.
\end{aligned}
$$ {#eq-calc-improper-left}

若无界性出现在右端点，固定下限 $a$，让上限 $b-h$ 从左边趋于 $b$，同样要求每个截断积分存在。

以上等式均以右端的极限存在且有限为前提，此时称积分**收敛**，否则称它**发散**。
:::

上限 $+\infty$ 指明了取极限的方向。写原函数的端点差时，先代入有限的 $R$，再判断极限。发散既可能表现为无界增长，也可能表现为持续振荡。

::: example {#exa-calc-improper-osc title="只取整周期会漏掉什么"}
对 $R>0$，

$$
\int_0^R \sin x\dif x=1-\cos R.
$$ {numbered=false}

取 $R=2n\pi$ 得 $0$，取 $R=(2n+1)\pi$ 得 $2$。两列上限都趋于正无穷，截断积分的极限却不同，所以积分发散。只看第一列，甚至会误以为误差一直为零。
:::

若端点只是没有定义，补值后在整个区间上黎曼可积且 $|f|\le M$，则删去长度 $h$ 的一段至多使积分改变 $Mh$。这时截断极限和通常积分相同。例如 $\sin x/x$ 在零点可补值为 $1$。

::: exercise {#ex-calc-improper-cut title="怎样选取上限"}
要用 $\int_1^R x^{-2}\dif x$ 近似从 $1$ 到正无穷的积分，使绝对误差严格小于 $10^{-4}$，最小的整数 $R$ 是多少？只看 $R$ 处的函数值会怎样？

**提示**　比较尾部面积和右端点处的高度。
:::

::: solution {fold="closed"}
截断值为 $1-1/R$，误差恰好为 $1/R$。需要 $R>10^4$，故最小整数为 $10001$。若只要求 $1/R^2<10^{-4}$，取 $R=101$ 就已符合，但实际误差 $1/101$ 远大于所求精度。
:::

### 两侧的极限要独立存在

若 $f$ 在每个有界闭区间上黎曼可积，取任一实数 $c$，分别考察

$$
\int_{-\infty}^c f(x)\dif x,\qquad
\int_c^{+\infty} f(x)\dif x.
$$ {numbered=false}

**两者各自收敛**时，才把它们的和定义为整个实线上的积分。把分点从 $c$ 移到 $d>c$，由 @ref(thm-calc-riemann-add, text="区间可加性")，左边增加 $\int_c^d f$，右边减去同一个有限量，所以收敛性和总和都不随分点改变。

若 $c\in(a,b)$ 是唯一的内部奇点，则分别考察上限趋于 $c$ 的左段与下限趋于 $c$ 的右段。两边截去的长度可以独立变化。有多个奇点时，先用正常点分隔，使每一段至多有一个需要取极限的端点。下文只考虑有限多个这样的端点，并假定避开它们的每个有界闭区间上函数都黎曼可积。

::: example {#exa-calc-improper-real-line title="从负无穷到正无穷"}
求 $1/(1+x^2)$ 在实线上的积分。先在 $0$ 处分开。对 $A,B>0$，

$$
\begin{aligned}
\int_{-A}^0\frac{\dif x}{1+x^2}&=\arctan A,\\
\int_0^B\frac{\dif x}{1+x^2}&=\arctan B.
\end{aligned}
$$ {numbered=false}

两边独立趋于 $\pi/2$，所以原积分等于 $\pi$。用偶性只算半边也可以，因为两边通过反射化为同一个单侧极限。
:::

## 以幂函数为比较标准 {#sec-calc-power-test}

::: theorem {#thm-calc-p-integrals title="两类幂积分"}
对 $p\in\RR$，从 $1$ 到正无穷的积分恰在 $p>1$ 时收敛，此时

$$
\int_1^{+\infty}\frac{\dif x}{x^p}=\frac1{p-1}.
$$ {#eq-calc-p-infty}

从 $0$ 到 $1$ 的积分恰在 $p<1$ 时收敛，此时

$$
\int_0^1\frac{\dif x}{x^p}=\frac1{1-p}.
$$ {#eq-calc-p-zero}

第二式在 $p\le0$ 时可以直接按通常积分计算，$p=0$ 时被积函数取常数 $1$。
:::

::: proof
设 $0<h<1<R$。若 $p\ne1$，用原函数 $x^{1-p}/(1-p)$ 得

$$
\begin{aligned}
\int_1^R x^{-p}\dif x&=\frac{R^{1-p}-1}{1-p},\\
\int_h^1 x^{-p}\dif x&=\frac{1-h^{1-p}}{1-p}.
\end{aligned}
$$ {numbered=false}

当 $p>1$ 时，指数为负，$R^{1-p}\to0$，$h^{1-p}\to+\infty$，故第一式趋于 $1/(p-1)$，第二式趋于正无穷。当 $p<1$ 时，指数为正，第一式趋于正无穷，第二式趋于 $1/(1-p)$。

若 $p=1$，两个截断积分分别等于 $\ln R$ 与 $-\ln h$，都趋于正无穷。
:::

在 $x>1$ 处，增大 $p$ 会压低 $x^{-p}$。在 $0<x<1$ 处，增大 $p$ 反而会抬高它。这解释了两条判据中不等号的方向。两条判据也能互相推出，见 @ref(ex-calc-43)。

::: exercise {#ex-calc-improper-interior title="分点两边长度不同"}
求 $\int_0^3 |x-1|^{-1/2}\dif x$。若把指数 $-1/2$ 改为 $-1$，哪一侧发散？

**提示**　两边分别以到 $1$ 的距离为新变量。
:::

::: solution {fold="closed"}
在 $1$ 的左边取 $t=1-x$，右边取 $t=x-1$。先在截断区间上换元，再分别让截去的长度趋于零。左段是 $\int_0^1 t^{-1/2}\dif t=2$，右段是 $\int_0^2 t^{-1/2}\dif t=2\sqrt2$，故总和为 $2+2\sqrt2$。改为 $-1$ 后，两段都含有 $\int_0^1 \dif t/t$，各自发散。
:::

### 不求原函数怎样判断收敛

对非负函数，截断区间越大，积分越大。因此只须研究这些积分有没有共同的上界。

::: theorem {#thm-calc-integral-comparison title="非负函数的比较判别法"}
在需要取极限的端点附近，设 $0\le f\le g$。若 $g$ 的积分收敛，则 $f$ 的积分收敛。若 $f$ 的积分发散，则 $g$ 的积分发散。
:::

::: proof
先证第一个结论。以正无穷为例，取 $A$ 使不等式在 $[A,+\infty)$ 上成立。有限的前段不影响收敛性。由 @ref(prop-calc-riemann-order, text="保序性")，对 $R>A$，

$$
0\le\int_A^R f\le\int_A^R g\le\int_A^{+\infty}g,
$$ {numbered=false}

其中最后一项假定有限。记 $F(R)=\int_A^R f$。由 @ref(ax-calc-completeness, text="上确界原理")，这些值有上确界 $S$。给定 $\varepsilon>0$，可取 $R_0>A$ 使 $F(R_0)>S-\varepsilon$。当 $R\ge R_0$ 时，由单调性，

$$
S-\varepsilon<F(R_0)\le F(R)\le S,
$$ {numbered=false}

于是 $F(R)\to S$。对有限端点，把增大 $R$ 换成减小截去的长度，区间仍在扩大，同一论证适用。负无穷处的情形用 $x=-t$ 化归到正无穷。第二个结论是第一个的逆否命题。
:::

若 $g>0$ 且 $f/g\to L$，其中 $0<L<+\infty$，则在端点附近有

$$
\tfrac L2 g\le f\le\tfrac{3L}2 g.
$$ {numbered=false}

两次比较可知两积分同敛散。若 $L=0$ 且 $f\ge0$，只能从 $g$ 的收敛推出 $f$ 的收敛。例如 $x^{-2}$ 与 $x^{-1}$ 的比值趋零，在无穷远处却一敛一散。

::: example {#exa-calc-improper-two-ends title="同一分式的两端"}
判断 $\int_0^{+\infty}\dif x/(\sqrt x(1+x))$ 的收敛性并求值。在 $1$ 处分开。对 $0<x\le1$，被积函数不超过 $x^{-1/2}$。对 $x\ge1$，它不超过 $x^{-3/2}$。两端的比较积分分别收敛。

在 $[h,R]$ 上令 $x=t^2$，则

$$
\begin{aligned}
&\int_h^R\frac{\dif x}{\sqrt x(1+x)}\\
&=2\big(\arctan\sqrt R-\arctan\sqrt h\big).
\end{aligned}
$$ {numbered=false}

令 $h\downarrow0$、$R\to+\infty$，得 $\pi$。前面的比较已经保证两端可以独立取极限。
:::

::: exercise {#ex-calc-improper-log title="临界幂再除一个对数"}
判断 $\int_{\mathrm e}^{+\infty}\dif x/(x\ln x)$ 是否收敛。它的被积函数与 $1/x$ 的比值也趋于零，为什么不能据此得出结论？

**提示**　在有限区间取 $t=\ln x$。
:::

::: solution {fold="closed"}
比值 $1/\ln x$ 趋于零，只说明被积函数在尾部较小。用发散积分作上界不能判定收敛性。换元后截断积分为 $\int_1^{\ln R}\dif t/t=\ln\ln R$，它虽增长缓慢，却没有有限上界，故积分发散。
:::

## 变号函数与尾部的柯西条件 {#sec-calc-integral-cauchy}

函数变号后，截断积分即使有界也未必有极限。@ref(exa-calc-improper-osc) 的截断值始终在 $[0,2]$ 中，却反复走遍整个区间。若极限存在，把上限从一个很大的数移到另一个更大的数，积分的变化量就应当很小。

::: theorem {#thm-calc-integral-cauchy title="反常积分的柯西收敛准则"}
$\int_a^{+\infty} f(x)\dif x$ 收敛，当且仅当对每个 $\varepsilon>0$，存在 $A>a$，使得对任意 $v>u\ge A$，都有

$$
\left|\int_u^v f(x)\dif x\right|<\varepsilon.
$$ {#eq-calc-tail-test}
:::

::: proof
记 $F(R)=\int_a^R f$。若 $F(R)\to I$，则可取 $A$ 使 $R\ge A$ 时 $|F(R)-I|<\varepsilon/2$。由三角不等式，

$$
\begin{aligned}
&|F(v)-F(u)|\\
&\le |F(v)-I|+|F(u)-I|\\
&<\varepsilon.
\end{aligned}
$$ {numbered=false}

反过来，若尾部满足所给条件，取 $R_n=a+n$。因为 $F(R_m)-F(R_n)$ 是两点之间的积分，数列 $F(R_n)$ 是柯西列。由 @ref(thm-calc-cauchy, text="实数列的柯西收敛准则")，它有有限极限 $I$。

还须控制任意实数上限。对 $\varepsilon/2$ 取相应的 $A$，选定一个 $n$，使 $R_n\ge A$ 且 $|F(R_n)-I|<\varepsilon/2$。于是对所有 $R>R_n$，

$$
\begin{aligned}
|F(R)-I|
&\le |F(R)-F(R_n)|\\
&\quad+|F(R_n)-I|<\varepsilon.
\end{aligned}
$$ {numbered=false}

所以整个截断积分趋于 $I$。
:::

对有限左端点 $a$，相应的条件是对每个 $\varepsilon>0$，存在 $\delta>0$，当 $a<u<v<a+\delta$ 时，@ref(eq-calc-tail-test) 成立。证明中取 $R_n=a+(b-a)/(n+1)$、$F(R)=\int_R^b f$ 即可。右端点可用反射化为左端点。

::: exercise {#ex-calc-improper-block title="每段长度固定够不够"}
对任意固定的 $H>0$，证明 $\int_R^{R+H}\dif x/x\to0$。这为什么不与 $\int_1^{+\infty}\dif x/x$ 发散矛盾？

**提示**　找出一列长度随 $R$ 增长的区间。
:::

::: solution {fold="closed"}
当 $R>0$ 时，积分在 $0$ 与 $H/R$ 之间，故固定 $H$ 时趋于零。柯西条件要求同一个 $A$ 对所有长度都有效。取 $\varepsilon=(\ln2)/2$，无论 $A$ 多大，都可以取 $R>A$，此时 $[R,2R]$ 上的积分为 $\ln2>\varepsilon$。
:::

### 绝对收敛与条件收敛

::: definition {#def-calc-improper-absolute title="绝对收敛与条件收敛"}
若 $|f|$ 的反常积分收敛，称 $f$ 的反常积分**绝对收敛**。若 $f$ 的反常积分收敛而 $|f|$ 的积分发散，称它**条件收敛**。
:::

::: proposition {#prop-calc-improper-absolute title="绝对收敛蕴含收敛"}
若反常积分绝对收敛，则它收敛，且积分的绝对值不超过绝对值的积分。
:::

::: proof
在每个截断区间上，$|f|$ 也黎曼可积，因为取绝对值不增大小区间上的振幅。由 $-|f|\le f\le |f|$ 得

$$
\left|\int_u^v f(x)\dif x\right|
\le\int_u^v |f(x)|\dif x.
$$ {numbered=false}

任给 $\varepsilon>0$，由绝对收敛和柯西准则，只要 $u,v$ 都足够靠近所考察的端点，右边就小于 $\varepsilon$。于是左边满足柯西条件。对每一段都这样判断，即得原积分收敛。再对截断积分的不等式取极限，多段时用三角不等式相加，即得所述界。
:::

::: example {#exa-calc-improper-bound title="不用求出积分也能控制误差"}
求 $\int_1^{+\infty}(\sin x)/x^2\dif x$ 的近似值时，因 $|\sin x|/x^2\le x^{-2}$，积分绝对收敛。截断在 $R\ge1$ 时，

$$
\left|\int_R^{+\infty}\frac{\sin x}{x^2}\dif x\right|
\le\frac1R.
$$ {numbered=false}

这里把每段的正负号都去掉，得到一个保守的误差界。若分母只有一次幂，右边相应的比较积分发散，就要利用正负交替。
:::

## 狄利克雷积分 {#sec-calc-sinc}

### 利用振荡估计尾部

::: theorem {#thm-calc-sinc title="狄利克雷积分的条件收敛"}
在零点补值为 $1$ 后，$\int_0^{+\infty}(\sin x)/x\dif x$ 条件收敛。截去 $R>0$ 以后的部分，误差满足

$$
\left|\int_R^{+\infty}\frac{\sin x}{x}\dif x\right|
\le\frac2R.
$$ {#eq-calc-sinc-tail}
:::

::: proof
零点处的连续性来自 $\lim_{x\to0}\sin x/x=1$。只须处理无穷远。要保留正负抵消，先把 $\sin x$ 积成有界的 $-\cos x$，让缓慢下降的 $1/x$ 接受求导。对 $0<u<v$ 用 @ref(eq-calc-ibp, text="分部积分") 得

$$
\begin{aligned}
&\int_u^v\frac{\sin x}{x}\dif x\\
&=\frac{\cos u}u-\frac{\cos v}v
-\int_u^v\frac{\cos x}{x^2}\dif x.
\end{aligned}
$$ {numbered=false}

右端的绝对值不超过

$$
\frac1u+\frac1v+\left(\frac1u-\frac1v\right)=\frac2u.
$$ {numbered=false}

此界与 $v$ 无关，故积分满足柯西条件。取 $u=R$ 再让 $v\to+\infty$，得到误差界。

再看绝对值。对每个整数 $k\ge1$，半个周期上 $|\sin x|$ 的积分为 $2$，所以

$$
\begin{aligned}
&\int_{k\pi}^{(k+1)\pi}\frac{|\sin x|}{x}\dif x\\
&\quad\ge\frac2{(k+1)\pi}.
\end{aligned}
$$ {numbered=false}

取 $k=n,\ldots,2n-1$，每段至少贡献 $1/(n\pi)$，合起来至少为 $1/\pi$。无论 $n$ 多大，区间 $[n\pi,2n\pi]$ 上的这部分积分都不会趋于零，所以绝对值积分违反柯西条件。
:::

::: exercise {#ex-calc-improper-dirichlet title="换成余弦会怎样"}
判断 $\int_1^{+\infty}(\cos x)/x\dif x$ 属于哪种收敛。若把下限换为 $0$，结论怎样改变？

**提示**　用 $\sin x$ 作原函数，再单独检查零点。
:::

::: solution {fold="closed"}
在 $[u,v]$ 上分部积分，得 $[\sin x/x]_u^v+\int_u^v (\sin x)/x^2\dif x$，绝对值不超过 $2/u$，故无穷远处收敛。$|\cos x|$ 在每个长为 $\pi$ 的区间上的积分也是 $2$，照前证在 $[n\pi,2n\pi]$ 上得到同一下界 $1/\pi$，故仅条件收敛。若下限为 $0$，因足够靠近零点时 $\cos x\ge1/2$，下端与 $1/(2x)$ 比较即知发散。
:::

### 怎样算出积分值（选读）

收敛性已经保证任何趋于正无穷的上限都给出同一个极限。现在可以选一列便于计算的上限。关键是把 $\sin x/x$ 中的分母暂时换成能使三角恒等式消项的形式。

::: proposition {#prop-calc-sinc-value title="狄利克雷积分的值"}
$$
\int_0^{+\infty}\frac{\sin x}{x}\dif x=\frac\pi2.
$$ {#eq-calc-sinc-value}
:::

::: proof
取正整数 $n$，记 $N=2n+1$。由正弦的和差公式，

$$
\begin{aligned}
&2\sin t\cos(2kt)\\
&=\sin((2k+1)t)\\
&\quad-\sin((2k-1)t).
\end{aligned}
$$ {numbered=false}

把 $k=1$ 到 $n$ 的等式相加，中间项相消。除以 $\sin t$ 后，在 $0<t\le\pi/2$ 上有

$$
\frac{\sin(Nt)}{\sin t}
=1+2\sum_{k=1}^n\cos(2kt).
$$ {numbered=false}

等式左边在零点按连续性补值。每个余弦项从 $0$ 到 $\pi/2$ 的积分都是 $\sin(k\pi)/(2k)=0$，故左边的积分恰为 $\pi/2$。

另一方面，令 $x=Nt$，则

$$
\begin{aligned}
&\int_0^{N\pi/2}\frac{\sin x}x\dif x\\
&\quad=\int_0^{\pi/2}\frac{\sin(Nt)}t\dif t.
\end{aligned}
$$ {numbered=false}

两积分的差是 $\int_0^{\pi/2} h(t)\sin(Nt)\dif t$，其中

$$
h(t)=\frac1{\sin t}-\frac1t
=\frac{t-\sin t}{t\sin t}.
$$ {numbered=false}

由泰勒公式，$t-\sin t=t^3/6+o(t^3)$，而 $t\sin t\sim t^2$，所以 $h(t)\to0$。令 $h(0)=0$，则 $h$ 在 $[0,\pi/2]$ 上连续有界，记 $M=\max |h|$。

任给 $\varepsilon>0$，先取 $0<\delta<\pi/2$ 使 $M\delta<\varepsilon/2$。在 $[0,\delta]$ 上，差积分的绝对值至多为 $M\delta$。在 $[\delta,\pi/2]$ 上，$h$ 有连续导数。把 $\sin(Nt)$ 积成 $-\cos(Nt)/N$，分部积分得

$$
\begin{aligned}
&\left|\int_\delta^{\pi/2} h(t)\sin(Nt)\dif t\right|\\
&\le\frac1N\left(2M+\int_\delta^{\pi/2}|h'(t)|\dif t\right).
\end{aligned}
$$ {numbered=false}

固定 $\delta$ 后，括号内是常数。再取充分大的 $n$，使此界小于 $\varepsilon/2$，于是差趋于零。由已证的收敛性，截断积分的极限就是原积分，故其值为 $\pi/2$。
:::

这里始终只对有限个三角函数求和。若跳过收敛性证明，最后一步只能确定所选上限序列的极限，@ref(exa-calc-improper-osc) 已说明这一点为什么值得警惕。

## 柯西主值与普通收敛 {#sec-calc-pv}

设想在 $[-1,1]$ 上积分 $1/x$。删掉零点左边长 $h$、右边长 $k$ 的部分，其中 $0<h,k<1$。剩余两段的积分之和为

$$
\begin{aligned}
S(h,k)&=\int_{-1}^{-h}\frac{\dif x}x
+\int_k^1\frac{\dif x}x\\
&=\ln h-\ln k=\ln\frac hk.
\end{aligned}
$$ {#eq-calc-pv-cut}

![倒数函数左支从负一画到负四分之一，右支从二分之一画到一。左边阴影在横轴下方，右边在上方，左边多出一段](../assets/figures/calc-pv.svg) {#fig-calc-pv caption="左边截去四分之一，右边截去二分之一。两侧等距的部分抵消后，左边从负二分之一到负四分之一的一段留下负的贡献。"}

若 $h=k$，每次得到 $0$。若 $k=2h$，每次得到 $-\ln2$。甚至对任意给定的 $L\in\RR$，令 $h=\mathrm e^L k$，充分小的 $k$ 就给出 $S(h,k)=L$。可见即使两个截断长度都趋于零，所得极限仍可能取决于两者之比。

::: definition {#def-calc-pv title="柯西主值（Cauchy principal value）"}
若 $c\in(a,b)$ 是唯一的奇点，令

$$
\begin{aligned}
P(h)&=\int_a^{c-h} f(x)\dif x\\
&\quad+\int_{c+h}^b f(x)\dif x.
\end{aligned}
$$ {numbered=false}

若下列极限存在且有限，称它为该积分的**柯西主值**，记作

$$
\begin{aligned}
&\operatorname{PV}\int_a^b f(x)\dif x\\
&\quad=\lim_{h\downarrow0}P(h).
\end{aligned}
$$ {#eq-calc-pv}

若 $f$ 在实线上每个有界闭区间都黎曼可积，实线上的主值取关于原点对称的截断，

$$
\begin{aligned}
&\operatorname{PV}\int_{-\infty}^{+\infty} f(x)\dif x\\
&\quad=\lim_{R\to+\infty}\int_{-R}^R f(x)\dif x.
\end{aligned}
$$ {numbered=false}
:::

普通反常积分收敛时，两侧都有独立的有限极限。取相同的截断参数再相加，极限仍是两侧极限之和，故主值存在且等于通常的积分值。反过来不成立。@ref(eq-calc-pv-cut) 的两段分别趋于 $-\infty$ 与 $+\infty$，主值却等于零。抵消发生在**有限的截断积分**之间，不能把两个无穷量直接相加。

::: example {#exa-calc-pv-unequal title="外端点不对称时主值可以非零"}
对 $[-1,2]$ 上的 $1/x$，从两侧各删去长 $h$ 的一段。$[-1,-h]$ 与 $[h,1]$ 的积分相消，还剩 $\int_1^2\dif x/x=\ln2$，故主值为 $\ln2$。对称要求的是到奇点的截断距离相等，外端点不必关于奇点对称。
:::

::: example {#exa-calc-pv-line title="实线两端以不同速度伸展"}
设 $f(x)=x/(1+x^2)$。在 $[0,R]$ 上积分得 $\tfrac12\ln(1+R^2)$，故右半线积分发散。实线上的对称截断因奇性恒为零。若改取 $[-R,2R]$，则

$$
\frac12\ln\frac{1+4R^2}{1+R^2}\to\ln2.
$$ {numbered=false}

这里左右伸展的速度不同。后一个极限既不是定义中的主值，也不能作为实线上的普通积分值。
:::

::: exercise {#ex-calc-improper-pv title="对称截断也会发散吗"}
考察 $[-1,1]$ 上的 $1/x^2$。它有主值吗？若换成 $1/x+3$ 呢？

**提示**　分别算出对称删去 $(-h,h)$ 后的积分。
:::

::: solution {fold="closed"}
第一问两侧相加为 $2(1/h-1)$，趋于正无穷，所以连主值也不存在。第二问的奇函数部分相消，常数部分给出 $6(1-h)\to6$。普通反常积分仍发散，因为在两侧各加一个有有限积分的函数，不能改变 $1/x$ 的单侧发散性。
:::

判断一个积分时，先列出所有需要取极限的端点。对每一段先试绝对值比较，若比较不足，再看振荡能否使任意尾段的积分都小。只有题目指定了主值，才用对称截断替代两侧独立的极限。

先做 @ref(ex-calc-41) 至 @ref(ex-calc-44)，再做 @ref(ex-calc-315) 至 @ref(ex-calc-322)。@ref(ch-lab-03-integrals, text="一元积分实验") 第 22–24 组可以分别改变上限、振荡次数和左右截断比例。下一章回到 @ref(tab-calc-int-apps, text="定积分的几何与物理应用")，研究怎样从一段的长度或一片的面积得到整体的量。
