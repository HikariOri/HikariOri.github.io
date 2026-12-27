---
id: ch-lang-propositions
title: 命题逻辑与逻辑推理
---

# 命题逻辑与逻辑推理

设 $n$ 为整数。由 $4\mid n$ 能否推出 $2\mid n$？反向推理是否成立？本章用整除关系说明命题的真值、蕴含与有效推理。记号 $d\mid n$ 表示存在整数 $k$ 使 $n=dk$。

## 命题与真值 {#sec-sets-logic}

::: definition {#def-sets-prop-pred title="命题与谓词"}
在讨论范围与词义已确定的前提下，具有确定真值（truth value）的陈述称为**命题（proposition）**。用 $P,Q$ 等字母表示命题，用 $1$ 表示真，$0$ 表示假。

含有待指定对象的条件称为**谓词（predicate）**。例如在整数中，$P\left(n\right)$ 表示「$n$ 是偶数」。给 $n$ 指定一个值，就得到一个命题。
:::

::: example {#ex-lang-statements title="命题、含自由变量的公式与祈使句"}
「$9$ 是偶数」是假命题。「$n$ 是偶数」含有自由变量 $n$，其真值取决于赋值。「请给出一个偶数」是祈使句，没有真值。
:::

### 基本逻辑联结词

逻辑联结词（logical connective）用于构造复合命题。下表中，否定作用于一个命题，其余五种联结词各作用于两个命题。

| 联结词 | 公式 | 读法 | 公式为真的充要条件 |
| --- | --- | --- | --- |
| 否定（negation） | $\neg P$ | 非 $P$ | $P$ 为假 |
| 合取（conjunction） | $P\land Q$ | $P$ 且 $Q$ | 两者均真 |
| 析取（disjunction） | $P\lor Q$ | $P$ 或 $Q$ | 至少一者为真 |
| 异或（exclusive disjunction） | $P\oplus Q$ | $P$ 与 $Q$ 恰有一个为真 | 两者真值不同 |
| 蕴含（implication） | $P\to Q$ | 若 $P$，则 $Q$ | $P$ 为假或 $Q$ 为真 |
| 双条件（biconditional） | $P\leftrightarrow Q$ | $P$ 当且仅当 $Q$ | 两者真值相同 |

在 $P\to Q$ 中，$P$ 称为前件（antecedent），$Q$ 称为后件（consequent）。蕴含式只有在前件为真且后件为假时才为假。

::: example {#ex-lang-inclusive-or title="析取与异或的区别"}
令 $P$ 表示 $4\mid 8$，$Q$ 表示 $2\mid 8$。由于 $P,Q$ 均为真，$P\lor Q$ 为真，$P\oplus Q$ 为假。
:::

::: table {#tab-sets-truth-table caption="基本命题联结词真值表"}
| $P$ | $Q$ | $\neg P$ | $P\land Q$ | $P\lor Q$ | $P\oplus Q$ | $P\to Q$ | $P\leftrightarrow Q$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 | 0 | 1 | 1 |
:::

## 蕴含与逻辑等价 {#sec-lang-implication}

用联结词构造的公式属于对象语言（object language）。描述公式性质及其相互关系的语言称为元语言（metalanguage）。例如 $P\to Q$ 是一个公式，而 $P\Rightarrow Q$ 在本书的数学证明中表示由 $P$ 可推出 $Q$。

两个公式在所有赋值下的真值均相同，称它们逻辑等价（logical equivalence），记为 $\equiv$。按 @ref(tab-sets-truth-table) 的行序分别计算下列各式的两侧，所得真值列依次为 $0010$、$1101$、$1001$，故

$$
\begin{aligned}
\neg\left(P\to Q\right)&\equiv P\land\neg Q,\\
\left(P\to Q\right)&\equiv\neg P\lor Q,\\
\left(P\leftrightarrow Q\right)&\equiv\left(P\to Q\right)\land\left(Q\to P\right).
\end{aligned}
$$ {numbered=false}

当前件为假时，无论后件的真值如何，蕴含均为真，称为空真（vacuous truth）。例如 $4\mid 3$ 与 $2\mid 3$ 均为假，但 $\left(4\mid 3\right)\to\left(2\mid 3\right)$ 为真。

::: example {#ex-lang-cards title="蕴含的反例与卡片检验"}
四张卡片各有一面写字母，另一面写整数，可见面依次是 A、B、4、7。检验规则「若字母为 A，则整数为偶数」。令 $P$ 表示「字母为 A」，$Q$ 表示「整数为偶数」。只需检查可能满足 $P\land\neg Q$ 的卡片。

| 可见面 | 使规则失效的背面 | 是否要翻 |
| --- | --- | --- |
| A | 任意奇数 | 要 |
| B | 不可能，前件为假 | 不必 |
| 4 | 不可能，后件为真 | 不必 |
| 7 | 字母 A | 要 |

因此必须且只需翻 A 和 7。翻 A 检验后件是否为真，翻 7 检验前件是否为假。
:::

### 充分条件与必要条件

若 $P\Rightarrow Q$，则称 $P$ 为 $Q$ 的**充分条件（sufficient condition）**，$Q$ 为 $P$ 的**必要条件（necessary condition）**。若 $P\Leftrightarrow Q$，则称二者互为**充要条件（necessary and sufficient condition）**。

对含变量的条件，上述推理须对论域中的每个取值成立。例如 $4\mid 8$ 与 $2\mid 8$ 同真，仅凭这一例不能证明两种整除条件等价。

::: example {#ex-lang-only-if title="整除关系中的充分条件与必要条件"}
「只要一个整数能被 $4$ 整除，它就是偶数」和「一个整数只有是偶数，才可能被 $4$ 整除」表达同一个方向。

$$
4\mid n\ \Rightarrow\ 2\mid n.
$$ {numbered=false}

若 $n=4k$，则 $n=2\left(2k\right)$。反过来取 $n=6$，它是偶数，却不能被 $4$ 整除。
:::

## 原命题、逆命题、否命题与逆否命题 {#sec-lang-converse}

把上一例中的 $P$ 取为「能被 $4$ 整除」，$Q$ 取为「是偶数」。下表的判断均针对全体整数。

| 名称 | 形式 | 结论 |
| --- | --- | --- |
| 原命题 | $P\to Q$ | 真 |
| 逆命题（converse） | $Q\to P$ | 假，反例为 $6$ |
| 否命题 | $\neg P\to\neg Q$ | 假，反例也可取 $6$ |
| 逆否命题（contrapositive） | $\neg Q\to\neg P$ | 真 |

::: proposition {#prop-lang-contrapositive title="原命题与逆否命题等价"}
$\left(P\to Q\right)\equiv\left(\neg Q\to\neg P\right)$。
:::

::: proof
原命题为假恰好要求 $P$ 真且 $Q$ 假。逆否命题为假恰好要求 $\neg Q$ 真且 $\neg P$ 假。这两个条件选中真值表中的同一行，所以两式在每一行的真值都相同。
:::

::: example {#ex-lang-invalid-inference title="肯定前件、否定后件与肯定后件谬误"}
已知「若 $4\mid n$，则 $2\mid n$」。若再知道 $4\mid n$，就能推出 $2\mid n$，这是肯定前件（modus ponens）。若知道 $2\nmid n$，由逆否命题可推出 $4\nmid n$，这是否定后件（modus tollens）。

若只知道 $2\mid n$，则 $n=6$ 和 $n=8$ 都有可能。两者中只有一个能被 $4$ 整除，因此肯定后件无法判定前件。
:::

注意区分**否命题（inverse）**与**命题的否定（negation）**。前者仍是一个蕴含式。后者直接描述原命题失败的情形，即 $P\land\neg Q$。

## 逻辑运算与集合运算的对应关系 {#sec-lang-logic-sets}

给定全集（universal set）$U$，记满足谓词 $P\left(x\right)$、$Q\left(x\right)$ 的元素分别组成集合

$$
\begin{aligned}
A&=\left\{x\in U\mid P\left(x\right)\right\},\\
B&=\left\{x\in U\mid Q\left(x\right)\right\}.
\end{aligned}
$$ {numbered=false}

对任意 $x\in U$，下表右列给出 $x$ 属于相应集合的充要条件。补集均相对于 $U$。

| 集合 | 元素需要满足的条件 |
| --- | --- |
| 交集 $A\cap B$ | $P\left(x\right)\land Q\left(x\right)$ |
| 并集 $A\cup B$ | $P\left(x\right)\lor Q\left(x\right)$ |
| 补集 $A^c$ | $\neg P\left(x\right)$ |
| 对称差 $A\triangle B$ | $P\left(x\right)\oplus Q\left(x\right)$ |

集合由其元素唯一确定，即两个集合相等当且仅当它们含有完全相同的元素。这称为外延原则（principle of extensionality），见 @ref(sec-sets-elementary)。因此

$$
\begin{aligned}
A\subseteq B&\Leftrightarrow \forall x\in U,\ \left(P\left(x\right)\to Q\left(x\right)\right),\\
A=B&\Leftrightarrow \forall x\in U,\ \left(P\left(x\right)\leftrightarrow Q\left(x\right)\right).
\end{aligned}
$$ {numbered=false}

### 命题逻辑的德摩根律与分配律

::: proposition {#prop-lang-demorgan title="命题逻辑的德摩根律（De Morgan’s laws）"}
$$
\begin{aligned}
\neg\left(P\land Q\right)&\equiv\neg P\lor\neg Q,\\
\neg\left(P\lor Q\right)&\equiv\neg P\land\neg Q.
\end{aligned}
$$ {numbered=false}
:::

::: proof
| $P$ | $Q$ | $\neg\left(P\land Q\right)$ | $\neg P\lor\neg Q$ | $\neg\left(P\lor Q\right)$ | $\neg P\land\neg Q$ |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 | 0 |

第 3、4 列逐行相同，第 5、6 列也逐行相同，故两式均成立。
:::

**合取对析取的分配律（distributive law）** 可按 $P$ 的真值分类证明。若 $P$ 假，$P\land\left(Q\lor R\right)$ 和 $\left(P\land Q\right)\lor\left(P\land R\right)$ 都假。若 $P$ 真，两边都化为 $Q\lor R$。用这一点可以证明一个集合恒等式。

::: example {#ex-sets-distributive-proof title="利用逻辑等价证明集合分配律"}
设 $A,B,C$ 均为 $U$ 的子集。验证分配律 $A \cap \left(B \cup C\right) = \left(A \cap B\right) \cup \left(A \cap C\right)$。对任意元素 $x$，由逻辑合取对析取的分配律可得

$$
\begin{aligned}
x \in A \cap \left(B \cup C\right)
    &\iff x \in A \land \left(x \in B \lor x \in C\right) \\
    &\iff \left(x \in A \land x \in B\right) \lor \left(x \in A \land x \in C\right) \\
    &\iff x \in \left(A \cap B\right) \cup \left(A \cap C\right).
\end{aligned}
$$ {numbered=false}

故左右两集合包含完全相同的元素，由外延原则得证。
:::

::: exercise {#ex-lang-divisibility-iff title="整除条件的等价性"}
判断双条件 $\left(6\mid n\right)\leftrightarrow\left(2\mid n\right)$ 是否对所有整数 $n$ 成立，并说明理由。
:::

::: solution {fold="closed"}
若 $6\mid n$，则存在整数 $k$ 使 $n=6k=2\left(3k\right)$，故 $2\mid n$。

反之，取 $n=2$，有 $2\mid n$ 但 $6\nmid n$。因此反向蕴含不恒真，两个条件不等价。
:::
