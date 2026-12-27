---
id: ch-lang-quantifiers
title: 谓词与量词
---

# 谓词与量词

本章讨论量词的作用域、次序与否定。以实数的不等式为例，给定 $x$ 后总能取 $y=x+1$ 使 $y>x$，但不存在大于所有实数的实数。两种陈述的差别在于 $y$ 能否依赖 $x$。

## 论域、量词与作用域 {#sec-lang-quantifiers}

::: definition {#def-lang-quantifiers title="全称、存在与唯一存在"}
论域（domain of discourse）$U$ 是变量的取值范围。设 $P$ 是 $U$ 上的谓词。下列三个量词分别说明 $U$ 中有多少个对象满足 $P$。

| 量词 | 公式 | 含义 |
| --- | --- | --- |
| 全称量词（universal quantifier） | $\forall x\in U,\ P(x)$ | 每个对象都满足 $P$ |
| 存在量词（existential quantifier） | $\exists x\in U,\ P(x)$ | 至少有一个对象满足 $P$ |
| 唯一存在量词（uniqueness quantifier） | $\exists! x\in U,\ P(x)$ | 恰有一个对象满足 $P$ |
:::

::: example {#ex-lang-unique-root title="同一个方程的三种答案"}
由 $x^2-4=(x-2)(x+2)$ 可知，实数范围内只有 $-2$ 和 $2$ 两个解。改变论域 $U$ 时，只保留属于 $U$ 的解。

| 论域 $U$ | 解集 | $\exists x\in U,\ x^2=4$ | $\exists! x\in U,\ x^2=4$ |
| --- | --- | --- | --- |
| 整数集 $\ZZ$ | $\{-2,2\}$ | 真 | 假 |
| 正整数集 $\NN^+$ | $\{2\}$ | 真 | 真 |
| 负奇数集 $\{1-2k\mid k\in\NN^+\}$ | $\emptyset$ | 假 | 假 |

在第三行，$-2$ 虽为负数，却是偶数，因此也不在论域中。
:::

唯一存在可以拆成「找到一个」与「其他满足条件的对象都等于它」。

$$
\exists x\in U,\,
\Bigl[P(x)\land
\bigl(\forall y\in U,\ (P(y)\to y=x)\bigr)\Bigr].
$$ {numbered=false}

所以要否定唯一存在，有两种可能：没有解，或至少有两个不同的解。

### 自由变量与约束变量

量词管辖的公式范围称为它的**作用域（scope）**。判断一个变量是否受约束，要逐处检查。若某处的 $x$ 落在针对 $x$ 的量词的作用域内，就称这一处为**约束出现**，否则称为**自由出现**。若有多个这样的量词，由最内层的一个约束它。

例如在 $\bigl(\exists x\in\RR,\ x^2=4\bigr)\land(x>0)$ 中，左边的 $x^2$ 里的 $x$ 受约束，右边的 $x$ 自由。左边为真，整个公式的真值仍取决于给右边的 $x$ 赋什么值。

::: example {#ex-lang-scope title="约束变量的改名与变量捕获"}
给定整数 $y$，怎样判断它是不是某个整数的平方？用 $P(y)$ 表示下列条件。

$$
\exists x\in\ZZ,\ x^2=y.
$$ {numbered=false}

这里 $y$ 是给定的数，$x$ 是我们要找的整数。若给定 $y=9$，取 $x=3$ 即可。若给定 $y=2$，则找不到这样的整数，因为 $1^2<2<2^2$。

**改名后保留原意**　把量词中的 $x$ 和它约束的 $x$ 一起改成 $t$，得到 $\exists t\in\ZZ,\ t^2=y$。给定 $y=2$ 时，问的仍是有没有整数的平方等于 $2$，答案仍为否。

**变量捕获**　若把 $x$ 改成已经用来表示给定数的 $y$，就会得到

$$
\exists y\in\ZZ,\ y^2=y.
$$ {numbered=false}

这个式子问的是「有没有一个整数，它的平方等于它自己」。取 $y=0$ 就能使等式成立。等号右边原本自由的 $y$ 现在也受 $\exists y$ 约束，外部给定的数 $2$ 已经无处代入。这种改名使自由出现变成约束出现的现象称为**变量捕获**（variable capture）。
:::

## 量词次序与变量依赖 {#sec-lang-order}

::: example {#ex-lang-meeting title="混合量词的次序"}
令 $P$ 为参会人集合，$T$ 为备选时段集合。$F\left(p,t\right)$ 表示人 $p$ 在时段 $t$ 有空。

| 参会人 | 周一 | 周二 | 周三 |
| --- | --- | --- | --- |
| 甲 | 有空 | 有空 | 忙 |
| 乙 | 忙 | 有空 | 有空 |
| 丙 | 有空 | 忙 | 有空 |

**先选人，再找时段**　$\forall p\in P,\ \exists t\in T,\ F\left(p,t\right)$ 为真。逐行检查，每一行都至少有一个空位，允许不同的人选不同的时段。

**先定时段，再检查所有人**　$\exists t\in T,\ \forall p\in P,\ F\left(p,t\right)$ 为假。逐列检查，每一列都有人忙。

若把丙在周二的状态改为有空，周二就成为所有人共同的选择。此时两句话都成立。
:::

在两个固定论域上，连续两个全称量词可以互换，因为都要检查全部配对。连续两个存在量词也可以互换，因为只要找到一个合适的配对。全称和存在混用时，先选出一个对所有人都有效的答案，就能给每个人一个答案，反过来却未必成立。

::: example {#ex-lang-larger-real title="实数集无最大元"}
比较下面两个命题。它们的不等式相同，量词次序不同。

$$
\begin{aligned}
P&\colon \forall x\in\RR,\ \exists y\in\RR,\ y>x,\\
Q&\colon \exists y\in\RR,\ \forall x\in\RR,\ y>x.
\end{aligned}
$$ {numbered=false}

**命题 $P$ 为真**　每给出一个实数 $x$，就要找一个比它大的实数。给出 $3$ 时可以取 $4$，给出 $100$ 时可以改取 $101$。一般地，给定任意 $x$ 后取 $y=x+1$，则 $y-x=1>0$。

**命题 $Q$ 为假**　必须先选定一个 $y$，此后无论给出哪个实数 $x$，都要有 $y>x$。例如先选 $101$，只要给出 $x=101$，不等式就不成立。对任意候选值 $y$，都可以取 $x=y$，使 $y>x$ 变成 $y>y$。这就证明了 $Q$ 的否定

$$
\forall y\in\RR,\ \exists x\in\RR,\ y\leq x.
$$ {numbered=false}

在 $P$ 中，$y$ 可以随 $x$ 改变。在 $Q$ 中，同一个 $y$ 必须适用于所有 $x$，所以不能照搬 $y=x+1$ 的选法。
:::

## 量化命题的否定 {#sec-lang-negation}

::: proposition {#prop-sets-quantifier-neg title="量词否定律"}
对 $U$ 上的任意谓词 $P$，有

$$
\begin{aligned}
\neg\left(\forall x\in U,\ P\left(x\right)\right)
&\equiv\exists x\in U,\ \neg P\left(x\right),\\
\neg\left(\exists x\in U,\ P\left(x\right)\right)
&\equiv\forall x\in U,\ \neg P\left(x\right).
\end{aligned}
$$ {#eq-sets-quantifier-neg}
:::

::: proof
令 $B$ 为 $U$ 中满足 $P$ 的元素组成的集合。第一式的两边都说 $U$ 中有元素不属于 $B$。第二式的两边都说 $B=\emptyset$。这个论证也适用于 $U=\emptyset$，此时全称命题为真，存在命题为假。
:::

::: example {#ex-lang-negate-meeting title="混合量词命题的否定"}
从外到内应用 @ref(eq-sets-quantifier-neg)，保留原来的量词次序，逐个交换全称和存在。

$$
\begin{aligned}
&\neg\left(\exists t\in T,\ \forall p\in P,\ F\left(p,t\right)\right)\\
&\equiv\forall t\in T,\ \neg\left(\forall p\in P,\ F\left(p,t\right)\right)\\
&\equiv\forall t\in T,\ \exists p\in P,\ \neg F\left(p,t\right).
\end{aligned}
$$ {numbered=false}

也就是说，每个时段都至少有一个人忙。这个人可以随时段改变。上表没有人三天都忙，却仍排不出一场全员会议。
:::

## 数列极限的量词表示 {#sec-lang-epsilon}

把 $\varepsilon$ 看作允许的误差，$N$ 看作从哪一项开始检查。实数列 $a_n$ 收敛到 $L$ 的含义是

$$
\begin{aligned}
&\forall\varepsilon>0,\ \exists N\in\NN^+,\ \forall n\in\NN^+,\\
&\qquad n\geq N\ \to\ \left\lvert a_n-L\right\rvert<\varepsilon.
\end{aligned}
$$ {numbered=false}

读到 $\exists N$ 时，误差已经给出，后面要检查的 $n$ 还没有选。**对固定的误差，所选 $N$ 必须使所有 $n\ge N$ 同时满足误差要求。**

::: example {#ex-lang-epsilon title="数列收敛的起始指标估计"}
设 $a_n=1/n$，目标为 $L=0$。若误差要求是 $\varepsilon=0.01$，第 $100$ 项刚好等于误差上限，未满足严格小于。取 $N=101$ 就够了。

一般地，令 $N=\left\lfloor 1/\varepsilon\right\rfloor+1$，其中下取整表示不超过原数的最大整数。由于 $N>1/\varepsilon$，对每个 $n\geq N$ 都有

$$
\left\lvert a_n-0\right\rvert=\frac1n\leq\frac1N<\varepsilon.
$$ {numbered=false}
:::

![数列的第 100 项落在误差上界，第 101 项开始进入误差带](../assets/figures/lang-epsilon.svg) {#fig-lang-epsilon caption="纵轴放大了 0.01 附近的局部。双圈标出恰好等于上界的第 100 项。第 101 项严格低于上界，此后各项还会继续减小。"}

要否定收敛到指定的 $L$，除了翻转三个量词，还要否定最里面的蕴含式。按上一章的规则，必须让前提成立、结论失败。

$$
\begin{aligned}
&\exists\varepsilon>0,\ \forall N\in\NN^+,\ \exists n\in\NN^+,\\
&\qquad n\geq N\ \land\ \left\lvert a_n-L\right\rvert\geq\varepsilon.
\end{aligned}
$$ {numbered=false}

::: example {#ex-lang-alternating title="否定一个候选值与否定所有候选值"}
要说明 $a_n=\left(-1\right)^n$ 不收敛到 $1$，取 $\varepsilon=1$。给定 $N$，取不小于 $N$ 的奇数 $n$，误差为 $2$。

这一步只排除了 $1$。要排除任意实数 $L$，注意 $1$ 和 $-1$ 相距 $2$，至少有一个到 $L$ 的距离不小于 $1$。选取对应奇偶性的 $n\geq N$ 即可。这样对每个 $L$ 都能使收敛条件失败。
:::

::: exercise {#ex-lang-negate-unique title="唯一存在命题的否定"}
设 $a\in\RR$。写出命题「存在唯一实数 $x$ 使 $x^2=a$」的否定，并求使否定命题成立的全部 $a$。
:::

::: solution {fold="closed"}
令 $P\left(x\right)$ 表示 $x^2=a$。唯一存在的否定包括无解和至少有两个不同解两种情况，即

$$
\begin{aligned}
&\left(\forall x\in\RR,\ \neg P\left(x\right)\right)\\
&\quad\lor\left(\exists x,y\in\RR,\ x\ne y\land P\left(x\right)\land P\left(y\right)\right).
\end{aligned}
$$ {numbered=false}

当 $a<0$ 时无实根。当 $a>0$ 时有两个不同实根 $\pm\sqrt a$。仅当 $a=0$ 时实根唯一，故否定命题成立当且仅当 $a\ne0$。
:::
