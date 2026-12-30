---
id: ch-calc-convexity
title: 凹凸性、拐点与曲率
---

# 凹凸性、拐点与曲率

在半径为 $5$ 的圆上，从最高点 $A=\left(0,5\right)$ 走到 $P=\left(3,4\right)$。由 @ref(eq-calc-circle-second, text="第三章的计算")，上半圆的二阶导数是 $y''=-25/y^3$。因此

$$
y''\left(0\right)=-\frac15,\qquad
y''\left(3\right)=-\frac{25}{64}.
$$ {numbered=false}

同一个圆，转一转就能使两点重合，为什么在 $P$ 处算出的二阶导数绝对值更大？

这里有两个问题。其一，随着横坐标增大，切线的斜率在增大还是减小？其二，沿曲线走同样短的一段路，切线方向改变了多少？前一个问题关系到图像的凹凸性。回答后一个问题，需要把斜率换成角度，把横坐标的增量换成沿曲线走过的长度。

## 从斜率的变化到曲线的弯曲 {#sec-calc-convexity}

### 用一条弦比较三个函数值

在抛物线 $y=x^2$ 上，取横坐标为 $-1$ 和 $2$ 的两点。连接两点的线段称为一条**弦**。它的斜率为 $\left(4-1\right)/3=1$，所在直线的方程是 $y=x+2$。在两端之间，弦比曲线高出

$$
x+2-x^2=\left(x+1\right)\left(2-x\right)>0.
$$ {numbered=false}

若两端改成 $u<v$，从 $u$ 向 $v$ 走全程的比例 $t$，横坐标和弦上的高度分别是

$$
\begin{aligned}
z&=\left(1-t\right)u+tv,\\
L\left(z\right)&=\left(1-t\right)f\left(u\right)+tf\left(v\right).
\end{aligned}
$$ {numbered=false}

两个坐标用的是同一个比例。把 $f\left(z\right)$ 与 $L\left(z\right)$ 比较，就能用函数值描述图像相对于弦的位置。

::: definition {#def-calc-convex title="凸函数与凹函数（convex and concave functions）"}
设 $I$ 是实数区间。若任取 $u,v\in I$ 和 $0\leq t\leq1$，记 $z=\left(1-t\right)u+tv$，都有

$$
f\left(z\right)\leq
\left(1-t\right)f\left(u\right)+tf\left(v\right),
$$ {numbered=false}

就称 $f$ 在 $I$ 上是**凸函数**。若在 $u\ne v$ 且 $0<t<1$ 时总有严格不等式，就称 $f$ **严格凸**。

反向比较，分别得到**凹函数**与**严格凹函数**。等价地，$f$ 为凹函数当且仅当 $-f$ 为凸函数。
:::

本章与 @ref(math-optimization::def-opt-convex-func, text="《最优化》的约定") 一致。凸函数的图像在弦的下方或与弦相接。由于交换两端只需把 $t$ 换成 $1-t$，检验时考察 $u<v$ 即可。

::: example {#exa-calc-square-chord title="平方函数的弦与切线"}
令 $f\left(x\right)=x^2$。在 $u<z<v$ 时，弦的斜率为 $u+v$，故

$$
\begin{aligned}
&L\left(z\right)-z^2\\
&\quad=u^2+\left(u+v\right)\left(z-u\right)-z^2\\
&\quad=\left(z-u\right)\left(v-z\right)>0.
\end{aligned}
$$ {numbered=false}

这就证明了平方函数在实线上严格凸。再看横坐标 $c$ 处的切线 $T\left(x\right)=c^2+2c\left(x-c\right)$。对任意实数 $x$，

$$
x^2-T\left(x\right)=\left(x-c\right)^2\geq0.
$$ {numbered=false}

弦在两端之间给出上界，切线在整个定义域上给出下界。取 $c=\left(u+v\right)/2$，两条直线的斜率还恰好相等。
:::

![抛物线两端之间有一条弦，横坐标为二分之一处的切线与弦平行，抛物线夹在两线之间](../assets/figures/calc-convex-chord.svg) {#fig-calc-convex-chord caption="取 u = −1，v = 2。弦与切线的斜率都是 1。沿同一条竖直线比较高度，可以读出两种近似各自的误差。"}

::: exercise {#ex-calc-chord-gap title="弦在哪里偏离抛物线最远"}
对上例中固定的 $u<v$，求弦与抛物线在同一横坐标处的最大竖直距离。若将区间平分，在两段上各用一条弦，最大的竖直误差变成原来的几分之几？

**提示**　把 $z-u$ 和 $v-z$ 看成和固定的两个数。
:::

::: solution {fold="closed"}
令 $m=\left(u+v\right)/2$。配方得

$$
\begin{aligned}
&\left(z-u\right)\left(v-z\right)\\
&\quad=\frac{\left(v-u\right)^2}4-\left(z-m\right)^2.
\end{aligned}
$$ {numbered=false}

所以最大距离为 $\left(v-u\right)^2/4$，只在中点取得。平分后每段的宽度都减半，最大误差为 $\left(v-u\right)^2/16$，是原来的四分之一。在图中，原来的最大误差是 $9/4$。
:::

### 割线斜率为什么有次序

记从 $u$ 到 $v$ 的割线斜率为

$$
D\left(u,v\right)=\frac{f\left(v\right)-f\left(u\right)}{v-u},
\qquad u<v.
$$ {numbered=false}

::: proposition {#prop-calc-secant-order title="三点的割线斜率"}
$f$ 在区间 $I$ 上凸，当且仅当任取 $u<z<v$ 属于 $I$，都有

$$
\begin{aligned}
D\left(u,z\right)&\leq D\left(u,v\right)\\
&\leq D\left(z,v\right).
\end{aligned}
$$ {#eq-calc-secant-order}

也可以只比较最左和最右两项。将所有比较改为严格不等式，得到严格凸的判据。
:::

::: proof
将弦的高度从两端分别写出，

$$
\begin{aligned}
L\left(z\right)&=f\left(u\right)+D\left(u,v\right)\left(z-u\right)\\
&=f\left(v\right)-D\left(u,v\right)\left(v-z\right).
\end{aligned}
$$ {numbered=false}

在 $f\left(z\right)\leq L\left(z\right)$ 中用第一行表示右端，减去 $f\left(u\right)$ 并除以 $z-u>0$，得到左边的不等式。改用第二行，移项后除以 $v-z>0$，得到右边的不等式。每一步都可逆。

另一方面，总增量等于两段增量之和，所以

$$
\begin{aligned}
D\left(u,v\right)
&=\frac{z-u}{v-u}D\left(u,z\right)\\
&\quad+\frac{v-z}{v-u}D\left(z,v\right).
\end{aligned}
$$ {numbered=false}

两个权重都为正，和为 $1$。只要左段斜率不大于右段斜率，它们的加权平均就夹在两者之间。若左段斜率较小，加权平均就严格介于两者之间。
:::

::: exercise {#ex-calc-convex-corner title="有折点的凸函数"}
判断 $f\left(x\right)=\left\lvert x\right\rvert$ 在实线上是否凸、是否严格凸。能否通过逐点求二阶导数解决这个问题？

**提示**　对定义中两个带权的数用三角不等式，再把弦的两端都选在正半轴。
:::

::: solution {fold="closed"}
当 $0\leq t\leq1$ 时，

$$
\begin{aligned}
&\left\lvert\left(1-t\right)u+tv\right\rvert\\
&\quad\leq\left(1-t\right)\left\lvert u\right\rvert+t\left\lvert v\right\rvert.
\end{aligned}
$$ {numbered=false}

这正是凸性不等式。若 $0<u<v$，两端之间的图像是一段直线，处处取等，因而不严格凸。原点处连一阶导数都不存在，不能在整个实线上直接使用二阶导数判据。
:::

### 从割线到导数

::: theorem {#thm-calc-convex-slope title="凸性与一阶导数"}
设 $I$ 是至少含有两点的区间，$f$ 在 $I$ 上连续，在内部可导。则 $f$ 在 $I$ 上凸当且仅当 $f'$ 在内部单调不减。$f$ 在 $I$ 上严格凸当且仅当 $f'$ 在内部严格递增。
:::

::: proof
先设 $f$ 凸。固定两个内点 $u<v$，在 @ref(eq-calc-secant-order) 中令 $z\to u^+$，再令 $z\to v^-$，分别得到

$$
f'\left(u\right)\leq D\left(u,v\right)\leq f'\left(v\right).
$$ {#eq-calc-between-derivatives}

所以 $f'$ 单调不减。即使原来的不等式严格，取极限后也只能先得到这个结论。若有 $u<v$ 使 $f'\left(u\right)=f'\left(v\right)$，由单调性，导数在两点之间恒为同一个数 $m$。由中值定理，对 $u<x\leq v$ 有

$$
f\left(x\right)=f\left(u\right)+m\left(x-u\right).
$$ {numbered=false}

这一整段图像都落在弦上。严格凸时不可能如此，因而导数严格递增。

反过来，在 $I$ 中任取 $u<z<v$，此时 $u,v$ 可以是区间端点。分别在 $\left[u,z\right]$ 和 $\left[z,v\right]$ 上用 @ref(thm-calc-mvt, text="拉格朗日中值定理")，存在 $u<\xi<z<\eta<v$，使

$$
\begin{aligned}
D\left(u,z\right)&=f'\left(\xi\right),\\
D\left(z,v\right)&=f'\left(\eta\right).
\end{aligned}
$$ {numbered=false}

若 $f'$ 单调不减，左段斜率就不大于右段斜率。若 $f'$ 严格递增，左段斜率就严格小于右段斜率。由 @ref(prop-calc-secant-order) 得到相应的凸性。
:::

::: corollary {#cor-calc-convex-second title="二阶导数判据"}
设 $f$ 在区间 $I$ 上连续，在内部二阶可导。则 $f$ 凸当且仅当内部处处有 $f''\geq0$，$f$ 凹当且仅当内部处处有 $f''\leq0$。若内部处处有 $f''>0$，则 $f$ 严格凸。若内部处处有 $f''<0$，则 $f$ 严格凹。
:::

::: proof
在 $I$ 的内部对 $f'$ 用 @ref(thm-calc-monotone-derivative, text="单调性判据")。因 $f'$ 可导，故它在这里连续。于是 $f''\geq0$ 等价于 $f'$ 单调不减，而 $f''>0$ 保证 $f'$ 严格递增。再用 @ref(thm-calc-convex-slope) 即得凸性的两条结论。将它们用于 $-f$ 就得到凹性的两条结论。
:::

这里不要求 $f''$ 连续。若已知 $f''\geq0$，由 @ref(prop-calc-strict-monotone) 可知，要保证严格凸，只需再排除 $f''$ 在某个非空开子区间上恒为零的情形。

### 为什么切线给出全局界

::: proposition {#prop-calc-supporting-line title="切线判据"}
在 @ref(thm-calc-convex-slope) 的假设下，$f$ 凸当且仅当对任意内点 $c$ 和任意 $x\in I$ 都有

$$
f\left(x\right)\geq f\left(c\right)+f'\left(c\right)\left(x-c\right).
$$ {numbered=false}

若 $f$ 严格凸，则 $x\ne c$ 时严格大于。凹函数的切线给出上界。
:::

::: proof
设 $f$ 凸。若 $x>c$，在 $\left[c,x\right]$ 上用中值定理，得某个 $c<\xi<x$ 使

$$
f\left(x\right)-f\left(c\right)=f'\left(\xi\right)\left(x-c\right).
$$ {numbered=false}

此时 $f'\left(\xi\right)\geq f'\left(c\right)$。若 $x<c$，同一等式中的 $\xi$ 满足 $x<\xi<c$，故 $f'\left(\xi\right)\leq f'\left(c\right)$，但乘以负数 $x-c$ 后不等号反向。两种情形都得到所需下界。严格凸时，两个导数的比较都严格。$x=c$ 时取等号。

反过来，设切线不等式成立。任取 $u<z<v$，在 $z$ 处作切线 $T$。令 $z=\left(1-t\right)u+tv$。由 $T$ 是一次或常值函数，

$$
\begin{aligned}
f\left(z\right)&=T\left(z\right)\\
&=\left(1-t\right)T\left(u\right)+tT\left(v\right)\\
&\leq\left(1-t\right)f\left(u\right)+tf\left(v\right).
\end{aligned}
$$ {numbered=false}

这就证明了凸性。对 $-f$ 用已证结论即可处理凹函数。
:::

特别地，可导凸函数在内点 $c$ 处若有 $f'\left(c\right)=0$，则切线水平，整条图像都在它上方或与它相接。于是 $c$ 是全局最小值点。若严格凸，这个最小值点还是唯一的。

::: example {#exa-calc-log-chord title="用弦和切线夹住对数"}
在 $x>0$ 上，$\ln x$ 的二阶导数为 $-1/x^2<0$，故它严格凹。在 $1$ 处作切线，又得到上一章的 @ref(eq-calc-log-support, text="对数上界")。在 $\left[1,2\right]$ 上再连接两个端点，弦给出下界，合起来有

$$
\left(x-1\right)\ln2\leq\ln x\leq x-1.
$$ {numbered=false}

左边在 $1,2$ 处取等，右边只在 $1$ 处取等。弦只在这两个端点之间给出上述保证，切线给出的上界却对所有 $x>0$ 成立。
:::

::: exercise {#ex-calc-exp-tangent title="同一条曲线上的两条直线"}
对 $0<x<1$ 证明

$$
1+x<\mathrm e^x<1+\left(\mathrm e-1\right)x.
$$ {numbered=false}

哪一边的严格不等式对 $x>1$ 仍成立？

**提示**　作零处切线和横坐标为 $0,1$ 的两点间的弦。区间外可比较相邻两段的割线斜率。
:::

::: solution {fold="closed"}
指数函数的二阶导数为 $\mathrm e^x>0$，故严格凸。零处切线的方程是 $y=1+x$，弦的斜率为 $\mathrm e-1$。用切线下界与弦上界即得到题中的严格不等式。

当 $x>1$ 时，切线下界仍严格成立。由严格凸性，

$$
\frac{\mathrm e^x-\mathrm e}{x-1}>\mathrm e-1.
$$ {numbered=false}

乘以 $x-1$ 再移项得 $\mathrm e^x>1+\left(\mathrm e-1\right)x$，所以原来的上界已经失效。
:::

## 拐点与凹凸性的改变 {#sec-calc-inflection}

### 二阶导数等于零意味着什么

::: definition {#def-calc-inflection title="拐点（inflection point）"}
设 $f$ 在内点 $c$ 附近连续。若有 $\delta>0$ 使下列两条同时成立，就称 $\left(c,f\left(c\right)\right)$ 是图像的**拐点**。

1. $f$ 在 $\left[c-\delta,c\right]$ 上凹，在 $\left[c,c+\delta\right]$ 上凸，或者左凸右凹。
2. 对每个 $0<r\leq\delta$，左边 $\left[c-r,c\right]$ 上的图像不是一段直线，右边 $\left[c,c+r\right]$ 上的图像也不是一段直线。
:::

直线段既凸又凹。若图像在紧邻 $c$ 的一侧是一段直线，就无法给这一侧指定唯一的弯曲方向。本章以凹凸性改变为准，不额外要求拐点有有限斜率的切线。实际判断时，若二阶导数在紧靠 $c$ 的左右两个开区间上分别严格为正和严格为负，或相反，由二阶导数判据和 $c$ 处的连续性，便可断定有拐点。

::: proposition {#prop-calc-inflection-zero title="拐点处二阶导数的必要条件"}
若 $\left(c,f\left(c\right)\right)$ 是拐点且 $f''\left(c\right)$ 存在，则 $f''\left(c\right)=0$。
:::

::: proof
设左凹右凸。由二阶导数存在，$f'$ 在 $c$ 附近有定义，且在 $c$ 处连续。由 @ref(thm-calc-convex-slope)，$f'$ 在左侧单调不增，在右侧单调不减。取两侧极限可知，两侧附近均有 $f'\left(x\right)\geq f'\left(c\right)$。因此 $f'$ 在 $c$ 处有局部极小值。对 $f'$ 应用 @ref(lem-calc-fermat, text="费马引理")，即得 $f''\left(c\right)=0$。左凸右凹时，$f'$ 在该点有局部极大值，结论相同。
:::

::: example {#exa-calc-inflection-powers title="原点处的三次曲线和四次曲线"}
对 $y=x^3$，有 $y''=6x$，在原点左负右正。图像从凹变凸，原点是拐点。

对 $y=x^4$，有 $y''=12x^2$，在零的两侧都为正。事实上 $y'=4x^3$ 在实线上严格递增，故图像在整个实线上严格凸。原点不是拐点。

两条曲线在原点的一阶和二阶导数都等于零。区别在于三次曲线的切线斜率先减后增，四次曲线的切线斜率一直在增大。
:::

![三次函数和四次函数在原点都有水平切线，左侧一条在切线下方，另一条在上方。下方标出二阶导数的符号](../assets/figures/calc-inflection-powers.svg) {#fig-calc-inflection-powers caption="左图的二阶导数在原点变号，右图的二阶导数在原点两侧同为正。两幅图使用相同的坐标尺度。"}

::: exercise {#ex-calc-inflection-join title="找不到二阶导数的零点"}
考察 $f\left(x\right)=x\left\lvert x\right\rvert$。原点处有切线吗？有二阶导数吗？原点是不是拐点？

**提示**　分两侧写出函数。零处的一阶、二阶导数分别回到差商判断。
:::

::: solution {fold="closed"}
左侧 $f\left(x\right)=-x^2$，右侧 $f\left(x\right)=x^2$。零处差商为 $\left\lvert h\right\rvert\to0$，故有水平切线。合并两侧的一阶导数及零处取值，得到 $f'\left(x\right)=2\left\lvert x\right\rvert$。它在零处的差商为

$$
\frac{2\left\lvert h\right\rvert}h,
$$ {numbered=false}

左极限为 $-2$，右极限为 $2$，所以 $f''\left(0\right)$ 不存在。函数在零处连续，二阶导数在左侧为 $-2$，右侧为 $2$，图像从严格凹变为严格凸。因此原点仍是拐点。
:::

由此，划分凹凸区间时，既要找出二阶导数为零的点，也要检查二阶导数不存在的点。定义域中缺失的点不在图像上，不能列为拐点。至于切线是否水平，要另外检查一阶导数，见 @ref(ex-calc-22)。

## 从切线转角到曲率 {#sec-calc-curvature}

### 沿曲线走了多远

在弯道上，若两辆车都转过同样的角度，走过的路程较短的那一辆转得更急。要把这个比较用于曲线上的一点，先要知道很短一段弧的长度与横坐标增量的关系。

设 $f$ 在 $x$ 附近可导。取充分小的 $h\ne0$，记 $x$ 和 $x+h$ 中较小的为 $a$，较大的为 $b$。将 $\left[a,b\right]$ 分割为

$$
a=t_0<t_1<\cdots<t_n=b.
$$ {numbered=false}

依次用线段连接图像上对应的点，得到一条内接折线。记这次分割为 $P$，第 $i$ 段的水平与竖直增量分别为

$$
\begin{aligned}
\Delta x_i&=t_i-t_{i-1},\\
\Delta y_i&=f\left(t_i\right)-f\left(t_{i-1}\right).
\end{aligned}
$$ {numbered=false}

由勾股定理，折线总长为

$$
L\left(P\right)=\sum_{i=1}^n
\sqrt{\left(\Delta x_i\right)^2+\left(\Delta y_i\right)^2}.
$$ {numbered=false}

多插入一个分点，由三角不等式，折线长度不会减小。若所有这样的折线长度有上界，就取它们的 @ref(def-calc-sup-inf, text="上确界") 作为这段曲线的**弧长**，记作 $\ell_x\left(h\right)$。无论 $h$ 正负，弧长总是正数，且至少为 $\left\lvert h\right\rvert$。

::: lemma {#lem-calc-local-length title="短弧与水平增量"}
若 $f$ 在 $x$ 的一个开邻域内可导，且 $f'$ 在 $x$ 处连续，则充分小的非零 $h$ 对应的弧长有限，并且

$$
\lim_{h\to0}\frac{\ell_x\left(h\right)}{\left\lvert h\right\rvert}
=\sqrt{1+f'\left(x\right)^2}.
$$ {#eq-calc-local-length}
:::

::: proof
记 $w\left(t\right)=\sqrt{1+f'\left(t\right)^2}$。任给 $\varepsilon>0$，由 $w$ 在 $x$ 处连续，可取 $\delta>0$，使 $\left\lvert t-x\right\rvert<\delta$ 时

$$
w\left(x\right)-\varepsilon
<w\left(t\right)<w\left(x\right)+\varepsilon.
$$ {numbered=false}

取 $0<\left\lvert h\right\rvert<\delta$，任取上面的一次分割。每一小段上都可以用中值定理，得到 $t_{i-1}<\xi_i<t_i$，使 $\Delta y_i=f'\left(\xi_i\right)\Delta x_i$。由于 $\Delta x_i>0$，第 $i$ 条线段的长度正好是 $w\left(\xi_i\right)\Delta x_i$。

所有 $\xi_i$ 都离 $x$ 不到 $\delta$，且所有 $\Delta x_i$ 之和为 $b-a=\left\lvert h\right\rvert$。逐段估计再相加得

$$
\begin{aligned}
L\left(P\right)&\geq\left(w\left(x\right)-\varepsilon\right)\left\lvert h\right\rvert,\\
L\left(P\right)&\leq\left(w\left(x\right)+\varepsilon\right)\left\lvert h\right\rvert.
\end{aligned}
$$ {numbered=false}

上界与分割无关，故由 @ref(ax-calc-completeness, text="上确界原理")，弧长存在且有限。把 $L\left(P\right)$ 换为这些长度的上确界，两个不等式仍成立。除以 $\left\lvert h\right\rvert$ 得

$$
\left\lvert\frac{\ell_x\left(h\right)}{\left\lvert h\right\rvert}
-w\left(x\right)\right\rvert\leq\varepsilon.
$$ {numbered=false}

因为 $\varepsilon$ 可任意小，结论成立。
:::

::: exercise {#ex-calc-chord-length title="能否用两端的直线距离代替弧长"}
在 @ref(lem-calc-local-length) 的条件下，设两端的直线距离为 $d_x\left(h\right)$。证明 $h\to0$ 时 $d_x\left(h\right)/\ell_x\left(h\right)\to1$。这是否说明任意一段弧都与它的弦等长？

**提示**　先把勾股定理给出的弦长除以 $\left\lvert h\right\rvert$。
:::

::: solution {fold="closed"}
记 $\Delta y=f\left(x+h\right)-f\left(x\right)$。由可导性，

$$
\begin{aligned}
\frac{d_x\left(h\right)}{\left\lvert h\right\rvert}
&=\sqrt{1+\left(\frac{\Delta y}h\right)^2}\\
&\to\sqrt{1+f'\left(x\right)^2}.
\end{aligned}
$$ {numbered=false}

弧长除以 $\left\lvert h\right\rvert$ 有同一个正极限，故两者之比趋于 $1$。对固定的一段弧，若能在内部找到一个不在弦所在直线上的点，经过该点的两段折线总长就严格大于弦长，弧长至少有这么大。
:::

### 每单位弧长转过的角度

沿横坐标增大的方向看图像，以横轴正向为基准，切线方向角取为

$$
\theta\left(x\right)=\arctan f'\left(x\right).
$$ {numbered=false}

这个角以弧度计，取值在 $-\pi/2$ 与 $\pi/2$ 之间。对邻近的两点，可直接用两个方向角的差表示切线的转角。

::: definition {#def-calc-curvature title="平面曲线的曲率（curvature）"}
设 $f$ 在 $x$ 的一个开邻域内可导，且 $f'$ 在 $x$ 处连续。记 $\Delta\theta=\theta\left(x+h\right)-\theta\left(x\right)$。以横坐标增大的方向为正，定义有向弧长增量

$$
\Delta s=
\begin{cases}
\ell_x\left(h\right),&h>0,\\
-\ell_x\left(h\right),&h<0.
\end{cases}
$$ {numbered=false}

若短弧长度有限，且转角与有向弧长增量之比有有限极限，则称该极限的绝对值为图像在 $\left(x,f\left(x\right)\right)$ 处的**曲率**，

$$
\kappa\left(x\right)
=\left\lvert\lim_{h\to0}\frac{\Delta\theta}{\Delta s}\right\rvert.
$$ {#eq-calc-turn-rate}

先求极限，后取绝对值。这个次序在连接两段曲线时尤其重要，见 @ref(ex-calc-242)。

当 $\kappa>0$ 时，称 $\rho=1/\kappa$ 为**曲率半径**。
:::

平移和旋转保持内接折线的长度，因而保持弧长。若沿原方向行走，两点处的切线方向随旋转加上同一个角，转角不变。镜面反射使转角变号。若把行进方向反过来，两点处的切向都反转，有向弧长增量则变号。无论哪种变换，有向比值至多相差一个固定的负号，取极限再取绝对值就得到相同的曲率。

计算方向角时要在所考察的点附近连续地选取角度，避免人为跳过一整圈。两条坐标轴应采用相同的长度单位。角度没有长度量纲，曲率的单位是长度单位的倒数。

::: theorem {#thm-calc-graph-curvature title="函数图像的曲率公式"}
若 $f$ 在 $x$ 的一个开邻域内可导，且 $f''\left(x\right)$ 存在，则

$$
\kappa\left(x\right)=\frac{\left\lvert f''\left(x\right)\right\rvert}
{\left(1+f'\left(x\right)^2\right)^{3/2}}.
$$ {#eq-calc-curvature}
:::

::: proof
因 $f'$ 在 $x$ 处可导，它在该点连续，故可用 @ref(lem-calc-local-length)。由 @ref(tab-calc-basic-derivs, text="反正切的导数") 和链式法则，

$$
\theta'\left(x\right)=\frac{f''\left(x\right)}{1+f'\left(x\right)^2}.
$$ {numbered=false}

将转角和弧长都按水平增量来量，

$$
\frac{\Delta\theta}{\Delta s}
=\frac{\Delta\theta}h
\frac{\left\lvert h\right\rvert}{\ell_x\left(h\right)}.
$$ {numbered=false}

第一因子趋于 $\theta'\left(x\right)$，第二因子由 @ref(eq-calc-local-length) 趋于 $1/\sqrt{1+f'\left(x\right)^2}$。两者相乘，再取绝对值，就得到 @ref(eq-calc-curvature)。
:::

分母中的 $3/2$ 来自两次换算。斜率变成角度，给出一次幂。水平距离变成弧长，再给出半次幂。在水平切线处，两次换算的因子都为 $1$，此时可直接用 $\left\lvert f''\right\rvert$ 表示曲率。

::: example {#exa-calc-circle-curvature title="同一个圆上两点的曲率"}
回到章首的 $A$ 和 $P$。在 $A$ 处，$y'=0$，故曲率为 $1/5$。在 $P$ 处，$y'=-3/4$，$y''=-25/64$。于是

$$
\begin{aligned}
\kappa\left(3\right)
&=\frac{25/64}{\left(1+9/16\right)^{3/2}}\\
&=\frac{25/64}{125/64}=\frac15.
\end{aligned}
$$ {numbered=false}

一般地，对半径 $R>0$ 的圆 $x^2+y^2=R^2$，在 $y\ne0$ 处，由 $x+yy'=0$ 和 $1+\left(y'\right)^2+yy''=0$ 得

$$
1+\left(y'\right)^2=\frac{R^2}{y^2},\qquad
y''=-\frac{R^2}{y^3}.
$$ {numbered=false}

分母中 $\left(R^2/y^2\right)^{3/2}=R^3/\left\lvert y\right\rvert^3$。约去公共因子后，上、下半圆的曲率都是 $1/R$。在 $y=0$ 的两点，切线竖直，可旋转坐标轴再算。由此可见，圆上每一点的曲率半径恰好等于圆的半径。
:::

![半径为五的圆弧两端分别作半径与切线。两条半径的夹角等于两端沿行进方向的切线转角的绝对值](../assets/figures/calc-circle-turn.svg) {#fig-calc-circle-turn caption="从 A 到 P，沿圆弧顺时针前进。将两个向外的半径方向各顺时针转过直角，就得到相应的切线方向。故圆心角与切线转角的绝对值相等。"}

::: exercise {#ex-calc-curvature-scale title="等比例放大后的弯曲程度"}
把 $y=f\left(x\right)$ 上每一点的两个坐标都乘以 $a>0$，得到 $Y=F\left(X\right)$。求新图像在 $X=ax$ 处的曲率与原曲率的关系。假定原函数在所考察的点二阶可导。

**提示**　先写出 $F\left(X\right)=a f\left(X/a\right)$，对 $X$ 连续求导两次。
:::

::: solution {fold="closed"}
由链式法则，

$$
\begin{aligned}
F'\left(X\right)&=f'\left(X/a\right),\\
F''\left(X\right)&=\frac1a f''\left(X/a\right).
\end{aligned}
$$ {numbered=false}

令 $X=ax$，在对应点处斜率相同，而二阶导数变为原来的 $1/a$，所以 $\kappa_F\left(ax\right)=\kappa_f\left(x\right)/a$。从定义看，方向角不变，每条内接折线的长度都乘以 $a$，弧长也乘以 $a$，所得结论相同。
:::

曲率只记录弯曲程度。比如 $y=x^3$ 与 $y=x^4$ 在原点的曲率都为零，只有前者在那里改变凹凸性。空间曲线的弧长与曲率见 @ref(eq-va-arc-length, text="矢量分析的弧长公式") 和 @ref(eq-va-curvature, text="曲率公式")。本章的推导只用到了上确界、中值定理和求导法则。

先做 @ref(ex-calc-22) 和 @ref(ex-calc-235) 至 @ref(ex-calc-238)，练习用弦和切线估计函数值，并判断拐点。再做 @ref(ex-calc-26) 和 @ref(ex-calc-239) 至 @ref(ex-calc-242)，计算曲率并检验公式的适用范围。@ref(ch-lab-01-mathematical-analysis, text="导数与微分实验") 第 19–21 组分别考察弦的误差、拐点与转角。

当函数图像凸时，切线在图像下方。若用切线与横轴的交点来近似方程的根，近似值会落在根的哪一侧？下一章将讨论 @ref(sec-calc-newton, text="切线与方程求根")。
