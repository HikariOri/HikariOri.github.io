---
id: ch-mt-foundations
title: "可测空间、测度公理与测度构造"
---

# 可测空间、测度公理与测度构造

测度论（Measure Theory）是现代数学中系统刻画集合大小、函数可测性、积分理论与极限交换法则的核心学科[@folland-real; @stein-shakarchi-real]。它植根于集合论、实分析与拓扑学，同时构成现代概率论、随机过程、随机微积分、泛函分析、偏微分方程与几何分析等诸多领域的共同数学基石[@billingsley-pm; @durrett-probability]。经典微积分中的黎曼积分主要处理连续函数及间断点充分稀疏的有界函数，而建立在测度论之上的勒贝格积分能够自然地涵盖高度不规则函数、抽象空间上的随机变量以及无穷维结构，并赋予极限与积分交换以极其强有力的理论工具。

纵观整部测度论，其全部理论展开可以归结为六个根本问题：哪些集合允许被测量（$\sigma$-代数与可测集）；如何赋予集合以严格的大小（测度、外测度与 Carathéodory 扩张）；如何对一般可测函数定义积分（简单函数逼近与勒贝格积分）；何时能够合法地交换积分、极限与求和（三大收敛定理与 Fubini–Tonelli 定理）；如何刻画同一空间上不同测度之间的关系（绝对连续性、奇异性与 Radon–Nikodym 定理）；以及如何将测度框架推广至乘积空间、函数空间、拓扑空间与随机系统（$L^p$ 空间、弱收敛、条件期望与随机过程）。@ref(tab-mt-overview) 概括了本篇依次展开的知识体系。本章从集合论预备出发，建立可测空间与测度空间的公理体系，并阐明如何借助外测度与 Carathéodory 扩张定理从初等几何长度严格构造一般测度。

::: table {#tab-mt-overview caption="测度论知识体系总览"}
| **知识模块** | **核心内容与关键定理** |
| --- | --- |
| 集合论预备 | 集合运算、德摩根律、可数性、集合列的上下极限 |
| 可测结构 | 集合代数、$\sigma$-代数、Borel $\sigma$-代数、$\pi$-$\lambda$ 定理与单调类定理 |
| 测度基础与构造 | 测度空间、测度连续性、外测度、预测度与 Carathéodory 扩张定理 |
| 勒贝格测度 | 欧氏空间勒贝格测度、零测集、康托尔集、完备化与 Vitali 不可测集 |
| 可测函数与收敛 | 可测映射、简单函数逼近、逐点/一致/a.e./几乎一致/依测度/$L^p$ 收敛、Egorov 定理 |
| 勒贝格积分与极限定理 | 四步积分构造、分层积分公式、MCT、Fatou 引理、DCT 与积分绝对连续性 |
| 乘积测度与 $L^p$ 空间 | 乘积测度、Tonelli 与 Fubini 定理、推前测度、Hölder/Minkowski/Jensen 不等式、Riesz–Fischer 定理、一致可积性与 Vitali 定理 |
| 符号测度与微分理论 | Hahn/Jordan 分解、Radon–Nikodym 与 Lebesgue 分解定理、勒贝格微分与密度定理、绝对连续与有界变差函数 |
| 拓扑测度、弱收敛与概率应用 | Radon 测度、Lusin 与 Riesz 表示定理、Portmanteau 与 Prokhorov 定理、测度距离、条件期望、滤过与鞅、Girsanov 定理及分形/遍历延伸 |
:::

## 集合论预备与可测空间 {#sec-mt-measurable-spaces}

### 集合运算、可数性与集合列极限

集合论的公理与基本运算已在 @ref(math-foundations::part-sets, text="《数学基础》集合论") 系统讨论。设非空集合 $X$ 为基础全集，幂集 $\mathcal{P}\left(X\right)$ 表示 $X$ 的全部子集构成的集合族。对任意 $A, B \subseteq X$，常用的集合运算包括并集 $A \cup B$、交集 $A \cap B$、差集 $A \setminus B = \left\{x \in X \mid x \in A \text{ 且 } x \notin B\right\}$、补集 $A^c = X \setminus A$、对称差 $A \triangle B = \left(A \setminus B\right) \cup \left(B \setminus A\right)$ 以及笛卡尔积 $A \times B$。当集合族中的元素两两互不相交时，常以 $A \sqcup B$ 或 $\bigsqcup_{n=1}^{\infty} A_n$ 强调不相交并。

测度论频繁涉及可数无穷个集合的并集 $\displaystyle \bigcup_{n=1}^{\infty} A_n$ 与交集 $\displaystyle \bigcap_{n=1}^{\infty} A_n$，其补集运算遵循无限形式的德摩根律（De Morgan's Laws）：

$$
\left(\bigcup_{n=1}^{\infty} A_n\right)^c = \bigcap_{n=1}^{\infty} A_n^c, \qquad
  \left(\bigcap_{n=1}^{\infty} A_n\right)^c = \bigcup_{n=1}^{\infty} A_n^c.
$$ {#eq-mt-demorgan}

集合的可数性在测度论中扮演决定性角色。若集合为有限集或与自然数集 $\NN$ 存在双射，则称其为可数集（Countable Set）；否则称为不可数集（Uncountable Set）。自然数集 $\NN$、整数集 $\ZZ$ 与有理数集 $\QQ$ 均为可数集，而无理数集 $\RR \setminus \QQ$、实数集 $\RR$ 以及任意非退化区间 $\left[0, 1\right]$ 均为不可数集。测度论中绝大多数基本封闭性与可加性公理都仅针对可数无穷次运算而非任意不可数次运算：在实数轴上，每个单点集 $\left\{x\right\}$ 的长度（勒贝格测度）皆为 $0$，然而不可数个单点之并 $\displaystyle \left[0, 1\right] = \bigcup_{x \in \left[0, 1\right]} \left\{x\right\}$ 的长度却为 $1$，这直接表明可加性无法跨越可数性的边界。

为刻画无穷事件列或函数列逐点收敛的集合结构，引入集合列的上极限与下极限。

::: definition {#def-mt-limsup-liminf title="集合列的上极限与下极限"}
设 $\left\{A_n\right\}_{n=1}^{\infty}$ 为 $X$ 的子集列。定义其上极限（Limit Superior）与下极限（Limit Inferior）分别为

$$
\limsup_{n \to \infty} A_n \coloneqq \bigcap_{n=1}^{\infty} \bigcup_{k=n}^{\infty} A_k, \qquad
    \liminf_{n \to \infty} A_n \coloneqq \bigcup_{n=1}^{\infty} \bigcap_{k=n}^{\infty} A_k.
$$ {#eq-mt-limsup-liminf}
:::

从元素归属角度解读，$\displaystyle x \in \limsup_{n \to \infty} A_n$ 当且仅当对任意 $n \geq 1$ 都存在 $k \geq n$ 使 $x \in A_k$，即 $x$ 属于无穷多个 $A_n$（在概率论中常记为 $\left\{A_n\ \text{i.o.}\right\}$，其中 i.o. 为 infinitely often 的缩写）；而 $\displaystyle x \in \liminf_{n \to \infty} A_n$ 当且仅当存在 $N \geq 1$ 使得对一切 $k \geq N$ 均有 $x \in A_k$，即 $x$ 至多不属于有限个 $A_n$。由此直接可得包含关系

$$
\liminf_{n \to \infty} A_n \subseteq \limsup_{n \to \infty} A_n.
$$ {#eq-mt-liminf-sub-limsup}

当且仅当两者相等时，称集合列 $\left\{A_n\right\}$ 收敛，其共同集合记为 $\displaystyle \lim_{n \to \infty} A_n$。特别地，若 $A_1 \subseteq A_2 \subseteq \dots$（记为 $A_n \uparrow A$），则 $\displaystyle \lim_{n \to \infty} A_n = \bigcup_{n=1}^{\infty} A_n$；若 $A_1 \supseteq A_2 \supseteq \dots$（记为 $A_n \downarrow A$），则 $\displaystyle \lim_{n \to \infty} A_n = \bigcap_{n=1}^{\infty} A_n$。

### 集合代数、sigma-代数与 Borel sigma-代数

在赋予集合大小之前，必须先划定哪些子集是允许被测量的。@ref(ch-mt-lebesgue-measurable)的 Vitali 不可测集将表明，在包含选择公理的集合论体系下，无法同时在 $\mathcal{P}\left(\RR\right)$ 上定义平移不变、可数可加且使单位区间测度为 $1$ 的测度。因此，测度必须定义在具有良好封闭性的子集族上。

::: definition {#def-mt-algebra-sigma title="集合代数与 $\\sigma$-代数"}
设 $X$ 为非空集合，$\mathcal{A}, \mathcal{F} \subseteq \mathcal{P}\left(X\right)$。

1. 若集合族 $\mathcal{A}$ 满足：(i) $X \in \mathcal{A}$；(ii) 若 $A \in \mathcal{A}$，则 $A^c \in \mathcal{A}$；(iii) 若 $A, B \in \mathcal{A}$，则 $A \cup B \in \mathcal{A}$，则称 $\mathcal{A}$ 为 $X$ 上的集合代数（Algebra of Sets）。
2. 若集合族 $\mathcal{F}$ 满足：

     1. $X \in \mathcal{F}$；
     2. 若 $A \in \mathcal{F}$，则 $A^c \in \mathcal{F}$；
     3. 若 $A_1, A_2, \dots \in \mathcal{F}$，则 $\displaystyle \bigcup_{n=1}^{\infty} A_n \in \mathcal{F}$，

       则称 $\mathcal{F}$ 为 $X$ 上的 $\sigma$-代数（$\sigma$-Algebra）。二元组 $\left(X, \mathcal{F}\right)$ 称为可测空间（Measurable Space），属于 $\mathcal{F}$ 的集合称为可测集（Measurable Set）。
:::

集合代数对有限次并、交、补与差运算封闭，而 $\sigma$-代数进一步将有限并封闭性推广至可数并。结合德摩根律 @ref(eq-mt-demorgan)与@ref(def-mt-algebra-sigma) 容易推知，若 $\mathcal{F}$ 为 $\sigma$-代数，则必有 $\varnothing = X^c \in \mathcal{F}$，对任意 $A, B \in \mathcal{F}$ 有 $A \setminus B = A \cap B^c \in \mathcal{F}$ 与 $A \triangle B \in \mathcal{F}$，且对任意序列 $\left\{A_n\right\}_{n=1}^{\infty} \subseteq \mathcal{F}$，不仅 $\displaystyle \bigcap_{n=1}^{\infty} A_n \in \mathcal{F}$，其上极限 $\displaystyle \limsup_n A_n$ 与下极限 $\displaystyle \liminf_n A_n$ 也均属于 $\mathcal{F}$。

::: example {#exa-mt-finite-sigma title="有限集上的 $\\sigma$-代数与信息粒度"}
设 $X = \left\{1, 2, 3, 4\right\}$。$X$ 上最小的 $\sigma$-代数是平凡 $\sigma$-代数 $\mathcal{F}_{\min} = \left\{\varnothing, X\right\}$，它仅能区分全集与空集；中间层级的 $\sigma$-代数如 $\mathcal{F}_1 = \left\{\varnothing, \left\{1, 2\right\}, \left\{3, 4\right\}, X\right\}$ 将空间划分为两个不可再分的原子块 $\left\{1, 2\right\}$ 与 $\left\{3, 4\right\}$；最大的 $\sigma$-代数则是幂集 $\mathcal{P}\left(X\right)$，包含全部 $2^4 = 16$ 个子集。在概率论中，$\sigma$-代数越大意味着可分辨的随机事件越丰富，即所掌握的信息越精细。
:::

由于任意族 $\sigma$-代数的交集仍构成 $\sigma$-代数，我们可以从任意给定的初始集合族出发，生成包含它的最小可测结构。

::: definition {#def-mt-generated-borel title="生成的 $\\sigma$-代数与 Borel $\\sigma$-代数"}
设 $\mathcal{C} \subseteq \mathcal{P}\left(X\right)$ 为任意子集族，由 $\mathcal{C}$ 生成的 $\sigma$-代数定义为包含 $\mathcal{C}$ 的全部 $\sigma$-代数的交集：

$$
\sigma\left(\mathcal{C}\right) \coloneqq \bigcap_{\substack{\mathcal{F} \supseteq \mathcal{C} \\ \mathcal{F}\text{ 为 }\sigma\text{-代数}}} \mathcal{F}.
$$ {#eq-mt-generated-sigma}

  当 $X$ 为拓扑空间时，由 $X$ 中全体开集生成的 $\sigma$-代数称为 $X$ 上的 Borel $\sigma$-代数，记为 $\mathcal{B}\left(X\right)$，其元素称为 Borel 集。
:::

对于一维欧氏空间 $\RR$，由于每个开集均可表为至多可数个互不相交有理端点开区间的并，而半开区间、闭区间与半无限射线又可通过可数次并交补运算相互转化，因此 $\mathcal{B}\left(\RR\right)$ 具有多种等价生成族：

$$
\begin{aligned}
\mathcal{B}\left(\RR\right) &= \sigma\bigl(\left\{\left(a, b\right) \mid a < b\right\}\bigr) \\
  &= \sigma\bigl(\left\{\left(a, b\right] \mid a < b\right\}\bigr) \\
  &= \sigma\bigl(\left\{\left(-\infty, a\right] \mid a \in \RR\right\}\bigr) \\
  &= \sigma\bigl(\left\{\left(-\infty, q\right] \mid q \in \QQ\right\}\bigr).
\end{aligned}
$$ {#eq-mt-borel-generators}

Borel $\sigma$-代数包含一切开集、闭集、单点集、可数集以及 $F_\sigma$ 集（可数个闭集之并）、$G_\delta$ 集（可数个开集之交）等全部经可数次集合运算由开集构造出的集合，是实分析与概率分布理论的标准可测结构。

### 其他集合族、Dynkin pi-lambda 定理与单调类定理

在测度扩张、唯一性证明与乘积测度构造中，往往难以直接验证某个性质对全体 $\sigma\left(\mathcal{C}\right)$ 中的集合都成立，而需借助较弱的集合族作为桥梁。@ref(tab-mt-set-families) 汇总了测度论中六类核心辅助集合族。

::: table {#tab-mt-set-families caption="测度论中的重要集合族"}
| **集合族名称** | **公理刻画与结构特点** |
| --- | --- |
| 环（Ring） | 非空子集族 $\mathcal{R}$，对有限并（$A \cup B \in \mathcal{R}$）与差集（$A \setminus B \in \mathcal{R}$）封闭 |
| $\sigma$-环（$\sigma$-Ring） | 非空子集族，对可数并集与差集封闭（不强制要求包含全集 $X$） |
| 半环（Semiring） | 包含 $\varnothing$、对有限交封闭，且任意差集 $A \setminus B$ 可表为有限个两两不交成员的并 |
| $\pi$-系（$\pi$-System） | 对有限交集封闭的集合族（若 $A, B \in \mathcal{P}$，则 $A \cap B \in \mathcal{P}$） |
| $\lambda$-系（$\lambda$-System） | 包含 $X$，对真包含差集（$A \subseteq B \implies B \setminus A \in \mathcal{L}$）及可数不交并封闭（等价地对补集及递增并封闭） |
| 单调类（Monotone Class） | 对递增集合列的并（$A_n \uparrow A \implies A \in \mathcal{M}$）与递减集合列的交（$A_n \downarrow A \implies A \in \mathcal{M}$）封闭 |
:::

显见一个集合族同时为 $\pi$-系与 $\lambda$-系当且仅当它是 $\sigma$-代数；同时为集合代数与单调类当且仅当它是 $\sigma$-代数。由此引出测度论中证明测度唯一性与可测性的两大基石定理[@billingsley-pm; @durrett-probability]。

::: theorem {#thm-mt-pi-lambda title="Dynkin $\\pi$-$\\lambda$ 定理"}
设 $\mathcal{P}$ 是 $X$ 上的 $\pi$-系，$\mathcal{L}$ 是 $X$ 上的 $\lambda$-系。若 $\mathcal{P} \subseteq \mathcal{L}$，则必有 $\sigma\left(\mathcal{P}\right) \subseteq \mathcal{L}$。
:::

::: proof
令 $\mathcal{L}_0$ 为包含 $\mathcal{P}$ 的最小 $\lambda$-系（即所有包含 $\mathcal{P}$ 的 $\lambda$-系之交），则 $\mathcal{P} \subseteq \mathcal{L}_0 \subseteq \mathcal{L}$。只需证明 $\mathcal{L}_0$ 亦是 $\pi$-系，从而为 $\sigma$-代数，即可得 $\sigma\left(\mathcal{P}\right) \subseteq \mathcal{L}_0 \subseteq \mathcal{L}$。对任意 $A \in \mathcal{L}_0$，定义 $\mathcal{L}_A \coloneqq \left\{B \subseteq X \mid A \cap B \in \mathcal{L}_0\right\}$。直接验证知 $\mathcal{L}_A$ 是 $\lambda$-系：首先 $X \in \mathcal{L}_A$；其次若 $B_1 \subseteq B_2$ 属于 $\mathcal{L}_A$，则 $A \cap \left(B_2 \setminus B_1\right) = \left(A \cap B_2\right) \setminus \left(A \cap B_1\right) \in \mathcal{L}_0$；再次若 $\left\{B_n\right\}$ 为 $\mathcal{L}_A$ 中两两不交列，则 $A \cap \bigsqcup_n B_n = \bigsqcup_n \left(A \cap B_n\right) \in \mathcal{L}_0$。当 $A \in \mathcal{P}$ 时，因 $\mathcal{P}$ 为 $\pi$-系，有 $\mathcal{P} \subseteq \mathcal{L}_A$，由 $\mathcal{L}_0$ 的最小性得 $\mathcal{L}_0 \subseteq \mathcal{L}_A$。这说明对一切 $A \in \mathcal{P}$ 与 $B \in \mathcal{L}_0$ 均有 $A \cap B \in \mathcal{L}_0$，亦即对任意 $B \in \mathcal{L}_0$ 有 $\mathcal{P} \subseteq \mathcal{L}_B$。再次应用最小性得 $\mathcal{L}_0 \subseteq \mathcal{L}_B$，故对任意 $A, B \in \mathcal{L}_0$ 均有 $A \cap B \in \mathcal{L}_0$，证毕。
:::

::: theorem {#thm-mt-monotone-class title="单调类定理"}
设 $\mathcal{A}$ 是 $X$ 上的集合代数，$\mathcal{M}$ 是 $X$ 上的单调类。若 $\mathcal{A} \subseteq \mathcal{M}$，则 $\sigma\left(\mathcal{A}\right) \subseteq \mathcal{M}$。换言之，包含集合代数 $\mathcal{A}$ 的最小单调类恰好等于 $\sigma\left(\mathcal{A}\right)$。
:::

$\pi$-$\lambda$ 定理最经典的应用是判定两个有限测度的相等性：若有限测度 $\mu, \nu$ 在生成 $\sigma$-代数的 $\pi$-系 $\mathcal{P}$ 上取值相等且满足总质量相等 $\mu\left(X\right) = \nu\left(X\right) < \infty$，则集合族 $\mathcal{L} = \left\{A \in \sigma\left(\mathcal{P}\right) \mid \mu\left(A\right) = \nu\left(A\right)\right\}$ 构成包含 $\mathcal{P}$ 的 $\lambda$-系，由@ref(thm-mt-pi-lambda) 即知 $\mu$ 与 $\nu$ 在整个 $\sigma\left(\mathcal{P}\right)$ 上恒等。特别地，实数轴上的累积分布函数 $F\left(x\right) = \mu\bigl(\left(-\infty, x\right]\bigr)$ 唯一确定其对应的 Borel 概率测度。

## 测度空间与测度的基本性质 {#sec-mt-measure-spaces}

### 测度公理与测度空间

可测空间 $\left(X, \mathcal{F}\right)$ 仅规定了哪些集合允许被测量，而赋予这些集合以非负广义实数值的集合函数便是测度。

::: definition {#def-mt-measure title="测度与测度空间"}
设 $\left(X, \mathcal{F}\right)$ 为可测空间。映射 $\mu \colon \mathcal{F} \to \left[0, +\infty\right]$ 称为 $\left(X, \mathcal{F}\right)$ 上的一个测度（Measure），如果它满足以下两条公理：

1. 空集零测性：$\mu\left(\varnothing\right) = 0$；

2. 可数可加性（Countable Additivity）：对任意两两互不相交的可测集列 $\left\{A_n\right\}_{n=1}^{\infty} \subseteq \mathcal{F}$，均有

$$
\mu\left(\bigsqcup_{n=1}^{\infty} A_n\right) = \sum_{n=1}^{\infty} \mu\left(A_n\right).
$$ {#eq-mt-countable-additivity}

  三元组 $\left(X, \mathcal{F}, \mu\right)$ 称为测度空间（Measure Space）。
:::

上述两条简洁公理将欧氏空间中的长度、面积、体积以及概率论中的概率统一在同一抽象框架之中。由测度公理可直接导出下列基本运算性质。

::: proposition {#prop-mt-measure-basic title="测度的基本性质"}
设 $\left(X, \mathcal{F}, \mu\right)$ 为测度空间，$A, B, A_1, A_2, \dots \in \mathcal{F}$，则：

1. 有限可加性：若 $A_1, \dots, A_n$ 两两不交，则 $\displaystyle \mu\bigl(\bigsqcup_{k=1}^{n} A_k\bigr) = \sum_{k=1}^{n} \mu\left(A_k\right)$；

2. 单调性：若 $A \subseteq B$，则 $\mu\left(A\right) \leq \mu\left(B\right)$；若进一步有 $\mu\left(A\right) < \infty$，则差集公式 $\mu\left(B \setminus A\right) = \mu\left(B\right) - \mu\left(A\right)$ 成立；

3. 容斥关系：$\mu\left(A \cup B\right) + \mu\left(A \cap B\right) = \mu\left(A\right) + \mu\left(B\right)$；

4. 可数次可加性（Countable Subadditivity）：

$$
\mu\left(\bigcup_{n=1}^{\infty} A_n\right) \leq \sum_{n=1}^{\infty} \mu\left(A_n\right).
$$ {#eq-mt-subadditivity}
:::

::: proof
(1) 令 $A_k = \varnothing$（$k > n$）代入可数可加性 @ref(eq-mt-countable-additivity)即得。(2) 将 $B$ 分解为不交并 $B = A \sqcup \left(B \setminus A\right)$，得 $\mu\left(B\right) = \mu\left(A\right) + \mu\left(B \setminus A\right) \geq \mu\left(A\right)$；当 $\mu\left(A\right) < \infty$ 时可合法移项（有限性条件旨在避免无意义的 $\infty - \infty$）。(3) 利用不交分解 $A \cup B = A \sqcup \left(B \setminus A\right)$ 与 $B = \left(A \cap B\right) \sqcup \left(B \setminus A\right)$，两式分别加上 $\mu\left(A \cap B\right)$ 与 $\mu\left(A\right)$ 即可（对含无穷的情形两侧均为 $+\infty$，依然成立）。(4) 令 $B_1 \coloneqq A_1$，$\displaystyle B_n \coloneqq A_n \setminus \bigcup_{k=1}^{n-1} A_k$（$n \geq 2$），则 $\left\{B_n\right\}$ 两两不交，$B_n \subseteq A_n$ 且 $\displaystyle \bigsqcup_{n=1}^{\infty} B_n = \bigcup_{n=1}^{\infty} A_n$。由可数可加性与单调性即得 $\displaystyle \mu\bigl(\bigcup_{n=1}^{\infty} A_n\bigr) = \sum_{n=1}^{\infty} \mu\left(B_n\right) \leq \sum_{n=1}^{\infty} \mu\left(A_n\right)$。
:::

### 测度的连续性

测度的可数可加性等价于有限可加性加上单调集合列上的极限连续性，这一连续性定理是后续推导单调收敛定理与叶戈罗夫定理的直接源头。

::: theorem {#thm-mt-measure-continuity title="测度的从下连续性与从上连续性"}
设 $\left(X, \mathcal{F}, \mu\right)$ 为测度空间，$\left\{A_n\right\}_{n=1}^{\infty} \subseteq \mathcal{F}$。

1. 从下连续性（Continuity from Below）：若 $A_1 \subseteq A_2 \subseteq \dots$，记 $\displaystyle A \coloneqq \bigcup_{n=1}^{\infty} A_n$，则

$$
\mu\left(A\right) = \lim_{n \to \infty} \mu\left(A_n\right).
$$ {#eq-mt-cont-below}

2. 从上连续性（Continuity from Above）：若 $A_1 \supseteq A_2 \supseteq \dots$ 且存在某个 $n_0$ 使 $\mu\left(A_{n_0}\right) < \infty$（通常要求 $\mu\left(A_1\right) < \infty$），记 $\displaystyle A \coloneqq \bigcap_{n=1}^{\infty} A_n$，则

$$
\mu\left(A\right) = \lim_{n \to \infty} \mu\left(A_n\right).
$$ {#eq-mt-cont-above}
:::

::: proof
对 (1)，约定 $A_0 \coloneqq \varnothing$，令 $D_n \coloneqq A_n \setminus A_{n-1}$（$n \geq 1$）。则 $\left\{D_n\right\}$ 两两不交，且对每个 $N$ 有 $A_N = \bigsqcup_{n=1}^{N} D_n$，$A = \bigsqcup_{n=1}^{\infty} D_n$。由可数可加性得

$$
\begin{aligned}
\mu\left(A\right) &= \sum_{n=1}^{\infty} \mu\left(D_n\right) \\
  &= \lim_{N \to \infty} \sum_{n=1}^{N} \mu\left(D_n\right) \\
  &= \lim_{N \to \infty} \mu\left(A_N\right).
\end{aligned}
$$ {numbered=false}

  对 (2)，不妨设 $\mu\left(A_1\right) < \infty$。令 $B_n \coloneqq A_1 \setminus A_n$，则 $B_1 \subseteq B_2 \subseteq \dots$ 且 $\displaystyle \bigcup_{n=1}^{\infty} B_n = A_1 \setminus A$。由从下连续性与差集公式得

$$
\begin{aligned}
\mu\left(A_1\right) - \mu\left(A\right) &= \mu\left(A_1 \setminus A\right) \\
  &= \lim_{n \to \infty} \mu\left(A_1 \setminus A_n\right) \\
  &= \mu\left(A_1\right) - \lim_{n \to \infty} \mu\left(A_n\right).
\end{aligned}
$$ {numbered=false}

  因 $\mu\left(A_1\right) < \infty$，两边消去 $\mu\left(A_1\right)$ 即得 $\displaystyle \mu\left(A\right) = \lim_{n \to \infty} \mu\left(A_n\right)$。
:::

::: remark
从上连续性中的有限测度前提不可删去。例如在配备勒贝格测度 $\lambda$ 的实数轴 $\RR$ 上，令 $A_n = \left[n, +\infty\right)$，则 $A_1 \supseteq A_2 \supseteq \dots$ 且 $\displaystyle \bigcap_{n=1}^{\infty} A_n = \varnothing$，于是 $\displaystyle \lambda\bigl(\bigcap_{n=1}^{\infty} A_n\bigr) = 0$，但对一切 $n$ 均有 $\lambda\left(A_n\right) = +\infty$，故 $\displaystyle \lim_{n \to \infty} \lambda\left(A_n\right) = +\infty \neq 0$。
:::

### 常见测度类型与 sigma-有限性

根据测度在空间上的分布特征与总质量大小，测度论中常区分若干重要测度类型，如@ref(tab-mt-measure-types) 所示。

::: table {#tab-mt-measure-types caption="常见测度类型及其特征"}
| **测度类型** | **定义与核心含义** |
| --- | --- |
| 零测度（Zero Measure） | 对一切 $A \in \mathcal{F}$ 恒有 $\mu\left(A\right) = 0$ |
| 计数测度（Counting Measure） | $\mu\left(A\right) = \left\lvert A \right\rvert$（有限集取元素个数，无限集取 $+\infty$） |
| 狄拉克测度（Dirac Measure） | 给定 $x_0 \in X$，$\delta_{x_0}\left(A\right) = 1$ 若 $x_0 \in A$，否则为 $0$，质量集中于单点 |
| 勒贝格测度（Lebesgue Measure） | 欧氏空间 $\RR^n$ 上广义长度、面积与体积测度 $\lambda^n$ |
| 概率测度（Probability Measure） | 满足归一化条件 $\mu\left(X\right) = 1$ 的有限测度 |
| 有限测度（Finite Measure） | 满足全空间测度有限，即 $\mu\left(X\right) < \infty$ |
| $\sigma$-有限测度（$\sigma$-Finite Measure） | 存在可测列 $\left\{X_n\right\}$ 使 $\displaystyle X = \bigcup_{n=1}^{\infty} X_n$ 且对每个 $n$ 有 $\mu\left(X_n\right) < \infty$ |
| 局部有限测度（Locally Finite Measure） | 拓扑空间上每一点均存在测度有限的开邻域 |
| 原子与无原子测度 | 存在正测度原子（任一可测子集测度为 $0$ 或与其相等）者称含原子，否则称无原子 |
:::

计数测度将无穷级数求和纳入积分理论：在自然数集 $\NN$ 上关于计数测度的积分本质上就是数列求和。狄拉克测度 $\delta_{x_0}$ 则是刻画离散概率分布与广义点质量的基本工具。在诸多测度性质中，$\sigma$-有限性尤为关键：尽管实数轴的勒贝格总测度为 $+\infty$，但分解 $\displaystyle \RR = \bigcup_{n=1}^{\infty} \left[-n, n\right]$ 中每块区间测度均为 $2n < \infty$，故 $\lambda$ 是 $\sigma$-有限测度；相比之下，不可数集 $\RR$ 上的计数测度既非有限也非 $\sigma$-有限（因任意可数个有限集之并至多可数，不可能覆盖 $\RR$）。$\sigma$-有限性是 Carathéodory 扩张唯一性、Fubini–Tonelli 定理与 Radon–Nikodym 定理的核心前提条件。

## 外测度与 Carathéodory 扩张定理 {#sec-mt-caratheodory}

### 外测度与勒贝格外测度

前述公理刻画了测度应当满足的性质，但并未说明如何从区间长度这样的初等概念出发，严格构造出定义在整个 $\sigma$-代数上的测度。其标准途径是先在全部子集 $\mathcal{P}\left(X\right)$ 上定义要求较弱的外测度，再从中筛选出行为良好的可测集。

::: definition {#def-mt-outer-measure title="外测度"}
集合函数 $\mu^* \colon \mathcal{P}\left(X\right) \to \left[0, +\infty\right]$ 称为 $X$ 上的外测度（Outer Measure），若它满足：

1. 空集为零：$\mu^*\left(\varnothing\right) = 0$；

2. 单调性：若 $A \subseteq B \subseteq X$，则 $\mu^*\left(A\right) \leq \mu^*\left(B\right)$；

3. 可数次可加性：对任意子集列 $\left\{A_n\right\}_{n=1}^{\infty} \subseteq \mathcal{P}\left(X\right)$，均有

$$
\mu^*\left(\bigcup_{n=1}^{\infty} A_n\right) \leq \sum_{n=1}^{\infty} \mu^*\left(A_n\right).
$$ {#eq-mt-outer-subadd}
:::

外测度作用于 $X$ 的一切子集，但付出的代价是放弃了可数可加性，仅保留可数次可加性。在实数轴 $\RR$ 上，用可数个开区间覆盖任意子集 $A \subseteq \RR$，对其长度总和取下确界，即得勒贝格外测度（Lebesgue Outer Measure）：

$$
\lambda^*\left(A\right) \coloneqq \inf\left\{\sum_{n=1}^{\infty} \left(b_n - a_n\right) \mid A \subseteq \bigcup_{n=1}^{\infty} \left(a_n, b_n\right),\ a_n < b_n\right\}.
$$ {#eq-mt-lebesgue-outer}

易验证 $\lambda^*$ 满足@ref(def-mt-outer-measure) 的全部三条公理，且对任意区间 $I$（无论开闭）均有 $\lambda^*\left(I\right)$ 等于其长度（下界需结合闭区间的 Heine–Borel 有限覆盖定理证明）。

### Carathéodory 可测性条件与扩张定理

外测度之所以不能在 $\mathcal{P}\left(X\right)$ 上满足可加性，是因为某些病态集合在分割测试集时会产生额外重叠亏损。Carathéodory 提出了一项极为巧妙的切分准则来刻画良态可测集[@folland-real; @stein-shakarchi-real]。

::: definition {#def-mt-caratheodory-cond title="Carathéodory 可测性条件"}
设 $\mu^*$ 是 $X$ 上的外测度。若子集 $A \subseteq X$ 对任意测试集合 $E \subseteq X$ 均满足

$$
\mu^*\left(E\right) = \mu^*\left(E \cap A\right) + \mu^*\left(E \cap A^c\right),
$$ {#eq-mt-caratheodory}

  则称 $A$ 是 $\mu^*$-可测的（或 Carathéodory 可测的）。记全体 $\mu^*$-可测集构成的集合族为 $\mathcal{M}\left(\mu^*\right)$。
:::

由外测度的次可加性，不等式 $\mu^*\left(E\right) \leq \mu^*\left(E \cap A\right) + \mu^*\left(E \cap A^c\right)$ 恒成立，故验证 @ref(eq-mt-caratheodory)只需对满足 $\mu^*\left(E\right) < \infty$ 的测试集检验反向不等式 $\mu^*\left(E\right) \geq \mu^*\left(E \cap A\right) + \mu^*\left(E \cap A^c\right)$。直观上，Carathéodory 可测集是一把干净的“切刀”，能够将任意子集 $E$ 精确地分割为 $E \cap A$ 与 $E \cap A^c$ 两部分而无任何外测度损失。

::: theorem {#thm-mt-caratheodory title="Carathéodory 定理"}
设 $\mu^*$ 为 $X$ 上的外测度，则 $\mathcal{M}\left(\mu^*\right)$ 是 $X$ 上的 $\sigma$-代数，且 $\mu^*$ 在 $\mathcal{M}\left(\mu^*\right)$ 上的限制 $\mu \coloneqq \mu^*\big|_{\mathcal{M}\left(\mu^*\right)}$ 是一个完备测度（即一切外测度为零的集合均属于 $\mathcal{M}\left(\mu^*\right)$）。
:::

::: proof
显然 $\varnothing \in \mathcal{M}\left(\mu^*\right)$，且@ref(eq-mt-caratheodory)关于 $A$ 与 $A^c$ 对称，故 $\mathcal{M}\left(\mu^*\right)$ 对补集封闭。若 $A, B \in \mathcal{M}\left(\mu^*\right)$，对任意 $E \subseteq X$ 依次用 $A$ 与 $B$ 切分：

$$
\begin{aligned}
\mu^*\left(E\right)
    &= \mu^*\left(E \cap A\right) + \mu^*\left(E \cap A^c\right) \\
    &= \mu^*\left(E \cap A \cap B\right) + \mu^*\left(E \cap A \cap B^c\right) + \mu^*\left(E \cap A^c \cap B\right) + \mu^*\left(E \cap A^c \cap B^c\right) \\
    &\geq \mu^*\bigl(E \cap \left(A \cup B\right)\bigr) + \mu^*\bigl(E \cap \left(A \cup B\right)^c\bigr),
\end{aligned}
$$ {numbered=false}

  其中末步应用了 $\left(A \cup B\right) = \left(A \cap B\right) \sqcup \left(A \cap B^c\right) \sqcup \left(A^c \cap B\right)$ 与外测度次可加性，故 $\mathcal{M}\left(\mu^*\right)$ 构成集合代数。

  进一步，若 $\left\{A_n\right\}_{n=1}^{\infty}$ 为 $\mathcal{M}\left(\mu^*\right)$ 中两两不交的序列，记 $B_N \coloneqq \bigsqcup_{n=1}^{N} A_n$ 与 $B \coloneqq \bigsqcup_{n=1}^{\infty} A_n$。对任意 $E \subseteq X$，反复以 $A_n$ 切分 $E \cap B_N$ 归纳可得 $\displaystyle \mu^*\left(E \cap B_N\right) = \sum_{n=1}^{N} \mu^*\left(E \cap A_n\right)$。由于 $B_N \in \mathcal{M}\left(\mu^*\right)$ 且 $B^c \subseteq B_N^c$，有

$$
\begin{aligned}
\mu^*\left(E\right) &= \mu^*\left(E \cap B_N\right) + \mu^*\left(E \cap B_N^c\right) \\
  &\geq \sum_{n=1}^{N} \mu^*\left(E \cap A_n\right) + \mu^*\left(E \cap B^c\right).
\end{aligned}
$$ {numbered=false}

  令 $N \to \infty$ 并结合外测度次可加性，得

$$
\begin{aligned}
\mu^*\left(E\right) &\geq \sum_{n=1}^{\infty} \mu^*\left(E \cap A_n\right) + \mu^*\left(E \cap B^c\right) \\
  &\geq \mu^*\left(E \cap B\right) + \mu^*\left(E \cap B^c\right) \\
  &\geq \mu^*\left(E\right).
\end{aligned}
$$ {numbered=false}

  因此不等号全取等号：一方面 $B \in \mathcal{M}\left(\mu^*\right)$，由于任意可数并皆可化为不交可数并，故 $\mathcal{M}\left(\mu^*\right)$ 为 $\sigma$-代数；另一方面令 $E = B$ 即得 $\displaystyle \mu^*\left(B\right) = \sum_{n=1}^{\infty} \mu^*\left(A_n\right)$，证得可数可加性。最后，若 $\mu^*\left(N\right) = 0$，则对任意 $E \subseteq X$ 有 $\mu^*\left(E \cap N\right) + \mu^*\left(E \cap N^c\right) \leq \mu^*\left(N\right) + \mu^*\left(E\right) = \mu^*\left(E\right)$，故 $N \in \mathcal{M}\left(\mu^*\right)$，完备性成立。
:::

为实现从初等集合族到 $\sigma$-代数的系统测度构造，引入预测度（Premeasure）的概念。

::: definition {#def-mt-premeasure title="预测度"}
设 $\mathcal{A}$ 为 $X$ 上的集合代数。函数 $\mu_0 \colon \mathcal{A} \to \left[0, +\infty\right]$ 称为 $\mathcal{A}$ 上的预测度（Premeasure），若 $\mu_0\left(\varnothing\right) = 0$，且对任意两两不交的序列 $\left\{A_n\right\}_{n=1}^{\infty} \subseteq \mathcal{A}$，只要 $\bigsqcup_{n=1}^{\infty} A_n \in \mathcal{A}$，就有 $\displaystyle \mu_0\bigl(\bigsqcup_{n=1}^{\infty} A_n\bigr) = \sum_{n=1}^{\infty} \mu_0\left(A_n\right)$。
:::

给定集合代数 $\mathcal{A}$ 上的预测度 $\mu_0$，可在 $\mathcal{P}\left(X\right)$ 上诱导外测度

$$
\mu^*\left(E\right) \coloneqq \inf\left\{\sum_{n=1}^{\infty} \mu_0\left(A_n\right) \mid E \subseteq \bigcup_{n=1}^{\infty} A_n,\ A_n \in \mathcal{A}\right\}.
$$ {#eq-mt-induced-outer}

由此可确立整个测度构造论的核心定理[@folland-real; @billingsley-pm]。

::: theorem {#thm-mt-extension title="Carathéodory 扩张定理"}
设 $\mu_0$ 是集合代数 $\mathcal{A} \subseteq \mathcal{P}\left(X\right)$ 上的预测度，$\mu^*$ 为由@ref(eq-mt-induced-outer)诱导的外测度。则：

1. $\mathcal{A} \subseteq \mathcal{M}\left(\mu^*\right)$，且 $\mu^*\big|_{\mathcal{A}} = \mu_0$；因而 $\mu \coloneqq \mu^*\big|_{\sigma\left(\mathcal{A}\right)}$ 是 $\mu_0$ 到 $\sigma\left(\mathcal{A}\right)$ 上的测度扩张；
2. 若 $\mu_0$ 是 $\sigma$-有限的（即存在 $\left\{X_n\right\}_{n=1}^{\infty} \subseteq \mathcal{A}$ 使 $\displaystyle X = \bigcup_n X_n$ 且 $\mu_0\left(X_n\right) < \infty$），则 $\mu_0$ 在 $\sigma\left(\mathcal{A}\right)$ 上的测度扩张是唯一的。
:::

![Carathéodory 测度扩张构造流程](../assets/figures/fig-mt-caratheodory-flow.svg) {#fig-mt-caratheodory-flow caption="Carathéodory 测度扩张构造流程"}

@ref(fig-mt-caratheodory-flow) 总结了测度扩张的完整路线。在实数轴 $\RR$ 上，取所有左开右闭区间 $\left(a, b\right]$（含无界情形 $\left(-\infty, b\right]$ 与 $\left(a, +\infty\right)$）的有限不交并构成集合代数 $\mathcal{A}$，并赋予初始长度 $\mu_0\bigl(\left(a, b\right]\bigr) = b - a$。验证 $\mu_0$ 是 $\sigma$-有限预测度后，由@ref(thm-mt-extension) 立得 Borel $\sigma$-代数 $\mathcal{B}\left(\RR\right)$ 上唯一的长度测度，而在更大的完备 $\sigma$-代数 $\mathcal{M}\left(\lambda^*\right)$ 上的限制便是下一章将深入剖析的勒贝格测度。
