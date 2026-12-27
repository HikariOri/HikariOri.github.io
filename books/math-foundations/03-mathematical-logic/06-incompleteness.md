---
id: ch-logic-incompleteness
title: 哥德尔不完备定理
---

# 哥德尔不完备定理

一阶逻辑已经有完备性定理，为什么算术还会不完备？先把两个问题中「对所有」的范围写清楚，再看算术怎样谈论自己的证明。

## 两种完备性 {#sec-logic-two-completenesses}

| 问题 | 固定什么 | 要求什么 |
| --- | --- | --- |
| 证明系统是否完备 | 逻辑规则 | 对每组前提 $T$ 和每个句子 $A$，若 $T\models A$，则 $T\vdash A$ |
| 理论是否完备 | 一组公理 $T$ 和逻辑规则 | 对每个句子 $A$，有 $T\vdash A$ 或 $T\vdash\neg A$ |

::: example {#ex-logic-undecided-lamp title="同一组前提允许两种结果"}
令理论 $\Gamma$ 只含「所有触发的设备都亮灯」。取论域只有设备 $a$ 的两个模型。

| 模型 | $T\left(a\right)$（触发） | $L\left(a\right)$（亮灯） |
| --- | --- | --- |
| 一 | 假 | 真 |
| 二 | 假 | 假 |

它们都遵守规则，却对 $L\left(a\right)$ 给出不同答案。由可靠性，两个方向都证不出。完备性定理在这里没有要求证明任何一个方向，因为它们都缺少「在所有模型中为真」这个前提。
:::

这个例子只要再加一条亮灯记录，就能决定眼前的问题。算术的困难更深。即使不断补公理，只要补成的理论仍满足下文的条件，总会留下新的未决句。

## 把证明写成算术关系 {#sec-logic-coding}

以下采用一组便于陈述的充分条件。$T$ 是相容的、可有效公理化的经典一阶理论，包含皮亚诺算术 $\mathrm{PA}$。这里的 $\mathrm{PA}$ 采用一阶归纳公理模式。对每个算术公式 $\varphi(x,\vec y)$，都有一条公理，即将下式中自由出现的参数变量 $\vec y$ 全部用全称量词约束后得到的句子。

$$
\begin{aligned}
&\bigl[\varphi(0,\vec y)\\
&\quad\land\forall x\,(\varphi(x,\vec y)\to\varphi(S(x),\vec y))\bigr]\\
&\qquad\to\forall x\,\varphi(x,\vec y).
\end{aligned}
$$ {numbered=false}

这与 @ref(sec-num-peano) 中直接量化所有自然数子集的二阶表述有区别。这里每条归纳公理都由一个具体公式给出。

可有效公理化指有一套公理可以由算法枚举。

::: example {#ex-logic-coding title="给一条等式编号"}
为演示编码，令符号 $0$ 的编号为 $1$，等号的编号为 $2$，其他符号也各用不同正整数。按位置把编号写到依次排列的素数的指数上。于是

$$
0=0\quad\longmapsto\quad
\left(1,2,1\right)\quad\longmapsto\quad 2^1 3^2 5^1=90.
$$ {numbered=false}

从 $90$ 分解出的指数可以读回原串。指数都为正，最后一个出现的素数还告诉我们串长。再给公式编号组成的有限序列编码，就能给证明编号。
:::

用 $\overline n$ 表示算术语言中表示 $n$ 的数码，例如 $\overline 2=S\left(S\left(0\right)\right)$。以下 $\ulcorner A\urcorner$ 表示公式 $A$ 的编码所对应的数码。

固定标准的证明编码。若公理只要求可枚举，可让证明附带每条公理在枚举中出现的计算记录。这样，给定一份记录就能做有限核查。算术化的关键结果是，可以用算术公式 $\operatorname{Prf}_T\left(p,q\right)$ 表达「$p$ 编码一份结论编号为 $q$ 的证明」，并在 $\mathrm{PA}$ 中核实每一对具体数码的检查结果 [@sep-incompleteness]。

令

$$
\Box A\quad\text{缩写}\quad
\exists p\,\operatorname{Prf}_T\left(p,\ulcorner A\urcorner\right).
$$ {numbered=false}

$T\vdash A$ 是我们在理论外作的判断。$\Box A$ 则是一条算术句子，可以再放进否定、蕴含或另一个 $\Box$ 中。

## 对角引理与自指 {#sec-logic-diagonal}

::: theorem {#thm-logic-diagonal title="对角引理"}
给定只有一个自由变量的算术公式 $F\left(y\right)$，存在句子 $G$，使得

$$
T\vdash G\leftrightarrow F\left(\ulcorner G\urcorner\right).
$$ {numbered=false}
:::

**构造思路**　给定单变量公式的编号 $n$，把数码 $\overline n$ 代入该公式的自由变量，所得句子的编号记为 $d\left(n\right)$。这是对有限符号串的有效操作。用公式 $D\left(x,y\right)$ 表示这个操作的图像，要求对每个具体输入数码，算术能证明输出存在且唯一并核实其值。

先写出

$$
B\left(x\right)=\exists y\left(D\left(x,y\right)\land F\left(y\right)\right).
$$ {numbered=false}

令 $b$ 为 $B$ 的编号，取 $G=B\left(\overline b\right)$。按定义，$d\left(b\right)$ 就是 $G$ 的编号。令 $k=d(b)$。在算术中，已核实的输出满足

$$
T\vdash\forall y\,\bigl(D(\overline b,y)\leftrightarrow y=\overline k\bigr).
$$ {numbered=false}

因此 $G$ 断言存在一个 $y$ 既等于 $\overline k$ 又满足 $F(y)$，这等价于 $F(\overline k)$。由于 $\overline k$ 正是 $\ulcorner G\urcorner$，得到所需的固定点等价式。这里略去了将替换算法逐步表示为算术公式的技术证明。

::: example {#ex-logic-godel-sentence title="令公式谈论不可证性"}
取 $F\left(y\right)=\neg\exists p\,\operatorname{Prf}_T\left(p,y\right)$，得

$$
T\vdash G\leftrightarrow\neg\Box G.
$$ {#eq-logic-fixed-point}

假若 $T\vdash G$，实际证明有一个具体编号。核实该编号就有 $T\vdash\Box G$。而等价式又给出 $T\vdash\neg\Box G$，与相容性矛盾。所以 $T\nvdash G$。

反方向要小心。假如理论证明了「存在一个证明编号」，不能仅凭相容性就从中取出标准自然数作见证。要在相同假设下同时排除两个方向，可以换用罗瑟的句子。
:::

## 第一不完备定理 {#sec-logic-rosser}

::: theorem {#thm-logic-first-incomplete title="第一不完备定理的罗瑟形式"}
对本章假设下的 $T$，存在算术句子 $R$，使得 $T\nvdash R$ 且 $T\nvdash\neg R$。
:::

**证明提纲**　用对角引理造出 $R$，使 $T$ 能证明它等价于下式。这里还用到了从公式编号计算其否定的编号这一操作。

$$
\forall p\left(
\operatorname{Prf}_T\left(p,\ulcorner R\urcorner\right)
\to
\exists q\le p\,\operatorname{Prf}_T\left(q,\ulcorner\neg R\urcorner\right)
\right).
$$ {numbered=false}

- 若 $R$ 有证明，取其编号 $m$。由相容性，$\neg R$ 没有证明。理论可以逐个核实 $0$ 到 $m$ 都没有给出 $\neg R$ 的证明，同时核实 $m$ 证明了 $R$。因此它还能证明上式在 $m$ 处失败，推出 $\neg R$。
- 若 $\neg R$ 有证明，取其编号 $n$。由相容性，$R$ 没有证明。对 $p<n$，理论能逐项核实前件为假。对 $p\ge n$，可统一取 $q=n$ 使后件为真。合起来就能在理论内推出 $R$。

两边都导致矛盾。比较编号的用处在于，每一支里需要逐个排除的编号都只剩有限多个 [@sep-incompleteness]。

::: example {#ex-logic-add-axiom title="独立命题与理论扩张"}
$T\cup\left\{R\right\}$ 仍相容，否则 $T$ 就能证明 $\neg R$。它只加了一条公理，仍然可有效公理化。第一不完备定理对这个新理论依旧适用，产生针对新证明关系的未决句。同理，选择加入 $\neg R$ 也能保持相容。
:::

## 第二不完备定理 {#sec-logic-second}

本节在算术中用 $0=1$ 表示矛盾 $\bot$。由于 $\mathrm{PA}$ 能证明 $0\ne1$，这条句子可以充当恒假常量。用标准证明谓词定义 $\Con\left(T\right)=\neg\Box\bot$。

::: theorem {#thm-logic-second-incomplete title="第二不完备定理"}
在本章的假设和标准算术化下，$T\nvdash\Con\left(T\right)$。
:::

**证明思路**　标准证明谓词满足以下三个可导性条件。其验证要在算术内部编码证明的检查和拼接，这里直接使用这些条件。

1. 若 $T\vdash A$，则 $T\vdash\Box A$。
2. $T\vdash\Box\left(A\to B\right)\to\left(\Box A\to\Box B\right)$。
3. $T\vdash\Box A\to\Box\Box A$。

回到 @ref(eq-logic-fixed-point) 中的 $G$。对 $G\to\neg\Box G$ 用前两个条件，再用第三个条件，在 $T$ 中得到

$$
\begin{aligned}
\Box G&\to\Box\neg\Box G,\\
\Box G&\to\Box\Box G.
\end{aligned}
$$ {numbered=false}

把 $\neg\Box G$ 展开为 $\Box G\to\bot$。在第二个可导性条件中取 $A=\Box G$、$B=\bot$，得到

$$
T\vdash\Box(\Box G\to\bot)\to
(\Box\Box G\to\Box\bot).
$$ {numbered=false}

现在在 $T$ 内暂时假设 $\Box G$。前面两行分别给出 $\Box(\Box G\to\bot)$ 和 $\Box\Box G$。两次使用蕴含消去得到 $\Box\bot$，解除假设就有 $T\vdash\Box G\to\Box\bot$。取逆否命题，再用固定点等价式中的 $\neg\Box G\to G$，依次得到

$$
\begin{aligned}
T&\vdash\Con(T)\to\neg\Box G,\\
T&\vdash\Con(T)\to G.
\end{aligned}
$$ {numbered=false}

若 $T$ 能证明自己的相容性，就能证明 $G$，与 @ref(ex-logic-godel-sentence) 矛盾。

这一结论限定了使用哪些公理、怎样表达可证性。它允许在更强的理论中研究较弱理论的相容性。至于连续统假设，第一不完备定理只给出某个未决句，要确定指定句子的独立性，还需要 @ref(thm-sets-ch-independence) 中的专门论证。

::: exercise {#ex-logic-true-arithmetic title="把标准自然数中的全部真句都当作公理"}
令 $T$ 由在标准自然数结构中为真的全部一阶算术句子组成。这个理论相容且完备，也包含 $\mathrm{PA}$。它缺少本章哪条假设？
:::

::: solution {fold="closed"}
它不能有效公理化。否则第一不完备定理给出一个未决句，但任一句子和它的否定恰有一个在标准自然数中为真，已经列入公理。参照 @ref(ex-logic-nonstandard)，理论完备也不保证模型唯一。
:::
