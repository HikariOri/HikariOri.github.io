---
id: ch-la-projection
title: 内积、正交投影与最小二乘
---

# 内积、正交投影与最小二乘

两台仪器报出 $\left(1,7\right)$，但第二个读数按模型必须等于第一个的两倍。如果允许修正两个数，哪种修正使改动的平方和最小？本章先把「最近」写成正交条件，再由几何条件推出正规方程。

## 内积空间、正交与投影 {#sec-la-inner-product}

纯向量空间仅有线性结构，尚无长度与角度的概念。赋予向量空间一个内积，便可在其上重建全部欧几里得几何。

::: definition {#def-la-inner-product title="内积与内积空间"}
设 $V$ 为实数域 $\RR$ 上的向量空间。若映射 $\left\langle \cdot, \cdot \right\rangle \colon V \times V \to \RR$ 对任意 $\mathbf{u}, \mathbf{v}, \mathbf{w} \in V$ 与 $a, b \in \RR$ 满足：

1. 对称性：$\left\langle \mathbf{u}, \mathbf{v} \right\rangle = \left\langle \mathbf{v}, \mathbf{u} \right\rangle$；
2. 双线性：$\left\langle a\mathbf{u} + b\mathbf{v}, \mathbf{w} \right\rangle = a\left\langle \mathbf{u}, \mathbf{w} \right\rangle + b\left\langle \mathbf{v}, \mathbf{w} \right\rangle$（由对称性对第二变元亦线性）；
3. 正定性：$\left\langle \mathbf{v}, \mathbf{v} \right\rangle \geq 0$，且 $\left\langle \mathbf{v}, \mathbf{v} \right\rangle = 0 \iff \mathbf{v} = \mathbf{0}$，

则称 $\left\langle \cdot, \cdot \right\rangle$ 为实内积（Inner Product），称配备内积的向量空间为实内积空间（Inner Product Space）。内积自然诱导范数 $\left\lVert \mathbf{v} \right\rVert = \sqrt{\left\langle \mathbf{v}, \mathbf{v} \right\rangle}$。

复内积仍须正定，且满足共轭对称性 $\left\langle v,u\right\rangle=\overline{\left\langle u,v\right\rangle}$。本篇取第一变元线性，因而第二变元共轭线性。复坐标空间上的标准内积为 $\left\langle u,v\right\rangle=v^{\mathrm H}u$。采用相反约定时须相应调换投影系数中的两个变元。

:::

实坐标空间上的点积是内积。若 $M$ 实对称正定，则 $u^{\mathsf T}Mv$ 给出加权内积，见 @ref(ex-la-30)。

::: example {#ex-la-continuous-product title="积分内积中的连续性"}
取 $a<b$。在连续实函数空间 $C\left(\left[a,b\right],\RR\right)$ 中定义

$$
\left\langle f,g\right\rangle=\int_a^b f\left(t\right)g\left(t\right)\dif t.
$$ {numbered=false}

对称性和双线性由乘法与积分的性质得到。若 $f$ 在一点非零，由连续性，存在正长度子区间使 $\left|f\right|$ 在其上有正下界，故平方积分为正。若允许只在一个点取 $1$、其余点均取零的函数，平方积分为零就不能保证处处为零。
:::

### 柯西–施瓦茨不等式与诱导范数

内积空间中一切几何不等式的源头是柯西–施瓦茨不等式。

::: theorem {#thm-la-cauchy-schwarz title="柯西–施瓦茨不等式（Cauchy–Schwarz Inequality）"}
在任意实或复内积空间 $V$ 中，对一切 $\mathbf{u}, \mathbf{v} \in V$ 恒有

$$
\left\lvert \left\langle \mathbf{u}, \mathbf{v} \right\rangle \right\rvert \leq \left\lVert \mathbf{u} \right\rVert \left\lVert \mathbf{v} \right\rVert,
$$ {#eq-la-cauchy-schwarz}

且等号成立当且仅当 $\mathbf{u}$ 与 $\mathbf{v}$ 线性相关。
:::

::: proof
若 $\mathbf{v} = \mathbf{0}$，不等式两端均为 $0$，且 $\left\{\mathbf{u}, \mathbf{0}\right\}$ 线性相关，结论显然成立。现设 $\mathbf{v} \neq \mathbf{0}$，令标量 $\alpha = \left\langle \mathbf{u}, \mathbf{v} \right\rangle / \left\lVert \mathbf{v} \right\rVert^2$（采用对第一变元线性、第二变元共轭线性约定；若反之则取共轭，模长相同）。考察向量 $\mathbf{w} = \mathbf{u} - \alpha \mathbf{v}$，由内积的正定性得

$$
\begin{aligned}
0&\le\left\lVert u-\alpha v\right\rVert^2\\
&=\left\langle u-\alpha v,u\right\rangle\\
&=\left\lVert u\right\rVert^2-\alpha\overline{\left\langle u,v\right\rangle}\\
&=\left\lVert u\right\rVert^2-\frac{\left|\left\langle u,v\right\rangle\right|^2}{\left\lVert v\right\rVert^2}.
\end{aligned}
$$ {numbered=false}

第一个等号利用了 $\left\langle u-\alpha v,v\right\rangle=0$。移项并两端同乘 $\left\lVert \mathbf{v} \right\rVert^2 > 0$，立得 $\left\lvert \left\langle \mathbf{u}, \mathbf{v} \right\rangle \right\rvert^2 \leq \left\lVert \mathbf{u} \right\rVert^2 \left\lVert \mathbf{v} \right\rVert^2$，开方即得 @ref(eq-la-cauchy-schwarz)。等号成立当且仅当 $\left\lVert \mathbf{u} - \alpha \mathbf{v} \right\rVert = 0$，即 $\mathbf{u} = \alpha \mathbf{v}$，这等价于 $\mathbf{u}$ 与 $\mathbf{v}$ 线性相关。
:::

由此可直接验证诱导范数满足三角不等式：

$$
\begin{aligned}
&\left\lVert u+v\right\rVert^2\\
&=\left\lVert u\right\rVert^2+\left\lVert v\right\rVert^2+2\operatorname{Re}\left\langle u,v\right\rangle\\
&\le\left(\left\lVert u\right\rVert+\left\lVert v\right\rVert\right)^2.
\end{aligned}
$$ {numbered=false}

同时，在实内积空间中， @ref(eq-la-cauchy-schwarz) 保证了比值 $\left\langle \mathbf{u}, \mathbf{v} \right\rangle / \left(\left\lVert \mathbf{u} \right\rVert\left\lVert \mathbf{v} \right\rVert\right)$ 恒落于 $\left[-1, 1\right]$ 内，从而两非零向量间的夹角 $\theta = \arccos\left(\left\langle \mathbf{u}, \mathbf{v} \right\rangle / \left(\left\lVert \mathbf{u} \right\rVert\left\lVert \mathbf{v} \right\rVert\right)\right)$ 良定义。内积空间中的其余核心恒等式归纳于 @ref(tab-la-inner-inequalities)。

::: table {#tab-la-inner-inequalities caption="内积空间中的核心不等式与恒等式"}
| **名称** | **数学表达式** |
| --- | --- |
| 柯西–施瓦茨不等式 | $\left\lvert \left\langle \mathbf{u}, \mathbf{v} \right\rangle \right\rvert \leq \left\lVert \mathbf{u} \right\rVert\left\lVert \mathbf{v} \right\rVert$ |
| 三角不等式 | $\left\lVert \mathbf{u} + \mathbf{v} \right\rVert \leq \left\lVert \mathbf{u} \right\rVert + \left\lVert \mathbf{v} \right\rVert$ |
| 勾股定理（$\mathbf{u} \perp \mathbf{v}$） | $\left\lVert \mathbf{u} + \mathbf{v} \right\rVert^2 = \left\lVert \mathbf{u} \right\rVert^2 + \left\lVert \mathbf{v} \right\rVert^2$ |
| 平行四边形恒等式 | $\left\lVert \mathbf{u} + \mathbf{v} \right\rVert^2 + \left\lVert \mathbf{u} - \mathbf{v} \right\rVert^2 = 2\left(\left\lVert \mathbf{u} \right\rVert^2 + \left\lVert \mathbf{v} \right\rVert^2\right)$ |
| 帕塞瓦尔恒等式（标准正交基 $\left\{\mathbf{e}_i\right\}$） | $\displaystyle \left\lVert \mathbf{v} \right\rVert^2 = \sum_i \left\lvert \left\langle \mathbf{v}, \mathbf{e}_i \right\rangle \right\rvert^2$ |
:::

### 长度和距离可以反推内积吗 {#sec-la-metric-structure}

度量 $d$ 要求非负、对称，且仅在两点相同时为零，还须满足三角不等式。范数给出度量 $d\left(u,v\right)=\left\lVert u-v\right\rVert$，因而同时平移两点保持距离，同时缩放两点则按因子的绝对值缩放距离。反过来，在实直线上令任意两个不同点的距离均为 $1$，也满足度量公理，却不满足这个缩放规律。

![线性空间与度量空间的交叠区域中标出赋范空间及内积空间](../assets/figures/la-space-structures.png) {#fig-la-space-structures caption="按已给定的结构读图。内积诱导范数，范数诱导距离。即使同时给了线性运算和距离，两者也未必相容。"}

内积诱导的范数还满足平行四边形恒等式。展开内积有

$$
\begin{aligned}
&\left\lVert u+v\right\rVert^2+\left\lVert u-v\right\rVert^2\\
&=2\left\lVert u\right\rVert^2+2\left\lVert v\right\rVert^2.
\end{aligned}
$$ {numbered=false}

在 $\RR^2$ 取 $u=e_1,v=e_2$，若用 $1$ 范数，左边为 $8$，右边为 $4$。所以这个长度不能来自内积。反过来，若已知实范数由某个内积诱导，则展开两项的差即可恢复内积。

$$
\left\langle u,v\right\rangle
=\frac{\left\lVert u+v\right\rVert^2-\left\lVert u-v\right\rVert^2}{4}.
$$ {numbered=false}

### 标准正交基、Gram–Schmidt 正交化与正交投影

内积为零称为正交（orthogonal），记作 $u\perp v$。两两正交且各自范数为 $1$ 的基称为标准正交基（orthonormal basis）。设 $q_1,\ldots,q_n$ 是这样一组基。将 $v=\displaystyle\sum_i c_iq_i$ 与 $q_j$ 做内积，因 $\left\langle q_i,q_j\right\rangle=\delta_{ij}$，只剩一项 $c_j$。于是

$$
\begin{aligned}
v&=\sum_i\left\langle v,q_i\right\rangle q_i,\\
\left\lVert v\right\rVert^2&=\sum_i\left|\left\langle v,q_i\right\rangle\right|^2.
\end{aligned}
$$ {numbered=false}

第二式由第一式两端与 $v$ 做内积得到，即有限维的帕塞瓦尔恒等式。@ref(tab-la-inner-inequalities) 中的勾股定理与平行四边形恒等式分别由展开平方后消去交叉项得到。

在 $\RR^m$ 中将标准正交向量按列排成 $Q$，就有 $Q^{\mathsf T}Q=I_n$。特别地，三维中若三个标准正交向量满足 $w=u\times v$，就构成右手标准正交标架。

::: theorem {#thm-la-gram-schmidt title="Gram–Schmidt 正交化"}
设 $\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n$ 是内积空间 $V$ 中一组线性无关的向量。按如下递推公式依次定义：

$$
\begin{aligned}
u_k&=v_k-\sum_{i=1}^{k-1}\left\langle v_k,q_i\right\rangle q_i,\\
q_k&=u_k/\left\lVert u_k\right\rVert.
\end{aligned}
$$ {#eq-la-gram-schmidt}

则每一步均有 $\mathbf{u}_k \neq \mathbf{0}$，所得向量组 $\left\{\mathbf{q}_1, \dots, \mathbf{q}_n\right\}$ 构成一组标准正交向量组，且对每个 $k = 1, \dots, n$ 均满足

$$
\begin{aligned}
&\Span\left(\mathbf q_1,\dots,\mathbf q_k\right)\\
&=\Span\left(\mathbf v_1,\dots,\mathbf v_k\right).
\end{aligned}
$$ {numbered=false}
:::

::: proof
对 $k$ 施数学归纳法。当 $k = 1$ 时，由线性无关知 $\mathbf{v}_1 \neq \mathbf{0}$，故 $\mathbf{u}_1 = \mathbf{v}_1 \neq \mathbf{0}$，$\mathbf{q}_1 = \mathbf{v}_1 / \left\lVert \mathbf{v}_1 \right\rVert$ 是单位向量且 $\Span\left(\mathbf{q}_1\right) = \Span\left(\mathbf{v}_1\right)$。

设命题对 $k - 1$ 成立，即 $\left\{\mathbf{q}_1, \dots, \mathbf{q}_{k-1}\right\}$ 为 $\Span\left(\mathbf{v}_1, \dots, \mathbf{v}_{k-1}\right)$ 的标准正交基。首先检验 $\mathbf{u}_k \neq \mathbf{0}$：若 $\mathbf{u}_k = \mathbf{0}$，则 $\displaystyle \mathbf{v}_k = \sum_{i=1}^{k-1} \left\langle \mathbf{v}_k, \mathbf{q}_i \right\rangle\mathbf{q}_i \in \Span\left(\mathbf{q}_1, \dots, \mathbf{q}_{k-1}\right) = \Span\left(\mathbf{v}_1, \dots, \mathbf{v}_{k-1}\right)$，这与 $\left\{\mathbf{v}_1, \dots, \mathbf{v}_k\right\}$ 线性无关矛盾，故 $\left\lVert \mathbf{u}_k \right\rVert > 0$ 且 $\mathbf{q}_k$ 良定义并满足 $\left\lVert \mathbf{q}_k \right\rVert = 1$。其次，对任意 $1 \leq j \leq k - 1$，利用归纳假设 $\left\langle \mathbf{q}_i, \mathbf{q}_j \right\rangle = \delta_{ij}$ 计算内积：

$$
\begin{aligned}
\left\langle u_k,q_j\right\rangle
&=\left\langle v_k,q_j\right\rangle\\
&\quad-\sum_{i=1}^{k-1}\left\langle v_k,q_i\right\rangle\delta_{ij}\\
&=0.
\end{aligned}
$$ {numbered=false}

从而 $\mathbf{q}_k \perp \mathbf{q}_j$。最后，由 @ref(eq-la-gram-schmidt) 知 $\mathbf{q}_k$ 是 $\mathbf{v}_k$ 与 $\mathbf{q}_1, \dots, \mathbf{q}_{k-1}$ 的线性组合，故 $\Span\left(\mathbf{q}_1, \dots, \mathbf{q}_k\right) \subseteq \Span\left(\mathbf{v}_1, \dots, \mathbf{v}_k\right)$；反之移项可见 $\mathbf{v}_k$ 亦属于 $\Span\left(\mathbf{q}_1, \dots, \mathbf{q}_k\right)$，故两张成空间相等。归纳完成。
:::

Gram–Schmidt 过程不仅证明了任意有限维内积空间都存在标准正交基，而且其系数矩阵直接给出矩阵的 QR 分解（@ref(sec-la-lu-qr-chol)）。

::: example {#ex-la-gs-pair title="从两列里减去重复方向"}
取 $\mathbf v_1=\left(1,2\right)^{\mathsf T}$ 和 $\mathbf v_2=\left(0,5\right)^{\mathsf T}$。先将第一列除以 $\sqrt5$，得到 $\mathbf q_1$。第二列在第一列上的投影为

$$
\frac{\mathbf v_2^{\mathsf T}\mathbf v_1}
{\mathbf v_1^{\mathsf T}\mathbf v_1}\mathbf v_1
=2\mathbf v_1.
$$ {numbered=false}

减去投影后得到 $\left(-2,1\right)^{\mathsf T}$，再除以 $\sqrt5$ 就是 $\mathbf q_2$。若把第二列换成 $2\mathbf v_1$，这一步只剩零向量，无法单位化。这说明线性无关的假设用在何处。
:::

给定子空间 $W \subseteq V$，定义其正交补（Orthogonal Complement）为

$$
W^\perp = \left\{\mathbf{v} \in V \mid \forall \mathbf{w} \in W,\, \left\langle \mathbf{v}, \mathbf{w} \right\rangle = 0\right\}.
$$ {numbered=false}

在有限维内积空间中，$W$ 与 $W^\perp$ 将整个空间分解为正交直和 $V = W \oplus W^\perp$，并引出逼近论与最小二乘的几何核心——正交投影定理。

::: theorem {#thm-la-projection title="正交投影定理（Best Approximation Theorem）"}
设 $W$ 是内积空间 $V$ 的有限维子空间，$\left\{\mathbf{q}_1, \dots, \mathbf{q}_k\right\}$ 为 $W$ 的任意一组标准正交基。对任意 $\mathbf{x} \in V$，定义其在 $W$ 上的正交投影为

$$
\proj_W\left(\mathbf{x}\right) = \sum_{i=1}^k \left\langle \mathbf{x}, \mathbf{q}_i \right\rangle\mathbf{q}_i.
$$ {#eq-la-orth-proj}

则残差 $\mathbf{x} - \proj_W\left(\mathbf{x}\right) \in W^\perp$，且 $\proj_W\left(\mathbf{x}\right)$ 是 $W$ 中距离 $\mathbf{x}$ 最近的唯一向量：对任意 $\mathbf{w} \in W$，

$$
\left\lVert \mathbf{x} - \mathbf{w} \right\rVert \geq \left\lVert \mathbf{x} - \proj_W\left(\mathbf{x}\right) \right\rVert,
$$ {numbered=false}

等号成立当且仅当 $\mathbf{w} = \proj_W\left(\mathbf{x}\right)$。特别地，$V = W \oplus W^\perp$。
:::

::: proof
记 $\hat{\mathbf{x}} = \proj_W\left(\mathbf{x}\right) \in W$。对每个基向量 $\mathbf{q}_j$（$1 \leq j \leq k$），有

$$
\begin{aligned}
\left\langle x-\hat x,q_j\right\rangle
&=\left\langle x,q_j\right\rangle\\
&\quad-\sum_{i=1}^k\left\langle x,q_i\right\rangle\delta_{ij}\\
&=0.
\end{aligned}
$$ {numbered=false}

因此 $\mathbf{x} - \hat{\mathbf{x}} \in W^\perp$。对任意 $\mathbf{w} \in W$，由于 $\hat{\mathbf{x}} - \mathbf{w} \in W$，它与 $\mathbf{x} - \hat{\mathbf{x}} \in W^\perp$ 正交。由勾股定理得

$$
\begin{aligned}
\left\lVert \mathbf{x} - \mathbf{w} \right\rVert^2 &= \left\lVert \left(\mathbf{x} - \hat{\mathbf{x}}\right) + \left(\hat{\mathbf{x}} - \mathbf{w}\right) \right\rVert^2 \\
  &= \left\lVert \mathbf{x} - \hat{\mathbf{x}} \right\rVert^2 + \left\lVert \hat{\mathbf{x}} - \mathbf{w} \right\rVert^2 \\
  &\geq \left\lVert \mathbf{x} - \hat{\mathbf{x}} \right\rVert^2.
\end{aligned}
$$ {numbered=false}

等号成立当且仅当 $\left\lVert \hat{\mathbf{x}} - \mathbf{w} \right\rVert^2 = 0$，即 $\mathbf{w} = \hat{\mathbf{x}}$。又因 $\mathbf{x} = \hat{\mathbf{x}} + \left(\mathbf{x} - \hat{\mathbf{x}}\right) \in W + W^\perp$，且若 $\mathbf{z} \in W \cap W^\perp$ 则 $\left\langle \mathbf{z}, \mathbf{z} \right\rangle = 0 \Rightarrow \mathbf{z} = \mathbf{0}$，故 $V = W \oplus W^\perp$。
:::

最近点唯一，说明投影不依赖所选标准正交基。若 $Q$ 的列构成 $W\subseteq\RR^m$ 的标准正交基，则 $Q^{\mathsf T}x$ 读出投影系数，$P=QQ^{\mathsf T}$ 就是正交投影矩阵，满足 $P^{\mathsf T}=P$ 和 $P^2=P$。

反过来，满足这两式的实矩阵也一定是到其列空间的正交投影。因为 $Px$ 在列空间中，且 $P^{\mathsf T}\left(x-Px\right)=0$，所以残差与列空间正交。若只有幂等性，结论未必成立。

::: example {#ex-la-oblique-projection title="投到同一条直线的两种方式"}
取 $P=\begin{bmatrix}1&1\\0&0\end{bmatrix}$。它保持横轴上每个向量不动，且 $P^2=P$。但它把 $\left(0,1\right)^{\mathsf T}$ 送到 $\left(1,0\right)^{\mathsf T}$，余量 $\left(-1,1\right)^{\mathsf T}$ 不垂直于横轴。真正的最近点是原点。
:::

::: example {#ex-la-running-ls title="把不相容的读数投回输出直线"}
所有可实现的读数构成直线 $W=\Span\left(\mathbf u\right)$，其中 $\mathbf u=\left(1,2\right)^{\mathsf T}$。对 $\mathbf b=\left(1,7\right)^{\mathsf T}$，先求最近的输出，再找能产生它的输入。

$$
\begin{aligned}
\hat{\mathbf b}
&=\frac{\mathbf u^{\mathsf T}\mathbf b}{\mathbf u^{\mathsf T}\mathbf u}\mathbf u\\
&=\frac{15}{5}\mathbf u
=\begin{bmatrix}3\\6\end{bmatrix},\\
\mathbf b-\hat{\mathbf b}&=\begin{bmatrix}-2\\1\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

残差与 $\mathbf u$ 的点积为零，所以垂足确实是最近点，最小误差平方和为 $5$。由 @ref(ex-la-shift-solution)，每个满足 $x+2y=3$ 的输入都能产生这一输出。最近的输出只有一个，输入却有无穷多个。
:::

![观测点到直线的垂足是可实现的拟合值，残差与直线垂直](../assets/figures/la-projection.svg) {#fig-la-projection caption="把观测点与线上另一点连接，就得到一个直角三角形。换成其他拟合值，误差平方还要加上底边长度的平方。"}

## 最小二乘与正规方程 {#sec-la-least-squares}

在科学观测与统计回归中，方程个数 $m$ 往往远大于未知数个数 $n$，且观测向量 $\mathbf{b}$ 混杂随机噪声，导致 $\mathbf{A}\mathbf{x} = \mathbf{b}$ 通常无精确解。最小二乘法（Least Squares）转而寻找使残差欧氏范数平方最小的最优近似解：

$$
\min_{\mathbf{x} \in \RR^n} \left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2.
$$ {#eq-la-ls-obj}

::: theorem {#thm-la-ols title="正规方程与最小二乘正交投影定理"}
设 $\mathbf{A} \in \RR^{m \times n}$，$\mathbf{b} \in \RR^m$。向量 $\hat{\mathbf{x}} \in \RR^n$ 是最小二乘问题 @ref(eq-la-ls-obj) 的全局最优解，当且仅当它满足正规方程（Normal Equations）：

$$
\mathbf{A}^{\mathsf{T}} \mathbf{A} \hat{\mathbf{x}} = \mathbf{A}^{\mathsf{T}} \mathbf{b}.
$$ {#eq-la-ols}

正规方程 @ref(eq-la-ols) 恒有解，且所有解给出完全相同的拟合向量 $\hat{\mathbf{b}} = \mathbf{A}\hat{\mathbf{x}} = \proj_{\operatorname{Col}\left(\mathbf{A}\right)}\left(\mathbf{b}\right)$。特别地，当 $\mathbf{A}$ 满列秩（$\rank\left(\mathbf{A}\right) = n$）时，$\mathbf{A}^{\mathsf{T}} \mathbf{A}$ 对称正定，最小二乘解唯一且为

$$
\hat{\mathbf{x}} = \left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)^{-1} \mathbf{A}^{\mathsf{T}} \mathbf{b}.
$$ {#eq-la-ols-closed}
:::

::: proof
令 $W = \operatorname{Col}\left(\mathbf{A}\right) \subseteq \RR^m$，目标函数 $\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2$ 本质上是在子空间 $W$ 中寻找距离 $\mathbf{b}$ 最近的向量 $\mathbf{w} = \mathbf{A}\mathbf{x}$。由正交投影定理（@ref(thm-la-projection)），$W$ 中存在唯一的最近点 $\hat{\mathbf{b}} = \proj_W\left(\mathbf{b}\right)$，其充要几何条件是残差向量正交于整个列空间：

$$
\mathbf{b} - \mathbf{A}\hat{\mathbf{x}} \in \operatorname{Col}\left(\mathbf{A}\right)^\perp.
$$ {numbered=false}

再由线性代数基本定理 @ref(eq-la-four-subspaces-2)，有 $\operatorname{Col}\left(\mathbf{A}\right)^\perp = \ker\left(\mathbf{A}^{\mathsf{T}}\right)$，故上述正交性条件严格等价于

$$
\begin{aligned}
&A^{\mathsf T}\left(b-A\hat x\right)=0\\
&\quad\Leftrightarrow\quad A^{\mathsf T}A\hat x=A^{\mathsf T}b.
\end{aligned}
$$ {numbered=false}

也可以纯代数验证：对任意满足 @ref(eq-la-ols) 的 $\hat{\mathbf{x}}$ 与任意 $\mathbf{x} \in \RR^n$，令 $\mathbf{e} = \mathbf{A}\hat{\mathbf{x}} - \mathbf{b}$ 满足 $\mathbf{A}^{\mathsf{T}} \mathbf{e} = \mathbf{0}$，则

$$
\begin{aligned}
&\left\lVert Ax-b\right\rVert_2^2\\
&=\left\lVert A\left(x-\hat x\right)+e\right\rVert_2^2\\
&=\left\lVert A\left(x-\hat x\right)\right\rVert_2^2+\left\lVert e\right\rVert_2^2\\
&\ge\left\lVert e\right\rVert_2^2.
\end{aligned}
$$ {numbered=false}

由于 $\hat{\mathbf{b}} \in \operatorname{Col}\left(\mathbf{A}\right)$，必存在至少一个 $\hat{\mathbf{x}}$ 使 $\mathbf{A}\hat{\mathbf{x}} = \hat{\mathbf{b}}$，故正规方程恒有解。最后，若 $\rank\left(\mathbf{A}\right) = n$，则对任意非零 $\mathbf{x} \in \RR^n$ 均有 $\mathbf{A}\mathbf{x} \neq \mathbf{0}$，从而 $\mathbf{x}^{\mathsf{T}} \left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right) \mathbf{x} = \left\lVert \mathbf{A}\mathbf{x} \right\rVert_2^2 > 0$，即 $\mathbf{A}^{\mathsf{T}} \mathbf{A}$ 对称正定且可逆， @ref(eq-la-ols-closed) 给出唯一解。
:::

::: example {#ex-la-blue-projection title="回归系数和拟合向量的维数"}
在线性模型 $y=X\beta+\varepsilon$ 中，设固定设计矩阵 $X\in\RR^{m\times n}$ 满列秩。令 $L=\left(X^{\mathsf T}X\right)^{-1}X^{\mathsf T}$。由 @ref(eq-la-ols-closed)，

$$
\begin{aligned}
\hat\beta&=Ly\in\RR^n,\\
\hat y&=X\hat\beta=XLy\in\RR^m.
\end{aligned}
$$ {numbered=false}

正交投影得到的是拟合向量 $\hat y$，而 $\hat\beta$ 给出它在 $X$ 的列构成的基下的坐标。

**选读**　若 $\mathbb E\varepsilon=0$、$\operatorname{Cov}\left(\varepsilon\right)=\sigma^2I_m$，则 $LX=I_n$ 保证 $\hat\beta$ 无偏。任意对全部 $\beta$ 都无偏的线性估计量写成 $\left(L+D\right)y$，必满足 $DX=0$，所以 $LD^{\mathsf T}=0$。其协方差减去 $\hat\beta$ 的协方差为 $\sigma^2DD^{\mathsf T}$，是半正定矩阵。这就是高斯–马尔可夫定理（Gauss–Markov theorem）在这里的结论。
:::

秩亏意味着系数无法唯一确定。即便满列秩，若某个单位向量 $v$ 使 $\left\lVert Av\right\rVert$ 很小，把输入增加 $v$ 也只需很小的读数改动。限制系数大小的一种方法是吉洪诺夫正则化（Tikhonov regularization）。下面取单位矩阵作惩罚算子，即岭回归（ridge regression）。取正则化参数 $\lambda>0$，求

$$
\min_{x\in\RR^n}\left(\left\lVert Ax-b\right\rVert_2^2+\lambda\left\lVert x\right\rVert_2^2\right).
$$ {#eq-la-ridge}

把 $A$ 下方添上 $\sqrt\lambda I_n$，在 $b$ 下方添 $n$ 个零，增广系统的残差平方和正是上述目标。由正规方程得到

$$
\left(A^{\mathsf T}A+\lambda I_n\right)\hat x_\lambda=A^{\mathsf T}b.
$$ {numbered=false}

对任意非零 $v$，系数矩阵的二次型为 $\left\lVert Av\right\rVert_2^2+\lambda\left\lVert v\right\rVert_2^2>0$，所以解唯一。但很小的 $\lambda$ 仍可能让系统病态。实际计算时，可以把惩罚项也写成残差平方和。令

$$
\begin{aligned}
\widetilde A&=\begin{bmatrix}A\\\sqrt{\lambda}\,I_n\end{bmatrix},\\
\widetilde b&=\begin{bmatrix}b\\0\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

$\widetilde A x-\widetilde b$ 的前 $m$ 个分量为 $Ax-b$，后 $n$ 个分量为 $\sqrt{\lambda}\,x$，因此它的长度平方就是 @ref(eq-la-ridge) 中的目标函数。增广矩阵 $\widetilde A$ 满列秩。可以直接用 QR 分解或 SVD 解这个最小二乘问题，避免显式形成 $\widetilde A^{\mathsf T}\widetilde A$ 时将二范数条件数平方，见 @ref(prop-la-cond-ata)。

## 伪逆与最小范数解 {#sec-la-generalized-inverse}

对于矩形矩阵或奇异方阵，普通逆矩阵不再存在。由 @ref(thm-la-four-subspaces) 可知，任意矩阵 $\mathbf{A} \in \RR^{m \times n}$ 在行空间 $\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$ 与列空间 $\operatorname{Col}\left(\mathbf{A}\right)$ 之间是同构的；将该同构的逆映射在左零空间 $\ker\left(\mathbf{A}^{\mathsf{T}}\right)$ 上延拓为零，便自然导出下列四个条件刻画的伪逆。

::: definition {#def-la-pinv title="Moore–Penrose 伪逆"}
对任意矩阵 $\mathbf{A} \in \RR^{m \times n}$，存在唯一的矩阵 $\mathbf{A}^+ \in \RR^{n \times m}$ 同时满足以下四条 Penrose 条件：

$$
\begin{aligned}
AA^+A&=A,\\
A^+AA^+&=A^+,\\
\left(AA^+\right)^{\mathsf T}&=AA^+,\\
\left(A^+A\right)^{\mathsf T}&=A^+A.
\end{aligned}
$$ {#eq-la-penrose}

称 $\mathbf{A}^+$ 为 $\mathbf{A}$ 的 Moore–Penrose 伪逆（Pseudoinverse）。
:::

::: proof
**存在性**　对每个 $b$，先正交投影到列空间，再由 @ref(thm-la-four-subspaces) 的限制同构取回行空间中的唯一原像。记这两个线性映射的复合为 $B$。于是 $AB$ 是到列空间的正交投影。把任一输入分成行空间分量与核分量，$A$ 消去后者，$B$ 取回前者，所以 $BA$ 是到行空间的正交投影。两个投影均对称，且分别固定 $A$ 和 $B$ 的所有列，故 $ABA=A$、$BAB=B$。

**唯一性**　若 $G$ 满足四条件，则 $AG$ 对称幂等，像包含于 $A$ 的列空间，又因 $AGA=A$ 而固定其中每个向量，故 $AG=AB$。同理，$GA$ 对称幂等，其核为 $\ker A$，因为 $GAx=0$ 蕴含 $Ax=AGAx=0$，反向显然。因此 $GA$ 正交投影到行空间。由 $G=GAG$，$Gb$ 在行空间中，又满足 $AGb=ABb$，由限制同构的单射性，$Gb=Bb$。
:::

所有最小二乘解均可写成 $A^+b+z$，其中 $z\in\ker A$。两项正交，故范数平方恰为两项的范数平方和，仅在 $z=0$ 时取最小值。

@ref(tab-la-pinv) 中满列秩公式来自 @ref(eq-la-ols-closed)，满行秩公式由转置得到，因为四条件在同时转置两个矩阵后仍成立。一般情形见 @ref(thm-la-svd)。把 $\Sigma$ 中每个非零奇异值取倒数，零保持不变，再转置得到 $\Sigma^+$。代入四条件时 $\Sigma\Sigma^+$ 和 $\Sigma^+\Sigma$ 都是在非零奇异值位置取 $1$ 的对角投影，因此公式成立。

::: table {#tab-la-pinv caption="不同秩条件下 Moore–Penrose 伪逆的显式公式"}
| **矩阵条件** | **伪逆公式** |
| --- | --- |
| 可逆方阵（$m = n = r$） | $\mathbf{A}^+ = \mathbf{A}^{-1}$ |
| 满列秩（$r = n < m$） | $\mathbf{A}^+ = \left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)^{-1} \mathbf{A}^{\mathsf{T}}$（左逆） |
| 满行秩（$r = m < n$） | $\mathbf{A}^+ = \mathbf{A}^{\mathsf{T}} \left(\mathbf{A} \mathbf{A}^{\mathsf{T}}\right)^{-1}$（右逆） |
| 一般矩阵（SVD $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$） | $\mathbf{A}^+ = \mathbf{V} \boldsymbol{\Sigma}^+ \mathbf{U}^{\mathsf{T}}$ |
:::

::: example {#ex-la-minimum-input title="最小范数最小二乘解"}
把 @ref(ex-la-running-ls) 的全部最优输入按行空间和零空间拆开。令 $\mathbf v=\left(-2,1\right)^{\mathsf T}$，则

$$
\mathbf x=\frac35\mathbf u+t\mathbf v,
\qquad
\left\|\mathbf x\right\|_2^2=\frac95+5t^2.
$$ {numbered=false}

第一项满足 $x+2y=3$，第二项不影响读数。两项正交，故长度平方没有交叉项。取 $t=0$ 得唯一的最小范数解 $\left(3/5,6/5\right)^{\mathsf T}$，即 $\mathbf A^+\mathbf b$。
:::

## 里斯表示定理与伴随算子（选读） {#sec-la-adjoint}

选读本节前可先看 @ref(sec-la-dual) 和 @ref(thm-la-dual-map)。在有限维内积空间上，每个线性泛函都能用一个向量表示。按本章的内积约定，表示向量到泛函的对应在实数域上线性，在复数域上共轭线性 [@axler-ladw]。

::: theorem {#thm-la-riesz-rep title="里斯表示定理（Riesz Representation Theorem）"}
设 $V$ 为有限维实或复内积空间（采用对第一变元线性、第二变元共轭线性的内积约定），$\varphi \colon V \to \FF$ 为任意线性泛函（即 $\varphi \in V^*$）。则存在**唯一**的向量 $\mathbf{u} \in V$，使得对一切 $\mathbf{v} \in V$ 成立

$$
\varphi\left(\mathbf{v}\right) = \left\langle \mathbf{v}, \mathbf{u} \right\rangle.
$$ {numbered=false}

若 $\left\{\mathbf{e}_1, \dots, \mathbf{e}_n\right\}$ 为 $V$ 的任意标准正交基，则该表示向量显式给出为 $\displaystyle \mathbf{u} = \sum_{j=1}^n \overline{\varphi\left(\mathbf{e}_j\right)}\,\mathbf{e}_j$。
:::

::: proof
取定理中的 $u$。由第二变元的共轭线性与基的正交归一性，$\left\langle e_i,u\right\rangle=\varphi\left(e_i\right)$。两个线性泛函在基上相同，故在整个空间相同。若 $u'$ 也满足等式，取 $v=u-u'$ 得 $\left\lVert u-u'\right\rVert^2=0$，故 $u=u'$。
:::

::: proposition {#prop-la-adjoint-props title="伴随算子与四大子空间正交关系"}
设 $V,W$ 是有限维内积空间，$T\colon V\to W$ 是线性映射。对每个固定的 $w\in W$，映射 $v\mapsto\left\langle Tv,w\right\rangle_W$ 是 $V$ 上的线性泛函。由 @ref(thm-la-riesz-rep) 可唯一定义**伴随算子**（adjoint）$T^*\colon W\to V$，使任意 $v\in V$ 和 $w\in W$ 都满足

$$
\left\langle Tv,w\right\rangle_W=\left\langle v,T^*w\right\rangle_V.
$$ {numbered=false}

伴随算子 $T^*$ 本身是线性映射。形成伴随的操作对标量具有共轭线性。

1. **代数律**：$\left(S + T\right)^* = S^* + T^*$，$\left(\lambda T\right)^* = \overline{\lambda}\,T^*$，$\left(T^*\right)^* = T$，$\left(ST\right)^* = T^* S^*$；
2. **正交补刻画**：$\ker\left(T^*\right) = \left(\im T\right)^\perp$ 且 $\im\left(T^*\right) = \left(\ker T\right)^\perp$（与无内积的零化子公式 $\ker\left(T'\right) = \left(\im T\right)^0$ 平行，且在 $\RR^n$ 下还原为线性代数基本定理 @ref(thm-la-four-subspaces)）；
3. **矩阵表示**：在 $V, W$ 的标准正交基下，伴随算子的矩阵恰为原矩阵的共轭转置：$\mathcal{M}\left(T^*\right) = \mathcal{M}\left(T\right)^{\mathrm{H}}$。
:::

::: proof
固定 $v$，将 $aw_1+bw_2$ 代入伴随的定义。等号左侧出现系数 $\overline a,\overline b$，移入右侧内积的第二变元时再次共轭，故由唯一性得到 $T^*\left(aw_1+bw_2\right)=aT^*w_1+bT^*w_2$。反之，若缩放的是 $T$，左侧系数为 $\lambda$，移入第二变元后得到 $\overline\lambda$。对和使用分配律，对定义式取共轭得到双伴随公式。若 $S$ 可与 $T$ 复合，则

$$
\begin{aligned}
\left\langle STv,z\right\rangle
&=\left\langle Tv,S^*z\right\rangle\\
&=\left\langle v,T^*S^*z\right\rangle.
\end{aligned}
$$ {numbered=false}

由唯一性得到乘积反序律。在标准正交基下，$w^{\mathrm H}Av=\left(A^{\mathrm H}w\right)^{\mathrm H}v$，故伴随的表示矩阵为 $A^{\mathrm H}$。

又 $w\perp\im T$ 当且仅当对每个 $v$ 都有 $\left\langle v,T^*w\right\rangle=0$，即 $T^*w=0$。对 $T^*$ 应用同一结论并用有限维正交直和分解取两次正交补，即得其余关系。
:::

::: exercise {#ex-la-ls-residual-check title="只增加垂直于直线的误差"}
若把读数从 $\left(1,7\right)$ 改成 $\left(-1,8\right)$，最近的输出是否改变？误差平方和变成多少？
:::

::: solution {fold="closed"}
两次读数之差为 $\left(-2,1\right)^{\mathsf T}$，垂直于输出直线，所以投影仍为 $\left(3,6\right)^{\mathsf T}$。新残差为 $\left(-4,2\right)^{\mathsf T}$，平方和为 $20$。
:::
