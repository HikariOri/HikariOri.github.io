---
id: ch-logic-syntax
title: 形式语言与命题演算
---

# 形式语言与命题演算

已知「如果传感器触发，指示灯就亮」以及「传感器触发了」，能推出「指示灯亮」吗？若把第二条改成「指示灯亮了」，又能否反推出传感器触发？

第一篇用日常语言辨认推理方向。现在要把判断过程写成一套有限的规则，让别人可以检查公式的每个符号和证明的每一步。先记 $P$ 为「传感器触发」，$Q$ 为「指示灯亮」。

## 合式公式的递归定义 {#sec-logic-syntax}

字母表规定可以使用的符号。字符串是这些符号排成的有限序列。形式语言选出其中符合要求的一部分。命题语言里有命题字母 $P,Q,R,\dots$，联结词 $\neg,\land,\lor,\to$ 和括号。

::: definition {#def-logic-formula title="合式公式的生成规则"}
1. 每个命题字母都是公式。
2. 若 $A$ 是公式，则 $\neg A$ 是公式。
3. 若 $A,B$ 是公式，则 $\left(A\land B\right)$、$\left(A\lor B\right)$、$\left(A\to B\right)$ 都是公式。
4. 只有有限次使用上述规则得到的字符串才是公式。
:::

$P,Q$ 是这里讨论的语言中的符号。$A,B$ 是我们在说明规则时用来代指任意公式的字母。前者属于**对象语言**（object language），后者是**元语言**（metalanguage）中的记号。为便于阅读，正文可以省去最外层括号，也可以添加只起分组作用的括号。检验一个字符串能否由规则生成时，仍以严格的生成规则为准。例如 $\neg P$ 是按规则生成的公式，正文中的 $(\neg P)$ 只是它的排版形式。

本章把 $A\leftrightarrow B$ 作为 $(A\to B)\land(B\to A)$ 的缩写。对公式作结构归纳或统计联结词时，要先展开缩写。

::: example {#ex-logic-parse title="从最小的部分逐步拼出一条推理"}
先用 $P,Q$ 组成 $P\to Q$，再将它与 $P$ 合取，最后把 $Q$ 接到蕴含号右边，得到

$$
F=\left(\left(P\to Q\right)\land P\right)\to Q.
$$ {#eq-logic-sensor}

而 $\left(P\land\right)$ 缺少右侧公式，无法由第三条生成。它在语法检查时就会失败，谈不上真假。
:::

### 语法树与公式结构

每用一次生成规则，就把原有的树接到新根节点下。原子公式是叶子，否定有一个子节点，二元联结词各有两个子节点。根节点表示最后使用的规则。

![公式的语法树。根为蕴含，左支是合取，右支是 Q。合取的左支为 P 蕴含 Q，右支为 P。](../assets/figures/logic-syntax-tree.svg) {#fig-logic-syntax caption="从根向下读出结构，从叶向上计算真值。重复的 P 和 Q 各占两个叶子位置。"}

::: example {#ex-logic-brackets title="括号与公式的句法结构"}
比较 $\neg\left(P\land Q\right)$ 与 $\left(\neg P\right)\land Q$。前者的根是否定，后者的根是合取。取 $P$ 真、$Q$ 假，前者为真，后者为假。移动括号改变了否定的作用范围。
:::

## 结构归纳 {#sec-logic-structural}

自然数归纳检查起点和后继。公式可以由多种规则生成，证明关于全部公式的性质时，必须对每种生成规则分别检查。这样的方法称为**结构归纳**（structural induction）。

::: proposition {#prop-logic-leaves title="语法树的叶子计数"}
设 $L\left(A\right)$ 是公式 $A$ 中命题字母出现的总次数，$B\left(A\right)$ 是二元联结词的总次数。则

$$
L\left(A\right)=B\left(A\right)+1.
$$ {numbered=false}
:::

::: proof
**原子**　单个字母有一个叶子，没有二元联结词。

**否定**　在已有公式上添加否定，既没有新增叶子，也没有新增二元联结词，等式保持。

**二元组合**　设左右两棵子树各有 $b_1,b_2$ 个二元联结词。按归纳假设，它们各有 $b_1+1,b_2+1$ 个叶子。合并后共有 $b_1+b_2+2$ 个叶子，二元联结词共 $b_1+b_2+1$ 个，其中包括新根。两者仍相差一。

生成公式的所有方式都已覆盖，故结论对每个公式成立。
:::

::: example {#ex-logic-tree-count title="快速排除错误字符串"}
@ref(fig-logic-syntax) 中有两个蕴含号和一个合取号，故应有四个叶子。虽然只使用了两种字母，出现次数却是四次。

反过来，字符串 $P\,Q\,\land$ 也满足这个计数条件，却不能按本章的中缀规则生成。因此计数可以排除一部分错误，不能替代语法分析。
:::

## 赋值、可满足性与有效性 {#sec-logic-valuation}

::: definition {#def-logic-valuation title="赋值及其延拓"}
赋值 $v$ 给每个命题字母指定 $0$ 或 $1$。给定叶子上的值，按 @ref(tab-sets-truth-table) 自下而上计算。否定翻转真值，合取要求两边都真，析取要求至少一边真，蕴含只在左真右假时为假。

若有一个赋值使公式为真，称它**可满足**（satisfiable）。若每个赋值都使它为真，称它**有效**（valid），在命题逻辑中也称重言式。没有任何赋值使它为真时，称它**不可满足**（unsatisfiable）。
:::

::: example {#ex-logic-sensor-table title="顺着树核查所有输入"}
令 $H=\left(P\to Q\right)\land P$，则 @ref(eq-logic-sensor) 是 $H\to Q$。每一列对应一次局部计算。

| $P$ | $Q$ | $P\to Q$ | $H$ | $H\to Q$ |
| --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 |

$H$ 只在最后一行成立，所以它可满足但不普遍有效。最后一列恒为真，说明推理式有效。把 $H$ 与 $\neg Q$ 一起要求为真，则没有一行满足。
:::

### 语义后承与反例赋值

::: definition {#def-logic-entailment title="语义后承"}
记 $\Gamma\models A$，表示每个使前提集 $\Gamma$ 中所有公式都为真的赋值也使 $A$ 为真。若能找到一个使前提全真而结论为假的赋值，就找到了**反例赋值**（countervaluation）。
:::

::: example {#ex-logic-reverse title="肯定后件的反例"}
取 $P=0,Q=1$。此时 $P\to Q$ 与 $Q$ 都真，$P$ 却为假。因此

$$
\left\{P\to Q,Q\right\}\not\models P.
$$ {numbered=false}

同一张表已经回答了章首的两个问题。第二个问题可以用一个反例解决，第一个问题需要覆盖所有前提为真的情形。
:::

## 命题演算与推理规则 {#sec-logic-calculus}

命题演算规定哪些公式可以直接使用、哪些公式可以从已有公式推出。以**分离规则**（modus ponens）为例，

$$
\frac{A\to B\qquad A}{B}.
$$ {numbered=false}

横线上方是两条已经得到的公式，下面是允许写下的新公式。规则中的 $A,B$ 可以代表复合公式，但同一个占位字母在整条规则中必须代表同一个公式。例如上面两条前提中的 $A$ 必须完全相同。形式证明系统会在 @ref(sec-logic-natural) 详细展开 [@olp-slc]。

::: exercise {#ex-logic-match title="把复合公式代入规则"}
已有 $\left(P\lor R\right)\to Q$ 和 $P\lor R$，能否一步得到 $Q$？若第二条只有 $P$ 呢？
:::

::: solution {fold="closed"}
第一种情形取 $A=P\lor R$、$B=Q$，可直接使用分离规则。第二种情形中 $P$ 与所需前件不相同。需要先用析取引入从 $P$ 得到 $P\lor R$，再使用分离规则。结论仍可推出，但要多走一步。
:::
