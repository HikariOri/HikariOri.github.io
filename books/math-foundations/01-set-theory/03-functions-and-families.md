---
id: ch-sets-functions-families
title: "函数、映射与集合族"
---

# 函数、映射与集合族

在二元关系的框架下，施加“每个输入唯一对应一个输出”的约束即得到现代数学最核心的动态工具——函数（映射）[@halmos-naive-set-theory; @enderton-set-theory]。本章首先严格建立函数、单满双射、逆映射以及像与原像的理论，随后将集合运算自然推广至任意指标集合族、无限笛卡尔积与集合序列的上下极限。

## 函数与映射 {#sec-sets-functions}

### 函数的集合论定义与分类

::: definition {#def-sets-function title="函数与图像"}
设 $A, B$ 为集合。从 $A$ 到 $B$ 的函数（Function）或映射（Mapping） $f \colon A \to B$ 是指满足如下单值全域条件的二元关系 $f \subseteq A \times B$：

$$
\forall a \in A, \qquad \exists! b \in B, \qquad \left(a, b\right) \in f.
$$ {#eq-sets-function}

  称 $A$ 为 $f$ 的定义域（Domain），$B$ 为陪域（Codomain）；对每个 $a \in A$，上述唯一元素 $b \in B$ 记作 $f\left(a\right)$。集合 $f\left(A\right) \coloneqq \left\{f\left(a\right) \mid a \in A\right\} \subseteq B$ 称为 $f$ 的值域（Range），而有序对集合 $\Gamma_f = \left\{\left(a, f\left(a\right)\right) \mid a \in A\right\} \subseteq A \times B$ 称为 $f$ 的图像（Graph）。
:::

根据输出覆盖与分辨能力的不同，映射划分为单射、满射与双射三类，其对应结构如@ref(fig-sets-mapping)所示。

::: definition {#def-sets-inj-surj-bij title="单射、满射与双射"}
设映射 $f \colon A \to B$：

1. 若对任意 $x_1, x_2 \in A$，由 $f\left(x_1\right) = f\left(x_2\right)$ 必推出 $x_1 = x_2$，称 $f$ 为单射（Injection）；
2. 若对任意 $y \in B$ 均存在 $x \in A$ 使得 $f\left(x\right) = y$（即 $f\left(A\right) = B$），称 $f$ 为满射（Surjection）；
3. 若 $f$ 既是单射又是满射，称 $f$ 为双射（Bijection）或一一对应。
:::

![映射的单射、满射与双射结构示意](../assets/figures/fig-sets-mapping.svg) {#fig-sets-mapping caption="映射的单射、满射与双射结构示意"}

给定 $f \colon A \to B$ 与 $g \colon B \to C$，其复合映射 $g \circ f \colon A \to C$ 定义为 $\left(g \circ f\right)\left(x\right) = g\left(f\left(x\right)\right)$。容易验证映射复合满足结合律 $h \circ \left(g \circ f\right) = \left(h \circ g\right) \circ f$，但一般不满足交换律。记 $\operatorname{id}_A \colon A \to A$ 为恒等映射 $x \mapsto x$。

::: proposition {#prop-sets-bijection-inverse title="双射与可逆性的等价"}
映射 $f \colon A \to B$ 为双射当且仅当存在唯一映射 $g \colon B \to A$ 满足

$$
g \circ f = \operatorname{id}_A \quad\text{且}\quad f \circ g = \operatorname{id}_B.
$$ {#eq-sets-inverse-cond}

  此唯一映射 $g$ 称为 $f$ 的逆映射（Inverse Mapping），记作 $f^{-1}$。
:::

::: proof
设 $f$ 为双射。对每个 $y \in B$，由满射性存在 $x \in A$ 使 $f\left(x\right) = y$，由单射性该 $x$ 唯一；令 $g\left(y\right) \coloneqq x$，则由构造直接满足 $g\left(f\left(x\right)\right) = x$ 与 $f\left(g\left(y\right)\right) = y$。反之，若存在 $g \colon B \to A$ 满足 @ref(eq-sets-inverse-cond)：若 $f\left(x_1\right) = f\left(x_2\right)$，两端作用 $g$ 得 $x_1 = g\left(f\left(x_1\right)\right) = g\left(f\left(x_2\right)\right) = x_2$，故 $f$ 为单射；对任意 $y \in B$，取 $x = g\left(y\right) \in A$ 即有 $f\left(x\right) = f\left(g\left(y\right)\right) = y$，故 $f$ 为满射。最后，若 $g_1, g_2$ 均满足 @ref(eq-sets-inverse-cond)，则 $g_1 = g_1 \circ \operatorname{id}_B = g_1 \circ \left(f \circ g_2\right) = \left(g_1 \circ f\right) \circ g_2 = \operatorname{id}_A \circ g_2 = g_2$，唯一性得证。
:::

对于有限集合 $A, B$，存在单射 $A \to B$ 当且仅当 $\left\lvert A \right\rvert \leq \left\lvert B \right\rvert$；存在满射 $A \to B$ 当且仅当 $\left\lvert A \right\rvert \geq \left\lvert B \right\rvert$；存在双射当且仅当 $\left\lvert A \right\rvert = \left\lvert B \right\rvert$。特别地，若 $\left\lvert A \right\rvert = \left\lvert B \right\rvert < \infty$，则单射、满射与双射三者等价（鸽巢原理的直接推论）；但在无限集合上这一等价性不再成立。

### 示性函数、像与原像

在连接集合论与代数、概率论的众多工具中，示性函数与原像算子具有基础性地位。

::: definition {#def-sets-indicator title="示性函数、像与原像"}
1. 对子集 $A \subseteq U$，定义其示性函数（Indicator Function） $\mathbf{1}_{A} \colon U \to \left\{0, 1\right\}$ 为

$$
\mathbf{1}_{A}\left(x\right) = \begin{cases} 1, & x \in A, \\ 0, & x \notin A. \end{cases}
$$ {#eq-sets-indicator}

2. 设映射 $f \colon A \to B$。对子集 $S \subseteq A$，称 $f\left(S\right) = \left\{f\left(x\right) \mid x \in S\right\}$ 为 $S$ 的像（Image）；对子集 $T \subseteq B$，称

$$
f^{-1}\left(T\right) = \left\{x \in A \mid f\left(x\right) \in T\right\}
$$ {#eq-sets-preimage}

为 $T$ 的原像（Preimage）。需注意原像算子 $f^{-1} \colon \mathcal{P}\left(B\right) \to \mathcal{P}\left(A\right)$ 对任意映射 $f$ 均有定义，并不要求 $f$ 可逆。
:::

示性函数将集合运算完全代数化，易逐点检验如下恒等式：

$$
\mathbf{1}_{A \cap B} = \mathbf{1}_{A}\mathbf{1}_{B}, \qquad \mathbf{1}_{A \cup B} = \mathbf{1}_{A} + \mathbf{1}_{B} - \mathbf{1}_{A}\mathbf{1}_{B}, \qquad \mathbf{1}_{A^c} = 1 - \mathbf{1}_{A}.
$$ {#eq-sets-indicator-ops}

至于像与原像在集合运算下的行为，二者呈现出显著的不对称性：原像完整保持一切集合运算，而像仅在单射条件下才保持交集与补集。

::: proposition {#prop-sets-image-preimage title="像与原像的运算保持性质"}
设映射 $f \colon A \to B$，$\left\{S_i\right\}_{i \in I}$ 为 $A$ 的子集族，$\left\{T_j\right\}_{j \in J}$ 为 $B$ 的子集族，$T \subseteq B$，则：

1. $\displaystyle f\left(\bigcup_{i \in I} S_i\right) = \bigcup_{i \in I} f\left(S_i\right)$，且 $\displaystyle f\left(\bigcap_{i \in I} S_i\right) \subseteq \bigcap_{i \in I} f\left(S_i\right)$（当 $f$ 为单射时等号恒成立）；

2. 原像算子完整保持并、交与补运算：

$$
\begin{aligned}
f^{-1}\left(\bigcup_{j \in J} T_j\right) &= \bigcup_{j \in J} f^{-1}\left(T_j\right), \\
f^{-1}\left(\bigcap_{j \in J} T_j\right) &= \bigcap_{j \in J} f^{-1}\left(T_j\right), \\
f^{-1}\left(T^c\right) &= \left(f^{-1}\left(T\right)\right)^c.
\end{aligned}
$$ {#eq-sets-preimage-ops}
:::

::: proof
(1) 若 $\displaystyle y \in f\left(\bigcup_i S_i\right)$，则存在 $\displaystyle x \in \bigcup_i S_i$ 使 $f\left(x\right) = y$，即存在 $i_0 \in I$ 使 $x \in S_{i_0}$，故 $\displaystyle y = f\left(x\right) \in f\left(S_{i_0}\right) \subseteq \bigcup_i f\left(S_i\right)$；反之亦然。对于交集，任取 $\displaystyle y \in f\left(\bigcap_i S_i\right)$，存在 $\displaystyle x \in \bigcap_i S_i$ 使 $f\left(x\right) = y$，于是对每个 $i \in I$ 均有 $y = f\left(x\right) \in f\left(S_i\right)$，故 $\displaystyle y \in \bigcap_i f\left(S_i\right)$。当 $f$ 为单射且 $\displaystyle y \in \bigcap_i f\left(S_i\right)$ 时，对每个 $i$ 存在 $x_i \in S_i$ 使 $f\left(x_i\right) = y$，由单射性所有 $x_i$ 必为同一元素 $x$，故 $\displaystyle x \in \bigcap_i S_i$ 且 $\displaystyle y = f\left(x\right) \in f\left(\bigcap_i S_i\right)$。

  (2) 对任意 $x \in A$，由原像定义直接等价转换：

$$
\begin{aligned}
x \in f^{-1}\left(\bigcup_{j \in J} T_j\right) &\iff f\left(x\right) \in \bigcup_{j \in J} T_j \\
  &\iff \exists j \in J,\, f\left(x\right) \in T_j \\
  &\iff x \in \bigcup_{j \in J} f^{-1}\left(T_j\right).
\end{aligned}
$$ {numbered=false}

  交集情形将存在量词换为全称量词即得；补集情形由 $x \in f^{-1}\left(T^c\right) \Leftrightarrow f\left(x\right) \notin T \Leftrightarrow x \notin f^{-1}\left(T\right) \Leftrightarrow x \in \left(f^{-1}\left(T\right)\right)^c$ 得证。
:::

正是因为原像算子 @ref(eq-sets-preimage-ops)无条件保持并、交、补运算，拓扑学中的连续映射（开集原像为开集）与测度论中的可测函数、随机变量（博雷尔集原像可测）均统一借原像定义。

### 函数空间、限制、延拓与纤维

::: definition {#def-sets-function-space title="函数空间、限制与纤维"}
1. 从 $A$ 到 $B$ 的全体映射构成的集合称为函数空间（Function Space），记作

$$
B^A = \left\{f \mid f \colon A \to B\right\}.
$$ {#eq-sets-function-space}

2. 对 $f \colon A \to B$ 及子集 $S \subseteq A$，将其定义域收缩至 $S$ 所得映射称为 $f$ 在 $S$ 上的限制（Restriction），记作 $f|_S \colon S \to B$；反之，若 $\tilde{f} \colon \tilde{A} \to B$ 满足 $A \subseteq \tilde{A}$ 且 $\tilde{f}|_A = f$，称 $\tilde{f}$ 为 $f$ 的延拓（Extension）。

3. 对任意 $y \in B$，单点原像 $f^{-1}\left(\left\{y\right\}\right)$ 称为 $f$ 在 $y$ 处的纤维（Fiber）。
:::

若 $\left\lvert A \right\rvert = m$、$\left\lvert B \right\rvert = n$，则每个输入有 $n$ 种独立选择，故 $\left\lvert B^A \right\rvert = n^m$。特别地，将每个子集 $S \subseteq A$ 映至其示性函数 $\mathbf{1}_{S} \in \left\{0, 1\right\}^A$ 建立了自然双射 $\mathcal{P}\left(A\right) \cong \left\{0, 1\right\}^A$，这不仅对有限集重证了 $\left\lvert \mathcal{P}\left(A\right) \right\rvert = 2^{\left\lvert A \right\rvert}$，也为无限基数幂次奠定了定义基础。此外，按非空纤维划分定义域 $A$ 恰好对应于核等价关系 $x_1 \sim_f x_2 \iff f\left(x_1\right) = f\left(x_2\right)$，由此诱导标准分解 $A \to A / {\sim_f} \to f\left(A\right) \subseteq B$。

## 集合族与集合序列 {#sec-sets-families}

### 指标化集合族、无限笛卡尔积与不交并

将有限个集合的并、交、积运算推广至任意（可能不可数）多个集合，需要引入指标化集合族。

::: definition {#def-sets-indexed-family title="指标化集合族与任意并交"}
设 $I$ 为非空集合（称为指标集）。从 $I$ 到某集合族的映射 $i \mapsto A_i$ 称为指标化集合族（Indexed Family），记作 $\left\{A_i\right\}_{i \in I}$。定义其任意并与任意交分别为

$$
\bigcup_{i \in I} A_i = \left\{x \mid \exists i \in I,\, x \in A_i\right\}, \qquad \bigcap_{i \in I} A_i = \left\{x \mid \forall i \in I,\, x \in A_i\right\}.
$$ {#eq-sets-arbitrary-union-inter}

  在固定全集 $U$ 下，按逻辑空真约定空指标族满足 $\displaystyle \bigcup_{i \in \emptyset} A_i = \emptyset$ 与 $\displaystyle \bigcap_{i \in \emptyset} A_i = U$。
:::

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

需注意，当指标集 $I$ 为无限集且每个 $A_i \neq \emptyset$ 时，保证笛卡尔积 $\displaystyle \prod_{i \in I} A_i$ 非空并非平凡事实，它恰恰等价于选择公理（@ref(def-sets-ac)）。不交并则在集合论范畴中扮演余积（Coproduct）的角色，也是定义基数加法的标准工具。

### 单调集合序列与集合上下极限

当指标集取为正整数集 $\NN^+$ 时，得到集合序列 $\left\{A_n\right\}_{n=1}^\infty$。在测度论与概率论的极限定理（如博雷尔–坎泰利引理与几乎必然收敛）中，集合序列的极限行为扮演关键角色。

::: definition {#def-sets-limsup-liminf title="单调集合序列与集合上下极限"}
1. 若 $A_1 \subseteq A_2 \subseteq \dots$，称 $\left\{A_n\right\}$ 为递增序列，记 $A_n \uparrow A$，其中 $\displaystyle A \coloneqq \bigcup_{n=1}^\infty A_n$；若 $A_1 \supseteq A_2 \supseteq \dots$，称其为递减序列，记 $A_n \downarrow A$，其中 $\displaystyle A \coloneqq \bigcap_{n=1}^\infty A_n$。

2. 对任意集合序列 $\left\{A_n\right\}_{n=1}^\infty$，定义其上极限（Limit Superior）与下极限（Limit Inferior）分别为

$$
\limsup_{n \to \infty} A_n = \bigcap_{n=1}^\infty \bigcup_{k=n}^\infty A_k, \qquad \liminf_{n \to \infty} A_n = \bigcup_{n=1}^\infty \bigcap_{k=n}^\infty A_k.
$$ {#eq-sets-limsup-liminf}

  若 $\displaystyle \liminf_{n \to \infty} A_n = \limsup_{n \to \infty} A_n$，称该共同集合为序列 $\left\{A_n\right\}$ 的极限，记作 $\displaystyle \lim_{n \to \infty} A_n$。
:::

从元素隶属的角度审视@ref(eq-sets-limsup-liminf)：$\displaystyle x \in \limsup_{n \to \infty} A_n$ 当且仅当对任意 $n \geq 1$ 都存在 $k \geq n$ 使 $x \in A_k$，即 $x$ 属于无穷多个 $A_n$（概率论中常记作 $\left\{A_n\text{ i.o.}\right\}$）；而 $\displaystyle x \in \liminf_{n \to \infty} A_n$ 当且仅当存在 $N \geq 1$ 使对一切 $k \geq N$ 均有 $x \in A_k$，即 $x$ 仅不属于有限多个 $A_n$。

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

  (3) 对任意 $x \in U$，$\displaystyle \limsup_{n \to \infty} \mathbf{1}_{A_n}\left(x\right) \in \left\{0, 1\right\}$ 取值 $1$ 当且仅当存在无穷多个 $n$ 使 $\mathbf{1}_{A_n}\left(x\right) = 1$，即 $\displaystyle x \in \limsup A_n$；下极限同理。
:::

::: example {#ex-sets-limsup title="交替集合序列的上下极限"}
设 $A_n = \left\{1, 2\right\}$（$n$ 为奇数）且 $A_n = \left\{2, 3\right\}$（$n$ 为偶数）。元素 $2$ 属于一切 $A_n$，而 $1, 3$ 仅在无穷多个项中交替出现，故 $\displaystyle \limsup A_n = \left\{1, 2, 3\right\}$，$\displaystyle \liminf A_n = \left\{2\right\}$，序列极限不存在。更一般地，示性函数矩阵直观展示了元素“频繁出现”与“最终恒驻”的差异，如@ref(fig-sets-limsup)所示。
:::

![集合序列示性函数矩阵与上下极限结构示意](../assets/figures/sets_limsup_liminf.png) {#fig-sets-limsup caption="集合序列示性函数矩阵与上下极限结构示意"}

### 覆盖与有限交性质

::: definition {#def-sets-cover-fip title="覆盖、有限子覆盖与有限交性质"}
1. 若 $\displaystyle A \subseteq \bigcup_{i \in I} U_i$，称集合族 $\left\{U_i\right\}_{i \in I}$ 是 $A$ 的一个覆盖（Cover）；若存在有限子指标集 $J \subseteq I$ 仍满足 $\displaystyle A \subseteq \bigcup_{j \in J} U_j$，则称 $\left\{U_j\right\}_{j \in J}$ 为其有限子覆盖（Finite Subcover）。
2. 若集合族 $\mathcal{C}$ 的任意非空有限子族的交集均非空，称 $\mathcal{C}$ 具有有限交性质（Finite Intersection Property, FIP）。
:::

::: remark
一般情形下，有限交性质并不保证整个无限族的交集非空；例如实轴上的闭区间族 $\left\{\left[n, +\infty\right)\right\}_{n=1}^\infty$ 满足有限交性质，但其总交集为 $\emptyset$。通过德摩根定律将闭集族取补化为开集族，即可看出：“任意具有限交性质的闭集族均有非空交集”恰与“任意开覆盖均有有限子覆盖”（即拓扑紧致性）完全等价。
:::
