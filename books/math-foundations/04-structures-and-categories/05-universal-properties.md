---
id: ch-cat-universal
title: 泛性质与基本构造
---

# 泛性质与基本构造

登记出勤时，一张表记每位同学所在的小组，另一张表记每位同学选的时段。想把两张表合在一起，要求读第一列能还原小组，读第二列能还原时段。这样的合表方法有几种？

## 从合表到积 {#sec-cat-product}

::: example {#ex-cat-records title="两列数据决定一条记录"}
取 $X=\left\{a,b\right\}$，小组集合 $A=\left\{r,s\right\}$，时段集合 $B=\left\{1,2\right\}$。给定 $f\colon X\to A$ 和 $g\colon X\to B$。

| 同学 | $f$ 给出小组 | $g$ 给出时段 | 合表后的 $h$ |
| --- | --- | --- | --- |
| $a$ | $r$ | $1$ | $\left(r,1\right)$ |
| $b$ | $r$ | $2$ | $\left(r,2\right)$ |

$A\times B$ 包含四种可能记录。即使本次只用到两种，也能为每位同学唯一确定一行。要是只允许表中出现的两种，下次有人选 $s$ 组时就无法记录了。
:::

这里有两个要求。任何来源、任何两列都能合表，而且指定两列后整张表就确定了。把这两个要求写成箭头语言，就得到积的**泛性质**（universal property） [@leinster-basic]。

::: definition {#def-cat-product title="两个对象的积"}
在范畴 $\mathcal C$ 中，$A,B$ 的一个**积**由对象 $P$ 和两个投影 $p\colon P\to A$、$q\colon P\to B$ 组成。对每个对象 $X$ 和每对态射 $f\colon X\to A$、$g\colon X\to B$，都存在唯一的态射 $h\colon X\to P$ 满足

$$
p\circ h=f,\qquad q\circ h=g.
$$ {#eq-cat-product}

记这个 $h$ 为 $\left\langle f,g\right\rangle$。
:::

![积的泛性质，虚线从 X 指向 P，两侧分别投影到 A 和 B](../assets/figures/cat-product.svg) {#fig-cat-product caption="先固定 P 和两个投影。每次给出 X、f、g 后，虚线箭头必须存在且唯一。"}

::: theorem {#thm-cat-set-product title="笛卡尔积满足积的泛性质"}
在 $\mathbf{Set}$ 中，$A\times B$ 连同两个坐标投影是 $A,B$ 的积。
:::

::: proof
**存在性**　令 $h\left(x\right)=\left(f\left(x\right),g\left(x\right)\right)$。取第一坐标得到 $f\left(x\right)$，取第二坐标得到 $g\left(x\right)$，所以两条等式成立。

**唯一性**　若 $k$ 也满足两条等式，则 $k\left(x\right)$ 的第一坐标必须为 $f\left(x\right)$，第二坐标必须为 $g\left(x\right)$。有序对由这两个坐标确定，故对所有 $x$ 都有 $k\left(x\right)=h\left(x\right)$，即 $k=h$。
:::

::: example {#ex-cat-product-fails title="积的唯一性条件"}
沿用 @ref(ex-cat-records) 中的两位同学与两张表。若记录改成三元组 $(u,v,t)$，其中备注位 $t\in\{0,1\}$ 可以任选，两个投影仍只读前两列。对任意给定的 $f,g$，所有可能的合表方式都可写成

$$
h(x)=\bigl(f(x),g(x),t(x)\bigr),
\qquad t\colon X\to\{0,1\}.
$$ {numbered=false}

取 $t$ 恒为零，总能得到一个解。当 $X$ 有两位同学时，各自的备注可独立选择，所以共有 $2^2=4$ 个解。只要有一组输入使解不唯一，这个候选对象就不满足泛性质。

反过来，若从原来的 $A\times B$ 中删去 $(r,1)$，同学 $a$ 需要的记录就不存在。这一次连一个解也没有。对同一组数据，完整记录、缺一行、多一列的解数依次为 $1,0,4$。
:::

## 积在唯一同构意义下的唯一性 {#sec-cat-unique}

::: theorem {#thm-cat-product-unique title="积在保持投影的唯一同构下确定"}
设 $\left(P,p,q\right)$ 和 $\left(P',p',q'\right)$ 都是 $A,B$ 的积。存在唯一的同构 $u\colon P\to P'$ 满足 $p'\circ u=p$、$q'\circ u=q$。
:::

::: proof
把 $P$ 作为测试对象，给 $P'$ 输入两条投影 $p,q$。由 $P'$ 的泛性质，得到唯一满足要求的 $u$。反过来，给 $P$ 输入 $p',q'$，得到 $v\colon P'\to P$。

看 $v\circ u$ 的第一条投影。

$$
\begin{aligned}
p\circ\left(v\circ u\right)
&=\left(p\circ v\right)\circ u\\
&=p'\circ u\\
&=p.
\end{aligned}
$$ {numbered=false}

第二条同理得到 $q$。恒等态射 $1_P$ 也给出这两条投影。由 $P$ 的唯一性，$v\circ u=1_P$。交换两者又得 $u\circ v=1_{P'}$，故 $u$ 是同构。
:::

::: example {#ex-cat-coordinate-swap title="调整列的先后顺序"}
也可用 $B\times A$ 保存同样的两列，只要约定读第二列取 $A$，读第一列取 $B$。保持投影的同构只能把 $\left(a,b\right)$ 送到 $\left(b,a\right)$。这四条记录可以按 $4!=24$ 种方式与目标的四条记录一一配对。每种配对都是双射，但只有交换坐标的那一种同时保持两个投影。例如若把 $(r,1)$ 送到 $(2,r)$，读第二列仍能还原小组 $r$，读第一列却会把时段 $1$ 错读成 $2$。
:::

## 不同范畴中的积 {#sec-cat-meet}

::: example {#ex-cat-gcd title="整除偏序中的积"}
在 @ref(ex-cat-order-category) 的范畴里，取对象 $12,18$。投影 $P\to12$ 和 $P\to18$ 表示 $P$ 是公因数。任意公因数 $X$ 都要有箭头 $X\to P$，即 $X$ 必须整除 $P$。由于两对象间至多一条箭头，唯一性自动成立。

因此积就是最大公因数 $6$。公因数 $3$ 虽然也有两条投影，却无法接收从 $2$ 来的箭头。一般地，偏序范畴中的积就是最大下界，见 @ref(sec-sets-bounds)。
:::

::: example {#ex-cat-vector-product title="配对之后还要验证线性"}
在 $\mathbf{Vect}_K$ 中，取向量空间 $V,W$ 的笛卡尔积，逐坐标定义加法和数乘。对线性映射 $f\colon U\to V$ 和 $g\colon U\to W$，沿用配对公式。对任意标量 $c$ 和向量 $x,y$，有

$$
\begin{aligned}
h\left(cx+y\right)
&=\left(f\left(cx+y\right),g\left(cx+y\right)\right)\\
&=\left(cf\left(x\right)+f\left(y\right),cg\left(x\right)+g\left(y\right)\right)\\
&=ch\left(x\right)+h\left(y\right).
\end{aligned}
$$ {numbered=false}

两个投影按坐标定义，也保持线性。唯一性沿用集合中的证明。这样才验证了配对映射确实属于当前范畴。
:::

## 反转箭头得到余积 {#sec-cat-coproduct}

::: definition {#def-cat-coproduct title="余积"}
$A,B$ 的一个**余积**由对象 $S$ 和态射 $i\colon A\to S$、$j\colon B\to S$ 组成。对每个对象 $X$ 以及 $f\colon A\to X$、$g\colon B\to X$，都存在唯一的 $k\colon S\to X$ 使

$$
k\circ i=f,\qquad k\circ j=g.
$$ {numbered=false}
:::

![从 A 和 B 分别进入余积 S，再通过唯一的虚线箭头到达 X](../assets/figures/cat-coproduct.svg) {#fig-cat-coproduct caption="与积的图对照。两条箭头从不同来源进入余积，虚线箭头从余积出发，接到共同的目标。"}

在积的问题中，给定的两条态射有共同的源 $X$，待求的态射从 $X$ 指向积。在余积的问题中，给定的两条态射有共同的靶 $X$，待求的态射从余积指向 $X$。因此在 $\mathcal C$ 中给出一个余积，等价于在 $\mathcal C^{\mathrm{op}}$ 中给出一个积。

::: example {#ex-cat-tags title="两份名单都出现了编号 1"}
令 $A=\left\{1,2\right\}$，$B=\left\{1,3\right\}$。两边的编号 $1$ 属于不同的登记系统。若要求 $f\left(1\right)=0$ 而 $g\left(1\right)=1$，普通并集上的函数就得给同一个输入两个值。

改用 @ref(sec-sets-family-products) 中的不交并 $A\sqcup B$，用两条典范映射 $i(a)=(0,a)$ 和 $j(b)=(1,b)$ 标明来源。对任意集合 $A,B$ 和任意函数 $f\colon A\to X$、$g\colon B\to X$，定义 $k\colon A\sqcup B\to X$ 如下。

$$
\begin{aligned}
k\left(0,a\right)&=f\left(a\right),\\
k\left(1,b\right)&=g\left(b\right).
\end{aligned}
$$ {numbered=false}

每个输入恰好匹配一条规则，所以函数存在。这些规则覆盖整个不交并，任何满足要求的函数在每个输入上都与它一致，所以它唯一。这也证明了任意两个集合的不交并是它们的余积。
:::

### 保持两条典范映射的同构

设 $(S,i,j)$ 和 $(S',i',j')$ 都是 $A,B$ 的余积。由 $S$ 的泛性质，取目标为 $S'$，得到唯一的 $u\colon S\to S'$ 满足 $u\circ i=i'$、$u\circ j=j'$。同理由 $S'$ 的泛性质得到 $v\colon S'\to S$ 满足 $v\circ i'=i$、$v\circ j'=j$。

$$
\begin{aligned}
(v\circ u)\circ i&=v\circ i'=i,\\
(v\circ u)\circ j&=v\circ j'=j.
\end{aligned}
$$ {numbered=false}

恒等态射 $1_S$ 也满足这两个等式。由 $S$ 的唯一性得 $v\circ u=1_S$。交换两个余积的角色得 $u\circ v=1_{S'}$。因此 $u$ 是同构，而且保持两条典范映射的同构只有这一个。

## 空积与终对象 {#sec-cat-terminal}

若合表时没有任何列，每个对象 $X$ 都只需指向一个固定对象，并且只能有一种指法。这样的对象叫**终对象**（terminal object），也称空积。反过来，从一个固定对象到每个 $X$ 都恰有一条箭头，这个固定对象就叫**始对象**（initial object），也称空余积。

| 范畴 | 始对象 | 终对象 | 二元积 | 二元余积 |
| --- | --- | --- | --- | --- |
| 集合与函数 | 空集 | 任意单元素集 | 笛卡尔积 | 不交并 |
| 偏序看成的范畴 | 最小元 | 最大元 | 最大下界 | 最小上界 |
| 正整数按整除排列 | $1$ | 不存在 | 最大公因数 | 最小公倍数 |

偏序一行中的对象只在相应界存在时才有。正整数中任给候选终对象 $n$，都没有 $2n\to n$，所以不能假定每个范畴都有终对象。

::: exercise {#ex-cat-empty title="集合范畴的终对象"}
空集到自身恰有一个函数。这是否足以说明它是终对象？为什么单元素集满足要求？
:::

::: solution {fold="closed"}
还要检查所有其他来源。单元素集没有到空集的函数，所以空集不满足要求。反之，对任意集合 $X$，每个元素都只能送到单元素集里的唯一元素。即使 $X$ 为空也恰有一个空函数。
:::
