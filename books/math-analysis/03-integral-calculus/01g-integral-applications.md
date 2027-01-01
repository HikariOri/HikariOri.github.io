---
id: ch-calc-integral-applications
title: 定积分的几何与物理应用
---

# 定积分的几何与物理应用

直线 $y=x$ 和抛物线 $y=x^2$ 围成一块平面区域。把它绕 $y$ 轴转一周，想象用一把刀水平切开这个立体。切面中间有一个孔。若沿着离转轴一定距离的圆柱面去切，展开后却是一条矩形带。两种切法会给出相同的体积吗？

![直线和抛物线在单位正方形左下角和右上角相交。区域内画出横坐标为四分之三的竖线段与纵坐标为四分之一的横线段](../assets/figures/calc-strips.svg) {#fig-calc-strips caption="竖线段的长度是上、下边界的纵坐标之差。横线段的两个端点到纵轴的距离给出了旋转后圆环的内、外半径。"}

先在纸上求这块区域的面积。这样可以把选取分割方向和计算每一小块的贡献分开来考察。

## 从截线长度到平面面积 {#sec-calc-strip-area}

### 小块的近似误差怎样累积

设 $a<b$。在 $[a,b]$ 上作划分 $a=x_0<\cdots<x_n=b$，记第 $i$ 段的宽度为 $\Delta x_i$，划分的细度为 $\delta=\max_i\Delta x_i$。在第 $i$ 段内选一点 $\xi_i$，用 $q(\xi_i)\Delta x_i$ 估计这一小块的量，记误差为 $e_i$。若对每段都有

$$
|e_i|\le \eta(\delta)\Delta x_i,\qquad
\eta(\delta)\to0
$$ {numbered=false}

时，全部误差的绝对值不超过 $\eta(\delta)(b-a)$，因而趋于零。只要 $q$ 黎曼可积，由 @ref(eq-calc-tagged-sum, text="带标记的黎曼和") 就得到总量 $\int_a^b q(x)\dif x$。这给出了**微元法**的一种依据。小块数目也在增加，单说每一块的误差趋于零还不够。

### 同一块区域的两个积分

::: proposition {#prop-calc-strip-area title="两条曲线之间的面积"}
设 $f,g$ 在 $[a,b]$ 上连续。由两条函数图像与端点处的竖线所限定的区域，面积为

$$
A=\int_a^b |f(x)-g(x)|\dif x.
$$ {#eq-calc-strip-area}
:::

::: proof
先考虑非负连续函数 $h$ 的图像与横轴之间的面积。每段上分别用最小值与最大值作矩形的高，得到内接与外接矩形。它们的面积和正是 @ref(def-calc-darboux, text="达布下和与上和")。由连续函数的可积性，两者随细度趋零而趋于同一个值 $\int_a^b h$，这就确定了面积。

一般情形下，令 $u=\max(f,g)$，$v=\min(f,g)$。两者都连续。取常数 $c$ 低于 $v$ 的最小值，以 $y=c$ 为共同底线。用上方大区域的面积减去下方小区域的面积，得

$$
\begin{aligned}
A&=\int_a^b (u-c)\dif x\\
&\quad-\int_a^b (v-c)\dif x\\
&=\int_a^b (u-v)\dif x.
\end{aligned}
$$ {numbered=false}

因为 $u-v=|f-g|$，命题得证。
:::

::: example {#exa-calc-strip-both title="先竖切，再横切"}
章首两条曲线交于 $x=0,1$。在其间 $x^2\le x$，竖切得

$$
A=\int_0^1(x-x^2)\dif x=\frac16.
$$ {numbered=false}

横切时固定 $0\le y\le1$。由 $x^2\le y\le x$ 及 $x\ge0$，得到 $y\le x\le\sqrt y$，所以

$$
\begin{aligned}
A&=\int_0^1(\sqrt y-y)\dif y\\
&=\frac23-\frac12=\frac16.
\end{aligned}
$$ {numbered=false}

在图中，$x=3/4$ 时竖线段长 $3/16$，$y=1/4$ 时横线段从 $1/4$ 延伸到 $1/2$。两种小条的长度并不相同，但它们铺满同一块区域。
:::

::: exercise {#ex-calc-strip-cross title="有向面积为零时，几何面积是多少"}
求 $y=x^3$ 与 $y=x$ 围成的全部有限区域的面积。直接算 $\int_{-1}^1(x-x^3)\dif x$ 得到什么？

**提示**　解出全部交点后，分别检查相邻交点之间哪个函数较大。
:::

::: solution {fold="closed"}
由 $x(x-1)(x+1)=0$ 得三个交点的横坐标 $-1,0,1$。在 $(0,1)$ 上直线在上，在 $(-1,0)$ 上立方曲线在上。两块面积相等，故总面积为 $2[x^2/2-x^4/4]_0^1=1/2$。直接积分得到零，算出的是两块面积的代数差。
:::

## 旋转体的体积 {#sec-calc-revolve-volume}

### 垂直于转轴切开

把一根长为 $r$、一端落在轴上且垂直于轴的线段转一周，扫过一个面积为 $\pi r^2$ 的圆盘。若线段的两端都不在转轴上，就要先检查它是否跨过了轴。

::: proposition {#prop-calc-washer title="圆盘法与圆环法"}
设立体沿 $x$ 轴从 $a$ 延伸到 $b$，每个垂直于轴的截面都是以轴上点为中心、内外半径分别为 $r(x),R(x)$ 的圆环。若两半径连续且 $0\le r\le R$，则

$$
V=\pi\int_a^b (R^2-r^2)\dif x.
$$ {#eq-calc-washer}
:::

::: proof
先令 $r=0$。在每段上取 $R$ 的最小值与最大值为半径，以段长为高作内外两个圆柱。这两组圆柱的总体积恰为 $\pi R^2$ 的下和与上和。令细度趋于零，得到外半径所围的实心体积 $\pi\int_a^b R^2\dif x$。再扣掉以 $r$ 为半径的实心体积，就得到圆环法公式。
:::

若旋转的是 $y=f(x)$ 与横轴之间的区域，半径为 $|f(x)|$，故 $V=\pi\int_a^b f(x)^2\dif x$。若旋转的是两条曲线之间的区域，在每个 $x$ 处要考察**整条线段**到轴的距离范围。外半径取两端距离中较大者。两端在轴的同侧时，内半径取较小者。若线段与轴相交，内半径就是零。

![左图线段从一到三，右图线段从负一到三。旋转后前者形成有孔的圆环，后者扫满圆盘](../assets/figures/calc-washers.svg) {#fig-calc-washers caption="沿转轴看截面。线段从 1 到 3 时，半径取遍 1 到 3。从负 1 到 3 时，半径取遍 0 到 3，轴下的一段只会重复扫过内侧的小圆盘。"}

::: example {#exa-calc-washer-cross title="穿过转轴的竖线段"}
把 $0\le x\le2$、$-1\le y\le x$ 的区域绕 $x$ 轴旋转。每条竖线段都接触或穿过轴，所以 $r=0$，$R=\max(1,x)$。两端点到轴的距离在 $x=1$ 处相等，故

$$
\begin{aligned}
V&=\pi\int_0^1 1\dif x+\pi\int_1^2 x^2\dif x\\
&=\pi(1+7/3)=10\pi/3.
\end{aligned}
$$ {numbered=false}

两条边界没有相交，仍须分段。这里改变的是决定外半径的端点。
:::

### 平行于转轴取条

现在绕 $y$ 轴转。一条竖线段上所有的点到轴的距离相同。它扫过圆柱的侧面，邻近的竖线段合在一起才形成有厚度的壳层。

::: proposition {#prop-calc-shell title="圆柱壳法"}
设 $0\le a<b$，$u,v$ 在 $[a,b]$ 上连续且 $u\ge v$，记 $h=u-v$。将 $v(x)\le y\le u(x)$ 的区域绕 $y$ 轴旋转一周，所得体积为

$$
V=2\pi\int_a^b xh(x)\dif x.
$$ {#eq-calc-shell}
:::

::: proof
先设底边在横轴上。在半径从 $s$ 到 $t$ 的一层里，设高度的最小值为 $m$、最大值为 $M$。用高度固定的两个圆柱壳夹住这一层，它们的体积分别为 $mB$ 与 $MB$，其中底面圆环的面积为

$$
\begin{aligned}
B&=\pi(t^2-s^2)\\
&=2\pi\frac{s+t}{2}(t-s).
\end{aligned}
$$ {numbered=false}

以中点 $\xi=(s+t)/2$ 处的高度计算，$h(\xi)B$ 也在两界之间。取所有宽度不超过 $\delta$ 的小段上高度振幅的上确界，记为 $\omega_h(\delta)$。由 @ref(thm-calc-heine-cantor, text="闭区间上连续函数的一致连续性")，当 $\delta\to0$ 时它趋于零。全部壳层的误差之和至多为

$$
\omega_h(\delta)\,\pi(b^2-a^2),
$$ {numbered=false}

因为各层的底面圆环恰好拼成一个大圆环。于是中点和的极限就是体积，得到所述积分。

一般情形下，取 $c<\min v$，分别对高度 $u-c$ 与 $v-c$ 应用上述结论。由于 $x\ge0$，每个半径只对应一个横坐标，两个立体相减恰好留下所求区域的旋转体，高度相减就是 $h$。
:::

特别地，$y=f(x)$ 与横轴之间的区域可取 $u=\max(f,0)$、$v=\min(f,0)$。于是 $h=|f|$，在 $a\ge0$ 时，绕纵轴旋转所得体积为

$$
V=2\pi\int_a^b x|f(x)|\dif x.
$$ {numbered=false}

::: example {#exa-calc-shell-both title="同一个旋转体的两种算法"}
把章首的区域绕 $y$ 轴旋转。按 @ref(fig-calc-strips) 的竖线段取壳，半径为 $x$，高度为 $x-x^2$，故

$$
\begin{aligned}
V&=2\pi\int_0^1 x(x-x^2)\dif x\\
&=2\pi(1/3-1/4)=\pi/6.
\end{aligned}
$$ {numbered=false}

改用横线段作圆环。此时沿 $y$ 轴积分，外半径为 $\sqrt y$，内半径为 $y$，所以

$$
V=\pi\int_0^1(y-y^2)\dif y=\frac\pi6.
$$ {numbered=false}

圆环的面积用两个圆面积相减。若把两半径之差先平方，就把圆环误当成半径等于环宽的圆盘。
:::

::: exercise {#ex-calc-shell-double title="半径相同就能把高度相加吗"}
把矩形 $-1\le x\le1$、$0\le y\le2$ 绕 $y$ 轴旋转。为什么将 $2\pi|x|$ 乘以高度再从 $-1$ 积到 $1$ 会多算？

**提示**　比较 $x=r$ 与 $x=-r$ 处的两条竖线段扫过的位置。
:::

::: solution {fold="closed"}
对 $0<r\le1$，两条竖线段都扫过半径为 $r$、高度从 $0$ 到 $2$ 的同一个柱面。只算右半边就得到整个圆柱，体积为 $2\pi\int_0^1 2r\dif r=2\pi$。两边相加得到 $4\pi$。若两边的高度范围不同，应在每个半径处取两个纵坐标区间的并集，再用并集的总长度作壳高。
:::

## 从折线到曲线，从圆台到曲面 {#sec-calc-arc-surface}

### 折线长度为什么有极限

把曲线上相邻的两个分点用弦连接。插入一个新点后，原来的一条弦变成两条，由三角不等式，长度不会减少。这提示我们用所有内接折线长度的上确界定义弧长。

::: definition {#def-calc-arc title="图像的弧长"}
对 $[a,b]$ 上的连续函数 $f$，记划分 $P$ 的第 $i$ 段上函数值的增量为 $\Delta y_i=f(x_i)-f(x_{i-1})$。令

$$
\begin{aligned}
\ell_i&=\sqrt{(\Delta x_i)^2+(\Delta y_i)^2},\\
L(P)&=\sum_{i=1}^n\ell_i.
\end{aligned}
$$ {numbered=false}

若所有 $L(P)$ 有共同的有限上界，称图像可求长，其弧长为 $L=\sup_P L(P)$。
:::

::: theorem {#thm-calc-arc title="函数图像的弧长公式"}
若 $f$ 在 $[a,b]$ 上有连续导数，端点处取单侧导数，则其图像可求长，且

$$
L=\int_a^b\sqrt{1+f'(x)^2}\dif x.
$$ {#eq-calc-arc}
:::

::: proof
在每段上用 @ref(thm-calc-mvt, text="拉格朗日中值定理")，有内点 $\xi_i$ 使 $\Delta y_i=f'(\xi_i)\Delta x_i$。所以

$$
\ell_i=\sqrt{1+f'(\xi_i)^2}\,\Delta x_i.
$$ {numbered=false}

这一步把每条弦的准确长度写成了一个黎曼和的单项。由于根号下的函数连续，细度趋零时，折线长度趋于所给积分，记这个积分为 $I$。

还要说明没有哪条较粗的折线会长于 $I$。任取固定划分 $P$，把它的每段再等分成 $m$ 段。新折线长度至少为 $L(P)$，令 $m\to\infty$ 得 $L(P)\le I$。这给出了共同上界。反过来，任取细度趋零的一列划分，其长度都不超过上确界，故极限 $I$ 也不超过上确界。两边合起来即得结论。
:::

弧长微元常写作 $\dif s=\sqrt{1+f'(x)^2}\dif x$，这里按 $x$ 增大的方向累积长度。根号内的 $1$ 对应水平位移，$f'(x)^2$ 来自竖直位移。若只有有限个折角，在各段分别满足定理条件时，可在折角处分段求长后相加。

::: example {#exa-calc-arc-log title="斜率的平方恰好凑成完全平方"}
求 $y=-\ln\cos x$ 在 $[0,\pi/3]$ 上的弧长。因为 $y'=\tan x$，根式等于 $|\sec x|$。在所给区间余弦为正，故

$$
\begin{aligned}
L&=\int_0^{\pi/3}\sec x\dif x\\
&=[\ln(\sec x+\tan x)]_0^{\pi/3}\\
&=\ln(2+\sqrt3).
\end{aligned}
$$ {numbered=false}

第二步可由求导检验，$\sec x+\tan x$ 的导数恰好是它自身乘以 $\sec x$。
:::

::: exercise {#ex-calc-arc-turn title="折角会使端点距离漏掉多少"}
求 $y=|x|$ 在 $[-1,1]$ 上的弧长，并与只连接两端点得到的长度比较。若某一段横跨原点，为什么不能对该段直接使用中值定理？

**提示**　把原点加入划分。
:::

::: solution {fold="closed"}
两边斜率分别为 $-1$ 和 $1$，每段长 $\sqrt2$，总长 $2\sqrt2$。端点间距离为 $2$，少算了 $2\sqrt2-2$。原点处不可导，跨过它的区间不满足中值定理的假设。例如连接两个端点的弦斜率为零，图像上没有导数为零的点。
:::

### 圆台的母线有多长

将一条斜线段绕横轴旋转，若两端都在轴的同侧，就得到一个圆台的侧面。两端的半径为 $r_0,r_1$，母线长 $\ell$。把圆台补成大圆锥，再减去小圆锥。设 $r_1>r_0$，由相似三角形，两个圆锥的母线长分别为 $r_1\ell/(r_1-r_0)$ 与 $r_0\ell/(r_1-r_0)$。圆锥侧面展开成扇形，面积是底圆周长乘母线长的一半。相减得

$$
\begin{aligned}
S_{\text{台}}
&=\pi\ell\,\frac{r_1^2-r_0^2}{r_1-r_0}\\
&=\pi(r_0+r_1)\ell.
\end{aligned}
$$ {#eq-calc-frustum}

半径次序相反时交换两端即可。两半径相等时，公式正好给出圆柱侧面积。若其中一个为零，公式也适用于圆锥。

![上图展示两端半径与斜边构成的直角梯形，下图为该斜边绕水平轴旋转所得的圆台，两端圆周与母线分别标示](../assets/figures/calc-frustum.svg) {#fig-calc-frustum caption="圆台侧面积等于两端圆周长的平均值乘母线长。母线是上图的斜边，通常比两截面之间的水平距离长。"}

::: theorem {#thm-calc-surface title="绕横轴旋转的侧面积"}
设 $f$ 在 $[a,b]$ 上有连续导数。将图像 $y=f(x)$ 绕 $x$ 轴旋转一周。用半径曲线 $r(x)=|f(x)|$ 的内接折线旋转所得的圆台侧面积之和，在细度趋零时的极限定义这一旋转面的侧面积。此极限存在，且

$$
\begin{aligned}
&S=2\pi\int_a^b |f(x)|\,q(x)\dif x,\\
&q(x)=\sqrt{1+f'(x)^2}.
\end{aligned}
$$ {#eq-calc-surface}

这里不计两端的底面。
:::

::: proof
记每段两端半径的平均值为 $\bar r_i$，半径曲线的弦长为 $d_i$。由 @ref(eq-calc-frustum)，圆台侧面积之和为 $\sum_i 2\pi\bar r_i d_i$。先把 $d_i$ 暂换成原图像的弦长 $\ell_i$。

由弧长定理的证明，$\ell_i=q(\xi_i)\Delta x_i$，其中 $q$ 是弧长公式中的因子。设 $M=\max |f'|$，$K=\sqrt{1+M^2}$。由中值定理和取绝对值不增加两数的距离，

$$
|\bar r_i-r(\xi_i)|\le M\delta.
$$ {numbered=false}

所以用 $r(\xi_i)$ 代替 $\bar r_i$ 所造成的总误差不超过 $2\pi M\delta K(b-a)$。替换后恰是 $2\pi rq$ 的黎曼和，极限就是所给积分。

最后核对 $d_i$ 与 $\ell_i$。若两端的函数值同号或有一个为零，两条弦等长。若两端异号，段内必有零点，故两端半径都不超过 $M\delta$。又有 $d_i\le\ell_i\le K\Delta x_i$，于是

$$
2\pi\bar r_i|\ell_i-d_i|
\le 2\pi M\delta K\Delta x_i.
$$ {numbered=false}

即使把所有异号的小段加在一起，误差也至多为 $2\pi M\delta K(b-a)$，仍趋于零。因此半径曲线在过轴处可能出现的折角不改变极限。
:::

这个证明只用了绕固定轴旋转的折线。一般曲面的面积还需要说明怎样选取逼近它的小面片，不能直接把任意细小三角形的面积和当作曲面面积。

::: exercise {#ex-calc-frustum-check title="用一个圆台检验公式"}
将 $y=2x-1$ 在 $[1,3]$ 上的图像绕横轴旋转。分别用圆台公式和积分公式求侧面积。若错用 $\dif x$ 代替 $\dif s$，所得结果是正确值的几分之几？

**提示**　先算两端半径和端点之间的距离。
:::

::: solution {fold="closed"}
两端半径为 $1,5$，母线长 $\sqrt{2^2+4^2}=2\sqrt5$，故侧面积为 $12\sqrt5\pi$。积分法得到 $2\pi\sqrt5\int_1^3(2x-1)\dif x=12\sqrt5\pi$。错用水平宽度得到 $12\pi$，只是正确值的 $1/\sqrt5$。
:::

## 变力做功与平均值 {#sec-calc-integral-work}

物体沿直线从 $a$ 向右运动到 $b$。设力在正方向上的分量只由位置决定，记为连续函数 $F(x)$。在短位移 $\Delta x_i$ 上，若力保持为 $F(\xi_i)$，做功就是 $F(\xi_i)\Delta x_i$。以这种分段恒力近似连续变力，所得功的极限为

$$
W=\int_a^b F(x)\dif x.
$$ {#eq-calc-work}

取样方式不影响结果，因为同一小段上任意两个力值相差不超过该段的振幅，两次取样所得总功之差至多是最大振幅乘总路程。由一致连续性，这个界随细度趋零而趋于零。力用牛顿、位移用米时，功的单位是牛顿米，即焦耳。

向左运动时，位移为负，积分限也要按运动顺序书写。若途中折返，就逐段相加。对只依赖位置的同一个力，沿原路返回时它做的功恰好变号。摩擦力若随运动方向改变，就要为不同方向分别写出力的分量。

::: example {#exa-calc-work-mean title="保持总功不变的恒力"}
物体从 $0$ 走到 $3$ 米，力的分量为 $F(x)=6-2x$ 牛顿，其中 $x$ 是用米量出的坐标。该力做功 $[6x-x^2]_0^3=9$ 焦耳。要让一个恒力在相同位移上做同样多的功，它的大小应为 $9/3=3$ 牛顿。

一般地，满足 $\bar F(b-a)=W$ 的常数正是 @ref(eq-calc-integral-mean, text="区间平均值")，

$$
\bar F=\frac1{b-a}\int_a^b F(x)\dif x.
$$ {#eq-calc-work-mean}

这里按位移求平均。若物体在某段移动得很慢，该段在按时间求平均时会有更大的权重。
:::

::: exercise {#ex-calc-work-return title="往返时两个力分别做多少功"}
一个滑块从 $0$ 米沿直线运动到 $2$ 米，再原路返回。一个力的分量为 $F(x)=3x$ 牛顿。另有大小恒为 $1$ 牛顿、方向总与运动方向相反的摩擦力。分别求这两个力在往返全程做的功。

**提示**　列出返程的积分限和摩擦力的正负号。
:::

::: solution {fold="closed"}
第一个力去程做功 $\int_0^2 3x\dif x=6$ 焦耳，返程为 $-6$ 焦耳，合计零。摩擦力在去程的分量为 $-1$，返程为 $1$，故总功是 $\int_0^2(-1)\dif x+\int_2^0 1\dif x=-4$ 焦耳。
:::

## 从密度到概率和矩 {#sec-calc-integral-density}

区间平均值把等长的两段看得同样重要。若在一条线上随机落下一点，各段被选中的机会可能不同。设随机位置 $X$ 有 @ref(math-probability::def-prob-pmf-pdf, text="概率密度") $p$。本节只考虑密度在有限区间上分段连续、在区间外为零的情形。密度非负，总积分为 $1$，且

$$
\mathbb P(a\le X\le b)=\int_a^b p(x)\dif x.
$$ {#eq-calc-density}

单点的概率为零，改变端点的开闭不影响结果。若 $p$ 在 $x$ 处连续，则由积分平均值的极限，

$$
\lim_{h\downarrow0}\frac{\mathbb P(x<X\le x+h)}h=p(x).
$$ {numbered=false}

所以密度描述的是单位长度上的概率。它可以大于 $1$，换用不同的长度单位时，密度的数值也会改变。

### 为什么平均位置要乘上密度

设所有可能的位置都在 $[a,b]$ 内。把相邻小段的公共端点只分给其中一段。把每个小段中的位置用该段的一个代表点 $\xi_i$ 代替，记该段的概率为 $p_i$。这样得到的平均位置是 $\sum_i \xi_i p_i$。同一段上位置的改变量不超过细度 $\delta$，所以加权后总误差不超过 $\delta\sum_i p_i=\delta$。另一方面，

$$
\begin{aligned}
&\left|\sum_i \xi_i p_i-\int_a^b xp(x)\dif x\right|\\
&\quad\le\sum_i\int_{x_{i-1}}^{x_i}|x-\xi_i|p(x)\dif x\\
&\quad\le\delta.
\end{aligned}
$$ {numbered=false}

因此平均位置是 $\int_a^b xp(x)\dif x$。把位置 $x$ 换成连续函数 $\varphi(x)$，用一致连续性把 $\delta$ 换成各段上 $\varphi$ 的最大振幅，同理得到

$$
\mathbb E[\varphi(X)]
=\int_a^b\varphi(x)p(x)\dif x.
$$ {#eq-calc-density-mean}

取 $\varphi(x)=x,x^2$ 分别得到一阶矩 $\mu=\mathbb E[X]$ 和二阶矩 $\mathbb E[X^2]$。用平方偏差的平均衡量分散程度。将 $(x-\mu)^2$ 展开，利用总概率为 $1$，得

$$
\begin{aligned}
\operatorname{Var}(X)
&=\mathbb E[(X-\mu)^2]\\
&=\mathbb E[X^2]-2\mu^2+\mu^2\\
&=\mathbb E[X^2]-\mu^2.
\end{aligned}
$$ {#eq-calc-density-var}

更一般的 @ref(math-probability::def-prob-expectation, text="数学期望") 与 @ref(math-probability::def-prob-variance, text="方差") 的存在条件见《概率论》。

::: example {#exa-calc-density-mean title="密度高于一的部分"}
设 $p(x)=2x$ 于 $[0,1]$，其余处为零。因 $\int_0^1 2x\dif x=1$，它是概率密度。虽然在右半段内部 $p(x)>1$，落在右半段的概率却是 $[x^2]_{1/2}^1=3/4$。又有

$$
\begin{aligned}
\mathbb E[X]&=\int_0^1 2x^2\dif x=2/3,\\
\mathbb E[X^2]&=\int_0^1 2x^3\dif x=1/2.
\end{aligned}
$$ {numbered=false}

方差为 $1/2-4/9=1/18$。密度偏向右侧，平均位置也在区间中点的右侧。
:::

::: exercise {#ex-calc-density-scale title="从米改用厘米"}
上例中 $X$ 以米计。若改用厘米，令 $Y=100X$。求 $Y$ 的密度，并比较两种单位下落在前半段的概率。

**提示**　对 $0\le y\le100$ 先计算 $\mathbb P(Y\le y)$，再对 $y$ 求导。
:::

::: solution {fold="closed"}
所求概率为 $\mathbb P(X\le y/100)=(y/100)^2$。在 $(0,100)$ 上求导得 $p_Y(y)=y/5000$，区间外取零，端点值可任取非负有限数。落在前半段的概率为 $\int_0^{50} y/5000\dif y=1/4$，与 $\mathbb P(X\le1/2)=1/4$ 一致。长度单位改变了密度的数值，未改变同一段的概率。
:::

## 列式时怎样检查微元 {#sec-calc-apps-check}

下表统一沿 $x$ 方向分割，把右栏乘以 $\dif x$ 再从 $a$ 积到 $b$。壳层一行假定 $x\ge0$，高度为 $h$。弧长和侧面积两行用 $q=\sqrt{1+f'(x)^2}$。平均值一行要求 $a<b$。

::: table {#tab-calc-int-apps caption="一元定积分的几何、物理与概率应用"}
| 所求量 | 单位宽度的贡献 |
| --- | --- |
| 两图之间的面积 | $\lvert f-g\rvert$ |
| 圆盘体积 | $\pi f^2$ |
| 圆环体积 | $\pi(R^2-r^2)$ |
| 圆柱壳体积 | $2\pi xh$ |
| 图像弧长 | $q$ |
| 旋转侧面积 | $2\pi\lvert f\rvert q$ |
| 区间平均值 | $f/(b-a)$ |
| 变力做功 | $F$ |
| 区间概率 | $p$ |
:::

列式后可以先看单位。算体积时，右栏必须有面积的量纲。算侧面积时，右栏必须有长度的量纲。这能查出漏乘半径的错误，却查不出同一壳层算了两次。还要在图上挑一个具体的半径，核对该处究竟扫过了哪些点。

先做 @ref(ex-calc-45) 至 @ref(ex-calc-50)，再做 @ref(ex-calc-323) 至 @ref(ex-calc-330)。在 @ref(ch-lab-03-integrals, text="一元积分实验") 第 25–27 组中，比较两种分割、圆台近似和概率加权。接下来可以从 @ref(sec-calc-series, text="无穷级数") 的部分和入手，研究不断添加新项时一列有限和能否趋于确定的值。
