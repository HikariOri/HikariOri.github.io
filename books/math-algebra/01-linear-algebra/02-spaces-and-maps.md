---
id: ch-la-spaces
title: "向量空间、内积与线性映射"
---

# 向量空间、内积与线性映射

第一章从具体坐标数组出发介绍了向量与矩阵运算；本章将视角提升至公理化层面，建立向量空间、内积空间与线性映射的统一抽象理论[@axler-ladw]。这一抽象不仅涵盖 $\RR^n$ 与矩阵空间，还天然统一了多项式空间、函数空间与量子态空间，并解释了矩阵为何本质上是线性映射在特定基下的坐标表征。

## 向量空间、基与维数 {#sec-la-vector-spaces}

### 向量空间公理与子空间

::: definition {#def-la-vec-space title="向量空间"}
设 $V$ 为非空集合，$\FF$ 为数域（通常取 $\RR$ 或 $\CC$）。若在 $V$ 上定义了向量加法 $\left(\mathbf{u}, \mathbf{v}\right) \mapsto \mathbf{u} + \mathbf{v}$ 与标量乘法 $\left(a, \mathbf{v}\right) \mapsto a\mathbf{v}$，且对任意 $\mathbf{u}, \mathbf{v}, \mathbf{w} \in V$ 及 $a, b \in \FF$ 满足@ref(tab-la-vs-axioms)所列的十条公理，则称 $V$ 为域 $\FF$ 上的向量空间（Vector Space，亦称线性空间）。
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

除坐标空间 $\RR^n$ 外，同尺寸矩阵全体 $\RR^{m \times n}$、次数不超过 $n$ 的多项式空间 $P_n$、以及闭区间上的连续函数空间 $C\left(\left[0, 1\right]\right)$ 均满足上述十条公理。

若向量空间 $V$ 的非空子集 $W \subseteq V$ 自身在继承的加法与数乘下仍构成向量空间，则称 $W$ 为 $V$ 的子空间（Subspace）。判定子空间只需检验一条充要准则：$W$ 非空（常检验 $\mathbf{0} \in W$），且对任意线性组合封闭，即对一切 $\mathbf{u}, \mathbf{v} \in W$ 与 $a, b \in \FF$ 均有 $a\mathbf{u} + b\mathbf{v} \in W$。例如，在 $\RR^3$ 中过原点的直线和平面都是子空间，而不过原点的平面不含零向量，因此不是子空间。将子空间 $W$ 沿某个固定向量 $\mathbf{p} \in V$ 整体平移所得集合 $S = \mathbf{p} + W = \left\{\mathbf{p} + \mathbf{w} \mid \mathbf{w} \in W\right\}$ 称为仿射空间（Affine Space），直线 $\mathbf{x} = \mathbf{p} + t\mathbf{d}$ 与非齐次线性方程组的解集都是典型的仿射空间。

### 线性组合、线性无关、基与维数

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

线性无关意味着向量组中没有任何向量是冗余的（即无法被其余向量线性表出），而张成整个空间意味着向量组足以覆盖全部元素。同时具备“无冗余”与“全覆盖”双重品质的向量组便构成空间的坐标系。

::: definition {#def-la-basis-dim title="基与维数"}
若向量组 $\mathcal{B} = \left\{\mathbf{v}_1, \dots, \mathbf{v}_n\right\} \subseteq V$ 既线性无关又满足 $\Span\left(\mathcal{B}\right) = V$，则称 $\mathcal{B}$ 为 $V$ 的一组基（Basis）。有限维向量空间中任意一组基所含向量的个数是唯一不变的，称为 $V$ 的维数（Dimension），记作 $\dim\left(V\right) = n$（约定零空间 $\left\{\mathbf{0}\right\}$ 的维数为 $0$）。
:::

维数的良定义性由施泰尼茨交换引理（Steinitz Exchange Lemma）保证：在一个由 $m$ 个向量张成的空间中，任意线性无关向量组的长度均不超过 $m$；于是任意两组基彼此的长度都不超过对方，从而必然相等。由线性无关与张成性立即可见：向量组 $\left\{\mathbf{v}_1, \dots, \mathbf{v}_n\right\}$ 是 $V$ 的基，当且仅当 $V$ 中每个向量 $\mathbf{v}$ 都能唯一地表示为 $\displaystyle \mathbf{v} = \sum_{i=1}^n c_i \mathbf{v}_i$（若存在两种表示，两式相减即由线性无关推出系数全相等）。对于一般无限维向量空间，任意空间均存在哈梅尔基（Hamel Basis）这一事实依赖于选择公理的等价形式——佐恩引理（参见@ref(math-foundations::thm-sets-ac-equiv) 与@ref(math-foundations::ex-sets-hamel-basis)）。

例如，$\RR^3$ 的标准基为 $\mathbf{e}_1 = \left(1, 0, 0\right)^{\mathsf{T}}$、$\mathbf{e}_2 = \left(0, 1, 0\right)^{\mathsf{T}}$、$\mathbf{e}_3 = \left(0, 0, 1\right)^{\mathsf{T}}$。常见向量空间的维数归纳于@ref(tab-la-space-dims)。

::: table {#tab-la-space-dims caption="常见实向量空间及其维数"}
| **向量空间** | **维数** |
| --- | --- |
| 坐标空间 $\RR^n$ | $n$ |
| 实矩阵空间 $\RR^{m \times n}$ | $mn$ |
| 次数不超过 $n$ 的实多项式空间 $P_n$ | $n + 1$ |
| $n \times n$ 实对称矩阵空间 $\mathbb{S}^n$ | $n\left(n + 1\right) / 2$ |
| 闭区间连续函数空间 $C\left(\left[0, 1\right]\right)$ | 无限维 |
:::

::: example {#exa-la-matrix-spaces title="矩阵子空间的交与和及常微分方程解空间"}
向量空间中的「向量」不必是坐标列向量，矩阵与函数同样满足公理体系[@strang-la]：

1. **矩阵子空间与维数公式**：考虑 $3 \times 3$ 实矩阵空间 $M = \RR^{3 \times 3}$（$\dim\left(M\right) = 9$）及其两个子空间——对称矩阵空间 $\mathbb{S}^3$（由主对角线 $3$ 个自由度与上三角 $3$ 个自由度决定，$\dim\left(\mathbb{S}^3\right) = 6$）与上三角矩阵空间 $U$（$\dim\left(U\right) = 6$）。二者的交 $\mathbb{S}^3 \cap U$ 是对角矩阵空间 $D$（$\dim\left(D\right) = 3$）；而任意矩阵 $\mathbf{A} \in M$ 均可拆为对称矩阵与上三角矩阵之和（令对称阵下三角与 $\mathbf{A}$ 匹配、由对称性补齐上三角，剩余差值必为上三角阵），故 $\mathbb{S}^3 + U = M$（$\dim = 9$）。恰好验证了格拉斯曼维数公式：$\dim\left(\mathbb{S}^3\right) + \dim\left(U\right) = 6 + 6 = 3 + 9 = \dim\left(\mathbb{S}^3 \cap U\right) + \dim\left(\mathbb{S}^3 + U\right)$。须注意两个子空间的并 $\mathbb{S}^3 \cup U$ 对加法不封闭，并非子空间。
2. **齐次线性微分方程的解空间**：二阶常系数齐次方程 $y'' + y = 0$ 的全体解构成函数空间的一个二维子空间，其一组基为 $\left\{\cos x, \sin x\right\}$（也可等价取复基 $\left\{\mathrm{e}^{\mathrm{i}x}, \mathrm{e}^{-\mathrm{i}x}\right\}$），通解 $y\left(x\right) = c_1 \cos x + c_2 \sin x$ 本质上就是该二维零空间中基向量的线性组合。
:::

### 直和、商空间与对偶空间

基于已有子空间可以构造若干更深层的线性代数结构，汇总于@ref(tab-la-subspace-ops)。其中商空间 $V / W$ 正是以等价关系 $\mathbf{u} \sim \mathbf{v} \iff \mathbf{u} - \mathbf{v} \in W$（参见@ref(math-foundations::def-sets-equiv-relation)）所构造的商集赋予自然线性运算的结果；而对偶空间 $V^*$ 则是理解张量协变分量、微分形式及现代微分几何的基石。

::: table {#tab-la-subspace-ops caption="子空间运算、商空间与对偶空间"}
| **中文名称** | **英文名称** | **定义与说明** |
| --- | --- | --- |
| 子空间之和 | Sum of Subspaces | $U + W = \left\{\mathbf{u} + \mathbf{w} \mid \mathbf{u} \in U,\, \mathbf{w} \in W\right\}$，满足维数公式 $\dim\left(U + W\right) = \dim U + \dim W - \dim\left(U \cap W\right)$ |
| 子空间之交 | Intersection | $U \cap W$，任意族子空间之交仍为子空间 |
| 直和 | Direct Sum | $V = U \oplus W$，指 $V = U + W$ 且 $U \cap W = \left\{\mathbf{0}\right\}$；此时每个向量分解唯一 |
| 商空间 | Quotient Space | $V / W = \left\{\mathbf{v} + W \mid \mathbf{v} \in V\right\}$，将相差一个 $W$ 中向量的元素等同；有限维时 $\dim\left(V / W\right) = \dim V - \dim W$ |
| 线性泛函 | Linear Functional | 线性映射 $f \colon V \to \FF$ |
| 对偶空间 | Dual Space | $V^* = \mathcal{L}\left(V, \FF\right)$，由 $V$ 上全体线性泛函构成的向量空间 |
| 对偶基 | Dual Basis | 给定 $V$ 的基 $\left\{\mathbf{e}_j\right\}$，$V^*$ 中唯一满足 $e^i\left(\mathbf{e}_j\right) = \delta^i_j$ 的基 $\left\{e^i\right\}$ |
:::

借助商空间与对偶空间，两个最核心的线性代数现象——秩–零度定理与矩阵转置——获得了完全不依赖坐标与内积的本征算子解释[@axler-ladw]。

::: proposition {#prop-la-quotient-iso title="向量空间的第一同构定理（商映射视角）"}
设 $T \colon V \to W$ 为线性映射，定义商空间 $V / \ker\left(T\right)$ 上的诱导映射 $\tilde{T} \colon V / \ker\left(T\right) \to \im\left(T\right)$ 为 $\tilde{T}\left(\mathbf{v} + \ker\left(T\right)\right) = T\left(\mathbf{v}\right)$。则 $\tilde{T}$ 良定义且是线性同构：

$$
V / \ker\left(T\right) \cong \im\left(T\right).
$$ {numbered=false}

当 $V$ 有限维时，比较两侧维数 $\dim\left(V\right) - \dim\left(\ker T\right) = \dim\left(\im T\right)$ 即得秩–零度定理（@ref(thm-la-rank-nullity-map)）。
:::

::: theorem {#thm-la-dual-map title="对偶映射、零化子与转置的本征含义"}
设 $V, W$ 为有限维向量空间，$T \colon V \to W$ 为线性映射。定义**对偶映射（Dual Map）**$T' \colon W^* \to V^*$ 为 $\left(T'\varphi\right)\left(\mathbf{v}\right) = \varphi\left(T\mathbf{v}\right)$（$\varphi \in W^*,\; \mathbf{v} \in V$）；对任意子空间 $U \subseteq V$，定义其**零化子（Annihilator）**$U^0 = \left\{\varphi \in V^* \mid \forall \mathbf{u} \in U,\; \varphi\left(\mathbf{u}\right) = 0\right\} \subseteq V^*$。则：

1. **零化子维数守恒**：$\dim\left(U\right) + \dim\left(U^0\right) = \dim\left(V\right)$；
2. **核与像的对偶关系**：$\ker\left(T'\right) = \left(\im T\right)^0$ 且 $\im\left(T'\right) = \left(\ker T\right)^0$（因而 $T$ 为满射当且仅当 $T'$ 为单射，$T$ 为单射当且仅当 $T'$ 为满射）；
3. **转置即对偶映射矩阵**：在 $V, W$ 的任意基与相应对偶基下，对偶映射的表示矩阵恰好是原矩阵的转置，即 $\mathcal{M}\left(T'\right) = \mathcal{M}\left(T\right)^{\mathsf{T}}$，由此不经初等行变换立得 $\rank\left(\mathbf{A}^{\mathsf{T}}\right) = \dim\left(\im T'\right) = \dim\left(V\right) - \dim\left(\ker T\right) = \dim\left(\im T\right) = \rank\left(\mathbf{A}\right)$。
:::

## 内积空间、正交与投影 {#sec-la-inner-product}

纯向量空间仅有线性结构，尚无长度与角度的概念。赋予向量空间一个内积，便可在其上重建全部欧几里得几何。

::: definition {#def-la-inner-product title="内积与内积空间"}
设 $V$ 为实数域 $\RR$ 上的向量空间。若映射 $\left\langle \cdot, \cdot \right\rangle \colon V \times V \to \RR$ 对任意 $\mathbf{u}, \mathbf{v}, \mathbf{w} \in V$ 与 $a, b \in \RR$ 满足：

1. 对称性：$\left\langle \mathbf{u}, \mathbf{v} \right\rangle = \left\langle \mathbf{v}, \mathbf{u} \right\rangle$；
2. 双线性：$\left\langle a\mathbf{u} + b\mathbf{v}, \mathbf{w} \right\rangle = a\left\langle \mathbf{u}, \mathbf{w} \right\rangle + b\left\langle \mathbf{v}, \mathbf{w} \right\rangle$（由对称性对第二变元亦线性）；
3. 正定性：$\left\langle \mathbf{v}, \mathbf{v} \right\rangle \geq 0$，且 $\left\langle \mathbf{v}, \mathbf{v} \right\rangle = 0 \iff \mathbf{v} = \mathbf{0}$，

  则称 $\left\langle \cdot, \cdot \right\rangle$ 为实内积（Inner Product），称配备内积的向量空间为实内积空间（Inner Product Space）。内积自然诱导范数 $\left\lVert \mathbf{v} \right\rVert = \sqrt{\left\langle \mathbf{v}, \mathbf{v} \right\rangle}$。

  在复向量空间上，对称性推广为共轭对称性 $\left\langle \mathbf{u}, \mathbf{v} \right\rangle = \overline{\left\langle \mathbf{v}, \mathbf{u} \right\rangle}$，通常约定对第一变元共轭线性、对第二变元线性（或反之，如标准复内积 $\left\langle \mathbf{u}, \mathbf{v} \right\rangle = \mathbf{u}^{\mathrm{H}} \mathbf{v}$）。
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

同时，在实内积空间中，@ref(eq-la-cauchy-schwarz)保证了比值 $\left\langle \mathbf{u}, \mathbf{v} \right\rangle / \left(\left\lVert \mathbf{u} \right\rVert\left\lVert \mathbf{v} \right\rVert\right)$ 恒落于 $\left[-1, 1\right]$ 内，从而两非零向量间的夹角 $\theta = \arccos\left(\left\langle \mathbf{u}, \mathbf{v} \right\rangle / \left(\left\lVert \mathbf{u} \right\rVert\left\lVert \mathbf{v} \right\rVert\right)\right)$ 良定义。内积空间中的其余核心恒等式归纳于@ref(tab-la-inner-inequalities)。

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

  从而 $\mathbf{q}_k \perp \mathbf{q}_j$。最后，由@ref(eq-la-gram-schmidt)知 $\mathbf{q}_k$ 是 $\mathbf{v}_k$ 与 $\mathbf{q}_1, \dots, \mathbf{q}_{k-1}$ 的线性组合，故 $\Span\left(\mathbf{q}_1, \dots, \mathbf{q}_k\right) \subseteq \Span\left(\mathbf{v}_1, \dots, \mathbf{v}_k\right)$；反之移项可见 $\mathbf{v}_k$ 亦属于 $\Span\left(\mathbf{q}_1, \dots, \mathbf{q}_k\right)$，故两张成空间相等。归纳完成。
:::

Gram–Schmidt 过程不仅证明了任意有限维内积空间都存在标准正交基，而且其系数矩阵直接给出矩阵的 QR 分解（@ref(sec-la-lu-qr-chol)）。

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

在欧氏空间 $\RR^m$ 中，若 $\mathbf{Q} \in \RR^{m \times k}$ 的列向量构成 $W$ 的标准正交基，则@ref(eq-la-orth-proj)的矩阵形式即为 $\mathbf{P} = \mathbf{Q} \mathbf{Q}^{\mathsf{T}}$；对一般满列秩矩阵 $\mathbf{A} \in \RR^{m \times k}$（其列空间为 $W$），正交投影矩阵为 $\mathbf{P} = \mathbf{A}\left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)^{-1} \mathbf{A}^{\mathsf{T}}$；若 $\mathbf{A}$ 秩亏，则借助 Moore–Penrose 伪逆（@ref(def-la-pinv)）统一写为 $\mathbf{P} = \mathbf{A} \mathbf{A}^+$。容易验证，矩阵 $\mathbf{P} \in \RR^{m \times m}$ 是正交投影矩阵当且仅当其同时满足幂等性 $\mathbf{P}^2 = \mathbf{P}$ 与对称性 $\mathbf{P}^{\mathsf{T}} = \mathbf{P}$。

### 里斯表示定理与伴随算子

前文在无内积假设下通过@ref(thm-la-dual-map) 引入了对偶空间 $V^*$ 与对偶映射 $T'$；一旦空间配备内积，对偶空间便与原空间通过下述核心定理自然等同，并由此导出线性映射的伴随算子[@axler-ladw]。

::: theorem {#thm-la-riesz-rep title="里斯表示定理（Riesz Representation Theorem）"}
设 $V$ 为有限维实或复内积空间（采用对第一变元线性、第二变元共轭线性的内积约定），$\varphi \colon V \to \FF$ 为任意线性泛函（即 $\varphi \in V^*$）。则存在**唯一**的向量 $\mathbf{u} \in V$，使得对一切 $\mathbf{v} \in V$ 成立

$$
\varphi\left(\mathbf{v}\right) = \left\langle \mathbf{v}, \mathbf{u} \right\rangle.
$$ {numbered=false}

若 $\left\{\mathbf{e}_1, \dots, \mathbf{e}_n\right\}$ 为 $V$ 的任意标准正交基，则该表示向量显式给出为 $\displaystyle \mathbf{u} = \sum_{j=1}^n \overline{\varphi\left(\mathbf{e}_j\right)}\,\mathbf{e}_j$。
:::

::: proposition {#prop-la-adjoint-props title="伴随算子与四大子空间正交关系"}
设 $V, W$ 为有限维内积空间，$T \colon V \to W$ 为线性映射。对每个固定的 $\mathbf{w} \in W$，映射 $\mathbf{v} \mapsto \left\langle T\mathbf{v}, \mathbf{w} \right\rangle_W$ 是 $V$ 上的线性泛函；由@ref(thm-la-riesz-rep) 可唯一定义**伴随算子（Adjoint）**$T^* \colon W \to V$ 满足

$$
\left\langle T\mathbf{v}, \mathbf{w} \right\rangle_W = \left\langle \mathbf{v}, T^*\mathbf{w} \right\rangle_V, \qquad \forall \mathbf{v} \in V,\; \mathbf{w} \in W.
$$ {numbered=false}

伴随算子 $T^*$ 本身是线性映射，与对偶映射 $T'$ 形成鲜明对照：

1. **代数律**：$\left(S + T\right)^* = S^* + T^*$，$\left(\lambda T\right)^* = \overline{\lambda}\,T^*$，$\left(T^*\right)^* = T$，$\left(ST\right)^* = T^* S^*$；
2. **正交补刻画**：$\ker\left(T^*\right) = \left(\im T\right)^\perp$ 且 $\im\left(T^*\right) = \left(\ker T\right)^\perp$（与无内积的零化子公式 $\ker\left(T'\right) = \left(\im T\right)^0$ 平行，且在 $\RR^n$ 下还原为线性代数基本定理 @ref(thm-la-four-subspaces)）；
3. **矩阵表示**：在 $V, W$ 的标准正交基下，伴随算子的矩阵恰为原矩阵的共轭转置：$\mathcal{M}\left(T^*\right) = \mathcal{M}\left(T\right)^{\mathrm{H}}$。
:::

## 线性映射、坐标变换与仿射变换 {#sec-la-linear-maps}

### 线性映射、核空间与秩–零度定理

正如集合论中的一般函数保持集合元素间的对应关系（@ref(math-foundations::def-sets-inj-surj-bij)），向量空间之间保持线性结构的映射称为线性映射。

::: definition {#def-la-linear-map title="线性映射"}
设 $V, W$ 为同一数域 $\FF$ 上的向量空间。若映射 $T \colon V \to W$ 对任意 $\mathbf{u}, \mathbf{v} \in V$ 与 $a, b \in \FF$ 均满足

$$
T\left(a\mathbf{u} + b\mathbf{v}\right) = a T\left(\mathbf{u}\right) + b T\left(\mathbf{v}\right),
$$ {#eq-la-linear-map}

  则称 $T$ 为从 $V$ 到 $W$ 的线性映射（Linear Map）；当 $V = W$ 时亦称线性算子（Linear Operator）。
:::

令 $a = b = 0$ 立知任何线性映射必保持零向量：$T\left(\mathbf{0}_V\right) = \mathbf{0}_W$。线性映射 $T \colon V \to W$ 关联着两个核心子空间：

- 核空间（Kernel / Null Space）：$\ker\left(T\right) = \left\{\mathbf{v} \in V \mid T\left(\mathbf{v}\right) = \mathbf{0}_W\right\} \subseteq V$，其维数称为零度（Nullity）；
- 像空间（Image / Range）：$\im\left(T\right) = \left\{T\left(\mathbf{v}\right) \mid \mathbf{v} \in V\right\} \subseteq W$，其维数称为秩（Rank）。

结合集合论的单满射定义（@ref(math-foundations::def-sets-inj-surj-bij)），线性映射 $T$ 是单射当且仅当 $\ker\left(T\right) = \left\{\mathbf{0}_V\right\}$（因为 $T\left(\mathbf{u}\right) = T\left(\mathbf{v}\right) \iff T\left(\mathbf{u} - \mathbf{v}\right) = \mathbf{0}_W$）；是满射当且仅当 $\im\left(T\right) = W$；既是单射又是满射的线性映射称为线性同构（Isomorphism），此时存在线性逆映射 $T^{-1} \colon W \to V$。当 $V = W$ 时，线性映射称为自同态（Endomorphism），可逆自同态称为自同构（Automorphism）。

核空间与像空间的维数之间存在一条贯穿整个线性代数的守恒律。

::: theorem {#thm-la-rank-nullity-map title="秩–零度定理（Rank–Nullity Theorem）"}
设 $V$ 为有限维向量空间，$T \colon V \to W$ 为线性映射，则 $\ker\left(T\right)$ 与 $\im\left(T\right)$ 均为有限维子空间，且满足

$$
\dim\left(\im T\right) + \dim\left(\ker T\right) = \dim\left(V\right).
$$ {#eq-la-rank-nullity-map}
:::

::: proof
记 $n = \dim\left(V\right)$，$k = \dim\left(\ker T\right) \leq n$，取 $\ker\left(T\right)$ 的一组基 $\left\{\mathbf{u}_1, \dots, \mathbf{u}_k\right\}$（若 $k = 0$ 则取空集）。由基扩张定理，可将该线性无关组扩充为 $V$ 的一组基 $\left\{\mathbf{u}_1, \dots, \mathbf{u}_k, \mathbf{v}_1, \dots, \mathbf{v}_r\right\}$，其中 $k + r = n$。下面证明 $\mathcal{S} = \left\{T\left(\mathbf{v}_1\right), \dots, T\left(\mathbf{v}_r\right)\right\}$ 是 $\im\left(T\right)$ 的一组基。

  首先证张成性：任取 $\mathbf{w} = T\left(\mathbf{v}\right) \in \im\left(T\right)$，将 $\mathbf{v} \in V$ 沿上述基展开为 $\displaystyle \mathbf{v} = \sum_{i=1}^k a_i \mathbf{u}_i + \sum_{j=1}^r b_j \mathbf{v}_j$。作用 $T$ 并注意到 $T\left(\mathbf{u}_i\right) = \mathbf{0}_W$，即得

$$
\mathbf{w} = T\left(\mathbf{v}\right) = \sum_{j=1}^r b_j T\left(\mathbf{v}_j\right) \in \Span\left(\mathcal{S}\right).
$$ {numbered=false}

  其次证线性无关性：设 $\displaystyle \sum_{j=1}^r c_j T\left(\mathbf{v}_j\right) = \mathbf{0}_W$。由线性性得 $\displaystyle T\left(\sum_{j=1}^r c_j \mathbf{v}_j\right) = \mathbf{0}_W$，从而 $\displaystyle \sum_{j=1}^r c_j \mathbf{v}_j \in \ker\left(T\right)$。因此存在标量 $d_1, \dots, d_k$ 使

$$
\sum_{j=1}^r c_j \mathbf{v}_j = \sum_{i=1}^k d_i \mathbf{u}_i \implies \sum_{i=1}^k d_i \mathbf{u}_i - \sum_{j=1}^r c_j \mathbf{v}_j = \mathbf{0}_V.
$$ {numbered=false}

  由于 $\left\{\mathbf{u}_1, \dots, \mathbf{u}_k, \mathbf{v}_1, \dots, \mathbf{v}_r\right\}$ 是 $V$ 的基，所有系数必为零，特别地 $c_1 = \dots = c_r = 0$。故 $\mathcal{S}$ 是 $\im\left(T\right)$ 的基，$\dim\left(\im T\right) = r$，从而 $\dim\left(\im T\right) + \dim\left(\ker T\right) = r + k = n = \dim\left(V\right)$。
:::

### 矩阵表示、基变换与仿射齐次坐标

在有限维向量空间 $V$（基为 $\mathcal{B} = \left\{\mathbf{b}_1, \dots, \mathbf{b}_n\right\}$）与 $W$（基为 $\mathcal{C} = \left\{\mathbf{c}_1, \dots, \mathbf{c}_m\right\}$）选定基后，任意线性映射 $T \colon V \to W$ 完全由其对基向量的像 $T\left(\mathbf{b}_1\right), \dots, T\left(\mathbf{b}_n\right)$ 唯一决定：将每个像在基 $\mathcal{C}$ 下的坐标作为第 $j$ 列，便构成 $T$ 的表示矩阵 $\mathbf{A} \in \FF^{m \times n}$，使得 $\left[T\left(\mathbf{x}\right)\right]_{\mathcal{C}} = \mathbf{A} \left[\mathbf{x}\right]_{\mathcal{B}}$。在标准欧氏平面 $\RR^2$ 中，几种基本几何线性变换对应的标准矩阵汇总于@ref(tab-la-2d-transforms)。

::: table {#tab-la-2d-transforms caption="常见二维几何线性变换及其标准矩阵"}
| **几何变换** | **二维变换矩阵** |
| --- | --- |
| 缩放（沿坐标轴缩放 $s_x, s_y$ 倍） | $\left[\begin{smallmatrix} s_x & 0 \\ 0 & s_y \end{smallmatrix}\right]$ |
| 逆时针旋转角 $\theta$ | $\left[\begin{smallmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{smallmatrix}\right]$ |
| 水平剪切（剪切因子 $k$） | $\left[\begin{smallmatrix} 1 & k \\ 0 & 1 \end{smallmatrix}\right]$ |
| 关于 $Y$ 轴反射 | $\left[\begin{smallmatrix} -1 & 0 \\ 0 & 1 \end{smallmatrix}\right]$ |
| 向 $X$ 轴正交投影 | $\left[\begin{smallmatrix} 1 & 0 \\ 0 & 0 \end{smallmatrix}\right]$ |
:::

::: example {#exa-la-diff-operator title="多项式空间上求导算子的矩阵表示"}
取输入空间为三次多项式空间 $P_3$（基 $\mathcal{B} = \left\{1, x, x^2, x^3\right\}$）、输出空间为二次多项式空间 $P_2$（基 $\mathcal{C} = \left\{1, x, x^2\right\}$），考虑求导线性映射 $T = \frac{\mathrm{d}}{\mathrm{d}x} \colon P_3 \to P_2$[@strang-la]。逐一将 $T$ 作用在输入基向量上，并在输出基 $\mathcal{C}$ 下写出坐标：

$$
T\left(1\right) = 0, \qquad T\left(x\right) = 1, \qquad T\left(x^2\right) = 2x, \qquad T\left(x^3\right) = 3x^2,
$$ {numbered=false}

将四个坐标向量依次排成列，立得求导算子的 $3 \times 4$ 矩阵表示：

$$
\mathbf{A} = \begin{bmatrix}
  0 & 1 & 0 & 0 \\
  0 & 0 & 2 & 0 \\
  0 & 0 & 0 & 3
\end{bmatrix},
\qquad
\mathbf{A} \begin{bmatrix} c_0 \\ c_1 \\ c_2 \\ c_3 \end{bmatrix}
= \begin{bmatrix} c_1 \\ 2c_2 \\ 3c_3 \end{bmatrix}.
$$ {numbered=false}

由此可见，求导在多项式坐标空间中退化为稀疏矩阵乘法，其核空间 $\ker\left(T\right) = \Span\left(1\right)$ 对应全体常数多项式，而对角化与奇异值分解本质上都是为线性算子寻找「最简洁」的输入输出基。
:::

若在同一空间 $V$ 上切换坐标系，设新基向量在旧基下的坐标依次排成可逆过渡矩阵 $\mathbf{P} = \left[\mathbf{b}_1, \dots, \mathbf{b}_n\right]$，则同一向量的旧坐标与新坐标满足

$$
\left[\mathbf{v}\right]_{\mathrm{old}} = \mathbf{P} \left[\mathbf{v}\right]_{\mathrm{new}}, \qquad \left[\mathbf{v}\right]_{\mathrm{new}} = \mathbf{P}^{-1} \left[\mathbf{v}\right]_{\mathrm{old}}.
$$ {numbered=false}

由此，同一线性算子 $T \colon V \to V$ 在新旧两组基下的表示矩阵满足相似变换（Similarity Transformation）：

$$
\mathbf{A}_{\mathrm{new}} = \mathbf{P}^{-1} \mathbf{A}_{\mathrm{old}} \mathbf{P}.
$$ {#eq-la-similarity}

容易验证，矩阵相似关系满足自反性、对称性与传递性，因而是方阵集合上的等价关系（@ref(math-foundations::def-sets-equiv-relation)）；相似矩阵本质上是同一个线性算子在不同观测坐标系下的不同「投影」。在信号处理与图像压缩中，挑选恰当的新基 $\mathbf{W}$ 具有核心工程价值：例如 JPEG 将图像划分为 $8 \times 8$ 像素块，经无损正交基变换 $\mathbf{c} = \mathbf{W}^{-1} \mathbf{x} = \mathbf{W}^{\mathsf{T}} \mathbf{x}$（离散余弦/傅里叶基或 Haar 小波基）将能量高度集中到少数低频大系数上，随后阈值化舍弃大量微小高频系数得到稀疏向量 $\tilde{\mathbf{c}}$，再由 $\tilde{\mathbf{x}} = \mathbf{W} \tilde{\mathbf{c}}$ 重构图像。好的压缩基同时具备两条性质：基变换与逆变换存在快速算法（如 FFT 或快速小波变换），且仅保留极少数基向量即可高精度逼近平滑自然信号[@strang-la]。

在几何建模与计算机图形学中，经常需要将线性变换与平移组合为仿射变换（Affine Transformation）$T\left(\mathbf{x}\right) = \mathbf{A}\mathbf{x} + \mathbf{b}$。当 $\mathbf{b} \neq \mathbf{0}$ 时，$T\left(\mathbf{0}\right) = \mathbf{b} \neq \mathbf{0}$，故仿射变换不是原空间上的线性映射。为此引入齐次坐标（Homogeneous Coordinates），在三维点末尾补 $1$ 升维至 $\RR^4$，便将仿射变换统一为单个 $4 \times 4$ 矩阵乘法：

$$
\begin{bmatrix} \mathbf{x}' \\ 1 \end{bmatrix}
  = \begin{bmatrix} \mathbf{A} & \mathbf{b} \\ \mathbf{0}^{\mathsf{T}} & 1 \end{bmatrix}
    \begin{bmatrix} \mathbf{x} \\ 1 \end{bmatrix}.
$$ {#eq-la-homogeneous}

@ref(eq-la-homogeneous)使平移、旋转与缩放的连续复合归结为简单的矩阵连乘，构成了计算机图形学中模型矩阵（Model Matrix）与视图矩阵（View Matrix）的代数基础；若进一步放宽末行约束并配合齐次除法，则可表达三维透视投影（射影变换）。
