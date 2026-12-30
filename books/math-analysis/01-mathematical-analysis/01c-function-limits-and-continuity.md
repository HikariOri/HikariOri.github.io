---
id: ch-calc-function-limits
title: 函数极限与极限运算
---

# 函数极限与极限运算

一个正方形的边长应为 $2$，面积应为 $4$。若实际边长为 $x$，要求面积与 $4$ 的差的绝对值小于 $1$，边长允许偏差多少？

边长增加和减少同样的量，面积的变化并不对称。例如，边长从 $2$ 增加到 $2.2$，面积增加 $0.84$。边长从 $2$ 减少到 $1.8$，面积只减少 $0.76$。若要对两个方向规定同一个误差限，就要兼顾两侧。若把允许的面积误差从 $1$ 改成任意正数，还能做到吗？

在 @ref(def-calc-seq-limit, text="数列极限") 中，给定误差以后要选一个下标，控制其后的每一项。现在要选的是一个半径，控制落在指定范围内的每一个输入。

## 定义域与函数极限 {#sec-calc-function-limits}

### 在哪些点考察极限

设 $D\subseteq\RR$，$f\colon D\to\RR$。给定 $a\in\RR$ 和 $r>0$，从开区间 $\left(a-r,a+r\right)$ 中删去中心 $a$，得到**去心邻域**（punctured neighborhood）

$$
U^\circ\left(a,r\right)
=\left(a-r,a+r\right)\setminus\left\{a\right\}.
$$ {numbered=false}

在这个范围内，只有属于 $D$ 的点才能代入 $f$。以下用

$$
D_r=\left\{x\in D\mid 0<\left\lvert x-a\right\rvert<r\right\}
$$ {numbered=false}

表示这些输入。记号 $D_r$ 中省略了固定的中心 $a$。

::: definition {#def-calc-accumulation title="定义域的聚点"}
若对每个 $r>0$ 都有 $D_r\ne\varnothing$，就称 $a$ 为 $D$ 的**聚点**（accumulation point）。
:::

若 $D$ 包含 $a$ 的某个去心邻域，这个条件自然成立。它也允许定义域只在一侧、甚至只在一串分散的位置上靠近 $a$。

::: example {#exa-calc-sparse-domain title="定义域只有一列点"}
取 $\displaystyle D=\left\{1/n\mid n\in\NN^+\right\}$。给定 $r>0$，按 @ref(thm-calc-archimedean) 选 $n>1/r$，就有 $0<1/n<r$。所以 $0$ 是 $D$ 的聚点，尽管 $0\notin D$。

反过来，$1$ 属于 $D$，但其余各点都不超过 $1/2$。以 $1$ 为中心、半径为 $1/2$ 的去心邻域与 $D$ 不相交。定义域内满足这一条件的点称为**孤立点**（isolated point）。
:::

### 从输出误差反求输入半径

::: definition {#def-calc-limit title="函数极限的 $\\varepsilon$–$\\delta$ 定义"}
设 $a$ 是 $D$ 的聚点，$L\in\RR$。若对任意 $\varepsilon>0$，都存在 $\delta>0$，使每个 $x\in D$ 只要满足 $0<\left\lvert x-a\right\rvert<\delta$，便有 $\left\lvert f\left(x\right)-L\right\rvert<\varepsilon$，就称 $f$ 在 $x$ 趋于 $a$ 时以 $L$ 为**极限**（limit），记作 $\displaystyle\lim_{x\to a}f\left(x\right)=L$，也写作 $x\to a$ 时 $f\left(x\right)\to L$。

用上述 $D_\delta$，条件可写成

$$
\begin{gathered}
\forall\varepsilon>0,\quad\exists\delta>0,\\
\forall x\in D_\delta,\quad
\left\lvert f\left(x\right)-L\right\rvert<\varepsilon.
\end{gathered}
$$ {#eq-calc-epsilon-delta}
:::

先指定输出误差 $\varepsilon$，再选择输入半径 $\delta$，最后才检查 $x$。半径可以依赖于 $\varepsilon$ 和已经确定的函数、中心及候选极限。它必须对整个 $D_\delta$ 有效。若某个半径可用，任何更小的正半径也可用。

条件 $0<\left\lvert x-a\right\rvert$ 排除了 $x=a$。因而改写、补上或删去 $f\left(a\right)$ 都不改变极限。另一方面，若 $a$ 不是聚点，取一个使 $D_\delta$ 为空的半径，则无论写下什么 $L$，都找不到违背误差要求的输入。聚点假设排除了这种情形 [@rudin-pma]。

::: example {#ex-calc-limit-square title="用定义证明平方函数的极限"}
证明 $\displaystyle\lim_{x\to2}x^2=4$。先把面积误差写成

$$
\left\lvert x^2-4\right\rvert
=\left\lvert x-2\right\rvert\left\lvert x+2\right\rvert.
$$ {numbered=false}

**先限制变化范围**　若直接要求 $\left\lvert x-2\right\rvert<\varepsilon/\left\lvert x+2\right\rvert$，右边还含有待检查的 $x$。先要求 $\left\lvert x-2\right\rvert<1$，于是 $1<x<3$，第二个因子就有统一的上界 $5$。

**再分配误差**　给定 $\varepsilon>0$，取

$$
\delta=\min\left\{1,\frac{\varepsilon}{5}\right\}.
$$ {#eq-calc-square-radius}

若 $0<\left\lvert x-2\right\rvert<\delta$，则

$$
\begin{aligned}
\left\lvert x^2-4\right\rvert
&<5\left\lvert x-2\right\rvert\\
&<5\delta\leq\varepsilon.
\end{aligned}
$$ {numbered=false}

这就按 @ref(def-calc-limit) 验证了所求极限。对于章首的边长，即使把 $x=2$ 本身也纳入检查，误差为零，仍满足要求。
:::

![平方曲线上横坐标介于一点八和二点二之间的部分，纵坐标在三和五之间](../assets/figures/calc-square-window.svg) {#fig-calc-square-window caption="面积误差限为 1 时，取边长误差限 0.2。两条竖虚线之间的曲线落在横带内。中心的空心点表示检验极限时略去这个输入。"}

在 @ref(fig-calc-square-window) 中，曲线到横带边界还留有余地。把边长写成 $2+h$，当 $\left\lvert h\right\rvert<d$ 时，

$$
\left\lvert 4h+h^2\right\rvert
\leq 4\left\lvert h\right\rvert+h^2<4d+d^2.
$$ {numbered=false}

若令 $4d+d^2=1$，则 $\left(2+d\right)^2=5$，正根为 $d=\sqrt5-2$。这个半径可用。若再增大，$x=2+d$ 就会落入新的开区间内，而此处面积误差恰为 $1$。所以它是最大可用半径。只要证明极限存在，@ref(eq-calc-square-radius) 的简单估计已经足够。

::: exercise {#ex-calc-square-choice title="能否把分母五换成四"}
若取 $\delta=\varepsilon/4$，能否保证平方函数的误差要求？仅代入 $x=2+\delta$ 能否否定这个选择？

**提示**　取 $\varepsilon=1$，在 $\sqrt5$ 与 $2+1/4$ 之间选一个方便平方的小数。
:::

::: solution {fold="closed"}
不能保证。取 $\varepsilon=1$，此时 $\delta=1/4$。选 $x=2.24$，则 $0<0.24<1/4$，但 $x^2=5.0176$，面积误差为 $1.0176$。

单试 $x=2+\delta$ 无法否定这个半径，因为定义只检查距离严格小于 $\delta$ 的点。刚才的反例在开区间内部。
:::

### 否定一个候选极限

对固定的 $L$，逐个否定 @ref(eq-calc-epsilon-delta) 中的量词，得

$$
\begin{gathered}
\exists\varepsilon_0>0,\quad\forall\delta>0,\\
\exists x\in D_\delta,\quad
\left\lvert f\left(x\right)-L\right\rvert\geq\varepsilon_0.
\end{gathered}
$$ {#eq-calc-function-negation}

要先固定一个正误差，再考虑任意小的半径。反例点可以随半径改变。上一题只否定了一个选取半径的公式。这里要否定 $L$，就得排除该误差下的**所有**正半径。若要证明没有有限极限，还得对每个实数 $L$ 都做到这一点，参见 @ref(math-foundations::ex-sets-23, text="极限定义的逻辑")。

## 有限极限与局部估计 {#sec-calc-local-estimates}

下文说某个性质在 $a$ 附近成立，除非另有说明，都指存在 $r>0$，使它在整个 $D_r$ 上成立。若有有限多个这样的要求，可取相应半径的最小值，使它们在同一范围内成立。

::: theorem {#thm-calc-limit-unique title="函数极限的唯一性、局部有界性与保号性"}
设 $a$ 是 $D$ 的聚点，$x\to a$ 时 $f\left(x\right)\to L\in\RR$。则

1. 极限唯一。
2. 存在 $\delta>0$ 和 $M>0$，使 $x\in D_\delta$ 时 $\left\lvert f\left(x\right)\right\rvert\leq M$。
3. 若 $L>0$，则在 $a$ 附近有 $f\left(x\right)>L/2$。若 $L<0$，则在 $a$ 附近有 $f\left(x\right)<L/2$。
:::

::: proof
**唯一性**　假设两个不同的实数 $A,B$ 都是极限。取 $\varepsilon=\left\lvert A-B\right\rvert/2$。分别按此误差取两个半径，再取较小者 $\delta$。因为 $a$ 是聚点，可以取到 $x\in D_\delta$。令 $y=f\left(x\right)$，则

$$
\begin{aligned}
\left\lvert A-B\right\rvert
&\leq\left\lvert A-y\right\rvert+\left\lvert y-B\right\rvert\\
&<2\varepsilon=\left\lvert A-B\right\rvert,
\end{aligned}
$$ {numbered=false}

矛盾。聚点条件正用在选取这一个共同输入的地方。

**局部有界性**　对误差 $1$ 取半径，则在相应范围内，

$$
\begin{aligned}
\left\lvert f\left(x\right)\right\rvert
&\leq\left\lvert f\left(x\right)-L\right\rvert+\left\lvert L\right\rvert\\
&<1+\left\lvert L\right\rvert.
\end{aligned}
$$ {numbered=false}

取 $M=1+\left\lvert L\right\rvert$ 即可。

**局部保号性**　若 $L\ne0$，按误差 $\left\lvert L\right\rvert/2$ 取半径。$L>0$ 时，误差带的下边界为 $L/2$。$L<0$ 时，上边界为 $L/2$。两种情形都得到

$$
\left\lvert f\left(x\right)\right\rvert>\frac{\left\lvert L\right\rvert}{2}>0.
$$ {#eq-calc-function-away}
:::

这个估计还说明，若分母的极限非零，就能在足够小的去心邻域内取倒数。即使函数值处处为正，极限仍可能为零，例如在 $x\ne0$ 时取 $f\left(x\right)=x^2$，由 $\delta=\sqrt{\varepsilon}$ 即得它在 $0$ 处的极限为零。

::: exercise {#ex-calc-hole-value title="补上中心点后会改变什么"}
设 $f\left(x\right)=2+x$（$x\ne0$），另定 $f\left(0\right)=-100$。求 $x\to0$ 时的极限。能否找一个以 $0$ 为中心的开区间，使其中每一点的函数值都大于 $1$？若只要求绝对值有界呢？

**提示**　分别检查去心邻域与被删去的一点。
:::

::: solution {fold="closed"}
当 $x\ne0$ 时，$\left\lvert f\left(x\right)-2\right\rvert=\left\lvert x\right\rvert$，取 $\delta=\varepsilon$ 即得极限为 $2$。若 $0<\left\lvert x\right\rvert<1$，则 $1<f\left(x\right)<3$。但任何以零为中心的开区间都包含 $0$，而 $f\left(0\right)<1$。

在 $\left(-1,1\right)$ 上取 $M=100$ 就能同时控制中心与其他点的函数值的绝对值。改变一点可以破坏正性，却只需把原来的界与新值的绝对值取较大者，就能保持有界性。
:::

## 用数列检验函数极限 {#sec-calc-sequential-limit}

给定一列输入 $x_n\in D$，若 $x_n\ne a$ 且 $x_n\to a$，就可以沿这些位置观察一列输出 $f\left(x_n\right)$。一条这样的数列能帮助猜测极限。若对所有这样的数列都得到同一个答案，能否保证函数极限存在？

::: theorem {#thm-calc-heine-bridge title="海涅定理（归结原则，Heine's theorem）"}
设 $a$ 是 $D$ 的聚点，$f\colon D\to\RR$，$L\in\RR$。下列两条等价。

1. $\displaystyle\lim_{x\to a}f\left(x\right)=L$。
2. 对任意满足 $x_n\in D$、$x_n\ne a$ 且 $x_n\to a$ 的数列，都有 $f\left(x_n\right)\to L$。
:::

::: proof
**从函数到数列**　任取第二条中的数列。给定 $\varepsilon>0$，先由函数极限取 $\delta>0$。再把 $\delta$ 作为数列的允许误差，由 $x_n\to a$ 取 $N$，使 $n>N$ 时 $\left\lvert x_n-a\right\rvert<\delta$。因 $x_n\in D$ 且 $x_n\ne a$，有 $x_n\in D_\delta$。于是

$$
\left\lvert f\left(x_n\right)-L\right\rvert<\varepsilon
\qquad\left(n>N\right).
$$ {numbered=false}

**从数列到函数**　若第一条不成立，由 @ref(eq-calc-function-negation) 取固定的 $\varepsilon_0>0$。依次把半径取为 $1,1/2,1/3,\ldots$。第 $n$ 次在 $D_{1/n}$ 中选出一个 $x_n$，使

$$
\begin{aligned}
0&<\left\lvert x_n-a\right\rvert<1/n,\\
\left\lvert f\left(x_n\right)-L\right\rvert&\geq\varepsilon_0.
\end{aligned}
$$ {numbered=false}

由第一行及夹逼定理，$x_n\to a$。而第二行使输出列不可能趋于 $L$，与第二条矛盾。
:::

每个 $D_{1/n}$ 都非空，在其中各取一点便得到一列避开 $a$ 且趋于 $a$ 的输入。若已有一条输入列的函数值发散，就能排除有限极限。若有两条输入列的函数值趋向不同的数，也能由 @ref(thm-calc-seq-unique, text="数列极限的唯一性") 排除有限极限。

::: example {#exa-calc-sine-paths title="从正弦的相位反求趋近路径"}
考察 $x\to0$ 时的 $\sin\left(1/x\right)$。为了让函数值始终等于 $0$ 或始终等于 $1$，可先选定相位，再取倒数。对正整数 $n$ 令

$$
\begin{aligned}
x_n&=\frac1{2n\pi},\\
y_n&=\frac1{2n\pi+\pi/2}.
\end{aligned}
$$ {#eq-calc-sine-paths}

因为 $0<y_n<x_n$ 且 $x_n\to0$，两列都从右侧趋于零。由周期性，

$$
\begin{aligned}
\sin\left(1/x_n\right)&=0,\\
\sin\left(1/y_n\right)&=1.
\end{aligned}
$$ {numbered=false}

所以函数没有极限。这里甚至无需比较原点两侧，只在正半轴上就已找到冲突。
:::

::: exercise {#ex-calc-sine-denial title="用定义排除每个候选值"}
不用海涅定理，直接按 @ref(eq-calc-function-negation) 证明上一例中的函数没有有限极限。能否对所有候选值共用同一个正误差？

**提示**　若 $L$ 到 $0$ 和 $1$ 的距离都小于 $1/2$，会发生什么？
:::

::: solution {fold="closed"}
取 $\varepsilon_0=1/2$。对任意 $L\in\RR$，由

$$
1\leq\left\lvert L\right\rvert+\left\lvert1-L\right\rvert
$$ {numbered=false}

知两项至少有一项不小于 $1/2$。给定 $\delta>0$，取正整数 $n>1/\left(2\pi\delta\right)$，则 $0<y_n<x_n<\delta$。若 $\left\lvert L\right\rvert\geq1/2$ 就选 $x_n$，否则选 $y_n$。所选点的输出到 $L$ 的距离至少为 $1/2$，而 $\delta$ 可以任意小。
:::

## 极限运算与估计 {#sec-calc-function-arithmetic}

### 在同一组输入上运算

以下各函数都在同一集合 $D$ 上考察，$a$ 是 $D$ 的聚点。若原定义域不同，先取共同定义域，并检查 $a$ 仍是它的聚点。例如两个函数分别只在正半轴和负半轴上定义，它们各自在零处有极限也不能保证能逐点相加。

若只把定义域缩小到一个仍以 $a$ 为聚点的子集，原来选好的半径依然有效，极限不变。两个函数若在某个 $D_r$ 上相等，则一个有极限时，另一个的极限也相同。证明时只需把前者的半径与 $r$ 取较小者。这正是求极限时可以在去心邻域内约去公因子的依据。

::: theorem {#thm-calc-function-arithmetic title="有限极限的四则运算与保序性"}
设 $x\to a$ 时 $f\left(x\right)\to A$，$g\left(x\right)\to B$，其中 $A,B\in\RR$。则在同一趋近过程中，

$$
\begin{aligned}
f\left(x\right)+g\left(x\right)&\to A+B,\\
f\left(x\right)-g\left(x\right)&\to A-B,\\
f\left(x\right)g\left(x\right)&\to AB.
\end{aligned}
$$ {numbered=false}

若 $B\ne0$，则商在 $a$ 附近有定义，且 $f\left(x\right)/g\left(x\right)\to A/B$。若在 $a$ 附近有 $f\left(x\right)\leq g\left(x\right)$，则 $A\leq B$。
:::

::: proof
任取 $x_n\in D$，使 $x_n\ne a$ 且 $x_n\to a$。由 @ref(thm-calc-heine-bridge)，

$$
f\left(x_n\right)\to A,\qquad g\left(x_n\right)\to B.
$$ {numbered=false}

对这两列用 @ref(thm-calc-seq-arithmetic)，得和、差、积分别趋于 $A+B$、$A-B$、$AB$。由于输入列任意，再用海涅定理的反方向即得前三式。

若 $B\ne0$，由 @ref(eq-calc-function-away) 可取 $r>0$，使 $g$ 在 $D_r$ 内不为零。将定义域限制到 $D_r$，它仍以 $a$ 为聚点。在这里任取上述输入列，由数列的商法则得输出的商趋于 $A/B$，再应用海涅定理。

若在 $a$ 附近有 $f\left(x\right)\leq g\left(x\right)$，取一条这样的输入列，就有 $f\left(x_n\right)\leq g\left(x_n\right)$ 最终成立。由 @ref(thm-calc-seq-order) 得 $A\leq B$。
:::

常数函数的误差恒为零。对恒等函数，取 $\delta=\varepsilon$ 就得到 $\displaystyle\lim_{x\to a}x=a$。逐次使用四则运算，便可对多项式以及分母在 $a$ 处不为零的有理函数直接代入。

::: example {#exa-calc-factor-hole title="约去极限为零的公因子"}
求 $\displaystyle\lim_{x\to2}\frac{x^2-4}{x-2}$。分母极限为零，不能对原式直接用商法则。对每个 $x\ne2$，有

$$
\begin{aligned}
\frac{x^2-4}{x-2}
&=\frac{\left(x-2\right)\left(x+2\right)}{x-2}\\
&=x+2.
\end{aligned}
$$ {numbered=false}

右端趋于 $4$，故原极限为 $4$。直接算误差也得到 $\left\lvert x+2-4\right\rvert=\left\lvert x-2\right\rvert$，取 $\delta=\varepsilon$ 即可。即使把原分式在 $2$ 处的值补成 $100$，这个估计也不受影响。
:::

### 夹逼与有界因子

::: theorem {#thm-calc-squeeze title="夹逼定理（squeeze theorem）"}
设在 $a$ 附近有 $g\left(x\right)\leq f\left(x\right)\leq h\left(x\right)$，并且 $x\to a$ 时 $g\left(x\right)$ 与 $h\left(x\right)$ 都趋于同一个实数 $L$。则 $f\left(x\right)\to L$。
:::

::: proof
设大小关系在 $D_r$ 上成立。给定 $\varepsilon>0$，分别为 $g,h$ 选取半径 $\delta_1,\delta_2$，取 $\delta=\min\left\{r,\delta_1,\delta_2\right\}$。对任意 $x\in D_\delta$，有

$$
\begin{aligned}
L-\varepsilon&<g\left(x\right)\leq f\left(x\right),\\
f\left(x\right)&\leq h\left(x\right)<L+\varepsilon.
\end{aligned}
$$ {numbered=false}

所以 $\left\lvert f\left(x\right)-L\right\rvert<\varepsilon$。这里只用了下方函数的下界和上方函数的上界。
:::

保序性用来比较两个已知存在的极限。夹逼定理还可以证明中间函数的极限存在。例如 $u\left(x\right)\to0$，在 $a$ 附近有 $\left\lvert v\left(x\right)\right\rvert\leq M$，其中 $M>0$。由绝对值的定义，$\left\lvert u\left(x\right)\right\rvert\to0$。再用

$$
\left\lvert u\left(x\right)v\left(x\right)\right\rvert
\leq M\left\lvert u\left(x\right)\right\rvert
$$ {numbered=false}

就知乘积趋于零，无需 $v$ 本身有极限。@ref(fig-calc-sine-envelope) 中乘以 $x^2$ 后，函数值始终夹在 $-x^2$ 和 $x^2$ 之间。

![同一段正半轴上的正弦振荡，乘以自变量的平方后振幅受两条抛物线约束](../assets/figures/calc-sine-envelope.svg) {#fig-calc-sine-envelope caption="两图横坐标相同，纵轴刻度不同。上图的圆点与方点分别标出输出为 0 和 1 的位置。下图虚线给出上下界。实线只画出部分区间。"}

::: exercise {#ex-calc-shrinking-factor title="乘上趋于零的因子就够了吗"}
当 $x\to0$ 时，分别考察 $x\sin\left(1/x\right)$、$x\cdot\left(1/x\right)$ 和 $x\cdot\left(1/x^2\right)$。哪些趋于零？最后一个乘积有有限极限吗？

**提示**　先检查第二个因子是否局部有界，再看乘积本身。
:::

::: solution {fold="closed"}
第一个乘积的绝对值不超过 $\left\lvert x\right\rvert$，故趋于零。第二个乘积在 $x\ne0$ 时恒等于 $1$，极限为 $1$。第三个乘积等于 $1/x$，取 $x_n=1/n$，输出为 $n$，无界，因而由海涅定理排除了有限极限。后两个乘积的第二个因子都不满足局部有界的条件。
:::

### 复合函数何时能逐层取极限 {#sec-calc-limit-composition}

设内层函数满足 $g\left(x\right)\to b$。这保证 $g\left(x\right)$ 靠近 $b$，却没有保证它避开 $b$。若外层函数在 $b$ 处的值与它的极限不同，代入这个点就可能改变结果。

::: theorem {#thm-calc-limit-composition title="复合函数的极限"}
设 $a$ 是 $D$ 的聚点，$b$ 是 $E$ 的聚点。设 $g\colon D\to\RR$，$f\colon E\to\RR$，且 $g\left(x\right)$ 在 $a$ 附近属于 $E$。已知

$$
\begin{aligned}
\lim_{x\to a}g\left(x\right)&=b,\\
\lim_{t\to b}f\left(t\right)&=L.
\end{aligned}
$$ {numbered=false}

若下列条件中至少一条成立，则 $x\to a$ 时 $f\left(g\left(x\right)\right)\to L$。

1. 在 $a$ 附近恒有 $g\left(x\right)\ne b$。
2. $b\in E$ 且 $f\left(b\right)=L$。
:::

::: proof
给定 $\varepsilon>0$，先对外层函数选取 $\eta>0$。若 $t\in E$ 且 $0<\left\lvert t-b\right\rvert<\eta$，则 $\left\lvert f\left(t\right)-L\right\rvert<\varepsilon$。

再把 $\eta$ 当作内层函数的输出误差，选 $\delta>0$，使 $x\in D_\delta$ 时 $\left\lvert g\left(x\right)-b\right\rvert<\eta$。必要时缩小 $\delta$，使这些 $g\left(x\right)$ 都在 $E$ 中，且在第一种情形下都不等于 $b$。

取 $t=g\left(x\right)$。若 $t\ne b$，上面的外层估计适用。若 $t=b$，则第一条不适用，由第二条知 $f\left(t\right)=L$，误差为零。因此 $D_\delta$ 内所有输入都符合要求。
:::

::: example {#exa-calc-compose-hole title="内层函数反复取到目标值"}
定义

$$
f\left(t\right)=
\begin{cases}
1,&t=0,\\
0,&t\ne0.
\end{cases}
$$ {numbered=false}

显然 $\displaystyle\lim_{t\to0}f\left(t\right)=0$。若 $g\left(x\right)=x^2$，则去心邻域内 $g\left(x\right)>0$，所以复合函数在该去心邻域内恒为零。

若改为 $g\left(x\right)=x\sin\left(1/x\right)$，仍有 $g\left(x\right)\to0$。沿 @ref(eq-calc-sine-paths) 的两列输入，有

$$
\begin{aligned}
g\left(x_n\right)&=0,&
f\left(g\left(x_n\right)\right)&=1,\\
g\left(y_n\right)&=y_n,&
f\left(g\left(y_n\right)\right)&=0.
\end{aligned}
$$ {numbered=false}

两列复合函数值的极限不同，故复合函数在零处没有极限。
:::

在后一种情形中，只要 $g$ 在任意小的去心邻域里仍取到 $0$，就不能忽略 $f\left(0\right)$。若 $b$ 既属于 $E$ 又是 $E$ 的聚点，则定理中的第二个条件就是 $f$ 在 $b$ 处的 @ref(sec-calc-continuity, text="连续性")。

## 单侧极限与定义域的端点 {#sec-calc-one-sided}

若 $a$ 左侧有定义域中的点任意接近 $a$，就称 $a$ 为 $D$ 的左聚点。右聚点的定义类似。写出两侧允许的输入集合，

$$
\begin{aligned}
D_\delta^-&=\left\{x\in D\mid a-\delta<x<a\right\},\\
D_\delta^+&=\left\{x\in D\mid a<x<a+\delta\right\}.
\end{aligned}
$$ {numbered=false}

左聚点条件就是每个 $\delta>0$ 都有 $D_\delta^-\ne\varnothing$。考察右侧时则要求 $D_\delta^+\ne\varnothing$ 对每个 $\delta>0$ 成立。

::: definition {#def-calc-one-sided title="左极限与右极限"}
设 $a$ 是左聚点。在 @ref(eq-calc-epsilon-delta) 中只检查 $x\in D_\delta^-$，所得的 $L$ 称为**左极限**（left-hand limit），记作 $\displaystyle\lim_{x\to a^-}f\left(x\right)=L$。

设 $a$ 是右聚点。只检查 $x\in D_\delta^+$，所得的 $L$ 称为**右极限**（right-hand limit），记作 $\displaystyle\lim_{x\to a^+}f\left(x\right)=L$。
:::

::: proposition {#prop-calc-one-sided title="由两侧判定极限"}
若 $a$ 既是左聚点又是右聚点，则 $f$ 在 $a$ 处的极限为 $L$，当且仅当左、右极限都为 $L$。
:::

::: proof
若极限为 $L$，对每个误差选出的半径同时适用于左右两侧。反过来，给定 $\varepsilon>0$，分别按左右极限取半径 $\delta_-,\delta_+$。令 $\delta=\min\left\{\delta_-,\delta_+\right\}$。每个 $x\in D_\delta$ 都在 $a$ 的某一侧，应用相应的估计，得到 $\left\lvert f\left(x\right)-L\right\rvert<\varepsilon$。
:::

::: example {#exa-calc-direction title="同一公式在两个定义域上的极限"}
对 $x\ne0$，令 $f\left(x\right)=\left\lvert x\right\rvert/x$。负半轴上的值恒为 $-1$，正半轴上的值恒为 $1$。这两个单侧极限不同，所以在 $\RR\setminus\left\{0\right\}$ 上考察时，零处没有极限。

若把定义域改成 $\left(0,1\right]$，那么在零处，$D_\delta$ 与 $D_\delta^+$ 相同。按本章相对于定义域的约定，极限为 $1$。此时没有从左侧趋近的输入，不定义左极限。
:::

::: exercise {#ex-calc-square-root-edge title="平方根在端点的极限"}
在自然定义域上证明 $\displaystyle\lim_{x\to0}\sqrt{x}=0$。若要输出误差小于 $1/100$，可以取多大的半径？这个极限与右极限有何关系？

**提示**　只需处理正输入，可以在非负数之间比较平方。
:::

::: solution {fold="closed"}
定义域是 $\left[0,+\infty\right)$，所以 $D_\delta=\left(0,\delta\right)$。给定 $\varepsilon>0$，取 $\delta=\varepsilon^2$。只要 $0<x<\delta$，便有 $0<\sqrt{x}<\varepsilon$。

误差限取 $1/100$ 时可取 $1/10000$。半径再大就会包含 $x=1/10000$，此时误差等于允许的上限，故不能再大。由于只有右侧输入，这里的极限就是右极限。
:::

## 无穷远处的极限与无穷极限 {#sec-calc-infinite-limits}

$x\to+\infty$ 说明从哪里选输入，$f\left(x\right)\to+\infty$ 说明输出要满足什么条件。两者可以分别出现，也可以同时出现。例如 $1/x$ 在正半轴上，输入足够大时输出接近零，输入从右侧接近零时输出却会超过任意指定的正数。

### 输入越过界限

::: definition {#def-calc-at-infinity title="无穷远处的有限极限"}
设 $D$ 无上界，$L\in\RR$。若满足

$$
\begin{gathered}
\forall\varepsilon>0,\quad\exists M>0,\\
\forall x\in D,\\
x>M\ \Rightarrow\left\lvert f\left(x\right)-L\right\rvert<\varepsilon.
\end{gathered}
$$ {numbered=false}

就称 $L$ 为 $f$ 在**正无穷远处的极限**（limit at positive infinity），记作 $\displaystyle\lim_{x\to+\infty}f\left(x\right)=L$。

若 $D$ 无下界，将 $x>M$ 换成 $x<-M$，就得到 $x\to-\infty$ 时的定义。若 $D$ 中有绝对值任意大的点，将输入条件换成 $\left\lvert x\right\rvert>M$，就得到 $\left\lvert x\right\rvert\to\infty$ 时的定义。
:::

当两端都无界时，最后一种极限为 $L$ 当且仅当两端的极限都为 $L$。正向只需限制输入的符号，反向则把两端分别选出的界取较大者。为避免歧义，下面明确写出 $+\infty$、$-\infty$ 或 $\left\lvert x\right\rvert\to\infty$。

例如 $\left\lvert x\right\rvert\to\infty$ 时 $1/x\to0$。给定 $\varepsilon>0$，取 $M=1/\varepsilon$ 即可。对于 $\left\lvert x\right\rvert/x$，在正、负无穷远处的极限分别为 $1$ 和 $-1$，不能合并成同一个极限。

### 输出越过界限

::: definition {#def-calc-infinite-output title="无穷极限"}
设 $a$ 是 $D$ 的聚点。若满足

$$
\begin{gathered}
\forall G>0,\quad\exists\delta>0,\\
\forall x\in D_\delta,\quad f\left(x\right)>G.
\end{gathered}
$$ {numbered=false}

就称 $x\to a$ 时 $f\left(x\right)$ 趋于正无穷，记作 $\displaystyle\lim_{x\to a}f\left(x\right)=+\infty$。这是**无穷极限**（infinite limit）的一种情形。

将 $f\left(x\right)>G$ 换成 $f\left(x\right)<-G$，得到趋于负无穷的定义。换成 $\left\lvert f\left(x\right)\right\rvert>G$，则表示绝对值趋于正无穷。
:::

输入也可以只从一侧接近 $a$，或趋向无穷远。只需对输入作前述限制。例如在无上界的定义域上，$x\to+\infty$ 时 $f\left(x\right)\to-\infty$ 的含义为

$$
\begin{gathered}
\forall G>0,\quad\exists M>0,\quad\forall x\in D,\\
x>M\ \Rightarrow\ f\left(x\right)<-G.
\end{gathered}
$$ {numbered=false}

::: example {#exa-calc-pole-sign title="倒数的符号与绝对值"}
任给 $G>0$，取 $\delta=1/G$。对 $0<\left\lvert x\right\rvert<\delta$，有

$$
\left\lvert\frac1x\right\rvert
=\frac1{\left\lvert x\right\rvert}>G.
$$ {numbered=false}

若 $0<x<\delta$，则 $1/x>G$。若 $-\delta<x<0$，则 $1/x<-G$。故右极限为 $+\infty$，左极限为 $-\infty$。双侧趋近时只能断言绝对值趋于正无穷。相比之下，$1/x^2$ 在两侧都为正，取 $\delta=1/\sqrt G$ 就能保证 $1/x^2>G$。
:::

无穷极限也比无界性要求得多。无界只要求能找到越过界限的值。趋于正无穷要求一旦输入足够靠近目标，**所有**允许的输出都越过同一个给定界限。见 @ref(ex-calc-166)。

### 无穷远处怎样使用运算法则

对 $x\to+\infty$，可以把输入换成 $t=1/x$，把无穷远处的问题化成零点右侧的问题。

::: proposition {#prop-calc-reciprocal-input title="把正无穷远化为右极限"}
设 $D$ 无上界，令

$$
E=\left\{t>0\mid 1/t\in D\right\}.
$$ {numbered=false}

对 $L\in\RR$，以下两个命题等价。

$$
\begin{aligned}
\lim_{x\to+\infty}f\left(x\right)&=L,\\
\lim_{t\to0^+}f\left(1/t\right)&=L
\quad\left(t\in E\right).
\end{aligned}
$$ {numbered=false}
:::

::: proof
对任意 $r>0$，可取 $x\in D$ 使 $x>1/r$，故 $1/x\in E$ 且 $0<1/x<r$。零确为 $E$ 的右聚点。

给定 $\varepsilon>0$，若第一式成立，按此误差取 $M>0$。只要 $t\in E$ 且 $0<t<1/M$，就有 $1/t\in D$ 且 $1/t>M$。因此第二式可取 $\delta=1/M$。

反之，若第二式给出半径 $\delta>0$，则 $x\in D$ 且 $x>1/\delta$ 时，$1/x\in E$ 且 $0<1/x<\delta$。代入 $t=1/x$，第一式可取 $M=1/\delta$。
:::

令 $t=-1/x$ 同样能将负无穷远化为右极限，此时 $x<-M$ 与 $0<t<1/M$ 等价，代回时用 $x=-1/t$。因此两端的有限极限都能使用已证的四则运算和夹逼定理。若同时考察两端，可分别计算再比较。无穷极限中的无穷符号不能作为实数代入这些法则。

::: example {#exa-calc-infinity-root title="根式中的绝对值"}
求 $\sqrt{x^2+1}/x$ 在正、负无穷远处的极限。提出根号内的平方因子得

$$
\frac{\sqrt{x^2+1}}x
=\frac{\left\lvert x\right\rvert}{x}\sqrt{1+\frac1{x^2}}.
$$ {numbered=false}

令 $u=1/x^2$，当 $\left\lvert x\right\rvert\to\infty$ 时 $u\to0$。由有理化，

$$
\begin{aligned}
0\leq\sqrt{1+u}-1
&=\frac{u}{\sqrt{1+u}+1}\\
&\leq\frac u2.
\end{aligned}
$$ {numbered=false}

根式因子趋于 $1$，符号因子在正半轴为 $1$，在负半轴为 $-1$，所以两个极限分别为 $1$ 和 $-1$。若直接把 $\sqrt{x^2}$ 写成 $x$，就会漏掉负半轴的符号。
:::

::: exercise {#ex-calc-at-infinity-test title="从一个具体误差反求输入范围"}
对 $f\left(x\right)=\left(2x-1\right)/\left(x+3\right)$，求一个 $M>0$，使 $\left\lvert x\right\rvert>M$ 时函数值与 $2$ 的距离小于 $1/100$。能否再减小 $M$？

**提示**　先把分式与 $2$ 相减。哪一侧的分母绝对值更小？
:::

::: solution {fold="closed"}
相减后，误差为 $7/\left\lvert x+3\right\rvert$。若 $\left\lvert x\right\rvert>703$，则 $\left\lvert x+3\right\rvert\geq\left\lvert x\right\rvert-3>700$，误差小于 $1/100$。

若 $M<703$，则 $x=-703$ 满足 $\left\lvert x\right\rvert>M$，但误差恰为 $7/700=1/100$。所以 $703$ 是最小可用的界。一般地，取 $M=3+7/\varepsilon$ 就证明了两端的极限都是 $2$。
:::

本章可先做 @ref(ex-calc-1)、@ref(ex-calc-2)、@ref(ex-calc-5)、@ref(ex-calc-7) 和 @ref(ex-calc-10) 的第一问，再做 @ref(ex-calc-162) 至 @ref(ex-calc-169)。@ref(ch-lab-01-real-limits, text="确界与逼近实验") 的实验 10–12 分别检验输入半径、振荡与无穷远处的误差。

若分子和分母都趋于零，商的极限取决于两者趋于零的相对速度。下一章从 @ref(sec-calc-important-limits, text="无穷小与重要极限") 继续讨论这个问题。
