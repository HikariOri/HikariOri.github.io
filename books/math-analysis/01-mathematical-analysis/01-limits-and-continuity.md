---
id: ch-calc-limits
title: 实数的完备性与确界原理
---

# 实数的完备性与确界原理

将一条长为 $1$ 的线段按 $x:1$ 分成两段。允许 $x=0$，此时第一段退化成一个点。第一段的长度是

$$
f\left(x\right)=\frac{x}{1+x},\qquad x\geq 0.
$$ {numbered=false}

取 $x=9$，这一段占全长的 $90\%$。取 $x=99$，它就占 $99\%$。无论怎样选取有限的 $x$，第二段总有正的长度。能否给出第一段长度的**最小上界**？

这个问题有两面。要证明一个数是上界，得控制所有取值。要排除一个更小的上界，只需找出一个超过它的取值。这两种要求合起来，正是分析中常用的确界逼近法。

## 从函数的取值到实数集的界 {#sec-calc-functions}

### 定义域、陪域与值域

对 @ref(math-foundations::def-sets-function, text="映射") $f\colon X\to Y$，定义域（domain）$X$ 规定允许输入什么，陪域（codomain）$Y$ 规定输出应当落在哪里。实际取到的全部值组成**值域**（range），即定义域的 @ref(math-foundations::def-sets-image-preimage, text="像")

$$
f\left(X\right)=\left\{f\left(x\right)\mid x\in X\right\}.
$$ {numbered=false}

::: example {#exa-calc-length-range title="分段长度能取哪些值"}
把章首的函数看作从 $\left[0,+\infty\right)$ 到 $\RR$ 的映射。它的值域恰为 $\left[0,1\right)$。

**限制输出**　因为 $1+x>0$，所以 $f\left(x\right)\geq 0$。再看第二段的长度

$$
1-f\left(x\right)=\frac{1}{1+x}>0.
$$ {#eq-calc-length-gap}

因此 $f\left(x\right)<1$。

**反求输入**　给定 $0\leq y<1$，将 $y=x/\left(1+x\right)$ 改写成 $x\left(1-y\right)=y$。由于 $1-y>0$，可取

$$
x=\frac{y}{1-y}\geq 0.
$$ {numbered=false}

代回得 $1+x=1/\left(1-y\right)$，从而 $f\left(x\right)=y$。区间内每个值都能取到。
:::

同一个公式若只允许 $0\leq x\leq 9$，反求的输入还必须满足 $y/\left(1-y\right)\leq 9$，即 $y\leq 9/10$。这时值域是 $\left[0,9/10\right]$，右端点能够取到。

### 实函数和向量值函数

实值函数的输出可以直接比较大小。输出若是一个向量，通常要先说明比较的是哪个分量、长度还是沿某个方向的投影。@ref(tab-calc-func-types) 按输入、输出的维数列出四类常见映射。实际定义域也可以只是相应空间的一部分。

::: table {#tab-calc-func-types caption="输入、输出的维数与几何对象"}
| 映射类型 | 空间 | 例子 |
| --- | --- | --- |
| 一元实函数 | $\RR\to\RR$ | 平方函数 |
| 多元实函数 | $\RR^n\to\RR$ | 温度场 |
| 单参数向量值函数 | $\RR\to\RR^m$ | 空间轨迹 |
| 多元向量值函数 | $\RR^n\to\RR^m$ | 坐标变换 |
:::

例如一元函数 $y=x^2$ 的图像是平面上的抛物线，而高度 $z=x^2+y^2$ 给出一个标量场（scalar field）。同一高度的点在平面上形成等值集。当高度为 $1$ 时，方程 $x^2+y^2=1$ 隐式地描述一个圆。在上半圆可显式地写出 $y=\sqrt{1-x^2}$，在下半圆须取另一支。整个圆无法用一个关于 $x$ 的单值函数表示，却可以用一个参数描出。

给圆周运动再加上竖直方向的匀速运动，就得到螺旋线

$$
\mathbf r\left(t\right)=
\begin{bmatrix}
\cos t\\ \sin t\\ t
\end{bmatrix},
\qquad t\in\RR.
$$ {numbered=false}

这里的参数是时间。若给空间中每个位置指定该处的速度向量，得到的则是速度场。速度场和力场都是向量场（vector field）的例子。

表示方式也可以随输入而变。例如绝对值函数在 $x\geq 0$ 时取 $x$，在 $x<0$ 时取 $-x$，这是分段表示。幂、指数、对数、三角函数及其反函数可以通过复合得到新函数。写 $\left(f\circ g\right)\left(x\right)=f\left(g\left(x\right)\right)$ 时要检查内层的输出能否作为外层的输入。要在整个陪域上定义反函数，还须检查 @ref(math-foundations::prop-sets-bijection-inverse, text="双射条件")。例如章首的函数以 $\RR$ 为陪域时并不满射，改以 $\left[0,1\right)$ 为陪域后，反求输入的公式就给出了反函数。

### 上界与最大值

下文在实数的通常次序下比较大小。一般偏序集中的定义见 @ref(math-foundations::sec-sets-bounds, text="极大元、最大元与上确界")。

::: definition {#def-calc-bounds title="上界、下界与有界集"}
设 $S\subseteq\RR$。若对每个 $x\in S$ 都有 $x\leq u$，称实数 $u$ 是 $S$ 的一个**上界**（upper bound）。若对每个 $x\in S$ 都有 $\ell\leq x$，称实数 $\ell$ 是 $S$ 的一个**下界**（lower bound）。

有上界的集合称为上有界集，有下界的集合称为下有界集。二者兼有时称为**有界集**（bounded set）。
:::

若上界 $u$ 还属于 $S$，它就是 $S$ 的**最大值**（maximum），记作 $\max S$。类似地，属于 $S$ 的下界是**最小值**（minimum），记作 $\min S$。函数在给定定义域上的界和最值，都是对它的值域而言的。

::: definition {#def-calc-sup-inf title="上确界与下确界"}
若实数 $s$ 是 $S$ 的上界，并且对 $S$ 的每个上界 $u$ 都有 $s\leq u$，称 $s$ 为 $S$ 的**上确界**（supremum），记作 $s=\sup S$。

若实数 $t$ 是 $S$ 的下界，并且对 $S$ 的每个下界 $\ell$ 都有 $\ell\leq t$，称 $t$ 为 $S$ 的**下确界**（infimum），记作 $t=\inf S$。
:::

如果 $s$ 和 $s'$ 都是最小上界，前者的最小性给出 $s\leq s'$，后者的最小性给出 $s'\leq s$，故 $s=s'$。下确界同样唯一。若 $S$ 有最大值 $m$，则每个上界都不小于元素 $m$，而 $m$ 自己也是上界，所以 $m=\sup S$。反过来，只有当 $\sup S\in S$ 时，上确界才是最大值。

![两个区间的右端点分别为空心和实心，所有上界都从一开始向右延伸](../assets/figures/calc-sup-endpoints.svg) {#fig-calc-sup-endpoints caption="前两行是两个值域，第三行是它们共有的上界集。把 1 添进值域改变了最大值的存在性，却没有改变上界集。"}

::: example {#exa-calc-endpoint title="怎样排除所有小于一的上界"}
对 @ref(fig-calc-sup-endpoints) 中的 $S=\left[0,1\right)$，每个 $u\geq 1$ 都是上界。要排除 $u<1$，分两种情况。

- 若 $u<0$，元素 $0$ 就超过了它。
- 若 $0\leq u<1$，中点 $x=\left(u+1\right)/2$ 满足 $u<x<1$，所以 $x\in S$ 且 $x>u$。

因此全部上界组成 $\left[1,+\infty\right)$。这个上界集有最小值 $1$，原集合却没有最大值。若把 $1$ 添入 $S$，以上每个上界仍是上界，每个反例也依然有效。
:::

::: exercise {#ex-calc-bound-test title="逐点严格小于与统一上界"}
实值函数 $g$ 在非空集合 $D$ 上处处满足 $g\left(x\right)<1$。能否断言它有某个严格小于 $1$ 的上界？

**提示**　试把章首的第二段长度限制在一个固定的正数以上。
:::

::: solution {fold="closed"}
不能。章首函数的值域是 $\left[0,1\right)$，上例已经排除了每一个 $u<1$。

若有这样的上界 $u$，令 $d=1-u>0$，就会对一切输入都有 $1-g\left(x\right)\geq d$。题设只保证每个输入各自有正的差距，未给出对所有输入都适用的正下界。
:::

## 确界的存在与逼近 {#sec-calc-supremum}

### 实数的完备性

一个域若配有与加法、乘法相容的全序，就称为有序域（ordered field）。这里相容指两边同加一个数保持次序，两个正数的乘积仍为正数。实数和有理数都满足这些要求。若一个有序域中每个非空且上有界的子集都在该域内有上确界，就称它具有**序完备性**（order completeness）。

::: axiom {#ax-calc-completeness title="实数的完备性（上确界原理）"}
若 $S\subseteq\RR$ 非空且上有界，则存在实数 $s=\sup S$。
:::

把实数作为完备有序域引入时，这是起点 [@rudin-pma]。若从有理数构造实数，@ref(math-foundations::thm-num-cut-complete, text="分割的确界原理") 已用分割的并证明了这一性质。下文只使用这个结论。

两个假设各有作用。空集的每一个实数上界 $u$ 都可以换成更小的 $u-1$，因为空集中没有元素会超过它。全体实数则连一个实数上界也没有，给出任何候选值 $u$，元素 $u+1$ 就能将它排除。除非另行指明，下文都在实数中取确界。

::: proposition {#prop-calc-bound-duality title="取相反数交换上界与下界"}
令 $-S=\left\{-x\mid x\in S\right\}$。若 $S$ 非空且下有界，则它有下确界，且

$$
\inf S=-\sup\left(-S\right).
$$ {#eq-calc-inf-sup}
:::

::: proof
若 $\ell$ 是 $S$ 的下界，则每个 $x\in S$ 都满足 $-x\leq-\ell$。因而 $-S$ 非空且上有界，由 @ref(ax-calc-completeness) 可取 $b=\sup\left(-S\right)$。

**下界**　对每个 $x\in S$ 有 $-x\leq b$，即 $-b\leq x$。

**最大性**　任取 $S$ 的下界 $\ell$，则 $-\ell$ 是 $-S$ 的上界，故 $b\leq-\ell$，即 $\ell\leq-b$。因此 $-b$ 是最大的下界。
:::

若从下确界原理出发，对非空且上有界的 $S$ 取 $c=\inf\left(-S\right)$，则 $c\leq-x$ 给出 $x\leq-c$。任一上界 $u$ 又满足 $-u\leq c$，即 $-c\leq u$。故 $-c=\sup S$，两个原理等价。

### 用误差检验最小性

怎样证明一个猜出的上界已经不能再小？把它向左移任意一段正距离 $\varepsilon$。若移到的新位置仍是上界，原来的猜测就偏大了。

::: theorem {#thm-calc-sup-approx title="确界的逼近刻画"}
设 $\varnothing\ne S\subseteq\RR$。实数 $s$ 等于 $\sup S$ 当且仅当以下两个条件同时成立。

1. 对每个 $x\in S$ 都有 $x\leq s$。
2. 对每个 $\varepsilon>0$，都存在 $x\in S$ 使

$$
s-\varepsilon<x\leq s.
$$ {#eq-calc-sup-approx}

同理，$t=\inf S$ 当且仅当 $t$ 是下界，且对每个 $\varepsilon>0$ 都能找到 $x\in S$ 使 $t\leq x<t+\varepsilon$。
:::

::: proof
**必要性**　设 $s=\sup S$。第一条就是上界的定义。任给 $\varepsilon>0$，因为 $s-\varepsilon<s$，所以 $s-\varepsilon$ 不可能是上界。否定「每个 $x\in S$ 都满足 $x\leq s-\varepsilon$」，便得到某个 $x\in S$ 满足 $x>s-\varepsilon$。再用第一条得到右端的不等式。

**充分性**　设两条都成立。若有上界 $u<s$，就选 $\varepsilon=s-u>0$。第二条给出一个 $x\in S$，使得

$$
x>s-\varepsilon=u,
$$ {numbered=false}

这与 $u$ 是上界矛盾。因此每个上界都不小于 $s$。

对 $-S$ 应用刚证的结论，令 $s=-t$，把 $-t-\varepsilon<-x\leq-t$ 各项取相反数，就得到下确界的刻画。
:::

右端允许取等号。若 $S=\left\{3\right\}$，对任何正误差都可以选同一个元素 $3$。若把右端写成严格不等号，就会漏掉这个集合。

::: example {#exa-calc-length-epsilon title="按允许的误差选择分段比例"}
回到 @ref(eq-calc-length-gap)。不必先求出整个值域，也能直接证明长度的上确界是 $1$。首先 $1$ 是上界。再把允许的误差 $\varepsilon>0$ 代入第二段长度的要求，得到

$$
\begin{aligned}
\frac{1}{1+x}<\varepsilon
&\ \Leftrightarrow\ 1+x>\frac{1}{\varepsilon}\\
&\ \Leftrightarrow\ x>\frac{1}{\varepsilon}-1.
\end{aligned}
$$ {numbered=false}

取 $x=1/\varepsilon$ 就一定可行。例如要求误差严格小于 $1/100$ 时，$x=99$ 恰好落在边界上，任何 $x>99$ 都满足要求，例如取 $x=100$，误差为 $1/101$。由 @ref(thm-calc-sup-approx)，上确界是 $1$。
:::

这里的选择次序很重要。给定误差后再选 $x$，允许不同误差用不同的输入。如果要求一个固定的 $x$ 对所有正误差都有效，那么只要 $f\left(x\right)<1$，取 $\varepsilon=1-f\left(x\right)$ 就会使严格不等式失效。这一更强的要求等价于取到上界 $1$。

::: exercise {#ex-calc-sup-half title="只验证逼近条件够吗"}
对 $S=\left[0,2\right]$ 和 $s=1$，验证 @ref(eq-calc-sup-approx) 对每个正误差都能成立。为什么还不能把 $1$ 作为上确界？

**提示**　分别考察 $S$ 中的 $1$ 和 $2$。
:::

::: solution {fold="closed"}
任给 $\varepsilon>0$，选 $x=1$，就有 $1-\varepsilon<x\leq 1$。但 $2\in S$ 且 $2>1$，所以 $1$ 不是上界。集合的最大值为 $2$，故上确界也为 $2$。
:::

## 整数的无界性与有理数的稠密性 {#sec-calc-archimedean}

章首的比例可以取任意非负实数。若只允许取整数，误差还能任意小吗？这取决于正整数能否超过任意指定的实数。约定 $\NN$ 含 $0$，用 $\NN^+$ 表示正整数集。

::: theorem {#thm-calc-archimedean title="阿基米德性质"}
对任意 $y\in\RR$，存在 $n\in\NN^+$ 使 $n>y$。等价地，对任意 $h>0$ 和 $b\in\RR$，存在 $n\in\NN^+$ 使 $nh>b$。
:::

::: proof
假如正整数集上有界，由于它含有 $1$，@ref(ax-calc-completeness) 保证存在 $s=\sup\NN^+$。在 @ref(thm-calc-sup-approx) 中取 $\varepsilon=1$，就有正整数 $n$ 满足

$$
s-1<n\leq s.
$$ {numbered=false}

于是 $n+1>s$，而 $n+1$ 仍是正整数。这与 $s$ 是上界矛盾。因此正整数集上无界，即每个实数 $y$ 都会被某个正整数超过。

对 $h>0$ 取 $y=b/h$，再将 $n>b/h$ 两边乘以 $h$，得到第二种形式。反过来取 $h=1$ 即得第一种形式。
:::

这条性质称为阿基米德性质（Archimedean property）。令 $h=\varepsilon$、$b=1$，得到一个经常使用的选取规则

$$
\forall\varepsilon>0,\;
\exists n\in\NN^+,\;
0<\frac1n<\varepsilon.
$$ {#eq-calc-small-reciprocal}

在章首取 $x=n$，就有 $1/\left(1+n\right)<1/n<\varepsilon$。所以即使把输入限制为非负整数，输出的上确界仍为 $1$。这时值域已经变了，例如 $1/3$ 只能由 $x=1/2$ 产生。

### 严格超过一个实数的最小整数

给定实数 $y$，要选一个严格大于它的整数，又不希望多走一个单位。下面先证明这种选法总能实现。

::: lemma {#lem-calc-integer-step title="相邻整数的定位"}
对每个 $y\in\RR$，存在唯一的 $m\in\ZZ$ 满足

$$
m-1\leq y<m.
$$ {#eq-calc-integer-step}
:::

::: proof
**存在性**　由 @ref(thm-calc-archimedean) 取正整数 $k>-y$，使 $y+k>0$。再用一次该定理，知大于 $y+k$ 的正整数构成非空集合。由正整数的良序性，这个集合有最小元 $p$。

若 $p=1$，则 $p-1=0<y+k$。若 $p>1$，则正整数 $p-1$ 不能再大于 $y+k$，否则就与 $p$ 的最小性矛盾。两种情形都有

$$
p-1\leq y+k<p.
$$ {numbered=false}

各项减去 $k$，取 $m=p-k$ 即得所求。

**唯一性**　若 $m<m'$ 都满足条件，因为它们是整数，有 $m\leq m'-1$。于是 $y<m\leq m'-1\leq y$，矛盾。
:::

整数 $m-1$ 称为 $y$ 的向下取整（floor），记作 $\left\lfloor y\right\rfloor$。因此严格超过 $y$ 的最小整数是 $\left\lfloor y\right\rfloor+1$。当 $y$ 恰是整数时，这一步仍须加 $1$。

::: theorem {#thm-calc-rational-density title="有理数在实数中稠密"}
若 $a,b\in\RR$ 且 $a<b$，则存在 $q\in\QQ$ 使 $a<q<b$。
:::

::: proof
由 @ref(thm-calc-archimedean) 选正整数 $n$ 使 $n\left(b-a\right)>1$。把区间两端同时乘以 $n$，所得区间的长度严格大于 $1$。

再由 @ref(lem-calc-integer-step) 选整数 $m$ 使 $m-1\leq na<m$。于是

$$
na<m\leq na+1<nb.
$$ {numbered=false}

各项除以 $n>0$，即得 $a<m/n<b$。取 $q=m/n$ 即可。
:::

这种性质称为稠密性（density）。若 $a,b$ 本身是有理数，取中点即可，见 @ref(math-foundations::prop-num-density, text="两个有理数之间的中点")。对于任意两个实数，中点未必是有理数。上面的证明给出了一个可计算的分母和分子。

![区间从负五分之三到负十分之三，放大四倍后包含整数负二，缩回后得到负二分之一](../assets/figures/calc-rational-grid.svg) {#fig-calc-rational-grid caption="下方数轴的读数是上方的 4 倍。先把区间放大到长度超过 1，再选左端点右侧的第一个整数。"}

::: example {#exa-calc-negative-grid title="在负数区间内选一个分数"}
取 $a=-3/5$、$b=-3/10$。区间长度为 $3/10$，取 $n=4$ 就有 $n\left(b-a\right)=6/5>1$。对照 @ref(fig-calc-rational-grid)，放大后的左端点是 $-2.4$，右端点是 $-1.2$。

因为 $-3\leq-2.4<-2$，应取 $m=-2$。除以 $4$ 得

$$
-\frac35<-\frac12<-\frac3{10}.
$$ {numbered=false}

若把 $-2.4$ 向零截断为 $-2$，再加 $1$ 就会得到 $-1$，已经越过右端点。
:::

::: exercise {#ex-calc-short-grid title="网格间距能否恰等于区间长度"}
若将稠密性证明中的 $n\left(b-a\right)>1$ 放宽为 $n\left(b-a\right)\geq 1$，还一定能把分母为 $n$ 的分数放进开区间吗？

**提示**　让两个端点恰好落在相邻的网格点上。
:::

::: solution {fold="closed"}
不能。取 $a=0$、$b=1/3$、$n=3$。此时 $n\left(b-a\right)=1$。若 $0<m/3<1/3$，则整数 $m$ 满足 $0<m<1$，不可能。换一个分母就有可能，例如 $1/4$ 在区间内。
:::

## 平方根与有理数中的缺口 {#sec-calc-root-gap}

考虑同一个集合

$$
S=\left\{q\in\QQ\mid q^2<2\right\}.
$$ {numbered=false}

我们要分别在 $\RR$ 和 $\QQ$ 中寻找它的最小上界。这里并不预先把正平方根当作已经找到的数。先用完备性得到一个实数，再证明它的平方恰为 $2$。

### 用有限次二分估计确界

因为 $1\in S$，且每个 $q\geq 2$ 都满足 $q^2\geq4$，所以 $S$ 非空且以 $2$ 为上界。由 @ref(ax-calc-completeness) 存在

$$
s=\sup_{\RR} S,\qquad 1\leq s\leq 2.
$$ {numbered=false}

沿用 @ref(math-foundations::ex-num-gap, text="有理端点的二分法")。从 $a_0=1$、$b_0=2$ 开始，在第 $k$ 步之后取中点 $c=\left(a_k+b_k\right)/2$。中点是有理数，由 @ref(math-foundations::ex-lang-root-two, text="平方等于二的有理数不存在") 知 $c^2\ne 2$。

- 若 $c^2<2$，取 $a_{k+1}=c$、$b_{k+1}=b_k$。
- 若 $c^2>2$，取 $a_{k+1}=a_k$、$b_{k+1}=c$。

更新后，左端点的平方仍小于 $2$，右端点的平方仍大于 $2$。新区间是原区间的一半。由归纳法，对每个 $k\in\NN$ 都有

$$
\begin{aligned}
1&\leq a_k<b_k\leq2,\\
a_k^2&<2<b_k^2,\\
b_k-a_k&=2^{-k}.
\end{aligned}
$$ {#eq-calc-root-bracket}

左端点 $a_k$ 是 $S$ 中的元素。右端点 $b_k$ 是上界，因为只要 $q\geq b_k>0$，就有 $q^2\geq b_k^2>2$。于是

$$
a_k\leq s\leq b_k.
$$ {numbered=false}

::: example {#exa-calc-root-width title="误差小于百分之一需要几次折半"}
若用左端点近似 $s$，则 $0\leq s-a_k\leq 2^{-k}$。由于 $1/64>1/100$ 而 $1/128<1/100$，仅用区间宽度作保证，第七次折半就够了。下表列出第 $k$ 次折半后宽度为 $2^{-k}$ 的区间。

| $k$ | $a_k$ | $b_k$ |
| ---: | ---: | ---: |
| 3 | $11/8$ | $3/2$ |
| 4 | $11/8$ | $23/16$ |
| 5 | $45/32$ | $23/16$ |
| 6 | $45/32$ | $91/64$ |
| 7 | $181/128$ | $91/64$ |

第七次的中点为 $\left(90+91\right)/128=181/128$。因为 $181^2=32761<32768=2\cdot128^2$，这次更新左端点。若只求接近 $s$，还可以取最后区间的中点，误差至多是宽度的一半。若要求近似值属于 $S$，则左端点已经通过平方检验。
:::

### 为什么确界的平方恰好等于二

::: proposition {#prop-calc-square-sup title="平方小于二的有理数集在实数中的上确界"}
上述实数 $s$ 满足 $s^2=2$，因而 $s=\sqrt{2}$。
:::

::: proof
因为 $a_k,s,b_k$ 都是正数，平方保持次序。于是 $s^2$ 和 $2$ 同在区间 $\left[a_k^2,b_k^2\right]$ 内。由于 $b_k+a_k\leq 4$，利用平方差公式和 @ref(eq-calc-root-bracket) 得

$$
\begin{aligned}
\left\lvert s^2-2\right\rvert
&\leq b_k^2-a_k^2\\
&=2^{-k}\left(b_k+a_k\right)\\
&\leq 4\cdot 2^{-k}.
\end{aligned}
$$ {#eq-calc-square-gap}

这个估计对每个非负整数 $k$ 都成立。若差距 $d=\left\lvert s^2-2\right\rvert$ 为正，按 @ref(thm-calc-archimedean) 取正整数 $k>4/d$。归纳可证 $2^k\geq k+1$。初始时 $2^0=1$，而若第 $k$ 步成立，就有

$$
2^{k+1}\geq 2\left(k+1\right)\geq k+2.
$$ {numbered=false}

所以 $2^k>4/d$，即 $4\cdot 2^{-k}<d$，与 @ref(eq-calc-square-gap) 矛盾。故 $s^2=2$。平方在正半轴上严格递增，所以这个正根唯一。
:::

这个证明只要求能针对一个假定的正差距选出一次足够细的划分。实数 $s$ 的存在早在二分之前就由确界原理保证了。用分割构造同一个实数的过程见 @ref(math-foundations::ex-num-cut-sup, text="一族有理位置的上确界")。

现在可以回头检验 @ref(exa-calc-root-width) 中左端点的实际误差。由于 $a_k>0$ 且 $a_k\leq s$，有

$$
s-a_k<\frac{1}{100}
\ \Leftrightarrow\
\left(a_k+\frac{1}{100}\right)^2>2.
$$ {numbered=false}

第四次和第五次折半后，把左端点分别加上 $1/100$ 再平方，得

$$
\begin{aligned}
\left(\frac{277}{200}\right)^2
&=\frac{76729}{40000}<2,\\
\left(\frac{1133}{800}\right)^2
&=\frac{1283689}{640000}>2.
\end{aligned}
$$ {numbered=false}

左端点只会增大或保持不动，故第五次是实际误差首次小于百分之一的时刻。只看区间宽度要等到第七次，因为这种估计没有用到 $s$ 在区间内偏向哪一端。

### 只允许有理上界时会怎样

::: example {#exa-calc-no-rational-sup title="每个有理上界都能再减小"}
若 $u\in\QQ$ 是 $S$ 的上界，那么把它看作实数，它也仍然是上界。因此 $u\geq s$。但 $s^2=2$ 且 $s\notin\QQ$，只能有 $u>s$。

由 @ref(thm-calc-rational-density)，存在有理数 $v$ 满足 $s<v<u$。每个 $q\in S$ 都满足 $q\leq s<v$，故 $v$ 是一个更小的有理上界。这样就排除了所有可能的最小有理上界。
:::

稠密性保证在两个位置之间还能找到有理数。完备性保证一侧有界的非空集合在相应方向上有确界。在这个例子里，有理数可以逼近分界点，却不包含这个分界点。

::: exercise {#ex-calc-root-restrict title="只保留非负有理数"}
令 $T=\left\{q\in S\mid q\geq 0\right\}$。求 $T$ 在实数中的上、下确界，判断能否取到。若只考虑有理数中的界，结论怎样变化？

**提示**　对比 $S$ 与 $T$ 的全部上界。
:::

::: solution {fold="closed"}
因为 $T\subseteq S$，所以 $S$ 的上界也是 $T$ 的上界。反过来，$1\in T$，故 $T$ 的任意上界至少为 $1$，也能控制从 $S$ 中删去的所有负数。因此两者的上界集相同。

在实数中 $\sup T=\sqrt{2}$，它不属于 $T$。在有理数中 $T$ 没有上确界。在两种数系中 $0$ 都是下界，且 $0\in T$，所以 $\inf T=\min T=0$。
:::

### 从一个元素到整个尾列

若 $a_1\leq a_2\leq\cdots$ 且全体项有上界，取 $s=\sup\left\{a_n\mid n\in\NN^+\right\}$。对每个正误差 $\varepsilon$，逼近刻画只给出一项 $a_N>s-\varepsilon$。单调性使这个估计对所有后续项同时有效。只要 $n>N$，就有

$$
s-\varepsilon<a_N\leq a_n\leq s.
$$ {numbered=false}

下一章的 @ref(thm-calc-mct, text="单调有界收敛定理") 将把这个估计写成数列收敛的证明。学习 @ref(sec-calc-limits, text="数列极限")、@ref(sec-calc-function-limits, text="函数极限") 和 @ref(sec-calc-continuity, text="连续性") 时，还会在 @ref(thm-calc-bw, text="有界列的抽列定理") 和 @ref(thm-calc-ivt, text="介值定理") 中用到实数的完备性。在微积分中，求瞬时速度要考察平均速度的极限，求曲边图形的面积要考察矩形面积之和的极限。两种计算都需要说明极限为何存在 [@apostol-calculus]。

本章的练习从 @ref(ex-calc-141) 开始，@ref(ch-lab-01-real-limits, text="确界与逼近实验") 可用来核对误差边界和二分表。
