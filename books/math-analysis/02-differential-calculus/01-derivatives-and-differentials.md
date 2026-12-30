---
id: ch-calc-single
title: 导数与微分
---

# 导数与微分

把一条单位线段分成长为 $t$ 和 $1-t$ 的两段，再用它们作矩形的邻边。上一章用 @ref(eq-calc-area-difference, text="面积差公式") 估计了移动分点时面积最多改变多少。现在把分点放在 $t=1/4$，向右移动 $0.01$，面积增加 $0.0049$。向左移动同样的距离，面积却减少 $0.0051$。

在这个位置，面积随分点移动的变化率究竟是多少？如果只知道这个变化率，又能把附近的面积算得多准？

## 从平均变化率到导数 {#sec-calc-diff1}

### 固定起点，缩短步长

记 $A\left(t\right)=t\left(1-t\right)$。用带符号的增量 $h$ 表示分点的移动，向右为正，向左为负。只要 $t$ 和 $t+h$ 都在 $\left[0,1\right]$ 内，就有

$$
\begin{gathered}
A\left(t+h\right)-A\left(t\right)\\
=h\left(1-2t-h\right)\\
=\left(1-2t\right)h-h^2.
\end{gathered}
$$ {#eq-calc-area-increment}

当 $h\ne0$ 时，除以 $h$ 得到这一步的**平均变化率**，

$$
\frac{A\left(t+h\right)-A\left(t\right)}h
=1-2t-h.
$$ {numbered=false}

取 $t=1/4$，章首两次移动的平均变化率分别是 $0.49$ 和 $0.51$。第二次的面积增量和位移都为负，所以比值仍为正。无论从哪一侧缩短步长，比值都趋于 $1/2$。这就是面积在 $1/4$ 处的**瞬时变化率**。自变量即使不表示时间，也可以用同样的方法描述某个位置的变化率。

### 差商的极限

::: definition {#def-calc-derivative title="导数（derivative）"}
设实函数 $f$ 在点 $a$ 的某个开邻域内有定义。对充分小的非零 $h$，称

$$
Q_a\left(h\right)=\frac{f\left(a+h\right)-f\left(a\right)}{h}
$$ {numbered=false}

为从 $a$ 到 $a+h$ 的**差商**（difference quotient）。若差商在 $h\to0$ 时有有限极限，就称 $f$ 在 $a$ 处**可导**（differentiable），并称这个极限为 $f$ 在 $a$ 处的导数，记作

$$
\begin{gathered}
f'\left(a\right)=\lim_{h\to0}Q_a\left(h\right)\\
=\lim_{h\to0}\frac{f\left(a+h\right)-f\left(a\right)}h.
\end{gathered}
$$ {#eq-calc-derivative}
:::

这里 $a$ 固定，趋于零的是增量 $h$。依 @ref(def-calc-limit)，要证明导数为 $L$，就要对每个 $\varepsilon>0$ 找到 $\delta>0$，使

$$
\begin{gathered}
0<\left\lvert h\right\rvert<\delta\\
\Longrightarrow
\left\lvert Q_a\left(h\right)-L\right\rvert<\varepsilon.
\end{gathered}
$$ {numbered=false}

差商不必在 $h=0$ 处有定义。它的分子却从一开始就用到了 $f\left(a\right)$。改变这个点值通常会改变差商，甚至使导数不再存在。

令 $x=a+h$，则 $h=x-a$。因 $0<\left\lvert h\right\rvert<\delta$ 与 $0<\left\lvert x-a\right\rvert<\delta$ 完全等价，还可以写成

$$
f'\left(a\right)=\lim_{x\to a}
\frac{f\left(x\right)-f\left(a\right)}{x-a}.
$$ {numbered=false}

当 $a$ 在所有可导的点上变动时，每一点对应一个数 $f'\left(a\right)$，得到**导函数** $f'$。若 $y=f\left(x\right)$，常用拉格朗日记号 $y'$、$f'\left(x\right)$，也用莱布尼茨记号

$$
\frac{\dif y}{\dif x}
=\frac{\dif}{\dif x}f\left(x\right).
$$ {numbered=false}

例如 $A'\left(t\right)=1-2t$ 是导函数在 $0<t<1$ 时的公式，$A'\left(1/4\right)=1/2$ 是其中一个导数值。

::: example {#ex-calc-derivative-square title="平方函数在任意一点的变化率"}
取 $f\left(x\right)=x^2$。对 $h\ne0$，展开并约去 $h$，得

$$
\begin{aligned}
Q_a\left(h\right)
&=\frac{\left(a+h\right)^2-a^2}h\\
&=\frac{2ah+h^2}h=2a+h.
\end{aligned}
$$ {numbered=false}

因而 $f'\left(a\right)=2a$。直接检查定义，差商到 $2a$ 的距离恰为 $\left\lvert h\right\rvert$，取 $\delta=\varepsilon$ 即可。特别地，在 $a=1$ 处导数为 $2$，在 $a=3$ 处导数为 $6$。
:::

若 $s\left(t\right)$ 是直线上物体的位置，$s'\left(t\right)$ 是速度，速度的导数是加速度。若 $E\left(t\right)$ 表示截至时刻 $t$ 传递的能量，$E'\left(t\right)$ 就是功率。沿水平距离 $x$ 记录地形高度，导数给出坡度。连续时间模型中若价格路径 $P$ 在某时刻可导，$P'$ 才能在这里表示价格的瞬时变化率。只假定路径连续还不够。

差商的单位是输出单位除以输入单位。例如 $t$ 以秒计、$s$ 以米计，若 $s\left(t\right)=t^2$ 给出位置的数值，则 $t=3$ 时的速度为每秒 $6$ 米。把时间单位改成分钟，速度的数值也要跟着改变。

::: exercise {#ex-calc-rate-units title="换一个时间单位"}
同一物体的位置用分钟数 $u$ 作自变量，记为 $S\left(u\right)$。不用链式法则，直接由差商求它在第 $3$ 秒时以米每分钟计的速度。

**提示**　先写出 $t$ 与 $u$ 的关系，再把增量也换算成秒。
:::

::: solution {fold="closed"}
$t=60u$，故 $S\left(u\right)=s\left(60u\right)$。在第 $3$ 秒，$u_0=3/60$。对 $h\ne0$，

$$
\begin{gathered}
\frac{S\left(u_0+h\right)-S\left(u_0\right)}h\\
=60\frac{s\left(3+60h\right)-s\left(3\right)}{60h}.
\end{gathered}
$$ {numbered=false}

当 $h\to0$ 时，右边的差商趋于 $s'\left(3\right)=6$，故 $S'\left(u_0\right)=360$。每分钟 $360$ 米与每秒 $6$ 米表示同一速度。
:::

## 割线、切线与单侧导数 {#sec-calc-one-sided-derivatives}

### 从两点确定的直线出发

取曲线 $y=f\left(x\right)$ 上的定点 $P=\left(a,f\left(a\right)\right)$ 和动点 $Q=\left(a+h,f\left(a+h\right)\right)$。割线 $PQ$ 的斜率就是 $Q_a\left(h\right)$。当 $h\to0$ 时，若斜率有有限极限，所有割线又都经过 $P$，便得到过 $P$ 的**切线**（tangent line）[@apostol-calculus]，

$$
y=f\left(a\right)+f'\left(a\right)\left(x-a\right).
$$ {#eq-calc-tangent-line}

事实上，对每个固定的横坐标 $x$，把上式中的 $f'\left(a\right)$ 换成 $Q_a\left(h\right)$ 就是割线上的纵坐标。斜率趋于导数，纵坐标也趋于上式的值。

![平方曲线在点 P 处的两条割线分别通过横坐标为零点五和一点五的点，切线斜率介于两者之间](../assets/figures/calc-secants.svg) {#fig-calc-secants caption="取平方曲线上横坐标为 1 的点 P。两条割线的步长为 −0.5 和 0.5，斜率分别为 1.5 和 2.5。实线切线的斜率为 2。"}

::: example {#exa-calc-tangent-crossing title="切线能穿过曲线吗"}
由 @ref(ex-calc-derivative-square)，平方曲线在 $\left(1,1\right)$ 处的切线为 $y=2x-1$。曲线与切线在横坐标 $x$ 处的纵坐标之差是

$$
x^2-\left(2x-1\right)=\left(x-1\right)^2.
$$ {numbered=false}

因此这条切线始终在曲线下方或与它相接。再看 $f\left(x\right)=x^3$ 在原点的差商 $h^3/h=h^2\to0$。它的切线为 $y=0$，而曲线在零的左右两侧分别位于这条直线的下方和上方。判断切线要看割线斜率的极限，不能仅凭是否穿过曲线。
:::

::: exercise {#ex-calc-area-tangent title="对半分时的水平切线"}
求面积函数在 $t=1/2$ 处的切线。若把分点向任一侧移动 $0.01$，切线预测面积改变多少？实际改变多少？

**提示**　将 $t=1/2$ 代入 @ref(eq-calc-area-increment)。
:::

::: solution {fold="closed"}
$A\left(1/2\right)=1/4$，$A'\left(1/2\right)=0$，所以切线是水平直线 $y=1/4$，预测增量为零。实际增量为 $-h^2$，两次都等于 $-0.0001$。导数为零时，一次项消失，仍可能留下非零的变化量。
:::

### 分别从左右两侧靠近

::: definition {#def-calc-one-sided-derivative title="左导数与右导数"}
若 $f$ 在 $a$ 及其左侧一小段区间内有定义，且差商的左极限有限，就称该极限为**左导数**。相应地定义**右导数**。记作

$$
\begin{aligned}
f'_{-}\left(a\right)&=\lim_{h\to0^-}Q_a\left(h\right),\\
f'_{+}\left(a\right)&=\lim_{h\to0^+}Q_a\left(h\right).
\end{aligned}
$$ {numbered=false}
:::

在内点，由 @ref(prop-calc-one-sided)，可导当且仅当两个单侧导数都存在且相等。算左导数时 $h$ 本身为负，分母仍是 $h$。若改用正步长 $u=-h$，左边的差商就写成

$$
\frac{f\left(a\right)-f\left(a-u\right)}u.
$$ {numbered=false}

说 $f$ 在非退化闭区间 $\left[a,b\right]$ 上可导时，本篇约定在内部各点取双侧导数，在 $a$ 处取右导数，在 $b$ 处取左导数。例如分点不能移到线段之外，故从 @ref(eq-calc-area-increment) 读出 $A'_+\left(0\right)=1$，$A'_-\left(1\right)=-1$。

::: example {#exa-calc-slope-failure title="折点、竖直切线与振荡"}
**左右不合**　$f\left(x\right)=\left\lvert x\right\rvert$ 在零处的差商是 $\left\lvert h\right\rvert/h$，左导数为 $-1$，右导数为 $1$。两侧各有有限斜率，仍不能合成一个导数。

**斜率无界**　$f\left(x\right)=\sqrt[3]{x}$ 在零处满足

$$
Q_0\left(h\right)=\frac1{\left(\sqrt[3]{h}\right)^2}.
$$ {numbered=false}

给定 $G>0$，只要 $0<\left\lvert h\right\rvert<G^{-3/2}$，就有 $Q_0\left(h\right)>G$。此时割线趋向竖直方向，几何上称 $x=0$ 为竖直切线。按 @ref(def-calc-derivative) 没有有限导数。

**斜率振荡**　令 $f\left(0\right)=0$，在 $x\ne0$ 时取 $f\left(x\right)=x\sin\left(1/x\right)$。虽然 $\left\lvert f\left(x\right)\right\rvert\leq\left\lvert x\right\rvert$，差商却等于 $\sin\left(1/h\right)$。沿 @ref(eq-calc-sine-paths) 的两列正步长，差商分别恒为 $0$ 和 $1$，连右导数也不存在。
:::

::: exercise {#ex-calc-slope-join title="一处分界，两项条件"}
设 $x<1$ 时 $f\left(x\right)=x^2$，$x\geq1$ 时 $f\left(x\right)=mx+b$。直接用两侧的差商求使 $f$ 在 $1$ 处可导的 $m,b$。

**提示**　左差商中减去的值由哪一段给出？先检查常数项能否消掉。
:::

::: solution {fold="closed"}
$f\left(1\right)=m+b$，所以右差商恒为 $m$。左边 $h<0$ 时，

$$
Q_1\left(h\right)=\frac{1-m-b}{h}+2+h.
$$ {numbered=false}

若 $1-m-b\ne0$，第一项的绝对值趋于正无穷，而 $2+h$ 有界，左导数不存在。故必须有 $m+b=1$，这时左导数为 $2$。再令 $m=2$ 得 $b=-1$。代回可知两个单侧导数确实都为 $2$。
:::

## 微分与线性近似 {#sec-calc-linearization}

### 为什么要把误差除以步长

在 $a$ 附近，用一条过 $\left(a,f\left(a\right)\right)$ 的直线近似曲线。若斜率为 $B$，当输入从 $a$ 变到 $a+h$ 时，直线预测的增量是 $Bh$。它与实际增量之间的误差记作

$$
r\left(h\right)=f\left(a+h\right)-f\left(a\right)-Bh.
$$ {numbered=false}

只要求 $r\left(h\right)\to0$ 能选出切线吗？若 $f$ 在 $a$ 处连续，实际增量和 $Bh$ 都趋于零，任意固定的 $B$ 都满足要求。为了分辨斜率，必须把误差放到步长的尺度上比较。

::: definition {#def-calc-differential title="可微性与微分（differential）"}
设 $f$ 在 $a$ 的某个开邻域内有定义。记自变量的增量为 $\Delta x=h$，函数增量为 $\Delta y=f\left(a+h\right)-f\left(a\right)$。若存在与 $h$ 无关的实数 $B$，使 $h\to0$ 时

$$
\begin{aligned}
\Delta y&=Bh+r\left(h\right),\\
r\left(h\right)&=o\left(\left\lvert h\right\rvert\right),
\end{aligned}
$$ {#eq-calc-diff-expansion}

就称 $f$ 在 $a$ 处**可微**。称关于增量 $h$ 的线性部分 $Bh$ 为 $f$ 在 $a$ 处的**微分**。规定 $\dif x=\Delta x$，记作 $\dif y=B\dif x$。
:::

根据 @ref(def-calc-infinitesimal)，这里的余项条件是

$$
\lim_{h\to0}\frac{\left\lvert r\left(h\right)\right\rvert}{\left\lvert h\right\rvert}=0.
$$ {numbered=false}

由增量公式可知，在零步长处应取 $r\left(0\right)=0$。对给定的点 $a$，微分把每个增量 $h$ 映到一个预测增量 $Bh$。整条近似直线还要加上初值 $f\left(a\right)$。

::: theorem {#thm-calc-diff-equiv title="一元函数可导与可微的等价性"}
在定义域内点 $a$，一元实函数 $f$ 可导当且仅当它可微。@ref(eq-calc-diff-expansion) 中的系数唯一，且

$$
B=f'\left(a\right),\qquad
\dif y=f'\left(a\right)\dif x.
$$ {numbered=false}
:::

::: proof
**由可导到可微**　若 $f'\left(a\right)$ 存在，取 $B=f'\left(a\right)$，从实际增量中减去 $Bh$。对 $h\ne0$，

$$
\frac{\left\lvert\Delta y-Bh\right\rvert}{\left\lvert h\right\rvert}
=\left\lvert Q_a\left(h\right)-B\right\rvert.
$$ {numbered=false}

右边趋于零，故余项满足定义中的要求。

**由可微到可导**　若有 @ref(eq-calc-diff-expansion)，对 $h\ne0$ 两边同除以 $h$，得

$$
Q_a\left(h\right)=B+\frac{r\left(h\right)}h.
$$ {numbered=false}

最后一项的绝对值为 $\left\lvert r\left(h\right)\right\rvert/\left\lvert h\right\rvert$，趋于零。因此差商趋于 $B$，即 $f'\left(a\right)=B$。差商极限唯一，故满足要求的系数也唯一。
:::

现在可以解释莱布尼茨记号。对任一非零增量，微分之比 $\dif y/\dif x$ 恰为 $f'\left(a\right)$，实际增量之比 $\Delta y/\Delta x$ 却一般还含有 $r\left(h\right)/h$。两种比值之间的差才是取极限时消失的量。

::: example {#exa-calc-square-error title="平方函数的实际增量、微分与余项"}
对 $f\left(x\right)=x^2$，在 $a=1$ 处，

$$
\begin{aligned}
\Delta y&=\left(1+h\right)^2-1\\
&=2h+h^2,\\
\dif y&=2h,\\
\Delta y-\dif y&=h^2.
\end{aligned}
$$ {numbered=false}

取 $h=0.7$，实际增量是 $1.89$，微分是 $1.4$。从初值 $1$ 出发，沿曲线到达 $2.89$，沿切线只到达 $2.4$。两者在同一横坐标上的高度差是 $0.49$。

![平方函数在横坐标一点七处的值为二点八九，切线对应的值为二点四，二者相差零点四九](../assets/figures/calc-differential.svg) {#fig-calc-derivative caption="从 P 向右走 0.7，到达同一竖线上的切线点 T 和曲线点 Q。以 P 的高度为起点，读出微分与实际增量。线段 TQ 的长度就是此次近似的误差。"}

把步长减半，线性部分减半，余项变为原来的四分之一。例如 $h=0.01$ 时，$1.01^2$ 的线性近似为 $1.02$，绝对误差只有 $0.0001$。
:::

::: exercise {#ex-calc-wrong-line title="两条直线都能逼近，哪条是切线"}
仍取 $f\left(x\right)=x^2$，比较过 $\left(1,1\right)$ 且斜率分别为 $2$ 和 $2.01$ 的两条直线。将各自的绝对误差除以 $\left\lvert h\right\rvert$，求所得比值的极限。若只看 $h=0.01$ 这一步，哪条线更准确？

**提示**　对一般斜率 $B$，先从 $2h+h^2$ 中减去 $Bh$。
:::

::: solution {fold="closed"}
对 $h\ne0$，归一化的误差为 $\left\lvert2-B+h\right\rvert$。当 $B=2$ 时极限是零，当 $B=2.01$ 时极限是 $0.01$，所以只有第一条是切线。

当 $h=0.01$ 时，第二条恰好通过曲线上的新点，误差为零，第一条的误差为 $0.0001$。第二条是专为这个步长选出的割线。可微性检验的是同一个斜率在所有充分小的非零步长上的表现。
:::

### 可微性比连续性多要求了什么

::: proposition {#prop-calc-diff-cont title="可微必连续"}
若 $f$ 在 $a$ 处可微，则它在 $a$ 处连续。反过来，连续函数在该点未必可微。
:::

::: proof
当 $h\ne0$ 时有

$$
f\left(a+h\right)-f\left(a\right)
=Q_a\left(h\right)\,h.
$$ {numbered=false}

由 @ref(thm-calc-diff-equiv)，第一因子趋于有限值 $f'\left(a\right)$，第二因子趋于零。故函数增量趋于零，即 $\displaystyle\lim_{x\to a}f\left(x\right)=f\left(a\right)$，由 @ref(eq-calc-continuity) 得连续性。

反例取 $f\left(x\right)=\left\lvert x\right\rvert$。当 $x\to0$ 时 $f\left(x\right)\to0=f\left(0\right)$。但由 @ref(exa-calc-slope-failure)，左、右导数不同，所以在零处不可微。
:::

可导还给出一个定量估计。由差商极限，存在 $\delta>0$，使 $0<\left\lvert h\right\rvert<\delta$ 时 $\left\lvert Q_a\left(h\right)-f'\left(a\right)\right\rvert<1$。记 $C=1+\left\lvert f'\left(a\right)\right\rvert$，则

$$
\left\lvert f\left(a+h\right)-f\left(a\right)\right\rvert
\leq C\left\lvert h\right\rvert.
$$ {numbered=false}

在 $h=0$ 时这也成立。这里始终把一个点固定在 $a$，而 @ref(def-calc-holder, text="利普希茨条件") 要比较邻域中任意两点，参见 @ref(ex-calc-193)。

::: exercise {#ex-calc-remainder-order title="可微能保证平方量级的误差吗"}
设 $f\left(x\right)=x\sqrt{\left\lvert x\right\rvert}$。求 $f'\left(0\right)$。是否存在常数 $C>0$，使所有充分小的 $h$ 都满足

$$
\left\lvert f\left(h\right)-f\left(0\right)-f'\left(0\right)h\right\rvert
\leq Ch^2\ ?
$$ {numbered=false}

**提示**　把同一余项先后除以 $\left\lvert h\right\rvert$ 和 $h^2$。
:::

::: solution {fold="closed"}
差商为 $\sqrt{\left\lvert h\right\rvert}\to0$，故 $f'\left(0\right)=0$，整个增量都是余项。其绝对值除以 $\left\lvert h\right\rvert$ 趋于零，但

$$
\frac{\left\lvert h\sqrt{\left\lvert h\right\rvert}\right\rvert}{h^2}
=\frac1{\sqrt{\left\lvert h\right\rvert}}\to+\infty.
$$ {numbered=false}

所以不存在这样的常数。可微性保证的余项是 $o\left(\left\lvert h\right\rvert\right)$，不能由此推出它是 $O\left(h^2\right)$。
:::

## 用微分估算函数值 {#sec-calc-differential-estimate}

### 怎样选取展开中心

要估算 $f\left(x\right)$，先选靠近 $x$ 的点 $a$，使 $f\left(a\right)$ 和 $f'\left(a\right)$ 容易计算。令 $h=x-a$，用

$$
f\left(a+h\right)\approx f\left(a\right)+f'\left(a\right)h
$$ {#eq-calc-linear-approx}

作**线性近似**（linear approximation）。要对一个具体步长保证精度，还要估计余项。仅知道余项除以步长趋于零，尚未给出这个步长处的数值界。

::: example {#exa-calc-root-linear title="用有理化检查平方根近似"}
估算 $\sqrt{9.06}$。取 $a=9$。差商经有理化得

$$
\frac{\sqrt{9+h}-3}{h}
=\frac1{\sqrt{9+h}+3}\to\frac16.
$$ {numbered=false}

这里用到 @ref(exa-calc-root-holder, text="平方根的连续性")。因此取 $h=0.06$，线性近似给出 $3+0.06/6=3.01$。

为确定误差方向与大小，令 $u=\sqrt{9+h}$。将近似增量减去实际增量，得

$$
\begin{aligned}
\frac h6-\left(u-3\right)
&=\frac{u^2-9}6-\left(u-3\right)\\
&=\frac{\left(u-3\right)^2}6.
\end{aligned}
$$ {numbered=false}

因 $h=0.06>0$，有 $u>3$，故 $0<u-3=h/\left(u+3\right)<0.01$。代回得到

$$
0<3.01-\sqrt{9.06}<\frac1{60000}.
$$ {numbered=false}

这里平方量级的误差来自根式的恒等变形。后面学过 @ref(thm-calc-taylor, text="泰勒公式")，还可以借助高阶导数估计误差。
:::

### 微分什么时候可以近似实际增量

若 $f'\left(a\right)\ne0$，对 $h\ne0$ 有

$$
\frac{\Delta y}{\dif y}
=\frac{Q_a\left(h\right)}{f'\left(a\right)}\to1.
$$ {numbered=false}

这时 $\Delta y$ 与 $\dif y$ 是 @ref(def-calc-infinitesimal, text="等价无穷小")。若 $f'\left(a\right)=0$，微分对每个步长都为零，上式失去意义。此时可微性仍给出 $\Delta y=o\left(\left\lvert h\right\rvert\right)$。章首矩形在中点的情况正是如此。

::: example {#exa-calc-area-prediction title="把面积测量的偏差换算成分点的偏差"}
在 $t=1/4$ 附近，已知面积比原来增加了 $0.0049$，要反推分点的位移。由 $A'\left(1/4\right)=1/2$，得到一阶估计

$$
h\approx\frac{0.0049}{1/2}=0.0098.
$$ {numbered=false}

由 @ref(eq-calc-area-increment)，精确方程为 $h/2-h^2=0.0049$，即

$$
\left(h-0.01\right)\left(h-0.49\right)=0.
$$ {numbered=false}

在左半段移动时，解是 $0.01$，近似值少了 $0.0002$。另一个解把分点移到了中点右侧。它和第一个解给出同一面积，见 @ref(fig-calc-area-range)。用导数反推位移需要先确定所讨论的位置范围。
:::

::: exercise {#ex-calc-area-precision title="用一次近似保证面积精度"}
仍在 $t=1/4$ 处。要求预测面积与真实面积之差的绝对值小于 $10^{-4}$。若只规定 $\left\lvert h\right\rvert<d$，最大的可用 $d$ 是多少？若改成 $\left\lvert h\right\rvert\leq d$ 呢？

**提示**　利用完整的增量公式，单独检查边界。
:::

::: solution {fold="closed"}
预测值为 $A\left(1/4\right)+h/2$，绝对误差正好是 $h^2$。若 $\left\lvert h\right\rvert<0.01$，误差严格小于 $10^{-4}$。任何更大的半径都容许 $h=0.01$，而此时误差恰好等于上限，所以最大半径为 $0.01$。

若允许取边界，则每个 $0<d<0.01$ 均可用，$d=0.01$ 却不可用。可用半径的上确界仍为 $0.01$，但没有最大值。
:::

可先做 @ref(ex-calc-12) 与 @ref(ex-calc-19)，再做 @ref(ex-calc-187) 至 @ref(ex-calc-194)。@ref(ch-lab-01-mathematical-analysis, text="导数与微分实验") 对照前向差商、中心差商和切线近似，检查有限步长下的误差。

逐个从定义求导会重复许多极限运算。下一章从 @ref(tab-calc-basic-derivs, text="基本求导公式") 出发，讨论怎样由简单函数的导数求出复合函数的导数。若要从变化率求总的增量，则要用到 @ref(sec-calc-riemann, text="黎曼积分") 中的 @ref(thm-calc-ftc, text="微积分基本定理")。
