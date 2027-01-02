---
id: ch-calc-multi
title: 多元函数的极限与连续性
---

# 多元函数的极限与连续性

把谷底定为原点，设地面在位置 $(x,y)$ 处的高度为

$$
z=q(x,y)=x^2+4y^2.
$$ {#eq-calc-valley}

从原点向东走一步，高度增加一。向北走同样远，高度却增加四。现在只知道测量位置离原点不到 $\delta$，不知道偏向何方。要使高度误差小于 $1$，$\delta$ 最大能取多少？

沿一条路的计算只能回答这条路上的问题。要给出可靠的误差保证，必须使同一个 $\delta$ 对所有允许的位置都有效。这也是从一元极限过渡到多元极限时最需要留意的地方。

## 从等值线到距离 {#sec-calc-diffn}

设 $D\subseteq\RR^n$。标量函数 $f\colon D\to\RR$ 给每个点赋一个实数，例如地面高度、温度或压力。以二元函数为例，它的图像在三维空间里，由所有 $(x,y,f(x,y))$ 组成。用水平面 $z=c$ 截图像，把交集投影到输入平面，就得到**等值集合**

$$
\{(x,y)\in D:f(x,y)=c\}.
$$ {numbered=false}

在平面中常称它为等值线，高度相同的点连成等高线。在三维输入空间中常见的是等值面。名称并不保证形状。对 @ref(eq-calc-valley)，$c>0$ 时得到半轴长为 $\sqrt c$ 和 $\sqrt c/2$ 的椭圆，$c=0$ 时只剩一个点，$c<0$ 时没有这样的点。

![高度为一和四的椭圆等高线以及高度小于一的区域中的最大同心圆盘](../assets/figures/calc-multi-levels.svg) {#fig-calc-multi-levels caption="两轴比例相同。虚线圆与内层椭圆在南北两端相切。圆内的点都满足高度限制，继续扩大圆盘就会把切点也包含进来。"}

在一般维数下，把 $\mathbf x=(x_1,\ldots,x_n)$ 视为列向量，行文中横排坐标。向量值映射 $\mathbf F\colon D\to\RR^m$ 的输出有 $m$ 个分量，例如平面上每一点的风速向量。取 $m=1$ 就包括了标量函数。输入和输出都用 @ref(math-algebra::def-la-vec-norm, text="欧氏范数") 度量大小，输入两点的距离为

$$
\|\mathbf x-\mathbf a\|
=\sqrt{\sum_{i=1}^n (x_i-a_i)^2}.
$$ {#eq-calc-multi-distance}

记以 $\mathbf a$ 为中心、半径为 $r>0$ 的**开球**为 $B(\mathbf a,r)$，其中的点满足 $\|\mathbf x-\mathbf a\|<r$。在平面中它就是开圆盘。若某个这样的球包含在 $D$ 中，则 $\mathbf a$ 是 $D$ 的内点。每一点都是内点的集合叫作开集。

::: example {#exa-calc-valley title="用坐标估计找出最大的允许半径"}
写 $r=\sqrt{x^2+y^2}$，把两项的系数都换成较大的那个，就有

$$
r^2\le x^2+4y^2\le 4r^2.
$$ {numbered=false}

只要 $r<1/2$，就有 $q(x,y)<1$。若 $\delta>1/2$，点 $(0,1/2)$ 落入开圆盘，高度恰为 $1$，不能满足严格不等式。故最大半径是 $1/2$。同理，给定任意 $\varepsilon>0$，要保证 $q<\varepsilon$，最大的允许半径为 $\delta=\sqrt{\varepsilon}/2$。
:::

::: exercise {#ex-calc-valley-box title="传感器分别报告两个坐标"}
若仪器只保证 $|x|<d$ 及 $|y|<d$，要使 $q(x,y)<1$，最大的 $d$ 是多少？

**提示**　这次允许的区域是开正方形。想一想哪几个角最危险。
:::

::: solution {fold="closed"}
由 $q(x,y)<5d^2$，取 $d=1/\sqrt5$ 就够了。若 $d$ 再大，点 $(1/\sqrt5,1/\sqrt5)$ 的两个坐标都符合要求，高度却等于 $1$。所以最大值为 $1/\sqrt5$。
:::

## 定义域决定可以怎样趋近 {#sec-calc-multi-domain}

对 @ref(def-calc-accumulation, text="聚点") 的定义，只需把一元距离换成欧氏距离。若每个 $B(\mathbf a,r)$ 中都有异于 $\mathbf a$ 的 $D$ 中的点，就称 $\mathbf a$ 为 $D$ 的**聚点**。它可以不属于 $D$。若 $\mathbf a\in D$ 且某个球内没有别的 $D$ 中的点，就称它为 $D$ 的**孤立点**。

::: definition {#def-calc-multi-limit title="多元函数的极限"}
设 $\mathbf a$ 是 $D$ 的聚点，$\mathbf F\colon D\to\RR^m$。若对每个 $\varepsilon>0$，都能找到 $\delta>0$，使所有满足

$$
\mathbf x\in D,\qquad
0<\|\mathbf x-\mathbf a\|<\delta
$$ {numbered=false}

的点都满足 $\|\mathbf F(\mathbf x)-\mathbf L\|<\varepsilon$，就称 $\mathbf F$ 在 $\mathbf a$ 处沿 $D$ 的极限是 $\mathbf L$，记为

$$
\lim_{\substack{\mathbf x\to\mathbf a\\\mathbf x\in D}}
\mathbf F(\mathbf x)=\mathbf L.
$$ {#eq-calc-multi-limit}
:::

标量输出的范数就是绝对值。点 $\mathbf a$ 本身不参加检验。若没有聚点条件，取一个足够小的球，里面就没有需要检验的点，任何候选值都能通过。

极限仍然唯一。若有两个不同极限，它们的距离为 $d>0$。对误差 $d/3$ 取两个允许半径中较小的一个。由聚点条件，可以在这个球内取到一个异于中心的定义域内的点。它的函数值到两个极限的距离都小于 $d/3$，由三角不等式得 $d<2d/3$，矛盾。

::: example {#exa-calc-multi-wedge title="在两个边界之间夹住比值"}
在 $D=\{(x,y):0<x<1,\ 0\le y\le x^2\}$ 上考察 $f(x,y)=y/x$。原点不在 $D$ 内，但 $(t,0)$ 随 $t\to0^+$ 趋向原点，所以原点是聚点。由

$$
0\le\frac yx\le x\le\sqrt{x^2+y^2}
$$ {numbered=false}

可取 $\delta=\varepsilon$，极限为零。若扩大到整个右半平面，沿 $y=x$ 比值为 $1$，沿 $y=0$ 比值为零。前一条路原来在 $D$ 外，扩大定义域才改变了结论。
:::

::: exercise {#ex-calc-multi-strip title="允许的宽度怎样影响极限"}
把上例中的上边界改为 $y=x^p$，其中 $p>0$。在哪些情形下 $y/x$ 在原点有有限极限？

**提示**　比较下边界和上边界，再看能否同时控制二者之间的点。
:::

::: solution {fold="closed"}
下边界上比值为零，若极限存在只能为零。上边界上比值为 $x^{p-1}$，在 $p=1$ 时恒为 $1$，在 $0<p<1$ 时趋于正无穷。这两种情形都排除有限极限。当 $p>1$ 时，比值介于零与 $x^{p-1}$ 之间，取 $\delta=\varepsilon^{1/(p-1)}$ 即可。故恰在 $p>1$ 时极限存在。
:::

## 点列、分量与路径 {#sec-calc-multi-seq}

点列 $\mathbf x_j\to\mathbf a$ 指的是实数列 $\|\mathbf x_j-\mathbf a\|\to0$。在有限维空间中，只要逐个检查坐标。事实上，对 $\mathbf v\in\RR^n$ 记 $M=\max_i|v_i|$。平方和至少包含一个 $M^2$，至多是 $nM^2$，所以

$$
M\le\|\mathbf v\|\le\sqrt n\,M.
$$ {#eq-calc-multi-box}

若距离趋于零，每个坐标差都趋于零。反之，给每个坐标分配误差 $\varepsilon/\sqrt n$，在有限多个起始下标中取最大者，就能使距离小于 $\varepsilon$。同理，输出有 $m$ 个分量（$1\le i\le m$）时，对各分量取误差 $\varepsilon/\sqrt m$，再取各自半径的最小值，得到

$$
\begin{aligned}
&\mathbf F(\mathbf x)\to\mathbf L\\
&\iff F_i(\mathbf x)\to L_i
\quad(\forall i).
\end{aligned}
$$ {#eq-calc-multi-components}

这里每个分量仍要让**全部输入坐标**同时变化。

::: theorem {#thm-calc-multi-seq title="多元极限的点列判据"}
在 @ref(def-calc-multi-limit) 的假设下，$\mathbf F$ 的极限为 $\mathbf L$，当且仅当每一列满足

$$
\mathbf x_j\in D\setminus\{\mathbf a\},
\qquad \mathbf x_j\to\mathbf a
$$ {numbered=false}

的点都满足 $\mathbf F(\mathbf x_j)\to\mathbf L$。
:::

::: proof
若极限为 $\mathbf L$，对给定误差取定义中的 $\delta$。点列从某一项起全部落在这个开球内，又都异于中心，故输出误差从此小于给定值。

反过来，若 $\mathbf L$ 不符合极限定义，就有一个固定的 $\varepsilon_0>0$，使每个 $\delta>0$ 都容许一个反例。依次取 $\delta=1/j$，在 $D$ 中选出 $\mathbf x_j$，满足

$$
\begin{aligned}
0&<\|\mathbf x_j-\mathbf a\|<1/j,\\
\|\mathbf F(\mathbf x_j)-\mathbf L\|&\ge\varepsilon_0.
\end{aligned}
$$ {numbered=false}

这样得到的点列趋于 $\mathbf a$，而函数值不趋于 $\mathbf L$，与假设矛盾。这和 @ref(thm-calc-heine-bridge) 的证明一样，选点时不要求这些点连成曲线。
:::

于是，一元的有限极限运算法则可以沿用。对任取的合格点列应用实数列的四则运算，再用判据返回函数极限即可。对商还要求分母极限非零。事实上，若分母趋于 $b\ne0$，在充分小的去心邻域内它与 $b$ 相差小于 $|b|/2$，绝对值便大于 $|b|/2$。

若一条路径 $\boldsymbol\gamma(t)$ 在 $t\to0^+$ 时趋于 $\mathbf a$，且充分小的正 $t$ 都满足 $\boldsymbol\gamma(t)\in D\setminus\{\mathbf a\}$，则多元极限存在时，沿这条路的极限必相同。给定输出误差，先从多元极限取半径，再让路径进入这个球即可。由此只须找到两条给出不同极限的路径，就能否定极限的存在。

::: example {#ex-calc-multi-limit title="分子多一个因子，结论就变了"}
在原点以外，考虑

$$
\begin{aligned}
f(x,y)&=\frac{xy}{x^2+y^2},\\
g(x,y)&=\frac{x^2y}{x^2+y^2}.
\end{aligned}
$$ {numbered=false}

沿 $y=kx$，有 $f(x,kx)=k/(1+k^2)$。取 $k=0$ 和 $k=1$ 分别得到 $0$ 和 $1/2$，所以 $f$ 在原点没有极限。

对 $g$，先观察分子里的 $x^2$ 不大于分母，于是

$$
\begin{aligned}
|g(x,y)|&=\frac{x^2}{x^2+y^2}|y|\\
&\le |y|\le\sqrt{x^2+y^2}.
\end{aligned}
$$ {numbered=false}

这个估计同时管住所有点，故 $g$ 的极限为零。也可以利用 $2|xy|\le x^2+y^2$ 得到 $|f|\le1/2$，再由 $g=xf$ 得 $|g|\le |x|/2$。一个有界但振荡的因子，乘上趋零的量以后仍可得到确定的极限。
:::

::: exercise {#ex-calc-multi-sparse title="定义域中只有一串点"}
设 $D$ 由 $P_j=(1/j,1/j^2)$ 组成，$j=1,2,\ldots$。若 $f(P_j)=(-1)^j$，它在原点有极限吗？为什么沿过原点的直线检查不出问题？

**提示**　比较奇偶下标，并计算连接 $P_j$ 与原点的斜率。
:::

::: solution {fold="closed"}
偶数和奇数下标分别给出趋向原点的两列点，函数值分别为 $1$ 和 $-1$，故极限不存在。每个 $P_j$ 对应的斜率为 $1/j$，互不相同，竖直线也不含这些点。每条过原点的直线至多碰到一个定义域内的点，原点根本不是相应交集的聚点。
:::

## 所有直线都给出零，还差什么 {#sec-calc-multi-radial}

::: example {#exa-calc-parabolic-path title="从分母的两项找出抛物线"}
在 $(x,y)\ne(0,0)$ 时令

$$
H(x,y)=\frac{x^2y}{x^4+y^2}.
$$ {#eq-calc-parabolic-path}

沿 $x=0$ 或 $y=0$，函数为零。对每个固定的 $k\ne0$，沿 $y=kx$ 有

$$
H(x,kx)=\frac{kx}{x^2+k^2}\to0.
$$ {numbered=false}

为什么直线上的值都趋于零？当 $k\ne0$ 固定时，分母中的 $k^2x^2$ 远大于 $x^4$。若要让这两项一样大，就要取 $y^2=x^4$。更一般地，把 $y$ 取成 $cx^2$，有

$$
H(x,cx^2)=\frac{c}{1+c^2}
\quad(x\ne0).
$$ {numbered=false}

取 $c=1$ 就得到 $1/2$，与沿横轴的结果不同。原来沿直线计算时的估计 $|H(x,kx)|\le |x|/|k|$ 只在固定非零斜率时有用。沿 $y=x^2$ 走时，连接当前位置与原点的斜率正是 $k=x$，此时上界恒为 $1$。
:::

![第一象限中抛物线上的三个点与原点相连，越靠近原点所需的斜率越小](../assets/figures/calc-parabolic-path.svg) {#fig-calc-parabolic-path caption="三个标记点的横坐标依次为 1、1/2 和 1/4。沿任一条虚线继续向原点走，函数值趋于零。沿实线依次经过这些点，函数值始终为 1/2。"}

::: exercise {#ex-calc-multi-cluster title="哪些值能沿点列取得"}
求 @ref(eq-calc-parabolic-path) 沿趋向原点的去心点列所能得到的全部极限值。

**提示**　先用平方非负给出范围，再让 $c$ 在 $[-1,1]$ 内变化。
:::

::: solution {fold="closed"}
由 $(x^2-|y|)^2\ge0$ 得 $2|x^2y|\le x^4+y^2$，故每个极限值都在 $[-1/2,1/2]$ 中。连续函数 $c/(1+c^2)$ 在 $-1,1$ 处分别取两个端值。介值定理保证区间内每个值都对应某个 $c$。沿 $(1/j,c/j^2)$ 取点即可得到该值。
:::

### 把所有方向放在同一个估计里

设实函数 $f$ 在原点的某个去心圆盘 $0<\sqrt{x^2+y^2}<R$ 内有定义。写 $x=r\cos\theta$，$y=r\sin\theta$。固定 $\theta$ 对应一条射线。若要检验整个圆盘，就要允许角度随 $r$ 变化。

::: theorem {#thm-calc-radial-limit title="圆周上的误差判据"}
对 $0<r<R$，记圆周上的点为 $P_r(\theta)=(r\cos\theta,r\sin\theta)$。定义

$$
\begin{aligned}
E_r(\theta)&=|f(P_r(\theta))-L|,\\
M(r)&=\sup_{0\le\theta<2\pi} E_r(\theta).
\end{aligned}
$$ {#eq-calc-radial-error}

若误差无界，约定 $M(r)=+\infty$。则 $f$ 在原点的极限为 $L$，当且仅当 $r\to0^+$ 时 $M(r)\to0$。
:::

::: proof
设极限为 $L$。给定 $\varepsilon>0$，按误差 $\varepsilon/2$ 取半径 $\delta\le R$。当 $0<r<\delta$ 时，圆周上所有误差都小于 $\varepsilon/2$，故上确界不超过 $\varepsilon/2$，仍严格小于 $\varepsilon$。这里没有假设上确界能取到。

反之，给定 $\varepsilon>0$，取 $\delta\le R$ 使 $0<r<\delta$ 时 $M(r)<\varepsilon$。每个距原点为 $r$ 的点都对应某个角度，它的误差不超过 $M(r)$。这就是极限定义。
:::

计算中不一定要找出确切的上确界。只要找到与角度无关且趋于零的上界即可。若定义域只占圆盘的一部分，就只对落在定义域内的点作估计，没有允许点的半径无需检验。在更高维空间中把圆周换成球面，道理相同[@rudin-pma]。

::: example {#exa-calc-radial-errors title="同一圆周上最坏的误差"}
用零作候选极限。对 @ref(ex-calc-multi-limit) 中的 $g$，有

$$
g(r\cos\theta,r\sin\theta)
=r\cos^2\theta\sin\theta.
$$ {numbered=false}

于是 $M(r)\le r$。对 @ref(eq-calc-parabolic-path) 中的 $H$，由 @ref(ex-calc-multi-cluster) 得 $M(r)\le1/2$。每个半径为 $r>0$ 的圆都与 $y=x^2$ 相交。事实上，$x^2+x^4$ 在 $[0,r]$ 上从零连续增加到 $r^2+r^4$，中途必取值 $r^2$。交点上 $H=1/2$，所以 $M(r)=1/2$。

对任意固定角度，$H$ 的误差都趋于零，但要让一整圈的误差都小于 $1/4$，半径再小也做不到。这正是 @ref(ch-calc-series-functions, text="逐点收敛与一致收敛") 在角度变量上的区别。
:::

::: exercise {#ex-calc-multi-oscillation title="分母中的距离趋于零"}
当 $(x,y)\to(0,0)$ 时，求下式的极限，并给出对应于误差 $\varepsilon$ 的半径。

$$
\frac{xy}{\sqrt{x^2+y^2}}
\sin\frac1{x^2+y^2}.
$$ {numbered=false}

**提示**　无需判定正弦因子有没有极限。
:::

::: solution {fold="closed"}
记 $r=\sqrt{x^2+y^2}>0$。正弦因子的绝对值不超过 $1$，而 $2|xy|\le r^2$。整个式子的绝对值不超过 $r/2$，故极限为零，可取 $\delta=2\varepsilon$。
:::

## 连续性与复合映射 {#sec-calc-multi-continuity}

::: definition {#def-calc-multi-continuity title="相对于定义域的连续性"}
设 $\mathbf a\in D$。若对每个 $\varepsilon>0$，存在 $\delta>0$，使每个满足 $\|\mathbf x-\mathbf a\|<\delta$ 的 $\mathbf x\in D$ 都有

$$
\|\mathbf F(\mathbf x)-\mathbf F(\mathbf a)\|
<\varepsilon,
$$ {numbered=false}

就称 $\mathbf F$ 在 $\mathbf a$ 处连续。若它在 $D$ 的每一点都连续，就称它在 $D$ 上连续。
:::

在属于 $D$ 的聚点，连续等价于极限存在且等于该点的函数值。在孤立点，只要把球取得足够小，唯一需要检查的就是中心，误差为零。与 @ref(def-calc-continuity, text="一元情形") 一样，连续性并不要求函数在边界外也有定义。

::: proposition {#prop-calc-multi-composition title="连续性的点列判据与复合"}
$\mathbf F$ 在 $\mathbf a$ 处连续，当且仅当每一列趋于 $\mathbf a$ 的 $D$ 中的点都满足 $\mathbf F(\mathbf x_j)\to\mathbf F(\mathbf a)$。若 $\mathbf F$ 在 $\mathbf a$ 处连续，$\mathbf G\colon E\to\RR^p$ 在 $\mathbf F(\mathbf a)$ 处连续，且 $\mathbf F(D)\subseteq E$，则 $\mathbf G\circ\mathbf F$ 在 $\mathbf a$ 处连续。
:::

::: proof
从连续性出发，给定误差后按定义取半径，点列最终进入球内，函数值便满足误差要求。若不连续，则有 $\varepsilon_0>0$，可在每个 $B(\mathbf a,1/j)$ 内选一个 $D$ 中的点，使函数值与 $\mathbf F(\mathbf a)$ 的距离至少为 $\varepsilon_0$。这样就违反了点列条件。

现在任取 $\mathbf x_j\to\mathbf a$，其中 $\mathbf x_j\in D$。先用 $\mathbf F$ 连续得到 $\mathbf F(\mathbf x_j)\to\mathbf F(\mathbf a)$。这些像点都在 $E$ 中，即使有些恰等于 $\mathbf F(\mathbf a)$，也能用 $\mathbf G$ 的连续性得到

$$
\mathbf G(\mathbf F(\mathbf x_j))
\to\mathbf G(\mathbf F(\mathbf a)).
$$ {numbered=false}

再用点列判据即得复合映射连续。
:::

坐标函数连续，因为单个坐标的误差不超过距离。由点列判据及数列运算法则，多项式处处连续，有理函数在分母不为零处连续。由 @ref(eq-calc-multi-box)，向量值映射连续当且仅当每个输出分量连续。这些结论把许多计算归结为一元连续函数的运算和复合。

::: example {#exa-calc-multi-cap title="半球面边缘的连续性"}
单位上半球的高度是 $z=\sqrt{1-x^2-y^2}$，定义域为闭圆盘 $x^2+y^2\le1$。内层多项式在圆盘上取非负值，外层平方根函数在 $[0,+\infty)$ 上连续，包括端点零。因此高度在整个闭圆盘上连续。

在边缘点 $\mathbf a=(1,0)$ 还能直接给出半径。圆盘内 $|x|\le1$，且

$$
\begin{aligned}
0\le z^2&=(1-x)(1+x)-y^2\\
&\le 2|1-x|\le 2\|\mathbf x-\mathbf a\|.
\end{aligned}
$$ {numbered=false}

因为边缘高度为零，取 $\delta=\varepsilon^2/2$ 即可。若误把开球中的每个点都代入根号，就会在圆盘外遇到没有意义的式子。
:::

::: exercise {#ex-calc-multi-extension title="能否在原点补上一个向量"}
在原点以外，考虑映射

$$
\mathbf F(x,y)=
\left(\frac{x^2y}{x^2+y^2},\frac{xy}{x^2+y^2}\right).
$$ {numbered=false}

能否在原点补一个向量使映射连续？若把第二分量再乘以 $y$ 呢？

**提示**　分别考察输出分量。第二问试直接估计整个向量的长度。
:::

::: solution {fold="closed"}
原第二分量沿横轴与直线 $y=x$ 有不同极限，故无论怎样补值都不能连续。修改后映射等于标量 $xy/(x^2+y^2)$ 乘以向量 $(x,y)$。标量绝对值不超过 $1/2$，故输出长度不超过输入长度的一半。只有补上零向量才能使它连续。
:::

做 @ref(ex-calc-61) 和 @ref(ex-calc-387) 至 @ref(ex-calc-394)。用 @ref(ch-lab-05-multivariable, text="多元微分实验") 检查等高线上的误差、固定斜率取样的局限与圆周上的最大误差。

对 @ref(eq-calc-parabolic-path) 中的函数，若补上 $H(0,0)=0$，沿每条过原点的直线看，函数都在原点连续，放回平面却不连续。下一步将沿坐标轴取差商，定义 @ref(def-calc-partial-derivative, text="偏导数")。同样需要追问，沿几个方向得到的信息，能否保证对任意小增量都有效的 @ref(def-calc-total-diff, text="线性近似")？梯度、雅可比矩阵和海森矩阵的作用可对照 @ref(tab-calc-grad-jac-hess) 阅读[@deisenroth-mml]。
