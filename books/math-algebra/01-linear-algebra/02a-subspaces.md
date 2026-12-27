---
id: ch-la-subspaces
title: "线性子空间"
---

# 线性子空间

开篇两台仪器的读数由 $x+2y$ 和 $2x+4y$ 给出。假设两组输入都让仪器读零，把它们相加后读数仍为零。若两组输入都让第一台读出 $3$，相加后读数就变成 $6$。这个差别给出了判断子空间的办法。

## 子空间判别法 {#sec-la-subspaces}

::: definition {#def-la-subspace title="线性子空间"}
若 $W\subseteq V$ 在原来的加法、数乘和标量域下自身构成线性空间，就称 $W$ 是 $V$ 的线性子空间（linear subspace），简称子空间。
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

一般地，设 $A\in\FF^{m\times n}$，$b\in\FF^m$。齐次解集 $W$ 含零向量，且 $u,v\in W$ 时，$A\left(\alpha u+\beta v\right)=\alpha Au+\beta Av=0$，故 $W$ 是子空间。若 $Ap=b$，则

$$
\begin{aligned}
Ax=b&\quad\Leftrightarrow\quad A\left(x-p\right)=0\\
&\quad\Leftrightarrow\quad x\in p+W.
\end{aligned}
$$ {numbered=false}

子空间的平移 $p+W=\left\{p+w:w\in W\right\}$ 称为**仿射子空间**（affine subspace）。若 $p\in W$，则 $p+W=W$。反过来，若 $p+W$ 是线性子空间，就含有零向量，于是 $-p\in W$，故 $p\in W$。方程组无解时，不能选取特解 $p$。

## 从几个向量生成子空间 {#sec-la-span}

::: definition {#def-la-span-indep title="线性组合、张成空间与线性无关"}
设 $\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_k \in V$。

1. 形如 $\displaystyle \sum_{i=1}^k c_i \mathbf{v}_i$（$c_i \in \FF$）的向量称为该向量组的线性组合（Linear Combination）。

2. 全部线性组合构成的集合称为它们的张成空间（Span）：

$$
\begin{aligned}
&\Span\left(\mathbf v_1,\ldots,\mathbf v_k\right)\\
&=\left\{\sum_{i=1}^k c_i\mathbf v_i\;\middle|\;c_i\in\FF\right\}.
\end{aligned}
$$ {numbered=false}

它是包含 $\left\{\mathbf{v}_1, \dots, \mathbf{v}_k\right\}$ 的最小子空间。

3. 若线性方程 $c_1 \mathbf{v}_1 + c_2 \mathbf{v}_2 + \dots + c_k \mathbf{v}_k = \mathbf{0}$ 仅有零解 $c_1 = c_2 = \dots = c_k = 0$，则称该向量组线性无关（Linearly Independent）；否则称其线性相关（Linearly Dependent）。
:::

为什么张成空间最小？它含零向量，两组线性组合再按 $a,b$ 组合，第 $i$ 项的系数变为 $ac_i+bd_i$，故仍在其中。另一方面，每个包含原向量组的子空间都对有限次加法与数乘封闭，因而必须包含整个张成空间。

无穷向量组的张成空间也只取**有限**线性组合。若每个有限子组均线性无关，就称整个向量组线性无关。空和约定为零向量，故空向量组线性无关，张成零子空间。

::: example {#ex-la-span-plane title="添加向量对张成空间的影响"}
取 $u=\left(1,2\right)$。加入 $2u$，任意组合 $au+b\left(2u\right)=\left(a+2b\right)u$ 仍在原直线上。改为加入 $v=\left(-2,1\right)$，先算 $u-2v=\left(5,0\right)$ 和 $2u+v=\left(0,5\right)$。两个坐标轴上的向量都能得到，它们相加就能覆盖整个平面。
:::

## 交、和与直和 {#sec-la-sum}

两个子空间的交 $U\cap W$ 含零向量，且其中任意两向量的线性组合同时属于 $U$ 和 $W$，故交是子空间。定义两者的**和**（sum）为 $U+W=\left\{u+w:u\in U,w\in W\right\}$。它含零向量，并且

$$
\begin{aligned}
&a\left(u_1+w_1\right)+b\left(u_2+w_2\right)\\
&=\left(au_1+bu_2\right)+\left(aw_1+bw_2\right).
\end{aligned}
$$ {numbered=false}

右边两项分别属于 $U$ 和 $W$，所以和也是子空间。令其中一个加数为零，可见和包含两者。任何包含两者的子空间都含有所有的 $u+w$，所以和是包含两者的最小子空间。

::: example {#ex-la-axes-sum title="两条坐标轴的并与和"}
设 $U$ 为横轴，$W$ 为纵轴。它们的并漏掉了 $\left(2,1\right)$，尽管 $\left(2,0\right)$ 和 $\left(0,1\right)$ 都在并集中。它们的和却包含整个平面，而且每一点的分解都是唯一的。
:::

![横轴与纵轴的并、和以及点的唯一分解](../assets/figures/la-direct-sum.svg) {#fig-la-direct-sum caption="左图只能在两条轴中选一条。右图可以沿两条轴各走一段，到达平面上的任意点。"}

::: proposition {#prop-la-direct-sum title="直和与唯一分解"}
$U+W$ 中每个向量的分解唯一，当且仅当 $U\cap W=\{\mathbf 0\}$。此时称这个和为**直和**（direct sum），记作 $U\oplus W$。
:::

::: proof
若 $u+w=u'+w'$，则 $u-u'=w'-w$ 同时属于两个子空间。交只有零向量时，两部分分别相等。反过来，若交中有非零向量 $z$，那么 $z=z+0=0+z$ 给出了两种不同分解。
:::

::: exercise {#ex-la-decompose title="直和与正交直和"}
取 $U=\Span\left(\left(1,0\right)\right)$、$W=\Span\left(\left(1,1\right)\right)$。把 $\left(3,2\right)$ 分解成两部分，说明分解是否唯一，并判断两个子空间是否正交。
:::

::: solution {fold="closed"}
$\left(3,2\right)=\left(1,0\right)+2\left(1,1\right)$。公共向量的第二分量只能为零，由此第一分量也为零。交只有原点，分解唯一。两个方向的点积是 $1$，所以直和不要求垂直。
:::
