---
id: ch-sets-families
title: "集合族与集合序列"
---

# 集合族与集合序列

设 $A_n$ 是第 $n$ 天到馆的读者集合。怎样找出「至少来过一次」「来过无穷多次」和「从某天起每天都来」的读者？这三个条件只差几个字，对应的并、交顺序却各不相同。

## 集合族的并与交 {#sec-sets-families}

::: definition {#def-sets-indexed-family title="指标化集合族与任意并交"}
固定全集 $U$，给定指标集 $I$。一个**指标化集合族**（indexed family of sets）就是映射 $I\to\mathcal P\left(U\right)$，把 $i$ 送到 $A_i$，记作 $\left(A_i\right)_{i\in I}$。不同指标可以对应同一个集合。

$$
\begin{aligned}
\bigcup_{i\in I}A_i&=\left\{x\in U\mid \exists i\in I,\ x\in A_i\right\},\\
\bigcap_{i\in I}A_i&=\left\{x\in U\mid \forall i\in I,\ x\in A_i\right\}.
\end{aligned}
$$ {#eq-sets-arbitrary-union-inter}

若 $I=\emptyset$，存在条件对所有元素都不成立，全称条件则对所有元素都成立。所以空并为 $\emptyset$，在指定全集中空交为 $U$。
:::

::: example {#ex-sets-family-days title="三天的到馆记录"}
设 $A_1=\left\{a,b\right\}$，$A_2=\left\{b,c\right\}$，$A_3=\left\{a,b\right\}$。三天里至少来过一次的读者有 $a,b,c$，每天都来的只有 $b$。虽然第一天和第三天名单相同，按日期索引仍能区分两天的记录。
:::

### 映射与任意并交

设 $f\colon X\to Y$，$A_i\subseteq X$，$B_i\subseteq Y$。上一章的 @ref(prop-sets-image-preimage) 与 @ref(prop-sets-preimage-ops) 可以推广到集合族。

$$
\begin{aligned}
f\left(\bigcup_i A_i\right)&=\bigcup_i f\left(A_i\right),\\
f\left(\bigcap_i A_i\right)&\subseteq\bigcap_i f\left(A_i\right),\\
f^{-1}\left(\bigcup_i B_i\right)&=\bigcup_i f^{-1}\left(B_i\right),\\
f^{-1}\left(\bigcap_i B_i\right)&=\bigcap_i f^{-1}\left(B_i\right).
\end{aligned}
$$ {numbered=false}

对并集，只需找到一个指标。对原像的交集，固定 $x$ 后，检查 $f\left(x\right)$ 是否属于每个 $B_i$ 即可。对像的交集，左边要求有一个共同的输入，右边允许每个指标分别给出输入。

当 $I$ 非空且 $f$ 是单射时，第二式取等号。取右边的元素 $y$，先固定一个指标 $i_0$，找到 $x\in A_{i_0}$ 使 $f\left(x\right)=y$。由单射性，其他集合中映到 $y$ 的输入只能是这个 $x$，所以它属于全部 $A_i$。若 $I$ 为空，第二式变成 $f\left(X\right)\subseteq Y$，取等号需要满射性。

## 笛卡尔积与不交并 {#sec-sets-family-products}

::: definition {#def-sets-inf-prod-disjoint title="无限笛卡尔积与不交并"}
给定指标集合族 $\left\{A_i\right\}_{i \in I}$：

1. 其笛卡尔积定义为所有从指标集出发且在每个坐标落入对应成员的映射全体：

$$
\prod_{i \in I} A_i = \left\{f \colon I \to \bigcup_{i \in I} A_i \mid \forall i \in I,\, f\left(i\right) \in A_i\right\}.
$$ {#eq-sets-inf-cartesian}

当所有 $A_i$ 均等于同一集合 $B$ 时，上式即退化为函数空间 $B^I$（如实数序列空间 $\RR^\NN$ 与二进制序列空间 $\left\{0, 1\right\}^\NN$）。

2. 其不交并（Disjoint Union）通过附加指标标签区分不同来源的同名元素：

$$
\bigsqcup_{i \in I} A_i = \left\{\left(i, x\right) \mid i \in I \land x \in A_i\right\}.
$$ {#eq-sets-disjoint-union}
:::

::: example {#ex-sets-tagged-union title="不交并的元素标记"}
取 $A_1=\left\{a,b\right\}$，$A_2=\left\{b,c\right\}$。普通并集有三个元素。不交并中，$\left(1,b\right)$ 和 $\left(2,b\right)$ 带有不同标签，因此共有四个元素。笛卡尔积也恰好有四个元素，但每个元素都要从两组中各取一个值，例如 $\left(a,c\right)$。
:::

若 $I=\emptyset$，只有空函数满足坐标条件，故空族的笛卡尔积是单元素集 $\{\emptyset\}$。若某个 $i\in I$ 满足 $A_i=\emptyset$，则没有函数能给出符合要求的第 $i$ 个值，故乘积为空集。

「任意一族非空集合的笛卡尔积都非空」等价于选择公理（@ref(def-sets-ac)）。这里的关键是任意集合族。对上例这样的有限族，逐个选取即可。不交并用于定义基数加法，在集合范畴中也称为余积。

## 单调集合序列与集合上下极限 {#sec-sets-sequence-limits}

当指标集取为正整数集 $\NN^+$ 时，得到集合序列 $\left\{A_n\right\}_{n=1}^\infty$。在测度论与概率论的极限定理（如博雷尔–坎泰利引理与几乎必然收敛）中，集合序列的极限行为扮演关键角色。

::: definition {#def-sets-limsup-liminf title="单调集合序列与集合上下极限"}
1. 若 $A_1 \subseteq A_2 \subseteq \dots$，称 $\left\{A_n\right\}$ 为递增序列，记 $A_n \uparrow A$，其中 $\displaystyle A \coloneqq \bigcup_{n=1}^\infty A_n$；若 $A_1 \supseteq A_2 \supseteq \dots$，称其为递减序列，记 $A_n \downarrow A$，其中 $\displaystyle A \coloneqq \bigcap_{n=1}^\infty A_n$。

2. 对任意集合序列 $\left\{A_n\right\}_{n=1}^\infty$，定义其上极限（Limit Superior）与下极限（Limit Inferior）分别为

$$
\begin{aligned}
\limsup_{n \to \infty} A_n &= \bigcap_{n=1}^\infty \bigcup_{k=n}^\infty A_k, \\
\liminf_{n \to \infty} A_n &= \bigcup_{n=1}^\infty \bigcap_{k=n}^\infty A_k.
\end{aligned}
$$ {#eq-sets-limsup-liminf}

  若 $\displaystyle \liminf_{n \to \infty} A_n = \limsup_{n \to \infty} A_n$，称该共同集合为序列 $\left\{A_n\right\}$ 的极限，记作 $\displaystyle \lim_{n \to \infty} A_n$。
:::

从外向内读 @ref(eq-sets-limsup-liminf)，两种极限分别回答开头的后两个问题。

- **上极限**要求对每个起始日 $n$，都能找到某天 $k\geq n$ 使 $x\in A_k$。不论从哪天开始看，这位读者还会来，也就是来过无穷多次。
- **下极限**要求存在一个起始日 $N$，此后每一天 $k\geq N$ 都有 $x\in A_k$。这位读者从某天起再也没有缺席。

::: proposition {#prop-sets-limsup-props title="集合上下极限的基本性质"}
对任意全集 $U$ 中的集合序列 $\left\{A_n\right\}_{n=1}^\infty$，成立：

1. $\displaystyle \liminf_{n \to \infty} A_n \subseteq \limsup_{n \to \infty} A_n$；
2. 对偶关系 $\displaystyle \left(\limsup_{n \to \infty} A_n\right)^c = \liminf_{n \to \infty} A_n^c$，$\displaystyle \left(\liminf_{n \to \infty} A_n\right)^c = \limsup_{n \to \infty} A_n^c$；
3. 示性函数刻画：$\displaystyle \mathbf{1}_{\limsup A_n} = \limsup_{n \to \infty} \mathbf{1}_{A_n}$，$\displaystyle \mathbf{1}_{\liminf A_n} = \liminf_{n \to \infty} \mathbf{1}_{A_n}$。
:::

::: proof
(1) 若 $\displaystyle x \in \liminf A_n$，则存在 $N$ 使对一切 $k \geq N$ 有 $x \in A_k$。于是对任意 $n \geq 1$，取 $k = \max\left(n, N\right)$ 均有 $x \in A_k$，故 $\displaystyle x \in \bigcup_{k \geq n} A_k$，进而 $\displaystyle x \in \limsup A_n$。

  (2) 反复应用无限德摩根定律 @ref(eq-sets-demorgan-family)：

$$
\begin{aligned}
\left(\limsup_{n \to \infty} A_n\right)^c &= \left(\bigcap_{n=1}^\infty \bigcup_{k=n}^\infty A_k\right)^c \\
  &= \bigcup_{n=1}^\infty \left(\bigcup_{k=n}^\infty A_k\right)^c \\
  &= \bigcup_{n=1}^\infty \bigcap_{k=n}^\infty A_k^c \\
  &= \liminf_{n \to \infty} A_n^c.
\end{aligned}
$$ {numbered=false}

  第二式对序列 $\left\{A_n^c\right\}$ 运用上式后两端取补即得。

  (3) 对任意 $x \in U$，$\displaystyle \limsup_{n \to \infty} \mathbf{1}_{A_n}\left(x\right) \in \left\{0, 1\right\}$ 取值 $1$ 当且仅当存在无穷多个 $n$ 使 $\mathbf{1}_{A_n}\left(x\right) = 1$，即 $\displaystyle x \in \limsup A_n$。另一方面，示性函数值的下极限等于 $1$ 当且仅当从某项起每项都为 $1$，即 $x\in\liminf A_n$。其余情形下有无穷多个零，故下极限等于 $0$。
:::

::: example {#ex-sets-limsup title="交替集合序列的上下极限"}
读者 $1$ 只在奇数日到馆，读者 $2$ 每天都来，读者 $3$ 只在偶数日到馆。另有读者 $4$，只在最初三天到馆。于是前三天的名单依次是 $\left\{1,2,4\right\}$、$\left\{2,3,4\right\}$、$\left\{1,2,4\right\}$。从第四天起，偶数日的名单为 $\left\{2,3\right\}$，奇数日为 $\left\{1,2\right\}$。

沿 @ref(fig-sets-limsup) 的每一行向右看。读者 $1,3$ 总会再次出现，也总会再次缺席。只有读者 $2$ 从某一天起始终在场。读者 $4$ 只出现有限次，从第四天起再也没有来过。因此

$$
\begin{aligned}
\limsup_{n\to\infty} A_n&=\left\{1,2,3\right\},\\
\liminf_{n\to\infty} A_n&=\left\{2\right\}.
\end{aligned}
$$ {numbered=false}

两个集合不同，故序列极限不存在。
:::

![前六天的到馆记录。读者 1 和 3 交替到馆，2 每天都来，4 只来前三天](../assets/figures/sets-limits.svg) {#fig-sets-limsup caption="每列是一天，1 表示到馆，0 表示缺席。省略号后延续例题给出的规律。仅凭有限天的记录无法断定上下极限。"}

## 覆盖与有限交性质 {#sec-sets-covers}

::: definition {#def-sets-cover-fip title="覆盖、有限子覆盖与有限交性质"}
1. 若 $\displaystyle A \subseteq \bigcup_{i \in I} U_i$，称集合族 $\left\{U_i\right\}_{i \in I}$ 是 $A$ 的一个覆盖（Cover）；若存在有限子指标集 $J \subseteq I$ 仍满足 $\displaystyle A \subseteq \bigcup_{j \in J} U_j$，则称 $\left\{U_j\right\}_{j \in J}$ 为其有限子覆盖（Finite Subcover）。
2. 在固定全集 $U$ 中，若集合族 $\mathcal{C}$ 的任意有限子族的交集均非空（空子族的交集取为 $U$），称 $\mathcal{C}$ 具有有限交性质（Finite Intersection Property, FIP）。
:::

::: remark
有限交性质不保证整个集合族的交集非空。例如在实轴上取 $F_n=[n,+\infty)$。任意非空有限子族的交仍是其中左端点最大的那条射线，但每个实数 $x$ 都被某个 $n>x$ 对应的射线排除。

在拓扑空间 $U$ 中，令 $F_i$ 为闭集，$G_i=U\setminus F_i$ 为对应的开集。由德摩根律，对每个 $J\subseteq I$ 都有

$$
\bigcap_{j\in J}F_j=\emptyset
\quad\Leftrightarrow\quad
\bigcup_{j\in J}G_j=U.
$$ {numbered=false}

取 $J=I$，左边说明全体闭集的交为空，右边说明开集族覆盖 $U$。再把 $J$ 限制为有限集，就得到有限子族的对应关系。因此「每个开覆盖都有有限子覆盖」等价于「若全体闭集的交为空，就有有限子族的交为空」。后一句的逆否命题正是「每个具有有限交性质的闭集族都有非空交集」。这给出了紧致性的两种表述。
:::

::: example {#ex-sets-cover-tails title="覆盖了全体，却没有有限子覆盖"}
取 $U=\NN^+$，$U_n=\left\{1,\dots,n\right\}$。每个正整数 $k$ 都属于 $U_k$，因此这些集合覆盖了 $U$。若只选有限多个且至少选一个，设最大下标为 $m$，则所选集合都漏掉了 $m+1$。

各集合的补集是从 $n+1$ 开始的整数尾集。任何有限多个尾集都包含足够大的整数，但没有一个正整数属于所有尾集。这正是前述覆盖问题取补后的表述。
:::

## 随堂练习 {#sec-sets-families-review}

::: exercise {#ex-sets-moving-boundary title="交替出现的端点与逐点极限"}
在 $\RR$ 中令 $A_{2k-1}=(0,1+1/k]$，$A_{2k}=[0,1)$，其中 $k\in\NN^+$。求集合序列的下极限与上极限，并判断逐点极限是否存在。
:::

::: solution {fold="closed"}
先检查开区间 $(0,1)$。其中每个点都属于每一项，故都属于下极限。

端点 $0$ 只在偶数项出现，$1$ 只在奇数项出现。两点都出现无穷多次，也都缺席无穷多次，因此属于上极限而不属于下极限。

负数从不出现。若 $x>1$，取正整数 $K>1/(x-1)$。当 $k\geq K$ 时，$1+1/k<x$，故奇数项也不再含 $x$。这样的点至多出现有限次。

综上，

$$
\begin{aligned}
\liminf_{n\to\infty}A_n&=(0,1),\\
\limsup_{n\to\infty}A_n&=[0,1].
\end{aligned}
$$ {numbered=false}

上下极限不同，逐点极限不存在。仅观察 $0$ 处的示性函数值 $0,1,0,1,\ldots$ 也足以排除逐点收敛。
:::

练习可从 @ref(ex-sets-65) 与 @ref(ex-sets-66) 开始，再用 @ref(ex-sets-69) 检验示性函数与集合极限的联系。
