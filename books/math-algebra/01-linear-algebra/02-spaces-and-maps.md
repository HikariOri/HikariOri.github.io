---
id: ch-la-spaces
title: 向量空间、基与线性映射
---

# 向量空间、基与线性映射

在 @ref(ex-la-dependent-readings) 中，第二列是第一列的两倍。它没有带来新的输出方向。要知道一组向量能生成哪些结果、其中哪些可以删去，需要把「够用」和「没有多余」分开检查 [@axler-ladw]。

## 向量空间、基与维数 {#sec-la-vector-spaces}

### 向量空间公理与子空间

::: definition {#def-la-vec-space title="向量空间"}
设 $V$ 为非空集合，$\FF$ 为数域（通常取 $\RR$ 或 $\CC$）。若在 $V$ 上定义了向量加法 $\left(\mathbf{u}, \mathbf{v}\right) \mapsto \mathbf{u} + \mathbf{v}$ 与标量乘法 $\left(a, \mathbf{v}\right) \mapsto a\mathbf{v}$，且对任意 $\mathbf{u}, \mathbf{v}, \mathbf{w} \in V$ 及 $a, b \in \FF$ 满足@ref(tab-la-vs-axioms) 所列的十条公理，则称 $V$ 为域 $\FF$ 上的向量空间（Vector Space，亦称线性空间）。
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

::: example {#ex-la-line-subspace title="两条平行线，哪条是子空间？"}
满足 $x+2y=0$ 的向量可以写成 $t\left(-2,1\right)^{\mathsf T}$。两个这样的向量相加，参数相加。乘以标量，参数也乘同一标量。取 $t=0$ 就得到零向量。

把右端改成 $3$，整条线平移了。零向量不再满足等式，两组解相加后左端还会变成 $6$。这条平移后的直线不构成子空间。
:::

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

::: example {#ex-la-basis-choice title="替换第二列，能否得到一组基？"}
记 $\mathbf u=\left(1,2\right)^{\mathsf T}$，$\mathbf v=\left(-2,1\right)^{\mathsf T}$。向量 $\mathbf u,2\mathbf u$ 只能张成一条直线。改用 $\mathbf u,\mathbf v$，要把任意 $\left(a,b\right)^{\mathsf T}$ 写成 $s\mathbf u+t\mathbf v$，就要解

$$
\begin{aligned}
s-2t&=a,\\
2s+t&=b.
\end{aligned}
$$ {numbered=false}

消元得 $s=\left(a+2b\right)/5$、$t=\left(b-2a\right)/5$。每个目标都有解，说明能张成平面。零向量只有 $s=t=0$ 这一组解，说明线性无关。以后记这组有序基为 $\mathcal B=\left(\mathbf u,\mathbf v\right)$。
:::

维数的良定义性由施泰尼茨交换引理（Steinitz Exchange Lemma）保证：在一个由 $m$ 个向量张成的空间中，任意线性无关向量组的长度均不超过 $m$；于是任意两组基彼此的长度都不超过对方，从而必然相等。由线性无关与张成性立即可见：向量组 $\left\{\mathbf{v}_1, \dots, \mathbf{v}_n\right\}$ 是 $V$ 的基，当且仅当 $V$ 中每个向量 $\mathbf{v}$ 都能唯一地表示为 $\displaystyle \mathbf{v} = \sum_{i=1}^n c_i \mathbf{v}_i$（若存在两种表示，两式相减即由线性无关推出系数全相等）。对于一般无限维向量空间，任意空间均存在哈梅尔基（Hamel Basis）这一事实依赖于选择公理的等价形式——佐恩引理（参见 @ref(math-foundations::thm-sets-ac-equiv) 与 @ref(math-foundations::ex-sets-hamel-basis)）。

例如，$\RR^3$ 的标准基为 $\mathbf{e}_1 = \left(1, 0, 0\right)^{\mathsf{T}}$、$\mathbf{e}_2 = \left(0, 1, 0\right)^{\mathsf{T}}$、$\mathbf{e}_3 = \left(0, 0, 1\right)^{\mathsf{T}}$。常见向量空间的维数归纳于 @ref(tab-la-space-dims)。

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

## 线性映射、坐标变换与仿射变换 {#sec-la-linear-maps}

### 线性映射、核空间与秩–零度定理

线性映射保持线性组合。检验时既要看向量相加，也要看标量乘法。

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

::: example {#ex-la-nullity-reading title="两个输入方向分别去了哪里？"}
让 $T$ 左乘 @ref(eq-la-running-matrix) 中的矩阵 $\mathbf A$。由列向量的计算，像由 $\mathbf u$ 张成，核由 $\mathbf v$ 张成。它们各有一维，维数之和等于输入空间的维数 $2$。核的每个向量都给出一种不改变读数的输入改动。
:::

### 矩阵表示、基变换与仿射齐次坐标

在有限维向量空间 $V$（基为 $\mathcal{B} = \left\{\mathbf{b}_1, \dots, \mathbf{b}_n\right\}$）与 $W$（基为 $\mathcal{C} = \left\{\mathbf{c}_1, \dots, \mathbf{c}_m\right\}$）选定基后，任意线性映射 $T \colon V \to W$ 完全由其对基向量的像 $T\left(\mathbf{b}_1\right), \dots, T\left(\mathbf{b}_n\right)$ 唯一决定：将每个像在基 $\mathcal{C}$ 下的坐标作为第 $j$ 列，便构成 $T$ 的表示矩阵 $\mathbf{A} \in \FF^{m \times n}$，使得 $\left[T\left(\mathbf{x}\right)\right]_{\mathcal{C}} = \mathbf{A} \left[\mathbf{x}\right]_{\mathcal{B}}$。在标准欧氏平面 $\RR^2$ 中，几种基本几何线性变换对应的标准矩阵汇总于 @ref(tab-la-2d-transforms)。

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

## 换基时先乘哪一个矩阵 {#sec-la-change-basis}

若在同一空间 $V$ 上切换坐标系，设新基向量在旧基下的坐标依次排成可逆过渡矩阵 $\mathbf{P} = \left[\mathbf{b}_1, \dots, \mathbf{b}_n\right]$，则同一向量的旧坐标与新坐标满足

$$
\left[\mathbf{v}\right]_{\mathrm{old}} = \mathbf{P} \left[\mathbf{v}\right]_{\mathrm{new}}, \qquad \left[\mathbf{v}\right]_{\mathrm{new}} = \mathbf{P}^{-1} \left[\mathbf{v}\right]_{\mathrm{old}}.
$$ {numbered=false}

由此，同一线性算子 $T \colon V \to V$ 在新旧两组基下的表示矩阵满足相似变换（Similarity Transformation）：

$$
\mathbf{A}_{\mathrm{new}} = \mathbf{P}^{-1} \mathbf{A}_{\mathrm{old}} \mathbf{P}.
$$ {#eq-la-similarity}

::: example {#ex-la-basis-similarity title="同一条测量规则的两张矩阵表"}
沿用 @ref(ex-la-basis-choice) 的有序基。新基向量用旧坐标写成列，得到

$$
\mathbf P=\begin{bmatrix}1&-2\\2&1\end{bmatrix},
\qquad
\mathbf P^{-1}=\frac15\begin{bmatrix}1&2\\-2&1\end{bmatrix}.
$$ {numbered=false}

先让 $\mathbf A$ 作用于两个新基向量。第一列变成 $5\mathbf u$，第二列变成零。把结果换回新坐标，得到

$$
\begin{aligned}
\mathbf A\mathbf P&=\begin{bmatrix}5&0\\10&0\end{bmatrix},\\
\mathbf P^{-1}\mathbf A\mathbf P&=\begin{bmatrix}5&0\\0&0\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

用同一输入验算。新坐标 $\left(1,1\right)^{\mathsf T}$ 表示旧坐标 $\mathbf u+\mathbf v=\left(-1,3\right)^{\mathsf T}$。直接用旧矩阵算得 $\left(5,10\right)^{\mathsf T}$。用新矩阵先得到新坐标 $\left(5,0\right)^{\mathsf T}$，再乘 $\mathbf P$ 得到同样的结果。
:::

![从新坐标转换到旧坐标再施加变换，与先施加新矩阵再切回旧坐标得到同一结果](../assets/figures/la-basis.svg) {#fig-la-basis caption="从左上走到右下，两条路线给出同一个输出。竖向箭头都用同一个过渡矩阵把新坐标换成旧坐标。"}

相似矩阵描述同一算子在不同基下的作用。换基可逆，因而相似性是 @ref(math-foundations::def-sets-equiv-relation, text="等价关系")。下文还会用另一种思路找到这组基，见 @ref(ex-la-running-eigen)。

### 加上平移后怎样表示

在几何建模与计算机图形学中，经常需要将线性变换与平移组合为仿射变换（Affine Transformation）$T\left(\mathbf{x}\right) = \mathbf{A}\mathbf{x} + \mathbf{b}$。当 $\mathbf{b} \neq \mathbf{0}$ 时，$T\left(\mathbf{0}\right) = \mathbf{b} \neq \mathbf{0}$，故仿射变换不是原空间上的线性映射。为此引入齐次坐标（Homogeneous Coordinates），在三维点末尾补 $1$ 升维至 $\RR^4$，便将仿射变换统一为单个 $4 \times 4$ 矩阵乘法：

$$
\begin{bmatrix} \mathbf{x}' \\ 1 \end{bmatrix}
  = \begin{bmatrix} \mathbf{A} & \mathbf{b} \\ \mathbf{0}^{\mathsf{T}} & 1 \end{bmatrix}
    \begin{bmatrix} \mathbf{x} \\ 1 \end{bmatrix}.
$$ {#eq-la-homogeneous}

@ref(eq-la-homogeneous) 使平移、旋转与缩放的连续复合归结为简单的矩阵连乘，构成了计算机图形学中模型矩阵（Model Matrix）与视图矩阵（View Matrix）的代数基础；若进一步放宽末行约束并配合齐次除法，则可表达三维透视投影（射影变换）。

## 直和、商空间与对偶空间（选读） {#sec-la-dual}

基于已有子空间可以构造若干更深层的线性代数结构，汇总于 @ref(tab-la-subspace-ops)。其中商空间 $V / W$ 正是以等价关系 $\mathbf{u} \sim \mathbf{v} \iff \mathbf{u} - \mathbf{v} \in W$（参见 @ref(math-foundations::def-sets-equiv-relation)）所构造的商集赋予自然线性运算的结果；而对偶空间 $V^*$ 则是理解张量协变分量、微分形式及现代微分几何的基石。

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

::: exercise {#ex-la-basis-check title="把新旧坐标分开"}
沿用 $\mathcal B$，某向量的旧坐标为 $\left(1,7\right)^{\mathsf T}$。求新坐标，再求它经 $T$ 作用后的旧坐标。
:::

::: solution {fold="closed"}
左乘 $\mathbf P^{-1}$ 得新坐标 $\left(3,1\right)^{\mathsf T}$。新矩阵使第一分量乘以 $5$，第二分量归零，故输出为 $15\mathbf u=\left(15,30\right)^{\mathsf T}$。用原矩阵直接相乘也得到这两个数。
:::
