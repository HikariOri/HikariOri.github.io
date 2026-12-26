---
id: ch-la-maps
title: "线性映射与矩阵表示"
---

# 线性映射与矩阵表示

给定一条测量规则，能否只测一组基向量，就推算出任何输入的读数？对于线性映射，答案是肯定的。

## 线性映射与线性组合 {#sec-la-linear-maps}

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

::: example {#ex-la-nullity-reading title="基向量的像"}
让 $T$ 左乘 @ref(eq-la-running-matrix) 中的矩阵 $\mathbf A$。由列向量的计算，像由 $\mathbf u$ 张成，核由 $\mathbf v$ 张成。它们各有一维，维数之和等于输入空间的维数 $2$。核的每个向量都给出一种不改变读数的输入改动。
:::

## 从基向量的像写出矩阵 {#sec-la-matrix-representation}

若线性映射 $T$ 是双射，就称它为**线性同构**（linear isomorphism）。逆映射仍线性，因为 $aT(u)+bT(v)=T(au+bv)$。例如，把向量送到它在固定有序基下的坐标，给出 $V$ 到 $\FF^n$ 的同构。于是同一数域上的两个有限维空间同构，当且仅当它们维数相同。

::: example {#ex-la-values-iso title="用两个采样值恢复一条直线"}
令 $T:P_1(\RR)\to\RR^2$ 把 $p$ 送到 $(p(0),p(1))$。求值保持线性组合。给定任意一对读数 $(s,t)$，唯一原像为 $p(x)=s+(t-s)x$，所以这是同构。若把定义域扩大到 $P_2(\RR)$，非零的 $x(1-x)$ 也被送到零，单射性随之消失。
:::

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
取输入空间为三次多项式空间 $P_3$（基 $\mathcal{B} = \left\{1, x, x^2, x^3\right\}$）、输出空间为二次多项式空间 $P_2$（基 $\mathcal{C} = \left\{1, x, x^2\right\}$），考察求导线性映射 $T = \frac{\mathrm{d}}{\mathrm{d}x} \colon P_3 \to P_2$[@strang-la]。逐一将 $T$ 作用在输入基向量上，并在输出基 $\mathcal{C}$ 下写出坐标：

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

## 换基公式与过渡矩阵的乘法次序 {#sec-la-change-basis}

回到 @ref(ex-la-basis-choice) 中的基。输入和输出都要换坐标，见 @ref(fig-la-basis)。

记 $\mathbf P$ 为新基向量的旧坐标按列排成的矩阵。输入先乘 $\mathbf P$ 转回旧坐标，作用旧矩阵后，输出再乘 $\mathbf P^{-1}$ 转回新坐标。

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

取 $\mathbf A=\left[\begin{smallmatrix}1&2\\2&4\end{smallmatrix}\right]$。先让 $\mathbf A$ 作用于两个新基向量。第一列变成 $5\mathbf u$，第二列变成零。把结果换回新坐标，得到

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

### 仿射变换与齐次坐标

在几何建模与计算机图形学中，经常需要将线性变换与平移组合为仿射变换（Affine Transformation）$T\left(\mathbf{x}\right) = \mathbf{A}\mathbf{x} + \mathbf{b}$。当 $\mathbf{b} \neq \mathbf{0}$ 时，$T\left(\mathbf{0}\right) = \mathbf{b} \neq \mathbf{0}$，故仿射变换不是原空间上的线性映射。为此引入齐次坐标（Homogeneous Coordinates），在三维点末尾补 $1$ 升维至 $\RR^4$，便将仿射变换统一为单个 $4 \times 4$ 矩阵乘法：

$$
\begin{bmatrix} \mathbf{x}' \\ 1 \end{bmatrix}
  = \begin{bmatrix} \mathbf{A} & \mathbf{b} \\ \mathbf{0}^{\mathsf{T}} & 1 \end{bmatrix}
    \begin{bmatrix} \mathbf{x} \\ 1 \end{bmatrix}.
$$ {#eq-la-homogeneous}

@ref(eq-la-homogeneous) 使平移、旋转与缩放的连续复合归结为简单的矩阵连乘，构成了计算机图形学中模型矩阵（Model Matrix）与视图矩阵（View Matrix）的代数基础；若进一步放宽末行约束并配合齐次除法，则可表达三维透视投影（射影变换）。

::: exercise {#ex-la-basis-check title="把新旧坐标分开"}
沿用 @ref(ex-la-basis-similarity) 中的 $\mathcal B$ 与测量规则 $T$，某向量的旧坐标为 $\left(1,7\right)^{\mathsf T}$。求新坐标，再求它经 $T$ 作用后的旧坐标。
:::

::: solution {fold="closed"}
左乘 $\mathbf P^{-1}$ 得新坐标 $\left(3,1\right)^{\mathsf T}$。新矩阵使第一分量乘以 $5$，第二分量归零，故输出为 $15\mathbf u=\left(15,30\right)^{\mathsf T}$。用原矩阵直接相乘也得到这两个数。
:::
