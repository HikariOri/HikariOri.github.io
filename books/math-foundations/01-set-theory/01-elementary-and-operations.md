---
id: ch-sets-elementary
title: "集合及其运算"
---

# 集合及其运算

一份数学课名单上有 $30$ 人，一份物理课名单上有 $25$ 人，其中 $10$ 人同时选了两门课。要准备多少份讲义，才能让每个选课的人恰好领一份？如果只给选了一门课的人发，又要多少份？

先用几个人的名单看清每种运算选中了谁，再回到人数统计。本章从元素出发证明集合相等，最后用同样的思路检查每个人究竟被算了几次 [@halmos-naive-set-theory; @enderton-set-theory]。

## 集合的基本概念 {#sec-sets-elementary}

### 集合、元素与隶属关系

::: definition {#def-sets-set-element title="集合与隶属关系"}
集合（Set）是指由若干确定且彼此可区分的对象汇集而成的整体，构成集合的各个对象称为该集合的元素（Element）。若对象 $x$ 是集合 $A$ 的元素，称 $x$ 属于 $A$，记作 $x \in A$；否则称 $x$ 不属于 $A$，记作 $x \notin A$。
:::

集合由它的元素确定。书写顺序和重复次数不改变集合，例如 $\left\{1,2,2,3\right\}=\left\{3,2,1\right\}$。这叫作**外延原则**（principle of extensionality）。

::: example {#ex-sets-nested-set title="集合的嵌套与隶属关系"}
令 $B=\left\{1,\left\{2,3\right\}\right\}$。先只读最外层花括号，里面有两项，分别是 $1$ 和 $\left\{2,3\right\}$。

- $\left\{2,3\right\}\in B$，因为这个集合作为一个整体出现。
- $2\notin B$，因为 $2$ 只出现在内层集合中。
- $\left\{2,3\right\}\nsubseteq B$，因为子集要求 $2$ 和 $3$ 各自都是 $B$ 的元素。

判断隶属时找整个对象，判断包含时逐个检查元素。
:::

### 列举、描述与区间

列举法直接写出元素。描述法先指定范围 $U$，再用条件 $P$ 筛选：

$$
A=\left\{x\in U\mid P\left(x\right)\right\}.
$$ {#eq-sets-builder}

::: example {#ex-sets-domain-filter title="同一个条件，两个不同的集合"}
取条件 $0<x\leq 4$。在整数中得到 $\left\{1,2,3,4\right\}$，在实数中得到区间 $\left(0,4\right]$。左边的圆括号排除 $0$，右边的方括号保留 $4$。数 $1/2$ 只出现在第二个集合中。
:::

下表列出本书的数系约定。较小数系为较大数系的子集：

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

本书取 $0\in\NN$。读其他教材时先核对自然数是否从零开始。对描述法中为何要先指定范围的问题，参见 @ref(sec-sets-axiomatic)。

## 空集、包含关系与集合相等 {#sec-sets-containment}

::: definition {#def-sets-subset title="子集与集合相等"}
设 $A, B$ 为集合。若 $A$ 的每个元素都属于 $B$，则称 $A$ 是 $B$ 的子集（Subset），记作 $A \subseteq B$（亦称 $B$ 包含 $A$，记作 $B \supseteq A$），形式化地：

$$
A \subseteq B \iff \forall x \,\left(x \in A \to x \in B\right).
$$ {#eq-sets-subset}

  若 $A \subseteq B$ 且 $A \neq B$，称 $A$ 是 $B$ 的真子集（Proper Subset），记作 $A \subsetneq B$。两集合相等当且仅当它们互为子集：

$$
\begin{aligned}
A=B&\iff \forall x,\ \left(x\in A\leftrightarrow x\in B\right)\\
   &\iff A\subseteq B\ \land\ B\subseteq A.
\end{aligned}
$$ {#eq-sets-equality}
:::

::: example {#ex-sets-both-ways title="用双向包含证明两种描述相同"}
令 $A=\left\{2k+1\mid k\in\ZZ\right\}$，$B=\left\{2k-1\mid k\in\ZZ\right\}$。两边用的是不同的表达式，要证明它们列出同一批整数。

**先证 $A\subseteq B$**　任取 $x\in A$，写成 $x=2k+1$。改写为 $2\left(k+1\right)-1$，由于 $k+1$ 仍为整数，故 $x\in B$。

**再证 $B\subseteq A$**　任取 $x\in B$，写成 $x=2k-1=2\left(k-1\right)+1$，故 $x\in A$。由 @ref(eq-sets-equality) 得 $A=B$。

如果把两边的 $k$ 都限制为自然数，第二步在 $k=0$ 时就会失败。此时 $-1$ 属于右边而不属于左边。
:::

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
**包含性**　若 $\emptyset\nsubseteq A$，就必须找到一个属于空集却不属于 $A$ 的元素。空集没有元素，因此这样的反例不存在。

**唯一性**　若 $E,F$ 都没有元素，由刚证的包含性，$E\subseteq F$ 且 $F\subseteq E$。由双向包含得 $E=F$。
:::

::: example {#ex-sets-empty-box title="空集与只含空集的集合"}
$\emptyset$ 有零个元素，$\left\{\emptyset\right\}$ 有一个元素。因此空集是后者的真子集，同时也是后者的一个元素。相比之下，$\emptyset\subseteq\emptyset$ 成立，但 $\emptyset\in\emptyset$ 不成立。
:::

::: remark
全集 $U$ 仅相对于给定论域（如实分析中的 $\RR$ 或概率论中的样本空间 $\Omega$）而言。在标准 ZFC 公理体系中，不存在包含「一切集合」的绝对全集（参见@ref(thm-sets-no-universal)）。
:::

## 幂集与子集计数 {#sec-sets-powersets}

::: definition {#def-sets-powerset title="基数与幂集"}
集合 $A$ 的基数（Cardinality）记作 $\left\lvert A \right\rvert$ 或 $\operatorname{card}\left(A\right)$；当 $A$ 为有限集时，$\left\lvert A \right\rvert$ 即其所含元素的个数。由 $A$ 的全部子集构成的集合称为 $A$ 的幂集（Power Set），记作

$$
\mathcal{P}\left(A\right) = \left\{B \mid B \subseteq A\right\}.
$$ {#eq-sets-powerset}
:::

::: example {#ex-sets-enumerate-power title="按元素个数列出全部子集"}
设 $A=\left\{a,b,c\right\}$。按每个子集选了多少个元素分组。

| 选取个数 | 对应的子集 | 数量 |
| --- | --- | ---: |
| 0 | $\emptyset$ | 1 |
| 1 | $\left\{a\right\}$、$\left\{b\right\}$、$\left\{c\right\}$ | 3 |
| 2 | $\left\{a,b\right\}$、$\left\{a,c\right\}$、$\left\{b,c\right\}$ | 3 |
| 3 | $A$ | 1 |

这八个集合都是幂集的元素。最容易遗漏的是一个都不选和全部选中这两种情况。
:::

::: proposition {#prop-sets-powerset-size title="有限集幂集的基数"}
若有限集合 $A$ 满足 $\left\lvert A \right\rvert = n$（$n \in \NN$），则其幂集的基数为

$$
\left\lvert \mathcal{P}\left(A\right) \right\rvert = 2^n.
$$ {#eq-sets-powerset-size}
:::

::: proof
**基础步骤**　当 $n=0$ 时，唯一的子集是空集，所以幂集有 $1=2^0$ 个元素。

**归纳步骤**　假设每个 $k$ 元集有 $2^k$ 个子集。从一个 $k+1$ 元集 $A$ 中取出一个元素 $a$，余下的集合记为 $B$。

- 不含 $a$ 的子集就是 $B$ 的全部子集，共 $2^k$ 个。
- 含 $a$ 的子集可由 $B$ 的每个子集添上 $a$ 得到。删去 $a$ 就能还原，因此也有 $2^k$ 个。

两组没有重叠，也没有遗漏，合计 $2^k+2^k=2^{k+1}$ 个。
:::

::: example {#ex-sets-restricted-subsets title="固定一个必选项和一个禁选项"}
有五门课可选，其中数学必须选，物理不能选，其他三门任选（可选可不选）。删去这两个已经确定的选项，剩余选择与三元集的子集一一对应，故有 $2^3=8$ 种选法。
:::

无穷集合的大小怎样比较，见 @ref(sec-sets-infinite) 和 @ref(sec-sets-cardinals)。幂集的大小总是严格超过原集合，见 @ref(thm-sets-cantor, text="康托尔定理（Cantor's Theorem）")。

## 集合运算与计数原理 {#sec-sets-operations}

::: definition {#def-sets-basic-ops title="基本集合运算"}
固定全集 $U$，设 $A,B\subseteq U$。对 $x\in U$，以下条件决定它是否被保留。

- **并集**（union） $A\cup B$ 要求 $x\in A$ 或 $x\in B$，允许同时属于两者。
- **交集**（intersection） $A\cap B$ 要求 $x\in A$ 且 $x\in B$。
- **差集**（set difference） $A\setminus B$ 要求 $x\in A$ 且 $x\notin B$。
- **补集**（complement） $A^c=U\setminus A$ 要求 $x\notin A$。
- **对称差**（symmetric difference） $A\triangle B$ 要求 $x$ 恰好属于其中一个集合。

$$
\begin{aligned}
A\triangle B
&=\left(A\setminus B\right)\cup\left(B\setminus A\right)\\
&=\left(A\cup B\right)\setminus\left(A\cap B\right).
\end{aligned}
$$ {#eq-sets-symdiff}
:::

![四幅韦恩图依次标出两圆的并、重叠部分、左圆独有部分和两圆各自独有的部分](../assets/figures/sets-operations.svg) {#fig-sets-ops-venn caption="着色区域表示运算结果。比较左上和右下两图，去掉两个集合共同的部分，并集就变成了对称差。"}

::: example {#ex-sets-basic-ops title="用两份名单核对运算方向"}
用编号表示学生。设 $U=\left\{1,2,3,4,5,6\right\}$，数学名单 $A=\left\{1,2,3\right\}$，物理名单 $B=\left\{3,4,5\right\}$。

| 想找的人 | 运算 | 结果 |
| --- | --- | --- |
| 至少选一门 | $A\cup B$ | $\left\{1,2,3,4,5\right\}$ |
| 两门都选 | $A\cap B$ | $\left\{3\right\}$ |
| 只选数学 | $A\setminus B$ | $\left\{1,2\right\}$ |
| 只选物理 | $B\setminus A$ | $\left\{4,5\right\}$ |
| 恰选一门 | $A\triangle B$ | $\left\{1,2,4,5\right\}$ |
| 没选数学 | $A^c$ | $\left\{4,5,6\right\}$ |

编号 $6$ 的人两门都没选。若把全集缩小到两份名单的并集，前五行不变，最后一行就只剩 $4,5$。
:::

::: definition {#def-sets-disjoint title="不相交与两两不相交"}
若 $A \cap B = \emptyset$，称 $A$ 与 $B$ 不相交（Disjoint）。若集合族 $\left\{A_i\right\}_{i \in I}$ 满足对任意 $i, j \in I$，只要 $i \neq j$ 就有 $A_i \cap A_j = \emptyset$，则称该集合族两两不相交（Pairwise Disjoint）。
:::

::: example {#ex-sets-disjoint-counter title="总交为空与两两不交"}
取 $A=\left\{1,2\right\}$、$B=\left\{2,3\right\}$、$C=\left\{1,3\right\}$。三者的交集为空，但 $A\cap B=\left\{2\right\}$，所以它们并非两两不相交。前者只排除了同时出现在三个集合中的元素。
:::

## 运算律与德摩根定律 {#sec-sets-identities}

::: table {#tab-sets-set-laws caption="集合代数基本运算律"}
| **运算律** | **集合恒等式** |
| --- | --- |
| 交换律 | $A \cup B = B \cup A$ |
|  | $A \cap B = B \cap A$ |
| 结合律 | $\left(A \cup B\right) \cup C = A \cup \left(B \cup C\right)$ |
|  | $\left(A \cap B\right) \cap C = A \cap \left(B \cap C\right)$ |
| 分配律 | $A \cap \left(B \cup C\right) = \left(A \cap B\right) \cup \left(A \cap C\right)$ |
|  | $A \cup \left(B \cap C\right) = \left(A \cup B\right) \cap \left(A \cup C\right)$ |
| 幂等律与吸收律 | $A \cup A = A$ |
|  | $A \cap A = A$ |
|  | $A \cup \left(A \cap B\right) = A$ |
|  | $A \cap \left(A \cup B\right) = A$ |
| 同一律与支配律 | $A \cup \emptyset = A$ |
|  | $A \cap U = A$ |
|  | $A \cup U = U$ |
|  | $A \cap \emptyset = \emptyset$ |
| 互补律与对合律 | $A \cup A^c = U$ |
|  | $A \cap A^c = \emptyset$ |
|  | $\left(A^c\right)^c = A$ |
:::

::: example {#ex-sets-absorption title="集合运算的吸收律"}
「选数学，或者同时选数学和物理」筛出的恰是数学名单。因为 $A\cap B\subseteq A$，把它并回 $A$ 不会添入新元素。这就是吸收律 $A\cup\left(A\cap B\right)=A$。分配律的逐元素证明见 @ref(ex-sets-distributive-proof)。
:::

::: theorem {#thm-sets-demorgan title="德摩根定律（De Morgan's Laws）"}
设 $U$ 为全集，$A, B \subseteq U$，则

$$
\begin{aligned}
\left(A \cup B\right)^c &= A^c \cap B^c,\\
\left(A \cap B\right)^c &= A^c \cup B^c,
\end{aligned}
$$ {#eq-sets-demorgan}

更一般地，若 $\left(A_i\right)_{i\in I}$ 是一族满足 $A_i\subseteq U$ 的集合（记法见 @ref(def-sets-indexed-family)），则

$$
\begin{aligned}
\left(\bigcup_{i\in I}A_i\right)^c&=\bigcap_{i\in I}A_i^c,\\
\left(\bigcap_{i\in I}A_i\right)^c&=\bigcup_{i\in I}A_i^c.
\end{aligned}
$$ {#eq-sets-demorgan-family}
:::

::: proof
先看两个集合。「两门都没选」等价于「没选数学且没选物理」。「没有同时选两门」等价于「至少有一门没选」。把名单换成任意两个集合，同样的判断逐个适用于每个元素。

对任意指标集，第一式使用 @ref(eq-sets-quantifier-neg) 中全称与存在的转换。取 $x\in U$，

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

将第一式用于补集族，再对等式两边取补，就得到第二式。
:::

::: example {#ex-sets-demorgan-list title="两门都没选与没选齐"}
在 @ref(ex-sets-basic-ops) 中，两门都没选的名单是 $A^c\cap B^c=\left\{6\right\}$。没选齐两门的名单是 $A^c\cup B^c=\left\{1,2,4,5,6\right\}$。检查编号 $1$ 就能分辨两种条件。
:::

## 容斥原理 {#sec-sets-counting}

把两份名单的人数直接相加，同时选两门的人会被算两次。若有三份名单，每个三门都选的人先被算了三次，再随三组两两交集被减去三次，最后还要补回一次。

::: theorem {#thm-sets-inclusion-exclusion title="容斥原理"}
对有限集合 $A,B$，有

$$
\left\lvert A\cup B\right\rvert
=\left\lvert A\right\rvert+\left\lvert B\right\rvert-\left\lvert A\cap B\right\rvert.
$$ {#eq-sets-ie2}

对三个有限集合，记 $N_1$ 为三个集合的大小之和，$N_2$ 为三组两两交集的大小之和。则

$$
\left\lvert A\cup B\cup C\right\rvert
=N_1-N_2+\left\lvert A\cap B\cap C\right\rvert.
$$ {#eq-sets-ie3}

一般地，设 $A_1,\dots,A_n$ 为有限集合，$I=\left\{1,\dots,n\right\}$，$n\geq 1$。每取一组非空下标 $J$，就将对应集合的交集计入一次。选奇数个下标时加，选偶数个时减。

$$
\left\lvert\bigcup_{i=1}^n A_i\right\rvert
=\sum_{\emptyset\neq J\subseteq I}
\left(-1\right)^{\left\lvert J\right\rvert+1}
\left\lvert\bigcap_{j\in J}A_j\right\rvert.
$$ {#eq-sets-ie-general title="$n$ 个集合的容斥原理"}
:::

**证明思路**　固定一个人，只看右边哪些项算到了他。把一正一负的项配成对，最后应当只剩一次正计数。

::: proof
任取并集中的元素 $x$，令 $K=\left\{i\in I\mid x\in A_i\right\}$。右边恰好在 $\emptyset\ne J\subseteq K$ 时计入 $x$。

**配对**　固定 $r\in K$。对每个不含 $r$ 的非空子集 $J\subseteq K$，将它与 $J\cup\left\{r\right\}$ 配对。两项的下标数相差一，符号相反，故对 $x$ 的贡献相消。

**检查剩余项**　每个含 $r$ 且大小至少为 2 的子集都能删去 $r$ 找到配对。只剩下单元素集 $\left\{r\right\}$，它的贡献为 $+1$。

所以并集中每个元素恰好计入一次。并集之外的元素没有任何贡献，等式成立。
:::

也可以用 @ref(def-sets-indicator, text="示性函数") 中的示性函数把这段计数写成代数式。对固定的 $x$，只要它属于某个 $A_i$，下式右边的乘积中就有一个零因子：

$$
\mathbf{1}_{\bigcup_{i \in I} A_i}\left(x\right)
=1-\prod_{i=1}^n\left(1-\mathbf{1}_{A_i}\left(x\right)\right).
$$ {numbered=false}

展开乘积时，选择 $J$ 中各项的负号部分就得到相应交集的示性函数。再对并集中的所有 $x$ 求和，就得到 @ref(eq-sets-ie-general)。

::: example {#ex-sets-ie title="至少选一门与恰好选一门"}
回到开头的两份名单。按 @ref(eq-sets-ie2)，至少选一门的有 $30+25-10=45$ 人，需要准备 $45$ 份讲义。

若只给恰选一门的人发，还要从这 $45$ 人中去掉同时选课的 $10$ 人，得到 $35$ 人。也可把两组只选一门的人分别算出，再相加核对：

$$
\left(30-10\right)+\left(25-10\right)=35.
$$ {numbered=false}
:::

::: example {#ex-sets-derangements title="三元素错排"}
给信和信封都编上 $1,2,3$。每封信恰好装入一个信封，每个信封只装一封信。令 $A_i$ 表示第 $i$ 封信装对的所有排列。

- 固定一封信装对，余下两封有 $2$ 种装法，三项合计 $6$。
- 指定两封信装对，第三封也只能装对，三个两两交集合计 $3$。
- 三封都装对只有 $1$ 种。

至少一封装对的有 $6-3+1=4$ 种。从全部 $3!=6$ 种中扣除，剩下 $2$ 种错排。按信的顺序列出所用信封，恰为 $\left(2,3,1\right)$ 与 $\left(3,1,2\right)$。

推广到 $n$ 封信，指定 $k$ 封装对后，余下的有 $\left(n-k\right)!$ 种排法。选这 $k$ 封信有 $\displaystyle{\binom{n}{k}}$ 种方式，因此错排数为

$$
\begin{aligned}
D_n&=\sum_{k=0}^n\left(-1\right)^k\binom{n}{k}\left(n-k\right)!\\
&=n!\sum_{k=0}^n\frac{\left(-1\right)^k}{k!}.
\end{aligned}
$$ {numbered=false}
:::

## 随堂练习 {#sec-sets-review-operations}

::: exercise {#ex-sets-review-enrol title="由恰选一门的人数反推交集"}
全班有 $50$ 人。数学和物理分别有 $28$ 人、$22$ 人选修，恰选一门的有 $32$ 人。两门都选和两门都没选的各有多少人？
:::

::: solution {fold="closed"}
设两门都选的有 $t$ 人。两份名单合计 $50$ 人次，恰选一门的每人贡献一次，同时选两门的每人贡献两次，所以 $32+2t=50$，解得 $t=9$。至少选一门的有 $32+9=41$ 人，两门都没选的有 $50-41=9$ 人。
:::

继续练习可选 @ref(ex-sets-8)（子集证明）、@ref(ex-sets-17)（对称差）和 @ref(ex-sets-19)（容斥计数）。
