---
id: ch-sets-logic-relations
title: "有序对与二元关系"
---

# 有序对与二元关系

从甲站到乙站有直达车，能否断定从乙站到甲站也有直达车？只写 $\left\{\text{甲},\text{乙}\right\}$ 会丢掉方向。我们需要一种能区分起点和终点的记法。

本章用有序对记录一次出行，用二元关系记录一张线路表，再看哪些关系可以把对象分成互不重叠的组 [@enderton-set-theory; @halmos-naive-set-theory]。

## 笛卡尔积与二元关系 {#sec-sets-relations}

### 笛卡尔积的定义

有序对 $\left(a,b\right)$ 的第一项和第二项各有固定的位置。给定集合 $A,B$，先从 $A$ 选第一项，再从 $B$ 选第二项，所有可能的结果组成**笛卡尔积**（Cartesian product）。

$$
A\times B=\left\{\left(a,b\right)\mid a\in A,\ b\in B\right\}.
$$ {#eq-sets-cartesian}

::: example {#ex-sets-route-grid title="从六种可能中挑出三条线路"}
取 $A=\left\{a,b\right\}$，$B=\left\{1,2,3\right\}$，分别表示起点和终点。每个格子对应一个有序对，打勾表示有直达车。

| 起点 | 终点 1 | 终点 2 | 终点 3 |
| --- | --- | --- | --- |
| $a$ | ✓ | ✓ | — |
| $b$ | — | ✓ | — |

整张表有 $2\times 3=6$ 个位置。实际开通的线路只占其中三个，记成

$$
R=\left\{\left(a,1\right),\left(a,2\right),\left(b,2\right)\right\}.
$$ {numbered=false}

若只问「哪些起点能到终点 $2$」，沿第二个终点的列向下读，得到 $a,b$。
:::

对有限集，表格的行数乘列数给出 $\left\lvert A\times B\right\rvert=\left\lvert A\right\rvert\left\lvert B\right\rvert$。多于两个位置时，可以把前面的有序组整体作为第一项，再接入最后一项。例如 $\RR^3$ 中的点用三个实数按顺序表示。

### 有序对的集合表示

::: definition {#def-sets-ordered-pair title="库拉托夫斯基有序对"}
用一个单元素集单独标记第一项，再用一个集合记录两项：

$$
\left(a, b\right) \coloneqq \left\{\left\{a\right\}, \left\{a, b\right\}\right\}.
$$ {#eq-sets-kuratowski}
:::

::: example {#ex-sets-pair-encoding title="有序对的分量次序"}
按 @ref(eq-sets-kuratowski) 展开，

$$
\begin{aligned}
\left(1,2\right)&=\left\{\left\{1\right\},\left\{1,2\right\}\right\},\\
\left(2,1\right)&=\left\{\left\{2\right\},\left\{1,2\right\}\right\}.
\end{aligned}
$$ {numbered=false}

记录两项的集合一样，单独标出的第一项却不同。若两个分量相等，例如 $\left(1,1\right)$，外层集合只剩一个元素 $\left\{1\right\}$。
:::

::: proposition {#prop-sets-kuratowski title="有序对的特征性质"}
按 @ref(eq-sets-kuratowski) 定义的有序对满足

$$
\left(a, b\right) = \left(c, d\right) \iff a = c \land b = d.
$$ {#eq-sets-ordered-pair}
:::

::: proof
**分量相同推出有序对相同**　将 $a=c$、$b=d$ 代回定义，两边得到同一个集合。

**从有序对还原分量**　假设 $\left(a,b\right)=\left(c,d\right)$。取外层集合中所有成员的交集，左边得到 $\left\{a\right\}$，右边得到 $\left\{c\right\}$，所以 $a=c$。再取所有成员的并集，得到 $\left\{a,b\right\}=\left\{a,d\right\}$。

若 $b=a$，这个并集只有一个元素，故 $d=a=b$。若 $b\ne a$，并集中除 $a$ 外的唯一元素就是 $b$，也就是 $d$。
:::

### 逆关系与关系复合

::: definition {#def-sets-relation title="二元关系、逆关系与关系复合"}
从 $A$ 到 $B$ 的**二元关系**（binary relation）是任意子集 $R\subseteq A\times B$。当 $\left(a,b\right)\in R$ 时，写作 $aRb$。

**逆关系**（inverse relation） $R^{-1}$ 将每个有序对的两个位置互换，即 $bR^{-1}a$ 当且仅当 $aRb$。

给定 $S\subseteq B\times C$，**复合关系**（composition of relations） $S\circ R$ 从 $A$ 指向 $C$。先经过 $R$，再经过 $S$：

$$
a\left(S\circ R\right)c
\iff \exists b\in B,\quad aRb\land bSc.
$$ {#eq-sets-rel-comp}
:::

::: example {#ex-sets-route-composition title="逆关系与关系复合"}
沿用 @ref(ex-sets-route-grid)。逆关系中有 $\left(2,a\right)$，它表示原表里有从 $a$ 到 $2$ 的车。它没有提供实际返程班次的信息。

再开一段线路 $S=\left\{\left(1,u\right),\left(2,u\right),\left(3,v\right)\right\}$。

- 从 $a$ 可经 $1$ 或 $2$ 到达 $u$。这两条路线的首尾相同，复合关系中只记一次。
- 从 $b$ 可经 $2$ 到达 $u$。
- 终点 $v$ 只能从 $3$ 到达，第一段却没有车到 $3$。

因此 $S\circ R=\left\{\left(a,u\right),\left(b,u\right)\right\}$。中转站只需存在，不要求唯一。
:::

## 二元关系的基本性质 {#sec-sets-relation-tests}

当起点和终点来自同一集合 $A$ 时，可以检查箭头能否反向、能否首尾相接，以及每个点是否指向自身。@ref(tab-sets-relation-props) 中的条件都要求对 $A$ 中全部相应元素成立。

::: table {#tab-sets-relation-props caption="集合 $A$ 上二元关系的常见性质"}
| **性质** | **英文** | **一阶逻辑条件（$\forall a, b, c \in A$）** |
| --- | --- | --- |
| 自反性 | Reflexive | $a R a$ |
| 反自反性 | Irreflexive | $\neg\left(a R a\right)$ |
| 对称性 | Symmetric | $a R b \to b R a$ |
| 反对称性 | Antisymmetric | $a R b \land b R a \to a = b$ |
| 非对称性 | Asymmetric | $a R b \to \neg\left(b R a\right)$ |
| 传递性 | Transitive | $a R b \land b R c \to a R c$ |
| 完全性 | Connex | $a \neq b \to a R b \lor b R a$ |
:::

**反自反性与自反性的否定**　反自反性要求每个元素都不与自身相关。自反性不成立只要求至少有一个元素不与自身相关。例如在 $A=\{1,2\}$ 上取 $R=\{(1,1)\}$，元素 $2$ 缺少自环，但元素 $1$ 有自环，所以两种性质都不满足。若 $A=\emptyset$，两个全称条件又同时空真。

::: example {#ex-sets-symmetry title="对称性与反对称性的相容性"}
在 $A=\left\{1,2,3\right\}$ 上，恒等关系 $\Delta_A=\left\{\left(a,a\right)\mid a\in A\right\}$ 只有自环。每条箭头反向后仍存在，所以它对称。不同点间没有双向箭头，所以它也反对称。

再看 $R=\left\{\left(1,2\right),\left(2,1\right),\left(2,3\right)\right\}$。箭头 $2\to3$ 缺少反向箭头，破坏了对称性。$1$ 与 $2$ 不同却互相指向，破坏了反对称性。这个关系两者都不满足。
:::

::: example {#ex-sets-transitive-closure title="传递闭包的构造"}
取 $R=\left\{\left(1,2\right),\left(2,3\right),\left(3,4\right)\right\}$。先拼接两段路径，得到必须补上的 $1\to3$ 与 $2\to4$。这时 $1\to3$ 和 $3\to4$ 又要求 $1\to4$。

补齐三条后，所有从小到大的箭头都已出现，不会再产生新要求。每一条新增箭头都由传递性强制得到，因此所得关系是包含 $R$ 的最小传递关系，称为**传递闭包**（transitive closure）。它记录由至少一条边组成的路径能到达哪些点。
:::

![从 1 到 4 的箭头链，新增从 1 到 3、2 到 4 和 1 到 4 的三条弧线](../assets/figures/sets-closure.svg) {#fig-sets-closure caption="水平箭头是原关系。两条实线弧对应走两步能到达的点，虚线弧对应走三步能到达的点。"}

## 等价关系、划分与商集 {#sec-sets-equivalence}

把学生按出生月份分组。两人同月出生，互换顺序不影响结果。若甲和乙同月，乙和丙同月，甲和丙也同月。加上每个人都与自己同月，这三条性质正好保证分组不会重叠。

::: definition {#def-sets-equiv-relation title="等价关系、等价类与商集"}
若集合 $A$ 上的二元关系 $\sim$ 同时满足自反性、对称性与传递性，则称 $\sim$ 为 $A$ 上的等价关系（Equivalence Relation）。对任意 $a \in A$，定义 $a$ 的等价类（Equivalence Class）为

$$
\left[a\right] = \left\{x \in A \mid x \sim a\right\}.
$$ {#eq-sets-equiv-class}

全体等价类构成的集合族称为 $A$ 关于 $\sim$ 的商集（Quotient Set），记作

$$
A / {\sim} = \left\{\left[a\right] \mid a \in A\right\}.
$$ {#eq-sets-quotient}
:::

::: example {#ex-sets-blocks title="代表元不同，等价类可以相同"}
设甲、丙出生在三月，乙出生在七月，研究对象只有这三个人。则

$$
\begin{aligned}
\left[\text{甲}\right]=\left[\text{丙}\right]&=\left\{\text{甲},\text{丙}\right\},\\
\left[\text{乙}\right]&=\left\{\text{乙}\right\}.
\end{aligned}
$$ {numbered=false}

商集有两个元素，每个元素都是一组人。其余月份没有人，不会产生空的等价类。
:::

::: definition {#def-sets-partition-quotient title="集合划分"}
集合 $A$ 的一个**划分**是满足以下条件的子集族 $\Pi\subseteq\mathcal P\left(A\right)$。

1. 每个块 $B\in\Pi$ 都非空。
2. 不同的块两两不相交。
3. 所有块的并集为 $A$。

因此每个元素恰好属于一个块。空集的唯一划分是空族。
:::

::: theorem {#thm-sets-equiv-partition title="等价关系与划分的一一对应"}
集合 $A$ 上的每个等价关系都给出一个划分，其块是全部不同的等价类。反过来，每个划分 $\Pi$ 都唯一确定一个等价关系，即两个元素属于同一块。
:::

::: proof
**先证明覆盖**　由自反性，$a\in\left[a\right]$。所以每个等价类非空，且没有元素被遗漏。

**再证明相交的类相等**　取 $c\in\left[a\right]\cap\left[b\right]$，则 $c\sim a$ 且 $c\sim b$。由对称性与传递性得到 $a\sim c\sim b$，故 $a\sim b$。

若 $x\in\left[a\right]$，则 $x\sim a$。接上 $a\sim b$ 得 $x\sim b$，所以 $\left[a\right]\subseteq\left[b\right]$。交换 $a,b$ 得反向包含。于是不同的类一定不相交。

**从划分恢复关系**　规定 $a\sim_\Pi b$ 当且仅当 $a,b$ 在同一块中。每个元素都有所属的块，故关系自反。交换两人不改变所属的块，故关系对称。若 $a,b$ 在一块中，$b,c$ 在另一块中，由于 $b$ 只能属于一个块，这两块必相同，故 $a\sim_\Pi c$。

**核对唯一性**　按此关系，$a$ 的等价类恰是含 $a$ 的那个块。反过来，在任何等价关系下，$a\sim b$ 恰好等价于 $a,b$ 属于同一等价类。两个构造互相还原。
:::

::: example {#ex-sets-mod3 title="按余数给整数分组"}
固定正整数 $m$，规定 $a\sim b$ 当且仅当 $m\mid\left(a-b\right)$。差为零说明自反，差取相反数不影响整除说明对称。若 $m$ 同时整除 $a-b$ 和 $b-c$，它也整除两者的和 $a-c$，故关系传递。

取 $m=3$，由 @ref(thm-sets-equiv-partition)，全部整数分成三个剩余类：

$$
\begin{aligned}
\left[0\right]&=3\ZZ,\\
\left[1\right]&=3\ZZ+1,\\
\left[2\right]&=3\ZZ+2.
\end{aligned}
$$ {numbered=false}

例如 $-1=3\cdot\left(-1\right)+2$，所以 $\left[-1\right]=\left[2\right]$。商集 $\ZZ/3\ZZ$ 的元素是这三个类，$0,1,2$ 只是各自选出的代表元。
:::

## 随堂练习 {#sec-sets-relations-review}

::: exercise {#ex-sets-neighbours title="非传递关系与划分"}
在 $\left\{1,2,3\right\}$ 上规定 $aRb$ 当且仅当 $\left\lvert a-b\right\rvert\leq1$。逐项判断等价关系的三个条件。若只允许添加有序对，怎样得到包含它的最小等价关系？
:::

::: solution {fold="closed"}
因为 $\left\lvert a-a\right\rvert=0$ 且交换两项不改变绝对值，关系自反且对称。但 $1R2$、$2R3$ 成立，$1R3$ 不成立，故缺少传递性。补上 $\left(1,3\right)$ 与 $\left(3,1\right)$ 后，所有元素都互相关联，划分只有一个块。前者由传递性强制要求，后者由对称性强制要求。
:::

继续练习可选 @ref(ex-sets-34)（判断性质）、@ref(ex-sets-36)（关系闭包）与 @ref(ex-sets-38)（实数上的等价类）。下一章改用关系表示次序，看看为什么有些元素无法比较。
