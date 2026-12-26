---
id: ch-lang-propositions
title: 命题逻辑与逻辑推理
---

# 命题逻辑与逻辑推理

桌上有四张卡片，每张卡片一面写字母，另一面写整数。你看见的是 **A、B、4、7**。有人声称「字母面是 A 的卡片，数字面一定是偶数」。至少要翻哪几张，才能确定这句话是否成立？

先记下你的选择。答案取决于什么情况能推翻一个「如果……那么……」的判断。

## 命题与真值 {#sec-sets-logic}

::: definition {#def-sets-prop-pred title="命题与谓词"}
在讨论范围与词义已确定的前提下，具有确定真值的陈述称为**命题**。用 $P,Q$ 等字母表示命题，用 $1$ 表示真，$0$ 表示假。

含有待指定对象的条件称为**谓词**。例如在整数中，$P\left(n\right)$ 表示「$n$ 是偶数」。给 $n$ 指定一个值，就得到一个命题。
:::

::: example {#ex-lang-statements title="错误的陈述也是命题"}
「$9$ 是偶数」是假命题。「$n$ 是偶数」还要知道 $n$ 指谁。「请给出一个偶数」是请求，无法给它标上真或假。
:::

### 怎样组合两个判断

$\neg P$ 读作「非 $P$」，它把真变为假、假变为真。合取 $P\land Q$ 要求两者都真，析取 $P\lor Q$ 要求至少一个为真。若要求恰好一个为真，用异或 $P\oplus Q$。

::: example {#ex-lang-inclusive-or title="能被二或三整除"}
对 $6$ 而言，「能被 $2$ 整除」和「能被 $3$ 整除」同时成立。若筛选条件是析取，就保留 $6$。换成异或，就剔除 $6$。
:::

::: table {#tab-sets-truth-table caption="基本命题联结词真值表"}
| $P$ | $Q$ | $P \land Q$ | $P \lor Q$ | $P \oplus Q$ | $P \Rightarrow Q$ | $P \Leftrightarrow Q$ |
| --- | --- | --- | --- | --- | --- | --- |
| $1$ | $1$ | $1$ | $1$ | $0$ | $1$ | $1$ |
| $1$ | $0$ | $0$ | $1$ | $1$ | $0$ | $0$ |
| $0$ | $1$ | $0$ | $1$ | $1$ | $1$ | $0$ |
| $0$ | $0$ | $0$ | $0$ | $0$ | $1$ | $1$ |
:::

读 @ref(tab-sets-truth-table) 时，先固定一行，再横向比较各列。第一行区分了「或」和「异或」。第二行是蕴含 $P\Rightarrow Q$ 唯一为假的情形。最后一列的双向等价 $P\Leftrightarrow Q$ 在两者真值相同时为真。

## 蕴含何时失败 {#sec-lang-implication}

要推翻 $P\Rightarrow Q$，需要一个满足前提却违反结论的对象。因此

$$
\begin{aligned}
\neg\left(P\Rightarrow Q\right)&\equiv P\land\neg Q,\\
\left(P\Rightarrow Q\right)&\equiv\neg P\lor Q.
\end{aligned}
$$ {numbered=false}

这里 $\equiv$ 表示两侧在所有真值组合下都相同。若前提为假，便没有出现违反规则的情形，蕴含为真。这叫作**空真**。它并不给出结论本身的真值。

::: example {#ex-lang-cards title="为什么要翻 A 和 7？"}
令 $P$ 表示「字母面是 A」，$Q$ 表示「数字面是偶数」。逐张检查能否藏着 $P\land\neg Q$。

| 可见面 | 可能违反规则的背面 | 是否要翻 |
| --- | --- | --- |
| A | 任意奇数 | 要 |
| B | 字母已经不是 A | 不必 |
| 4 | 数字已经是偶数 | 不必 |
| 7 | 字母 A | 要 |

翻 A 检查结论，翻 7 检查是否遇到不该出现的前提。即使 4 的背面是 B，也没有违反原规则。
:::

### 充分条件与必要条件

当 $P\Rightarrow Q$ 成立时，知道 $P$ 就足以推出 $Q$，所以 $P$ 是 $Q$ 的**充分条件**。没有 $Q$ 就不可能有 $P$，所以 $Q$ 是 $P$ 的**必要条件**。若两个方向都成立，就称二者互为充要条件。

::: example {#ex-lang-only-if title="只有与只要指向哪一边？"}
「只要一个整数能被 $4$ 整除，它就是偶数」和「一个整数只有是偶数，才可能被 $4$ 整除」表达同一个方向。

$$
4\mid n\ \Rightarrow\ 2\mid n.
$$ {numbered=false}

符号 $d\mid n$ 表示存在整数 $k$ 使 $n=dk$。若 $n=4k$，则 $n=2\left(2k\right)$。反过来取 $n=6$，它是偶数，却不能被 $4$ 整除。
:::

## 原命题、逆命题与逆否命题 {#sec-lang-converse}

把上一例中的 $P$ 取为「能被 $4$ 整除」，$Q$ 取为「是偶数」。下表的判断均针对全体整数。

| 名称 | 形式 | 结论 |
| --- | --- | --- |
| 原命题 | $P\Rightarrow Q$ | 真 |
| 逆命题 | $Q\Rightarrow P$ | 假，反例为 $6$ |
| 否命题 | $\neg P\Rightarrow\neg Q$ | 假，反例也可取 $6$ |
| 逆否命题 | $\neg Q\Rightarrow\neg P$ | 真 |

::: proposition {#prop-lang-contrapositive title="原命题与逆否命题等价"}
$\left(P\Rightarrow Q\right)\equiv\left(\neg Q\Rightarrow\neg P\right)$。
:::

::: proof
原命题为假恰好要求 $P$ 真且 $Q$ 假。逆否命题为假恰好要求 $\neg Q$ 真且 $\neg P$ 假。这两个条件选中真值表中的同一行，所以两式在每一行的真值都相同。
:::

::: example {#ex-lang-invalid-inference title="知道结果，能推出原因吗？"}
已知「若 $4\mid n$，则 $2\mid n$」。若再知道 $4\mid n$，就能推出 $2\mid n$，这是肯定前件。若知道 $2\nmid n$，由逆否命题可推出 $4\nmid n$，这是否定后件。

若只知道 $2\mid n$，则 $n=6$ 和 $n=8$ 都有可能。两者中只有一个能被 $4$ 整除，因此肯定后件无法判定前件。
:::

注意区分**否命题**与**命题的否定**。前者仍是一个蕴含式。后者直接描述原命题失败的情形，即 $P\land\neg Q$。

## 将逻辑运算翻译成集合运算 {#sec-lang-logic-sets}

给定全集 $U$，把满足 $P\left(x\right)$ 的元素收集成 $A$，把满足 $Q\left(x\right)$ 的元素收集成 $B$。固定一个 $x\in U$，就能把集合运算逐项翻译成逻辑判断。

| 集合 | 元素需要满足的条件 |
| --- | --- |
| 交集 $A\cap B$ | $P\left(x\right)\land Q\left(x\right)$ |
| 并集 $A\cup B$ | $P\left(x\right)\lor Q\left(x\right)$ |
| 补集 $A^c$ | $\neg P\left(x\right)$ |
| 对称差 $A\triangle B$ | $P\left(x\right)\oplus Q\left(x\right)$ |

$A\subseteq B$ 要求每个 $x\in U$ 都满足 $P\left(x\right)\Rightarrow Q\left(x\right)$。若两个方向对每个 $x$ 都成立，就有 $A=B$。

**德摩根律**描述如何否定组合条件。要否定「两者都真」，只需指出至少一个为假。要否定「至少一个为真」，则两者必须都为假。

$$
\begin{aligned}
\neg\left(P\land Q\right)&\equiv\neg P\lor\neg Q,\\
\neg\left(P\lor Q\right)&\equiv\neg P\land\neg Q.
\end{aligned}
$$ {numbered=false}

**分配律**把公共条件分到两个分支。若 $P$ 假，$P\land\left(Q\lor R\right)$ 和 $\left(P\land Q\right)\lor\left(P\land R\right)$ 都假。若 $P$ 真，两边都化为 $Q\lor R$。用这一点可以证明一个集合恒等式。

::: example {#ex-sets-distributive-proof title="利用逻辑等价证明集合分配律"}
验证分配律 $A \cap \left(B \cup C\right) = \left(A \cap B\right) \cup \left(A \cap C\right)$。对任意元素 $x$，由逻辑合取对析取的分配律可得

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

**自测。** 把卡片规则改成「字母是 A 当且仅当数字是偶数」。现在还可以跳过 B 和 4 吗？分别说出这两张卡片背面出现什么会违反新规则。
