---
id: ch-calc-diff-rules
title: 基本求导公式与求导法则
---

# 基本求导公式与求导法则

一块矩形薄片受热膨胀。某一时刻长为 $3$，宽为 $2$，长和宽的瞬时变化率分别为 $1$ 和 $2$。面积的变化率是多少？若把两个变化率直接相乘，连单位都不对。长和宽都以厘米计、时间以秒计，乘积的单位便是 $\mathrm{cm}^2/\mathrm{s}^2$，而面积变化率的单位应是 $\mathrm{cm}^2/\mathrm{s}$。

计算面积需要知道两条边怎样相乘。要计算面积的变化率，还得看改变其中一条边时，另一条边有多长。这个问题引出乘积法则。后面还会遇到另一种情形，温度取决于时间，长度取决于温度，时间通过温度影响长度。这时两个变化率恰好应该相乘。

## 和、积与商的导数 {#sec-calc-derivative-rules}

### 矩形多出来的三个部分

选定观察时刻为 $0$，在一小段时间内，长和宽分别为 $3+t$ 和 $2+2t$。经过 $h>0$ 秒，多出的面积可以分成两条长条和一个角块。

![原矩形长三宽二，右侧新增长条面积为二倍步长，上方新增长条面积为六倍步长，右上角小矩形的面积为二倍步长的平方](../assets/figures/calc-product.svg) {#fig-calc-product caption="图中步长为半秒。右条保留原宽，上条保留原长，角块的两条边都是增量。"}

把面积记作 $S$，直接展开得

$$
\begin{aligned}
S\left(h\right)&=\left(3+h\right)\left(2+2h\right),\\
S\left(h\right)-S\left(0\right)&=2h+6h+2h^2.
\end{aligned}
$$ {numbered=false}

除以 $h$，三部分各自贡献 $2$、$6$ 和 $2h$。前两项的和给出面积的变化率，每秒 $8$ 平方厘米。角块对这一步的面积有贡献，对极限却没有贡献。这个展开式对负步长也成立。即使两边不随时间匀速变化，仍可把增量分成这三项。

::: theorem {#thm-calc-algebra-rules title="求导的四则运算"}
设 $f,g$ 在 $a$ 处可导，$\alpha,\beta$ 为常数。线性组合和乘积在 $a$ 处可导。若另有 $g\left(a\right)\ne0$，商也在 $a$ 处可导。下式两边的函数及导数都在 $a$ 处取值，省略自变量。

$$
\begin{aligned}
\left(\alpha f+\beta g\right)'&=\alpha f'+\beta g',\\
\left(fg\right)'&=f'g+fg',\\
\left(\frac fg\right)'&=\frac{f'g-fg'}{g^2}.
\end{aligned}
$$ {#eq-calc-algebra-rules}
:::

::: proof
记 $F=f\left(a\right)$、$G=g\left(a\right)$，以 $\Delta f$ 表示 $f\left(a+h\right)-F$，同样约定 $\Delta g$。可导性给出两个差商的极限，由 @ref(prop-calc-diff-cont) 还知道两个增量本身趋于零。

**线性组合**　增量就是 $\alpha\Delta f+\beta\Delta g$。除以 $h$ 后分别取极限，得到第一式。取 $\alpha=1$、$\beta=-1$ 就得到差的求导法则。

**乘积**　用新值的积减去旧值的积，得到

$$
\begin{gathered}
\Delta\left(fg\right)\\
=\left(F+\Delta f\right)\left(G+\Delta g\right)-FG\\
=G\Delta f+F\Delta g+\Delta f\Delta g.
\end{gathered}
$$ {numbered=false}

前两项除以 $h$ 后分别趋于 $Gf'\left(a\right)$ 与 $Fg'\left(a\right)$。最后一项满足

$$
\frac{\Delta f}{h}\,\Delta g
\longrightarrow f'\left(a\right)\cdot0=0.
$$ {numbered=false}

这里用到一个差商趋于有限值。只知道两个增量都趋于零，还不能在除以 $h$ 后丢掉乘积。

**商**　由 $G\ne0$ 和连续性，充分小的步长都使 $\left\lvert G+\Delta g\right\rvert>\left\lvert G\right\rvert/2$。这保证在一个邻域内可以作除法。先通分，

$$
\begin{gathered}
\frac{F+\Delta f}{G+\Delta g}-\frac FG\\
=\frac{G\Delta f-F\Delta g}{G\left(G+\Delta g\right)}.
\end{gathered}
$$ {numbered=false}

再除以 $h$，分子变为两个差商的线性组合，分母趋于 $G^2\ne0$，故极限为

$$
\frac{Gf'\left(a\right)-Fg'\left(a\right)}{G^2}.
$$ {numbered=false}
:::

把乘积公式两边乘以 $\dif x$，由 @ref(thm-calc-diff-equiv) 得

$$
\dif\left(fg\right)=g\,\dif f+f\,\dif g.
$$ {numbered=false}

这里的两个系数取起点处的值。回到薄片问题，即使只知道此刻的边长和变化率，也能算出 $2\cdot1+3\cdot2=8$。要精确计算半秒后的面积，则还需知道这半秒内两条边怎样变化。

::: exercise {#ex-calc-product-strip title="长宽互相补偿"}
长和宽仍从 $3$ 和 $2$ 出发，长以每秒 $1$ 厘米的速度增加。宽的变化率应为多少，才能使这一刻的面积变化率为零？若两条边一直按这两个速度变化，面积会保持不变吗？

**提示**　先用乘积法则，再算角块对应的带符号增量。
:::

::: solution {fold="closed"}
设宽的变化率为 $v$。由 $2+3v=0$ 得 $v=-2/3$，即宽每秒减少 $2/3$ 厘米。若匀速变化，则在两边都为正时，

$$
\left(3+t\right)\left(2-\frac23t\right)
=6-\frac23t^2.
$$ {numbered=false}

两条长条的一次项相消，二次项仍在。因此只有这一时刻的面积变化率为零，面积并不恒定。
:::

### 从常数与恒等函数得到整次幂

常数函数的差商恒为零，恒等函数 $x\mapsto x$ 的差商恒为 $1$。设正整数 $n$ 满足 $\left(x^n\right)'=nx^{n-1}$，其中 $n=1$ 时右边理解为常数 $1$。用乘积法则得

$$
\begin{aligned}
\left(x^{n+1}\right)'
&=\left(x^n\right)'x+x^n\cdot1\\
&=\left(n+1\right)x^n.
\end{aligned}
$$ {numbered=false}

从 $n=1$ 出发，归纳法给出所有正整数次幂的导数，负数和零也在适用范围内。对 $x\ne0$ 再用商法则，

$$
\left(\frac1{x^n}\right)'
=-\frac{nx^{n-1}}{x^{2n}}=-nx^{-n-1}.
$$ {numbered=false}

::: example {#exa-calc-quotient-hole title="化简前先留下定义域"}
设 $f\left(x\right)=\left(x^2-1\right)/\left(x-1\right)$。在 $x\ne1$ 时，商法则给出

$$
\begin{aligned}
f'\left(x\right)
&=\frac{2x\left(x-1\right)-\left(x^2-1\right)}
{\left(x-1\right)^2}\\
&=1.
\end{aligned}
$$ {numbered=false}

先约分得到 $x+1$，再求导也得到 $1$。两种算法都要求 $x\ne1$。原函数在 $1$ 处没有定义，不能说它在这里的导数为 $1$。若另补 $f\left(1\right)=2$，延拓后的函数在全实线上等于 $x+1$，这才可以在 $1$ 处求导。
:::

## 从重要极限得到基本公式 {#sec-calc-elementary-derivatives}

### 正弦、余弦和正切

角度一律用弧度。要把任意点的差商化到零附近，用加法公式分离 $x$ 与步长 $h$。由 @ref(prop-calc-important-limits) 知 $\sin h/h\to1$。另一个需要的比值可用半角公式处理，

$$
\frac{\cos h-1}{h}
=-\frac{\sin\left(h/2\right)}{h/2}\sin\frac h2
\longrightarrow0.
$$ {numbered=false}

固定 $x$，把正弦、余弦的增量分别记作 $\Delta s,\Delta c$。展开后有

$$
\begin{aligned}
\frac{\Delta s}{h}
&=\cos x\,\frac{\sin h}{h}\\
&\quad+\sin x\,\frac{\cos h-1}{h},\\
\frac{\Delta c}{h}
&=-\sin x\,\frac{\sin h}{h}\\
&\quad+\cos x\,\frac{\cos h-1}{h}.
\end{aligned}
$$ {numbered=false}

于是 $\left(\sin x\right)'=\cos x$，$\left(\cos x\right)'=-\sin x$。在 $\cos x\ne0$ 处，用商法则得

$$
\begin{aligned}
\left(\tan x\right)'
&=\frac{\cos^2 x+\sin^2 x}{\cos^2 x}\\
&=\frac1{\cos^2 x}=\sec^2 x.
\end{aligned}
$$ {numbered=false}

::: exercise {#ex-calc-trig-cancel title="两个变化率何时相消"}
分别对 $\sin^2 x+\cos^2 x$ 的两项求导，检查它们的和。再求 $\sin x\cos x$ 的导数。

**提示**　把平方写成两个相同因子的乘积。
:::

::: solution {fold="closed"}
第一项的导数为 $2\sin x\cos x$，第二项的导数为 $-2\cos x\sin x$。两者之和为零，与原式恒等于 $1$ 相符。对两个不同的因子，乘积法则给出

$$
\begin{aligned}
\left(\sin x\cos x\right)'
&=\cos^2 x-\sin^2 x\\
&=\cos 2x.
\end{aligned}
$$ {numbered=false}
:::

### 自然指数与自然对数

由 @ref(prop-calc-exp-construction) 的加法公式，

$$
\frac{\mathrm e^{x+h}-\mathrm e^x}{h}
=\mathrm e^x\frac{\mathrm e^h-1}h
\longrightarrow \mathrm e^x.
$$ {numbered=false}

对数的输入要求为正。固定 $x>0$，取 $0<\left\lvert h\right\rvert<x$，令 $t=h/x$。由 @ref(prop-calc-log-inverse) 及指数加法公式，两个正数的对数之差等于它们的商的对数。于是

$$
\begin{gathered}
\frac{\ln\left(x+h\right)-\ln x}h\\
=\frac1x\,\frac{\ln\left(1+t\right)}t
\longrightarrow\frac1x.
\end{gathered}
$$ {numbered=false}

这里用的是 @ref(eq-calc-important-limits) 的第二、第三式。它们在第一篇已分别由指数增量和对数不等式得到，因此不必借助后面的中值定理或洛必达法则。

::: example {#exa-calc-log-product title="对数在乘积里还是在最外层"}
对 $x>0$，函数 $y=x\ln x$ 是两个函数的积，故

$$
y'=1\cdot\ln x+x\cdot\frac1x=\ln x+1.
$$ {numbered=false}

若改为 $y=\ln\left(x^2\right)$，则 $x^2$ 是对数的输入。在 $x>0$ 时可先写成 $2\ln x$，在 $x<0$ 时这个写法没有意义，原函数却仍有定义。怎样在两段上用同一种算法求导？
:::

## 复合函数的链式法则 {#sec-calc-chain}

### 两次变化怎样合成

设 $x$ 是时间，$u=g\left(x\right)$ 是温度，$y=f\left(u\right)$ 是温度为 $u$ 时的长度。在起点 $x_0$ 记温度为 $u_0$。时间变化 $\Delta x$ 后，温度改变 $\Delta u$，长度改变 $\Delta y$。若前两个增量都非零，便有

$$
\frac{\Delta y}{\Delta x}
=\frac{\Delta y}{\Delta u}\,\frac{\Delta u}{\Delta x}.
$$ {numbered=false}

右边第一个比值以厘米每摄氏度计，第二个以摄氏度每秒计，乘积正是厘米每秒。但若温度在两次读数时相同，$\Delta u=0$，右边的第一个比值没有意义。即使把测量间隔取得很短，也不能保证避开这种情况。

::: theorem {#thm-calc-chain-rule title="一元链式法则（chain rule）"}
设 $g$ 在 $x_0$ 处可导，$f$ 在 $u_0=g\left(x_0\right)$ 处可导。则复合函数 $H=f\circ g$ 在 $x_0$ 处可导，且

$$
H'\left(x_0\right)=f'\left(u_0\right)g'\left(x_0\right).
$$ {#eq-calc-chain-rule}
:::

::: proof
由 @ref(prop-calc-diff-cont)，$g$ 在 $x_0$ 处连续，故当 $x$ 充分接近 $x_0$ 时，$g\left(x\right)$ 落在 $f$ 有定义的邻域内。

先把外层的差商在缺少的那一点补上。对 $u\ne u_0$，令

$$
\varphi\left(u\right)
=\frac{f\left(u\right)-f\left(u_0\right)}{u-u_0},
$$ {numbered=false}

再令 $\varphi\left(u_0\right)=f'\left(u_0\right)$。由导数定义，$\varphi$ 在 $u_0$ 处连续。这个卡拉西奥多里（Carathéodory）辅助函数满足

$$
\begin{gathered}
f\left(u\right)-f\left(u_0\right)\\
=\varphi\left(u\right)\left(u-u_0\right).
\end{gathered}
$$ {#eq-calc-filled-quotient}

当 $u=u_0$ 时，两边都为零，等式仍成立。代入 $u=g\left(x\right)$，只除以非零的 $x-x_0$，得

$$
\begin{gathered}
\frac{H\left(x\right)-H\left(x_0\right)}{x-x_0}\\
=\varphi\left(g\left(x\right)\right)
\,\frac{g\left(x\right)-g\left(x_0\right)}{x-x_0}.
\end{gathered}
$$ {numbered=false}

由 @ref(prop-calc-continuity-rules)，第一因子趋于 $\varphi\left(u_0\right)=f'\left(u_0\right)$，即使 $g\left(x\right)$ 反复取到 $u_0$ 也一样。第二因子趋于 $g'\left(x_0\right)$，取乘积极限即得所证。
:::

用莱布尼茨记号，@ref(eq-calc-chain-rule) 写成

$$
\frac{\dif y}{\dif x}
=\frac{\dif y}{\dif u}\frac{\dif u}{\dif x}.
$$ {numbered=false}

计算时先在 $u=g\left(x\right)$ 处取外层导数，再乘以内层导数。这个写法也可以从微分理解。输入的微分 $\dif x$ 给出 $\dif u=g'\left(x\right)\dif x$，再把 $\dif u$ 作为外层的输入，得到 $\dif y=f'\left(u\right)\dif u$。即使 $\dif u=0$，两次线性运算仍然有意义。式中的 $\dif y/\dif u$ 表示外函数的导数，不能把这一步的两个零增量相除。

::: example {#exa-calc-chain-zeros title="内层反复取到同一个值"}
取 $g\left(0\right)=0$，在 $x\ne0$ 时取 $g\left(x\right)=x^2\sin\left(1/x\right)$。外函数为 $f\left(u\right)=\ln\left(1+u\right)$，在 $u=0$ 处导数为 $1$。当 $\left\lvert x\right\rvert<1$ 时，$1+g\left(x\right)>0$。

在原点，内层差商的绝对值不超过 $\left\lvert x\right\rvert$，故 $g'\left(0\right)=0$。沿 $x_n=1/\left(n\pi\right)$，内增量每次都为零。由 @ref(exa-calc-log-fill)，外层差商 $\ln\left(1+u\right)/u$ 在零处补成 $1$ 即连续。用这个补值后，复合差商是趋于 $1$ 的因子乘以趋于零的内层差商，故 $H'\left(0\right)=0$。
:::

::: example {#exa-calc-log-square title="两段定义域，一条公式"}
回到 @ref(exa-calc-log-product)。只要 $x\ne0$，就有 $u=x^2>0$。对 $\ln u$ 求导，再乘以 $2x$，得到

$$
\frac{\dif}{\dif x}\ln\left(x^2\right)
=\frac1{x^2}\cdot2x=\frac2x.
$$ {numbered=false}

在两段上都有 $\ln\left(x^2\right)=2\ln\left\lvert x\right\rvert$。因此对任意 $x\ne0$，$\ln\left\lvert x\right\rvert$ 的导数是 $1/x$。这也解释了积分表里对数为何带绝对值。
:::

::: exercise {#ex-calc-flat-composition title="外函数在折点不可导"}
取 $f\left(u\right)=\left\lvert u\right\rvert$，内函数分别取 $g\left(x\right)=x$ 和 $g\left(x\right)=x^2$。两次复合在零处都能用链式法则吗？分别求出结论。

**提示**　先检查外函数在内函数值处的导数是否存在。不能套用定理时，直接化简原式。
:::

::: solution {fold="closed"}
两次都有 $g\left(0\right)=0$，而 $f$ 在零处不可导，两次都不满足定理假设。第一次复合得到 $\left\lvert x\right\rvert$，左右导数不同。第二次复合得到 $\left\lvert x^2\right\rvert=x^2$，在零处导数为零。定理的条件不满足时，仅凭这一点无法判定复合函数是否可导。
:::

### 换底、实数次幂和双曲函数

设 $a>0$。从 $a^x=\mathrm e^{x\ln a}$ 出发，内函数 $x\ln a$ 的导数为 $\ln a$，于是

$$
\left(a^x\right)'=\mathrm e^{x\ln a}\ln a=a^x\ln a.
$$ {numbered=false}

$a=1$ 时右边为零，符合常数函数的情况。对数的底还须满足 $a\ne1$，因为换底要除以 $\ln a$。对 $x>0$，

$$
\left(\log_a x\right)'
=\frac1{\ln a}\left(\ln x\right)'=\frac1{x\ln a}.
$$ {numbered=false}

固定 $\alpha\in\RR$，在 $x>0$ 上用 $x^\alpha=\mathrm e^{\alpha\ln x}$ 定义实数次幂。由链式法则，

$$
\begin{aligned}
\left(x^\alpha\right)'
&=\mathrm e^{\alpha\ln x}\frac{\alpha}{x}\\
&=\alpha x^{\alpha-1}.
\end{aligned}
$$ {numbered=false}

这个证明没有涉及非正底数。正整数次幂已由乘积法则单独处理。若 $\alpha>0$，把函数延拓到 $0$ 并取值 $0$，右差商便是 $h^{\alpha-1}$。当 $\alpha>1$ 时它趋于零，当 $\alpha=1$ 时恒为 $1$，当 $0<\alpha<1$ 时趋于正无穷。最后一种情形没有有限右导数。这里用到，对任意 $\beta>0$ 和 $\varepsilon>0$，只要 $0<h<\varepsilon^{1/\beta}$，由对数与指数的严格递增性便有 $h^\beta<\varepsilon$。负次幂的极限再取倒数即可。

双曲正弦和双曲余弦分别定义为

$$
\begin{aligned}
\sinh x&=\frac{\mathrm e^x-\mathrm e^{-x}}2,\\
\cosh x&=\frac{\mathrm e^x+\mathrm e^{-x}}2.
\end{aligned}
$$ {numbered=false}

由于 $\left(\mathrm e^{-x}\right)'=-\mathrm e^{-x}$，求导把第一式的减号变成加号，把第二式的加号变成减号。故 $\left(\sinh x\right)'=\cosh x$，$\left(\cosh x\right)'=\sinh x$。

::: exercise {#ex-calc-layer-order title="同样三个运算，两种次序"}
比较 $y=\sin^2\left(3x\right)$ 与 $z=\sin\left(3x^2\right)$ 的导数，并求它们在 $x=0$ 处的值和导数。

**提示**　先标出最后一次运算是平方还是取正弦。
:::

::: solution {fold="closed"}
第一个函数依次作乘三、取正弦、平方。第二个依次作平方、乘三、取正弦。把每一层的导数乘起来，

$$
\begin{aligned}
y'&=2\sin\left(3x\right)\cos\left(3x\right)\cdot3,\\
z'&=\cos\left(3x^2\right)\cdot3\cdot2x.
\end{aligned}
$$ {numbered=false}

代入 $x=0$，两个函数值都为零。第一式中正弦为零，第二式中 $2x$ 为零，故两导数也都为零。只在原点核对结果无法分辨这两种次序。
:::

## 反函数的导数 {#sec-calc-inverse-derivative}

### 交换割线的横、纵增量

同一对数据，若以正方形的边长为输入、面积为输出，割线斜率是面积增量除以长度增量。若改以面积为输入，两个增量便交换位置。画在同一张坐标图上，这相当于把点关于直线 $y=x$ 对称。

![平方函数正半支与平方根图像关于对角线对称，在点二逗号四和四逗号二处的两条切线斜率互为倒数](../assets/figures/calc-inverse-slopes.svg) {#fig-calc-inverse-slopes caption="横纵轴等比例。平方函数在 P 处的切线每向右走半个单位升两个单位，平方根在 Q 处的切线每向右走两个单位升半个单位。"}

::: theorem {#thm-calc-inverse-derivative title="反函数求导法则"}
设 $f$ 在区间 $I$ 上连续且严格单调，在 $I$ 的内点 $a$ 处可导，且 $f'\left(a\right)\ne0$。令 $b=f\left(a\right)$。则反函数 $F=f^{-1}$ 在 $b$ 处可导，并且

$$
F'\left(b\right)=\frac1{f'\left(a\right)}.
$$ {#eq-calc-inverse-derivative}
:::

::: proof
严格单调保证值域内每个 $y$ 恰有一个原像。要用原函数在 $a$ 处的差商，先要证明 $y\to b$ 时原像 $x=F\left(y\right)$ 趋于 $a$。

给定 $\varepsilon>0$，取 $0<r<\varepsilon$ 使 $a-r,a+r$ 都在 $I$ 内。由于严格单调，$b$ 严格夹在两端的函数值之间。取

$$
\begin{aligned}
d_-&=\left\lvert f\left(a-r\right)-b\right\rvert,\\
d_+&=\left\lvert f\left(a+r\right)-b\right\rvert,\\
\delta&=\min\left\{d_-,d_+\right\}>0.
\end{aligned}
$$ {numbered=false}

只要 $\left\lvert y-b\right\rvert<\delta$，由 @ref(thm-calc-ivt) 就有唯一原像 $x$ 位于 $a-r$ 与 $a+r$ 之间。因此 $b$ 是值域的内点，且 $\left\lvert x-a\right\rvert<\varepsilon$。这也证明了反函数在 $b$ 处连续。

若再要求 $y\ne b$，则 $x\ne a$。由 $y=f\left(x\right)$ 可得

$$
\begin{aligned}
\frac{F\left(y\right)-F\left(b\right)}{y-b}
&=\frac{x-a}{f\left(x\right)-f\left(a\right)}\\
&\longrightarrow \frac1{f'\left(a\right)}.
\end{aligned}
$$ {numbered=false}

最后一步取了原函数差商的倒数，所用条件正是极限非零。
:::

若预先假定 $F$ 可导，对 $F\left(f\left(x\right)\right)=x$ 使用链式法则会得到 $F'\left(b\right)f'\left(a\right)=1$。这能确定导数的值，却没有证明 $F$ 可导。反过来，若 $f'\left(a\right)=0$，这个等式说明 $F$ 不可能在 $b$ 处有有限导数。

::: example {#exa-calc-square-branch title="反求边长时选哪一支"}
对 $f\left(x\right)=x^2$，取 $I=\left[0,+\infty\right)$。面积为 $4$ 时边长为 $2$。因 $f'\left(2\right)=4$，平方根在 $4$ 处的导数为 $1/4$，与 @ref(ex-calc-189) 的有理化结果一致。

若把区间换成 $\left(-\infty,0\right]$，输入 $4$ 对应原像 $-2$，反函数变为 $-\sqrt y$，导数为 $-1/4$。取倒数前必须先找到对应的原像。若在整个实线上讨论平方函数，则没有这样的反函数。
:::

::: exercise {#ex-calc-cubic-inverse title="严格递增够不够"}
函数 $f\left(x\right)=x^3$ 在全实线上严格递增。求反函数在 $8$ 处的导数，解释在零处为什么不能照算。

**提示**　先求原像。零处另用反函数的差商检验。
:::

::: solution {fold="closed"}
$8$ 的原像为 $2$，由 @ref(ex-calc-12)，$f'\left(2\right)=12$，反函数在 $8$ 处的导数为 $1/12$。零的原像为零，原导数为零。对 $h\ne0$，

$$
\frac{\sqrt[3]h}h
=\frac1{\left(\sqrt[3]h\right)^2}\to+\infty.
$$ {numbered=false}

故反函数虽在零处连续，却没有有限导数。
:::

### 三个反三角函数

周期函数要先限制在严格单调的一支上。用三角恒等式可以直接检验单调性，无须预先使用导数符号判别法。

**反正弦**　在 $\left[-\pi/2,\pi/2\right]$ 内，若 $u<v$，则

$$
\begin{gathered}
\sin v-\sin u\\
=2\cos\frac{u+v}2\sin\frac{v-u}2>0.
\end{gathered}
$$ {numbered=false}

平均角在开区间内，半差在 $\left(0,\pi/2\right]$ 内，故两因子都为正。由连续性和端点值，正弦的这一支把区间映满 $\left[-1,1\right]$。对 $-1<x<1$ 令 $u=\arcsin x$。因 $\cos u>0$，由反函数求导法则，

$$
\left(\arcsin x\right)'
=\frac1{\cos u}=\frac1{\sqrt{1-x^2}}.
$$ {numbered=false}

**反余弦**　$\cos u=\sin\left(\pi/2-u\right)$，故余弦在 $\left[0,\pi\right]$ 上严格递减，值域为 $\left[-1,1\right]$。由 $\arccos x=\pi/2-\arcsin x$，在 $-1<x<1$ 时，

$$
\left(\arccos x\right)'=-\frac1{\sqrt{1-x^2}}.
$$ {numbered=false}

**反正切**　在 $\left(-\pi/2,\pi/2\right)$ 内，若 $u<v$，则 $0<v-u<\pi$，所以

$$
\tan v-\tan u
=\frac{\sin\left(v-u\right)}{\cos u\cos v}>0.
$$ {numbered=false}

趋近左、右端点时，余弦从正侧趋于零，正弦分别趋于 $-1$、$1$，故正切的值域为全实线。令 $u=\arctan x$，有

$$
\left(\arctan x\right)'
=\frac1{1+\tan^2 u}=\frac1{1+x^2}.
$$ {numbered=false}

::: exercise {#ex-calc-asin-end title="表中为什么不含端点"}
直接考察 $\arcsin x$ 在 $1$ 处的左差商。它有有限极限吗？

**提示**　令 $x=\cos t$，使 $t$ 从正侧趋于零。用半角公式处理分母。
:::

::: solution {fold="closed"}
由余弦在 $\left[0,\pi\right]$ 上连续且严格递减，$x\to1^-$ 时 $t\to0^+$。事实上任给 $0<\eta<\pi$，只要 $x>\cos\eta$，便有 $t<\eta$。此时 $\arcsin x=\pi/2-t$，所以

$$
\begin{gathered}
\frac{\arcsin x-\pi/2}{x-1}
=\frac{t}{1-\cos t}\\
=\frac2t\left(\frac{t/2}{\sin\left(t/2\right)}\right)^2.
\end{gathered}
$$ {numbered=false}

括号内趋于 $1$，而 $2/t\to+\infty$。故左差商趋于正无穷，没有有限左导数。
:::

## 查表与组合计算 {#sec-calc-derivative-table}

表中 $C,\alpha$ 是实常数，底数 $a>0$。对数的底另要求 $a\ne1$。第三列给出公式适用的输入，实数次幂一行写的是对所有实指数都适用的范围。整数次幂在零和负数处的情形见 @ref(sec-calc-derivative-rules)。

::: table {#tab-calc-basic-derivs caption="基本初等函数求导公式"}
| 函数 | 导数 | 条件 |
| --- | --- | --- |
| $C$ | $0$ | $x\in\RR$ |
| $x^\alpha$ | $\alpha x^{\alpha-1}$ | $x>0$ |
| $\mathrm e^x$ | $\mathrm e^x$ | $x\in\RR$ |
| $a^x$ | $a^x\ln a$ | $x\in\RR$ |
| $\ln x$ | $1/x$ | $x>0$ |
| $\log_a x$ | $1/\left(x\ln a\right)$ | $x>0$ |
| $\sin x$ | $\cos x$ | $x\in\RR$ |
| $\cos x$ | $-\sin x$ | $x\in\RR$ |
| $\tan x$ | $\sec^2 x$ | $\small{\cos x\ne0}$ |
| $\arcsin x$ | $1/\sqrt{1-x^2}$ | $\left\lvert x\right\rvert<1$ |
| $\arccos x$ | $-1/\sqrt{1-x^2}$ | $\left\lvert x\right\rvert<1$ |
| $\arctan x$ | $1/\left(1+x^2\right)$ | $x\in\RR$ |
| $\sinh x$ | $\cosh x$ | $x\in\RR$ |
| $\cosh x$ | $\sinh x$ | $x\in\RR$ |
:::

::: example {#exa-calc-combined-rules title="先辨认最后一次运算"}
求 $y=\mathrm e^{-x}\ln\left(1+x^2\right)$ 的导数。对所有实数 $x$，对数的输入都为正。最后一次运算是相乘，所以先把两因子记为 $u,v$，再分别向内求导，

$$
\begin{aligned}
u'&=\mathrm e^{-x}\cdot\left(-1\right),\\
v'&=\frac1{1+x^2}\cdot2x.
\end{aligned}
$$ {numbered=false}

由乘积法则整理得

$$
\begin{gathered}
y'=u'v+uv'\\
=\mathrm e^{-x}\left(\frac{2x}{1+x^2}-\ln\left(1+x^2\right)\right).
\end{gathered}
$$ {numbered=false}

检查原点。由 $\ln\left(1+x^2\right)\sim x^2$，原函数在零处的差商等价于 $x$，趋于零，与代入上式所得的结果一致。
:::

上例中，$x$ 的改变既影响指数因子，也影响对数因子。每个因子内部用链式法则相乘，两个因子对乘积变化率的贡献再相加。一般情形见 @ref(thm-calc-multi-chain-rule, text="多元链式法则")。神经网络中的反向传播用相同的规则从输出逐层回算，参见 @ref(math-algebra::ex-la-99, text="《代数学》的链式法则与反向传播")。

可先做 @ref(ex-calc-11)、@ref(ex-calc-13) 至 @ref(ex-calc-15)，再做 @ref(ex-calc-195) 至 @ref(ex-calc-202)。配合 @ref(ch-lab-01-mathematical-analysis, text="导数与微分实验") 第 4–6 组核对增量、补值与反函数斜率。下一章把乘积法则反复使用，推导 @ref(eq-calc-leibniz-deriv, text="高阶导数的莱布尼茨公式")。
