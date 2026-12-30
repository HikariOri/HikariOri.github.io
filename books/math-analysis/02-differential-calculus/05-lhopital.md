---
id: ch-calc-lhopital
title: 洛必达法则
---

# 洛必达法则

用 $x$ 近似 $\ln\left(1+x\right)$ 时，@ref(ex-calc-log-error, text="第一篇的误差估计") 告诉我们，对 $\left\lvert x\right\rvert<1/2$ 有

$$
0\leq x-\ln\left(1+x\right)\leq2x^2.
$$ {numbered=false}

若想知道近似值究竟偏大多少，可以用 $x^2$ 作单位来量误差。对 $x>-1$ 且 $x\ne0$，考察

$$
Q\left(x\right)=\frac{x-\ln\left(1+x\right)}{x^2}.
$$ {#eq-calc-log-normalized}

原来的估计只能把 $Q\left(x\right)$ 限制在 $0$ 和 $2$ 之间。当 $x\to0$ 时，它会接近哪个数？若把对数换成与它等价的 $x$，相减后只剩下零，恰好丢掉了要研究的误差。

## 从导数比到函数比 {#sec-calc-lhopital}

### 让两项同时从零开始变化

令 $f\left(x\right)=x-\ln\left(1+x\right)$、$g\left(x\right)=x^2$。它们在零处都取零，故 $Q\left(x\right)$ 恰好是从 $0$ 到 $x$ 的两个增量之比。在 $x$ 与零之间，$g'\left(t\right)=2t\ne0$。由 @ref(thm-calc-cauchy-mvt, text="柯西中值定理")，存在严格介于两端之间的 $c_x$，使

$$
Q\left(x\right)=\frac{f'\left(c_x\right)}{g'\left(c_x\right)}.
$$ {numbered=false}

当 $x<0$ 时，应用定理的区间是 $\left[x,0\right]$，分子、分母同时换号，比值不变。对 $t\ne0$、$t>-1$，先化简导数比，

$$
\begin{aligned}
\frac{f'\left(t\right)}{g'\left(t\right)}
&=\frac{1-1/\left(1+t\right)}{2t}\\
&=\frac1{2\left(1+t\right)}.
\end{aligned}
$$ {numbered=false}

因为 $0<\left\lvert c_x\right\rvert<\left\lvert x\right\rvert$，所以 $c_x\to0$。于是

$$
\lim_{x\to0}Q\left(x\right)=\frac12.
$$ {#eq-calc-log-quadratic}

这就得到了 @ref(tab-calc-equiv-infinitesimals, text="等价无穷小表") 中的 $x-\ln\left(1+x\right)\sim x^2/2$，全程只用到一阶导数。分母在零处的导数恰好为零，仍然可以这样算，因为 $c_x$ 永远不会取到零。

::: exercise {#ex-calc-log-relative title="误差系数从哪一侧接近极限"}
当 $0<x<1/2$ 时，证明

$$
\frac1{2\left(1+x\right)}<Q\left(x\right)<\frac12.
$$ {numbered=false}

若 $-1/2<x<0$，不等号应当怎样写？给出一个对两侧都适用的 $\left\lvert Q\left(x\right)-1/2\right\rvert$ 的上界。

**提示**　把中值点 $c_x$ 的取值范围代入导数比，注意分母的符号。
:::

::: solution {fold="closed"}
当 $x>0$ 时，$1<1+c_x<1+x$。取倒数，再除以 $2$，就得到题中不等式。当 $x<0$ 时，$0<1+x<1+c_x<1$，故

$$
\frac12<Q\left(x\right)<\frac1{2\left(1+x\right)}.
$$ {numbered=false}

两种情形下 $1+c_x>1/2$，于是

$$
\begin{aligned}
\left\lvert Q\left(x\right)-\frac12\right\rvert
&=\frac{\left\lvert c_x\right\rvert}{2\left(1+c_x\right)}\\
&<\left\lvert x\right\rvert.
\end{aligned}
$$ {numbered=false}

再乘 $x^2$ 可知，把对数近似为 $x-x^2/2$ 时，绝对误差小于 $\left\lvert x\right\rvert^3$。
:::

### 法则的假设

刚才利用了两个函数在端点的值。极限问题中，端点处往往没有定义，甚至分母的绝对值会趋于无穷。先把适用范围写清楚 [@rudin-pma]。

::: theorem {#thm-calc-lhopital title="洛必达法则（L'Hôpital's rule）"}
设 $a\in\RR$。在 $x\to a^+$、$x\to a^-$、$x\to+\infty$、$x\to-\infty$ 中选定一种趋向。设实函数 $f,g$ 在相应的一个开区间上可导，且其中处处有 $g'\left(x\right)\ne0$。这四种开区间依次为

$$
\begin{aligned}
&\left(a,a+\delta\right),\quad\left(a-\delta,a\right),\\
&\left(A,+\infty\right),\quad\left(-\infty,A\right),
\end{aligned}
$$ {numbered=false}

其中 $\delta>0$，$A\in\RR$。若沿选定的趋向满足下列条件之一，

1. $f\left(x\right)\to0$ 且 $g\left(x\right)\to0$，
2. $\left\lvert g\left(x\right)\right\rvert\to+\infty$，

并且沿同一趋向有

$$
\frac{f'\left(x\right)}{g'\left(x\right)}\to L,
$$ {numbered=false}

其中 $L$ 可以是实数，也可以是 $+\infty$ 或 $-\infty$，则 $g\left(x\right)$ 最终非零，且

$$
\frac{f\left(x\right)}{g\left(x\right)}\to L.
$$ {#eq-calc-lhopital}

对 $x\to a$ 的双侧极限，在两侧分别应用上述结论。两侧所得的 $L$ 相同，就得到相应的双侧极限。
:::

第一种情形称为 $0/0$ 型。第二种情形包含常说的 $\infty/\infty$ 型，而且没有要求分子也趋于无穷。两种情形的区别在于能否把函数比直接写成从端点出发的增量比。

### 两种情形的证明

::: proof
**有限端点，两个函数都趋于零**　先设 $x\to a^+$。把 $f,g$ 在 $a$ 处都补成零。即使原先另有取值，这样改动也不影响右极限和开区间内的导数。由极限假设，两函数在 $a$ 处右连续。在开区间内，它们由 @ref(prop-calc-diff-cont, text="可导性") 保证连续。

任取区间中的 $x$。若 $g\left(x\right)=0$，则 $g$ 在 $\left[a,x\right]$ 两端取值相同，由 @ref(thm-calc-rolle) 可得一个导数零点，与假设矛盾。于是由 @ref(eq-calc-mvt-shrinking) 得

$$
\begin{aligned}
\frac{f\left(x\right)}{g\left(x\right)}
&=\frac{f\left(x\right)-f\left(a\right)}{g\left(x\right)-g\left(a\right)}\\
&=\frac{f'\left(c_x\right)}{g'\left(c_x\right)},
\qquad a<c_x<x.
\end{aligned}
$$ {numbered=false}

若 $L$ 有限，给定 $\varepsilon>0$，取一个右邻域，使其中每个异于 $a$ 的点上的导数比与 $L$ 相差小于 $\varepsilon$。只要 $x$ 落入这个范围，$c_x$ 也在其中，故函数比满足同一个误差要求。

若 $L=+\infty$，给定 $M>0$，改取一个使导数比大于 $M$ 的右侧开区间，便有函数比大于 $M$。若 $L=-\infty$，同理用小于 $-M$ 的估计。左极限时在 $\left[x,a\right]$ 上应用定理，$x<c_x<a$，仍从指定的一侧趋近 $a$。

**有限端点，分母的绝对值趋于无穷**　此时不能把 $g$ 在 $a$ 处补成连续函数。仍以右极限为例。在 $a$ 的右侧选一点 $b$，用 $b$ 代替端点比较增量。对 $a<x<b$，由罗尔定理知 $g\left(x\right)\ne g\left(b\right)$。记

$$
S_b\left(x\right)
=\frac{f\left(x\right)-f\left(b\right)}{g\left(x\right)-g\left(b\right)}.
$$ {#eq-calc-anchor-slope}

由柯西中值定理，$S_b\left(x\right)$ 等于某个 $x<c_x<b$ 处的导数比。固定 $b$ 后，单凭这个夹在两点之间的条件，不能断定 $c_x\to a$。例如取 $f\left(x\right)=g\left(x\right)=1/\left(x-a\right)$，增量比和导数比恒为 $1$。只要 $x<\left(a+b\right)/2$，就可以一直选 $c_x=\left(a+b\right)/2$。

应当先按精度要求选好 $b$，使从 $a$ 到 $b$ 的整个开区间上导数比都满足要求。

由于 $\left\lvert g\left(x\right)\right\rvert\to+\infty$，充分靠近 $a$ 时有 $\left\lvert g\left(x\right)\right\rvert>1$。此时把增量比还原成函数比，记

$$
\begin{aligned}
A\left(x\right)&=1-\frac{g\left(b\right)}{g\left(x\right)},\\
B\left(x\right)&=\frac{f\left(b\right)}{g\left(x\right)}.
\end{aligned}
$$ {numbered=false}

下面将这三个量简写为 $A,B,S_b$。将 $S_b$ 乘以 $A$，约去 $g\left(x\right)-g\left(b\right)$，就得到

$$
\frac{f\left(x\right)}{g\left(x\right)}
=A S_b+B.
$$ {#eq-calc-anchor-recover}

一旦 $b$ 固定，$g\left(b\right)$ 和 $f\left(b\right)$ 都是常数，所以 $A\left(x\right)\to1$、$B\left(x\right)\to0$。

若 $L$ 有限，给定 $\varepsilon>0$，先选 $b$ 使 $\left(a,b\right)$ 上导数比与 $L$ 相差小于 $\varepsilon/4$。于是对该区间内每个 $x$ 都有 $\left\lvert S_b-L\right\rvert<\varepsilon/4$。固定这个 $b$，再让 $x$ 充分接近 $a$，使

$$
\left\lvert A\right\rvert<2,\quad
\left\lvert L\left(A-1\right)+B\right\rvert<\frac{\varepsilon}2.
$$ {numbered=false}

加减 $AL$，得

$$
\begin{aligned}
\left\lvert\frac{f\left(x\right)}{g\left(x\right)}-L\right\rvert
&\leq\left\lvert A\right\rvert\left\lvert S_b-L\right\rvert\\
&\quad+\left\lvert L\left(A-1\right)+B\right\rvert\\
&<2\cdot\frac{\varepsilon}4+\frac{\varepsilon}2
=\varepsilon.
\end{aligned}
$$ {numbered=false}

若 $L=+\infty$，给定 $M>0$，先选 $b$ 使 $\left(a,b\right)$ 上的导数比大于 $2\left(M+1\right)$。于是 $S_b>2\left(M+1\right)$。再让 $x$ 充分靠近 $a$，使 $A>1/2$ 且 $\left\lvert B\right\rvert<1$。由 @ref(eq-calc-anchor-recover) 得函数比大于 $M$。若 $L=-\infty$，对 $-f$ 和 $g$ 应用刚证的结论即可。左极限时取 $b<x<a$，中值点落在 $\left(b,x\right)$，其余估计不变。

**无穷远处**　按 @ref(prop-calc-reciprocal-input, text="倒数换元")，令 $x=\sigma/t$，其中 $t\to0^+$，$\sigma=1$ 对应正无穷远，$\sigma=-1$ 对应负无穷远。记 $F\left(t\right)=f\left(x\right)$、$G\left(t\right)=g\left(x\right)$。由 @ref(thm-calc-chain-rule, text="链式法则")，

$$
\begin{aligned}
F'\left(t\right)&=f'\left(x\right)\frac{-\sigma}{t^2},\\
G'\left(t\right)&=g'\left(x\right)\frac{-\sigma}{t^2}\ne0.
\end{aligned}
$$ {numbered=false}

约去公共因子后，导数比的值不变。两种情形的函数极限假设也随换元保留。对 $F,G$ 用刚证的右极限结论，再换回 $x$ 即可。这里同样允许无穷极限，因为对每个 $R>0$，$0<t<1/R$ 恰好对应指定方向上 $\left\lvert x\right\rvert>R$，对输出的大小要求不变。

最后，由 @ref(prop-calc-one-sided, text="左右极限的判据") 可合并相同的有限极限。对于同号的无穷极限，给定同一个界限，取两侧所选半径中较小的一个即可。
:::

### 从图上看固定点的影响

把 $g$ 当作横坐标，$f$ 当作纵坐标。函数比是原点与曲线上一点的连线斜率，增量比则从另一个固定点起算。两个起点不同，斜率也可能不同。

::: example {#exa-calc-anchor-root title="固定起点怎样影响斜率"}
取 $g\left(x\right)=x$，$f\left(x\right)=2+\sqrt x$，考察 $x\to+\infty$。分母趋于正无穷，导数比 $1/\left(2\sqrt x\right)\to0$，故函数比趋于零。直接把它拆成 $2/x+1/\sqrt x$ 也可验证。

要看清证明中的两个步骤，取 $x>b>0$。有理化后，

$$
\begin{aligned}
S_b\left(x\right)
&=\frac{\sqrt x-\sqrt b}{x-b}\\
&=\frac1{\sqrt x+\sqrt b}<\frac1{2\sqrt b}.
\end{aligned}
$$ {numbered=false}

先选足够大的 $b$，就能控制所有 $x>b$ 的增量比。再由 @ref(eq-calc-anchor-recover) 得

$$
\begin{aligned}
\frac{2+\sqrt x}{x}
&=\left(1-\frac bx\right)S_b\left(x\right)\\
&\quad+\frac{2+\sqrt b}x.
\end{aligned}
$$ {numbered=false}

给定 $\varepsilon>0$，取 $b>1/\varepsilon^2$ 使第一项小于 $\varepsilon/2$。固定 $b$ 后，再取 $x>b$ 且 $x>2\left(2+\sqrt b\right)/\varepsilon$，就使第二项也小于 $\varepsilon/2$。两项均为正，故原比值小于 $\varepsilon$。
:::

![曲线上两点的连线与中间一点处的切线平行，从原点出发的另一条直线到达相同终点](../assets/figures/calc-lhopital-secants.svg) {#fig-calc-lhopital-secants caption="取 b = 1，x = 9。虚线 OP 的斜率为 5/9，实线 BP 的斜率为 1/4。与 BP 平行的切线经过横坐标为 4 的点。"}

::: exercise {#ex-calc-anchor-point title="中值点到哪里去了"}
在 @ref(exa-calc-anchor-root) 中，由 $f'\left(c\right)=S_b\left(x\right)$ 求出 $c$。验证 $b<c<x$，再核对图中的切点。若固定 $b$ 而让 $x\to+\infty$，这个例子中的 $c$ 是否趋于正无穷？

**提示**　先解出 $\sqrt c$。
:::

::: solution {fold="closed"}
由 $1/\left(2\sqrt c\right)=1/\left(\sqrt x+\sqrt b\right)$ 得

$$
\sqrt c=\frac{\sqrt b+\sqrt x}2.
$$ {numbered=false}

右侧严格介于 $\sqrt b$ 与 $\sqrt x$ 之间，平方后得 $b<c<x$。图中 $\sqrt c=2$，故切点为 $\left(4,4\right)$。固定 $b$ 时，$c>x/4$，所以这里确有 $c\to+\infty$。这个结论用到了具体的导数公式，单靠 $b<c<x$ 得不到它。
:::

## 怎样选择计算方法 {#sec-calc-lhopital-method}

### 每求一次导数，重新检查一次条件

洛必达法则比较两个**极限**。它既没有断言 $f/g=f'/g'$，也没有要求对整个商求导。例如 $f\left(x\right)=x^2$、$g\left(x\right)=x$ 时，在 $x\ne0$ 处，函数比是 $x$，导数比是 $2x$，商的导数则是 $1$。

实际计算时，先判断分子和分母各自的趋向，再查分母导数是否在所需的开区间上非零。若得到的导数比仍是未定式，可以化简、换元，或重新核对条件后再用一次法则。写证明时，先确定最后一个比值的极限，再逐层推出原极限。

::: example {#exa-calc-sine-third title="正弦与一次项的差有多大"}
求 $x\to0$ 时 $\left(x-\sin x\right)/x^3$ 的极限。分子、分母都趋于零。对分子、分母分别求导，依次得到

$$
\begin{aligned}
R_0\left(x\right)&=\frac{x-\sin x}{x^3},\\
R_1\left(x\right)&=\frac{1-\cos x}{3x^2},\\
R_2\left(x\right)&=\frac{\sin x}{6x},\\
R_3\left(x\right)&=\frac{\cos x}6.
\end{aligned}
$$ {numbered=false}

前三个商都是 $0/0$ 型。每一步的分子、分母在零附近都可导，三个分母的导数依次是 $3x^2$、$6x$ 和 $6$，在 $x\ne0$ 时全都非零。由余弦的连续性，$R_3\left(x\right)\to1/6$。由 @ref(thm-calc-lhopital) 先得 $R_2$ 的极限为 $1/6$，再依次得到 $R_1$ 和 $R_0$ 的极限都是 $1/6$。

也可算到 $R_1$ 就停下来，用 @ref(eq-calc-cos-gap, text="半角公式给出的极限") 得到相同结果。完全不用导数的做法见 @ref(ex-calc-177)。
:::

这里能求正弦的导数，是因为第一篇已从单位圆上的夹逼证明了 $\sin x/x\to1$。若在第一次证明这个极限时就把导数比写成 $\cos x$，会用到本身依赖该极限的 @ref(sec-calc-elementary-derivatives, text="求导公式")，造成循环论证。

::: exercise {#ex-calc-lhopital-stop title="能否再用一次洛必达法则"}
当 $x\to0$ 时，求 $\left(x+x^2\right)/\left(x+3x^2\right)$ 的极限。若把分子和分母都求两次导数再相除，会得到什么？问题出在哪里？

**提示**　看第一次求导后两部分各自的极限。
:::

::: solution {fold="closed"}
原式是 $0/0$ 型。分母的导数 $1+6x$ 在 $\left\lvert x\right\rvert<1/6$ 时为正。第一次得到的导数比为

$$
\frac{1+2x}{1+6x}\to1.
$$ {numbered=false}

故原极限为 $1$，约去 $x$ 也能验证。此时分子和分母都趋于 $1$，不满足法则的任何一种极限假设。再求导得到的 $2/6=1/3$ 与原极限不同。
:::

### 趋近方向决定符号

::: example {#exa-calc-lhopital-sides title="两个无穷极限能否合并"}
考察 $x\to0$ 时的 $\left(\mathrm e^x-1\right)/x^2$。两侧都是 $0/0$ 型，在去心邻域内分母的导数 $2x$ 非零。导数比为 $\mathrm e^x/\left(2x\right)$。分子趋于 $1$，故在零附近大于 $1/2$，这个比值的绝对值大于 $1/\left(4\left\lvert x\right\rvert\right)$。符号由 $x$ 决定。分别应用法则得

$$
\begin{aligned}
\lim_{x\to0^+}\frac{\mathrm e^x-1}{x^2}&=+\infty,\\
\lim_{x\to0^-}\frac{\mathrm e^x-1}{x^2}&=-\infty.
\end{aligned}
$$ {numbered=false}

原商的绝对值趋于正无穷，原商没有共同的双侧极限。这里也可先提出 $1/x$，再用 $\left(\mathrm e^x-1\right)/x\to1$ 检查符号。
:::

::: exercise {#ex-calc-lhopital-infinity title="自变量趋于负无穷"}
求 $\displaystyle\lim_{x\to-\infty}x^2\mathrm e^x$。若直接把两个因子各自的极限相乘，缺少什么信息？

**提示**　把指数因子放进分母，使分母趋于正无穷。
:::

::: solution {fold="closed"}
一个因子趋于正无穷，另一个趋于零，单凭这两点无法比较增长和衰减的速度。改写为 $x^2/\mathrm e^{-x}$，分母趋于正无穷。两次求导后所得的商依次为

$$
\frac{2x}{-\mathrm e^{-x}},\qquad
\frac2{\mathrm e^{-x}}.
$$ {numbered=false}

两个步骤中分母的绝对值都趋于正无穷，分母导数处处非零。最后一个商趋于零，故前一个商和原式也都趋于零。
:::

### 把差、积与幂化为商

对于 @ref(sec-calc-limit-computations, text="其他未定式")，先找出需要比较的两个量。处理乘积，可以把一个非零因子的倒数放到分母。处理差，通分常能把抵消的部分收进同一个分子。处理变指数幂，要先检查底数为正，再看取对数后得到的乘积。

::: example {#exa-calc-lhopital-subtract title="通分后再估计两个倒数的差"}
考察 $x\to0$ 时的差

$$
D\left(x\right)=\frac1x-\frac1{\mathrm e^x-1}.
$$ {numbered=false}

从右侧看，两个倒数都趋于正无穷。从左侧看，二者都趋于负无穷。对 $x\ne0$，由指数函数的严格递增性，$\mathrm e^x-1\ne0$。通分后，把分母中的两个一阶量各除以 $x$，得

$$
\begin{aligned}
D\left(x\right)
&=\frac{\mathrm e^x-1-x}{x\left(\mathrm e^x-1\right)}\\
&=\frac{\mathrm e^x-1-x}{x^2}
\cdot\frac{x}{\mathrm e^x-1}.
\end{aligned}
$$ {numbered=false}

第二个因子由 @ref(prop-calc-important-limits) 趋于 $1$。第一个因子是 $0/0$ 型，分母的导数 $2x$ 在去心邻域内非零，且

$$
\frac{\mathrm e^x-1}{2x}\to\frac12.
$$ {numbered=false}

故第一个因子趋于 $1/2$，所求极限为 $1/2$。若在通分前就把 $\mathrm e^x-1$ 换成 $x$，两项会完全抵消。
:::

::: example {#exa-calc-lhopital-power title="底数趋于一时先求对数的极限"}
令 $y=\left(\cos x\right)^{1/x^2}$，考察 $x\to0$。在 $0<\left\lvert x\right\rvert<\pi/2$ 时底数为正，故

$$
\ln y=\frac{\ln\left(\cos x\right)}{x^2}.
$$ {numbered=false}

分子趋于 $\ln1=0$，分母趋于零，且 $2x\ne0$。由链式法则，导数比为

$$
\frac{-\tan x}{2x}
=-\frac12\frac{\sin x}{x}\frac1{\cos x}
\to-\frac12.
$$ {numbered=false}

所以 $\ln y\to-1/2$。由指数函数的连续性，$y\to\mathrm e^{-1/2}$。还可用 @ref(prop-calc-moving-power) 验算，取 $u=\cos x-1$、$v=1/x^2$，由 @ref(eq-calc-cos-gap) 得 $uv\to-1/2$。
:::

::: exercise {#ex-calc-lhopital-tiny-power title="底数与指数都趋于零"}
求 $\displaystyle\lim_{x\to0^+}x^{\sin x}$。能否把指数换成它的极限零，再利用 $x^0=1$ 得出结论？

**提示**　把 $\sin x\ln x$ 写成 $\sin x/x$ 和 $x\ln x$ 的乘积。
:::

::: solution {fold="closed"}
在 $x>0$ 时可取对数。对 $x\ln x=\ln x/\left(1/x\right)$，分母趋于正无穷，导数为 $-1/x^2\ne0$，导数比为 $-x\to0$。故 $x\ln x\to0$。再由 $\sin x/x\to1$ 得

$$
\ln\left(x^{\sin x}\right)
=\frac{\sin x}{x}\cdot x\ln x\to0.
$$ {numbered=false}

取指数得所求极限为 $1$。仅凭指数趋于零不能这样断定。例如当 $0<x<1$ 时，指数 $-1/\ln x$ 也趋于零，但相应的幂恒为 $\mathrm e^{-1}$。
:::

## 法则能判定什么 {#sec-calc-lhopital-limits}

### 分母的绝对值趋于无穷，分子可以振荡

::: example {#exa-calc-lhopital-bounded title="上下振荡的分子"}
令 $x\to+\infty$，考察

$$
\frac{\sin\left(\ln x\right)}x.
$$ {numbered=false}

沿 $x=\mathrm e^{2k\pi}$ 和 $x=\mathrm e^{2k\pi+\pi/2}$，分子分别为 $0$ 和 $1$，因此分子没有极限。分母趋于正无穷，导数恒为 $1$。导数比为 $\cos\left(\ln x\right)/x$，其绝对值不超过 $1/x$，故由洛必达法则得原极限为零。

这个例子还可以省去求导。原商的绝对值本来就不超过 $1/x$。若把分子换成 $\sin x$，夹逼仍然适用，导数比却变成了没有极限的 $\cos x$。
:::

### 导数比的极限不存在时

::: example {#exa-calc-lhopital-waves title="平均变化率趋于一，瞬时变化率仍在振荡"}
一个质点从位置零出发，时刻 $t$ 的位置为 $s\left(t\right)=t+\sin t$。从起点到时刻 $t>0$ 的平均速度和该时刻的瞬时速度分别为

$$
\begin{aligned}
\frac{s\left(t\right)}t&=1+\frac{\sin t}t,\\
s'\left(t\right)&=1+\cos t.
\end{aligned}
$$ {numbered=false}

由于 $\left\lvert\sin t\right\rvert\leq1$，平均速度与 $1$ 的距离不超过 $1/t$，故 $t\to+\infty$ 时平均速度趋于 $1$。但在时刻 $2k\pi$ 和 $\left(2k+1\right)\pi$，瞬时速度分别为 $2$ 和 $0$，其中 $k$ 为正整数。

若对 $s\left(t\right)/t$ 试用洛必达法则，所得导数比恰为瞬时速度。这个比值没有极限，只能说明 @ref(thm-calc-lhopital) 的前提未满足。原商仍然可以有极限。
:::

![平均速度被两条趋近一的曲线夹住，瞬时速度始终在零与二之间振荡](../assets/figures/calc-lhopital-waves.svg) {#fig-calc-lhopital-waves caption="横轴从 π 开始。浅色带是平均速度的上下界围成的区域。每到 π 的整数倍，平均速度都等于 1，瞬时速度却交替取 0 和 2。"}

::: exercise {#ex-calc-lhopital-reverse title="零比零型的反例"}
令 $f\left(x\right)=x+x^2\sin\left(1/x\right)$、$g\left(x\right)=x$，其中 $x\ne0$。在 $x\to0$ 时，判断函数比和导数比是否有极限。

**提示**　先约去公因子。检验导数比时，令 $1/x$ 依次为偶数倍与奇数倍的 $\pi$。
:::

::: solution {fold="closed"}
由夹逼可知 $f\left(x\right)\to0$。约去 $x$ 后，

$$
\frac{f\left(x\right)}{g\left(x\right)}
=1+x\sin\left(1/x\right)\to1.
$$ {numbered=false}

对分子用乘积法则和链式法则，得

$$
\begin{aligned}
\frac{f'\left(x\right)}{g'\left(x\right)}
&=1+2x\sin\left(1/x\right)\\
&\quad-\cos\left(1/x\right).
\end{aligned}
$$ {numbered=false}

令 $x=1/\left(n\pi\right)$，其中 $n$ 为正整数。偶数 $n$ 时比值为零，奇数 $n$ 时为 $2$，故连右极限也不存在。
:::

### 为什么要检查整个区间

补值或选定 $b$ 之后，证明的关键都是在两点之间应用柯西中值定理。若 $g'$ 在其中可以取零，@ref(eq-calc-cauchy-cross, text="乘积形式") 给出的点可能恰好满足 $f'=g'=0$。此时无法相除。即使导数比在它有定义的地方可以约分，约分所得的极限也未必能用来判断函数比。一个具体构造见 @ref(ex-calc-226)。

先做 @ref(ex-calc-6) 和 @ref(ex-calc-219) 至 @ref(ex-calc-222)，练习选择趋向、变形和判断何时停止求导。再做 @ref(ex-calc-223) 至 @ref(ex-calc-226)，检验增长速度、误差界及法则的假设。@ref(ch-lab-01-mathematical-analysis, text="导数与微分实验") 第 13–15 组分别考察对数误差、两种斜率与振荡速度。

本章从导数比得到函数比的极限。若已知导数在整个区间上的符号，又能怎样判断函数在哪里增大、在哪里减小？下一章从 @ref(eq-calc-mvt-increment, text="函数增量与导数的关系") 研究 @ref(sec-calc-function-behavior, text="函数的单调性与极值")。
