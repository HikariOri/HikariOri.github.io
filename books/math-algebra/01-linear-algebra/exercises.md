---
id: ch-la-exercises
title: "线性代数综合习题与参考答案"
---

# 线性代数综合习题与参考答案

## 综合习题 {#sec-la-exercises}

这里收录 88 道基础题和 1 道法向量应用题。答案默认折叠。除特别说明外，向量均为列向量，矩阵元素为实数。

| 阅读阶段 | 建议先做 | 核对重点 |
| --- | --- | --- |
| 消元与换基 | @ref(ex-la-49)、@ref(ex-la-37)、@ref(ex-la-38) | 把解代回原方程，分清过渡矩阵的方向 |
| 投影与谱 | @ref(ex-la-56)、@ref(ex-la-58)、@ref(ex-la-81) | 检查正交条件和独立方向的个数 |

| 几何应用 | @ref(ex-la-129) | 核对变换后法向量与切向量的点积 |

进阶练习随主题编排。可按需进入 @ref(ch-ma-exercises, text="条件数与矩阵分析")、@ref(ch-mc-exercises, text="矩阵微积分")、@ref(ch-tensor-exercises, text="张量")、@ref(math-numerical-analysis::ex-la-91, text="数值算法")、@ref(math-optimization::ex-la-105, text="优化") 和 @ref(math-statistics::ex-la-113, text="统计与 PCA")。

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
由 $\mathbf a\cdot\mathbf b=11$、$\mathbf b\cdot\mathbf b=5$，投影系数为 $11/5$。平行分量 $\mathbf{a}_{\parallel} = \left(\frac{11}{5}, \frac{22}{5}\right)^{\mathsf{T}}$，垂直分量 $\mathbf{a}_{\perp} = \left(\frac{4}{5}, -\frac{2}{5}\right)^{\mathsf{T}}$。验算得 $\mathbf b\cdot\mathbf a_\perp=4/5-4/5=0$。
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
证明 $\left\lvert \mathbf{x}^{\mathsf{T}} \mathbf{y} \right\rvert \leq \left\lVert \mathbf{x} \right\rVert_2 \left\lVert \mathbf{y} \right\rVert_2$，并给出等号成立的充要条件（提示：考察 $\left\lVert \mathbf{x} - t\mathbf{y} \right\rVert_2^2 \geq 0$）。
:::

::: solution {fold="closed"}
若 $\mathbf y=0$，两边都为零。否则取 $t=\mathbf x^{\mathsf T}\mathbf y/\left\lVert\mathbf y\right\rVert_2^2$，展开得

$$
\begin{aligned}
0&\le\left\lVert\mathbf x-t\mathbf y\right\rVert_2^2\\
&=\left\lVert\mathbf x\right\rVert_2^2
-\frac{\left(\mathbf x^{\mathsf T}\mathbf y\right)^2}
{\left\lVert\mathbf y\right\rVert_2^2}.
\end{aligned}
$$ {numbered=false}

乘以正分母再开方即得结论。此时等号恰在 $\mathbf x=t\mathbf y$ 时成立。合并零向量的情形，等号条件就是两向量线性相关。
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
\begin{aligned}
\mathbf{A} + \mathbf{B} &= \begin{bmatrix} 3 & 2 \\ 4 & 7 \end{bmatrix},\\
\mathbf{A} - \mathbf{B} &= \begin{bmatrix} -1 & 2 \\ 2 & 1 \end{bmatrix},\\
\mathbf{A}\mathbf{B} &= \begin{bmatrix} 4 & 6 \\ 10 & 12 \end{bmatrix},\\
\mathbf{B}\mathbf{A} &= \begin{bmatrix} 2 & 4 \\ 10 & 14 \end{bmatrix},\\
\mathbf{A}^{\mathsf{T}} \mathbf{B} &= \begin{bmatrix} 5 & 9 \\ 8 & 12 \end{bmatrix},
\end{aligned}
$$ {numbered=false}

显然 $\mathbf{A}\mathbf{B} \neq \mathbf{B}\mathbf{A}$，矩阵乘法不满足交换律。
:::

::: exercise {#ex-la-10 title="矩形矩阵运算"}
已知矩阵

$$
\begin{aligned}
\mathbf{A} &= \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix},\\
\mathbf{B} &= \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 1 & 1 \end{bmatrix},
\end{aligned}
$$ {numbered=false}

  求 $\mathbf{A}\mathbf{B}$、$\mathbf{B}\mathbf{A}$、$\mathbf{A} \mathbf{A}^{\mathsf{T}}$、$\mathbf{A}^{\mathsf{T}} \mathbf{A}$，并说明各个结果的形状。
:::

::: solution {fold="closed"}
各乘积及其形状依次为 $2 \times 2$、$3 \times 3$、$2 \times 2$ 与 $3 \times 3$：

$$
\begin{aligned}
\mathbf{A}\mathbf{B} &= \begin{bmatrix} 4 & 5 \\ 10 & 11 \end{bmatrix},\\
\mathbf{B}\mathbf{A} &= \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 5 & 7 & 9 \end{bmatrix},\\
\mathbf{A} \mathbf{A}^{\mathsf{T}} &= \begin{bmatrix} 14 & 32 \\ 32 & 77 \end{bmatrix},\\
\mathbf{A}^{\mathsf{T}} \mathbf{A} &= \begin{bmatrix} 17 & 22 & 27 \\ 22 & 29 & 36 \\ 27 & 36 & 45 \end{bmatrix}.
\end{aligned}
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
$\tr\left(\mathbf{A}\right) = 6$，$\tr\left(\mathbf{B}\right) = 0$，$\tr\left(\mathbf{A}\mathbf{B}\right) = \tr\left(\mathbf{B}\mathbf{A}\right) = 9$。一般地，$\displaystyle \tr\left(\mathbf{A}\mathbf{B}\right) = \sum_i \sum_k A_{ik} B_{ki} = \sum_k \sum_i B_{ki} A_{ik} = \tr\left(\mathbf{B}\mathbf{A}\right)$。
:::

::: exercise {#ex-la-12 title="特殊矩阵分类"}
对下列实矩阵，逐一列出它满足的性质。考察对称、反对称、正交、幂等、幂零、奇异、正定和半正定，后两项按实对称矩阵的定义判断。

$$
\begin{aligned}
\mathbf{A} &= \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},\\
\mathbf{B} &= \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix},\\
\mathbf{C} &= \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix},\\
\mathbf{D} &= \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix},\\
\mathbf{E} &= \frac{1}{2}\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
1. $A=I$，对称、正交、幂等、正定且半正定。
2. $B^{\mathsf T}=-B$ 且 $B^2=-I$，故反对称、正交。
3. $C$ 对称，二次型为 $x^2+y^2+\left(x+y\right)^2$，故正定且半正定。又 $\det C=3$，排除正交、幂等、幂零和奇异。
4. $D\ne0$ 而 $D^2=0$，故幂零、奇异。
5. $E$ 对称，两列相同且 $E^2=E$，故奇异、幂等。二次型为 $\left(x+y\right)^2/2$，半正定，在非零向量 $\left(1,-1\right)^{\mathsf T}$ 处取零。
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
\begin{aligned}
\overline{\mathbf{A}} &= \mathbf{A}^{\mathsf{T}} = \begin{bmatrix} 1 & -\mathrm{i} \\ \mathrm{i} & 2 \end{bmatrix},\\
\mathbf{A}^{\mathrm{H}} &= \mathbf{A},\\
\mathbf{A}^{\mathrm{H}} \mathbf{A} &= \begin{bmatrix} 2 & 3\mathrm{i} \\ -3\mathrm{i} & 5 \end{bmatrix},
\end{aligned}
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
\begin{aligned}
\mathbf{A} \otimes \mathbf{B} &= \begin{bmatrix} 0 & 1 & 0 & 2 \\ 1 & 0 & 2 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{bmatrix},\\
\mathbf{B} \otimes \mathbf{A} &= \begin{bmatrix} 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 1 \\ 1 & 2 & 0 & 0 \\ 0 & 1 & 0 & 0 \end{bmatrix},
\end{aligned}
$$ {numbered=false}

克罗内克积一般不满足交换律。
:::

::: exercise {#ex-la-15 title="矩阵向量化恒等式"}
采用列优先向量化，证明 $\vecop\left(\mathbf{A}\mathbf{X}\mathbf{B}\right) = \left(\mathbf{B}^{\mathsf{T}} \otimes \mathbf{A}\right)\vecop\left(\mathbf{X}\right)$，并取以下矩阵验证：

$$
\begin{aligned}
\mathbf{A} &= \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix},\\
\mathbf{X} &= \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix},\\
\mathbf{B} &= \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
验证得

$$
\mathbf{A}\mathbf{X}\mathbf{B} = \begin{bmatrix} 10 & 11 \\ 4 & 4 \end{bmatrix},
$$ {numbered=false}

右端的克罗内克积是分块对角矩阵，对角块为 $2\mathbf A,\mathbf A$。先后作用于 $\mathbf X$ 的两列，得到 $\left(10,4\right)^{\mathsf T}$ 和 $\left(11,4\right)^{\mathsf T}$，拼接后恰为左端。

一般地，设 $\mathbf X$ 有 $q$ 列，记第 $k$ 列为 $\mathbf x_k$。右端第 $j$ 个块行的第 $k$ 块为 $b_{kj}\mathbf A$，乘积中对应的向量块为

$$
\sum_{k=1}^q b_{kj}\mathbf A\mathbf x_k
=\mathbf A\left(\sum_{k=1}^q b_{kj}\mathbf x_k\right).
$$ {numbered=false}

括号内是 $\mathbf X\mathbf B$ 的第 $j$ 列，故两边逐块相等。
:::

::: exercise {#ex-la-16 title="分块上三角矩阵求逆"}
设 $\mathbf{A}, \mathbf{D}$ 均为可逆方阵，证明

$$
\begin{aligned}
&\begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{0} & \mathbf{D} \end{bmatrix}^{-1}\\
&= \begin{bmatrix} \mathbf{A}^{-1} & -\mathbf{A}^{-1} \mathbf{B} \mathbf{D}^{-1} \\ \mathbf{0} & \mathbf{D}^{-1} \end{bmatrix}.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
直接将原分块矩阵与右端分块逆相乘，右上分块为 $-\mathbf{A} \mathbf{A}^{-1} \mathbf{B} \mathbf{D}^{-1} + \mathbf{B} \mathbf{D}^{-1} = \mathbf{0}$，乘积恰为单位矩阵。反向相乘时，右上块为 $\mathbf A^{-1}\mathbf B-\mathbf A^{-1}\mathbf B\mathbf D^{-1}\mathbf D=0$，两个对角块仍为单位矩阵。
:::

### 线性空间、基与维数

::: exercise {#ex-la-17 title="线性组合"}
判断向量 $\mathbf{b} = \left(5, 7\right)^{\mathsf{T}}$ 能否表示为 $\mathbf{v}_1 = \left(1, 2\right)^{\mathsf{T}}$，$\mathbf{v}_2 = \left(2, 1\right)^{\mathsf{T}}$ 的线性组合；若可以，求对应系数。
:::

::: solution {fold="closed"}
设系数为 $s,t$。由 $s+2t=5$ 和 $2s+t=7$，第二式减去第一式的两倍得 $-3t=-3$。于是 $t=1$，$s=3$，代回得 $\mathbf b=3\mathbf v_1+\mathbf v_2$。
:::

::: exercise {#ex-la-18 title="线性无关性与张成空间"}
判断向量组 $\mathbf{v}_1 = \left(1, 2, 3\right)^{\mathsf{T}}$，$\mathbf{v}_2 = \left(2, 4, 6\right)^{\mathsf{T}}$，$\mathbf{v}_3 = \left(1, 0, 1\right)^{\mathsf{T}}$ 是否线性无关，并求其张成空间的一组基与维数。
:::

::: solution {fold="closed"}
线性相关（$\mathbf{v}_2 = 2\mathbf{v}_1$）；张成空间的一组基为 $\left\{\mathbf{v}_1, \mathbf{v}_3\right\}$，维数为 $2$。事实上，若 $a\mathbf v_1+b\mathbf v_3=0$，比较第二分量得 $2a=0$，再比较第一分量得 $b=0$。
:::

::: exercise {#ex-la-19 title="含参向量组的线性相关性"}
给定 $\mathbf{v}_1 = \left(1, 1, 0\right)^{\mathsf{T}}$，$\mathbf{v}_2 = \left(0, 1, 1\right)^{\mathsf{T}}$，$\mathbf{v}_3 = \left(1, 0, t\right)^{\mathsf{T}}$，求参数 $t$ 取何值时三个向量线性相关。
:::

::: solution {fold="closed"}
前两向量线性无关。要使第三向量属于它们的张成空间，设 $\mathbf v_3=a\mathbf v_1+b\mathbf v_2$。前两个分量给出 $a=1$、$a+b=0$，故 $b=-1$。第三分量要求 $t=-1$，此时确有 $\mathbf v_3=\mathbf v_1-\mathbf v_2$。
:::

::: exercise {#ex-la-20 title="子空间判定"}
判断下列集合是否为 $\RR^3$ 的子空间，并说明原因：

1. $W_1 = \left\{\left(x, y, z\right)^{\mathsf{T}} \in \RR^3 \mid x + y + z = 0\right\}$；
2. $W_2 = \left\{\left(x, y, z\right)^{\mathsf{T}} \in \RR^3 \mid x + y + z = 1\right\}$；
3. $W_3 = \left\{\left(x, y, z\right)^{\mathsf{T}} \in \RR^3 \mid xy = 0\right\}$；
4. $W_4 = \left\{\left(x, y, z\right)^{\mathsf{T}} \in \RR^3 \mid x = 2y,\; z = 0\right\}$。
:::

::: solution {fold="closed"}
$W_1,W_4$ 都是齐次线性方程组的解集，故为子空间。$W_2$ 不含零向量。$W_3$ 含前两个标准基向量，但不含它们的和，因为 $1\cdot1\ne0$。
:::

::: exercise {#ex-la-21 title="超平面的基与维数"}
在 $\RR^4$ 中，设 $V$ 是满足 $x+y+z+w=0$ 的列向量 $\left(x,y,z,w\right)^{\mathsf T}$ 组成的子空间。求 $V$ 的一组基与维数。
:::

::: solution {fold="closed"}
由 $w=-x-y-z$ 得每个向量均可唯一写成 $xv_1+yv_2+zv_3$，其中

$$
\begin{aligned}
v_1&=\left(1,0,0,-1\right)^{\mathsf T},\\
v_2&=\left(0,1,0,-1\right)^{\mathsf T},\\
v_3&=\left(0,0,1,-1\right)^{\mathsf T}.
\end{aligned}
$$ {numbered=false}

比较前三个坐标即可确认系数唯一，故这三个向量构成一组基，$\dim V=3$。
:::

::: exercise {#ex-la-22 title="多项式空间的基与坐标"}
设 $P_2 = \left\{a + bx + cx^2 \mid a, b, c \in \RR\right\}$，判断 $\left\{1 + x,\; x + x^2,\; 1 + x^2\right\}$ 是否构成 $P_2$ 的一组基。若构成基，求多项式 $2 + 3x + 4x^2$ 在该基下的坐标。
:::

::: solution {fold="closed"}
设按题列次序的三个系数为 $u,v,w$。要表示 $a+bx+cx^2$，须有 $u+w=a$、$u+v=b$、$v+w=c$。前两式相加再减第三式可解出 $u$，同理得到

$$
\begin{aligned}
u&=\left(a+b-c\right)/2,\\
v&=\left(b+c-a\right)/2,\\
w&=\left(a+c-b\right)/2.
\end{aligned}
$$ {numbered=false}

代回即知每个多项式都有唯一表示，故构成基。取 $a=2,b=3,c=4$，坐标为 $\left(1/2,5/2,3/2\right)^{\mathsf T}$。
:::

::: exercise {#ex-la-23 title="子空间直和"}
设 $U = \Span\left\{\left(1, 0, 0\right)^{\mathsf{T}}, \left(0, 1, 0\right)^{\mathsf{T}}\right\}$，$W = \Span\left\{\left(1, 1, 1\right)^{\mathsf{T}}\right\}$，求 $U \cap W$ 与 $U + W$，判断是否满足 $\RR^3 = U \oplus W$，并将 $\left(2, 3, 4\right)^{\mathsf{T}}$ 唯一分解为两个子空间中向量之和。
:::

::: solution {fold="closed"}
$U$ 中的向量第三分量为零，$W$ 中的向量三个分量相等，所以交只有零向量。要分解 $\left(x,y,z\right)^{\mathsf T}$，先取 $W$ 中的 $\left(z,z,z\right)^{\mathsf T}$，剩下的向量就属于 $U$。由 @ref(prop-la-direct-sum)，$\RR^3=U\oplus W$。本题的分解为

$$
\begin{bmatrix}2\\3\\4\end{bmatrix}
=\begin{bmatrix}-2\\-1\\0\end{bmatrix}
+\begin{bmatrix}4\\4\\4\end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-la-24 title="对偶基与对偶空间"}
设 $\RR^2$ 的一组基为 $\mathbf{b}_1 = \left(1, 1\right)^{\mathsf{T}}$，$\mathbf{b}_2 = \left(1, -1\right)^{\mathsf{T}}$，求其对偶基 $b^1, b^2$ 使得 $b^i\left(\mathbf{b}_j\right) = \delta^i_j$；进一步证明有限维向量空间 $V$ 与其对偶空间 $V^*$ 维数相同。
:::

::: solution {fold="closed"}
由 $x=s+t,y=s-t$ 得 $b^1\left(x,y\right)=s=\left(x+y\right)/2$、$b^2\left(x,y\right)=t=\left(x-y\right)/2$。它们分别读出第一、第二个坐标。

一般地，给定基 $b_1,\ldots,b_n$，取第 $i$ 个坐标的泛函记作 $b^i$。对任意 $f\in V^*$，有 $f=\displaystyle\sum_i f\left(b_i\right)b^i$，因为两边在每个基向量上相等。若 $\displaystyle\sum_i c_i b^i=0$，代入 $b_j$ 得 $c_j=0$。故这些泛函构成一组基，$\dim V^*=n$。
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
扣除在 $\mathbf q_1$ 方向上的投影后，第二个向量变为 $\frac12\left(1,-1,2\right)^{\mathsf T}$。第三个向量依次减去 $\mathbf q_1/\sqrt2$ 和 $\mathbf q_2/\sqrt6$，得到 $\frac23\left(-1,1,1\right)^{\mathsf T}$。将三者单位化，得

$$
\begin{aligned}
\mathbf q_1&=\left(1,1,0\right)^{\mathsf T}/\sqrt2,\\
\mathbf q_2&=\left(1,-1,2\right)^{\mathsf T}/\sqrt6,\\
\mathbf q_3&=\left(-1,1,1\right)^{\mathsf T}/\sqrt3.
\end{aligned}
$$ {numbered=false}

三对点积的分子依次为 $1-1$、$-1+1$、$-1-1+2$，均为零。各列的长度为 $1$，故 $\mathbf Q^{\mathsf T}\mathbf Q=I_3$。
:::

::: exercise {#ex-la-27 title="正交补空间"}
已知 $W = \Span\left\{\left(1, 1, 0\right)^{\mathsf{T}}, \left(0, 1, 1\right)^{\mathsf{T}}\right\}$，求 $W^\perp$ 的一组基及其维数。
:::

::: solution {fold="closed"}
与两个生成向量正交等价于 $x+y=y+z=0$，即 $x=z=-y$。故 $W^\perp = \Span\left\{\left(1, -1, 1\right)^{\mathsf{T}}\right\}$，维数为 $1$。
:::

::: exercise {#ex-la-28 title="直线上的投影矩阵"}
求投影到直线 $L = \Span\left\{\left(1, 2, 2\right)^{\mathsf{T}}\right\}$ 的正交投影矩阵 $\mathbf{P}$，计算 $\mathbf{P}\left(3, 1, 2\right)^{\mathsf{T}}$，并验证 $\mathbf{P}^2 = \mathbf{P}$ 与 $\mathbf{P}^{\mathsf{T}} = \mathbf{P}$。
:::

::: solution {fold="closed"}
记方向向量为 $u$。由 $u^{\mathsf T}u=9$，投影矩阵为 $uu^{\mathsf T}/9$，即

$$
\mathbf{P} = \frac{1}{9}\begin{bmatrix} 1 & 2 & 2 \\ 2 & 4 & 4 \\ 2 & 4 & 4 \end{bmatrix},
$$ {numbered=false}

待投影向量与 $u$ 的点积为 $9$，故结果恰为 $u$。转置保持 $uu^{\mathsf T}$ 不变，且 $P^2=u\left(u^{\mathsf T}u\right)u^{\mathsf T}/81=P$。
:::

::: exercise {#ex-la-29 title="平面上的正交投影"}
给定平面 $W = \left\{\left(x, y, z\right)^{\mathsf{T}} \in \RR^3 \mid x + y + z = 0\right\}$，求向量 $\mathbf{b} = \left(3, 2, 1\right)^{\mathsf{T}}$ 在该平面上的正交投影，并计算该点到平面的距离。
:::

::: solution {fold="closed"}
沿法向量 $\mathbf n=\left(1,1,1\right)^{\mathsf T}$ 的投影系数为 $6/3=2$。从 $\mathbf b$ 中减去 $2\mathbf n$，所得投影为 $\left(1, 0, -1\right)^{\mathsf{T}}$，点到平面的距离为 $2\sqrt{3}$。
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
由 $Q^{\mathsf T}Q=I$ 得 $\left(Qx\right)^{\mathsf T}Qy=x^{\mathsf T}y$。令 $y=x$ 即得保长性，再对 $x-y$ 应用保长性即得保距性。由夹角的余弦公式，非零向量间的夹角也保持不变。

对 $Q^{\mathsf T}Q=I$ 取行列式，得 $\left(\det Q\right)^2=1$。故无向体积不变。行列式为 $1$ 时保持定向，为 $-1$ 时反转定向。后者未必是一次超平面反射，例如三维中的 $-I_3$ 只固定原点。
:::

::: exercise {#ex-la-32 title="投影定理"}
设 $\mathbf{P}$ 为投影到子空间 $W$ 的正交投影矩阵。证明对任意 $\mathbf{w} \in W$，有

$$
\begin{aligned}
\left\lVert x-w\right\rVert_2^2
&=\left\lVert x-Px\right\rVert_2^2\\
&\quad+\left\lVert Px-w\right\rVert_2^2,
\end{aligned}
$$ {numbered=false}

  并据此证明 $\mathbf{P}\mathbf{x}$ 是 $W$ 中距离 $\mathbf{x}$ 最近的唯一向量。
:::

::: solution {fold="closed"}
因 $\mathbf{x} - \mathbf{P}\mathbf{x} \in W^\perp$ 且 $\mathbf{P}\mathbf{x} - \mathbf{w} \in W$，由勾股定理立得所证恒等式；第二项非负且仅在 $\mathbf{w} = \mathbf{P}\mathbf{x}$ 时为零，故 $\mathbf{P}\mathbf{x}$ 为唯一最近点（参见 @ref(thm-la-projection)）。
:::

### 线性映射与坐标变换

::: exercise {#ex-la-33 title="线性映射判定"}
判断以下映射是否为线性映射，若是则求其标准矩阵表示：

$$
\begin{aligned}
T_1\left(x, y\right) &= \left(2x + y, x - y\right),\\
T_2\left(x, y\right) &= \left(x + 1, y\right),\\
T_3\left(x, y\right) &= \left(x^2, y\right),\\
T_4\left(x, y, z\right) &= x + y - z.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
$T_1, T_4$ 为线性映射，标准矩阵分别为

$$
\begin{aligned}
\mathbf{A}_1 &= \begin{bmatrix} 2 & 1 \\ 1 & -1 \end{bmatrix},\\
\mathbf{A}_4 &= \begin{bmatrix} 1 & 1 & -1 \end{bmatrix};
\end{aligned}
$$ {numbered=false}

$T_2$ 不保零向量。取 $e_1=\left(1,0\right)^{\mathsf T}$，则 $T_3\left(2e_1\right)=4e_1\ne2T_3\left(e_1\right)$，故二者均非线性。
:::

::: exercise {#ex-la-34 title="核空间与像空间"}
设 $T \colon \RR^3 \to \RR^2$，定义为 $T\left(x, y, z\right) = \left(x + y, y + z\right)$。求 $T$ 的矩阵表示、核空间、像空间、秩与零度，并判断其是否为单射或满射。
:::

::: solution {fold="closed"}
表示矩阵为

$$
\mathbf{A} = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix},
$$ {numbered=false}

解 $x+y=y+z=0$ 得 $x=z=-y$。第一、三列已能张成整个陪域。因此 $\ker\left(T\right) = \Span\left\{\left(1, -1, 1\right)^{\mathsf{T}}\right\}$，$\im\left(T\right) = \RR^2$，秩为 $2$，零度为 $1$；满射但非单射。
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
原顺序给出 $\left(x,y\right)\mapsto\left(2x,y\right)\mapsto\left(-y,2x\right)\mapsto\left(-y,-2x\right)$。逆序则依次得到 $\left(x,-y\right)$、$\left(y,x\right)$、$\left(2y,x\right)$。故原顺序复合矩阵与颠倒顺序复合矩阵分别为

$$
\begin{aligned}
\mathbf{A} &= \begin{bmatrix} 0 & -1 \\ -2 & 0 \end{bmatrix},\\
\mathbf{A}' &= \begin{bmatrix} 0 & 2 \\ 1 & 0 \end{bmatrix},
\end{aligned}
$$ {numbered=false}

作用于 $\left(1, 2\right)^{\mathsf{T}}$ 分别得 $\left(-2, -2\right)^{\mathsf{T}}$ 与 $\left(4, 1\right)^{\mathsf{T}}$，顺序不同结果截然不同。
:::

::: exercise {#ex-la-37 title="基变换"}
已知新基 $\mathbf{b}_1 = \left(1, 1\right)^{\mathsf{T}}$，$\mathbf{b}_2 = \left(2, 1\right)^{\mathsf{T}}$，求标准坐标与新基坐标之间的转换矩阵，并计算 $\mathbf{v} = \left(5, 3\right)^{\mathsf{T}}$ 在新基下的坐标。
:::

::: solution {fold="closed"}
新基到旧基过渡矩阵与逆矩阵为

$$
\begin{aligned}
\mathbf{P} &= \begin{bmatrix} 1 & 2 \\ 1 & 1 \end{bmatrix},\\
\mathbf{P}^{-1} &= \begin{bmatrix} -1 & 2 \\ 1 & -1 \end{bmatrix},
\end{aligned}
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
令 $P$ 的两列依次为 $\mathbf b_1,\mathbf b_2$。直接相乘得 $\mathbf A\mathbf b_1=3\mathbf b_1$、$\mathbf A\mathbf b_2=\mathbf b_2$，故 $\mathbf A P=P\diag\left(3,1\right)$。左乘 $P^{-1}$ 得新矩阵 $\diag\left(3,1\right)$。每个基向量的像都只含它自己的分量，所以非对角元全为零。
:::

::: exercise {#ex-la-39 title="秩–零度定理证明"}
设 $T \colon V \to W$ 是有限维向量空间之间的线性映射，证明 $\dim\left(V\right) = \dim\left(\ker T\right) + \dim\left(\im T\right)$（提示：先选取核空间的一组基，再扩充为 $V$ 的一组基）。
:::

::: solution {fold="closed"}
取核的基 $u_1,\ldots,u_k$，再添 $v_1,\ldots,v_r$ 扩充成 $V$ 的基。把任一输入按此基展开，作用 $T$ 后前 $k$ 项消失，故 $T\left(v_j\right)$ 张成像。若这些像的某个线性组合为零，则相应的 $v_j$ 的组合属于核，可由 $u_i$ 表示。由整组基线性无关，所有系数为零。于是像的维数为 $r$，而 $\dim V=k+r$。
:::

::: exercise {#ex-la-40 title="三维仿射变换与齐次坐标"}
使用四维齐次坐标表示如下三维变换：先沿 $X$ 轴放大 $2$ 倍（$Y, Z$ 轴不变），再绕 $Z$ 轴（从正半轴向原点看）逆时针旋转 $90^\circ$，最后平移 $\left(1, 2, 3\right)^{\mathsf{T}}$。求整体 $4 \times 4$ 变换矩阵及其逆矩阵，并计算点 $\left(1, 1, 1\right)^{\mathsf{T}}$ 变换后的位置。
:::

::: solution {fold="closed"}
依次计算得 $x'=1-y$、$y'=2x+2$、$z'=z+3$。解得 $x=y'/2-1$、$y=1-x'$、$z=z'-3$。故齐次变换矩阵及其逆矩阵为

$$
\begin{aligned}
\mathbf{M} &= \begin{bmatrix} 0 & -1 & 0 & 1 \\ 2 & 0 & 0 & 2 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 1 \end{bmatrix},\\
\mathbf{M}^{-1} &= \begin{bmatrix} 0 & \frac{1}{2} & 0 & -1 \\ -1 & 0 & 0 & 1 \\ 0 & 0 & 1 & -3 \\ 0 & 0 & 0 & 1 \end{bmatrix},
\end{aligned}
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
第二行是第一行的两倍，第一、三行不成比例。前三列满足 $c_1-2c_2+c_3=0$，且前两列不成比例。因此 $\rank\left(\mathbf{A}\right) = 2$。列空间基 $\left\{\left(1, 2, 1\right)^{\mathsf{T}}, \left(2, 4, 1\right)^{\mathsf{T}}\right\}$（维数 $2$），行空间基 $\left\{\left(1, 2, 3\right)^{\mathsf{T}}, \left(1, 1, 1\right)^{\mathsf{T}}\right\}$（维数 $2$），零空间基 $\left\{\left(1, -2, 1\right)^{\mathsf{T}}\right\}$（维数 $1$），左零空间基 $\left\{\left(-2, 1, 0\right)^{\mathsf{T}}\right\}$（维数 $1$）。
:::

::: exercise {#ex-la-42 title="含参矩阵的秩"}
已知矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 1 & 0 \\ 0 & t & 1 \\ 0 & 0 & t - 1 \end{bmatrix},
$$ {numbered=false}

  讨论参数 $t$ 取不同值时矩阵的秩。
:::

::: solution {fold="closed"}
取第一、二行和第一、三列得到的二阶子式恒为 $1$，故秩至少为 $2$。又 $\det A=t\left(t-1\right)$。当 $t = 0$ 或 $t = 1$ 时 $\rank\left(\mathbf{A}\right) = 2$；其余情形 $\rank\left(\mathbf{A}\right) = 3$。
:::

::: exercise {#ex-la-43 title="行列式计算"}
分别使用拉普拉斯展开和高斯消元两种方法计算行列式

$$
\det \begin{bmatrix} 1 & 2 & 3 \\ 0 & 2 & 1 \\ 1 & 0 & 1 \end{bmatrix}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
按第一行展开得 $\det A=1\cdot2-2\cdot\left(-1\right)+3\cdot\left(-2\right)=-2$。

消元时先作 $R_3\gets R_3-R_1$，再作 $R_3\gets R_3+R_2$。第三行依次为 $\left(0,-2,-2\right)$ 与 $\left(0,0,-1\right)$。倍加不改变行列式，故 $\det A=1\cdot2\cdot\left(-1\right)=-2$。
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
上三角矩阵的行列式为 $1\cdot1\cdot2=2$。删去第 $i$ 行、第 $j$ 列所得的行列式为 $M_{ij}$，例如 $M_{31}=2\cdot3-0\cdot1=6$。再由 $C_{ij}=\left(-1\right)^{i+j}M_{ij}$、$\adj\left(A\right)=C^{\mathsf T}$ 和 $A^{-1}=C^{\mathsf T}/2$ 得

$$
\begin{aligned}
\mathbf{M} &= \begin{bmatrix} 2 & 0 & 0 \\ 4 & 2 & 0 \\ 6 & 3 & 1 \end{bmatrix},\\
\mathbf{C} &= \begin{bmatrix} 2 & 0 & 0 \\ -4 & 2 & 0 \\ 6 & -3 & 1 \end{bmatrix},\\
\mathbf{A}^{-1} &= \begin{bmatrix} 1 & -2 & 3 \\ 0 & 1 & -\frac{3}{2} \\ 0 & 0 & \frac{1}{2} \end{bmatrix}.
\end{aligned}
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
同一个分块行列式可按两个可逆的对角块分别消元。由 @ref(prop-la-schur-det) 得

$$
\begin{aligned}
\det\begin{bmatrix}I&x\\-y^{\mathsf T}&1\end{bmatrix}
&=1+y^{\mathsf T}x\\
&=\det\left(I+xy^{\mathsf T}\right).
\end{aligned}
$$ {numbered=false}

取 $x=A^{-1}u$、$y=v$，在 $A+uv^{\mathsf T}$ 左侧提出 $A$，再用行列式的乘法公式即得结论。另见 @ref(prop-la-matrix-identities)。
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
将第二行减去第一行的两倍，第三行减去第一行，得 $-3y-z=-9$ 与 $y-2z=-4$。前式加上后式的三倍得 $-7z=-21$，故 $z=3$。回代得 $y=2$、$x=1$。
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
第二式减去第一式的两倍，得 $0=a-2$。因此 $a \neq 2$ 时无解；$a = 2$ 时有无穷多解，通解为 $\left(x, y, z\right) = \left(t, t, 1 - 2t\right)$（$t \in \RR$）。
:::

::: exercise {#ex-la-51 title="最简行阶梯形（RREF）"}
求矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 & 3 & 4 \\ 2 & 4 & 6 & 8 \\ 1 & 1 & 1 & 1 \end{bmatrix}
$$ {numbered=false}

  的 RREF，确定主元列与自由变量，并求齐次方程组 $\mathbf{A}\mathbf{x} = \mathbf{0}$ 的通解。
:::

::: solution {fold="closed"}
第二行减去第一行的两倍后变成零行。将原第一行减去原第三行所得的 $\left(0,1,2,3\right)$ 作为新第二行，再用它消去第一行第二列的 $2$，得到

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

观测列为 $\mathbf y=\left(1,2,2\right)^{\mathsf T}$。分别计算两列之间以及各列与 $\mathbf y$ 的点积，得到正规方程

$$
\begin{bmatrix}3&3\\3&5\end{bmatrix}
\begin{bmatrix}a\\b\end{bmatrix}
=\begin{bmatrix}5\\6\end{bmatrix}.
$$ {numbered=false}

第二行减第一行得 $2b=1$，代回得 $a=7/6$。取观测值减拟合值为残差。拟合直线为 $y = \frac{7}{6} + \frac{1}{2}x$，残差为 $\left(-\frac{1}{6}, \frac{1}{3}, -\frac{1}{6}\right)^{\mathsf{T}}$，残差平方和为 $\frac{1}{6}$。
:::

::: exercise {#ex-la-53 title="最小范数解"}
对欠定方程 $x + 2y + 2z = 9$，分别使用正交投影与拉格朗日乘子法求欧氏范数最小的解。
:::

::: solution {fold="closed"}
令 $a=\left(1,2,2\right)^{\mathsf T}$，则 $a^{\mathsf T}a=9$。

**正交投影法**　任一可行向量 $u$ 在 $a$ 方向上的投影为 $a\left(a^{\mathsf T}u\right)/9=a$。因此 $u=a+v$，其中 $v\perp a$。由勾股定理，范数最小当且仅当 $v=0$。

**拉格朗日乘子法**　取 $L=\frac12u^{\mathsf T}u+\lambda\left(a^{\mathsf T}u-9\right)$。驻点条件给出 $u=-\lambda a$，代入约束得 $\lambda=-1$。故唯一最小范数解为 $\left(1,2,2\right)^{\mathsf T}$。
:::

::: exercise {#ex-la-54 title="岭回归"}
已知 $\mathbf{A} = \diag\left(2, 1\right)$，$\mathbf{b} = \left(4, 3\right)^{\mathsf{T}}$，求解 $\min_{\mathbf{x}} \left(\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2 + \left\lVert \mathbf{x} \right\rVert_2^2\right)$，并与无正则化时的最小二乘解进行比较。
:::

::: solution {fold="closed"}
按分量配方，目标函数等于

$$
5\left(x_1-\frac85\right)^2
+2\left(x_2-\frac32\right)^2+\frac{77}{10}.
$$ {numbered=false}

两项平方同时为零时达到唯一最小值。岭回归解为 $\left(\frac{8}{5}, \frac{3}{2}\right)^{\mathsf{T}}$，相比无正则化最小二乘解 $\left(2, 3\right)^{\mathsf{T}}$ 各分量均向原点收缩。
:::

::: exercise {#ex-la-55 title="加权最小二乘"}
给定观测值 $y_1 = 1, y_2 = 2, y_3 = 5$ 及权重 $w_1 = 1, w_2 = 1, w_3 = 2$，求使 $\displaystyle \sum_{i=1}^3 w_i \left(y_i - c\right)^2$ 最小的常数 $c$；进一步推导一般加权最小二乘问题 $\min_{\mathbf{x}} \left(\mathbf{A}\mathbf{x} - \mathbf{b}\right)^{\mathsf{T}} \mathbf{W} \left(\mathbf{A}\mathbf{x} - \mathbf{b}\right)$（$\mathbf{W} \succ \mathbf{0}$）的正规方程。
:::

::: solution {fold="closed"}
对常数 $c$ 求导，令 $2\sum_i w_i\left(c-y_i\right)=0$，得到加权平均 $c=\left(1+2+2\cdot5\right)/4=13/4$。二阶导数为 $8>0$。

一般情形记残差 $r=Ax-b$。因 $W$ 对称，目标函数的微分为 $2r^{\mathsf T}WA\,\mathrm dx$。令梯度为零得 $A^{\mathsf T}WAx=A^{\mathsf T}Wb$。海森矩阵 $2A^{\mathsf T}WA$ 半正定，故任一解均为全局极小点，满列秩时解唯一。
:::

::: exercise {#ex-la-56 title="最小二乘正规方程证明"}
从 $\min_{\mathbf{x}} \left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2$ 出发，分别使用微积分方法与正交投影方法证明 $\mathbf{A}^{\mathsf{T}} \mathbf{A} \hat{\mathbf{x}} = \mathbf{A}^{\mathsf{T}} \mathbf{b}$，并证明当 $\mathbf{A}$ 满列秩时最小二乘解唯一。
:::

::: solution {fold="closed"}
**微积分法**　令 $r=A\hat x-b$。沿任意方向 $h$ 展开，有

$$
\begin{aligned}
\left\lVert r+tAh\right\rVert_2^2
&=\left\lVert r\right\rVert_2^2+2t h^{\mathsf T}A^{\mathsf T}r\\
&\quad+t^2\left\lVert Ah\right\rVert_2^2.
\end{aligned}
$$ {numbered=false}

在 $t=0$ 取最小值要求一次项系数对所有 $h$ 为零，即 $A^{\mathsf T}r=0$。反过来，此时改动输入只会增加一个非负项。

**正交投影法**　由 @ref(thm-la-projection)，最近的拟合值为 $b$ 在列空间上的正交投影。于是残差与每一列正交，仍得 $A^{\mathsf T}r=0$。展开即为正规方程。若 $A$ 满列秩，非零 $h$ 必有 $Ah\ne0$，故任何非零改动都使误差平方严格增大。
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
由 $\det\left(\lambda I-A\right)=\left(\lambda-3\right)^2-1$ 解得两个根。分别代入，特征方程化为 $x=y$ 与 $x=-y$，取各自的非零解再单位化。$p\left(\lambda\right) = \lambda^2 - 6\lambda + 8$，特征值 $4, 2$，标准正交特征向量为 $\frac{1}{\sqrt{2}}\left(1, 1\right)^{\mathsf{T}}$ 与 $\frac{1}{\sqrt{2}}\left(1, -1\right)^{\mathsf{T}}$，谱分解为 $\mathbf{A} = \mathbf{Q}\diag\left(4, 2\right)\mathbf{Q}^{\mathsf{T}}$。其中 $Q$ 依次以这两个单位向量为列。
:::

::: exercise {#ex-la-58 title="可对角化判定"}
给定矩阵

$$
\mathbf{A} = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix},
$$ {numbered=false}

  求特征值的代数重数与几何重数，判断矩阵是否可以对角化并解释原因。
:::

::: solution {fold="closed"}
特征多项式为 $\left(\lambda-2\right)^2$，但 $\left(A-2I\right)v=0$ 要求第二分量为零，只有一个自由变量。特征值 $2$ 的代数重数为 $2$、几何重数为 $1$，因 $m_g < m_a$ 故不可对角化。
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
取 $Q$ 的两列为 @ref(ex-la-57) 中的两个单位特征向量。相邻的 $Q^{\mathsf T}Q$ 相消，故只需对角元取幂。利用谱分解 $\mathbf{A} = \mathbf{Q}\diag\left(3, 1\right)\mathbf{Q}^{\mathsf{T}}$ 得

$$
\begin{aligned}
\mathbf{A}^n &= \frac{1}{2}\begin{bmatrix} 3^n + 1 & 3^n - 1 \\ 3^n - 1 & 3^n + 1 \end{bmatrix},\\
\mathbf{A}^5 &= \begin{bmatrix} 122 & 121 \\ 121 & 122 \end{bmatrix}.
\end{aligned}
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
两分量分别乘以 $0.5$ 和 $-0.8$，所以 $x_k=\left(0.5^kx_{0,1},\left(-0.8\right)^kx_{0,2}\right)^{\mathsf T}$ 趋于零。

**必要性**　若 $A^k\to0$，对任一复特征对有 $A^kv=\lambda^kv\to0$。由 $v\ne0$ 得 $\left|\lambda\right|<1$。

**充分性**　在复数域上取若尔当标准形。设一个大小为 $s$ 的块为 $J=\lambda I+N$，其中 $N^s=0$。当 $\lambda=0$ 时，$k\ge s$ 即有 $J^k=0$。其余情形对 $k\ge s$ 有

$$
J^k=\sum_{j=0}^{s-1}\binom{k}{j}\lambda^{k-j}N^j.
$$ {numbered=false}

每个固定 $j$ 对应的系数绝对值相邻两项之比趋于 $\left|\lambda\right|<1$，故该项趋于零。块数有限，乘回固定的换基矩阵和它的逆不改变零极限。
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
左上块 $J$ 满足 $J-2I\ne0$、$\left(J-2I\right)^2=0$，故其最小多项式为 $\left(t-2\right)^2$。整个矩阵的零化多项式还必须在 $3$ 处为零，取两个块的最小多项式的最小公倍式即得所求。$p_{\mathbf{A}}\left(t\right) = m_{\mathbf{A}}\left(t\right) = \left(t - 2\right)^2\left(t - 3\right)$；特征值 $2$ 的代数重数为 $2$、几何重数为 $1$，特征值 $3$ 的两个重数均为 $1$。在分裂域中，方阵可对角化当且仅当最小多项式无重根（可分解为互异一次因子之积）。因此本题矩阵不可对角化。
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
\begin{aligned}
\mathbf{A} &= \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix},\\
\mathbf{B} &= \begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix},\\
\mathbf{C} &= \begin{bmatrix} -2 & 0 \\ 0 & -3 \end{bmatrix},\\
\mathbf{D} &= \begin{bmatrix} 0 & 0 \\ 0 & -1 \end{bmatrix}.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
前两个矩阵均可沿 $\left(1,1\right)^{\mathsf T}$ 与 $\left(1,-1\right)^{\mathsf T}$ 求特征值。$A$ 的特征值为 $3,-1$，故不定。$B$ 的特征值为 $0,2$，故半正定但不正定。后两个矩阵直接读对角元。$C$ 的特征值均为负，故负定。$D$ 的特征值为 $0,-1$，故半负定但不负定。
:::

::: exercise {#ex-la-67 title="含参对称矩阵的正定性"}
讨论参数 $a$ 满足什么条件时，矩阵

$$
\mathbf{A} = \begin{bmatrix} a & 2 \\ 2 & 3 \end{bmatrix}
$$ {numbered=false}

  分别为正定矩阵、半正定但不正定的矩阵、不定矩阵。
:::

::: solution {fold="closed"}
配方得 $3\left(y+2x/3\right)^2+\left(a-4/3\right)x^2$。当 $a>4/3$ 时正定。当 $a=4/3$ 时半正定，沿 $y=-2x/3$ 取零。当 $a<4/3$ 时，该直线上除原点外都取负值，纵轴上除原点外都取正值，故不定。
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

特征值为 $3, 1$，故正定。一般证明利用 $\mathbf{x}^{\mathsf{T}} \mathbf{A}^{\mathsf{T}} \mathbf{A} \mathbf{x} = \left\lVert \mathbf{A}\mathbf{x} \right\rVert_2^2 \geq 0$，且等号仅在 $\mathbf{x} \in \ker\left(\mathbf{A}\right)$ 时成立。所以正定等价于核只有零向量，也就等价于列向量线性无关。
:::

::: exercise {#ex-la-69 title="瑞利商极值"}
设矩阵

$$
\mathbf{A} = \begin{bmatrix} 4 & 1 \\ 1 & 4 \end{bmatrix},
$$ {numbered=false}

  求 $\max_{\left\lVert \mathbf{x} \right\rVert_2 = 1} \mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x}$ 与 $\min_{\left\lVert \mathbf{x} \right\rVert_2 = 1} \mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x}$，并求取得最大值与最小值的单位方向。
:::

::: solution {fold="closed"}
约束下二次型等于 $4+2xy$。由 $\left(x\pm y\right)^2\ge0$ 得 $-1\le2xy\le1$，两端分别在 $x=-y$ 和 $x=y$ 时达到。最大值为 $5$（单位方向 $\pm \frac{1}{\sqrt{2}}\left(1, 1\right)^{\mathsf{T}}$），最小值为 $3$（单位方向 $\pm \frac{1}{\sqrt{2}}\left(1, -1\right)^{\mathsf{T}}$）。
:::

::: exercise {#ex-la-70 title="西尔维斯特惯性定律"}
设 $\mathbf{A} = \diag\left(2, -1, 0\right)$，对任意可逆矩阵 $\mathbf{P}$ 定义 $\mathbf{B} = \mathbf{P}^{\mathsf{T}} \mathbf{A} \mathbf{P}$。讨论 $\mathbf{B}$ 的正、负、零特征值数量，证明合同变换保持二次型的正负惯性指数，并解释合同变换与相似变换的区别。
:::

::: solution {fold="closed"}
对任意 $n$ 阶实对称矩阵，设正特征值按重数计共 $p$ 个。由谱定理，正特征值对应的特征子空间之和维数为 $p$，二次型在其中每个非零向量上都为正。任何维数大于 $p$ 的子空间都与维数为 $n-p$ 的非正谱子空间有非零交，因而不能具有上述性质。故 $p$ 就是使二次型正定的子空间的最大维数。对矩阵 $-A$ 同理可得负惯性指数。

由 $x^{\mathsf T}Bx=\left(Px\right)^{\mathsf T}A\left(Px\right)$，可逆映射 $x\mapsto Px$ 在两边的正定子空间之间建立保维数的双射，对负定子空间同理。零特征值的个数由总维数减去前两者得到，故本题三者各为 $1$。相似变换还保持具体的特征值。合同变换则可能改变它们，例如取 $P=2I$ 时 $B=4A$。
:::

::: exercise {#ex-la-71 title="勒夫纳偏序的求逆反序性"}
设 $\mathbf{A}, \mathbf{B}$ 为实对称正定矩阵，且 $\mathbf{A} \succeq \mathbf{B} \succ \mathbf{0}$，证明 $\mathbf{B}^{-1} \succeq \mathbf{A}^{-1}$（提示：考察 $\mathbf{B}^{-1/2} \mathbf{A} \mathbf{B}^{-1/2}$ 的特征值）。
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
**必要性**　若 $M$ 正定，令 $y=0$ 得 $A$ 正定，故可逆。记 $S=D-B^{\mathsf T}A^{-1}B$，$z=x+A^{-1}By$。利用 $A^{-1}$ 的对称性配方得

$$
\begin{aligned}
&x^{\mathsf T}Ax+2x^{\mathsf T}By+y^{\mathsf T}Dy\\
&=z^{\mathsf T}Az+y^{\mathsf T}Sy.
\end{aligned}
$$ {numbered=false}

对任意 $y\ne0$，取 $x=-A^{-1}By$ 使 $z=0$，即得 $y^{\mathsf T}Sy>0$。

**充分性**　若 $A,S$ 都正定，任取不同时为零的 $x,y$。当 $y\ne0$ 时第二项为正，当 $y=0$ 时 $z=x\ne0$，第一项为正。另一项均非负，故 $M$ 正定。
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

先解 $Ly=\left(1,3\right)^{\mathsf T}$ 得 $y=\left(1,1\right)^{\mathsf T}$。回代 $Ux=y$ 得 $x_2=1$，$2x_1+x_2=1$，故 $x=\left(0,1\right)^{\mathsf T}$。
:::

::: exercise {#ex-la-74 title="选主元 LU 分解"}
给定矩阵

$$
\mathbf{A} = \begin{bmatrix} 0 & 2 \\ 1 & 3 \end{bmatrix},
$$ {numbered=false}

  说明为什么不换行的 LU 分解会遇到问题；求 $\mathbf{P}\mathbf{A} = \mathbf{L}\mathbf{U}$，并求解 $\mathbf{A}\mathbf{x} = \left(4, 5\right)^{\mathsf{T}}$。
:::

::: solution {fold="closed"}
左上角初始主元为 $0$，无法直接消元，需交换两行。得

$$
\begin{aligned}
\mathbf{P} &= \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix},\\
\mathbf{L} &= \mathbf{I}_2,\\
\mathbf{U} &= \begin{bmatrix} 1 & 3 \\ 0 & 2 \end{bmatrix},
\end{aligned}
$$ {numbered=false}

右端也要交换两行。由 $2x_2=4$ 和 $x_1+3x_2=5$ 得 $x_2=2$、$x_1=-1$。
:::

::: exercise {#ex-la-75 title="薄 QR 分解"}
通过 Gram–Schmidt 方法对矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 1 \\ 1 & 0 \\ 0 & 1 \end{bmatrix}
$$ {numbered=false}

  进行薄 QR 分解，求 $\mathbf{Q}, \mathbf{R}$ 并验证 $\mathbf{Q}^{\mathsf{T}} \mathbf{Q} = \mathbf{I}$ 与 $\mathbf{Q}\mathbf{R} = \mathbf{A}$。
:::

::: solution {fold="closed"}
第一列单位化得 $q_1$。从第二列中减去 $q_1/\sqrt2$，余量为 $\left(1,-1,2\right)^{\mathsf T}/2$，长度为 $\sqrt6/2$。于是薄 QR 分解为

$$
\begin{aligned}
\mathbf{Q} &= \begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{6}} \\ 0 & \frac{2}{\sqrt{6}} \end{bmatrix},\\
\mathbf{R} &= \begin{bmatrix} \sqrt{2} & \frac{1}{\sqrt{2}} \\ 0 & \frac{\sqrt{6}}{2} \end{bmatrix},
\end{aligned}
$$ {numbered=false}

两列均为单位向量，点积为 $\left(1-1\right)/\sqrt{12}=0$，故 $Q^{\mathsf T}Q=I_2$。乘积的第一列是 $\sqrt2q_1$，第二列是 $q_1/\sqrt2+\sqrt6q_2/2$，恰好恢复两个原列。
:::

::: exercise {#ex-la-76 title="Cholesky 分解"}
已知矩阵

$$
\mathbf{A} = \begin{bmatrix} 4 & 2 \\ 2 & 3 \end{bmatrix},
$$ {numbered=false}

  求主对角元素均为正的下三角矩阵 $\mathbf{L}$ 使得 $\mathbf{A} = \mathbf{L} \mathbf{L}^{\mathsf{T}}$。
:::

::: solution {fold="closed"}
比较 $LL^{\mathsf T}$ 的元素，依次得 $\ell_{11}=\sqrt4=2$、$\ell_{21}=2/2=1$、$\ell_{22}=\sqrt{3-1}=\sqrt2$。下三角 Cholesky 因子为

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
\begin{aligned}
\mathbf{Q} &= \begin{bmatrix} \frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{3}} & 0 \\ \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{2}} \end{bmatrix},\\
\mathbf{R} &= \begin{bmatrix} \sqrt{3} & \sqrt{3} \\ 0 & \sqrt{2} \end{bmatrix},
\end{aligned}
$$ {numbered=false}

先算 $Q^{\mathsf T}b=\left(\sqrt3,1/\sqrt2\right)^{\mathsf T}$。回代得 $x_2=1/2$ 和 $x_1+x_2=1$，所以 $x_1=1/2$。因 $Q$ 保长，$R$ 与 $A$ 的奇异值相同。用 Householder 反射实现 QR 可避免显式构造 $A^{\mathsf T}A$，后者的二范数条件数是 $A$ 的二范数条件数的平方。
:::

::: exercise {#ex-la-79 title="Householder 反射矩阵"}
给定 $\mathbf{x} = \left(3, 4\right)^{\mathsf{T}}$，构造 Householder 反射矩阵 $\mathbf{H} = \mathbf{I} - 2\mathbf{v}\mathbf{v}^{\mathsf{T}} / \left(\mathbf{v}^{\mathsf{T}} \mathbf{v}\right)$ 使得 $\mathbf{H}\mathbf{x} = \left(5, 0\right)^{\mathsf{T}}$，并验证 $\mathbf{H}^{\mathsf{T}} = \mathbf{H}$ 与 $\mathbf{H}^{\mathsf{T}} \mathbf{H} = \mathbf{I}$。
:::

::: solution {fold="closed"}
取 $\mathbf{v} = \mathbf{x} - \left(5, 0\right)^{\mathsf{T}} = \left(-2, 4\right)^{\mathsf{T}}$，反射矩阵为

$$
\mathbf{H} = \begin{bmatrix} \frac{3}{5} & \frac{4}{5} \\ \frac{4}{5} & -\frac{3}{5} \end{bmatrix},
$$ {numbered=false}

矩阵关于主对角线对称。两列的长度均为 $1$，点积为 $\left(12-12\right)/25=0$，故 $H^{\mathsf T}H=I_2$。相乘得 $Hx=\left(9+16,12-12\right)^{\mathsf T}/5$，符合要求。
:::

::: exercise {#ex-la-80 title="Cholesky 分解存在唯一性证明"}
证明任意实对称正定矩阵都存在唯一的 Cholesky 分解 $\mathbf{A} = \mathbf{L} \mathbf{L}^{\mathsf{T}}$，其中 $\mathbf{L}$ 为对角元素全为正的下三角矩阵（提示：使用分块矩阵、舒尔补和数学归纳法）。
:::

::: solution {fold="closed"}
**存在性**　一阶时取正平方根。设低一阶的结论已成立，写成

$$
A=\begin{bmatrix}a&b^{\mathsf T}\\b&C\end{bmatrix}.
$$ {numbered=false}

由 @ref(ex-la-72) 得 $a>0$ 且 $C-bb^{\mathsf T}/a$ 正定。按归纳假设将它分解成 $GG^{\mathsf T}$。取

$$
L=\begin{bmatrix}\sqrt a&0\\b/\sqrt a&G\end{bmatrix}.
$$ {numbered=false}

分块相乘即得 $LL^{\mathsf T}=A$。

**唯一性**　若有两个这样的因子，令 $Q=L_2^{-1}L_1$，则 $QQ^{\mathsf T}=I$。由于 $Q$ 下三角，它的逆也是下三角。但逆等于上三角的 $Q^{\mathsf T}$，故 $Q$ 对角。正交性与对角元的正性迫使 $Q=I$，于是两因子相等。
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
\begin{aligned}
\mathbf{U} &= \diag\left(1, -1, 1\right),\\
\boldsymbol{\Sigma} &= \begin{bmatrix} 3 & 0 \\ 0 & 2 \\ 0 & 0 \end{bmatrix},\\
\mathbf{V} &= \mathbf{I}_2.
\end{aligned}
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
对 @ref(ex-la-82) 中的矩阵 $\mathbf{A}$ 利用 SVD 求伪逆 $\mathbf{A}^+$，验证 Moore–Penrose 的四条条件，然后求 $\min_{\mathbf{x}} \left\lVert \mathbf{A}\mathbf{x} - \left(1, 0\right)^{\mathsf{T}} \right\rVert_2^2$ 的最小范数解。
:::

::: solution {fold="closed"}
由 @ref(ex-la-82)，只需将奇异值 $5$ 换成 $1/5$，零仍保留。所得伪逆为

$$
\mathbf{A}^+ = \frac{1}{25}\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix},
$$ {numbered=false}

因为 $A^2=5A$，所以 $AA^+=A^+A=A/5$，二者均对称。再乘一次可得 $AA^+A=A$ 和 $A^+AA^+=A^+$，四个条件均成立。最小范数最小二乘解是 $A^+$ 的第一列 $\left(1/25,2/25\right)^{\mathsf T}$。
:::

::: exercise {#ex-la-84 title="截断 SVD 与保留能量"}
给定 $\mathbf{A} = \diag\left(8, 4, 2, 1\right)$，求其最佳秩二近似矩阵 $\mathbf{A}_2$，计算 $\left\lVert \mathbf{A} - \mathbf{A}_2 \right\rVert_{\mathrm{F}}$、$\left\lVert \mathbf{A} - \mathbf{A}_2 \right\rVert_2$ 以及保留的平方奇异值能量比例。
:::

::: solution {fold="closed"}
$\mathbf{A}_2 = \diag\left(8, 4, 0, 0\right)$，$\left\lVert \mathbf{A} - \mathbf{A}_2 \right\rVert_{\mathrm{F}} = \sqrt{5}$，$\left\lVert \mathbf{A} - \mathbf{A}_2 \right\rVert_2 = 2$；保留的平方奇异值能量比例为 $\left(64 + 16\right) / \left(64 + 16 + 4 + 1\right) = \frac{16}{17} \approx 94.12\%$。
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
\begin{aligned}
\mathbf{J}^n &= \begin{bmatrix} 3^n & n 3^{n-1} \\ 0 & 3^n \end{bmatrix},\\
\mathrm{e}^{t\mathbf{J}} &= \mathrm{e}^{3t}\begin{bmatrix} 1 & t \\ 0 & 1 \end{bmatrix}.
\end{aligned}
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

本题两个特征值均为实数，交换坐标就得到上三角矩阵。一般实方阵总有实舒尔分解，但若有非实共轭特征值，实舒尔形需要保留二阶对角块。复数域上总能酉相似到上三角形。对角化则要求在指定数域上存在一整组线性无关的特征向量。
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
设实矩阵 $A$ 的紧奇异值分解为 $A=\displaystyle\sum_{i=1}^r\sigma_i u_i v_i^{\mathsf T}$，其中 $\sigma_1\ge\cdots\ge\sigma_r>0$。令 $A_k=\displaystyle\sum_{i=1}^k\sigma_i u_i v_i^{\mathsf T}$，$1\le k<r$。证明

$$
\begin{aligned}
\left\lVert A-A_k\right\rVert_{\mathrm F}^2&=\sum_{i=k+1}^r\sigma_i^2,\\
\left\lVert A-A_k\right\rVert_2&=\sigma_{k+1}.
\end{aligned}
$$ {numbered=false}

  并进一步证明对任意秩不超过 $k$ 的矩阵 $\mathbf{B}$，有 $\left\lVert \mathbf{A} - \mathbf{B} \right\rVert_2 \geq \sigma_{k+1}$，即截断 SVD 在谱范数下最优。
:::

::: solution {fold="closed"}
残差的紧奇异值分解由原分解的后 $r-k$ 项组成，因此其非零奇异值为 $\sigma_{k+1},\ldots,\sigma_r$。平方和是弗罗贝尼乌斯范数的平方，最大值是谱范数。

把 $B$ 限制到 $v_1,\ldots,v_{k+1}$ 张成的空间。定义域有 $k+1$ 维，秩至多为 $k$，故存在单位向量 $x=\displaystyle\sum_{i=1}^{k+1}c_iv_i$ 使 $Bx=0$。由左右奇异向量分别标准正交，

$$
\begin{aligned}
\left\lVert A-B\right\rVert_2^2
&\ge\left\lVert Ax\right\rVert_2^2\\
&=\sum_{i=1}^{k+1}\sigma_i^2 c_i^2\\
&\ge\sigma_{k+1}^2\sum_{i=1}^{k+1}c_i^2
=\sigma_{k+1}^2.
\end{aligned}
$$ {numbered=false}

而 $A_k$ 达到该下界，故最优。
:::

### 几何应用

::: exercise {#ex-la-129 title="计算机图形学：法线变换"}
给定非均匀缩放矩阵 $\mathbf{A} = \diag\left(2, 1, 1\right)$，原始切向量 $\mathbf{t} = \left(1, 1, 0\right)^{\mathsf{T}}$，法线 $\mathbf{n} = \left(1, -1, 0\right)^{\mathsf{T}}$。计算 $\mathbf{t}' = \mathbf{A}\mathbf{t}$、$\mathbf{n}_1' = \mathbf{A}\mathbf{n}$、$\mathbf{n}_2' = \mathbf{A}^{-\mathsf{T}}\mathbf{n}$，判断哪种法线变换保持正交性，将正确法线单位化，并证明对于可逆线性变换，要求新法线垂直于整个变换后的切平面，就能确定它与逆转置变换所得向量平行。
:::

::: solution {fold="closed"}
$\mathbf{t}' = \left(2, 1, 0\right)^{\mathsf{T}}$，$\mathbf{n}_1' = \left(2, -1, 0\right)^{\mathsf{T}}$（与 $\mathbf{t}'$ 点积为 $3 \neq 0$，不正交），$\mathbf{n}_2' = \left(\frac{1}{2}, -1, 0\right)^{\mathsf{T}}$（保持正交）；单位法线为 $\frac{1}{\sqrt{5}}\left(1, -2, 0\right)^{\mathsf{T}}$。一般地，$\left(\mathbf{A}\mathbf{t}\right)^{\mathsf{T}} \left(\mathbf{A}^{-\mathsf{T}}\mathbf{n}\right) = \mathbf{t}^{\mathsf{T}} \mathbf{A}^{\mathsf{T}} \mathbf{A}^{-\mathsf{T}} \mathbf{n} = \mathbf{t}^{\mathsf{T}} \mathbf{n} = 0$。

更一般地，若 $n'$ 垂直于变换后切平面中的所有 $At$，则 $A^{\mathsf T}n'$ 垂直于原切平面，必为原法向量 $n$ 的倍数。故保持正交性确定的是 $A^{-\mathsf T}n$ 所在的直线。长度与朝向还需另选。
:::
