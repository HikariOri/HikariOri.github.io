---
id: ch-sets-algebras
title: "集合代数与滤子"
---

# 集合代数与滤子

给定全集 $X$，从它的幂集中选出一族集合。如果允许对它们取并、交或补，结果是否还留在原来的集合族中？这就是封闭性问题。先用一个四点集比较不同要求，再看无限集合上有限并与可数并的区别。

## 集合族的封闭性 {#sec-sets-closure-guide}

### 集合代数、布尔代数与集合环 {#sec-sets-set-rings}

::: definition {#def-sets-set-algebra title="集合代数"}
设 $X$ 为非空集合，子集族 $\mathcal{A} \subseteq \mathcal{P}\left(X\right)$ 称为 $X$ 上的集合代数（Algebra of Sets / Field of Sets），若满足：

1. $X \in \mathcal{A}$；
2. 对补集封闭：若 $A \in \mathcal{A}$，则 $A^c \in \mathcal{A}$；
3. 对有限并封闭：若 $A, B \in \mathcal{A}$，则 $A \cup B \in \mathcal{A}$。
:::

由条件 (1)–(2) 立得 $\emptyset = X^c \in \mathcal{A}$；结合德摩根定律 $A \cap B = \left(A^c \cup B^c\right)^c$ 与差集公式 $A \setminus B = A \cap B^c$，任意集合代数自动对有限交、差集与对称差封闭，并由归纳法对任意有限个成员的并与交封闭。

::: example {#ex-sets-block-algebra title="只知道学生在哪个小组"}
设 $X=\left\{1,2,3,4\right\}$，两组为 $A=\left\{1,2\right\}$ 和 $B=\left\{3,4\right\}$。若只记录组别，能区分的事件恰好是

$$
\mathcal A=\left\{\emptyset,A,B,X\right\}.
$$ {numbered=false}

取补交换 $A,B$，也交换空集与全集。任意两个成员的并仍是若干整组的并，所以 $\mathcal A$ 是集合代数。单点集 $\left\{1\right\}$ 无法由组别信息确定，不在其中。
:::

![两组学生分别为 1、2 和 3、4，整组选取共有四种可能](assets/figures/sets-events.svg) {#fig-sets-events caption="每列代表一个事件，着色表示被选入。只知道组别，就无法让 1 被选中而让 2 落选。"}

::: definition {#def-sets-boolean title="布尔代数与布尔环"}
布尔代数（Boolean Algebra）是六元组 $\left(B, \lor, \land, \neg, 0, 1\right)$，其中 $\lor, \land$ 满足交换律、结合律、吸收律与互相分配律，$0, 1$ 分别为 $\lor, \land$ 的单位元，且对每个 $a \in B$ 均有 $a \lor \left(\neg a\right) = 1$、$a \land \left(\neg a\right) = 0$。最典型的实例是集合代数 $\left(\mathcal{A}, \cup, \cap, \left(\cdot\right)^c, \emptyset, X\right)$（此处 $\left(\cdot\right)^c$ 表示取补算子）。若改以对称差 $\triangle$ 为加法、交集 $\cap$ 为乘法，则 $\left(\mathcal{A}, \triangle, \cap\right)$ 构成布尔环（Boolean Ring），其任意元素皆满足幂等律 $A \cap A = A$ 与特征 $2$ 性质 $A \triangle A = \emptyset$。
:::

在构造勒贝格测度等具体测度时，初始几何对象（如半开区间）往往尚未包含全集，也不一定对有限并封闭，因而引入较集合代数更弱的集合环与半环。

::: definition {#def-sets-ring-semiring title="集合环与集合半环"}
1. 若非空子集族 $\mathcal{R} \subseteq \mathcal{P}\left(X\right)$ 对有限并与差集封闭（即 $A, B \in \mathcal{R} \Rightarrow A \cup B \in \mathcal{R}$ 且 $A \setminus B \in \mathcal{R}$），称 $\mathcal{R}$ 为集合环（Ring of Sets）。
2. 若子集族 $\mathcal{S} \subseteq \mathcal{P}\left(X\right)$ 满足：(a) $\emptyset \in \mathcal{S}$；(b) 对有限交封闭；(c) 对任意 $A, B \in \mathcal{S}$，差集 $A \setminus B$ 可表为 $\mathcal{S}$ 中有限个两两不相交集合之并，则称 $\mathcal{S}$ 为集合半环（Semiring of Sets）。
:::

::: example {#ex-sets-semiring-intervals title="左闭右开区间半环"}
在实轴 $\RR$ 上，有界左闭右开区间族 $\mathcal{S} = \left\{\left[a, b\right) \mid a, b \in \RR,\, a \leq b\right\}$（约定 $\left[a, a\right) = \emptyset$）是一个集合半环：两区间之交仍为左闭右开区间（或空集），且差集 $\left[a, b\right) \setminus \left[c, d\right)$ 至多拆为两个不相交的左闭右开区间之并。利用半环上的初等长度函数 $\ell\left(\left[a, b\right)\right) = b - a$ 经卡拉西奥多里外测度扩张，即可严格构造勒贝格测度。
:::

::: example {#ex-sets-interval-difference title="半环为什么允许把差拆成几段？"}
从 $\left[0,5\right)$ 中去掉 $\left[1,3\right)$，留下 $\left[0,1\right)\cup\left[3,5\right)$。结果不是一个区间，却能拆成两个不相交的同类区间。允许有限个这样的区间取并，便得到一个集合环。由于有限个有界区间的并仍有界，这个环不包含整个实轴。
:::

### σ-代数与博雷尔集 {#sec-sets-sigma-borel}

::: example {#ex-sets-cofinite-algebra title="有限并封闭不保证可数并封闭"}
在 $\NN$ 上取所有有限集和所有补集有限的集合。取补只会交换两类集合。两个有限集的并仍有限，只要有一个集合的补集有限，并集的补集就有限。

但每个单点集 $\left\{2n\right\}$ 都在这族中，它们的可数并却是全体偶数。偶数集与其补集都无限，所以并集落在这族之外。
:::

::: definition {#def-sets-sigma-algebra title="σ-代数的封闭条件"}
集合代数若还对可数并封闭，就称为 $\sigma$-代数。用 $\Omega$ 表示全集，要求

$$
\begin{aligned}
&\Omega\in\mathcal F,\\
&A\in\mathcal F\ \Rightarrow\ A^c\in\mathcal F,\\
&A_1,A_2,\dots\in\mathcal F\ \Rightarrow\quad
\bigcup_{n=1}^{\infty}A_n\in\mathcal F.
\end{aligned}
$$ {#eq-sets-sigma-axioms}
:::

由 @ref(eq-sets-demorgan-family) 还可得到可数交封闭性。集合序列的上下极限由可数次并交组成，因此仍在同一 $\sigma$-代数中。

::: proposition {#prop-sets-generated-sigma title="生成 $\\sigma$-代数的存在唯一性"}
设 $\mathcal{C} \subseteq \mathcal{P}\left(\Omega\right)$ 为任意子集族，则包含 $\mathcal{C}$ 的全体 $\sigma$-代数之交

$$
\sigma\left(\mathcal{C}\right) \coloneqq \bigcap \left\{\mathcal{F} \subseteq \mathcal{P}\left(\Omega\right) \mid \mathcal{F}\;\text{为 }\sigma\text{-代数且}\;\mathcal{C} \subseteq \mathcal{F}\right\}
$$ {#eq-sets-generated-sigma}

是包含 $\mathcal{C}$ 的唯一最小 $\sigma$-代数，称为由 $\mathcal{C}$ 生成的 $\sigma$-代数。
:::

::: proof
首先，幂集 $\mathcal{P}\left(\Omega\right)$ 是包含 $\mathcal{C}$ 的 $\sigma$-代数，故右端交集的指标族非空。记该交集为 $\mathcal{F}_0$。显然 $\mathcal{C} \subseteq \mathcal{F}_0$。下证 $\mathcal{F}_0$ 为 $\sigma$-代数：(1) 每个指标成员 $\mathcal{F}$ 皆含 $\Omega$，故 $\Omega \in \mathcal{F}_0$；(2) 若 $A \in \mathcal{F}_0$，则对每个成员 $\mathcal{F}$ 有 $A \in \mathcal{F}$，从而 $A^c \in \mathcal{F}$，故 $A^c \in \mathcal{F}_0$；(3) 若 $\left\{A_n\right\}_{n=1}^\infty \subseteq \mathcal{F}_0$，则对每个成员 $\mathcal{F}$ 皆有 $\left\{A_n\right\} \subseteq \mathcal{F}$，从而 $\displaystyle \bigcup_{n=1}^\infty A_n \in \mathcal{F}$，故 $\displaystyle \bigcup_{n=1}^\infty A_n \in \mathcal{F}_0$。最小性与唯一性直接由交集定义得出。
:::

::: example {#ex-sets-generated-block title="从一条信息生成事件域"}
回到 @ref(ex-sets-block-algebra)。从 $A$ 出发，取补得到 $B$，并起来得到 $X$，再取补得到空集。四者已对可数并封闭，因为重复出现的成员不影响并集。因此 $\sigma\left(\left\{A\right\}\right)=\mathcal A$。
:::

::: definition {#def-sets-borel title="博雷尔 $\\sigma$-代数"}
实数空间 $\RR$ 中由全体开集（等价地，由全体开区间 $\left(a, b\right)$，或全体有理端点闭区间 $\left[p, q\right]$）生成的 $\sigma$-代数称为博雷尔 $\sigma$-代数（Borel $\sigma$-Algebra）：

$$
\mathcal{B}\left(\RR\right) = \sigma\left(\left\{\left(a, b\right) \mid a, b \in \RR,\, a < b\right\}\right).
$$ {#eq-sets-borel}

$\mathcal{B}\left(\RR\right)$ 中的成员称为博雷尔集（Borel Set）。
:::

关于生成族的等价表述，见 @ref(math-analysis::def-mt-generated-borel, text="《分析学》中的生成与博雷尔 σ-代数")。

### 测度空间与狄金 π-λ 定理 {#sec-sets-measure-pi-lambda}

::: definition {#def-sets-measure-space title="可测空间、测度空间与概率空间"}
给集合 $X$ 配上 $\sigma$-代数 $\mathcal F$ 得到可测空间。再给定非负扩展实值函数 $\mu$，要求 $\mu\left(\emptyset\right)=0$，且对 $\mathcal F$ 中两两不相交的集合列有

$$
\mu\left(\bigcup_{n=1}^\infty A_n\right) = \sum_{n=1}^\infty \mu\left(A_n\right),
$$ {#eq-sets-countable-additivity}

这时 $\mu$ 称为测度，$\left(X,\mathcal F,\mu\right)$ 为测度空间。若 $\mu\left(X\right)=1$，便得到概率空间。
:::

::: example {#ex-sets-measure-block title="同一份名单能支持多少种概率？"}
仍取 @ref(ex-sets-block-algebra) 的四个事件。若组选中的概率分别为 $1/3$ 和 $2/3$，所有事件的概率都已确定。若再问学生 $1$ 被选中的概率，现有信息只能说该学生在第一组内。没有给出组内规则，无法直接把第一组概率平分。
:::

测度的连续性与构造见 @ref(math-analysis::sec-mt-measure-spaces, text="《分析学》中的测度空间与测度的基本性质")。下面的对照表用于辨认证明中需要哪种封闭性。

::: definition {#def-sets-pi-lambda title="$\\pi$-系统与 $\\lambda$-系统"}
设 $\Omega$ 为非空集合，子集族 $\mathcal{C}, \mathcal{L} \subseteq \mathcal{P}\left(\Omega\right)$：

1. 若 $\mathcal{C}$ 对有限交封闭（$A, B \in \mathcal{C} \Rightarrow A \cap B \in \mathcal{C}$），称 $\mathcal{C}$ 为$\pi$-系统（$\pi$-System）；
2. 若 $\mathcal{L}$ 满足：(a) $\Omega \in \mathcal{L}$；(b) 若 $A, B \in \mathcal{L}$ 且 $A \subseteq B$，则 $B \setminus A \in \mathcal{L}$；(c) 若递增序列 $A_n \in \mathcal{L}$ 满足 $A_n \uparrow A$，则 $A \in \mathcal{L}$，称 $\mathcal{L}$ 为$\lambda$-系统（$\lambda$-System / Dynkin System）。
:::

::: table {#tab-sets-set-systems caption="测度论中常见集合族的封闭性对照"}
| **集合族** | **特征封闭条件** |
| --- | --- |
| 集合代数 | 含全集，对补集与有限并封闭 |
| $\pi$-系统 | 对有限交封闭 |
| $\lambda$-系统 | 含全集，对有包含关系的两集合之差与递增可数并（等价地，对补集与不交可数并）封闭 |
| 单调类 | 对递增可数并与递减可数交封闭 |
| $\sigma$-代数 | 含全集，对补集与任意可数并封闭（恰为既是 $\pi$-系统又是 $\lambda$-系统的族） |
:::

::: theorem {#thm-sets-pi-lambda title="狄金 $\\pi$-$\\lambda$ 定理（Dynkin's $\\pi$-$\\lambda$ Theorem）"}
若 $\mathcal{C}$ 为 $\pi$-系统，$\mathcal{L}$ 为 $\lambda$-系统，且 $\mathcal{C} \subseteq \mathcal{L}$，则必有

$$
\sigma\left(\mathcal{C}\right) \subseteq \mathcal{L}.
$$ {#eq-sets-pi-lambda}
:::

完整证明见 @ref(math-analysis::thm-mt-pi-lambda, text="《分析学》中的 π-λ 定理")。证明的关键是先固定生成族中的一个集合，再固定最小 $\lambda$-系统中的一个集合，两次利用最小性把交运算推广到整个系统。

::: example {#ex-sets-measure-unique title="从生成族上的相等推出处处相等"}
设两个概率测度在生成 $\mathcal F$ 的 $\pi$-系统 $\mathcal C$ 上相等。记 $\mathcal L$ 为两者取值相同的所有事件。

两者在全集上的值都为 $1$。对有包含关系的两个事件作差时，可以将概率相减。对两两不交的事件列取并时，可以将对应概率相加。因此 $\mathcal L$ 是 $\lambda$-系统。由 @ref(thm-sets-pi-lambda)，$\mathcal F=\sigma\left(\mathcal C\right)\subseteq\mathcal L$，故两者在全部事件上相等。
:::

### 滤子、超滤子与理想 {#sec-sets-filters}

在拓扑收敛、模型论、非标准分析与大基数理论中，滤子与理想分别抽象了“大集合”与“小集合”的封闭族结构。

::: definition {#def-sets-filter title="滤子、超滤子与理想"}
设 $X$ 为非空集合。

1. 子集族 $\mathcal{F} \subseteq \mathcal{P}\left(X\right)$ 称为 $X$ 上的真滤子（Proper Filter），若满足：(a) $X \in \mathcal{F}$ 且 $\emptyset \notin \mathcal{F}$；(b) 对有限交封闭：$A, B \in \mathcal{F} \Rightarrow A \cap B \in \mathcal{F}$；(c) 向上封闭：$A \in \mathcal{F}$ 且 $A \subseteq B \subseteq X \Rightarrow B \in \mathcal{F}$。
2. 按包含关系极大的真滤子称为超滤子（Ultrafilter）。
3. 对偶地，子集族 $\mathcal{I} \subseteq \mathcal{P}\left(X\right)$ 称为理想（Ideal），若 $\emptyset \in \mathcal{I}$、对有限并封闭且向下封闭（$A \in \mathcal{I},\, B \subseteq A \Rightarrow B \in \mathcal{I}$）；若进一步对可数并封闭，则称为$\sigma$-理想。
:::

::: proposition {#prop-sets-ultrafilter-char title="超滤子的二分刻画"}
真滤子 $\mathcal{U}$ 是 $X$ 上的超滤子，当且仅当对任意子集 $A \subseteq X$，恰有 $A \in \mathcal{U}$ 或 $A^c \in \mathcal{U}$ 之一成立：

$$
\forall A \subseteq X, \qquad A \in \mathcal{U} \oplus A^c \in \mathcal{U}.
$$ {#eq-sets-ultrafilter}
:::

::: proof

**二分性推出极大性。** 若再加入一个原先不属于 $\mathcal U$ 的集合 $A$，它的补集已在 $\mathcal U$ 中。任何包含这两者且对交封闭的集合族都包含空集，因此不能是真滤子。

**极大性推出二分性。** 假设 $A\notin\mathcal U$。若每个 $F\in\mathcal U$ 都与 $A$ 相交，构造

$$
\mathcal U'=\left\{B\subseteq X\mid
\exists F\in\mathcal U,\ F\cap A\subseteq B\right\}.
$$ {numbered=false}

它包含 $\mathcal U$ 和 $A$，向上封闭且不包含空集。若两个成员分别由 $F_1,F_2$ 见证，它们的交由 $F_1\cap F_2$ 见证。这样就得到严格更大的真滤子，与极大性矛盾。

因此存在 $F\in\mathcal U$ 与 $A$ 不相交。由 $F\subseteq A^c$ 和向上封闭得 $A^c\in\mathcal U$。两者不能同时入选，因为它们的交为空集。
:::

::: example {#ex-sets-point-filter title="一个能直接写出的超滤子"}
固定 $x\in X$。所有包含 $x$ 的子集构成真滤子。对任意 $A$，点 $x$ 恰好在 $A$ 与 $A^c$ 之一中，所以这个滤子满足二分性。它称为由点 $x$ 生成的主超滤子。
:::

::: example {#ex-sets-filter-ideal title="余有限滤子与零测集 $\\sigma$-理想"}
在自然数集 $\NN$ 上，全体补集有限的子集构成弗雷歇滤子（余有限滤子） $\mathcal{F}_{\mathrm{cof}} = \left\{A \subseteq \NN \mid \left\lvert \NN \setminus A \right\rvert < \infty\right\}$；借助佐恩引理（@ref(thm-sets-ac-equiv)），它可扩张为不含任何有限集的非主超滤子。对偶地，任意测度空间 $\left(X, \mathcal{F}, \mu\right)$ 中全体零测集（及其子集）构成典型的 $\sigma$-理想。
:::

::: exercise {#ex-sets-cofinite-check title="余有限滤子是超滤子吗？"}
在自然数集上，用偶数集检验余有限滤子的二分性。
:::

::: solution {fold="closed"}
偶数集的补集为奇数集，奇数集的补集为偶数集。两者都无限，所以没有一个属于余有限滤子。由 @ref(prop-sets-ultrafilter-char)，余有限滤子不是超滤子。
:::
