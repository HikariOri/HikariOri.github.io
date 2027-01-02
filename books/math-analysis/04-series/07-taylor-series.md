---
id: ch-calc-taylor-series
title: 泰勒级数与解析性
---

# 泰勒级数与解析性

若两条曲线在原点高度相同、斜率相同，离开原点后仍可能分开。例如 $y=0$ 和 $y=x^2$，要比较到二阶导数才看得出差别。把 $x^2$ 换成 $x^{100}$，就得比较到第一百阶。若把**所有阶**的导数都告诉我们，能否确定曲线在原点附近的形状？

先看一个更容易检验的问题。用 $\sin x$ 在原点的一阶、三阶、五阶和七阶泰勒多项式估计 $\sin 1$，怎样知道继续增加阶数就能把误差压到任意小？两个问题都要考察同一个量，即阶数增加时的余项。

## 从有限阶公式到无穷级数 {#sec-calc-taylor-series}

沿用 @ref(def-calc-taylor-poly, text="有限阶泰勒公式的记号")。设 $f$ 在包含 $a$ 的开区间 $I$ 上任意阶可导，记 $f^{(0)}=f$。

::: definition {#def-calc-taylor-series title="泰勒级数（Taylor series）"}
称幂级数

$$
\sum_{k=0}^\infty\frac{f^{(k)}(a)}{k!}(x-a)^k
$$ {#eq-calc-taylor-series}

为 $f$ 在 $a$ 处的**泰勒级数**。中心 $a=0$ 时称为**麦克劳林级数**（Maclaurin series）。
:::

写下这个级数只用到中心处的各阶导数。由 @ref(eq-calc-cauchy-hadamard) 可以求收敛半径。至于它在哪些点表示 $f$，还要把部分和与 $f$ 的实际取值比较[@apostol-calculus; @rudin-pma]。

::: proposition {#prop-calc-taylor-recovery title="余项趋零的判据"}
固定 $x\in I$。泰勒级数在 $x$ 处收敛且和为 $f(x)$，当且仅当

$$
\lim_{n\to\infty}R_n(x;a)=0.
$$ {#eq-calc-taylor-recovery}
:::

::: proof
保留到 $n$ 次幂的部分和就是 $P_n(x;a)$。由 @ref(eq-calc-taylor)，

$$
f(x)-P_n(x;a)=R_n(x;a).
$$ {numbered=false}

若部分和趋于 $f(x)$，左边趋于零。反过来，若余项趋于零，把部分和写成 $f(x)-R_n(x;a)$ 就得到结论。
:::

这里两个极限的次序值得仔细比较。

- 固定 $n$，令 $x\to a$。@ref(thm-calc-taylor-peano, text="佩亚诺余项公式") 说明误差为 $o((x-a)^n)$。允许 $x$ 离中心多远，可以随 $n$ 改变。
- 固定 $x$，令 $n\to\infty$。现在取值点不能随阶数向中心移动。要用到对一列余项同时有效的估计。

::: example {#exa-calc-taylor-distance title="在同一点，各阶余项怎样变化"}
设 $f(x)=1/(1+x^2)$。由有限等比和公式，对所有实数 $x$，

$$
\begin{aligned}
\frac1{1+x^2}
&=\sum_{k=0}^m(-1)^k x^{2k}\\
&\quad+\frac{(-x^2)^{m+1}}{1+x^2}.
\end{aligned}
$$ {numbered=false}

固定 $m$ 时末项在原点为 $O(x^{2m+2})$。由 @ref(prop-calc-taylor-unique, text="泰勒多项式的唯一性")，有限和就是 $P_{2m}$，也是 $P_{2m+1}$。固定 $x$ 后，若 $|x|<1$，余项趋于零。若 $|x|=1$，误差的绝对值恒为 $1/2$。若 $|x|>1$，误差的绝对值反而趋于无穷大。

函数本身在整条实轴上都光滑，但由原点导数写出的级数只能在 $(-1,1)$ 内表示它。
:::

::: exercise {#ex-calc-taylor-order-distance title="同一个误差要求，两种选法"}
上例中，在 $x=1/2$ 处要使误差严格小于 $10^{-3}$，最小的偶数阶是多少？若先把阶数固定为四，在 $x=0$ 附近给出一个保证同样精度的区间。

**提示**　第一问代入精确余项。第二问只要给出充分条件。
:::

::: solution {fold="closed"}
在 $1/2$ 处，误差为 $1/(5\cdot4^m)$。要求 $4^m>200$，而 $4^3=64$，$4^4=256$，故最小偶数阶为 $8$。四阶时误差为 $|x|^6/(1+x^2)$，不超过 $|x|^6$。因此 $|x|<1/\sqrt{10}$ 就够了。
:::

## 怎样让余项趋于零 {#sec-calc-taylor-estimates}

由 @ref(thm-calc-taylor, text="一元泰勒定理") 的 @ref(eq-calc-lagrange-rem, text="拉格朗日余项")，只要在 $a$ 与 $x$ 之间控制 $n+1$ 阶导数，就能估计误差。记这段闭区间上 $|f^{(n+1)}|$ 的最大值为 $M_{n+1}$，则

$$
|R_n(x;a)|\le
\frac{M_{n+1}|x-a|^{n+1}}{(n+1)!}.
$$ {#eq-calc-taylor-growth}

也可以从 @ref(eq-calc-integral-rem, text="积分余项") 直接得到同一估计。令 $h=x-a$，作代换 $t=a+sh$，得

$$
\begin{aligned}
&R_n(x;a)=\frac{h^{n+1}}{n!}J_n,\\
&J_n=\int_0^1(1-s)^n F_n(s)\dif s,\\
&F_n(s)=f^{(n+1)}(a+sh).
\end{aligned}
$$ {numbered=false}

当 $h<0$ 时，换元带来的方向已经包含在因子 $h^{n+1}$ 中。取绝对值，用 $M_{n+1}$ 控制导数，再用 $\int_0^1(1-s)^n\dif s=1/(n+1)$ 即得上式。积分余项的推导见 @ref(prop-calc-integral-rem, text="分部积分证明")。

::: proposition {#prop-calc-taylor-growth title="由整段区间上的导数界保证展开"}
设 $[a-r,a+r]\subset I$，$r>0$。若有与 $k$、$t$ 均无关的常数 $C,A>0$，使每个 $k\ge1$ 和每个 $|t-a|\le r$ 都满足

$$
|f^{(k)}(t)|\le C A^k,
$$ {numbered=false}

则泰勒级数在该闭区间上一致收敛于 $f$。
:::

::: proof
由 @ref(eq-calc-taylor-growth)，对所有 $|x-a|\le r$，

$$
|R_n(x;a)|\le C\frac{(Ar)^{n+1}}{(n+1)!}.
$$ {numbered=false}

右侧相邻两项之比为 $Ar/(n+2)$，最终不超过 $1/2$，所以右侧趋于零。这个上界与 $x$ 无关，故为一致收敛。
:::

::: example {#exa-calc-taylor-exp-series title="指数函数的导数界随区间变化"}
$f(x)=\mathrm e^x$ 的每阶导数都是 $\mathrm e^x$，在 $[-r,r]$ 上都不超过 $\mathrm e^r$。固定 $r$ 后可取 $C=\mathrm e^r$，$A=1$。于是

$$
\mathrm e^x=\sum_{k=0}^\infty\frac{x^k}{k!}
\quad(x\in\RR).
$$ {#eq-calc-exp-series}

任何实数都落在某一个这样的闭区间内，所以等式处处成立。这里并没有得到整条实轴上的一致收敛。事实上，对每个 $k\ge1$，通项 $x^k/k!$ 在实轴上无界，不满足 @ref(ex-calc-uniform-terms, text="通项一致趋于零的必要条件")。
:::

::: example {#exa-calc-taylor-trig-series title="正弦和余弦的零系数"}
正弦函数逐次求导得到余弦、负正弦、负余弦，再回到正弦。在原点取值，偶数阶导数为零，$2k+1$ 阶导数为 $(-1)^k$。余弦的奇数阶导数为零，$2k$ 阶导数为 $(-1)^k$。各阶导数绝对值都不超过 $1$，故对所有实数 $x$，

$$
\begin{aligned}
\sin x&=\sum_{k=0}^\infty
\frac{(-1)^k x^{2k+1}}{(2k+1)!},\\
\cos x&=\sum_{k=0}^\infty
\frac{(-1)^k x^{2k}}{(2k)!}.
\end{aligned}
$$ {#eq-calc-trig-series}

章首的七阶正弦多项式同时也是八阶多项式。因此在 $x=1$ 处，

$$
\left|\sin1-P_7(1;0)\right|
\le\frac1{9!}<3\cdot10^{-6}.
$$ {numbered=false}

若把区间扩大到 $[-r,r]$，同一阶的误差上界就变成 $r^9/9!$。要在更大的区间上保持同样的精度，一般需要增加阶数。
:::

![sin x 在原点处的各阶麦克劳林多项式逼近](../assets/figures/calc_taylor_approx.png) {#fig-calc-taylor caption="图中的 T₁、T₃、T₅、T₇ 分别是正文的一、三、五、七阶多项式。先看原点附近重合的曲线，再比较它们在 π 处的高度。图中只画出纵坐标介于 −2.2 与 2.2 之间的部分。"}

@ref(ch-lab-03-analysis-topics, text="分析专题实验") 的实验 2 保留了 @ref(fig-calc-taylor) 的绘制过程。若要比较肉眼难以分辨的误差，可用 @ref(ch-lab-04-series, text="级数实验") 第 19 组查看数值。

::: exercise {#ex-calc-taylor-cos-error title="在一段区间上选择阶数"}
在 $[-1,1]$ 上，用余弦的偶数阶麦克劳林多项式近似余弦。利用下一非零项的绝对值作误差上界，至少保留到几次才能保证上界小于 $10^{-6}$？

**提示**　把 $P_{2m}$ 看成 $P_{2m+1}$。
:::

::: solution {fold="closed"}
因为第 $2m+1$ 次系数为零，误差至多为 $1/(2m+2)!$。而 $8!=40320$，$10!=3628800$，所以第一个符合要求的偶数 $2m+2$ 为 $10$，保留到八次即可。这里比较的是所选上界，不能只凭上界过大就断言实际误差过大。
:::

::: exercise {#ex-calc-taylor-growth title="允许导数随阶乘增长"}
若把 @ref(prop-calc-taylor-growth) 中的导数界改成 $C k! A^k$，能在哪些点保证余项趋于零？

**提示**　代入 @ref(eq-calc-taylor-growth)，看阶乘抵消后剩下什么。
:::

::: solution {fold="closed"}
对 $|x-a|\le r$，误差不超过 $C(A|x-a|)^{n+1}$。所以在该闭区间中满足 $|x-a|<1/A$ 的点都能保证展开。若 $0<s\le r$ 且 $As<1$，则在 $[a-s,a+s]$ 上还得到一致收敛。若 $A|x-a|=1$，上界只是 $C$，这个估计本身不能判定余项趋于零。
:::

## 解析性与展开中心 {#sec-calc-real-analytic}

::: definition {#def-calc-real-analytic title="实解析函数（real analytic function）"}
若存在 $\delta>0$，使 $f$ 在 $(a-\delta,a+\delta)$ 上等于一个以 $a$ 为中心的收敛幂级数，就称 $f$ **在 $a$ 处实解析**。若在开区间的每一点都实解析，就称 $f$ 在这个区间上实解析。
:::

由 @ref(thm-calc-power-calculus, text="幂级数的逐项求导定理")，实解析函数在区间内任意阶可导。由 @ref(eq-calc-power-coefficient, text="系数公式")，表示 $f$ 的幂级数只能是它在该中心的泰勒级数。因此，判定 $f$ 在 $a$ 处解析，等价于找到 $a$ 的一个开邻域，使泰勒余项在其中每一点都趋于零。

### 幂级数在内部能否更换中心

已知一个以 $a$ 为中心的幂级数。若 $b$ 在其收敛开区间内，可以逐项求出它在 $b$ 处的各阶导数。但这还没有证明在 $b$ 处重写的级数能恢复原函数。

::: theorem {#thm-calc-power-recenter title="幂级数的换心展开"}
设 $S$ 是中心为 $a$、半径为 $R>0$ 的幂级数 $\sum_{n\ge0}c_n(x-a)^n$ 的和。设 $|b-a|<R$。若

$$
|b-a|+|h|<R,
$$ {numbered=false}

则 $S(b+h)$ 等于它在 $b$ 处的泰勒级数在该点的和。特别地，$S$ 在原收敛开区间内实解析。
:::

::: proof
记 $d=b-a$，$s=|d|+|h|$。先对原级数的前 $N+1$ 项用二项式公式，

$$
\begin{aligned}
S_N(b+h)
&=\sum_{n=0}^N c_n(d+h)^n\\
&=\sum_{k=0}^N A_{k,N}h^k,\\
A_{k,N}&=\sum_{n=k}^N
\binom nk c_n d^{n-k}.
\end{aligned}
$$ {numbered=false}

对固定的 $k$，$A_{k,N}=S_N^{(k)}(b)/k!$。由逐项求导，它趋于 $S^{(k)}(b)/k!$。但同时参与求和的 $k$ 也在增加。为了只对有限多个系数取极限，先固定 $m$，把次数超过 $m$ 的项合在一起估计。在原来的第 $n$ 次项中，它们的绝对值之和为 $|c_n|B_{n,m}$，其中

$$
\begin{aligned}
B_{n,m}
&=\sum_{k=m+1}^n\binom nk |d|^{n-k}|h|^k\\
&\le (|d|+|h|)^n=s^n.
\end{aligned}
$$ {numbered=false}

不等式来自把内层和补全。因为只有 $n>m$ 的项才有贡献，对 $N>m$ 得

$$
\begin{aligned}
&\left|\sum_{k=m+1}^N A_{k,N}h^k\right|\\
&\le\sum_{n=m+1}^N |c_n|B_{n,m}\\
&\le\sum_{n=m+1}^N |c_n|s^n.
\end{aligned}
$$ {numbered=false}

左边等于 $S_N(b+h)$ 与前 $m+1$ 个新幂次之和的差的绝对值。现在固定 $m$ 令 $N\to\infty$，得到

$$
\begin{aligned}
&\left|S(b+h)-
\sum_{k=0}^m\frac{S^{(k)}(b)}{k!}h^k\right|\\
&\le\sum_{n=m+1}^\infty |c_n|s^n.
\end{aligned}
$$ {numbered=false}

因 $s<R$，右边是收敛数项级数的余项，随 $m\to\infty$ 趋于零。这就证明了展开等式。
:::

::: example {#exa-calc-taylor-recenter title="把展开中心移到目标点附近"}
用 $f(x)=1/(1-x)$ 计算 $f(-2)$。原点的等比级数在 $-2$ 发散。取 $b=-1/2$，则

$$
\begin{aligned}
f(b+h)
&=\frac1{3/2-h}\\
&=\frac23\sum_{n=0}^\infty
\left(\frac{2h}3\right)^n.
\end{aligned}
$$ {numbered=false}

新半径为 $3/2$，比换心定理从原半径保证的 $1/2$ 更大。但 $-2$ 恰在新收敛区间的左端，仍然不能代入，因为此时公比为 $-1$。

再取 $b=-1$。这个点在上一个区间内，且

$$
f(-1+h)=\frac12\sum_{n=0}^\infty
\left(\frac h2\right)^n.
$$ {numbered=false}

这次 $x=-2$ 对应 $h=-1$，公比为 $-1/2$，和为 $1/3$。新半径的确切值是从函数的分式重新算出的。仅用换心定理得到的是一个下界。
:::

![三个开区间的右端点都是一，中心逐次左移，目标点负二从区间外移到边界，再进入内部](../assets/figures/calc-taylor-centers.svg) {#fig-calc-taylor-centers caption="圆点是展开中心，空心圆是不收敛的端点。沿着穿过 −2 的竖线向下看，只有第三个级数可以在这一点求和。"}

::: exercise {#ex-calc-taylor-log-center title="对数在正半轴上的展开"}
设 $a>0$，把 $\ln x$ 写成关于 $x-a$ 的幂级数，求完整收敛区间，并由此判定它在正半轴上的解析性。

**提示**　把 $x$ 写成 $a(1+t)$，利用 @ref(exa-calc-term-log) 和幂级数的奇偶符号。
:::

::: solution {fold="closed"}
令 $t=(x-a)/a$。在 $|t|<1$ 时，把 @ref(eq-calc-power-log) 中的变量换成 $-t$，得

$$
\ln x=\ln a+\sum_{n=1}^\infty
\frac{(-1)^{n-1}}n t^n.
$$ {numbered=false}

当 $x=0$ 时，级数除常数项外为负的调和级数，发散。当 $x=2a$ 时为常数项加交错调和级数，由 @ref(cor-calc-power-abel) 和对数的连续性，和为 $\ln(2a)$。当 $|t|>1$ 时通项不趋于零。所以收敛区间为 $(0,2a]$。每个 $a>0$ 都有以它为中心的开邻域可作这样的展开，故 $\ln x$ 在正半轴上实解析。
:::

## 光滑而不解析的函数 {#sec-calc-flat-function}

现在回到章首的问题。若 $f$ 解析，各阶导数确定它在中心附近的取值。若只要求任意阶可导，情况就不同了。

::: example {#exa-calc-flat-function title="与零函数有相同的各阶导数"}
设

$$
g(x)=\begin{cases}
\mathrm e^{-1/x^2},&x\ne0,\\
0,&x=0.
\end{cases}
$$ {#eq-calc-flat-function}

我们要证明 $g$ 在整条实轴上光滑，而且对每个 $n\ge0$ 都有 $g^{(n)}(0)=0$。

**先比较衰减速度。** 给定非负整数 $m$，令 $u=1/x^2$。取整数 $j>m/2$。当 $u>0$ 时，由 @ref(eq-calc-exp-series) 的各项非负，$\mathrm e^u\ge u^j/j!$。因此

$$
\begin{aligned}
&0\le\frac{\mathrm e^{-1/x^2}}{|x|^m}\\
&\quad=u^{m/2}\mathrm e^{-u}\\
&\quad\le j!\,u^{m/2-j}\to0
\end{aligned}
$$ {#eq-calc-flat-decay}

其中 $x\to0$，即 $u\to+\infty$。所以任意多项式 $Q(1/x)$ 乘以 $\mathrm e^{-1/x^2}$ 仍趋于零。

**再逐阶检查原点。** 从 $Q_0(z)=1$ 开始，假设第 $n$ 阶导数在原点为零，且对 $x\ne0$ 有

$$
g^{(n)}(x)=Q_n(1/x)\mathrm e^{-1/x^2}.
$$ {numbered=false}

$n=0$ 时这就是定义。对 $x\ne0$，令 $z=1/x$，则 $z'=-z^2$。用乘积法则和链式法则求导，下一阶相应的多项式是

$$
\begin{aligned}
Q_{n+1}(z)
&=-z^2Q_n'(z)\\
&\quad+2z^3Q_n(z).
\end{aligned}
$$ {#eq-calc-flat-recursion}

这个计算还没有给出原点的导数。回到差商，对 $h\ne0$ 有

$$
\begin{aligned}
&\frac{g^{(n)}(h)-g^{(n)}(0)}h\\
&=\frac1h Q_n(1/h)\mathrm e^{-1/h^2}.
\end{aligned}
$$ {numbered=false}

右端仍是 $1/h$ 的多项式乘以指数因子，由 @ref(eq-calc-flat-decay) 趋于零。因此 $g^{(n+1)}(0)$ 存在且为零，归纳完成。每一阶导数也由同一估计在原点连续。

各阶系数都是零，麦克劳林级数恒为零，收敛半径为 $+\infty$。但每个非零点都满足 $g(x)>0$，所以它只在原点等于 $g$。例如 $x=1/2$ 时，每一阶余项都等于 $\mathrm e^{-4}$。增加阶数不会使这个误差减小。
:::

![上图是原点附近的光滑函数与零函数，下图将正半轴重新标度，标出三处非零函数值](../assets/figures/calc-taylor-flat.svg) {#fig-calc-taylor-flat caption="上图中曲线靠近原点时几乎与横轴重合。下图以 1/x² 为横坐标，以函数值的自然对数为纵坐标，三个标记点依次对应 x 为 1、1/2 和 1/3。零函数没有这样的对数图像。"}

::: exercise {#ex-calc-flat-derivatives title="为什么只控制中心不够"}
求 $Q_1,Q_2$。能否找到 $r,C,A>0$，使所有 $k\ge1$ 和 $|t|\le r$ 都满足 $|g^{(k)}(t)|\le Ck!A^k$？

**提示**　把 @ref(ex-calc-taylor-growth) 用在一个充分小的非零点。
:::

::: solution {fold="closed"}
把 $Q_0=1$ 代入递推式，得 $Q_1(z)=2z^3$。再求导得 $Q_1'(z)=6z^2$，故 $Q_2(z)=4z^6-6z^4$。若所给的界成立，取 $0<x<\min\{r,1/A\}$，则 $|R_n(x;0)|\le C(Ax)^{n+1}\to0$。但左端恒为 $g(x)>0$，矛盾。即使每一阶导数在中心都为零，整段区间上的导数仍可能增长得很快。
:::

## 六个常用的麦克劳林展开 {#sec-calc-maclaurin}

指数、正弦与余弦的展开已经由导数界得到。余下三个公式都可以从等比级数出发。先在开区间内求和，再单独判断端点。

当 $|x|<1$ 时，

$$
\frac1{1-x}=\sum_{k=0}^\infty x^k.
$$ {numbered=false}

在 $x=1$ 和 $x=-1$ 处，通项都不趋于零。将变量换成 $-t$ 或 $-t^2$，再用 @ref(eq-calc-power-int, text="幂级数逐项积分公式") 从 $0$ 积到 $x$，得到

$$
\begin{aligned}
\ln(1+x)&=\sum_{k=1}^\infty
\frac{(-1)^{k-1}x^k}k,\\
\arctan x&=\sum_{k=0}^\infty
\frac{(-1)^kx^{2k+1}}{2k+1}.
\end{aligned}
$$ {#eq-calc-log-atan-series}

这两个幂级数都在零点的邻域内表示相应函数。由系数唯一性，它们就是相应的麦克劳林级数。$|x|>1$ 时两式右边的通项都不趋于零。端点则有区别。

- 对数级数在 $-1$ 处是负的调和级数，在 $1$ 处条件收敛，和为 $\ln2$，见 @ref(exa-calc-term-log)。
- 反正切级数在 $1$ 处是奇数倒数交错和，在 $-1$ 处是它的相反数。两者均由交错判别法收敛。因 $1/(2k+1)\ge1/(2k+2)$，两者都不绝对收敛。由 @ref(cor-calc-power-abel) 及反正切的连续性，和分别为 $\pi/4$ 与 $-\pi/4$。也可直接积分 @ref(eq-calc-atan-remainder, text="有限等比和的余项")。

@ref(tab-calc-maclaurin) 的第二列给出**求和的通项**。除对数从 $k=1$ 起外，均从 $k=0$ 起求和到无穷。区间包含的端点都已核对过级数的和。

::: table {#tab-calc-maclaurin caption="常见初等函数的麦克劳林级数与收敛区间"}
| 函数 | 通项 | 区间 |
| --- | --- | --- |
| $\mathrm e^x$ | $\frac{x^k}{k!}$ | $\RR$ |
| $\sin x$ | $\frac{(-1)^kx^{2k+1}}{(2k+1)!}$ | $\RR$ |
| $\cos x$ | $\frac{(-1)^kx^{2k}}{(2k)!}$ | $\RR$ |
| $\ln(1+x)$ | $\frac{(-1)^{k-1}x^k}{k}$ | $(-1,1]$ |
| $\frac1{1-x}$ | $x^k$ | $(-1,1)$ |
| $\arctan x$ | $\frac{(-1)^kx^{2k+1}}{2k+1}$ | $[-1,1]$ |
:::

::: example {#exa-calc-taylor-log-bound title="同一个对数，两种收敛速度"}
直接在对数级数中取 $x=1$，交错估计给出前 $N$ 项的误差至多为 $1/(N+1)$。为了更快地计算 $\ln2$，可以把它写成两个离展开中心更近的对数之差。

对 $|t|<1$，把 $\ln(1+t)$ 与 $\ln(1-t)$ 的级数逐项相减，偶次项抵消，得

$$
\ln\frac{1+t}{1-t}
=2\sum_{k=0}^\infty\frac{t^{2k+1}}{2k+1}.
$$ {#eq-calc-taylor-log-fast}

取 $t=1/3$，左端正是 $\ln2$。保留 $k=0,\ldots,m-1$ 的项，记误差为 $E_m$。因为所有余项都为正，把分母中的 $2k+1$ 换成 $2m+1$ 就给出上界，

$$
\begin{aligned}
0<E_m&\le\frac2{2m+1}\sum_{k=m}^\infty t^{2k+1}\\
&=\frac{2t^{2m+1}}{(2m+1)(1-t^2)}.
\end{aligned}
$$ {numbered=false}

只用 $m=6$ 项，误差就满足

$$
E_6\le\frac{9}{52\cdot3^{13}}
<1.1\cdot10^{-7}.
$$ {numbered=false}

在端点处直接求和时，前六项只能给出 $37/60$，与 $\ln2$ 相差约 $0.07648$。
:::

::: exercise {#ex-calc-taylor-missing title="代换后哪些次数会出现"}
求 $\mathrm e^{-x^2}$ 的麦克劳林级数、前四个非零项及它在原点的六阶导数。为什么这个函数与 @ref(eq-calc-flat-function) 的表现完全不同？

**提示**　注意指数中是 $-x^2$ 还是 $-1/x^2$。
:::

::: solution {fold="closed"}
在指数级数中代入 $-x^2$ 对一切实数都合法，得到

$$
\begin{aligned}
\mathrm e^{-x^2}
&=\sum_{k=0}^\infty\frac{(-1)^k x^{2k}}{k!}\\
&=1-x^2+\frac{x^4}2-\frac{x^6}6+\cdots.
\end{aligned}
$$ {numbered=false}

由系数公式，六阶导数在零处的值为 $-6!/6=-120$。若代入 $-1/x^2$，只有 $x\ne0$ 时才有意义，且得到的是含负次幂的级数，不能据此读出原点的泰勒系数。
:::

做 @ref(ex-calc-56)、@ref(ex-calc-60) 和 @ref(ex-calc-379) 至 @ref(ex-calc-386)。用 @ref(ch-lab-04-series, text="级数实验") 第 19–21 组检查误差界、光滑函数的衰减和对数求和的速度。

一元展开的自变量只沿一条数轴变化。对 @ref(sec-calc-diffn, text="多元函数")，即使沿每条过原点的直线都得到一个极限，也还须考虑沿曲线趋近的情形。以后讨论 @ref(thm-calc-taylor-multi, text="多元泰勒公式") 时，将用到能对不同方向同时成立的余项估计。
