---
id: ch-calc-function-series
title: 函数项级数与逐项运算
---

# 函数项级数与逐项运算

把等比级数

$$
1-t^2+t^4-\cdots=\frac1{1+t^2}
$$ {numbered=false}

从 $0$ 积到 $1$，似乎就得到

$$
1-\frac13+\frac15-\cdots=\frac\pi4.
$$ {numbered=false}

右边的积分确实等于 $\arctan 1$。可是代入 $t=1$，左边的部分和在 $1$ 和 $0$ 之间交替，连逐点收敛都谈不上。为什么积分后的等式却成立？若从所得的反正切级数出发逐项求导，还能回到原来的等式吗？

对有限和，积分和求导都服从线性法则。对无穷级数，还要知道做完运算以后，部分和的误差怎样变化。下面先用一个数项级数估计误差，再分别研究面积与斜率[@apostol-calculus; @rudin-pma]。

## 从各项的界到余项的界 {#sec-calc-series-majorant}

设 $E$ 是非空集合，$u_k$ 是 $E$ 上的实值函数。记 $S_n=\sum_{k=1}^n u_k$。若已知和函数 $S$，可直接估计 $S-S_n$。现在尚不知道 $S$，可先用 @ref(cor-calc-series-uniform-cauchy, text="一致柯西准则") 比较 $S_m$ 与 $S_n$。

::: theorem {#thm-calc-weierstrass-m title="魏尔斯特拉斯优级数判别法（Weierstrass $M$-test）"}
若存在与 $x$ 无关的非负常数 $M_k$，使每个 $k\ge1$ 都满足

$$
|u_k(x)|\le M_k\quad(x\in E),
$$ {numbered=false}

且 $\sum_{k=1}^\infty M_k$ 收敛，则 $\sum u_k$ 和 $\sum |u_k|$ 都在 $E$ 上一致收敛。特别地，原级数在每一点都绝对收敛。记原级数的和为 $S$，余项为 $R_n=S-S_n$，则

$$
\begin{aligned}
|R_n(x)|
&\le\sum_{k=n+1}^\infty |u_k(x)|\\
&\le\sum_{k=n+1}^\infty M_k.
\end{aligned}
$$ {#eq-calc-majorant-tail}
:::

::: proof
给定 $\varepsilon>0$。由 @ref(thm-calc-series-cauchy, text="数项级数的柯西准则")，可取 $N$ 使得当 $m>n\ge N$ 时，对所有 $x\in E$ 都有

$$
\begin{aligned}
|S_m(x)-S_n(x)|
&\le\sum_{k=n+1}^m|u_k(x)|\\
&\le\sum_{k=n+1}^m M_k<\varepsilon.
\end{aligned}
$$ {numbered=false}

中间的和正是绝对值级数两个部分和之差。同一个 $N$ 对两级数都适用，故两者都一致收敛。再对任意固定的 $n$ 和 $x$，在前两步不等式中让 $m\to\infty$，即得余项的界。
:::

改变有限多个起始项不影响尾段的和，所以只需从某一项起找到这样的界。证明中只用了三角不等式和数域的完备性，换成复值函数仍然成立。若函数取值于有限维欧氏空间，把绝对值换成长度即可，例如估计 @ref(sec-calc-ode, text="皮卡迭代") 中相邻两次近似的差。

::: example {#exa-calc-majorant-sine title="三角级数截取多少项就够了"}
考虑实轴上的级数

$$
F(x)=\sum_{k=1}^\infty\frac{\sin(kx)}{k^3}.
$$ {numbered=false}

不必知道正弦何时取到最大值。取 $M_k=1/k^3$，由 @ref(thm-calc-series-integral, text="积分判别法") 和 @ref(eq-calc-majorant-tail)，对任意 $x$ 都有

$$
|R_n(x)|
\le\int_n^\infty\frac{\dif t}{t^3}
=\frac1{2n^2}.
$$ {numbered=false}

取 $n=71$ 就能使误差小于 $10^{-4}$。这是一个足够的项数。实际求和时，各项未必同时接近自己的上界，还可能相互抵消。
:::

::: exercise {#ex-calc-majorant-rational title="分母中有参数"}
在 $\RR$ 上判别 $\sum_{k=1}^\infty 1/(k^2+x^2)$ 的一致收敛性。若只保留前 $100$ 项，在哪一点余项最大？给出它的上界。

**提示**　把每一项与它在原点的值比较。
:::

::: solution {fold="closed"}
每项都为正，且不超过 $1/k^2$，所以由优级数判别法得到一致收敛。每项都在 $x=0$ 处最大，对 $x\ne0$ 第 $101$ 项严格变小。把它和其余项分开估计，可知余项在原点唯一取得最大值。这个值为 $\sum_{k>100}1/k^2$，不超过 $\int_{100}^\infty t^{-2}\dif t=1/100$。
:::

### 找不到优级数时

若每项有界，能选的最小常数是 $M_k=\sup_{x\in E}|u_k(x)|$。若这些最小常数的级数发散，换一组更大的界也无济于事。此时仍可回到一整段和来判断。

::: example {#exa-calc-majorant-alternating title="相邻项的抵消"}
在 $[0,1]$ 上取 $u_k(x)=(-1)^{k-1}x^k/k$。最小常数为 $1/k$，组成发散的调和级数。但对每个 $x$，$x^k/k$ 单调不增且趋于零，由 @ref(prop-calc-leibniz-series, text="交错余项估计")，

$$
|R_n(x)|\le\frac{x^{n+1}}{n+1}
\le\frac1{n+1}.
$$ {numbered=false}

所以原级数在闭区间上一致收敛，在 $1$ 处却只条件收敛。这也是 @ref(ex-calc-362) 的特例。即使各项非负，若峰值出现在不同位置，逐项取上确界也可能高估尾段，见 @ref(ex-calc-364)。
:::

::: exercise {#ex-calc-majorant-pointwise title="每一点都绝对收敛够吗"}
在 $[0,1]$ 上考察 $\sum_{k=1}^\infty(1-x)x^{k-1}$，约定第一个幂因子恒为 $1$。求和函数并判别一致收敛性。

**提示**　先作有限和，单独检查 $x=1$。
:::

::: solution {fold="closed"}
第 $k$ 项等于 $x^{k-1}-x^k$，故 $S_n(x)=1-x^n$。各项非负，和在 $[0,1)$ 上为 $1$，在 $1$ 处为 $0$，所以处处绝对收敛。对 $x<1$，误差 $x^n$ 的上确界为 $1$，不随 $n$ 变小，故收敛不一致。也可由连续部分和的极限在右端点间断得出同一结论。
:::

## 逐项积分与面积误差 {#sec-calc-term-integral}

若 $E\subseteq\RR$ 且每个 $u_k$ 连续，每个有限和 $S_n$ 便连续。由 @ref(thm-calc-uniform-continuous, text="连续性保持定理")，只要级数一致收敛，和函数就连续。在闭区间上，这已保证和函数黎曼可积。若各项只是黎曼可积，还能逐项积分吗？

::: theorem {#thm-calc-term-integral title="逐项积分（termwise integration）"}
设 $a<b$，各项 $u_k$ 在 $[a,b]$ 上黎曼可积，$\sum u_k$ 在该区间上一致收敛于 $S$。则 $S$ 黎曼可积。对任意 $c,x\in[a,b]$，

$$
\begin{aligned}
&\int_c^x S(t)\dif t\\
&=\sum_{k=1}^\infty\int_c^x u_k(t)\dif t.
\end{aligned}
$$ {#eq-calc-term-integral}

右端的收敛对 $c,x$ 一致。
:::

::: proof
**先证可积。** 有限和 $S_n$ 可积，因而有界。由一致收敛，可选定一个 $n$ 使 $|S-S_n|\le1$ 处处成立，所以 $S$ 也有界。

记 $R_n=S-S_n$，$d_n=\|R_n\|_\infty$，则 $d_n$ 有限且趋于零。在任意小区间 $I$ 上，$S$ 的上确界至多比 $S_n$ 的上确界高 $d_n$，下确界至多低 $d_n$。于是

$$
\begin{aligned}
&\sup_I S-\inf_I S\\
&\le\sup_I S_n-\inf_I S_n+2d_n.
\end{aligned}
$$ {numbered=false}

把每段的不等式乘段长后求和。记 $D(f,P)$ 为划分 $P$ 对应的上和与下和之差，得到

$$
\begin{aligned}
D(S,P)&\le D(S_n,P)\\
&\quad+2(b-a)d_n.
\end{aligned}
$$ {numbered=false}

给定 $\varepsilon>0$，先选 $n$ 使右端第二项小于 $\varepsilon/2$。再用 $S_n$ 的可积性选 $P$ 使第一项小于 $\varepsilon/2$。由 @ref(thm-calc-darboux, text="达布判据")，$S$ 可积。

**再估计积分。** 由 @ref(prop-calc-riemann-order, text="积分的线性与保序性")，不论上下限的次序如何，都有

$$
\begin{aligned}
&\left|\int_c^x R_n(t)\dif t\right|\\
&\le |x-c|d_n\le(b-a)d_n.
\end{aligned}
$$ {#eq-calc-integral-error}

右端趋于零且不含 $c,x$。而 $S_n$ 的积分就是 @ref(eq-calc-term-integral) 右端级数的第 $n$ 个部分和，故结论成立。
:::

以上证明只要求近似函数可积且一致趋于极限。因此对一般函数列也有相同结论。若区间无限长，最后一步就失去了固定的长度因子，见 @ref(ex-calc-367)。

::: example {#exa-calc-term-atan title="怎样跨过等比级数不收敛的端点"}
先取 $0<r<1$。在 $[0,r]$ 上，$|(-t^2)^k|\le r^{2k}$，右边从 $k=0$ 起构成收敛的等比级数。由优级数判别法和 @ref(eq-calc-term-integral)，对 $0\le x\le r$ 有

$$
\arctan x=\sum_{k\ge0}
\frac{x(-x^2)^k}{2k+1}.
$$ {#eq-calc-atan-series}

每个 $x\in[0,1)$ 都能被这样的区间覆盖。若要取 $x=1$，可以直接检查积分前的有限和

$$
P_n(t)=\sum_{k=0}^{n-1}(-t^2)^k.
$$ {numbered=false}

由有限等比和公式，对 $0\le t\le1$ 都有

$$
\begin{aligned}
&\frac1{1+t^2}-P_n(t)\\
&=\frac{(-t^2)^n}{1+t^2}.
\end{aligned}
$$ {#eq-calc-atan-remainder}

在 $t=1$ 处，误差的绝对值恒为 $1/2$。但在整个区间上积分，误差的绝对值不超过

$$
\int_0^1 t^{2n}\dif t=\frac1{2n+1}.
$$ {numbered=false}

所以 @ref(eq-calc-atan-series) 在 $x=1$ 也成立，章首的求和式得证。更精确地说，积分余项与首个舍去项同号，因为分母始终为正。
:::

![三条误差曲线都在右端点达到二分之一，曲线下的面积随项数增加而减小](../assets/figures/calc-atan-area.svg) {#fig-calc-atan-area caption="取 1、3、9 项时，等比和的误差绝对值分别给出三条曲线。阴影是取 9 项后的积分误差绝对值。曲线在右端点一样高，阴影却能随项数增加而任意小。"}

::: exercise {#ex-calc-term-atan title="积分后怎样再用一次连续性"}
不用有限等比和公式，证明 @ref(eq-calc-atan-series) 可以延伸到 $1$。

**提示**　检查积分后的交错级数能否在闭区间上统一估计余项。
:::

::: solution {fold="closed"}
在 $[0,1]$ 上，$x^{2k+1}/(2k+1)$ 随 $k$ 单调不增且趋于零。前 $n$ 项之后的余项绝对值不超过 $x^{2n+1}/(2n+1)\le1/(2n+1)$。因此积分后的级数在闭区间上一致收敛，和函数连续。它与 $\arctan x$ 在 $[0,1)$ 上相等，令 $x\to1^-$ 就得到端点的等式。这里使用连续性的是积分后的和函数。
:::

::: exercise {#ex-calc-term-tent title="逐点收敛时，逐项积分可能给出什么结果"}
取 @ref(ex-calc-358) 的尖峰 $g_n$，$n\ge2$。令 $u_1=g_2$，$u_k=g_{k+1}-g_k$（$k\ge2$）。在 $[0,1]$ 上分别求和后积分与积分后求和的结果。

**提示**　先写出 $S_n$。
:::

::: solution {fold="closed"}
相邻项抵消后 $S_n=g_{n+1}$。每个固定点最终离开尖峰的非零部分，所以和函数恒为零，积分也为零。每个尖峰的面积却都是 $1$。第一项的积分为 $1$，从第二项起各项的积分都为零，积分后求和得 $1$。若换用原题中高度为 $1$ 的尖峰，面积趋于零，两种次序就都给出零，尽管收敛仍不一致。
:::

## 逐项求导要控制什么 {#sec-calc-term-derivative}

对积分，区间长度乘高度误差就能控制面积误差。求导时，若函数值误差不超过 $d_n$，则在 $x$ 和 $x+h$ 两点之差中可能产生 $2d_n$ 的误差。再除以 $|h|$，这个估计在 $h\to0$ 时便不能保证差商接近。

::: example {#exa-calc-term-slope title="每个部分和在原点都有同一条切线"}
在 $[-1,1]$ 上指定部分和

$$
S_n(x)=\frac{x}{1+n^2x^2}.
$$ {numbered=false}

取 $S_0=0$，$u_k=S_k-S_{k-1}$，就得到以这些函数为部分和的级数。由 $(n|x|-1)^2\ge0$ 有

$$
|S_n(x)|\le\frac1{2n},
$$ {numbered=false}

等号在 $x=\pm1/n$ 处取得。所以级数一致收敛于零函数。然而

$$
S_n'(x)=\frac{1-n^2x^2}{(1+n^2x^2)^2}.
$$ {numbered=false}

在原点，$S_n'(0)=1$。对每个固定的 $x\ne0$，$S_n'(x)\to0$。因此导数级数也逐点收敛，但它的和在原点为 $1$，而原级数的和在那里导数为零。导数级数的和不连续，故连续函数列 $(S_n')$ 的收敛不一致。
:::

![三条曲线都在原点与斜率为一的虚线相切，最高点依次向原点移动](../assets/figures/calc-series-slope.svg) {#fig-calc-series-slope caption="部分和的最大高度随下标增大而减小。三个圆点分别标出正半轴上的极大值点，虚线是共同的切线。"}

要从导数重建函数，可以先把导数积分回来。这样，求导问题就归结为已经解决的积分问题。积分还留下一个常数，须在某一点确定它。

::: theorem {#thm-calc-term-derivative title="逐项求导（termwise differentiation）"}
设 $a<b$，每个 $u_k\in C^1([a,b])$。若在某个 $x_0\in[a,b]$ 处数项级数 $\sum u_k(x_0)$ 收敛，且导数级数 $\sum u_k'$ 在 $[a,b]$ 上一致收敛于 $G$，则 $\sum u_k$ 在 $[a,b]$ 上一致收敛于某个 $S\in C^1([a,b])$，并且

$$
S'(x)=G(x)=\sum_{k=1}^\infty u_k'(x).
$$ {#eq-calc-term-derivative}

端点处取相应的单侧导数。
:::

::: proof
记 $A=\sum_{k=1}^\infty u_k(x_0)$。由 @ref(thm-calc-uniform-continuous)，$G$ 连续。对有限和应用 @ref(thm-calc-ftc, text="微积分基本定理") 得

$$
S_n(x)=S_n(x_0)+\int_{x_0}^x S_n'(t)\dif t.
$$ {numbered=false}

于是可先用已知的 $A,G$ 定义候选函数

$$
S(x)=A+\int_{x_0}^x G(t)\dif t.
$$ {numbered=false}

两式相减，由 @ref(eq-calc-integral-error) 得

$$
\begin{aligned}
&\|S-S_n\|_\infty\\
&\le |A-S_n(x_0)|\\
&\quad +(b-a)\|G-S_n'\|_\infty.
\end{aligned}
$$ {#eq-calc-series-from-slope}

右端第一项由一点收敛趋于零，第二项由导数级数的一致收敛趋于零。故 $S$ 确为原级数的一致极限。再对 $G$ 的变上限积分应用微积分基本定理，得到 $S'=G$，且导数连续。
:::

::: exercise {#ex-calc-term-constant title="为何还要知道一个函数值"}
在 $[0,1]$ 上，令 $u_k(x)=c_k+x/2^k$。求原级数一致收敛的充要条件。导数级数能否检验这个条件？

**提示**　比较 $0$ 处的函数值和各点的导数。
:::

::: solution {fold="closed"}
若原级数一致收敛，在 $0$ 处必收敛，故 $\sum c_k$ 收敛。反过来，若 $\sum c_k$ 收敛，则满足一点收敛的条件，导数级数 $\sum 2^{-k}$ 又一致收敛于 $1$，故原级数一致收敛，和为 $(\sum c_k)+x$。导数级数与 $c_k$ 无关，即使 $c_k=1$，它也同样收敛。
:::

::: example {#exa-calc-term-sine title="同一个三角级数，函数值与导数的精度不同"}
回到 @ref(exa-calc-majorant-sine)。各项在 $0$ 处都为零，求导后第 $k$ 项的绝对值不超过 $1/k^2$。因此导数级数在整个实轴上一致收敛。任取 $L>0$，在 $[-L,L]$ 上应用 @ref(thm-calc-term-derivative) 得

$$
F'(x)=\sum_{k=1}^\infty\frac{\cos(kx)}{k^2}.
$$ {numbered=false}

任意实数都落在某个这样的区间内部，故公式处处成立。导数的截断误差至多为 $\sum_{k>n}1/k^2\le1/n$。在 $x=0$ 处余项各项同号，由积分判别法又知

$$
F'(0)-S_n'(0)\ge\frac1{n+1}.
$$ {numbered=false}

所以算到 $71$ 项时，函数值误差已小于 $10^{-4}$，原点处的导数误差却还大于 $10^{-2}$。再求一次导数会出现 $-\sin(kx)/k$，要看所取区间，见 @ref(ex-calc-369)。
:::

::: example {#exa-calc-term-atan-edge title="反正切级数能否逐项求导"}
在 $[-r,r]$ 上取 $0<r<1$。@ref(eq-calc-atan-series) 右端各项在原点为零，求导后由 $r^{2k}$ 控制。因此在这个区间上可以逐项求导，得到 $1/(1+x^2)$。这对每个 $|x|<1$ 都成立，原等式对负数则由奇性得到。

在 $x=1$ 处，和函数的左导数为 $1/2$，但逐项求导给出发散的 $1-1+1-\cdots$。积分后的级数在闭区间上一致收敛，导数级数却在端点处失去收敛性。
:::

::: exercise {#ex-calc-term-global title="逐个闭区间与整条实轴"}
在实轴上令 $u_k(x)=x/2^k$。求原级数与导数级数的和。已知导数级数在实轴上一致收敛，原级数也在原点收敛，为什么不能断言原级数在实轴上一致收敛？

**提示**　写出 $n$ 项之后的余项，再找出证明中用到区间长度的一步。
:::

::: solution {fold="closed"}
等比求和给出 $S(x)=x$，$S_n(x)=x(1-2^{-n})$，导数级数一致收敛于 $1$。在 $[-L,L]$ 上，原级数的最大误差为 $L/2^n$，趋于零。在实轴上取 $x=2^n$，误差恒为 $1$。@ref(eq-calc-series-from-slope) 中的区间长度不能用一个有限常数在整条实轴上统一控制。求导等式仍在每一点成立。
:::

## 怎样选择判别方法 {#sec-calc-term-choice}

面对一个求和问题，可以先在有限和上试算。若希望在分母中引入次数因子，可尝试逐项积分，先估计被积函数的余项。若求导能消去分母中的次数，先找导数级数一致收敛的区间，再用原级数在一点的值定出常数。两种方法都要回到题目指定的区间核对端点。

::: example {#exa-calc-term-log title="从导数求和，再确定常数"}
求 @ref(exa-calc-majorant-alternating) 中级数的和。固定 $0<r<1$，在 $[0,r]$ 上求导后的各项由 $r^{k-1}$ 控制，且原级数在 $0$ 处收敛于零。因此

$$
S'(x)=\sum_{k=1}^\infty(-x)^{k-1}
=\frac1{1+x}.
$$ {numbered=false}

由 $S(0)=0$ 得 $S(x)=\ln(1+x)$。让 $r$ 取遍 $(0,1)$ 就覆盖了 $[0,1)$。由已经证明的原级数在 $[0,1]$ 上一致收敛，$S$ 在 $1$ 处连续，故 $S(1)=\ln 2$。这样又得到了 @ref(eq-calc-alternating-log, text="交错调和级数的和")，并未在 $1$ 处逐项求导。
:::

做 @ref(ex-calc-363) 至 @ref(ex-calc-370)，用 @ref(ch-lab-04-series, text="级数实验") 第 13–15 组比较积分前后的误差、部分和的切线及导数的截断精度。以上例子中，缩小区间常能找到一个收敛的等比级数作优级数。对于 @ref(sec-calc-taylor, text="幂级数")，能把区间取得多大，取决于系数随次数增长的速度。
