---
id: ch-sets-axiomatic
title: "公理化集合论与现代专题导引"
---

# 公理化集合论与现代专题导引

前五章所展开的集合论在绝大部分日常数学应用中运作良好，但若不对“什么样的性质能定义集合”施加公理约束，逻辑悖论将直接动摇数学基础。本章首先剖析罗素悖论与策梅洛–弗兰克尔公理体系（ZFC），阐明选择公理的三大等价形式及经典应用，随后介绍连续统假设独立性、可构造宇宙、迫使法、大基数与描述集合论，并以康托尔集、维塔利不可测集、拓扑与凸集等跨分支核心对象收束本部分。

## 公理化集合论 {#sec-sets-axiomatic}

### 朴素集合论的危机与罗素悖论

早期朴素集合论隐含了无限制概括原则（Unrestricted Comprehension）：对任意谓词 $P\left(x\right)$，总存在集合 $\left\{x \mid P\left(x\right)\right\}$。罗素（Bertrand Russell）在 1901 年构造了一个极其简洁的反例，揭示了该原则的内在矛盾（参见[@enderton-set-theory; @jech-set-theory]）。

::: theorem {#thm-sets-russell title="罗素悖论（Russell's Paradox）"}
在允许无限制概括原则的体系中，令 $R \coloneqq \left\{x \mid x \notin x\right\}$ 为“一切不属于自身的集合所组成的集合”，则导出逻辑矛盾：

$$
R \in R \iff R \notin R.
$$ {#eq-sets-russell}
:::

除罗素悖论外，同一时期还发现了康托尔悖论（若存在包含一切集合的全集 $U$，则 $\mathcal{P}\left(U\right) \subseteq U$ 导出 $\left\lvert \mathcal{P}\left(U\right) \right\rvert \leq \left\lvert U \right\rvert$，与康托尔@ref(thm-sets-cantor) 矛盾）与布拉利–福尔蒂悖论（若全体序数构成集合 $\Omega$，则 $\Omega$ 自身亦为序数，导致 $\Omega < \Omega + 1 \in \Omega$）。这些悖论表明：像“一切集合”或“一切序数”这样过于庞大的汇集不能被当作集合处理，必须借助严密的公理体系限定集合的构造方式。

### ZF 公理体系与真类

当代数学最标准的公理化基础是策梅洛–弗兰克尔公理体系（Zermelo–Fraenkel Set Theory, ZF），连同选择公理（AC）合称 ZFC。其核心公理如@ref(tab-sets-zfc-axioms)所列。

::: table {#tab-sets-zfc-axioms caption="ZF 公理体系的九条核心公理"}
| **公理名称** | **数学内容与核心作用** |
| --- | --- |
| 外延公理（Extensionality） | $\forall A\,\forall B,\;\left[\forall x\,\left(x \in A \Leftrightarrow x \in B\right)\right] \Rightarrow A = B$：集合由元素唯一决定 |
| 空集公理（Empty Set） | $\exists A\,\forall x,\, x \notin A$：保证空集 $\emptyset$ 存在 |
| 配对公理（Pairing） | 对任意 $a, b$ 存在集合 $\left\{a, b\right\}$（取 $a = b$ 得单元素集 $\left\{a\right\}$） |
| 并集公理（Union） | 对任意集合 $A$ 存在广义并 $\displaystyle \bigcup A = \left\{x \mid \exists B \in A,\, x \in B\right\}$ |
| 幂集公理（Power Set） | 对任意集合 $A$ 存在幂集 $\mathcal{P}\left(A\right) = \left\{B \mid B \subseteq A\right\}$ |
| 无穷公理（Infinity） | 存在归纳集 $I$ 满足 $\emptyset \in I$ 且 $x \in I \Rightarrow x \cup \left\{x\right\} \in I$，由此导出 $\omega = \NN$ |
| 分离公理模式（Separation） | 对给定集合 $A$ 及合法一阶公式 $\varphi$，存在子集 $\left\{x \in A \mid \varphi\left(x\right)\right\}$ |
| 替换公理模式（Replacement） | 若一阶公式定义类函数 $F$，则集合 $A$ 的像 $\left\{F\left(x\right) \mid x \in A\right\}$ 仍为集合 |
| 正则公理（Foundation） | 任意非空集合 $A$ 存在 $x \in A$ 使 $x \cap A = \emptyset$，排除循环隶属与无穷降链 |
:::

::: remark
分离公理模式（因每个合法一阶公式对应一条公理实例，故称“模式”）仅允许从已存在的集合 $A$ 中筛选子集 $R_A = \left\{x \in A \mid x \notin x\right\}$，而非凭空由性质定义集合。下面立即看出，这一限制非但消解了悖论，反而转化为一条严谨定理。
:::

::: theorem {#thm-sets-no-universal title="不存在包含一切集合的集合"}
在 ZF 公理体系中，不存在包含所有集合的“绝对全集” $U$。
:::

::: proof
反证法。假设存在集合 $U$ 满足对一切集合 $x$ 均有 $x \in U$。应用分离公理模式构造子集 $R \coloneqq \left\{x \in U \mid x \notin x\right\}$。由于 $R$ 本身是集合，由假设必有 $R \in U$。进而检验 $R \in R$ 与否：若 $R \in R$，则由定义得 $R \notin R$；若 $R \notin R$，结合 $R \in U$ 又推出 $R \in R$。矛盾。故不存在全集 $U$。
:::

在公理化语境下，由一阶公式描述的汇集统称为类（Class）；不能成为集合的类称为真类（Proper Class），例如全体集合类 $V$、全体序数类 $\Ord$ 与全体基数类 $\Card$。结合正则公理与超限递归，全体集合严格分层组织于冯·诺依曼累积层级（Cumulative Hierarchy）之中：

$$
V_0 = \emptyset, \qquad V_{\alpha+1} = \mathcal{P}\left(V_\alpha\right), \qquad V_\lambda = \bigcup_{\alpha < \lambda} V_\alpha, \qquad V = \bigcup_{\alpha \in \Ord} V_\alpha.
$$ {#eq-sets-cumulative}

每个集合 $A$ 首次出现的层级由其秩（Rank） $\rank\left(A\right) = \sup_{x \in A} \left(\rank\left(x\right) + 1\right)$ 刻画，满足 $A \subseteq V_{\rank\left(A\right)}$ 与 $A \in V_{\rank\left(A\right)+1}$。

立足 ZF 公理，现代数学的整个数系与基础结构均可逐层严格构造：自然数 $\NN$ 为有限冯·诺依曼序数；整数 $\ZZ$ 为 $\NN \times \NN$ 在等价关系 $\left(a, b\right) \sim \left(c, d\right) \Leftrightarrow a + d = b + c$ 下的商集；有理数 $\QQ$ 为 $\ZZ \times \left(\ZZ \setminus \left\{0\right\}\right)$ 在 $\left(a, b\right) \sim \left(c, d\right) \Leftrightarrow a d = b c$ 下的商集；实数 $\RR$ 经戴德金分割或有理数柯西序列商集构建；复数 $\CC$ 为 $\RR \times \RR$ 配以复代数运算。

### 选择公理、佐恩引理与良序定理

::: definition {#def-sets-ac title="选择公理（Axiom of Choice, AC）"}
对任意一族非空集合 $\left\{A_i\right\}_{i \in I}$，均存在选择函数 $\displaystyle f \colon I \to \bigcup_{i \in I} A_i$ 使 $\forall i \in I,\, f\left(i\right) \in A_i$；等价地，非空集合族的笛卡尔积非空：

$$
\left(\forall i \in I,\, A_i \neq \emptyset\right) \implies \prod_{i \in I} A_i \neq \emptyset.
$$ {#eq-sets-ac}
:::

当指标集 $I$ 有限时，@ref(eq-sets-ac)可直接由 ZF 归纳推出；选择公理的真正非构造性在于：对任意无限族允许断言选择函数存在，而无须给出显式选取规则。

::: theorem {#thm-sets-ac-equiv title="选择公理的三大等价形式"}
在 ZF 公理基础上，以下三条命题彼此等价：

1. 选择公理（AC）：任意非空集合族存在选择函数；
2. 佐恩引理（Zorn's Lemma）：若非空偏序集 $\left(P, \preceq\right)$ 中每条全序链在 $P$ 中均有上界，则 $P$ 至少存在一个极大元素；
3. 良序定理（Well-ordering Theorem）：任意集合皆可赋予某种良序关系。
:::

在代数学、泛函分析与拓扑学中，佐恩引理是使用频率最高的等价形式。下面以线性代数中最基础的基存在定理为例，演示其标准论证范式。

::: example {#ex-sets-hamel-basis title="利用佐恩引理证明任意向量空间存在哈梅尔基"}
设 $V$ 为域 $\FF$ 上的非零向量空间。令 $\mathcal{P}$ 为 $V$ 中所有线性无关子集构成的集合族，按集合包含 $\subseteq$ 构成偏序集。因 $V$ 非零，任取 $v \neq 0$ 有 $\left\{v\right\} \in \mathcal{P}$，故 $\mathcal{P}$ 非空。任取 $\mathcal{P}$ 中一条全序链 $\mathcal{C}$，令 $\displaystyle U \coloneqq \bigcup_{S \in \mathcal{C}} S$。要证 $U \in \mathcal{P}$，任取有限个向量 $u_1, \dots, u_k \in U$；因每个 $u_j$ 属于某 $S_j \in \mathcal{C}$ 且 $\mathcal{C}$ 为链，存在最大成员 $S_m \in \mathcal{C}$ 同时包含 $u_1, \dots, u_k$，故这 $k$ 个向量线性无关。由此 $U$ 线性无关，是链 $\mathcal{C}$ 在 $\mathcal{P}$ 中的上界。由佐恩引理，$\mathcal{P}$ 存在极大元素 $B$。下证 $B$ 张成整个 $V$：对任意 $x \in V \setminus B$，由 $B$ 的极大性知 $B \cup \left\{x\right\}$ 线性相关，从而 $x$ 必可表为 $B$ 中有限个向量的线性组合。故 $B$ 即为 $V$ 的哈梅尔基。
:::

除完整选择公理外，分析学中常考察较弱的选择原则，如可数选择公理（$\mathrm{AC}_\omega$）、依赖选择公理（$\mathrm{DC}$）与超滤子引理。值得注意的是，完整 AC 也会导出若干反直觉结论，其中最著名的是巴拿赫–塔斯基悖论（Banach–Tarski Paradox）：三维实心球可分解为有限多个非勒贝格可测点集，仅经刚体旋转与平移即可重组为两个与原球全等的实心球。这并非逻辑矛盾，而是深刻揭示了抽象存在性与测度可测性之间的边界。

## 现代高等集合论导引 {#sec-sets-advanced}

### 连续统假设、不完备性与独立性

由 @ref(sec-sets-cardinals) 可知 $\aleph_0 < \aleph_1 \leq 2^{\aleph_0} = \mathfrak{c}$。康托尔提出连续统假设（Continuum Hypothesis, CH）：在 $\aleph_0$ 与 $2^{\aleph_0}$ 之间不存在任何中间基数，即 $2^{\aleph_0} = \aleph_1$；其推广形式广义连续统假设（GCH）断言对一切序数 $\alpha$ 均有 $2^{\aleph_\alpha} = \aleph_{\alpha+1}$。

这一居于希尔伯特二十三个问题之首的难题，最终由哥德尔（Kurt Gödel）与科恩（Paul Cohen）以元数学独立性的形式彻底解决。

::: theorem {#thm-sets-ch-independence title="连续统假设对 ZFC 的独立性（Gödel 1940, Cohen 1963）"}
若 ZF 相容，则：

1. （Gödel）存在满足 ZFC 与 GCH 的内模型（可构造宇宙 $L$），从而 $\mathrm{ZFC} + \mathrm{GCH}$ 相对相容；
2. （Cohen）通过迫使法可构造满足 ZFC 与 $\neg\mathrm{CH}$ 的泛型扩张模型，从而 $\mathrm{ZFC} + \neg\mathrm{CH}$ 相对相容。

  因此，在 ZFC 相容的前提下，CH（及 GCH）既不可由 ZFC 证明，也不可由 ZFC 证伪：

$$
\mathrm{ZFC} \nvdash \mathrm{CH}, \qquad \mathrm{ZFC} \nvdash \neg\mathrm{CH}.
$$ {#eq-sets-ch-indep}
:::

上述独立性现象与数理逻辑的根本局限息息相关。记 $T \vdash P$ 表示命题 $P$ 在形式理论 $T$ 中可有限步推导，$M \models P$ 表示 $P$ 在模型 $M$ 中为真。哥德尔的一阶逻辑完备性定理保证了“可证性与所有模型中普遍有效等价”；然而对于足够强以刻画算术的单个公理体系，存在不可逾越的表达边界。

::: theorem {#thm-sets-godel title="哥德尔不完备定理（Gödel's Incompleteness Theorems）"}
1. 第一不完备定理：任何相容、可有效公理化且足以表达初等算术的形式系统 $T$，必存在既不可在 $T$ 中证明、也不可在 $T$ 中否定的命题。
2. 第二不完备定理：此类相容系统无法在自身内部证明自身的一致性；特别地，若 ZFC 相容，则 $\mathrm{ZFC} \nvdash \Con\left(\mathrm{ZFC}\right)$。
:::

### 可构造宇宙、迫使法、大基数与描述集合论

现代集合论沿着两条主线向纵深推进（系统专著参见[@jech-set-theory]）：

**·** 内模型与迫使法：哥德尔定义的可构造宇宙 $L$ 将累积层级 @ref(eq-sets-cumulative)中的全体幂集算子替换为“一阶可定义子集算子” $\Def$：

$$
L_0 = \emptyset, \quad L_{\alpha+1} = \Def\left(L_\alpha\right), \quad L_\lambda = \bigcup_{\alpha < \lambda} L_\alpha, \quad L = \bigcup_{\alpha \in \Ord} L_\alpha.
$$ {#eq-sets-constructible}

  在 $L$ 中公理 $V = L$ 成立，并自动蕴含 AC 与 GCH。与之互补，科恩的迫使法（Forcing）从可数传递模型 $M$ 与偏序条件集 $\PP \in M$ 出发，选取 $M$-泛型滤子 $G$ 构造扩张模型 $M\left[G\right]$，能够精确调控连续统基数 $2^{\aleph_0}$ 的取值。

**·** 大基数公理：大基数（Large Cardinals）是具备极强反射、组合或初等嵌入性质的无限基数，其存在性无法由 ZFC 证明（否则将在 ZFC 内推出 $\Con\left(\mathrm{ZFC}\right)$，违背第二不完备定理）。最基础的大基数为强不可达基数 $\kappa$（满足不可数、正则 $\cf\left(\kappa\right) = \kappa$ 且强极限 $\forall \lambda < \kappa,\, 2^\lambda < \kappa$），其上依次延伸出马洛基数、弱紧致基数、可测基数、伍丁基数与超紧致基数，形成校准数学理论一致性强度的天然标尺。

**·** 描述集合论与决定性：描述集合论研究波兰空间（如 $\RR$ 与贝尔空间 $\NN^\NN$）中子集的拓扑复杂度，建立由开集 $\boldsymbol{\Sigma}_1^0$、闭集 $\boldsymbol{\Pi}_1^0$、$F_\sigma$ 集 $\boldsymbol{\Sigma}_2^0$ 与 $G_\delta$ 集 $\boldsymbol{\Pi}_2^0$ 出发的博雷尔层级及投射层级。与大基数紧密相连的决定性公理（AD）考察两玩家交替出自然数的无限博弈，完整 AD 虽与完整 AC 冲突，但马丁（Donald Martin）在 ZFC 内证明了一切博雷尔博弈皆是决定的。

## 经典分析与几何中的特殊集合 {#sec-sets-special}

集合论不仅是逻辑基础，更直接催生了实分析、拓扑学与凸优化中的关键对象。本节剖析两个经典反例集合——康托尔三分集与维塔利不可测集，并概述拓扑空间、凸集与广义集合概念。

### 康托尔三分集与维塔利不可测集

::: example {#ex-sets-cantor-set title="康托尔三分集（Cantor Set）"}
令 $C_0 = \left[0, 1\right]$。对每个 $n \geq 0$，将 $C_n$ 中每个闭区间三等分并移去中间的开区间，记剩余部分为 $C_{n+1}$（例如 $C_1 = \left[0, 1/3\right] \cup \left[2/3, 1\right]$，迭代过程见@ref(fig-sets-cantor)左图），定义康托尔三分集为

$$
C \coloneqq \bigcap_{n=0}^\infty C_n.
$$ {#eq-sets-cantor-set}

  作为闭集的交，$C$ 为紧致闭集，且兼具以下看似矛盾的深刻性质：

1. 勒贝格测度为零：第 $n$ 步剩余 $2^n$ 个长度为 $3^{-n}$ 的闭区间，故 $\displaystyle \mu\left(C\right) \leq \lim_{n \to \infty} \left(2/3\right)^n = 0$，即 $\mu\left(C\right) = 0$。
2. 基数为连续统 $\mathfrak{c}$：将 $\left[0, 1\right]$ 中的实数作三进制展开，$x \in C$ 当且仅当 $x$ 存在仅由数字 $0$ 和 $2$ 构成的三进制展开 $\displaystyle x = \sum_{k=1}^\infty a_k 3^{-k}$（$a_k \in \left\{0, 2\right\}$）。映射 $\left(a_k\right) \mapsto \left(a_k / 2\right)$ 建立了 $C$ 到 $\left\{0, 1\right\}^\NN$ 的双射，故 $\left\lvert C \right\rvert = 2^{\aleph_0} = \mathfrak{c}$。
3. 无处稠密且豪斯多夫维数为分数：$C$ 不含任何非空开区间（内部为空），却无孤立点（为完美集），且其自相似维数为 $\dim_H C = \ln 2 / \ln 3 \approx 0.63093$。
:::

康托尔集表明“不可数”并不意味着“测度为正”；而下面的维塔利构造则借助选择公理证明了：存在无法赋予平移不变可数可加测度的实数子集。

::: example {#ex-sets-vitali-set title="维塔利不可测集（Vitali Set）"}
在区间 $\left[0, 1\right)$ 上定义等价关系 $x \sim y \iff x - y \in \QQ$。由选择公理，从每个等价类中各选取唯一代表元，汇集构成集合 $V \subseteq \left[0, 1\right)$。下证 $V$ 不是勒贝格可测集：假设 $V$ 可测且测度为 $\mu\left(V\right)$。列举有理数集 $Q_0 \coloneqq \QQ \cap \left(-1, 1\right) = \left\{q_1, q_2, \dots\right\}$，考察平移族 $V_n \coloneqq V + q_n = \left\{v + q_n \mid v \in V\right\}$。

- 若 $V_m \cap V_n \neq \emptyset$，则存在 $v_1, v_2 \in V$ 使 $v_1 + q_m = v_2 + q_n$，即 $v_1 - v_2 = q_n - q_m \in \QQ$，故 $v_1 \sim v_2$；由 $V$ 每类仅取一代表知 $v_1 = v_2$，从而 $q_m = q_n$。因此 $\left\{V_n\right\}$ 两两不相交。
- 一方面，对任意 $x \in \left[0, 1\right)$，存在唯一代表 $v \in V$ 使 $q \coloneqq x - v \in \QQ \cap \left(-1, 1\right)$，故 $x \in V + q$，即 $\displaystyle \left[0, 1\right) \subseteq \bigcup_{n=1}^\infty V_n$；另一方面，因 $V \subseteq \left[0, 1\right)$ 且 $q_n \in \left(-1, 1\right)$，恒有 $\displaystyle \bigcup_{n=1}^\infty V_n \subseteq \left(-1, 2\right)$。

  由勒贝格测度的单调性、可数可加性与平移不变性（$\mu\left(V_n\right) = \mu\left(V\right)$），立即得到

$$
1 = \mu\left(\left[0, 1\right)\right) \leq \sum_{n=1}^\infty \mu\left(V\right) \leq \mu\left(\left(-1, 2\right)\right) = 3.
$$ {numbered=false}

  然而若 $\mu\left(V\right) = 0$，中间和为 $0 < 1$；若 $\mu\left(V\right) > 0$，中间和为 $+\infty > 3$，皆矛盾。故 $V$ 不可测。
:::

### 拓扑空间与凸集基础

在集合上附加不同的子集族或线性约束，即可进入拓扑学与凸优化的核心领域。

::: definition {#def-sets-topology title="拓扑空间"}
设 $X$ 为非空集合，子集族 $\mathcal{T} \subseteq \mathcal{P}\left(X\right)$ 称为 $X$ 上的拓扑（Topology），若满足：(1) $\emptyset, X \in \mathcal{T}$；(2) $\mathcal{T}$ 对任意并封闭；(3) $\mathcal{T}$ 对有限交封闭。二元组 $\left(X, \mathcal{T}\right)$ 称为拓扑空间，$\mathcal{T}$ 中的成员称为开集，补集为开集的集合称为闭集。
:::

对拓扑空间中的任意子集 $A \subseteq X$，定义包含于 $A$ 的最大开集为内部 $\interior\left(A\right)$，包含 $A$ 的最小闭集为闭包 $\overline{A}$，二者之差为边界 $\partial A = \overline{A} \setminus \interior\left(A\right)$。若 $\overline{A} = X$，称 $A$ 在 $X$ 中稠密（如 $\QQ$ 在 $\RR$ 中稠密）；若 $A$ 的任意开覆盖均有有限子覆盖，称 $A$ 为紧致集（在欧氏空间 $\RR^n$ 中等价于有界闭集）。

::: definition {#def-sets-convex-minkowski title="凸集、凸包与闵可夫斯基和"}
设 $C, A, B \subseteq \RR^n$。

1. 若对任意 $x, y \in C$ 与任意 $\lambda \in \left[0, 1\right]$ 均有 $\lambda x + \left(1 - \lambda\right) y \in C$，称 $C$ 为凸集（Convex Set）。

2. 包含 $A$ 的最小凸集称为 $A$ 的凸包（Convex Hull），等价于 $A$ 中所有有限凸组合构成的集合：

$$
\conv\left(A\right) = \left\{\sum_{i=1}^k \lambda_i x_i \mid k \geq 1,\, x_i \in A,\, \lambda_i \geq 0,\, \sum_{i=1}^k \lambda_i = 1\right\}.
$$ {#eq-sets-convex-hull}

3. 两集合的闵可夫斯基和（Minkowski Sum）定义为 $A + B \coloneqq \left\{a + b \mid a \in A \land b \in B\right\}$，数乘定义为 $\lambda A \coloneqq \left\{\lambda a \mid a \in A\right\}$。
:::

在工程与不确定性决策中，集合论还衍生出模糊集合（以连续隶属函数 $\mu_A \colon X \to \left[0, 1\right]$ 替代二值示性函数，并以 $\min, \max, 1 - \mu_A$ 定义交、并、补）与粗糙集（利用等价类 $\left[x\right]_R$ 分别刻画目标集 $A$ 的下近似 $\underline{R}\left(A\right) = \left\{x \mid \left[x\right]_R \subseteq A\right\}$ 与上近似 $\overline{R}\left(A\right) = \left\{x \mid \left[x\right]_R \cap A \neq \emptyset\right\}$）。

::: remark
初等与公理化直觉入门首推 Halmos 的经典小册[@halmos-naive-set-theory]；系统研习数系构造、基数序数算术与 ZFC 基础可参阅 Enderton[@enderton-set-theory]；深入迫使法、大基数与描述集合论等现代前沿则以 Jech[@jech-set-theory] 为标准权威参考。
:::
