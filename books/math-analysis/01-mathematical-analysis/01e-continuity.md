---
id: ch-calc-continuity
title: 连续性与一致连续性
---

# 连续性与一致连续性

再把第一章那条长为 $1$ 的线段分成两段。这次直接用第一段的长度 $t$ 表示分点的位置，允许分点落在端点。以两段为邻边作矩形，面积为

$$
A\left(t\right)=t\left(1-t\right),\qquad 0\leq t\leq1.
$$ {numbered=false}

分点落在端点时，面积为零。分点在中点时，面积为 $1/4$。从端点向中点移动，面积一定会经过 $1/5$ 吗？在所有分法中，有没有一种能使面积最大？若要求面积误差小于 $0.01$，能否事先规定分点的允许偏差，不必先问分点在哪里？

这三个问题可以直接计算。若只知道函数在闭区间上连续，从端点的取值能推断出哪些中间值？还能保证函数取到最值、误差得到统一控制吗？

## 连续性与定义域 {#sec-calc-continuity}

### 这一次要检查中心点

第四章考察 @ref(def-calc-limit, text="函数极限") 时删去了中心点。现在要比较附近的函数值与中心点的实际取值，所以首先要求函数在这个点有定义。

::: definition {#def-calc-continuity title="函数在一点的连续性"}
设 $D\subseteq\RR$，$f\colon D\to\RR$，$a\in D$。若对每个 $\varepsilon>0$，都存在 $\delta>0$，使一切 $x\in D$ 满足

$$
\begin{gathered}
\left\lvert x-a\right\rvert<\delta\\
\Longrightarrow
\left\lvert f\left(x\right)-f\left(a\right)\right\rvert<\varepsilon,
\end{gathered}
$$ {numbered=false}

则称 $f$ 在 $a$ 处**连续**（continuous）。若 $f$ 在 $D$ 的每一点都连续，就称它在 $D$ 上连续，或称它在 $D$ 上逐点连续，记作 $f\in C\left(D\right)$。
:::

若 $a$ 还是 $D$ 的 @ref(def-calc-accumulation, text="聚点")，定义等价于

$$
\lim_{x\to a}f\left(x\right)=f\left(a\right).
$$ {#eq-calc-continuity}

事实上，从连续性的条件中去掉 $x=a$ 就得到这个极限。反过来，检验完去心邻域内的输入后，补回 $x=a$ 即可，此时误差为零。

若 $a$ 是孤立点，可取一个半径使范围内只有 $a$ 本身。此时任何定义在 $D$ 上的函数都在 $a$ 处连续。按第四章的约定，这时不写 @ref(eq-calc-continuity)。

::: example {#exa-calc-relative-continuity title="端点与孤立点的半径"}
取 $D=\left[0,1\right]\cup\left\{2\right\}$。在 $\left[0,1\right]$ 上令 $f\left(x\right)=\sqrt{x}$，另定 $f\left(2\right)=-10$。

在 $0$ 处只有右侧的输入可以任意靠近。给定 $\varepsilon>0$，取 $\delta=\min\left\{1,\varepsilon^2\right\}$，若 $x\in D$ 且 $\left\lvert x\right\rvert<\delta$，就有 $0\leq\sqrt{x}<\varepsilon$。在 $a\in\left(0,1\right]$ 处，先令 $\delta\leq1$ 排除 $2$，再用

$$
\begin{aligned}
\left\lvert\sqrt{x}-\sqrt a\right\rvert
&=\frac{\left\lvert x-a\right\rvert}{\sqrt{x}+\sqrt a}\\
&\leq\frac{\left\lvert x-a\right\rvert}{\sqrt a}.
\end{aligned}
$$ {numbered=false}

取 $\delta=\min\left\{1,\varepsilon\sqrt a\right\}$ 即可。在 $2$ 处，取 $\delta=1$ 就只需检查 $2$ 本身。把 $-10$ 改成任意实数，函数仍在 $D$ 上连续。
:::

若 $a<b$，则在 $\left[a,b\right]$ 上连续要求内部各点连续，在 $a$ 处右连续，在 $b$ 处左连续。右连续指右极限等于该点的函数值，左连续类似。一个原来定义在更大集合上的函数，限制到这个区间后只检查区间内的输入。

### 连续性怎样反映在数列上

::: theorem {#thm-calc-continuity-sequences title="连续性的数列判据"}
设 $a\in D$。函数 $f$ 在 $a$ 处连续，当且仅当对每一列满足 $x_n\in D$、$x_n\to a$ 的输入，都有

$$
f\left(x_n\right)\to f\left(a\right).
$$ {numbered=false}

这里允许 $x_n=a$，也允许这样的下标有无穷多个。
:::

::: proof
若 $f$ 在 $a$ 处连续，给定 $\varepsilon>0$，由连续性取 $\delta>0$。由 $x_n\to a$，可取 $N$，使 $n>N$ 时 $\left\lvert x_n-a\right\rvert<\delta$。于是 $\left\lvert f\left(x_n\right)-f\left(a\right)\right\rvert<\varepsilon$。

反过来，若 $f$ 在 $a$ 处不连续，则存在固定的 $\varepsilon_0>0$，使每个 $\delta>0$ 都容许至少一个违反误差要求的输入。依次取 $\delta=1/n$，选出 $x_n\in D$ 满足

$$
\begin{aligned}
\left\lvert x_n-a\right\rvert&<1/n,\\
\left\lvert f\left(x_n\right)-f\left(a\right)\right\rvert
&\geq\varepsilon_0.
\end{aligned}
$$ {numbered=false}

于是 $x_n\to a$，而输出列不趋于 $f\left(a\right)$，与假设矛盾。
:::

这个判据和 @ref(thm-calc-heine-bridge, text="海涅定理") 的区别就在于是否要避开中心点。若把所有趋于 $a$ 的输入列都包括进来，单取常值列 $x_n=a$ 就已经决定了可能的共同极限。

::: proposition {#prop-calc-continuity-rules title="连续函数的运算与复合"}
设 $f,g$ 都在 $D$ 的点 $a$ 处连续，则 $f+g$、$f-g$、$fg$ 都在 $a$ 处连续。若 $g\left(a\right)\ne0$，则 $f/g$ 也在 $a$ 处连续。

另设 $f$ 把 $D$ 映入 $E$，$h\colon E\to\RR$ 在 $f\left(a\right)$ 处连续。则 $h\circ f$ 在 $a$ 处连续。
:::

::: proof
任取 $D$ 中趋于 $a$ 的数列 $\left(x_n\right)$。由数列判据，$f\left(x_n\right)\to f\left(a\right)$，$g\left(x_n\right)\to g\left(a\right)$。应用 @ref(thm-calc-seq-arithmetic) 得到和、差、积的极限，分别等于相应函数在 $a$ 处的值。

若 $g\left(a\right)\ne0$，对 $g$ 取误差 $\left\lvert g\left(a\right)\right\rvert/2$，在相应邻域内有 $\left\lvert g\left(x\right)\right\rvert>\left\lvert g\left(a\right)\right\rvert/2$。因而商在这里有定义，对尾列用数列的商法则即可。

最后，$f\left(x_n\right)$ 是 $E$ 中趋于 $f\left(a\right)$ 的数列。由 $h$ 的连续性，

$$
h\left(f\left(x_n\right)\right)\to h\left(f\left(a\right)\right).
$$ {numbered=false}

再用数列判据的反向即得各项结论。
:::

例如常数函数和恒等函数处处连续，因而多项式连续，有理函数在分母非零处连续。由反三角不等式 $\bigl\lvert\left\lvert x\right\rvert-\left\lvert y\right\rvert\bigr\rvert\leq\left\lvert x-y\right\rvert$，绝对值函数也连续。若 $f$ 连续，$\left\lvert f\right\rvert$ 便连续。

第五章的 @ref(eq-calc-exp-shift) 已证明指数函数连续。若 $a>0$，则 $x\to a$ 时

$$
\ln x-\ln a
=\ln\left(1+\frac{x-a}{a}\right)\to0,
$$ {numbered=false}

这里用到了 @ref(eq-calc-log-bounds)。同样，由 $\left\lvert\sin u\right\rvert\leq\left\lvert u\right\rvert$ 在零附近成立及 @ref(eq-calc-cos-gap)，知 $\sin u\to0$、$\cos u\to1$。对任意实数 $a$，由和角公式，

$$
\begin{aligned}
\sin\left(a+u\right)
&=\sin a\cos u+\cos a\sin u\\
&\to\sin a,\\
\cos\left(a+u\right)
&=\cos a\cos u-\sin a\sin u\\
&\to\cos a.
\end{aligned}
$$ {numbered=false}

所以正弦与余弦在每一点连续。

::: exercise {#ex-calc-compose-center title="内层函数反复取零"}
在 $x\ne0$ 时设 $g\left(x\right)=x\sin\left(1/x\right)$，补上 $g\left(0\right)=0$。证明 $\sqrt{\left\lvert g\left(x\right)\right\rvert}$ 在零处连续，并直接给出一个可用的半径。

**提示**　先估计内层的绝对值。外层平方根的定义域有一个端点。
:::

::: solution {fold="closed"}
由 $\left\lvert g\left(x\right)\right\rvert\leq\left\lvert x\right\rvert$ 得 $g$ 在零处连续。绝对值连续，平方根在非负半轴的端点 $0$ 连续，由复合律得结论。直接估计时，若 $\left\lvert x\right\rvert<\varepsilon^2$，则

$$
0\leq\sqrt{\left\lvert g\left(x\right)\right\rvert}
\leq\sqrt{\left\lvert x\right\rvert}<\varepsilon.
$$ {numbered=false}

取 $\delta=\varepsilon^2$ 即可。内层多次取零时，输出误差恰为零。
:::

## 补值与间断 {#sec-calc-discontinuities}

设 $f$ 在 $a$ 的某个去心邻域上有定义。若它在 $a$ 处没有定义，严格说来，$a$ 还不是定义域中可以检验连续性的点。此时可以问，能否补上一个值使扩充后的函数连续？由 @ref(eq-calc-continuity) 和极限唯一性，这当且仅当有限极限存在，而且只能补上该极限。

::: example {#exa-calc-log-fill title="补上对数商在零处的值"}
上一章讨论 @ref(prop-calc-moving-power, text="变指数的幂") 时，对 $t>-1$ 定义了

$$
R\left(t\right)=
\begin{cases}
\ln\left(1+t\right)/t,&t\ne0,\\
1,&t=0.
\end{cases}
$$ {numbered=false}

由 @ref(eq-calc-important-limits)，非零输入趋于零时商趋于 $1$。补值后 $R$ 在零处连续。若改填 $0$，极限仍是 $1$，但函数不再连续。
:::

在区间内部讨论**间断点**（point of discontinuity）时，常把未定义的缺口也纳入分类。以下假定两侧的输入都能趋近 $a$。先分别考察两个单侧极限，再检查点值。

- **第一类间断**的两个单侧极限都是有限实数。若二者相等，而点值缺失或与极限不同，称为**可去间断**。若二者不同，称为**跳跃间断**。跳跃无法靠修改一个点消除。
- **第二类间断**至少有一个单侧极限不是有限实数。例如 $1/x$ 在零处两侧分别趋于负无穷和正无穷，属于**无穷间断**。又如 $\sin\left(1/x\right)$ 在零的右侧就能沿 @ref(eq-calc-sine-paths) 中两列输入得到不同的极限，属于**振荡间断**。

若 $a$ 是定义域的端点，只检查定义域实际提供的那一侧。特别地，$\left\lvert x\right\rvert/x$ 在 $\RR\setminus\left\{0\right\}$ 上考察时，在零处有跳跃。若只看正半轴，补上 $1$ 就能得到连续函数。

::: exercise {#ex-calc-change-one-point title="稠密的例外点"}
令 $f\left(x\right)=x$ 当 $x$ 为有理数，$f\left(x\right)=-x$ 当 $x$ 为无理数。找出全部连续点。

**提示**　在零处只看绝对值。在别处用两列不同类型的数逼近同一点。
:::

::: solution {fold="closed"}
因为 $\left\lvert f\left(x\right)-f\left(0\right)\right\rvert=\left\lvert x\right\rvert$，所以零处连续。任取 $a\ne0$，在每个 $\left(a,a+1/n\right)$ 中各取一个有理数和一个无理数。有理数由 @ref(thm-calc-rational-density) 保证存在。将这个区间平移 $-\sqrt2$，在平移后的区间取有理数再加上 $\sqrt2$，就得到所需的无理数。

两列输入都趋于 $a$，输出却分别趋于 $a$ 和 $-a$，判据不成立。故唯一的连续点是 $0$。
:::

## 从点上的连续到区间上的取值 {#sec-calc-interval-values}

### 连续函数会跳过中间的值吗

当分点从左端点移到中点，面积由 $0$ 变成 $1/4$。在这个过程中，若一直没有取到 $1/5$，就要从小于 $1/5$ 的一侧跳到大于 $1/5$ 的一侧。要把这一直觉写成证明，先找出所有低于目标值的位置，再考察它们的最小上界。这个方法甚至不要求函数单调。

::: theorem {#thm-calc-ivt title="介值定理（intermediate value theorem）"}
设 $a<b$，$f\in C\left(\left[a,b\right]\right)$。若 $\gamma$ 严格介于 $f\left(a\right)$ 与 $f\left(b\right)$ 之间，则至少存在一点 $c\in\left(a,b\right)$，使 $f\left(c\right)=\gamma$。

特别地，若 $f\left(a\right)f\left(b\right)<0$，则 $f$ 在开区间内至少有一个零点。这称为**波尔查诺零点定理**。
:::

::: proof
若 $f\left(a\right)>f\left(b\right)$，将 $f,\gamma$ 同时取相反数。于是只需考虑 $f\left(a\right)<\gamma<f\left(b\right)$。令 $g\left(x\right)=f\left(x\right)-\gamma$，则 $g$ 连续，且 $g\left(a\right)<0<g\left(b\right)$。取

$$
S=\left\{x\in\left[a,b\right]\mid g\left(x\right)<0\right\}.
$$ {numbered=false}

**确定分界点**　$a\in S$，且 $b$ 是上界，由 @ref(ax-calc-completeness) 存在 $c=\sup S$。连续函数在非零点附近保持符号，这是取误差为该点函数值绝对值的一半得到的，见 @ref(thm-calc-limit-unique)。因此 $a$ 右边有一小段仍在 $S$ 内，故 $c>a$。在 $b$ 的左边可取 $v\in\left(a,b\right)$ 使 $g$ 在 $\left[v,b\right]$ 上为正，故 $v$ 是上界，$c\leq v<b$。

**排除负值**　若 $g\left(c\right)<0$，由连续性可在 $c$ 的右边找到一个仍使 $g$ 为负的点。这是 $S$ 中大于 $c$ 的元素，与 $c$ 为上界矛盾。

**排除正值**　若 $g\left(c\right)>0$，可取 $r>0$ 使 $c-r>a$，且 $g$ 在 $\left(c-r,c\right]$ 上为正。由于 $S$ 的元素本来就不超过 $c$，现在它们都不超过 $c-r$。这与 $c$ 是最小上界矛盾。

于是 $g\left(c\right)=0$，即 $f\left(c\right)=\gamma$。取 $\gamma=0$ 即得异号情形。
:::

证明并没有假定 $S$ 是区间。若函数多次穿过水平线，$S$ 可能分为好几段。上确界只负责找出其右边界。

::: example {#exa-calc-area-crossings title="面积等于五分之一的两种分法"}
在 $\left[0,1/2\right]$ 上，$A$ 连续，且

$$
A\left(0\right)=0<\frac15<\frac14=A\left(\frac12\right).
$$ {numbered=false}

因此左半段至少有一个分点给出所需面积。若 $0\leq s<t\leq1/2$，则

$$
\begin{gathered}
A\left(t\right)-A\left(s\right)\\
=\left(t-s\right)\left(1-t-s\right)\\
>0.
\end{gathered}
$$ {#eq-calc-area-difference}

这里用了 $t+s<1$。面积在左半段严格递增，所以这样的分点只有一个。由 $A\left(1-t\right)=A\left(t\right)$，右半段也恰有一个。解二次方程得两个位置

$$
t_\pm=\frac12\left(1\pm\frac1{\sqrt5}\right).
$$ {numbered=false}

这里存在性来自连续性和端点的取值，唯一性只在各自的半段内成立。
:::

![面积抛物线在中点达到四分之一，与五分之一的水平线在左右两半各有一个交点](../assets/figures/calc-area-range.svg) {#fig-calc-area-range caption="水平线给出所需面积。向下投影可读出两个分点的位置。若不允许取中点，面积的上确界不变，却没有最大值。"}

### 二分时为什么能保留一个零点

设 $g$ 在 $\left[a,b\right]$ 上连续，且 $g\left(a\right)<0<g\left(b\right)$。计算中点的函数值。若为零就停止，否则用中点替换与它同号的端点。新闭区间的两个端点处，函数值仍异号，由介值定理，里面至少有一个零点。

若从未恰好取到零点，第 $n$ 次折半后的区间记作 $\left[a_n,b_n\right]$，从 $n=0$ 的原区间开始。其长度为 $\left(b-a\right)/2^n$。由 @ref(thm-calc-nested-intervals)，有唯一公共点 $c$。两端点都趋于 $c$，由连续性和 @ref(thm-calc-seq-order)，

$$
\begin{aligned}
g\left(c\right)&=\lim_{n\to\infty}g\left(a_n\right)\leq0,\\
g\left(c\right)&=\lim_{n\to\infty}g\left(b_n\right)\geq0.
\end{aligned}
$$ {numbered=false}

所以 $c$ 就是一个零点。取当前中点 $m_n$ 近似它，误差满足

$$
\left\lvert m_n-c\right\rvert
\leq\frac{b-a}{2^{n+1}}.
$$ {#eq-calc-bisection-error}

这里唯一的是这一套区间的公共点。原区间仍可能有其他零点。

::: exercise {#ex-calc-area-bisection title="从左半段开始折半"}
用二分法找出 @ref(exa-calc-area-crossings) 中较小的根。写出前两次折半后的区间。要让中点误差严格小于 $1/1000$，按上述估计折半几次就够？

**提示**　原区间长度是 $1/2$。在 $1/4$ 和 $3/8$ 处比较面积与 $1/5$。
:::

::: solution {fold="closed"}
$A\left(1/4\right)=3/16<1/5$，第一次保留 $\left[1/4,1/2\right]$。又 $A\left(3/8\right)=15/64>1/5$，第二次保留 $\left[1/4,3/8\right]$。

折半 $n$ 次后，中点误差不超过 $2^{-\left(n+2\right)}$。因 $2^9=512$ 而 $2^{10}=1024$，折半 $8$ 次就能保证所需精度。
:::

### 上确界何时能取到

第一章的 @ref(exa-calc-length-range, text="分段长度") 有上确界，却找不到使长度达到上确界的有限输入。现在把输入限制在闭区间内。要想取到最高的输出，可以先选一列越来越接近上确界的函数值，再看对应的输入能否聚到定义域中的一点。

::: theorem {#thm-calc-evt title="魏尔斯特拉斯最值定理（extreme value theorem）"}
设 $a\leq b$，$f\in C\left(\left[a,b\right]\right)$。则 $f$ 有界，且存在 $x_{\min},x_{\max}\in\left[a,b\right]$，使每个 $x\in\left[a,b\right]$ 都满足

$$
f\left(x_{\min}\right)\leq f\left(x\right)\leq f\left(x_{\max}\right).
$$ {numbered=false}
:::

::: proof
以下两次使用同一个事实。闭区间中的任意数列都有界，由 @ref(thm-calc-bw) 可抽出收敛子列。若这条子列趋于 $u$，在 $a\leq x_{n_k}\leq b$ 中取极限得 $a\leq u\leq b$，所以能在 $u$ 处使用连续性。

**先证有界**　若 $f$ 无界，对每个正整数 $n$ 可取 $x_n\in\left[a,b\right]$，使 $\left\lvert f\left(x_n\right)\right\rvert>n$。抽出 $x_{n_k}\to u$。由 @ref(thm-calc-continuity-sequences)，

$$
f\left(x_{n_k}\right)\to f\left(u\right).
$$ {numbered=false}

收敛列必有界，而这些项的绝对值大于 $n_k\geq k$，矛盾。

**再证取到上界**　值域非空且有上界，记它的上确界为 $M$。由 @ref(thm-calc-sup-approx)，对每个正整数 $n$ 可选 $y_n\in\left[a,b\right]$，使

$$
M-\frac1n<f\left(y_n\right)\leq M.
$$ {numbered=false}

故 $f\left(y_n\right)\to M$。输入列未必收敛，但可抽出 $y_{n_k}\to x_{\max}\in\left[a,b\right]$。由 @ref(prop-calc-subsequence-limit)，相应的输出子列仍趋于 $M$。由连续性，它又趋于 $f\left(x_{\max}\right)$。极限唯一，故 $f\left(x_{\max}\right)=M$。

将最大值的结论用于 $-f$，它取得最大值的点就是 $f$ 取得最小值的点。
:::

这两个结论合起来说明，闭区间的连续像仍是闭区间。记最小值为 $m$，最大值为 $M$。若 $m=M$，值域是单点。否则取到这两个值的两点之间，介值定理保证每个中间值也都取到。因此

$$
f\left(\left[a,b\right]\right)=\left[m,M\right].
$$ {numbered=false}

::: example {#exa-calc-area-range title="从值域中删掉最高点"}
配方得

$$
A\left(t\right)=\frac14-\left(t-\frac12\right)^2.
$$ {numbered=false}

在 $\left[0,1\right]$ 上，最大值 $1/4$ 只在中点取到，最小值 $0$ 在两个端点都取到，见 @ref(fig-calc-area-range)。

删去中点后，取 $t_n=1/2+1/\left(2n\right)$，则 $A\left(t_n\right)\to1/4$。函数在剩下的定义域上仍连续，却没有最大值。上述证明中的输入列现在趋于一个被删去的点。
:::

::: exercise {#ex-calc-gap-domain title="有最大值和最小值就有介值性吗"}
设 $D=\left[-2,-1\right]\cup\left[1,2\right]$，$f\left(x\right)=x/\left\lvert x\right\rvert$。验证 $f$ 连续且取得最大、最小值。它取到零吗？介值定理的证明在哪一步会遇到困难？

**提示**　考察 $f$ 为负的点集的上确界。
:::

::: solution {fold="closed"}
分母在 $D$ 上非零，所以函数连续。左侧一段恒为 $-1$，右侧一段恒为 $1$，两个最值都取到，却没有零点。

负值点集是 $\left[-2,-1\right]$，其上确界 $-1$ 仍是负值点。在 $-1$ 右边，定义域没有任意接近它的点。连续性无法给出比 $-1$ 更大的负值点。介值定理需要两点之间的整段都在定义域内。
:::

## 一致连续性 {#sec-calc-uniform-continuity}

### 先给位置，还是先给半径

把章首的面积差公式用于任意 $s,t\in\left[0,1\right]$。因为 $0\leq s+t\leq2$，所以

$$
\begin{aligned}
\left\lvert A\left(t\right)-A\left(s\right)\right\rvert
&=\left\lvert t-s\right\rvert\left\lvert1-t-s\right\rvert\\
&\leq\left\lvert t-s\right\rvert.
\end{aligned}
$$ {numbered=false}

要让面积误差小于 $0.01$，保证分点位置的误差小于 $0.01$ 就够了。不论从哪个分点出发，同一个允许偏差都有效。

::: definition {#def-calc-uniform-continuity title="一致连续性"}
设 $f\colon D\to\RR$。若对每个 $\varepsilon>0$，都存在 $\delta>0$，使任意 $x,y\in D$ 只要满足 $\left\lvert x-y\right\rvert<\delta$，就有

$$
\left\lvert f\left(x\right)-f\left(y\right)\right\rvert<\varepsilon,
$$ {numbered=false}

则称 $f$ 在 $D$ 上**一致连续**（uniformly continuous）。
:::

记 $P$ 为「若两点距离小于 $\delta$，则函数值之差的绝对值小于 $\varepsilon$」。逐点连续允许先固定 $y$，再按 $y$ 的位置选半径。把这个要求写成量词形式，得到

$$
\begin{aligned}
&\forall y\in D,\quad\forall\varepsilon>0,\\
&\exists\delta>0,\quad\forall x\in D,\quad P.
\end{aligned}
$$ {numbered=false}

一致连续的条件则是

$$
\begin{aligned}
&\forall\varepsilon>0,\quad\exists\delta>0,\\
&\forall x,y\in D,\quad P.
\end{aligned}
$$ {numbered=false}

一致连续时，把 $y$ 固定为任意一点就得到该点的连续性。要否定一致连续，只需找出**一个固定的输出误差**，使每个正半径内都能找到一对违反误差要求的输入。两点都可以随半径改变。用量词写成

$$
\begin{gathered}
\exists\varepsilon_0>0,\quad\forall\delta>0,\\
\exists x,y\in D,\quad\left\lvert x-y\right\rvert<\delta,\\
\left\lvert f\left(x\right)-f\left(y\right)\right\rvert\geq\varepsilon_0.
\end{gathered}
$$ {#eq-calc-uniform-denial}

::: theorem {#thm-calc-uniform-pairs title="一致连续的两列判据"}
$f$ 在 $D$ 上一致连续，当且仅当对 $D$ 中任意两列 $\left(x_n\right),\left(y_n\right)$，都有

$$
\begin{gathered}
x_n-y_n\to0\\
\Longrightarrow f\left(x_n\right)-f\left(y_n\right)\to0.
\end{gathered}
$$ {numbered=false}
:::

::: proof
若 $f$ 一致连续，给定 $\varepsilon>0$，选取适用于全体点对的 $\delta>0$。由 $x_n-y_n\to0$，最终有 $\left\lvert x_n-y_n\right\rvert<\delta$，于是输出之差的绝对值最终小于 $\varepsilon$。

反之，若 $f$ 不一致连续，由 @ref(eq-calc-uniform-denial) 取固定的 $\varepsilon_0>0$。对每个正整数 $n$，取半径 $1/n$ 并选出相应的 $x_n,y_n$。则

$$
\begin{aligned}
\left\lvert x_n-y_n\right\rvert&<1/n,\\
\left\lvert f\left(x_n\right)-f\left(y_n\right)\right\rvert
&\geq\varepsilon_0.
\end{aligned}
$$ {#eq-calc-bad-pairs}

这与两列判据中的要求矛盾。
:::

这里不要求两列各自收敛。若它们都趋于 $D$ 内的同一点，逐点连续就能控制输出之差。要找反例，可以让两列同时向无穷远移动，或者让它们趋于定义域之外的同一个端点。

::: example {#exa-calc-square-uniform title="平方函数的半径怎样随位置改变"}
在 $\left[0,2\right]$ 上，任意两点都满足

$$
\begin{aligned}
\left\lvert x^2-y^2\right\rvert
&=\left\lvert x-y\right\rvert\left\lvert x+y\right\rvert\\
&\leq4\left\lvert x-y\right\rvert.
\end{aligned}
$$ {numbered=false}

所以可取 $\delta=\varepsilon/4$。同理，在任何有界集合上，先取 $R>0$ 使全部输入的绝对值不超过 $R$，再取 $\delta=\varepsilon/\left(2R\right)$ 即可。

在全实线上，试让非负的起点 $s$ 逐渐增大。向右移动 $h>0$，面积增量为

$$
\left(s+h\right)^2-s^2=2sh+h^2.
$$ {numbered=false}

让这个增量恰为 $1$，解得所需的移动距离

$$
\begin{aligned}
h_s&=\sqrt{s^2+1}-s\\
&=\frac1{\sqrt{s^2+1}+s}.
\end{aligned}
$$ {#eq-calc-square-step}

取 $s=n$，则 $0<h_n<1/\left(2n\right)$。两列 $n$ 和 $n+h_n$ 的距离趋于零，平方之差却恒为 $1$，由两列判据，平方函数在 $\RR$ 上不一致连续。
:::

![上图显示起点为一和四时面积增量达到一所需的步长，下图显示起点越大所需步长越小](../assets/figures/calc-uniform-step.svg) {#fig-calc-uniform-step caption="上图横轴是移动距离，起点不同，达到同一增量所需的距离也不同。下图横轴换成起点位置。阴影标出起点从 0 到 2 的范围，曲线继续向右时逐渐接近零。"}

第四章求过平方函数在 @ref(ex-calc-163, text="一个给定中心的最大半径")。如果只发现按某个公式选出的半径会随起点右移而趋于零，还不能排除存在更好的选法。@ref(eq-calc-square-step) 给出的是实际产生单位误差的两点间距，任何比它更大的半径都会失败。

::: exercise {#ex-calc-open-reciprocal title="有界区间上的倒数"}
证明 $f\left(x\right)=1/x$ 在 $\left(0,1\right)$ 上连续但不一致连续。在 $\left[1,+\infty\right)$ 上它是否一致连续？

**提示**　先取两个相邻正整数的倒数。再检查通分后的分母有无统一的正下界。
:::

::: solution {fold="closed"}
分母在定义域内不为零，所以函数连续。对 $n\geq2$，取 $x_n=1/n$，$y_n=1/\left(n+1\right)$，则

$$
x_n-y_n=\frac1{n\left(n+1\right)}\to0,
$$ {numbered=false}

但两个倒数之差恒为 $-1$，故在 $\left(0,1\right)$ 上不一致连续。在 $x,y\geq1$ 时，

$$
\left\lvert\frac1x-\frac1y\right\rvert
=\frac{\left\lvert x-y\right\rvert}{xy}
\leq\left\lvert x-y\right\rvert,
$$ {numbered=false}

取 $\delta=\varepsilon$ 即得一致连续。
:::

### 闭区间上为什么可以统一选半径

对每个点分别取一个半径，再取这些半径中的最小值，这个办法有两个困难。无穷多个正数未必有最小值，它们的下确界也可能为零。例如对常值函数，在每个 $x\in\left(0,1\right]$ 处指定半径 $x$，在零处指定半径 $1$，这些半径都有效，下确界却为零。要证明存在一种共同的选法，可以从反面考察 @ref(eq-calc-bad-pairs) 的点对能往哪里去。

::: theorem {#thm-calc-heine-cantor title="海涅–康托尔定理（Heine–Cantor theorem）"}
设 $a\leq b$。若 $f$ 在闭区间 $\left[a,b\right]$ 上连续，则 $f$ 在这个区间上一致连续。
:::

::: proof
假设结论不成立。由 @ref(eq-calc-bad-pairs) 可取 $\varepsilon_0>0$ 和区间内两列 $x_n,y_n$，输入距离小于 $1/n$，但输出距离至少为 $\varepsilon_0$。

由 @ref(thm-calc-bw)，从第一列中抽出收敛子列 $x_{n_k}\to c$。闭区间包含这个极限。对第二列取**同一组下标**，由三角不等式，

$$
\begin{aligned}
\left\lvert y_{n_k}-c\right\rvert
&\leq\left\lvert y_{n_k}-x_{n_k}\right\rvert
+\left\lvert x_{n_k}-c\right\rvert\\
&<\frac1{n_k}+\left\lvert x_{n_k}-c\right\rvert\to0.
\end{aligned}
$$ {numbered=false}

所以 $y_{n_k}\to c$。由于 $f$ 在 $c$ 处连续，两列对应的函数值都趋于 $f\left(c\right)$，从而

$$
\left\lvert f\left(x_{n_k}\right)-f\left(y_{n_k}\right)\right\rvert\to0.
$$ {numbered=false}

这与每一对函数值的距离都至少为 $\varepsilon_0$ 矛盾。
:::

若分别抽两条子列，两组下标可能不同，原来第 $n$ 对输入之间的距离估计就用不上了。这个证明把「所有点对」的要求归结到了极限点 $c$ 处的一次连续性检验。

### 哪些结论能推广到闭有界集

最值定理和海涅–康托尔定理只用了定义域的一条性质，即其中每个数列都有子列收敛到集合内的一点。这条性质称为**列紧性**（sequential compactness）。在欧氏空间中，紧致性、列紧性和闭且有界等价 [@rudin-pma]。下面直接验证后文要用的方向。

::: proposition {#prop-calc-compact-extension title="有限维闭有界集上的连续函数"}
设 $K\subseteq\RR^d$ 是非空闭有界集，$d$ 为正整数。若 $f\colon K\to\RR$ 连续，则它在 $K$ 上取得最大值与最小值，并且一致连续。这里用欧氏距离代替输入之差的绝对值。
:::

::: proof
任取 $K$ 中一列点。因 $K$ 有界，每个坐标构成的数列都有界。对第一坐标用 @ref(thm-calc-bw) 抽出一条子列，再在这条子列中按第二坐标抽取。第二次抽取保留了第一坐标的收敛性。依次做完 $d$ 次，得到一条所有坐标都收敛的子列。

把坐标极限合成点 $u$。子列各点到 $u$ 的距离的平方是 $d$ 个坐标误差的平方和，有限项都趋于零，故子列趋于 $u$。闭集包含其中收敛点列的极限，所以 $u\in K$。

连续性的数列判据和两列判据的证明只须把输入距离换成欧氏距离。现在对函数值无界的假设、逼近上确界的点列和违反一致连续的点对，分别按 @ref(thm-calc-evt) 和 @ref(thm-calc-heine-cantor) 的证明抽取子列，所得极限都在 $K$ 内，结论随之成立。
:::

这说明了为什么连续目标函数在非空紧可行域上有最优解，也说明了为什么在闭有界矩形上能对连续函数统一控制误差。对某个具体函数，紧致性并非取得最值或一致连续的必要条件。例如常值函数在整个实线上也有这两种性质。另一方面，@ref(ex-calc-gap-domain) 的定义域虽然紧，却缺了一段，无法照搬介值定理。

## 用距离估计连续性 {#sec-calc-holder-lipschitz}

### 已知输入误差时怎样估计输出

一致连续保证存在共同的半径。计算时常希望直接给出输入误差与输出误差之间的关系。例如章首的面积误差不超过分点偏差，而平方根在零附近会放大小的输入偏差。两种情况可以用不同的幂次表示。

::: definition {#def-calc-holder title="赫尔德连续与利普希茨连续"}
固定 $0<\alpha\leq1$。若存在常数 $C>0$，对所有 $x,y\in D$ 都有

$$
\left\lvert f\left(x\right)-f\left(y\right)\right\rvert
\leq C\left\lvert x-y\right\rvert^\alpha,
$$ {numbered=false}

则称 $f$ 在 $D$ 上**赫尔德连续**（Hölder continuous），指数为 $\alpha$。当 $\alpha=1$ 时，称为**利普希茨连续**（Lipschitz continuous）。
:::

利普希茨条件等价于任意两不同点间的割线斜率的绝对值有一个共同上界。它不要求每一点有切线。对任意满足 @ref(def-calc-holder) 中估计的函数，给定 $\varepsilon>0$，取

$$
\delta=\left(\frac{\varepsilon}{C}\right)^{1/\alpha},
$$ {numbered=false}

即可保证一致连续。

::: example {#exa-calc-root-holder title="平方根在零附近的变化"}
设 $x\geq y\geq0$。注意到 $\sqrt x-\sqrt y\leq\sqrt x+\sqrt y$，有

$$
\begin{gathered}
\left(\sqrt x-\sqrt y\right)^2\\
\leq\left(\sqrt x-\sqrt y\right)\left(\sqrt x+\sqrt y\right)\\
=x-y.
\end{gathered}
$$ {numbered=false}

交换两点并开方，得

$$
\left\lvert\sqrt x-\sqrt y\right\rvert
\leq\sqrt{\left\lvert x-y\right\rvert}.
$$ {numbered=false}

故平方根在整个非负半轴上都是指数为 $1/2$ 的赫尔德连续函数，取 $\delta=\varepsilon^2$ 即可。若它在 $\left[0,1\right]$ 上利普希茨连续，取 $y=0$，则每个 $0<x\leq1$ 都应满足 $1/\sqrt x\leq C$，这不可能。
:::

::: exercise {#ex-calc-holder-diameter title="改变赫尔德指数"}
固定 $0<\alpha<1$。若 $D\subseteq\left[0,2\right]$ 且 $f$ 在 $D$ 上满足利普希茨条件，证明它在 $D$ 上也满足指数为 $\alpha$ 的赫尔德条件。恒等函数在 $\RR$ 上还有这个性质吗？

**提示**　把距离写成两个幂的乘积，其中一个幂的指数为 $1-\alpha$。
:::

::: solution {fold="closed"}
设利普希茨常数为 $K>0$，记 $r=\left\lvert x-y\right\rvert$。因为 $0\leq r\leq2$，有

$$
Kr=Kr^{1-\alpha}r^\alpha
\leq K2^{1-\alpha}r^\alpha.
$$ {numbered=false}

所以可取 $C=K2^{1-\alpha}$。在全实线上，恒等函数的利普希茨常数可取 $1$。若有题设指数的赫尔德估计，取 $x=n$，$y=0$，则 $n^{1-\alpha}\leq C$ 对所有正整数都成立。选 $n>C^{1/\left(1-\alpha\right)}$ 即得矛盾。
:::

### 与光滑性的关系

后文用 $C^k$ 表示直到 $k$ 阶的导数都存在且连续的函数类，$C^0$ 表示连续函数类。闭区间端点采用相应的单侧导数。所有阶都满足条件时记作 $C^\infty$。下表中的距离均指同一给定定义域内两点的距离。

::: table {#tab-calc-cont-hierarchy caption="比较连续性条件时要检查的量"}
| 条件 | 需要控制什么 |
| --- | --- |
| 逐点连续 | 在每个固定点选半径 |
| 一致连续 | 对所有点共用半径 |
| 赫尔德连续 | 给定幂次的距离估计 |
| 利普希茨连续 | 割线斜率的绝对值 |
| $C^k$ 光滑性 | 各阶导数直到第 $k$ 阶的连续性 |
:::

在非退化闭区间上，若 $f\in C^1$，由最值定理，$\left\lvert f'\right\rvert$ 有正上界 $M$。学过 @ref(thm-calc-mvt, text="拉格朗日中值定理") 后可知，对任意 $x<y$，存在 $\xi\in\left(x,y\right)$，使

$$
\begin{aligned}
\left\lvert f\left(y\right)-f\left(x\right)\right\rvert
&=\left\lvert f'\left(\xi\right)\right\rvert\left(y-x\right)\\
&\leq M\left(y-x\right).
\end{aligned}
$$ {numbered=false}

故 $f$ 利普希茨连续。这个推论用到了区间内导数有界。平方函数在全实线上有连续导数，却连一致连续都不满足。逆向也要小心，$\left\lvert x\right\rvert$ 在实线上利普希茨连续，但在零处左右差商分别是 $-1$ 和 $1$，没有导数。

在闭区间上，逐点连续与一致连续已由 @ref(thm-calc-heine-cantor) 联系起来，二者等价。若想看一致连续却不满足任何正指数赫尔德条件的例子，见 @ref(ex-calc-185)。

### 回到分点误差

对于分线段得到的面积，我们先用介值定理找出指定面积的分法，再用最值定理保证存在最优分法。统一的误差估计还告诉我们，若只能在间隔为 $1/N$ 的刻度上选点，取最近的刻度，位置误差至多为 $1/\left(2N\right)$，面积误差也至多为 $1/\left(2N\right)$。

对一般连续函数，海涅–康托尔定理保证在闭区间上只要分得足够细，每一小段内的函数值之差就都能小于指定误差。这正是后面研究 @ref(def-calc-riemann-integral, text="黎曼积分") 时控制上下和之差的依据。若还想知道在某个位置移动一小步时，面积增量约为步长的多少倍，就要研究 @ref(def-calc-derivative, text="导数")。

本章可先做 @ref(ex-calc-8) 至 @ref(ex-calc-10)，再做 @ref(ex-calc-178) 至 @ref(ex-calc-186)。@ref(ch-lab-01-real-limits, text="确界与逼近实验") 的实验 16–18 检验二分误差、网格上的最大面积与平方函数的一致连续性。
