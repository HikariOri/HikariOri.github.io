---
id: ch-la-dual
title: "对偶空间与商空间（选读）"
---

# 对偶空间与商空间（选读）

同一台仪器可以提出两个问题。给定输入，如何读出一个数？给定读数，哪些输入无法区分？第一个问题引出线性泛函，第二个问题引出商空间。

## 用线性泛函读取坐标 {#sec-la-dual}

取值在标量域里的线性映射叫作**线性泛函**。把所有这样的映射收集起来，逐点相加和数乘，就得到对偶空间 $V^*$。在有限维空间里，每个坐标都是一个线性泛函。

::: example {#ex-la-dual-readings title="过渡矩阵的每一行读出什么？"}
取 @ref(ex-la-basis-choice) 的基 $u=(1,2)$、$v=(-2,1)$。令

$$
\alpha(x,y)=\frac{x+2y}{5},\qquad
\beta(x,y)=\frac{-2x+y}{5}.
$$ {numbered=false}

代入可得 $\alpha(u)=\beta(v)=1$，$\alpha(v)=\beta(u)=0$。因此 $\alpha,\beta$ 分别读出 $u,v$ 的系数。任意线性泛函 $\ell$ 都唯一地写成 $\ell(u)\alpha+\ell(v)\beta$，所以这两个泛函构成对偶基。它们在标准坐标下正好是 $\mathbf P^{-1}$ 的两行。
:::

## 把相同读数的输入视作一类 {#sec-la-quotient}

设 $W$ 是 $V$ 的子空间。若 $x-y\in W$，就把 $x,y$ 归入同一类。每一类是一个陪集 $x+W$。定义 $(x+W)+(y+W)=(x+y)+W$，$a(x+W)=ax+W$。换代表元只会让结果相差一个 $W$ 中的向量，运算因此与代表元的选取无关。全体陪集构成商空间 $V/W$。

::: example {#ex-la-quotient-fibres title="一条直线对应一个读数"}
令 $T(x,y)=x+2y$，则 $W=\ker T=\Span((-2,1))$。$(3,0)$ 和 $(1,1)$ 相差 $(2,-1)\in W$，代表同一个陪集。每个读数恰好确定一条平行于 $W$ 的直线。把整条直线当作一个元素后，商空间就与 $\RR$ 同构。
:::

::: proposition {#prop-la-quotient-iso title="向量空间的第一同构定理（商映射视角）"}
设 $T \colon V \to W$ 为线性映射，定义商空间 $V / \ker\left(T\right)$ 上的诱导映射 $\tilde{T} \colon V / \ker\left(T\right) \to \im\left(T\right)$ 为 $\tilde{T}\left(\mathbf{v} + \ker\left(T\right)\right) = T\left(\mathbf{v}\right)$。则 $\tilde{T}$ 良定义且是线性同构：

$$
V / \ker\left(T\right) \cong \im\left(T\right).
$$ {numbered=false}

当 $V$ 有限维时，比较两侧维数 $\dim\left(V\right) - \dim\left(\ker T\right) = \dim\left(\im T\right)$ 即得秩–零度定理（@ref(thm-la-rank-nullity-map)）。
:::

::: proof
$T(x)=T(y)$ 等价于 $x-y\in\ker T$，也就等价于两个陪集相同。这同时说明映射与代表元的选取无关且为单射。像空间中的每个元素都有原像，满射性成立。线性由陪集的加法和数乘直接得到。
:::

## 对偶映射与转置 {#sec-la-transpose-dual}

::: theorem {#thm-la-dual-map title="对偶映射、零化子与转置的本征含义"}
设 $V, W$ 为有限维向量空间，$T \colon V \to W$ 为线性映射。定义**对偶映射（Dual Map）**$T' \colon W^* \to V^*$ 为 $\left(T'\varphi\right)\left(\mathbf{v}\right) = \varphi\left(T\mathbf{v}\right)$（$\varphi \in W^*,\; \mathbf{v} \in V$）；对任意子空间 $U \subseteq V$，定义其**零化子（Annihilator）**$U^0 = \left\{\varphi \in V^* \mid \forall \mathbf{u} \in U,\; \varphi\left(\mathbf{u}\right) = 0\right\} \subseteq V^*$。则：

1. **零化子维数守恒**：$\dim\left(U\right) + \dim\left(U^0\right) = \dim\left(V\right)$；
2. **核与像的对偶关系**：$\ker\left(T'\right) = \left(\im T\right)^0$ 且 $\im\left(T'\right) = \left(\ker T\right)^0$（因而 $T$ 为满射当且仅当 $T'$ 为单射，$T$ 为单射当且仅当 $T'$ 为满射）；
3. **转置即对偶映射矩阵**：在 $V, W$ 的任意基与相应对偶基下，对偶映射的表示矩阵恰好是原矩阵的转置，即 $\mathcal{M}\left(T'\right) = \mathcal{M}\left(T\right)^{\mathsf{T}}$，由此不经初等行变换立得 $\rank\left(\mathbf{A}^{\mathsf{T}}\right) = \dim\left(\im T'\right) = \dim\left(V\right) - \dim\left(\ker T\right) = \dim\left(\im T\right) = \rank\left(\mathbf{A}\right)$。
:::

::: proof
把 $U$ 的基扩充为 $V$ 的基。在对偶基中，恰好由新增方向对应的泛函张成 $U^0$，这就给出维数公式。$\varphi\circ T=0$ 当且仅当 $\varphi$ 在 $\im T$ 上为零，故得到核的等式。所有 $\varphi\circ T$ 都在 $\ker T$ 上为零。反过来，若 $\ell$ 在 $\ker T$ 上为零，就可令 $\varphi(Tv)=\ell(v)$，再扩充基把 $\varphi$ 延拓到整个 $W$，故得到像的等式。最后，若 $T(e_j)=\sum_i a_{ij}f_i$，则 $(T'f^i)(e_j)=a_{ij}$，两个下标交换位置，矩阵就转置了。
:::

::: table {#tab-la-subspace-ops caption="子空间运算、商空间与对偶空间"}
| **中文名称** | **英文名称** | **定义与说明** |
| --- | --- | --- |
| 子空间之和 | Sum of Subspaces | $U + W = \left\{\mathbf{u} + \mathbf{w} \mid \mathbf{u} \in U,\, \mathbf{w} \in W\right\}$，满足维数公式 $\dim\left(U + W\right) = \dim U + \dim W - \dim\left(U \cap W\right)$ |
| 子空间之交 | Intersection | $U \cap W$，任意族子空间之交仍为子空间 |
| 直和 | Direct Sum | $V = U \oplus W$，指 $V = U + W$ 且 $U \cap W = \left\{\mathbf{0}\right\}$；此时每个向量分解唯一 |
| 商空间 | Quotient Space | $V / W = \left\{\mathbf{v} + W \mid \mathbf{v} \in V\right\}$，将相差一个 $W$ 中向量的元素等同；有限维时 $\dim\left(V / W\right) = \dim V - \dim W$ |
| 线性泛函 | Linear Functional | 线性映射 $f \colon V \to \FF$ |
| 对偶空间 | Dual Space | $V^* = \mathcal{L}\left(V, \FF\right)$，由 $V$ 上全体线性泛函构成的向量空间 |
| 对偶基 | Dual Basis | 给定有限维空间 $V$ 的基 $\left\{\mathbf{e}_j\right\}$，$V^*$ 中唯一满足 $e^i\left(\mathbf{e}_j\right) = \delta^i_j$ 的基 $\left\{e^i\right\}$ |
:::

::: exercise {#ex-la-coset title="另一个泛函能在商空间上取值吗？"}
在 @ref(ex-la-quotient-fibres) 的商空间上，能否用代表元的第一坐标定义一个函数？
:::

::: solution {fold="closed"}
不能。$(3,0)$ 和 $(1,1)$ 代表同一类，第一坐标分别为 $3$ 和 $1$。线性泛函必须在 $W$ 上恒为零才能给出与代表元无关的读数。
:::
