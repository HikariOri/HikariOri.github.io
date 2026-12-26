---
id: ch-la-subspaces
title: "线性子空间"
---

# 线性子空间

开篇两台仪器的读数由 $x+2y$ 和 $2x+4y$ 给出。假设两组输入都让仪器读零，把它们相加后读数仍为零。若两组输入都让第一台读出 $3$，相加后读数就变成 $6$。这个差别给出了判断子空间的办法。

## 子空间判别法 {#sec-la-subspaces}

::: definition {#def-la-subspace title="线性子空间"}
若 $W\subseteq V$ 在原来的加法、数乘和标量域下自身构成线性空间，就称 $W$ 是 $V$ 的线性子空间，简称子空间。
:::

::: theorem {#thm-la-subspace-test title="子空间判别法"}
$W$ 是子空间，当且仅当 $W$ 非空，并且对任意 $u,v\in W$ 及标量 $a,b$ 都有 $au+bv\in W$。
:::

::: proof
必要性来自两种运算的封闭性。反过来，先取 $u\in W$，系数都取零就得到零向量。取系数 $-1,0$ 得到加法逆元，取 $1,1$ 或 $a,0$ 分别得到加法和数乘封闭性。其余等式从 $V$ 继承。
:::

::: example {#ex-la-line-subspace title="过原点直线与仿射直线"}
满足 $x+2y=0$ 的向量可以写成 $t\left(-2,1\right)^{\mathsf T}$。两个这样的向量相加，参数相加。乘以标量，参数也乘同一标量。取 $t=0$ 就得到零向量。

把右端改成 $3$，整条线平移了。零向量不再满足等式，两组解相加后左端还会变成 $6$。这条平移后的直线不构成子空间。
:::

![过原点的解直线与平移后的平行直线，标出一个特解以及共同的方向](../assets/figures/la-affine-lines.svg) {#fig-la-affine-lines caption="从原点沿同一方向移动得到齐次解，从特解 (1, 1) 出发得到右端为 3 的全部解。"}

一般地，若 $A p=b$，则 $A x=b$ 等价于 $A(x-p)=0$。记齐次解集为 $W$，全部解就写成 $p+W=\{p+w:w\in W\}$，称为**仿射子空间**（affine subspace）。当 $p\in W$ 时它恰好等于 $W$。方程不相容时解集为空，不能选择这样的 $p$。

## 从几个向量生成子空间 {#sec-la-span}

::: definition {#def-la-span-indep title="线性组合、张成空间与线性无关"}
设 $\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_k \in V$。

1. 形如 $\displaystyle \sum_{i=1}^k c_i \mathbf{v}_i$（$c_i \in \FF$）的向量称为该向量组的线性组合（Linear Combination）。

2. 全部线性组合构成的集合称为它们的张成空间（Span）：

$$
\Span\left(\mathbf{v}_1, \dots, \mathbf{v}_k\right) = \left\{\sum_{i=1}^k c_i \mathbf{v}_i \mid c_1, \dots, c_k \in \FF\right\}.
$$ {numbered=false}

它是包含 $\left\{\mathbf{v}_1, \dots, \mathbf{v}_k\right\}$ 的最小子空间。

3. 若线性方程 $c_1 \mathbf{v}_1 + c_2 \mathbf{v}_2 + \dots + c_k \mathbf{v}_k = \mathbf{0}$ 仅有零解 $c_1 = c_2 = \dots = c_k = 0$，则称该向量组线性无关（Linearly Independent）；否则称其线性相关（Linearly Dependent）。
:::

为什么张成空间最小？含有这些向量的子空间必须包含其所有线性组合，而线性组合再做线性组合仍是线性组合。

::: example {#ex-la-span-plane title="添加向量对张成空间的影响"}
取 $u=(1,2)$。加入 $2u$，任意组合 $au+b(2u)=(a+2b)u$ 仍在原直线上。改为加入 $v=(-2,1)$，先算 $u-2v=(5,0)$ 和 $2u+v=(0,5)$。两个坐标轴上的向量都能得到，它们相加就能覆盖整个平面。
:::

## 交、和与直和 {#sec-la-sum}

两个子空间 $U,W$ 的交 $U\cap W$ 包含同时满足两组约束的向量。它们的和 $U+W=\{u+w:u\in U,w\in W\}$ 包含从两边各取一个向量相加的所有结果。用 @ref(thm-la-subspace-test) 可验证交与和都是子空间。和也是包含两者的最小子空间。

::: example {#ex-la-axes-sum title="两条坐标轴的并与和"}
设 $U$ 为横轴，$W$ 为纵轴。它们的并漏掉了 $(2,1)$，尽管 $(2,0)$ 和 $(0,1)$ 都在并集中。它们的和却包含整个平面，而且每一点的分解都是唯一的。
:::

![横轴与纵轴的并、和以及点的唯一分解](../assets/figures/la-direct-sum.svg) {#fig-la-direct-sum caption="左图只能在两条轴中选一条。右图可以沿两条轴各走一段，到达平面上的任意点。"}

::: proposition {#prop-la-direct-sum title="直和与唯一分解"}
$U+W$ 中每个向量的分解唯一，当且仅当 $U\cap W=\{\mathbf 0\}$。此时把和记作 $U\oplus W$。
:::

::: proof
若 $u+w=u'+w'$，则 $u-u'=w'-w$ 同时属于两个子空间。交只有零向量时，两部分分别相等。反过来，若交中有非零向量 $z$，那么 $z=z+0=0+z$ 给出了两种不同分解。
:::

::: exercise {#ex-la-decompose title="直和与正交直和"}
取 $U=\Span((1,0))$、$W=\Span((1,1))$。把 $(3,2)$ 分解成两部分，并说明分解是否唯一。
:::

::: solution {fold="closed"}
$(3,2)=(1,0)+2(1,1)$。公共向量的第二分量只能为零，由此第一分量也为零。交只有原点，分解唯一。两个方向的点积是 $1$，所以直和不要求垂直。
:::
