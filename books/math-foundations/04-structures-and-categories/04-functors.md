---
id: ch-cat-functors
title: 函子与自然变换
---

# 函子与自然变换

给定集合 $X$，可以把它换成所有名单组成的 $\mathcal P\left(X\right)$。给定函数 $f\colon X\to Y$，又可以把它换成取像的函数 $f_*$。这两种替换互相配合，才能把一整张由集合和函数组成的图变成名单之间的图。

## 函子同时作用于对象和态射 {#sec-cat-functor}

::: definition {#def-cat-functor title="协变函子"}
函子 $F\colon\mathcal C\to\mathcal D$ 给每个对象 $X$ 指定对象 $F\left(X\right)$，给每个态射 $f\colon X\to Y$ 指定态射 $F\left(f\right)\colon F\left(X\right)\to F\left(Y\right)$，且满足

$$
\begin{aligned}
F\left(1_X\right)&=1_{F\left(X\right)},\\
F\left(g\circ f\right)&=F\left(g\right)\circ F\left(f\right).
\end{aligned}
$$ {numbered=false}
:::

::: example {#ex-cat-forgetful title="把偏序暂时放在一边"}
遗忘函子 $U\colon\mathbf{Pos}\to\mathbf{Set}$ 把偏序集送到底集，把保序映射送到其底层函数。恒等函数和复合的计算方式都没有改变。

@ref(ex-cat-bijective-monotone) 中从离散偏序到链的映射，经 $U$ 后成为集合的同构。可见只看底层函数有时无法判断原来的映射是否为同构。
:::

::: proposition {#prop-cat-powerset title="取直接像给出幂集函子"}
把 $X$ 送到 $\mathcal P\left(X\right)$，把 $f$ 送到 $f_*$，得到函子 $\mathcal P\colon\mathbf{Set}\to\mathbf{Set}$。
:::

::: proof
恒等映射把每个子集原样送回。设 $X\xrightarrow{f}Y\xrightarrow{g}Z$。对任意 $S\subseteq X$，有

$$
\begin{aligned}
\left(g\circ f\right)_*\left(S\right)
&=\left\{g\left(f\left(x\right)\right)\mid x\in S\right\}\\
&=\left\{g\left(y\right)\mid y\in f_*\left(S\right)\right\}\\
&=g_*\left(f_*\left(S\right)\right).
\end{aligned}
$$ {numbered=false}

因此两种从 $\mathcal P\left(X\right)$ 到 $\mathcal P\left(Z\right)$ 的函数相等。
:::

在 @ref(ex-cat-composition) 中，先查组再查教室和直接查教室，正是这个等式的两边。若还保留每个幂集上的并与空集，根据 @ref(ex-cat-direct)，同样的构造可把目标范畴改成 $\mathbf{Mon}$。

## 原像与反变函子 {#sec-cat-contravariant}

把范畴 $\mathcal C$ 中的箭头全部反向，同时反转复合的顺序，得到**对偶范畴**（opposite category） $\mathcal C^{\mathrm{op}}$。从 $\mathcal C^{\mathrm{op}}$ 到 $\mathcal D$ 的函子也叫从 $\mathcal C$ 到 $\mathcal D$ 的**反变函子**（contravariant functor）。

::: example {#ex-cat-preimage-functor title="从一间教室查回名单"}
给定 $X\xrightarrow{f}Y\xrightarrow{g}Z$，记 $f^*\colon\mathcal P\left(Y\right)\to\mathcal P\left(X\right)$ 为取原像的函数。同理，$g^*$ 把 $Z$ 的子集送到 $Y$ 的子集。沿用 @ref(ex-cat-composition) 的分组和教室安排，从教室 $101$ 反查同学，依次得到

$$
\{101\}\xrightarrow{g^*}\{r\}\xrightarrow{f^*}\{a,b\}.
$$ {numbered=false}

若改查教室 $102$，第一步得到 $\{s\}$，第二步得到空集，因为没有同学分到 $s$ 组。一般地，对任意 $W\subseteq Z$ 和 $x\in X$，有

$$
\begin{aligned}
x\in\left(g\circ f\right)^*\left(W\right)
&\iff g\left(f\left(x\right)\right)\in W\\
&\iff f\left(x\right)\in g^*\left(W\right)\\
&\iff x\in f^*\left(g^*\left(W\right)\right),
\end{aligned}
$$ {numbered=false}

所以 $\left(g\circ f\right)^*=f^*\circ g^*$。恒等函数下每个子集的原像等于自身。这样就得到了一个反变函子。
:::

| 构造 | 对象 $X$ 变成 | 箭头 $f\colon X\to Y$ 变成 |
| --- | --- | --- |
| 直接像 | $\mathcal P\left(X\right)$ | $f_*\colon\mathcal P\left(X\right)\to\mathcal P\left(Y\right)$ |
| 原像 | $\mathcal P\left(X\right)$ | $f^*\colon\mathcal P\left(Y\right)\to\mathcal P\left(X\right)$ |

只说明对象怎样变化，还无法区分这两个构造。

## 单元素集映射与自然变换 {#sec-cat-natural}

把每位同学 $x$ 写成一张单人名单 $\left\{x\right\}$，记此函数为 $\eta_X$。在小组集合上也可以这样做。先查组再写成单组名单，还是先写成单人名单再查组？

![单元素集合构造的自然性方块，两条路线从 X 到幂集 P(Y)](../assets/figures/cat-singleton.svg) {#fig-cat-singleton caption="上边和下边分别把对象写成单元素集合。左边对个人查组，右边对整张名单取像。"}

::: definition {#def-cat-natural title="自然变换"}
设 $F,G\colon\mathcal C\to\mathcal D$ 是两个函子。从 $F$ 到 $G$ 的自然变换 $\eta\colon F\Rightarrow G$ 给每个对象 $X$ 指定一个态射 $\eta_X\colon F\left(X\right)\to G\left(X\right)$，称为该对象处的**分量**（component）。要求每个态射 $f\colon X\to Y$ 都满足自然性等式 [@leinster-basic]。

$$
G\left(f\right)\circ\eta_X
=\eta_Y\circ F\left(f\right).
$$ {#eq-cat-natural}

这里 $\Rightarrow$ 连接两个函子，表示自然变换。若自然变换的每个分量都是同构，就称它为**自然同构**（natural isomorphism）。
:::

为什么各分量的逆也能组成自然变换？假设 $\eta$ 满足自然性且每个 $\eta_X$ 可逆。在自然性等式两端同时左复合 $\eta_Y^{-1}$、右复合 $\eta_X^{-1}$，由结合律和逆态射的定义得到

$$
\begin{aligned}
\eta_Y^{-1}\circ G(f)
&=\eta_Y^{-1}\circ G(f)\circ\eta_X\circ\eta_X^{-1}\\
&=\eta_Y^{-1}\circ\eta_Y\circ F(f)\circ\eta_X^{-1}\\
&=F(f)\circ\eta_X^{-1}.
\end{aligned}
$$ {numbered=false}

这正是逆分量族从 $G$ 到 $F$ 的自然性等式。推导的第二行用到了原来的自然性，因此仅有逐个分量可逆还不够。

::: example {#ex-cat-singleton title="沿方块的两边各走一次"}
令 $F$ 为把每个集合和函数都保持原样的恒等函子，$G=\mathcal P$。在 @ref(fig-cat-singleton) 中，设 $f$ 把同学 $a$ 分到 $r$ 组。从 $a$ 出发，两条路线分别为

$$
\begin{aligned}
a&\longmapsto\left\{a\right\}\longmapsto\left\{r\right\},\\
a&\longmapsto r\longmapsto\left\{r\right\}.
\end{aligned}
$$ {numbered=false}

对任意集合之间的函数 $f$ 和任意 $x\in X$，两条路都给出 $\left\{f\left(x\right)\right\}$。故 $\eta$ 是自然变换。它的分量永远取不到空集，因而不是自然同构。
:::

::: example {#ex-cat-nonnatural title="从出勤名单改查缺席名单"}
试把每个幂集上的取补函数 $c_X$ 作为 $\mathcal P\Rightarrow\mathcal P$ 的分量。每个 $c_X$ 单独看都是双射。令 $X=\left\{a,b\right\}$、$Y=\left\{r,s\right\}$，$f\colon X\to Y$ 把两人都送到 $r$ 组。测试空名单。

$$
\begin{aligned}
f_*\left(c_X\left(\varnothing\right)\right)&=\left\{r\right\},\\
c_Y\left(f_*\left(\varnothing\right)\right)&=\left\{r,s\right\}.
\end{aligned}
$$ {numbered=false}

两条路对无人加入的 $s$ 组处理不同。即使每个分量都有逆，整族函数仍可能不满足自然性。
:::

::: example {#ex-cat-complement-natural title="换成原像，取补就自然了"}
令 $H$ 是取原像的反变幂集函子。要检验自然性，先沿反向箭头写下起点。任取 $T\subseteq Y$，由 @ref(prop-sets-preimage-ops) 有

$$
\begin{aligned}
f^*\left(c_Y\left(T\right)\right)
&=f^{-1}\left(Y\setminus T\right)\\
&=X\setminus f^{-1}\left(T\right)\\
&=c_X\left(f^*\left(T\right)\right).
\end{aligned}
$$ {numbered=false}

这次两条路径都找出没有分到 $T$ 中任何一组的人。每个分量的逆仍是取补本身，因此得到自然同构 $c\colon H\Rightarrow H$。
:::

## 函子的保持性质 {#sec-cat-functor-iso}

::: theorem {#thm-cat-functor-iso title="函子保持同构"}
若 $f$ 的逆为 $g$，则 $F\left(f\right)$ 的逆为 $F\left(g\right)$。
:::

::: proof
将函子作用到一条逆等式上，得到

$$
\begin{aligned}
F\left(g\right)\circ F\left(f\right)
&=F\left(g\circ f\right)\\
&=F\left(1_X\right)\\
&=1_{F\left(X\right)}.
\end{aligned}
$$ {numbered=false}

交换 $f,g$ 的角色得到另一条等式。
:::

::: exercise {#ex-cat-functor-bijection title="重新编号后的名单"}
若 $f\colon X\to Y$ 是双射，利用上述定理写出 $f_*$ 的逆，再说明它与 $f^*$ 的关系。
:::

::: solution {fold="closed"}
幂集函子把 $f^{-1}$ 送到 $\left(f^{-1}\right)_*$，这就是 $f_*$ 的逆。对每个 $T\subseteq Y$，将 $T$ 的元素逐个用逆函数送回去，恰好得到所有被 $f$ 送进 $T$ 的元素，因此 $\left(f^{-1}\right)_*=f^*$。
:::
