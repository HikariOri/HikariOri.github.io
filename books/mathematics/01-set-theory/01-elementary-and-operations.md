---
id: ch-sets-elementary
title: "基础集合论与集合运算"
---

# 基础集合论与集合运算

集合论（Set Theory）是现代数学大厦的基石。自康托尔（Georg Cantor）在十九世纪末创立无穷集合理论以来，几乎所有核心数学对象——包括自然数、实数、函数、向量空间、拓扑空间与概率空间——均可在集合论框架内获得严密定义（入门导引参见[@halmos-naive-set-theory]，系统公理化构造参见[@enderton-set-theory]）。本章建立初等集合论的基本记号与运算体系，为后续逻辑、关系、映射与测度论的展开提供统一语言。

## 集合的基本概念 {#sec-sets-elementary}

在初等阶段，我们以直觉方式理解“集合”与“隶属”这两个最原始的概念；至于为何不能无限制地按任意性质构造集合，将在第六章的公理化体系（@ref(sec-sets-axiomatic)）中详加剖析。

### 集合、元素与外延原则

::: definition {#def-sets-set-element title="集合与隶属关系"}
集合（Set）是指由若干确定且彼此可区分的对象汇集而成的整体，构成集合的各个对象称为该集合的元素（Element）。若对象 $x$ 是集合 $A$ 的元素，称 $x$ 属于 $A$，记作 $x \in A$；否则称 $x$ 不属于 $A$，记作 $x \notin A$。
:::

集合完全由其所包含的元素唯一确定，而不依赖于元素的书写顺序或重复次数。这一性质在公理化体系中被称为外延原则（Extensionality）。例如，$\left\{1, 2, 2, 3\right\} = \left\{3, 2, 1\right\} = \left\{1, 2, 3\right\}$。需要注意，集合本身亦可以作为另一集合的元素，从而形成层级嵌套结构。

::: example {#ex-sets-nested-set title="嵌套集合与层级辨析"}
考虑集合 $B = \left\{1, \left\{2, 3\right\}\right\}$。该集合恰含两个元素，即数字 $1$ 与二元集合 $\left\{2, 3\right\}$，故有 $1 \in B$ 且 $\left\{2, 3\right\} \in B$，但 $2 \notin B$ 且 $3 \notin B$。若需记录元素出现的重数（如组合计数或代数根重数），则应采用多重集合（Multiset），其严格定义为二元组 $\left(A, m\right)$，其中重数函数 $m \colon A \to \NN^+$ 指定每个元素的出现次数。
:::

在数学实践中，描述集合主要有三种方式：当元素较少或规律一目了然时采用列举法，如 $A = \left\{2, 4, 6, 8, 10\right\}$；更一般地，给定背景集合 $U$ 及关于元素 $x$ 的谓词 $P\left(x\right)$，采用描述法（Set-builder Notation）记作

$$
A = \left\{x \in U \mid P\left(x\right)\right\},
$$ {#eq-sets-builder}

例如偶数集合可写为 $\left\{x \in \ZZ \mid \exists k \in \ZZ,\, x = 2k\right\}$；而在实数分析中，连续子集通常采用区间记号，如开区间 $\left(a, b\right) = \left\{x \in \RR \mid a < x < b\right\}$、闭区间 $\left[a, b\right] = \left\{x \in \RR \mid a \leq x \leq b\right\}$、半开区间 $\left[a, b\right)$ 与 $\left(a, b\right]$，以及无界区间 $\left(-\infty, a\right]$ 与 $\left(a, +\infty\right)$。

全书频繁使用的基础数系约定汇总于@ref(tab-sets-number-sets)，它们构成严格递增的包含链

$$
\NN \subsetneq \ZZ \subsetneq \QQ \subsetneq \RR \subsetneq \CC.
$$ {#eq-sets-number-chain}

::: table {#tab-sets-number-sets caption="全书统一采用的基础数系记号"}
| **符号** | **名称** | **说明** |
| --- | --- | --- |
| $\NN$ | 自然数集（Natural Numbers） | $\left\{0, 1, 2, 3, \dots\right\}$ |
| $\NN^+$ | 正整数集（Positive Integers） | $\left\{1, 2, 3, \dots\right\}$ |
| $\ZZ$ | 整数集（Integers） | $\left\{\dots, -2, -1, 0, 1, 2, \dots\right\}$ |
| $\QQ$ | 有理数集（Rational Numbers） | $\left\{p / q \mid p \in \ZZ,\, q \in \NN^+\right\}$ |
| $\RR$ | 实数集（Real Numbers） | 完备有序域 |
| $\CC$ | 复数集（Complex Numbers） | $\left\{a + b\mathrm{i} \mid a, b \in \RR\right\}$ |
| $\RR^n, \CC^n$ | $n$ 维坐标空间 | 实或复 $n$ 元有序组全体 |
:::

::: remark
全书统一采用集合论与数理逻辑的标准约定 $0 \in \NN$，即 $\NN = \left\{0, 1, 2, \dots\right\}$，而将正整数集记作 $\NN^+$。在分析学或数论文献中，部分作者约定 $0 \notin \NN$，阅读时应留意上下文说明。
:::

### 空集、包含关系与集合相等

::: definition {#def-sets-subset title="子集与集合相等"}
设 $A, B$ 为集合。若 $A$ 的每个元素都属于 $B$，则称 $A$ 是 $B$ 的子集（Subset），记作 $A \subseteq B$（亦称 $B$ 包含 $A$，记作 $B \supseteq A$），形式化地：
  

$$
A \subseteq B \iff \forall x \,\left(x \in A \Rightarrow x \in B\right).
$$ {#eq-sets-subset}

  若 $A \subseteq B$ 且 $A \neq B$，称 $A$ 是 $B$ 的真子集（Proper Subset），记作 $A \subsetneq B$。两集合相等当且仅当它们互为子集：
  

$$
A = B \iff \forall x \,\left(x \in A \Leftrightarrow x \in B\right) \iff \left(A \subseteq B \land B \subseteq A\right).
$$ {#eq-sets-equality}
:::

@ref(eq-sets-equality)确立了证明集合恒等式的最基本方法——双向包含法：要证 $A = B$，只需分别验证 $x \in A \Rightarrow x \in B$ 与 $x \in B \Rightarrow x \in A$。同时应严格区分元素与集合间的隶属关系 $x \in A$ 和集合与集合间的包含关系 $\left\{x\right\} \subseteq A$；仅含单个元素的集合 $\left\{a\right\}$ 称为单元素集（Singleton）。

::: definition {#def-sets-empty-set title="空集与全集"}
不含任何元素的集合称为空集（Empty Set），记作 $\emptyset$。在具体讨论范围内包含全部研究对象的固定背景集合称为全集（Universal Set），常记作 $U$ 或 $\Omega$。
:::

::: proposition {#prop-sets-empty-unique title="空集的唯一性与最小性"}
对任意集合 $A$，均有
  

$$
\emptyset \subseteq A,
$$ {#eq-sets-empty-subset}

  且空集是唯一的。
:::

::: proof
对任意对象 $x$，命题 $x \in \emptyset$ 恒为假，故蕴含式 $x \in \emptyset \Rightarrow x \in A$ 空真（vacuously true），由此得 $\emptyset \subseteq A$。若 $\emptyset'$ 亦为不含任何元素的集合，则由上述性质同时有 $\emptyset \subseteq \emptyset'$ 与 $\emptyset' \subseteq \emptyset$，据外延原则 @ref(eq-sets-equality)即得 $\emptyset = \emptyset'$。
:::

特别需要注意 $\emptyset \neq \left\{\emptyset\right\}$：空集不含元素，而 $\left\{\emptyset\right\}$ 是一个单元素集，其唯一元素恰好是空集本身。

::: remark
全集 $U$ 仅相对于给定论域（如实分析中的 $\RR$ 或概率论中的样本空间 $\Omega$）而言。在标准 ZFC 公理体系中，不存在包含“一切集合”的绝对全集（参见@ref(thm-sets-no-universal)）。
:::

### 基数与幂集

为了度量集合的“大小”，我们引入基数（势）的初步概念；对无限集合基数的严格比较将在第五章通过双射系统建立（参见@ref(sec-sets-infinite)与@ref(sec-sets-cardinals)）。

::: definition {#def-sets-powerset title="基数与幂集"}
集合 $A$ 的基数（Cardinality）记作 $\left\lvert A \right\rvert$ 或 $\operatorname{card}\left(A\right)$；当 $A$ 为有限集时，$\left\lvert A \right\rvert$ 即其所含元素的个数。由 $A$ 的全部子集构成的集合称为 $A$ 的幂集（Power Set），记作
  

$$
\mathcal{P}\left(A\right) = \left\{B \mid B \subseteq A\right\}.
$$ {#eq-sets-powerset}
:::

显然对任意集合 $A$ 恒有 $\emptyset \in \mathcal{P}\left(A\right)$ 且 $A \in \mathcal{P}\left(A\right)$。例如，三元集 $A = \left\{a, b, c\right\}$ 的幂集共含 $8 = 2^3$ 个子集：

$$
\mathcal{P}\left(A\right) = \left\{\emptyset, \left\{a\right\}, \left\{b\right\}, \left\{c\right\}, \left\{a, b\right\}, \left\{a, c\right\}, \left\{b, c\right\}, \left\{a, b, c\right\}\right\}.
$$ {numbered=false}

这一计数规律对任意有限集普遍成立。

::: proposition {#prop-sets-powerset-size title="有限集幂集的基数"}
若有限集合 $A$ 满足 $\left\lvert A \right\rvert = n$（$n \in \NN$），则其幂集的基数为
  

$$
\left\lvert \mathcal{P}\left(A\right) \right\rvert = 2^n.
$$ {#eq-sets-powerset-size}
:::

::: proof
对 $n$ 施数学归纳法。当 $n = 0$ 时，$A = \emptyset$，$\mathcal{P}\left(\emptyset\right) = \left\{\emptyset\right\}$，故 $\left\lvert \mathcal{P}\left(\emptyset\right) \right\rvert = 1 = 2^0$，命题成立。假设对所有 $k$ 元集均有 $\left\lvert \mathcal{P}\left(B\right) \right\rvert = 2^k$。任取 $\left(k + 1\right)$ 元集 $A$ 及固定元素 $a_0 \in A$，记 $B = A \setminus \left\{a_0\right\}$，则 $\left\lvert B \right\rvert = k$。$A$ 的子集恰分为互不相交的两类：不含 $a_0$ 的子集（即 $\mathcal{P}\left(B\right)$）与含 $a_0$ 的子集（形如 $S \cup \left\{a_0\right\}$，其中 $S \in \mathcal{P}\left(B\right)$）。两类子集各有 $2^k$ 个，故 $\left\lvert \mathcal{P}\left(A\right) \right\rvert = 2^k + 2^k = 2^{k+1}$。由归纳法，@ref(eq-sets-powerset-size)对一切 $n \in \NN$ 成立。
:::

对于无限集合，幂集基数同样严格大于原集合基数，这一深刻结论即著名的康托尔定理（@ref(thm-sets-cantor)）。

## 集合运算与计数原理 {#sec-sets-operations}

下面在固定全集 $U$ 中引入集合的基本代数运算，并建立德摩根对偶律与容斥计数原理。

### 基本运算与不相交性

::: definition {#def-sets-basic-ops title="基本集合运算"}
设 $A, B \subseteq U$。定义如下五种基本运算：
  

**(1)** 并集（Union）：$A \cup B = \left\{x \in U \mid x \in A \lor x \in B\right\}$；

**(2)** 交集（Intersection）：$A \cap B = \left\{x \in U \mid x \in A \land x \in B\right\}$；

**(3)** 差集（Set Difference）：$A \setminus B = \left\{x \in U \mid x \in A \land x \notin B\right\}$；

**(4)** 补集（Complement）：$A^c = U \setminus A = \left\{x \in U \mid x \notin A\right\}$；

**(5)** 对称差（Symmetric Difference）：
    

$$
A \triangle B = \left(A \setminus B\right) \cup \left(B \setminus A\right) = \left(A \cup B\right) \setminus \left(A \cap B\right).
$$ {#eq-sets-symdiff}
:::

::: definition {#def-sets-disjoint title="不相交与两两不相交"}
若 $A \cap B = \emptyset$，称 $A$ 与 $B$ 不相交（Disjoint）。若集合族 $\left\{A_i\right\}_{i \in I}$ 满足对任意 $i, j \in I$，只要 $i \neq j$ 就有 $A_i \cap A_j = \emptyset$，则称该集合族两两不相交（Pairwise Disjoint）。
:::

上述四种二元运算的区域关系如@ref(fig-sets-ops-venn)所示。

![基本集合运算的韦恩图示意：并集、交集、差集与对称差](../assets/figures/sets_operations_venn.png) {#fig-sets-ops-venn caption="基本集合运算的韦恩图示意：并集、交集、差集与对称差"}

::: example {#ex-sets-basic-ops title="基本运算与对称差检验"}
取全集 $U = \left\{1, 2, 3, 4, 5\right\}$，$A = \left\{1, 2, 3\right\}$，$B = \left\{3, 4, 5\right\}$。直接按定义计算得 $A \cup B = U$，$A \cap B = \left\{3\right\}$，$A \setminus B = \left\{1, 2\right\}$，$A^c = \left\{4, 5\right\}$，以及 $A \triangle B = \left\{1, 2, 4, 5\right\}$。注意到 $A \setminus B \neq B \setminus A$，说明差集不满足交换律；而对称差既满足交换律又满足结合律，它实际上在幂集 $\mathcal{P}\left(U\right)$ 上诱导出以 $\emptyset$ 为单位元的阿贝尔群结构（详见@ref(def-sets-boolean)）。
:::

### 集合代数运算律与德摩根定律

集合的并、交、补运算构成布尔代数（@ref(def-sets-boolean)）的最典型实例，其基本恒等式归结于@ref(tab-sets-set-laws)。每条恒等式均可借助逻辑等价与双向包含法直接验证。

::: table {#tab-sets-set-laws caption="集合代数基本运算律"}
| **运算律** | **集合恒等式** |
| --- | --- |
| 交换律 | $A \cup B = B \cup A$，$A \cap B = B \cap A$ |
| 结合律 | $\left(A \cup B\right) \cup C = A \cup \left(B \cup C\right)$，$\left(A \cap B\right) \cap C = A \cap \left(B \cap C\right)$ |
| 分配律 | $A \cap \left(B \cup C\right) = \left(A \cap B\right) \cup \left(A \cap C\right)$，$A \cup \left(B \cap C\right) = \left(A \cup B\right) \cap \left(A \cup C\right)$ |
| 幂等律与吸收律 | $A \cup A = A$，$A \cap A = A$；$A \cup \left(A \cap B\right) = A$，$A \cap \left(A \cup B\right) = A$ |
| 同一律与支配律 | $A \cup \emptyset = A$，$A \cap U = A$；$A \cup U = U$，$A \cap \emptyset = \emptyset$ |
| 互补律与对合律 | $A \cup A^c = U$，$A \cap A^c = \emptyset$；$\left(A^c\right)^c = A$ |
:::

在所有运算律中，最核心的对偶桥梁是德摩根定律，它不仅适用于有限个集合，还毫无障碍地推广至任意指标集合族（任意并交的严格定义见@ref(def-sets-indexed-family)）。

::: theorem {#thm-sets-demorgan title="德摩根定律（De Morgan's Laws）"}
设 $U$ 为全集，$A, B \subseteq U$，且 $\left\{A_i\right\}_{i \in I}$ 为 $U$ 中任意非空指标集合族，则
  

$$
\left(A \cup B\right)^c = A^c \cap B^c, \qquad \left(A \cap B\right)^c = A^c \cup B^c,
$$ {#eq-sets-demorgan}

  且更一般地，
  

$$
\left(\bigcup_{i \in I} A_i\right)^c = \bigcap_{i \in I} A_i^c, \qquad \left(\bigcap_{i \in I} A_i\right)^c = \bigcup_{i \in I} A_i^c.
$$ {#eq-sets-demorgan-family}
:::

::: proof
我们直接证明一般情形 @ref(eq-sets-demorgan-family)的第一式，第二式同理可得（或将第一式应用于族 $\left\{A_i^c\right\}_{i \in I}$ 后两端取补）。对任意 $x \in U$，逐链等价转化得
  

$$
\begin{aligned}
x \in \left(\bigcup_{i \in I} A_i\right)^c
    &\iff \neg\left(x \in \bigcup_{i \in I} A_i\right) \\
    &\iff \neg\left(\exists i \in I,\, x \in A_i\right) \\
    &\iff \forall i \in I,\, x \notin A_i \\
    &\iff \forall i \in I,\, x \in A_i^c \\
    &\iff x \in \bigcap_{i \in I} A_i^c.
\end{aligned}
$$ {numbered=false}

  由外延原则即证第一式。令 $I = \left\{1, 2\right\}$ 即退化为二元情形 @ref(eq-sets-demorgan)。
:::

### 容斥原理

当若干有限集合存在交叠时，不能简单将各自的基数相加来求并集基数。容斥原理通过交替加减各阶交集的基数，给出了精确的计数公式。

::: theorem {#thm-sets-inclusion-exclusion title="容斥原理（Inclusion-Exclusion Principle）"}
设 $A_1, A_2, \dots, A_n$ 为任意 $n$ 个有限集合，则其并集的基数满足
  

$$
\left\lvert \bigcup_{i=1}^n A_i \right\rvert = \sum_{\emptyset \neq J \subseteq \left\{1, \dots, n\right\}} \left(-1\right)^{\left\lvert J \right\rvert+1} \left\lvert \bigcap_{j \in J} A_j \right\rvert.
$$ {#eq-sets-ie-general}

  特别地，当 $n = 2$ 与 $n = 3$ 时分别有
  

$$
\left\lvert A_1 \cup A_2 \right\rvert  = \left\lvert A_1 \right\rvert + \left\lvert A_2 \right\rvert - \left\lvert A_1 \cap A_2 \right\rvert,
$$ {#eq-sets-ie2}

$$
\left\lvert A_1 \cup A_2 \cup A_3 \right\rvert  = \left\lvert A_1 \right\rvert + \left\lvert A_2 \right\rvert + \left\lvert A_3 \right\rvert - \left\lvert A_1 \cap A_2 \right\rvert - \left\lvert A_1 \cap A_3 \right\rvert - \left\lvert A_2 \cap A_3 \right\rvert + \left\lvert A_1 \cap A_2 \cap A_3 \right\rvert.
$$ {#eq-sets-ie3}
:::

::: proof
令 $U = \bigcup_{i=1}^n A_i$，对每个子集 $S \subseteq U$ 引入示性函数 $\mathbf{1}_{S} \colon U \to \left\{0, 1\right\}$（参见@ref(def-sets-indicator)），满足 $\mathbf{1}_{S}\left(x\right) = 1$ 当且仅当 $x \in S$。对任意 $x \in U$，考虑恒等式
  

$$
\prod_{i=1}^n \left(1 - \mathbf{1}_{A_i}\left(x\right)\right) = \mathbf{1}_{U \setminus \bigcup_{i=1}^n A_i}\left(x\right) = 0,
$$ {numbered=false}

  这是因为 $x$ 至少属于某个 $A_k$，使对应因子 $1 - \mathbf{1}_{A_k}\left(x\right) = 0$。将左端乘积按子集 $J \subseteq \left\{1, \dots, n\right\}$ 展开，并注意到 $\prod_{j \in J} \mathbf{1}_{A_j}\left(x\right) = \mathbf{1}_{\bigcap_{j \in J} A_j}\left(x\right)$，得到
  

$$
1 + \sum_{\emptyset \neq J \subseteq \left\{1, \dots, n\right\}} \left(-1\right)^{\left\lvert J \right\rvert} \mathbf{1}_{\bigcap_{j \in J} A_j}\left(x\right) = 0,
$$ {numbered=false}

  移项即有
  

$$
1 = \sum_{\emptyset \neq J \subseteq \left\{1, \dots, n\right\}} \left(-1\right)^{\left\lvert J \right\rvert+1} \mathbf{1}_{\bigcap_{j \in J} A_j}\left(x\right).
$$ {numbered=false}

  对所有 $x \in U$ 求和，左端恰为 $\left\lvert U \right\rvert$，右端交换有限和次序后每一项 $\sum_{x \in U} \mathbf{1}_{\bigcap_{j \in J} A_j}\left(x\right) = \left\lvert \bigcap_{j \in J} A_j \right\rvert$，从而@ref(eq-sets-ie-general)得证。
:::

::: example {#ex-sets-ie title="错排计数与选课统计"}
容斥原理的直接应用如：若某班有 $30$ 人选修数学、$25$ 人选修物理、$10$ 人同时选修两科，由 @ref(eq-sets-ie2)知至少选修一科的人数为 $30 + 25 - 10 = 45$。更典型地，在组合数学中设 $A_i$ 为 $n$ 元置换中固定第 $i$ 个位置（即 $\sigma\left(i\right) = i$）的置换集合，则对任意 $\left\lvert J \right\rvert = k$ 有 $\left\lvert \bigcap_{j \in J} A_j \right\rvert = \left(n - k\right)!$，由 @ref(eq-sets-ie-general)立得无不动点置换（错排）的个数为
  

$$
D_n = n! - \sum_{k=1}^n \left(-1\right)^{k+1} \binom{n}{k} \left(n - k\right)! = n! \sum_{k=0}^n \frac{\left(-1\right)^k}{k!}.
$$ {numbered=false}
:::
