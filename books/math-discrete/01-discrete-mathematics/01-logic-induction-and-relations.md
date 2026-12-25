---
id: ch-dm-logic-relations
title: "命题演算、结构归纳与关系闭包"
---

# 命题演算、结构归纳与关系闭包

离散数学（Discrete Mathematics）研究有限与可数离散结构上的逻辑推理、计数规律、图网络拓扑与计算模型[@rosen-dm]。在 @ref(math-foundations::sec-sets-logic, text="《数学基础》数理逻辑基础") 与 @ref(math-foundations::sec-sets-relations, text="二元关系") 的框架之上，本章重点展开离散计算中核心的逻辑范式与归结推理、结构归纳法，以及关系的布尔矩阵表示、传递闭包（Warshall 算法）与偏序拓扑排序。

## 命题等价、范式与推理规则 {#sec-dm-logic}

### 命题等价律、合取范式与可满足性问题

在自动定理证明、硬件验证与编译器优化中，常需将任意命题公式化简为标准范式。若两个复合命题在所有真值指派下取相同真值，称它们逻辑等价，记作 $p \equiv q$。除基础德摩根定律与分配律外，条件消去律 $\left(p \to q\right) \equiv \left(\neg p \lor q\right)$、双条件展开 $\left(p \leftrightarrow q\right) \equiv \left(p \to q\right) \land \left(q \to p\right)$ 与吸收律 $p \lor \left(p \land q\right) \equiv p$ 构成化简的核心工具。

::: definition {#def-dm-normal-forms title="析取范式（DNF）、合取范式（CNF）与可满足性"}
称命题变元或其否定为**文字（Literal）**。

1. 若干文字的合取称为合取子句（基本积）；有限个合取子句的析取称为**析取范式（Disjunctive Normal Form, DNF）**。
2. 若干文字的析取称为析取子句（基本和）；有限个析取子句的合取称为**合取范式（Conjunctive Normal Form, CNF）**。
3. 若存在至少一组真值指派使命题公式 $F$ 为真，称 $F$ **可满足（Satisfiable）**；判定任意 CNF 公式是否可满足的**布尔可满足性问题（SAT）**是历史上首个被证明的 NP-完全问题[@sipser-toc]。
:::

任意命题公式均可经由三步机械化为等价的 CNF：先消去 $\leftrightarrow$ 与 $\to$，再反复应用德摩根定律与双重否定律将 $\neg$ 移至原子命题前，最后反复应用析取对合取的分配律 $p \lor \left(q \land r\right) \equiv \left(p \lor q\right) \land \left(p \lor r\right)$。

### 推理规则与归结原理

形式化证明由一系列保持真值的推理规则（Rules of Inference）串联而成，常用规则汇总于@ref(tab-dm-inference)。

::: table {#tab-dm-inference caption="命题逻辑常用有效推理规则"}
| **规则名称** | **前提** | **结论** | **对应永真式** |
| --- | --- | --- | --- |
| 假言推理（Modus Ponens） | $p,\; p \to q$ | $q$ | $\left(p \land \left(p \to q\right)\right) \to q$ |
| 拒取式（Modus Tollens） | $\neg q,\; p \to q$ | $\neg p$ | $\left(\neg q \land \left(p \to q\right)\right) \to \neg p$ |
| 假言三段论（Hypothetical Syllogism） | $p \to q,\; q \to r$ | $p \to r$ | $\left(\left(p \to q\right) \land \left(q \to r\right)\right) \to \left(p \to r\right)$ |
| 析取三段论（Disjunctive Syllogism） | $p \lor q,\; \neg p$ | $q$ | $\left(\left(p \lor q\right) \land \neg p\right) \to q$ |
| 归结律（Resolution） | $p \lor q,\; \neg p \lor r$ | $q \lor r$ | $\left(\left(p \lor q\right) \land \left(\neg p \lor r\right)\right) \to \left(q \lor r\right)$ |
:::

归结律是自动推理引擎（如 Prolog 与现代 SAT 求解器）的基石：欲证前提集合 $\Gamma$ 蕴含结论 $C$，只需将 $\Gamma \cup \left\{\neg C\right\}$ 化为 CNF 子句集，反复对含互补文字 $p$ 与 $\neg p$ 的子句执行归结消去；若能推导出空子句 $\square$（代表矛盾），即完成反证。

## 数学归纳法、强归纳与结构归纳 {#sec-dm-induction}

自然数集 $\NN$ 上的良序性质（每个非空自然数子集必有最小元）与数学归纳法严格等价[@rosen-dm]。

::: theorem {#thm-dm-induction title="弱归纳、强归纳与结构归纳原理"}
1. **弱数学归纳法**：若基础步 $P\left(n_0\right)$ 为真，且对一切 $k \geq n_0$ 有 $P\left(k\right) \to P\left(k + 1\right)$，则 $\forall n \geq n_0,\; P\left(n\right)$ 成立。
2. **强数学归纳法**：若 $P\left(n_0\right)$ 为真，且对一切 $k \geq n_0$ 有 $\left(P\left(n_0\right) \land P\left(n_0 + 1\right) \land \dots \land P\left(k\right)\right) \to P\left(k + 1\right)$，则 $\forall n \geq n_0,\; P\left(n\right)$ 成立（如算术基本定理证明每个大于 $1$ 的整数皆可表为素数之积）。
3. **结构归纳法（Structural Induction）**：设集合 $S$ 由**基础步**（若干初始元素）与**递归步**（由已有元素构造新元素的规则）递归定义。若性质 $P$ 对所有初始元素成立，且只要对输入元素成立就对每条构造规则的输出元素成立，则 $P$ 对 $S$ 中一切元素成立。
:::

::: example {#exa-dm-full-binary-tree title="结构归纳法证明满二叉树叶节点公式"}
满二叉树（Full Binary Tree）可递归定义为：基础步中单个根节点 $r$ 是满二叉树；递归步中若 $T_1, T_2$ 为满二叉树，则新增根节点 $r$ 分别连接 $T_1, T_2$ 作为左右子树所得 $T = T_1 \cdot T_2$ 亦为满二叉树。定义总节点数 $n\left(T\right)$ 与内部节点数 $i\left(T\right)$、叶节点数 $\ell\left(T\right)$。用结构归纳法证 $\ell\left(T\right) = i\left(T\right) + 1$：

1. **基础步**：单节点树满足 $\ell\left(T\right) = 1$、$i\left(T\right) = 0$，显然有 $1 = 0 + 1$。
2. **递归步**：设 $T_1, T_2$ 满足 $\ell\left(T_k\right) = i\left(T_k\right) + 1$（$k = 1, 2$）。构造 $T = T_1 \cdot T_2$ 后，新增根节点为内部节点，故

$$
\begin{aligned}
\ell\left(T\right) &= \ell\left(T_1\right) + \ell\left(T_2\right) \\
  &= \left(i\left(T_1\right) + 1\right) + \left(i\left(T_2\right) + 1\right) \\
  &= \left(i\left(T_1\right) + i\left(T_2\right) + 1\right) + 1 \\
  &= i\left(T\right) + 1.
\end{aligned}
$$ {numbered=false}

由结构归纳原理，等式对一切满二叉树成立（进而总节点数 $n\left(T\right) = \ell\left(T\right) + i\left(T\right) = 2i\left(T\right) + 1$）。
:::

## 关系的矩阵表示、闭包与拓扑排序 {#sec-dm-relations}

### 布尔矩阵表示与关系闭包

设有限集 $A = \left\{a_1, \dots, a_n\right\}$，$R \subseteq A \times A$ 为二元关系。定义其 $0$-$1$ 布尔关系矩阵 $\mathbf{M}_R \in \left\{0, 1\right\}^{n \times n}$：当 $\left(a_i, a_j\right) \in R$ 时 $\left(\mathbf{M}_R\right)_{ij} = 1$，否则为 $0$。若将矩阵乘法中的实数加法替换为逻辑析取 $\lor$、实数乘法替换为逻辑合取 $\land$（称为布尔矩阵积 $\odot$），则复合关系 $S \circ R$ 的矩阵恰为 $\mathbf{M}_{S \circ R} = \mathbf{M}_R \odot \mathbf{M}_S$（按先 $R$ 后 $S$ 的路径顺序），而 $R$ 的 $k$ 次幂对应 $\mathbf{M}_{R^k} = \mathbf{M}_R^{\left[k\right]}$。

::: definition {#def-dm-closures title="自反、对称与传递闭包"}
设 $R$ 为集合 $A$ 上的二元关系，包含 $R$ 且满足指定性质 $P$ 的最小关系称为 $R$ 的 $P$-闭包[@rosen-dm]：

1. **自反闭包**：$r\left(R\right) = R \cup \Delta_A$，对应矩阵 $\mathbf{M}_R \lor \mathbf{I}_n$；
2. **对称闭包**：$s\left(R\right) = R \cup R^{-1}$，对应矩阵 $\mathbf{M}_R \lor \mathbf{M}_R^{\mathsf{T}}$；
3. **传递闭包（Connectivity Relation）**：$\displaystyle t\left(R\right) = R^* = \bigcup_{k=1}^{\infty} R^k$；当 $\left\lvert A \right\rvert = n$ 有限时，任意可达路径删去环路后长度不超过 $n$，故

$$
\mathbf{M}_{R^*} = \mathbf{M}_R \lor \mathbf{M}_R^{\left[2\right]} \lor \dots \lor \mathbf{M}_R^{\left[n\right]}.
$$ {#eq-dm-trans-closure}
:::

直接计算@ref(eq-dm-trans-closure)需要 $n - 1$ 次布尔矩阵乘法，时间复杂度为 $O\left(n^4\right)$。Warshall 算法通过动态规划按中间顶点编号逐层松弛，将复杂度降至 $O\left(n^3\right)$。

::: proposition {#prop-dm-warshall title="Warshall 传递闭包算法"}
令 $\mathbf{W}^{\left(0\right)} = \mathbf{M}_R$，定义 $\mathbf{W}^{\left(k\right)}_{ij} = 1$ 当且仅当存在从 $a_i$ 到 $a_j$ 且所有内部经过顶点均取自 $\left\{a_1, \dots, a_k\right\}$ 的有向路径。则对 $k = 1, 2, \dots, n$ 与所有 $i, j \in \left\{1, \dots, n\right\}$ 成立递推式：

$$
w_{ij}^{\left(k\right)} = w_{ij}^{\left(k-1\right)} \lor \left(w_{ik}^{\left(k-1\right)} \land w_{kj}^{\left(k-1\right)}\right).
$$ {#eq-dm-warshall}

迭代结束后的 $\mathbf{W}^{\left(n\right)}$ 即为传递闭包矩阵 $\mathbf{M}_{R^*}$，总时间复杂度为 $O\left(n^3\right)$（在带权图上将 $\left(\lor, \land\right)$ 替换为 $\left(\min, +\right)$ 即得著名的 Floyd–Warshall 全源最短路径算法）。
:::

### 哈斯图与偏序集的拓扑排序

对有限偏序集 $\left(S, \preceq\right)$（参见@ref(math-foundations::sec-sets-orders)），若 $x \prec y$ 且不存在 $z \in S$ 使 $x \prec z \prec y$，称 $y$ 覆盖（Cover）$x$。删去关系有向图中的所有自环与可由传递性推出的边，并令每条覆盖边由下向上指向，即得**哈斯图（Hasse Diagram）**。

在任务调度、编译依赖与课程先修关系中，常常需要将偏序 $\preceq$ 嵌入为一个相容的全序（即满足 $a \preceq b \implies a \preceq_{\mathrm{total}} b$），这一过程称为**拓扑排序（Topological Sorting）**。

::: proposition {#prop-dm-toposort title="有限偏序集的拓扑排序存在性"}
每个非空有限偏序集 $\left(S, \preceq\right)$ 至少存在一个极小元；反复选取当前剩余集合中的一个极小元 $a_k$ 并将其从集合中删去，所得线性序列 $a_1, a_2, \dots, a_n$ 构成该偏序集的一个拓扑排序。等价地，有向图存在拓扑排序当且仅当其为**有向无环图（DAG）**，利用入度队列（Kahn 算法）或深度优先搜索（DFS 后序逆排）均可在 $O\left(\left\lvert V \right\rvert + \left\lvert E \right\rvert\right)$ 线性时间内完成。
:::
