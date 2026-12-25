---
id: ch-dm-boolean-computation
title: "布尔代数、形式语言与计算模型"
---

# 布尔代数、形式语言与计算模型

离散数学的终极应用之一是数字电路设计与现代可计算性理论[@rosen-dm; @sipser-toc]。本章先建立布尔代数、主析取范式、功能完备集与卡诺图电路化简，继而沿乔姆斯基谱系展开形式文法、确定与非确定有限自动机（DFA / NFA）、克莱尼定理与泵引理，最后以图灵机、停机问题不可判定性及计算复杂性类收束全卷。

## 布尔代数、功能完备性与逻辑电路化简 {#sec-dm-boolean}

### 布尔函数与主析取范式

在二元集合 $B = \left\{0, 1\right\}$ 上定义布尔和（$+$，即 $\lor$）、布尔积（$\cdot$，即 $\land$）与补运算（$\overline{x}$，即 $\neg x$），满足交换律、结合律、分配律、同一律、互补律与德摩根定律（其一般抽象结构即有界有补分配格，参见@ref(math-foundations::sec-sets-set-rings)）。从 $B^n$ 到 $B$ 的映射 $F \colon B^n \to B$ 称为 $n$ 元布尔函数；由于 $B^n$ 共有 $2^n$ 个输入组合，不同的 $n$ 元布尔函数总数高达 $2^{2^n}$ 个。

::: proposition {#prop-dm-sop-complete title="布尔函数的积之和展开（主析取范式）与功能完备集"}
1. **极小项展开（Sum-of-Products Expansion）**：包含全部 $n$ 个变元（各自取 $x_i$ 或 $\overline{x_i}$）的布尔乘积称为极小项（Minterm）。任意 $n$ 元布尔函数 $F$ 均可唯一表示为所有使 $F = 1$ 的输入对应的极小项之布尔和（主析取范式），等价于逻辑命题的主析取范式。
2. **功能完备性（Functional Completeness）**：若一个运算符集合足以表示全部布尔函数，称其为功能完备集。由主析取范式可知 $\left\{+, \cdot, \overline{\phantom{x}}\right\}$ 功能完备；再由德摩根定律，$\left\{+, \overline{\phantom{x}}\right\}$ 与 $\left\{\cdot, \overline{\phantom{x}}\right\}$ 各自功能完备；进一步，单个**与非门（NAND，$\uparrow$）**或单个**或非门（NOR，$\downarrow$）**自身即构成功能完备集（因为 $\overline{x} = x \uparrow x$ 且 $x \cdot y = \left(x \uparrow y\right) \uparrow \left(x \uparrow y\right)$），这正是现代 CMOS 数字芯片能仅靠单一基础门电路搭建任意处理器的代数依据。
:::

### 逻辑门与电路最小化

直接按主析取范式构造组合逻辑电路往往耗费过多门电路与延迟。**卡诺图（Karnaugh Map, K-map）**利用格雷码（Gray Code）排列使物理相邻的单元格恰仅相差一位变元，通过用尽可能大的 $2^k$ 格矩形（含环绕边界）覆盖所有 $1$ 格，直观消去冗余文字得到最简积之和表达式（适用于 $2$–$4$ 变量）；对更多变量的自动化电路综合，则采用 **Quine–McCluskey 算法**先系统合并全部素蕴含项（Prime Implicants），再求解最小集合覆盖。

## 形式文法与乔姆斯基谱系 {#sec-dm-grammars}

设有限符号集 $V$ 称为词汇表，由终结符集 $T \subseteq V$ 与非终结符集 $N = V \setminus T$ 组成；$T^*$ 表示由 $T$ 中符号拼接而成的全体有限字符串（含空串 $\lambda$）。短语结构文法（Phrase-Structure Grammar）定义为四元组 $G = \left(V, T, S, P\right)$，其中 $S \in N$ 为起始符，$P$ 为有限产生式规则集 $w_0 \to w_1$。由 $S$ 经有限步推导能生成的所有终结符串构成的集合称为文法 $G$ 生成的形式语言 $L\left(G\right)$[@rosen-dm]。

按产生式规则 $w_0 \to w_1$ 所受语法限制的强弱，语言学家乔姆斯基（Noam Chomsky）将形式语言划分为著名的四层严格包含谱系（$\text{Type 3} \subsetneq \text{Type 2} \subsetneq \text{Type 1} \subsetneq \text{Type 0}$），汇总于@ref(tab-dm-chomsky)。

::: table {#tab-dm-chomsky caption="形式语言的乔姆斯基谱系（Chomsky Hierarchy）与等价计算模型"}
| **层级** | **文法与语言类型** | **产生式限制条件** | **等价识别自动机** |
| --- | --- | --- | --- |
| 0 型 | 无限制文法 / 递归可枚举语言 | 无限制（左端非空） | 图灵机（Turing Machine） |
| 1 型 | 上下文有关文法（CSG） | $\left\lvert w_0 \right\rvert \leq \left\lvert w_1 \right\rvert$（或 $\alpha A \beta \to \alpha \gamma \beta$） | 线性有界自动机（LBA） |
| 2 型 | 上下文无关文法（CFG） | 左端必为单个非终结符 $A \to w$ | 下推自动机（PDA） |
| 3 型 | 正则文法（Regular Grammar） | 仅形如 $A \to aB$、$A \to a$ 或 $A \to \lambda$ | 有限状态自动机（DFA / NFA） |
:::

## 有限状态自动机、克莱尼定理与泵引理 {#sec-dm-automata}

### DFA、NFA 与子集构造等价性

确定有限状态自动机（Deterministic Finite-State Automaton, DFA）是一个五元组 $M = \left(S, I, f, s_0, F\right)$，包含有限状态集 $S$、输入字母表 $I$、状态转移函数 $f \colon S \times I \to S$、初始状态 $s_0 \in S$ 与接受（终止）状态集 $F \subseteq S$。若允许同一状态下读入同一符号转移至状态集合（$f \colon S \times I \to \mathcal{P}\left(S\right)$），则称为非确定有限状态自动机（NFA）。

虽然 NFA 在构造模式匹配器时远比 DFA 灵活简洁，但二者在语言识别能力上**严格等价**：通过**子集构造法（Subset Construction / 幂集构造）**，将 NFA 的状态子集作为 DFA 的单个状态（至多 $2^{\left\lvert S \right\rvert}$ 个状态），即可把任意 NFA 转化为识别完全相同语言的等价 DFA[@rosen-dm]。

### 克莱尼定理与正则语言泵引理

正则表达式通过空串、单字符及有限次并（$\cup$）、连接（$\cdot$）与克莱尼星号闭包（$*$）定义正则集（Regular Set）。正则集与有限自动机由下述奠基定理完全打通：

::: theorem {#thm-dm-kleene title="克莱尼定理（Kleene's Theorem）"}
一个形式语言（字符串集合）是正则集（可由正则表达式或 3 型正则文法生成），当且仅当它能被某台有限状态自动机（DFA 或 NFA）识别。
:::

有限状态自动机的核心局限在于**仅拥有有限个状态（固定大小内存）**，无法执行任意深度的配对计数。这一定性限制由泵引理定量刻画。

::: theorem {#thm-dm-pumping title="正则语言的泵引理（Pumping Lemma）"}
若语言 $L$ 是正则语言，则存在正整数泵长度 $p \geq 1$（可取识别 $L$ 的 DFA 状态数），使得对任意长度 $\left\lvert w \right\rvert \geq p$ 的字符串 $w \in L$，均可拆分为三段 $w = x y z$ 并同时满足：

1. $\left\lvert x y \right\rvert \leq p$；
2. $\left\lvert y \right\rvert \geq 1$（非空循环段）；
3. 对一切非负整数 $k \geq 0$，反复「泵入」中间段所得串均属于该语言：$x y^k z \in L$。
:::

::: example {#exa-dm-nonregular title="利用泵引理证明 $L = \\left\\{0^n 1^n \\mid n \\geq 0\\right\\}$ 非正则"}
反证法：假设 $L$ 是正则语言，记其泵长度为 $p$。取串 $w = 0^p 1^p \in L$，显然 $\left\lvert w \right\rvert = 2p \geq p$。由@ref(thm-dm-pumping) 的条件（1）与（2），拆分为 $w = x y z$ 时 $x y$ 必全部落在前 $p$ 个字符内，故 $y = 0^m$（$m \geq 1$）。令 $k = 2$，泵入后得 $x y^2 z = 0^{p+m} 1^p$；因 $m \geq 1$，$0$ 的个数严格多于 $1$ 的个数，故 $x y^2 z \notin L$，矛盾。由此证得 $L = \left\{0^n 1^n\right\}$ 不是正则语言（须借助带栈内存的 2 型上下文无关文法 $S \to 0S1 \mid \lambda$ 与下推自动机识别）。
:::

## 图灵机、停机问题与计算复杂性 {#sec-dm-turing}

为了严格刻画「什么是算法可计算的」，艾伦·图灵（Alan Turing）在 1936 年提出了最简洁而通用的抽象计算模型——**图灵机（Turing Machine）**[@rosen-dm; @sipser-toc]：它由有限状态控制器、一条两端无限长的离散纸带（初始放输入串，其余为空白符 $B$）及可读写并左右移动的读写头组成，形式定义为 $T = \left(S, I, f, s_0\right)$，转移规则表为五元组 $\left(s, x, s', x', d\right)$（在状态 $s$ 读到符号 $x$ 时，切换至 $s'$、写入 $x'$ 并沿方向 $d \in \left\{\mathrm{L}, \mathrm{R}\right\}$ 移动一格）。

尽管多带图灵机、非确定图灵机与带随机存储器的现代计算机在架构上远比单带图灵机复杂，但它们均与单带确定图灵机计算能力等价，且存在能模拟一切其他图灵机的**通用图灵机（Universal Turing Machine）**。**丘奇–图灵论题（Church–Turing Thesis）**断言：一切直观意义下能被有效算法计算的函数，皆可由图灵机计算（与 $\lambda$-演算、递归函数等价）。

然而，即便拥有无限纸带，图灵机依然存在绝对无法逾越的逻辑极限。

::: theorem {#thm-dm-halting title="停机问题的不可判定性（Undecidability of the Halting Problem）"}
不存在任何图灵机 $H$，能对任意给定的图灵机编码 $\left\langle M \right\rangle$ 与输入串 $x$，都在有限步内停机并正确判定「$M$ 在输入 $x$ 上是否最终停机」。
:::

::: proof
用康托尔对角线反证法（与 @ref(math-foundations::sec-sets-infinite, text="康托尔对角线法") 同源）。假设存在这样的判定图灵机 $H\left(\left\langle M \right\rangle, x\right)$：当 $M$ 在输入 $x$ 上停机时输出 $1$，永不停机时输出 $0$。基于 $H$ 构造新图灵机 $D$，它以任意机器编码 $\left\langle M \right\rangle$ 为输入，调用 $H\left(\left\langle M \right\rangle, \left\langle M \right\rangle\right)$：

1. 若 $H$ 返回 $1$（断言 $M$ 在自身编码上停机），则 $D$ 故意进入死循环永不停机；
2. 若 $H$ 返回 $0$（断言 $M$ 在自身编码上不停机），则 $D$ 立即停机。

现在将 $D$ 自身的编码 $\left\langle D \right\rangle$ 作为输入喂给 $D$：若 $D\left(\left\langle D \right\rangle\right)$ 停机，则 $H\left(\left\langle D \right\rangle, \left\langle D \right\rangle\right) = 1$，按构造 $D\left(\left\langle D \right\rangle\right)$ 必进入死循环；反之若 $D\left(\left\langle D \right\rangle\right)$ 不停机，则 $H$ 返回 $0$，按构造 $D\left(\left\langle D \right\rangle\right)$ 必立即停机。两种情况皆导致矛盾，故停机判定机 $H$ 不可能存在。
:::

在可判定问题内部，依据所需时间随输入规模 $n$ 的增长阶，计算复杂性理论进一步划分为核心复杂度类：**P**（确定图灵机在多项式时间内可解的判定问题，如最短路径、最小生成树、素性检验）、**NP**（给定证书后可在多项式时间内验证解正确性的判定问题，等价于非确定图灵机多项式时间可解，如 SAT、哈密顿回路与图 $k$-染色），以及 **NP-完全（NP-Complete）**（NP 中最难的问题类，任意 NP 问题皆可多项式时间归约至此，若其中任一问题存在多项式算法则 $\mathrm{P} = \mathrm{NP}$）。「$\mathrm{P} \stackrel{?}{=} \mathrm{NP}$」至今仍是当代数学与理论计算机科学最具挑战性的核心未解难题之一。
