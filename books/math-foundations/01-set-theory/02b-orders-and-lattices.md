---
id: ch-sets-orders
title: "序关系与格论基础"
---

# 序关系与格论基础

在通常的大小关系下，$4<6$。若把问题改成「谁能整除谁」，$4$ 不能整除 $6$，$6$ 也不能整除 $4$。这两个数还能排出先后吗？

本章用 $12$ 的正因数集合 $D=\left\{1,2,3,4,6,12\right\}$ 反复检验定义。读完后，试着只看一张图回答三个问题：哪些元素能比较？去掉 $12$ 后还剩几个极大元？$2$ 和 $3$ 的最小上界是谁？

## 从预序到良序 {#sec-sets-orders}

### 序关系的分类

::: definition {#def-sets-preorder title="预序"}
集合 $P$ 上满足自反性与传递性的关系 $\preceq$ 称为**预序**。即每个 $a$ 都满足 $a\preceq a$，并且由 $a\preceq b$ 与 $b\preceq c$ 可推出 $a\preceq c$。
:::

::: example {#ex-sets-tied-scores title="分数相同的两位同学"}
在同一场考试中，规定 $a\preceq b$ 表示学生 $a$ 的分数不高于学生 $b$ 的分数。这一关系自反且传递。若两人都得 $90$ 分，则两个方向都成立，却不能推出这两人是同一个人。

如果先把同分学生归为一个等价类，再按分数比较这些类，两个方向同时成立就只能是同一个类了。
:::

::: definition {#def-sets-orders title="偏序、全序与良序"}
在预序的基础上逐步增加条件。

1. **偏序**（partial order）要求反对称性。若 $a\preceq b$ 且 $b\preceq a$，则 $a=b$。集合和偏序一起记作 $\left(P,\preceq\right)$。
2. **全序**（total order）要求偏序中每对元素都可比较，即 $a\preceq b$ 或 $b\preceq a$。
3. **良序**（well-order）要求全序中的每个非空子集都有最小元。对每个非空 $S\subseteq P$，要能找到 $m\in S$，使所有 $x\in S$ 都满足 $m\preceq x$。

写作 $a\prec b$ 时，表示 $a\preceq b$ 且 $a\ne b$。
:::

::: example {#ex-sets-divisibility-order title="正整数集上的整除偏序"}
规定 $a\preceq b$ 当且仅当 $a\mid b$。这里所有数都取正整数。

- **自反**　$a=a\cdot1$。
- **传递**　若 $b=ar$ 且 $c=bs$，则 $c=a\left(rs\right)$。
- **反对称**　若 $b=ar$ 且 $a=bs$，则 $a=ars$。消去非零的 $a$ 得 $rs=1$。因为 $r,s$ 是正整数，只能有 $r=s=1$，故 $a=b$。

若把范围改为全部整数，$2$ 和 $-2$ 互相整除却不相等。这指出了证明中正整数条件的作用。
:::

::: example {#ex-sets-order-hierarchy title="序关系的公理比较"}
在 $D$ 上按整除比较，$4$ 和 $6$ 不可比，所以它是偏序但不是全序。按包含比较的幂集也有同样现象，例如 $\left\{1\right\}$ 与 $\left\{2\right\}$ 互不包含。

按通常大小比较，$\ZZ$ 是全序集，但 $\ZZ$ 自身没有最小元。$\RR$ 中的非空子集 $\left(0,1\right)$ 也没有最小元，因为每取一个 $x$，$x/2$ 仍在其中且更小。

自然数的通常大小关系是良序。@ref(thm-lang-induction) 的证明正是从所有反例中选出最小的一个。
:::

## 哈斯图与覆盖关系 {#sec-sets-hasse}

若 $a\prec b$，而且找不到 $c$ 使 $a\prec c\prec b$，就称 $b$ **覆盖**（cover） $a$。有限偏序集的哈斯图只画覆盖关系，较大的元素放在上方。自反关系不用画环，沿上升路径已经能推出的关系也不用再连一条边。

![十二的正因数整除偏序，底部是 1，顶部是 12，中间两层分别为 2、3 与 4、6](../assets/figures/sets-hasse-divisors.svg) {#fig-sets-hasse caption="12 的正因数按整除关系排列。暂时遮住顶点 12，双圈标出的 4 和 6 就是剩余集合中的两个极大元。"}

::: example {#ex-sets-hasse-read title="没有直接连线，仍可能可比"}
在 @ref(fig-sets-hasse) 中，从 $2$ 沿 $2\to4\to12$ 可以一直向上走到 $12$，因此 $2\mid12$。图中省略了 $2$ 到 $12$ 的直连线。

从 $3$ 到 $4$ 却没有一直向上的路径。虽然 $4$ 画得更高，仍不能推出 $3\mid4$。从 $3$ 上到 $6$ 再下到 $2$ 的走法也不能用来比较 $3$ 和 $2$。
:::

**链**是其中任意两个元素都能比较的子集，如 $\left\{1,2,6,12\right\}$。**反链**（antichain）中任意两个不同元素都不可比，如 $\left\{3,4\right\}$。判断反链时，元素不必在同一高度。

## 极大元、最大元与上确界 {#sec-sets-bounds}

固定偏序集 $\left(P,\preceq\right)$ 和子集 $S\subseteq P$。先圈出正在研究的 $S$，再问候选元素是否必须在圈内。

::: table {#tab-sets-bounds caption="四种容易混淆的上端概念"}
| 名称 | 候选位置 | 需要检查什么 |
| --- | --- | --- |
| 极大元 | $m\in S$ | $S$ 中找不到严格大于 $m$ 的元素 |
| 最大元 | $m\in S$ | 每个 $x\in S$ 都满足 $x\preceq m$ |
| 上界 | $u\in P$ | 每个 $x\in S$ 都满足 $x\preceq u$ |
| 上确界 $\sup S$ | $u\in P$ | 它是上界，且不大于任何其他上界 |
:::

把比较方向反过来，就得到极小元、最小元、下界和下确界 $\inf S$。下确界是所有下界中的最大元。

::: example {#ex-sets-maximal-divisors title="极大元与最大元的区别"}
在 $P=D$ 中取 $S=\left\{1,2,3,4,6\right\}$，仍按整除比较。

**在 $S$ 内找**　$4$ 与 $6$ 都没有严格更大的后继，所以都是极大元。但 $4$ 不整除 $6$，$6$ 也不整除 $4$。没有一个元素能被 $S$ 的所有元素整除，所以不存在最大元。

**在 $P$ 内找**　$12$ 是 $4$ 与 $6$ 的公共倍数，也是 $S$ 在 $D$ 中唯一的上界。因此 $\sup S=12$，尽管 $12\notin S$。

若连环境集合也改成 $S$，就没有上界了。说某个集合有上确界，必须先说明在哪个偏序集中寻找。
:::

::: proposition {#prop-sets-greatest title="最大元存在时的唯一性"}
若 $S$ 有最大元 $m$，则 $m$ 是唯一的极大元，且 $m=\sup S$。
:::

::: proof
**极大性**　若 $m\preceq x$ 且 $x\in S$，由最大性又有 $x\preceq m$。反对称性给出 $x=m$。

**唯一性**　任一不同于 $m$ 的 $x\in S$ 都满足 $x\prec m$，所以不可能是极大元。

**最小上界**　$m$ 本身是上界。对任一上界 $u$，因为 $m\in S$，必有 $m\preceq u$。这就是上确界的定义。
:::

::: example {#ex-sets-sup-inf title="开区间有确界却没有端点"}
在通常的实数序中取 $S=\left(0,1\right)$。$1$ 是上界。若 $0\leq u<1$，则 $\left(u+1\right)/2$ 是区间内比 $u$ 大的点。若 $u<0$，取 $1/2$ 即可。因此没有比 $1$ 更小的上界。

同样，$0$ 是下界。若 $0<v\leq1$，则 $v/2$ 属于 $S$ 且小于 $v$。若 $v>1$，取 $1/2$ 即可。故 $\inf S=0$。

两个确界都不属于 $S$。由 @ref(prop-sets-greatest) 及其对偶结论，$S$ 没有最大元和最小元。实数的确界原理保证非空有上界的实数子集总有实数上确界。
:::

## 格与完备格 {#sec-sets-lattices}

::: definition {#def-sets-lattice title="格与完备格"}
若非空偏序集 $L$ 中任意两个元素 $a,b$ 都有上确界与下确界，就称 $L$ 为**格**。记

$$
\begin{aligned}
a\lor b&=\sup\left\{a,b\right\},\\
a\land b&=\inf\left\{a,b\right\}.
\end{aligned}
$$ {numbered=false}

这两个运算分别称为并与交。若 $L$ 的每个子集都有上下确界，包括空集和无限子集，则称 $L$ 为**完备格**（complete lattice）。
:::

::: example {#ex-sets-meet-join title="从图中读出最大公因数与最小公倍数"}
在 $D$ 中取 $2,3$。从这两点分别向上走，共同能到达 $6,12$，其中 $6\mid12$。向下走，共同能到达的只有 $1$。所以 $2\lor3=6$，$2\land3=1$。

对任意正整数，整除序下的上界是公倍数，下界是公因数。最小公倍数整除所有公倍数，最大公因数能被所有公因数整除，因此

$$
\begin{aligned}
a\lor b&=\lcm\left(a,b\right),\\
a\land b&=\gcd\left(a,b\right).
\end{aligned}
$$ {numbered=false}

正整数在整除序下构成格，却不是完备格。任何正整数 $m$ 都不能被 $m+1$ 整除，所以整个正整数集没有上界。
:::

::: example {#ex-sets-complete-power title="幂集的完备格结构"}
在 $\mathcal P\left(X\right)$ 中按包含比较。给定任意子族 $\mathcal S$，每个成员都包含在它们的并集中。而任何包含全部成员的集合也必须包含它们的并集。因此并集是最小上界。

交集包含于每个成员中，任何下界的元素又必须同时属于每个成员，故交集是最大下界。于是

$$
\begin{aligned}
\sup\mathcal S&=\bigcup_{A\in\mathcal S} A,\\
\inf\mathcal S&=\bigcap_{A\in\mathcal S} A.
\end{aligned}
$$ {numbered=false}

若 $\mathcal S$ 为空族，每个子集都同时是它的上界和下界，因此空并为 $\emptyset$，空交为 $X$。这里指定全集 $X$ 至关重要。
:::

### 从格到布尔代数

若一个格有最小元 $\bot$ 和最大元 $\top$，则称它为**有界格**（bounded lattice）。若 $a\land b=\bot$ 且 $a\lor b=\top$，则称 $b$ 为 $a$ 的**补元**（complement）。

幂集按包含关系构成有界格。并与交互相分配，每个 $A$ 都能找到补集 $A^c$，使两者的交为最小元 $\emptyset$，并为最大元 $X$。这些性质给出 @ref(def-sets-boolean) 中的布尔代数结构。

::: example {#ex-sets-no-complement title="有最大元与最小元，仍可能没有补元"}
回到 $D$。若 $2$ 有补元 $b$，则需要 $\gcd\left(2,b\right)=1$ 且 $\lcm\left(2,b\right)=12$。第一个条件把 $b$ 限制为 $1$ 或 $3$，但相应的最小公倍数分别是 $2$ 与 $6$。因此这个格中 $2$ 没有补元。
:::

## 随堂练习 {#sec-sets-orders-review}

::: exercise {#ex-sets-order-review title="同一个集合，两种比较规则"}
取 $S=\left\{2,3,4\right\}\subseteq D$。分别按通常大小和整除比较，求 $S$ 的极大元、最大元、在 $D$ 中的上确界与下确界。
:::

::: solution {fold="closed"}
按通常大小比较，$4$ 是唯一极大元，也是最大元和上确界。最小元 $2$ 就是下确界。

按整除比较，$2\mid4$，而 $3,4$ 互不可比，所以极大元是 $3,4$，最大元不存在。三个数的最小公倍数为 $12$，最大公因数为 $1$，故上确界为 $12$，下确界为 $1$。
:::

可继续做 @ref(ex-sets-42)（绘制哈斯图）、@ref(ex-sets-44)（上下确界）与 @ref(ex-sets-49)（链与反链）。
