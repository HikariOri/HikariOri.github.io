---
id: ch-tensor-contractions
title: "缩并与张量分解"
---

# 缩并与张量分解

矩阵相乘时，中间指标参与求和，两个外侧指标留在结果中。多维数组也可以先找出求和的指标，再决定输出的形状。

## 从指标判断输出形状

::: definition {#def-la-tensor-intro title="张量"}
固定基后，张量可以用一组带指标的分量表示。坐标改变时，这些分量必须按照 @ref(sec-la-tensors) 中的变换规则一起改变。
:::

从指标个数（即张量阶数）来看，标量、向量与矩阵均可视为低阶张量的特例，其阶数、数组形状与分量记号对照如 @ref(tab-la-tensor-orders) 所示。

::: table {#tab-la-tensor-orders caption="标量、向量、矩阵与高阶张量的阶数与分量表示"}
| **对象** | **阶数** | **形状示例** | **分量表示** |
| --- | --- | --- | --- |
| 标量（Scalar） | $0$ | $\left(\right)$ | $a$ |
| 向量（Vector） | $1$ | $\left(n,\right)$ | $v_i$ |
| 矩阵（Matrix） | $2$ | $\left(m, n\right)$ | $A_{ij}$ |
| 三阶张量（Third-order Tensor） | $3$ | $\left(m, n, p\right)$ | $T_{ijk}$ |
| 高阶张量（Higher-order Tensor） | $k$ | $\left(n_1, \dots, n_k\right)$ | $T_{i_1 \cdots i_k}$ |
:::

::: remark
务必区分张量的阶数（Tensor Order，即指标的个数）与矩阵的秩（Matrix Rank，即线性无关行或列的最大数目）。例如，一个 $5 \times 5$ 的单位矩阵是二阶张量，但其矩阵秩为 $5$；一个三阶秩一张量的阶数为 $3$，而其张量秩为 $1$。
:::

### 爱因斯坦求和约定、张量缩并及 einsum 记号

在爱因斯坦求和约定（Einstein Summation Convention）下，同一哑指标在同一单项式中成对出现在一个上标和一个下标时自动对该指标求和（在标准欧氏正交坐标系下常不区分上下标）。将一对兼容指标配对求和以将张量阶数降低 $2$ 的运算称为张量缩并（Tensor Contraction）。例如，矩阵–向量乘法 $y^i = A^i{}_j x^j$、矩阵乘法 $\displaystyle C_{ij} = \sum_k A_{ik} B_{kj}$ 与矩阵迹 $\tr\left(\mathbf{A}\right) = A^i{}_i$ 全都是张量缩并的特例。

除缩并外，高阶多维数组运算还包括轴置换（Transpose / Permutation）、将高阶张量沿第 $n$ 轴展开为二维矩阵的模式展开（Matricization / Mode-$n$ Unfolding，记作 $\mathcal{T}_{\left(n\right)}$），以及张量 $\mathcal{T} \in \RR^{I_1 \times \dots \times I_N}$ 与矩阵 $\mathbf{U} \in \RR^{J \times I_n}$ 沿第 $n$ 维缩并的模式乘积（Mode-$n$ Product）$\mathcal{Y} = \mathcal{T} \times_n \mathbf{U}$，其分量为

$$
\left(\mathcal{T} \times_n \mathbf{U}\right)_{i_1 \cdots i_{n-1} j i_{n+1} \cdots i_N}
  = \sum_{i_n = 1}^{I_n} \mathcal{T}_{i_1 \cdots i_n \cdots i_N} U_{j i_n}.
$$ {numbered=false}

现代数值计算库将爱因斯坦求和约定直接化作简洁的声明式字符串记号 `einsum`，常见线性代数与张量运算的对应关系归纳于 @ref(tab-la-einsum)。需要区分的是，数组重构（Reshape）与广播（Broadcasting）属于面向内存布局的数值操作，一般并不对应坐标无关的几何张量运算。

::: table {#tab-la-einsum caption="爱因斯坦求和与 `einsum` 记号常见运算对照"}
| **`einsum` 表达式** | **数学公式** | **运算名称** |
| --- | --- | --- |
| `einsum("i,i->", a, b)` | $\displaystyle \sum_i a_i b_i$ | 向量点积 |
| `einsum("i,j->ij", a, b)` | $a_i b_j$ | 向量外积 |
| `einsum("ik,kj->ij", A, B)` | $\displaystyle \sum_k A_{ik} B_{kj}$ | 矩阵乘法 |
| `einsum("bik,bkj->bij", A, B)` | $\displaystyle \sum_k A_{bik} B_{bkj}$ | 批量矩阵乘法 |
| `einsum("ii->", A)` | $\displaystyle \sum_i A_{ii}$ | 矩阵的迹 |
| `einsum("ijk,kl->ijl", T, A)` | $\displaystyle \sum_k T_{ijk} A_{kl}$ | 三阶张量模式缩并 |
:::

::: example {#ex-la-contract title="缩并后还剩哪几个指标？"}
给定两个矩阵切片 $\mathbf T_1=\begin{bmatrix}1&2\\3&4\end{bmatrix}$、$\mathbf T_2=\begin{bmatrix}0&1\\1&0\end{bmatrix}$，令 $T_{ijk}$ 是第 $k$ 个切片的第 $i$ 行第 $j$ 列。用权重 $\left(2,-1\right)$ 沿第三个指标求和，得到

$$
\mathbf Y=2\mathbf T_1-\mathbf T_2
=\begin{bmatrix}2&3\\5&8\end{bmatrix}.
$$ {numbered=false}

例如右上角为 $2\cdot2-1=3$。切片编号已经求和消去，行号和列号留下来。
:::

## 张量秩与张量分解

二维矩阵仅有一种“秩”的概念，而三阶及以上张量则衍生出多种互不等价的秩，并对应各自的低秩分解形式（务必牢记张量的阶数、形状与秩是三个独立概念）：

1. CP 分解（Canonical Polyadic / PARAFAC Decomposition）：将三阶张量近似表示为 $R$ 个秩一张量（三向量外积）之和：

$$
\mathcal{T} \approx \sum_{r=1}^R \mathbf{a}_r \otimes \mathbf{b}_r \otimes \mathbf{c}_r.
$$ {#eq-la-cp-decomp}

使上式精确成立所需的最小项数 $R$ 称为张量的 CP 秩（CP Rank）。与矩阵不同，高阶张量的最佳低秩 CP 近似未必存在（低秩张量集合未必闭），且判定 CP 秩一般是 NP 难问题。

2. Tucker 分解：将张量分解为一个小型核心张量 $\mathcal{G} \in \RR^{R_1 \times R_2 \times R_3}$ 与三个因子矩阵 $\mathbf{A}, \mathbf{B}, \mathbf{C}$ 的多模式乘积：

$$
\mathcal{T} \approx \mathcal{G} \times_1 \mathbf{A} \times_2 \mathbf{B} \times_3 \mathbf{C}.
$$ {#eq-la-tucker-decomp}

各模式展开矩阵的秩所组成的元组 $\left(\rank\left(\mathcal{T}_{\left(1\right)}\right), \rank\left(\mathcal{T}_{\left(2\right)}\right), \rank\left(\mathcal{T}_{\left(3\right)}\right)\right)$ 称为 Tucker 秩（或多线性秩，Multilinear Rank）。当因子矩阵均取列标准正交矩阵时，可通过高阶奇异值分解（HOSVD，即对每个模式展开做截断 SVD）或高阶正交迭代（HOOI）稳定求解。

3. 张量列（Tensor Train, TT）与张量网络（Tensor Network）：将超高阶张量拆解为一维链式缩并的三阶核张量序列，链节处的辅助维度称为 TT 秩，成功突破了指数级维数灾难，广泛用于量子多体波函数压缩与高维偏微分方程求解。

在物理学与工程力学中，张量提供了书写不依赖于观测者坐标系的自然定律的通用语言：二阶张量的代表包括连续介质中的柯西应力张量与应变张量、刚体力学中的转动惯量张量、黎曼几何中的度量张量、医学影像中的水分子扩散张量以及统计协方差张量；四阶张量的代表则包括各向异性弹性力学的本构弹性张量（连接二阶应力与二阶应变）以及广义相对论中刻画时空弯曲的黎曼曲率张量。

::: exercise {#ex-tensor-index title="交换输出指标"}
若 $A$ 为 $2\times 3$ 矩阵，$B$ 为 $3\times 4$ 矩阵，求和 $\sum_j A_{ij} B_{jk}$ 按 $k,i$ 排列后是什么矩阵？
:::

::: solution {fold="closed"}
输出为 $4\times 2$，第 $(k,i)$ 项是 $(AB)_{ik}$，所以得到 $(AB)^{\mathsf T}$。
:::
