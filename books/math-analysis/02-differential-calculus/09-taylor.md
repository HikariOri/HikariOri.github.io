---
id: ch-calc-taylor
title: 有限阶泰勒公式
---

# 有限阶泰勒公式

不用开方键，怎样把 $\sqrt{4.4}$ 估计到误差小于 $0.001$？

取 $f(x)=\sqrt{x}$。在 $4$ 处，函数值是 $2$，导数是 $1/4$。沿切线向右走 $0.4$，读到的高度是 $2.1$。由 @ref(eq-calc-tangent-defect, text="上一章的切线余项")，

$$
\begin{aligned}
\sqrt{4.4}&=2.1+\frac{f''(\xi)}{2}(0.4)^2,\\
f''(u)&=-\frac{1}{4u^{3/2}},
\end{aligned}
$$ {numbered=false}

其中 $4<\xi<4.4$。切线估计偏大，误差的绝对值不超过 $0.4^2/64=0.0025$。这个上界还达不到要求。事实上，由平方差公式，

$$
2.1-\sqrt{4.4}=\frac{0.01}{2.1+\sqrt{4.4}}
>\frac{0.01}{4.2}.
$$ {numbered=false}

若把未知的 $f''(\xi)$ 换成已知的 $f''(4)$，就能从切线高度中扣去 $0.0025$。这样得到的 $2.0975$ 离真值还有多远？要回答这个问题，得先弄清楚多项式的系数怎样选，再估计多项式没有写出的部分。

## 从切线到泰勒多项式 {#sec-calc-taylor-polynomial}

### 在展开中心逐阶比较导数

把横坐标写成 $x=a+h$。在 $a$ 处，常数项决定高度，一次项的系数决定斜率。加上 $c_2h^2$ 时，原有的高度和斜率都不变，二阶导数却增加了 $2c_2$。因此要让二阶导数也相等，应取 $c_2=f''(a)/2$。

一般地，设 $n$ 是非负整数，要找次数不超过 $n$ 的多项式

$$
P(x)=\sum_{k=0}^n c_k(x-a)^k,
$$ {numbered=false}

使 $P^{(j)}(a)=f^{(j)}(a)$ 对 $0\leq j\leq n$ 都成立。这里把函数本身记作它的零阶导数。将 $(x-a)^k$ 求 $j$ 次导数再令 $x=a$，只有 $k=j$ 的一项能留下来：

- 若 $k<j$，求导时这一项已经变成零。
- 若 $k>j$，仍含有正次幂 $(x-a)^{k-j}$。
- 若 $k=j$，留下的常数为 $j!$，包括 $0!=1$。

于是 $P^{(j)}(a)=j!c_j$。每个系数都被唯一确定，反过来这样选取就能满足全部条件。

::: definition {#def-calc-taylor-poly title="泰勒多项式与余项（Taylor polynomial and remainder）"}
设 $f$ 在 $a$ 处有直到 $n$ 阶的导数。称

$$
\begin{aligned}
P_n(x;a)&=\sum_{k=0}^n c_k(x-a)^k,\\
c_k&=\frac{f^{(k)}(a)}{k!}
\end{aligned}
$$ {#eq-calc-taylor-poly}

为 $f$ 在**展开中心** $a$ 的 **$n$ 阶泰勒多项式**。差 $R_n(x;a)=f(x)-P_n(x;a)$ 称为**余项**。中心固定时简记为 $P_n(x)$ 和 $R_n(x)$。取 $a=0$ 时也称为**麦克劳林多项式**。
:::

阶数记录用到了几阶导数。若最高几个系数为零，多项式的次数可以比阶数低。$P_0$ 是常数近似，$P_1$ 的图像是切线，$P_2$ 又与原函数有相同的二阶导数。因此在满足 @ref(eq-calc-curvature, text="曲率公式") 的条件时，两条图线在中心的曲率也相等。

::: example {#exa-calc-taylor-root title="同一个平方根的两种近似"}
仍取 $a=4$。由 $f''(4)=-1/32$，得

$$
\begin{aligned}
P_1(4+h)&=2+\frac h4,\\
P_2(4+h)&=2+\frac h4-\frac{h^2}{64}.
\end{aligned}
$$ {numbered=false}

取 $h=0.4$，得到章首的两个数。为了看清二次项的作用，把函数和多项式都减去切线高度。令 $u=\sqrt{4+h}$，则 $h=(u-2)(u+2)$，所以

$$
\begin{aligned}
R_1(4+h)&=u-2-\frac{u^2-4}{4}\\
&=-\frac{(u-2)^2}{4}\\
&=-\frac{h^2}{4(u+2)^2}.
\end{aligned}
$$ {numbered=false}

当 $h\to0$ 时，最后一式中 $h^2$ 的系数趋于 $-1/64$。取 $h>0$ 时 $u>2$，故 $R_1$ 比 $-h^2/64$ 大，二次近似偏低。取 $-4<h<0$ 时，大小关系反过来。
:::

![扣除切线高度后，平方根曲线与二次修正都在横轴下方，前者在中心左边较低，右边较高](../assets/figures/calc-taylor-root.svg) {#fig-calc-taylor-root caption="横轴为位移 h，纵轴把扣除切线后的高度放大 64 倍。绿色曲线到横轴的竖直距离对应一次近似的误差，两条曲线之间的竖直距离对应二次近似的误差。"}

::: exercise {#ex-calc-taylor-same title="同一个多项式能有两个阶数吗"}
求 $\sin x$ 在零处的三阶和四阶麦克劳林多项式。若改在 $a=\pi/2$ 处展开，哪两个相邻阶数给出同一个二次多项式？

**提示**　先写出中心处从零阶到四阶的导数值，再看哪一项消失。
:::

::: solution {fold="closed"}
在零处依次为 $0,1,0,-1,0$，所以 $P_3(x)=P_4(x)=x-x^3/6$。在 $\pi/2$ 处依次为 $1,0,-1,0,1$，故令 $h=x-\pi/2$ 有 $P_2(x)=P_3(x)=1-h^2/2$。多项式相同，能否用更高阶的导数来估计误差，还取决于函数在中心与目标点之间的性质。
:::

## 拉格朗日余项与误差保证 {#sec-calc-taylor-lagrange}

### 把未知的误差写成一个导数值

知道中心处的导数，足以写出多项式，却不能单凭这些数控制一个给定距离外的误差。例如在 $P_n(x)$ 后加上 $A(x-a)^{n+1}$，无论 $A$ 多大，中心处直到 $n$ 阶的导数都不变。下面的定理把中心与目标点之间的信息用在余项上。

::: theorem {#thm-calc-taylor title="泰勒定理（Taylor’s theorem）"}
设 $n\geq0$ 为整数，$f$ 在闭区间 $I$ 上有直到 $n$ 阶的连续导数，在区间内部有 $n+1$ 阶导数。端点处的导数取相应的单侧导数。对 $a,x\in I$，记 $h=x-a$，省略固定中心 $a$，有

$$
\begin{aligned}
f(x)&=P_n(x)+R_n(x)\\
&=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}h^k\\
&\quad+R_n(x).
\end{aligned}
$$ {#eq-calc-taylor}

当 $x=a$ 时，$R_n(a)=0$。当 $x\ne a$ 时，存在严格介于 $a$ 与 $x$ 之间的 $\xi$，使

$$
R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}h^{n+1}.
$$ {#eq-calc-lagrange-rem}

这称为**拉格朗日余项**。
:::

::: proof
在中心处由常数项便得结论。以下固定 $x\ne a$，令

$$
M=\frac{f(x)-P_n(x;a)}{(x-a)^{n+1}}.
$$ {numbered=false}

要求的是这个数与某处的高阶导数之间的关系。保持目标点 $x$ 不动，让展开中心 $t$ 从 $a$ 移到 $x$。在起点，我们选取的 $M$ 刚好补足误差。在终点，多项式的常数项已给出精确值，而修正量也变成零。因此取

$$
\begin{aligned}
S(t)&=\sum_{k=0}^n\frac{f^{(k)}(t)}{k!}(x-t)^k,\\
\varphi(t)&=f(x)-S(t)\\
&\quad-M(x-t)^{n+1}.
\end{aligned}
$$ {#eq-calc-taylor-moving}

由构造，$\varphi(a)=\varphi(x)=0$。它在以这两点为端点的闭区间上连续，在内部可导。

求 $S'$ 时，中心的移动同时改变系数和幂。对第 $k$ 项求导，系数的导数给出

$$
A_k(t)=\frac{f^{(k+1)}(t)}{k!}(x-t)^k.
$$ {numbered=false}

当 $k\geq1$ 时，幂的导数另给出

$$
-\frac{f^{(k)}(t)}{(k-1)!}(x-t)^{k-1}
=-A_{k-1}(t).
$$ {numbered=false}

因此第零项贡献 $A_0$，第一项贡献 $A_1-A_0$，如此相加只剩 $A_n$。若 $n=0$，也直接有 $S'=A_0$。于是

$$
\begin{aligned}
\varphi'(t)&=B(t)(x-t)^n,\\
B(t)&=(n+1)M-\frac{f^{(n+1)}(t)}{n!}.
\end{aligned}
$$ {numbered=false}

由 @ref(thm-calc-rolle, text="罗尔定理")，有内点 $\xi$ 使 $\varphi'(\xi)=0$。因 $x-\xi\ne0$，必有 $B(\xi)=0$。解得 $M=f^{(n+1)}(\xi)/(n+1)!$，代回 $M$ 的定义即可。即使 $x<a$，两端的函数值仍相同，整个论证照样成立。
:::

取 $n=0$ 就是 @ref(thm-calc-mvt, text="拉格朗日中值定理")，取 $n=1$ 得到上一章的切线余项。每换一次 $x$、中心或阶数，都要重新理解“存在一个 $\xi$”。不同展开式中的中间点一般不能合并。

::: exercise {#ex-calc-taylor-xi title="两次展开会选到同一点吗"}
在 $[0,1]$ 上对 $f(t)=t^3$ 从 $a=0$ 估计 $f(1)$。分别取 $n=0,1$，求出两个公式中所有可能的 $\xi$。

**提示**　两次所得多项式都是零，余项都是 $1$。
:::

::: solution {fold="closed"}
零阶时 $1=f'(\xi_0)=3\xi_0^2$，在开区间内只有 $\xi_0=1/\sqrt3$。一阶时 $1=f''(\xi_1)/2=3\xi_1$，故 $\xi_1=1/3$。两个值不同。虽然在这里可以反求中间点，一般只需估计相应导数的取值范围。
:::

### 从存在性得到可计算的界

若已知 $a$ 与 $x$ 之间每个内点 $t$ 都满足 $|f^{(n+1)}(t)|\leq M_{n+1}$，则

$$
|R_n(x)|\leq
\frac{M_{n+1}}{(n+1)!}|h|^{n+1}.
$$ {#eq-calc-taylor-bound}

即便不知道中间点在哪里，仍可保证精度。若还知道导数的符号，就用 @ref(eq-calc-lagrange-rem) 中带符号的幂判断近似值偏大还是偏小。特别地，负的位移在奇次幂下仍为负。

::: example {#exa-calc-taylor-root-bound title="给章首的估计作保证"}
平方根的三阶导数为 $3/(8t^{5/2})$，在 $[4,4.4]$ 上为正且不超过 $3/256$。因此

$$
\begin{aligned}
0<R_2(4.4;4)
&\leq\frac{3}{256}\frac{0.4^3}{6}\\
&=0.000125.
\end{aligned}
$$ {numbered=false}

这就得到 $2.0975<\sqrt{4.4}\leq2.097625$，满足章首要求。若改算 $\sqrt{3.6}$，不能沿用右边区间的导数上界。此时三阶导数在 $[3.6,4]$ 的左端最大。
:::

::: example {#exa-calc-taylor-sin title="多算一个零系数"}
用 $x-x^3/6$ 近似 $\sin x$，希望对整个区间 $|x|\leq1/2$ 保证误差小于 $0.001$。直接用三阶公式和 $|\sin t|\leq1$，得到上界

$$
\frac{(1/2)^4}{4!}=\frac1{384}.
$$ {numbered=false}

它大于要求的误差限，只说明这个估计不够精细。由 @ref(ex-calc-taylor-same)，同一个三次式也是四阶麦克劳林多项式。五阶导数为 $\cos t$，于是

$$
\left|\sin x-x+\frac{x^3}{6}\right|
\leq\frac{|x|^5}{120}
\leq\frac1{3840}.
$$ {numbered=false}

多项式的计算量没变，保证精度所用的导数提高了一阶。
:::

下图还列出一次式 $x$ 的结果。它也是二阶麦克劳林多项式。三条线段从上到下分别用 $j=3,4,5$ 阶导数的绝对值不超过 $1$。解 $|x|^j/j!\leq 10^{-3}$，就得到各自的半径 $(10^{-3}j!)^{1/j}$。

![正弦的线性与三次近似在零点两侧的误差保证范围，三次式的两个保证范围套在一起](../assets/figures/calc-taylor-window.svg) {#fig-calc-taylor-window caption="把允许的绝对误差定为千分之一。每条线段表示用相应导数上界证明误差不超过限额的区间。线段之外只表示这条估计不再提供保证。"}

::: exercise {#ex-calc-taylor-distance title="从误差限反求允许的步长"}
对 $\cos x$ 用 $1-x^2/2$ 作近似。只用四阶导数的绝对值不超过 $1$，能保证误差不超过 $10^{-4}$ 的对称区间有多大？在该区间上近似值偏向哪一侧？

**提示**　把该式看成三阶多项式，再考察中间点处余弦的符号。
:::

::: solution {fold="closed"}
三阶系数为零，余项为 $(\cos\xi)x^4/24$，中心处另取零。因此 $|x|\leq(24\cdot10^{-4})^{1/4}$ 都有保证。这个半径小于 $1$，故 $\cos\xi>0$。除中心外，余项为正，近似值偏低。这里求出的是由给定界推出的半径，未断言它是实际可用的最大半径。
:::

## 佩亚诺余项与局部信息 {#sec-calc-taylor-peano}

计算极限时，常常只想知道某个差除以 $h^n$ 后是否趋于零。例如要算

$$
\lim_{h\to0}\frac{f(a+h)-P_{n-1}(a+h)}{h^n},
$$ {numbered=false}

只要能把分子写成 $c_nh^n+o(h^n)$，就能读出答案 $c_n$。若沿用 $n$ 阶拉格朗日余项来控制剩下的部分，还得查找 $n+1$ 阶导数。其实中心处的 $n$ 阶导数已经够用。

::: theorem {#thm-calc-taylor-peano title="带佩亚诺余项的泰勒公式（Peano form）"}
设 $n$ 为正整数，$f$ 在 $a$ 的某个开邻域内有直到 $n-1$ 阶的导数，且 $f^{(n-1)}$ 在 $a$ 处可导。固定中心 $a$，令 $x\to a$，$h=x-a$。则

$$
f(x)=P_n(x)+o(h^n).
$$ {#eq-calc-taylor-peano}

也就是说，$R_n(a+h;a)/h^n\to0$。
:::

::: proof
记 $g=f-P_n$。由系数的选取，$g^{(j)}(a)=0$ 对 $0\leq j\leq n$ 均成立。先从最高一阶导数的定义出发：

$$
\lim_{u\to0}\frac{g^{(n-1)}(a+u)}{u}
=g^{(n)}(a)=0.
$$ {numbered=false}

若 $n=1$，这已经是结论。对 $n\geq2$，任给 $\varepsilon>0$，可取 $\delta>0$，使 $|u|<\delta$ 时有

$$
|g^{(n-1)}(a+u)|\leq\varepsilon |u|.
$$ {numbered=false}

把估计传给低一阶导数。设已知对所有 $|u|<\delta$，有 $|g^{(j)}(a+u)|\leq\varepsilon |u|^{n-j}$，其中 $1\leq j\leq n-1$。对 $0<|h|<\delta$，由中值定理及 $g^{(j-1)}(a)=0$，存在介于 $0$ 和 $h$ 之间的 $u$，使

$$
\begin{aligned}
|g^{(j-1)}(a+h)|
&=|h|\,|g^{(j)}(a+u)|\\
&\leq\varepsilon |h|^{n-j+1}.
\end{aligned}
$$ {numbered=false}

在 $h=0$ 时该估计也成立。每一步使用同一个 $\delta$，因为中间点没有走出原来的邻域。依次取 $j=n-1,\ldots,1$，最后得到 $|g(a+h)|\leq\varepsilon|h|^n$。这正是所需的小量估计。
:::

上一章的 @ref(exa-calc-newton-fractional, text="分数幂反例") 给出了两种余项的区别。对 $f(x)=x+|x|^{5/2}$，$P_2(x;0)=x$。误差除以 $x^2$ 得 $\sqrt{|x|}\to0$，但绝对误差除以 $|x|^3$ 却趋于正无穷。知道 $o(x^2)$ 并不能把它估计成 $O(|x|^3)$。反过来，若有后一个界，除以 $x^2$ 后就有常数倍的 $|x|$ 作上界。

### 从展开式能反推什么

::: proposition {#prop-calc-taylor-unique title="规定误差阶后的唯一性"}
若次数都不超过 $n$ 的多项式 $P(h),Q(h)$ 与 $f(a+h)$ 的差都是 $o(h^n)$，则 $P=Q$。
:::

::: proof
相减得 $P(h)-Q(h)=o(h^n)$。若差不恒为零，记其中最低非零项为 $c_mh^m$。除以 $h^m$ 后，左边趋于 $c_m\ne0$。右边等于趋于零的量乘以 $h^{n-m}$，因 $m\leq n$ 而仍趋于零，矛盾。
:::

因此，对已知满足 @ref(thm-calc-taylor-peano) 条件的函数，用代换、乘法或恒等式凑出的多项式，只要余项符合要求，就是泰勒多项式。这并不意味着从一个小量估计可以逐项求导。

::: example {#exa-calc-peano-converse title="有二阶精度的展开，二阶导数却不存在"}
令 $f(0)=0$，在 $x\ne0$ 时令 $f(x)=x^3\sin(1/x)$。由 $|f(x)|\leq|x|^3$，有 $f(x)=o(x^2)$，且 $f'(0)=0$。对非零的 $x$ 求导，再写出在零处检验二阶导数的差商：

$$
\begin{aligned}
&\frac{f'(x)-f'(0)}{x}\\
&\quad=3x\sin(1/x)-\cos(1/x).
\end{aligned}
$$ {numbered=false}

沿 $x=1/(2k\pi)$ 取值为 $-1$，沿 $x=1/((2k+1)\pi)$ 取值为 $1$，其中 $k$ 为正整数。两列自变量都趋近零点，却得到不同的差商极限。这里逼近多项式确实唯一，但二阶导数不存在。
:::

::: exercise {#ex-calc-taylor-big-o title="把小量条件放宽会怎样"}
若把唯一性命题里的 $o(h^n)$ 改成 $O(|h|^n)$，哪些系数仍能确定？举例说明不能再多确定一项。

**提示**　检查证明中 $m=n$ 的一步。
:::

::: solution {fold="closed"}
若 $m<n$，差除以 $h^m$ 后的绝对值不超过常数倍的 $|h|^{n-m}$，仍趋于零。因此低于 $n$ 次的各项系数都相同。若 $m=n$，只知道商有界。对零函数取 $P(h)=0$、$Q(h)=h^n$ 就给出不同的最高次系数，两者都满足放宽后的条件。
:::

## 抵消、代换与近似计算 {#sec-calc-taylor-use}

### 先看分母，再决定保留到哪一阶

若分母与 $h^m$ 的比趋于非零常数，分子的误差除以 $h^m$ 后仍应趋于零。遇到加减时，先找哪些项会抵消。遇到乘积时，外面已有的因子可以降低里面所需的阶数。

::: example {#exa-calc-taylor-cancel title="相同的一次项相消以后"}
求 $\displaystyle\lim_{x\to0}\frac{\tan x-\sin x}{x^3}$。若把两项都换成等价无穷小 $x$，就丢掉了决定答案的差。由正弦、余弦在零处的导数，有

$$
\begin{aligned}
\sin x&=x-\frac{x^3}{6}+o(x^3),\\
\cos x&=1-\frac{x^2}{2}+o(x^2).
\end{aligned}
$$ {numbered=false}

为求倒数，令 $v=1-\cos x$。在零附近有

$$
\frac1{1-v}=1+v+\frac{v^2}{1-v}.
$$ {numbered=false}

因 $v=O(x^2)$，末项为 $O(x^4)$，故 $1/\cos x=1+x^2/2+o(x^2)$。与正弦展开相乘，三次项系数为 $1/2-1/6=1/3$。只保留三阶及以下的项，得

$$
\begin{aligned}
\tan x&=x+\frac{x^3}{3}+o(x^3).
\end{aligned}
$$ {numbered=false}

因此

$$
\begin{aligned}
&\tan x-\sin x\\
&\quad=\frac{x^3}{2}+o(x^3).
\end{aligned}
$$ {numbered=false}

其中 $x\cdot o(x^2)=o(x^3)$，正弦的三阶余项乘以有界的倒数仍为 $o(x^3)$。所求极限为 $1/2$。若一开始就写成 $\tan x(1-\cos x)$，则只需 $\tan x\sim x$ 和 $1-\cos x\sim x^2/2$，与 @ref(sec-calc-equivalent-list, text="第一篇的等价替换") 一致。
:::

::: example {#exa-calc-taylor-compose title="内层从二次项开始"}
求 $\ln(1+\sin^2 x)$ 到四阶的展开式。从上例的正弦展开得

$$
u=\sin^2 x=x^2-\frac{x^4}{3}+o(x^4).
$$ {numbered=false}

因为 $u/x^2\to1$，故 $u^2/x^4\to1$。外层只需展开到 $u$ 的二次项。写 $r(u)=o(u^2)$，对充分小的非零 $x$，

$$
\frac{r(u)}{x^4}=\frac{r(u)}{u^2}\frac{u^2}{x^4}
\longrightarrow0.
$$ {numbered=false}

代入对数展开便得

$$
\begin{aligned}
\ln(1+u)&=u-\tfrac12u^2+o(u^2)\\
&=x^2-\tfrac56 x^4+o(x^4).
\end{aligned}
$$ {numbered=false}

四次项有两个来源。若在第一步只写 $\sin x\sim x$，就会漏掉 $-x^4/3$。
:::

::: exercise {#ex-calc-taylor-product title="两个因子各需要几阶"}
求 $\sin x\ln(1+x)$ 在零处的三阶展开。为什么只需把两个因子各展开到二阶？

**提示**　两个因子的常数项都为零。
:::

::: solution {fold="closed"}
由 $\sin x=x+o(x^2)$ 和 $\ln(1+x)=x-x^2/2+o(x^2)$，相乘得 $x^2-x^3/2+o(x^3)$。每个余项都乘上一个 $O(x)$ 的因子，所以误差是 $o(x^3)$。若其中一个常数项非零，另一个因子的三次项就可能留下来。
:::

### 固定阶数和固定目标点

::: example {#exa-calc-taylor-geometric title="同一条恒等式中的两种极限"}
对 $x\ne1$，有限等比和给出

$$
\frac1{1-x}=\sum_{k=0}^n x^k+\frac{x^{n+1}}{1-x}.
$$ {#eq-calc-taylor-geometric}

固定 $n$，让 $x\to0$，末项除以 $x^n$ 得 $x/(1-x)\to0$。由唯一性，前面的和就是该函数在零处的 $n$ 阶泰勒多项式。

现在固定 $x$，让 $n$ 增大。取 $x=1/2$，余项是 $2^{-n}$，逐步趋于零。取 $x=-1$，余项却在 $1/2$ 和 $-1/2$ 之间交替。原函数在 $[-1,0]$ 上有任意阶连续导数，有限阶公式对每一个 $n$ 都成立，增加阶数却没有使近似值在 $-1$ 处收敛。
:::

::: exercise {#ex-calc-taylor-recenter title="换一个展开中心"}
仍求 $1/(1-x)$ 在 $x=-1$ 处的值。把中心移到 $a=-1/2$，用有限等比和给出余项的绝对值。至少要取几阶才使它小于 $10^{-3}$？

**提示**　先把分母写成 $3/2-h$，其中 $h=x+1/2$。
:::

::: solution {fold="closed"}
把函数写成 $(2/3)/(1-2h/3)$。在目标点，公比 $2h/3=-1/3$。由 @ref(eq-calc-taylor-geometric)，余项为

$$
\frac23\frac{(-1/3)^{n+1}}{1+1/3}
=\frac12(-1/3)^{n+1}.
$$ {numbered=false}

要求 $3^{n+1}>500$。因 $3^5=243$ 而 $3^6=729$，最小的阶数是 $5$。同一个目标点到新中心更近，同时新中心离分母的零点更远。
:::

做 @ref(ex-calc-57) 至 @ref(ex-calc-59) 可分别练习移动中心、抵消与误差保证。@ref(ex-calc-251) 至 @ref(ex-calc-258) 进一步讨论差分、局部极值和余项。@ref(ch-lab-01-mathematical-analysis, text="导数实验 25–27") 比较近似的方向、误差上界与实际误差，并追踪换中心的效果。

在 @ref(sec-calc-riemann, text="黎曼积分") 中，把导数沿区间累积起来，可以从变化率恢复增量。由此还会得到保留整段导数信息的 @ref(eq-calc-integral-rem, text="积分余项")。若要把有限和换成无穷和，则须另查 @ref(sec-calc-taylor-series, text="泰勒级数") 是否收敛到原函数。
