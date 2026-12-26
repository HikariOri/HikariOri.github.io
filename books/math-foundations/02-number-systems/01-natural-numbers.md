---
id: ch-num-natural
title: 自然数与递归
---

# 自然数与递归

要解释 $2+3=5$，可以说「从二开始，往后走三步」。可是，怎样用数学语言说明起点、下一步和走完三步的结果？本章只从零和后继运算出发。

## 用集合表示计数 {#sec-num-naturals}

定义后继 $S\left(n\right)=n\cup\left\{n\right\}$。从 $0=\emptyset$ 出发，前几步是

$$
\begin{aligned}
1&=S\left(0\right)=\left\{0\right\},\\
2&=S\left(1\right)=\left\{0,1\right\},\\
3&=S\left(2\right)=\left\{0,1,2\right\}.
\end{aligned}
$$ {numbered=false}

每个有限序数恰好收集了它之前的全部位置。只写出几步，仍没有说明**全体**自然数为何能组成一个集合。

::: definition {#def-num-inductive title="归纳集与自然数集"}
集合 $I$ 若包含 $0$，且对每个 $n\in I$ 都包含 $S\left(n\right)$，就称为归纳集。由无穷公理取一个归纳集 $I$，定义

$$
\NN=\bigcap\left\{J\subseteq I\mid J\text{ 是归纳集}\right\}.
$$ {#eq-num-naturals}
:::

这个交集包含零。若 $n$ 属于交集，它就属于每个参与取交的集合，于是 $S\left(n\right)$ 也属于每一个。因此 $\NN$ 是归纳集。

它也包含在任意归纳集 $K$ 中，因为 $I\cap K$ 是 $I$ 的归纳子集，已经参与了取交。由此可知起初选哪个 $I$ 都得到同一个最小归纳集。它就是 @ref(sec-sets-ordinals) 中的 $\omega$ [@enderton-set-theory]。

## 皮亚诺公理与归纳原理 {#sec-num-peano}

把具体集合写法暂时放在一边，自然数的起点、后继与归纳可以用下列二阶形式的皮亚诺公理描述。

1. $0\in\NN$，且 $S$ 是从 $\NN$ 到自身的映射。
2. 对每个 $n$，$S\left(n\right)\ne0$。
3. 若 $S\left(m\right)=S\left(n\right)$，则 $m=n$。
4. 包含 $0$ 且对后继封闭的自然数子集等于 $\NN$。

在上述集合构造中，第二条来自 $n\in S\left(n\right)$，第三条可以用 $\bigcup S\left(n\right)=n$ 还原前驱。这个等式成立是因为 $n$ 是传递集，且 $n$ 自己也是 $S\left(n\right)$ 的元素。第四条正是最小性。

::: example {#ex-num-peano-extra title="为什么不能只规定起点和后继？"}
给自然数另添一个对象 $\star$，规定 $S\left(\star\right)=\star$，其余后继保持不变。这个扩大后的系统仍满足前三条，零却永远走不到 $\star$。原来的自然数部分含零并对后继封闭，却不是全体，因而第四条排除了这个系统。
:::

![后继箭头从零依次连到各个自然数，额外的星号只有指向自己的箭头](../assets/figures/num-successor.svg) {#fig-num-successor caption="沿后继箭头从 0 出发，无论走多少步都到不了星号。这正是归纳公理要排除的情形。"}

要证明每个自然数都满足某性质，把满足性质的数收集成子集。检查零和后继两步，就可以应用第四条。@ref(thm-lang-induction) 从 $1$ 起步，是同一思路的正整数版本。

## 在第二个变量上递归 {#sec-num-recursion}

自然数递归定理保证，指定起点以及从前一项得到下一项的规则后，存在唯一满足规则的序列。它是 @ref(sec-sets-transfinite-methods) 中递归构造在自然数上的情形。

::: definition {#def-num-arithmetic title="加法与乘法"}
固定 $a\in\NN$，先定义加法，再用加法定义乘法。

$$
\begin{aligned}
a+0&=a,& a+S\left(b\right)&=S\left(a+b\right),\\
a\cdot0&=0,& a\cdot S\left(b\right)&=a\cdot b+a.
\end{aligned}
$$ {#eq-num-recursion}
:::

::: example {#ex-num-unroll title="把运算还原为后继"}
利用 $3=S\left(2\right)$，每次把第二个变量退回一步。

$$
\begin{aligned}
2+3&=S\left(2+2\right)\\
&=S\left(S\left(2+1\right)\right)\\
&=S\left(S\left(S\left(2+0\right)\right)\right)=5.
\end{aligned}
$$ {numbered=false}

同样，$2\cdot3=2\cdot2+2=\left(2\cdot1+2\right)+2=6$。乘法每走一步增加的是固定的 $2$。
:::

::: proposition {#prop-num-natural-comm title="自然数加法满足交换律"}
对任意自然数 $a,b$，有 $a+b=b+a$。
:::

::: proof
**先处理左边的零。** $0+0=0$。若 $0+b=b$，则 $0+S\left(b\right)=S\left(0+b\right)=S\left(b\right)$。故 $0+b=b$。

**再处理左边的后继。** 固定 $a$，对 $b$ 归纳证明 $S\left(a\right)+b=S\left(a+b\right)$。当 $b=0$ 时两边都为 $S\left(a\right)$。归纳步骤为

$$
\begin{aligned}
S\left(a\right)+S\left(b\right)
&=S\left(S\left(a\right)+b\right)\\
&=S\left(S\left(a+b\right)\right)\\
&=S\left(a+S\left(b\right)\right).
\end{aligned}
$$ {numbered=false}

**最后交换两个加数。** 固定 $a$，在 $b=0$ 时由第一步得 $a+0=0+a$。若 $a+b=b+a$，就有

$$
a+S\left(b\right)=S\left(a+b\right)
=S\left(b+a\right)=S\left(b\right)+a.
$$ {numbered=false}

最后一个等号用了第二步。由归纳原理得证。
:::

## 从加法定义次序 {#sec-num-natural-order}

规定 $a\leq b$ 当且仅当存在 $k\in\NN$ 使 $a+k=b$。这个 $k$ 表示从 $a$ 走到 $b$ 需要的步数。它唯一，因为若 $a+k=a+l$，先用交换律把 $a$ 移到右边，再按 $a$ 的后继次数逐次消去两端的 $S$，最后得到 $k=l$。

::: example {#ex-num-subtraction title="哪些减法能在自然数中完成？"}
$2+k=5$ 有解 $k=3$。但 $5+k=2$ 无解，因为从 $5$ 起只向后走，所有结果都至少为 $5$。下一章把尚不能执行的减法先记录成一对自然数。
:::

::: exercise {#ex-num-check-natural-numbers title="递归中的左零元"}
为什么 @ref(eq-num-recursion) 已经给出 $a\cdot0=0$，却还要证明 $0\cdot a=0$？请写出后一个命题的归纳步骤。
:::

::: solution {fold="closed"}
递归规则只处理右侧参数。起点 $0\cdot0=0$。若 $0\cdot a=0$，则 $0\cdot S\left(a\right)=0\cdot a+0=0$。
:::
