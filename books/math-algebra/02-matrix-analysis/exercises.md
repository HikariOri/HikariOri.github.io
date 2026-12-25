---
id: ch-ma-exercises
title: "矩阵分析综合习题与参考答案"
---

# 矩阵分析综合习题与参考答案

## 综合习题 {#sec-ma-exercises}

本章收录 160 道矩阵分析与矩阵论习题，按 20 个专题由浅入深编排，系统覆盖矩阵代数、特殊矩阵与子空间、特征值与谱理论、Jordan 标准形与矩阵多项式、经典矩阵分解、SVD 与低秩近似、矩阵范数与条件数、正定矩阵与 Schur 补、矩阵不等式与主序理论、矩阵函数、矩阵微积分、矩阵扰动理论、Kronecker 积与向量化、矩阵方程与控制理论、非负矩阵与 Markov 链、数值线性代数、结构化矩阵与谱图理论、随机矩阵理论、矩阵几何与李群以及综合数值建模。全部 160 道习题的参考答案与证明提示默认折叠附于对应习题下方，点击「解答」即可展开核对。除非特别说明，默认矩阵定义在实数域 $\RR$ 上，向量均为列向量；复矩阵的共轭转置统一记为 $\mathbf{A}^{\mathrm{H}}$，特征值在需要时按代数重数计入。

### 矩阵代数基础

::: exercise {#ex-ma-1 title="矩阵基本运算"}
设

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 2 & -1 \\ 0 & 3 \end{bmatrix}.
$$ {numbered=false}

  计算：

1. $\mathbf{A} + \mathbf{B}$ 与 $2\mathbf{A} - 3\mathbf{B}$；
2. $\mathbf{A}\mathbf{B}$ 与 $\mathbf{B}\mathbf{A}$；
3. $\mathbf{A}^2$ 与 $\mathbf{B}^2$；
4. $\left(\mathbf{A} + \mathbf{B}\right)^2$ 与 $\mathbf{A}^2 + 2\mathbf{A}\mathbf{B} + \mathbf{B}^2$；
5. 交换子 $\left[\mathbf{A}, \mathbf{B}\right] = \mathbf{A}\mathbf{B} - \mathbf{B}\mathbf{A}$，并解释矩阵乘法为何通常不满足交换律。
:::

::: solution {fold="closed"}
计算得

$$
\mathbf{A} + \mathbf{B} = \begin{bmatrix} 3 & 1 \\ 3 & 7 \end{bmatrix}, \quad
  2\mathbf{A} - 3\mathbf{B} = \begin{bmatrix} -4 & 7 \\ 6 & -1 \end{bmatrix}, \quad
  \mathbf{A}\mathbf{B} = \begin{bmatrix} 2 & 5 \\ 6 & 9 \end{bmatrix}, \quad
  \mathbf{B}\mathbf{A} = \begin{bmatrix} -1 & 0 \\ 9 & 12 \end{bmatrix},
$$ {numbered=false}

$$
\mathbf{A}^2 = \begin{bmatrix} 7 & 10 \\ 15 & 22 \end{bmatrix}, \quad
  \mathbf{B}^2 = \begin{bmatrix} 4 & -5 \\ 0 & 9 \end{bmatrix}, \quad
  \left(\mathbf{A} + \mathbf{B}\right)^2 = \begin{bmatrix} 12 & 10 \\ 30 & 52 \end{bmatrix}, \quad
  \mathbf{A}^2 + 2\mathbf{A}\mathbf{B} + \mathbf{B}^2 = \begin{bmatrix} 15 & 15 \\ 27 & 49 \end{bmatrix},
$$ {numbered=false}

交换子 $\left[\mathbf{A}, \mathbf{B}\right] = \left[\begin{smallmatrix} 3 & 5 \\ -3 & -3 \end{smallmatrix}\right] \neq \mathbf{0}$。矩阵乘法对应线性变换的复合，操作次序不同通常导致不同的几何变换结果，故一般不可交换。
:::

::: exercise {#ex-ma-2 title="迹与行列式"}
设

$$
\mathbf{A} = \begin{bmatrix}
      2 & 1 & 0 \\
      1 & 3 & 2 \\
      0 & 2 & 4
    \end{bmatrix}.
$$ {numbered=false}

  求：

1. $\tr\left(\mathbf{A}\right)$；
2. $\det\left(\mathbf{A}\right)$；
3. $\mathbf{A}^{-1}$；
4. $\tr\left(\mathbf{A}^2\right)$；
5. $\det\left(\mathbf{A}^3\right)$ 与 $\det\left(2\mathbf{A}\right)$。
:::

::: solution {fold="closed"}
$\tr\left(\mathbf{A}\right) = 9$，$\det\left(\mathbf{A}\right) = 12$，$\tr\left(\mathbf{A}^2\right) = 39$，$\det\left(\mathbf{A}^3\right) = 1728$，$\det\left(2\mathbf{A}\right) = 96$；逆矩阵为

$$
\mathbf{A}^{-1} = \frac{1}{12}\begin{bmatrix} 8 & -4 & 2 \\ -4 & 8 & -4 \\ 2 & -4 & 5 \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-ma-3 title="矩阵秩与参数"}
设

$$
\mathbf{A}\left(t\right) = \begin{bmatrix}
      1 & 1 & 1 \\
      1 & t & 1 \\
      1 & 1 & t
    \end{bmatrix}.
$$ {numbered=false}

1. 求 $\det\left(\mathbf{A}\left(t\right)\right)$；
2. 讨论不同 $t$ 下矩阵的秩；
3. 确定矩阵可逆的条件；
4. 当矩阵不可逆时，求其零空间的一组基底。
:::

::: solution {fold="closed"}
$\det\left(\mathbf{A}\left(t\right)\right) = \left(t - 1\right)^2$。当 $t \neq 1$ 时 $\rank\left(\mathbf{A}\left(t\right)\right) = 3$ 且矩阵可逆；当 $t = 1$ 时 $\rank\left(\mathbf{A}\left(1\right)\right) = 1$，零空间的一组基为 $\left\{\left(-1, 1, 0\right)^{\mathsf{T}}, \left(-1, 0, 1\right)^{\mathsf{T}}\right\}$。
:::

::: exercise {#ex-ma-4 title="分块矩阵运算"}
设

$$
\mathbf{M} = \begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{0} & \mathbf{D} \end{bmatrix},
$$ {numbered=false}

  其中 $\mathbf{A}, \mathbf{D}$ 为可逆方阵。

1. 推导 $\mathbf{M}^{-1}$ 的分块表达式；
2. 证明 $\det\left(\mathbf{M}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{D}\right)$；
3. 求 $\mathbf{M}^2$；
4. 推导 $\mathbf{M}^k$（$k \in \NN^+$）的一般表达式。
:::

::: solution {fold="closed"}
分块逆矩阵与幂公式为

$$
\mathbf{M}^{-1} = \begin{bmatrix} \mathbf{A}^{-1} & -\mathbf{A}^{-1}\mathbf{B}\mathbf{D}^{-1} \\ \mathbf{0} & \mathbf{D}^{-1} \end{bmatrix}, \qquad
  \mathbf{M}^2 = \begin{bmatrix} \mathbf{A}^2 & \mathbf{A}\mathbf{B} + \mathbf{B}\mathbf{D} \\ \mathbf{0} & \mathbf{D}^2 \end{bmatrix}, \qquad
  \mathbf{M}^k = \begin{bmatrix} \mathbf{A}^k & \sum_{j=0}^{k-1} \mathbf{A}^j\mathbf{B}\mathbf{D}^{k-1-j} \\ \mathbf{0} & \mathbf{D}^k \end{bmatrix}.
$$ {numbered=false}

由分块分解 $\mathbf{M} = \left[\begin{smallmatrix} \mathbf{A} & \mathbf{0} \\ \mathbf{0} & \mathbf{I} \end{smallmatrix}\right]\left[\begin{smallmatrix} \mathbf{I} & \mathbf{A}^{-1}\mathbf{B} \\ \mathbf{0} & \mathbf{D} \end{smallmatrix}\right]$ 取行列式即证 $\det\left(\mathbf{M}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{D}\right)$。
:::

::: exercise {#ex-ma-5 title="矩阵迹恒等式"}
对维数相容的矩阵证明：

$$
\tr\left(\mathbf{A}\mathbf{B}\right) = \tr\left(\mathbf{B}\mathbf{A}\right), \qquad
    \tr\left(\mathbf{A}\mathbf{B}\mathbf{C}\right) = \tr\left(\mathbf{B}\mathbf{C}\mathbf{A}\right), \qquad
    \tr\left(\mathbf{P}^{-1}\mathbf{A}\mathbf{P}\right) = \tr\left(\mathbf{A}\right).
$$ {numbered=false}

  进一步构造反例，说明一般情况下 $\tr\left(\mathbf{A}\mathbf{B}\mathbf{C}\right) \neq \tr\left(\mathbf{A}\mathbf{C}\mathbf{B}\right)$；最后证明不存在有限维方阵 $\mathbf{A}, \mathbf{B}$ 满足 $\mathbf{A}\mathbf{B} - \mathbf{B}\mathbf{A} = \mathbf{I}$。
:::

::: solution {fold="closed"}
按定义交换求和次序即得 $\tr\left(\mathbf{A}\mathbf{B}\right) = \tr\left(\mathbf{B}\mathbf{A}\right)$，依次推出三矩阵循环不变性与相似不变性。反例：取 $\mathbf{A} = \left[\begin{smallmatrix} 0 & 1 \\ 0 & 0 \end{smallmatrix}\right],\; \mathbf{B} = \left[\begin{smallmatrix} 0 & 0 \\ 1 & 0 \end{smallmatrix}\right],\; \mathbf{C} = \left[\begin{smallmatrix} 1 & 0 \\ 0 & 0 \end{smallmatrix}\right]$，则 $\tr\left(\mathbf{A}\mathbf{B}\mathbf{C}\right) = 1 \neq 0 = \tr\left(\mathbf{A}\mathbf{C}\mathbf{B}\right)$。若有限维 $n$ 阶方阵满足 $\mathbf{A}\mathbf{B} - \mathbf{B}\mathbf{A} = \mathbf{I}$，两端取迹得 $0 = n$，矛盾。
:::

::: exercise {#ex-ma-6 title="秩不等式"}
对维数相容的矩阵，证明：

$$
\rank\left(\mathbf{A}\mathbf{B}\right) \leq \min\left\{\rank\left(\mathbf{A}\right), \rank\left(\mathbf{B}\right)\right\}, \qquad
    \rank\left(\mathbf{A} + \mathbf{B}\right) \leq \rank\left(\mathbf{A}\right) + \rank\left(\mathbf{B}\right).
$$ {numbered=false}

  进一步证明：

$$
\left\lvert \rank\left(\mathbf{A}\right) - \rank\left(\mathbf{B}\right) \right\rvert \leq \rank\left(\mathbf{A} + \mathbf{B}\right).
$$ {numbered=false}
:::

::: solution {fold="closed"}
由 $\im\left(\mathbf{A}\mathbf{B}\right) \subseteq \im\left(\mathbf{A}\right)$ 及转置对偶即得 $\rank\left(\mathbf{A}\mathbf{B}\right) \leq \min\left\{\rank\left(\mathbf{A}\right), \rank\left(\mathbf{B}\right)\right\}$；由 $\im\left(\mathbf{A} + \mathbf{B}\right) \subseteq \im\left(\mathbf{A}\right) + \im\left(\mathbf{B}\right)$ 得次可加性；再将 $\mathbf{A} = \left(\mathbf{A} + \mathbf{B}\right) - \mathbf{B}$ 与 $\mathbf{B} = \left(\mathbf{A} + \mathbf{B}\right) - \mathbf{A}$ 代入次可加性立得下界。
:::

::: exercise {#ex-ma-7 title="Sylvester 秩不等式"}
设 $\mathbf{A} \in \RR^{m \times n}$，$\mathbf{B} \in \RR^{n \times p}$。利用线性映射、零空间及秩–零度定理证明：

$$
\rank\left(\mathbf{A}\mathbf{B}\right) \geq \rank\left(\mathbf{A}\right) + \rank\left(\mathbf{B}\right) - n,
$$ {numbered=false}

  并分别构造达到乘积秩上界与下界的具体矩阵实例。
:::

::: solution {fold="closed"}
将 $\mathbf{A}$ 限制在 $W = \im\left(\mathbf{B}\right)$ 上，由秩–零度定理得 $\rank\left(\mathbf{A}\mathbf{B}\right) = \rank\left(\mathbf{B}\right) - \dim\left(\im\left(\mathbf{B}\right) \cap \ker\left(\mathbf{A}\right)\right) \geq \rank\left(\mathbf{B}\right) - \dim\left(\ker\left(\mathbf{A}\right)\right) = \rank\left(\mathbf{A}\right) + \rank\left(\mathbf{B}\right) - n$。上界实例：取 $\mathbf{A} = \mathbf{B} = \mathbf{I}_2$；下界实例：取 $\mathbf{A} = \diag\left(1, 0\right)$，$\mathbf{B} = \diag\left(0, 1\right)$，得 $\rank\left(\mathbf{A}\mathbf{B}\right) = 0 = 1 + 1 - 2$。
:::

::: exercise {#ex-ma-8 title="矩阵等价、相似与合同"}
设

$$
\mathbf{A} = \begin{bmatrix} 1 & 0 \\ 0 & -2 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 2 & 0 \\ 0 & -3 \end{bmatrix}, \qquad
    \mathbf{C} = \begin{bmatrix} -2 & 0 \\ 0 & 1 \end{bmatrix}.
$$ {numbered=false}

1. 判断 $\mathbf{A}, \mathbf{B}$ 是否等价；
2. 判断 $\mathbf{A}, \mathbf{B}$ 是否相似；
3. 判断 $\mathbf{A}, \mathbf{B}$ 是否合同，并构造相应的可逆矩阵；
4. 判断 $\mathbf{A}, \mathbf{C}$ 是否正交相似；
5. 总结等价、相似与合同三种变换分别保持哪些矩阵性质。
:::

::: solution {fold="closed"}
$\mathbf{A}, \mathbf{B}$ 秩均为 $2$ 故等价；惯性指数均为 $\left(1, 1, 0\right)$ 故合同（取 $\mathbf{P} = \diag\left(\sqrt{2}, \sqrt{3 / 2}\right)$ 使 $\mathbf{P}^{\mathsf{T}}\mathbf{A}\mathbf{P} = \mathbf{B}$）；特征值不同故不相似。$\mathbf{A}, \mathbf{C}$ 通过置换矩阵 $\mathbf{Q} = \left[\begin{smallmatrix} 0 & 1 \\ 1 & 0 \end{smallmatrix}\right]$ 正交相似。不变量总结：等价保持秩；相似保持特征值、迹、行列式与 Jordan 结构；合同保持对称矩阵的惯性指数与秩。
:::

### 特殊矩阵与子空间

::: exercise {#ex-ma-9 title="特殊矩阵分类"}
判断下列矩阵分别属于哪些特殊矩阵类别（考虑对称、Hermitian、正交、酉、正规、幂等、幂零与正定等性质）：

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 2 & 3 \end{bmatrix}, \quad
    \mathbf{B} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}, \quad
    \mathbf{C} = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \quad
    \mathbf{D} = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \quad
    \mathbf{E} = \begin{bmatrix} 1 & \mathrm{i} \\ -\mathrm{i} & 2 \end{bmatrix}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
$\mathbf{A}$：对称、Hermitian、正规（不定）；$\mathbf{B}$：反对称、正交、酉、正规；$\mathbf{C}$：对称、Hermitian、正规、幂等（半正定）；$\mathbf{D}$：幂零（非正规）；$\mathbf{E}$：Hermitian、正规、正定。
:::

::: exercise {#ex-ma-10 title="对称与反对称分解"}
设

$$
\mathbf{A} = \begin{bmatrix}
      1 & 2 & 3 \\
      4 & 5 & 6 \\
      7 & 8 & 9
    \end{bmatrix}.
$$ {numbered=false}

1. 将其分解为 $\mathbf{A} = \mathbf{S} + \mathbf{K}$，其中 $\mathbf{S}$ 为对称矩阵，$\mathbf{K}$ 为反对称矩阵；
2. 证明该分解唯一；
3. 证明任意实向量 $\mathbf{x}$ 满足 $\mathbf{x}^{\mathsf{T}}\mathbf{K}\mathbf{x} = 0$；
4. 证明 $\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x} = \mathbf{x}^{\mathsf{T}}\mathbf{S}\mathbf{x}$。
:::

::: solution {fold="closed"}
$\mathbf{S} = \frac{1}{2}\left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)$ 与 $\mathbf{K} = \frac{1}{2}\left(\mathbf{A} - \mathbf{A}^{\mathsf{T}}\right)$ 分别为

$$
\mathbf{S} = \begin{bmatrix} 1 & 3 & 5 \\ 3 & 5 & 7 \\ 5 & 7 & 9 \end{bmatrix}, \qquad
  \mathbf{K} = \begin{bmatrix} 0 & -1 & -2 \\ 1 & 0 & -1 \\ 2 & 1 & 0 \end{bmatrix}.
$$ {numbered=false}

由对称与反对称矩阵子空间交集为 $\left\{\mathbf{0}\right\}$ 知分解唯一；因 $\mathbf{x}^{\mathsf{T}}\mathbf{K}\mathbf{x}$ 为标量，取转置得 $\mathbf{x}^{\mathsf{T}}\mathbf{K}\mathbf{x} = \mathbf{x}^{\mathsf{T}}\mathbf{K}^{\mathsf{T}}\mathbf{x} = -\mathbf{x}^{\mathsf{T}}\mathbf{K}\mathbf{x}$，故恒为 $0$，立得 $\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x} = \mathbf{x}^{\mathsf{T}}\mathbf{S}\mathbf{x}$。
:::

::: exercise {#ex-ma-11 title="四个基本子空间"}
设

$$
\mathbf{A} = \begin{bmatrix}
      1 & 2 & 3 \\
      2 & 4 & 6 \\
      1 & 1 & 1
    \end{bmatrix}.
$$ {numbered=false}

  求：

1. 矩阵的秩；
2. 列空间 $\im\left(\mathbf{A}\right)$；
3. 行空间 $\im\left(\mathbf{A}^{\mathsf{T}}\right)$；
4. 零空间 $\ker\left(\mathbf{A}\right)$；
5. 左零空间 $\ker\left(\mathbf{A}^{\mathsf{T}}\right)$；
6. 验证四个基本子空间之间的正交关系。
:::

::: solution {fold="closed"}
$\rank\left(\mathbf{A}\right) = 2$。列空间基 $\left\{\left(1, 2, 1\right)^{\mathsf{T}}, \left(2, 4, 1\right)^{\mathsf{T}}\right\}$，行空间基 $\left\{\left(1, 2, 3\right)^{\mathsf{T}}, \left(1, 1, 1\right)^{\mathsf{T}}\right\}$，零空间基 $\left\{\left(1, -2, 1\right)^{\mathsf{T}}\right\}$，左零空间基 $\left\{\left(-2, 1, 0\right)^{\mathsf{T}}\right\}$；直接计算内积即验证 $\im\left(\mathbf{A}^{\mathsf{T}}\right) \perp \ker\left(\mathbf{A}\right)$ 且 $\im\left(\mathbf{A}\right) \perp \ker\left(\mathbf{A}^{\mathsf{T}}\right)$。
:::

::: exercise {#ex-ma-12 title="正交投影矩阵"}
设 $\mathbf{v} = \left(1, 2, 2\right)^{\mathsf{T}}$。

1. 求投影到 $\Span\left\{\mathbf{v}\right\}$ 的正交投影矩阵 $\mathbf{P}$；
2. 求向量 $\mathbf{x} = \left(3, 1, 2\right)^{\mathsf{T}}$ 的投影；
3. 求投影残差；
4. 验证 $\mathbf{P}^2 = \mathbf{P}$ 与 $\mathbf{P}^{\mathsf{T}} = \mathbf{P}$；
5. 求 $\mathbf{P}$ 的特征值与秩。
:::

::: solution {fold="closed"}
投影矩阵 $\mathbf{P} = \frac{1}{9}\left[\begin{smallmatrix} 1 & 2 & 2 \\ 2 & 4 & 4 \\ 2 & 4 & 4 \end{smallmatrix}\right]$；$\mathbf{P}\mathbf{x} = \left(1, 2, 2\right)^{\mathsf{T}}$，残差 $\mathbf{x} - \mathbf{P}\mathbf{x} = \left(2, -1, 0\right)^{\mathsf{T}}$；满足 $\mathbf{P}^2 = \mathbf{P}$ 与 $\mathbf{P}^{\mathsf{T}} = \mathbf{P}$；特征值为 $1, 0, 0$，秩为 $1$。
:::

::: exercise {#ex-ma-13 title="子空间投影"}
设

$$
\mathbf{A} = \begin{bmatrix}
      1 & 0 \\
      1 & 1 \\
      0 & 1
    \end{bmatrix}.
$$ {numbered=false}

  求投影到 $\im\left(\mathbf{A}\right)$ 的正交投影矩阵 $\mathbf{P} = \mathbf{A}\left(\mathbf{A}^{\mathsf{T}}\mathbf{A}\right)^{-1}\mathbf{A}^{\mathsf{T}}$，并进一步将 $\mathbf{b} = \left(1, 2, 3\right)^{\mathsf{T}}$ 分解为 $\mathbf{b} = \mathbf{b}_{\parallel} + \mathbf{b}_{\perp}$，其中 $\mathbf{b}_{\parallel} \in \im\left(\mathbf{A}\right)$，$\mathbf{b}_{\perp} \in \ker\left(\mathbf{A}^{\mathsf{T}}\right)$。
:::

::: solution {fold="closed"}
正交投影矩阵为

$$
\mathbf{P} = \frac{1}{3}\begin{bmatrix} 2 & 1 & -1 \\ 1 & 2 & 1 \\ -1 & 1 & 2 \end{bmatrix},
$$ {numbered=false}

分解结果为 $\mathbf{b}_{\parallel} = \mathbf{P}\mathbf{b} = \frac{1}{3}\left(1, 8, 7\right)^{\mathsf{T}}$，$\mathbf{b}_{\perp} = \mathbf{b} - \mathbf{b}_{\parallel} = \frac{1}{3}\left(2, -2, 2\right)^{\mathsf{T}}$，满足 $\mathbf{b}_{\parallel}^{\mathsf{T}}\mathbf{b}_{\perp} = 0$。
:::

::: exercise {#ex-ma-14 title="幂等矩阵理论"}
设实方阵 $\mathbf{P} \in \RR^{n \times n}$ 满足 $\mathbf{P}^2 = \mathbf{P}$。证明：

1. $\mathbf{P}$ 的特征值只能为 $0$ 或 $1$；
2. $\mathbf{P}$ 一定可以对角化；
3. $\rank\left(\mathbf{P}\right) = \tr\left(\mathbf{P}\right)$；
4. $\RR^n = \im\left(\mathbf{P}\right) \oplus \ker\left(\mathbf{P}\right)$；
5. 当且仅当 $\mathbf{P} = \mathbf{P}^{\mathsf{T}}$ 时，上述直和为正交直和。
:::

::: solution {fold="closed"}
由 $\mathbf{P}^2 - \mathbf{P} = \mathbf{0}$ 知最小多项式整除 $t\left(t - 1\right)$，无重根且根只可能是 $0$ 或 $1$，故必可对角化，且 $\rank\left(\mathbf{P}\right)$ 与 $\tr\left(\mathbf{P}\right)$ 均等于特征值 $1$ 的重数。对任意 $\mathbf{x} \in \RR^n$ 写为 $\mathbf{x} = \mathbf{P}\mathbf{x} + \left(\mathbf{I} - \mathbf{P}\right)\mathbf{x}$ 即得直和分解；两子空间正交当且仅当 $\left(\mathbf{P}\mathbf{x}\right)^{\mathsf{T}}\left(\mathbf{I} - \mathbf{P}\right)\mathbf{y} = 0$ 恒成立，即 $\mathbf{P}^{\mathsf{T}} = \mathbf{P}^{\mathsf{T}}\mathbf{P}$，等价于 $\mathbf{P}^{\mathsf{T}} = \mathbf{P}$。
:::

::: exercise {#ex-ma-15 title="正规矩阵理论"}
设 $\mathbf{A} \in \CC^{n \times n}$ 为正规矩阵（$\mathbf{A}^{\mathrm{H}}\mathbf{A} = \mathbf{A}\mathbf{A}^{\mathrm{H}}$）。证明对任意 $\mathbf{x} \in \CC^n$ 有 $\left\lVert \mathbf{A}\mathbf{x} \right\rVert_2 = \left\lVert \mathbf{A}^{\mathrm{H}}\mathbf{x} \right\rVert_2$，进而证明 $\ker\left(\mathbf{A}\right) = \ker\left(\mathbf{A}^{\mathrm{H}}\right)$；若 $\mathbf{A}\mathbf{v} = \lambda\mathbf{v}$，证明 $\mathbf{A}^{\mathrm{H}}\mathbf{v} = \overline{\lambda}\mathbf{v}$；最后说明正规矩阵的奇异值（适当排序后）为何等于其特征值的绝对值。
:::

::: solution {fold="closed"}
由 $\left\lVert \mathbf{A}\mathbf{x} \right\rVert_2^2 = \mathbf{x}^{\mathrm{H}}\mathbf{A}^{\mathrm{H}}\mathbf{A}\mathbf{x} = \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{A}^{\mathrm{H}}\mathbf{x} = \left\lVert \mathbf{A}^{\mathrm{H}}\mathbf{x} \right\rVert_2^2$ 立得第一式及 $\ker\left(\mathbf{A}\right) = \ker\left(\mathbf{A}^{\mathrm{H}}\right)$；注意到 $\mathbf{A} - \lambda\mathbf{I}$ 仍为正规矩阵，应用前式即得 $\mathbf{A}\mathbf{v} = \lambda\mathbf{v} \iff \mathbf{A}^{\mathrm{H}}\mathbf{v} = \overline{\lambda}\mathbf{v}$；由酉对角化 $\mathbf{A} = \mathbf{U}\boldsymbol{\Lambda}\mathbf{U}^{\mathrm{H}}$ 得 $\mathbf{A}^{\mathrm{H}}\mathbf{A} = \mathbf{U}\left\lvert \boldsymbol{\Lambda} \right\rvert^2\mathbf{U}^{\mathrm{H}}$，故奇异值恰为 $\left\lvert \lambda_i \right\rvert$。
:::

::: exercise {#ex-ma-16 title="同时对角化"}
设 $\mathbf{A}, \mathbf{B} \in \CC^{n \times n}$ 均为 Hermitian 矩阵。证明 $\mathbf{A}\mathbf{B} = \mathbf{B}\mathbf{A}$ 当且仅当存在酉矩阵 $\mathbf{U}$，使得 $\mathbf{U}^{\mathrm{H}}\mathbf{A}\mathbf{U}$ 与 $\mathbf{U}^{\mathrm{H}}\mathbf{B}\mathbf{U}$ 同时为对角矩阵。进一步讨论：若 $\mathbf{A}, \mathbf{B}$ 仅是可对角化矩阵而非 Hermitian 矩阵，交换性是否仍足以保证同时相似对角化？
:::

::: solution {fold="closed"}
充分性显然。必要性：由 $\mathbf{A}\mathbf{B} = \mathbf{B}\mathbf{A}$ 知 $\mathbf{B}$ 保持 $\mathbf{A}$ 的每个特征子空间不变；在 $\mathbf{A}$ 的各正交特征子空间内对限制后的 Hermitian 算子 $\mathbf{B}$ 分别作酉对角化，拼合即得公共酉矩阵 $\mathbf{U}$。若 $\mathbf{A}, \mathbf{B}$ 仅可对角化而非 Hermitian，交换性依然足以保证同时相似对角化（把酉正交基换为直和特征子空间的普通特征基即可）。
:::

### 特征值与谱理论

::: exercise {#ex-ma-17 title="特征值与特征向量"}
设

$$
\mathbf{A} = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}.
$$ {numbered=false}

1. 求特征多项式；
2. 求所有特征值；
3. 求对应的特征向量；
4. 判断能否对角化；
5. 求 $\mathbf{A}^{10}$。
:::

::: solution {fold="closed"}
特征多项式 $p\left(\lambda\right) = \lambda^2 - 7\lambda + 10$；特征值 $\lambda_1 = 5,\; \lambda_2 = 2$，对应特征向量可取 $\left(1, 1\right)^{\mathsf{T}}$ 与 $\left(1, -2\right)^{\mathsf{T}}$；两特征值互异故可对角化，得

$$
\mathbf{A}^{10} = \frac{1}{3}\begin{bmatrix} 2 \cdot 5^{10} + 2^{10} & 5^{10} - 2^{10} \\ 2 \cdot 5^{10} - 2^{11} & 5^{10} + 2^{11} \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-ma-18 title="对称矩阵谱分解"}
设

$$
\mathbf{A} = \begin{bmatrix}
      2 & 1 & 0 \\
      1 & 2 & 1 \\
      0 & 1 & 2
    \end{bmatrix}.
$$ {numbered=false}

  求：

1. 所有特征值；
2. 标准正交特征向量；
3. 正交谱分解 $\mathbf{A} = \mathbf{Q}\boldsymbol{\Lambda}\mathbf{Q}^{\mathsf{T}}$；
4. $\mathbf{A}^{-1}$；
5. $\mathbf{A}^{100}$ 的谱分解表达式。
:::

::: solution {fold="closed"}
特征值为 $2 + \sqrt{2},\; 2,\; 2 - \sqrt{2}$；标准正交特征向量为 $\mathbf{q}_1 = \frac{1}{2}\left(1, \sqrt{2}, 1\right)^{\mathsf{T}}$，$\mathbf{q}_2 = \frac{1}{\sqrt{2}}\left(1, 0, -1\right)^{\mathsf{T}}$，$\mathbf{q}_3 = \frac{1}{2}\left(1, -\sqrt{2}, 1\right)^{\mathsf{T}}$，构成 $\mathbf{Q} = \begin{bmatrix} \mathbf{q}_1 & \mathbf{q}_2 & \mathbf{q}_3 \end{bmatrix}$ 与 $\boldsymbol{\Lambda} = \diag\left(2 + \sqrt{2}, 2, 2 - \sqrt{2}\right)$；逆矩阵为 $\mathbf{A}^{-1} = \frac{1}{4}\left[\begin{smallmatrix} 3 & -2 & 1 \\ -2 & 4 & -2 \\ 1 & -2 & 3 \end{smallmatrix}\right]$；$\mathbf{A}^{100} = \mathbf{Q}\boldsymbol{\Lambda}^{100}\mathbf{Q}^{\mathsf{T}}$。
:::

::: exercise {#ex-ma-19 title="矩阵谱半径"}
设

$$
\mathbf{A} = \begin{bmatrix} 0.8 & 4 \\ 0 & 0.5 \end{bmatrix}.
$$ {numbered=false}

1. 求谱半径 $\rho\left(\mathbf{A}\right)$；
2. 求 $\mathbf{A}^k$ 的一般表达式；
3. 证明 $\mathbf{A}^k \to \mathbf{0}$；
4. 计算 $\left\lVert \mathbf{A} \right\rVert_\infty$；
5. 解释为什么即使矩阵范数大于 $1$，矩阵幂仍然可能收敛到零。
:::

::: solution {fold="closed"}
$\rho\left(\mathbf{A}\right) = 0.8$；$\mathbf{A}^k = \left[\begin{smallmatrix} 0.8^k & \frac{40}{3}\left(0.8^k - 0.5^k\right) \\ 0 & 0.5^k \end{smallmatrix}\right] \to \mathbf{0}$；$\left\lVert \mathbf{A} \right\rVert_\infty = 4.8 > 1$。算子范数反映单步最坏瞬态放大倍率，而长期渐近收敛性由谱半径 $\displaystyle \rho\left(\mathbf{A}\right) = \lim_{k \to \infty} \left\lVert \mathbf{A}^k \right\rVert^{1/k} < 1$ 决定。
:::

::: exercise {#ex-ma-20 title="Rayleigh 商"}
设

$$
\mathbf{A} = \begin{bmatrix} 5 & 2 \\ 2 & 2 \end{bmatrix}, \qquad
    R_{\mathbf{A}}\left(\mathbf{x}\right) \coloneqq \frac{\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x}}{\mathbf{x}^{\mathsf{T}}\mathbf{x}}.
$$ {numbered=false}

1. 求瑞利商的最大值与最小值；
2. 求取得极值时的单位向量；
3. 令 $\mathbf{x} = \left(\cos\theta, \sin\theta\right)^{\mathsf{T}}$，写出 $R_{\mathbf{A}}\left(\theta\right)$；
4. 利用拉格朗日乘子法重新推导结果。
:::

::: solution {fold="closed"}
瑞利商最大值为 $6$（单位向量 $\pm\frac{1}{\sqrt{5}}\left(2, 1\right)^{\mathsf{T}}$），最小值为 $1$（单位向量 $\pm\frac{1}{\sqrt{5}}\left(1, -2\right)^{\mathsf{T}}$）；$R_{\mathbf{A}}\left(\theta\right) = \frac{7}{2} + \frac{3}{2}\cos\left(2\theta\right) + 2\sin\left(2\theta\right)$；拉格朗日函数 $\mathcal{L}\left(\mathbf{x}, \lambda\right) = \mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x} - \lambda\left(\mathbf{x}^{\mathsf{T}}\mathbf{x} - 1\right)$ 的驻点方程恰为 $\mathbf{A}\mathbf{x} = \lambda\mathbf{x}$。
:::

::: exercise {#ex-ma-21 title="Gershgorin 圆盘定理"}
设

$$
\mathbf{A} = \begin{bmatrix}
      5 & 1 & 0 \\
      2 & 6 & 1 \\
      0 & 1 & 4
    \end{bmatrix}.
$$ {numbered=false}

1. 求三个 Gershgorin 圆盘的中心和半径；
2. 描述圆盘在复平面上的分布；
3. 不直接求特征值，判断 $\mathbf{A}$ 是否可逆；
4. 判断系统 $\dot{\mathbf{x}} = -\mathbf{A}\mathbf{x}$ 是否渐近稳定。
:::

::: solution {fold="closed"}
三个 Gershgorin 圆盘的中心依次为 $5, 6, 4$，半径依次为 $1, 3, 1$，均完全落于右半复平面 $\operatorname{Re}\left(z\right) \geq 3 > 0$ 内，不含原点故 $\mathbf{A}$ 可逆；从而 $-\mathbf{A}$ 的特征值实部均严格为负，系统 $\dot{\mathbf{x}} = -\mathbf{A}\mathbf{x}$ 渐近稳定。
:::

::: exercise {#ex-ma-22 title="Courant–Fischer 定理"}
设 $\mathbf{A}$ 为 $n$ 阶实对称矩阵，其特征值降序排列为 $\lambda_1 \geq \cdots \geq \lambda_n$。证明

$$
\lambda_k = \max_{\dim S = k} \min_{\substack{\mathbf{x} \in S \\ \left\lVert \mathbf{x} \right\rVert_2 = 1}} \mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x},
$$ {numbered=false}

  并进一步利用该定理证明：$\mathbf{A} \succeq \mathbf{B} \implies \lambda_k\left(\mathbf{A}\right) \geq \lambda_k\left(\mathbf{B}\right)$（$k = 1, \dots, n$）。
:::

::: solution {fold="closed"}
设 $\mathbf{A}\mathbf{q}_i = \lambda_i\mathbf{q}_i$。对任意 $k$ 维子空间 $S$，由维数公式知 $S \cap \Span\left\{\mathbf{q}_k, \dots, \mathbf{q}_n\right\} \neq \left\{\mathbf{0}\right\}$，取交集中单位向量即得极小值 $\leq \lambda_k$；取 $S = \Span\left\{\mathbf{q}_1, \dots, \mathbf{q}_k\right\}$ 即可达到 $\lambda_k$。当 $\mathbf{A} \succeq \mathbf{B}$ 时，对所有单位向量有 $\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x} \geq \mathbf{x}^{\mathsf{T}}\mathbf{B}\mathbf{x}$，逐点取极小极大即得 $\lambda_k\left(\mathbf{A}\right) \geq \lambda_k\left(\mathbf{B}\right)$。
:::

::: exercise {#ex-ma-23 title="广义特征值问题"}
设

$$
\mathbf{A} = \begin{bmatrix} 4 & 2 \\ 2 & 3 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix},
$$ {numbered=false}

  求解广义特征值问题 $\mathbf{A}\mathbf{x} = \lambda\mathbf{B}\mathbf{x}$：

1. 求广义特征值；
2. 求对应的广义特征向量；
3. 将特征向量按 $\mathbf{x}_i^{\mathsf{T}}\mathbf{B}\mathbf{x}_j = \delta_{ij}$ 归一化；
4. 利用 Cholesky 分解将其转化为标准对称特征值问题。
:::

::: solution {fold="closed"}
广义特征值为 $\lambda_1 = 4,\; \lambda_2 = 1$；按 $\mathbf{B}$-正交归一化的广义特征向量为 $\mathbf{x}_1 = \frac{1}{\sqrt{6}}\left(1, 2\right)^{\mathsf{T}}$ 与 $\mathbf{x}_2 = \frac{1}{\sqrt{3}}\left(1, -1\right)^{\mathsf{T}}$。令 $\mathbf{B} = \mathbf{L}\mathbf{L}^{\mathsf{T}}$（$\mathbf{L} = \diag\left(\sqrt{2}, 1\right)$）并作代换 $\mathbf{y} = \mathbf{L}^{\mathsf{T}}\mathbf{x}$，即转化为标准对称特征值问题 $\left(\mathbf{L}^{-1}\mathbf{A}\mathbf{L}^{-\mathsf{T}}\right)\mathbf{y} = \lambda\mathbf{y}$。
:::

::: exercise {#ex-ma-24 title="非正规矩阵的谱与瞬态增长"}
设

$$
\mathbf{A} = \begin{bmatrix} -1 & 100 \\ 0 & -2 \end{bmatrix}.
$$ {numbered=false}

1. 求特征值；
2. 求 $\mathrm{e}^{\mathbf{A}t}$；
3. 对初始状态 $\mathbf{x}_0 = \left(0, 1\right)^{\mathsf{T}}$，求 $\mathbf{x}\left(t\right) = \mathrm{e}^{\mathbf{A}t}\mathbf{x}_0$；
4. 求第一分量达到最大值的时间与最大值；
5. 分析为何所有特征值的实部均为负，系统仍可发生显著的瞬态增长；
6. 解释谱半径、谱范数和非正规性之间的区别。
:::

::: solution {fold="closed"}
特征值为 $-1, -2$；$\mathrm{e}^{\mathbf{A}t} = \left[\begin{smallmatrix} \mathrm{e}^{-t} & 100\left(\mathrm{e}^{-t} - \mathrm{e}^{-2t}\right) \\ 0 & \mathrm{e}^{-2t} \end{smallmatrix}\right]$；$\mathbf{x}\left(t\right) = \bigl(100\left(\mathrm{e}^{-t} - \mathrm{e}^{-2t}\right), \mathrm{e}^{-2t}\bigr)^{\mathsf{T}}$；$x_1\left(t\right)$ 在 $t = \ln 2$ 时达到最大值 $25$。因 $\mathbf{A}$ 高度非正规（特征向量夹角极小），各衰减模态初始相消后在有限时间内释放巨大瞬态放大；谱半径刻画长期渐近衰减，谱范数衡量即时最大拉伸，非正规性导致二者严重偏离。
:::

### Jordan 标准形与矩阵多项式

::: exercise {#ex-ma-25 title="代数重数与几何重数"}
设

$$
\mathbf{A} = \begin{bmatrix}
      2 & 1 & 0 \\
      0 & 2 & 0 \\
      0 & 0 & 3
    \end{bmatrix}.
$$ {numbered=false}

  求各特征值的代数重数与几何重数，并判断矩阵是否可对角化。
:::

::: solution {fold="closed"}
特征值 $2$ 的代数重数为 $2$、几何重数为 $1$；特征值 $3$ 的代数与几何重数均为 $1$；因存在 $m_g < m_a$，故不可对角化。
:::

::: exercise {#ex-ma-26 title="Jordan 标准形"}
设

$$
\mathbf{A} = \begin{bmatrix}
      3 & 2 & 0 \\
      0 & 3 & 1 \\
      0 & 0 & 3
    \end{bmatrix}.
$$ {numbered=false}

  求：

1. 特征多项式；
2. 最小多项式；
3. Jordan 标准形 $\mathbf{J}$；
4. 广义特征向量链；
5. 构造可逆矩阵 $\mathbf{P}$，使 $\mathbf{A} = \mathbf{P}\mathbf{J}\mathbf{P}^{-1}$。
:::

::: solution {fold="closed"}
特征多项式与最小多项式均为 $\left(t - 3\right)^3$；Jordan 标准形为单个三阶块 $\mathbf{J} = \left[\begin{smallmatrix} 3 & 1 & 0 \\ 0 & 3 & 1 \\ 0 & 0 & 3 \end{smallmatrix}\right]$；取广义特征向量链 $\mathbf{p}_3 = \left(0, 0, 1\right)^{\mathsf{T}}$、$\mathbf{p}_2 = \left(0, 1, 0\right)^{\mathsf{T}}$、$\mathbf{p}_1 = \left(2, 0, 0\right)^{\mathsf{T}}$，得 $\mathbf{P} = \diag\left(2, 1, 1\right)$ 满足 $\mathbf{A} = \mathbf{P}\mathbf{J}\mathbf{P}^{-1}$。
:::

::: exercise {#ex-ma-27 title="Jordan 块的矩阵幂"}
设

$$
\mathbf{J} = \begin{bmatrix}
      2 & 1 & 0 \\
      0 & 2 & 1 \\
      0 & 0 & 2
    \end{bmatrix}.
$$ {numbered=false}

1. 写成 $\mathbf{J} = 2\mathbf{I} + \mathbf{N}$；
2. 求 $\mathbf{N}^2$ 与 $\mathbf{N}^3$；
3. 推导 $\mathbf{J}^k$ 的一般公式；
4. 求 $\mathbf{J}^{10}$；
5. 求 $\mathbf{J}^{-1}$。
:::

::: solution {fold="closed"}
$\mathbf{N} = \left[\begin{smallmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{smallmatrix}\right]$，$\mathbf{N}^2 = \left[\begin{smallmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{smallmatrix}\right]$，$\mathbf{N}^3 = \mathbf{0}$；二项式展开得

$$
\mathbf{J}^k = \begin{bmatrix} 2^k & k 2^{k-1} & \binom{k}{2} 2^{k-2} \\ 0 & 2^k & k 2^{k-1} \\ 0 & 0 & 2^k \end{bmatrix}, \quad
  \mathbf{J}^{10} = \begin{bmatrix} 1024 & 5120 & 11520 \\ 0 & 1024 & 5120 \\ 0 & 0 & 1024 \end{bmatrix}, \quad
  \mathbf{J}^{-1} = \begin{bmatrix} \frac{1}{2} & -\frac{1}{4} & \frac{1}{8} \\ 0 & \frac{1}{2} & -\frac{1}{4} \\ 0 & 0 & \frac{1}{2} \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-ma-28 title="Cayley–Hamilton 定理"}
设

$$
\mathbf{A} = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}.
$$ {numbered=false}

1. 求特征多项式；
2. 验证 Cayley–Hamilton 定理；
3. 不直接求逆，利用该定理求 $\mathbf{A}^{-1}$；
4. 将 $\mathbf{A}^5$ 写成 $\alpha\mathbf{A} + \beta\mathbf{I}$；
5. 推导计算任意 $\mathbf{A}^k$ 的递推关系。
:::

::: solution {fold="closed"}
特征多项式 $p\left(\lambda\right) = \lambda^2 - 3\lambda + 1$；直接验证 $\mathbf{A}^2 - 3\mathbf{A} + \mathbf{I} = \mathbf{0}$；由 $\mathbf{A}\left(3\mathbf{I} - \mathbf{A}\right) = \mathbf{I}$ 得 $\mathbf{A}^{-1} = 3\mathbf{I} - \mathbf{A} = \left[\begin{smallmatrix} 1 & -1 \\ -1 & 2 \end{smallmatrix}\right]$；由递推 $\mathbf{A}^k = \alpha_k \mathbf{A} + \beta_k \mathbf{I}$（$\alpha_{k+1} = 3\alpha_k + \beta_k,\; \beta_{k+1} = -\alpha_k$）得 $\mathbf{A}^5 = 55\mathbf{A} - 21\mathbf{I}$。
:::

::: exercise {#ex-ma-29 title="最小多项式与 Jordan 结构"}
设六阶矩阵 $\mathbf{A}$ 的特征多项式为 $p_{\mathbf{A}}\left(t\right) = \left(t - 1\right)^4\left(t - 2\right)^2$，最小多项式为 $m_{\mathbf{A}}\left(t\right) = \left(t - 1\right)^2\left(t - 2\right)$。

1. 列举所有可能的 Jordan 标准形；
2. 列举特征值 $1$ 的所有可能几何重数；
3. 判断矩阵是否可逆；
4. 判断矩阵是否可以对角化。
:::

::: solution {fold="closed"}
特征值 $2$ 的 Jordan 块必为两个一阶块；特征值 $1$ 的 Jordan 块大小可能为 $\left(2, 2\right)$ 或 $\left(2, 1, 1\right)$，对应几何重数分别为 $2$ 或 $3$。因无零特征值故矩阵可逆；因最小多项式含重根 $\left(t - 1\right)^2$ 故不可对角化。
:::

::: exercise {#ex-ma-30 title="利用零空间维数恢复 Jordan 结构"}
设 $\mathbf{A} \in \CC^{6 \times 6}$ 只有一个特征值 $\lambda = 2$，且

$$
\dim\ker\left(\mathbf{A} - 2\mathbf{I}\right) = 3, \qquad
    \dim\ker\left(\left(\mathbf{A} - 2\mathbf{I}\right)^2\right) = 5, \qquad
    \dim\ker\left(\left(\mathbf{A} - 2\mathbf{I}\right)^3\right) = 6.
$$ {numbered=false}

  求：

1. Jordan 块数量；
2. 各个 Jordan 块的大小；
3. 最小多项式；
4. Jordan 标准形。
:::

::: solution {fold="closed"}
Jordan 块总数为 $\dim\ker\left(\mathbf{A} - 2\mathbf{I}\right) = 3$；由维数差分 $\left(3, 2, 1\right)$ 知大小至少为 $1, 2, 3$ 的块数依次为 $3, 2, 1$，故各块大小分别为 $3, 2, 1$；最小多项式为 $\left(t - 2\right)^3$；Jordan 标准形为 $\mathbf{J}_3\left(2\right) \oplus \mathbf{J}_2\left(2\right) \oplus \mathbf{J}_1\left(2\right)$。
:::

::: exercise {#ex-ma-31 title="矩阵多项式的谱映射"}
对任意多项式 $p\left(t\right)$ 与方阵 $\mathbf{A} \in \CC^{n \times n}$，证明谱映射定理 $\sigma\left(p\left(\mathbf{A}\right)\right) = p\left(\sigma\left(\mathbf{A}\right)\right)$：

1. 使用 Jordan 标准形证明；
2. 使用 Schur 分解证明；
3. 推导 $p\left(\mathbf{A}\right)$ 可逆的充要条件；
4. 证明若 $p\left(\mathbf{A}\right) = \mathbf{0}$，则 $\mathbf{A}$ 的所有特征值均为 $p\left(t\right)$ 的根。
:::

::: solution {fold="closed"}
无论采用 Jordan 分解 $\mathbf{A} = \mathbf{P}\mathbf{J}\mathbf{P}^{-1}$ 还是 Schur 分解 $\mathbf{A} = \mathbf{U}\mathbf{T}\mathbf{U}^{\mathrm{H}}$，由于上三角矩阵的多项式仍为上三角矩阵且对角元为 $p\left(\lambda_i\right)$，立得 $\sigma\left(p\left(\mathbf{A}\right)\right) = p\left(\sigma\left(\mathbf{A}\right)\right)$。由此知 $p\left(\mathbf{A}\right)$ 可逆当且仅当对所有 $\lambda \in \sigma\left(\mathbf{A}\right)$ 有 $p\left(\lambda\right) \neq 0$；若 $p\left(\mathbf{A}\right) = \mathbf{0}$，则 $p\left(\sigma\left(\mathbf{A}\right)\right) = \left\{0\right\}$，故所有特征值均为 $p\left(t\right)$ 的根。
:::

::: exercise {#ex-ma-32 title="有理标准形"}
设 $\mathbf{A}$ 为定义在有理数域 $\QQ$ 上的四阶矩阵，特征多项式与最小多项式分别为 $p_{\mathbf{A}}\left(t\right) = \left(t^2 + 1\right)^2$ 与 $m_{\mathbf{A}}\left(t\right) = t^2 + 1$。

1. 求其不变因子；
2. 构造对应的伴随矩阵（Companion Matrix）；
3. 写出有理标准形；
4. 讨论 $\mathbf{A}$ 在 $\QQ, \RR, \CC$ 上能否对角化；
5. 解释有理标准形与 Jordan 标准形的区别。
:::

::: solution {fold="closed"}
不变因子为 $t^2 + 1,\; t^2 + 1$；伴随矩阵为 $\mathbf{C}\left(t^2 + 1\right) = \left[\begin{smallmatrix} 0 & -1 \\ 1 & 0 \end{smallmatrix}\right]$；有理标准形为 $\mathbf{C}\left(t^2 + 1\right) \oplus \mathbf{C}\left(t^2 + 1\right)$。在 $\QQ$ 和 $\RR$ 上不可对角化（特征值 $\pm\mathrm{i}$ 不在域内），在 $\CC$ 上因最小多项式无重根故可对角化。有理标准形在任意基域上存在且唯一，无需特征值分裂；Jordan 标准形要求基域包含全部特征值。
:::

### 矩阵分解

::: exercise {#ex-ma-33 title="LU 分解"}
设

$$
\mathbf{A} = \begin{bmatrix}
      2 & 1 & 1 \\
      4 & 3 & 3 \\
      8 & 7 & 9
    \end{bmatrix}.
$$ {numbered=false}

1. 求 $\mathbf{A} = \mathbf{L}\mathbf{U}$，要求 $\mathbf{L}$ 主对角元素均为 $1$；
2. 利用 LU 分解求解 $\mathbf{A}\mathbf{x} = \left(4, 10, 24\right)^{\mathsf{T}}$；
3. 利用 LU 分解求 $\det\left(\mathbf{A}\right)$。
:::

::: solution {fold="closed"}
$\mathbf{L} = \left[\begin{smallmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 4 & 3 & 1 \end{smallmatrix}\right]$，$\mathbf{U} = \left[\begin{smallmatrix} 2 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 2 \end{smallmatrix}\right]$；$\det\left(\mathbf{A}\right) = 4$；方程解为 $\mathbf{x} = \left(1, 1, 1\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-ma-34 title="带主元的 LU 分解"}
设

$$
\mathbf{A} = \begin{bmatrix}
      0 & 2 & 1 \\
      1 & 1 & 0 \\
      2 & 3 & 4
    \end{bmatrix}.
$$ {numbered=false}

1. 解释为何普通无主元 LU 分解不能直接进行；
2. 使用部分主元选取法计算 $\mathbf{P}\mathbf{A} = \mathbf{L}\mathbf{U}$；
3. 求解 $\mathbf{A}\mathbf{x} = \left(1, 2, 3\right)^{\mathsf{T}}$；
4. 说明主元交换对数值稳定性的作用。
:::

::: solution {fold="closed"}
因 $a_{11} = 0$，无主元消元会除以零。部分选主元得

$$
\mathbf{P} = \begin{bmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}, \qquad
  \mathbf{L} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ \frac{1}{2} & -\frac{1}{4} & 1 \end{bmatrix}, \qquad
  \mathbf{U} = \begin{bmatrix} 2 & 3 & 4 \\ 0 & 2 & 1 \\ 0 & 0 & -\frac{7}{4} \end{bmatrix},
$$ {numbered=false}

解得 $\mathbf{x} = \left(\frac{9}{7}, \frac{5}{7}, -\frac{3}{7}\right)^{\mathsf{T}}$。选主元可保证消元乘子绝对值不超过 $1$，抑制舍入误差放大。
:::

::: exercise {#ex-ma-35 title="QR 分解"}
设

$$
\mathbf{A} = \begin{bmatrix}
      1 & 1 \\
      1 & 0 \\
      0 & 1
    \end{bmatrix}.
$$ {numbered=false}

1. 使用 Gram–Schmidt 方法求约化 QR 分解；
2. 验证 $\mathbf{Q}^{\mathsf{T}}\mathbf{Q} = \mathbf{I}$；
3. 利用 QR 分解求解 $\min_{\mathbf{x}} \left\lVert \mathbf{A}\mathbf{x} - \left(1, 2, 3\right)^{\mathsf{T}} \right\rVert_2^2$；
4. 求最小二乘残差，并验证残差与列空间正交。
:::

::: solution {fold="closed"}
约化 QR 分解为

$$
\mathbf{Q} = \begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{6}} \\ 0 & \frac{2}{\sqrt{6}} \end{bmatrix}, \qquad
  \mathbf{R} = \begin{bmatrix} \sqrt{2} & \frac{1}{\sqrt{2}} \\ 0 & \frac{\sqrt{6}}{2} \end{bmatrix},
$$ {numbered=false}

最小二乘解为 $\hat{\mathbf{x}} = \left(\frac{2}{3}, \frac{5}{3}\right)^{\mathsf{T}}$，残差为 $\mathbf{r} = \left(-\frac{4}{3}, \frac{4}{3}, \frac{4}{3}\right)^{\mathsf{T}}$，满足 $\mathbf{A}^{\mathsf{T}}\mathbf{r} = \mathbf{0}$。
:::

::: exercise {#ex-ma-36 title="Householder 反射"}
设 $\mathbf{x} = \left(3, 4\right)^{\mathsf{T}}$。构造 Householder 矩阵

$$
\mathbf{H} = \mathbf{I} - 2\frac{\mathbf{v}\mathbf{v}^{\mathsf{T}}}{\mathbf{v}^{\mathsf{T}}\mathbf{v}},
$$ {numbered=false}

  使得 $\mathbf{H}\mathbf{x} = \left(5, 0\right)^{\mathsf{T}}$。进一步证明 $\mathbf{H}^{\mathsf{T}} = \mathbf{H}$ 与 $\mathbf{H}^2 = \mathbf{I}$，并说明为何 Householder 变换适合用于 QR 分解。
:::

::: solution {fold="closed"}
取 $\mathbf{v} = \mathbf{x} - \left(5, 0\right)^{\mathsf{T}} = \left(-2, 4\right)^{\mathsf{T}}$，得 $\mathbf{H} = \left[\begin{smallmatrix} \frac{3}{5} & \frac{4}{5} \\ \frac{4}{5} & -\frac{3}{5} \end{smallmatrix}\right]$。直接展开即证 $\mathbf{H}^{\mathsf{T}} = \mathbf{H}$ 且 $\mathbf{H}^2 = \mathbf{I}$。Householder 变换具有严格正交保范性，能逐列一次性将主对角下方元素置零，数值稳定性优于经典 Gram–Schmidt。
:::

::: exercise {#ex-ma-37 title="Cholesky 分解"}
设

$$
\mathbf{A} = \begin{bmatrix}
      4 & 2 & 2 \\
      2 & 5 & 3 \\
      2 & 3 & 6
    \end{bmatrix}.
$$ {numbered=false}

1. 判断 $\mathbf{A}$ 是否正定；
2. 求下三角矩阵 $\mathbf{L}$ 使 $\mathbf{A} = \mathbf{L}\mathbf{L}^{\mathsf{T}}$；
3. 求 $\det\left(\mathbf{A}\right)$；
4. 利用 Cholesky 分解求解 $\mathbf{A}\mathbf{x} = \left(1, 2, 3\right)^{\mathsf{T}}$。
:::

::: solution {fold="closed"}
顺序主子式依次为 $4, 16, 64$ 均严格为正，故 $\mathbf{A} \succ \mathbf{0}$；Cholesky 因子为 $\mathbf{L} = \left[\begin{smallmatrix} 2 & 0 & 0 \\ 1 & 2 & 0 \\ 1 & 1 & 2 \end{smallmatrix}\right]$；$\det\left(\mathbf{A}\right) = 64$；线性方程解为 $\mathbf{x} = \left(-\frac{3}{64}, \frac{5}{32}, \frac{7}{16}\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-ma-38 title="LDLT 分解与惯性指数"}
设

$$
\mathbf{A} = \begin{bmatrix}
      2 & 1 & 0 \\
      1 & -1 & 1 \\
      0 & 1 & 3
    \end{bmatrix}.
$$ {numbered=false}

1. 求 $\mathbf{A} = \mathbf{L}\mathbf{D}\mathbf{L}^{\mathsf{T}}$（$\mathbf{L}$ 为单位下三角矩阵）；
2. 根据 $\mathbf{D}$ 的对角元素确定矩阵的惯性指数；
3. 判断矩阵的正定性；
4. 解释为何不定矩阵一般不能进行实数 Cholesky 分解。
:::

::: solution {fold="closed"}
$\mathbf{L} = \left[\begin{smallmatrix} 1 & 0 & 0 \\ \frac{1}{2} & 1 & 0 \\ 0 & -\frac{2}{3} & 1 \end{smallmatrix}\right]$，$\mathbf{D} = \diag\left(2, -\frac{3}{2}, \frac{11}{3}\right)$；由 Sylvester 惯性定律知惯性指数为 $\left(2, 1, 0\right)$，矩阵不定；因实矩阵 $\mathbf{L}\mathbf{L}^{\mathsf{T}}$ 必半正定，故不定矩阵不存在实 Cholesky 分解。
:::

::: exercise {#ex-ma-39 title="Schur 分解"}
设

$$
\mathbf{A} = \begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix}.
$$ {numbered=false}

1. 求复特征值；
2. 构造复数域上的酉 Schur 分解；
3. 写出一种实 Schur 形式；
4. 解释实 Schur 形式为何允许出现 $2 \times 2$ 对角块；
5. 证明任意正规矩阵的复 Schur 形式必为对角矩阵。
:::

::: solution {fold="closed"}
复特征值为 $1 \pm 2\mathrm{i}$；取 $\mathbf{U} = \frac{1}{\sqrt{2}}\left[\begin{smallmatrix} 1 & 1 \\ -\mathrm{i} & \mathrm{i} \end{smallmatrix}\right]$ 得复酉 Schur 分解 $\mathbf{U}^{\mathrm{H}}\mathbf{A}\mathbf{U} = \diag\left(1 + 2\mathrm{i}, 1 - 2\mathrm{i}\right)$；$\mathbf{A}$ 本身即为实 Schur 形式，其中 $2 \times 2$ 块用以在实数域内封装共轭复特征值对。一般地，若正规矩阵的复 Schur 形式 $\mathbf{T}$ 上三角，比较 $\mathbf{T}^{\mathrm{H}}\mathbf{T} = \mathbf{T}\mathbf{T}^{\mathrm{H}}$ 主对角元逐行递推即证非对角元全为零。
:::

::: exercise {#ex-ma-40 title="极分解"}
设

$$
\mathbf{A} = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}.
$$ {numbered=false}

  求：

1. $\mathbf{A}^{\mathsf{T}}\mathbf{A}$；
2. $\mathbf{H} = \left(\mathbf{A}^{\mathsf{T}}\mathbf{A}\right)^{1/2}$；
3. $\mathbf{U} = \mathbf{A}\mathbf{H}^{-1}$；
4. 验证 $\mathbf{U}^{\mathsf{T}}\mathbf{U} = \mathbf{I}$；
5. 验证 $\mathbf{A} = \mathbf{U}\mathbf{H}$；
6. 从几何角度解释剪切变换如何分解为正定伸缩与旋转。
:::

::: solution {fold="closed"}
$\mathbf{A}^{\mathsf{T}}\mathbf{A} = \left[\begin{smallmatrix} 1 & 1 \\ 1 & 2 \end{smallmatrix}\right]$，极分解因子为

$$
\mathbf{H} = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}, \qquad
  \mathbf{U} = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 & 1 \\ -1 & 2 \end{bmatrix},
$$ {numbered=false}

易验 $\mathbf{U}^{\mathsf{T}}\mathbf{U} = \mathbf{I}_2$ 且 $\mathbf{U}\mathbf{H} = \mathbf{A}$。几何上，水平剪切等价于先沿两个正交主轴分别按 $\left(\sqrt{5} \pm 1\right) / 2$ 拉伸与压缩，再顺时针旋转 $\arctan\left(1 / 2\right)$。
:::

### 奇异值分解、伪逆与低秩近似

::: exercise {#ex-ma-41 title="奇异值分解计算"}
设

$$
\mathbf{A} = \begin{bmatrix} 3 & 0 \\ 4 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 求 $\mathbf{A}^{\mathsf{T}}\mathbf{A}$ 与 $\mathbf{A}\mathbf{A}^{\mathsf{T}}$；
2. 求全部奇异值；
3. 求左右奇异向量；
4. 写出完整 SVD；
5. 求矩阵的秩。
:::

::: solution {fold="closed"}
$\mathbf{A}^{\mathsf{T}}\mathbf{A} = \diag\left(25, 0\right)$，$\mathbf{A}\mathbf{A}^{\mathsf{T}} = \left[\begin{smallmatrix} 9 & 12 \\ 12 & 16 \end{smallmatrix}\right]$；奇异值为 $5, 0$；完整 SVD 为 $\mathbf{U} = \frac{1}{5}\left[\begin{smallmatrix} 3 & -4 \\ 4 & 3 \end{smallmatrix}\right]$、$\boldsymbol{\Sigma} = \diag\left(5, 0\right)$、$\mathbf{V} = \mathbf{I}_2$；$\rank\left(\mathbf{A}\right) = 1$。
:::

::: exercise {#ex-ma-42 title="矩形矩阵 SVD"}
设

$$
\mathbf{A} = \begin{bmatrix}
      1 & 1 \\
      1 & -1 \\
      0 & 0
    \end{bmatrix}.
$$ {numbered=false}

  求其：

1. 完整 SVD；
2. 薄奇异值分解（Thin SVD）；
3. 列空间与零空间；
4. 谱范数、Frobenius 范数与核范数。
:::

::: solution {fold="closed"}
两非零奇异值均为 $\sqrt{2}$；完整 SVD 取 $\mathbf{U} = \left[\begin{smallmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} & 0 \\ \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} & 0 \\ 0 & 0 & 1 \end{smallmatrix}\right]$、$\boldsymbol{\Sigma} = \left[\begin{smallmatrix} \sqrt{2} & 0 \\ 0 & \sqrt{2} \\ 0 & 0 \end{smallmatrix}\right]$、$\mathbf{V} = \mathbf{I}_2$，薄 SVD 取 $\mathbf{U}$ 前两列与 $\boldsymbol{\Sigma}_r = \sqrt{2}\mathbf{I}_2$；列空间为 $xy$ 平面，零空间为 $\left\{\mathbf{0}\right\}$；$\left\lVert \mathbf{A} \right\rVert_2 = \sqrt{2}$，$\left\lVert \mathbf{A} \right\rVert_{\mathrm{F}} = 2$，$\left\lVert \mathbf{A} \right\rVert_* = 2\sqrt{2}$。
:::

::: exercise {#ex-ma-43 title="Moore–Penrose 伪逆"}
设

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}.
$$ {numbered=false}

1. 判断矩阵的秩；
2. 利用 SVD 求 $\mathbf{A}^+$；
3. 验证四个 Penrose 条件；
4. 求 $\mathbf{A}\mathbf{A}^+$ 与 $\mathbf{A}^+\mathbf{A}$；
5. 解释这两个矩阵的几何意义。
:::

::: solution {fold="closed"}
$\rank\left(\mathbf{A}\right) = 1$；伪逆 $\mathbf{A}^+ = \frac{1}{25}\left[\begin{smallmatrix} 1 & 2 \\ 2 & 4 \end{smallmatrix}\right]$，直接验证四条 Penrose 条件成立；$\mathbf{A}\mathbf{A}^+ = \mathbf{A}^+\mathbf{A} = \frac{1}{5}\left[\begin{smallmatrix} 1 & 2 \\ 2 & 4 \end{smallmatrix}\right]$，分别表示到列空间 $\im\left(\mathbf{A}\right)$ 与行空间 $\im\left(\mathbf{A}^{\mathsf{T}}\right)$ 的正交投影矩阵。
:::

::: exercise {#ex-ma-44 title="欠定方程组的最小范数解"}
设

$$
\mathbf{A} = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}, \qquad
    \mathbf{b} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}.
$$ {numbered=false}

1. 求 $\mathbf{A}\mathbf{x} = \mathbf{b}$ 的全部解；
2. 求其中欧氏范数最小的解；
3. 使用伪逆公式重新求解；
4. 证明最小范数解与零空间正交。
:::

::: solution {fold="closed"}
通解为 $\mathbf{x} = \left(1 - t,\; t,\; 2 - t\right)^{\mathsf{T}}$（$t \in \RR$）；极小化 $\left\lVert \mathbf{x} \right\rVert_2^2$ 或计算 $\mathbf{A}^+\mathbf{b} = \mathbf{A}^{\mathsf{T}}\left(\mathbf{A}\mathbf{A}^{\mathsf{T}}\right)^{-1}\mathbf{b}$ 均得最小范数解 $\mathbf{x}^* = \left(0, 1, 1\right)^{\mathsf{T}}$。因 $\mathbf{x}^* \in \im\left(\mathbf{A}^{\mathsf{T}}\right) = \ker\left(\mathbf{A}\right)^{\perp}$，故与零空间正交。
:::

::: exercise {#ex-ma-45 title="截断 SVD 与误差分析"}
设某矩阵的全部非零奇异值为 $\left(20, 12, 8, 4, 2, 1, 0.5, 0.1\right)$。

1. 求矩阵的秩；
2. 求谱范数、Frobenius 范数与核范数；
3. 求秩 $3$ 最佳近似的谱范数误差；
4. 求秩 $3$ 最佳近似的 Frobenius 误差；
5. 若要求保留至少 $95\%$ 的 Frobenius 能量，最少需保留多少个奇异值？并说明奇异值占比与奇异值平方占比的区别。
:::

::: solution {fold="closed"}
$\rank = 8$；$\left\lVert \mathbf{A} \right\rVert_2 = 20$，$\left\lVert \mathbf{A} \right\rVert_{\mathrm{F}} = \sqrt{629.26} \approx 25.085$，$\left\lVert \mathbf{A} \right\rVert_* = 47.6$；秩 $3$ 近似的谱范数误差为 $4$，Frobenius 误差为 $\sqrt{21.26} \approx 4.611$；前 $3$ 个奇异值平方和为 $608$，占比 $608 / 629.26 \approx 96.62\% \geq 95\%$，故最少保留 $3$ 个。奇异值占比对应核范数比例，奇异值平方占比对应 Frobenius 能量（方差）比例，后者对头部大奇异值权重更高。
:::

::: exercise {#ex-ma-46 title="Eckart–Young–Mirsky 定理"}
设 $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$，证明截断奇异值分解 $\displaystyle \mathbf{A}_k = \sum_{i=1}^{k} \sigma_i \mathbf{u}_i \mathbf{v}_i^{\mathsf{T}}$ 满足

$$
\min_{\rank\left(\mathbf{B}\right) \leq k} \left\lVert \mathbf{A} - \mathbf{B} \right\rVert_2 = \sigma_{k+1}, \qquad
    \min_{\rank\left(\mathbf{B}\right) \leq k} \left\lVert \mathbf{A} - \mathbf{B} \right\rVert_{\mathrm{F}} = \sqrt{\sum_{i > k} \sigma_i^2},
$$ {numbered=false}

  并讨论最佳低秩近似在何种条件下不唯一。
:::

::: solution {fold="closed"}
谱范数版本：利用 $\dim\left(\ker\left(\mathbf{B}\right) \cap \Span\left\{\mathbf{v}_1, \dots, \mathbf{v}_{k+1}\right\}\right) \geq 1$ 取交集中单位向量即证 $\left\lVert \mathbf{A} - \mathbf{B} \right\rVert_2 \geq \sigma_{k+1}$；Frobenius 版本结合 Weyl 奇异值不等式 $\sigma_{i+k}\left(\mathbf{A}\right) \leq \sigma_i\left(\mathbf{A} - \mathbf{B}\right)$ 平方求和即证。当 $\sigma_k = \sigma_{k+1} > 0$ 时，第 $k$ 与第 $k + 1$ 奇异子空间可任意旋转混合，最佳秩 $k$ 近似不唯一。
:::

::: exercise {#ex-ma-47 title="正交 Procrustes 问题"}
设 $\mathbf{A}, \mathbf{B} \in \RR^{m \times n}$，考虑优化问题 $\min_{\mathbf{Q}^{\mathsf{T}}\mathbf{Q} = \mathbf{I}} \left\lVert \mathbf{A}\mathbf{Q} - \mathbf{B} \right\rVert_{\mathrm{F}}^2$。

1. 利用迹技巧展开目标函数；
2. 将其转化为迹最大化问题；
3. 对 $\mathbf{A}^{\mathsf{T}}\mathbf{B}$ 进行 SVD，推导最优 $\mathbf{Q}$；
4. 若进一步要求 $\det\left(\mathbf{Q}\right) = 1$，应如何修改解？
5. 解释其在三维点云配准中的应用。
:::

::: solution {fold="closed"}
展开 $\left\lVert \mathbf{A}\mathbf{Q} - \mathbf{B} \right\rVert_{\mathrm{F}}^2 = \left\lVert \mathbf{A} \right\rVert_{\mathrm{F}}^2 + \left\lVert \mathbf{B} \right\rVert_{\mathrm{F}}^2 - 2\tr\left(\mathbf{Q}^{\mathsf{T}}\mathbf{A}^{\mathsf{T}}\mathbf{B}\right)$，等价于最大化 $\tr\left(\mathbf{Q}^{\mathsf{T}}\mathbf{A}^{\mathsf{T}}\mathbf{B}\right)$。对 $\mathbf{A}^{\mathsf{T}}\mathbf{B} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$ 作 SVD，由正交矩阵对角元不超过 $1$ 得最优解 $\mathbf{Q}^* = \mathbf{U}\mathbf{V}^{\mathsf{T}}$；若附加 $\det\left(\mathbf{Q}\right) = 1$（Kabsch 算法），则取 $\mathbf{Q}^* = \mathbf{U}\diag\left(1, \dots, 1, \det\left(\mathbf{U}\mathbf{V}^{\mathsf{T}}\right)\right)\mathbf{V}^{\mathsf{T}}$，用于三维刚体点云对齐而不发生镜像翻转。
:::

::: exercise {#ex-ma-48 title="SVD 与图像压缩实验"}
使用 Python 读取一张 $m \times n$ 灰度图像矩阵 $\mathbf{A}$，分别取 $k = 5, 10, 20, 50, 100$（超出矩阵维数的 $k$ 忽略）构造截断 SVD 近似：

1. 展示不同秩的重建图像；
2. 绘制奇异值衰减曲线；
3. 计算不同 $k$ 下的相对误差；
4. 计算低秩表示的存储量 $k\left(m + n + 1\right)$；
5. 比较存储量、压缩率与重建质量。
:::

::: solution {fold="closed"}
数值实验要点：自然图像奇异值通常呈指数或幂律快速衰减，相对 Frobenius 误差为 $\displaystyle \bigl(\sum_{i > k} \sigma_i^2 / \sum_i \sigma_i^2\bigr)^{1/2}$；当 $k\left(m + n + 1\right) \ll mn$ 时可实现高压缩率并保留主体视觉结构，过大的 $k$ 会导致存储量反超原矩阵。
:::

### 矩阵范数与条件数

::: exercise {#ex-ma-49 title="计算矩阵范数"}
设

$$
\mathbf{A} = \begin{bmatrix} 1 & -2 \\ 3 & 4 \end{bmatrix},
$$ {numbered=false}

  计算 $\left\lVert \mathbf{A} \right\rVert_1$、$\left\lVert \mathbf{A} \right\rVert_\infty$、$\left\lVert \mathbf{A} \right\rVert_{\mathrm{F}}$、$\left\lVert \mathbf{A} \right\rVert_2$ 与核范数 $\left\lVert \mathbf{A} \right\rVert_*$。
:::

::: solution {fold="closed"}
$\left\lVert \mathbf{A} \right\rVert_1 = 6$，$\left\lVert \mathbf{A} \right\rVert_\infty = 7$，$\left\lVert \mathbf{A} \right\rVert_{\mathrm{F}} = \sqrt{30}$；由 $\mathbf{A}^{\mathsf{T}}\mathbf{A} = \left[\begin{smallmatrix} 10 & 10 \\ 10 & 20 \end{smallmatrix}\right]$ 的特征值 $15 \pm 5\sqrt{5}$ 得奇异值 $\left(5 \pm \sqrt{5}\right) / \sqrt{2}$，故 $\left\lVert \mathbf{A} \right\rVert_2 = \left(5 + \sqrt{5}\right) / \sqrt{2} \approx 5.117$，核范数 $\left\lVert \mathbf{A} \right\rVert_* = 5\sqrt{2} \approx 7.071$。
:::

::: exercise {#ex-ma-50 title="诱导范数的性质"}
从算子诱导范数定义 $\left\lVert \mathbf{A} \right\rVert = \sup_{\mathbf{x} \neq \mathbf{0}} \left\lVert \mathbf{A}\mathbf{x} \right\rVert / \left\lVert \mathbf{x} \right\rVert$ 出发，证明：

$$
\left\lVert \mathbf{A}\mathbf{x} \right\rVert \leq \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{x} \right\rVert, \qquad
    \left\lVert \mathbf{A}\mathbf{B} \right\rVert \leq \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{B} \right\rVert, \qquad
    \rho\left(\mathbf{A}\right) \leq \left\lVert \mathbf{A} \right\rVert.
$$ {numbered=false}
:::

::: solution {fold="closed"}
相容性直接由上确界定义立得；次乘性由 $\left\lVert \mathbf{A}\mathbf{B}\mathbf{x} \right\rVert \leq \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{B}\mathbf{x} \right\rVert \leq \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{B} \right\rVert\left\lVert \mathbf{x} \right\rVert$ 取上确界即证；取对应模最大特征值 $\lambda$ 的特征向量 $\mathbf{v} \neq \mathbf{0}$，得 $\left\lvert \lambda \right\rvert\left\lVert \mathbf{v} \right\rVert = \left\lVert \mathbf{A}\mathbf{v} \right\rVert \leq \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{v} \right\rVert$，故 $\rho\left(\mathbf{A}\right) \leq \left\lVert \mathbf{A} \right\rVert$。
:::

::: exercise {#ex-ma-51 title="Frobenius 范数"}
证明 $\displaystyle \left\lVert \mathbf{A} \right\rVert_{\mathrm{F}}^2 = \tr\left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right) = \sum_i \sigma_i^2$，进一步证明

$$
\left\lVert \mathbf{A} \right\rVert_2 \leq \left\lVert \mathbf{A} \right\rVert_{\mathrm{F}} \leq \sqrt{\rank\left(\mathbf{A}\right)}\,\left\lVert \mathbf{A} \right\rVert_2,
$$ {numbered=false}

  并讨论两个不等式分别在何种条件下取等号。
:::

::: solution {fold="closed"}
按元素展开即得 $\displaystyle \left\lVert \mathbf{A} \right\rVert_{\mathrm{F}}^2 = \sum_{i, j} \left\lvert a_{ij} \right\rvert^2 = \tr\left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right) = \sum_{i=1}^{r} \sigma_i^2$（$r = \rank\left(\mathbf{A}\right)$）；由此立得 $\displaystyle \sigma_1^2 \leq \sum_{i=1}^{r} \sigma_i^2 \leq r\sigma_1^2$，开方即证。左等号成立当且仅当 $\rank\left(\mathbf{A}\right) \leq 1$；右等号成立当且仅当所有非零奇异值相等。
:::

::: exercise {#ex-ma-52 title="条件数计算"}
设 $\mathbf{A}_\varepsilon = \diag\left(1, \varepsilon\right)$（$0 < \varepsilon \leq 1$）。

1. 求 $\left\lVert \mathbf{A}_\varepsilon \right\rVert_2$；
2. 求 $\left\lVert \mathbf{A}_\varepsilon^{-1} \right\rVert_2$；
3. 求 $\kappa_2\left(\mathbf{A}_\varepsilon\right)$；
4. 分别计算 $\varepsilon = 0.1, 10^{-3}, 10^{-6}$ 时的条件数；
5. 解释其几何意义。
:::

::: solution {fold="closed"}
$\left\lVert \mathbf{A}_\varepsilon \right\rVert_2 = 1$，$\left\lVert \mathbf{A}_\varepsilon^{-1} \right\rVert_2 = 1 / \varepsilon$，$\kappa_2\left(\mathbf{A}_\varepsilon\right) = 1 / \varepsilon$；当 $\varepsilon = 0.1, 10^{-3}, 10^{-6}$ 时条件数分别为 $10, 10^3, 10^6$。几何上条件数是单位圆经变换所得椭圆的长半轴与短半轴之比。
:::

::: exercise {#ex-ma-53 title="病态线性系统"}
设

$$
\mathbf{A} = \begin{bmatrix} 1 & 1 \\ 1 & 1.0001 \end{bmatrix}, \qquad
    \mathbf{b} = \begin{bmatrix} 2 \\ 2.0001 \end{bmatrix}.
$$ {numbered=false}

1. 求精确解；
2. 将右端项改为 $\widetilde{\mathbf{b}} = \left(2, 2.0002\right)^{\mathsf{T}}$，求新解；
3. 计算输入相对误差；
4. 计算输出相对误差；
5. 估计矩阵条件数，并解释误差放大现象。
:::

::: solution {fold="closed"}
原精确解 $\mathbf{x} = \left(1, 1\right)^{\mathsf{T}}$，扰动后解 $\widetilde{\mathbf{x}} = \left(0, 2\right)^{\mathsf{T}}$；输入相对误差约 $3.54 \times 10^{-5}$，输出相对误差为 $1$（放大近 $2.83 \times 10^4$ 倍）；$\kappa_2\left(\mathbf{A}\right) \approx 4.0002 \times 10^4$，两行近乎平行致使极小右端扰动剧烈放大。
:::

::: exercise {#ex-ma-54 title="谱半径不等于谱范数"}
设

$$
\mathbf{A}_M = \begin{bmatrix} 0 & M \\ 0 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 求 $\rho\left(\mathbf{A}_M\right)$；
2. 求 $\left\lVert \mathbf{A}_M \right\rVert_2$；
3. 求 $\mathbf{A}_M^2$；
4. 说明谱范数可以任意大而谱半径仍为零；
5. 解释该例对非正规矩阵分析的意义。
:::

::: solution {fold="closed"}
$\rho\left(\mathbf{A}_M\right) = 0$，$\left\lVert \mathbf{A}_M \right\rVert_2 = \left\lvert M \right\rvert$，$\mathbf{A}_M^2 = \mathbf{0}$。令 $\left\lvert M \right\rvert \to \infty$ 可使谱范数任意大而谱半径恒为零，说明非正规矩阵的特征值无法刻画其短期能量放大能力。
:::

::: exercise {#ex-ma-55 title="Schatten 范数与对偶范数"}
设矩阵的非零奇异值为 $\left(4, 3, 1\right)$。

1. 求 Schatten 范数 $\left\lVert \mathbf{A} \right\rVert_{S_1}$、$\left\lVert \mathbf{A} \right\rVert_{S_2}$、$\left\lVert \mathbf{A} \right\rVert_{S_3}$ 与 $\left\lVert \mathbf{A} \right\rVert_{S_\infty}$；
2. 证明 Schatten 范数具有酉不变性；
3. 使用 von Neumann 迹不等式证明核范数与谱范数互为对偶范数；
4. 构造使对偶公式达到等号的矩阵。
:::

::: solution {fold="closed"}
$\left\lVert \mathbf{A} \right\rVert_{S_1} = 8$，$\left\lVert \mathbf{A} \right\rVert_{S_2} = \sqrt{26}$，$\left\lVert \mathbf{A} \right\rVert_{S_3} = \sqrt[3]{92}$，$\left\lVert \mathbf{A} \right\rVert_{S_\infty} = 4$。因左右乘酉矩阵不改变奇异值，Schatten 范数酉不变。由 von Neumann 迹不等式得 $\displaystyle \left\lvert \tr\left(\mathbf{A}^{\mathrm{H}}\mathbf{B}\right) \right\rvert \leq \sum_i \sigma_i\left(\mathbf{A}\right)\sigma_i\left(\mathbf{B}\right) \leq \left\lVert \mathbf{A} \right\rVert_*\left\lVert \mathbf{B} \right\rVert_2$；若 $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathrm{H}}$，取 $\mathbf{B} = \mathbf{U}\mathbf{V}^{\mathrm{H}}$（$\left\lVert \mathbf{B} \right\rVert_2 = 1$）即可达到核范数上界，反之对最大奇异向量取秩一矩阵 $\mathbf{B} = \mathbf{u}_1\mathbf{v}_1^{\mathrm{H}}$（$\left\lVert \mathbf{B} \right\rVert_* = 1$）即可达到谱范数上界。
:::

::: exercise {#ex-ma-56 title="距离奇异矩阵集合的距离"}
设 $\mathbf{A} \in \RR^{n \times n}$ 可逆，证明：

$$
\min_{\det\left(\mathbf{A} + \mathbf{E}\right) = 0} \left\lVert \mathbf{E} \right\rVert_2 = \sigma_{\min}\left(\mathbf{A}\right), \qquad
    \frac{\min_{\det\left(\mathbf{A} + \mathbf{E}\right) = 0} \left\lVert \mathbf{E} \right\rVert_2}{\left\lVert \mathbf{A} \right\rVert_2} = \frac{1}{\kappa_2\left(\mathbf{A}\right)},
$$ {numbered=false}

  并解释条件数为何可以理解为矩阵距离奇异状态的相对距离的倒数。
:::

::: solution {fold="closed"}
若 $\det\left(\mathbf{A} + \mathbf{E}\right) = 0$，存在单位向量 $\mathbf{x}$ 使 $\left(\mathbf{A} + \mathbf{E}\right)\mathbf{x} = \mathbf{0}$，故 $\left\lVert \mathbf{E} \right\rVert_2 \geq \left\lVert \mathbf{E}\mathbf{x} \right\rVert_2 = \left\lVert \mathbf{A}\mathbf{x} \right\rVert_2 \geq \sigma_{\min}\left(\mathbf{A}\right)$；取秩一扰动 $\mathbf{E} = -\sigma_{\min}\left(\mathbf{A}\right)\mathbf{u}_n\mathbf{v}_n^{\mathsf{T}}$ 恰使等号成立。两端同除以 $\left\lVert \mathbf{A} \right\rVert_2 = \sigma_{\max}\left(\mathbf{A}\right)$ 即得 $1 / \kappa_2\left(\mathbf{A}\right)$，说明条件数越大，矩阵相对而言越接近奇异边界。
:::

### 正定矩阵、二次型与 Schur 补

::: exercise {#ex-ma-57 title="二次型分类"}
分别利用特征值判据与顺序主子式判据，判断下列矩阵属于正定、半正定、负定、半负定还是不定矩阵：

$$
\mathbf{A} = \begin{bmatrix} 3 & 1 \\ 1 & 2 \end{bmatrix}, \quad
    \mathbf{B} = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}, \quad
    \mathbf{C} = \begin{bmatrix} -2 & 1 \\ 1 & -3 \end{bmatrix}, \quad
    \mathbf{D} = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}, \quad
    \mathbf{E} = \begin{bmatrix} 0 & 0 \\ 0 & -2 \end{bmatrix}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
$\mathbf{A}$ 正定；$\mathbf{B}$ 半正定（秩 $1$）；$\mathbf{C}$ 负定；$\mathbf{D}$ 不定；$\mathbf{E}$ 半负定。
:::

::: exercise {#ex-ma-58 title="含参数矩阵的正定性"}
设

$$
\mathbf{A}\left(t\right) = \begin{bmatrix} 2 & t \\ t & 3 \end{bmatrix}.
$$ {numbered=false}

1. 求 $\mathbf{A}\left(t\right) \succ \mathbf{0}$ 的条件；
2. 求 $\mathbf{A}\left(t\right) \succeq \mathbf{0}$ 的条件；
3. 求矩阵不定的条件；
4. 求矩阵奇异时对应的零空间。
:::

::: solution {fold="closed"}
$\mathbf{A}\left(t\right) \succ \mathbf{0} \iff \left\lvert t \right\rvert < \sqrt{6}$；$\mathbf{A}\left(t\right) \succeq \mathbf{0} \iff \left\lvert t \right\rvert \leq \sqrt{6}$；不定 $\iff \left\lvert t \right\rvert > \sqrt{6}$；当 $t = \pm\sqrt{6}$ 时矩阵奇异，零空间为 $\Span\left\{\left(\mp\sqrt{6}, 2\right)^{\mathsf{T}}\right\}$。
:::

::: exercise {#ex-ma-59 title="三阶参数矩阵"}
设

$$
\mathbf{A}\left(t\right) = \begin{bmatrix}
      1 & t & t \\
      t & 1 & t \\
      t & t & 1
    \end{bmatrix}.
$$ {numbered=false}

1. 求全部特征值；
2. 求正定参数范围；
3. 求半正定参数范围；
4. 求不同参数下的秩；
5. 解释为何相关系数不能任意指定，即使每个元素均位于 $\left[-1, 1\right]$ 内。
:::

::: solution {fold="closed"}
特征值为 $1 + 2t,\; 1 - t,\; 1 - t$；正定范围为 $-\frac{1}{2} < t < 1$，半正定范围为 $-\frac{1}{2} \leq t \leq 1$；秩在 $t = 1$ 时为 $1$，$t = -\frac{1}{2}$ 时为 $2$，其余情形为 $3$。合法相关矩阵必须半正定，如三变量不可能两两同时具有 $-0.8$ 的负相关性。
:::

::: exercise {#ex-ma-60 title="Gram 矩阵理论"}
证明任意复矩阵 $\mathbf{X}$ 满足 $\mathbf{X}^{\mathrm{H}}\mathbf{X} \succeq \mathbf{0}$，并进一步证明：

$$
\ker\left(\mathbf{X}^{\mathrm{H}}\mathbf{X}\right) = \ker\left(\mathbf{X}\right), \qquad
    \rank\left(\mathbf{X}^{\mathrm{H}}\mathbf{X}\right) = \rank\left(\mathbf{X}\right).
$$ {numbered=false}

  最后证明任意 Hermitian 半正定矩阵均可表示为某个矩阵的 Gram 矩阵。
:::

::: solution {fold="closed"}
$\mathbf{z}^{\mathrm{H}}\mathbf{X}^{\mathrm{H}}\mathbf{X}\mathbf{z} = \left\lVert \mathbf{X}\mathbf{z} \right\rVert_2^2 \geq 0$，且等号成立当且仅当 $\mathbf{X}\mathbf{z} = \mathbf{0}$，立得 $\ker\left(\mathbf{X}^{\mathrm{H}}\mathbf{X}\right) = \ker\left(\mathbf{X}\right)$ 及秩相等。反之，对任意 $\mathbf{M} \succeq \mathbf{0}$，由谱分解 $\mathbf{M} = \mathbf{U}\boldsymbol{\Lambda}\mathbf{U}^{\mathrm{H}}$ 令 $\mathbf{X} = \boldsymbol{\Lambda}^{1/2}\mathbf{U}^{\mathrm{H}}$ 即得 $\mathbf{M} = \mathbf{X}^{\mathrm{H}}\mathbf{X}$。
:::

::: exercise {#ex-ma-61 title="Loewner 偏序"}
设 $\mathbf{A}, \mathbf{B}$ 为 Hermitian 矩阵且满足 $\mathbf{A} \succeq \mathbf{B} \succ \mathbf{0}$。证明对任意维数相容矩阵 $\mathbf{C}$ 有 $\mathbf{C}^{\mathrm{H}}\mathbf{A}\mathbf{C} \succeq \mathbf{C}^{\mathrm{H}}\mathbf{B}\mathbf{C}$，并证明 $\mathbf{A}^{-1} \preceq \mathbf{B}^{-1}$。最后构造两个不能按 Loewner 偏序比较大小的正定矩阵。
:::

::: solution {fold="closed"}
对任意 $\mathbf{x}$，$\mathbf{x}^{\mathrm{H}}\mathbf{C}^{\mathrm{H}}\left(\mathbf{A} - \mathbf{B}\right)\mathbf{C}\mathbf{x} = \left(\mathbf{C}\mathbf{x}\right)^{\mathrm{H}}\left(\mathbf{A} - \mathbf{B}\right)\left(\mathbf{C}\mathbf{x}\right) \geq 0$；取 $\mathbf{C} = \mathbf{B}^{-1/2}$ 得 $\mathbf{B}^{-1/2}\mathbf{A}\mathbf{B}^{-1/2} \succeq \mathbf{I}$，其特征值均 $\geq 1$，故逆矩阵 $\mathbf{B}^{1/2}\mathbf{A}^{-1}\mathbf{B}^{1/2} \preceq \mathbf{I}$，再施以 $\mathbf{B}^{-1/2}$ 合同变换即证 $\mathbf{A}^{-1} \preceq \mathbf{B}^{-1}$。不可比较例：$\diag\left(2, 1\right)$ 与 $\diag\left(1, 2\right)$。
:::

::: exercise {#ex-ma-62 title="Schur 补计算"}
设

$$
\mathbf{M}\left(t\right) = \begin{bmatrix}
      4 & 2 & 1 \\
      2 & 3 & 2 \\
      1 & 2 & t
    \end{bmatrix}
    = \begin{bmatrix} \mathbf{A} & \mathbf{b} \\ \mathbf{b}^{\mathsf{T}} & t \end{bmatrix},
$$ {numbered=false}

  其中 $\mathbf{A}$ 为左上 $2 \times 2$ 子块。

1. 求 Schur 补；
2. 求 $\mathbf{M}\left(t\right) \succ \mathbf{0}$ 的参数范围；
3. 求 $\mathbf{M}\left(t\right) \succeq \mathbf{0}$ 的参数范围；
4. 求 $\det\left(\mathbf{M}\left(t\right)\right)$；
5. 使用 Schur 补推导 $\mathbf{M}\left(t\right)^{-1}$ 的分块表达式。
:::

::: solution {fold="closed"}
Schur 补为 $s\left(t\right) = t - \mathbf{b}^{\mathsf{T}}\mathbf{A}^{-1}\mathbf{b} = t - \frac{11}{8}$；$\mathbf{M}\left(t\right) \succ \mathbf{0} \iff t > \frac{11}{8}$，$\mathbf{M}\left(t\right) \succeq \mathbf{0} \iff t \geq \frac{11}{8}$；$\det\left(\mathbf{M}\left(t\right)\right) = 8t - 11$；可逆时分块逆为

$$
\mathbf{M}\left(t\right)^{-1} = \begin{bmatrix} \mathbf{A}^{-1} + s^{-1}\mathbf{A}^{-1}\mathbf{b}\mathbf{b}^{\mathsf{T}}\mathbf{A}^{-1} & -s^{-1}\mathbf{A}^{-1}\mathbf{b} \\ -s^{-1}\mathbf{b}^{\mathsf{T}}\mathbf{A}^{-1} & s^{-1} \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-ma-63 title="Schur 补定理证明"}
设 Hermitian 分块矩阵

$$
\mathbf{M} = \begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{B}^{\mathrm{H}} & \mathbf{D} \end{bmatrix}, \qquad \mathbf{A} \succ \mathbf{0}.
$$ {numbered=false}

  通过分块合同变换或配方法证明 $\mathbf{M} \succeq \mathbf{0} \iff \mathbf{D} - \mathbf{B}^{\mathrm{H}}\mathbf{A}^{-1}\mathbf{B} \succeq \mathbf{0}$，并进一步证明惯性指数可加性：

$$
\operatorname{In}\left(\mathbf{M}\right) = \operatorname{In}\left(\mathbf{A}\right) + \operatorname{In}\left(\mathbf{D} - \mathbf{B}^{\mathrm{H}}\mathbf{A}^{-1}\mathbf{B}\right),
$$ {numbered=false}

  其中右侧加法按正、负、零特征值个数分别相加。
:::

::: solution {fold="closed"}
构造可逆分块下三角矩阵 $\mathbf{L} = \left[\begin{smallmatrix} \mathbf{I} & \mathbf{0} \\ -\mathbf{B}^{\mathrm{H}}\mathbf{A}^{-1} & \mathbf{I} \end{smallmatrix}\right]$，合同变换得 $\mathbf{L}\mathbf{M}\mathbf{L}^{\mathrm{H}} = \diag\left(\mathbf{A}, \mathbf{D} - \mathbf{B}^{\mathrm{H}}\mathbf{A}^{-1}\mathbf{B}\right)$，由 Sylvester 惯性定律立得半正定充要条件与惯性指数可加性。
:::

::: exercise {#ex-ma-64 title="最近半正定矩阵问题"}
设

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix},
$$ {numbered=false}

  考虑优化问题 $\min_{\mathbf{X} \succeq \mathbf{0}} \left\lVert \mathbf{X} - \mathbf{A} \right\rVert_{\mathrm{F}}^2$。

1. 求 $\mathbf{A}$ 的谱分解；
2. 将负特征值截断为 $0$，构造候选解；
3. 证明该候选解是唯一全局最优解；
4. 将结论推广到任意实对称矩阵；
5. 若额外要求 $X_{ii} = 1$，分析为何不能仅靠截断负特征值完成求解。
:::

::: solution {fold="closed"}
$\mathbf{A}$ 的特征值为 $3, -1$，谱分解为 $3\mathbf{q}_1\mathbf{q}_1^{\mathsf{T}} - \mathbf{q}_2\mathbf{q}_2^{\mathsf{T}}$；截断负特征值得到唯一全局最优解 $\mathbf{X}^* = \frac{3}{2}\left[\begin{smallmatrix} 1 & 1 \\ 1 & 1 \end{smallmatrix}\right]$。证明利用 Frobenius 范数的正交不变性将目标化为 $\left\lVert \mathbf{Y} - \boldsymbol{\Lambda} \right\rVert_{\mathrm{F}}^2$（$\mathbf{Y} = \mathbf{Q}^{\mathsf{T}}\mathbf{X}\mathbf{Q} \succeq \mathbf{0}$），逐项界定非对角元与对角元立证。若附加 $X_{ii} = 1$，截断通常会破坏单位对角约束，需借助 SDP 或 Dykstra 交替投影求解。
:::

### 矩阵不等式与主序理论

::: exercise {#ex-ma-65 title="矩阵 Cauchy–Schwarz 不等式"}
证明对同尺寸复矩阵 $\mathbf{A}, \mathbf{B}$ 有 $\left\lvert \tr\left(\mathbf{A}^{\mathrm{H}}\mathbf{B}\right) \right\rvert \leq \left\lVert \mathbf{A} \right\rVert_{\mathrm{F}}\left\lVert \mathbf{B} \right\rVert_{\mathrm{F}}$，并讨论等号成立的充要条件。进一步证明：对任意 $\mathbf{M} \succeq \mathbf{0}$ 与向量 $\mathbf{x}, \mathbf{y}$，有 $\left\lvert \mathbf{x}^{\mathrm{H}}\mathbf{M}\mathbf{y} \right\rvert^2 \leq \left(\mathbf{x}^{\mathrm{H}}\mathbf{M}\mathbf{x}\right)\left(\mathbf{y}^{\mathrm{H}}\mathbf{M}\mathbf{y}\right)$。
:::

::: solution {fold="closed"}
在矩阵空间上引入 Frobenius 内积 $\left\langle \mathbf{A}, \mathbf{B} \right\rangle_{\mathrm{F}} = \tr\left(\mathbf{A}^{\mathrm{H}}\mathbf{B}\right)$，由内积空间的 Cauchy–Schwarz 不等式立证第一式，等号成立当且仅当 $\mathbf{A}, \mathbf{B}$ 线性相关。对 $\mathbf{M} \succeq \mathbf{0}$，将 $\mathbf{x}^{\mathrm{H}}\mathbf{M}\mathbf{y} = \left\langle \mathbf{M}^{1/2}\mathbf{x}, \mathbf{M}^{1/2}\mathbf{y} \right\rangle$ 代入标准 Cauchy–Schwarz 即证第二式。
:::

::: exercise {#ex-ma-66 title="Weyl 特征值不等式"}
设

$$
\mathbf{A} = \begin{bmatrix} 5 & 0 \\ 0 & 2 \end{bmatrix}, \qquad
    \mathbf{E} = \begin{bmatrix} 0 & 0.3 \\ 0.3 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 求 $\mathbf{A} + \mathbf{E}$ 的特征值；
2. 求 $\left\lVert \mathbf{E} \right\rVert_2$；
3. 利用 Weyl 不等式估计扰动后的特征值范围；
4. 比较实际变化与理论上界。
:::

::: solution {fold="closed"}
$\mathbf{A} + \mathbf{E}$ 的精确特征值为 $\left(7 \pm \sqrt{9.36}\right) / 2 \approx 5.0297,\; 1.9703$；$\left\lVert \mathbf{E} \right\rVert_2 = 0.3$；Weyl 不等式给出区间 $\left[4.7, 5.3\right]$ 与 $\left[1.7, 2.3\right]$。因非对角扰动仅产生二阶谱移 $\approx 0.3^2 / 3 = 0.03$，实际变化远小于一阶 Weyl 上界。
:::

::: exercise {#ex-ma-67 title="特征值交错定理"}
设

$$
\mathbf{A} = \begin{bmatrix}
      2 & 1 & 0 \\
      1 & 2 & 1 \\
      0 & 1 & 2
    \end{bmatrix}.
$$ {numbered=false}

  分别删除第一行第一列、第二行第二列，得到两个主子矩阵。

1. 求原矩阵与两个主子矩阵的全部特征值；
2. 验证特征值交错定理；
3. 使用 Courant–Fischer 定理证明一般的特征值交错定理。
:::

::: solution {fold="closed"}
原矩阵特征值为 $2 + \sqrt{2}, 2, 2 - \sqrt{2}$；删第 $1$ 行列得子矩阵特征值 $3, 1$；删第 $2$ 行列得子矩阵特征值 $2, 2$；两组均满足交错关系 $2 - \sqrt{2} \leq \mu_2 \leq 2 \leq \mu_1 \leq 2 + \sqrt{2}$。一般证明在 Courant–Fischer 公式中将测试子空间限制于坐标超平面 $\left\{x_j = 0\right\}$ 即可得出。
:::

::: exercise {#ex-ma-68 title="Hadamard 不等式"}
设

$$
\mathbf{A} = \begin{bmatrix}
      2 & 1 & 1 \\
      1 & 3 & 0 \\
      1 & 0 & 4
    \end{bmatrix}.
$$ {numbered=false}

1. 验证 $\mathbf{A} \succ \mathbf{0}$；
2. 计算 $\det\left(\mathbf{A}\right)$；
3. 计算对角元素乘积；
4. 验证 Hadamard 不等式；
5. 利用 Gram–Schmidt 正交化证明 Hadamard 不等式；
6. 讨论等号成立条件。
:::

::: solution {fold="closed"}
顺序主子式为 $2, 5, 17$ 全为正故 $\mathbf{A} \succ \mathbf{0}$；$\det\left(\mathbf{A}\right) = 17 \leq 2 \times 3 \times 4 = 24$。一般证明对 $\mathbf{A} = \mathbf{L}\mathbf{L}^{\mathsf{T}}$（或列向量作 Gram–Schmidt 正交化）知 $\displaystyle \det\left(\mathbf{A}\right) = \prod_i \left\lVert \tilde{\mathbf{a}}_i \right\rVert_2^2 \leq \prod_i \left\lVert \mathbf{a}_i \right\rVert_2^2 = \prod_i a_{ii}$，等号成立当且仅当 $\mathbf{A}$ 为对角矩阵（或某列为零）。
:::

::: exercise {#ex-ma-69 title="主序关系"}
判断下列向量之间是否存在主序（Majorization）关系：

$$
\mathbf{x} = \left(3, 3, 3, 3\right)^{\mathsf{T}}, \quad
    \mathbf{y} = \left(6, 3, 2, 1\right)^{\mathsf{T}}, \quad
    \mathbf{z} = \left(5, 5, 1, 1\right)^{\mathsf{T}}, \quad
    \mathbf{w} = \left(8, 2, 1, 1\right)^{\mathsf{T}}.
$$ {numbered=false}

1. 判断 $\mathbf{x} \prec \mathbf{y}$；
2. 判断 $\mathbf{y} \prec \mathbf{z}$ 或 $\mathbf{z} \prec \mathbf{y}$；
3. 判断 $\mathbf{y} \prec \mathbf{w}$；
4. 利用 Karamata 不等式比较存在主序关系的向量的平方和；
5. 解释主序关系与信息熵之间的联系。
:::

::: solution {fold="closed"}
降序部分和依次为 $\mathbf{x}: \left(3, 6, 9, 12\right)$，$\mathbf{y}: \left(6, 9, 11, 12\right)$，$\mathbf{z}: \left(5, 10, 11, 12\right)$，$\mathbf{w}: \left(8, 10, 11, 12\right)$。故 $\mathbf{x} \prec \mathbf{y}$ 且 $\mathbf{y} \prec \mathbf{w}$，但 $\mathbf{y}$ 与 $\mathbf{z}$ 不可比较。由凸函数 $t \mapsto t^2$ 的 Karamata 不等式得 $\left\lVert \mathbf{x} \right\rVert_2^2 = 36 \leq \left\lVert \mathbf{y} \right\rVert_2^2 = 50 \leq \left\lVert \mathbf{w} \right\rVert_2^2 = 70$。由于香农熵是 Schur 凹函数，分布越均匀（被主序控制），信息熵越大。
:::

::: exercise {#ex-ma-70 title="von Neumann 迹不等式"}
设

$$
\mathbf{A} = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 0 & 2 \\ 2 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 求两者的奇异值；
2. 验证 $\displaystyle \left\lvert \tr\left(\mathbf{A}^{\mathsf{T}}\mathbf{B}\right) \right\rvert \leq \sum_i \sigma_i\left(\mathbf{A}\right)\sigma_i\left(\mathbf{B}\right)$；
3. 求 $\max_{\mathbf{Q}^{\mathsf{T}}\mathbf{Q} = \mathbf{I}} \tr\left(\mathbf{A}\mathbf{Q}\mathbf{B}\right)$；
4. 解释奇异向量对齐与迹最大化的关系。
:::

::: solution {fold="closed"}
奇异值分别为 $\left(3, 1\right)$ 与 $\left(2, 2\right)$；$\left\lvert \tr\left(\mathbf{A}^{\mathsf{T}}\mathbf{B}\right) \right\rvert = 0 \leq 3 \times 2 + 1 \times 2 = 8$；$\max_{\mathbf{Q}^{\mathsf{T}}\mathbf{Q} = \mathbf{I}} \tr\left(\mathbf{A}\mathbf{Q}\mathbf{B}\right) = 8$（取 $\mathbf{Q} = \left[\begin{smallmatrix} 0 & 1 \\ 1 & 0 \end{smallmatrix}\right]$）。当正交矩阵将两者对应奇异向量同序对齐时，迹达到 von Neumann 上界。
:::

::: exercise {#ex-ma-71 title="算子单调性反例"}
设

$$
\mathbf{A} = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}.
$$ {numbered=false}

1. 证明 $\mathbf{A} \succeq \mathbf{B} \succ \mathbf{0}$；
2. 计算 $\mathbf{A}^2 - \mathbf{B}^2$；
3. 判断 $\mathbf{A}^2 - \mathbf{B}^2$ 是否半正定；
4. 解释为何标量函数 $f\left(x\right) = x^2$ 在正数域上单调递增，却不是算子单调函数。
:::

::: solution {fold="closed"}
$\mathbf{A} - \mathbf{B} = \diag\left(1, 0\right) \succeq \mathbf{0}$ 且 $\mathbf{B}$ 顺序主子式为 $1, 1 > 0$，故 $\mathbf{A} \succeq \mathbf{B} \succ \mathbf{0}$；计算得 $\mathbf{A}^2 - \mathbf{B}^2 = \left[\begin{smallmatrix} 3 & 1 \\ 1 & 0 \end{smallmatrix}\right]$，行列式为 $-1 < 0$ 故不定。根源在于 $\mathbf{A}, \mathbf{B}$ 不可交换，矩阵平方会引入交叉非交换项。
:::

::: exercise {#ex-ma-72 title="矩阵凹性与 Golden–Thompson 不等式"}
1. 证明 $f\left(\mathbf{A}\right) = -\log\det\left(\mathbf{A}\right)$ 在正定矩阵锥上是凸函数；
2. 利用 Loewner–Heinz 不等式说明平方根函数的算子单调性；
3. 对

$$
\mathbf{A} = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix},
$$ {numbered=false}

  直接计算并验证 $\tr\left(\mathrm{e}^{\mathbf{A} + \mathbf{B}}\right) \leq \tr\left(\mathrm{e}^{\mathbf{A}}\mathrm{e}^{\mathbf{B}}\right)$；(4) 探讨 Golden–Thompson 不等式与 Lie–Trotter 乘积公式之间的关系。
:::

::: solution {fold="closed"}
沿任意对称方向 $\mathbf{H}$ 求二阶导得 $D^2\left(-\log\det\mathbf{A}\right)\left[\mathbf{H}, \mathbf{H}\right] = \tr\left(\mathbf{A}^{-1}\mathbf{H}\mathbf{A}^{-1}\mathbf{H}\right) = \left\lVert \mathbf{A}^{-1/2}\mathbf{H}\mathbf{A}^{-1/2} \right\rVert_{\mathrm{F}}^2 \geq 0$，故凸；Loewner–Heinz 定理指出 $t \mapsto t^r$ 在 $0 \leq r \leq 1$ 时算子单调，取 $r = 1 / 2$ 即得平方根算子单调。第 (3) 问计算得 $\tr\left(\mathrm{e}^{\mathbf{A} + \mathbf{B}}\right) = 2\cosh\sqrt{2} \approx 4.3564 \leq 2\cosh^2 1 \approx 4.7622 = \tr\left(\mathrm{e}^{\mathbf{A}}\mathrm{e}^{\mathbf{B}}\right)$。利用 Lie–Trotter 公式 $\displaystyle \mathrm{e}^{\mathbf{A} + \mathbf{B}} = \lim_{m \to \infty} \left(\mathrm{e}^{\mathbf{A}/m}\mathrm{e}^{\mathbf{B}/m}\right)^m$ 结合迹不等式即可证明 Golden–Thompson 不等式。
:::

### 矩阵函数

::: exercise {#ex-ma-73 title="矩阵指数基础"}
设 $\mathbf{A} = \diag\left(2, -1\right)$。求 $\mathrm{e}^{\mathbf{A}}$、$\mathrm{e}^{\mathbf{A}t}$、$\sin\mathbf{A}$、$\cos\mathbf{A}$ 与 $\mathbf{A}^{-1}$，并验证 $\det\left(\mathrm{e}^{\mathbf{A}}\right) = \mathrm{e}^{\tr\left(\mathbf{A}\right)}$。
:::

::: solution {fold="closed"}
对角矩阵逐对角元作用：$\mathrm{e}^{\mathbf{A}} = \diag\left(\mathrm{e}^2, \mathrm{e}^{-1}\right)$，$\mathrm{e}^{\mathbf{A}t} = \diag\left(\mathrm{e}^{2t}, \mathrm{e}^{-t}\right)$，$\sin\mathbf{A} = \diag\left(\sin 2, -\sin 1\right)$，$\cos\mathbf{A} = \diag\left(\cos 2, \cos 1\right)$，$\mathbf{A}^{-1} = \diag\left(\frac{1}{2}, -1\right)$；且 $\det\left(\mathrm{e}^{\mathbf{A}}\right) = \mathrm{e}^2 \cdot \mathrm{e}^{-1} = \mathrm{e}^1 = \mathrm{e}^{\tr\left(\mathbf{A}\right)}$。
:::

::: exercise {#ex-ma-74 title="幂零矩阵的指数"}
设

$$
\mathbf{N} = \begin{bmatrix}
      0 & 2 & 0 \\
      0 & 0 & 3 \\
      0 & 0 & 0
    \end{bmatrix}.
$$ {numbered=false}

1. 求 $\mathbf{N}^2$ 与 $\mathbf{N}^3$；
2. 计算 $\mathrm{e}^{\mathbf{N}}$；
3. 计算 $\mathrm{e}^{t\mathbf{N}}$；
4. 计算 $\mathrm{e}^{-\mathbf{N}}$；
5. 验证 $\mathrm{e}^{\mathbf{N}}\mathrm{e}^{-\mathbf{N}} = \mathbf{I}$。
:::

::: solution {fold="closed"}
$\mathbf{N}^2 = \left[\begin{smallmatrix} 0 & 0 & 6 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{smallmatrix}\right]$，$\mathbf{N}^3 = \mathbf{0}$；由此得

$$
\mathrm{e}^{t\mathbf{N}} = \begin{bmatrix} 1 & 2t & 3t^2 \\ 0 & 1 & 3t \\ 0 & 0 & 1 \end{bmatrix}, \qquad
  \mathrm{e}^{\mathbf{N}} = \begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{bmatrix}, \qquad
  \mathrm{e}^{-\mathbf{N}} = \begin{bmatrix} 1 & -2 & 3 \\ 0 & 1 & -3 \\ 0 & 0 & 1 \end{bmatrix},
$$ {numbered=false}

直接相乘验证 $\mathrm{e}^{\mathbf{N}}\mathrm{e}^{-\mathbf{N}} = \mathbf{I}_3$。
:::

::: exercise {#ex-ma-75 title="Jordan 块矩阵指数"}
设

$$
\mathbf{A} = \begin{bmatrix}
      -2 & 1 & 0 \\
      0 & -2 & 1 \\
      0 & 0 & -2
    \end{bmatrix}.
$$ {numbered=false}

1. 求 $\mathrm{e}^{\mathbf{A}t}$；
2. 求解初值问题 $\dot{\mathbf{x}} = \mathbf{A}\mathbf{x}$，$\mathbf{x}\left(0\right) = \left(0, 0, 1\right)^{\mathsf{T}}$；
3. 分析解的长期行为；
4. 解释 Jordan 块为何会产生多项式与指数函数的乘积。
:::

::: solution {fold="closed"}
矩阵指数为 $\mathrm{e}^{\mathbf{A}t} = \mathrm{e}^{-2t}\left[\begin{smallmatrix} 1 & t & t^2 / 2 \\ 0 & 1 & t \\ 0 & 0 & 1 \end{smallmatrix}\right]$；初值解为 $\mathbf{x}\left(t\right) = \mathrm{e}^{-2t}\left(t^2 / 2,\; t,\; 1\right)^{\mathsf{T}}$；当 $t \to \infty$ 时指数衰减压过多项式增长，故 $\mathbf{x}\left(t\right) \to \mathbf{0}$。幂零部分 $\mathbf{N}$ 的有限阶 Taylor 截断与标量部分 $\mathrm{e}^{\lambda t}\mathbf{I}$ 可交换相乘，产生 $t^k \mathrm{e}^{\lambda t}$ 项。
:::

::: exercise {#ex-ma-76 title="旋转矩阵与矩阵指数"}
设

$$
\mathbf{A} = \begin{bmatrix} 0 & -\omega \\ \omega & 0 \end{bmatrix}.
$$ {numbered=false}

1. 计算 $\mathbf{A}^2, \mathbf{A}^3, \mathbf{A}^4$；
2. 从 Taylor 级数推导 $\mathrm{e}^{\mathbf{A}t}$；
3. 证明 $\mathrm{e}^{\mathbf{A}t}$ 为正交矩阵；
4. 证明其行列式为 $1$；
5. 求解 $\omega = 2$、初始状态 $\mathbf{x}_0 = \left(1, 0\right)^{\mathsf{T}}$ 时的动力系统轨迹。
:::

::: solution {fold="closed"}
$\mathbf{A}^2 = -\omega^2\mathbf{I}$，$\mathbf{A}^3 = -\omega^2\mathbf{A}$，$\mathbf{A}^4 = \omega^4\mathbf{I}$；按奇偶项整理级数得 $\mathrm{e}^{\mathbf{A}t} = \left[\begin{smallmatrix} \cos\left(\omega t\right) & -\sin\left(\omega t\right) \\ \sin\left(\omega t\right) & \cos\left(\omega t\right) \end{smallmatrix}\right]$，显然正交且行列式为 $1$；当 $\omega = 2$、$\mathbf{x}_0 = \left(1, 0\right)^{\mathsf{T}}$ 时轨迹为 $\mathbf{x}\left(t\right) = \left(\cos\left(2t\right), \sin\left(2t\right)\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-ma-77 title="矩阵平方根与对数"}
设

$$
\mathbf{A} = \begin{bmatrix} 5 & 4 \\ 4 & 5 \end{bmatrix}.
$$ {numbered=false}

  求 $\mathbf{A}^{1/2}$、$\mathbf{A}^{-1/2}$、$\log\mathbf{A}$ 与 $\mathbf{A}^{1/3}$，并验证 $\left(\mathbf{A}^{1/2}\right)^2 = \mathbf{A}$ 与 $\mathrm{e}^{\log\mathbf{A}} = \mathbf{A}$。
:::

::: solution {fold="closed"}
$\mathbf{A}$ 的特征值为 $9, 1$，正交特征向量为 $\frac{1}{\sqrt{2}}\left(1, \pm 1\right)^{\mathsf{T}}$，利用谱分解得

$$
\mathbf{A}^{1/2} = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}, \quad
  \mathbf{A}^{-1/2} = \frac{1}{3}\begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}, \quad
  \log\mathbf{A} = \left(\ln 3\right)\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}, \quad
  \mathbf{A}^{1/3} = \frac{1}{2}\begin{bmatrix} 9^{1/3} + 1 & 9^{1/3} - 1 \\ 9^{1/3} - 1 & 9^{1/3} + 1 \end{bmatrix},
$$ {numbered=false}

易验 $\left(\mathbf{A}^{1/2}\right)^2 = \mathbf{A}$ 且 $\mathrm{e}^{\log\mathbf{A}} = \mathbf{A}$。
:::

::: exercise {#ex-ma-78 title="Neumann 级数与矩阵对数"}
设

$$
\mathbf{A} = \begin{bmatrix} 0.2 & 0.1 \\ 0 & 0.3 \end{bmatrix}.
$$ {numbered=false}

1. 求谱半径；
2. 判断 Neumann 级数是否收敛；
3. 求 $\left(\mathbf{I} - \mathbf{A}\right)^{-1}$；
4. 使用前 $5$ 项 Neumann 级数进行近似并计算误差；
5. 利用幂级数近似 $\log\left(\mathbf{I} + \mathbf{A}\right)$，并分析截断误差。
:::

::: solution {fold="closed"}
$\rho\left(\mathbf{A}\right) = 0.3 < 1$，故 Neumann 级数收敛；精确逆为 $\left(\mathbf{I} - \mathbf{A}\right)^{-1} = \left[\begin{smallmatrix} \frac{5}{4} & \frac{5}{28} \\ 0 & \frac{10}{7} \end{smallmatrix}\right]$；前 $5$ 项和 $\displaystyle \sum_{k=0}^{4} \mathbf{A}^k$ 的余项为 $\mathbf{A}^5\left(\mathbf{I} - \mathbf{A}\right)^{-1}$，其中右下元素误差为 $0.3^5 / 0.7 \approx 3.47 \times 10^{-3}$；$\displaystyle \log\left(\mathbf{I} + \mathbf{A}\right) = \sum_{k=1}^{\infty} \left(-1\right)^{k-1}\mathbf{A}^k / k$ 亦收敛，截断至 $m$ 项的误差按 $O\left(\rho\left(\mathbf{A}\right)^{m+1} / \left(m + 1\right)\right)$ 衰减。
:::

::: exercise {#ex-ma-79 title="矩阵指数的非交换性"}
设

$$
\mathbf{A} = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 求 $\mathrm{e}^{\mathbf{A}}$ 与 $\mathrm{e}^{\mathbf{B}}$；
2. 求 $\mathrm{e}^{\mathbf{A} + \mathbf{B}}$；
3. 计算 $\mathrm{e}^{\mathbf{A}}\mathrm{e}^{\mathbf{B}}$；
4. 验证二者不相等；
5. 求交换子 $\left[\mathbf{A}, \mathbf{B}\right]$；
6. 使用 Baker–Campbell–Hausdorff（BCH）公式分析 $\mathrm{e}^{t\mathbf{A}}\mathrm{e}^{t\mathbf{B}}$ 与 $\mathrm{e}^{t\left(\mathbf{A} + \mathbf{B}\right)}$ 在小 $t$ 下的差异阶数。
:::

::: solution {fold="closed"}
$\mathrm{e}^{\mathbf{A}} = \left[\begin{smallmatrix} 1 & 1 \\ 0 & 1 \end{smallmatrix}\right]$，$\mathrm{e}^{\mathbf{B}} = \left[\begin{smallmatrix} 1 & 0 \\ 1 & 1 \end{smallmatrix}\right]$，故 $\mathrm{e}^{\mathbf{A}}\mathrm{e}^{\mathbf{B}} = \left[\begin{smallmatrix} 2 & 1 \\ 1 & 1 \end{smallmatrix}\right]$，而 $\mathrm{e}^{\mathbf{A} + \mathbf{B}} = \left[\begin{smallmatrix} \cosh 1 & \sinh 1 \\ \sinh 1 & \cosh 1 \end{smallmatrix}\right]$，两者不等。交换子 $\left[\mathbf{A}, \mathbf{B}\right] = \diag\left(1, -1\right) \neq \mathbf{0}$；由 BCH 公式知 $\mathrm{e}^{t\mathbf{A}}\mathrm{e}^{t\mathbf{B}} - \mathrm{e}^{t\left(\mathbf{A} + \mathbf{B}\right)} = \frac{t^2}{2}\left[\mathbf{A}, \mathbf{B}\right] + O\left(t^3\right)$，差异为 $O\left(t^2\right)$。
:::

::: exercise {#ex-ma-80 title="预解式与解析函数演算"}
设

$$
\mathbf{A} = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}.
$$ {numbered=false}

1. 求预解式 $\mathbf{R}\left(z; \mathbf{A}\right) = \left(z\mathbf{I} - \mathbf{A}\right)^{-1}$；
2. 确定预解式的极点及其阶数；
3. 使用 Cauchy 积分公式

$$
f\left(\mathbf{A}\right) = \frac{1}{2\pi\mathrm{i}} \oint_\Gamma f\left(z\right)\left(z\mathbf{I} - \mathbf{A}\right)^{-1}\dif z
$$ {numbered=false}

  （其中 $\Gamma$ 围绕特征值 $1$ 且 $f$ 在相关区域解析），证明

$$
f\left(\mathbf{A}\right) = \begin{bmatrix} f\left(1\right) & f'\left(1\right) \\ 0 & f\left(1\right) \end{bmatrix};
$$ {numbered=false}

  (4) 将结论推广到任意阶 Jordan 块。
:::

::: solution {fold="closed"}
预解式为 $\mathbf{R}\left(z; \mathbf{A}\right) = \left[\begin{smallmatrix} \left(z - 1\right)^{-1} & \left(z - 1\right)^{-2} \\ 0 & \left(z - 1\right)^{-1} \end{smallmatrix}\right]$，在 $z = 1$ 处具有二阶极点。分别对一阶极点与二阶极点应用 Cauchy 积分公式即得对角元 $f\left(1\right)$ 与超对角元 $f'\left(1\right)$。一般地，对 $m$ 阶 Jordan 块 $\mathbf{J}_m\left(\lambda\right)$，第 $k$ 条超对角元为 $f^{\left(k\right)}\left(\lambda\right) / k!$（$0 \leq k \leq m - 1$）。
:::

### 矩阵微积分

::: exercise {#ex-ma-81 title="基础矩阵梯度"}
假设所有矩阵维数相容且 $\mathbf{A}, \mathbf{B}$ 为常数矩阵，利用微分法与迹技巧分别计算下列函数对 $\mathbf{X}$ 的梯度：

$$
\begin{aligned}
f_1\left(\mathbf{X}\right) &= \tr\left(\mathbf{A}\mathbf{X}\right), \\
f_2\left(\mathbf{X}\right) &= \tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{X}\right), \\
f_3\left(\mathbf{X}\right) &= \left\lVert \mathbf{X} - \mathbf{A} \right\rVert_{\mathrm{F}}^2, \\
f_4\left(\mathbf{X}\right) &= \tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{X}\right), \\
f_5\left(\mathbf{X}\right) &= \tr\left(\mathbf{A}\mathbf{X}^{\mathsf{T}}\mathbf{B}\mathbf{X}\right).
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
由微分法与迹循环性得：$\nabla_{\mathbf{X}} f_1 = \mathbf{A}^{\mathsf{T}}$，$\nabla_{\mathbf{X}} f_2 = 2\mathbf{X}$，$\nabla_{\mathbf{X}} f_3 = 2\left(\mathbf{X} - \mathbf{A}\right)$，$\nabla_{\mathbf{X}} f_4 = \left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)\mathbf{X}$，$\nabla_{\mathbf{X}} f_5 = \mathbf{B}\mathbf{X}\mathbf{A} + \mathbf{B}^{\mathsf{T}}\mathbf{X}\mathbf{A}^{\mathsf{T}}$。
:::

::: exercise {#ex-ma-82 title="二次型梯度与 Hessian"}
设 $f\left(\mathbf{x}\right) = \frac{1}{2}\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x} - \mathbf{b}^{\mathsf{T}}\mathbf{x} + c$，其中

$$
\mathbf{A} = \begin{bmatrix} 4 & 2 \\ 2 & 3 \end{bmatrix}, \qquad
    \mathbf{b} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}.
$$ {numbered=false}

1. 求梯度；
2. 求 Hessian 矩阵；
3. 判断函数凸性；
4. 求全局极小值点；
5. 令 $c = 0$，求最小值。
:::

::: solution {fold="closed"}
$\nabla f\left(\mathbf{x}\right) = \mathbf{A}\mathbf{x} - \mathbf{b}$，$\nabla^2 f\left(\mathbf{x}\right) = \mathbf{A} \succ \mathbf{0}$，故函数严格凸；全局极小值点为 $\mathbf{x}^* = \mathbf{A}^{-1}\mathbf{b} = \left(-\frac{1}{8}, \frac{3}{4}\right)^{\mathsf{T}}$，$c = 0$ 时最小值为 $-\frac{11}{16}$。
:::

::: exercise {#ex-ma-83 title="双侧矩阵最小二乘"}
考虑 $f\left(\mathbf{X}\right) = \frac{1}{2}\left\lVert \mathbf{A}\mathbf{X}\mathbf{B} - \mathbf{C} \right\rVert_{\mathrm{F}}^2$。

1. 使用微分法推导梯度；
2. 求驻点满足的矩阵方程；
3. 推导 Hessian 作为矩阵线性算子的表达式；
4. 使用 Kronecker 积写出向量化 Hessian；
5. 当 $\mathbf{A}$ 满列秩、$\mathbf{B}$ 满行秩时，证明该优化问题具有唯一极小值点。
:::

::: solution {fold="closed"}
记残差 $\mathbf{R} = \mathbf{A}\mathbf{X}\mathbf{B} - \mathbf{C}$，由 $\mathrm{d}f = \tr\left(\mathbf{R}^{\mathsf{T}}\mathbf{A}\left(\mathrm{d}\mathbf{X}\right)\mathbf{B}\right)$ 得梯度 $\nabla_{\mathbf{X}} f = \mathbf{A}^{\mathsf{T}}\mathbf{R}\mathbf{B}^{\mathsf{T}}$，驻点方程为 $\mathbf{A}^{\mathsf{T}}\mathbf{A}\mathbf{X}\mathbf{B}\mathbf{B}^{\mathsf{T}} = \mathbf{A}^{\mathsf{T}}\mathbf{C}\mathbf{B}^{\mathsf{T}}$；Hessian 线性算子为 $\mathcal{H}\left[\mathbf{E}\right] = \mathbf{A}^{\mathsf{T}}\mathbf{A}\mathbf{E}\mathbf{B}\mathbf{B}^{\mathsf{T}}$，向量化 Hessian 为 $\left(\mathbf{B}\mathbf{B}^{\mathsf{T}}\right) \otimes \left(\mathbf{A}^{\mathsf{T}}\mathbf{A}\right)$。当 $\mathbf{A}$ 满列秩且 $\mathbf{B}$ 满行秩时两因子均正定，其 Kronecker 积正定，故极小值点唯一。
:::

::: exercise {#ex-ma-84 title="逆矩阵与行列式求导"}
设

$$
\mathbf{A}\left(t\right) = \begin{bmatrix} t + 2 & 1 \\ 1 & t + 3 \end{bmatrix}, \qquad t > 0.
$$ {numbered=false}

  分别用直接计算与矩阵微分公式两种方法计算：

$$
\frac{\mathrm{d} }{\mathrm{d} t}\mathbf{A}^{-1}\left(t\right), \qquad
    \frac{\mathrm{d} }{\mathrm{d} t}\det\left(\mathbf{A}\left(t\right)\right), \qquad
    \frac{\mathrm{d} }{\mathrm{d} t}\log\det\left(\mathbf{A}\left(t\right)\right), \qquad
    \frac{\mathrm{d}^{2} }{\mathrm{d} t^{2}}\log\det\left(\mathbf{A}\left(t\right)\right).
$$ {numbered=false}
:::

::: solution {fold="closed"}
$\det\left(\mathbf{A}\left(t\right)\right) = t^2 + 5t + 5$；因 $\mathbf{A}'\left(t\right) = \mathbf{I}_2$，有 $\frac{\mathrm{d} }{\mathrm{d} t}\mathbf{A}^{-1}\left(t\right) = -\mathbf{A}^{-2}\left(t\right)$，$\frac{\mathrm{d} }{\mathrm{d} t}\det\left(\mathbf{A}\left(t\right)\right) = 2t + 5$，$\frac{\mathrm{d} }{\mathrm{d} t}\log\det\left(\mathbf{A}\left(t\right)\right) = \tr\left(\mathbf{A}^{-1}\left(t\right)\right) = \frac{2t + 5}{t^2 + 5t + 5}$，$\frac{\mathrm{d}^{2} }{\mathrm{d} t^{2}}\log\det\left(\mathbf{A}\left(t\right)\right) = -\tr\left(\mathbf{A}^{-2}\left(t\right)\right) = -\frac{2t^2 + 10t + 15}{\left(t^2 + 5t + 5\right)^2}$。
:::

::: exercise {#ex-ma-85 title="对数行列式障碍函数"}
设 $\mathbf{X} \succ \mathbf{0}$，定义 $f\left(\mathbf{X}\right) = -\log\det\left(\mathbf{X}\right)$。

1. 求梯度；
2. 求梯度的方向导数；
3. 证明二阶方向导数为 $D^2 f\left(\mathbf{X}\right)\left[\mathbf{H}, \mathbf{H}\right] = \tr\left(\mathbf{X}^{-1}\mathbf{H}\mathbf{X}^{-1}\mathbf{H}\right)$；
4. 当 $\mathbf{H} \neq \mathbf{0}$ 为实对称矩阵时，证明该量严格为正；
5. 解释该函数为何可用作半正定规划的障碍函数（Barrier Function）。
:::

::: solution {fold="closed"}
在对称正定矩阵锥上，$\nabla_{\mathbf{X}} f = -\mathbf{X}^{-1}$；梯度方向导数为 $\mathbf{X}^{-1}\mathbf{H}\mathbf{X}^{-1}$；二阶方向导数为 $D^2 f\left(\mathbf{X}\right)\left[\mathbf{H}, \mathbf{H}\right] = \tr\left(\mathbf{X}^{-1}\mathbf{H}\mathbf{X}^{-1}\mathbf{H}\right) = \left\lVert \mathbf{X}^{-1/2}\mathbf{H}\mathbf{X}^{-1/2} \right\rVert_{\mathrm{F}}^2 > 0$（$\mathbf{H} \neq \mathbf{0}$）。该函数严格凸且当 $\mathbf{X}$ 趋近半正定锥边界（$\det\left(\mathbf{X}\right) \to 0^+$）时趋于 $+\infty$，是内点法求解 SDP 的标准障碍函数。
:::

::: exercise {#ex-ma-86 title="Fréchet 导数"}
求下列矩阵函数在方向 $\mathbf{E}$ 上的 Fréchet 导数：$F_1\left(\mathbf{A}\right) = \mathbf{A}^2$，$F_2\left(\mathbf{A}\right) = \mathbf{A}^3$，$F_3\left(\mathbf{A}\right) = \mathbf{A}^{-1}$，$F_4\left(\mathbf{A}\right) = \mathbf{A}^k$。进一步证明

$$
L_{\mathbf{A}^k}\left(\mathbf{A}, \mathbf{E}\right) = \sum_{j=0}^{k-1} \mathbf{A}^j\mathbf{E}\mathbf{A}^{k-1-j},
$$ {numbered=false}

  并说明在何种条件下它可简化为 $k\mathbf{A}^{k-1}\mathbf{E}$。
:::

::: solution {fold="closed"}
$DF_1\left(\mathbf{A}\right)\left[\mathbf{E}\right] = \mathbf{A}\mathbf{E} + \mathbf{E}\mathbf{A}$，$DF_2\left(\mathbf{A}\right)\left[\mathbf{E}\right] = \mathbf{A}^2\mathbf{E} + \mathbf{A}\mathbf{E}\mathbf{A} + \mathbf{E}\mathbf{A}^2$，$DF_3\left(\mathbf{A}\right)\left[\mathbf{E}\right] = -\mathbf{A}^{-1}\mathbf{E}\mathbf{A}^{-1}$；展开 $\left(\mathbf{A} + \varepsilon\mathbf{E}\right)^k$ 取一次项即证 $\displaystyle L_{\mathbf{A}^k}\left(\mathbf{A}, \mathbf{E}\right) = \sum_{j=0}^{k-1} \mathbf{A}^j\mathbf{E}\mathbf{A}^{k-1-j}$。当 $\mathbf{A}\mathbf{E} = \mathbf{E}\mathbf{A}$ 时，各项合并为 $k\mathbf{A}^{k-1}\mathbf{E}$。
:::

::: exercise {#ex-ma-87 title="特征值与特征向量微分"}
设

$$
\mathbf{A}\left(t\right) = \begin{bmatrix} 2 & t \\ t & 1 \end{bmatrix}.
$$ {numbered=false}

1. 求两个特征值关于 $t$ 的函数；
2. 求特征值的一阶和二阶导数；
3. 在 $t = 0$ 处验证 $\lambda_i'\left(t\right) = \mathbf{v}_i\left(t\right)^{\mathsf{T}}\mathbf{A}'\left(t\right)\mathbf{v}_i\left(t\right)$；
4. 取连续且第一分量为正的归一化主特征向量，求其在 $t = 0$ 处的导数；
5. 讨论若两个特征值发生重合，特征向量求导公式会出现何种问题。
:::

::: solution {fold="closed"}
特征值为 $\lambda_{\pm}\left(t\right) = \left(3 \pm \sqrt{1 + 4t^2}\right) / 2$；$\lambda_{\pm}'\left(t\right) = \pm 2t / \sqrt{1 + 4t^2}$，$\lambda_{\pm}''\left(t\right) = \pm 2 / \left(1 + 4t^2\right)^{3/2}$；在 $t = 0$ 处 $\lambda_{\pm}'\left(0\right) = 0$，与 $\mathbf{v}_i\left(0\right)^{\mathsf{T}}\mathbf{A}'\left(0\right)\mathbf{v}_i\left(0\right) = 0$ 一致；主特征向量在 $t = 0$ 处的导数为 $\left(0, 1\right)^{\mathsf{T}}$。若特征值重合，分母 $\lambda_i - \lambda_j = 0$ 导致一阶特征向量导数奇异，单个特征向量不再唯一确定。
:::

::: exercise {#ex-ma-88 title="矩阵指数的 Fréchet 导数"}
证明矩阵指数的 Fréchet 导数积分表示与分块矩阵恒等式：

$$
D\exp\left(\mathbf{A}\right)\left[\mathbf{E}\right] = \int_0^1 \mathrm{e}^{\left(1 - s\right)\mathbf{A}}\mathbf{E}\mathrm{e}^{s\mathbf{A}}\dif s, \qquad
    \exp\begin{bmatrix} \mathbf{A} & \mathbf{E} \\ \mathbf{0} & \mathbf{A} \end{bmatrix}
    = \begin{bmatrix} \mathrm{e}^{\mathbf{A}} & D\exp\left(\mathbf{A}\right)\left[\mathbf{E}\right] \\ \mathbf{0} & \mathrm{e}^{\mathbf{A}} \end{bmatrix}.
$$ {numbered=false}

  进一步设计 Python 数值实验验证 $\left(\mathrm{e}^{\mathbf{A} + h\mathbf{E}} - \mathrm{e}^{\mathbf{A}}\right) / h \to D\exp\left(\mathbf{A}\right)\left[\mathbf{E}\right]$，并研究截断误差与浮点舍入误差随 $h$ 变化的规律。
:::

::: solution {fold="closed"}
将幂级数展开中 $\left(\mathbf{A} + \varepsilon\mathbf{E}\right)^k$ 的一阶项改写为 Beta 型积分，或验证分块矩阵幂 $\displaystyle \left[\begin{smallmatrix} \mathbf{A} & \mathbf{E} \\ \mathbf{0} & \mathbf{A} \end{smallmatrix}\right]^k = \left[\begin{smallmatrix} \mathbf{A}^k & \sum_{j=0}^{k-1} \mathbf{A}^j\mathbf{E}\mathbf{A}^{k-1-j} \\ \mathbf{0} & \mathbf{A}^k \end{smallmatrix}\right]$ 再求和即同时证明两式。数值差分中截断误差为 $O\left(h\right)$、舍入误差为 $O\left(\varepsilon_{\mathrm{mach}} / h\right)$，最优步长约为 $h \sim \varepsilon_{\mathrm{mach}}^{1/2} \approx 10^{-8}$。
:::

### 矩阵扰动理论

::: exercise {#ex-ma-89 title="逆矩阵的一阶扰动"}
设

$$
\mathbf{A} = \begin{bmatrix} 3 & 1 \\ 1 & 2 \end{bmatrix}, \qquad
    \mathbf{E} = \begin{bmatrix} 0.01 & 0 \\ 0 & -0.02 \end{bmatrix}.
$$ {numbered=false}

1. 求 $\mathbf{A}^{-1}$；
2. 求精确的 $\left(\mathbf{A} + \mathbf{E}\right)^{-1}$；
3. 使用一阶近似 $\left(\mathbf{A} + \mathbf{E}\right)^{-1} \approx \mathbf{A}^{-1} - \mathbf{A}^{-1}\mathbf{E}\mathbf{A}^{-1}$ 计算近似逆；
4. 计算近似误差；
5. 将扰动缩小至原来的十分之一，比较误差变化。
:::

::: solution {fold="closed"}
$\mathbf{A}^{-1} = \left[\begin{smallmatrix} 0.4 & -0.2 \\ -0.2 & 0.6 \end{smallmatrix}\right]$；一阶近似得 $\mathbf{A}^{-1} - \mathbf{A}^{-1}\mathbf{E}\mathbf{A}^{-1} = \left[\begin{smallmatrix} 0.3992 & -0.2016 \\ -0.2016 & 0.6068 \end{smallmatrix}\right]$；精确逆为 $\frac{1}{4.9598}\left[\begin{smallmatrix} 1.98 & -1 \\ -1 & 3.01 \end{smallmatrix}\right] \approx \left[\begin{smallmatrix} 0.399210 & -0.201621 \\ -0.201621 & 0.606879 \end{smallmatrix}\right]$，误差为 $O\left(\left\lVert \mathbf{E} \right\rVert^2\right)$；当 $\mathbf{E}$ 缩小至 $1 / 10$ 时，一阶近似误差缩小至约 $1 / 100$。
:::

::: exercise {#ex-ma-90 title="Sherman–Morrison 公式"}
设

$$
\mathbf{A} = \begin{bmatrix} 2 & 0 \\ 0 & 3 \end{bmatrix}, \qquad
    \mathbf{u} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \qquad
    \mathbf{v} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}.
$$ {numbered=false}

1. 计算 $\mathbf{A} + \mathbf{u}\mathbf{v}^{\mathsf{T}}$；
2. 使用 Sherman–Morrison 公式求其逆矩阵；
3. 使用普通求逆验证结果；
4. 使用矩阵行列式引理计算其行列式。
:::

::: solution {fold="closed"}
$\mathbf{A} + \mathbf{u}\mathbf{v}^{\mathsf{T}} = \left[\begin{smallmatrix} 4 & 1 \\ 4 & 5 \end{smallmatrix}\right]$；因 $1 + \mathbf{v}^{\mathsf{T}}\mathbf{A}^{-1}\mathbf{u} = \frac{8}{3}$，由矩阵行列式引理得 $\det\left(\mathbf{A} + \mathbf{u}\mathbf{v}^{\mathsf{T}}\right) = 6 \times \frac{8}{3} = 16$；Sherman–Morrison 公式与直接求逆均得 $\left(\mathbf{A} + \mathbf{u}\mathbf{v}^{\mathsf{T}}\right)^{-1} = \frac{1}{16}\left[\begin{smallmatrix} 5 & -1 \\ -4 & 4 \end{smallmatrix}\right]$。
:::

::: exercise {#ex-ma-91 title="Woodbury 矩阵恒等式"}
设 $\mathbf{A}, \mathbf{C}$ 可逆且相关逆矩阵存在。通过直接乘法或分块矩阵求逆证明：

$$
\left(\mathbf{A} + \mathbf{U}\mathbf{C}\mathbf{V}\right)^{-1}
    = \mathbf{A}^{-1} - \mathbf{A}^{-1}\mathbf{U}\left(\mathbf{C}^{-1} + \mathbf{V}\mathbf{A}^{-1}\mathbf{U}\right)^{-1}\mathbf{V}\mathbf{A}^{-1}.
$$ {numbered=false}

  进一步分析：当 $\mathbf{A}$ 为 $n$ 阶矩阵、$\mathbf{C}$ 为 $k$ 阶矩阵且 $k \ll n$ 时，在已有高效 $\mathbf{A}$ 求解器的前提下，该方法能够显著减少哪些计算量？
:::

::: solution {fold="closed"}
将 $\mathbf{A} + \mathbf{U}\mathbf{C}\mathbf{V}$ 与右端直接相乘展开并合并含 $\left(\mathbf{C}^{-1} + \mathbf{V}\mathbf{A}^{-1}\mathbf{U}\right)^{-1}$ 的项即得单位矩阵。当 $k \ll n$ 且 $\mathbf{A}$ 已有高效求解器时，只需对 $k \times k$ 电容矩阵求逆及执行 $O\left(k\right)$ 次 $\mathbf{A}$-线性求解，将 $O\left(n^3\right)$ 降至 $O\left(k^3\right)$ 附加开销。
:::

::: exercise {#ex-ma-92 title="线性方程组误差传播"}
设 $\mathbf{A}\mathbf{x} = \mathbf{b}$ 与 $\left(\mathbf{A} + \Delta\mathbf{A}\right)\left(\mathbf{x} + \Delta\mathbf{x}\right) = \mathbf{b} + \Delta\mathbf{b}$。在 $\left\lVert \mathbf{A}^{-1}\Delta\mathbf{A} \right\rVert < 1$ 时推导：

$$
\left\lVert \Delta\mathbf{x} \right\rVert \leq \frac{\left\lVert \mathbf{A}^{-1} \right\rVert}{1 - \left\lVert \mathbf{A}^{-1}\Delta\mathbf{A} \right\rVert}\left(\left\lVert \Delta\mathbf{b} \right\rVert + \left\lVert \Delta\mathbf{A} \right\rVert\left\lVert \mathbf{x} \right\rVert\right),
$$ {numbered=false}

  并进一步将其改写为相对误差与条件数的形式。
:::

::: solution {fold="closed"}
由 $\left(\mathbf{I} + \mathbf{A}^{-1}\Delta\mathbf{A}\right)\Delta\mathbf{x} = \mathbf{A}^{-1}\left(\Delta\mathbf{b} - \Delta\mathbf{A}\,\mathbf{x}\right)$ 及 Neumann 界 $\left\lVert \left(\mathbf{I} + \mathbf{A}^{-1}\Delta\mathbf{A}\right)^{-1} \right\rVert \leq \left(1 - \left\lVert \mathbf{A}^{-1}\Delta\mathbf{A} \right\rVert\right)^{-1}$ 立得绝对误差界；利用 $\left\lVert \mathbf{b} \right\rVert \leq \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{x} \right\rVert$ 两端除以 $\left\lVert \mathbf{x} \right\rVert$ 得相对误差界

$$
\frac{\left\lVert \Delta\mathbf{x} \right\rVert}{\left\lVert \mathbf{x} \right\rVert} \leq \frac{\kappa\left(\mathbf{A}\right)}{1 - \kappa\left(\mathbf{A}\right)\frac{\left\lVert \Delta\mathbf{A} \right\rVert}{\left\lVert \mathbf{A} \right\rVert}}\left(\frac{\left\lVert \Delta\mathbf{b} \right\rVert}{\left\lVert \mathbf{b} \right\rVert} + \frac{\left\lVert \Delta\mathbf{A} \right\rVert}{\left\lVert \mathbf{A} \right\rVert}\right).
$$ {numbered=false}
:::

::: exercise {#ex-ma-93 title="Bauer–Fike 定理"}
设

$$
\mathbf{A} = \begin{bmatrix} 1 & 100 \\ 0 & 2 \end{bmatrix}, \qquad
    \mathbf{E} = \begin{bmatrix} 0 & 0 \\ 0.001 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 求原矩阵特征值；
2. 求扰动后的特征值；
3. 构造列归一化的特征向量矩阵 $\mathbf{V}$；
4. 计算 $\kappa_2\left(\mathbf{V}\right)$；
5. 利用 Bauer–Fike 定理估计谱扰动范围；
6. 将 $\mathbf{A}$ 换为特征值相同的对角矩阵，比较两者的扰动敏感性。
:::

::: solution {fold="closed"}
原特征值为 $1, 2$；扰动后特征值为 $\left(3 \pm \sqrt{1.4}\right) / 2 \approx 2.0916,\; 0.9084$；列归一化特征向量矩阵 $\mathbf{V} = \left[\begin{smallmatrix} 1 & 100 / \sqrt{10001} \\ 0 & 1 / \sqrt{10001} \end{smallmatrix}\right]$，条件数 $\kappa_2\left(\mathbf{V}\right) \approx 200.01$；Bauer–Fike 给出谱扰动上界 $\kappa_2\left(\mathbf{V}\right)\left\lVert \mathbf{E} \right\rVert_2 \approx 0.200$。若换为对角矩阵 $\diag\left(1, 2\right)$，则 $\kappa_2\left(\mathbf{V}\right) = 1$，特征值变化不超过 $0.001$。
:::

::: exercise {#ex-ma-94 title="Davis–Kahan 特征向量扰动"}
考虑

$$
\mathbf{A} = \begin{bmatrix} 1 + \delta & 0 \\ 0 & 1 \end{bmatrix}, \qquad
    \mathbf{E} = \begin{bmatrix} 0 & \varepsilon \\ \varepsilon & 0 \end{bmatrix},
$$ {numbered=false}

  其中 $\delta > 0,\; \varepsilon \geq 0$。

1. 求 $\mathbf{A} + \mathbf{E}$ 的最大特征值；
2. 求主特征向量相对于第一坐标轴的旋转角 $\theta$；
3. 证明 $\tan\left(2\theta\right) = 2\varepsilon / \delta$；
4. 固定 $\varepsilon = 0.01$，分别令 $\delta = 1, 0.1, 0.01, 0.001$ 比较旋转角度；
5. 解释谱间隔为何对 PCA 主方向稳定性至关重要。
:::

::: solution {fold="closed"}
最大特征值为 $1 + \bigl(\delta + \sqrt{\delta^2 + 4\varepsilon^2}\bigr) / 2$；由对称二阶矩阵旋转对角化公式立得 $\tan\left(2\theta\right) = 2\varepsilon / \delta$。固定 $\varepsilon = 0.01$ 时，随 $\delta = 1, 0.1, 0.01, 0.001$ 减小，$\theta$ 依次约 $0.57^\circ, 5.65^\circ, 31.72^\circ, 43.57^\circ$。当谱间隔 $\delta$ 接近零时极小噪声即可剧烈旋转主成分方向，故 PCA 稳定性强依赖于特征值间隔。
:::

::: exercise {#ex-ma-95 title="Jordan 块的谱敏感性"}
设

$$
\mathbf{J} = \begin{bmatrix}
      0 & 1 & 0 \\
      0 & 0 & 1 \\
      0 & 0 & 0
    \end{bmatrix}, \qquad
    \mathbf{E} = \begin{bmatrix}
      0 & 0 & 0 \\
      0 & 0 & 0 \\
      \varepsilon & 0 & 0
    \end{bmatrix}, \qquad \varepsilon > 0.
$$ {numbered=false}

1. 求 $\mathbf{J}$ 的特征值；
2. 求 $\mathbf{J} + \mathbf{E}$ 的特征多项式；
3. 求扰动后的全部复特征值；
4. 证明特征值变化量为 $\varepsilon^{1/3}$ 量级；
5. 将结论推广到 $n$ 阶幂零 Jordan 块。
:::

::: solution {fold="closed"}
$\mathbf{J}$ 的特征值为三重零根；$\mathbf{J} + \mathbf{E}$ 的特征多项式为 $z^3 - \varepsilon$，复特征值为 $\varepsilon^{1/3}\mathrm{e}^{2\pi\mathrm{i}k / 3}$（$k = 0, 1, 2$），扰动量级为 $\varepsilon^{1/3}$。对 $n$ 阶幂零 Jordan 块同理得 $z^n - \varepsilon = 0$，谱扰动量级恶化至 $\varepsilon^{1/n}$。
:::

::: exercise {#ex-ma-96 title="伪谱数值实验"}
设

$$
\mathbf{A} = \begin{bmatrix} -1 & 20 \\ 0 & -2 \end{bmatrix}, \qquad
    \mathbf{D} = \diag\left(-1, -2\right).
$$ {numbered=false}

  在复平面网格上计算 $g\left(z\right) = \sigma_{\min}\left(z\mathbf{I} - \mathbf{A}\right)$，绘制 $g\left(z\right) = \varepsilon$（$\varepsilon = 0.01, 0.1, 0.5$）的等值线并与 $\mathbf{D}$ 对比：

1. 比较两个矩阵的伪谱形状；
2. 判断伪谱是否可能进入右半复平面；
3. 分析非正规系统的鲁棒稳定性；
4. 求使 $\mathbf{A}$ 的某个特征值到达虚轴所需的最小复矩阵扰动谱范数。
:::

::: solution {fold="closed"}
对角矩阵 $\mathbf{D}$ 的 $\varepsilon$-伪谱是以 $-1, -2$ 为圆心、半径为 $\varepsilon$ 的两圆盘之并；而非正规矩阵 $\mathbf{A}$ 的伪谱沿特征值附近显著膨胀。计算得 $\min_{\omega \in \RR} \sigma_{\min}\left(\mathrm{i}\omega\mathbf{I} - \mathbf{A}\right) = \sigma_{\min}\left(\mathbf{A}\right) \approx 0.0993$，即复扰动谱范数仅约 $0.0993$ 就可将特征值推至虚轴（$\varepsilon = 0.1, 0.5$ 时伪谱均已侵入右半复平面），说明非正规系统鲁棒稳定性远弱于谱横坐标所暗示的裕度。
:::

### Kronecker 积与矩阵向量化

::: exercise {#ex-ma-97 title="Hadamard 积与 Kronecker 积"}
设

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix}.
$$ {numbered=false}

  分别求 $\mathbf{A}\mathbf{B}$、$\mathbf{B}\mathbf{A}$、$\mathbf{A} \circ \mathbf{B}$ 与 $\mathbf{A} \otimes \mathbf{B}$，并比较普通矩阵乘积、Hadamard 积与 Kronecker 积的区别。
:::

::: solution {fold="closed"}
计算得 $\mathbf{A}\mathbf{B} = \left[\begin{smallmatrix} 4 & 6 \\ 10 & 12 \end{smallmatrix}\right]$，$\mathbf{B}\mathbf{A} = \left[\begin{smallmatrix} 2 & 4 \\ 10 & 14 \end{smallmatrix}\right]$，Hadamard 积 $\mathbf{A} \circ \mathbf{B} = \left[\begin{smallmatrix} 2 & 0 \\ 3 & 12 \end{smallmatrix}\right]$，Kronecker 积

$$
\mathbf{A} \otimes \mathbf{B} = \begin{bmatrix}
    2 & 0 & 4 & 0 \\
    1 & 3 & 2 & 6 \\
    6 & 0 & 8 & 0 \\
    3 & 9 & 4 & 12
  \end{bmatrix}.
$$ {numbered=false}

普通乘法实现线性映射复合，Hadamard 积为逐元素乘积（保尺寸且可交换），Kronecker 积构成张量积算子（维数相乘）。
:::

::: exercise {#ex-ma-98 title="Kronecker 积的谱"}
设

$$
\mathbf{A} = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 1 & 0 \\ 0 & 4 \end{bmatrix}.
$$ {numbered=false}

1. 求 $\mathbf{A} \otimes \mathbf{B}$；
2. 不直接计算四阶行列式，求全部特征值；
3. 求秩、迹与行列式；
4. 求谱范数与 Frobenius 范数；
5. 求 $\left(\mathbf{A} \otimes \mathbf{B}\right)^{-1}$。
:::

::: solution {fold="closed"}
$\mathbf{A}$ 的特征值为 $3, 1$，$\mathbf{B}$ 的特征值为 $1, 4$，故 $\mathbf{A} \otimes \mathbf{B}$ 的特征值为 $1, 3, 4, 12$；秩为 $4$，迹为 $20$，行列式为 $144$；谱范数为 $12$，Frobenius 范数为 $\sqrt{170}$；逆矩阵为 $\mathbf{A}^{-1} \otimes \mathbf{B}^{-1} = \frac{1}{3}\left[\begin{smallmatrix} 2 & -1 \\ -1 & 2 \end{smallmatrix}\right] \otimes \diag\left(1, \frac{1}{4}\right)$。
:::

::: exercise {#ex-ma-99 title="Kronecker 积恒等式"}
对维数相容的矩阵证明：

$$
\left(\mathbf{A} \otimes \mathbf{B}\right)\left(\mathbf{C} \otimes \mathbf{D}\right) = \left(\mathbf{A}\mathbf{C}\right) \otimes \left(\mathbf{B}\mathbf{D}\right), \qquad
    \left(\mathbf{A} \otimes \mathbf{B}\right)^{\mathrm{H}} = \mathbf{A}^{\mathrm{H}} \otimes \mathbf{B}^{\mathrm{H}},
$$ {numbered=false}

$$
\rank\left(\mathbf{A} \otimes \mathbf{B}\right) = \rank\left(\mathbf{A}\right)\rank\left(\mathbf{B}\right), \qquad
    \left\lVert \mathbf{A} \otimes \mathbf{B} \right\rVert_2 = \left\lVert \mathbf{A} \right\rVert_2 \left\lVert \mathbf{B} \right\rVert_2.
$$ {numbered=false}
:::

::: solution {fold="closed"}
混合乘积律与共轭转置律直接按分块乘法展开验证；对 $\mathbf{A} = \mathbf{U}_1\boldsymbol{\Sigma}_1\mathbf{V}_1^{\mathrm{H}}$ 与 $\mathbf{B} = \mathbf{U}_2\boldsymbol{\Sigma}_2\mathbf{V}_2^{\mathrm{H}}$ 应用混合乘积律，得 $\mathbf{A} \otimes \mathbf{B}$ 的 SVD 奇异值恰为 $\sigma_i\left(\mathbf{A}\right)\sigma_j\left(\mathbf{B}\right)$，立证秩与谱范数的可乘性。
:::

::: exercise {#ex-ma-100 title="矩阵向量化"}
设

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}, \qquad
    \mathbf{X} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 2 & 0 \\ 1 & 1 \end{bmatrix}.
$$ {numbered=false}

1. 计算 $\mathbf{A}\mathbf{X}\mathbf{B}$；
2. 求 $\vecop\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)$；
3. 求 $\mathbf{B}^{\mathsf{T}} \otimes \mathbf{A}$；
4. 验证 $\vecop\left(\mathbf{A}\mathbf{X}\mathbf{B}\right) = \left(\mathbf{B}^{\mathsf{T}} \otimes \mathbf{A}\right)\vecop\left(\mathbf{X}\right)$。
:::

::: solution {fold="closed"}
$\mathbf{A}\mathbf{X}\mathbf{B} = \left[\begin{smallmatrix} 24 & 10 \\ 10 & 4 \end{smallmatrix}\right]$，故 $\vecop\left(\mathbf{A}\mathbf{X}\mathbf{B}\right) = \left(24, 10, 10, 4\right)^{\mathsf{T}}$；直接计算 $\left(\mathbf{B}^{\mathsf{T}} \otimes \mathbf{A}\right)\vecop\left(\mathbf{X}\right)$ 得到完全一致的结果。
:::

::: exercise {#ex-ma-101 title="Kronecker 和"}
设

$$
\mathbf{A} = \begin{bmatrix} -1 & 1 \\ 0 & -2 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 构造 Kronecker 和 $\mathbf{A} \oplus \mathbf{B} = \mathbf{A} \otimes \mathbf{I} + \mathbf{I} \otimes \mathbf{B}$；
2. 求其全部复特征值；
3. 证明 $\mathrm{e}^{\mathbf{A} \oplus \mathbf{B}} = \mathrm{e}^{\mathbf{A}} \otimes \mathrm{e}^{\mathbf{B}}$；
4. 讨论对应四维连续动力系统的稳定性。
:::

::: solution {fold="closed"}
$\mathbf{A}$ 的特征值为 $-1, -2$，$\mathbf{B}$ 的特征值为 $\pm\mathrm{i}$，故 $\mathbf{A} \oplus \mathbf{B}$ 的特征值为 $-1 \pm \mathrm{i},\; -2 \pm \mathrm{i}$；因 $\mathbf{A} \otimes \mathbf{I}$ 与 $\mathbf{I} \otimes \mathbf{B}$ 交换，故 $\mathrm{e}^{\mathbf{A} \oplus \mathbf{B}} = \mathrm{e}^{\mathbf{A} \otimes \mathbf{I}}\mathrm{e}^{\mathbf{I} \otimes \mathbf{B}} = \left(\mathrm{e}^{\mathbf{A}} \otimes \mathbf{I}\right)\left(\mathbf{I} \otimes \mathrm{e}^{\mathbf{B}}\right) = \mathrm{e}^{\mathbf{A}} \otimes \mathrm{e}^{\mathbf{B}}$；所有特征值实部严格为负，系统渐近稳定。
:::

::: exercise {#ex-ma-102 title="Schur 乘积定理"}
证明 $\mathbf{A} \succeq \mathbf{0},\; \mathbf{B} \succeq \mathbf{0} \implies \mathbf{A} \circ \mathbf{B} \succeq \mathbf{0}$：

1. 利用 Gram 矩阵表示证明；
2. 将 $\mathbf{A} \circ \mathbf{B}$ 表示为 $\mathbf{A} \otimes \mathbf{B}$ 的某个主子矩阵证明。

进一步证明对任意正整数 $k$，半正定矩阵的 $k$ 次 Hadamard 幂仍然半正定。
:::

::: solution {fold="closed"}
方法一：写 $\mathbf{A} = \mathbf{X}^{\mathrm{H}}\mathbf{X},\; \mathbf{B} = \mathbf{Y}^{\mathrm{H}}\mathbf{Y}$，则 $\left(\mathbf{A} \circ \mathbf{B}\right)_{ij} = \left\langle \mathbf{x}_i \otimes \mathbf{y}_i, \mathbf{x}_j \otimes \mathbf{y}_j \right\rangle$，即张量积向量的 Gram 矩阵，故半正定。方法二：$\mathbf{A} \otimes \mathbf{B} \succeq \mathbf{0}$，而 $\mathbf{A} \circ \mathbf{B}$ 恰为其按指标 $\left(1, 1\right), \dots, \left(n, n\right)$ 抽取的主子矩阵，故亦半正定。由归纳法立得任意 $k$ 次 Hadamard 幂仍半正定。
:::

::: exercise {#ex-ma-103 title="Khatri–Rao 积"}
设

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 2 & 1 \\ 0 & 3 \\ 1 & 2 \end{bmatrix},
$$ {numbered=false}

  定义列级 Kronecker 积 $\mathbf{A} \odot \mathbf{B} = \begin{bmatrix} \mathbf{a}_1 \otimes \mathbf{b}_1 & \mathbf{a}_2 \otimes \mathbf{b}_2 \end{bmatrix}$。

1. 求 $\mathbf{A} \odot \mathbf{B}$；
2. 求其维数；
3. 验证 $\left(\mathbf{A} \odot \mathbf{B}\right)^{\mathsf{T}}\left(\mathbf{A} \odot \mathbf{B}\right) = \left(\mathbf{A}^{\mathsf{T}}\mathbf{A}\right) \circ \left(\mathbf{B}^{\mathsf{T}}\mathbf{B}\right)$；
4. 将该恒等式推广至一般具有相同列数的矩阵。
:::

::: solution {fold="closed"}
$\mathbf{A} \odot \mathbf{B}$ 为 $6 \times 2$ 矩阵，两列分别为 $\left(2, 0, 1, 6, 0, 3\right)^{\mathsf{T}}$ 与 $\left(2, 6, 4, 4, 12, 8\right)^{\mathsf{T}}$；两侧乘积均为 $\left[\begin{smallmatrix} 50 & 56 \\ 56 & 280 \end{smallmatrix}\right]$。一般地，左端第 $\left(i, j\right)$ 元为 $\left(\mathbf{a}_i \otimes \mathbf{b}_i\right)^{\mathsf{T}}\left(\mathbf{a}_j \otimes \mathbf{b}_j\right) = \left(\mathbf{a}_i^{\mathsf{T}}\mathbf{a}_j\right)\left(\mathbf{b}_i^{\mathsf{T}}\mathbf{b}_j\right)$，恰等于右端第 $\left(i, j\right)$ 元。
:::

::: exercise {#ex-ma-104 title="二维 Poisson 方程矩阵构造"}
设一维离散矩阵

$$
\mathbf{T} = \begin{bmatrix}
      2 & -1 & 0 \\
      -1 & 2 & -1 \\
      0 & -1 & 2
    \end{bmatrix},
$$ {numbered=false}

  构造二维离散 Laplacian 矩阵 $\mathbf{L} = \mathbf{I}_3 \otimes \mathbf{T} + \mathbf{T} \otimes \mathbf{I}_3$。

1. 写出完整的 $9 \times 9$ 矩阵；
2. 利用一维特征值求二维特征值；
3. 判断正定性；
4. 求 $\kappa_2\left(\mathbf{L}\right)$；
5. 比较直接构造矩阵与利用 Kronecker 结构进行矩阵向量乘法的存储量。
:::

::: solution {fold="closed"}
$\mathbf{T}$ 的特征值为 $2 - \sqrt{2}, 2, 2 + \sqrt{2}$，故 $\mathbf{L}$ 的九个特征值为两两之和，最小特征值 $4 - 2\sqrt{2} > 0$（正定），最大特征值 $4 + 2\sqrt{2}$，条件数 $\kappa_2\left(\mathbf{L}\right) = 3 + 2\sqrt{2} \approx 5.828$。对 $m \times m$ 网格，显式存储稠密矩阵需 $O\left(m^4\right)$，而利用 Kronecker 结构 $\mathbf{L}\vecop\left(\mathbf{X}\right) = \vecop\left(\mathbf{T}\mathbf{X} + \mathbf{X}\mathbf{T}\right)$ 仅需 $O\left(m^2\right)$ 存储量。
:::

### 矩阵方程与控制理论

::: exercise {#ex-ma-105 title="Sylvester 方程求解"}
求解矩阵方程 $\mathbf{A}\mathbf{X} + \mathbf{X}\mathbf{B} = \mathbf{C}$，其中

$$
\mathbf{A} = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 3 & 0 \\ 0 & 4 \end{bmatrix}, \qquad
    \mathbf{C} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
按分量求解 $\left(a_{ii} + b_{jj}\right)X_{ij} = C_{ij}$ 得 $\mathbf{X} = \left[\begin{smallmatrix} \frac{1}{4} & \frac{2}{5} \\ \frac{3}{5} & \frac{2}{3} \end{smallmatrix}\right]$。
:::

::: exercise {#ex-ma-106 title="Sylvester 方程的存在性与唯一性"}
证明方程 $\mathbf{A}\mathbf{X} + \mathbf{X}\mathbf{B} = \mathbf{C}$ 对任意 $\mathbf{C}$ 均存在唯一解的充要条件为 $\sigma\left(\mathbf{A}\right) \cap \sigma\left(-\mathbf{B}\right) = \varnothing$。进一步分别构造：

1. 存在无穷多解的例子；
2. 无解的例子；
3. 存在唯一解的例子。
:::

::: solution {fold="closed"}
向量化改写为 $\left(\mathbf{I} \otimes \mathbf{A} + \mathbf{B}^{\mathsf{T}} \otimes \mathbf{I}\right)\vecop\left(\mathbf{X}\right) = \vecop\left(\mathbf{C}\right)$，系数矩阵特征值为 $\lambda_i\left(\mathbf{A}\right) + \mu_j\left(\mathbf{B}\right)$，全非零当且仅当 $\sigma\left(\mathbf{A}\right) \cap \sigma\left(-\mathbf{B}\right) = \varnothing$。反例取一阶情形 $A = 1, B = -1$：$C = 0$ 时无穷多解，$C = 1$ 时无解；取 $A = 1, B = 1$ 则对任意 $C$ 唯一解。
:::

::: exercise {#ex-ma-107 title="连续时间 Lyapunov 方程"}
设 $\mathbf{A} = \diag\left(-1, -2\right)$，求解 $\mathbf{A}^{\mathsf{T}}\mathbf{P} + \mathbf{P}\mathbf{A} = -\mathbf{I}$。

1. 求对称矩阵解 $\mathbf{P}$；
2. 判断 $\mathbf{P}$ 是否正定；
3. 构造 $V\left(\mathbf{x}\right) = \mathbf{x}^{\mathsf{T}}\mathbf{P}\mathbf{x}$；
4. 计算 $\dot{V}\left(\mathbf{x}\right)$ 并证明系统 $\dot{\mathbf{x}} = \mathbf{A}\mathbf{x}$ 渐近稳定。
:::

::: solution {fold="closed"}
$\mathbf{P} = \diag\left(\frac{1}{2}, \frac{1}{4}\right) \succ \mathbf{0}$；沿轨线求导得 $\dot{V}\left(\mathbf{x}\right) = \mathbf{x}^{\mathsf{T}}\left(\mathbf{A}^{\mathsf{T}}\mathbf{P} + \mathbf{P}\mathbf{A}\right)\mathbf{x} = -\left\lVert \mathbf{x} \right\rVert_2^2 < 0$（$\mathbf{x} \neq \mathbf{0}$），由 Lyapunov 稳定性定理知系统渐近稳定。
:::

::: exercise {#ex-ma-108 title="非对角 Lyapunov 方程"}
设

$$
\mathbf{A} = \begin{bmatrix} -1 & 2 \\ 0 & -3 \end{bmatrix}.
$$ {numbered=false}

  直接求解 $\mathbf{A}^{\mathsf{T}}\mathbf{P} + \mathbf{P}\mathbf{A} = -\mathbf{I}$，再利用积分表示 $\displaystyle \mathbf{P} = \int_0^\infty \mathrm{e}^{\mathbf{A}^{\mathsf{T}}t}\mathrm{e}^{\mathbf{A}t}\dif t$ 重新计算并验证结果。
:::

::: solution {fold="closed"}
直接解对称线性方程组与计算指数积分均得 $\mathbf{P} = \left[\begin{smallmatrix} \frac{1}{2} & \frac{1}{4} \\ \frac{1}{4} & \frac{1}{3} \end{smallmatrix}\right] \succ \mathbf{0}$。
:::

::: exercise {#ex-ma-109 title="离散 Lyapunov 方程"}
设 $\mathbf{A} = \diag\left(0.5, 0.8\right)$，$\mathbf{Q} = \mathbf{I}$，求解离散 Lyapunov 方程 $\mathbf{A}^{\mathsf{T}}\mathbf{P}\mathbf{A} - \mathbf{P} = -\mathbf{Q}$，验证级数表示 $\displaystyle \mathbf{P} = \sum_{k=0}^\infty \left(\mathbf{A}^{\mathsf{T}}\right)^k \mathbf{Q} \mathbf{A}^k$，并利用 $\mathbf{P}$ 证明离散系统 $\mathbf{x}_{k+1} = \mathbf{A}\mathbf{x}_k$ 渐近稳定。
:::

::: solution {fold="closed"}
逐元解得 $\mathbf{P} = \diag\left(\frac{4}{3}, \frac{25}{9}\right) \succ \mathbf{0}$，与几何级数 $\displaystyle \sum_{k=0}^\infty 0.25^k = \frac{4}{3}$、$\displaystyle \sum_{k=0}^\infty 0.64^k = \frac{25}{9}$ 完全吻合；能量差分 $V\left(\mathbf{x}_{k+1}\right) - V\left(\mathbf{x}_k\right) = -\left\lVert \mathbf{x}_k \right\rVert_2^2 < 0$ 证得渐近稳定。
:::

::: exercise {#ex-ma-110 title="标量与矩阵 Riccati 方程"}
考虑标量控制系统 $\dot{x} = ax + bu$ 与二次代价函数 $\displaystyle J = \int_0^\infty \left(qx^2 + ru^2\right)\dif t$，取 $a = b = q = r = 1$。

1. 建立代数 Riccati 方程；
2. 求全部实数解；
3. 确定稳定化正定解；
4. 求最优反馈控制 $u = -Kx$；
5. 求闭环系统特征值。
:::

::: solution {fold="closed"}
代数 Riccati 方程为 $2aP - b^2 r^{-1} P^2 + q = 0$，即 $P^2 - 2P - 1 = 0$，实数解为 $P = 1 \pm \sqrt{2}$；唯一稳定化正定解为 $P = 1 + \sqrt{2}$；最优反馈控制为 $u = -\left(1 + \sqrt{2}\right)x$；闭环特征值为 $1 - \left(1 + \sqrt{2}\right) = -\sqrt{2} < 0$。
:::

::: exercise {#ex-ma-111 title="可控性与可观性"}
设状态空间模型 $\dot{\mathbf{x}} = \mathbf{A}\mathbf{x} + \mathbf{B}u$，$y = \mathbf{C}\mathbf{x}$，其中

$$
\mathbf{A} = \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \qquad
    \mathbf{C} = \begin{bmatrix} 1 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 构造可控性矩阵 $\mathcal{C} = \begin{bmatrix} \mathbf{B} & \mathbf{A}\mathbf{B} \end{bmatrix}$；
2. 构造可观性矩阵 $\mathcal{O} = \begin{bmatrix} \mathbf{C} \\ \mathbf{C}\mathbf{A} \end{bmatrix}$；
3. 利用秩判断可控性与可观性；
4. 设计状态反馈 $u = -\mathbf{K}\mathbf{x}$，使闭环特征值为 $-4, -5$。
:::

::: solution {fold="closed"}
$\mathcal{C} = \left[\begin{smallmatrix} 0 & 1 \\ 1 & -3 \end{smallmatrix}\right]$，$\mathcal{O} = \mathbf{I}_2$，两者秩均为 $2$，故系统既可控又可观；欲使闭环特征多项式为 $\left(s + 4\right)\left(s + 5\right) = s^2 + 9s + 20$，对比原系统 $s^2 + 3s + 2$ 得状态反馈增益 $\mathbf{K} = \begin{bmatrix} 18 & 6 \end{bmatrix}$。
:::

::: exercise {#ex-ma-112 title="线性矩阵不等式与半正定规划"}
设

$$
\mathbf{A} = \begin{bmatrix} -1 & 3 \\ 0 & -2 \end{bmatrix},
$$ {numbered=false}

  寻找对称正定矩阵 $\mathbf{P}$ 满足 $\mathbf{A}^{\mathsf{T}}\mathbf{P} + \mathbf{P}\mathbf{A} \preceq -\mathbf{I}$ 且 $\mathbf{P} \succeq 0.1\mathbf{I}$。

1. 将 $\mathbf{P}$ 参数化为含三个未知参数的对称矩阵；
2. 将问题表述为线性矩阵不等式（LMI）；
3. 加入目标函数 $\min \tr\left(\mathbf{P}\right)$ 构成半正定规划（SDP）；
4. 使用 CVXPY 求解；
5. 验证所得矩阵满足原始约束并讨论数值容差。
:::

::: solution {fold="closed"}
令 $\mathbf{P} = \left[\begin{smallmatrix} p_1 & p_2 \\ p_2 & p_3 \end{smallmatrix}\right]$，将 $\mathbf{A}^{\mathsf{T}}\mathbf{P} + \mathbf{P}\mathbf{A} + \mathbf{I} \preceq \mathbf{0}$ 与 $0.1\mathbf{I} - \mathbf{P} \preceq \mathbf{0}$ 写成关于 $p_1, p_2, p_3$ 的线性矩阵不等式，借助 CVXPY 最小化 $p_1 + p_3$ 求解；验算时需检验最小特征值大于负求解器容差（如 $-10^{-8}$）而非严格零。
:::

### 非负矩阵、Markov 链与 Perron–Frobenius 理论

::: exercise {#ex-ma-113 title="非负矩阵的主特征值"}
设

$$
\mathbf{A} = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}.
$$ {numbered=false}

1. 求全部特征值；
2. 求谱半径；
3. 求 Perron 特征向量；
4. 将 Perron 特征向量归一化使分量之和为 $1$；
5. 验证 Perron–Frobenius 定理的相关结论。
:::

::: solution {fold="closed"}
特征值为 $3, 1$；谱半径 $\rho\left(\mathbf{A}\right) = 3$；归一化 Perron 特征向量为 $\left(\frac{1}{2}, \frac{1}{2}\right)^{\mathsf{T}}$；验证了正矩阵的谱半径必为代数单根、严格大于其余特征值模且对应严格正特征向量。
:::

::: exercise {#ex-ma-114 title="随机转移矩阵"}
设 Markov 链的转移矩阵为

$$
\mathbf{P} = \begin{bmatrix} 0.8 & 0.2 \\ 0.3 & 0.7 \end{bmatrix}.
$$ {numbered=false}

1. 判断 $\mathbf{P}$ 是否为行随机矩阵；
2. 求全部特征值；
3. 求平稳分布 $\boldsymbol{\pi}$；
4. 求 $\mathbf{P}^n$ 的一般表达式；
5. 求极限 $\displaystyle \lim_{n \to \infty} \mathbf{P}^n$。
:::

::: solution {fold="closed"}
元素非负且各行和为 $1$，是行随机矩阵；特征值为 $1, 0.5$；平稳分布 $\boldsymbol{\pi} = \left(0.6, 0.4\right)$；一般幂为 $\mathbf{P}^n = \left[\begin{smallmatrix} 0.6 & 0.4 \\ 0.6 & 0.4 \end{smallmatrix}\right] + 0.5^n\left[\begin{smallmatrix} 0.4 & -0.4 \\ -0.6 & 0.6 \end{smallmatrix}\right]$，极限为 $\left[\begin{smallmatrix} 0.6 & 0.4 \\ 0.6 & 0.4 \end{smallmatrix}\right]$。
:::

::: exercise {#ex-ma-115 title="三状态 Markov 链"}
设行随机矩阵与初始行概率分布分别为

$$
\mathbf{P} = \begin{bmatrix}
      0.5 & 0.3 & 0.2 \\
      0.2 & 0.6 & 0.2 \\
      0.1 & 0.3 & 0.6
    \end{bmatrix}, \qquad
    \mathbf{p}_0 = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 求 $\mathbf{p}_1, \mathbf{p}_2, \mathbf{p}_3$；
2. 求平稳分布；
3. 求全部特征值；
4. 讨论长期收敛速度；
5. 求谱间隔。
:::

::: solution {fold="closed"}
$\mathbf{p}_1 = \left(0.5, 0.3, 0.2\right)$，$\mathbf{p}_2 = \left(0.33, 0.39, 0.28\right)$，$\mathbf{p}_3 = \left(0.271, 0.417, 0.312\right)$；平稳分布 $\boldsymbol{\pi} = \left(\frac{5}{21}, \frac{9}{21}, \frac{7}{21}\right)$；特征值为 $1, 0.4, 0.3$；收敛速度由次大特征值 $0.4$ 主导，按 $O\left(0.4^n\right)$ 衰减；谱间隔为 $1 - 0.4 = 0.6$。
:::

::: exercise {#ex-ma-116 title="周期性与矩阵幂"}
考虑转移矩阵

$$
\mathbf{P} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 求全部特征值；
2. 求平稳分布；
3. 求 $\mathbf{P}^n$；
4. 判断 $\mathbf{P}^n$ 是否收敛；
5. 计算 Cesàro 平均 $\displaystyle \frac{1}{n}\sum_{k=0}^{n-1} \mathbf{P}^k$ 的极限；
6. 解释不可约性与非周期性在 Markov 链收敛理论中的作用。
:::

::: solution {fold="closed"}
特征值为 $1, -1$；平稳分布为 $\left(\frac{1}{2}, \frac{1}{2}\right)$；$\mathbf{P}^{2k} = \mathbf{I}_2$，$\mathbf{P}^{2k+1} = \mathbf{P}$，故 $\mathbf{P}^n$ 周期振荡不收敛；Cesàro 平均收敛至 $\frac{1}{2}\mathbf{1}\mathbf{1}^{\mathsf{T}}$。不可约保证平稳分布唯一，非周期消除模为 $1$ 的其他特征值从而保证 $\mathbf{P}^n$ 收敛。
:::

::: exercise {#ex-ma-117 title="Perron 谱半径界"}
设非负方阵 $\mathbf{A} \geq \mathbf{0}$，证明行和谱半径界：

$$
\min_i \sum_j a_{ij} \leq \rho\left(\mathbf{A}\right) \leq \max_i \sum_j a_{ij}.
$$ {numbered=false}

  进一步证明 Collatz–Wielandt 估计：对任意严格正向量 $\mathbf{x} > \mathbf{0}$，有

$$
\min_i \frac{\left(\mathbf{A}\mathbf{x}\right)_i}{x_i} \leq \rho\left(\mathbf{A}\right) \leq \max_i \frac{\left(\mathbf{A}\mathbf{x}\right)_i}{x_i},
$$ {numbered=false}

  并讨论取等号的情形。
:::

::: solution {fold="closed"}
上界由 $\displaystyle \rho\left(\mathbf{A}\right) \leq \left\lVert \mathbf{A} \right\rVert_\infty = \max_i \sum_j a_{ij}$ 立得；对任意 $\mathbf{x} > \mathbf{0}$，令 $\mathbf{D} = \diag\left(\mathbf{x}\right)$ 对相似矩阵 $\mathbf{D}^{-1}\mathbf{A}\mathbf{D}$ 应用行和上下界（下界可借助非负右/左 Perron 特征向量结合矩阵非负性证得），即得 Collatz–Wielandt 估计；当 $\mathbf{x}$ 为正特征向量时两端同时取等号。
:::

::: exercise {#ex-ma-118 title="M 矩阵"}
设

$$
\mathbf{B} = \begin{bmatrix} 1 & 1 \\ 2 & 1 \end{bmatrix}, \qquad
    \mathbf{A} = s\mathbf{I} - \mathbf{B}.
$$ {numbered=false}

1. 求 $\rho\left(\mathbf{B}\right)$；
2. 求 $\mathbf{A}$ 成为非奇异 M 矩阵的条件；
3. 在上述条件下求 $\mathbf{A}^{-1}$；
4. 证明 $\mathbf{A}^{-1}$ 逐元素非负；
5. 利用 Neumann 级数解释这一性质。
:::

::: solution {fold="closed"}
$\rho\left(\mathbf{B}\right) = 1 + \sqrt{2}$，故 $\mathbf{A} = s\mathbf{I} - \mathbf{B}$ 为非奇异 M 矩阵当且仅当 $s > 1 + \sqrt{2}$；此时

$$
\mathbf{A}^{-1} = \frac{1}{\left(s - 1\right)^2 - 2}\begin{bmatrix} s - 1 & 1 \\ 2 & s - 1 \end{bmatrix} > \mathbf{0}.
$$ {numbered=false}

因 $\rho\left(\mathbf{B} / s\right) < 1$ 且 $\mathbf{B} \geq \mathbf{0}$，Neumann 级数 $\displaystyle \mathbf{A}^{-1} = s^{-1}\sum_{k=0}^\infty \left(\mathbf{B} / s\right)^k$ 逐项非负且收敛，直接保证逆矩阵非负。
:::

::: exercise {#ex-ma-119 title="PageRank 算法"}
考虑一个由四个网页构成的有向网络，链接关系为 $1 \to 2,\; 1 \to 3,\; 2 \to 3,\; 3 \to 1,\; 4 \to 1,\; 4 \to 3$。

1. 构造列随机转移矩阵 $\mathbf{P}$（约定 $P_{ij}$ 表示从节点 $j$ 跳往节点 $i$ 的概率）；
2. 令阻尼系数 $\alpha = 0.85$，构造 Google 矩阵 $\mathbf{G} = \alpha\mathbf{P} + \frac{1 - \alpha}{4}\mathbf{1}\mathbf{1}^{\mathsf{T}}$；
3. 求满足 $\mathbf{G}\mathbf{v} = \mathbf{v}$ 的归一化向量；
4. 使用幂迭代计算 PageRank；
5. 比较 $\alpha = 0.5, 0.85, 0.99$ 时的排名与收敛速度。
:::

::: solution {fold="closed"}
列随机矩阵为 $\mathbf{P} = \left[\begin{smallmatrix} 0 & 0 & 1 & \frac{1}{2} \\ \frac{1}{2} & 0 & 0 & 0 \\ \frac{1}{2} & 1 & 0 & \frac{1}{2} \\ 0 & 0 & 0 & 0 \end{smallmatrix}\right]$；当 $\alpha = 0.85$ 时精确 PageRank 向量为 $\mathbf{v} \approx \left(0.3797, 0.1989, 0.3839, 0.0375\right)^{\mathsf{T}}$（排名 $3 > 1 > 2 > 4$）。$\alpha$ 越接近 $1$，次大特征值越接近 $1$，幂迭代收敛越慢，但排序更忠实于原始链接结构。
:::

::: exercise {#ex-ma-120 title="Leontief 投入产出模型"}
设经济系统的投入系数矩阵与最终需求分别为

$$
\mathbf{A} = \begin{bmatrix}
      0.2 & 0.1 & 0.1 \\
      0.3 & 0.2 & 0.1 \\
      0.1 & 0.2 & 0.3
    \end{bmatrix}, \qquad
    \mathbf{d} = \begin{bmatrix} 100 \\ 150 \\ 200 \end{bmatrix},
$$ {numbered=false}

  总产出满足 $\mathbf{x} = \mathbf{A}\mathbf{x} + \mathbf{d}$。

1. 判断 $\rho\left(\mathbf{A}\right) < 1$ 是否成立；
2. 求总产出 $\mathbf{x}$；
3. 验证产出向量逐元素非负；
4. 分析最终需求第二分量增加 $10\%$ 后的产出变化；
5. 证明一般模型中 $\rho\left(\mathbf{A}\right) < 1$ 为何能保证 Neumann 级数形式的非负解。
:::

::: solution {fold="closed"}
行和范数 $\left\lVert \mathbf{A} \right\rVert_\infty = 0.6 < 1$，故 $\rho\left(\mathbf{A}\right) < 1$；解 $\left(\mathbf{I} - \mathbf{A}\right)\mathbf{x} = \mathbf{d}$ 得总产出 $\mathbf{x} \approx \left(215.91, 319.44, 407.83\right)^{\mathsf{T}} > \mathbf{0}$；第二需求增加 $15$ 后，增量 $\Delta\mathbf{x} = \left(\mathbf{I} - \mathbf{A}\right)^{-1}\left(0, 15, 0\right)^{\mathsf{T}} \approx \left(3.41, 20.83, 6.44\right)^{\mathsf{T}}$。一般地，$\rho\left(\mathbf{A}\right) < 1$ 保证 $\displaystyle \left(\mathbf{I} - \mathbf{A}\right)^{-1} = \sum_{k=0}^\infty \mathbf{A}^k \geq \mathbf{0}$，故对任意非负需求产出恒非负。
:::

### 数值线性代数

::: exercise {#ex-ma-121 title="前向误差与后向误差"}
设

$$
\mathbf{A} = \begin{bmatrix} 1 & 1 \\ 1 & 1.001 \end{bmatrix}, \qquad
    \mathbf{b} = \begin{bmatrix} 2 \\ 2.001 \end{bmatrix},
$$ {numbered=false}

  某算法得到近似解 $\hat{\mathbf{x}} = \left(1.1, 0.9\right)^{\mathsf{T}}$。

1. 求精确解；
2. 求残差 $\mathbf{r} = \mathbf{b} - \mathbf{A}\hat{\mathbf{x}}$；
3. 求相对前向误差；
4. 求归一化残差 $\eta = \left\lVert \mathbf{r} \right\rVert_2 / \bigl(\left\lVert \mathbf{A} \right\rVert_2\left\lVert \hat{\mathbf{x}} \right\rVert_2 + \left\lVert \mathbf{b} \right\rVert_2\bigr)$；
5. 说明为何残差很小并不意味着解很准确。
:::

::: solution {fold="closed"}
精确解 $\mathbf{x} = \left(1, 1\right)^{\mathsf{T}}$；残差 $\mathbf{r} = \left(0, 0.0001\right)^{\mathsf{T}}$；相对前向误差为 $0.1$；归一化残差 $\eta \approx 1.77 \times 10^{-5}$。因前向误差受 $\kappa_2\left(\mathbf{A}\right)\eta$ 控制，病态系统的微小后向误差（残差）仍可能对应巨大的解误差。
:::

::: exercise {#ex-ma-122 title="Jacobi 与 Gauss–Seidel 迭代"}
求解线性方程组

$$
\begin{bmatrix}
      4 & -1 & 0 \\
      -1 & 4 & -1 \\
      0 & -1 & 3
    \end{bmatrix}\mathbf{x}
    = \begin{bmatrix} 15 \\ 10 \\ 10 \end{bmatrix}.
$$ {numbered=false}

  以 $\mathbf{x}^{\left(0\right)} = \mathbf{0}$ 为初值：

1. 推导 Jacobi 迭代矩阵；
2. 手工计算前三次 Jacobi 迭代；
3. 推导 Gauss–Seidel 迭代矩阵；
4. 手工计算前三次 Gauss–Seidel 迭代；
5. 比较两种方法的谱半径与实际收敛速度。
:::

::: solution {fold="closed"}
精确解为 $\left(5, 5, 5\right)^{\mathsf{T}}$；Jacobi 迭代矩阵 $\mathbf{T}_{\mathrm{J}} = \left[\begin{smallmatrix} 0 & \frac{1}{4} & 0 \\ \frac{1}{4} & 0 & \frac{1}{4} \\ 0 & \frac{1}{3} & 0 \end{smallmatrix}\right]$，$\rho\left(\mathbf{T}_{\mathrm{J}}\right) = \sqrt{7 / 48} \approx 0.3819$；Gauss–Seidel 迭代矩阵满足 $\rho\left(\mathbf{T}_{\mathrm{GS}}\right) = \rho\left(\mathbf{T}_{\mathrm{J}}\right)^2 = 7 / 48 \approx 0.1458$，因此 Gauss–Seidel 渐近收敛速度为 Jacobi 的两倍。
:::

::: exercise {#ex-ma-123 title="幂迭代"}
设

$$
\mathbf{A} = \begin{bmatrix} 4 & 1 \\ 1 & 3 \end{bmatrix},
$$ {numbered=false}

  从初始向量 $\mathbf{x}_0 = \left(1, 0\right)^{\mathsf{T}}$ 出发：

1. 手工完成前三次幂迭代，每次以欧氏范数归一化；
2. 使用瑞利商估计最大特征值；
3. 与精确特征值比较；
4. 分析误差与比值 $\left\lvert \lambda_2 / \lambda_1 \right\rvert^k$ 之间的关系。
:::

::: solution {fold="closed"}
精确最大与次大特征值为 $\lambda_{1,2} = \left(7 \pm \sqrt{5}\right) / 2 \approx 4.6180,\; 2.3820$；三次未归一化迭代得 $\left(4, 1\right)^{\mathsf{T}}, \left(17, 7\right)^{\mathsf{T}}, \left(75, 38\right)^{\mathsf{T}}$，对应瑞利商依次为 $4.4706, 4.5769, 4.6069$，因对称性特征值误差按 $\left\lvert \lambda_2 / \lambda_1 \right\rvert^{2k} \approx 0.266^k$ 快速衰减。
:::

::: exercise {#ex-ma-124 title="反幂迭代与位移"}
设

$$
\mathbf{A} = \begin{bmatrix}
      2 & 1 & 0 \\
      1 & 2 & 1 \\
      0 & 1 & 2
    \end{bmatrix}.
$$ {numbered=false}

1. 使用反幂迭代估计最小特征值；
2. 使用位移 $\mu = 2.1$，估计最接近该位移的特征值；
3. 使用瑞利商迭代进一步提高精度；
4. 比较三种方法的收敛阶与迭代次数。
:::

::: solution {fold="closed"}
最小特征值为 $2 - \sqrt{2} \approx 0.5858$，位移 $\mu = 2.1$ 最接近特征值 $2$。反幂迭代与带固定位移反幂迭代均线性收敛，后者因子为 $\left\lvert 2 - 2.1 \right\rvert / \left\lvert 2 + \sqrt{2} - 2.1 \right\rvert \approx 0.076$；瑞利商迭代对实对称矩阵具有局部三次收敛速度，通常 $3$ 至 $4$ 步即达双精度机器精度。
:::

::: exercise {#ex-ma-125 title="共轭梯度法"}
求解 $\mathbf{A}\mathbf{x} = \mathbf{b}$，其中

$$
\mathbf{A} = \begin{bmatrix} 4 & 1 \\ 1 & 3 \end{bmatrix}, \qquad
    \mathbf{b} = \begin{bmatrix} 1 \\ 2 \end{bmatrix},
$$ {numbered=false}

  取初值 $\mathbf{x}_0 = \mathbf{0}$。

1. 手工计算 CG 算法的前两次迭代；
2. 验证搜索方向的 $\mathbf{A}$-共轭性；
3. 验证残差的正交性；
4. 与精确解比较；
5. 解释为何精确算术下 CG 对 $n$ 阶正定系统至多只需 $n$ 步。
:::

::: solution {fold="closed"}
第 $1$ 步：$\mathbf{r}_0 = \mathbf{p}_0 = \left(1, 2\right)^{\mathsf{T}}$，$\alpha_0 = \frac{1}{4}$，$\mathbf{x}_1 = \left(\frac{1}{4}, \frac{1}{2}\right)^{\mathsf{T}}$，$\mathbf{r}_1 = \left(-\frac{1}{2}, \frac{1}{4}\right)^{\mathsf{T}}$，$\beta_0 = \frac{1}{16}$，$\mathbf{p}_1 = \left(-\frac{7}{16}, \frac{3}{8}\right)^{\mathsf{T}}$；第 $2$ 步：$\alpha_1 = \frac{4}{11}$，$\mathbf{x}_2 = \left(\frac{1}{11}, \frac{7}{11}\right)^{\mathsf{T}}$，恰好等于精确解且 $\mathbf{p}_0^{\mathsf{T}}\mathbf{A}\mathbf{p}_1 = 0$、$\mathbf{r}_0^{\mathsf{T}}\mathbf{r}_1 = 0$。因搜索方向在 $n$ 维空间中两两 $\mathbf{A}$-共轭，至多 $n$ 步必张成全空间。
:::

::: exercise {#ex-ma-126 title="预条件数值实验"}
构造 $100 \times 100$ 对角矩阵 $\mathbf{D} = \diag\left(10^{6i / 99}\right)_{i=0}^{99}$，取 $\mathbf{A} = \mathbf{D} + 0.01\mathbf{1}\mathbf{1}^{\mathsf{T}}$。

1. 判断 $\mathbf{A}$ 是否正定；
2. 计算条件数；
3. 使用普通 CG 求解 $\mathbf{A}\mathbf{x} = \mathbf{1}$；
4. 取 Jacobi 预条件矩阵 $\mathbf{M} = \diag\left(\mathbf{A}\right)$；
5. 使用 PCG 求解同一系统；
6. 绘制相对残差随迭代次数的变化曲线并比较收敛性能。
:::

::: solution {fold="closed"}
因 $\mathbf{D} \succ \mathbf{0}$ 且 $0.01\mathbf{1}\mathbf{1}^{\mathsf{T}} \succeq \mathbf{0}$，故 $\mathbf{A} \succ \mathbf{0}$，条件数 $\kappa_2\left(\mathbf{A}\right) \approx 10^6$；采用 Jacobi 预条件 $\mathbf{M} = \diag\left(\mathbf{A}\right)$ 后，$\mathbf{M}^{-1/2}\mathbf{A}\mathbf{M}^{-1/2}$ 为单位矩阵加小秩一扰动，几乎所有特征值聚集在 $1$ 附近，PCG 仅需数步即可收敛而普通 CG 需数百步。
:::

::: exercise {#ex-ma-127 title="Hilbert 矩阵与算法稳定性"}
构造 $n$ 阶 Hilbert 矩阵 $H_{ij} = \frac{1}{i + j - 1}$（$i, j = 1, \dots, n$），对 $n = 3, 5, 8, 10, 12, 15$：

1. 计算条件数；
2. 令真实解 $\mathbf{x} = \mathbf{1}$ 并构造 $\mathbf{b} = \mathbf{H}\mathbf{x}$；
3. 分别用显式求逆、LU、QR、SVD 求解；
4. 比较相对误差与残差；
5. 与高精度算术结果对比；
6. 解释 Hilbert 矩阵为何是研究数值病态性的经典案例。
:::

::: solution {fold="closed"}
Hilbert 矩阵条件数按 $\kappa_2\left(\mathbf{H}_n\right) \sim \left(1 + \sqrt{2}\right)^{4n} / \sqrt{n}$ 指数暴涨（$n = 3, 5, 8, 10, 12$ 时依次约 $5.2 \times 10^2,\; 4.8 \times 10^5,\; 1.5 \times 10^{10},\; 1.6 \times 10^{13},\; 1.7 \times 10^{16}$）；当 $n \geq 12$ 时双精度下任何标准算法的前向误差均达 $O\left(1\right)$，但后向稳定算法（LU、QR、SVD）的残差仍保持在机器精度量级。
:::

::: exercise {#ex-ma-128 title="Tikhonov 正则化"}
设 $\mathbf{A} = \diag\left(1, 0.01, 0.0001\right)$，$\mathbf{x}_{\mathrm{true}} = \left(1, 1, 1\right)^{\mathsf{T}}$，构造观测数据 $\mathbf{b} = \mathbf{A}\mathbf{x}_{\mathrm{true}} + \left(0.001, -0.001, 0.001\right)^{\mathsf{T}}$。

1. 直接求逆得到估计 $\hat{\mathbf{x}}$；
2. 求解正则化问题 $\min_{\mathbf{x}} \bigl(\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2 + \alpha\left\lVert \mathbf{x} \right\rVert_2^2\bigr)$；
3. 分别取 $\alpha = 10^{-10}, 10^{-8}, 10^{-6}, 10^{-4}, 10^{-2}$；
4. 比较解误差、残差与正则化偏差；
5. 绘制 L 曲线；
6. 讨论如何合理选取正则化参数。
:::

::: solution {fold="closed"}
直接求逆解为 $\left(1.001, 0.9, 11\right)^{\mathsf{T}}$（最小奇异值将噪声放大 $10^4$ 倍）；Tikhonov 闭式解为 $x_i\left(\alpha\right) = \sigma_i b_i / \left(\sigma_i^2 + \alpha\right)$；在 $\alpha \approx 10^{-6}$ 附近滤波因子压制高频噪声同时保留前两分量信号，对应 L 曲线的拐点。
:::

### 结构化矩阵与谱图理论

::: exercise {#ex-ma-129 title="Toeplitz 矩阵"}
设平稳时间序列的自协方差函数为 $\gamma\left(k\right) = 0.5^{\left\lvert k \right\rvert}$。

1. 构造四阶协方差矩阵；
2. 证明该矩阵具有 Toeplitz 结构；
3. 判断正定性；
4. 求其逆矩阵；
5. 观察逆矩阵的稀疏结构并推广到一般阶数 $n$。
:::

::: solution {fold="closed"}
四阶协方差矩阵为 $T_{ij} = 0.5^{\left\lvert i - j \right\rvert}$，仅依赖 $i - j$ 故为对称 Toeplitz 矩阵且正定；其逆矩阵呈稀疏三对角结构：

$$
\mathbf{T}_4^{-1} = \frac{1}{3}\begin{bmatrix}
    4 & -2 & 0 & 0 \\
    -2 & 5 & -2 & 0 \\
    0 & -2 & 5 & -2 \\
    0 & 0 & -2 & 4
  \end{bmatrix}.
$$ {numbered=false}

一般地，对 $\gamma\left(k\right) = \rho^{\left\lvert k \right\rvert}$（$\left\lvert \rho \right\rvert < 1$），$\mathbf{T}_n^{-1}$ 恒为三对角矩阵，对应一阶自回归过程的马尔可夫条件独立性。
:::

::: exercise {#ex-ma-130 title="循环矩阵与 Fourier 分解"}
设

$$
\mathbf{C} = \begin{bmatrix}
      1 & 2 & 3 \\
      3 & 1 & 2 \\
      2 & 3 & 1
    \end{bmatrix}.
$$ {numbered=false}

1. 构造三阶单位化离散 Fourier 矩阵 $\mathbf{F}_3$；
2. 利用 Fourier 基底求全部复特征值；
3. 验证循环矩阵可被酉对角化；
4. 证明同阶循环矩阵彼此交换；
5. 解释循环矩阵乘法与循环卷积之间的关系。
:::

::: solution {fold="closed"}
三阶单位化 DFT 矩阵 $\left(\mathbf{F}_3\right)_{jk} = \frac{1}{\sqrt{3}}\omega^{jk}$（$\omega = \mathrm{e}^{2\pi\mathrm{i} / 3}$）；特征值为 $6$ 与 $-\frac{3}{2} \pm \frac{\sqrt{3}}{2}\mathrm{i}$；因全体 $n$ 阶循环矩阵均可被同一酉矩阵 $\mathbf{F}_n$ 对角化，故彼此交换；矩阵向量乘法等价于循环卷积，可通过 FFT 在 $O\left(n\log n\right)$ 内完成。
:::

::: exercise {#ex-ma-131 title="Vandermonde 矩阵"}
设节点 $x_1 = 0,\; x_2 = 1,\; x_3 = 2$。

1. 构造 Vandermonde 矩阵；
2. 求其行列式；
3. 利用矩阵方法求过点 $\left(0, 1\right), \left(1, 3\right), \left(2, 9\right)$ 的二次插值多项式；
4. 证明一般 Vandermonde 行列式公式。
:::

::: solution {fold="closed"}
Vandermonde 矩阵 $\mathbf{V} = \left[\begin{smallmatrix} 1 & 0 & 0 \\ 1 & 1 & 1 \\ 1 & 2 & 4 \end{smallmatrix}\right]$，$\det\left(\mathbf{V}\right) = 2$；解得二次插值多项式为 $p\left(x\right) = 2x^2 + 1$。一般公式 $\displaystyle \det\left(\mathbf{V}\right) = \prod_{1 \leq i < j \leq n}\left(x_j - x_i\right)$ 可通过按列递推消元或多项式根性质归纳证得。
:::

::: exercise {#ex-ma-132 title="三对角矩阵谱理论"}
设 $n$ 阶三对角矩阵

$$
\mathbf{T}_n = \begin{bmatrix}
      2 & -1 & & 0 \\
      -1 & 2 & \ddots & \\
      & \ddots & \ddots & -1 \\
      0 & & -1 & 2
    \end{bmatrix}.
$$ {numbered=false}

  证明其特征值为 $\lambda_k = 2 - 2\cos\frac{k\pi}{n + 1}$（$k = 1, \dots, n$），求对应的特征向量，证明 $\kappa_2\left(\mathbf{T}_n\right) = O\left(n^2\right)$，并解释该结论对有限差分法与迭代求解器的影响。
:::

::: solution {fold="closed"}
令 $v_j^{\left(k\right)} = \sin\frac{jk\pi}{n + 1}$（$j = 1, \dots, n$），利用和差化积公式直接验证 $\left(\mathbf{T}_n \mathbf{v}^{\left(k\right)}\right)_j = \bigl(2 - 2\cos\frac{k\pi}{n + 1}\bigr)v_j^{\left(k\right)}$。由小角近似得 $\kappa_2\left(\mathbf{T}_n\right) = \frac{1 + \cos\left(\pi / \left(n + 1\right)\right)}{1 - \cos\left(\pi / \left(n + 1\right)\right)} = \cot^2\frac{\pi}{2\left(n + 1\right)} \sim \frac{4}{\pi^2}n^2 = O\left(n^2\right)$，这意味着加密网格会使有限差分系统条件数平方级恶化。
:::

::: exercise {#ex-ma-133 title="图拉普拉斯矩阵"}
考虑包含四个节点的无向路径图 $1 - 2 - 3 - 4$，所有边权均为 $1$。

1. 构造邻接矩阵 $\mathbf{W}$；
2. 构造度矩阵 $\mathbf{D}$；
3. 求图拉普拉斯矩阵 $\mathbf{L} = \mathbf{D} - \mathbf{W}$；
4. 求全部特征值；
5. 求 Fiedler 向量；
6. 根据 Fiedler 向量将节点划分为两个群体。
:::

::: solution {fold="closed"}
图拉普拉斯矩阵为 $\mathbf{L} = \left[\begin{smallmatrix} 1 & -1 & 0 & 0 \\ -1 & 2 & -1 & 0 \\ 0 & -1 & 2 & -1 \\ 0 & 0 & -1 & 1 \end{smallmatrix}\right]$，特征值为 $0,\; 2 - \sqrt{2},\; 2,\; 2 + \sqrt{2}$；Fiedler 向量正比于 $\left(1, \sqrt{2} - 1, 1 - \sqrt{2}, -1\right)^{\mathsf{T}}$，按分量正负号自然将路径图划分为 $\left\{1, 2\right\}$ 与 $\left\{3, 4\right\}$ 两个群体。
:::

::: exercise {#ex-ma-134 title="图连通性与零特征值"}
考虑六节点无向图，其边集合为 $\left\{\left\{1, 2\right\}, \left\{2, 3\right\}, \left\{1, 3\right\}, \left\{4, 5\right\}, \left\{5, 6\right\}\right\}$。

1. 构造图拉普拉斯矩阵；
2. 求其秩；
3. 求零空间的一组基底；
4. 求零特征值的重数；
5. 证明一般无向非负权图的连通分量数量等于拉普拉斯矩阵零特征值的重数。
:::

::: solution {fold="closed"}
该图由两个连通分量 $\left\{1, 2, 3\right\}$ 与 $\left\{4, 5, 6\right\}$ 组成，故 $\rank\left(\mathbf{L}\right) = 4$，零特征值重数为 $2$，零空间一组基为 $\left\{\left(1, 1, 1, 0, 0, 0\right)^{\mathsf{T}}, \left(0, 0, 0, 1, 1, 1\right)^{\mathsf{T}}\right\}$。一般地，由二次型 $\displaystyle \mathbf{x}^{\mathsf{T}}\mathbf{L}\mathbf{x} = \sum_{\left\{i, j\right\} \in E} w_{ij}\left(x_i - x_j\right)^2 = 0$ 知 $\mathbf{x} \in \ker\left(\mathbf{L}\right)$ 当且仅当 $\mathbf{x}$ 在每个连通分量上取常数，故 $\dim\ker\left(\mathbf{L}\right)$ 等于连通分量个数。
:::

::: exercise {#ex-ma-135 title="谱聚类"}
考虑两个三节点完全图（内部边权均为 $1$），通过一条权重为 $\varepsilon > 0$ 的桥边相连。

1. 构造加权邻接矩阵与图拉普拉斯矩阵；
2. 分别取 $\varepsilon = 1, 0.1, 0.01, 0.001$；
3. 计算第二小特征值 $\lambda_2$；
4. 绘制 $\lambda_2$ 随 $\varepsilon$ 的变化曲线；
5. 使用 Fiedler 向量完成谱聚类；
6. 解释 $\varepsilon \to 0$ 时谱间隔与网络连通性的演化规律。
:::

::: solution {fold="closed"}
当桥边权重 $\varepsilon \to 0$ 时，代数连通度满足 $\lambda_2 \approx \frac{2}{3}\varepsilon \to 0$（$\varepsilon = 1, 0.1, 0.01, 0.001$ 时 $\lambda_2$ 近似依次为 $0.4384, 0.0641, 0.00664, 0.000666$），而 $\lambda_3$ 保持在 $3$ 附近；Fiedler 向量在两个三节点团上取异号近似常数，从而精确恢复双社区结构。
:::

::: exercise {#ex-ma-136 title="稀疏矩阵计算项目"}
构造二维 Poisson 方程的五点差分矩阵，网格规模依次取 $20 \times 20$、$50 \times 50$ 与 $100 \times 100$：

1. 计算矩阵维数与非零元素数量；
2. 比较稠密（Dense）、CSR、CSC 存储量；
3. 比较直接稀疏求解器与 CG 的性能；
4. 引入预条件并比较迭代次数；
5. 研究网格规模与条件数的关系；
6. 分析实际运行时间与理论复杂度的差异。
:::

::: solution {fold="closed"}
对 $m \times m$ 网格，矩阵维数 $N = m^2$（依次为 $400, 2500, 10000$），非零元约 $5m^2 - 4m$；CSR/CSC 存储量为 $O\left(N\right)$ 而稠密矩阵为 $O\left(N^2\right)$；条件数按 $O\left(m^2\right) = O\left(N\right)$ 增长，无预条件 CG 迭代次数呈 $O\left(m\right)$ 增长，采用不完全 Cholesky（IC）或代数多重网格预条件可大幅压低迭代次数。
:::

### 随机矩阵理论

::: exercise {#ex-ma-137 title="随机矩阵的基本统计性质"}
设随机矩阵 $\mathbf{X} \in \RR^{m \times n}$ 的元素独立同分布，且 $\EE\left[X_{ij}\right] = 0$、$\operatorname{Var}\left(X_{ij}\right) = \sigma^2$。计算 $\EE\left[\mathbf{X}\right]$、$\EE\left[\mathbf{X}^{\mathsf{T}}\mathbf{X}\right]$、$\EE\left[\mathbf{X}\mathbf{X}^{\mathsf{T}}\right]$ 与 $\EE\left[\left\lVert \mathbf{X} \right\rVert_{\mathrm{F}}^2\right]$。
:::

::: solution {fold="closed"}
由独立性与零均值、同方差假设逐项计算得 $\EE\left[\mathbf{X}\right] = \mathbf{0}$，$\EE\left[\mathbf{X}^{\mathsf{T}}\mathbf{X}\right] = m\sigma^2\mathbf{I}_n$，$\EE\left[\mathbf{X}\mathbf{X}^{\mathsf{T}}\right] = n\sigma^2\mathbf{I}_m$，$\EE\left[\left\lVert \mathbf{X} \right\rVert_{\mathrm{F}}^2\right] = mn\sigma^2$。
:::

::: exercise {#ex-ma-138 title="Wishart 矩阵"}
设 $\mathbf{x}_1, \dots, \mathbf{x}_n \in \RR^p$ 独立服从 $\mathcal{N}\left(\mathbf{0}, \boldsymbol{\Sigma}\right)$，定义 $\displaystyle \mathbf{W} = \sum_{i=1}^{n} \mathbf{x}_i\mathbf{x}_i^{\mathsf{T}}$ 与 $\mathbf{S} = \frac{1}{n}\mathbf{W}$。

1. 求 $\EE\left[\mathbf{W}\right]$；
2. 求 $\EE\left[\mathbf{S}\right]$；
3. 证明 $\mathbf{S} \succeq \mathbf{0}$；
4. 当 $n < p$ 时证明 $\mathbf{S}$ 必然奇异；
5. 若 $\boldsymbol{\Sigma} \succ \mathbf{0}$，证明当 $n \geq p$ 时 $\mathbf{S}$ 几乎必然正定。
:::

::: solution {fold="closed"}
$\EE\left[\mathbf{W}\right] = n\boldsymbol{\Sigma}$，$\EE\left[\mathbf{S}\right] = \boldsymbol{\Sigma}$；因 $\displaystyle \mathbf{v}^{\mathsf{T}}\mathbf{S}\mathbf{v} = \frac{1}{n}\sum_i \left(\mathbf{v}^{\mathsf{T}}\mathbf{x}_i\right)^2 \geq 0$ 故 $\mathbf{S} \succeq \mathbf{0}$；当 $n < p$ 时 $\rank\left(\mathbf{S}\right) \leq n < p$ 故必奇异；当 $\boldsymbol{\Sigma} \succ \mathbf{0}$ 且 $n \geq p$ 时，样本矩阵满行秩的概率为 $1$（奇异集在 $\RR^{p \times n}$ 中勒贝格测度为零），故 $\mathbf{S}$ 几乎必然正定。
:::

::: exercise {#ex-ma-139 title="Wigner 半圆律"}
生成实对称随机矩阵 $\mathbf{W}_n$，其上三角元素相互独立，非对角元服从 $\mathcal{N}\left(0, 1 / n\right)$，对角元服从 $\mathcal{N}\left(0, 2 / n\right)$，下三角由对称性确定。分别取 $n = 100, 500, 1000$：

1. 计算特征值；
2. 绘制经验谱直方图；
3. 与半圆律理论密度 $f\left(x\right) = \frac{1}{2\pi}\sqrt{4 - x^2}$（$\left\lvert x \right\rvert \leq 2$）对比；
4. 分析最大、最小特征值随 $n$ 的变化；
5. 通过重复模拟研究极端特征值的波动。
:::

::: solution {fold="closed"}
随 $n$ 增大，经验谱直方图迅速贴合半圆密度 $f\left(x\right) = \frac{1}{2\pi}\sqrt{4 - x^2}$，极端特征值 $\lambda_{\max} \to 2,\; \lambda_{\min} \to -2$，且中心化并按 $n^{2/3}$ 放大后的最大特征值涨落服从 Tracy–Widom $\mathrm{TW}_1$ 分布。
:::

::: exercise {#ex-ma-140 title="Marchenko–Pastur 律"}
设 $\mathbf{X} \in \RR^{p \times n}$，$X_{ij} \iid \mathcal{N}\left(0, 1\right)$，$\mathbf{S} = \frac{1}{n}\mathbf{X}\mathbf{X}^{\mathsf{T}}$。令 $p = 500$，分别取 $n = 2000, 1000, 500, 250$：

1. 计算维数比 $c = p / n$；
2. 求理论谱区间 $\lambda_{\pm} = \left(1 \pm \sqrt{c}\right)^2$；
3. 计算样本协方差的特征值；
4. 绘制经验谱分布并叠加 Marchenko–Pastur 连续谱密度；
5. 当 $c > 1$ 时验证零特征值的比例；
6. 分析高维协方差估计的病态性。
:::

::: solution {fold="closed"}
维数比 $c = p / n$ 依次为 $0.25, 0.50, 1.00, 2.00$；对应理论谱区间 $\left[\lambda_-, \lambda_+\right]$ 依次为 $\left[0.2500, 2.2500\right]$、$\left[0.0858, 2.9142\right]$、$\left[0, 4.0000\right]$ 与 $\left[0.1716, 5.8284\right]$；当 $c = 2$ 时在零点处存在质量为 $1 - 1 / c = 50\%$ 的点质量原子。高维情形下即便真实协方差为 $\mathbf{I}_p$，样本特征值仍剧烈扩散，导致估计严重病态。
:::

::: exercise {#ex-ma-141 title="高维协方差矩阵的收缩估计"}
生成 $p = 100$ 个相互独立的标准正态变量，样本数 $n = 120$，构造样本协方差 $\mathbf{S}$ 并定义收缩估计 $\mathbf{S}_\alpha = \left(1 - \alpha\right)\mathbf{S} + \alpha\mathbf{I}$。

1. 计算原样本协方差的条件数；
2. 分别取 $\alpha = 0.01, 0.05, 0.1, 0.3, 0.5, 1$ 计算收缩后的条件数；
3. 计算估计误差 $\left\lVert \mathbf{S}_\alpha - \mathbf{I} \right\rVert_{\mathrm{F}}$；
4. 证明 $\lambda_i\left(\mathbf{S}_\alpha\right) = \left(1 - \alpha\right)\lambda_i\left(\mathbf{S}\right) + \alpha$；
5. 重复实验并分析收缩估计的偏差与方差权衡。
:::

::: solution {fold="closed"}
由特征方程立证 $\lambda_i\left(\mathbf{S}_\alpha\right) = \left(1 - \alpha\right)\lambda_i\left(\mathbf{S}\right) + \alpha$。对 $p = 100,\; n = 120$，$c = 5 / 6$ 使得原样本协方差条件数可达数百以上；引入适当 $\alpha$ 将极端特征值拉向 $1$，显著降低条件数与均方误差 $\EE\left[\left\lVert \mathbf{S}_\alpha - \mathbf{I} \right\rVert_{\mathrm{F}}^2\right]$，实现方差减小与偏差引入的最优折中。
:::

::: exercise {#ex-ma-142 title="尖峰协方差模型"}
设真实协方差矩阵为 $\boldsymbol{\Sigma} = \mathbf{I} + \beta\mathbf{v}\mathbf{v}^{\mathsf{T}}$（$\left\lVert \mathbf{v} \right\rVert_2 = 1$），取 $p = 200,\; n = 400$。

1. 求真实协方差的特征值；
2. 分别取 $\beta = 0.1, 0.5, 1, 2, 5$ 生成高斯样本；
3. 计算样本协方差的最大特征值；
4. 计算样本主特征向量 $\hat{\mathbf{v}}$ 与真实方向 $\mathbf{v}$ 的夹角；
5. 绘制 $\beta$ 与 $\left\lvert \mathbf{v}^{\mathsf{T}}\hat{\mathbf{v}} \right\rvert^2$ 的关系曲线；
6. 在标准单尖峰高维模型假设下，结合 BBP 相变分析信号何时能从噪声谱中分离。
:::

::: solution {fold="closed"}
真实特征值为 $1 + \beta$（单重）与 $1$（$p - 1$ 重）。此处 $c = p / n = 0.5$，BBP 相变临界阈值为 $\beta_c = \sqrt{c} \approx 0.7071$：当 $\beta \leq \sqrt{c}$ 时主样本特征值被淹没在噪声谱上界 $\left(1 + \sqrt{c}\right)^2$ 处且 $\left\lvert \mathbf{v}^{\mathsf{T}}\hat{\mathbf{v}} \right\rvert^2 \to 0$；当 $\beta > \sqrt{c}$ 时主特征值跃出至 $\left(1 + \beta\right)\left(1 + c / \beta\right)$，且 $\left\lvert \mathbf{v}^{\mathsf{T}}\hat{\mathbf{v}} \right\rvert^2 \to \left(1 - c / \beta^2\right) / \left(1 + c / \beta\right)$。
:::

::: exercise {#ex-ma-143 title="矩阵集中不等式"}
设 $\mathbf{X}_1, \dots, \mathbf{X}_n \in \CC^{d \times d}$ 为独立的零均值 Hermitian 随机矩阵，几乎必然满足 $\left\lVert \mathbf{X}_i \right\rVert_2 \leq R$。定义 $\displaystyle \mathbf{S}_n = \sum_{i=1}^{n} \mathbf{X}_i$ 与 $\displaystyle v = \left\lVert \sum_{i=1}^{n} \EE\left[\mathbf{X}_i^2\right] \right\rVert_2$。

1. 求 $\EE\left[\mathbf{S}_n\right]$；
2. 推导 $\EE\left[\left\lVert \mathbf{S}_n \right\rVert_{\mathrm{F}}^2\right]$；
3. 用 Markov 不等式构造谱范数的概率上界；
4. 应用矩阵 Bernstein 不等式

$$
\PP\left(\left\lVert \mathbf{S}_n \right\rVert_2 \geq t\right) \leq 2d \exp\left(-\frac{t^2 / 2}{v + Rt / 3}\right);
$$ {numbered=false}

  (5) 比较普通矩方法与矩阵集中不等式的界。
:::

::: solution {fold="closed"}
$\EE\left[\mathbf{S}_n\right] = \mathbf{0}$；利用独立零均值性消去交叉项得 $\displaystyle \EE\left[\left\lVert \mathbf{S}_n \right\rVert_{\mathrm{F}}^2\right] = \sum_{i=1}^{n} \tr\left(\EE\left[\mathbf{X}_i^2\right]\right)$；Markov 不等式仅给出多项式衰减界 $\PP\left(\left\lVert \mathbf{S}_n \right\rVert_2 \geq t\right) \leq \EE\left[\left\lVert \mathbf{S}_n \right\rVert_{\mathrm{F}}^2\right] / t^2$，而矩阵 Bernstein 不等式给出指数尾部衰减且维数依赖仅为对数因子 $\ln\left(2d\right)$。
:::

::: exercise {#ex-ma-144 title="随机矩阵普适性数值研究"}
分别生成具有相同归一化方差的实对称 Wigner 型随机矩阵，其上三角独立元素分别取自高斯分布、Rademacher 分布、均匀分布与方差有限的重尾 Student $t$ 分布。比较：

1. 经验谱分布；
2. 最大特征值；
3. 谱范数；
4. 极端特征值波动；
5. 不同分布下有限维收敛速度；
6. 进一步讨论当元素不满足有限四阶矩等条件时，极端特征值统计可能发生的变化。
:::

::: solution {fold="closed"}
高斯、Rademacher 与均匀分布（有限四阶矩）的经验谱分布均普适收敛于半圆律且边缘特征值趋于 $\pm 2$；当元素取重尾分布且四阶矩发散时，谱主干仍可趋近半圆律，但最大特征值将不再受限于 $2$ 而出现由极端元素主导的离群值。
:::

### 矩阵几何、李群与高级矩阵理论

::: exercise {#ex-ma-145 title="SPD 矩阵流形"}
设 $\mathbf{A} = \diag\left(4, 1\right)$，$\mathbf{B} = \diag\left(1, 9\right)$。

1. 计算 Frobenius 距离 $d_{\mathrm{F}}\left(\mathbf{A}, \mathbf{B}\right) = \left\lVert \mathbf{A} - \mathbf{B} \right\rVert_{\mathrm{F}}$；
2. 计算仿射不变黎曼距离 $d_{\mathrm{R}}\left(\mathbf{A}, \mathbf{B}\right) = \left\lVert \log\left(\mathbf{A}^{-1/2}\mathbf{B}\mathbf{A}^{-1/2}\right) \right\rVert_{\mathrm{F}}$；
3. 求算术平均矩阵；
4. 求调和平均矩阵 $\mathbf{A} ! \mathbf{B} = 2\left(\mathbf{A}^{-1} + \mathbf{B}^{-1}\right)^{-1}$；
5. 求矩阵几何平均 $\mathbf{A} \# \mathbf{B} = \mathbf{A}^{1/2}\left(\mathbf{A}^{-1/2}\mathbf{B}\mathbf{A}^{-1/2}\right)^{1/2}\mathbf{A}^{1/2}$；
6. 验证调和、几何与算术平均之间的 Loewner 序关系。
:::

::: solution {fold="closed"}
$d_{\mathrm{F}}\left(\mathbf{A}, \mathbf{B}\right) = \sqrt{73} \approx 8.544$；$d_{\mathrm{R}}\left(\mathbf{A}, \mathbf{B}\right) = 2\sqrt{\left(\ln 2\right)^2 + \left(\ln 3\right)^2} \approx 2.598$；算术平均 $\frac{1}{2}\left(\mathbf{A} + \mathbf{B}\right) = \diag\left(\frac{5}{2}, 5\right)$，调和平均 $\mathbf{A} ! \mathbf{B} = \diag\left(\frac{8}{5}, \frac{9}{5}\right)$，几何平均 $\mathbf{A} \# \mathbf{B} = \diag\left(2, 3\right)$，严格满足 $\mathbf{A} ! \mathbf{B} \preceq \mathbf{A} \# \mathbf{B} \preceq \frac{1}{2}\left(\mathbf{A} + \mathbf{B}\right)$。
:::

::: exercise {#ex-ma-146 title="SPD 流形测地线"}
设

$$
\mathbf{A} = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 4 & 0 \\ 0 & 1 \end{bmatrix},
$$ {numbered=false}

  考虑测地线 $\gamma\left(t\right) = \mathbf{A}^{1/2}\left(\mathbf{A}^{-1/2}\mathbf{B}\mathbf{A}^{-1/2}\right)^t\mathbf{A}^{1/2}$。

1. 验证 $\gamma\left(0\right) = \mathbf{A}$ 与 $\gamma\left(1\right) = \mathbf{B}$；
2. 证明对所有 $t \in \left[0, 1\right]$ 有 $\gamma\left(t\right) \succ \mathbf{0}$；
3. 计算 $t = 0.25, 0.5, 0.75$ 时的测地线插值；
4. 与线性插值 $\left(1 - t\right)\mathbf{A} + t\mathbf{B}$ 比较；
5. 分析两种插值方式的特征值与行列式演化规律。
:::

::: solution {fold="closed"}
直接代入得 $\gamma\left(0\right) = \mathbf{A}$ 与 $\gamma\left(1\right) = \mathbf{B}$；因 $\mathbf{A}^{-1/2}\mathbf{B}\mathbf{A}^{-1/2} \succ \mathbf{0}$，其任意实幂仍正定，合同变换后 $\gamma\left(t\right) \succ \mathbf{0}$。测地线插值满足对数行列式线性变化 $\det\left(\gamma\left(t\right)\right) = \left(\det\mathbf{A}\right)^{1 - t}\left(\det\mathbf{B}\right)^t$，而线性插值会出现行列式上凸膨胀（swelling 效应）。
:::

::: exercise {#ex-ma-147 title="Stiefel 流形"}
设 Stiefel 流形 $\operatorname{St}\left(n, k\right) = \left\{\mathbf{X} \in \RR^{n \times k} \mid \mathbf{X}^{\mathsf{T}}\mathbf{X} = \mathbf{I}_k\right\}$。

1. 对约束微分推导切空间 $T_{\mathbf{X}}\operatorname{St}\left(n, k\right) = \left\{\mathbf{Z} \in \RR^{n \times k} \mid \mathbf{X}^{\mathsf{T}}\mathbf{Z} + \mathbf{Z}^{\mathsf{T}}\mathbf{X} = \mathbf{0}\right\}$；
2. 求 Stiefel 流形的维数；
3. 在嵌入欧氏度量下，证明任意矩阵 $\mathbf{G}$ 到切空间的正交投影为 $\Pi_{\mathbf{X}}\left(\mathbf{G}\right) = \mathbf{G} - \mathbf{X}\operatorname{sym}\left(\mathbf{X}^{\mathsf{T}}\mathbf{G}\right)$；
4. 说明该投影在带正交约束的黎曼梯度优化中的应用。
:::

::: solution {fold="closed"}
对曲线 $\mathbf{X}\left(t\right)^{\mathsf{T}}\mathbf{X}\left(t\right) = \mathbf{I}_k$ 求导即得切空间条件 $\mathbf{X}^{\mathsf{T}}\mathbf{Z} + \mathbf{Z}^{\mathsf{T}}\mathbf{X} = \mathbf{0}$；该对称矩阵约束提供 $k\left(k + 1\right) / 2$ 个独立方程，故 $\dim\operatorname{St}\left(n, k\right) = nk - k\left(k + 1\right) / 2$。法空间为 $\left\{\mathbf{X}\mathbf{S} \mid \mathbf{S} = \mathbf{S}^{\mathsf{T}}\right\}$，将 $\mathbf{G}$ 分解为切部与法部立得正交投影 $\Pi_{\mathbf{X}}\left(\mathbf{G}\right) = \mathbf{G} - \mathbf{X}\operatorname{sym}\left(\mathbf{X}^{\mathsf{T}}\mathbf{G}\right)$，它是黎曼梯度下降的梯度投影步。
:::

::: exercise {#ex-ma-148 title="Grassmann 流形与主角"}
设两个二维子空间分别由下列矩阵的列张成：

$$
\mathbf{U} = \begin{bmatrix}
      1 & 0 \\
      0 & 1 \\
      0 & 0 \\
      0 & 0
    \end{bmatrix}, \qquad
    \mathbf{V} = \begin{bmatrix}
      \cos\alpha & 0 \\
      0 & \cos\beta \\
      \sin\alpha & 0 \\
      0 & \sin\beta
    \end{bmatrix}, \qquad
    \alpha = \frac{\pi}{6}, \quad \beta = \frac{\pi}{3}.
$$ {numbered=false}

1. 验证 $\mathbf{U}, \mathbf{V}$ 均具有标准正交列；
2. 求 $\mathbf{U}^{\mathsf{T}}\mathbf{V}$ 的奇异值；
3. 求两子空间的主角（Principal Angles）；
4. 求正交投影矩阵 $\mathbf{P}_{\mathbf{U}}, \mathbf{P}_{\mathbf{V}}$；
5. 计算 $\left\lVert \mathbf{P}_{\mathbf{U}} - \mathbf{P}_{\mathbf{V}} \right\rVert_{\mathrm{F}}$；
6. 讨论 Grassmann 测地距离与子空间投影距离之间的联系。
:::

::: solution {fold="closed"}
直接验证 $\mathbf{U}^{\mathsf{T}}\mathbf{U} = \mathbf{V}^{\mathsf{T}}\mathbf{V} = \mathbf{I}_2$；$\mathbf{U}^{\mathsf{T}}\mathbf{V} = \diag\left(\cos\frac{\pi}{6}, \cos\frac{\pi}{3}\right) = \diag\left(\frac{\sqrt{3}}{2}, \frac{1}{2}\right)$，奇异值为 $\frac{\sqrt{3}}{2}, \frac{1}{2}$，故主角为 $\theta_1 = \frac{\pi}{6},\; \theta_2 = \frac{\pi}{3}$；投影矩阵 Frobenius 距离 $\left\lVert \mathbf{P}_{\mathbf{U}} - \mathbf{P}_{\mathbf{V}} \right\rVert_{\mathrm{F}} = \sqrt{2\left(\sin^2\theta_1 + \sin^2\theta_2\right)} = \sqrt{2}$，而 Grassmann 测地距离为 $\sqrt{\theta_1^2 + \theta_2^2} = \frac{\sqrt{5}\pi}{6}$。
:::

::: exercise {#ex-ma-149 title="矩阵李群 SO(3)"}
设反对称矩阵

$$
\boldsymbol{\Omega} = \begin{bmatrix}
      0 & -\omega_3 & \omega_2 \\
      \omega_3 & 0 & -\omega_1 \\
      -\omega_2 & \omega_1 & 0
    \end{bmatrix}, \qquad
    \boldsymbol{\omega} = \left(\omega_1, \omega_2, \omega_3\right)^{\mathsf{T}}.
$$ {numbered=false}

1. 证明 $\mathrm{e}^{t\boldsymbol{\Omega}} \in \mathrm{SO}\left(3\right)$；
2. 证明 $\boldsymbol{\Omega}^3 = -\left\lVert \boldsymbol{\omega} \right\rVert_2^2\boldsymbol{\Omega}$；
3. 由矩阵指数级数推导 Rodrigues 旋转公式

$$
\mathrm{e}^{t\boldsymbol{\Omega}} = \mathbf{I} + \frac{\sin\left(t\left\lVert \boldsymbol{\omega} \right\rVert_2\right)}{\left\lVert \boldsymbol{\omega} \right\rVert_2}\boldsymbol{\Omega} + \frac{1 - \cos\left(t\left\lVert \boldsymbol{\omega} \right\rVert_2\right)}{\left\lVert \boldsymbol{\omega} \right\rVert_2^2}\boldsymbol{\Omega}^2
$$ {numbered=false}

  （零角速度按连续极限处理）；(4) 对 $\boldsymbol{\omega} = \left(1, 2, 3\right)^{\mathsf{T}}$，求 $t = 1$ 时的旋转矩阵。
:::

::: solution {fold="closed"}
因 $\boldsymbol{\Omega}^{\mathsf{T}} = -\boldsymbol{\Omega}$，有 $\left(\mathrm{e}^{t\boldsymbol{\Omega}}\right)^{\mathsf{T}}\mathrm{e}^{t\boldsymbol{\Omega}} = \mathrm{e}^{-t\boldsymbol{\Omega}}\mathrm{e}^{t\boldsymbol{\Omega}} = \mathbf{I}$ 且 $\det\left(\mathrm{e}^{t\boldsymbol{\Omega}}\right) = \mathrm{e}^{t\tr\left(\boldsymbol{\Omega}\right)} = 1$，故 $\mathrm{e}^{t\boldsymbol{\Omega}} \in \mathrm{SO}\left(3\right)$；由 Cayley–Hamilton 定理得特征方程 $\lambda^3 + \left\lVert \boldsymbol{\omega} \right\rVert_2^2\lambda = 0$，即 $\boldsymbol{\Omega}^3 = -\left\lVert \boldsymbol{\omega} \right\rVert_2^2\boldsymbol{\Omega}$，代入指数级数按奇偶次幂合并即证 Rodrigues 公式；对 $\boldsymbol{\omega} = \left(1, 2, 3\right)^{\mathsf{T}}$（$\left\lVert \boldsymbol{\omega} \right\rVert_2 = \sqrt{14}$）与 $t = 1$ 代入公式即得对应三维旋转矩阵。
:::

::: exercise {#ex-ma-150 title="李代数与交换子"}
设

$$
\mathbf{A} = \begin{bmatrix}
      0 & -1 & 0 \\
      1 & 0 & 0 \\
      0 & 0 & 0
    \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix}
      0 & 0 & 0 \\
      0 & 0 & -1 \\
      0 & 1 & 0
    \end{bmatrix}.
$$ {numbered=false}

1. 求交换子 $\left[\mathbf{A}, \mathbf{B}\right]$；
2. 验证 $\left[\mathbf{A}, \mathbf{B}\right] \in \mathfrak{so}\left(3\right)$；
3. 求 $\left[\mathbf{A}, \left[\mathbf{A}, \mathbf{B}\right]\right]$；
4. 证明矩阵交换子满足 Jacobi 恒等式 $\left[\mathbf{A}, \left[\mathbf{B}, \mathbf{C}\right]\right] + \left[\mathbf{B}, \left[\mathbf{C}, \mathbf{A}\right]\right] + \left[\mathbf{C}, \left[\mathbf{A}, \mathbf{B}\right]\right] = \mathbf{0}$；
5. 用 BCH 公式分析两次微小三维旋转的非交换性。
:::

::: solution {fold="closed"}
计算得 $\left[\mathbf{A}, \mathbf{B}\right] = \left[\begin{smallmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ -1 & 0 & 0 \end{smallmatrix}\right] \in \mathfrak{so}\left(3\right)$，$\left[\mathbf{A}, \left[\mathbf{A}, \mathbf{B}\right]\right] = -\mathbf{B}$；将 Jacobi 恒等式左端全部 $12$ 项展开逐对抵消即证。由 BCH 公式，两次微小旋转的先后次序差异在二阶项由 $\left[\mathbf{A}, \mathbf{B}\right]$ 控制，对应绕第三正交轴的微小旋转。
:::

::: exercise {#ex-ma-151 title="数值域与数值半径"}
定义矩阵数值域 $W\left(\mathbf{A}\right) = \left\{\mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} \mid \left\lVert \mathbf{x} \right\rVert_2 = 1\right\}$ 与数值半径 $w\left(\mathbf{A}\right) = \max_{\left\lVert \mathbf{x} \right\rVert_2 = 1} \left\lvert \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} \right\rvert$。设

$$
\mathbf{A} = \begin{bmatrix} 0 & 2 \\ 0 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 求 $\sigma\left(\mathbf{A}\right)$；
2. 求 $W\left(\mathbf{A}\right)$；
3. 求 $w\left(\mathbf{A}\right)$；
4. 验证 $\rho\left(\mathbf{A}\right) \leq w\left(\mathbf{A}\right) \leq \left\lVert \mathbf{A} \right\rVert_2$；
5. 证明一般复方阵满足 $\frac{1}{2}\left\lVert \mathbf{A} \right\rVert_2 \leq w\left(\mathbf{A}\right)$；
6. 结合 Toeplitz–Hausdorff 定理，证明二阶矩阵数值域的凸性。
:::

::: solution {fold="closed"}
$\sigma\left(\mathbf{A}\right) = \left\{0\right\}$；对 $\mathbf{x} = \left(x_1, x_2\right)^{\mathsf{T}}$（$\left\lvert x_1 \right\rvert^2 + \left\lvert x_2 \right\rvert^2 = 1$），$\mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} = 2\overline{x}_1 x_2$ 扫遍复平面闭单位圆盘 $\left\{z \in \CC \mid \left\lvert z \right\rvert \leq 1\right\}$，故 $w\left(\mathbf{A}\right) = 1$，满足 $0 = \rho\left(\mathbf{A}\right) \leq w\left(\mathbf{A}\right) = 1 \leq \left\lVert \mathbf{A} \right\rVert_2 = 2$。一般地，对任意单位向量 $\mathbf{x}, \mathbf{y}$ 用极化恒等式展开 $\mathbf{y}^{\mathrm{H}}\mathbf{A}\mathbf{x}$ 即证 $\left\lVert \mathbf{A} \right\rVert_2 \leq 2w\left(\mathbf{A}\right)$；二阶矩阵经酉 Schur 三角化后数值域为以两特征值为焦点的实心椭圆（含退化圆盘与线段），故必凸。
:::

::: exercise {#ex-ma-152 title="矩阵交换与非交换函数演算"}
设 $\mathbf{A}, \mathbf{B}$ 为 Hermitian 矩阵。

1. 证明若 $\mathbf{A}\mathbf{B} = \mathbf{B}\mathbf{A}$，则可同时利用标量函数演算计算 $f\left(\mathbf{A}\right), g\left(\mathbf{B}\right)$；
2. 证明在可交换条件下，$\mathbf{A} \succeq \mathbf{B} \succeq \mathbf{0}$ 可推出对任意 $p > 0$ 有 $\mathbf{A}^p \succeq \mathbf{B}^p$；
3. 说明为何非交换时该结论不能对任意 $p > 0$ 成立；
4. 利用积分表示

$$
\log\mathbf{A} = \int_0^\infty \left(\frac{1}{1 + t}\mathbf{I} - \left(\mathbf{A} + t\mathbf{I}\right)^{-1}\right)\dif t
$$ {numbered=false}

  证明正定矩阵上的对数函数为算子单调函数；(5) 进一步利用该积分表示证明对数函数的算子凹性。
:::

::: solution {fold="closed"}
可交换 Hermitian 矩阵可同时酉对角化，函数演算退化为对角特征值的独立标量运算，从而 $\mathbf{A} \succeq \mathbf{B} \succeq \mathbf{0} \implies \lambda_i\left(\mathbf{A}\right) \geq \lambda_i\left(\mathbf{B}\right) \geq 0 \implies \mathbf{A}^p \succeq \mathbf{B}^p$；非交换时反例见@ref(ex-ma-71)。由求逆反序性 $\mathbf{A} \succeq \mathbf{B} \succ \mathbf{0} \implies \left(\mathbf{A} + t\mathbf{I}\right)^{-1} \preceq \left(\mathbf{B} + t\mathbf{I}\right)^{-1}$ 代入积分表示立得 $\log$ 算子单调；结合求逆的算子凸性 $\left(\left(1 - \theta\right)\mathbf{X} + \theta\mathbf{Y}\right)^{-1} \preceq \left(1 - \theta\right)\mathbf{X}^{-1} + \theta\mathbf{Y}^{-1}$ 即证 $\log$ 算子凹性。
:::

### 综合应用与数值建模

::: exercise {#ex-ma-153 title="PCA 与 SVD 降维"}
给定四个二维样本点构成的数据矩阵

$$
\mathbf{X} = \begin{bmatrix}
      2 & 1 \\
      1 & 2 \\
      -2 & -1 \\
      -1 & -2
    \end{bmatrix}.
$$ {numbered=false}

1. 计算样本均值；
2. 构造中心化数据矩阵；
3. 求样本协方差矩阵 $\mathbf{S} = \frac{1}{n - 1}\mathbf{X}^{\mathsf{T}}\mathbf{X}$；
4. 求第一、第二主成分方向；
5. 计算解释方差比；
6. 将数据降至一维；
7. 用第一主成分重建原数据；
8. 求重建误差；
9. 使用 SVD 重新完成 PCA 并证明两种方法等价。
:::

::: solution {fold="closed"}
样本均值为 $\mathbf{0}$，无需额外中心化；样本协方差矩阵 $\mathbf{S} = \frac{1}{3}\left[\begin{smallmatrix} 10 & 8 \\ 8 & 10 \end{smallmatrix}\right]$，特征值 $\lambda_1 = 6,\; \lambda_2 = \frac{2}{3}$；主成分方向为 $\mathbf{v}_1 = \frac{1}{\sqrt{2}}\left(1, 1\right)^{\mathsf{T}}$ 与 $\mathbf{v}_2 = \frac{1}{\sqrt{2}}\left(1, -1\right)^{\mathsf{T}}$；第一主成分解释方差比为 $6 / \left(6 + \frac{2}{3}\right) = 90\%$；一维投影得分 $\left(\frac{3}{\sqrt{2}}, \frac{3}{\sqrt{2}}, -\frac{3}{\sqrt{2}}, -\frac{3}{\sqrt{2}}\right)^{\mathsf{T}}$；秩 $1$ 重建 Frobenius 误差为 $\sqrt{3\lambda_2} = \sqrt{2}$。对 $\mathbf{X} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$ 有 $\mathbf{S} = \frac{1}{n - 1}\mathbf{V}\boldsymbol{\Sigma}^2\mathbf{V}^{\mathsf{T}}$，与 SVD 等价。
:::

::: exercise {#ex-ma-154 title="金融数学与投资组合矩阵分析"}
设三种资产的年化期望收益向量与协方差矩阵分别为

$$
\boldsymbol{\mu} = \begin{bmatrix} 0.08 \\ 0.12 \\ 0.15 \end{bmatrix}, \qquad
    \boldsymbol{\Sigma} = \begin{bmatrix}
      0.04 & 0.006 & 0.008 \\
      0.006 & 0.09 & 0.01 \\
      0.008 & 0.01 & 0.16
    \end{bmatrix}.
$$ {numbered=false}

1. 判断 $\boldsymbol{\Sigma}$ 是否正定；
2. 求其特征值与条件数；
3. 求相关系数矩阵；
4. 计算等权重组合的期望收益与方差；
5. 在允许负权重条件下求全局最小方差组合（$\min_{\mathbf{w}} \mathbf{w}^{\mathsf{T}}\boldsymbol{\Sigma}\mathbf{w}$，$\mathbf{1}^{\mathsf{T}}\mathbf{w} = 1$）；
6. 加入目标收益约束 $\mathbf{w}^{\mathsf{T}}\boldsymbol{\mu} = 0.11$，推导并求解 KKT 方程；
7. 对多组目标收益率求解并绘制有效前沿；
8. 加入非卖空约束 $w_i \geq 0$ 并比较结果；
9. 对协方差矩阵施以小扰动并分析权重敏感性；
10. 使用协方差收缩或岭正则化改善稳定性。
:::

::: solution {fold="closed"}
$\boldsymbol{\Sigma}$ 对角占优且主子式全正故正定；等权组合期望收益 $11.67\%$、方差约 $0.0376$；全局最小方差解 $\mathbf{w}_{\mathrm{GMV}} = \boldsymbol{\Sigma}^{-1}\mathbf{1} / \left(\mathbf{1}^{\mathsf{T}}\boldsymbol{\Sigma}^{-1}\mathbf{1}\right) = \left(0.625, 0.25, 0.125\right)^{\mathsf{T}}$；带收益约束时 KKT 系统为 $\left[\begin{smallmatrix} 2\boldsymbol{\Sigma} & -\boldsymbol{\mu} & -\mathbf{1} \\ \boldsymbol{\mu}^{\mathsf{T}} & 0 & 0 \\ \mathbf{1}^{\mathsf{T}} & 0 & 0 \end{smallmatrix}\right]\left[\begin{smallmatrix} \mathbf{w} \\ \lambda \\ \gamma \end{smallmatrix}\right] = \left[\begin{smallmatrix} \mathbf{0} \\ 0.11 \\ 1 \end{smallmatrix}\right]$；加入 $w_i \geq 0$ 与协方差收缩可显著降低最优权重对输入估计噪声的敏感性。
:::

::: exercise {#ex-ma-155 title="多元高斯分布与协方差估计"}
设随机向量 $\mathbf{X} \sim \mathcal{N}\left(\boldsymbol{\mu}, \boldsymbol{\Sigma}\right)$，其中

$$
\boldsymbol{\mu} = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}, \qquad
    \boldsymbol{\Sigma} = \begin{bmatrix}
      4 & 2 & 1 \\
      2 & 3 & 1 \\
      1 & 1 & 2
    \end{bmatrix}.
$$ {numbered=false}

1. 判断 $\boldsymbol{\Sigma}$ 的正定性；
2. 求其 Cholesky 分解；
3. 求密度函数的归一化常数；
4. 求 $\mathbf{x} = \left(2, 3, 1\right)^{\mathsf{T}}$ 到均值的马氏距离；
5. 计算给定 $X_1 = 2,\; X_2 = 3$ 时 $X_3$ 的条件分布；
6. 证明条件协方差可表示为 Schur 补；
7. 构造白化变换；
8. 利用 Cholesky 分解生成 $10000$ 个随机样本；
9. 推导高斯协方差矩阵的最大似然估计；
10. 比较真实协方差与样本估计矩阵的谱结构。
:::

::: solution {fold="closed"}
$\det\left(\boldsymbol{\Sigma}\right) = 13 > 0$，顺序主子式为 $4, 8, 13$，故正定；Cholesky 因子为 $\mathbf{L} = \left[\begin{smallmatrix} 2 & 0 & 0 \\ 1 & \sqrt{2} & 0 \\ \frac{1}{2} & \frac{1}{2\sqrt{2}} & \frac{\sqrt{13}}{2\sqrt{2}} \end{smallmatrix}\right]$；归一化常数为 $\left(2\pi\right)^{-3/2} 13^{-1/2}$；给定 $X_1 = 2,\; X_2 = 3$ 时 $X_3$ 的条件分布为 $\mathcal{N}\left(\frac{27}{8}, \frac{13}{8}\right)$，其中条件方差 $\frac{13}{8}$ 恰为 $\boldsymbol{\Sigma}$ 关于左上 $2 \times 2$ 块的 Schur 补；白化变换可取 $\mathbf{L}^{-1}\left(\mathbf{X} - \boldsymbol{\mu}\right)$；高斯极大似然估计为 $\displaystyle \hat{\boldsymbol{\Sigma}}_{\mathrm{MLE}} = \frac{1}{n}\sum_{i=1}^{n} \left(\mathbf{x}_i - \bar{\mathbf{x}}\right)\left(\mathbf{x}_i - \bar{\mathbf{x}}\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-ma-156 title="耦合振动系统与广义特征值"}
考虑三自由度机械振动系统 $\mathbf{M}\ddot{\mathbf{x}} + \mathbf{K}\mathbf{x} = \mathbf{0}$，其中

$$
\mathbf{M} = \begin{bmatrix}
      2 & 0 & 0 \\
      0 & 1 & 0 \\
      0 & 0 & 3
    \end{bmatrix}, \qquad
    \mathbf{K} = \begin{bmatrix}
      4 & -1 & 0 \\
      -1 & 3 & -1 \\
      0 & -1 & 2
    \end{bmatrix}.
$$ {numbered=false}

1. 证明质量矩阵与刚度矩阵均正定；
2. 建立广义特征值问题 $\mathbf{K}\mathbf{v} = \omega^2\mathbf{M}\mathbf{v}$；
3. 求系统全部固有频率；
4. 求质量归一化振型；
5. 构造模态变换矩阵 $\boldsymbol{\Phi}$ 使 $\boldsymbol{\Phi}^{\mathsf{T}}\mathbf{M}\boldsymbol{\Phi} = \mathbf{I}$ 且 $\boldsymbol{\Phi}^{\mathsf{T}}\mathbf{K}\boldsymbol{\Phi} = \boldsymbol{\Lambda}$；
6. 利用模态分解解耦微分方程；
7. 对初值 $\mathbf{x}\left(0\right) = \left(1, 0, 0\right)^{\mathsf{T}},\; \dot{\mathbf{x}}\left(0\right) = \mathbf{0}$ 求时间响应；
8. 加入比例阻尼矩阵 $\mathbf{C} = 0.1\mathbf{M} + 0.05\mathbf{K}$，分析模态阻尼与稳定性。
:::

::: solution {fold="closed"}
$\mathbf{M}$ 对角元全正且 $\mathbf{K}$ 严格对角占优对称，故均正定；化为标准对称问题 $\mathbf{M}^{-1/2}\mathbf{K}\mathbf{M}^{-1/2}\mathbf{y} = \omega^2\mathbf{y}$ 求得三个正广义特征值 $\omega^2 \in \left\{2,\; \left(11 \pm \sqrt{67}\right) / 6\right\}$（固有频率 $\omega \approx 0.6849,\; 1.4142,\; 1.7882$）；令 $\mathbf{x} = \boldsymbol{\Phi}\mathbf{q}$ 解耦为独立振子 $\ddot{q}_k + \omega_k^2 q_k = 0$；加入 Rayleigh 比例阻尼 $\mathbf{C} = 0.1\mathbf{M} + 0.05\mathbf{K}$ 后模态仍完全解耦，各模态阻尼项系数为 $0.1 + 0.05\omega_k^2 > 0$，系统渐近稳定。
:::

::: exercise {#ex-ma-157 title="Kalman 滤波与矩阵递推"}
考虑二维线性高斯状态空间模型 $\mathbf{x}_{k+1} = \mathbf{A}\mathbf{x}_k + \mathbf{w}_k$，$y_k = \mathbf{H}\mathbf{x}_k + v_k$，其中过程噪声与观测噪声独立零均值高斯分布，且

$$
\mathbf{A} = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}, \quad
    \mathbf{H} = \begin{bmatrix} 1 & 0 \end{bmatrix}, \quad
    \mathbf{Q} = \begin{bmatrix} 0.1 & 0 \\ 0 & 0.1 \end{bmatrix}, \quad
    R = 0.5.
$$ {numbered=false}

  初始估计 $\hat{\mathbf{x}}_0 = \left(0, 1\right)^{\mathsf{T}}$，$\mathbf{P}_0 = \mathbf{I}_2$，连续观测值为 $y_1 = 1.2,\; y_2 = 2.1,\; y_3 = 2.9$。

1. 完成第一次状态预测；
2. 计算预测协方差；
3. 计算 Kalman 增益；
4. 完成状态更新；
5. 用 Joseph 形式更新协方差；
6. 完成其余两次滤波；
7. 验证协方差矩阵始终半正定；
8. 模拟 $100$ 步状态估计；
9. 调整 $\mathbf{Q}, R$ 研究滤波器对过程与观测噪声的敏感性。
:::

::: solution {fold="closed"}
首次预测 $\hat{\mathbf{x}}_{1 \mid 0} = \left(1, 1\right)^{\mathsf{T}}$，$\mathbf{P}_{1 \mid 0} = \left[\begin{smallmatrix} 2.1 & 1 \\ 1 & 1.1 \end{smallmatrix}\right]$；新息方差 $S_1 = 2.6$，Kalman 增益 $\mathbf{K}_1 = \left(\frac{21}{26}, \frac{10}{26}\right)^{\mathsf{T}}$；状态更新 $\hat{\mathbf{x}}_{1 \mid 1} \approx \left(1.1615, 1.0769\right)^{\mathsf{T}}$；Joseph 形式 $\mathbf{P}_{k \mid k} = \left(\mathbf{I} - \mathbf{K}_k\mathbf{H}\right)\mathbf{P}_{k \mid k-1}\left(\mathbf{I} - \mathbf{K}_k\mathbf{H}\right)^{\mathsf{T}} + \mathbf{K}_k R \mathbf{K}_k^{\mathsf{T}}$ 表现为两半正定项之和，数值上天然保持对称半正定。
:::

::: exercise {#ex-ma-158 title="半正定规划与最近相关矩阵"}
给定对称矩阵

$$
\mathbf{A} = \begin{bmatrix}
      1 & 0.9 & 0.9 \\
      0.9 & 1 & -0.9 \\
      0.9 & -0.9 & 1
    \end{bmatrix}.
$$ {numbered=false}

1. 判断 $\mathbf{A}$ 是否为合法相关系数矩阵；
2. 求全部特征值；
3. 用特征值截断构造最近半正定矩阵；
4. 检查截断后矩阵的对角元素是否仍为 $1$；
5. 建立最近相关矩阵优化问题 $\min_{\mathbf{X}} \left\lVert \mathbf{X} - \mathbf{A} \right\rVert_{\mathrm{F}}^2$（约束 $\mathbf{X} \succeq \mathbf{0},\; X_{ii} = 1$）；
6. 使用 CVXPY 求解；
7. 使用带 Dykstra 修正的交替投影法（在半正定锥与单位对角线集合间交替投影）求解；
8. 比较两种方法的目标值、运行时间与收敛误差；
9. 将问题推广到 $100$ 阶矩阵。
:::

::: solution {fold="closed"}
$\mathbf{A}$ 的特征值为 $1.9, 1.9, -0.8$，因存在负特征值而不半正定，故不是合法相关系数矩阵；直接截断负特征值所得最近半正定矩阵的对角元将偏离 $1$；通过 CVXPY 求解 SDP 或采用 Higham 带 Dykstra 修正的交替投影法，可精确求得最近合法相关系数矩阵，且后者更适合扩展至高维 $n = 100$ 规模。
:::

::: exercise {#ex-ma-159 title="深度学习中的矩阵谱分析"}
考虑深度线性神经网络 $\mathbf{y} = \mathbf{W}_L\mathbf{W}_{L-1}\cdots\mathbf{W}_1\mathbf{x}$。

1. 推导输出关于输入的雅可比矩阵；
2. 证明 $\displaystyle \left\lVert \frac{\partial \mathbf{y}}{\partial \mathbf{x}} \right\rVert_2 \leq \prod_{i=1}^{L} \left\lVert \mathbf{W}_i \right\rVert_2$；
3. 当各 $\mathbf{W}_i$ 为方阵时，推导最小奇异值的乘积下界；
4. 分别采用高斯初始化、正交初始化与谱归一化，对深度 $L = 5, 10, 20, 50$、宽度 $100$ 的网络计算总雅可比矩阵的奇异值分布并分析梯度消失与爆炸现象；
5. 对某权重矩阵作截断 SVD，并构造低秩更新 $\mathbf{W}' = \mathbf{W} + \mathbf{B}\mathbf{A}$ 研究秩与表达能力的关系；
6. 将实验推广到带 ReLU 激活函数的网络。
:::

::: solution {fold="closed"}
雅可比矩阵为 $\frac{\partial \mathbf{y}}{\partial \mathbf{x}} = \mathbf{W}_L\cdots\mathbf{W}_1$，由谱范数次乘性立得上界，由 $\sigma_{\min}\left(\mathbf{A}\mathbf{B}\right) \geq \sigma_{\min}\left(\mathbf{A}\right)\sigma_{\min}\left(\mathbf{B}\right)$ 得方阵情形下界 $\displaystyle \prod_{i=1}^{L} \sigma_{\min}\left(\mathbf{W}_i\right)$。普通高斯初始化易导致奇异值随深度 $L$ 指数级坍塌或爆炸；正交初始化保持全部奇异值为 $1$，谱归一化控制最大奇异值不超过 $1$；低秩更新 $\mathbf{W}' = \mathbf{W} + \mathbf{B}\mathbf{A}$ 将增量限制在至多 $r$ 维子空间内。
:::

::: exercise {#ex-ma-160 title="矩阵分析综合计算研究项目"}
生成 $n = 200$ 阶对称正定病态矩阵 $\mathbf{A} = \mathbf{Q}\boldsymbol{\Lambda}\mathbf{Q}^{\mathsf{T}}$，其中 $\mathbf{Q}$ 为随机正交矩阵，$\boldsymbol{\Lambda} = \diag\left(10^{-8i / 199}\right)_{i=0}^{199}$；令 $\mathbf{x}_{\mathrm{true}} = \mathbf{1}$，构造带噪右端项 $\mathbf{b} = \mathbf{A}\mathbf{x}_{\mathrm{true}} + \boldsymbol{\varepsilon}$（$\boldsymbol{\varepsilon}$ 为小幅高斯噪声）。依次完成以下六部分综合数值研究：

1. 谱与结构分析：计算特征值、奇异值、各类矩阵范数、条件数、数值秩与基于奇异值归一化熵的有效秩，绘制特征值衰减曲线；
2. 矩阵分解：分别计算 LU、QR、Cholesky、SVD 与极分解，比较重建误差与运行时间；
3. 线性系统求解：分别用显式求逆、LU、Cholesky、CG 与 PCG 求解，比较前向与后向误差并分析病态性影响；
4. 正则化：使用截断 SVD 与 Tikhonov 正则化求解，分析误差随截断秩与正则化参数的变化；
5. 扰动理论：构造谱范数为 $10^{-10}, 10^{-8}, 10^{-6}, 10^{-4}$ 的对称扰动 $\mathbf{E}$，对比实际特征值变化与 Weyl 上界、考察正定性保持条件并用 Davis–Kahan 定理分析主特征子空间扰动；
6. 综合总结：归纳各方法的适用条件，分析数值误差、观测噪声与计算成本的权衡规律。
:::

::: solution {fold="closed"}
综合研究要点：$\kappa_2\left(\mathbf{A}\right) = 10^8$，基于奇异值归一化分布 $\displaystyle p_i = \sigma_i / \sum_j \sigma_j$ 的熵有效秩为 $\displaystyle \exp\left(-\sum_i p_i \ln p_i\right)$；双精度下直接求逆受病态与观测噪声双重放大，截断 SVD 与 Tikhonov 正则化通过抑制小奇异值方向的噪声放大可显著改善前向误差；对称扰动 $\left\lVert \mathbf{E} \right\rVert_2 \geq \lambda_{\min}\left(\mathbf{A}\right) = 10^{-8}$ 时即可能破坏正定性，且主子空间稳定性由 Davis–Kahan 谱间隔控制。
:::
