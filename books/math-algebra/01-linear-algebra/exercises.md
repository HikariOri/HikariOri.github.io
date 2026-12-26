---
id: ch-la-exercises
title: "线性代数综合习题与参考答案"
---

# 线性代数综合习题与参考答案

## 综合习题 {#sec-la-exercises}

本章保留 17 个专题的 136 道习题。答案默认折叠。除特别说明外，向量均为列向量，矩阵元素为实数。

| 阅读阶段 | 建议先做 | 核对重点 |
| --- | --- | --- |
| 消元与换基 | @ref(ex-la-49)、@ref(ex-la-37)、@ref(ex-la-38) | 把解代回原方程，分清过渡矩阵的方向 |
| 投影与谱 | @ref(ex-la-56)、@ref(ex-la-58)、@ref(ex-la-81) | 检查正交条件和独立方向的个数 |
| 数值与数据 | @ref(ex-la-90)、@ref(ex-la-96)、@ref(ex-la-114) | 区分相对误差、残差与重构误差 |

### 向量与基础运算

::: exercise {#ex-la-1 title="向量基础运算"}
已知 $\mathbf{a} = \left(2, -1, 3\right)^{\mathsf{T}}$，$\mathbf{b} = \left(1, 4, -2\right)^{\mathsf{T}}$，求 $\mathbf{a} + \mathbf{b}$、$\mathbf{a} - \mathbf{b}$、$2\mathbf{a} - 3\mathbf{b}$ 与 $\mathbf{a}^{\mathsf{T}} \mathbf{b}$。
:::

::: solution {fold="closed"}
$\mathbf{a} + \mathbf{b} = \left(3, 3, 1\right)^{\mathsf{T}}$，$\mathbf{a} - \mathbf{b} = \left(1, -5, 5\right)^{\mathsf{T}}$，$2\mathbf{a} - 3\mathbf{b} = \left(1, -14, 12\right)^{\mathsf{T}}$，$\mathbf{a}^{\mathsf{T}} \mathbf{b} = -8$。
:::

::: exercise {#ex-la-2 title="向量范数"}
已知 $\mathbf{x} = \left(-3, 4, 0, -2\right)^{\mathsf{T}}$，计算 $\left\lVert \mathbf{x} \right\rVert_0$、$\left\lVert \mathbf{x} \right\rVert_1$、$\left\lVert \mathbf{x} \right\rVert_2$、$\left\lVert \mathbf{x} \right\rVert_3$、$\left\lVert \mathbf{x} \right\rVert_\infty$，求其单位化向量，并说明为什么 $L_0$ 不是真正的范数。
:::

::: solution {fold="closed"}
$\left\lVert \mathbf{x} \right\rVert_0 = 3$，$\left\lVert \mathbf{x} \right\rVert_1 = 9$，$\left\lVert \mathbf{x} \right\rVert_2 = \sqrt{29}$，$\left\lVert \mathbf{x} \right\rVert_3 = \sqrt[3]{99}$，$\left\lVert \mathbf{x} \right\rVert_\infty = 4$；单位化向量为 $\mathbf{x} / \sqrt{29}$。$L_0$ 不满足绝对齐次性（对非零 $\alpha \neq \pm 1$ 有 $\left\lVert \alpha \mathbf{x} \right\rVert_0 = \left\lVert \mathbf{x} \right\rVert_0 \neq \left\lvert \alpha \right\rvert\left\lVert \mathbf{x} \right\rVert_0$），故不是真正的范数。
:::

::: exercise {#ex-la-3 title="点积与夹角"}
已知 $\mathbf{a} = \left(1, 2, 2\right)^{\mathsf{T}}$，$\mathbf{b} = \left(2, 1, -2\right)^{\mathsf{T}}$，求两向量的长度、夹角与余弦相似度，并判断它们是否正交。
:::

::: solution {fold="closed"}
两向量长度均为 $3$，点积为 $0$，余弦相似度为 $0$，夹角为 $90^\circ$，两向量正交。
:::

::: exercise {#ex-la-4 title="三维叉积"}
已知 $\mathbf{a} = \left(1, 2, 3\right)^{\mathsf{T}}$，$\mathbf{b} = \left(2, -1, 1\right)^{\mathsf{T}}$，求 $\mathbf{a} \times \mathbf{b}$，验证结果与两个原始向量均正交，并计算它们张成的平行四边形及三角形的面积。
:::

::: solution {fold="closed"}
$\mathbf{a} \times \mathbf{b} = \left(5, 5, -5\right)^{\mathsf{T}}$，与 $\mathbf{a}, \mathbf{b}$ 点积均为 $0$；平行四边形面积为 $5\sqrt{3}$，三角形面积为 $\frac{5\sqrt{3}}{2}$。
:::

::: exercise {#ex-la-5 title="向量投影"}
已知 $\mathbf{a} = \left(3, 4\right)^{\mathsf{T}}$，$\mathbf{b} = \left(1, 2\right)^{\mathsf{T}}$，求 $\mathbf{a}$ 在 $\mathbf{b}$ 方向上的正交投影，以及垂直于 $\mathbf{b}$ 的剩余分量。
:::

::: solution {fold="closed"}
平行分量 $\mathbf{a}_{\parallel} = \left(\frac{11}{5}, \frac{22}{5}\right)^{\mathsf{T}}$，垂直分量 $\mathbf{a}_{\perp} = \left(\frac{4}{5}, -\frac{2}{5}\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-la-6 title="外积与 Hadamard 积"}
给定 $\mathbf{u} = \left(1, 2, 3\right)^{\mathsf{T}}$，$\mathbf{v} = \left(4, -1, 2\right)^{\mathsf{T}}$，分别计算 $\mathbf{u}^{\mathsf{T}} \mathbf{v}$、$\mathbf{u}\mathbf{v}^{\mathsf{T}}$、$\mathbf{u} \odot \mathbf{v}$，说明三种运算结果的形状，并求外积矩阵的秩。
:::

::: solution {fold="closed"}
$\mathbf{u}^{\mathsf{T}} \mathbf{v} = 8$（标量），$\mathbf{u} \odot \mathbf{v} = \left(4, -2, 6\right)^{\mathsf{T}}$（$3 \times 1$ 向量），外积矩阵为 $3 \times 3$ 矩阵（秩为 $1$）：

$$
\mathbf{u}\mathbf{v}^{\mathsf{T}} = \begin{bmatrix} 4 & -1 & 2 \\ 8 & -2 & 4 \\ 12 & -3 & 6 \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-la-7 title="柯西–施瓦茨不等式"}
证明 $\left\lvert \mathbf{x}^{\mathsf{T}} \mathbf{y} \right\rvert \leq \left\lVert \mathbf{x} \right\rVert_2 \left\lVert \mathbf{y} \right\rVert_2$，并给出等号成立的充要条件（提示：考虑 $\left\lVert \mathbf{x} - t\mathbf{y} \right\rVert_2^2 \geq 0$）。
:::

::: solution {fold="closed"}
当 $\mathbf{y} = \mathbf{0}$ 时显然成立；当 $\mathbf{y} \neq \mathbf{0}$ 时，取 $t = \left(\mathbf{x}^{\mathsf{T}} \mathbf{y}\right) / \left\lVert \mathbf{y} \right\rVert_2^2$ 代入 $\left\lVert \mathbf{x} - t\mathbf{y} \right\rVert_2^2 \geq 0$ 整理即证。等号成立当且仅当 $\mathbf{x}$ 与 $\mathbf{y}$ 线性相关。
:::

::: exercise {#ex-la-8 title="范数等价不等式"}
对任意 $\mathbf{x} \in \RR^n$，证明

$$
\left\lVert \mathbf{x} \right\rVert_\infty \leq \left\lVert \mathbf{x} \right\rVert_2 \leq \left\lVert \mathbf{x} \right\rVert_1 \leq \sqrt{n}\,\left\lVert \mathbf{x} \right\rVert_2,
$$ {numbered=false}

  并分析各个不等式等号成立的条件。
:::

::: solution {fold="closed"}
前两个不等式两端平方展开即可得，等号成立当且仅当 $\mathbf{x}$ 至多有一个非零分量；最后一个不等式对 $\left(\left\lvert x_1 \right\rvert, \dots, \left\lvert x_n \right\rvert\right)^{\mathsf{T}}$ 与 $\left(1, \dots, 1\right)^{\mathsf{T}}$ 应用柯西–施瓦茨不等式即得，等号成立当且仅当所有分量绝对值相等。
:::

### 矩阵运算与特殊矩阵

::: exercise {#ex-la-9 title="矩阵乘法"}
给定矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix},
$$ {numbered=false}

  计算 $\mathbf{A} + \mathbf{B}$、$\mathbf{A} - \mathbf{B}$、$\mathbf{A}\mathbf{B}$、$\mathbf{B}\mathbf{A}$、$\mathbf{A}^{\mathsf{T}} \mathbf{B}$，验证矩阵乘法是否满足交换律。
:::

::: solution {fold="closed"}
计算得

$$
\mathbf{A} + \mathbf{B} = \begin{bmatrix} 3 & 2 \\ 4 & 7 \end{bmatrix}, \quad
  \mathbf{A} - \mathbf{B} = \begin{bmatrix} -1 & 2 \\ 2 & 1 \end{bmatrix}, \quad
  \mathbf{A}\mathbf{B} = \begin{bmatrix} 4 & 6 \\ 10 & 12 \end{bmatrix}, \quad
  \mathbf{B}\mathbf{A} = \begin{bmatrix} 2 & 4 \\ 10 & 14 \end{bmatrix}, \quad
  \mathbf{A}^{\mathsf{T}} \mathbf{B} = \begin{bmatrix} 5 & 9 \\ 8 & 12 \end{bmatrix},
$$ {numbered=false}

显然 $\mathbf{A}\mathbf{B} \neq \mathbf{B}\mathbf{A}$，矩阵乘法不满足交换律。
:::

::: exercise {#ex-la-10 title="矩形矩阵运算"}
已知矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 1 & 1 \end{bmatrix},
$$ {numbered=false}

  求 $\mathbf{A}\mathbf{B}$、$\mathbf{B}\mathbf{A}$、$\mathbf{A} \mathbf{A}^{\mathsf{T}}$、$\mathbf{A}^{\mathsf{T}} \mathbf{A}$，并说明各个结果的形状。
:::

::: solution {fold="closed"}
各乘积及其形状依次为 $2 \times 2$、$3 \times 3$、$2 \times 2$ 与 $3 \times 3$：

$$
\mathbf{A}\mathbf{B} = \begin{bmatrix} 4 & 5 \\ 10 & 11 \end{bmatrix}, \quad
  \mathbf{B}\mathbf{A} = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 5 & 7 & 9 \end{bmatrix}, \quad
  \mathbf{A} \mathbf{A}^{\mathsf{T}} = \begin{bmatrix} 14 & 32 \\ 32 & 77 \end{bmatrix}, \quad
  \mathbf{A}^{\mathsf{T}} \mathbf{A} = \begin{bmatrix} 17 & 22 & 27 \\ 22 & 29 & 36 \\ 27 & 36 & 45 \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-la-11 title="矩阵的迹"}
设矩阵

$$
\mathbf{A} = \begin{bmatrix} 2 & 1 \\ 3 & 4 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 1 & 3 \\ 2 & -1 \end{bmatrix},
$$ {numbered=false}

  计算 $\tr\left(\mathbf{A}\right)$、$\tr\left(\mathbf{B}\right)$、$\tr\left(\mathbf{A}\mathbf{B}\right)$、$\tr\left(\mathbf{B}\mathbf{A}\right)$，然后证明一般情况下 $\tr\left(\mathbf{A}\mathbf{B}\right) = \tr\left(\mathbf{B}\mathbf{A}\right)$。
:::

::: solution {fold="closed"}
$\tr\left(\mathbf{A}\right) = 6$，$\tr\left(\mathbf{B}\right) = 0$，$\tr\left(\mathbf{A}\mathbf{B}\right) = \tr\left(\mathbf{B}\mathbf{A}\right) = 9$。一般证明：$\displaystyle \tr\left(\mathbf{A}\mathbf{B}\right) = \sum_i \sum_k A_{ik} B_{ki} = \sum_k \sum_i B_{ki} A_{ik} = \tr\left(\mathbf{B}\mathbf{A}\right)$。
:::

::: exercise {#ex-la-12 title="特殊矩阵分类"}
判断以下矩阵分别属于哪些特殊矩阵类别（考查对称、反对称、正交、幂等、幂零、奇异、正定、半正定等性质）：

$$
\mathbf{A} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \quad
    \mathbf{B} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}, \quad
    \mathbf{C} = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}, \quad
    \mathbf{D} = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \quad
    \mathbf{E} = \frac{1}{2}\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
$\mathbf{A}$：单位、对角、对称、正交、正定、幂等；$\mathbf{B}$：反对称、正交、旋转、非奇异；$\mathbf{C}$：对称、正定、非奇异；$\mathbf{D}$：幂零、奇异、上三角；$\mathbf{E}$：对称、半正定、幂等、奇异、正交投影矩阵。
:::

::: exercise {#ex-la-13 title="复矩阵性质"}
已知复矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & \mathrm{i} \\ -\mathrm{i} & 2 \end{bmatrix},
$$ {numbered=false}

  求 $\overline{\mathbf{A}}$、$\mathbf{A}^{\mathsf{T}}$、$\mathbf{A}^{\mathrm{H}}$、$\mathbf{A}^{\mathrm{H}} \mathbf{A}$，判断 $\mathbf{A}$ 是否为埃尔米特矩阵、正规矩阵和酉矩阵。
:::

::: solution {fold="closed"}
计算得

$$
\overline{\mathbf{A}} = \mathbf{A}^{\mathsf{T}} = \begin{bmatrix} 1 & -\mathrm{i} \\ \mathrm{i} & 2 \end{bmatrix}, \qquad
  \mathbf{A}^{\mathrm{H}} = \mathbf{A}, \qquad
  \mathbf{A}^{\mathrm{H}} \mathbf{A} = \begin{bmatrix} 2 & 3\mathrm{i} \\ -3\mathrm{i} & 5 \end{bmatrix},
$$ {numbered=false}

故 $\mathbf{A}$ 是埃尔米特矩阵与正规矩阵，但不是酉矩阵。
:::

::: exercise {#ex-la-14 title="克罗内克积"}
已知矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix},
$$ {numbered=false}

  计算 $\mathbf{A} \otimes \mathbf{B}$ 与 $\mathbf{B} \otimes \mathbf{A}$，判断克罗内克积是否满足交换律。
:::

::: solution {fold="closed"}
直接按分块展开得

$$
\mathbf{A} \otimes \mathbf{B} = \begin{bmatrix} 0 & 1 & 0 & 2 \\ 1 & 0 & 2 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{bmatrix}, \qquad
  \mathbf{B} \otimes \mathbf{A} = \begin{bmatrix} 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 1 \\ 1 & 2 & 0 & 0 \\ 0 & 1 & 0 & 0 \end{bmatrix},
$$ {numbered=false}

克罗内克积一般不满足交换律。
:::

::: exercise {#ex-la-15 title="矩阵向量化恒等式"}
采用列优先向量化，证明 $\vecop\left(\mathbf{A}\mathbf{X}\mathbf{B}\right) = \left(\mathbf{B}^{\mathsf{T}} \otimes \mathbf{A}\right)\vecop\left(\mathbf{X}\right)$，并取以下矩阵验证：

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}, \qquad
    \mathbf{X} = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
验证得

$$
\mathbf{A}\mathbf{X}\mathbf{B} = \begin{bmatrix} 10 & 11 \\ 4 & 4 \end{bmatrix},
$$ {numbered=false}

左右两端均得 $\left(10, 4, 11, 4\right)^{\mathsf{T}}$。一般证明按列展开 $\mathbf{A}\mathbf{X}\mathbf{B}$ 的第 $j$ 列 $\displaystyle \sum_k b_{kj} \mathbf{A} \mathbf{x}_k$，与 $\left(\mathbf{B}^{\mathsf{T}} \otimes \mathbf{A}\right)\vecop\left(\mathbf{X}\right)$ 逐块比对即可（参见@ref(prop-la-vec-kron)）。
:::

::: exercise {#ex-la-16 title="分块上三角矩阵求逆"}
设 $\mathbf{A}, \mathbf{D}$ 均为可逆方阵，证明

$$
\begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{0} & \mathbf{D} \end{bmatrix}^{-1}
    = \begin{bmatrix} \mathbf{A}^{-1} & -\mathbf{A}^{-1} \mathbf{B} \mathbf{D}^{-1} \\ \mathbf{0} & \mathbf{D}^{-1} \end{bmatrix}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
直接将原分块矩阵与右端分块逆相乘，右上分块为 $-\mathbf{A} \mathbf{A}^{-1} \mathbf{B} \mathbf{D}^{-1} + \mathbf{B} \mathbf{D}^{-1} = \mathbf{0}$，乘积恰为单位矩阵。
:::

### 向量空间、基与维数

::: exercise {#ex-la-17 title="线性组合"}
判断向量 $\mathbf{b} = \left(5, 7\right)^{\mathsf{T}}$ 能否表示为 $\mathbf{v}_1 = \left(1, 2\right)^{\mathsf{T}}$，$\mathbf{v}_2 = \left(2, 1\right)^{\mathsf{T}}$ 的线性组合；若可以，求对应系数。
:::

::: solution {fold="closed"}
可以，$\mathbf{b} = 3\mathbf{v}_1 + \mathbf{v}_2$。
:::

::: exercise {#ex-la-18 title="线性无关性与张成空间"}
判断向量组 $\mathbf{v}_1 = \left(1, 2, 3\right)^{\mathsf{T}}$，$\mathbf{v}_2 = \left(2, 4, 6\right)^{\mathsf{T}}$，$\mathbf{v}_3 = \left(1, 0, 1\right)^{\mathsf{T}}$ 是否线性无关，并求其张成空间的一组基与维数。
:::

::: solution {fold="closed"}
线性相关（$\mathbf{v}_2 = 2\mathbf{v}_1$）；张成空间的一组基为 $\left\{\mathbf{v}_1, \mathbf{v}_3\right\}$，维数为 $2$。
:::

::: exercise {#ex-la-19 title="含参向量组的线性相关性"}
给定 $\mathbf{v}_1 = \left(1, 1, 0\right)^{\mathsf{T}}$，$\mathbf{v}_2 = \left(0, 1, 1\right)^{\mathsf{T}}$，$\mathbf{v}_3 = \left(1, 0, t\right)^{\mathsf{T}}$，求参数 $t$ 取何值时三个向量线性相关。
:::

::: solution {fold="closed"}
三向量排成方阵的行列式为 $t + 1$，故 $t = -1$ 时线性相关。
:::

::: exercise {#ex-la-20 title="子空间判定"}
判断下列集合是否为 $\RR^3$ 的子空间，并说明原因：

1. $W_1 = \left\{\left(x, y, z\right)^{\mathsf{T}} \in \RR^3 \mid x + y + z = 0\right\}$；
2. $W_2 = \left\{\left(x, y, z\right)^{\mathsf{T}} \in \RR^3 \mid x + y + z = 1\right\}$；
3. $W_3 = \left\{\left(x, y, z\right)^{\mathsf{T}} \in \RR^3 \mid xy = 0\right\}$；
4. $W_4 = \left\{\left(x, y, z\right)^{\mathsf{T}} \in \RR^3 \mid x = 2y,\; z = 0\right\}$。
:::

::: solution {fold="closed"}
$W_1, W_4$ 是子空间；$W_2$ 不含零向量；$W_3$ 不对加法封闭，例如 $\left(1, 0, 0\right)^{\mathsf{T}} + \left(0, 1, 0\right)^{\mathsf{T}} = \left(1, 1, 0\right)^{\mathsf{T}} \notin W_3$。
:::

::: exercise {#ex-la-21 title="超平面的基与维数"}
求向量空间 $V = \left\{\left(x, y, z, w\right)^{\mathsf{T}} \in \RR^4 \mid x + y + z + w = 0\right\}$ 的一组基与维数。
:::

::: solution {fold="closed"}
一组基为 $\left\{\left(1, 0, 0, -1\right)^{\mathsf{T}},\; \left(0, 1, 0, -1\right)^{\mathsf{T}},\; \left(0, 0, 1, -1\right)^{\mathsf{T}}\right\}$，维数为 $3$。
:::

::: exercise {#ex-la-22 title="多项式空间的基与坐标"}
设 $P_2 = \left\{a + bx + cx^2 \mid a, b, c \in \RR\right\}$，判断 $\left\{1 + x,\; x + x^2,\; 1 + x^2\right\}$ 是否构成 $P_2$ 的一组基。若构成基，求多项式 $2 + 3x + 4x^2$ 在该基下的坐标。
:::

::: solution {fold="closed"}
构成基（过渡矩阵行列式为 $2 \neq 0$），多项式在该基下的坐标为 $\left(\frac{1}{2}, \frac{5}{2}, \frac{3}{2}\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-la-23 title="子空间直和"}
设 $U = \Span\left\{\left(1, 0, 0\right)^{\mathsf{T}}, \left(0, 1, 0\right)^{\mathsf{T}}\right\}$，$W = \Span\left\{\left(1, 1, 1\right)^{\mathsf{T}}\right\}$，求 $U \cap W$ 与 $U + W$，判断是否满足 $\RR^3 = U \oplus W$，并将 $\left(2, 3, 4\right)^{\mathsf{T}}$ 唯一分解为两个子空间中向量之和。
:::

::: solution {fold="closed"}
$U \cap W = \left\{\mathbf{0}\right\}$，$U + W = \RR^3$，故 $\RR^3 = U \oplus W$；唯一分解为 $\left(2, 3, 4\right)^{\mathsf{T}} = \left(-2, -1, 0\right)^{\mathsf{T}} + \left(4, 4, 4\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-la-24 title="对偶基与对偶空间"}
设 $\RR^2$ 的一组基为 $\mathbf{b}_1 = \left(1, 1\right)^{\mathsf{T}}$，$\mathbf{b}_2 = \left(1, -1\right)^{\mathsf{T}}$，求其对偶基 $b^1, b^2$ 使得 $b^i\left(\mathbf{b}_j\right) = \delta^i_j$；进一步证明有限维向量空间 $V$ 与其对偶空间 $V^*$ 维数相同。
:::

::: solution {fold="closed"}
对偶基按行向量表示为 $b^1 = \left(\frac{1}{2}, \frac{1}{2}\right)$，$b^2 = \left(\frac{1}{2}, -\frac{1}{2}\right)$。一般地，线性泛函由其在 $V$ 的一组 $n$ 元基上的取值唯一确定，且对偶基 $\left\{b^1, \dots, b^n\right\}$ 构成 $V^*$ 的基，故 $\dim\left(V^*\right) = \dim\left(V\right) = n$。
:::

### 内积、正交与投影

::: exercise {#ex-la-25 title="正交性与单位化"}
判断 $\mathbf{u} = \left(1, 1, 0\right)^{\mathsf{T}}$、$\mathbf{v} = \left(1, -1, 0\right)^{\mathsf{T}}$、$\mathbf{w} = \left(0, 0, 2\right)^{\mathsf{T}}$ 是否两两正交；若正交，将其单位化构造标准正交基。
:::

::: solution {fold="closed"}
两两正交，单位化得标准正交基：$\frac{1}{\sqrt{2}}\left(1, 1, 0\right)^{\mathsf{T}}$、$\frac{1}{\sqrt{2}}\left(1, -1, 0\right)^{\mathsf{T}}$、$\left(0, 0, 1\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-la-26 title="Gram–Schmidt 正交化"}
对 $\mathbf{v}_1 = \left(1, 1, 0\right)^{\mathsf{T}}$、$\mathbf{v}_2 = \left(1, 0, 1\right)^{\mathsf{T}}$、$\mathbf{v}_3 = \left(0, 1, 1\right)^{\mathsf{T}}$ 进行 Gram–Schmidt 正交化，求一组标准正交基，并验证所得矩阵 $\mathbf{Q}$ 满足 $\mathbf{Q}^{\mathsf{T}} \mathbf{Q} = \mathbf{I}$。
:::

::: solution {fold="closed"}
$\mathbf{q}_1 = \frac{1}{\sqrt{2}}\left(1, 1, 0\right)^{\mathsf{T}}$，$\mathbf{q}_2 = \frac{1}{\sqrt{6}}\left(1, -1, 2\right)^{\mathsf{T}}$，$\mathbf{q}_3 = \frac{1}{\sqrt{3}}\left(-1, 1, 1\right)^{\mathsf{T}}$，排成矩阵 $\mathbf{Q}$ 直接验证得 $\mathbf{Q}^{\mathsf{T}} \mathbf{Q} = \mathbf{I}_3$。
:::

::: exercise {#ex-la-27 title="正交补空间"}
已知 $W = \Span\left\{\left(1, 1, 0\right)^{\mathsf{T}}, \left(0, 1, 1\right)^{\mathsf{T}}\right\}$，求 $W^\perp$ 的一组基及其维数。
:::

::: solution {fold="closed"}
$W^\perp = \Span\left\{\left(1, -1, 1\right)^{\mathsf{T}}\right\}$，维数为 $1$。
:::

::: exercise {#ex-la-28 title="直线上的投影矩阵"}
求投影到直线 $L = \Span\left\{\left(1, 2, 2\right)^{\mathsf{T}}\right\}$ 的正交投影矩阵 $\mathbf{P}$，计算 $\mathbf{P}\left(3, 1, 2\right)^{\mathsf{T}}$，并验证 $\mathbf{P}^2 = \mathbf{P}$ 与 $\mathbf{P}^{\mathsf{T}} = \mathbf{P}$。
:::

::: solution {fold="closed"}
投影矩阵为

$$
\mathbf{P} = \frac{1}{9}\begin{bmatrix} 1 & 2 & 2 \\ 2 & 4 & 4 \\ 2 & 4 & 4 \end{bmatrix},
$$ {numbered=false}

投影结果为 $\mathbf{P}\left(3, 1, 2\right)^{\mathsf{T}} = \left(1, 2, 2\right)^{\mathsf{T}}$，直接验证满足 $\mathbf{P}^2 = \mathbf{P}$ 且 $\mathbf{P}^{\mathsf{T}} = \mathbf{P}$。
:::

::: exercise {#ex-la-29 title="平面上的正交投影"}
给定平面 $W = \left\{\left(x, y, z\right)^{\mathsf{T}} \in \RR^3 \mid x + y + z = 0\right\}$，求向量 $\mathbf{b} = \left(3, 2, 1\right)^{\mathsf{T}}$ 在该平面上的正交投影，并计算该点到平面的距离。
:::

::: solution {fold="closed"}
投影为 $\left(1, 0, -1\right)^{\mathsf{T}}$，点到平面的距离为 $2\sqrt{3}$。
:::

::: exercise {#ex-la-30 title="加权内积"}
给定矩阵 $\mathbf{M} = \diag\left(2, 3\right)$，定义 $\left\langle \mathbf{x}, \mathbf{y} \right\rangle_{\mathbf{M}} = \mathbf{x}^{\mathsf{T}} \mathbf{M} \mathbf{y}$。取 $\mathbf{x} = \left(1, 2\right)^{\mathsf{T}}$，$\mathbf{y} = \left(3, 1\right)^{\mathsf{T}}$，求加权内积、加权范数及加权夹角的余弦值，并说明 $\mathbf{M}$ 为什么能够定义内积。
:::

::: solution {fold="closed"}
加权内积为 $12$，加权范数分别为 $\sqrt{14}$ 与 $\sqrt{21}$，加权夹角余弦为 $\cos\theta = 12 / \sqrt{294} = 2\sqrt{6} / 7$。因 $\mathbf{M}$ 对称正定，满足双线性、对称性与正定性，故可定义合法内积。
:::

::: exercise {#ex-la-31 title="正交矩阵的保距性质"}
设 $\mathbf{Q}$ 是正交矩阵，证明 $\left\lVert \mathbf{Q}\mathbf{x} \right\rVert_2 = \left\lVert \mathbf{x} \right\rVert_2$、$\left(\mathbf{Q}\mathbf{x}\right)^{\mathsf{T}}\left(\mathbf{Q}\mathbf{y}\right) = \mathbf{x}^{\mathsf{T}} \mathbf{y}$ 以及 $\det\left(\mathbf{Q}\right) \in \left\{-1, 1\right\}$，并说明正交变换在几何上保持哪些性质。
:::

::: solution {fold="closed"}
由 $\mathbf{Q}^{\mathsf{T}} \mathbf{Q} = \mathbf{I}$ 得 $\left(\mathbf{Q}\mathbf{x}\right)^{\mathsf{T}} \left(\mathbf{Q}\mathbf{y}\right) = \mathbf{x}^{\mathsf{T}} \mathbf{Q}^{\mathsf{T}} \mathbf{Q} \mathbf{y} = \mathbf{x}^{\mathsf{T}} \mathbf{y}$，取 $\mathbf{y} = \mathbf{x}$ 即得保长性；两边取行列式得 $\left(\det \mathbf{Q}\right)^2 = 1 \Rightarrow \det\left(\mathbf{Q}\right) \in \left\{-1, 1\right\}$。几何上保持长度、夹角与无向体积（$\det\left(\mathbf{Q}\right) = 1$ 保定向旋转，$\det\left(\mathbf{Q}\right) = -1$ 反定向反射）。
:::

::: exercise {#ex-la-32 title="投影定理"}
设 $\mathbf{P}$ 为投影到子空间 $W$ 的正交投影矩阵。证明对任意 $\mathbf{w} \in W$，有

$$
\left\lVert \mathbf{x} - \mathbf{w} \right\rVert_2^2 = \left\lVert \mathbf{x} - \mathbf{P}\mathbf{x} \right\rVert_2^2 + \left\lVert \mathbf{P}\mathbf{x} - \mathbf{w} \right\rVert_2^2,
$$ {numbered=false}

  并据此证明 $\mathbf{P}\mathbf{x}$ 是 $W$ 中距离 $\mathbf{x}$ 最近的唯一向量。
:::

::: solution {fold="closed"}
因 $\mathbf{x} - \mathbf{P}\mathbf{x} \in W^\perp$ 且 $\mathbf{P}\mathbf{x} - \mathbf{w} \in W$，由勾股定理立得所证恒等式；第二项非负且仅在 $\mathbf{w} = \mathbf{P}\mathbf{x}$ 时为零，故 $\mathbf{P}\mathbf{x}$ 为唯一最近点（参见@ref(thm-la-projection)）。
:::

### 线性映射与坐标变换

::: exercise {#ex-la-33 title="线性映射判定"}
判断以下映射是否为线性映射，若是则求其标准矩阵表示：

$$
T_1\left(x, y\right) = \left(2x + y, x - y\right), \quad
    T_2\left(x, y\right) = \left(x + 1, y\right), \quad
    T_3\left(x, y\right) = \left(x^2, y\right), \quad
    T_4\left(x, y, z\right) = x + y - z.
$$ {numbered=false}
:::

::: solution {fold="closed"}
$T_1, T_4$ 为线性映射，标准矩阵分别为

$$
\mathbf{A}_1 = \begin{bmatrix} 2 & 1 \\ 1 & -1 \end{bmatrix}, \qquad
  \mathbf{A}_4 = \begin{bmatrix} 1 & 1 & -1 \end{bmatrix};
$$ {numbered=false}

$T_2$ 不保零向量，$T_3$ 不满足齐次与可加性，均非线性。
:::

::: exercise {#ex-la-34 title="核空间与像空间"}
设 $T \colon \RR^3 \to \RR^2$，定义为 $T\left(x, y, z\right) = \left(x + y, y + z\right)$。求 $T$ 的矩阵表示、核空间、像空间、秩与零度，并判断其是否为单射或满射。
:::

::: solution {fold="closed"}
表示矩阵为

$$
\mathbf{A} = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix},
$$ {numbered=false}

$\ker\left(T\right) = \Span\left\{\left(1, -1, 1\right)^{\mathsf{T}}\right\}$，$\im\left(T\right) = \RR^2$，秩为 $2$，零度为 $1$；满射但非单射。
:::

::: exercise {#ex-la-35 title="二维旋转矩阵"}
求二维空间中绕原点逆时针旋转 $60^\circ$ 的矩阵，对点 $\mathbf{p} = \left(2, 0\right)^{\mathsf{T}}$ 应用该变换，并求旋转矩阵的行列式与逆矩阵。
:::

::: solution {fold="closed"}
旋转矩阵为

$$
\mathbf{R} = \begin{bmatrix} \frac{1}{2} & -\frac{\sqrt{3}}{2} \\ \frac{\sqrt{3}}{2} & \frac{1}{2} \end{bmatrix},
$$ {numbered=false}

变换后点为 $\left(1, \sqrt{3}\right)^{\mathsf{T}}$，$\det\left(\mathbf{R}\right) = 1$，$\mathbf{R}^{-1} = \mathbf{R}^{\mathsf{T}}$。
:::

::: exercise {#ex-la-36 title="线性变换的复合"}
对二维向量依次执行：（1）沿 $X$ 轴放大 $2$ 倍、$Y$ 轴不变；（2）逆时针旋转 $90^\circ$；（3）关于 $X$ 轴反射。求整体变换矩阵并对 $\left(1, 2\right)^{\mathsf{T}}$ 应用该变换；再将三个变换顺序颠倒，比较结果。
:::

::: solution {fold="closed"}
原顺序复合矩阵与颠倒顺序复合矩阵分别为

$$
\mathbf{A} = \begin{bmatrix} 0 & -1 \\ -2 & 0 \end{bmatrix}, \qquad
  \mathbf{A}' = \begin{bmatrix} 0 & 2 \\ 1 & 0 \end{bmatrix},
$$ {numbered=false}

作用于 $\left(1, 2\right)^{\mathsf{T}}$ 分别得 $\left(-2, -2\right)^{\mathsf{T}}$ 与 $\left(4, 1\right)^{\mathsf{T}}$，顺序不同结果截然不同。
:::

::: exercise {#ex-la-37 title="基变换"}
已知新基 $\mathbf{b}_1 = \left(1, 1\right)^{\mathsf{T}}$，$\mathbf{b}_2 = \left(2, 1\right)^{\mathsf{T}}$，求标准坐标与新基坐标之间的转换矩阵，并计算 $\mathbf{v} = \left(5, 3\right)^{\mathsf{T}}$ 在新基下的坐标。
:::

::: solution {fold="closed"}
新基到旧基过渡矩阵与逆矩阵为

$$
\mathbf{P} = \begin{bmatrix} 1 & 2 \\ 1 & 1 \end{bmatrix}, \qquad
  \mathbf{P}^{-1} = \begin{bmatrix} -1 & 2 \\ 1 & -1 \end{bmatrix},
$$ {numbered=false}

$\mathbf{v} = \left(5, 3\right)^{\mathsf{T}}$ 在新基下的坐标为 $\mathbf{P}^{-1}\mathbf{v} = \left(1, 2\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-la-38 title="相似变换与对角化"}
已知标准基下的线性变换矩阵

$$
\mathbf{A} = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix},
$$ {numbered=false}

  新基为 $\mathbf{b}_1 = \left(1, 1\right)^{\mathsf{T}}$，$\mathbf{b}_2 = \left(1, -1\right)^{\mathsf{T}}$。求 $\mathbf{A}$ 在新基下的矩阵表示，并解释所得矩阵为什么是对角矩阵。
:::

::: solution {fold="closed"}
在新基下的矩阵表示为 $\mathbf{P}^{-1} \mathbf{A} \mathbf{P} = \diag\left(3, 1\right)$，这是因为新基向量恰好是 $\mathbf{A}$ 的特征向量。
:::

::: exercise {#ex-la-39 title="秩–零度定理证明"}
设 $T \colon V \to W$ 是有限维向量空间之间的线性映射，证明 $\dim\left(V\right) = \dim\left(\ker T\right) + \dim\left(\im T\right)$（提示：先选取核空间的一组基，再扩充为 $V$ 的一组基）。
:::

::: solution {fold="closed"}
取 $\ker\left(T\right)$ 的基 $\left\{\mathbf{u}_1, \dots, \mathbf{u}_k\right\}$，扩充为 $V$ 的基 $\left\{\mathbf{u}_1, \dots, \mathbf{u}_k, \mathbf{v}_1, \dots, \mathbf{v}_r\right\}$，验证 $\left\{T\left(\mathbf{v}_1\right), \dots, T\left(\mathbf{v}_r\right)\right\}$ 既张成 $\im\left(T\right)$ 又线性无关即证（完整证明见@ref(thm-la-rank-nullity-map)）。
:::

::: exercise {#ex-la-40 title="三维仿射变换与齐次坐标"}
使用四维齐次坐标表示如下三维变换：先沿 $X$ 轴放大 $2$ 倍（$Y, Z$ 轴不变），再绕 $Z$ 轴逆时针旋转 $90^\circ$，最后平移 $\left(1, 2, 3\right)^{\mathsf{T}}$。求整体 $4 \times 4$ 变换矩阵及其逆矩阵，并计算点 $\left(1, 1, 1\right)^{\mathsf{T}}$ 变换后的位置。
:::

::: solution {fold="closed"}
齐次变换矩阵及其逆矩阵为

$$
\mathbf{M} = \begin{bmatrix} 0 & -1 & 0 & 1 \\ 2 & 0 & 0 & 2 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \qquad
  \mathbf{M}^{-1} = \begin{bmatrix} 0 & \frac{1}{2} & 0 & -1 \\ -1 & 0 & 0 & 1 \\ 0 & 0 & 1 & -3 \\ 0 & 0 & 0 & 1 \end{bmatrix},
$$ {numbered=false}

点 $\left(1, 1, 1\right)^{\mathsf{T}}$ 经变换后位于 $\left(0, 4, 4\right)^{\mathsf{T}}$。
:::

### 秩、行列式与逆矩阵

::: exercise {#ex-la-41 title="四大基本子空间"}
已知矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 1 & 1 & 1 \end{bmatrix},
$$ {numbered=false}

  求矩阵的秩以及 $\operatorname{Col}\left(\mathbf{A}\right)$、$\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$、$\ker\left(\mathbf{A}\right)$、$\ker\left(\mathbf{A}^{\mathsf{T}}\right)$ 的一组基和维数。
:::

::: solution {fold="closed"}
$\rank\left(\mathbf{A}\right) = 2$。列空间基 $\left\{\left(1, 2, 1\right)^{\mathsf{T}}, \left(2, 4, 1\right)^{\mathsf{T}}\right\}$（维数 $2$），行空间基 $\left\{\left(1, 2, 3\right)^{\mathsf{T}}, \left(1, 1, 1\right)^{\mathsf{T}}\right\}$（维数 $2$），零空间基 $\left\{\left(1, -2, 1\right)^{\mathsf{T}}\right\}$（维数 $1$），左零空间基 $\left\{\left(-2, 1, 0\right)^{\mathsf{T}}\right\}$（维数 $1$）。
:::

::: exercise {#ex-la-42 title="含参矩阵的秩"}
已知矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 1 & 0 \\ 0 & t & 1 \\ 0 & 0 & t - 1 \end{bmatrix},
$$ {numbered=false}

  讨论参数 $t$ 取不同值时矩阵的秩。
:::

::: solution {fold="closed"}
当 $t = 0$ 或 $t = 1$ 时 $\rank\left(\mathbf{A}\right) = 2$；其余情形 $\rank\left(\mathbf{A}\right) = 3$。
:::

::: exercise {#ex-la-43 title="行列式计算"}
分别使用拉普拉斯展开和高斯消元两种方法计算行列式

$$
\det \begin{bmatrix} 1 & 2 & 3 \\ 0 & 2 & 1 \\ 1 & 0 & 1 \end{bmatrix}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
两种方法均得 $\det\left(\mathbf{A}\right) = -2$。
:::

::: exercise {#ex-la-44 title="二阶逆矩阵"}
已知矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 3 & 5 \end{bmatrix},
$$ {numbered=false}

  求 $\mathbf{A}^{-1}$ 并验证 $\mathbf{A} \mathbf{A}^{-1} = \mathbf{A}^{-1} \mathbf{A} = \mathbf{I}$。
:::

::: solution {fold="closed"}
逆矩阵为

$$
\mathbf{A}^{-1} = \begin{bmatrix} -5 & 2 \\ 3 & -1 \end{bmatrix},
$$ {numbered=false}

直接相乘验证得 $\mathbf{A} \mathbf{A}^{-1} = \mathbf{A}^{-1} \mathbf{A} = \mathbf{I}_2$。
:::

::: exercise {#ex-la-45 title="伴随矩阵与求逆"}
已知矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 0 & 0 & 2 \end{bmatrix},
$$ {numbered=false}

  求余子式矩阵、代数余子式矩阵、伴随矩阵与行列式，并利用伴随矩阵求 $\mathbf{A}^{-1}$。
:::

::: solution {fold="closed"}
$\det\left(\mathbf{A}\right) = 2$，余子式矩阵 $\mathbf{M}$、代数余子式矩阵 $\mathbf{C}$（伴随矩阵 $\adj\left(\mathbf{A}\right) = \mathbf{C}^{\mathsf{T}}$）与逆矩阵分别为

$$
\mathbf{M} = \begin{bmatrix} 2 & 0 & 0 \\ 4 & 2 & 0 \\ 6 & 3 & 1 \end{bmatrix}, \qquad
  \mathbf{C} = \begin{bmatrix} 2 & 0 & 0 \\ -4 & 2 & 0 \\ 6 & -3 & 1 \end{bmatrix}, \qquad
  \mathbf{A}^{-1} = \begin{bmatrix} 1 & -2 & 3 \\ 0 & 1 & -\frac{3}{2} \\ 0 & 0 & \frac{1}{2} \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-la-46 title="秩不等式"}
证明对维度兼容的矩阵有 $\rank\left(\mathbf{A}\mathbf{B}\right) \leq \min\left\{\rank\left(\mathbf{A}\right), \rank\left(\mathbf{B}\right)\right\}$，以及对同尺寸矩阵有 $\rank\left(\mathbf{A} + \mathbf{B}\right) \leq \rank\left(\mathbf{A}\right) + \rank\left(\mathbf{B}\right)$。
:::

::: solution {fold="closed"}
由 $\im\left(\mathbf{A}\mathbf{B}\right) \subseteq \im\left(\mathbf{A}\right)$ 得 $\rank\left(\mathbf{A}\mathbf{B}\right) \leq \rank\left(\mathbf{A}\right)$；对转置应用同结论得 $\rank\left(\mathbf{A}\mathbf{B}\right) = \rank\left(\mathbf{B}^{\mathsf{T}} \mathbf{A}^{\mathsf{T}}\right) \leq \rank\left(\mathbf{B}^{\mathsf{T}}\right) = \rank\left(\mathbf{B}\right)$。又因 $\im\left(\mathbf{A} + \mathbf{B}\right) \subseteq \im\left(\mathbf{A}\right) + \im\left(\mathbf{B}\right)$，立得 $\rank\left(\mathbf{A} + \mathbf{B}\right) \leq \rank\left(\mathbf{A}\right) + \rank\left(\mathbf{B}\right)$。
:::

::: exercise {#ex-la-47 title="舒尔补与行列式"}
给定分块矩阵

$$
\mathbf{M} = \begin{bmatrix} 2 & 0 & 1 \\ 0 & 3 & 1 \\ 1 & 1 & 2 \end{bmatrix},
$$ {numbered=false}

  其中 $\mathbf{A} = \diag\left(2, 3\right)$，$\mathbf{B} = \left(1, 1\right)^{\mathsf{T}}$，$\mathbf{C} = \mathbf{B}^{\mathsf{T}}$，$\mathbf{D} = 2$。求舒尔补 $\mathbf{S} = \mathbf{D} - \mathbf{C} \mathbf{A}^{-1} \mathbf{B}$，并利用舒尔补计算 $\det\left(\mathbf{M}\right)$。
:::

::: solution {fold="closed"}
舒尔补 $\mathbf{S} = 2 - \frac{1}{2} - \frac{1}{3} = \frac{7}{6}$，$\det\left(\mathbf{M}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{S}\right) = 6 \times \frac{7}{6} = 7$。
:::

::: exercise {#ex-la-48 title="矩阵行列式引理"}
设 $\mathbf{A}$ 可逆，$\mathbf{u}, \mathbf{v}$ 为列向量，证明 $\det\left(\mathbf{A} + \mathbf{u}\mathbf{v}^{\mathsf{T}}\right) = \det\left(\mathbf{A}\right)\left(1 + \mathbf{v}^{\mathsf{T}} \mathbf{A}^{-1} \mathbf{u}\right)$（提示：先证明 $\det\left(\mathbf{I} + \mathbf{x}\mathbf{y}^{\mathsf{T}}\right) = 1 + \mathbf{y}^{\mathsf{T}} \mathbf{x}$）。
:::

::: solution {fold="closed"}
提出 $\mathbf{A}$ 得 $\mathbf{A} + \mathbf{u}\mathbf{v}^{\mathsf{T}} = \mathbf{A}\left(\mathbf{I} + \mathbf{A}^{-1}\mathbf{u}\mathbf{v}^{\mathsf{T}}\right)$，再利用分块舒尔补行列式公式证得 $\det\left(\mathbf{I} + \mathbf{x}\mathbf{y}^{\mathsf{T}}\right) = 1 + \mathbf{y}^{\mathsf{T}} \mathbf{x}$ 即得（完整证明见@ref(prop-la-matrix-identities)）。
:::

### 线性方程组与最小二乘

::: exercise {#ex-la-49 title="高斯消元法"}
使用高斯消元法求解线性方程组：

$$
\begin{cases}
      x + y + z = 6, \\
      2x - y + z = 3, \\
      x + 2y - z = 2.
    \end{cases}
$$ {numbered=false}
:::

::: solution {fold="closed"}
$x = 1,\; y = 2,\; z = 3$。
:::

::: exercise {#ex-la-50 title="含参线性方程组"}
讨论参数 $a$ 取何值时方程组无解或有无穷多解，并在有解时求通解：

$$
\begin{cases}
      x + y + z = 1, \\
      2x + 2y + 2z = a, \\
      x - y = 0.
    \end{cases}
$$ {numbered=false}
:::

::: solution {fold="closed"}
$a \neq 2$ 时无解；$a = 2$ 时有无穷多解，通解为 $\left(x, y, z\right) = \left(t, t, 1 - 2t\right)$（$t \in \RR$）。
:::

::: exercise {#ex-la-51 title="最简行阶梯形（RREF）"}
求矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 & 3 & 4 \\ 2 & 4 & 6 & 8 \\ 1 & 1 & 1 & 1 \end{bmatrix}
$$ {numbered=false}

  的 RREF，确定主元列与自由变量，并求齐次方程组 $\mathbf{A}\mathbf{x} = \mathbf{0}$ 的通解。
:::

::: solution {fold="closed"}
最简行阶梯形为

$$
\operatorname{RREF}\left(\mathbf{A}\right) = \begin{bmatrix} 1 & 0 & -1 & -2 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix},
$$ {numbered=false}

第 1、2 列为主元列，第 3、4 变量自由，齐次通解为 $\mathbf{x} = \left(s + 2t,\; -2s - 3t,\; s,\; t\right)^{\mathsf{T}}$（$s, t \in \RR$）。
:::

::: exercise {#ex-la-52 title="线性回归（最小二乘拟合）"}
给定数据点 $\left(0, 1\right), \left(1, 2\right), \left(2, 2\right)$，使用最小二乘法拟合直线 $y = a + bx$。写出设计矩阵 $\mathbf{A}$，构造正规方程，求 $a, b$ 并计算残差与残差平方和。
:::

::: solution {fold="closed"}
设计矩阵为

$$
\mathbf{A} = \begin{bmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{bmatrix},
$$ {numbered=false}

拟合直线为 $y = \frac{7}{6} + \frac{1}{2}x$，残差为 $\left(-\frac{1}{6}, \frac{1}{3}, -\frac{1}{6}\right)^{\mathsf{T}}$，残差平方和为 $\frac{1}{6}$。
:::

::: exercise {#ex-la-53 title="最小范数解"}
对欠定方程 $x + 2y + 2z = 9$，分别使用正交投影与拉格朗日乘子法求欧氏范数最小的解。
:::

::: solution {fold="closed"}
$\left(x, y, z\right) = \left(1, 2, 2\right)$。
:::

::: exercise {#ex-la-54 title="岭回归"}
已知 $\mathbf{A} = \diag\left(2, 1\right)$，$\mathbf{b} = \left(4, 3\right)^{\mathsf{T}}$，求解 $\min_{\mathbf{x}} \left(\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2 + \left\lVert \mathbf{x} \right\rVert_2^2\right)$，并与无正则化时的最小二乘解进行比较。
:::

::: solution {fold="closed"}
岭回归解为 $\left(\frac{8}{5}, \frac{3}{2}\right)^{\mathsf{T}}$，相比无正则化最小二乘解 $\left(2, 3\right)^{\mathsf{T}}$ 各分量均向原点收缩。
:::

::: exercise {#ex-la-55 title="加权最小二乘"}
给定观测值 $y_1 = 1, y_2 = 2, y_3 = 5$ 及权重 $w_1 = 1, w_2 = 1, w_3 = 2$，求使 $\displaystyle \sum_{i=1}^3 w_i \left(y_i - c\right)^2$ 最小的常数 $c$；进一步推导一般加权最小二乘问题 $\min_{\mathbf{x}} \left(\mathbf{A}\mathbf{x} - \mathbf{b}\right)^{\mathsf{T}} \mathbf{W} \left(\mathbf{A}\mathbf{x} - \mathbf{b}\right)$（$\mathbf{W} \succ \mathbf{0}$）的正规方程。
:::

::: solution {fold="closed"}
$c = \frac{13}{4}$；一般加权正规方程为 $\mathbf{A}^{\mathsf{T}} \mathbf{W} \mathbf{A} \mathbf{x} = \mathbf{A}^{\mathsf{T}} \mathbf{W} \mathbf{b}$。
:::

::: exercise {#ex-la-56 title="最小二乘正规方程证明"}
从 $\min_{\mathbf{x}} \left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2$ 出发，分别使用微积分方法与正交投影方法证明 $\mathbf{A}^{\mathsf{T}} \mathbf{A} \hat{\mathbf{x}} = \mathbf{A}^{\mathsf{T}} \mathbf{b}$，并证明当 $\mathbf{A}$ 满列秩时最小二乘解唯一。
:::

::: solution {fold="closed"}
微积分法对目标函数求梯度令 $\nabla_{\mathbf{x}}\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2 = 2 \mathbf{A}^{\mathsf{T}}\left(\mathbf{A}\mathbf{x} - \mathbf{b}\right) = \mathbf{0}$；正交投影法要求残差 $\mathbf{b} - \mathbf{A}\hat{\mathbf{x}} \in \operatorname{Col}\left(\mathbf{A}\right)^\perp = \ker\left(\mathbf{A}^{\mathsf{T}}\right)$。当 $\mathbf{A}$ 满列秩时 $\mathbf{A}^{\mathsf{T}} \mathbf{A} \succ \mathbf{0}$ 可逆，故解唯一（参见@ref(thm-la-ols)）。
:::

### 特征值与特征向量

::: exercise {#ex-la-57 title="实对称矩阵谱分解"}
已知矩阵

$$
\mathbf{A} = \begin{bmatrix} 3 & 1 \\ 1 & 3 \end{bmatrix},
$$ {numbered=false}

  求特征多项式、特征值、特征向量以及标准正交特征向量，并完成谱分解。
:::

::: solution {fold="closed"}
$p\left(\lambda\right) = \lambda^2 - 6\lambda + 8$，特征值 $4, 2$，标准正交特征向量为 $\frac{1}{\sqrt{2}}\left(1, 1\right)^{\mathsf{T}}$ 与 $\frac{1}{\sqrt{2}}\left(1, -1\right)^{\mathsf{T}}$，谱分解为 $\mathbf{A} = \mathbf{Q}\diag\left(4, 2\right)\mathbf{Q}^{\mathsf{T}}$。
:::

::: exercise {#ex-la-58 title="可对角化判定"}
给定矩阵

$$
\mathbf{A} = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix},
$$ {numbered=false}

  求特征值的代数重数与几何重数，判断矩阵是否可以对角化并解释原因。
:::

::: solution {fold="closed"}
特征值 $2$ 的代数重数为 $2$、几何重数为 $1$，因 $m_g < m_a$ 故不可对角化。
:::

::: exercise {#ex-la-59 title="复特征值与特征向量"}
给定矩阵

$$
\mathbf{A} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix},
$$ {numbered=false}

  求其在复数域中的特征值与特征向量，说明为什么该矩阵在实数域中没有实特征向量，但仍然可逆。
:::

::: solution {fold="closed"}
复特征值为 $\lambda_1 = \mathrm{i},\; \lambda_2 = -\mathrm{i}$，对应特征向量可取 $\left(1, -\mathrm{i}\right)^{\mathsf{T}}$ 与 $\left(1, \mathrm{i}\right)^{\mathsf{T}}$；几何上为 $90^\circ$ 旋转故无实不变直线，但 $\det\left(\mathbf{A}\right) = 1 \neq 0$ 因而可逆。
:::

::: exercise {#ex-la-60 title="利用特征分解求矩阵幂"}
已知矩阵

$$
\mathbf{A} = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix},
$$ {numbered=false}

  利用特征分解求 $\mathbf{A}^5$ 与 $\mathbf{A}^n$（不要直接重复进行矩阵乘法）。
:::

::: solution {fold="closed"}
利用谱分解 $\mathbf{A} = \mathbf{Q}\diag\left(3, 1\right)\mathbf{Q}^{\mathsf{T}}$ 得

$$
\mathbf{A}^n = \frac{1}{2}\begin{bmatrix} 3^n + 1 & 3^n - 1 \\ 3^n - 1 & 3^n + 1 \end{bmatrix}, \qquad
  \mathbf{A}^5 = \begin{bmatrix} 122 & 121 \\ 121 & 122 \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-la-61 title="凯莱–哈密顿定理应用"}
给定矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix},
$$ {numbered=false}

  求特征多项式，并利用凯莱–哈密顿定理将 $\mathbf{A}^3$ 表示为 $\mathbf{A}$ 与 $\mathbf{I}$ 的线性组合，进一步求 $\mathbf{A}^{-1}$。
:::

::: solution {fold="closed"}
$p\left(\lambda\right) = \lambda^2 - 5\lambda - 2$，由 $\mathbf{A}^2 = 5\mathbf{A} + 2\mathbf{I}$ 递推得 $\mathbf{A}^3 = 27\mathbf{A} + 10\mathbf{I}$，逆矩阵为 $\mathbf{A}^{-1} = \frac{1}{2}\left(\mathbf{A} - 5\mathbf{I}\right)$。
:::

::: exercise {#ex-la-62 title="谱半径与离散动力系统稳定性"}
设离散动力系统 $\mathbf{x}_{k+1} = \mathbf{A}\mathbf{x}_k$，其中 $\mathbf{A} = \diag\left(0.5, -0.8\right)$。求 $\mathbf{x}_k$ 的一般表达式并判断系统是否收敛到原点。进一步证明对有限维方阵有 $\mathbf{A}^k \to \mathbf{0} \iff \rho\left(\mathbf{A}\right) < 1$。
:::

::: solution {fold="closed"}
$\mathbf{x}_k = \left(0.5^k x_{0,1},\; \left(-0.8\right)^k x_{0,2}\right)^{\mathsf{T}}$，因 $\rho\left(\mathbf{A}\right) = 0.8 < 1$ 故收敛到原点。一般证明借助若尔当标准形：当 $\rho\left(\mathbf{A}\right) < 1$ 时若尔当块幂的指数衰减 $\left\lvert \lambda \right\rvert^k$ 压过二项式多项式因子而趋于零；反之若存在 $\left\lvert \lambda \right\rvert \geq 1$，取对应特征向量即知 $\mathbf{A}^k$ 不趋于零。
:::

::: exercise {#ex-la-63 title="特征值性质综合计算"}
设某 $3 \times 3$ 矩阵的特征值为 $1, 2, -3$。无需知道具体元素，求 $\tr\left(\mathbf{A}\right)$、$\det\left(\mathbf{A}\right)$、$\rank\left(\mathbf{A}\right)$、$\rho\left(\mathbf{A}\right)$，并求 $\mathbf{A}^{-1}$、$\mathbf{A}^2$、$\mathbf{A} + 2\mathbf{I}$ 的特征值。
:::

::: solution {fold="closed"}
$\tr\left(\mathbf{A}\right) = 0$，$\det\left(\mathbf{A}\right) = -6$，$\rank\left(\mathbf{A}\right) = 3$，$\rho\left(\mathbf{A}\right) = 3$；特征值依次为：$\mathbf{A}^{-1}$ 为 $1, \frac{1}{2}, -\frac{1}{3}$；$\mathbf{A}^2$ 为 $1, 4, 9$；$\mathbf{A} + 2\mathbf{I}$ 为 $3, 4, -1$。
:::

::: exercise {#ex-la-64 title="最小多项式与可对角化"}
给定矩阵

$$
\mathbf{A} = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{bmatrix},
$$ {numbered=false}

  求特征多项式、最小多项式、各特征值的代数重数和几何重数，并解释最小多项式与矩阵可对角化之间的关系。
:::

::: solution {fold="closed"}
$p_{\mathbf{A}}\left(t\right) = m_{\mathbf{A}}\left(t\right) = \left(t - 2\right)^2\left(t - 3\right)$；特征值 $2$ 的代数重数为 $2$、几何重数为 $1$，特征值 $3$ 的两个重数均为 $1$。在分裂域中，方阵可对角化当且仅当最小多项式无重根（可分解为互异一次因子之积）。
:::

### 二次型与正定矩阵

::: exercise {#ex-la-65 title="二次型与正定性判定"}
给定二次型 $f\left(x, y\right) = 2x^2 + 6xy + 5y^2$，写出对应的实对称矩阵，并判断二次型是否正定。
:::

::: solution {fold="closed"}
对应实对称矩阵为

$$
\mathbf{A} = \begin{bmatrix} 2 & 3 \\ 3 & 5 \end{bmatrix},
$$ {numbered=false}

顺序主子式为 $2 > 0$ 与 $1 > 0$，由西尔维斯特判据知正定。
:::

::: exercise {#ex-la-66 title="矩阵定性分类"}
分别判断以下矩阵属于正定、半正定、负定、半负定还是不定矩阵（采用互斥分类）：

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}, \quad
    \mathbf{B} = \begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}, \quad
    \mathbf{C} = \begin{bmatrix} -2 & 0 \\ 0 & -3 \end{bmatrix}, \quad
    \mathbf{D} = \begin{bmatrix} 0 & 0 \\ 0 & -1 \end{bmatrix}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
$\mathbf{A}$ 不定；$\mathbf{B}$ 半正定但非正定；$\mathbf{C}$ 负定；$\mathbf{D}$ 半负定但非负定。
:::

::: exercise {#ex-la-67 title="含参对称矩阵的正定性"}
讨论参数 $a$ 满足什么条件时，矩阵

$$
\mathbf{A} = \begin{bmatrix} a & 2 \\ 2 & 3 \end{bmatrix}
$$ {numbered=false}

  分别为正定矩阵、半正定但不正定的矩阵、不定矩阵。
:::

::: solution {fold="closed"}
正定：$a > \frac{4}{3}$；半正定但不正定：$a = \frac{4}{3}$；不定：$a < \frac{4}{3}$。
:::

::: exercise {#ex-la-68 title="格拉姆矩阵的正定性"}
已知矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 0 \\ 1 & 1 \\ 0 & 1 \end{bmatrix},
$$ {numbered=false}

  求 $\mathbf{G} = \mathbf{A}^{\mathsf{T}} \mathbf{A}$，计算其特征值并判断是否正定。进一步证明一般情形下 $\mathbf{A}^{\mathsf{T}} \mathbf{A} \succeq \mathbf{0}$，且 $\mathbf{A}^{\mathsf{T}} \mathbf{A} \succ \mathbf{0} \iff \mathbf{A}$ 满列秩。
:::

::: solution {fold="closed"}
计算得

$$
\mathbf{G} = \mathbf{A}^{\mathsf{T}} \mathbf{A} = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix},
$$ {numbered=false}

特征值为 $3, 1$，故正定。一般证明利用 $\mathbf{x}^{\mathsf{T}} \mathbf{A}^{\mathsf{T}} \mathbf{A} \mathbf{x} = \left\lVert \mathbf{A}\mathbf{x} \right\rVert_2^2 \geq 0$，且等号仅在 $\mathbf{x} \in \ker\left(\mathbf{A}\right)$ 时成立。
:::

::: exercise {#ex-la-69 title="瑞利商极值"}
设矩阵

$$
\mathbf{A} = \begin{bmatrix} 4 & 1 \\ 1 & 4 \end{bmatrix},
$$ {numbered=false}

  求 $\max_{\left\lVert \mathbf{x} \right\rVert_2 = 1} \mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x}$ 与 $\min_{\left\lVert \mathbf{x} \right\rVert_2 = 1} \mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x}$，并求取得最大值与最小值的单位方向。
:::

::: solution {fold="closed"}
最大值为 $5$（单位方向 $\pm \frac{1}{\sqrt{2}}\left(1, 1\right)^{\mathsf{T}}$），最小值为 $3$（单位方向 $\pm \frac{1}{\sqrt{2}}\left(1, -1\right)^{\mathsf{T}}$）。
:::

::: exercise {#ex-la-70 title="西尔维斯特惯性定律"}
设 $\mathbf{A} = \diag\left(2, -1, 0\right)$，对任意可逆矩阵 $\mathbf{P}$ 定义 $\mathbf{B} = \mathbf{P}^{\mathsf{T}} \mathbf{A} \mathbf{P}$。讨论 $\mathbf{B}$ 的正、负、零特征值数量，证明合同变换保持二次型的正负惯性指数，并解释合同变换与相似变换的区别。
:::

::: solution {fold="closed"}
$\mathbf{B}$ 的正、负、零特征值各 $1$ 个。可逆坐标变换 $\mathbf{x} \mapsto \mathbf{P}\mathbf{x}$ 保持二次型严格为正/为负的最大子空间维数及核空间维数（惯性指数），而相似变换保持具体特征值不变。
:::

::: exercise {#ex-la-71 title="勒夫纳偏序的求逆反序性"}
设 $\mathbf{A}, \mathbf{B}$ 为实对称正定矩阵，且 $\mathbf{A} \succeq \mathbf{B} \succ \mathbf{0}$，证明 $\mathbf{B}^{-1} \succeq \mathbf{A}^{-1}$（提示：考虑 $\mathbf{B}^{-1/2} \mathbf{A} \mathbf{B}^{-1/2}$ 的特征值）。
:::

::: solution {fold="closed"}
令 $\mathbf{C} = \mathbf{B}^{-1/2} \mathbf{A} \mathbf{B}^{-1/2} \succeq \mathbf{I}$，由谱定理知其特征值均不小于 $1$，故 $\mathbf{C}^{-1} \preceq \mathbf{I}$；两端施以合同变换 $\mathbf{B}^{-1/2}\left(\cdot\right)\mathbf{B}^{-1/2}$ 即得 $\mathbf{A}^{-1} \preceq \mathbf{B}^{-1}$。
:::

::: exercise {#ex-la-72 title="舒尔补与分块正定判据"}
设实对称分块矩阵

$$
\mathbf{M} = \begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{B}^{\mathsf{T}} & \mathbf{D} \end{bmatrix}.
$$ {numbered=false}

  证明 $\mathbf{M} \succ \mathbf{0}$ 当且仅当 $\mathbf{A} \succ \mathbf{0}$ 且 $\mathbf{D} - \mathbf{B}^{\mathsf{T}} \mathbf{A}^{-1} \mathbf{B} \succ \mathbf{0}$。
:::

::: solution {fold="closed"}
利用分块二次型配方恒等式

$$
\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} + 2\mathbf{x}^{\mathsf{T}} \mathbf{B} \mathbf{y} + \mathbf{y}^{\mathsf{T}} \mathbf{D} \mathbf{y}
  = \left(\mathbf{x} + \mathbf{A}^{-1} \mathbf{B} \mathbf{y}\right)^{\mathsf{T}} \mathbf{A} \left(\mathbf{x} + \mathbf{A}^{-1} \mathbf{B} \mathbf{y}\right)
    + \mathbf{y}^{\mathsf{T}} \left(\mathbf{D} - \mathbf{B}^{\mathsf{T}} \mathbf{A}^{-1} \mathbf{B}\right)\mathbf{y},
$$ {numbered=false}

结合主子矩阵 $\mathbf{A}$ 的正定性立得充要条件。
:::

### LU、QR 与 Cholesky 分解

::: exercise {#ex-la-73 title="LU 分解与三角求解"}
对矩阵

$$
\mathbf{A} = \begin{bmatrix} 2 & 1 \\ 4 & 3 \end{bmatrix}
$$ {numbered=false}

  进行 LU 分解（要求 $\mathbf{L}$ 为单位下三角矩阵），并利用分解求解 $\mathbf{A}\mathbf{x} = \left(1, 3\right)^{\mathsf{T}}$。
:::

::: solution {fold="closed"}
因子矩阵为

$$
\mathbf{L} = \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}, \qquad
  \mathbf{U} = \begin{bmatrix} 2 & 1 \\ 0 & 1 \end{bmatrix},
$$ {numbered=false}

前向代入与回代得方程解 $\mathbf{x} = \left(0, 1\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-la-74 title="选主元 LU 分解"}
给定矩阵

$$
\mathbf{A} = \begin{bmatrix} 0 & 2 \\ 1 & 3 \end{bmatrix},
$$ {numbered=false}

  说明为什么普通无主元 LU 分解会遇到问题；求 $\mathbf{P}\mathbf{A} = \mathbf{L}\mathbf{U}$，并求解 $\mathbf{A}\mathbf{x} = \left(4, 5\right)^{\mathsf{T}}$。
:::

::: solution {fold="closed"}
左上角初始主元为 $0$，无法直接消元，需交换两行。得

$$
\mathbf{P} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}, \qquad
  \mathbf{L} = \mathbf{I}_2, \qquad
  \mathbf{U} = \begin{bmatrix} 1 & 3 \\ 0 & 2 \end{bmatrix},
$$ {numbered=false}

方程解为 $\mathbf{x} = \left(-1, 2\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-la-75 title="薄 QR 分解"}
通过 Gram–Schmidt 方法对矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 1 \\ 1 & 0 \\ 0 & 1 \end{bmatrix}
$$ {numbered=false}

  进行薄 QR 分解，求 $\mathbf{Q}, \mathbf{R}$ 并验证 $\mathbf{Q}^{\mathsf{T}} \mathbf{Q} = \mathbf{I}$ 与 $\mathbf{Q}\mathbf{R} = \mathbf{A}$。
:::

::: solution {fold="closed"}
薄 QR 分解为

$$
\mathbf{Q} = \begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{6}} \\ 0 & \frac{2}{\sqrt{6}} \end{bmatrix}, \qquad
  \mathbf{R} = \begin{bmatrix} \sqrt{2} & \frac{1}{\sqrt{2}} \\ 0 & \frac{\sqrt{6}}{2} \end{bmatrix},
$$ {numbered=false}

直接验证得 $\mathbf{Q}^{\mathsf{T}} \mathbf{Q} = \mathbf{I}_2$ 且 $\mathbf{Q}\mathbf{R} = \mathbf{A}$。
:::

::: exercise {#ex-la-76 title="Cholesky 分解"}
已知矩阵

$$
\mathbf{A} = \begin{bmatrix} 4 & 2 \\ 2 & 3 \end{bmatrix},
$$ {numbered=false}

  求主对角元素均为正的下三角矩阵 $\mathbf{L}$ 使得 $\mathbf{A} = \mathbf{L} \mathbf{L}^{\mathsf{T}}$。
:::

::: solution {fold="closed"}
下三角 Cholesky 因子为

$$
\mathbf{L} = \begin{bmatrix} 2 & 0 \\ 1 & \sqrt{2} \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-la-77 title="LDLT 分解"}
对矩阵

$$
\mathbf{A} = \begin{bmatrix} 2 & 4 \\ 4 & 3 \end{bmatrix}
$$ {numbered=false}

  进行 $\mathbf{A} = \mathbf{L} \mathbf{D} \mathbf{L}^{\mathsf{T}}$ 分解（$\mathbf{L}$ 为单位下三角矩阵），并说明为什么该矩阵不能在实数域下进行普通 Cholesky 分解。
:::

::: solution {fold="closed"}
$\mathbf{L}\mathbf{D}\mathbf{L}^{\mathsf{T}}$ 分解因子为

$$
\mathbf{L} = \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}, \qquad
  \mathbf{D} = \begin{bmatrix} 2 & 0 \\ 0 & -5 \end{bmatrix}.
$$ {numbered=false}

因原矩阵不定（特征值一正一负），不能在实数域下分解为 $\mathbf{L} \mathbf{L}^{\mathsf{T}}$。
:::

::: exercise {#ex-la-78 title="基于 QR 分解的最小二乘求解"}
给定矩阵与向量

$$
\mathbf{A} = \begin{bmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 1 \\ 0 \\ 2 \end{bmatrix}.
$$ {numbered=false}

  不使用正规方程，利用薄 QR 分解求解 $\min_{\mathbf{x}} \left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2$，并解释为什么该方法通常比直接构造 $\mathbf{A}^{\mathsf{T}} \mathbf{A}$ 更稳定。
:::

::: solution {fold="closed"}
薄 QR 分解为

$$
\mathbf{Q} = \begin{bmatrix} \frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{3}} & 0 \\ \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{2}} \end{bmatrix}, \qquad
  \mathbf{R} = \begin{bmatrix} \sqrt{3} & \sqrt{3} \\ 0 & \sqrt{2} \end{bmatrix},
$$ {numbered=false}

解上三角系统 $\mathbf{R}\mathbf{x} = \mathbf{Q}^{\mathsf{T}} \mathbf{b}$ 得 $\mathbf{x} = \left(\frac{1}{2}, \frac{1}{2}\right)^{\mathsf{T}}$。QR 方法避免显式构造 $\mathbf{A}^{\mathsf{T}} \mathbf{A}$，从而避免条件数平方。
:::

::: exercise {#ex-la-79 title="Householder 反射矩阵"}
给定 $\mathbf{x} = \left(3, 4\right)^{\mathsf{T}}$，构造 Householder 反射矩阵 $\mathbf{H} = \mathbf{I} - 2\mathbf{v}\mathbf{v}^{\mathsf{T}} / \left(\mathbf{v}^{\mathsf{T}} \mathbf{v}\right)$ 使得 $\mathbf{H}\mathbf{x} = \left(5, 0\right)^{\mathsf{T}}$，并验证 $\mathbf{H}^{\mathsf{T}} = \mathbf{H}$ 与 $\mathbf{H}^{\mathsf{T}} \mathbf{H} = \mathbf{I}$。
:::

::: solution {fold="closed"}
取 $\mathbf{v} = \mathbf{x} - \left(5, 0\right)^{\mathsf{T}} = \left(-2, 4\right)^{\mathsf{T}}$，反射矩阵为

$$
\mathbf{H} = \begin{bmatrix} \frac{3}{5} & \frac{4}{5} \\ \frac{4}{5} & -\frac{3}{5} \end{bmatrix},
$$ {numbered=false}

易验 $\mathbf{H}^{\mathsf{T}} = \mathbf{H}$ 且 $\mathbf{H}^{\mathsf{T}} \mathbf{H} = \mathbf{I}_2$。
:::

::: exercise {#ex-la-80 title="Cholesky 分解存在唯一性证明"}
证明任意实对称正定矩阵都存在唯一的 Cholesky 分解 $\mathbf{A} = \mathbf{L} \mathbf{L}^{\mathsf{T}}$，其中 $\mathbf{L}$ 为对角元素全为正的下三角矩阵（提示：使用分块矩阵、舒尔补和数学归纳法）。
:::

::: solution {fold="closed"}
存在性对维数施归纳法：按首行首列分块后由 $\mathbf{A} \succ \mathbf{0}$ 知 $a_{11} > 0$ 且舒尔补仍对称正定；唯一性利用若 $\mathbf{L}_1 \mathbf{L}_1^{\mathsf{T}} = \mathbf{L}_2 \mathbf{L}_2^{\mathsf{T}}$，则 $\mathbf{L}_2^{-1} \mathbf{L}_1$ 既是正交矩阵又是对角元全正的下三角矩阵，必为 $\mathbf{I}$（完整证明见@ref(thm-la-cholesky)）。
:::

### SVD、伪逆与其他矩阵分解

::: exercise {#ex-la-81 title="完整奇异值分解"}
求矩阵

$$
\mathbf{A} = \begin{bmatrix} 3 & 0 \\ 0 & -2 \\ 0 & 0 \end{bmatrix}
$$ {numbered=false}

  的完整 SVD $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$，并给出三个因子矩阵的形状。
:::

::: solution {fold="closed"}
完整 SVD 的三个因子（形状依次为 $3 \times 3$、$3 \times 2$、$2 \times 2$）为

$$
\mathbf{U} = \diag\left(1, -1, 1\right), \qquad
  \boldsymbol{\Sigma} = \begin{bmatrix} 3 & 0 \\ 0 & 2 \\ 0 & 0 \end{bmatrix}, \qquad
  \mathbf{V} = \mathbf{I}_2.
$$ {numbered=false}
:::

::: exercise {#ex-la-82 title="秩一矩阵的 SVD"}
求矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}
$$ {numbered=false}

  的特征值、奇异值以及一组左右奇异向量，完成 SVD，并解释为什么该矩阵只有一个非零奇异值。
:::

::: solution {fold="closed"}
特征值与奇异值均为 $5, 0$；可取 $\boldsymbol{\Sigma} = \diag\left(5, 0\right)$ 与正交矩阵

$$
\mathbf{U} = \mathbf{V} = \frac{1}{\sqrt{5}}\begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix}.
$$ {numbered=false}

因 $\rank\left(\mathbf{A}\right) = 1$，故仅有一个非零奇异值。
:::

::: exercise {#ex-la-83 title="Moore–Penrose 伪逆与最小范数解"}
对@ref(ex-la-82) 中的矩阵 $\mathbf{A}$ 利用 SVD 求伪逆 $\mathbf{A}^+$，验证 Moore–Penrose 的四条条件，然后求 $\min_{\mathbf{x}} \left\lVert \mathbf{A}\mathbf{x} - \left(1, 0\right)^{\mathsf{T}} \right\rVert_2^2$ 的最小范数解。
:::

::: solution {fold="closed"}
伪逆为

$$
\mathbf{A}^+ = \frac{1}{25}\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix},
$$ {numbered=false}

直接验证四条 Penrose 条件均成立；最小范数最小二乘解为 $\mathbf{x}^* = \mathbf{A}^+\left(1, 0\right)^{\mathsf{T}} = \left(\frac{1}{25}, \frac{2}{25}\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-la-84 title="截断 SVD 与保留能量"}
给定 $\mathbf{A} = \diag\left(8, 4, 2, 1\right)$，求其最佳秩二近似矩阵 $\mathbf{A}_2$，计算 $\left\lVert \mathbf{A} - \mathbf{A}_2 \right\rVert_{\mathrm{F}}$、$\left\lVert \mathbf{A} - \mathbf{A}_2 \right\rVert_2$ 以及保留的平方奇异值能量比例。
:::

::: solution {fold="closed"}
$\mathbf{A}_2 = \diag\left(8, 4, 0, 0\right)$，$\left\lVert \mathbf{A} - \mathbf{A}_2 \right\rVert_{\mathrm{F}} = \sqrt{5}$，$\left\lVert \mathbf{A} - \mathbf{A}_2 \right\rVert_2 = 2$；保留的平方奇异值能量比例为 $\left(64 + 16\right) / \bigl(64 + 16 + 4 + 1\bigr) = \frac{16}{17} \approx 94.12\%$。
:::

::: exercise {#ex-la-85 title="若尔当块的幂与矩阵指数"}
给定若尔当块

$$
\mathbf{J} = \begin{bmatrix} 3 & 1 \\ 0 & 3 \end{bmatrix},
$$ {numbered=false}

  利用 $\mathbf{J} = 3\mathbf{I} + \mathbf{N}$（$\mathbf{N}^2 = \mathbf{0}$）求 $\mathbf{J}^n$ 与 $\mathrm{e}^{t\mathbf{J}}$。
:::

::: solution {fold="closed"}
利用 $\mathbf{N}^2 = \mathbf{0}$ 与二项式及幂级数展开得

$$
\mathbf{J}^n = \begin{bmatrix} 3^n & n 3^{n-1} \\ 0 & 3^n \end{bmatrix}, \qquad
  \mathrm{e}^{t\mathbf{J}} = \mathrm{e}^{3t}\begin{bmatrix} 1 & t \\ 0 & 1 \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-la-86 title="实舒尔分解"}
给定矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 0 \\ 2 & 3 \end{bmatrix},
$$ {numbered=false}

  求一个实舒尔分解 $\mathbf{A} = \mathbf{Q} \mathbf{T} \mathbf{Q}^{\mathsf{T}}$（$\mathbf{Q}$ 为正交矩阵，$\mathbf{T}$ 为上三角矩阵），并比较舒尔分解与特征分解的适用条件。
:::

::: solution {fold="closed"}
取置换正交矩阵与上三角矩阵

$$
\mathbf{Q} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}, \qquad
  \mathbf{T} = \begin{bmatrix} 3 & 2 \\ 0 & 1 \end{bmatrix}.
$$ {numbered=false}

舒尔分解对任意复方阵（及全实特征值实方阵）普遍成立，不要求具备完整线性无关特征向量组；而对角化要求存在 $n$ 个线性无关特征向量。
:::

::: exercise {#ex-la-87 title="极分解"}
求矩阵

$$
\mathbf{A} = \begin{bmatrix} 0 & -2 \\ 3 & 0 \end{bmatrix}
$$ {numbered=false}

  的右极分解 $\mathbf{A} = \mathbf{Q}\mathbf{H}$（其中 $\mathbf{H} = \left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)^{1/2}$），并分别解释 $\mathbf{Q}$ 和 $\mathbf{H}$ 的几何意义。
:::

::: solution {fold="closed"}
计算得 $\mathbf{H} = \left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)^{1/2} = \diag\left(3, 2\right)$，旋转因子为

$$
\mathbf{Q} = \mathbf{A} \mathbf{H}^{-1} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix},
$$ {numbered=false}

几何意义为先沿两坐标轴分别拉伸 $\left(3, 2\right)$ 倍，再逆时针旋转 $90^\circ$。
:::

::: exercise {#ex-la-88 title="Eckart–Young–Mirsky 定理证明"}
设 $\displaystyle \mathbf{A} = \sum_{i=1}^r \sigma_i \mathbf{u}_i \mathbf{v}_i^{\mathsf{T}}$，定义截断矩阵 $\displaystyle \mathbf{A}_k = \sum_{i=1}^k \sigma_i \mathbf{u}_i \mathbf{v}_i^{\mathsf{T}}$（$1 \leq k < r$）。证明

$$
\left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_{\mathrm{F}}^2 = \sum_{i=k+1}^r \sigma_i^2, \qquad \left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_2 = \sigma_{k+1},
$$ {numbered=false}

  并进一步证明对任意秩不超过 $k$ 的矩阵 $\mathbf{B}$，有 $\left\lVert \mathbf{A} - \mathbf{B} \right\rVert_2 \geq \sigma_{k+1}$，即截断 SVD 在谱范数下最优。
:::

::: solution {fold="closed"}
残差 $\displaystyle \mathbf{A} - \mathbf{A}_k = \sum_{i=k+1}^r \sigma_i \mathbf{u}_i \mathbf{v}_i^{\mathsf{T}}$ 的非零奇异值恰为 $\sigma_{k+1}, \dots, \sigma_r$，直接给出两范数表达式。对任意 $\rank\left(\mathbf{B}\right) \leq k$，由维数公式 $\dim\left(\ker \mathbf{B} \cap \Span\left(\mathbf{v}_1, \dots, \mathbf{v}_{k+1}\right)\right) \geq 1$，取交集中单位向量 $\mathbf{x}$ 即得 $\left\lVert \mathbf{A} - \mathbf{B} \right\rVert_2 \geq \left\lVert \mathbf{A}\mathbf{x} \right\rVert_2 \geq \sigma_{k+1}$（完整证明见@ref(thm-la-eckart-young)）。
:::

### 矩阵分析与数值线性代数

::: exercise {#ex-la-89 title="矩阵范数计算"}
给定矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & -2 \\ 3 & 0 \end{bmatrix},
$$ {numbered=false}

  计算 $\left\lVert \mathbf{A} \right\rVert_1$、$\left\lVert \mathbf{A} \right\rVert_\infty$、$\left\lVert \mathbf{A} \right\rVert_{\mathrm{F}}$、$\left\lVert \mathbf{A} \right\rVert_2$，注意区分矩阵元素的最大绝对值与诱导矩阵范数。
:::

::: solution {fold="closed"}
$\left\lVert \mathbf{A} \right\rVert_1 = 4$，$\left\lVert \mathbf{A} \right\rVert_\infty = 3$，$\left\lVert \mathbf{A} \right\rVert_{\mathrm{F}} = \sqrt{14}$，$\left\lVert \mathbf{A} \right\rVert_2 = \sqrt{7 + \sqrt{13}}$（由 $\mathbf{A}^{\mathsf{T}} \mathbf{A}$ 最大特征值开方得）。
:::

::: exercise {#ex-la-90 title="条件数与扰动放大"}
给定 $\mathbf{A} = \diag\left(1, 0.001\right)$，$\mathbf{b} = \left(1, 0.001\right)^{\mathsf{T}}$，求 $\kappa_2\left(\mathbf{A}\right)$ 与 $\mathbf{A}\mathbf{x} = \mathbf{b}$ 的解。将右端项扰动为 $\mathbf{b}' = \mathbf{b} + \left(0, 0.001\right)^{\mathsf{T}}$，求新解并比较输入与输出的相对误差。
:::

::: solution {fold="closed"}
$\kappa_2\left(\mathbf{A}\right) = 1000$；原解 $\mathbf{x} = \left(1, 1\right)^{\mathsf{T}}$，扰动后解 $\mathbf{x}' = \left(1, 2\right)^{\mathsf{T}}$；右端项相对误差约 $0.1\%$，而解的相对误差高达 $1 / \sqrt{2} \approx 70.71\%$。
:::

::: exercise {#ex-la-91 title="幂迭代"}
已知 $\mathbf{A} = \diag\left(4, 2\right)$，初始向量 $\mathbf{x}_0 = \left(1, 1\right)^{\mathsf{T}}$，执行三次幂迭代 $\mathbf{x}_{k+1} = \mathbf{A}\mathbf{x}_k / \left\lVert \mathbf{A}\mathbf{x}_k \right\rVert_2$，计算每次所得向量及瑞利商，分析其收敛趋势。
:::

::: solution {fold="closed"}
一般地 $\mathbf{x}_k = \left(2^k, 1\right)^{\mathsf{T}} / \sqrt{4^k + 1}$；前三次瑞利商依次为 $\frac{18}{5}, \frac{66}{17}, \frac{258}{65}$，以因子 $\left(2 / 4\right)^2 = \frac{1}{4}$ 迅速收敛至主特征值 $4$ 与主特征方向 $\left(1, 0\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-la-92 title="雅可比迭代法"}
使用雅可比迭代求解

$$
\begin{cases}
      4x + y = 1, \\
      2x + 3y = 2,
    \end{cases}
$$ {numbered=false}

  从 $x^{\left(0\right)} = y^{\left(0\right)} = 0$ 开始计算前两次迭代；写出迭代矩阵，计算其谱半径并判断收敛性。
:::

::: solution {fold="closed"}
$\left(x^{\left(1\right)}, y^{\left(1\right)}\right) = \left(\frac{1}{4}, \frac{2}{3}\right)$，$\left(x^{\left(2\right)}, y^{\left(2\right)}\right) = \left(\frac{1}{12}, \frac{1}{2}\right)$；雅可比迭代矩阵为

$$
\mathbf{T} = \begin{bmatrix} 0 & -\frac{1}{4} \\ -\frac{2}{3} & 0 \end{bmatrix},
$$ {numbered=false}

谱半径 $\rho\left(\mathbf{T}\right) = 1 / \sqrt{6} < 1$，故迭代对任意初值收敛。
:::

::: exercise {#ex-la-93 title="共轭梯度法"}
已知矩阵与向量

$$
\mathbf{A} = \begin{bmatrix} 4 & 1 \\ 1 & 3 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 1 \\ 2 \end{bmatrix},
$$ {numbered=false}

  从 $\mathbf{x}_0 = \mathbf{0}$ 开始手动执行共轭梯度法的第一次迭代，求 $\mathbf{r}_0, \mathbf{p}_0, \alpha_0, \mathbf{x}_1, \mathbf{r}_1, \beta_0, \mathbf{p}_1$；再求精确解，并说明精确算术下 CG 为什么至多只需两次迭代。
:::

::: solution {fold="closed"}
$\mathbf{r}_0 = \mathbf{p}_0 = \left(1, 2\right)^{\mathsf{T}}$，$\alpha_0 = \frac{1}{4}$，$\mathbf{x}_1 = \left(\frac{1}{4}, \frac{1}{2}\right)^{\mathsf{T}}$，$\mathbf{r}_1 = \left(-\frac{1}{2}, \frac{1}{4}\right)^{\mathsf{T}}$，$\beta_0 = \frac{1}{16}$，$\mathbf{p}_1 = \left(-\frac{7}{16}, \frac{3}{8}\right)^{\mathsf{T}}$；精确解为 $\left(\frac{1}{11}, \frac{7}{11}\right)^{\mathsf{T}}$。因搜索方向关于 $\mathbf{A}$ 两两共轭且 $\RR^2$ 维数为 $2$，精确算术下至多两步必精确终止。
:::

::: exercise {#ex-la-94 title="稀疏矩阵存储格式与 SpMV"}
给定稀疏矩阵

$$
\mathbf{A} = \begin{bmatrix} 4 & 0 & 1 \\ 0 & 3 & 0 \\ 2 & 0 & 5 \end{bmatrix},
$$ {numbered=false}

  写出其 COO、CSR 和 CSC 存储格式（统一使用 0-based 索引），并利用稀疏存储计算 $\mathbf{A}\mathbf{x}$（其中 $\mathbf{x} = \left(1, 2, 3\right)^{\mathsf{T}}$）。
:::

::: solution {fold="closed"}
0-based 稀疏存储格式如下：COO 为 $\text{row} = \left[0, 0, 1, 2, 2\right]$、$\text{col} = \left[0, 2, 1, 0, 2\right]$、$\text{data} = \left[4, 1, 3, 2, 5\right]$；CSR 为 $\text{data} = \left[4, 1, 3, 2, 5\right]$、$\text{indices} = \left[0, 2, 1, 0, 2\right]$、$\text{indptr} = \left[0, 2, 3, 5\right]$；CSC 为 $\text{data} = \left[4, 2, 3, 1, 5\right]$、$\text{indices} = \left[0, 2, 1, 0, 2\right]$、$\text{indptr} = \left[0, 2, 3, 5\right]$；乘积结果 $\mathbf{A}\mathbf{x} = \left(7, 6, 17\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-la-95 title="矩阵指数与线性常微分方程"}
求矩阵

$$
\mathbf{A} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}
$$ {numbered=false}

  的矩阵指数 $\mathrm{e}^{t\mathbf{A}}$，并求解线性常微分方程 $\frac{\mathrm{d} \mathbf{x}}{\mathrm{d} t} = \mathbf{A}\mathbf{x}$（$\mathbf{x}\left(0\right) = \left(1, 0\right)^{\mathsf{T}}$），解释解的几何意义。
:::

::: solution {fold="closed"}
矩阵指数为二维旋转矩阵

$$
\mathrm{e}^{t\mathbf{A}} = \begin{bmatrix} \cos t & -\sin t \\ \sin t & \cos t \end{bmatrix},
$$ {numbered=false}

解为 $\mathbf{x}\left(t\right) = \left(\cos t, \sin t\right)^{\mathsf{T}}$，几何上表示沿单位圆周的匀速逆时针圆周运动。
:::

::: exercise {#ex-la-96 title="正规方程的条件数平方与数值稳定性"}
证明对满列秩矩阵 $\mathbf{A}$ 有 $\kappa_2\left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right) = \kappa_2\left(\mathbf{A}\right)^2$。若 $\kappa_2\left(\mathbf{A}\right) = 10^8$，求 $\kappa_2\left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)$，并结合 IEEE 754 双精度浮点数的机器精度，分析用正规方程、QR 分解和 SVD 求解最小二乘时可能出现的数值问题。
:::

::: solution {fold="closed"}
证明见@ref(prop-la-cond-ata)。当 $\kappa_2\left(\mathbf{A}\right) = 10^8$ 时，$\kappa_2\left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right) = 10^{16}$，已超过 IEEE 754 双精度机器精度倒数（约 $4.5 \times 10^{15}$），正规方程会几乎丧失全部有效数字甚至数值奇异；QR 与 SVD 避免构造 $\mathbf{A}^{\mathsf{T}} \mathbf{A}$，但精度仍受原始条件数 $10^8$ 限制。
:::

### 矩阵微积分

::: exercise {#ex-la-97 title="梯度与海森矩阵"}
已知 $f\left(x, y\right) = x^2 + 3xy + 2y^2 - 4x$，求梯度与海森矩阵，计算它们在 $\left(1, 2\right)$ 处的值，并判断函数是否为凸函数。
:::

::: solution {fold="closed"}
梯度 $\nabla f = \left(2x + 3y - 4,\; 3x + 4y\right)^{\mathsf{T}}$，在 $\left(1, 2\right)$ 处为 $\left(4, 11\right)^{\mathsf{T}}$；海森矩阵为

$$
\mathbf{H} = \begin{bmatrix} 2 & 3 \\ 3 & 4 \end{bmatrix},
$$ {numbered=false}

因 $\det\left(\mathbf{H}\right) = -1 < 0$，海森矩阵不定，故函数非凸。
:::

::: exercise {#ex-la-98 title="雅可比矩阵"}
已知 $\mathbf{f}\left(x, y\right) = \left(xy,\; x^2 + y^2,\; \mathrm{e}^x\right)^{\mathsf{T}}$，求雅可比矩阵及 $\mathbf{J}_{\mathbf{f}}\left(0, 2\right)$，说明该雅可比矩阵的形状与几何含义。
:::

::: solution {fold="closed"}
雅可比矩阵及其在 $\left(0, 2\right)$ 处的值（形状 $3 \times 2$）为

$$
\mathbf{J}_{\mathbf{f}}\left(x, y\right) = \begin{bmatrix} y & x \\ 2x & 2y \\ \mathrm{e}^x & 0 \end{bmatrix}, \qquad
  \mathbf{J}_{\mathbf{f}}\left(0, 2\right) = \begin{bmatrix} 2 & 0 \\ 0 & 4 \\ 1 & 0 \end{bmatrix},
$$ {numbered=false}

将二维输入空间的微小扰动线性映射到三维输出空间。
:::

::: exercise {#ex-la-99 title="链式法则与反向传播"}
设 $\mathbf{z} = \mathbf{W}\mathbf{x} + \mathbf{b}$，$L = \frac{1}{2}\left\lVert \mathbf{z} - \mathbf{y} \right\rVert_2^2$，其中 $\mathbf{W} \in \RR^{m \times n}$，$\mathbf{x} \in \RR^n$，$\mathbf{b}, \mathbf{y} \in \RR^m$。分别推导 $\frac{\partial L}{\partial \mathbf{z}}$、$\frac{\partial L}{\partial \mathbf{W}}$、$\frac{\partial L}{\partial \mathbf{b}}$、$\frac{\partial L}{\partial \mathbf{x}}$，并核对每个梯度的形状。
:::

::: solution {fold="closed"}
记残差 $\mathbf{r} = \mathbf{W}\mathbf{x} + \mathbf{b} - \mathbf{y} \in \RR^m$，则 $\nabla_{\mathbf{z}} L = \mathbf{r} \in \RR^m$，$\nabla_{\mathbf{W}} L = \mathbf{r}\mathbf{x}^{\mathsf{T}} \in \RR^{m \times n}$，$\nabla_{\mathbf{b}} L = \mathbf{r} \in \RR^m$，$\nabla_{\mathbf{x}} L = \mathbf{W}^{\mathsf{T}} \mathbf{r} \in \RR^n$。
:::

::: exercise {#ex-la-100 title="二次型求导"}
对一般实方阵 $\mathbf{A}$，证明 $\nabla_{\mathbf{x}} \left(\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x}\right) = \left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)\mathbf{x}$，求其海森矩阵，并说明当 $\mathbf{A}$ 对称时公式如何简化。
:::

::: solution {fold="closed"}
取微分 $\mathrm{d}f = \left(\mathrm{d}\mathbf{x}\right)^{\mathsf{T}} \mathbf{A} \mathbf{x} + \mathbf{x}^{\mathsf{T}} \mathbf{A} \dif \mathbf{x} = \left(\left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)\mathbf{x}\right)^{\mathsf{T}} \dif \mathbf{x}$，得 $\nabla f = \left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)\mathbf{x}$ 与 $\mathbf{H} = \mathbf{A} + \mathbf{A}^{\mathsf{T}}$；若 $\mathbf{A}$ 对称则简化为 $2\mathbf{A}\mathbf{x}$ 与 $2\mathbf{A}$。
:::

::: exercise {#ex-la-101 title="迹技巧求矩阵梯度"}
设 $f\left(\mathbf{X}\right) = \tr\left(\mathbf{X}^{\mathsf{T}} \mathbf{A} \mathbf{X} \mathbf{B}\right)$（$\mathbf{A}, \mathbf{B}$ 为维度兼容的常量方阵），利用矩阵微分与迹的循环不变性推导 $\nabla_{\mathbf{X}} f$；当 $\mathbf{A}, \mathbf{B}$ 均对称时进一步化简。
:::

::: solution {fold="closed"}
由 $\mathrm{d}f = \tr\left(\left(\mathrm{d}\mathbf{X}\right)^{\mathsf{T}} \mathbf{A} \mathbf{X} \mathbf{B} + \mathbf{X}^{\mathsf{T}} \mathbf{A} \left(\mathrm{d}\mathbf{X}\right) \mathbf{B}\right) = \tr\left(\left(\mathbf{A}\mathbf{X}\mathbf{B} + \mathbf{A}^{\mathsf{T}} \mathbf{X} \mathbf{B}^{\mathsf{T}}\right)^{\mathsf{T}} \dif \mathbf{X}\right)$ 得 $\nabla_{\mathbf{X}} f = \mathbf{A}\mathbf{X}\mathbf{B} + \mathbf{A}^{\mathsf{T}} \mathbf{X} \mathbf{B}^{\mathsf{T}}$；若 $\mathbf{A}, \mathbf{B}$ 均对称则简化为 $2\mathbf{A}\mathbf{X}\mathbf{B}$。
:::

::: exercise {#ex-la-102 title="逆矩阵与对数行列式微分"}
证明 $\mathrm{d}\left(\mathbf{X}^{-1}\right) = -\mathbf{X}^{-1}\left(\mathrm{d}\mathbf{X}\right) \mathbf{X}^{-1}$ 与 $\mathrm{d}\log\det\left(\mathbf{X}\right) = \tr\left(\mathbf{X}^{-1}\dif \mathbf{X}\right)$。对 $\mathbf{X} = \diag\left(2, 3\right)$ 与

$$
\mathbf{E} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix},
$$ {numbered=false}

  求上述两个函数沿方向 $\mathbf{E}$ 的方向导数。
:::

::: solution {fold="closed"}
理论证明见@ref(prop-la-logdet-diff)。代入数值计算得 $D\log\det\left(\mathbf{X}\right)\left[\mathbf{E}\right] = \tr\left(\mathbf{X}^{-1} \mathbf{E}\right) = \frac{1}{2} + \frac{4}{3} = \frac{11}{6}$，以及

$$
D\left(\mathbf{X}^{-1}\right)\left[\mathbf{E}\right] = -\mathbf{X}^{-1} \mathbf{E} \mathbf{X}^{-1} = \begin{bmatrix} -\frac{1}{4} & -\frac{1}{3} \\ -\frac{1}{2} & -\frac{4}{9} \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-la-103 title="Fréchet 导数与克罗内克积雅可比"}
给定 $F\left(\mathbf{X}\right) = \mathbf{X}^3$，求 $DF\left(\mathbf{X}\right)\left[\mathbf{E}\right]$；再对 $G\left(\mathbf{X}\right) = \mathbf{X}^2$ 求 Fréchet 导数，并用克罗内克积写出 $\frac{\partial \vecop\left(G\left(\mathbf{X}\right)\right)}{\partial \vecop\left(\mathbf{X}\right)}$。解释为何一般不能把 $D\left(\mathbf{X}^3\right)\left[\mathbf{E}\right]$ 写作 $3\mathbf{X}^2 \mathbf{E}$。
:::

::: solution {fold="closed"}
$DF\left(\mathbf{X}\right)\left[\mathbf{E}\right] = \mathbf{E} \mathbf{X}^2 + \mathbf{X} \mathbf{E} \mathbf{X} + \mathbf{X}^2 \mathbf{E}$；$DG\left(\mathbf{X}\right)\left[\mathbf{E}\right] = \mathbf{E}\mathbf{X} + \mathbf{X}\mathbf{E}$，向量化雅可比矩阵为 $\mathbf{J}_G = \mathbf{X}^{\mathsf{T}} \otimes \mathbf{I} + \mathbf{I} \otimes \mathbf{X}$。由于矩阵乘法一般不可交换，各项无法合并为 $3\mathbf{X}^2 \mathbf{E}$。
:::

::: exercise {#ex-la-104 title="JVP、VJP 与 HVP"}
设 $\mathbf{f}\left(x, y\right) = \left(x^2 + y,\; xy\right)^{\mathsf{T}}$，在点 $\left(1, 2\right)$ 处求雅可比矩阵。给定 $\mathbf{v} = \left(1, -1\right)^{\mathsf{T}}$，$\mathbf{w} = \left(2, 3\right)^{\mathsf{T}}$，分别求 $\mathbf{J}\mathbf{v}$ 与 $\mathbf{w}^{\mathsf{T}} \mathbf{J}$。再对 $L\left(x, y\right) = x^2 + xy + y^2$ 计算海森–向量积 $\left(\nabla^2 L\right)\mathbf{v}$。
:::

::: solution {fold="closed"}
在 $\left(1, 2\right)$ 处雅可比矩阵为

$$
\mathbf{J} = \begin{bmatrix} 2 & 1 \\ 2 & 1 \end{bmatrix},
$$ {numbered=false}

故 $\mathbf{J}\mathbf{v} = \left(1, 1\right)^{\mathsf{T}}$，$\mathbf{w}^{\mathsf{T}} \mathbf{J} = \left(10, 5\right)$；对 $L$ 有 $\mathbf{H} = \left[\begin{smallmatrix} 2 & 1 \\ 1 & 2 \end{smallmatrix}\right]$，故 $\mathbf{H}\mathbf{v} = \left(1, -1\right)^{\mathsf{T}}$。
:::

### 优化理论

::: exercise {#ex-la-105 title="梯度下降法"}
给定 $f\left(\mathbf{x}\right) = \frac{1}{2}\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} - \mathbf{b}^{\mathsf{T}} \mathbf{x}$，其中

$$
\mathbf{A} = \begin{bmatrix} 4 & 1 \\ 1 & 2 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}.
$$ {numbered=false}

  求梯度、海森矩阵与全局最小点；取 $\mathbf{x}_0 = \mathbf{0}$、步长 $\alpha = 0.25$ 执行两次梯度下降。
:::

::: solution {fold="closed"}
$\nabla f = \mathbf{A}\mathbf{x} - \mathbf{b}$，$\mathbf{H} = \mathbf{A} \succ \mathbf{0}$，全局最小点 $\mathbf{x}^* = \left(0, 1\right)^{\mathsf{T}}$；两次梯度下降依次得 $\mathbf{x}_1 = \left(\frac{1}{4}, \frac{1}{2}\right)^{\mathsf{T}}$，$\mathbf{x}_2 = \left(\frac{1}{8}, \frac{11}{16}\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-la-106 title="牛顿法"}
求 $f\left(x, y\right) = x^2 + y^2 + xy - 3x - 3y$ 的全局最小点；从 $\left(0, 0\right)$ 开始执行一次牛顿迭代，并解释为什么此处一步即可到达最优解。
:::

::: solution {fold="closed"}
最优点为 $\left(1, 1\right)^{\mathsf{T}}$，海森矩阵 $\mathbf{H} = \left[\begin{smallmatrix} 2 & 1 \\ 1 & 2 \end{smallmatrix}\right]$ 为常矩阵；二次函数的二阶泰勒模型精确无误差，故牛顿法一步直达全局最优点。
:::

::: exercise {#ex-la-107 title="海森矩阵与临界点分类"}
判断原点对 $f_1\left(x, y\right) = x^4 + y^4$、$f_2\left(x, y\right) = -x^4 - y^4$、$f_3\left(x, y\right) = x^2 - y^2$、$f_4\left(x, y\right) = x^3 + y^2$ 分别属于局部极小、局部极大还是鞍点；计算各自的海森矩阵，说明为什么仅凭半正定海森矩阵无法确定临界点性质。
:::

::: solution {fold="closed"}
原点依次为：严格局部极小、严格局部极大、鞍点、鞍点；对应海森矩阵依次为 $\mathbf{0}$、$\mathbf{0}$、$\diag\left(2, -2\right)$、$\diag\left(0, 2\right)$。半正定（含零）海森矩阵无法区分极值点与鞍点，必须考察更高阶项。
:::

::: exercise {#ex-la-108 title="梯度下降收敛条件与最优步长"}
设 $f\left(\mathbf{x}\right) = \frac{1}{2}\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x}$（$\mathbf{A} \succ \mathbf{0}$）。证明梯度下降 $\mathbf{x}_{k+1} = \left(\mathbf{I} - \alpha \mathbf{A}\right)\mathbf{x}_k$ 对任意初值收敛到零向量的充要条件为 $0 < \alpha < 2 / \lambda_{\max}\left(\mathbf{A}\right)$，并推导使最坏方向收敛因子最小的固定步长。
:::

::: solution {fold="closed"}
收敛充要条件为 $\rho\left(\mathbf{I} - \alpha \mathbf{A}\right) = \max_i \left\lvert 1 - \alpha\lambda_i \right\rvert < 1 \iff 0 < \alpha < 2 / \lambda_{\max}\left(\mathbf{A}\right)$；最优固定步长为 $\alpha^* = 2 / \left(\lambda_{\max} + \lambda_{\min}\right)$，最坏方向收敛因子为 $\left(\kappa_2\left(\mathbf{A}\right) - 1\right) / \left(\kappa_2\left(\mathbf{A}\right) + 1\right)$。
:::

::: exercise {#ex-la-109 title="拉格朗日乘子法"}
求解等式约束优化问题 $\min_{x, y} \left(x^2 + 2y^2\right)$，满足 $x + y = 3$。写出拉格朗日函数，求乘子与最优解。
:::

::: solution {fold="closed"}
构造 $\mathcal{L} = x^2 + 2y^2 + \lambda\left(x + y - 3\right)$，解得最优点 $\left(2, 1\right)$，乘子 $\lambda = -4$，最小值 $6$。
:::

::: exercise {#ex-la-110 title="KKT 条件求解"}
求解 $\min_{x, y} \left(\left(x - 2\right)^2 + \left(y - 1\right)^2\right)$，满足 $x + y \leq 1,\; x \geq 0,\; y \geq 0$。写出完整 KKT 条件，求最优解及各约束对应的乘子，并区分活跃约束与非活跃约束。
:::

::: solution {fold="closed"}
将约束写为 $x + y - 1 \leq 0,\; -x \leq 0,\; -y \leq 0$，最优点为 $\left(1, 0\right)$，乘子 $\left(\lambda_1, \lambda_2, \lambda_3\right) = \left(2, 0, 0\right)$；第 1、3 约束活跃（第 3 约束退化活跃，乘子为 $0$），第 2 约束非活跃。
:::

::: exercise {#ex-la-111 title="高斯–牛顿与 Levenberg–Marquardt"}
设非线性残差 $\mathbf{r}\left(x\right) = \left(x^2 - 2,\; x - 1\right)^{\mathsf{T}}$，目标函数 $f\left(x\right) = \frac{1}{2}\left\lVert \mathbf{r}\left(x\right) \right\rVert_2^2$。从 $x_0 = 1$ 出发分别执行一次高斯–牛顿与 Levenberg–Marquardt（阻尼系数 $\lambda = 1$）迭代，比较步长差异。
:::

::: solution {fold="closed"}
在 $x_0 = 1$ 处，$\mathbf{r} = \left(-1, 0\right)^{\mathsf{T}}$，$\mathbf{J} = \left(2, 1\right)^{\mathsf{T}}$。高斯–牛顿步 $\Delta x = \frac{2}{5}$，$x_1 = \frac{7}{5}$；Levenberg–Marquardt（$\lambda = 1$）步 $\Delta x = \frac{1}{3}$，$x_1 = \frac{4}{3}$，阻尼项缩短了步长。
:::

::: exercise {#ex-la-112 title="二次凸优化的存在唯一性"}
设 $f\left(\mathbf{x}\right) = \frac{1}{2}\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} + \mathbf{b}^{\mathsf{T}} \mathbf{x} + c$（$\mathbf{A} = \mathbf{A}^{\mathsf{T}}$）。证明 $f$ 为凸函数当且仅当 $\mathbf{A} \succeq \mathbf{0}$；再分别讨论：

1. $\mathbf{A} \succ \mathbf{0}$ 时最优解是否唯一；
2. $\mathbf{A} \succeq \mathbf{0}$ 但奇异时何时存在最优解；
3. $\mathbf{A}$ 存在负特征值时是否存在全局最小值。
:::

::: solution {fold="closed"}
$\nabla^2 f = \mathbf{A}$，故 $f$ 凸当且仅当 $\mathbf{A} \succeq \mathbf{0}$。

1. $\mathbf{A} \succ \mathbf{0}$ 时唯一最优解为 $-\mathbf{A}^{-1}\mathbf{b}$；
2. $\mathbf{A} \succeq \mathbf{0}$ 奇异时仅当 $\mathbf{b} \in \im\left(\mathbf{A}\right)$ 存在最优解，解集为 $-\mathbf{A}^+\mathbf{b} + \ker\left(\mathbf{A}\right)$；
3. 存在负特征值时沿对应特征方向 $f \to -\infty$，无全局最小值。
:::

### 协方差矩阵、PCA 与统计应用

::: exercise {#ex-la-113 title="样本协方差与相关系数矩阵"}
给定三个二维样本 $\mathbf{x}_1 = \left(1, 1\right)^{\mathsf{T}}$，$\mathbf{x}_2 = \left(2, 3\right)^{\mathsf{T}}$，$\mathbf{x}_3 = \left(3, 2\right)^{\mathsf{T}}$。求均值向量、中心化数据矩阵、样本协方差矩阵（分母取 $N - 1$）与相关系数矩阵。
:::

::: solution {fold="closed"}
均值 $\bar{\mathbf{x}} = \left(2, 2\right)^{\mathsf{T}}$，中心化数据矩阵与样本协方差矩阵分别为

$$
\mathbf{X} = \begin{bmatrix} -1 & -1 \\ 0 & 1 \\ 1 & 0 \end{bmatrix}, \qquad
  \mathbf{S} = \frac{1}{2} \mathbf{X}^{\mathsf{T}} \mathbf{X} = \begin{bmatrix} 1 & \frac{1}{2} \\ \frac{1}{2} & 1 \end{bmatrix};
$$ {numbered=false}

因两分量样本方差均为 $1$，相关系数矩阵与 $\mathbf{S}$ 相同。
:::

::: exercise {#ex-la-114 title="主成分分析降维与重构"}
对@ref(ex-la-113) 的数据执行 PCA 降至一维，求第一主成分方向、各样本主成分得分、解释方差比例及利用第一主成分重构后的样本。
:::

::: solution {fold="closed"}
第一主成分方向 $\mathbf{v}_1 = \frac{1}{\sqrt{2}}\left(1, 1\right)^{\mathsf{T}}$，得分 $\mathbf{z} = \left(-\sqrt{2}, \frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)^{\mathsf{T}}$，对应特征值 $1.5$，解释方差比例 $75\%$；重构样本依次为 $\left(1, 1\right)^{\mathsf{T}},\; \left(2.5, 2.5\right)^{\mathsf{T}},\; \left(2.5, 2.5\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-la-115 title="PCA 白化"}
设零均值随机向量 $\mathbf{x}$ 的协方差矩阵为

$$
\boldsymbol{\Sigma} = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix},
$$ {numbered=false}

  求 PCA 白化矩阵 $\mathbf{W}$ 使得 $\mathbf{z} = \mathbf{W}\mathbf{x}$ 满足 $\operatorname{Cov}\left(\mathbf{z}\right) = \mathbf{I}$，并验证结果。
:::

::: solution {fold="closed"}
白化矩阵为

$$
\mathbf{W} = \boldsymbol{\Lambda}^{-1/2} \mathbf{V}^{\mathsf{T}} = \begin{bmatrix} \frac{1}{\sqrt{6}} & \frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \end{bmatrix},
$$ {numbered=false}

直接验证得 $\mathbf{W} \boldsymbol{\Sigma} \mathbf{W}^{\mathsf{T}} = \mathbf{I}_2$。
:::

::: exercise {#ex-la-116 title="马氏距离与欧氏距离"}
给定 $\mathbf{a} = \left(2, 3\right)^{\mathsf{T}}$，$\mathbf{b} = \left(0, 0\right)^{\mathsf{T}}$ 及协方差矩阵 $\boldsymbol{\Sigma} = \diag\left(4, 9\right)$，计算欧氏距离与马氏距离，并解释二者差异。
:::

::: solution {fold="closed"}
欧氏距离为 $\sqrt{13}$，马氏距离为 $\sqrt{2}$；马氏距离按各主轴标准差对坐标进行了尺度归一化。
:::

::: exercise {#ex-la-117 title="PCA 与 SVD 的等价性证明"}
设 $\mathbf{X} \in \RR^{N \times d}$ 是中心化数据矩阵，其 SVD 为 $\mathbf{X} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$。证明

$$
\frac{1}{N - 1} \mathbf{X}^{\mathsf{T}} \mathbf{X} = \mathbf{V} \frac{\boldsymbol{\Sigma}^{\mathsf{T}} \boldsymbol{\Sigma}}{N - 1} \mathbf{V}^{\mathsf{T}},
$$ {numbered=false}

  并进一步证明 $\max_{\left\lVert \mathbf{w} \right\rVert_2 = 1} \operatorname{Var}\left(\mathbf{X}\mathbf{w}\right)$ 的解为最大奇异值对应的右奇异向量之一。
:::

::: solution {fold="closed"}
将 $\mathbf{X} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$ 代入 $\frac{1}{N - 1} \mathbf{X}^{\mathsf{T}} \mathbf{X}$ 并用 $\mathbf{U}^{\mathsf{T}} \mathbf{U} = \mathbf{I}$ 即证第一式；最大化投影方差等价于最大化 $\mathbf{S}$ 的瑞利商，由@ref(thm-la-pca) 知最优方向为最大奇异值对应的右奇异向量。
:::

::: exercise {#ex-la-118 title="标准化对 PCA 的影响"}
设两不相关特征的协方差矩阵为 $\boldsymbol{\Sigma} = \diag\left(100, 1\right)$。求原始数据的第一主成分与解释方差比例；再对特征做 Z-Score 标准化后执行 PCA，讨论 PCA 对特征量纲的敏感性。
:::

::: solution {fold="closed"}
标准化前第一主成分为 $\pm\left(1, 0\right)^{\mathsf{T}}$，解释方差比例为 $\frac{100}{101}$；Z-Score 标准化后协方差矩阵变为 $\mathbf{I}_2$，任意单位方向均可作为第一主成分，解释方差比例均为 $50\%$，表明 PCA 对特征量纲高度敏感。
:::

::: exercise {#ex-la-119 title="因子模型协方差结构"}
设 $\mathbf{x} = \mathbf{B} f + \boldsymbol{\varepsilon}$，其中 $\mathbf{B} = \left(1, 2\right)^{\mathsf{T}}$，$\operatorname{Var}\left(f\right) = 3$，$\operatorname{Cov}\left(\boldsymbol{\varepsilon}\right) = \diag\left(1, 2\right)$，且 $f$ 与 $\boldsymbol{\varepsilon}$ 不相关。求 $\mathbf{x}$ 的协方差矩阵，并推导一般多因子模型的协方差公式。
:::

::: solution {fold="closed"}
协方差矩阵为

$$
\operatorname{Cov}\left(\mathbf{x}\right) = \mathbf{B} \operatorname{Var}\left(f\right) \mathbf{B}^{\mathsf{T}} + \operatorname{Cov}\left(\boldsymbol{\varepsilon}\right)
  = \begin{bmatrix} 4 & 6 \\ 6 & 14 \end{bmatrix};
$$ {numbered=false}

一般多因子模型的协方差公式为 $\boldsymbol{\Sigma}_{\mathbf{x}} = \mathbf{B} \boldsymbol{\Sigma}_{\mathbf{f}} \mathbf{B}^{\mathsf{T}} + \boldsymbol{\Sigma}_{\boldsymbol{\varepsilon}}$。
:::

::: exercise {#ex-la-120 title="LDA 与广义瑞利商"}
给定类内散度矩阵 $\mathbf{S}_W = \diag\left(2, 1\right)$ 与类间散度矩阵 $\mathbf{S}_B = \mathbf{d}\mathbf{d}^{\mathsf{T}}$（$\mathbf{d} = \left(2, 1\right)^{\mathsf{T}}$），求使 $J\left(\mathbf{w}\right) = \left(\mathbf{w}^{\mathsf{T}} \mathbf{S}_B \mathbf{w}\right) / \left(\mathbf{w}^{\mathsf{T}} \mathbf{S}_W \mathbf{w}\right)$ 最大的非零向量 $\mathbf{w}$，转化为广义特征值问题并求最大值。
:::

::: solution {fold="closed"}
对应广义特征值问题 $\mathbf{S}_B \mathbf{w} = \lambda \mathbf{S}_W \mathbf{w}$；因 $\mathbf{S}_B = \mathbf{d}\mathbf{d}^{\mathsf{T}}$ 秩为 $1$，唯一非零广义特征向量平行于 $\mathbf{S}_W^{-1}\mathbf{d} = \left(1, 1\right)^{\mathsf{T}}$，最大广义瑞利商为 $\mathbf{d}^{\mathsf{T}} \mathbf{S}_W^{-1}\mathbf{d} = 3$。
:::

### 张量与高级线性代数

::: exercise {#ex-la-121 title="三阶张量积与张量秩"}
给定 $\mathbf{a} = \left(1, 2\right)^{\mathsf{T}}$，$\mathbf{b} = \left(3, 4\right)^{\mathsf{T}}$，$\mathbf{c} = \left(1, -1\right)^{\mathsf{T}}$，构造三阶张量 $\mathcal{T} = \mathbf{a} \otimes \mathbf{b} \otimes \mathbf{c}$。写出全部 8 个分量及沿第三轴切分的两个矩阵，并求张量的形状、阶数、CP 秩与 Tucker 秩。
:::

::: solution {fold="closed"}
沿第三轴切分的两个矩阵为

$$
T_{::1} = \begin{bmatrix} 3 & 4 \\ 6 & 8 \end{bmatrix}, \qquad
  T_{::2} = \begin{bmatrix} -3 & -4 \\ -6 & -8 \end{bmatrix};
$$ {numbered=false}

形状 $\left(2, 2, 2\right)$，阶数 $3$，CP 秩为 $1$，Tucker 秩为 $\left(1, 1, 1\right)$。
:::

::: exercise {#ex-la-122 title="爱因斯坦求和记号"}
设 $\mathbf{A} \in \RR^{3 \times 4},\; \mathbf{B} \in \RR^{4 \times 5},\; T \in \RR^{2 \times 3 \times 4},\; \mathbf{W} \in \RR^{4 \times 6}$，分别说明以下 `einsum` 运算的数学含义及输出形状：

1. `einsum("ik,kj->ij", A, B)`；
2. `einsum("ij,ij->", A, A)`；
3. `einsum("ijk,kl->ijl", T, W)`；
4. `einsum("ijk->j", T)`；
5. `einsum("ijk->kji", T)`。
:::

::: solution {fold="closed"}
依次为：

1. 矩阵乘法，形状 $\left(3, 5\right)$；
2. 弗罗贝尼乌斯范数平方，标量；
3. 第三轴与矩阵缩并，形状 $\left(2, 3, 6\right)$；
4. 对第 1、3 轴求和，形状 $\left(3,\right)$；
5. 轴顺序反转，形状 $\left(4, 3, 2\right)$。
:::

::: exercise {#ex-la-123 title="张量缩并"}
设三阶数组 $T_{ijk} = i + j + k$（$i, j, k \in \left\{1, 2\right\}$），计算 $\displaystyle v_k = \sum_{i=1}^2 T_{iik}$ 与 $\displaystyle s = \sum_{i,j,k=1}^2 T_{ijk}$，并说明两次运算输出的阶数。
:::

::: solution {fold="closed"}
$\mathbf{v} = \left(8, 10\right)^{\mathsf{T}}$（1 阶向量），$s = 36$（0 阶标量）。
:::

::: exercise {#ex-la-124 title="对角三阶张量的秩与 Tucker 分解"}
定义 $\mathcal{T} = \mathbf{e}_1 \otimes \mathbf{e}_1 \otimes \mathbf{e}_1 + \mathbf{e}_2 \otimes \mathbf{e}_2 \otimes \mathbf{e}_2$（$\mathbf{e}_1, \mathbf{e}_2$ 为 $\RR^2$ 标准基）。写出其非零元素、CP 秩与 Tucker 秩，并构造一个精确的 Tucker 分解。
:::

::: solution {fold="closed"}
非零元素仅 $T_{111} = T_{222} = 1$；CP 秩为 $2$，Tucker 秩为 $\left(2, 2, 2\right)$（任一模式展开矩阵均为 $2 \times 4$ 满行秩矩阵，给出下界 $2$）；精确 Tucker 分解可取核心张量 $\mathcal{G} = \mathcal{T}$ 且三个因子矩阵均为 $\mathbf{I}_2$。
:::

::: exercise {#ex-la-125 title="协变与逆变基变换"}
设新基到旧基的变换矩阵 $\mathbf{P} = \diag\left(2, 3\right)$，旧基下向量与协向量分别为 $\mathbf{v} = \left(4, 9\right)^{\mathsf{T}}$，$\boldsymbol{\omega} = \left(1, 2\right)$。求二者在新基下的坐标，验证配对 $\boldsymbol{\omega}\left(\mathbf{v}\right)$ 在基变换下不变，再求矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}
$$ {numbered=false}

  作为 $\left(1, 1\right)$ 型张量在新基下的矩阵表示。
:::

::: solution {fold="closed"}
$\mathbf{v}' = \mathbf{P}^{-1}\mathbf{v} = \left(2, 3\right)^{\mathsf{T}}$，$\boldsymbol{\omega}' = \boldsymbol{\omega} \mathbf{P} = \left(2, 6\right)$，配对不变：$\boldsymbol{\omega}'\mathbf{v}' = \boldsymbol{\omega}\mathbf{v} = 22$；混合张量按相似变换得

$$
\mathbf{A}' = \mathbf{P}^{-1} \mathbf{A} \mathbf{P} = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-la-126 title="外代数楔积与霍奇对偶"}
给定 $\mathbf{a} = \left(1, 2, 0\right)^{\mathsf{T}}$，$\mathbf{b} = \left(2, 1, 3\right)^{\mathsf{T}}$，求 $\mathbf{a} \wedge \mathbf{b}$ 在基 $\mathbf{e}_1 \wedge \mathbf{e}_2,\; \mathbf{e}_1 \wedge \mathbf{e}_3,\; \mathbf{e}_2 \wedge \mathbf{e}_3$ 下的分量；再计算 $\mathbf{a} \times \mathbf{b}$，解释它与楔积霍奇对偶的关系。
:::

::: solution {fold="closed"}
$\mathbf{a} \wedge \mathbf{b} = -3\,\mathbf{e}_1 \wedge \mathbf{e}_2 + 3\,\mathbf{e}_1 \wedge \mathbf{e}_3 + 6\,\mathbf{e}_2 \wedge \mathbf{e}_3$，$\mathbf{a} \times \mathbf{b} = \left(6, -3, -3\right)^{\mathsf{T}}$；在三维标准欧氏度量与右手定向下，叉积恰为该双向量的霍奇对偶（满足 $\star\left(\mathbf{e}_2 \wedge \mathbf{e}_3\right) = \mathbf{e}_1$、$\star\left(\mathbf{e}_3 \wedge \mathbf{e}_1\right) = \mathbf{e}_2$、$\star\left(\mathbf{e}_1 \wedge \mathbf{e}_2\right) = \mathbf{e}_3$）。
:::

::: exercise {#ex-la-127 title="广义特征值问题"}
给定 $\mathbf{A} = \diag\left(6, 2\right)$，$\mathbf{B} = \diag\left(2, 1\right)$，求广义特征值问题 $\mathbf{A}\mathbf{v} = \lambda \mathbf{B}\mathbf{v}$ 的全部特征值与特征向量，并将特征向量按 $\mathbf{v}_i^{\mathsf{T}} \mathbf{B} \mathbf{v}_j = \delta_{ij}$ 归一化。
:::

::: solution {fold="closed"}
广义特征值 $\lambda_1 = 3,\; \lambda_2 = 2$；$\mathbf{B}$-标准正交特征向量为 $\mathbf{v}_1 = \left(\frac{1}{\sqrt{2}}, 0\right)^{\mathsf{T}}$，$\mathbf{v}_2 = \left(0, 1\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-la-128 title="李群、四元数与函数空间正交基"}
完成以下三个独立小题：

1. 给定反对称李代数元素 $\mathbf{J} = \left[\begin{smallmatrix} 0 & -1 \\ 1 & 0 \end{smallmatrix}\right]$，证明 $\mathrm{e}^{\theta \mathbf{J}} \in \mathrm{SO}\left(2\right)$ 并求其具体表达式；
2. 用单位四元数表示绕 $Z$ 轴逆时针旋转 $90^\circ$ 的变换，计算旋转后的向量 $\left(1, 0, 0\right)^{\mathsf{T}}$；
3. 在函数空间 $L^2\left(\left[-1, 1\right]\right)$ 中定义实内积 $\displaystyle \left\langle f, g \right\rangle = \int_{-1}^1 f\left(x\right)g\left(x\right)\dif x$，判断函数 $1, x$ 是否正交并单位化构造二维标准正交函数基。
:::

::: solution {fold="closed"}
1. 幂级数展开得 $\mathrm{e}^{\theta \mathbf{J}} = \left[\begin{smallmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{smallmatrix}\right]$，正交且行列式为 $1$，故属于 $\mathrm{SO}\left(2\right)$；
2. 单位四元数 $q = \frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2}k$，共轭作用得 $\left(0, 1, 0\right)^{\mathsf{T}}$；
3. $\displaystyle \left\langle 1, x \right\rangle = \int_{-1}^1 x\dif x = 0$，两函数正交；标准正交基为 $\left\{\frac{1}{\sqrt{2}},\; \sqrt{\frac{3}{2}}\,x\right\}$。
:::

### 综合应用与数值实验

::: exercise {#ex-la-129 title="计算机图形学：法线变换"}
给定非均匀缩放矩阵 $\mathbf{A} = \diag\left(2, 1, 1\right)$，原始切向量 $\mathbf{t} = \left(1, 1, 0\right)^{\mathsf{T}}$，法线 $\mathbf{n} = \left(1, -1, 0\right)^{\mathsf{T}}$。计算 $\mathbf{t}' = \mathbf{A}\mathbf{t}$、$\mathbf{n}_1' = \mathbf{A}\mathbf{n}$、$\mathbf{n}_2' = \mathbf{A}^{-\mathsf{T}}\mathbf{n}$，判断哪种法线变换保持正交性，将正确法线单位化，并证明一般可逆线性变换下法线需用逆转置矩阵。
:::

::: solution {fold="closed"}
$\mathbf{t}' = \left(2, 1, 0\right)^{\mathsf{T}}$，$\mathbf{n}_1' = \left(2, -1, 0\right)^{\mathsf{T}}$（与 $\mathbf{t}'$ 点积为 $3 \neq 0$，不正交），$\mathbf{n}_2' = \left(\frac{1}{2}, -1, 0\right)^{\mathsf{T}}$（保持正交）；单位法线为 $\frac{1}{\sqrt{5}}\left(1, -2, 0\right)^{\mathsf{T}}$。一般证明：$\left(\mathbf{A}\mathbf{t}\right)^{\mathsf{T}} \left(\mathbf{A}^{-\mathsf{T}}\mathbf{n}\right) = \mathbf{t}^{\mathsf{T}} \mathbf{A}^{\mathsf{T}} \mathbf{A}^{-\mathsf{T}} \mathbf{n} = \mathbf{t}^{\mathsf{T}} \mathbf{n} = 0$。
:::

::: exercise {#ex-la-130 title="计算机视觉：透视投影与协方差传播"}
设相机投影函数 $\boldsymbol{\pi}\left(X, Y, Z\right) = \left(fX / Z,\; fY / Z\right)^{\mathsf{T}}$，焦距 $f = 2$，三维点 $\mathbf{p} = \left(2, 1, 4\right)^{\mathsf{T}}$，三维协方差矩阵 $\boldsymbol{\Sigma}_{\mathrm{3D}} = \diag\left(4, 1, 1\right)$。求二维投影位置、投影函数雅可比矩阵及局部线性化后的二维协方差矩阵 $\boldsymbol{\Sigma}_{\mathrm{2D}} \approx \mathbf{J} \boldsymbol{\Sigma}_{\mathrm{3D}} \mathbf{J}^{\mathsf{T}}$，判断其是否正定。
:::

::: solution {fold="closed"}
二维投影点 $\boldsymbol{\pi}\left(\mathbf{p}\right) = \left(1, \frac{1}{2}\right)^{\mathsf{T}}$，雅可比矩阵与二维近似协方差矩阵为

$$
\mathbf{J} = \begin{bmatrix} \frac{1}{2} & 0 & -\frac{1}{4} \\ 0 & \frac{1}{2} & -\frac{1}{8} \end{bmatrix}, \qquad
  \boldsymbol{\Sigma}_{\mathrm{2D}} \approx \mathbf{J} \boldsymbol{\Sigma}_{\mathrm{3D}} \mathbf{J}^{\mathsf{T}} = \begin{bmatrix} \frac{17}{16} & \frac{1}{32} \\ \frac{1}{32} & \frac{17}{64} \end{bmatrix},
$$ {numbered=false}

两顺序主子式均严格为正，故正定。
:::

::: exercise {#ex-la-131 title="机器学习：Attention 与 LoRA"}
1. 给定 $\mathbf{Q} = \mathbf{K} = \mathbf{I}_2$ 及

$$
\mathbf{V} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix},
$$ {numbered=false}

计算 $\operatorname{Softmax}\!\left(\left(\mathbf{Q} \mathbf{K}^{\mathsf{T}}\right) / \sqrt{2}\right)\,\mathbf{V}$（$\operatorname{Softmax}$ 按行执行）。

2. 设权重矩阵 $\mathbf{W} \in \RR^{1024 \times 1024}$ 采用秩 $r = 8$ 的 LoRA 更新 $\Delta \mathbf{W} = \mathbf{B}\mathbf{A}$。求两因子矩阵形状、可训练参数量、相对全量训练的参数减少比例，并证明 $\rank\left(\Delta \mathbf{W}\right) \leq 8$。
:::

::: solution {fold="closed"}
（1）令 $p = \mathrm{e}^{1/\sqrt{2}} / \left(1 + \mathrm{e}^{1/\sqrt{2}}\right)$，注意力输出为

$$
\operatorname{Softmax}\!\left(\frac{\mathbf{I}_2}{\sqrt{2}}\right) \mathbf{V} = \begin{bmatrix} 3 - 2p & 4 - 2p \\ 1 + 2p & 2 + 2p \end{bmatrix}.
$$ {numbered=false}

（2）LoRA 因子形状 $\mathbf{B} : 1024 \times 8,\; \mathbf{A} : 8 \times 1024$，可训练参数 $16{,}384$，相比全量 $1{,}048{,}576$ 减少约 $98.44\%$；由秩不等式 $\rank\left(\mathbf{B}\mathbf{A}\right) \leq \min\left\{\rank\left(\mathbf{B}\right), \rank\left(\mathbf{A}\right)\right\} \leq 8$。
:::

::: exercise {#ex-la-132 title="物理学：无阻尼简谐振动"}
考虑简谐振子 $\ddot{x} + 4x = 0$，令 $\mathbf{y} = \left(x, \dot{x}\right)^{\mathsf{T}}$ 将方程改写为 $\dot{\mathbf{y}} = \mathbf{A}\mathbf{y}$。求 $\mathbf{A}$ 的特征值、矩阵指数以及初值 $x\left(0\right) = 1,\; \dot{x}\left(0\right) = 0$ 对应的解，并讨论原点的稳定性与渐近稳定性。
:::

::: solution {fold="closed"}
系数矩阵与矩阵指数分别为

$$
\mathbf{A} = \begin{bmatrix} 0 & 1 \\ -4 & 0 \end{bmatrix}, \qquad
  \mathrm{e}^{t\mathbf{A}} = \begin{bmatrix} \cos 2t & \frac{1}{2}\sin 2t \\ -2\sin 2t & \cos 2t \end{bmatrix},
$$ {numbered=false}

特征值为 $\pm 2\mathrm{i}$，解为 $x\left(t\right) = \cos 2t,\; \dot{x}\left(t\right) = -2\sin 2t$。原点具有李雅普诺夫稳定性，但不具渐近稳定性（轨迹停留在封闭椭圆上永不衰减）。
:::

::: exercise {#ex-la-133 title="图论：图拉普拉斯矩阵"}
给定 3 个顶点的无向路径图 $G = \left(V, E\right)$，其中顶点集 $V = \left\{1, 2, 3\right\}$，边集 $E = \left\{\left\{1, 2\right\}, \left\{2, 3\right\}\right\}$（即链状图 $1 - 2 - 3$）。求邻接矩阵 $\mathbf{A}$、度矩阵 $\mathbf{D}$ 与图拉普拉斯矩阵 $\mathbf{L} = \mathbf{D} - \mathbf{A}$，计算其特征值，证明 $\mathbf{L} \succeq \mathbf{0}$，并解释零特征值重数与图连通性的关系。
:::

::: solution {fold="closed"}
邻接矩阵、度矩阵与拉普拉斯矩阵为

$$
\mathbf{A} = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}, \qquad
  \mathbf{D} = \diag\left(1, 2, 1\right), \qquad
  \mathbf{L} = \begin{bmatrix} 1 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 1 \end{bmatrix},
$$ {numbered=false}

特征值为 $0, 1, 3$；由 $\mathbf{x}^{\mathsf{T}} \mathbf{L} \mathbf{x} = \left(x_1 - x_2\right)^2 + \left(x_2 - x_3\right)^2 \geq 0$ 立证 $\mathbf{L} \succeq \mathbf{0}$；零特征值重数为 $1$，恰等于无向图的连通分量个数。
:::

::: exercise {#ex-la-134 title="金融数学：最小方差投资组合"}
设两种资产收益率的协方差矩阵为

$$
\boldsymbol{\Sigma} = \begin{bmatrix} 4 & 1 \\ 1 & 2 \end{bmatrix},
$$ {numbered=false}

  求解 $\min_{\mathbf{w}} \mathbf{w}^{\mathsf{T}} \boldsymbol{\Sigma} \mathbf{w}$（约束 $\mathbf{1}^{\mathsf{T}} \mathbf{w} = 1$），求最优权重与最小组合方差；进一步推导一般正定协方差矩阵下的闭式解：

$$
\mathbf{w}^* = \frac{\boldsymbol{\Sigma}^{-1}\mathbf{1}}{\mathbf{1}^{\mathsf{T}} \boldsymbol{\Sigma}^{-1}\mathbf{1}}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
最优权重 $\mathbf{w}^* = \left(\frac{1}{4}, \frac{3}{4}\right)^{\mathsf{T}}$，最小组合方差 $\frac{7}{4}$。一般推导：构造拉格朗日函数 $\mathbf{w}^{\mathsf{T}} \boldsymbol{\Sigma} \mathbf{w} + \lambda\left(\mathbf{1}^{\mathsf{T}} \mathbf{w} - 1\right)$，由驻点条件 $2\boldsymbol{\Sigma} \mathbf{w} + \lambda \mathbf{1} = \mathbf{0}$ 得 $\mathbf{w} = -\frac{\lambda}{2}\boldsymbol{\Sigma}^{-1}\mathbf{1}$，代入约束 $\mathbf{1}^{\mathsf{T}} \mathbf{w} = 1$ 消去 $\lambda$ 即得闭式解。
:::

::: exercise {#ex-la-135 title="数值计算实验：病态线性系统分析"}
构造 $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$，其中 $\mathbf{U}, \mathbf{V} \in \RR^{10 \times 10}$ 为随机正交矩阵，奇异值为 $\sigma_i = 10^{-8i / 9}$（$i = 0, \dots, 9$）。选取真实解 $\mathbf{x}_{\mathrm{true}}$ 并生成带噪右端项 $\mathbf{b} = \mathbf{A}\mathbf{x}_{\mathrm{true}} + \boldsymbol{\varepsilon}$，设计数值实验比较正规方程、QR 分解、SVD 最小二乘求解器与吉洪诺夫正则化四种方法的残差范数、真实解误差与条件数敏感性，并讨论噪声水平与正则化系数的影响。
:::

::: solution {fold="closed"}
实验设计要点：通过随机高斯矩阵的 QR 分解生成正交阵 $\mathbf{U}, \mathbf{V}$，构造 $\kappa_2\left(\mathbf{A}\right) = 10^8$ 的病态矩阵 $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$；四种方法分别对应解 $\left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)\mathbf{x} = \mathbf{A}^{\mathsf{T}} \mathbf{b}$、解 $\mathbf{R}\mathbf{x} = \mathbf{Q}^{\mathsf{T}} \mathbf{b}$、以 SVD 计算 $\mathbf{V}\boldsymbol{\Sigma}^+ \mathbf{U}^{\mathsf{T}} \mathbf{b}$ 以及求解增广最小二乘 $\min_{\mathbf{x}} \left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2 + \lambda\left\lVert \mathbf{x} \right\rVert_2^2$。核心数值结论在于残差误差远不等于真实解误差：在 $\kappa_2\left(\mathbf{A}\right) = 10^8$ 时正规方程条件数平方至 $10^{16}$ 导致严重精度崩溃，QR 与 SVD 在无噪或微噪时能保持约 $8$ 位有效数字，但在观测噪声较大时仍会被小奇异值倒数放大；适当选取吉洪诺夫正则化系数 $\lambda$ 可滤除小奇异值噪声分量，显著降低真实解误差。
:::

::: exercise {#ex-la-136 title="自动微分实验：矩阵梯度数值验证"}
考虑矩阵损失函数 $L\left(\mathbf{X}\right) = \frac{1}{2}\left\lVert \mathbf{A}\mathbf{X} - \mathbf{B} \right\rVert_{\mathrm{F}}^2 + \frac{\lambda}{2}\left\lVert \mathbf{X} \right\rVert_{\mathrm{F}}^2$（$\mathbf{A} \in \RR^{5 \times 3},\; \mathbf{X} \in \RR^{3 \times 2},\; \mathbf{B} \in \RR^{5 \times 2}$）：

1. 手动推导解析梯度 $\nabla_{\mathbf{X}} L$ 与海森算子 $H\left[\mathbf{E}\right]$；
2. 设计中心差分公式 $\left(L\left(\mathbf{X} + h \mathbf{E}_{ij}\right) - L\left(\mathbf{X} - h \mathbf{E}_{ij}\right)\right) / \left(2h\right)$ 数值近似每个分量偏导；
3. 比较解析梯度、数值差分梯度与自动微分梯度，并分析改变步长 $h$ 时截断误差与舍入误差的权衡规律。
:::

::: solution {fold="closed"}
解析梯度为 $\nabla_{\mathbf{X}} L = \mathbf{A}^{\mathsf{T}}\left(\mathbf{A}\mathbf{X} - \mathbf{B}\right) + \lambda \mathbf{X}$，海森算子为 $H\left[\mathbf{E}\right] = \mathbf{A}^{\mathsf{T}} \mathbf{A} \mathbf{E} + \lambda \mathbf{E}$（向量化海森矩阵为 $\mathbf{I}_2 \otimes \left(\mathbf{A}^{\mathsf{T}} \mathbf{A} + \lambda \mathbf{I}_3\right)$）。用标准基矩阵 $\mathbf{E}_{ij}$ 计算中心差分并与自动微分及解析梯度比对，在双精度下当步长取 $h \approx 10^{-5}$ 至 $10^{-6}$ 时误差最小。注意纯二次损失的三阶导数为零，故中心差分无截断误差；若在目标函数中追加非线性四次项 $\displaystyle \gamma \sum_{i,j} X_{ij}^4$ 再扫描步长 $h \in \left[10^{-12}, 10^{-1}\right]$，即可清晰观测到典型的 U 形总误差曲线：步长过大时受 $O\left(h^2\right)$ 截断误差主导，步长过小时受 $O\left(\epsilon_{\mathrm{mach}} / h\right)$ 浮点相消舍入误差主导。
:::
