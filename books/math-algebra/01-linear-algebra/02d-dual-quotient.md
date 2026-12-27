---
id: ch-la-dual
title: "对偶空间与商空间（选读）"
---

# 对偶空间与商空间（选读）

同一台仪器可以提出两个问题。给定输入，如何读出一个数？给定读数，哪些输入无法区分？第一个问题引出线性泛函，第二个问题引出商空间。

## 用线性泛函读取坐标 {#sec-la-dual}

线性映射 $\ell\colon V\to\FF$ 称为**线性泛函**（linear functional）。所有这样的映射按点相加、数乘，构成**对偶空间**（dual space）$V^*$。给定有限维空间的有序基 $e_1,\ldots,e_n$，记取第 $i$ 个坐标的泛函为 $e^i$，它满足 $e^i\left(e_j\right)=\delta^i_j$。这些泛函构成**对偶基**（dual basis），因为

$$
\ell=\sum_{i=1}^n\ell\left(e_i\right)e^i.
$$ {numbered=false}

两边在每个基向量上相等，故表示成立。代入 $e_j$ 就读出第 $j$ 个系数，故表示唯一。特别地，$\dim V^*=\dim V$。

::: example {#ex-la-dual-readings title="过渡矩阵与对偶基"}
取 @ref(ex-la-basis-choice) 的基 $u=\left(1,2\right)$、$v=\left(-2,1\right)$。令

$$
\begin{aligned}
\alpha\left(x,y\right)&=\frac{x+2y}{5},\\
\beta\left(x,y\right)&=\frac{-2x+y}{5}.
\end{aligned}
$$ {numbered=false}

代入可得 $\alpha\left(u\right)=\beta\left(v\right)=1$，$\alpha\left(v\right)=\beta\left(u\right)=0$。因此 $\alpha,\beta$ 分别读出 $u,v$ 的系数。任意线性泛函 $\ell$ 都唯一地写成 $\ell\left(u\right)\alpha+\ell\left(v\right)\beta$，所以这两个泛函构成对偶基。它们在标准坐标下正好是 $\mathbf P^{-1}$ 的两行。
:::

## 把相同读数的输入视作一类 {#sec-la-quotient}

设 $W$ 是 $V$ 的子空间，定义 $x\sim y$ 当且仅当 $x-y\in W$。由 $0\in W$、取负封闭和加法封闭，分别得到自反性、对称性与传递性。向量 $x$ 的等价类是**陪集**（coset）$x+W$。全体陪集记作 $V/W$。简记 $\left[x\right]=x+W$，定义

$$
\begin{aligned}
\left[x\right]+\left[y\right]&=\left[x+y\right],\\
a\left[x\right]&=\left[ax\right].
\end{aligned}
$$ {numbered=false}

若改用代表元 $x+u,y+v$，其中 $u,v\in W$，和的代表元改变量为 $u+v$，数乘的改变量为 $au$，均属于 $W$。故运算与代表元无关。其余运算律从 $V$ 继承，零向量为 $\left[0\right]=W$，$\left[x\right]$ 的加法逆元为 $\left[-x\right]$。这就得到**商空间**（quotient space）。

::: example {#ex-la-quotient-fibres title="一条直线对应一个读数"}
令 $T\left(x,y\right)=x+2y$，则 $W=\ker T=\Span\left(\left(-2,1\right)\right)$。$\left(3,0\right)$ 和 $\left(1,1\right)$ 相差 $\left(2,-1\right)\in W$，代表同一个陪集。每个读数恰好确定一条平行于 $W$ 的直线。把整条直线当作一个元素后，商空间就与 $\RR$ 同构。
:::

::: proposition {#prop-la-quotient-dimension title="商空间的基与维数"}
若 $V$ 有限维，则 $\dim\left(V/W\right)=\dim V-\dim W$。
:::

::: proof
取 $W$ 的基 $w_1,\ldots,w_k$，添入 $v_1,\ldots,v_r$ 扩充为 $V$ 的基。将任一代表元沿这组基展开，取陪集后所有 $w_i$ 的项消失，故 $\left[v_j\right]$ 张成商空间。若它们的某个线性组合为零，则相应的 $v_j$ 的线性组合属于 $W$。由原基的线性无关性，所有系数为零，故商空间的维数正是 $r$。这也涵盖了 $W=V$ 时的空基。
:::

::: proposition {#prop-la-quotient-iso title="向量空间的第一同构定理（商映射视角）"}
设 $T \colon V \to W$ 为线性映射，定义商空间 $V / \ker\left(T\right)$ 上的诱导映射 $\tilde{T} \colon V / \ker\left(T\right) \to \im\left(T\right)$ 为 $\tilde{T}\left(\mathbf{v} + \ker\left(T\right)\right) = T\left(\mathbf{v}\right)$。则 $\tilde{T}$ 良定义且是线性同构：

$$
V / \ker\left(T\right) \cong \im\left(T\right).
$$ {numbered=false}

当 $V$ 有限维时，比较两侧维数 $\dim\left(V\right) - \dim\left(\ker T\right) = \dim\left(\im T\right)$ 即得秩–零度定理（@ref(thm-la-rank-nullity-map)）。
:::

::: proof
$T\left(x\right)=T\left(y\right)$ 等价于 $x-y\in\ker T$，也就等价于两个陪集相同。这同时说明映射与代表元的选取无关且为单射。像空间中的每个元素都有原像，满射性成立。线性由陪集的加法和数乘直接得到。
:::

## 对偶映射与转置 {#sec-la-transpose-dual}

::: theorem {#thm-la-dual-map title="对偶映射、零化子与转置的本征含义"}
设 $V, W$ 为有限维向量空间，$T \colon V \to W$ 为线性映射。定义**对偶映射（Dual Map）**$T' \colon W^* \to V^*$ 为 $\left(T'\varphi\right)\left(\mathbf{v}\right) = \varphi\left(T\mathbf{v}\right)$（$\varphi \in W^*,\; \mathbf{v} \in V$）；对任意子空间 $U \subseteq V$，定义其**零化子（Annihilator）**$U^0 = \left\{\varphi \in V^* \mid \forall \mathbf{u} \in U,\; \varphi\left(\mathbf{u}\right) = 0\right\} \subseteq V^*$。则：

1. **零化子维数守恒**：$\dim\left(U\right) + \dim\left(U^0\right) = \dim\left(V\right)$；
2. **核与像的对偶关系**：$\ker\left(T'\right) = \left(\im T\right)^0$ 且 $\im\left(T'\right) = \left(\ker T\right)^0$（因而 $T$ 为满射当且仅当 $T'$ 为单射，$T$ 为单射当且仅当 $T'$ 为满射）；
3. **转置即对偶映射矩阵**：在 $V, W$ 的任意基与相应对偶基下，对偶映射的表示矩阵恰好是原矩阵的转置，即 $\mathcal{M}\left(T'\right) = \mathcal{M}\left(T\right)^{\mathsf{T}}$，由此不经初等行变换立得 $\rank\left(\mathbf{A}^{\mathsf{T}}\right) = \dim\left(\im T'\right) = \dim\left(V\right) - \dim\left(\ker T\right) = \dim\left(\im T\right) = \rank\left(\mathbf{A}\right)$。
:::

::: proof
**维数**　把 $U$ 的基扩充为 $V$ 的基。泛函在 $U$ 上为零，等价于其对偶基展开中对应于原基向量的系数全为零。其余泛函因而构成 $U^0$ 的基。

**核与像**　$\varphi\circ T=0$ 当且仅当 $\varphi$ 在 $\im T$ 上为零，故得核的等式。所有 $\varphi\circ T$ 都在 $\ker T$ 上为零。反过来，若 $\ell$ 在 $\ker T$ 上为零，可在 $\im T$ 上令 $\varphi\left(Tv\right)=\ell\left(v\right)$。因为 $Tv=Tv'$ 时 $v-v'\in\ker T$，故取值一致。线性由 $\ell$ 的线性得到。把像的一组基扩充成 $W$ 的基，在新增基向量上令 $\varphi$ 取零，即得全空间上的延拓，且 $T'\varphi=\ell$。由维数公式，$U^0$ 为零当且仅当 $U=V$，为整个对偶空间当且仅当 $U=0$，从而得到单射与满射的对应关系。

**矩阵表示**　若 $T\left(e_j\right)=\displaystyle\sum_i a_{ij}f_i$，则 $\left(T'f^i\right)\left(e_j\right)=a_{ij}$，这是对偶矩阵第 $j$ 行、第 $i$ 列的元素。因此即使在复数域上，对偶映射也取普通转置。
:::

::: example {#ex-la-dual-complex title="对偶映射与伴随算子的区别"}
令 $T\colon\CC\to\CC$ 为乘以 $\mathrm i$，取基 $1$。对偶基泛函为 $\ell\left(z\right)=z$。因为 $\ell\left(Tz\right)=\mathrm i z$，故 $T'\ell=\mathrm i\ell$。在标准复内积下，@ref(prop-la-adjoint-props) 给出的伴随算子却是乘以 $-\mathrm i$，对应共轭转置。
:::

::: table {#tab-la-subspace-ops caption="子空间运算、商空间与对偶空间"}
| **中文名称** | **英文名称** | **定义与说明** |
| --- | --- | --- |
| 子空间之和 | Sum of subspaces | 包含两者的最小子空间，有限维情形的维数见 @ref(eq-la-dimension-sum) |
| 子空间之交 | Intersection | $U \cap W$，任意族子空间之交仍为子空间 |
| 直和 | Direct Sum | $V = U \oplus W$，指 $V = U + W$ 且 $U \cap W = \left\{\mathbf{0}\right\}$；此时每个向量分解唯一 |
| 商空间 | Quotient Space | $V / W = \left\{\mathbf{v} + W \mid \mathbf{v} \in V\right\}$，将相差一个 $W$ 中向量的元素等同；有限维时 $\dim\left(V / W\right) = \dim V - \dim W$ |
| 线性泛函 | Linear Functional | 线性映射 $f \colon V \to \FF$ |
| 对偶空间 | Dual Space | $V^* = \mathcal{L}\left(V, \FF\right)$，由 $V$ 上全体线性泛函构成的向量空间 |
| 对偶基 | Dual Basis | 给定有限维空间 $V$ 的基 $\left\{\mathbf{e}_j\right\}$，$V^*$ 中唯一满足 $e^i\left(\mathbf{e}_j\right) = \delta^i_j$ 的基 $\left\{e^i\right\}$ |
:::

::: exercise {#ex-la-coset title="商空间上的诱导泛函"}
在 @ref(ex-la-quotient-fibres) 的商空间上，能否用代表元的第一坐标定义一个函数？
:::

::: solution {fold="closed"}
不能。$\left(3,0\right)$ 和 $\left(1,1\right)$ 代表同一类，第一坐标分别为 $3$ 和 $1$。一般地，$\ell$ 能在商空间上给出与代表元无关的读数，当且仅当对每个 $w\in W$ 有 $\ell\left(x+w\right)-\ell\left(x\right)=\ell\left(w\right)=0$。
:::
