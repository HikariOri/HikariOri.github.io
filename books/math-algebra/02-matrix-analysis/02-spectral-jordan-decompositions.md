---
id: ch-ma-spectral-decomp
title: "谱理论、若尔当标准形与核心矩阵分解"
---

# 谱理论、若尔当标准形与核心矩阵分解

谱理论揭示矩阵作为线性算子的内在不变方向与伸缩模式，而矩阵分解则将复杂矩阵拆解为三角、正交、对角或低秩因子的乘积。本章从特征值重数与若尔当标准形出发，经盖尔圆定位与变分原理，系统建立从理论标准形到数值稳定分解（LU、QR、Cholesky、Schur、SVD 与极分解）的完整框架[@horn-johnson-matrix; @golub-vanloan; @trefethen-bau]。

## 特征谱、重数理论与若尔当标准形 {#sec-ma-spectral-jordan}

### 特征值、重数与对角化

设方阵 $\mathbf{A} \in \CC^{n \times n}$（实空间特征值基础见 @ref(def-la-eigen)）。若存在标量 $\lambda \in \CC$ 与非零向量 $\mathbf{v} \in \CC^n$ 使得 $\mathbf{A}\mathbf{v} = \lambda\mathbf{v}$，则称 $\lambda$ 为 $\mathbf{A}$ 的特征值，$\mathbf{v}$ 为对应的特征向量。特征值恰好是特征多项式（Characteristic Polynomial）$p_{\mathbf{A}}\left(t\right) \coloneqq \det\left(t\mathbf{I} - \mathbf{A}\right)$ 的全部复根，其全体构成的集合称为矩阵的谱（Spectrum）：

$$
\Spec\left(\mathbf{A}\right) = \sigma\left(\mathbf{A}\right) \coloneqq \left\{\lambda \in \CC \mid \det\left(\lambda\mathbf{I} - \mathbf{A}\right) = 0\right\}.
$$ {numbered=false}

谱半径定义为 $\rho\left(\mathbf{A}\right) \coloneqq \max_{\lambda \in \sigma\left(\mathbf{A}\right)} \left\lvert \lambda \right\rvert$。由@ref(thm-ma-neumann-gelfand)，对离散时间线性系统 $\mathbf{x}_{k+1} = \mathbf{A}\mathbf{x}_k$，当且仅当 $\rho\left(\mathbf{A}\right) < 1$ 时，对任意初始状态 $\mathbf{x}_0$ 均有 $\mathbf{x}_k = \mathbf{A}^k\mathbf{x}_0 \to \mathbf{0}$。

对每个特征值 $\lambda \in \sigma\left(\mathbf{A}\right)$，其在 $p_{\mathbf{A}}\left(t\right)$ 中作为根的重数称为代数重数（Algebraic Multiplicity），记作 $m_a\left(\lambda\right)$；其对应特征空间的维数称为几何重数（Geometric Multiplicity），记作 $m_g\left(\lambda\right) \coloneqq \dim\ker\left(\mathbf{A} - \lambda\mathbf{I}\right)$。恒有基本不等式

$$
1 \leq m_g\left(\lambda\right) \leq m_a\left(\lambda\right).
$$ {numbered=false}

当且仅当每个特征值都满足 $m_g\left(\lambda\right) = m_a\left(\lambda\right)$（特别地，当 $\mathbf{A}$ 拥有 $n$ 个互异特征值时），$\mathbf{A}$ 存在 $n$ 个线性无关的特征向量 $\mathbf{v}_1, \dots, \mathbf{v}_n$，令 $\mathbf{P} = \left[\mathbf{v}_1, \dots, \mathbf{v}_n\right]$ 与 $\boldsymbol{\Lambda} = \diag\left(\lambda_1, \dots, \lambda_n\right)$，即可对角化为 $\mathbf{A} = \mathbf{P}\boldsymbol{\Lambda}\mathbf{P}^{-1}$。对角化把矩阵高次幂、求逆与矩阵指数化归为标量运算：

$$
\mathbf{A}^k = \mathbf{P}\boldsymbol{\Lambda}^k\mathbf{P}^{-1}, \qquad
  \mathbf{A}^{-1} = \mathbf{P}\boldsymbol{\Lambda}^{-1}\mathbf{P}^{-1}, \qquad
  \mathrm{e}^{\mathbf{A}} = \mathbf{P}\mathrm{e}^{\boldsymbol{\Lambda}}\mathbf{P}^{-1}.
$$ {numbered=false}

::: example {#exa-ma-diag-power title="利用特征分解求高次矩阵幂"}
考察对称矩阵 $\mathbf{A} = \left[\begin{smallmatrix} 2 & 1 \\ 1 & 2 \end{smallmatrix}\right]$。其特征方程为 $\left(\lambda - 2\right)^2 - 1 = 0$，得特征值 $\lambda_1 = 3$、$\lambda_2 = 1$，对应的单位正交特征向量为 $\mathbf{v}_1 = \frac{1}{\sqrt{2}}\left(1, 1\right)^{\mathsf{T}}$ 与 $\mathbf{v}_2 = \frac{1}{\sqrt{2}}\left(1, -1\right)^{\mathsf{T}}$。由正交对角化 $\mathbf{A} = \mathbf{Q}\diag\left(3, 1\right)\mathbf{Q}^{\mathsf{T}}$，对任意正整数 $k$ 立得封闭表达式：

$$
\mathbf{A}^k = \mathbf{Q}\diag\left(3^k, 1\right)\mathbf{Q}^{\mathsf{T}}
    = \frac{1}{2}\begin{bmatrix} 3^k + 1 & 3^k - 1 \\ 3^k - 1 & 3^k + 1 \end{bmatrix}.
$$ {numbered=false}
:::

### 若尔当标准形、最小多项式与 Cayley–Hamilton 定理

并非所有矩阵都可对角化，例如 $\left[\begin{smallmatrix} 2 & 1 \\ 0 & 2 \end{smallmatrix}\right]$ 的特征值 $2$ 具有 $m_a\left(2\right) = 2$ 但 $m_g\left(2\right) = 1$，称为亏损矩阵（Defective Matrix）。在复数域上，最接近对角矩阵的相似标准形便是若尔当标准形[@horn-johnson-matrix; @axler-ladw]。

### 广义特征向量与若尔当基

在纯代数理论与线性常微分方程研究中，面对不可对角化的复线性算子（几何重数小于代数重数），我们需要将普通特征向量推广为**广义特征向量**（generalized eigenvector），从而将全空间彻底拆解为相互独立的不变子块[@axler-ladw]。

::: theorem {#thm-la-gen-eigenspace title="幂零算子与广义特征空间分解定理"}
设 $V$ 为 $n$ 维复向量空间，$T \colon V \to V$ 为线性算子，互异特征值为 $\lambda_1, \dots, \lambda_m \in \CC$。定义 $\lambda$ 对应的**广义特征空间（Generalized Eigenspace）**为 $G\left(\lambda, T\right) = \left\{\mathbf{v} \in V \mid \exists k \geq 1,\; \left(T - \lambda I\right)^k \mathbf{v} = \mathbf{0}\right\}$。则：

1. **幂零算子界**：若算子 $N$ 幂零（存在 $k \geq 1$ 使 $N^k = 0$），则必有 $N^n = 0$，且 $N$ 仅有 $0$ 为特征值，在某组基下呈严格上三角矩阵；一般算子满足直和分解 $V = \ker\left(T^n\right) \oplus \im\left(T^n\right)$；
2. **广义特征空间分解**：每个广义特征空间满足 $G\left(\lambda_k, T\right) = \ker\left(\left(T - \lambda_k I\right)^n\right)$，且全空间唯一分解为 $T$-不变直和

$$
V = G\left(\lambda_1, T\right) \oplus G\left(\lambda_2, T\right) \oplus \dots \oplus G\left(\lambda_m, T\right),
$$ {#eq-la-gen-eigenspace}

其中 $\dim\left(G\left(\lambda_k, T\right)\right) = d_k$ 恰好等于特征值 $\lambda_k$ 的代数重数，而限制算子 $\left.\left(T - \lambda_k I\right)\right\rvert_{G\left(\lambda_k, T\right)}$ 为幂零算子。
:::

::: proof
核空间链 $\ker T^k$ 一旦相邻两项相同，以后各项也相同，因此至多在第 $n$ 步稳定。若 $T$ 幂零，即有 $T^n=0$，沿核空间链逐层扩充基得到严格上三角矩阵。一般情形若 $T^nv\in\ker T^n$，则 $v\in\ker T^{2n}=\ker T^n$。交空间为零，再由秩与零度定理得到直和。

令 $p_i\left(z\right)=\left(z-\lambda_i\right)^n$。这些多项式两两互素，乘积由 @ref(thm-la-cayley-hamilton) 消去 $T$。若 $p,q$ 互素且 $p\left(T\right)q\left(T\right)=0$，将贝祖等式 $ap+bq=1$ 作用于任意向量，就得到两个分别属于 $\ker q\left(T\right)$ 与 $\ker p\left(T\right)$ 的分量。交空间中的向量由该等式必为零。逐次分解即得所述直和。每个分量上的限制为标量算子加幂零算子，其特征多项式为相应一次因式的维数次幂。比较各块特征多项式的乘积即得重数结论。
:::

下面用若尔当块写出每个广义特征空间上的作用。

::: theorem {#thm-ma-jordan title="若尔当标准形定理（Jordan Canonical Form）"}
对任意复方阵 $\mathbf{A} \in \CC^{n \times n}$，存在可逆矩阵 $\mathbf{P} \in \CC^{n \times n}$ 使得

$$
\mathbf{A} = \mathbf{P}\mathbf{J}\mathbf{P}^{-1}, \qquad
    \mathbf{J} = \diag\left(\mathbf{J}_{m_1}\left(\lambda_1\right), \mathbf{J}_{m_2}\left(\lambda_2\right), \dots, \mathbf{J}_{m_s}\left(\lambda_s\right)\right),
$$ {#eq-ma-jordan}

  其中每个 $m$ 阶若尔当块（Jordan Block）形如

$$
\mathbf{J}_m\left(\lambda\right) = \begin{bmatrix}
      \lambda & 1 & 0 & \cdots & 0 \\
      0 & \lambda & 1 & \cdots & 0 \\
      \vdots & \vdots & \ddots & \ddots & \vdots \\
      0 & 0 & \cdots & \lambda & 1 \\
      0 & 0 & \cdots & 0 & \lambda
    \end{bmatrix}
    = \lambda\mathbf{I}_m + \mathbf{N}_m,
$$ {numbered=false}

  $\mathbf{N}_m$ 为第一条上对角线全为 $1$、其余元素全为 $0$ 的幂零移位矩阵（$\mathbf{N}_m^m = \mathbf{0}$）。在不计若尔当块排列顺序的意义下，标准形 $\mathbf{J}$ 由 $\mathbf{A}$ 唯一确定。
:::

::: proof
由 @ref(thm-la-gen-eigenspace)，只需在每个广义特征空间上为幂零算子 $N=A-\lambda I$ 构造链基。记 $K_j=\ker N^j$，$K_0=\left\{0\right\}$，取 $s$ 使 $K_s$ 为整个广义特征空间。对 $j\ge2$，$N$ 诱导单射

$$
K_j/K_{j-1}\longrightarrow K_{j-1}/K_{j-2}.
$$ {numbered=false}

事实上，若 $Nv\in K_{j-2}$，则 $N^{j-1}v=0$，故 $v\in K_{j-1}$。先取最高层商空间的一组基及其代表元。每下降一层，将上一层代表元的像保留，再补足本层商空间的一组基。单射性保证保留的像线性无关。逐层合并代表元即得整个空间的基，因为每层只补充模去前一层后独立的方向。

每个新补入的向量 $v\in K_j$ 生成一条链，按 $N^{j-1}v,\ldots,Nv,v$ 排列。在这条链上 $N$ 的矩阵仅在第一条上对角线上为 $1$，加回 $\lambda I$ 得若尔当块。长度至少为 $j$ 的链数为 $\dim K_j-\dim K_{j-1}$，故各阶块数唯一确定。
:::

对每个特征值 $\lambda$，对应若尔当块的总个数等于几何重数 $m_g\left(\lambda\right)$，所有对应若尔当块阶数之和等于代数重数 $m_a\left(\lambda\right)$；更精细地，记 $d_j \coloneqq \dim\ker\left(\mathbf{A} - \lambda\mathbf{I}\right)^j$（约定 $d_0 = 0$），则阶数不小于 $j$ 的若尔当块个数为 $d_j - d_{j-1}$，而阶数恰好为 $j$ 的若尔当块个数为 $2 d_j - d_{j-1} - d_{j+1}$。

利用分解 $\mathbf{J}_m\left(\lambda\right) = \lambda\mathbf{I}_m + \mathbf{N}_m$ 及二项式定理（注意 $\lambda\mathbf{I}_m$ 与 $\mathbf{N}_m$ 交换），可写出任意若尔当块的 $k$ 次幂封闭公式：

$$
\mathbf{J}_m\left(\lambda\right)^k = \sum_{j=0}^{\min\left(k, m-1\right)} \binom{k}{j} \lambda^{k-j} \mathbf{N}_m^j.
$$ {#eq-ma-jordan-power}

特别地，对二阶若尔当块与 $k \geq 1$，有 $\left[\begin{smallmatrix} \lambda & 1 \\ 0 & \lambda \end{smallmatrix}\right]^k = \left[\begin{smallmatrix} \lambda^k & k\lambda^{k-1} \\ 0 & \lambda^k \end{smallmatrix}\right]$。需要强调的是，若尔当标准形是极强的理论分析工具，但对矩阵元素的微小扰动极度不连续（例如把 $0$ 扰动为 $\varepsilon$ 就可能使若尔当块瞬间分裂为互异特征值），因此浮点计算中几乎从不显式求若尔当标准形，而代之以数值稳定的 Schur 分解。

使 $m_{\mathbf{A}}\left(\mathbf{A}\right) = \mathbf{0}$ 成立的次数最低的首一非零多项式称为 $\mathbf{A}$ 的最小多项式（Minimal Polynomial）$m_{\mathbf{A}}\left(t\right)$。对每个特征值 $\lambda$，其在 $m_{\mathbf{A}}\left(t\right)$ 中的重数恰好等于对应若尔当块的最大阶数；因此必有 $m_{\mathbf{A}}\left(t\right) \mid p_{\mathbf{A}}\left(t\right)$，且复方阵 $\mathbf{A}$ 可对角化当且仅当 $m_{\mathbf{A}}\left(t\right)$ 没有重根。当基域 $\FF$ 不是代数闭域（如 $\QQ$ 或 $\RR$）时，特征多项式未必完全分裂，此时可借助不变因子与伴随矩阵（Companion Matrix）构造有理标准形（Rational Canonical Form），在任意域上完整刻画矩阵的相似等价类[@horn-johnson-matrix]。

::: theorem {#thm-ma-cayley-hamilton title="Cayley–Hamilton 定理"}
任意方阵 $\mathbf{A} \in \CC^{n \times n}$ 均满足自身的特征方程，即

$$
p_{\mathbf{A}}\left(\mathbf{A}\right) = \mathbf{0}.
$$ {#eq-ma-cayley-hamilton}
:::

::: proof
由@ref(thm-ma-schur)，存在酉矩阵 $\mathbf{U}$ 与上三角矩阵 $\mathbf{T}$ 使 $\mathbf{A} = \mathbf{U}\mathbf{T}\mathbf{U}^{\mathrm{H}}$，且 $\displaystyle p_{\mathbf{A}}\left(t\right) = \prod_{i=1}^{n}\left(t - t_{ii}\right)$。对任意 $k = 1, \dots, n$，记 $V_k = \Span\left\{\mathbf{e}_1, \dots, \mathbf{e}_k\right\}$，则矩阵 $\mathbf{T} - t_{kk}\mathbf{I}$ 将 $V_k$ 映入 $V_{k-1}$（约定 $V_0 = \left\{\mathbf{0}\right\}$）。逐次作用可知 $\displaystyle \prod_{i=1}^{n}\left(\mathbf{T} - t_{ii}\mathbf{I}\right)$ 将整个 $\CC^n = V_n$ 映入 $V_0 = \left\{\mathbf{0}\right\}$，故 $p_{\mathbf{A}}\left(\mathbf{T}\right) = \mathbf{0}$，从而 $p_{\mathbf{A}}\left(\mathbf{A}\right) = \mathbf{U} p_{\mathbf{A}}\left(\mathbf{T}\right)\mathbf{U}^{\mathrm{H}} = \mathbf{0}$。
:::

对二阶矩阵 $\mathbf{A}$，Cayley–Hamilton 定理给出 $\mathbf{A}^2 - \tr\left(\mathbf{A}\right)\mathbf{A} + \det\left(\mathbf{A}\right)\mathbf{I} = \mathbf{0}$；若 $\mathbf{A}$ 可逆，立得解析求逆公式 $\mathbf{A}^{-1} = \left(\tr\left(\mathbf{A}\right)\mathbf{I} - \mathbf{A}\right) / \det\left(\mathbf{A}\right)$。一般地，任意高次幂 $\mathbf{A}^k$（$k \geq n$）均可化简为 $\mathbf{I}, \mathbf{A}, \dots, \mathbf{A}^{n-1}$ 的线性组合。

### 广义特征值问题

许多物理与工程问题导出广义特征值问题（Generalized Eigenvalue Problem）

$$
\mathbf{A}\mathbf{x} = \lambda\mathbf{B}\mathbf{x}, \qquad \mathbf{x} \neq \mathbf{0}.
$$ {#eq-ma-gevp}

理论上当 $\mathbf{B}$ 可逆时它等价于 $\mathbf{B}^{-1}\mathbf{A}\mathbf{x} = \lambda\mathbf{x}$，但数值计算通常避免显式求 $\mathbf{B}^{-1}$ 以防破坏对称性或放大误差。当 $\mathbf{A}$ 为埃尔米特矩阵且 $\mathbf{B} \succ \mathbf{0}$ 时，取 Cholesky 分解 $\mathbf{B} = \mathbf{L}\mathbf{L}^{\mathrm{H}}$ 并令 $\mathbf{y} = \mathbf{L}^{\mathrm{H}}\mathbf{x}$，即可保对称地转化为标准埃尔米特特征值问题 $\left(\mathbf{L}^{-1}\mathbf{A}\mathbf{L}^{-\mathrm{H}}\right)\mathbf{y} = \lambda\mathbf{y}$，由此知全部广义特征值为实数，且广义特征向量满足 $\mathbf{B}$-正交关系 $\mathbf{x}_i^{\mathrm{H}}\mathbf{B}\mathbf{x}_j = \delta_{ij}$。在多自由度机械振动系统 $\mathbf{M}\ddot{\mathbf{x}} + \mathbf{K}\mathbf{x} = \mathbf{0}$（$\mathbf{M}, \mathbf{K} \succ \mathbf{0}$ 分别为质量与刚度矩阵）中，代入简谐模态 $\mathbf{x}\left(t\right) = \mathbf{v}\mathrm{e}^{\mathrm{i}\omega t}$ 即得 $\mathbf{K}\mathbf{v} = \omega^2 \mathbf{M}\mathbf{v}$，广义特征值恰为系统固有频率的平方。对于一般矩阵对 $\left(\mathbf{A}, \mathbf{B}\right)$，数值求解通常采用 QZ 分解[@golub-vanloan]。

## 盖尔圆定位、变分原理与谱刻画 {#sec-ma-gershgorin-variational}

### Gershgorin 盖尔圆定理

无需实际求解高次特征方程，即可直接从矩阵元素给出特征值在复平面上的紧致定位区域，这正是 Gershgorin 盖尔圆定理的威力[@horn-johnson-matrix]。

::: theorem {#thm-ma-gershgorin title="Gershgorin 盖尔圆定理"}
设 $\mathbf{A} = \left(a_{ij}\right) \in \CC^{n \times n}$，记第 $i$ 行非对角元模长之和为 $\displaystyle R_i \coloneqq \sum_{j \neq i} \left\lvert a_{ij} \right\rvert$，构造闭圆盘 $D_i \coloneqq \left\{z \in \CC \mid \left\lvert z - a_{ii} \right\rvert \leq R_i\right\}$。则 $\mathbf{A}$ 的全部特征值均位于这 $n$ 个盖尔圆盘的并集中：

$$
\sigma\left(\mathbf{A}\right) \subseteq \bigcup_{i=1}^{n} D_i.
$$ {#eq-ma-gershgorin}

  此外，若其中 $k$ 个圆盘的并集与其余 $n - k$ 个圆盘不相交，则该连通区域内按代数重数计恰好包含 $k$ 个特征值。对 $\mathbf{A}^{\mathsf{T}}$ 应用同一结论可知，所有特征值亦同时落于列盖尔圆盘的并集中。
:::

::: proof
设 $\mathbf{A}\mathbf{x} = \lambda\mathbf{x}$（$\mathbf{x} \neq \mathbf{0}$），选取模长最大的分量下标 $p$，使 $\left\lvert x_p \right\rvert = \max_{1 \leq j \leq n}\left\lvert x_j \right\rvert > 0$。考察 $\mathbf{A}\mathbf{x} = \lambda\mathbf{x}$ 的第 $p$ 行分量方程 $\displaystyle \left(\lambda - a_{pp}\right)x_p = \sum_{j \neq p} a_{pj} x_j$，两端取模并应用三角不等式得

$$
\begin{aligned}
\left\lvert \lambda - a_{pp} \right\rvert\left\lvert x_p \right\rvert &\leq \sum_{j \neq p} \left\lvert a_{pj} \right\rvert\left\lvert x_j \right\rvert \\
  &\leq \left\lvert x_p \right\rvert\sum_{j \neq p} \left\lvert a_{pj} \right\rvert \\
  &= R_p \left\lvert x_p \right\rvert.
\end{aligned}
$$ {numbered=false}

  约去 $\left\lvert x_p \right\rvert > 0$ 即得 $\lambda \in D_p$。至于孤立连通分支中的特征值计数，令 $\mathbf{A}\left(t\right) = \diag\left(\mathbf{A}\right) + t\left(\mathbf{A} - \diag\left(\mathbf{A}\right)\right)$（$t \in \left[0, 1\right]$），随 $t$ 从 $0$ 连续增至 $1$，特征值作为多项式根连续移动且始终处于半径收缩为 $t R_i$ 的盖尔圆盘内，故无法跨越不交区域的间隙，从而各连通分支内特征值总数保持与 $t = 0$ 时的对角元个数相同。
:::

由@ref(thm-ma-gershgorin) 立得严格对角占优矩阵（即对每个 $i$ 有 $\left\lvert a_{ii} \right\rvert > R_i$）必定非奇异，因为原点 $0$ 位于全部盖尔圆盘之外。@ref(fig-ma-gershgorin) 展示了矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 0.5 & 0 \\ 0.4 & 3 & 0.4 \\ 0 & 0.5 & 5 \end{bmatrix}
$$ {numbered=false}

的三个行盖尔圆盘：圆心分别为 $1, 3, 5$，半径分别为 $0.5, 0.8, 0.5$，彼此严格分离，因而每个圆盘内必恰含一个实特征值（实际数值为 $0.9024, 3, 5.0976$）。

![三阶矩阵的盖尔圆盘分布与实际特征值定位（红点为精确特征值）](../assets/figures/fig-ma-gershgorin.svg) {#fig-ma-gershgorin caption="三阶矩阵的盖尔圆盘分布与实际特征值定位（红点为精确特征值）"}

### 瑞利商、Courant–Fischer 极小极大定理与非正规瞬态增长

对于埃尔米特矩阵，特征值问题等价于单位球面上的二次型变分优化，这为证明特征值不等式与构造谱扰动界提供了最强大的分析工具。

::: definition {#def-ma-rayleigh title="瑞利商（Rayleigh Quotient）"}
设 $\mathbf{A} \in \CC^{n \times n}$ 为埃尔米特矩阵，对任意非零向量 $\mathbf{x} \in \CC^n$，定义瑞利商为

$$
R_{\mathbf{A}}\left(\mathbf{x}\right) \coloneqq \frac{\mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x}}{\mathbf{x}^{\mathrm{H}}\mathbf{x}}.
$$ {#eq-ma-rayleigh}
:::

令 $\mathbf{A} = \mathbf{U}\boldsymbol{\Lambda}\mathbf{U}^{\mathrm{H}}$，设特征值按降序排列为 $\lambda_1 \geq \lambda_2 \geq \dots \geq \lambda_n$，作正交坐标变换 $\mathbf{y} = \mathbf{U}^{\mathrm{H}}\mathbf{x}$，则 $\displaystyle R_{\mathbf{A}}\left(\mathbf{x}\right) = \sum_{i=1}^{n} \lambda_i \left\lvert y_i \right\rvert^2 / \sum_{i=1}^{n}\left\lvert y_i \right\rvert^2$ 是特征值的凸组合，立得

$$
\lambda_{\min}\left(\mathbf{A}\right) \leq R_{\mathbf{A}}\left(\mathbf{x}\right) \leq \lambda_{\max}\left(\mathbf{A}\right),
$$ {numbered=false}

并且极端特征值具有变分刻画：

$$
\lambda_{\max}\left(\mathbf{A}\right) = \max_{\left\lVert \mathbf{x} \right\rVert_2 = 1} \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x}, \qquad
    \lambda_{\min}\left(\mathbf{A}\right) = \min_{\left\lVert \mathbf{x} \right\rVert_2 = 1} \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x}.
$$ {#eq-ma-rayleigh-extrema}

若构造拉格朗日函数 $L\left(\mathbf{x}, \lambda\right) = \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} - \lambda\left(\mathbf{x}^{\mathrm{H}}\mathbf{x} - 1\right)$，其驻点条件恰好还原特征方程 $\mathbf{A}\mathbf{x} = \lambda\mathbf{x}$。例如对 $\mathbf{A} = \diag\left(3, 1\right)$ 与单位向量 $\mathbf{x} = \left(\cos\theta, \sin\theta\right)^{\mathsf{T}}$，瑞利商 $R_{\mathbf{A}}\left(\theta\right) = 3\cos^2\theta + \sin^2\theta = 2 + \cos 2\theta$ 在 $\left[1, 3\right]$ 之间平滑变化，沿第一坐标轴达极大值 $3$，沿第二坐标轴达极小值 $1$。进一步地，全部中间特征值均可由子空间上的极小极大值精确刻画[@horn-johnson-matrix]。

::: theorem {#thm-ma-courant-fischer title="Courant–Fischer 极小极大定理"}
设 $\mathbf{A} \in \CC^{n \times n}$ 为埃尔米特矩阵，其特征值按降序排列为 $\lambda_1 \geq \lambda_2 \geq \dots \geq \lambda_n$。则对每个 $k \in \left\{1, 2, \dots, n\right\}$，均有

$$
\lambda_k\left(\mathbf{A}\right)
      = \max_{\dim S = k} \min_{\substack{\mathbf{x} \in S \\ \left\lVert \mathbf{x} \right\rVert_2 = 1}} \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x}
      = \min_{\dim T = n - k + 1} \max_{\substack{\mathbf{x} \in T \\ \left\lVert \mathbf{x} \right\rVert_2 = 1}} \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x}.
$$ {#eq-ma-courant-fischer}
:::

::: proof
取 $\mathbf{A}$ 的标准正交特征基 $\mathbf{u}_1, \dots, \mathbf{u}_n$，对应 $\lambda_1 \geq \dots \geq \lambda_n$。一方面，选定 $k$ 维子空间 $S_0 \coloneqq \Span\left\{\mathbf{u}_1, \dots, \mathbf{u}_k\right\}$，对任意单位向量 $\displaystyle \mathbf{x} = \sum_{i=1}^{k} c_i \mathbf{u}_i \in S_0$ 有 $\displaystyle \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} = \sum_{i=1}^{k} \lambda_i \left\lvert c_i \right\rvert^2 \geq \lambda_k$，故极大极小值至少为 $\lambda_k$。

  另一方面，任取 $k$ 维子空间 $S \subseteq \CC^n$，考察 $\left(n - k + 1\right)$ 维子空间 $T_0 \coloneqq \Span\left\{\mathbf{u}_k, \dots, \mathbf{u}_n\right\}$。由维数公式

$$
\dim\left(S \cap T_0\right) = \dim\left(S\right) + \dim\left(T_0\right) - \dim\left(S + T_0\right) \geq k + \left(n - k + 1\right) - n = 1,
$$ {numbered=false}

  存在单位向量 $\mathbf{x}_0 \in S \cap T_0$。因 $\mathbf{x}_0 \in T_0$，必有 $\mathbf{x}_0^{\mathrm{H}}\mathbf{A}\mathbf{x}_0 \leq \lambda_k$，故 $\min_{\mathbf{x} \in S, \left\lVert \mathbf{x} \right\rVert_2 = 1} \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} \leq \lambda_k$。对所有 $k$ 维子空间 $S$ 取极大即证第一等式。对 $-\mathbf{A}$ 应用第一等式即可得到第二等式。
:::

对于一般非正规矩阵，仅观察特征值可能产生严重误导。一方面，特征值虽落于矩阵数值域（Numerical Range）$W\left(\mathbf{A}\right) \coloneqq \left\{\mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} \mid \left\lVert \mathbf{x} \right\rVert_2 = 1\right\}$ 之内，但非正规矩阵的数值域可能远大于特征值的凸包；另一方面，即便连续系统的全部特征值实部均为负，解范数仍可能在衰减之前发生剧烈的瞬态增长（Transient Growth）。

::: example {#exa-ma-nonnormal-transient title="非正规稳定系统的显著瞬态增长"}
考察二维线性系统 $\dot{\mathbf{x}} = \mathbf{A}\mathbf{x}$，其中 $\mathbf{A} = \left[\begin{smallmatrix} -1 & 100 \\ 0 & -2 \end{smallmatrix}\right]$，初始状态 $\mathbf{x}_0 = \left(0, 1\right)^{\mathsf{T}}$。虽然特征值 $\lambda_1 = -1$、$\lambda_2 = -2$ 均严格为负且系统渐近稳定，但直接求解矩阵指数可得

$$
\mathrm{e}^{\mathbf{A}t} = \begin{bmatrix} \mathrm{e}^{-t} & 100\left(\mathrm{e}^{-t} - \mathrm{e}^{-2t}\right) \\ 0 & \mathrm{e}^{-2t} \end{bmatrix}, \qquad
    \mathbf{x}\left(t\right) = \begin{bmatrix} 100\left(\mathrm{e}^{-t} - \mathrm{e}^{-2t}\right) \\ \mathrm{e}^{-2t} \end{bmatrix}.
$$ {numbered=false}

  第一分量在 $t = \ln 2$ 时达到峰值 $25$，远高于初始范数 $1$。究其原因，非正规矩阵的特征向量 $\left(1, 0\right)^{\mathsf{T}}$ 与 $\left(100, -1\right)^{\mathsf{T}}$ 近乎平行，其极大非对角耦合项引发了短期能量放大。
:::

@ref(fig-ma-gershgorin-disks)通过具体复矩阵示例直观展示了行盖尔圆盘对全部特征值的复平面包络定位效果。

![复平面上的盖尔圆盘定位区域与矩阵真实特征值分布](../assets/figures/ma_gershgorin_disks.png) {#fig-ma-gershgorin-disks caption="复平面上的盖尔圆盘定位区域与矩阵真实特征值分布"}

## 核心矩阵分解与摩尔–彭罗斯广义逆 {#sec-ma-decompositions}

矩阵分解是将复杂线性算子表示为若干结构简单因子的乘积，是理论分析与数值线性代数的共同核心。@ref(tab-ma-decompositions)汇总了全部分反复使用的主要矩阵分解。

::: table {#tab-ma-decompositions caption="矩阵分析中的核心矩阵分解及其适用条件与主要用途"}
| **分解名称** | **数学形式** | **适用条件与核心用途** |
| --- | --- | --- |
| LU 分解 | $\mathbf{P}\mathbf{A} = \mathbf{L}\mathbf{U}$ | 一般方阵线性方程组求解 |
| QR 分解 | $\mathbf{A} = \mathbf{Q}\mathbf{R}$ | 最小二乘、正交化与特征值算法 |
| Cholesky 分解 | $\mathbf{A} = \mathbf{L}\mathbf{L}^{\mathrm{H}}$ | 埃尔米特正定矩阵求解与采样 |
| $\mathbf{L}\mathbf{D}\mathbf{L}^{\mathrm{H}}$ 分解 | $\mathbf{A} = \mathbf{L}\mathbf{D}\mathbf{L}^{\mathrm{H}}$ | 对称或埃尔米特不定矩阵（必要时选主元） |
| 特征值分解（EVD） | $\mathbf{A} = \mathbf{P}\boldsymbol{\Lambda}\mathbf{P}^{-1}$ | 可对角化方阵的幂次与函数演算 |
| Schur 分解 | $\mathbf{A} = \mathbf{U}\mathbf{T}\mathbf{U}^{\mathrm{H}}$ | 任意复方阵的数值稳定三角化与矩阵方程 |
| Jordan 分解 | $\mathbf{A} = \mathbf{P}\mathbf{J}\mathbf{P}^{-1}$ | 任意复方阵的纯理论结构分析 |
| 奇异值分解（SVD） | $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathrm{H}}$ | 任意矩形矩阵的秩、范数、伪逆与低秩近似 |
| 极分解（Polar） | $\mathbf{A} = \mathbf{U}\mathbf{H}$ | 将方阵拆分为酉旋转与半正定伸缩 |
| QZ 分解 | $\mathbf{Q}^{\mathrm{H}}\mathbf{A}\mathbf{Z} = \mathbf{S},\; \mathbf{Q}^{\mathrm{H}}\mathbf{B}\mathbf{Z} = \mathbf{T}$ | 一般广义特征值问题 |
| 非负矩阵分解（NMF） | $\mathbf{A} \approx \mathbf{W}\mathbf{H}$ | 非负数据矩阵的可解释低秩近似 |
:::

### 三角分解、正交分解与 Schur 分解

对一般非奇异方阵，高斯消元等价于带行置换主元的 LU 分解 $\mathbf{P}\mathbf{A} = \mathbf{L}\mathbf{U}$，其中 $\mathbf{P}$ 为置换矩阵，$\mathbf{L}$ 为单位下三角矩阵，$\mathbf{U}$ 为上三角矩阵。分解完成后，求解 $\mathbf{A}\mathbf{x} = \mathbf{b}$ 化归为前代 $\mathbf{L}\mathbf{y} = \mathbf{P}\mathbf{b}$ 与回代 $\mathbf{U}\mathbf{x} = \mathbf{y}$。稠密 $n$ 阶矩阵的 LU 分解复杂度约为 $\frac{2}{3}n^3$ 次浮点运算，而每次对新右端项 $\mathbf{b}$ 的三角求解仅需 $O\left(n^2\right)$。若 $\mathbf{A}$ 进一步为埃尔米特正定矩阵，则存在唯一的对角元为正实数的下三角矩阵 $\mathbf{L}$ 满足 Cholesky 分解 $\mathbf{A} = \mathbf{L}\mathbf{L}^{\mathrm{H}}$，计算量与存储量仅为一般 LU 分解的一半，且无需选主元即天然数值稳定，广泛用于协方差分解、高斯过程、卡尔曼滤波与有限元正定系统[@golub-vanloan]。

对任意矩阵 $\mathbf{A} \in \CC^{m \times n}$（$m \geq n$），QR 分解写作 $\mathbf{A} = \mathbf{Q}\mathbf{R}$，其中 $\mathbf{Q}$ 具有标准正交列向量（$\mathbf{Q}^{\mathrm{H}}\mathbf{Q} = \mathbf{I}$），$\mathbf{R}$ 为上三角矩阵。常见算法包括经典 Gram–Schmidt（CGS）、改进 Gram–Schmidt（MGS）、Givens 旋转以及数值稳定性最佳的 Householder 反射。给定非零向量 $\mathbf{v}$，Householder 反射矩阵定义为

$$
\mathbf{H} = \mathbf{I} - 2\frac{\mathbf{v}\mathbf{v}^{\mathrm{H}}}{\mathbf{v}^{\mathrm{H}}\mathbf{v}},
$$ {numbered=false}

它同时满足埃尔米特性 $\mathbf{H}^{\mathrm{H}} = \mathbf{H}$ 与酉性 $\mathbf{H}^{\mathrm{H}}\mathbf{H} = \mathbf{I}$。利用 QR 分解求解满列秩最小二乘问题 $\min_{\mathbf{x}}\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2$ 时，只需求解上三角方程组

$$
\mathbf{R}\mathbf{x} = \mathbf{Q}^{\mathrm{H}}\mathbf{b},
$$ {numbered=false}

从而完全避免了显式构造正规方程矩阵 $\mathbf{A}^{\mathrm{H}}\mathbf{A}$ 导致的条件数平方恶化。

在谱理论与矩阵方程计算中，兼具普适性与数值稳定性的核心工具是 Schur 酉三角化分解（亦见 @ref(thm-la-schur)）。

### 舒尔三角化 {#sec-la-other-decomp}

对于不可对角化的非对称方阵，矩阵理论提供了两种互补的三角化分解：偏重数值稳定性的舒尔分解，以及偏重代数极简性的若尔当标准形。

::: proposition {#thm-la-schur title="舒尔形式下的特征值"}
在 @ref(thm-ma-schur) 的复舒尔分解中，酉相似不改变特征多项式。三角矩阵的行列式等于对角元的乘积，所以

$$
\det(zI-A)=\prod_{j=1}^n(z-T_{jj}).
$$ {#eq-la-schur}

这解释了为什么不必先找到一组特征向量就能读出所有特征值。
:::

对于实矩阵，还要考虑共轭成对的非实特征值。

::: theorem {#thm-ma-schur title="Schur 酉三角化定理"}
对任意复方阵 $\mathbf{A} \in \CC^{n \times n}$，存在酉矩阵 $\mathbf{U} \in \CC^{n \times n}$ 与上三角矩阵 $\mathbf{T} \in \CC^{n \times n}$，使得

$$
\mathbf{A} = \mathbf{U}\mathbf{T}\mathbf{U}^{\mathrm{H}},
$$ {#eq-ma-schur}

  其中 $\mathbf{T}$ 的主对角元素恰为 $\mathbf{A}$ 的全部特征值（可按任意给定顺序排列）。对实方阵 $\mathbf{A} \in \RR^{n \times n}$，存在实正交矩阵 $\mathbf{Q}$ 使 $\mathbf{Q}^{\mathsf{T}}\mathbf{A}\mathbf{Q}$ 为拟上三角的实 Schur 形式，其对角块为 $1 \times 1$ 实块（实特征值）或 $2 \times 2$ 实块（共轭复特征值对）。
:::

::: proof
对矩阵阶数 $n$ 施数学归纳法。$n = 1$ 时结论平凡。假设对 $n - 1$ 阶复方阵成立。对 $n$ 阶矩阵 $\mathbf{A}$，由代数基本定理存在特征值 $\lambda_1$ 与单位特征向量 $\mathbf{u}_1$。将 $\mathbf{u}_1$ 扩充为 $\CC^n$ 的一组标准正交基，记为酉矩阵 $\mathbf{U}_1 = \left[\mathbf{u}_1, \mathbf{V}_1\right]$，则

$$
\mathbf{U}_1^{\mathrm{H}}\mathbf{A}\mathbf{U}_1 = \begin{bmatrix} \lambda_1 & \mathbf{w}^{\mathrm{H}} \\ \mathbf{0} & \mathbf{A}_1 \end{bmatrix},
$$ {numbered=false}

  其中 $\mathbf{A}_1 \in \CC^{\left(n-1\right) \times \left(n-1\right)}$。由归纳假设，存在 $\left(n - 1\right)$ 阶酉矩阵 $\widetilde{\mathbf{U}}$ 使 $\widetilde{\mathbf{U}}^{\mathrm{H}}\mathbf{A}_1\widetilde{\mathbf{U}} = \mathbf{T}_1$ 为上三角矩阵。令 $\mathbf{U} = \mathbf{U}_1 \diag\left(1, \widetilde{\mathbf{U}}\right)$，则 $\mathbf{U}$ 为酉矩阵且 $\mathbf{U}^{\mathrm{H}}\mathbf{A}\mathbf{U}$ 为上三角矩阵。
:::

### 奇异值分解、最佳低秩近似与广义逆

奇异值分解（Singular Value Decomposition，SVD；实矩阵几何视角见 @ref(thm-la-svd) 与 @ref(thm-la-eckart-young)）适用于任意形状的实矩阵或复矩阵，一次性揭示矩阵的秩、四大基本子空间的标准正交基、各种酉不变范数、条件数、伪逆与最佳低秩近似[@horn-johnson-matrix; @trefethen-bau]。

::: theorem {#thm-ma-svd title="奇异值分解定理（SVD）"}
对任意复矩阵 $\mathbf{A} \in \CC^{m \times n}$，存在酉矩阵 $\mathbf{U} \in \CC^{m \times m}$、$\mathbf{V} \in \CC^{n \times n}$ 以及非负矩形对角矩阵 $\boldsymbol{\Sigma} \in \RR^{m \times n}$，使得

$$
\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathrm{H}},
$$ {#eq-ma-svd}

  其中主对角元 $\sigma_1 \geq \sigma_2 \geq \dots \geq \sigma_r > 0 = \sigma_{r+1} = \dots = \sigma_{\min\left(m,n\right)}$ 为唯一确定的奇异值，$r = \rank\left(\mathbf{A}\right)$，且 $\sigma_i = \sqrt{\lambda_i\left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right)}$。记 $\mathbf{U} = \left[\mathbf{u}_1, \dots, \mathbf{u}_m\right]$、$\mathbf{V} = \left[\mathbf{v}_1, \dots, \mathbf{v}_n\right]$，则满足 $\mathbf{A}\mathbf{v}_i = \sigma_i\mathbf{u}_i$、$\mathbf{A}^{\mathrm{H}}\mathbf{u}_i = \sigma_i\mathbf{v}_i$ 以及秩一展开式

$$
\mathbf{A} = \sum_{i=1}^{r} \sigma_i \mathbf{u}_i \mathbf{v}_i^{\mathrm{H}}.
$$ {numbered=false}
:::

::: proof
因 $\mathbf{A}^{\mathrm{H}}\mathbf{A} \in \CC^{n \times n}$ 为埃尔米特半正定矩阵，存在标准正交特征基 $\mathbf{v}_1, \dots, \mathbf{v}_n$ 对应降序特征值 $\sigma_1^2 \geq \dots \geq \sigma_r^2 > 0 = \sigma_{r+1}^2 = \dots = \sigma_n^2$。对 $1 \leq i \leq r$ 定义 $\mathbf{u}_i \coloneqq \sigma_i^{-1}\mathbf{A}\mathbf{v}_i$，则

$$
\begin{aligned}
\mathbf{u}_i^{\mathrm{H}}\mathbf{u}_j &= \frac{1}{\sigma_i\sigma_j}\mathbf{v}_i^{\mathrm{H}}\mathbf{A}^{\mathrm{H}}\mathbf{A}\mathbf{v}_j \\
  &= \frac{\sigma_j^2}{\sigma_i\sigma_j}\delta_{ij} \\
  &= \delta_{ij}.
\end{aligned}
$$ {numbered=false}

  将 $\left\{\mathbf{u}_1, \dots, \mathbf{u}_r\right\}$ 扩充为 $\CC^m$ 的标准正交基，排成酉矩阵 $\mathbf{U}$，并将 $\mathbf{v}_1, \dots, \mathbf{v}_n$ 排成酉矩阵 $\mathbf{V}$。对 $j > r$，由 $\left\lVert \mathbf{A}\mathbf{v}_j \right\rVert_2^2 = \mathbf{v}_j^{\mathrm{H}}\mathbf{A}^{\mathrm{H}}\mathbf{A}\mathbf{v}_j = 0$ 知 $\mathbf{A}\mathbf{v}_j = \mathbf{0}$。由此 $\mathbf{U}^{\mathrm{H}}\mathbf{A}\mathbf{V} = \boldsymbol{\Sigma}$，即证 $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathrm{H}}$。
:::

几何上，SVD 将任意线性变换拆解为输入空间中的正交旋转（$\mathbf{V}^{\mathrm{H}}$）、沿坐标轴的非负伸缩（$\boldsymbol{\Sigma}$）以及输出空间中的正交旋转（$\mathbf{U}$）。若只保留前 $k$ 个最大奇异值构成截断 SVD（Truncated SVD）$\displaystyle \mathbf{A}_k \coloneqq \sum_{i=1}^{k} \sigma_i\mathbf{u}_i\mathbf{v}_i^{\mathrm{H}}$（$1 \leq k < r$），它便给出谱范数与 Frobenius 范数意义下的最佳秩-$k$ 近似[@golub-vanloan]。

::: theorem {#thm-ma-eckart-young title="Eckart–Young–Mirsky 最佳低秩近似定理"}
设 $\mathbf{A} \in \CC^{m \times n}$ 的秩为 $r$，奇异值为 $\sigma_1 \geq \dots \geq \sigma_r > 0$。对任意 $1 \leq k < r$，截断奇异值分解 $\displaystyle \mathbf{A}_k = \sum_{i=1}^{k}\sigma_i\mathbf{u}_i\mathbf{v}_i^{\mathrm{H}}$ 同时达到如下两个极小值：

$$
\min_{\rank\left(\mathbf{B}\right) \leq k} \left\lVert \mathbf{A} - \mathbf{B} \right\rVert_2  = \left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_2 = \sigma_{k+1},
$$ {#eq-ma-eym-2}

$$
\min_{\rank\left(\mathbf{B}\right) \leq k} \left\lVert \mathbf{A} - \mathbf{B} \right\rVert_{\mathrm{F}}  = \left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_{\mathrm{F}} = \sqrt{\sum_{i=k+1}^{r} \sigma_i^2}.
$$ {#eq-ma-eym-frob}

  当且仅当 $\sigma_k > \sigma_{k+1}$ 时，Frobenius 范数意义下的最佳秩-$k$ 近似唯一。
:::

::: proof
首先直接计算知 $\displaystyle \mathbf{A} - \mathbf{A}_k = \sum_{i=k+1}^{r}\sigma_i\mathbf{u}_i\mathbf{v}_i^{\mathrm{H}}$，故 $\left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_2 = \sigma_{k+1}$ 且 $\displaystyle \left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_{\mathrm{F}}^2 = \sum_{i=k+1}^{r}\sigma_i^2$。

  对任意满足 $\rank\left(\mathbf{B}\right) \leq k$ 的矩阵 $\mathbf{B}$，由秩–零度定理知 $\dim\ker\left(\mathbf{B}\right) \geq n - k$。考察 $\left(k + 1\right)$ 维子空间 $W \coloneqq \Span\left\{\mathbf{v}_1, \dots, \mathbf{v}_{k+1}\right\}$，由维数公式 $\dim\left(\ker\left(\mathbf{B}\right) \cap W\right) \geq 1$，故存在单位向量 $\displaystyle \mathbf{x} = \sum_{i=1}^{k+1} c_i\mathbf{v}_i \in \ker\left(\mathbf{B}\right) \cap W$。于是

$$
\begin{aligned}
\left\lVert \mathbf{A} - \mathbf{B} \right\rVert_2^2 &\geq \left\lVert \left(\mathbf{A} - \mathbf{B}\right)\mathbf{x} \right\rVert_2^2 \\
  &= \left\lVert \mathbf{A}\mathbf{x} \right\rVert_2^2 \\
  &= \sum_{i=1}^{k+1} \sigma_i^2 \left\lvert c_i \right\rvert^2 \\
  &\geq \sigma_{k+1}^2 \sum_{i=1}^{k+1}\left\lvert c_i \right\rvert^2 \\
  &= \sigma_{k+1}^2,
\end{aligned}
$$ {numbered=false}

  从而证得谱范数版本 @ref(eq-ma-eym-2)。对于 Frobenius 范数版本 @ref(eq-ma-eym-frob)，结合奇异值 Weyl 扰动不等式（@ref(prop-ma-sv-pert)）可得对任意 $1 \leq j \leq r - k$ 均有 $\sigma_j\left(\mathbf{A} - \mathbf{B}\right) \geq \sigma_{j+k}\left(\mathbf{A}\right) - \sigma_{k+1}\left(\mathbf{B}\right) = \sigma_{j+k}\left(\mathbf{A}\right)$（因 $\rank\left(\mathbf{B}\right) \leq k$ 故 $\sigma_{k+1}\left(\mathbf{B}\right) = 0$），平方求和立得 $\displaystyle \left\lVert \mathbf{A} - \mathbf{B} \right\rVert_{\mathrm{F}}^2 \geq \sum_{i=k+1}^{r} \sigma_i^2$。
:::

奇异值衰减越快，矩阵越易以极低秩紧凑表示，Frobenius 能量保留率 $\displaystyle \sum_{i=1}^{k}\sigma_i^2 / \sum_{i=1}^{r}\sigma_i^2$ 便越高；这一性质是图像压缩、去噪、推荐系统、隐语义分析与低秩矩阵补全的理论基石。

借助 SVD 还可对任意矩阵（含矩形与秩亏矩阵）定义唯一的 Moore–Penrose 伪逆，并将复数极坐标分解 $z = r\mathrm{e}^{\mathrm{i}\theta}$ 推广为矩阵的极分解。

::: definition {#def-ma-pinv title="Moore–Penrose 伪逆"}
设 $\mathbf{A} \in \CC^{m \times n}$ 的奇异值分解为 $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathrm{H}}$，定义其 Moore–Penrose 伪逆为

$$
\mathbf{A}^+ \coloneqq \mathbf{V}\boldsymbol{\Sigma}^+\mathbf{U}^{\mathrm{H}},
$$ {#eq-ma-pinv}

  其中 $\boldsymbol{\Sigma}^+ \in \RR^{n \times m}$ 由将 $\boldsymbol{\Sigma}$ 的非零奇异值取倒数并转置得到，零奇异值保持为零。
:::

矩阵 $\mathbf{A}^+$ 是唯一同时满足四条 Penrose 条件的矩阵：

$$
\mathbf{A}\mathbf{A}^+\mathbf{A} = \mathbf{A}, \qquad
  \mathbf{A}^+\mathbf{A}\mathbf{A}^+ = \mathbf{A}^+, \qquad
  \left(\mathbf{A}\mathbf{A}^+\right)^{\mathrm{H}} = \mathbf{A}\mathbf{A}^+, \qquad
  \left(\mathbf{A}^+\mathbf{A}\right)^{\mathrm{H}} = \mathbf{A}^+\mathbf{A}.
$$ {numbered=false}

在不同秩条件下，伪逆的显式形式如@ref(tab-ma-pinv)所示。几何上，$\mathbf{A}\mathbf{A}^+$ 是向 $\im\left(\mathbf{A}\right)$ 的正交投影，$\mathbf{A}^+\mathbf{A}$ 是向 $\im\left(\mathbf{A}^{\mathrm{H}}\right)$ 的正交投影；对于一般最小二乘问题 $\min_{\mathbf{x}}\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2$，$\mathbf{x}^+ = \mathbf{A}^+\mathbf{b}$ 唯一给出所有最小二乘解中欧氏范数最小的解。

::: table {#tab-ma-pinv caption="不同秩条件下 Moore–Penrose 伪逆的显式形式"}
| **矩阵条件** | **伪逆表达式** |
| --- | --- |
| 非奇异方阵 | $\mathbf{A}^+ = \mathbf{A}^{-1}$ |
| 满列秩 | $\mathbf{A}^+ = \left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right)^{-1}\mathbf{A}^{\mathrm{H}}$ |
| 满行秩 | $\mathbf{A}^+ = \mathbf{A}^{\mathrm{H}}\left(\mathbf{A}\mathbf{A}^{\mathrm{H}}\right)^{-1}$ |
| 一般秩亏矩阵 | $\mathbf{A}^+ = \mathbf{V}\boldsymbol{\Sigma}^+\mathbf{U}^{\mathrm{H}}$（由 SVD 计算） |
:::

::: proposition {#prop-ma-pinv-props title="Moore–Penrose 伪逆的核心代数性质与满秩分解公式"}
设 $\mathbf{A} \in \CC^{m \times n}$，$\mathbf{B} \in \CC^{p \times q}$，则伪逆满足如下基本恒等式[@petersen-matrix-cookbook]：

1. 对合、转置、共轭与数乘律：$\left(\mathbf{A}^+\right)^+ = \mathbf{A}$，$\left(\mathbf{A}^{\mathsf{T}}\right)^+ = \left(\mathbf{A}^+\right)^{\mathsf{T}}$，$\left(\mathbf{A}^{\mathrm{H}}\right)^+ = \left(\mathbf{A}^+\right)^{\mathrm{H}}$，且对任意非零标量 $c \neq 0$ 有 $\left(c\mathbf{A}\right)^+ = c^{-1}\mathbf{A}^+$。

2. 正规方程化简律与投影迹律：

$$
\mathbf{A}^+ = \left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right)^+\mathbf{A}^{\mathrm{H}} = \mathbf{A}^{\mathrm{H}}\left(\mathbf{A}\mathbf{A}^{\mathrm{H}}\right)^+, \qquad
      \left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right)^+ = \mathbf{A}^+\left(\mathbf{A}^{\mathrm{H}}\right)^+, \qquad
      \tr\left(\mathbf{A}\mathbf{A}^+\right) = \tr\left(\mathbf{A}^+\mathbf{A}\right) = \rank\left(\mathbf{A}\right).
$$ {#eq-ma-pinv-gram}

3. 满秩分解与 Kronecker 积：若 $\rank\left(\mathbf{A}\right) = r$ 且 $\mathbf{A} = \mathbf{C}\mathbf{D}$ 为满秩分解（$\mathbf{C} \in \CC^{m \times r}$ 满列秩、$\mathbf{D} \in \CC^{r \times n}$ 满行秩），则

$$
\mathbf{A}^+ = \mathbf{D}^+\mathbf{C}^+ = \mathbf{D}^{\mathrm{H}}\left(\mathbf{D}\mathbf{D}^{\mathrm{H}}\right)^{-1}\left(\mathbf{C}^{\mathrm{H}}\mathbf{C}\right)^{-1}\mathbf{C}^{\mathrm{H}};
$$ {#eq-ma-pinv-fullrank}

此外对 Kronecker 积恒有 $\left(\mathbf{A} \otimes \mathbf{B}\right)^+ = \mathbf{A}^+ \otimes \mathbf{B}^+$。
:::

需要注意两条极易误用的边界条件：第一，一般矩阵乘积**不满足**反序律 $\left(\mathbf{A}\mathbf{B}\right)^+ = \mathbf{B}^+\mathbf{A}^+$（精确通式为 $\left(\mathbf{A}\mathbf{B}\right)^+ = \left(\mathbf{A}^+\mathbf{A}\mathbf{B}\right)^+\left(\mathbf{A}\mathbf{B}\mathbf{B}^+\right)^+$，仅当 $\mathbf{A}$ 满列秩且 $\mathbf{B}$ 满行秩、或 $\mathbf{A}$ 具有标准正交列 / $\mathbf{B}$ 具有标准正交行时退化为 $\mathbf{B}^+\mathbf{A}^+$）；第二，对幂等矩阵（$\mathbf{A}^2 = \mathbf{A}$），仅当 $\mathbf{A}$ 为**埃尔米特正交投影**（$\mathbf{A}^{\mathrm{H}} = \mathbf{A}$）时才有 $\mathbf{A}^+ = \mathbf{A}$，一般斜投影矩阵并不成立。此外，对于顺序主子式非零的方阵，高斯消元还可对称化写作 $\mathbf{L}\mathbf{D}\mathbf{M}^{\mathsf{T}}$ 分解（$\mathbf{L}, \mathbf{M}$ 单位下三角、$\mathbf{D}$ 对角）；当 $\mathbf{A}$ 为埃尔米特矩阵时退化为免开方的 $\mathbf{A} = \mathbf{L}\mathbf{D}\mathbf{L}^{\mathrm{H}}$ 分解[@petersen-matrix-cookbook]。

::: theorem {#thm-ma-polar title="极分解定理（Polar Decomposition）"}
任意复方阵 $\mathbf{A} \in \CC^{n \times n}$ 均可分解为

$$
\mathbf{A} = \mathbf{U}\mathbf{H},
$$ {#eq-ma-polar}

  其中 $\mathbf{U} \in \CC^{n \times n}$ 为酉矩阵，$\mathbf{H} = \left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right)^{1/2} \succeq \mathbf{0}$ 为唯一确定的埃尔米特半正定矩阵。当 $\mathbf{A}$ 非奇异时，酉因子 $\mathbf{U} = \mathbf{A}\mathbf{H}^{-1}$ 亦唯一。
:::

::: proof
由 SVD 定理写出 $\mathbf{A} = \mathbf{W}\boldsymbol{\Sigma}\mathbf{V}^{\mathrm{H}}$，令 $\mathbf{U} \coloneqq \mathbf{W}\mathbf{V}^{\mathrm{H}}$ 与 $\mathbf{H} \coloneqq \mathbf{V}\boldsymbol{\Sigma}\mathbf{V}^{\mathrm{H}}$。显然 $\mathbf{U}$ 为酉矩阵，$\mathbf{H}$ 为埃尔米特半正定矩阵，且 $\mathbf{U}\mathbf{H} = \mathbf{W}\mathbf{V}^{\mathrm{H}}\mathbf{V}\boldsymbol{\Sigma}\mathbf{V}^{\mathrm{H}} = \mathbf{A}$、$\mathbf{H}^2 = \mathbf{A}^{\mathrm{H}}\mathbf{A}$。因半正定矩阵的半正定平方根唯一（@ref(prop-ma-sqrt)），故 $\mathbf{H}$ 唯一；当 $\mathbf{A}$ 非奇异时 $\mathbf{H} \succ \mathbf{0}$ 可逆，从而 $\mathbf{U} = \mathbf{A}\mathbf{H}^{-1}$ 亦唯一。
:::

极分解把一般线性变形干净地拆分为纯伸缩 $\mathbf{H}$ 与刚性旋转（酉变换）$\mathbf{U}$，在连续介质力学、机器人姿态估计与三维点云配准（正交 Procrustes 问题）中发挥着基础性作用。

### 限制因子的符号

非负矩阵分解（Non-negative Matrix Factorization, NMF）：对元素非负的数据矩阵 $\mathbf{A} \in \RR_{\geq 0}^{m \times n}$，寻求低秩非负因子 $\mathbf{W} \in \RR_{\geq 0}^{m \times k}$ 与 $\mathbf{H} \in \RR_{\geq 0}^{k \times n}$ 使 $\mathbf{A} \approx \mathbf{W} \mathbf{H}$。由于禁止负号抵消，NMF 自动学习出「局部叠加」的语义基（如文本主题词或人脸五官部件），但该优化问题非凸，一般通过交替最小二乘或乘法更新求解局部最优。

### 离散傅里叶矩阵与快速傅里叶变换（FFT）分解

在复内积空间 $\CC^n$ 中，最具影响力的特殊酉矩阵与稀疏因子分解莫过于离散傅里叶变换矩阵（Discrete Fourier Transform Matrix）与快速傅里叶变换（FFT）[@strang-la]。设 $n$ 次本原单位根为 $\omega_n = \mathrm{e}^{-\mathrm{i} 2\pi / n}$（在信号处理中常用负号，数学中亦常用 $\mathrm{e}^{\mathrm{i} 2\pi / n}$，两者代数性质完全等价，均满足 $\omega_n^n = 1$），定义 $n$ 阶傅里叶矩阵 $\mathbf{F}_n \in \CC^{n \times n}$（下标从 $0$ 计至 $n - 1$）：

$$
\left(\mathbf{F}_n\right)_{jk} = \omega_n^{jk}, \qquad 0 \leq j, k \leq n - 1.
$$ {numbered=false}

因等比级数和满足 $\displaystyle \sum_{j=0}^{n-1} \omega_n^{j\left(k - l\right)} = n \delta_{kl}$，$\mathbf{F}_n$ 的各列两两正交且模长平方均为 $n$，即 $\mathbf{F}_n^{\mathrm{H}} \mathbf{F}_n = n\mathbf{I}_n$。因此归一化傅里叶矩阵 $\frac{1}{\sqrt{n}}\mathbf{F}_n$ 是复对称酉矩阵，其逆矩阵无需消元即可直接由共轭转置给出：$\mathbf{F}_n^{-1} = \frac{1}{n}\mathbf{F}_n^{\mathrm{H}}$。

直接计算稠密矩阵–向量乘积 $\mathbf{F}_n \mathbf{x}$ 需要 $O\left(n^2\right)$ 次复数运算；当 $n = 2m$ 为偶数（特别是 $n = 2^p$）时，利用恒等式 $\omega_{2m}^2 = \omega_m$ 与 $\omega_{2m}^m = -1$，可将 $\mathbf{F}_{2m}$ 精确分解为稀疏蝶形因子的乘积。

::: proposition {#prop-la-fft-factor title="Cooley–Tukey 快速傅里叶变换的矩阵分解"}
设 $n = 2m$，记对角旋转因子矩阵 $\mathbf{D}_m = \diag\left(1, \omega_{2m}, \omega_{2m}^2, \dots, \omega_{2m}^{m-1}\right)$，并记 $\mathbf{P} \in \RR^{2m \times 2m}$ 为将向量偶数下标分量排在前 $m$ 位、奇数下标分量排在后 $m$ 位的奇偶分离置换矩阵。则傅里叶矩阵满足递归分块分解

$$
\mathbf{F}_{2m} = \begin{bmatrix}
  \mathbf{I}_m & \mathbf{D}_m \\
  \mathbf{I}_m & -\mathbf{D}_m
\end{bmatrix}
\begin{bmatrix}
  \mathbf{F}_m & \mathbf{0} \\
  \mathbf{0} & \mathbf{F}_m
\end{bmatrix} \mathbf{P}.
$$ {#eq-la-fft-factor}
:::

::: proof
将输入向量 $\mathbf{x} = \left(x_0, x_1, \dots, x_{2m-1}\right)^{\mathsf{T}}$ 经置换分为 $\mathbf{x}_{\mathrm{even}} = \left(x_0, x_2, \dots, x_{2m-2}\right)^{\mathsf{T}}$ 与 $\mathbf{x}_{\mathrm{odd}} = \left(x_1, x_3, \dots, x_{2m-1}\right)^{\mathsf{T}}$。对任意 $0 \leq j \leq m - 1$，将 $\left(\mathbf{F}_{2m}\mathbf{x}\right)_j$ 按奇偶项拆分并代入 $\omega_{2m}^2 = \omega_m$：

$$
\begin{aligned}
\left(\mathbf{F}_{2m}\mathbf{x}\right)_j &= \sum_{r=0}^{m-1} \omega_{2m}^{j\left(2r\right)} x_{2r} + \sum_{r=0}^{m-1} \omega_{2m}^{j\left(2r+1\right)} x_{2r+1} \\
  &= \left(\mathbf{F}_m \mathbf{x}_{\mathrm{even}}\right)_j + \omega_{2m}^j \left(\mathbf{F}_m \mathbf{x}_{\mathrm{odd}}\right)_j.
\end{aligned}
$$ {numbered=false}

对后半段下标 $j + m$，利用 $\omega_{2m}^{2mr} = 1$ 与 $\omega_{2m}^m = -1$ 立得

$$
\begin{aligned}
\left(\mathbf{F}_{2m}\mathbf{x}\right)_{j+m} &= \sum_{r=0}^{m-1} \omega_m^{jr} x_{2r} - \omega_{2m}^j \sum_{r=0}^{m-1} \omega_m^{jr} x_{2r+1} \\
  &= \left(\mathbf{F}_m \mathbf{x}_{\mathrm{even}}\right)_j - \omega_{2m}^j \left(\mathbf{F}_m \mathbf{x}_{\mathrm{odd}}\right)_j.
\end{aligned}
$$ {numbered=false}

将两式合写为分块矩阵即证@ref(eq-la-fft-factor)。
:::

由于 $\mathbf{D}_m \left(\mathbf{F}_m \mathbf{x}_{\mathrm{odd}}\right)$ 只需计算一次（上下两块仅差一个负号），单次归约将 $n$ 阶 DFT 化为两个 $n/2$ 阶 DFT 与 $n/2$ 次复数乘法。对 $n = 2^p$ 递归展开 $p = \log_2 n$ 层后，总复数乘法量由 $n^2$ 锐减至 $\frac{n}{2}\log_2 n$，使大规模频谱分析、快速卷积与多项式乘法成为现实。
