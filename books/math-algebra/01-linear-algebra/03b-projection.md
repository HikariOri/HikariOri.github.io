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

在复向量空间上，本章约定内积对第一变元线性、对第二变元共轭线性。例如，复坐标空间上的标准内积为 $\left\langle\mathbf u,\mathbf v\right\rangle=\mathbf v^{\mathrm H}\mathbf u$，交换两个向量后取复共轭。采用相反约定的教材会相应调换投影系数中两个向量的顺序。

:::

$\RR^n$ 上的标准点积 $\left\langle \mathbf{u}, \mathbf{v} \right\rangle = \mathbf{u}^{\mathsf{T}} \mathbf{v}$ 是内积最基本的例子；更一般地，对任意对称正定矩阵 $\mathbf{M} \in \RR^{n \times n}$，加权内积 $\left\langle \mathbf{u}, \mathbf{v} \right\rangle_{\mathbf{M}} = \mathbf{u}^{\mathsf{T}} \mathbf{M} \mathbf{v}$ 定义了椭球几何下的广义度量；而在函数空间 $C\left(\left[a, b\right]\right)$ 上，$\displaystyle \left\langle f, g \right\rangle = \int_a^b f\left(x\right)g\left(x\right)\dif x$ 定义了 $L^2$ 内积。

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
0 \leq \left\lVert \mathbf{u} - \alpha \mathbf{v} \right\rVert^2
    &= \left\langle \mathbf{u} - \alpha \mathbf{v}, \mathbf{u} - \alpha \mathbf{v} \right\rangle \\
    &= \left\lVert \mathbf{u} \right\rVert^2 - \overline{\alpha}\left\langle \mathbf{u}, \mathbf{v} \right\rangle - \alpha\overline{\left\langle \mathbf{u}, \mathbf{v} \right\rangle} + \left\lvert \alpha \right\rvert^2 \left\lVert \mathbf{v} \right\rVert^2 \\
    &= \left\lVert \mathbf{u} \right\rVert^2 - \frac{\left\lvert \left\langle \mathbf{u}, \mathbf{v} \right\rangle \right\rvert^2}{\left\lVert \mathbf{v} \right\rVert^2}.
\end{aligned}
$$ {numbered=false}

移项并两端同乘 $\left\lVert \mathbf{v} \right\rVert^2 > 0$，立得 $\left\lvert \left\langle \mathbf{u}, \mathbf{v} \right\rangle \right\rvert^2 \leq \left\lVert \mathbf{u} \right\rVert^2 \left\lVert \mathbf{v} \right\rVert^2$，开方即证@ref(eq-la-cauchy-schwarz)。等号成立当且仅当 $\left\lVert \mathbf{u} - \alpha \mathbf{v} \right\rVert = 0$，即 $\mathbf{u} = \alpha \mathbf{v}$，这等价于 $\mathbf{u}$ 与 $\mathbf{v}$ 线性相关。
:::

由此可直接验证诱导范数满足三角不等式：

$$
\begin{aligned}
\left\lVert \mathbf{u} + \mathbf{v} \right\rVert^2 &= \left\lVert \mathbf{u} \right\rVert^2 + 2\operatorname{Re}\left\langle \mathbf{u}, \mathbf{v} \right\rangle + \left\lVert \mathbf{v} \right\rVert^2 \\
  &\leq \left\lVert \mathbf{u} \right\rVert^2 + 2\left\lVert \mathbf{u} \right\rVert\left\lVert \mathbf{v} \right\rVert + \left\lVert \mathbf{v} \right\rVert^2 \\
  &= \left(\left\lVert \mathbf{u} \right\rVert + \left\lVert \mathbf{v} \right\rVert\right)^2.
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

### 标准正交基、Gram–Schmidt 正交化与正交投影

若 $\left\langle \mathbf{u}, \mathbf{v} \right\rangle = 0$，称 $\mathbf{u}$ 与 $\mathbf{v}$ 正交（Orthogonal），记作 $\mathbf{u} \perp \mathbf{v}$。两两正交且各自范数为 $1$ 的基 $\left\{\mathbf{q}_1, \dots, \mathbf{q}_n\right\}$ 称为标准正交基（Orthonormal Basis），满足 $\left\langle \mathbf{q}_i, \mathbf{q}_j \right\rangle = \delta_{ij}$。在标准正交基下，任意向量的坐标直接由内积读出：$\displaystyle \mathbf{v} = \sum_{i=1}^n \left\langle \mathbf{v}, \mathbf{q}_i \right\rangle\mathbf{q}_i$，无须求解线性方程组；若在 $\RR^m$ 中将标准正交列向量排成矩阵 $\mathbf{Q} = \left[\mathbf{q}_1, \dots, \mathbf{q}_n\right] \in \RR^{m \times n}$，则有 $\mathbf{Q}^{\mathsf{T}} \mathbf{Q} = \mathbf{I}_n$。特别地，在三维欧氏空间 $\RR^3$ 中，若三个单位向量 $\mathbf{u}, \mathbf{v}, \mathbf{w}$ 两两正交且满足右手定则 $\mathbf{w} = \mathbf{u} \times \mathbf{v}$，则它们构成一个三维右手标准正交标架（坐标系），任意向量 $\mathbf{p} \in \RR^3$ 在该标架下的展开即为 $\mathbf{p} = \left(\mathbf{p} \cdot \mathbf{u}\right)\mathbf{u} + \left(\mathbf{p} \cdot \mathbf{v}\right)\mathbf{v} + \left(\mathbf{p} \cdot \mathbf{w}\right)\mathbf{w}$。

::: theorem {#thm-la-gram-schmidt title="Gram–Schmidt 正交化"}
设 $\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n$ 是内积空间 $V$ 中一组线性无关的向量。按如下递推公式依次定义：

$$
\mathbf{u}_k = \mathbf{v}_k - \sum_{i=1}^{k-1} \left\langle \mathbf{v}_k, \mathbf{q}_i \right\rangle\mathbf{q}_i,
    \qquad
    \mathbf{q}_k = \frac{\mathbf{u}_k}{\left\lVert \mathbf{u}_k \right\rVert}, \qquad k = 1, 2, \dots, n,
$$ {#eq-la-gram-schmidt}

则每一步均有 $\mathbf{u}_k \neq \mathbf{0}$，所得向量组 $\left\{\mathbf{q}_1, \dots, \mathbf{q}_n\right\}$ 构成一组标准正交向量组，且对每个 $k = 1, \dots, n$ 均满足

$$
\Span\left(\mathbf{q}_1, \dots, \mathbf{q}_k\right) = \Span\left(\mathbf{v}_1, \dots, \mathbf{v}_k\right).
$$ {numbered=false}
:::

::: proof
对 $k$ 施数学归纳法。当 $k = 1$ 时，由线性无关知 $\mathbf{v}_1 \neq \mathbf{0}$，故 $\mathbf{u}_1 = \mathbf{v}_1 \neq \mathbf{0}$，$\mathbf{q}_1 = \mathbf{v}_1 / \left\lVert \mathbf{v}_1 \right\rVert$ 是单位向量且 $\Span\left(\mathbf{q}_1\right) = \Span\left(\mathbf{v}_1\right)$。

设命题对 $k - 1$ 成立，即 $\left\{\mathbf{q}_1, \dots, \mathbf{q}_{k-1}\right\}$ 为 $\Span\left(\mathbf{v}_1, \dots, \mathbf{v}_{k-1}\right)$ 的标准正交基。首先检验 $\mathbf{u}_k \neq \mathbf{0}$：若 $\mathbf{u}_k = \mathbf{0}$，则 $\displaystyle \mathbf{v}_k = \sum_{i=1}^{k-1} \left\langle \mathbf{v}_k, \mathbf{q}_i \right\rangle\mathbf{q}_i \in \Span\left(\mathbf{q}_1, \dots, \mathbf{q}_{k-1}\right) = \Span\left(\mathbf{v}_1, \dots, \mathbf{v}_{k-1}\right)$，这与 $\left\{\mathbf{v}_1, \dots, \mathbf{v}_k\right\}$ 线性无关矛盾，故 $\left\lVert \mathbf{u}_k \right\rVert > 0$ 且 $\mathbf{q}_k$ 良定义并满足 $\left\lVert \mathbf{q}_k \right\rVert = 1$。其次，对任意 $1 \leq j \leq k - 1$，利用归纳假设 $\left\langle \mathbf{q}_i, \mathbf{q}_j \right\rangle = \delta_{ij}$ 计算内积：

$$
\begin{aligned}
\left\langle \mathbf{u}_k, \mathbf{q}_j \right\rangle &= \left\langle \mathbf{v}_k, \mathbf{q}_j \right\rangle - \sum_{i=1}^{k-1} \left\langle \mathbf{v}_k, \mathbf{q}_i \right\rangle\left\langle \mathbf{q}_i, \mathbf{q}_j \right\rangle \\
  &= \left\langle \mathbf{v}_k, \mathbf{q}_j \right\rangle - \left\langle \mathbf{v}_k, \mathbf{q}_j \right\rangle \\
  &= 0,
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
\left\langle \mathbf{x} - \hat{\mathbf{x}}, \mathbf{q}_j \right\rangle &= \left\langle \mathbf{x}, \mathbf{q}_j \right\rangle - \sum_{i=1}^k \left\langle \mathbf{x}, \mathbf{q}_i \right\rangle\left\langle \mathbf{q}_i, \mathbf{q}_j \right\rangle \\
  &= \left\langle \mathbf{x}, \mathbf{q}_j \right\rangle - \left\langle \mathbf{x}, \mathbf{q}_j \right\rangle \\
  &= 0,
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

在欧氏空间 $\RR^m$ 中，若 $\mathbf{Q} \in \RR^{m \times k}$ 的列向量构成 $W$ 的标准正交基，则@ref(eq-la-orth-proj) 的矩阵形式即为 $\mathbf{P} = \mathbf{Q} \mathbf{Q}^{\mathsf{T}}$；对一般满列秩矩阵 $\mathbf{A} \in \RR^{m \times k}$（其列空间为 $W$），正交投影矩阵为 $\mathbf{P} = \mathbf{A}\left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)^{-1} \mathbf{A}^{\mathsf{T}}$；若 $\mathbf{A}$ 秩亏，则借助 Moore–Penrose 伪逆（@ref(def-la-pinv)）统一写为 $\mathbf{P} = \mathbf{A} \mathbf{A}^+$。容易验证，矩阵 $\mathbf{P} \in \RR^{m \times m}$ 是正交投影矩阵当且仅当其同时满足幂等性 $\mathbf{P}^2 = \mathbf{P}$ 与对称性 $\mathbf{P}^{\mathsf{T}} = \mathbf{P}$。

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
\mathbf{A}^{\mathsf{T}}\left(\mathbf{b} - \mathbf{A}\hat{\mathbf{x}}\right) = \mathbf{0} \iff \mathbf{A}^{\mathsf{T}} \mathbf{A} \hat{\mathbf{x}} = \mathbf{A}^{\mathsf{T}} \mathbf{b}.
$$ {numbered=false}

也可以纯代数验证：对任意满足 @ref(eq-la-ols) 的 $\hat{\mathbf{x}}$ 与任意 $\mathbf{x} \in \RR^n$，令 $\mathbf{e} = \mathbf{A}\hat{\mathbf{x}} - \mathbf{b}$ 满足 $\mathbf{A}^{\mathsf{T}} \mathbf{e} = \mathbf{0}$，则

$$
\begin{aligned}
\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2
    &= \left\lVert \mathbf{A}\left(\mathbf{x} - \hat{\mathbf{x}}\right) + \mathbf{e} \right\rVert_2^2 \\
    &= \left\lVert \mathbf{A}\left(\mathbf{x} - \hat{\mathbf{x}}\right) \right\rVert_2^2 + 2\left(\mathbf{x} - \hat{\mathbf{x}}\right)^{\mathsf{T}} \mathbf{A}^{\mathsf{T}} \mathbf{e} + \left\lVert \mathbf{e} \right\rVert_2^2 \\
    &= \left\lVert \mathbf{A}\left(\mathbf{x} - \hat{\mathbf{x}}\right) \right\rVert_2^2 + \left\lVert \mathbf{A}\hat{\mathbf{x}} - \mathbf{b} \right\rVert_2^2 \geq \left\lVert \mathbf{A}\hat{\mathbf{x}} - \mathbf{b} \right\rVert_2^2.
\end{aligned}
$$ {numbered=false}

由于 $\hat{\mathbf{b}} \in \operatorname{Col}\left(\mathbf{A}\right)$，必存在至少一个 $\hat{\mathbf{x}}$ 使 $\mathbf{A}\hat{\mathbf{x}} = \hat{\mathbf{b}}$，故正规方程恒有解。最后，若 $\rank\left(\mathbf{A}\right) = n$，则对任意非零 $\mathbf{x} \in \RR^n$ 均有 $\mathbf{A}\mathbf{x} \neq \mathbf{0}$，从而 $\mathbf{x}^{\mathsf{T}} \left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right) \mathbf{x} = \left\lVert \mathbf{A}\mathbf{x} \right\rVert_2^2 > 0$，即 $\mathbf{A}^{\mathsf{T}} \mathbf{A}$ 对称正定且可逆， @ref(eq-la-ols-closed) 给出唯一解。
:::

这一正交投影结构同时也是数理统计中经典高斯–马尔可夫（Gauss–Markov）定理的几何核心：在线性模型 $\mathbf{y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$（$\mathbb{E}\left[\boldsymbol{\varepsilon}\right] = \mathbf{0}$，$\operatorname{Cov}\left(\boldsymbol{\varepsilon}\right) = \sigma^2 \mathbf{I}$）下，普通最小二乘估计量 $\hat{\boldsymbol{\beta}}_{\mathrm{OLS}} = \left(\mathbf{X}^{\mathsf{T}} \mathbf{X}\right)^{-1} \mathbf{X}^{\mathsf{T}} \mathbf{y}$ 正是将观测向量正交投影到设计矩阵列空间上的结果，使其在所有线性无偏估计量中达到最小方差（BLUE）。

当 $\mathbf{A}$ 病态或列数超过行数（欠定）时，$\mathbf{A}^{\mathsf{T}} \mathbf{A}$ 奇异或近似奇异，微小噪声便会导致解剧烈震荡。为此引入吉洪诺夫正则化（Tikhonov Regularization，统计中称岭回归，Ridge Regression）：

$$
\min_{\mathbf{x} \in \RR^n} \left(\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2 + \lambda \left\lVert \mathbf{x} \right\rVert_2^2\right), \qquad \lambda > 0.
$$ {#eq-la-ridge}

此时目标函数可改写为增广最小二乘 $\left\lVert \tilde{\mathbf{A}}\mathbf{x} - \tilde{\mathbf{b}} \right\rVert_2^2$（其中 $\tilde{\mathbf{A}}$ 由 $\mathbf{A}$ 与 $\sqrt{\lambda}\,\mathbf{I}_n$ 纵向拼接），对应正规方程为 $\left(\mathbf{A}^{\mathsf{T}} \mathbf{A} + \lambda \mathbf{I}_n\right)\mathbf{x} = \mathbf{A}^{\mathsf{T}} \mathbf{b}$。由于 $\lambda > 0$ 且 $\mathbf{A}^{\mathsf{T}} \mathbf{A} \succeq \mathbf{0}$，系数矩阵 $\mathbf{A}^{\mathsf{T}} \mathbf{A} + \lambda \mathbf{I}_n$ 恒对称正定，保证唯一稳定解 $\hat{\mathbf{x}}_\lambda = \left(\mathbf{A}^{\mathsf{T}} \mathbf{A} + \lambda \mathbf{I}_n\right)^{-1} \mathbf{A}^{\mathsf{T}} \mathbf{b}$。需要指出，实际数值求解最小二乘时通常优先采用 QR 分解或 SVD，以避免显式构造 $\mathbf{A}^{\mathsf{T}} \mathbf{A}$ 使条件数平方恶化（见 @ref(prop-la-cond-ata)）。

## 伪逆与最小范数解 {#sec-la-generalized-inverse}

对于矩形矩阵或奇异方阵，普通逆矩阵不再存在。由 @ref(thm-la-four-subspaces) 可知，任意矩阵 $\mathbf{A} \in \RR^{m \times n}$ 在行空间 $\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$ 与列空间 $\operatorname{Col}\left(\mathbf{A}\right)$ 之间是同构的；将该同构的逆映射在左零空间 $\ker\left(\mathbf{A}^{\mathsf{T}}\right)$ 上延拓为零，便自然导出广义逆的唯一标准定义。

::: definition {#def-la-pinv title="Moore–Penrose 伪逆"}
对任意矩阵 $\mathbf{A} \in \RR^{m \times n}$，存在唯一的矩阵 $\mathbf{A}^+ \in \RR^{n \times m}$ 同时满足以下四条 Penrose 条件：

$$
\mathbf{A} \mathbf{A}^+ \mathbf{A} = \mathbf{A}, \qquad \mathbf{A}^+ \mathbf{A} \mathbf{A}^+ = \mathbf{A}^+, \qquad \left(\mathbf{A} \mathbf{A}^+\right)^{\mathsf{T}} = \mathbf{A} \mathbf{A}^+, \qquad \left(\mathbf{A}^+ \mathbf{A}\right)^{\mathsf{T}} = \mathbf{A}^+ \mathbf{A},
$$ {#eq-la-penrose}

称 $\mathbf{A}^+$ 为 $\mathbf{A}$ 的 Moore–Penrose 伪逆（Pseudoinverse）。
:::

在四种典型情形下，$\mathbf{A}^+$ 具有显式封闭公式，汇总于 @ref(tab-la-pinv)（其中奇异值分解 $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$ 详见 @ref(thm-la-svd)，$\boldsymbol{\Sigma}^+$ 通过将 $\boldsymbol{\Sigma}$ 的非零奇异值取倒数并转置得到）。可以证明，$\mathbf{P}_{\operatorname{Col}\left(\mathbf{A}\right)} = \mathbf{A}\mathbf{A}^+$ 与 $\mathbf{P}_{\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)} = \mathbf{A}^+\mathbf{A}$ 恰分别是向列空间与行空间的正交投影矩阵，且对任意线性系统 $\mathbf{A}\mathbf{x} = \mathbf{b}$，$\mathbf{x}^* = \mathbf{A}^+ \mathbf{b}$ 唯一给出所有最小二乘解中欧氏范数最小的解。特别地，在单侧可逆情形中须留意乘积次序的不对称性[@strang-la]：当 $\mathbf{A}$ 满列秩（$r = n < m$）时，左逆 $\mathbf{A}_{\mathrm{left}}^{-1} = \left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)^{-1} \mathbf{A}^{\mathsf{T}}$ 满足 $\mathbf{A}_{\mathrm{left}}^{-1} \mathbf{A} = \mathbf{I}_n$，而反向乘积 $\mathbf{A} \mathbf{A}_{\mathrm{left}}^{-1} = \mathbf{A}\left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)^{-1}\mathbf{A}^{\mathsf{T}}$ 并非 $\mathbf{I}_m$，而是向列空间的正交投影矩阵；对称地，当 $\mathbf{A}$ 满行秩（$r = m < n$）时，右逆 $\mathbf{A}_{\mathrm{right}}^{-1} = \mathbf{A}^{\mathsf{T}} \left(\mathbf{A} \mathbf{A}^{\mathsf{T}}\right)^{-1}$ 满足 $\mathbf{A} \mathbf{A}_{\mathrm{right}}^{-1} = \mathbf{I}_m$，而反向乘积 $\mathbf{A}_{\mathrm{right}}^{-1} \mathbf{A}$ 是向行空间的正交投影矩阵。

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

前文在无内积假设下通过@ref(thm-la-dual-map) 引入了对偶空间 $V^*$ 与对偶映射 $T'$；一旦空间配备内积，对偶空间便与原空间通过下述核心定理自然等同，并由此导出线性映射的伴随算子[@axler-ladw]。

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
设 $V, W$ 为有限维内积空间，$T \colon V \to W$ 为线性映射。对每个固定的 $\mathbf{w} \in W$，映射 $\mathbf{v} \mapsto \left\langle T\mathbf{v}, \mathbf{w} \right\rangle_W$ 是 $V$ 上的线性泛函；由 @ref(thm-la-riesz-rep) 可唯一定义**伴随算子（Adjoint）**$T^* \colon W \to V$ 满足

$$
\left\langle T\mathbf{v}, \mathbf{w} \right\rangle_W = \left\langle \mathbf{v}, T^*\mathbf{w} \right\rangle_V, \qquad \forall \mathbf{v} \in V,\; \mathbf{w} \in W.
$$ {numbered=false}

伴随算子 $T^*$ 本身是线性映射。形成伴随的操作对标量具有共轭线性。

1. **代数律**：$\left(S + T\right)^* = S^* + T^*$，$\left(\lambda T\right)^* = \overline{\lambda}\,T^*$，$\left(T^*\right)^* = T$，$\left(ST\right)^* = T^* S^*$；
2. **正交补刻画**：$\ker\left(T^*\right) = \left(\im T\right)^\perp$ 且 $\im\left(T^*\right) = \left(\ker T\right)^\perp$（与无内积的零化子公式 $\ker\left(T'\right) = \left(\im T\right)^0$ 平行，且在 $\RR^n$ 下还原为线性代数基本定理 @ref(thm-la-four-subspaces)）；
3. **矩阵表示**：在 $V, W$ 的标准正交基下，伴随算子的矩阵恰为原矩阵的共轭转置：$\mathcal{M}\left(T^*\right) = \mathcal{M}\left(T\right)^{\mathrm{H}}$。
:::

::: proof
由内积的共轭对称性与表示向量的唯一性，$T^*$ 是线性的且 $\left(T^*\right)^*=T$。在两组标准正交基上逐项计算内积，得到伴随矩阵为原矩阵的共轭转置。又 $w\perp\operatorname{im}T$ 当且仅当对每个 $v$ 有 $\left\langle v,T^*w\right\rangle=0$，即 $T^*w=0$。对 $T^*$ 应用同一结论并取正交补，即得其余空间关系。
:::

::: exercise {#ex-la-ls-residual-check title="只增加垂直于直线的误差"}
若把读数从 $\left(1,7\right)$ 改成 $\left(-1,8\right)$，最近的输出是否改变？误差平方和变成多少？
:::

::: solution {fold="closed"}
两次读数之差为 $\left(-2,1\right)^{\mathsf T}$，垂直于输出直线，所以投影仍为 $\left(3,6\right)^{\mathsf T}$。新残差为 $\left(-4,2\right)^{\mathsf T}$，平方和为 $20$。
:::
