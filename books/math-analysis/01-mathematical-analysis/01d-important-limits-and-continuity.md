---
id: ch-calc-important-limits
title: 无穷小、等价无穷小与重要极限
---

# 无穷小、等价无穷小与重要极限

当角 $x$ 很小时，用弧度数 $x$ 近似 $\sin x$ 和 $\tan x$，两次近似的相对误差都很小。这样做能算出它们的商的极限。若要算的是

$$
\lim_{x\to0}\frac{\tan x-\sin x}{x^3},
$$ {numbered=false}

把两项都换成 $x$ 就只剩下零。两次近似各自舍去的量，恰好可能与所求的差一样大。怎样判断一次替换保留了多少信息？

## 无穷小与重要极限 {#sec-calc-important-limits}

### 比较趋于零的速度

沿用 @ref(def-calc-limit) 中相对于定义域的约定。以下先讨论 $x\to a$，$a$ 是共同定义域的聚点。「在附近」指在某个去心邻域内的所有允许输入处。对单侧极限、无穷远处的极限或数列极限，把这个限制分别改成只看一侧、越过某个界或从某项以后即可。

::: definition {#def-calc-infinitesimal title="无穷小与阶的比较"}
在指定的趋近过程中，极限为零的变量称为**无穷小量**（infinitesimal），简称无穷小。设 $\alpha,\beta$ 都是无穷小，且在附近 $\beta\ne0$。

- 若 $\alpha/\beta\to0$，称 $\alpha$ 是比 $\beta$ **高阶的无穷小**，记作 $\alpha=o\left(\beta\right)$，读作「小 o」。
- 若 $\alpha/\beta\to c$，其中 $c$ 为非零实数，称两者**同阶**。
- 若 $\alpha/\beta\to1$，称两者为**等价无穷小**（equivalent infinitesimals），记作 $\alpha\sim\beta$。
:::

无穷小要连同趋近过程一起读。例如 $1/x$ 在 $x\to+\infty$ 时是无穷小，在 $x\to0^+$ 时却趋于正无穷。固定的 $10^{-10}$ 再小也不趋于零。恒为零的函数是无穷小，但不能用它作上述比值的分母。

若只要求在附近有 $\left\lvert\alpha\right\rvert\leq C\left\lvert\beta\right\rvert$，其中 $C>0$ 为常数，就记作 $\alpha=O\left(\beta\right)$，读作「大 O」。这个估计允许 $\beta$ 有零点。小 $o$ 与大 $O$ 也可用于不趋于零的比较量，例如 $o\left(1\right)$ 表示一个趋于零的量。

::: example {#exa-calc-order title="同阶、等价和有界比值"}
当 $x\to0$ 时，$x^2=o\left(x\right)$，而 $3x+x^2$ 与 $x$ 同阶。后一个比值趋于 $3$，要得到等价式，应写作

$$
3x+x^2\sim3x.
$$ {numbered=false}

再令 $\alpha=x\left(2+\sin\left(1/x\right)\right)$。它与 $x$ 的比值在 $1$ 和 $3$ 之间，因此 $\alpha=O\left(x\right)$，也有 $x=O\left(\alpha\right)$。但沿 @ref(eq-calc-sine-paths) 的两列输入，比值分别为 $2$ 和 $3$。有些书也把这种双向有界称为同阶，本章的同阶要求比值有非零有限极限。
:::

### 相对误差与等价替换

把 $\alpha$ 写成近似值 $\beta$ 加上误差。因为

$$
\frac{\alpha-\beta}{\beta}=\frac{\alpha}{\beta}-1,
$$ {numbered=false}

等价恰好表示以 $\beta$ 为尺度量出的误差趋于零。记 $r=\left(\alpha-\beta\right)/\beta$，则 $\alpha=\beta\left(1+r\right)$，并且

$$
\begin{aligned}
\alpha\sim\beta
&\iff \alpha=\beta+o\left(\beta\right)\\
&\iff r\to0.
\end{aligned}
$$ {#eq-calc-relative-remainder}

这里的 $o\left(\beta\right)$ 代表某个满足条件的函数。两处出现这个记号，所代表的函数可能不同。若 $\alpha\sim\beta$，由 @ref(eq-calc-function-away)，$1+r$ 在附近大于 $1/2$，所以 $\alpha$ 也非零。取倒数得到 $\beta/\alpha\to1$。再把两个趋于 $1$ 的比值相乘，就得到等价关系的传递性。

::: exercise {#ex-calc-absolute-small title="绝对误差趋于零够不够"}
当 $x\to0$ 时，用 $x$ 分别近似 $x+x^2$ 和 $2x$。比较两次近似的绝对误差和相对于 $x$ 的误差。能否仅凭两个无穷小的差趋于零就断定它们等价？

**提示**　先作差，再把差除以 $x$。
:::

::: solution {fold="closed"}
两次绝对误差分别是 $x^2$ 和 $\left\lvert x\right\rvert$，都趋于零。用差除以 $x$ 后分别得到 $x$ 和 $1$，只有第一项趋于零。故 $x+x^2\sim x$，而 $2x$ 与 $x$ 不等价。任意两个无穷小的差都趋于零，单凭这一点无法区分它们的阶。
:::

::: proposition {#prop-calc-factor-replacement title="乘除中的等价替换"}
若 $\alpha\sim A$，$\beta\sim B$，则 $\alpha\beta\sim AB$。对商，有

$$
\frac{\alpha}{\beta}
=\frac{A}{B}\,q,\qquad q\to1.
$$ {numbered=false}

因而 $\alpha/\beta$ 与 $A/B$ 中只要一个有有限极限，另一个就有相同的极限。对正、负无穷极限结论也成立。
:::

::: proof
乘积除以 $AB$，得到 $\left(\alpha/A\right)\left(\beta/B\right)\to1$。对商取

$$
q=\frac{\alpha}{A}\cdot\frac{B}{\beta}.
$$ {numbered=false}

各分母在附近都非零，且 $q$ 与 $1/q$ 都趋于 $1$。有限极限的结论由乘法法则得到。若 $A/B\to+\infty$，给定 $G>0$，可同时使 $A/B>2G$ 且 $q>1/2$，于是 $\alpha/\beta>G$。取相反数可得负无穷情形。交换两组量，用 $1/q$ 即得反向结论。
:::

特别地，一个表达式若能写成 $H\alpha$，替换为 $HA$ 后只相差一个趋于 $1$ 的乘法因子。这里 $H$ 可以无界，也可以反复取零。此时不必拿两个乘积相除。

### 加减法中的抵消

::: example {#exa-calc-cancel-square title="两个一阶量相减"}
取 $\alpha=x+x^2$，$\beta=x-x^2$。二者都等价于 $x$，但

$$
\frac{\alpha-\beta}{x^2}=2\qquad\left(x\ne0\right).
$$ {numbered=false}

若将其中一项换成 $x$，商变成 $1$。若两项都换，商变成 $0$。要在作差后仍能除以 $x^2$ 而不影响极限，舍去的总误差应为 $o\left(x^2\right)$。仅知道它是 $o\left(x\right)$ 不够。
:::

::: proposition {#prop-calc-no-cancellation title="首项不抵消时的加减法"}
设 $\alpha\sim A$，$\beta\sim B$，且 $\alpha/\beta\to c\in\RR$。

1. 若 $c\ne-1$，则 $\alpha+\beta\sim A+B$。
2. 若 $c\ne1$，则 $\alpha-\beta\sim A-B$。
:::

::: proof
由 @ref(prop-calc-factor-replacement)，$A/B\to c$。以 $B$ 为共同尺度，有

$$
\begin{aligned}
\frac{\alpha}{B}
&=\frac{\alpha}{A}\frac{A}{B}\to c,\\
\frac{\beta}{B}&\to1.
\end{aligned}
$$ {numbered=false}

所以 $\left(\alpha+\beta\right)/B$ 与 $\left(A+B\right)/B$ 同趋于 $c+1$。若 $c+1\ne0$，后者在附近非零，两式相除得到极限 $1$。作差时两式同趋于 $c-1$，在 $c-1\ne0$ 时同理。
:::

若比值的绝对值趋于无穷，可以交换两项，使新的比值趋于零。若首项恰好抵消，上述证明到了最后一步就会遇到 $0/0$。这时要回到恒等式或保留更小的误差。

::: exercise {#ex-calc-cancel-test title="抵消后是否必定不能替换"}
设 $A=x+x^2$，$B=x$，在 $x\to0$ 时令 $\alpha=A+x^3$，$\beta=B$。能否在 $\alpha-\beta$ 中把两项分别换成 $A,B$？若把 $x^3$ 改为 $x^2$ 呢？

**提示**　直接比较两次作差的结果。
:::

::: solution {fold="closed"}
两种情况下都有 $\alpha\sim A$、$\beta\sim B$ 且 $\alpha/\beta\to1$。第一次，$A-B=x^2$，$\alpha-\beta=x^2+x^3$，两者之比趋于 $1$，可以替换。第二次，$\alpha-\beta=2x^2$，比值为 $2$，不能作等价替换。因此命题中的条件是充分条件。
:::

## 四个基本极限 {#sec-calc-four-limits}

::: proposition {#prop-calc-important-limits title="四个基本重要极限"}
角度用弧度，$n$ 取正整数。用最后一式的极限定义自然常数 $\mathrm e$，以它为底的对数记作 $\ln$。则

$$
\begin{aligned}
\lim_{x\to0}\frac{\sin x}{x}&=1,\\
\lim_{x\to0}\frac{\mathrm e^x-1}{x}&=1,\\
\lim_{x\to0}\frac{\ln\left(1+x\right)}{x}&=1,\\
\lim_{n\to\infty}\left(1+\frac1n\right)^n&=\mathrm e.
\end{aligned}
$$ {#eq-calc-important-limits}
:::

第一式来自面积比较。后三式的证明从第四式入手，把固定增长量 $1$ 换成任意实数，得到指数函数。再估计它在零附近的增量，最后反求对数。只需查用公式时，可以先看 @ref(sec-calc-limit-computations, text="极限的计算")，再回到这里读证明。

### 单位圆上的夹逼

::: proof
**正弦极限**　设 $0<x<\pi/2$。在单位圆上取 $A=\left(1,0\right)$ 和 $B=\left(\cos x,\sin x\right)$，圆心为 $O$。射线 $OB$ 与过 $A$ 的切线交于 $T$。由于 $OA=1$，有 $AT=\tan x$。

![圆心为 O，内接三角形 OAB 包含在扇形内，扇形又包含在直角三角形 OAT 内](../assets/figures/calc-sector-bounds.svg) {#fig-calc-sector-bounds caption="从内向外依次看三角形 OAB、扇形 OAB 和三角形 OAT。两三角形共用底边 OA，高分别为 B 到底边的距离和 AT。"}

内三角形的高为 $\sin x$。扇形占整圆的 $x/\left(2\pi\right)$，故面积为 $x/2$。按图中包含关系，

$$
\frac12\sin x<\frac{x}{2}<\frac12\tan x.
$$ {numbered=false}

除以 $\sin x/2>0$，再取倒数，得

$$
\cos x<\frac{\sin x}{x}<1.
$$ {#eq-calc-sinc-bounds}

两端的函数和中间的比值都是偶函数，故不等式也适用于 $-\pi/2<x<0$。为说明左界趋于 $1$，由刚得到的 $\left\lvert\sin t\right\rvert\leq\left\lvert t\right\rvert$ 和半角公式得

$$
0\leq1-\cos x=2\sin^2\frac{x}{2}\leq\frac{x^2}{2}.
$$ {numbered=false}

用 @ref(thm-calc-squeeze) 先得 $\cos x\to1$，再得 $\sin x/x\to1$。
:::

::: exercise {#ex-calc-sinc-tolerance title="误差与角度的单位"}
给出一个 $\delta>0$，使 $0<\left\lvert x\right\rvert<\delta$ 时 $\sin x/x$ 与 $1$ 的距离小于 $0.005$。若 $d$ 为以度为单位的角度数值，$\sin\left(d^\circ\right)/d$ 在 $d\to0$ 时趋于多少？

**提示**　比较 $x^2/2$ 与误差限。把 $d^\circ$ 写成弧度。
:::

::: solution {fold="closed"}
由 @ref(eq-calc-sinc-bounds)，误差小于 $1-\cos x\leq x^2/2$。取 $\delta=0.1$ 即可。若 $x=\pi d/180$，则

$$
\frac{\sin\left(d^\circ\right)}{d}
=\frac{\sin x}{x}\,\frac{\pi}{180}\to\frac{\pi}{180}.
$$ {numbered=false}

扇形面积写成 $x/2$ 时已经用到了弧度制。
:::

### 从二项展开到自然常数

把本金看成 $1$，约定一年的利息按年初本金计算为 $1$。若改成分 $n$ 期，每期按当时本金的 $1/n$ 计息并立即并入本金，一年后就有

$$
a_n=\left(1+\frac1n\right)^n.
$$ {numbered=false}

期数越多，每期增长率越小。要比较分 $n$ 期与分 $n+1$ 期的收益，单看底数或指数都不够。把同一次数的项排在一起，单调性就显出来了。

::: proof
**自然常数的存在**　为同时处理任意固定的增长量 $t$，记

$$
P_n\left(t\right)=\left(1+\frac tn\right)^n.
$$ {numbered=false}

由二项式定理，第 $k$ 次项的系数为

$$
\begin{aligned}
b_{n,k}&=\binom nk\frac1{n^k}\\
&=\frac1{k!}\prod_{j=0}^{k-1}\left(1-\frac jn\right).
\end{aligned}
$$ {#eq-calc-binomial-weight}

这里把 $n\left(n-1\right)\cdots\left(n-k+1\right)$ 中的每个因子各除以一个 $n$。空积为 $1$，故 $b_{n,0}=b_{n,1}=1$。取 $t=1$ 得

$$
a_n=2+\sum_{k=2}^n b_{n,k}.
$$ {numbered=false}

从 $n$ 增到 $n+1$，原有各项中 $j=0$ 的因子不变，$j\geq1$ 的因子严格增大，还多出一个正项。因此 $a_{n+1}>a_n$，包括 $n=1$ 时原和为空的情形。

每个乘积因子都不超过 $1$。又 $k!$ 从第 $2$ 个因子起各因子都至少为 $2$，故 $b_{n,k}\leq1/k!\leq 2^{1-k}$。于是

$$
a_n\leq2+\sum_{k=2}^n2^{1-k}<3.
$$ {numbered=false}

由 @ref(thm-calc-mct)，数列有极限。定义这个极限为**自然常数**（Euler's number）$\mathrm e$，其近似值为 $2.718281828$。
:::

### 把增长量换成实数

证明指数极限需要知道实指数的含义。下面直接从 $P_n$ 出发，说明实数指数怎样与整数次幂相接。不预设指数函数的连续性，也不用无穷级数。

::: lemma {#lem-calc-small-powers title="随次数变化的微小因子"}
若实数列 $u_n$ 满足 $nu_n\to0$，则 $\left(1+u_n\right)^n\to1$。
:::

::: proof
先证伯努利不等式。对 $v\geq-1$ 及正整数 $n$，有

$$
\left(1+v\right)^n\geq1+nv.
$$ {#eq-calc-bernoulli}

$n=1$ 时取等号。若对 $n$ 成立，乘以非负的 $1+v$，所得下界为 $1+\left(n+1\right)v+nv^2$，不小于 $1+\left(n+1\right)v$，归纳完成。

令 $d_n=\left\lvert u_n\right\rvert$。因 $nd_n\to0$，最终有 $nd_n<1$。由伯努利不等式，

$$
\begin{aligned}
1-nd_n&\leq\left(1-d_n\right)^n\\
&\leq\left(1+u_n\right)^n\\
&\leq\frac1{\left(1-d_n\right)^n}\\
&\leq\frac1{1-nd_n}.
\end{aligned}
$$ {numbered=false}

第三行用到 $\left(1+d_n\right)\left(1-d_n\right)\leq1$。两端都趋于 $1$，结论成立。
:::

::: proposition {#prop-calc-exp-construction title="实指数的构造与加法公式"}
对每个 $t\in\RR$，下面的极限存在且为正，

$$
E\left(t\right)=\lim_{n\to\infty}P_n\left(t\right).
$$ {numbered=false}

它满足 $E\left(0\right)=1$、$E\left(1\right)=\mathrm e$，并且对任意实数 $s,t$ 有

$$
E\left(s+t\right)=E\left(s\right)E\left(t\right).
$$ {#eq-calc-exp-add}
:::

::: proof
**非负的增长量**　$t=0$ 时每项为 $1$。固定 $t>0$，由 @ref(eq-calc-binomial-weight) 得

$$
P_n\left(t\right)=\sum_{k=0}^n b_{n,k}t^k.
$$ {numbered=false}

和 $a_n$ 一样，数列严格递增。要找一个与 $n$ 无关的上界，令 $c_k=t^k/k!$，则 $b_{n,k}t^k\leq c_k$。取整数 $m>2t$。当 $k\geq m$ 时，

$$
\frac{c_{k+1}}{c_k}=\frac{t}{k+1}<\frac12.
$$ {numbered=false}

因此从第 $m$ 次项开始，有限和最多为 $c_m$ 的两倍。对所有 $n$ 都有

$$
1+t\leq P_n\left(t\right)
\leq\sum_{k=0}^{m-1}c_k+2c_m.
$$ {numbered=false}

由单调有界收敛，$E\left(t\right)$ 存在且不小于 $1+t$。

**负的增长量**　固定 $t>0$。由 @ref(lem-calc-small-powers)，

$$
\begin{aligned}
P_n\left(t\right)P_n\left(-t\right)
&=\left(1-\frac{t^2}{n^2}\right)^n\\
&\to1.
\end{aligned}
$$ {numbered=false}

因为 $E\left(t\right)>0$，除以 $P_n\left(t\right)$ 得 $E\left(-t\right)=1/E\left(t\right)>0$。

**合并增长量**　把两个底数相乘，比 $1+\left(s+t\right)/n$ 多出 $st/n^2$。对充分大的 $n$，后一个底数为正，故

$$
\begin{aligned}
\frac{P_n\left(s\right)P_n\left(t\right)}{P_n\left(s+t\right)}
&=\left(1+u_n\right)^n,\\
u_n&=\frac{st}{n\left(n+s+t\right)}.
\end{aligned}
$$ {numbered=false}

此时 $nu_n\to0$，右边趋于 $1$。左边的分母极限为正，取极限即得加法公式。
:::

现在定义 $\mathrm e^t=E\left(t\right)$，也写作 $\exp t$。反复用 @ref(eq-calc-exp-add) 得到通常的整数次幂。若 $p$ 为整数、$q$ 为正整数，则 $E\left(p/q\right)^q=E\left(p\right)$。由于正数的 $q$ 次幂随底数严格递增，这也正是通常的正 $q$ 次根。

::: exercise {#ex-calc-exp-tiny title="每期的误差有多大"}
已知 $u_n\to0$。这能否保证 $\left(1+u_n\right)^n\to1$？分别取 $u_n=1/n$ 与 $u_n=1/n^2$ 检查。

**提示**　比较 $nu_n$ 的极限。
:::

::: solution {fold="closed"}
第一列的 $nu_n=1$，按自然常数的定义，幂趋于 $\mathrm e\geq a_2=9/4>1$。第二列的 $nu_n=1/n\to0$，由 @ref(lem-calc-small-powers) 幂趋于 $1$。只要求每期的增量趋于零，尚未控制重复相乘的影响。
:::

### 指数的增量与对数的反求

::: proof
**指数极限**　对固定的 $h\in\RR$，当 $n$ 足够大时 $h/n\geq-1$。在 @ref(eq-calc-bernoulli) 中取 $v=h/n$，令 $n\to\infty$，得 $\mathrm e^h\geq1+h$。把 $h$ 换成 $-h$，得 $\mathrm e^{-h}\geq1-h$。当 $h<1$ 时，右端为正，取倒数后可得

$$
1+h\leq\mathrm e^h\leq\frac1{1-h}
.
$$ {#eq-calc-exp-bounds}

先由夹逼知 $h\to0$ 时 $\mathrm e^h\to1$。两端同时减去 $1$，再除以 $h$，须按 $h$ 的符号决定不等号的方向。记 $Q=\left(\mathrm e^h-1\right)/h$，则

$$
\begin{aligned}
1\leq Q\leq\frac1{1-h}&\quad\left(0<h<1\right),\\
\frac1{1-h}\leq Q\leq1&\quad\left(h<0\right).
\end{aligned}
$$ {numbered=false}

两侧极限均为 $1$，这就证明了 @ref(eq-calc-important-limits) 的第二式。
:::

对任意固定实数 $t$，当 $h\to0$ 时，

$$
\mathrm e^{t+h}=\mathrm e^t\mathrm e^h\to\mathrm e^t.
$$ {#eq-calc-exp-shift}

特别地，若 $w\to t$，令 $h=w-t$，即得 $\mathrm e^w\to\mathrm e^t$。即使 $w$ 反复取到 $t$ 也成立，因为 $\mathrm e^0=1$。

::: proposition {#prop-calc-log-inverse title="正数的自然对数"}
对任意 $y>0$，存在唯一实数 $t$ 使 $\mathrm e^t=y$。称 $t$ 为 $y$ 的**自然对数**（natural logarithm），记作 $\ln y$。
:::

::: proof
若 $h>0$，则 $\mathrm e^h\geq1+h>1$，所以 $\mathrm e^{t+h}>\mathrm e^t$。严格递增给出唯一性。

要证存在，令 $S=\left\{u\in\RR\mid\mathrm e^u\leq y\right\}$。取正整数 $m$ 使 $1+m$ 大于 $y$ 和 $1/y$。则 $\mathrm e^m>y$ 且 $\mathrm e^{-m}<y$。所以 $-m\in S$，$m$ 是上界。由 @ref(ax-calc-completeness) 可取 $t=\sup S$。

若 $\mathrm e^t<y$，由 @ref(eq-calc-exp-shift)，充分小的 $h>0$ 使 $\mathrm e^{t+h}<y$，与 $t$ 为上界矛盾。若 $\mathrm e^t>y$，同理可取 $h>0$ 使 $\mathrm e^{t-h}>y$。由严格递增，$t-h$ 已是上界，与最小性矛盾。只可能有 $\mathrm e^t=y$。
:::

::: proof
**对数极限**　令 $t=\ln\left(1+x\right)$，其中 $x>-1$。要把指数极限倒过来用，先得证明 $x\to0$ 时 $t\to0$。将 $\mathrm e^u\geq1+u$ 分别用于 $u=t,-t$，有

$$
1+x\geq1+t,\quad\frac1{1+x}\geq1-t.
$$ {numbered=false}

整理得

$$
\frac{x}{1+x}\leq\ln\left(1+x\right)\leq x.
$$ {#eq-calc-log-bounds}

两端都趋于零。又 $x\ne0$ 时 $t\ne0$，由 @ref(thm-calc-limit-composition) 和指数极限，

$$
\frac{\ln\left(1+x\right)}{x}
=\frac{t}{\mathrm e^t-1}\to1.
$$ {numbered=false}

至此 @ref(prop-calc-important-limits) 的四式全部得证。
:::

::: exercise {#ex-calc-log-error title="把对数换成一次项的误差"}
若 $\left\lvert x\right\rvert<1/2$，证明

$$
0\leq x-\ln\left(1+x\right)\leq2x^2.
$$ {numbered=false}

能否仅凭这个估计断定差与 $2x^2$ 等价？

**提示**　从 $x$ 中减去 @ref(eq-calc-log-bounds) 的两端。
:::

::: solution {fold="closed"}
差非负，且不超过

$$
x-\frac{x}{1+x}=\frac{x^2}{1+x}\leq2x^2.
$$ {numbered=false}

这个估计只把差与 $2x^2$ 的比值限制在 $0$ 和 $1$ 之间，没有证明比值趋于 $1$。例如 $x^2$ 也满足同一个上下界，比值却恒为 $1/2$。
:::

## 极限的计算 {#sec-calc-limit-computations}

### 先判断未定式

若只知道各部分的极限，仍不能确定整个式子的极限，就称相应的形式为**未定式**（indeterminate form）。常见的有

$$
\begin{gathered}
\frac00,\qquad\frac{\infty}{\infty},\qquad
0\cdot\infty,\qquad\infty-\infty,\\
1^\infty,\qquad0^0,\qquad\infty^0.
\end{gathered}
$$ {numbered=false}

这些记号只描述趋近情形。例如在 $x\to0^+$ 时，把 $x^2,x,\sqrt{x}$ 分别除以 $x$，都遇到 $0/0$，结果却依次趋于 $0,1,+\infty$。把 $x\sin\left(1/x\right)$ 除以 $x$ 还会得到没有极限的振荡。遇到乘积可先改写成商，遇到差可先通分或有理化。对底数为正的幂，取对数可把变动的指数移到乘法中。

### 三角函数的差

由 @ref(eq-calc-important-limits) 及 $\cos x\to1$，得 $\sin x\sim x$ 和 $\tan x\sim x$。半角公式还给出

$$
\begin{aligned}
\frac{1-\cos x}{x^2}
&=\frac12\left(\frac{\sin\left(x/2\right)}{x/2}\right)^2\\
&\to\frac12.
\end{aligned}
$$ {#eq-calc-cos-gap}

::: example {#exa-calc-tan-gap title="正切与正弦之间的差"}
回到章首问题。先提取公因子，

$$
\begin{gathered}
\tan x-\sin x\\
=\tan x-\tan x\cos x\\
=\tan x\left(1-\cos x\right).
\end{gathered}
$$ {numbered=false}

于是

$$
\begin{gathered}
\frac{\tan x-\sin x}{x^3}\\
=\frac{\tan x}{x}\cdot\frac{1-\cos x}{x^2}\\
\to1\cdot\frac12=\frac12.
\end{gathered}
$$ {#eq-calc-tan-gap}

差是三阶无穷小，因为这两个因子一个与 $x$ 等价，另一个与 $x^2/2$ 等价。
:::

![正切和正弦在原点附近逐渐贴合，把两曲线的纵向差除以横坐标的三次方后，商趋于二分之一](../assets/figures/calc-cubic-gap.svg) {#fig-calc-cubic-gap caption="上图比较同一横坐标下的两个函数值。下图把它们的差除以横坐标的三次方。空心点标出极限，纵轴从 0.5 附近画起。"}

::: example {#exa-calc-inverse-trig title="反三角函数换元时先检查趋向"}
令 $t=\arcsin x$，取值在 $\left[-\pi/2,\pi/2\right]$。给定 $0<\varepsilon<\pi/2$，若 $\left\lvert x\right\rvert<\sin\varepsilon$，由正弦在该区间严格递增及奇对称性，得 $\left\lvert t\right\rvert<\varepsilon$。所以 $x\to0$ 时 $t\to0$。又 $x\ne0$ 时 $t\ne0$，故

$$
\frac{\arcsin x}{x}=\frac{t}{\sin t}\to1.
$$ {numbered=false}

对 $t=\arctan x$，取值在 $\left(-\pi/2,\pi/2\right)$。由 $\left\lvert t\right\rvert\leq\left\lvert\tan t\right\rvert=\left\lvert x\right\rvert$ 知 $t\to0$，再用 $t/\tan t\to1$，得 $\arctan x\sim x$。
:::

### 固定指数与变动指数

对 $a>0$ 和实数 $b$，定义 $a^b=\mathrm e^{b\ln a}$。由 @ref(eq-calc-exp-add)，正数 $a,c$ 的乘积满足 $\ln\left(ac\right)=\ln a+\ln c$，因为将右端作为指数得到的正是 $ac$。同样，$\ln\left(a^b\right)=b\ln a$。因此这个定义保留了整数次幂及有理次幂的通常意义。

::: example {#exa-calc-power-equivalent title="固定底数与固定指数"}
固定 $a>0$ 且 $a\ne1$。因 $\ln a\ne0$，在 $x\to0$ 时令 $t=x\ln a$，可得

$$
\frac{a^x-1}{x\ln a}
=\frac{\mathrm e^t-1}{t}\to1.
$$ {numbered=false}

若固定的是指数 $b\ne0$，令 $u=b\ln\left(1+x\right)$。在零附近 $1+x>0$，$u\to0$，且 $x\ne0$ 时 $u\ne0$。于是

$$
\begin{gathered}
\frac{\left(1+x\right)^b-1}{bx}\\
=\frac{\mathrm e^u-1}{u}\cdot
\frac{\ln\left(1+x\right)}x\to1.
\end{gathered}
$$ {numbered=false}

若 $a=1$ 或 $b=0$，相应的差恒为零，写成上述比值会出现恒为零的分母。
:::

::: proposition {#prop-calc-moving-power title="底数趋于一的幂"}
在给定的趋近过程中，若 $u\to0$，$uv\to L\in\RR$，则

$$
\left(1+u\right)^v\to\mathrm e^L.
$$ {numbered=false}

这里允许 $u$ 反复取零，也不要求 $v$ 本身有极限。
:::

::: proof
最终有 $1+u>0$。为避免在 $u=0$ 处除以零，令

$$
R\left(t\right)=
\begin{cases}
\ln\left(1+t\right)/t,&t\ne0,\\
1,&t=0
\end{cases}
$$ {numbered=false}

其中 $t>-1$。由对数极限与 @ref(thm-calc-limit-composition)，$R\left(u\right)\to1$。即使 $u=0$，也有

$$
v\ln\left(1+u\right)=uvR\left(u\right).
$$ {numbered=false}

右端趋于 $L$。用 @ref(eq-calc-exp-shift) 取指数，即得结论。若趋近过程是数列，以上两处复合可分别对取零与不取零的项使用同一个误差估计。
:::

::: example {#exa-calc-power-shift title="底数与指数都在变化"}
求 $\displaystyle\lim_{x\to+\infty}\left(\frac{x+2}{x-1}\right)^{2x+1}$。底数与 $1$ 的差为 $u=3/\left(x-1\right)$，指数为 $v=2x+1$。有 $u\to0$，且

$$
uv=\frac{6+3/x}{1-1/x}\to6.
$$ {numbered=false}

因此所求极限为 $\mathrm e^6$。底数本身趋于 $1$，决定答案的是底数偏离 $1$ 的量与指数的乘积。
:::

::: exercise {#ex-calc-power-sign title="从两侧趋近时的幂"}
求 $\left(1+\sin x\right)^{1/x}$ 在 $x\to0$ 时的极限。若将指数改为 $1/\left\lvert x\right\rvert$，双侧极限还存在吗？

**提示**　保留 $\sin x$ 的符号，先比较两个乘积。
:::

::: solution {fold="closed"}
零附近底数为正。第一种情形 $\sin x/x\to1$，故幂趋于 $\mathrm e$。第二种情形

$$
\frac{\sin x}{\left\lvert x\right\rvert}
=\frac{\sin x}{x}\frac{x}{\left\lvert x\right\rvert}.
$$ {numbered=false}

乘积的左、右极限分别为 $-1,1$。由 @ref(prop-calc-moving-power)，幂的左、右极限分别为 $1/\mathrm e$ 和 $\mathrm e$，所以双侧极限不存在。
:::

## 常用等价式与使用范围 {#sec-calc-equivalent-list}

下表中 $x\to0$，同一行左列的每个式子都与右列等价。指数底数满足 $a>0$ 且 $a\ne1$，固定指数满足 $b\in\RR$ 且 $b\ne0$。从 $x-\sin x$ 起的六行涉及抵消后的更高阶项，可在学过泰勒定理后再用。

::: table {#tab-calc-equiv-infinitesimals caption="零点附近常用的等价无穷小"}
| 无穷小 | 等价式 |
| --- | --- |
| $\sin x,\ \tan x$ | $x$ |
| $\arcsin x,\ \arctan x$ | $x$ |
| $\mathrm e^x-1,\ \ln\left(1+x\right)$ | $x$ |
| $a^x-1$ | $x\ln a$ |
| $\left(1+x\right)^b-1$ | $bx$ |
| $\sinh x,\ \tanh x$ | $x$ |
| $1-\cos x$ | $x^2/2$ |
| $\tan x-\sin x$ | $x^3/2$ |
| $x-\sin x$ | $x^3/6$ |
| $\arcsin x-x$ | $x^3/6$ |
| $\tan x-x$ | $x^3/3$ |
| $x-\arctan x$ | $x^3/3$ |
| $x-\ln\left(1+x\right)$ | $x^2/2$ |
| $\mathrm e^x-1-x$ | $x^2/2$ |
:::

双曲函数一行可直接由指数极限得到。由定义，

$$
\begin{aligned}
\sinh x&=\frac{\mathrm e^x-\mathrm e^{-x}}2,\\
\cosh x&=\frac{\mathrm e^x+\mathrm e^{-x}}2,\\
\tanh x&=\frac{\sinh x}{\cosh x}.
\end{aligned}
$$ {numbered=false}

在第一式的分子中加减 $1$，得到

$$
\begin{gathered}
\frac{\sinh x}{x}\\
=\frac12\left(\frac{\mathrm e^x-1}{x}
+\frac{\mathrm e^{-x}-1}{-x}\right)\to1.
\end{gathered}
$$ {numbered=false}

又 $\cosh x\to1$，于是 $\tanh x/x\to1$。

### 选读　怎样核对表末的六行

用到后文的 @ref(tab-calc-basic-derivs, text="基本导数") 和 @ref(eq-calc-lagrange-rem, text="泰勒公式的拉格朗日余项") 时，先分清依赖顺序。前面的四个基本极限用于证明导数公式。知道导数后，才能按下面的办法求高阶差式，或使用 @ref(thm-calc-lhopital, text="洛必达法则")。

在零处将正弦展开到二次，指数展开到一次。由 @ref(thm-calc-taylor)，有分别介于 $0$ 与 $x$ 之间的 $\xi,\eta$，使

$$
\begin{aligned}
x-\sin x&=\frac{\cos\xi}{6}x^3,\\
\mathrm e^x-1-x&=\frac{\mathrm e^\eta}{2}x^2.
\end{aligned}
$$ {numbered=false}

这里用了正弦在零处的二阶导数为零，三阶导数为负余弦，以及指数函数的二阶导数等于自身。由 $\xi,\eta\to0$，两个系数分别趋于 $1/6,1/2$。再由 @ref(eq-calc-tan-gap)，

$$
\begin{gathered}
\frac{\tan x-x}{x^3}\\
=\frac{\tan x-\sin x}{x^3}-\frac{x-\sin x}{x^3}\\
\to\frac12-\frac16=\frac13.
\end{gathered}
$$ {numbered=false}

其余三行都可反求。取 $t=\arcsin x$，则

$$
\frac{\arcsin x-x}{x^3}
=\frac{t-\sin t}{t^3}\left(\frac{t}{x}\right)^3\to\frac16.
$$ {numbered=false}

取 $t=\arctan x$，分子 $x-\arctan x$ 等于 $\tan t-t$，同样乘上 $\left(t/x\right)^3\to1$ 就得到系数 $1/3$。取 $t=\ln\left(1+x\right)$，则

$$
\begin{gathered}
\frac{x-\ln\left(1+x\right)}{x^2}\\
=\frac{\mathrm e^t-1-t}{t^2}\left(\frac{t}{x}\right)^2\to\frac12.
\end{gathered}
$$ {numbered=false}

这三次代换中，$t\to0$ 和 $t/x\to1$ 都已在前面证过。若想仅从初等恒等式核对正弦的三次项，可做 @ref(ex-calc-177)。

本章的基本计算见 @ref(ex-calc-3)、@ref(ex-calc-4) 和 @ref(ex-calc-51) 的第二问，进一步练习见 @ref(ex-calc-170) 至 @ref(ex-calc-177)。@ref(ch-lab-01-real-limits, text="确界与逼近实验") 的实验 13–15 比较作差的两种算法，检验自然常数的上下界和对数近似的误差。

在底数趋于一的幂中，我们给 $R$ 补上了零处的函数值，使复合时不必排除零点。下一章讨论这种补值与 @ref(sec-calc-continuity, text="连续性") 的关系。
