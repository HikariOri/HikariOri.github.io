---
id: ch-sets-ordinals
title: "序数与超限归纳"
---

# 序数与超限归纳

把自然数排成两列。第一列按通常顺序，第二列把零移到最后：

$$
\begin{aligned}
&0<1<2<3<\cdots\\
&1\prec2\prec3\prec\cdots\prec0.
\end{aligned}
$$ {numbered=false}

两列的元素完全相同，第二列却有一个第一列没有的位置，也就是最后一位。如果要把两列一一配对，同时保留每一对元素的先后关系，这个位置该配给谁？

## 从良序到序数 {#sec-sets-ordinals}

回顾 @ref(def-sets-orders)，良序要求每个非空子集都有最小元。第二列依然是良序。若子集中有正整数，就取其中最小的正整数。若没有，它只能是只含零的集合。

::: definition {#def-sets-ordinal title="序同构、传递集与冯·诺依曼序数"}
1. 两偏序集 $\left(A, \leq_A\right)$ 与 $\left(B, \leq_B\right)$ 称为序同构（Order-isomorphic），若存在保序双射 $f \colon A \to B$ 满足 $a_1 \leq_A a_2 \iff f\left(a_1\right) \leq_B f\left(a_2\right)$。
2. 若集合 $A$ 满足 $\forall x \in A,\, x \subseteq A$（等价地，$x \in y \in A \Rightarrow x \in A$），称 $A$ 为传递集（Transitive Set）。
3. 冯·诺依曼序数（Von Neumann Ordinal）是在隶属关系 $\in$ 下严格良序的传递集。
:::

::: example {#ex-sets-last-position title="找不到保序双射的理由"}
假定存在从第一列到第二列的序同构 $f$。由满射性，第二列末尾的 $0$ 必有原像 $k$。但第一列中 $k<k+1$，保序性要求 $0=f\left(k\right)\prec f\left(k+1\right)$，与 $0$ 在第二列中最大矛盾。两列等势，却有不同的**序型**（order type）。
:::

### 序数的冯·诺依曼表示

冯·诺依曼构造把一个位置之前的全部序数收集成集合，用来表示该位置本身。起点之前没有任何元素，因此从空集开始。

$$
\begin{aligned}
0&=\emptyset,\\
1&=\left\{0\right\},\\
2&=\left\{0,1\right\},\\
\alpha+1&=\alpha\cup\left\{\alpha\right\}.
\end{aligned}
$$ {#eq-sets-successor-ordinal}

::: example {#ex-sets-ordinal-three title="冯·诺依曼序数的后继"}
把 $\alpha=2$ 代入 @ref(eq-sets-successor-ordinal)，得到

$$
3=\left\{0,1\right\}\cup\left\{2\right\}
=\left\{0,1,2\right\}.
$$ {numbered=false}

若漏掉外面一层花括号，得到的是 $2\cup2=2$，没有加入新位置。还可以核对传递性，例如 $2\in3$ 时，$2$ 的元素 $0,1$ 也都属于 $3$。
:::

一般地，每个序数 $\alpha$ 的元素恰好是所有比它小的序数，因此 $\beta<\alpha$ 等价于 $\beta\in\alpha$。每个良序集都与唯一一个这样的序数序同构。这个表示定理的完整证明可参阅 [@enderton-set-theory; @jech-set-theory]。

## 后继与极限 {#sec-sets-successors}

所有有限序数组成第一个无限序数 $\omega=\left\{0,1,2,\dots\right\}$。它位于每个自然数之后，却找不到紧挨在它之前的自然数，因为每个自然数后面还有更大的自然数。

::: definition {#def-sets-ordinal-types title="后继序数、极限序数与初始序数"}
1. 形如 $\alpha = \beta + 1$ 的序数称为后继序数（Successor Ordinal）（如 $1, 2, \omega + 1$）。
2. 非零且非后继的序数称为极限序数（Limit Ordinal）（如 $\omega, \omega \cdot 2, \omega^2$），它满足 $\displaystyle \lambda = \bigcup_{\alpha < \lambda} \alpha = \sup_{\alpha < \lambda} \alpha$。
3. 不与任何严格更小序数等势的序数称为初始序数（Initial Ordinal），如 $\omega_0 = \omega$ 与第一个不可数序数 $\omega_1$。在 ZFC 中，基数 $\aleph_\alpha$ 正式定义为初始序数 $\omega_\alpha$。
:::

::: example {#ex-sets-limit-test title="紧前元与最大元"}
$\omega+1$ 的紧前元是 $\omega$。作为集合，$\omega+1$ 也确实包含一个最大的元素 $\omega$。相比之下，$\omega$ 的每个元素都有更大的有限后继，所以 $\omega$ 没有最大元素。

$\omega+1$ 与 $\omega$ 等势。把新添的 $\omega$ 配给 $0$，原来的每个 $n$ 配给 $n+1$ 即可。于是 $\omega+1$ 是后继序数，却不是初始序数。
:::

## 拼接良序与序数算术 {#sec-sets-ordinal-arithmetic}

$\alpha+\beta$ 表示先排一段序型为 $\alpha$ 的队列，接着排一段序型为 $\beta$ 的队列。两段使用不同的标签，即使原来的元素同名也会占据不同位置。

::: example {#ex-sets-ordinal-sum title="序数加法的非交换性"}
在自然数前面加一个新位置 $\star$，顺序是 $\star,0,1,2,\dots$。把 $\star$ 送到 $0$，每个自然数送到它的后继，就得到一个以 $\omega$ 为目标的保序双射。

若把 $\star$ 放在全部自然数之后，就多出了最大元。由 @ref(ex-sets-last-position) 的理由，这个序型不能与 $\omega$ 相同。
:::

![在自然数序列前增加星号可以整体重新编号，在全部自然数后增加星号则产生最大元](../assets/figures/sets-ordinal-sum.svg) {#fig-sets-ordinal-sum caption="上面两行逐项对应，星号占据第一个位置。最下面一行的星号在所有自然数之后，成为最大元。"}

乘法 $\alpha\cdot\beta$ 表示按 $\beta$ 的顺序排放若干个类型为 $\alpha$ 的块。于是有

$$
\begin{aligned}
1 + \omega &= \omega < \omega + 1,\\
2 \cdot \omega &= \omega < \omega \cdot 2.
\end{aligned}
$$ {#eq-sets-ordinal-noncomm}

::: example {#ex-sets-ordinal-blocks title="无穷多个二元块与两个无穷块"}
$2\cdot\omega$ 是一对一对排下去。将第 $n$ 对的两个位置分别编号为 $2n,2n+1$，就得到通常的自然数顺序。

$\omega\cdot2$ 则要先放完整的第一列自然数，再放第二列。第二列的第一个位置之前已经有无限多个位置。在 $\omega$ 中每个位置之前都只有有限多个位置，故两者的序型不同。
:::

::: table {#tab-sets-card-vs-ord caption="基数算术与序数算术的核心差异"}
| **比较维度** | **基数算术** | **序数算术** |
| --- | --- | --- |
| 刻画对象 | 集合的势（不计次序） | 良序集的序型（计较次序） |
| 无限加 $1$ 与乘 $2$ | $\aleph_0 + 1 = \aleph_0$，$\aleph_0 \cdot 2 = \aleph_0$ | $\omega + 1 > \omega$，$\omega \cdot 2 > \omega$ |
| 交换律 | 加法与乘法均满足交换律 | 加法与乘法一般均不满足交换律 |
:::

## 超限归纳与超限递归 {#sec-sets-transfinite-methods}

### 超限归纳

::: theorem {#thm-sets-transfinite title="超限归纳原理"}
设 $P\left(\alpha\right)$ 是序数的一个性质。若对每个序数 $\alpha$，从所有 $\beta<\alpha$ 满足 $P\left(\beta\right)$ 能推出 $P\left(\alpha\right)$，则所有序数都满足该性质。

实际使用时，以下三项足以验证这一条件：

1. **起点**　证明 $P\left(0\right)$。
2. **后继**　由 $P\left(\alpha\right)$ 推出 $P\left(\alpha+1\right)$。
3. **极限**　对非零极限序数 $\lambda$，假设所有 $\beta<\lambda$ 都满足 $P\left(\beta\right)$，再证 $P\left(\lambda\right)$。
:::

::: proof
**先缩小寻找反例的范围**　假设已有一个反例 $\alpha_0$。在集合 $\alpha_0+1$ 中筛选出

$$
S=\left\{\beta\in\alpha_0+1\mid\neg P\left(\beta\right)\right\}.
$$ {numbered=false}

$S$ 包含 $\alpha_0$，故非空。这样做只需在一个集合里筛选，不必把全体序数当作集合。

**再用最小性**　令 $\gamma$ 是 $S$ 的最小元。每个比 $\gamma$ 小的序数都满足该性质。由题设可推出 $P\left(\gamma\right)$，与 $\gamma\in S$ 矛盾。若采用三步写法，就按 $\gamma$ 是零、后继还是极限，分别应用相应步骤。
:::

::: example {#ex-sets-induction-gap title="超限归纳的极限步骤"}
令 $P\left(\alpha\right)$ 表示「$\alpha$ 是有限序数」。零是有限的，有限序数的后继也是有限的。若只检查这两项，就会错误地推出所有序数都有限。

第一个反例恰好是 $\omega$。每个 $\beta<\omega$ 都有限，$\omega$ 自身却无限。这正是第三步没有通过的地方。
:::

### 超限递归

归纳用先前的结论证明新的结论。递归用先前的值**定义**新的值。超限递归定理保证，在给定序数长度上，只要每个阶段的规则根据整个已有前段唯一给出下一项，就能得到唯一的序列。固定左端 $\alpha$，序数加法对右端按下式递归定义，其中 $\lambda$ 是非零极限序数：

$$
\begin{aligned}
\alpha+0&=\alpha,\\
\alpha+\left(\beta+1\right)&=\left(\alpha+\beta\right)+1,\\
\alpha+\lambda&=\sup_{\beta<\lambda}\left(\alpha+\beta\right).
\end{aligned}
$$ {#eq-sets-ordinal-add}

::: example {#ex-sets-transfinite-zero title="用超限归纳证明左边加零也不变"}
定义直接给出的是 $\alpha+0=\alpha$。要证 $0+\alpha=\alpha$，不能预设交换律。

**起点**　$0+0=0$。

**后继**　若 $0+\beta=\beta$，则 $0+\left(\beta+1\right)=\left(0+\beta\right)+1=\beta+1$。

**极限**　对极限序数 $\lambda$，在第二个等号处对每个 $\beta<\lambda$ 使用归纳假设，得到

$$
0+\lambda=\sup_{\beta<\lambda}\left(0+\beta\right)
=\sup_{\beta<\lambda}\beta=\lambda.
$$ {numbered=false}

三个步骤覆盖所有序数。最后一步取的是前面所有值的上确界，不需要寻找一个不存在的紧前元。
:::

## 共尾性 {#sec-sets-cofinality}

在一个没有最大元素的良序中，能否只标出少数几个位置，使得从任何地方出发总能在当前位置或更远处遇到标记？

::: definition {#def-sets-cofinality title="共尾性与正则、奇异基数"}
设 $\alpha$ 为任意序数。若子集 $C \subseteq \alpha$ 满足 $\forall \beta < \alpha,\, \exists \gamma \in C,\, \beta \leq \gamma$，称 $C$ 在 $\alpha$ 中共尾（Cofinal）。定义 $\alpha$ 的共尾性（Cofinality）为

$$
\cf\left(\alpha\right) \coloneqq \min \left\{\left\lvert C \right\rvert \mid C \subseteq \alpha \text{ 在 }\alpha\text{ 中共尾}\right\}.
$$ {#eq-sets-cofinality}

空集在 $0$ 中共尾，所以 $\cf(0)=0$。每个后继序数 $\beta+1$ 都有最大元 $\beta$，单元素集 $\{\beta\}$ 已经共尾，而空集不共尾，故 $\cf(\beta+1)=1$。

对无限基数 $\kappa$，若 $\cf\left(\kappa\right) = \kappa$，称 $\kappa$ 为正则基数（Regular Cardinal）；若 $\cf\left(\kappa\right) < \kappa$，称 $\kappa$ 为奇异基数（Singular Cardinal）。
:::

::: example {#ex-sets-omega-squared title="在每个无穷块的开头做标记"}
把 $\omega^2=\omega\cdot\omega$ 看成按自然数编号的无穷多个块，每块的序型为 $\omega$。标出各块起点 $0,\omega,\omega\cdot2,\dots$。任取一个位置，下一块的起点一定在它之后。这就给出了可数的共尾子集。

有限多个标记若非空，必有最后一个，走到它的后继就再也看不到标记。空集也不共尾，所以 $\cf\left(\omega^2\right)=\aleph_0$。同样，$\cf\left(\omega\right)=\aleph_0$。
:::

在 ZFC 中，后继无限基数都是正则基数。相反，$\aleph_\omega$ 有可数共尾子集 $\left\{\aleph_n\mid n\in\NN\right\}$，因此 $\cf\left(\aleph_\omega\right)=\aleph_0<\aleph_\omega$。后继基数正则性的证明可参阅 [@jech-set-theory]。

## 随堂练习 {#sec-sets-ordinal-review}

::: exercise {#ex-sets-ordinal-review title="基数与序型的区别"}
比较 $3+\omega$、$\omega+3$ 和 $\omega\cdot2$ 的基数与序型。哪些有最大元？哪些是极限序数？
:::

::: solution {fold="closed"}
三者都是可数无限。把最前面的三个新位置编号为 $0,1,2$，旧编号全部加三，可见 $3+\omega=\omega$。$\omega+3$ 有最大元 $\omega+2$。$\omega\cdot2$ 没有最大元，却有一个位置的前段是整个 $\omega$，所以也不等于 $\omega$。三个序型互不相同，第一个和第三个是极限序数。
:::
