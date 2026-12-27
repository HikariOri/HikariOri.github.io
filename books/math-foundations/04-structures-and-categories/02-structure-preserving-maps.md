---
id: ch-cat-maps
title: 保持结构的映射
---

# 保持结构的映射

仍用两位同学的名单。设 $X=\left\{a,b\right\}$，小组集合 $Y=\left\{r,s\right\}$，两位同学都在 $r$ 组。按人名查组的函数 $f\colon X\to Y$ 满足 $f\left(a\right)=f\left(b\right)=r$。

如果周一只有 $a$ 来，周二只有 $b$ 来，两天都有人到场的小组是 $r$。但没有任何一个人两天都来。先按小组汇总会丢失什么信息？

## 同态与运算保持性 {#sec-cat-hom}

::: definition {#def-cat-hom title="幺半群同态与保序映射"}
设 $M,N$ 是幺半群，运算分别为 $\ast,\diamond$，单位元分别为 $e_M,e_N$。若函数 $h\colon M\to N$ 对任意 $x,y\in M$ 满足

$$
\begin{aligned}
h\left(x\ast y\right)&=h\left(x\right)\diamond h\left(y\right),\\
h\left(e_M\right)&=e_N,
\end{aligned}
$$ {numbered=false}

就称 $h$ 为**幺半群同态**（monoid homomorphism）。

另设 $(M,\le_M)$ 与 $(N,\le_N)$ 为偏序集。称对所有 $x,y\in M$ 满足 $x\le_M y\implies h\left(x\right)\le_N h\left(y\right)$ 的映射 $h\colon M\to N$ 为**保序映射**（order-preserving map），也称单调映射。
:::

::: example {#ex-cat-direct title="直接像对并与交的保持性"}
函数 $f$ 作用于一个人。对整张名单取像，得到另一个函数

$$
f_*\colon\mathcal P\left(X\right)\to\mathcal P\left(Y\right),
\qquad S\mapsto f\left(S\right).
$$ {numbered=false}

由 @ref(prop-sets-image-preimage)，$f_*$ 保持并，且空集的像是空集。它是两个并幺半群之间的同态。取 $A=\left\{a\right\}$ 和 $B=\left\{b\right\}$，两种计算顺序给出

| 运算 | 先运算再取像 | 先取像再运算 |
| --- | --- | --- |
| 并 | $\left\{r\right\}$ | $\left\{r\right\}$ |
| 交 | $\varnothing$ | $\left\{r\right\}$ |

第二行右侧允许两天由不同的人代表同一组，左侧却要求同一个人两天都在。一般地，保持所有二元交恰好要求 $f$ 是单射。若还要求保持交的单位元，就还要有 $f\left(X\right)=Y$。
:::

::: example {#ex-cat-unit-failure title="幺半群同态的单位元条件"}
把每张名单都送到 $\left\{r\right\}$ 的常值映射保持二元并，因为 $\left\{r\right\}\cup\left\{r\right\}=\left\{r\right\}$。它却把空名单也送到 $\left\{r\right\}$，不满足单位元条件。

群有逆元，情形有所不同。若映射保持群乘法，则 $h\left(e\right)=h\left(e\right)h\left(e\right)$，两边左乘 $h\left(e\right)$ 的逆元即可推出它保持单位元。参见 @ref(math-algebra::def-alg-homomorphism, text="《代数学》中的群同态")。
:::

## 运算保持性与保序性 {#sec-cat-monotone}

::: proposition {#prop-cat-monotone title="保持二元并就保持包含关系"}
若 $h\colon\mathcal P\left(X\right)\to\mathcal P\left(Y\right)$ 保持二元并，则 $h$ 保序。
:::

::: proof
若 $S\subseteq T$，则 $S\cup T=T$。所以

$$
\begin{aligned}
h\left(S\right)\cup h\left(T\right)
&=h\left(S\cup T\right)\\
&=h\left(T\right).
\end{aligned}
$$ {numbered=false}

这就说明 $h\left(S\right)\subseteq h\left(T\right)$。证明只使用了 @ref(thm-cat-induced-order) 中刻画顺序的等式。
:::

::: example {#ex-cat-threshold title="全员到齐才登记"}
让 $h$ 在 $S=X$ 时返回 $\left\{r\right\}$，其余情况返回空集。增加出勤者不会让已登记的小组消失，因此 $h$ 保序。可是 $A,B$ 分别都达不到登记条件，合起来却能达到。于是 $h$ 不保持并。
:::

## 双射与同构 {#sec-cat-isomorphism}

两个同类结构之间的映射若保持指定结构，并有一个也保持结构的双侧逆，就称为**同构**。同构可以往返传递结构信息。仅知道底集等势，仍须检查两个方向。

::: theorem {#thm-cat-bijective-hom title="双射的幺半群同态是同构"}
设 $h\colon M\to N$ 是双射且为幺半群同态，则逆函数 $k=h^{-1}$ 也是幺半群同态。
:::

::: proof
由 @ref(prop-sets-bijection-inverse)，逆函数存在。对 $u,v\in N$，取 $x=k\left(u\right)$，$y=k\left(v\right)$。于是

$$
\begin{aligned}
k\left(u\diamond v\right)
&=k\left(h\left(x\right)\diamond h\left(y\right)\right)\\
&=k\left(h\left(x\ast y\right)\right)\\
&=x\ast y\\
&=k\left(u\right)\ast k\left(v\right).
\end{aligned}
$$ {numbered=false}

又因为 $h\left(e_M\right)=e_N$，两边应用 $k$ 得 $k\left(e_N\right)=e_M$。
:::

::: example {#ex-cat-complement title="取补映射与对偶结构"}
令 $c\left(S\right)=X\setminus S$。由德摩根律，$c\left(S\cup T\right)=c\left(S\right)\cap c\left(T\right)$，且 $c\left(\varnothing\right)=X$。取补两次回到原集合，因此 $c$ 给出从并幺半群到交幺半群的同构。
:::

::: example {#ex-cat-bijective-monotone title="一个保序双射的逆却不保序"}
在两个元素上分别取离散偏序 $D$（只有自己与自己可比）和链 $C$（$0<1$）。按原名对应的 $i\colon D\to C$ 是双射，也保持 $D$ 中所有比较。逆函数却必须把 $0<1$ 送到两个互不可比的元素。

对保序双射 $i$，逆映射保序的条件是对任意 $u,v\in C$ 都有

$$
u\le_C v\quad\Rightarrow\quad i^{-1}(u)\le_D i^{-1}(v).
$$ {numbered=false}

因为 $i$ 是双射，每个 $u,v$ 都可以写成 $i(x),i(y)$。因此要得到序同构，还要能从 $i\left(x\right)\le i\left(y\right)$ 反推 $x\le y$。上一个定理中的运算等式可以借逆函数搬回去，单向蕴含没有提供这一步。
:::

::: exercise {#ex-cat-preimage title="换成原像再检查一次"}
对章首的 $f$，算出 $\left\{r\right\}$ 和 $\left\{s\right\}$ 的原像。原像映射是否保持交及交的单位元？是否需要 $f$ 可逆？
:::

::: solution {fold="closed"}
两个原像分别是 $X$ 和 $\varnothing$。任意 $x$ 属于交集的原像，当且仅当 $f\left(x\right)$ 同时属于两个集合，故原像保持交。又有 $f^{-1}\left(Y\right)=X$，所以也保持单位元。这些结论对每个函数都成立，见 @ref(prop-sets-preimage-ops)。
:::
