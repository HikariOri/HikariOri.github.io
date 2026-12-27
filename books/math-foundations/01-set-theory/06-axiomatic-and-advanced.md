---
id: ch-sets-axiomatic
title: "公理化集合论"
---

# 公理化集合论

写下 $\left\{n\in\NN\mid n\text{ 是偶数}\right\}$ 时，我们从已有的自然数集合中筛选元素。如果把「从哪个集合中选」整个删去，只剩一个条件，还能保证得到集合吗？

本章先比较两种写法的后果，再用公理构造几个具体集合。读到选择公理后，可以先完成随堂练习。后面的独立性和跨学科例子作为选读，涉及数理逻辑、线性代数和测度论。

## 公理化集合论 {#sec-sets-axiomatic}

### 罗素悖论与分离公理

早期朴素集合论隐含了无限制概括原则（Unrestricted Comprehension）：对任意谓词 $P\left(x\right)$，总存在集合 $\left\{x \mid P\left(x\right)\right\}$。罗素（Bertrand Russell）在 1901 年构造了一个极其简洁的反例，揭示了该原则的内在矛盾（参见[@enderton-set-theory; @jech-set-theory]）。

::: theorem {#thm-sets-russell title="罗素悖论（Russell's Paradox）"}
在允许无限制概括原则的体系中，令 $R \coloneqq \left\{x \mid x \notin x\right\}$ 为“一切不属于自身的集合所组成的集合”，则导出逻辑矛盾：

$$
R \in R \iff R \notin R.
$$ {#eq-sets-russell}
:::

::: proof
若 $R\in R$，按入选条件，$R$ 必须不属于自身。若 $R\notin R$，它恰好满足入选条件，又应该属于自身。两种可能都导致矛盾。出问题的是「每个条件都能直接确定一个集合」这一前提。
:::

把筛选范围限制在已经存在的集合 $A$ 中，得到分离公理模式的一个实例：

$$
R_A=\left\{x\in A\mid x\notin x\right\}.
$$ {numbered=false}

::: example {#ex-sets-russell-bounded title="分离公理与罗素悖论"}
让 $x$ 取 $R_A$ 本身，这次必须同时检查两个条件。

$$
R_A\in R_A
\iff R_A\in A\ \land\ R_A\notin R_A.
$$ {numbered=false}

若 $R_A\in A$，仍会得到罗素悖论中的矛盾。于是可以推出 $R_A\notin A$。这和 $R_A\subseteq A$ 完全相容，子集不必是原集合的元素。
:::

::: theorem {#thm-sets-no-universal title="不存在包含一切集合的集合"}
在 ZF 公理体系中，不存在包含所有集合的“绝对全集” $U$。
:::

::: proof
假设 $U$ 包含所有集合作为元素。对 $U$ 应用分离公理模式，得到集合 $R_U$。由 $U$ 的假设有 $R_U\in U$，由 @ref(ex-sets-russell-bounded) 又有 $R_U\notin U$，矛盾。
:::

还有一种证明。若 $U$ 包含所有集合，$U$ 的每个子集都属于 $U$，于是 $\mathcal P\left(U\right)\subseteq U$，与 @ref(thm-sets-cantor) 矛盾。平时说的全集只是讨论范围，例如一次试验的样本空间。

## 用 ZF 公理构造集合 {#sec-sets-zf}

策梅洛–弗兰克尔集合论简称 ZF。加上选择公理 AC 后得到 ZFC。下表按用途列出一种常用表述。分离和替换是公理**模式**，每个符合要求的公式给出一个实例。

::: table {#tab-sets-zfc-axioms caption="ZF 的常用公理与公理模式"}
| **公理名称** | **数学内容与核心作用** |
| --- | --- |
| 外延公理（Extensionality） | $\forall A\,\forall B,\;\left[\forall x\,\left(x \in A \leftrightarrow x \in B\right)\right] \to A = B$：集合由元素唯一决定 |
| 空集公理（Empty Set） | $\exists A\,\forall x,\, x \notin A$：保证空集 $\emptyset$ 存在 |
| 配对公理（Pairing） | 对任意 $a, b$ 存在集合 $\left\{a, b\right\}$（取 $a = b$ 得单元素集 $\left\{a\right\}$） |
| 并集公理（Union） | 对任意集合 $A$ 存在广义并 $\displaystyle \bigcup A = \left\{x \mid \exists B \in A,\, x \in B\right\}$ |
| 幂集公理（Power Set） | 对任意集合 $A$ 存在幂集 $\mathcal{P}\left(A\right) = \left\{B \mid B \subseteq A\right\}$ |
| 无穷公理（Infinity） | 存在归纳集 $I$ 满足 $\emptyset \in I$ 且 $x \in I \to x \cup \left\{x\right\} \in I$，由此导出 $\omega = \NN$ |
| 分离公理模式（Separation） | 对给定集合 $A$ 及合法一阶公式 $\varphi$，存在子集 $\left\{x \in A \mid \varphi\left(x\right)\right\}$ |
| 替换公理模式（Replacement） | 若一阶公式定义类函数 $F$，则集合 $A$ 的像 $\left\{F\left(x\right) \mid x \in A\right\}$ 仍为集合 |
| 正则公理（Foundation） | 任意非空集合 $A$ 存在 $x \in A$ 使 $x \cap A = \emptyset$，排除循环隶属与无穷降链 |
:::

::: example {#ex-sets-build-pair title="有序对的集合构造"}
给定 $a,b$，把 $a$ 和自身配对，得到单元素集 $\left\{a\right\}$。再把 $a,b$ 配对，得到 $\left\{a,b\right\}$。最后对这两个集合使用一次配对公理，得到

$$
\left\{\left\{a\right\},\left\{a,b\right\}\right\}.
$$ {numbered=false}

这正是 @ref(eq-sets-kuratowski) 的有序对。三次配对已经够用，无须先假设存在一个容纳一切对象的集合。
:::

::: example {#ex-sets-separation-replacement title="筛选与替换可以产生不同的结果"}
取 $A=\left\{1,2,3\right\}$。用条件「是偶数」做分离，得到 $\left\{2\right\}$，结果一定是 $A$ 的子集。

用规则 $n\mapsto 2n$ 做替换，得到 $\left\{2,4,6\right\}$。输出 $4,6$ 可以在 $A$ 之外，但每个输入必须按规则确定唯一的输出。
:::

### 真类、累积层级与秩

在 ZF 中，可以用「类」简写一个公式所描述的全部对象。若这些对象无法组成集合，就称其为真类。全体集合 $V$、全体序数 $\Ord$ 与全体基数 $\Card$ 都是真类。谈论它们时，不能直接把它们当作集合的元素。

用 @ref(sec-sets-transfinite-methods) 的超限递归，定义冯·诺依曼累积层级。后继阶段取幂集，非零极限阶段把更早各层合并：

$$
\begin{aligned}
V_0&=\emptyset,\\
V_{\alpha+1}&=\mathcal P\left(V_\alpha\right),\\
V_\lambda&=\bigcup_{\beta<\lambda}V_\beta.
\end{aligned}
$$ {#eq-sets-cumulative}

::: example {#ex-sets-first-ranks title="累积层级的初始基数"}
用 $0=\emptyset$ 和 $1=\left\{0\right\}$ 简写，得到

$$
\begin{aligned}
V_0&=\emptyset,\\
V_1&=\left\{0\right\},\\
V_2&=\left\{0,1\right\},\\
V_3&=\left\{\emptyset,\left\{0\right\},\left\{1\right\},\left\{0,1\right\}\right\}.
\end{aligned}
$$ {numbered=false}

各层大小依次是 $0,1,2,4$，下一层就有 $2^4=16$ 个元素。注意 $V_2$ 自己是 $V_3$ 的一个元素，因为每个集合都是自己的子集。
:::

集合 $A$ 的**秩**由它的元素递归决定：

$$
\rank\left(A\right)=\sup_{x\in A}\left(\rank\left(x\right)+1\right).
$$ {numbered=false}

空集的秩为零。若 $\rank\left(A\right)=\alpha$，则 $A\subseteq V_\alpha$，它作为元素第一次出现于 $V_{\alpha+1}$。例如 $\left\{1\right\}$ 的秩为 $2$，上例中它首次作为元素出现在 $V_3$。

### 从集合走向数系

有了配对、集合运算和 @ref(thm-sets-equiv-partition) 的商集构造，就能把熟悉的数系逐层联系起来。

| 数系 | 取什么对象 | 怎样理解相等 |
| --- | --- | --- |
| 自然数 | 有限冯·诺依曼序数 | 前驱组成的集合相同 |
| 整数 | 自然数对 $\left(a,b\right)$ 表示差 | $a+d=b+c$ 时与 $\left(c,d\right)$ 等价 |
| 有理数 | 整数对表示分数，分母非零 | $ad=bc$ 时两分数相等 |
| 实数 | 有理数的戴德金分割或柯西列等价类 | 采用序列构造时，两列之差趋于零 |
| 复数 | 实数有序对 | 两个分量分别相等 |

## 选择公理、佐恩引理与良序定理 {#sec-sets-choice}

::: definition {#def-sets-ac title="选择公理（Axiom of Choice, AC）"}
对任意一族非空集合 $\left\{A_i\right\}_{i \in I}$，均存在选择函数 $\displaystyle f \colon I \to \bigcup_{i \in I} A_i$ 使 $\forall i \in I,\, f\left(i\right) \in A_i$；等价地，任意一族非空集合的笛卡尔积非空：

$$
\left(\forall i \in I,\, A_i \neq \emptyset\right) \implies \prod_{i \in I} A_i \neq \emptyset.
$$ {#eq-sets-ac}
:::

::: example {#ex-sets-select-min title="无限多个集合也可能有现成的选法"}
对每个正整数 $n$，设 $A_n=\left\{n,n+1,\dots\right\}$。规定 $f\left(n\right)=n$ 就给出了选择函数。更一般地，任意一族非空自然数子集都可以按「取最小元」选择。

对于有限多个非空集合，用有限次选取即可。选择公理的额外内容在于，对任意一族非空集合，即使没有给出统一选法，也保证选择函数存在。
:::

::: theorem {#thm-sets-ac-equiv title="选择公理的三大等价形式"}
在 ZF 公理基础上，以下三条命题彼此等价：

1. 选择公理（AC）：任意一族非空集合都存在选择函数；
2. 佐恩引理（Zorn's Lemma）：若非空偏序集 $\left(P, \preceq\right)$ 中每条全序链在 $P$ 中均有上界，则 $P$ 至少存在一个极大元素；
3. 良序定理（Well-ordering Theorem）：任意集合皆可赋予某种良序关系。
:::

**证明一个方向**　假设良序定理成立。对集合族的并集赋予一个良序，再取每个 $A_i$ 在这个良序下的最小元，即得选择函数。这说明良序定理推出选择公理。其余方向的证明见 [@jech-set-theory]。

::: example {#ex-sets-choice-section title="选择公理与满射的右逆"}
给定满射 $f\colon X\to Y$，每个 $y\in Y$ 的纤维 $F_y=f^{-1}\left(\left\{y\right\}\right)$ 都非空。对这族集合应用选择公理，得到 $g\left(y\right)\in F_y$。按纤维的定义，$f\left(g\left(y\right)\right)=y$，所以 $g$ 是右逆。

例如平方映射 $\RR\to\left[0,+\infty\right)$ 有明确的选法 $g\left(y\right)=\sqrt y$。用这个具体公式就能构造右逆。一般满射未必附带这样的选取规则。
:::

::: example {#ex-sets-hamel-basis title="用佐恩引理证明向量空间有基（选读）"}
设 $V$ 为域 $\FF$ 上的向量空间。取 $V$ 中全体线性无关子集构成偏序集 $\mathcal I$，按包含比较。空集线性无关，故 $\mathcal I$ 非空。

**验证每条链有上界**　对一条链 $\mathcal C$，取其所有成员的并集 $U$。若其中有非平凡线性关系，只会涉及有限多个向量。为每个向量找一个含它的链成员。这有限多个成员按包含可比较，其中最大的一个包含所有这些向量，与它线性无关矛盾。于是 $U\in\mathcal I$，它就是链的上界。

**取极大元**　由佐恩引理，存在极大线性无关集 $B$。这里用到的是 @ref(tab-sets-bounds) 中的极大性，无须 $B$ 包含所有其他线性无关集。

**证明张成性**　若 $x$ 不在 $B$ 的张成空间内，把 $x$ 加进 $B$ 仍线性无关。否则，新关系中 $x$ 的系数必非零，解出 $x$ 就能将它写成 $B$ 中有限个向量的线性组合。于是可以严格扩大 $B$，与极大性矛盾。因此 $B$ 张成 $V$，是它的一组哈梅尔基。
:::

除完整选择公理外，分析学中常考察较弱的选择原则，如可数选择公理（$\mathrm{AC}_\omega$）、依赖选择公理（$\mathrm{DC}$）与超滤子引理。值得注意的是，完整 AC 也会导出若干反直觉结论，其中最著名的是巴拿赫–塔斯基悖论（Banach–Tarski Paradox）：三维实心球可分解为有限多个非勒贝格可测点集，仅经刚体旋转与平移即可重组为两个与原球全等的实心球。这并非逻辑矛盾，而是深刻揭示了抽象存在性与测度可测性之间的边界。

## 随堂练习 {#sec-sets-axioms-review}

::: exercise {#ex-sets-choice-wording title="非空集合族与非空集合的族"}
取 $A_1=\left\{1\right\}$、$A_2=\emptyset$。检验「每个非空集合族都有选择函数」这句话，再写出正确条件。
:::

::: solution {fold="closed"}
这个集合族有两个成员，但 $f\left(2\right)\in A_2$ 无法满足。正确条件是对每个指标 $i$ 都有 $A_i\ne\emptyset$。反过来，若指标集为空，没有任何坐标要选，空函数就是选择函数。
:::

巩固公理的用法可选 @ref(ex-sets-112)、@ref(ex-sets-116) 和 @ref(ex-sets-117)。以下两节为选读。

## 连续统假设与独立性（选读） {#sec-sets-advanced}

由 @ref(sec-sets-cardinals) 可知 $\aleph_0 < \aleph_1 \leq 2^{\aleph_0} = \mathfrak{c}$。康托尔提出连续统假设（Continuum Hypothesis, CH）：在 $\aleph_0$ 与 $2^{\aleph_0}$ 之间不存在任何中间基数，即 $2^{\aleph_0} = \aleph_1$；其推广形式广义连续统假设（GCH）断言对一切序数 $\alpha$ 均有 $2^{\aleph_\alpha} = \aleph_{\alpha+1}$。

先区分两种记号。$T\vdash P$ 表示存在从理论 $T$ 出发的形式证明，$M\models P$ 表示陈述 $P$ 在模型 $M$ 中为真。独立性讨论的是给定公理能否决定一个陈述。

::: theorem {#thm-sets-ch-independence title="连续统假设对 ZFC 的独立性（Gödel 1940, Cohen 1963）"}
若 ZFC 相容，则下列两个扩充理论都相容。

1. 哥德尔利用可构造宇宙得到 ZFC 加广义连续统假设（GCH）的相对相容性，因而也得到 ZFC 加 CH 的相对相容性。
2. 科恩利用迫使法得到 ZFC 加 $\neg\mathrm{CH}$ 的相对相容性。

因此在这一假设下，

$$
\begin{aligned}
\mathrm{ZFC} &\nvdash \mathrm{CH},\\
\mathrm{ZFC} &\nvdash \neg\mathrm{CH}.
\end{aligned}
$$ {#eq-sets-ch-indep}
:::

::: example {#ex-sets-consistency-logic title="连续统假设的不可证性"}
假如 ZFC 证明了 CH，添加 $\neg\mathrm{CH}$ 后原证明依然有效，于是新理论能同时推出 CH 及其否定。这与第二条矛盾。交换两边的角色，就能用第一条排除 $\neg\mathrm{CH}$ 的证明。
:::

一阶逻辑完备性讨论「在所有模型中成立」与「可形式证明」的关系。下面的不完备性讨论一个给定的理论能否对每条语句作出判定。两者回答不同的问题。

::: theorem {#thm-sets-godel title="哥德尔不完备定理（Gödel's Incompleteness Theorems）"}
以 ZFC 为例，假设它相容。由于它可有效公理化，且能在集合论中解释皮亚诺算术，有如下结论。

1. 存在一个句子，ZFC 既不能证明它，也不能证明它的否定。
2. 用标准证明编码表达相容性时，$\mathrm{ZFC} \nvdash \Con\left(\mathrm{ZFC}\right)$。
:::

关于算术理论的表述和证明思路，见 @ref(thm-logic-first-incomplete) 和 @ref(thm-logic-second-incomplete)。知道存在未决句，还不能断言 CH 就是其中之一。对 CH 的论证还需要上面的相对相容性结果。

### 可构造宇宙、迫使法、大基数与描述集合论

以下列出相关研究方向，详细构造与证明见 [@jech-set-theory]。

**可构造宇宙**　对照 @ref(eq-sets-cumulative)，后继阶段只收集在结构 $(L_\alpha,\in)$ 中可用一阶公式和有限多个来自 $L_\alpha$ 的参数定义的子集，记其全体为 $\Def(L_\alpha)$。对非零极限序数 $\lambda$，取此前各层的并。

$$
\begin{aligned}
L_0&=\emptyset,\\
L_{\alpha+1}&=\Def(L_\alpha),\\
L_\lambda&=\bigcup_{\alpha<\lambda}L_\alpha,\\
L&=\bigcup_{\alpha\in\Ord} L_\alpha.
\end{aligned}
$$ {#eq-sets-constructible}

最后一行的 $L$ 是由所有可构造集组成的真类。$L$ 满足 $V=L$，从而满足选择公理与广义连续统假设。关于有限层与无限层的区别，见 @ref(ex-sets-123)。

**迫使法**　为说明科恩的迫使法（forcing），可额外假设已给定一个 ZFC 的可数传递模型 $M$。对 $M$ 中的偏序集 $\PP$，选取与 $M$ 中每个稠密子集都相交的滤子 $G$，构造扩张 $M[G]$。不同偏序集的作用不同。@ref(ex-sets-124) 展示了如何添加一条原模型中没有的二进制序列。仅添加一条新序列还不足以断言连续统假设失效。

**大基数公理**　以强不可达基数为例。这样的基数 $\kappa$ 不可数，满足 $\cf(\kappa)=\kappa$，并且对每个基数 $\lambda<\kappa$ 都有 $2^\lambda<\kappa$。若存在这样的 $\kappa$，则累积层级 $V_\kappa$ 是 ZFC 的一个集合模型。由此可推出 ZFC 的相容性。因此，若 ZFC 相容，由第二不完备定理，ZFC 不能证明存在强不可达基数。马洛基数、弱紧致基数、可测基数、伍丁基数与超紧致基数等概念涉及进一步的反射、组合或初等嵌入性质。

**描述集合论与决定性**　描述集合论研究波兰空间（如 $\RR$ 与贝尔空间 $\NN^\NN$）中子集的拓扑复杂度，建立由开集 $\boldsymbol{\Sigma}_1^0$、闭集 $\boldsymbol{\Pi}_1^0$、$F_\sigma$ 集 $\boldsymbol{\Sigma}_2^0$ 与 $G_\delta$ 集 $\boldsymbol{\Pi}_2^0$ 出发的博雷尔层级及投射层级。与大基数紧密相连的决定性公理（AD）考察两玩家交替出自然数的无限博弈，完整 AD 虽与完整 AC 冲突，但马丁（Donald Martin）在 ZFC 内证明了一切博雷尔博弈皆是决定的。

## 集合论在其他学科中的例子（选读） {#sec-sets-special}

康托尔集用来比较基数与长度，维塔利集展示选择代表元的后果。后两组定义说明同一个集合上还可以讨论开集、边界和凸性。

### 康托尔三分集与维塔利不可测集

::: example {#ex-sets-cantor-set title="康托尔三分集（Cantor Set）"}
令 $C_0=\left[0,1\right]$。将 $C_n$ 中的每个闭区间三等分，删去中间的开区间，保留两个分点，得到 $C_{n+1}$。例如 $C_1=\left[0,1/3\right]\cup\left[2/3,1\right]$。@ref(fig-sets-cantor-construction) 画出了前五步。所有步骤后都保留下来的点组成康托尔三分集

$$
C \coloneqq \bigcap_{n=0}^\infty C_n.
$$ {#eq-sets-cantor-set}

各层都是紧区间 $\left[0,1\right]$ 的闭子集，故交集 $C$ 也是紧集。下面分别从长度、基数与几何结构考察它。

1. 勒贝格测度为零：第 $n$ 步剩余 $2^n$ 个长度为 $3^{-n}$ 的闭区间，故 $\displaystyle \mu\left(C\right) \leq \lim_{n \to \infty} \left(2/3\right)^n = 0$，即 $\mu\left(C\right) = 0$。
2. 基数为连续统 $\mathfrak{c}$：将 $\left[0, 1\right]$ 中的实数作三进制展开，$x \in C$ 当且仅当 $x$ 存在仅由数字 $0$ 和 $2$ 构成的三进制展开 $\displaystyle x = \sum_{k=1}^\infty a_k 3^{-k}$（$a_k \in \left\{0, 2\right\}$）。映射 $\left(a_k\right) \mapsto \left(a_k / 2\right)$ 建立了 $C$ 到 $\left\{0, 1\right\}^\NN$ 的双射，故 $\left\lvert C \right\rvert = 2^{\aleph_0} = \mathfrak{c}$。
3. $C$ 是闭集，因为它是闭集的交。由零测性，它不可能包含长度为正的开区间。因此其闭包的内部为空，即 $C$ 无处稠密。
4. 对任意 $x\in C$ 和 $\varepsilon>0$，取 $n$ 使 $3^{-n}<\varepsilon$。第 $n$ 步含 $x$ 的闭区间两端点都永远保留，至少有一个端点与 $x$ 不同，且到 $x$ 的距离小于 $\varepsilon$。所以 $C$ 没有孤立点。结合闭性，$C$ 是完美集。
5. 两个相似映射 $x\mapsto x/3$ 与 $x\mapsto (x+2)/3$ 把 $(0,1)$ 映为其中互不相交的开区间。由满足开集条件的自相似集维数定理，$\dim_H C=\ln 2/\ln 3\approx0.63093$，详见 @ref(ex-sets-132)。
:::

![从闭区间零到一开始，每步移去每段居中的开三分之一，五步后留下三十二个闭区间](../assets/figures/sets-cantor.svg) {#fig-sets-cantor-construction caption="每行都沿用同一把尺。每步留下的区间数翻倍，单段长度缩为原来的三分之一，所以总长度只剩上一步的三分之二。"}

康托尔集表明“不可数”并不意味着“测度为正”；而下面的维塔利构造则借助选择公理证明了：不能把通常的区间长度以平移不变、可数可加的方式扩张到所有实数子集。

::: example {#ex-sets-vitali-set title="维塔利不可测集（Vitali Set）"}
在区间 $\left[0, 1\right)$ 上定义等价关系 $x \sim y \iff x - y \in \QQ$。由选择公理，从每个等价类中各选取唯一代表元，汇集构成集合 $V \subseteq \left[0, 1\right)$。下证 $V$ 不是勒贝格可测集：假设 $V$ 可测且测度为 $\mu\left(V\right)$。不重复地列举有理数集 $Q_0 \coloneqq \QQ \cap \left(-1, 1\right) = \left\{q_1, q_2, \dots\right\}$，考察平移族 $V_n \coloneqq V + q_n = \left\{v + q_n \mid v \in V\right\}$。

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
设 $X$ 为集合，子集族 $\mathcal{T} \subseteq \mathcal{P}\left(X\right)$ 称为 $X$ 上的拓扑（Topology），若满足：(1) $\emptyset, X \in \mathcal{T}$；(2) $\mathcal{T}$ 对任意并封闭；(3) $\mathcal{T}$ 对有限交封闭。二元组 $\left(X, \mathcal{T}\right)$ 称为拓扑空间，$\mathcal{T}$ 中的成员称为开集，补集为开集的集合称为闭集。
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
