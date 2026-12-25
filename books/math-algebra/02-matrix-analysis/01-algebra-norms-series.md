---
id: ch-ma-algebra-norms
title: "矩阵代数结构、特殊矩阵与范数理论"
---

# 矩阵代数结构、特殊矩阵与范数理论

矩阵分析（Matrix Analysis）与矩阵论（Matrix Theory）是@ref(part-la)线性代数的纵深发展，也是现代数值计算、优化理论、控制论、量子力学、高维统计、金融数学与机器学习的核心数学工具[@horn-johnson-matrix; @golub-vanloan]。如果说基础线性代数着重回答如何求解线性方程组与理解线性变换，那么矩阵分析则进一步引入拓扑、度量、解析与扰动观点，系统研究矩阵的代数与谱结构、大小与误差度量、特征值扰动敏感性、矩阵函数演算、矩阵微积分、矩阵方程以及大规模稳定计算。

全部分默认在有限维实数域 $\RR$ 或复数域 $\CC$ 上讨论矩阵。记 $\mathbf{A}^{\mathsf{T}}$ 为矩阵 $\mathbf{A}$ 的转置，$\overline{\mathbf{A}}$ 为逐元素复共轭，$\mathbf{A}^{\mathrm{H}} \coloneqq \overline{\mathbf{A}}^{\mathsf{T}}$ 为共轭转置（实矩阵情形退化为 $\mathbf{A}^{\mathrm{H}} = \mathbf{A}^{\mathsf{T}}$）。

## 矩阵代数、基本子空间与特殊矩阵类 {#sec-ma-algebra-special}

### 矩阵的算子视角、迹、行列式与秩不等式

给定复矩阵 $\mathbf{A} = \left(a_{ij}\right) \in \CC^{m \times n}$，在矩阵分析中更关键的不是将其视作静态数字表格，而是视作线性映射 $\mathbf{x} \mapsto \mathbf{A}\mathbf{x}$（由 $\CC^n$ 映入 $\CC^m$）、线性算子在选定基底下的坐标表示，或动力系统状态转移与二次型能量的系数矩阵。基本运算包括矩阵加法 $\left(\mathbf{A} + \mathbf{B}\right)_{ij} = a_{ij} + b_{ij}$、数乘 $\left(c\mathbf{A}\right)_{ij} = c a_{ij}$、矩阵乘法 $\displaystyle \left(\mathbf{A}\mathbf{B}\right)_{ij} = \sum_{k} a_{ik} b_{kj}$ 以及非奇异方阵的逆 $\mathbf{A}\mathbf{A}^{-1} = \mathbf{A}^{-1}\mathbf{A} = \mathbf{I}$。

矩阵乘法一般不满足交换律，即 $\mathbf{A}\mathbf{B} \neq \mathbf{B}\mathbf{A}$ 是常态，因而 $\left(\mathbf{A} + \mathbf{B}\right)^2 = \mathbf{A}^2 + \mathbf{A}\mathbf{B} + \mathbf{B}\mathbf{A} + \mathbf{B}^2$ 并不自动等于 $\mathbf{A}^2 + 2\mathbf{A}\mathbf{B} + \mathbf{B}^2$。此外，转置、共轭转置与求逆运算均具有反转乘积顺序的反同态性质：

$$
\left(\mathbf{A}\mathbf{B}\mathbf{C}\right)^{\mathsf{T}} = \mathbf{C}^{\mathsf{T}}\mathbf{B}^{\mathsf{T}}\mathbf{A}^{\mathsf{T}}, \qquad
  \left(\mathbf{A}\mathbf{B}\right)^{\mathrm{H}} = \mathbf{B}^{\mathrm{H}}\mathbf{A}^{\mathrm{H}}, \qquad
  \left(\mathbf{A}\mathbf{B}\right)^{-1} = \mathbf{B}^{-1}\mathbf{A}^{-1}.
$$ {numbered=false}

非交换性贯穿整个矩阵分析，它既是算子不等式、矩阵指数与 Fréchet 导数中许多深刻现象的根源，也是将标量直觉误推至矩阵空间时的主要陷阱。

对于方阵 $\mathbf{A} \in \CC^{n \times n}$，其迹（Trace）定义为主对角元素之和 $\displaystyle \tr\left(\mathbf{A}\right) \coloneqq \sum_{i=1}^{n} a_{ii}$。迹不仅是一个线性泛函，还是相似不变量，且与矩阵的谱结构紧密相连。

::: proposition {#prop-ma-trace title="迹的循环不变性与谱关系"}
设各矩阵乘积维数相容，则迹满足线性性 $\tr\left(\alpha\mathbf{A} + \beta\mathbf{B}\right) = \alpha\tr\left(\mathbf{A}\right) + \beta\tr\left(\mathbf{B}\right)$ 与循环不变性：

$$
\tr\left(\mathbf{A}\mathbf{B}\right) = \tr\left(\mathbf{B}\mathbf{A}\right), \qquad
    \tr\left(\mathbf{A}\mathbf{B}\mathbf{C}\right) = \tr\left(\mathbf{B}\mathbf{C}\mathbf{A}\right) = \tr\left(\mathbf{C}\mathbf{A}\mathbf{B}\right).
$$ {numbered=false}

  特别地，对任意可逆矩阵 $\mathbf{P} \in \CC^{n \times n}$，有 $\tr\left(\mathbf{P}^{-1}\mathbf{A}\mathbf{P}\right) = \tr\left(\mathbf{A}\right)$；按代数重数计入 $\mathbf{A}$ 的全体复特征值 $\lambda_1, \dots, \lambda_n$，成立

$$
\tr\left(\mathbf{A}\right) = \sum_{i=1}^{n} \lambda_i\left(\mathbf{A}\right), \qquad
      \det\left(\mathbf{A}\right) = \prod_{i=1}^{n} \lambda_i\left(\mathbf{A}\right).
$$ {#eq-ma-trace-eig}
:::

::: proof
直接按分量展开即得 $\displaystyle \tr\left(\mathbf{A}\mathbf{B}\right) = \sum_{i}\sum_{k} a_{ik} b_{ki} = \sum_{k}\sum_{i} b_{ki} a_{ik} = \tr\left(\mathbf{B}\mathbf{A}\right)$。令 $\mathbf{B}$ 替换为 $\mathbf{B}\mathbf{C}$ 可得三矩阵循环不变性；取 $\mathbf{P}^{-1}\mathbf{A}\mathbf{P}$ 令 $\mathbf{P}^{-1}$ 循环至右端即证相似不变性。比较特征多项式 $\displaystyle \det\left(t\mathbf{I} - \mathbf{A}\right) = \prod_{i=1}^{n}\left(t - \lambda_i\right)$ 中 $t^{n-1}$ 项系数与常数项，立得@ref(eq-ma-trace-eig)。
:::

需要警惕的是，迹仅允许循环移位，一般不能随意重排矩阵的相对顺序，例如 $\tr\left(\mathbf{A}\mathbf{B}\mathbf{C}\right)$ 通常不等于 $\tr\left(\mathbf{A}\mathbf{C}\mathbf{B}\right)$。将标量视作 $1 \times 1$ 矩阵并结合循环不变性，便可得到在矩阵求导、最小二乘、主成分分析与投资组合优化中极为常用的迹技巧（Trace Trick）：

$$
\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x} = \tr\left(\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x}\right) = \tr\left(\mathbf{A}\mathbf{x}\mathbf{x}^{\mathsf{T}}\right), \qquad
  \left\lVert \mathbf{A} \right\rVert_{\mathrm{F}}^2 = \tr\left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right).
$$ {#eq-ma-trace-trick}

行列式（Determinant）刻画线性变换对有向体积的缩放倍率。对 $n$ 阶方阵 $\mathbf{A}, \mathbf{B}$ 及标量 $c$，行列式满足乘积律 $\det\left(\mathbf{A}\mathbf{B}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{B}\right)$、齐次律 $\det\left(c\mathbf{A}\right) = c^n \det\left(\mathbf{A}\right)$、转置不变性 $\det\left(\mathbf{A}^{\mathsf{T}}\right) = \det\left(\mathbf{A}\right)$、共轭转置律 $\det\left(\mathbf{A}^{\mathrm{H}}\right) = \overline{\det\left(\mathbf{A}\right)}$ 以及可逆时的倒数律 $\det\left(\mathbf{A}^{-1}\right) = 1 / \det\left(\mathbf{A}\right)$。对实方阵而言，$\left\lvert \det\left(\mathbf{A}\right) \right\rvert$ 衡量单位超立方体经变换后的体积伸缩倍数，符号则指示空间定向是否反转；例如平面剪切变换保持面积不变，其行列式恒为 $1$。

矩阵的秩定义为列空间的维数 $\rank\left(\mathbf{A}\right) \coloneqq \dim\left(\im\left(\mathbf{A}\right)\right)$，它同时等于行空间维数以及非零奇异值的个数，满足基本界 $\rank\left(\mathbf{A}\right) \leq \min\left(m, n\right)$、次可加性 $\rank\left(\mathbf{A} + \mathbf{B}\right) \leq \rank\left(\mathbf{A}\right) + \rank\left(\mathbf{B}\right)$、乘积上界 $\rank\left(\mathbf{A}\mathbf{B}\right) \leq \min\left(\rank\left(\mathbf{A}\right), \rank\left(\mathbf{B}\right)\right)$ 以及 Gram 秩不变性 $\rank\left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right) = \rank\left(\mathbf{A}\right)$。结合秩–零度定理 $\rank\left(\mathbf{A}\right) + \dim\left(\ker\left(\mathbf{A}\right)\right) = n$，还可以导出矩阵乘积秩的精确下界[@horn-johnson-matrix]。

::: theorem {#thm-ma-sylvester-rank title="Sylvester 秩不等式"}
设 $\mathbf{A} \in \CC^{m \times n}$，$\mathbf{B} \in \CC^{n \times p}$，则

$$
\rank\left(\mathbf{A}\mathbf{B}\right) \geq \rank\left(\mathbf{A}\right) + \rank\left(\mathbf{B}\right) - n.
$$ {#eq-ma-sylvester-rank}
:::

::: proof
将 $\mathbf{A}$ 限制到子空间 $W \coloneqq \im\left(\mathbf{B}\right) \subseteq \CC^n$ 上，得线性映射 $T \colon W \to \CC^m$，$T\left(\mathbf{y}\right) = \mathbf{A}\mathbf{y}$。显然 $\im\left(T\right) = \im\left(\mathbf{A}\mathbf{B}\right)$，而 $\ker\left(T\right) = W \cap \ker\left(\mathbf{A}\right) \subseteq \ker\left(\mathbf{A}\right)$。对 $T$ 应用秩–零度定理，并结合 $\dim\left(\ker\left(\mathbf{A}\right)\right) = n - \rank\left(\mathbf{A}\right)$，得

$$
\rank\left(\mathbf{A}\mathbf{B}\right)
    = \dim\left(W\right) - \dim\left(W \cap \ker\left(\mathbf{A}\right)\right)
    \geq \rank\left(\mathbf{B}\right) - \dim\left(\ker\left(\mathbf{A}\right)\right)
    = \rank\left(\mathbf{A}\right) + \rank\left(\mathbf{B}\right) - n.
$$ {numbered=false}
:::

### 四个基本子空间与矩阵等价变换

对任意复矩阵 $\mathbf{A} \in \CC^{m \times n}$（设 $\rank\left(\mathbf{A}\right) = r$），在复标准内积 $\left\langle \mathbf{x}, \mathbf{y} \right\rangle = \mathbf{x}^{\mathrm{H}}\mathbf{y}$ 下，列空间 $\im\left(\mathbf{A}\right)$（维数 $r$）、共轭转置意义下的行空间 $\im\left(\mathbf{A}^{\mathrm{H}}\right)$（维数 $r$）、零空间 $\ker\left(\mathbf{A}\right)$（维数 $n - r$）与左零空间 $\ker\left(\mathbf{A}^{\mathrm{H}}\right)$（维数 $m - r$）满足正交补分解：

$$
\ker\left(\mathbf{A}\right)^{\perp} = \im\left(\mathbf{A}^{\mathrm{H}}\right), \qquad
  \ker\left(\mathbf{A}^{\mathrm{H}}\right)^{\perp} = \im\left(\mathbf{A}\right).
$$ {numbered=false}

从映射角度看，$\mathbf{A}$ 将 $\im\left(\mathbf{A}^{\mathrm{H}}\right)$ 线性同构地映至 $\im\left(\mathbf{A}\right)$，将 $\ker\left(\mathbf{A}\right)$ 整个压缩为零向量，而 $\ker\left(\mathbf{A}^{\mathrm{H}}\right)$ 恰为值域的正交补（实空间形式见线性代数基本定理 @ref(thm-la-four-subspaces)）。这一几何分解是广义逆、最小二乘与奇异值分解的基石。

矩阵分析按保持的不变量不同，区分四类核心变换，汇总于@ref(tab-ma-equiv-transforms)。区分相似与合同尤为关键：相似变换刻画同一线性算子在不同基底下的矩阵表示，保持全部谱结构与若尔当块结构；合同变换则刻画同一二次型在不同坐标下的表示，一般不保持具体特征值，但由 Sylvester 惯性定律保持正、负、零特征值的个数；酉相似则同时兼顾二者，且不改变欧氏几何度量与奇异值。

::: table {#tab-ma-equiv-transforms caption="矩阵分析中的四类基本等价变换及其不变量"}
| **变换类型** | **数学形式** | **保持的主要性质** |
| --- | --- | --- |
| 等价（Equivalence） | $\mathbf{B} = \mathbf{P}\mathbf{A}\mathbf{Q}$（$\mathbf{P}, \mathbf{Q}$ 可逆） | 矩阵的秩 |
| 相似（Similarity） | $\mathbf{B} = \mathbf{P}^{-1}\mathbf{A}\mathbf{P}$（$\mathbf{P}$ 可逆） | 特征值、迹、行列式、若尔当结构 |
| 合同（Congruence） | $\mathbf{B} = \mathbf{P}^{\mathrm{H}}\mathbf{A}\mathbf{P}$（$\mathbf{P}$ 可逆） | 埃尔米特矩阵的惯性指数 |
| 酉相似（Unitary Similarity） | $\mathbf{B} = \mathbf{U}^{\mathrm{H}}\mathbf{A}\mathbf{U}$（$\mathbf{U}$ 酉矩阵） | 特征值、奇异值、酉不变范数 |
:::

### 特殊矩阵类、正规矩阵与正交投影

众多理论定理与高效算法都依赖矩阵的特殊代数结构。@ref(tab-ma-special-matrices)归纳了矩阵分析中最常见的特殊矩阵类，其中埃尔米特矩阵、酉矩阵、正规矩阵与正交投影矩阵构成了谱理论与几何分解的四大支柱。

::: table {#tab-ma-special-matrices caption="矩阵分析中常见的特殊矩阵类及其定义"}
| **中文名称** | **英文名称** | **数学定义** |
| --- | --- | --- |
| 对称 / 反对称矩阵 | Symmetric / Skew-Symmetric | $\mathbf{A}^{\mathsf{T}} = \mathbf{A}$ / $\mathbf{A}^{\mathsf{T}} = -\mathbf{A}$ |
| 埃尔米特 / 反埃尔米特矩阵 | Hermitian / Skew-Hermitian | $\mathbf{A}^{\mathrm{H}} = \mathbf{A}$ / $\mathbf{A}^{\mathrm{H}} = -\mathbf{A}$ |
| 正交 / 酉矩阵 | Orthogonal / Unitary | $\mathbf{Q}^{\mathsf{T}}\mathbf{Q} = \mathbf{I}$ / $\mathbf{U}^{\mathrm{H}}\mathbf{U} = \mathbf{I}$ |
| 正规矩阵 | Normal Matrix | $\mathbf{A}^{\mathrm{H}}\mathbf{A} = \mathbf{A}\mathbf{A}^{\mathrm{H}}$ |
| 幂等 / 幂零 / 对合矩阵 | Idempotent / Nilpotent / Involutory | $\mathbf{A}^2 = \mathbf{A}$ / $\mathbf{A}^k = \mathbf{0}$ / $\mathbf{A}^2 = \mathbf{I}$ |
| 非负 / 随机转移矩阵 | Nonnegative / Stochastic | $a_{ij} \geq 0$；且行和或列和为 $1$ |
| 托普利兹 / 汉克尔 / 循环矩阵 | Toeplitz / Hankel / Circulant | $a_{ij} = t_{i-j}$ / $a_{ij} = h_{i+j}$ / 各行循环移位 |
:::

埃尔米特矩阵满足 $\mathbf{A} = \mathbf{A}^{\mathrm{H}}$，是实对称矩阵向复数域的自然推广（实对称谱定理见 @ref(thm-la-spectral)）。对任意向量 $\mathbf{x} \in \CC^n$，由于 $\overline{\mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x}} = \left(\mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x}\right)^{\mathrm{H}} = \mathbf{x}^{\mathrm{H}}\mathbf{A}^{\mathrm{H}}\mathbf{x} = \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x}$，其二次型恒为实数；由此可得全部特征值为实数，不同特征值对应的特征向量彼此正交，且存在酉矩阵 $\mathbf{U}$ 与实对角矩阵 $\boldsymbol{\Lambda}$ 使得 $\mathbf{A} = \mathbf{U}\boldsymbol{\Lambda}\mathbf{U}^{\mathrm{H}}$。在量子力学中，物理可观测量正由埃尔米特算子表示，确保测量期望与本征能级均为实数。

正交矩阵满足 $\mathbf{Q}^{\mathsf{T}}\mathbf{Q} = \mathbf{Q}\mathbf{Q}^{\mathsf{T}} = \mathbf{I}$，酉矩阵满足 $\mathbf{U}^{\mathrm{H}}\mathbf{U} = \mathbf{U}\mathbf{U}^{\mathrm{H}} = \mathbf{I}$，因而 $\mathbf{U}^{-1} = \mathbf{U}^{\mathrm{H}}$。酉变换严格保持欧氏内积、向量长度与夹角：

$$
\left(\mathbf{U}\mathbf{x}\right)^{\mathrm{H}}\left(\mathbf{U}\mathbf{y}\right) = \mathbf{x}^{\mathrm{H}}\mathbf{y}, \qquad
  \left\lVert \mathbf{U}\mathbf{x} \right\rVert_2 = \left\lVert \mathbf{x} \right\rVert_2.
$$ {numbered=false}

二维旋转矩阵 $\mathbf{R}\left(\theta\right) = \left[\begin{smallmatrix}\cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{smallmatrix}\right]$ 即为典型正交矩阵。在数值计算中，酉矩阵的 $2$-范数条件数恒为 $1$，不会放大欧氏范数意义下的相对舍入误差，因此基于正交或酉变换的算法（如 Householder QR、Schur 分解）具有极佳的数值稳定性[@trefethen-bau]。

埃尔米特矩阵、反埃尔米特矩阵与酉矩阵均包含于更广泛的正规矩阵类（$\mathbf{A}\mathbf{A}^{\mathrm{H}} = \mathbf{A}^{\mathrm{H}}\mathbf{A}$）。值得注意的是，既是埃尔米特矩阵又是酉矩阵的方阵满足 $\mathbf{A}^2 = \mathbf{I}$，其特征值只能取 $\pm 1$。正规矩阵恰好刻画了复数域上全体可酉对角化的矩阵[@horn-johnson-matrix; @axler-ladw]。

::: theorem {#thm-ma-normal-spectral title="正规矩阵的酉对角化谱定理"}
复方阵 $\mathbf{A} \in \CC^{n \times n}$ 是正规矩阵（$\mathbf{A}\mathbf{A}^{\mathrm{H}} = \mathbf{A}^{\mathrm{H}}\mathbf{A}$），当且仅当存在酉矩阵 $\mathbf{U} \in \CC^{n \times n}$ 与对角矩阵 $\boldsymbol{\Lambda} = \diag\left(\lambda_1, \dots, \lambda_n\right)$，使得

$$
\mathbf{A} = \mathbf{U}\boldsymbol{\Lambda}\mathbf{U}^{\mathrm{H}}.
$$ {#eq-ma-normal-diag}

  此时，$\mathbf{A}$ 的奇异值按适当排序后恰好等于特征值的模长，即 $\sigma_i\left(\mathbf{A}\right) = \left\lvert \lambda_i\left(\mathbf{A}\right) \right\rvert$。
:::

::: proof
充分性显然：若 $\mathbf{A} = \mathbf{U}\boldsymbol{\Lambda}\mathbf{U}^{\mathrm{H}}$，则 $\mathbf{A}\mathbf{A}^{\mathrm{H}} = \mathbf{U}\boldsymbol{\Lambda}\boldsymbol{\Lambda}^{\mathrm{H}}\mathbf{U}^{\mathrm{H}} = \mathbf{U}\boldsymbol{\Lambda}^{\mathrm{H}}\boldsymbol{\Lambda}\mathbf{U}^{\mathrm{H}} = \mathbf{A}^{\mathrm{H}}\mathbf{A}$。

  下证必要性。由 Schur 分解定理（@ref(thm-ma-schur)），存在酉矩阵 $\mathbf{U}$ 与上三角矩阵 $\mathbf{T} = \left(t_{ij}\right)$ 使得 $\mathbf{A} = \mathbf{U}\mathbf{T}\mathbf{U}^{\mathrm{H}}$。因 $\mathbf{A}$ 正规，故 $\mathbf{T}$ 亦正规，即 $\mathbf{T}\mathbf{T}^{\mathrm{H}} = \mathbf{T}^{\mathrm{H}}\mathbf{T}$。比较等式两端第 $\left(1, 1\right)$ 项得

$$
\sum_{j=1}^{n} \left\lvert t_{1j} \right\rvert^2 = \left\lvert t_{11} \right\rvert^2,
$$ {numbered=false}

  从而对一切 $j > 1$ 有 $t_{1j} = 0$。依次比较第 $\left(2, 2\right), \dots, \left(n, n\right)$ 项并归纳，知 $\mathbf{T}$ 的所有严格上三角元素均为零，故 $\mathbf{T} = \boldsymbol{\Lambda}$ 为对角矩阵。最后，由 $\mathbf{A}^{\mathrm{H}}\mathbf{A} = \mathbf{U}\left\lvert \boldsymbol{\Lambda} \right\rvert^2\mathbf{U}^{\mathrm{H}}$ 立得 $\sigma_i\left(\mathbf{A}\right) = \sqrt{\lambda_i\left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right)} = \left\lvert \lambda_i\left(\mathbf{A}\right) \right\rvert$。
:::

满足 $\mathbf{P}^2 = \mathbf{P}$ 的方阵称为投影矩阵（幂等矩阵）；若进一步满足 $\mathbf{P}^{\mathrm{H}} = \mathbf{P}$，则称为正交投影矩阵。它们在最小二乘回归、信号分解、主成分分析与量子测量中处于核心地位。

::: proposition {#prop-ma-orth-proj title="投影矩阵与正交投影的代数刻画"}
设 $\mathbf{P} \in \CC^{n \times n}$ 满足 $\mathbf{P}^2 = \mathbf{P}$，则：

1. $\mathbf{P}\left(\mathbf{I} - \mathbf{P}\right) = \mathbf{0}$，且 $\CC^n = \im\left(\mathbf{P}\right) \oplus \ker\left(\mathbf{P}\right)$；当且仅当 $\mathbf{P}^{\mathrm{H}} = \mathbf{P}$ 时，该直和为正交直和。

2. $\mathbf{P}$ 必可对角化，其特征值只能为 $0$ 或 $1$，且 $\rank\left(\mathbf{P}\right) = \tr\left(\mathbf{P}\right)$。

3. 若 $\mathbf{A} \in \CC^{m \times n}$ 满列秩，则向列空间 $\im\left(\mathbf{A}\right)$ 的正交投影矩阵为

$$
\mathbf{P} = \mathbf{A}\left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right)^{-1}\mathbf{A}^{\mathrm{H}}.
$$ {#eq-ma-orth-proj}

特别地，若 $\mathbf{Q} \in \CC^{m \times n}$ 具有标准正交列向量（$\mathbf{Q}^{\mathrm{H}}\mathbf{Q} = \mathbf{I}_n$），则简化为 $\mathbf{P} = \mathbf{Q}\mathbf{Q}^{\mathrm{H}}$。
:::

::: proof
对任意 $\mathbf{x} \in \CC^n$，恒有分解 $\mathbf{x} = \mathbf{P}\mathbf{x} + \left(\mathbf{I} - \mathbf{P}\right)\mathbf{x}$，其中 $\mathbf{P}\mathbf{x} \in \im\left(\mathbf{P}\right)$ 且 $\mathbf{P}\left(\mathbf{I} - \mathbf{P}\right)\mathbf{x} = \mathbf{0}$，即第二项落入 $\ker\left(\mathbf{P}\right)$。若 $\mathbf{y} \in \im\left(\mathbf{P}\right) \cap \ker\left(\mathbf{P}\right)$，则存在 $\mathbf{z}$ 使 $\mathbf{y} = \mathbf{P}\mathbf{z}$ 且 $\mathbf{0} = \mathbf{P}\mathbf{y} = \mathbf{P}^2\mathbf{z} = \mathbf{y}$，故为直和分解。若 $\mathbf{P}^{\mathrm{H}} = \mathbf{P}$，则 $\left(\mathbf{P}\mathbf{x}\right)^{\mathrm{H}}\left(\mathbf{I} - \mathbf{P}\right)\mathbf{y} = \mathbf{x}^{\mathrm{H}}\mathbf{P}\left(\mathbf{I} - \mathbf{P}\right)\mathbf{y} = 0$，即正交直和；反之亦然。

  因 $\mathbf{P}\left(\mathbf{P} - \mathbf{I}\right) = \mathbf{0}$，其最小多项式整除无重根多项式 $t\left(t - 1\right)$，故 $\mathbf{P}$ 必可对角化且特征值仅取 $0$ 或 $1$，从而非零特征值个数同时等于 $\rank\left(\mathbf{P}\right)$ 与 $\tr\left(\mathbf{P}\right)$。最后，直接验证@ref(eq-ma-orth-proj)满足 $\mathbf{P}^2 = \mathbf{P}$、$\mathbf{P}^{\mathrm{H}} = \mathbf{P}$ 且 $\im\left(\mathbf{P}\right) = \im\left(\mathbf{A}\right)$，即证其为唯一正交投影矩阵。
:::

## 矩阵范数、条件数与矩阵级数 {#sec-ma-norms-cond}

矩阵范数的引入是矩阵分析区别于纯矩阵代数的分水岭。借助范数，矩阵空间 $\CC^{m \times n}$ 成为完备的赋范线性空间，从而能够严格刻画矩阵的距离、误差、级数收敛、算子连续性与数值稳定性[@horn-johnson-matrix; @trefethen-bau]。

### 矩阵范数、诱导范数与 Schatten 范数

::: definition {#def-ma-matrix-norm title="矩阵范数与次乘性"}
映射 $\left\lVert \cdot \right\rVert \colon \CC^{m \times n} \to \left[0, \infty\right)$ 称为向量空间意义下的矩阵范数，若对任意 $\mathbf{A}, \mathbf{B} \in \CC^{m \times n}$ 与 $\alpha \in \CC$ 满足：

1. 正定性：$\left\lVert \mathbf{A} \right\rVert \geq 0$，且 $\left\lVert \mathbf{A} \right\rVert = 0 \iff \mathbf{A} = \mathbf{0}$；
2. 绝对齐次性：$\left\lVert \alpha\mathbf{A} \right\rVert = \left\lvert \alpha \right\rvert\left\lVert \mathbf{A} \right\rVert$；
3. 三角不等式：$\left\lVert \mathbf{A} + \mathbf{B} \right\rVert \leq \left\lVert \mathbf{A} \right\rVert + \left\lVert \mathbf{B} \right\rVert$。

  若在方阵空间（或维数相容的矩阵族）上还满足次乘性（Submultiplicativity）

$$
\left\lVert \mathbf{A}\mathbf{B} \right\rVert \leq \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{B} \right\rVert,
$$ {#eq-ma-submult}

  则称其为乘法相容矩阵范数（常简称矩阵范数）。
:::

需要注意，并非所有把矩阵视作长向量定义的范数都满足次乘性。例如逐元素最大绝对值范数 $\left\lVert \mathbf{A} \right\rVert_{\max} \coloneqq \max_{i,j}\left\lvert a_{ij} \right\rvert$ 便不满足次乘性：取全 $1$ 的二阶矩阵 $\mathbf{J}$，有 $\left\lVert \mathbf{J} \right\rVert_{\max} = 1$，但 $\left\lVert \mathbf{J}^2 \right\rVert_{\max} = 2 > 1 \cdot 1$。与之相对，由向量范数诱导出的算子范数自动满足次乘性。

::: definition {#def-ma-induced-norm title="诱导矩阵范数（算子范数）"}
给定 $\CC^n$ 与 $\CC^m$ 上的向量 $p$-范数 $\left\lVert \cdot \right\rVert_p$（$1 \leq p \leq \infty$，参见 @ref(def-la-vec-norm) 与 @ref(sec-la-norms-cond)），矩阵 $\mathbf{A} \in \CC^{m \times n}$ 的诱导矩阵范数（Induced Matrix Norm）定义为

$$
\left\lVert \mathbf{A} \right\rVert_p \coloneqq \sup_{\mathbf{x} \neq \mathbf{0}} \frac{\left\lVert \mathbf{A}\mathbf{x} \right\rVert_p}{\left\lVert \mathbf{x} \right\rVert_p}
      = \max_{\left\lVert \mathbf{x} \right\rVert_p = 1} \left\lVert \mathbf{A}\mathbf{x} \right\rVert_p.
$$ {#eq-ma-induced-norm}
:::

由紧单位球上连续函数必取最大值可知上确界恒可达到。诱导范数直观刻画了线性算子 $\mathbf{A}$ 对向量长度所能产生的最大放大倍数，自动满足相容性 $\left\lVert \mathbf{A}\mathbf{x} \right\rVert_p \leq \left\lVert \mathbf{A} \right\rVert_p\left\lVert \mathbf{x} \right\rVert_p$ 与次乘性 $\left\lVert \mathbf{A}\mathbf{B} \right\rVert_p \leq \left\lVert \mathbf{A} \right\rVert_p\left\lVert \mathbf{B} \right\rVert_p$，且恒有 $\left\lVert \mathbf{I} \right\rVert_p = 1$。最常用的三种诱导范数汇总于@ref(tab-ma-induced-norms)。其中 $2$-范数又称谱范数（Spectral Norm），满足

$$
\left\lVert \mathbf{A} \right\rVert_2 = \sqrt{\lambda_{\max}\left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right)} = \sigma_{\max}\left(\mathbf{A}\right).
$$ {numbered=false}

::: table {#tab-ma-induced-norms caption="三种最常用诱导矩阵范数的显式计算公式"}
| **诱导范数** | **计算公式** | **结构含义** |
| --- | --- | --- |
| 矩阵 $1$-范数 $\left\lVert \mathbf{A} \right\rVert_1$ | $\displaystyle \max_{1 \leq j \leq n} \sum_{i=1}^{m} \left\lvert a_{ij} \right\rvert$ | 最大绝对列和 |
| 谱范数（$2$-范数）$\left\lVert \mathbf{A} \right\rVert_2$ | $\sigma_{\max}\left(\mathbf{A}\right) = \sqrt{\lambda_{\max}\left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right)}$ | 最大欧氏长度放大倍率 |
| 矩阵 $\infty$-范数 $\left\lVert \mathbf{A} \right\rVert_\infty$ | $\displaystyle \max_{1 \leq i \leq m} \sum_{j=1}^{n} \left\lvert a_{ij} \right\rvert$ | 最大绝对行和 |
:::

除诱导范数外，另一大核心家族是由矩阵奇异值 $\sigma_1 \geq \sigma_2 \geq \dots \geq \sigma_r > 0$（$r = \rank\left(\mathbf{A}\right)$）构造的酉不变范数（Unitarily Invariant Norm）。若范数对任意维数相容的酉矩阵 $\mathbf{U}, \mathbf{V}$ 均满足 $\left\lVert \mathbf{U}\mathbf{A}\mathbf{V} \right\rVert = \left\lVert \mathbf{A} \right\rVert$，则称其酉不变。

::: definition {#def-ma-schatten-norm title="Frobenius 范数、核范数与 Schatten $p$-范数"}
对任意 $\mathbf{A} \in \CC^{m \times n}$ 及 $1 \leq p \leq \infty$，定义 Schatten $p$-范数为奇异值向量的 $\ell_p$ 范数：

$$
\left\lVert \mathbf{A} \right\rVert_{S_p} \coloneqq \left(\sum_{i=1}^{\min\left(m,n\right)} \sigma_i\left(\mathbf{A}\right)^p\right)^{1/p} \quad \left(1 \leq p < \infty\right),
    \qquad \left\lVert \mathbf{A} \right\rVert_{S_\infty} \coloneqq \sigma_{\max}\left(\mathbf{A}\right).
$$ {#eq-ma-schatten}

  三个最重要的特例分别为：

1. 核范数（Nuclear Norm / Trace Norm，$p = 1$）：$\displaystyle \left\lVert \mathbf{A} \right\rVert_* \coloneqq \left\lVert \mathbf{A} \right\rVert_{S_1} = \sum_{i} \sigma_i\left(\mathbf{A}\right)$；

2. Frobenius 范数（$p = 2$）：

$$
\begin{aligned}
\left\lVert \mathbf{A} \right\rVert_{\mathrm{F}} &\coloneqq \sqrt{\sum_{i=1}^{m}\sum_{j=1}^{n} \left\lvert a_{ij} \right\rvert^2} \\
  &= \sqrt{\tr\left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right)} \\
  &= \sqrt{\sum_{i} \sigma_i\left(\mathbf{A}\right)^2};
\end{aligned}
$$ {#eq-ma-frob}

3. 谱范数（$p = \infty$）：$\left\lVert \mathbf{A} \right\rVert_{S_\infty} = \left\lVert \mathbf{A} \right\rVert_2 = \sigma_{\max}\left(\mathbf{A}\right)$。
:::

Frobenius 范数等价于将矩阵按列拉直后计算欧氏 $2$-范数，由矩阵内积 $\left\langle \mathbf{A}, \mathbf{B} \right\rangle_{\mathrm{F}} \coloneqq \tr\left(\mathbf{A}^{\mathrm{H}}\mathbf{B}\right)$ 导出，虽然不是由向量范数诱导的算子范数（因 $\left\lVert \mathbf{I}_n \right\rVert_{\mathrm{F}} = \sqrt{n} \neq 1$），却依然满足次乘性与酉不变性，常用于损失函数、低秩逼近与正则化。核范数则在低秩矩阵恢复中扮演着类似稀疏优化中 $\ell_1$-范数的角色：直接最小化 $\rank\left(\mathbf{X}\right)$ 是非凸 NP 难问题，而在谱范数单位球 $\left\{\mathbf{X} \mid \left\lVert \mathbf{X} \right\rVert_2 \leq 1\right\}$ 上，核范数 $\left\lVert \mathbf{X} \right\rVert_*$ 恰好是秩函数的紧凸包络，由此将低秩优化松弛为凸规划 $\min_{\mathbf{X}} \left\lVert \mathbf{X} \right\rVert_*$。

::: proposition {#prop-ma-norm-relations title="常用矩阵范数间的等价与乘积不等式"}
设 $\mathbf{A} \in \CC^{m \times n}$ 的秩为 $r = \rank\left(\mathbf{A}\right)$，$\mathbf{B}$ 与 $\mathbf{A}$ 乘法相容，则成立：

$$
\left\lVert \mathbf{A} \right\rVert_2  \leq \left\lVert \mathbf{A} \right\rVert_{\mathrm{F}} \leq \sqrt{r}\,\left\lVert \mathbf{A} \right\rVert_2, \qquad
    \left\lVert \mathbf{A} \right\rVert_{\mathrm{F}} \leq \left\lVert \mathbf{A} \right\rVert_* \leq \sqrt{r}\,\left\lVert \mathbf{A} \right\rVert_{\mathrm{F}},
$$ {#eq-ma-norm-equiv}

$$
\left\lVert \mathbf{A} \right\rVert_2  \leq \sqrt{\left\lVert \mathbf{A} \right\rVert_1 \left\lVert \mathbf{A} \right\rVert_\infty},
$$ {#eq-ma-norm-1inf}

$$
\left\lVert \mathbf{A}\mathbf{B} \right\rVert_{\mathrm{F}}  \leq \min\left(\left\lVert \mathbf{A} \right\rVert_2\left\lVert \mathbf{B} \right\rVert_{\mathrm{F}},\; \left\lVert \mathbf{A} \right\rVert_{\mathrm{F}}\left\lVert \mathbf{B} \right\rVert_2\right).
$$ {#eq-ma-norm-frob-prod}
:::

::: proof
@ref(eq-ma-norm-equiv)直接由 $r$ 个非零奇异值上的向量 $\ell_\infty, \ell_2, \ell_1$ 范数不等式得出。对@ref(eq-ma-norm-1inf)，因 $\mathbf{A}^{\mathrm{H}}\mathbf{A}$ 的最大特征值不超过其任何次乘性范数，故

$$
\begin{aligned}
\left\lVert \mathbf{A} \right\rVert_2^2 &= \rho\left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right) \\
  &\leq \left\lVert \mathbf{A}^{\mathrm{H}}\mathbf{A} \right\rVert_1 \\
  &\leq \left\lVert \mathbf{A}^{\mathrm{H}} \right\rVert_1 \left\lVert \mathbf{A} \right\rVert_1 \\
  &= \left\lVert \mathbf{A} \right\rVert_\infty \left\lVert \mathbf{A} \right\rVert_1,
\end{aligned}
$$ {numbered=false}

  开方即得。对@ref(eq-ma-norm-frob-prod)，将 $\mathbf{B}$ 按列写作 $\left[\mathbf{b}_1, \dots, \mathbf{b}_p\right]$，则

$$
\begin{aligned}
\left\lVert \mathbf{A}\mathbf{B} \right\rVert_{\mathrm{F}}^2 &= \sum_{j=1}^{p} \left\lVert \mathbf{A}\mathbf{b}_j \right\rVert_2^2 \\
  &\leq \sum_{j=1}^{p} \left\lVert \mathbf{A} \right\rVert_2^2 \left\lVert \mathbf{b}_j \right\rVert_2^2 \\
  &= \left\lVert \mathbf{A} \right\rVert_2^2 \left\lVert \mathbf{B} \right\rVert_{\mathrm{F}}^2;
\end{aligned}
$$ {numbered=false}

  对 $\left(\mathbf{A}\mathbf{B}\right)^{\mathrm{H}} = \mathbf{B}^{\mathrm{H}}\mathbf{A}^{\mathrm{H}}$ 应用同一不等式即得另一半上界。
:::

更系统地，记 $\left\lVert \mathbf{A} \right\rVert_{\max} \coloneqq \max_{i,j}\left\lvert a_{ij} \right\rvert$ 为逐元素最大绝对值范数，对任意秩为 $r = \rank\left(\mathbf{A}\right)$ 的矩阵 $\mathbf{A} \in \CC^{m \times n}$，六种最常用矩阵范数之间的紧致等价上界汇总于@ref(tab-ma-norm-equiv-grid)（表中第 $p$ 行、第 $q$ 列系数 $c_{pq}$ 表示恒有 $\text{行范数} \leq c_{pq} \cdot \text{列范数}$，例如 $\left\lVert \mathbf{A} \right\rVert_2 \leq \sqrt{m}\left\lVert \mathbf{A} \right\rVert_{\infty}$）[@petersen-matrix-cookbook]。

::: table {#tab-ma-norm-equiv-grid caption="六种常用矩阵范数的等价上界速查表（$\\mathbf{A} \\in \\CC^{m \\times n}$，$r = \\rank\\left(\\mathbf{A}\\right)$）"}
| **上界目标 $\leq c \cdot$ 列范数** | $\left\lVert \mathbf{A} \right\rVert_{\max}$ | $\left\lVert \mathbf{A} \right\rVert_1$ | $\left\lVert \mathbf{A} \right\rVert_{\infty}$ | $\left\lVert \mathbf{A} \right\rVert_2$ | $\left\lVert \mathbf{A} \right\rVert_{\mathrm{F}}$ | $\left\lVert \mathbf{A} \right\rVert_*$ |
| --- | --- | --- | --- | --- | --- | --- |
| $\left\lVert \mathbf{A} \right\rVert_{\max}$ | $1$ | $1$ | $1$ | $1$ | $1$ | $1$ |
| $\left\lVert \mathbf{A} \right\rVert_1$ | $m$ | $1$ | $m$ | $\sqrt{m}$ | $\sqrt{m}$ | $\sqrt{m}$ |
| $\left\lVert \mathbf{A} \right\rVert_{\infty}$ | $n$ | $n$ | $1$ | $\sqrt{n}$ | $\sqrt{n}$ | $\sqrt{n}$ |
| $\left\lVert \mathbf{A} \right\rVert_2$ | $\sqrt{mn}$ | $\sqrt{n}$ | $\sqrt{m}$ | $1$ | $1$ | $1$ |
| $\left\lVert \mathbf{A} \right\rVert_{\mathrm{F}}$ | $\sqrt{mn}$ | $\sqrt{n}$ | $\sqrt{m}$ | $\sqrt{r}$ | $1$ | $1$ |
| $\left\lVert \mathbf{A} \right\rVert_*$ | $\sqrt{mnr}$ | $\sqrt{nr}$ | $\sqrt{mr}$ | $r$ | $\sqrt{r}$ | $1$ |
:::

::: example {#exa-ma-norms-calc title="二阶矩阵五种常用范数的计算与验证"}
考虑实矩阵 $\mathbf{A} = \left[\begin{smallmatrix} 1 & 2 \\ 3 & 4 \end{smallmatrix}\right]$。其列绝对值和分别为 $4, 6$，行绝对值和分别为 $3, 7$，故 $\left\lVert \mathbf{A} \right\rVert_1 = 6$，$\left\lVert \mathbf{A} \right\rVert_\infty = 7$。Frobenius 范数为 $\left\lVert \mathbf{A} \right\rVert_{\mathrm{F}} = \sqrt{1^2 + 2^2 + 3^2 + 4^2} = \sqrt{30}$。计算 $\mathbf{A}^{\mathsf{T}}\mathbf{A} = \left[\begin{smallmatrix} 10 & 14 \\ 14 & 20 \end{smallmatrix}\right]$，其特征值满足 $\lambda^2 - 30\lambda + 4 = 0$，得 $\lambda_{\pm} = 15 \pm \sqrt{221}$。因此谱范数为 $\left\lVert \mathbf{A} \right\rVert_2 = \sqrt{15 + \sqrt{221}} \approx 5.465$，且满足 $\left\lVert \mathbf{A} \right\rVert_2 < \left\lVert \mathbf{A} \right\rVert_{\mathrm{F}} \approx 5.477 < \sqrt{\left\lVert \mathbf{A} \right\rVert_1\left\lVert \mathbf{A} \right\rVert_\infty} = \sqrt{42} \approx 6.481$。核范数为 $\left\lVert \mathbf{A} \right\rVert_* = \sqrt{\lambda_+} + \sqrt{\lambda_-} = \sqrt{\lambda_+ + \lambda_- + 2\sqrt{\lambda_+\lambda_-}} = \sqrt{30 + 4} = \sqrt{34} \approx 5.831$。
:::

### 条件数、病态性与矩阵级数收敛

条件数（Condition Number）量化线性问题对输入数据微小扰动的内在放大倍数，是数值分析与病态逆问题的核心指标[@trefethen-bau; @golub-vanloan]。

::: definition {#def-ma-cond-num title="矩阵的条件数"}
设 $\mathbf{A} \in \CC^{n \times n}$ 非奇异，在选定的诱导矩阵范数 $\left\lVert \cdot \right\rVert_p$ 下，定义 $\mathbf{A}$ 的条件数为

$$
\kappa_p\left(\mathbf{A}\right) \coloneqq \left\lVert \mathbf{A} \right\rVert_p \left\lVert \mathbf{A}^{-1} \right\rVert_p.
$$ {#eq-ma-cond}

  特别地，谱条件数等于最大奇异值与最小奇异值之比：

$$
\kappa_2\left(\mathbf{A}\right) = \frac{\sigma_{\max}\left(\mathbf{A}\right)}{\sigma_{\min}\left(\mathbf{A}\right)}.
$$ {numbered=false}

  当 $\mathbf{A}$ 奇异时，约定 $\kappa_p\left(\mathbf{A}\right) \coloneqq +\infty$。
:::

由 $1 = \left\lVert \mathbf{I} \right\rVert_p = \left\lVert \mathbf{A}\mathbf{A}^{-1} \right\rVert_p \leq \left\lVert \mathbf{A} \right\rVert_p\left\lVert \mathbf{A}^{-1} \right\rVert_p$ 知恒有 $\kappa_p\left(\mathbf{A}\right) \geq 1$；当 $\mathbf{A}$ 为酉矩阵或其非零标量倍时，$\kappa_2\left(\mathbf{A}\right) = 1$ 达到理想下界。考察线性方程组 $\mathbf{A}\mathbf{x} = \mathbf{b}$（$\mathbf{b} \neq \mathbf{0}$），若右端项受扰动 $\Delta\mathbf{b}$ 引起解的变化 $\Delta\mathbf{x}$，由 $\mathbf{A}\Delta\mathbf{x} = \Delta\mathbf{b}$ 及 $\left\lVert \mathbf{b} \right\rVert \leq \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{x} \right\rVert$、$\left\lVert \Delta\mathbf{x} \right\rVert \leq \left\lVert \mathbf{A}^{-1} \right\rVert\left\lVert \Delta\mathbf{b} \right\rVert$，立得相对误差传播上界：

$$
\frac{\left\lVert \Delta\mathbf{x} \right\rVert}{\left\lVert \mathbf{x} \right\rVert} \leq \kappa\left(\mathbf{A}\right)\frac{\left\lVert \Delta\mathbf{b} \right\rVert}{\left\lVert \mathbf{b} \right\rVert}.
$$ {#eq-ma-cond-rhs}

几何上，条件数 $\kappa_2\left(\mathbf{A}\right)$ 衡量单位球面经 $\mathbf{A}$ 映射为超椭球后最长半轴与最短半轴的扁平比：当 $\kappa_2\left(\mathbf{A}\right) = 10^6$ 时，某个方向的信号被相对压缩了 $10^6$ 倍，因而求解逆问题时输入端 $10^{-6}$ 量级的微小噪声在最坏情形下即可被放大至 $O\left(1\right)$ 量级。必须严格区分问题本身的性质与算法本身的性质，如@ref(tab-ma-cond-concepts)所示。

::: table {#tab-ma-cond-concepts caption="奇异性、病态性与数值稳定性的概念辨析"}
| **核心概念** | **数学与计算含义** |
| --- | --- |
| 奇异（Singular） | 矩阵严格不可逆，$\det\left(\mathbf{A}\right) = 0$，$\sigma_{\min}\left(\mathbf{A}\right) = 0$ |
| 近奇异（Nearly Singular） | 矩阵可逆，但距离奇异矩阵集合极近（$\sigma_{\min}\left(\mathbf{A}\right)$ 极小） |
| 病态（Ill-conditioned） | 问题固有性质：$\kappa\left(\mathbf{A}\right) \gg 1$，微小输入扰动可致输出剧烈变化 |
| 良态（Well-conditioned） | 问题固有性质：$\kappa\left(\mathbf{A}\right)$ 接近 $1$，输入扰动对解影响温和 |
| 数值稳定性（Numerical Stability） | 算法固有性质：有限精度算术下是否不必要地放大舍入误差 |
:::

在赋范矩阵空间 $\CC^{n \times n}$ 中，无穷级数 $\displaystyle \sum_{k=0}^{\infty} \mathbf{A}_k$ 收敛当且仅当各分量级数收敛；若 $\displaystyle \sum_{k=0}^{\infty} \left\lVert \mathbf{A}_k \right\rVert < \infty$，则级数绝对收敛且收敛于唯一极限矩阵。矩阵幂级数的收敛性由谱半径 $\rho\left(\mathbf{A}\right) \coloneqq \max_{i}\left\lvert \lambda_i\left(\mathbf{A}\right) \right\rvert$ 精确控制。

::: theorem {#thm-ma-neumann-gelfand title="Gelfand 谱半径公式与 Neumann 级数定理"}
设 $\mathbf{A} \in \CC^{n \times n}$，$\left\lVert \cdot \right\rVert$ 为 $\CC^{n \times n}$ 上任意次乘性矩阵范数，则：

1. 谱半径上界：$\rho\left(\mathbf{A}\right) \leq \left\lVert \mathbf{A} \right\rVert$；且对任意 $\varepsilon > 0$，存在与 $\mathbf{A}, \varepsilon$ 相关的诱导矩阵范数 $\left\lVert \cdot \right\rVert_{\varepsilon}$ 使 $\left\lVert \mathbf{A} \right\rVert_{\varepsilon} \leq \rho\left(\mathbf{A}\right) + \varepsilon$。

2. Gelfand 公式：对任意矩阵范数（甚至不必次乘），恒成立

$$
\rho\left(\mathbf{A}\right) = \lim_{k \to \infty} \left\lVert \mathbf{A}^k \right\rVert^{1/k}.
$$ {#eq-ma-gelfand}

3. 矩阵幂收敛准则：$\displaystyle \lim_{k \to \infty} \mathbf{A}^k = \mathbf{0} \iff \rho\left(\mathbf{A}\right) < 1$。

4. Neumann 级数：若 $\rho\left(\mathbf{A}\right) < 1$（特别地，若某次乘性范数满足 $\left\lVert \mathbf{A} \right\rVert < 1$），则 $\mathbf{I} - \mathbf{A}$ 非奇异，且

$$
\left(\mathbf{I} - \mathbf{A}\right)^{-1} = \sum_{k=0}^{\infty} \mathbf{A}^k.
$$ {#eq-ma-neumann}
:::

::: proof
若 $\mathbf{A}\mathbf{v} = \lambda\mathbf{v}$（$\mathbf{v} \neq \mathbf{0}$），构造秩一矩阵 $\mathbf{V} = \left[\mathbf{v}, \mathbf{0}, \dots, \mathbf{0}\right] \neq \mathbf{0}$，则 $\left\lvert \lambda \right\rvert\left\lVert \mathbf{V} \right\rVert = \left\lVert \mathbf{A}\mathbf{V} \right\rVert \leq \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{V} \right\rVert$，约去 $\left\lVert \mathbf{V} \right\rVert$ 得 $\left\lvert \lambda \right\rvert \leq \left\lVert \mathbf{A} \right\rVert$，故 $\rho\left(\mathbf{A}\right) \leq \left\lVert \mathbf{A} \right\rVert$；由此亦得 $\rho\left(\mathbf{A}\right) = \rho\left(\mathbf{A}^k\right)^{1/k} \leq \left\lVert \mathbf{A}^k \right\rVert^{1/k}$。

  另一方面，利用 Schur 分解 $\mathbf{A} = \mathbf{U}\mathbf{T}\mathbf{U}^{\mathrm{H}}$ 与对角缩放矩阵 $\mathbf{D}_t = \diag\left(1, t, \dots, t^{n-1}\right)$（$t > 0$），矩阵 $\mathbf{D}_t^{-1}\mathbf{T}\mathbf{D}_t$ 的第 $\left(i, j\right)$ 项（$j > i$）为 $t^{j-i} t_{ij}$。取足够小的 $t > 0$ 使所有非对角元绝对值行和不超过 $\varepsilon$，则定义相容诱导范数 $\left\lVert \mathbf{B} \right\rVert_{\varepsilon} \coloneqq \left\lVert \mathbf{D}_t^{-1}\mathbf{U}^{\mathrm{H}}\mathbf{B}\mathbf{U}\mathbf{D}_t \right\rVert_\infty$，立得 $\left\lVert \mathbf{A} \right\rVert_{\varepsilon} \leq \rho\left(\mathbf{A}\right) + \varepsilon$。由有限维空间范数等价性，存在常数 $C > 0$ 使 $\left\lVert \mathbf{A}^k \right\rVert \leq C \left\lVert \mathbf{A}^k \right\rVert_{\varepsilon} \leq C\left(\rho\left(\mathbf{A}\right) + \varepsilon\right)^k$，两边开 $k$ 次方取上极限并令 $\varepsilon \to 0^+$ 即证 Gelfand 公@ref(eq-ma-gelfand)。

  若 $\rho\left(\mathbf{A}\right) < 1$，取 $\varepsilon > 0$ 使 $\theta \coloneqq \rho\left(\mathbf{A}\right) + \varepsilon < 1$，则 $\left\lVert \mathbf{A}^k \right\rVert_{\varepsilon} \leq \theta^k \to 0$，且部分和 $\displaystyle \mathbf{S}_N = \sum_{k=0}^{N}\mathbf{A}^k$ 绝对收敛；由恒等式 $\left(\mathbf{I} - \mathbf{A}\right)\mathbf{S}_N = \mathbf{I} - \mathbf{A}^{N+1} \to \mathbf{I}$ 令 $N \to \infty$ 即证 $\mathbf{I} - \mathbf{A}$ 可逆且@ref(eq-ma-neumann)成立。反之若 $\rho\left(\mathbf{A}\right) \geq 1$，取对应模长不小于 $1$ 的特征值与特征向量 $\mathbf{v}$，则 $\left\lVert \mathbf{A}^k\mathbf{v} \right\rVert = \left\lvert \lambda \right\rvert^k\left\lVert \mathbf{v} \right\rVert \not\to 0$，故 $\mathbf{A}^k \not\to \mathbf{0}$。
:::
