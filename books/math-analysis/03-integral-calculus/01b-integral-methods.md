---
id: ch-calc-integral-methods
title: 微积分基本定理
---

# 微积分基本定理

水表从零开始计量。以分钟计时，以升计水量。前两分钟内，时刻 $t$ 的进水速率为 $q(t)=1+t^2$ 升每分钟。按 @ref(def-calc-riemann-integral, text="黎曼积分的定义")，时刻 $x$ 的累计水量为

$$
V(x)=\int_0^x (1+t^2)\dif t.
$$ {numbered=false}

有两个方向的问题。只看水表，怎样从相邻两次读数恢复第一分钟末的进水速率？反过来，若已知速率，怎样绕过逐段求和，直接算出两分钟的进水量？

第一个问题要对一个用积分定义的函数求导。第二个问题要从速率的一个原函数读出积分值。两者之间的联系，藏在水表两次读数的差里。

## 从累积量到局部平均值 {#sec-calc-accumulation}

### 先看终点移动时增加了什么

以下设 $a<b$，$f$ 在 $[a,b]$ 上黎曼可积。由 @ref(thm-calc-riemann-add, text="区间可加性")，它在每个闭子区间上也可积。固定起点 $a$，对每个 $x\in[a,b]$ 定义**变上限积分**

$$
F(x)=\int_a^x f(t)\dif t.
$$ {#eq-calc-accumulation}

$t$ 是积分变量，可以换名。$x$ 是终点，它决定积分区间。特别地，$F(a)=0$。对任意 $x,y\in[a,b]$，

$$
F(y)-F(x)=\int_x^y f(t)\dif t.
$$ {#eq-calc-accumulation-change}

两次累积中共同的一段抵消了。若 $y<x$，右边按反向积分理解，表示退回时要扣掉的量。若 $f$ 有正有负，累积的是带符号的量。

::: proposition {#prop-calc-ftc-lipschitz title="可积函数的变上限积分连续"}
若 $|f(t)|\le M$，则对所有 $x,y\in[a,b]$，

$$
|F(y)-F(x)|\!\le\! M|y-x|.
$$ {#eq-calc-ftc-lipschitz}

因而 $F$ 在整个区间上利普希茨连续，特别地，它一致连续。
:::

::: proof
当 $x<y$ 时，由 @ref(eq-calc-riemann-abs, text="积分的绝对值估计")，右向积分的绝对值至多为 $M(y-x)$。当 $x>y$ 时交换两端，积分只变号，绝对值不变。两点重合时差为零。对任意 $\varepsilon>0$，只要两点距离小于 $\varepsilon/(1+M)$，函数值之差的绝对值就小于 $\varepsilon$。
:::

这里并未要求 $f$ 连续。速率即使突然改变，只要有界，在极短时间内也来不及积累有限的非零跳跃量。

::: exercise {#ex-calc-ftc-base title="改从中途计量"}
取 $c\in[a,b]$，令 $F_c(x)=\int_c^x f(t)\dif t$。用 $F$ 表示 $F_c$。若 $x<c$，等式是否仍成立？两只起算时刻不同的水表怎样比较同一段时间内的增量？

**提示**　把 @ref(eq-calc-accumulation-change) 的起点换成 $c$。
:::

::: solution {fold="closed"}
对任意 $x$ 都有 $F_c(x)=F(x)-F(c)$。当 $x<c$ 时，右边是 $-\int_x^c f(t)\dif t$，仍符合定义。因此两表只差常数，$F_c(y)-F_c(x)=F(y)-F(x)$。用读数之差计算增量，不必知道各自的起算读数。
:::

### 差商是短区间上的平均值

固定 $x$，取 $h\ne0$ 且 $x+h\in[a,b]$。写

$$
\begin{aligned}
A_x(h)&=\frac{F(x+h)-F(x)}{h}\\
&=\frac1h\int_x^{x+h} f(t)\dif t.
\end{aligned}
$$ {#eq-calc-ftc-average}

当 $h>0$ 时，$A_x(h)$ 是右边一小段上的平均值。当 $h<0$ 时，交换积分限和把分母换成 $|h|$ 各引入一个负号，恰好抵消。因此，无论从哪一边靠近，若用 $J_h$ 表示以 $x,x+h$ 为两端的闭区间，就有

$$
A_x(h)=\frac1{|h|}\int_{J_h} f(t)\dif t.
$$ {numbered=false}

这里对 $J_h$ 积分总是从左到右。由保序性，平均值夹在该段上 $f$ 的下确界与上确界之间。若整段上 $f(t)$ 都与 $f(x)$ 相差很小，它们的平均值也会接近 $f(x)$。

![曲线表示随时间增加的进水速率，第一分钟末左右各半分钟的平均速率分别低于和高于该时刻的瞬时速率](../assets/figures/calc-ftc-averages.svg) {#fig-calc-ftc-averages caption="两个矩形各自与对应时间段内曲线下的面积相等。把两段都向时刻 1 缩短，矩形的高度从两侧接近 2。"}

::: theorem {#thm-calc-ftc-point title="连续点处的求导法则"}
若 $f$ 在 $[a,b]$ 上黎曼可积，且在 $x\in[a,b]$ 处连续，则 $F$ 在该点可导，$F'(x)=f(x)$。在 $a$ 处取右导数，在 $b$ 处取左导数。
:::

::: proof
把希望得到的极限 $f(x)$ 也写成同一段上的平均值。固定 $x$，记 $g(t)=f(t)-f(x)$。由常数的积分和线性性，

$$
\begin{aligned}
&A_x(h)-f(x)\\
&\quad=\frac1h\int_x^{x+h}g(t)\dif t.
\end{aligned}
$$ {#eq-calc-ftc-local-error}

任给 $\varepsilon>0$。由 $f$ 在 $x$ 处连续，存在 $\delta>0$，使得只要 $t\in[a,b]$ 且 $|t-x|<\delta$，就有 $|f(t)-f(x)|<\varepsilon/2$。

当 $0<|h|<\delta$ 且 $x+h$ 仍在区间内时，$J_h$ 内每一点都满足这个限制。故

$$
\begin{aligned}
|A_x(h)-f(x)|
&\le\frac1{|h|}\int_{J_h}\frac{\varepsilon}{2}\dif t\\
&=\frac{\varepsilon}{2}<\varepsilon.
\end{aligned}
$$ {numbered=false}

分母虽趋于零，积分估计里却有一个同样大小的区间长度，约去后只剩函数值的误差。这就证明了差商的极限。若 $x=a$，只会用到 $h>0$，若 $x=b$，只会用到 $h<0$，同一个估计仍然有效。
:::

::: example {#exa-calc-ftc-flow title="水表读数能恢复瞬时速率吗"}
章首的 $q$ 连续，所以 $V'(1)=q(1)=2$。这一步不需要知道 $V$ 的显式表达式。若要估计两次读数相隔多久才够用，注意到当 $|h|\le1$ 时，$J_h$ 中的 $t$ 满足

$$
\begin{aligned}
|q(t)-q(1)|&=|t-1|(t+1)\\
&\le3|h|.
\end{aligned}
$$ {numbered=false}

由 @ref(eq-calc-ftc-local-error)，平均速率与 $2$ 的误差也不超过 $3|h|$。例如，若要求误差小于 $0.03$ 升每分钟，取 $0<|h|<0.01$ 分钟就足够。这里暂不考虑仪器读数误差。
:::

::: exercise {#ex-calc-ftc-local title="远处的跳跃是否妨碍求导"}
在 $[0,2]$ 上，$f(t)$ 在 $t<1$ 时取 $t$，在 $t\ge1$ 时取 $t+2$。令 $F(x)=\int_0^x f(t)\dif t$。不求出 $F$，求它在 $0,1/2,2$ 处的导数。上述定理对 $x=1$ 能说什么？

**提示**　分开核对全区间上的可积性和所考察点的连续性。
:::

::: solution {fold="closed"}
$f$ 有界且只有一个间断点，由 @ref(thm-calc-riemann-finite) 可积。在指定的三点都连续，故 $F'_+(0)=0$，$F'(1/2)=1/2$，$F'_-(2)=4$。在 $1$ 处只能先由可积性断定 $F$ 连续，连续点处的求导法则在这里不适用。下面将分别求出左右导数。
:::

## 间断点处能恢复什么 {#sec-calc-ftc-jumps}

::: proposition {#prop-calc-ftc-sides title="单侧极限决定单侧导数"}
设 $f$ 在 $[a,b]$ 上黎曼可积，$c\in[a,b)$。若 $f(c+)=\lim_{t\to c^+}f(t)$ 存在，则 $F'_+(c)=f(c+)$。类似地，在 $c\in(a,b]$ 处，若左极限存在，则 $F'_-(c)=f(c-)$。
:::

::: proof
在 $[c,b]$ 上仅将 $f(c)$ 改为右极限，所得函数记为 $g$。由 @ref(ex-calc-riemann-spike, text="单点改值的结论")，任意 $x\in[c,b]$ 都满足

$$
F(x)-F(c)=\int_c^x g(t)\dif t.
$$ {numbered=false}

$g$ 在 $c$ 处右连续，故右边在 $c$ 的右导数为 $g(c)=f(c+)$。求左导数时在 $[a,c]$ 上把末端值改为左极限。改值前后从 $a$ 起的积分相同，在右端点 $c$ 取左导数即得结论。
:::

于是上一题中 $F'_-(1)=1$，$F'_+(1)=3$，$F$ 在 $1$ 处不可导。跳跃两侧给出了不同的斜率，选取任何一个 $f(1)$ 都不能把它们接成同一条切线。

::: example {#exa-calc-ftc-corner title="对称差商会掩盖折角"}
在 $[-1,1]$ 上，设 $f(t)$ 在零点左侧为 $-1$，右侧为 $1$，零处任取实数。改从零点开始累积。当 $x<0$ 时，反向积分给出 $-x$。当 $x>0$ 时，积分为 $x$，故

$$
G(x)=\int_0^x f(t)\dif t=|x|.
$$ {numbered=false}

右导数为 $1$，左导数为 $-1$。若用等长的左右两段一起估计，却会发现

$$
\frac{G(h)-G(-h)}{2h}=0
$$ {numbered=false}

对每个 $0<h\le1$ 都成立。左右两边的信息互相抵消，单看这个差商无法判定可导性。
:::

![上图为左负一右正一的阶跃函数，零点取零。下图为累积函数的两条斜率相反的线段，以及连接等高两点的水平割线](../assets/figures/calc-ftc-corner.svg) {#fig-calc-ftc-corner caption="上图的实心点可上下移动，下图的折角始终保留。下图虚线的斜率是对称差商，不能代替左右导数。"}

::: example {#exa-calc-ftc-hole title="能求导，却没恢复点值"}
若在 $[-1,1]$ 上令 $f(0)=5$，其余各点都取 $2$，则 $\int_0^x f(t)\dif t=2x$。在零点求导得到 $2$，与两侧的极限相同，却不等于 $f(0)$。只给出全部积分值，也无法辨认这个点上原来写的是哪个数。
:::

::: exercise {#ex-calc-ftc-repair title="怎样补点才能恢复原函数"}
设 $f$ 在 $[a,b]$ 的内点 $c$ 以外连续，且在 $c$ 两侧都有有限极限。仅允许改动 $f(c)$，什么时候能使 $F(x)=\int_a^x f(t)\dif t$ 成为改动后函数的原函数？

**提示**　先比较左右导数，再比较导数与补入的点值。
:::

::: solution {fold="closed"}
两侧有限极限保证 $f$ 在 $c$ 附近有界，离开该邻域后由闭区间连续性仍有界，故可积。若两极限不同，由 @ref(prop-calc-ftc-sides) 知 $F$ 不可导，无法补救。若两极限同为 $L$，则 $F'(c)=L$，只能补入 $L$。这时改动后的函数连续，且所有积分值不变，由 @ref(thm-calc-ftc-point) 知条件充分。
:::

## 用原函数计算定积分 {#sec-calc-ftc}

### 微积分基本定理的两个方向

若 $f$ 在整个区间上连续，上面的局部结论处处适用，因而给出一个原函数。再把它与任何已知的原函数比较，便能将黎曼和的极限化为两个端点的函数值之差 [@apostol-calculus]。

::: theorem {#thm-calc-ftc title="微积分基本定理（Fundamental Theorem of Calculus）"}
设 $f$ 在闭区间 $[a,b]$ 上连续。

**第一基本定理。** 变上限积分 $F(x)=\int_a^x f(t)\dif t$ 是 $f$ 在 $[a,b]$ 上的原函数，即

$$
F'(x)=f(x),\qquad F(a)=0.
$$ {numbered=false}

两端取区间内一侧的导数。

**第二基本定理（牛顿–莱布尼茨公式）。** 若 $G$ 是 $f$ 在该区间上的任意一个原函数，则

$$
\int_a^b f(t)\dif t\!=\!G(b)-G(a).
$$ {#eq-calc-ftc}
:::

::: proof
由 @ref(thm-calc-riemann-classes)，连续函数可积。对每个 $x$ 应用 @ref(thm-calc-ftc-point) 就得 $F'=f$。又由起点和终点重合时的约定，$F(a)=0$。这证明了第一条。

由 $G'=F'$，差 $G-F$ 在开区间内导数为零，在闭区间上连续。对任意 $x\in(a,b]$，在 $[a,x]$ 上对这个差用 @ref(thm-calc-mvt, text="拉格朗日中值定理")，得

$$
\begin{aligned}
G(x)-F(x)&=G(a)-F(a)\\
&=G(a).
\end{aligned}
$$ {numbered=false}

于是 $F(x)=G(x)-G(a)$，取 $x=b$ 即得第二条。
:::

常把端点差 $G(b)-G(a)$ 记为 $[G(x)]_a^b$。给 $G$ 加上任意常数，代入两端后它都会抵消。第一条从连续函数出发构造原函数，第二条则让我们选用最方便的那个原函数。证明第一条时只用了黎曼积分的性质，没有预先假定定积分可以通过原函数计算。

::: example {#exa-calc-ftc-water title="回到水表"}
对 $q(t)=1+t^2$，可取原函数 $t+t^3/3$，所以

$$
V(x)=\left[t+\frac{t^3}3\right]_0^x
=x+\frac{x^3}3.
$$ {numbered=false}

两分钟内进水 $V(2)=14/3$ 升。再用这个式子检查 @ref(fig-calc-ftc-averages) 中的两个矩形。记 $\Delta V=V(1+h)-V(1)$。展开 $(1+h)^3$ 得

$$
\begin{aligned}
\Delta V&=2h+h^2+h^3/3,\\
A_1(h)&=2+h+h^2/3.
\end{aligned}
$$ {numbered=false}

取 $h=-1/2$ 和 $h=1/2$，平均速率分别为 $19/12$ 和 $31/12$。两者都在相应区间的最小速率和最大速率之间，且当 $h\to0$ 时共同趋于 $2$。
:::

::: exercise {#ex-calc-ftc-constant title="水表多了一个初值"}
若水表在第一分钟末显示 $10$ 升，速率仍为 $1+t^2$，求初始读数和第二分钟末的读数。为什么不能直接把 $10$ 加到 $V(x)$ 上？

**提示**　按已知读数的时刻选积分起点。
:::

::: solution {fold="closed"}
读数为 $10+\int_1^x(1+t^2)\dif t$，即 $10+V(x)-V(1)$。因 $V(1)=4/3$，初始读数是 $26/3$ 升，第二分钟末是 $10+14/3-4/3=40/3$ 升。若直接加 $10$，就把零时刻的读数定成了 $10$。
:::

::: example {#exa-calc-ftc-singular title="为什么正函数会算出负积分"}
在 $x\ne0$ 时，$-1/x$ 的导数为 $1/x^2$。若直接在 $-1$ 和 $1$ 处代入这个式子作差，就得到 $-1-1=-2$。这与非负函数积分的保序性相冲突。

问题出在跨过了零点。两端之间没有一条由这个式子给出的连续原函数，$1/x^2$ 在零点附近也无界。即使补上零点的值，仍不能在 $[-1,1]$ 上作黎曼积分。若只看右边，取 $0<r<1$，则可以合法地计算

$$
\int_r^1\frac{1}{x^2}\dif x=\frac1r-1.
$$ {numbered=false}

当 $r$ 从右趋于零时，单这一侧就没有有限极限。求端点差前要检查从起点到终点的整段。
:::

### 导数不连续时的端点公式

在第二条的证明中，若事先已有一个原函数，是否还要借助第一条？重新看黎曼和，若把每段的割线斜率写成某个内点的导数，整段的增量就会自动相加。

::: theorem {#thm-calc-ftc-integrable title="可积导数的积分"}
设 $G$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导。若 $f$ 在 $[a,b]$ 上黎曼可积，且在 $(a,b)$ 内 $G'=f$，则仍有

$$
\int_a^b f(t)\dif t=G(b)-G(a).
$$ {numbered=false}

这里不要求 $G$ 在两端可导。
:::

::: proof
给定任一划分 $P$，在每段 $[x_{i-1},x_i]$ 上用中值定理，存在内点 $\xi_i$ 使

$$
G(x_i)-G(x_{i-1})=f(\xi_i)\Delta x_i.
$$ {numbered=false}

相加后左边只剩端点差，右边是一个黎曼和。取一列细度趋于零的等分划分，每次都按中值定理选点。由可积性，尽管不知道点的具体位置，这些和也必趋于积分。左边不随划分改变，故等式成立。
:::

这里的采样点由中值定理挑选。若没有可积性，单凭这些特殊的和都相等，仍无法推出任意取样的和有共同极限。这与 @ref(ex-calc-40, text="平方函数的黎曼和") 中要先证可积是同一个道理。

::: example {#exa-calc-ftc-oscillation title="振荡的导数仍能积回去"}
取 @ref(exa-calc-primitive-oscillate, text="第一章的振荡例子")。在 $[-1,1]$ 上，令 $G(0)=0$，其余点取 $G(x)=x^2\sin(1/x)$。由零点差商 $h\sin(1/h)$ 趋于零，$G'(0)=0$。在非零点，

$$
G'(x)=2x\sin(1/x)-\cos(1/x).
$$ {numbered=false}

这个导数在零点不连续，但绝对值不超过 $3$，且在其余各点连续。所以 $G'$ 黎曼可积。对任意 $x\in[-1,1]$，在 $0$ 和 $x$ 之间用 @ref(thm-calc-ftc-integrable)，必要时交换积分限，得

$$
\begin{aligned}
\int_0^x G'(t)\dif t&=G(x)-G(0)\\
&=G(x).
\end{aligned}
$$ {numbered=false}

此处即使在间断点，累积函数的导数仍恢复了被积函数的值。连续性是一条充分条件。能否恢复某一点的值，最终取决于 @ref(eq-calc-ftc-average) 中的局部平均值是否趋于该点的值。
:::

::: exercise {#ex-calc-ftc-unbounded title="处处可导就够了吗"}
在 $[0,1]$ 上取 $G(0)=0$，当 $x>0$ 时取 $G(x)=x^2\sin(1/x^2)$。验证 $G$ 在零处右可导，说明为什么不能直接把 $G'$ 在 $[0,1]$ 上作黎曼积分。

**提示**　求导后取 $1/x^2=2n\pi$。
:::

::: solution {fold="closed"}
零处右差商的绝对值至多为 $h$，故右导数为零。在 $x>0$ 时，

$$
\begin{aligned}
G'(x)&=2x\sin(1/x^2)\\
&\quad-\frac2x\cos(1/x^2).
\end{aligned}
$$ {numbered=false}

取 $x_n=1/\sqrt{2n\pi}$，$n\ge1$，有 $G'(x_n)=-2/x_n\to-\infty$。导数无界，缺少黎曼可积这一条件。在远离零的区间上先积分再取极限，属于后面的 @ref(def-calc-improper-integral, text="反常积分") 问题。
:::

本章的端点公式借助每个小段上的中值定理，要求原函数在区间内部处处可导。若只在几乎处处有导数，要从导数的积分恢复函数增量，还需要怎样的条件？实分析篇的 @ref(thm-mt-lebesgue-ftc, text="勒贝格版微积分基本定理") 将用绝对连续性回答这个问题。

## 上下限都在移动时 {#sec-calc-ftc-moving}

### 两个端点各贡献一项

::: proposition {#prop-calc-ftc-moving title="变限积分求导"}
设 $f$ 在区间 $J$ 上连续，$u,v$ 在开区间 $I$ 上可导且取值都在 $J$ 中。令

$$
H(x)=\int_{u(x)}^{v(x)}f(t)\dif t.
$$ {numbered=false}

则 $H$ 在 $I$ 上可导，且

$$
\begin{aligned}
H'(x)&=f(v(x))v'(x)\\
&\quad-f(u(x))u'(x).
\end{aligned}
$$ {#eq-calc-ftc-moving}
:::

::: proof
先设 $J$ 含有至少两个点。在 $J$ 中固定一点 $c$。令 $P(y)=\int_c^y f(t)\dif t$。对 $J$ 中每一段有限闭子区间，$f$ 都连续可积。由区间可加性和第一基本定理，

$$
\begin{aligned}
H(x)&=P(v(x))-P(u(x)),\\
P'(y)&=f(y).
\end{aligned}
$$ {numbered=false}

对第一式两项分别应用 @ref(thm-calc-chain-rule, text="链式法则") 即得结论。

若 $J$ 含端点，且 $u$ 或 $v$ 恰取到端点值，可在该端外把 $f$ 延伸为端点处的常数。这样延伸后的函数仍连续，原积分值未变，链式法则可在内点使用。若 $J$ 只有一点，两限恒相等，公式两边都为零。
:::

在下限小于上限时，上限向右会加入一小段，下限向右会扣掉一小段。每项都要乘以相应端点的移动速度。证明中没有要求 $u(x)\le v(x)$，即使两限相遇或交换次序，同一个公式仍成立。

::: example {#exa-calc-ftc-window title="积分区间缩成一点"}
令 $H(x)=\int_x^{x^2}\cos(t^2)\dif t$。由 @ref(eq-calc-ftc-moving)，

$$
H'(x)=2x\cos(x^4)-\cos(x^2).
$$ {numbered=false}

在 $x=0$ 处，两限相等，$H(0)=0$，但 $H'(0)=-1$。从零向右移动一点，下限以速度 $1$ 向右移动，上限的速度却接近零。被积函数在零附近接近 $1$，所以积分从零开始减小。
:::

::: exercise {#ex-calc-ftc-lower title="下限向左移动"}
求 $K(x)=\int_{-x}^1 \mathrm e^{-t^2}\dif t$ 的导数。若 $x<-1$，导数会改变符号吗？

**提示**　把下限前的负号与下限本身的导数分开写。
:::

::: solution {fold="closed"}
上限固定，贡献为零。下限贡献为 $-\mathrm e^{-(-x)^2}(-1)=\mathrm e^{-x^2}$，对所有实数均为正。$x<-1$ 时原积分为负，但随 $x$ 增大，下限向左靠近 $1$，积分值仍在增大。
:::

### 被积函数里也有参数时

::: example {#exa-calc-ftc-parameter title="漏掉的另一项"}
考虑 $B(x)=\int_0^x (x+t)\dif t$。当 $x$ 改变时，即使只看原来那一段，函数的高度也随之改变。若只把上限代入，会得到 $2x$。

固定 $x$，对 $t$ 积分时可以把 $x$ 提到积分号外，因而

$$
\begin{aligned}
B(x)&=x\int_0^x 1\dif t+\int_0^x t\dif t\\
&=x^2+x^2/2.
\end{aligned}
$$ {numbered=false}

故 $B'(x)=3x$。漏掉的 $x$ 来自第一项中积分号外的因子求导。一般情形留到多元微积分中的 @ref(thm-calc-leibniz-rule, text="莱布尼茨积分法则")。
:::

做 @ref(ex-calc-39) 和 @ref(ex-calc-275) 至 @ref(ex-calc-282)，练习从差商、端点和原函数三个角度处理积分。@ref(ch-lab-03-integrals, text="一元积分实验") 第 7–9 组比较单侧平均值、折角处的差商和两限相遇时的变化率。

把 @ref(eq-calc-ftc) 用于复合函数的导数，会得到 @ref(eq-calc-sub, text="换元公式")。将它用于两个函数乘积的导数，则会得到 @ref(eq-calc-ibp, text="分部积分公式")。
