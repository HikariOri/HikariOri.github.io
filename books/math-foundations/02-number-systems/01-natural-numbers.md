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

在上述集合构造中，第二条来自 $n\in S\left(n\right)$，第三条可以用 $\bigcup S\left(n\right)=n$ 还原前驱。事实上，每个自然数都是传递集。空集满足这一条件。若 $n$ 传递，则 $S(n)$ 的每个元素或者是 $n$ 本身，或者是 $n$ 的元素，两种情形下它都是 $n$ 的子集，从而也是 $S(n)$ 的子集。由最小归纳集的性质，传递性对所有自然数成立。于是 $\bigcup S(n)\subseteq n$，而 $n\in S(n)$ 又保证 $n\subseteq\bigcup S(n)$。第四条正是最小性。

::: example {#ex-num-peano-extra title="后继公理与归纳原理"}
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
**先处理左边的零**　$0+0=0$。若 $0+b=b$，则 $0+S\left(b\right)=S\left(0+b\right)=S\left(b\right)$。故 $0+b=b$。

**再处理左边的后继**　固定 $a$，对 $b$ 归纳证明 $S\left(a\right)+b=S\left(a+b\right)$。当 $b=0$ 时两边都为 $S\left(a\right)$。归纳步骤为

$$
\begin{aligned}
S\left(a\right)+S\left(b\right)
&=S\left(S\left(a\right)+b\right)\\
&=S\left(S\left(a+b\right)\right)\\
&=S\left(a+S\left(b\right)\right).
\end{aligned}
$$ {numbered=false}

**最后交换两个加数**　固定 $a$，在 $b=0$ 时由第一步得 $a+0=0+a$。若 $a+b=b+a$，就有

$$
a+S\left(b\right)=S\left(a+b\right)
=S\left(b+a\right)=S\left(b\right)+a.
$$ {numbered=false}

最后一个等号用了第二步。由归纳原理得证。
:::

### 形式差需要的运算律

下一章要把多项和重新分组。加法结合律 $(a+b)+c=a+(b+c)$ 可直接对 $c$ 归纳，完整推导见 @ref(ex-num-assoc)。由此和加法交换律可得以下乘法规则。

**乘法交换律**　先固定 $a$，对 $b$ 归纳证明 $S(a)b=ab+b$。当 $b=0$ 时两边都是零。若等式对 $b$ 成立，则

$$
\begin{aligned}
S(a)S(b)&=S(a)b+S(a)\\
&=(ab+b)+(a+1)\\
&=(ab+a)+(b+1)\\
&=aS(b)+S(b).
\end{aligned}
$$ {numbered=false}

这里 $a+1=S(a)$ 来自递归定义。又由 @ref(ex-num-check-natural-numbers) 得 $0\cdot a=0=a\cdot0$。若 $ab=ba$，则 $a\cdot S(b)=ab+a=ba+a=S(b)\cdot a$，故对所有自然数都有 $ab=ba$。

**分配律与乘法结合律**　固定 $a,b$，对 $c$ 归纳。$c=0$ 时，$(a+b)c=ac+bc$ 两边都是零。归纳步骤为

$$
\begin{aligned}
(a+b)S(c)&=(a+b)c+(a+b)\\
&=(ac+bc)+(a+b)\\
&=aS(c)+bS(c).
\end{aligned}
$$ {numbered=false}

由乘法交换律也得到另一侧的分配律。再对 $c$ 归纳证明 $(ab)c=a(bc)$。起点仍是两边都为零，归纳步骤为

$$
\begin{aligned}
(ab)\cdot S(c)&=(ab)c+ab\\
&=a(bc)+ab\\
&=a\bigl(bc+b\bigr)=a\bigl(b\cdot S(c)\bigr).
\end{aligned}
$$ {numbered=false}

## 从加法定义次序 {#sec-num-natural-order}

规定 $a\leq b$ 当且仅当存在 $k\in\NN$ 使 $a+k=b$。这个 $k$ 表示从 $a$ 走到 $b$ 需要的步数。下面证明步数唯一，并核对这个定义确实给出全序。

::: proposition {#prop-num-add-cancel title="自然数加法的消去律"}
若 $k+a=l+a$，则 $k=l$。
:::

::: proof
对 $a$ 归纳。$a=0$ 时结论由加法定义得到。若已知右端公共加数为 $a$ 时可以消去，则

$$
\begin{aligned}
k+S(a)=l+S(a)
&\Rightarrow S(k+a)=S(l+a)\\
&\Rightarrow k+a=l+a\\
&\Rightarrow k=l.
\end{aligned}
$$ {numbered=false}

第二步用后继映射的单射性，最后一步用归纳假设。由交换律也可消去公共的左加数，因此 $a+k=b$ 至多有一个解。
:::

**自反性与传递性**　由 $a+0=a$ 得 $a\leq a$。若 $a+k=b$ 且 $b+l=c$，则 $a+(k+l)=c$，故 $a\leq c$。

**反对称性**　若 $a+k=b$ 且 $b+l=a$，消去 $a+(k+l)=a+0$ 中的 $a$ 得 $k+l=0$。非零自然数都是后继，因为零和所有后继组成的集合含零且对后继封闭。若 $l=S(t)$，则 $k+l=S(k+t)\ne0$，故 $l=0$，进而 $k=0$，所以 $a=b$。

**可比性**　固定 $a$，对 $b$ 归纳。起点有 $0\leq a$。若 $a\leq b$，则 $a\leq S(b)$。否则由归纳假设 $b\leq a$，写成 $a=b+k$。因 $a\ne b$，可写 $k=S(t)$，于是 $a=b+S(t)=S(b)+t$，即 $S(b)\leq a$。

::: example {#ex-num-subtraction title="自然数减法的存在条件"}
$2+k=5$ 有解 $k=3$。但 $5+k=2$ 无解，因为从 $5$ 起只向后走，所有结果都至少为 $5$。下一章把尚不能执行的减法先记录成一对自然数。
:::

::: exercise {#ex-num-check-natural-numbers title="递归中的左零元"}
为什么 @ref(eq-num-recursion) 已经给出 $a\cdot0=0$，却还要证明 $0\cdot a=0$？请写出后一个命题的归纳步骤。
:::

::: solution {fold="closed"}
递归规则只处理右侧参数。起点 $0\cdot0=0$。若 $0\cdot a=0$，则 $0\cdot S\left(a\right)=0\cdot a+0=0$。
:::
