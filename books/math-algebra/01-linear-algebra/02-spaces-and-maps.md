---
id: ch-la-spaces
title: "线性空间（向量空间）"
---

# 线性空间（向量空间）

把两个位移相加，会得到一个新位移。把两段声音叠加，会得到一段新声音。如果用函数 $f(t)$ 和 $g(t)$ 记录声压，那么同一时刻的声压就是 $f(t)+g(t)$。把振幅减半就得到 $\tfrac12 f(t)$。

位移可以画成箭头，声压记录是一整条曲线。我们能对它们做同样的两件事，**相加**和**乘一个数**。线性代数把这两种运算及其规律单独拿出来研究 [@axler-ladw]。

## 什么是线性空间 {#sec-la-vector-spaces}

先选定允许用来做数乘的数，称为**标量**。本篇主要使用实数域 $\RR$，遇到复数域 $\CC$ 会特别说明。集合、标量域和运算都要指明，才能判断一个对象是不是线性空间。

::: definition {#def-la-vec-space title="线性空间与向量空间"}
设 $V$ 为非空集合，$\FF$ 为数域（通常取 $\RR$ 或 $\CC$）。若在 $V$ 上定义了向量加法 $\left(\mathbf{u}, \mathbf{v}\right) \mapsto \mathbf{u} + \mathbf{v}$ 与标量乘法 $\left(a, \mathbf{v}\right) \mapsto a\mathbf{v}$，且对任意 $\mathbf{u}, \mathbf{v}, \mathbf{w} \in V$ 及 $a, b \in \FF$ 满足@ref(tab-la-vs-axioms) 所列的十条公理，则称 $V$ 为域 $\FF$ 上的**线性空间**（linear space），也叫**向量空间**（vector space）。集合中的元素统称为向量。
:::

::: table {#tab-la-vs-axioms caption="向量空间的十条基本公理"}
| **公理名称** | **数学表达式** |
| --- | --- |
| 加法封闭性 | $\mathbf{u} + \mathbf{v} \in V$ |
| 数乘封闭性 | $a\mathbf{v} \in V$ |
| 加法交换律 | $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$ |
| 加法结合律 | $\left(\mathbf{u} + \mathbf{v}\right) + \mathbf{w} = \mathbf{u} + \left(\mathbf{v} + \mathbf{w}\right)$ |
| 零向量存在性 | 存在 $\mathbf{0} \in V$ 使 $\mathbf{v} + \mathbf{0} = \mathbf{v}$ |
| 加法逆元存在性 | 对每个 $\mathbf{v} \in V$ 存在 $-\mathbf{v} \in V$ 使 $\mathbf{v} + \left(-\mathbf{v}\right) = \mathbf{0}$ |
| 数乘结合律 | $a\left(b\mathbf{v}\right) = \left(ab\right)\mathbf{v}$ |
| 数乘单位元 | $1\mathbf{v} = \mathbf{v}$ |
| 数乘对向量分配律 | $a\left(\mathbf{u} + \mathbf{v}\right) = a\mathbf{u} + a\mathbf{v}$ |
| 数乘对标量分配律 | $\left(a + b\right)\mathbf{v} = a\mathbf{v} + b\mathbf{v}$ |
:::

十条规则可以分成三组来核对。先检查运算的结果是否还在集合中，再检查加法是否允许调换顺序、重新分组和相消，最后检查数乘和加法能否配合使用。

::: proposition {#prop-la-zero-laws title="零标量、零向量与加法逆元"}
在任意线性空间中，零向量唯一，且 $0v=\mathbf 0$、$a\mathbf 0=\mathbf 0$、$(-1)v=-v$。
:::

::: proof
若 $z,z'$ 都是零向量，则 $z=z+z'=z'$。由分配律，$0v=(0+0)v=0v+0v$，两边加上 $0v$ 的加法逆元即得 $0v=\mathbf 0$。同理，从 $a(\mathbf 0+\mathbf 0)=a\mathbf 0$ 得 $a\mathbf 0=\mathbf 0$。最后，$v+(-1)v=(1-1)v=\mathbf 0$，所以 $(-1)v$ 正是 $v$ 的加法逆元。
:::

## 哪些对象可以当向量 {#sec-la-vector-examples}

::: example {#ex-la-function-pointwise title="多项式相加时，向量在哪里？"}
设 $p(t)=1+t$，$q(t)=1-t$。先在每个输入处算 $2p(t)+q(t)$，得到 $3+t$。也可以先把常数项和一次项的系数分别相加，得到 $(3,1)$，再写回 $3+t$。这里的向量是整个多项式，$(3,1)$ 是它按 $1,t$ 的顺序列出的坐标。
:::

![相加同一输入处的函数值与相加对应系数得到同一个多项式](../assets/figures/la-polynomials.svg) {#fig-la-polynomials caption="在 t = 1 处，两个加数的值分别为 4 和 0。对每一个 t 都这样相加，就得到右边的整条直线。"}

| 集合 | 怎样相加、数乘 | 零向量 |
| --- | --- | --- |
| $\RR^3$ | 分别对三个分量运算 | $(0,0,0)$ |
| $\RR^{2\times 2}$ | 分别对四个位置运算 | 全零矩阵 |
| $P_2(\RR)$，次数不超过 2 的多项式（含零多项式） | 对应系数相加或同乘标量 | 零多项式 |
| $C([0,1],\RR)$，连续实函数 | 对每个输入分别运算 | 恒为零的函数 |

例如，连续函数的和以及实数倍仍然连续。其余运算规律逐点归结为实数运算规律。采样时要区分**函数本身**和它的样本。函数 $t(1-t)$ 和零函数在两个端点取值相同，在中点却不同。

::: example {#ex-la-exact-degree title="为什么要说次数不超过 2？"}
次数恰为 2 的多项式 $t^2+t$ 和 $-t^2$ 相加只剩 $t$。这个集合对加法不封闭，乘以零也会离开集合。允许低次项和零多项式后，这两个问题都消失了。
:::

## 标量域改变了什么 {#sec-la-scalars}

::: example {#ex-la-complex-field title="从 1 出发，能否得到虚数单位？"}
只许乘实数时，$1$ 的倍数落在实轴上。再加一个方向 $\mathrm i$，才能写出任意 $a+b\mathrm i$。若允许乘复数，直接用 $a+b\mathrm i$ 乘 $1$ 就够了。于是同一个集合 $\CC$ 在实数域上是二维的，在复数域上是一维的。维数的严格定义见 @ref(def-la-basis-dim)。
:::

![实数倍只能覆盖实轴，复数倍可以覆盖整个复平面](../assets/figures/la-scalars.svg) {#fig-la-scalars caption="两幅图都从复数 1 出发。着色部分表示允许的标量倍数，目标点都是 2 + i。"}

线性空间的公理没有规定长度和夹角。在有限维实线性空间上再选定内积，就得到**欧氏空间**。例如 $\RR^2$ 上的标准点积给出熟悉的长度与垂直关系，详见 @ref(sec-la-inner-product)。接下来依次研究 @ref(ch-la-subspaces, text="线性子空间")、@ref(ch-la-bases, text="基与坐标") 和 @ref(ch-la-maps, text="线性映射")。换基的两条计算路线见 @ref(ex-la-basis-similarity)，对偶基见 @ref(ex-la-dual-readings)。

::: exercise {#ex-la-monic title="首一多项式能组成线性空间吗？"}
实系数首一二次多项式全体在通常运算下能组成实线性空间吗？若只观察两个这样的多项式的差，会得到什么集合？
:::

::: solution {fold="closed"}
不能。首项系数固定为 $1$，乘以零就离开集合。作差会消去二次项，得到 $P_1(\RR)$ 中的元素。反过来，任意 $p\in P_1(\RR)$ 都可写成 $(t^2+p)-t^2$。
:::
