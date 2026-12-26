---
id: ch-la-objects
title: 向量与矩阵运算
---

# 向量与矩阵运算

在 @ref(eq-la-running-matrix) 中，每一列都记录了一个未知量对两条读数的影响。本章沿用列向量约定，先学会计算长度、方向与矩阵乘积，再讨论怎么把一个矩阵拆成几块来算。默认使用实数，复数情形会单独标明 [@strang-la; @axler-ladw]。

## 标量、向量、矩阵与张量 {#sec-la-objects}

读一个公式时，先检查每个对象有几个分量、每个指标能取哪些值。两个对象即使存着同一组数，行列顺序不同，也可能无法做同一种运算。

::: definition {#def-la-scalar-vector title="标量与向量"}
标量（Scalar）是指取自给定数域（通常为 $\RR$ 或 $\CC$）的单个数值，例如质量、温度、长度或优化步长。向量空间中的元素称为向量（Vector）。在有限维实坐标空间 $\RR^n$ 中，向量默认表示为由 $n$ 个有序实数排成的列向量：

$$
\mathbf{v} = \begin{bmatrix} v_1 \\ v_2 \\ \vdots \\ v_n \end{bmatrix} \in \RR^n.
$$ {#eq-la-vector}
:::

虽然在几何直观中常把二维或三维向量想象成带箭头的有向线段，但在现代数学与科学计算中，向量可以表示特征样本、离散信号、多项式系数乃至连续函数。为行文简洁，正文中书写行内列向量时亦常用转置记号 $\mathbf{v} = \left(v_1, v_2, \dots, v_n\right)^{\mathsf{T}}$。常见向量记号与分类汇总于 @ref(tab-la-vector-notations)。

::: table {#tab-la-vector-notations caption="常用向量类型与数学记号"}
| **概念** | **英文名称** | **数学表示** |
| --- | --- | --- |
| 行向量 | Row Vector | $\mathbf{v}^{\mathsf{T}} \in \RR^{1 \times n}$ |
| 列向量 | Column Vector | $\mathbf{v} \in \RR^{n \times 1}$ |
| 零向量 | Zero Vector | $\mathbf{0} = \left(0, \dots, 0\right)^{\mathsf{T}}$ |
| 单位向量 | Unit Vector | 满足 $\left\lVert \mathbf{v} \right\rVert_2 = 1$ 的向量 |
| 标准基向量 | Standard Basis Vector | $\mathbf{e}_i$（第 $i$ 分量为 $1$，其余为 $0$） |
| 位置向量 | Position Vector | $\mathbf{p} \in \RR^n$ |
| 方向向量 | Direction Vector | $\mathbf{d} \in \RR^n$ |
:::

将若干同维列向量并排组织，便得到线性代数最核心的计算载体——矩阵。

::: definition {#def-la-matrix title="矩阵"}
按 $m$ 行 $n$ 列排布的二维数表称为 $m \times n$ 矩阵（Matrix）。实数域上的 $m \times n$ 矩阵记作

$$
\mathbf{A} = \begin{bmatrix}
      a_{11} & a_{12} & \cdots & a_{1n} \\
      a_{21} & a_{22} & \cdots & a_{2n} \\
      \vdots & \vdots & \ddots & \vdots \\
      a_{m1} & a_{m2} & \cdots & a_{mn}
    \end{bmatrix} \in \RR^{m \times n},
$$ {#eq-la-matrix}

其中 $a_{ij}$（亦记作 $A_{ij}$ 或 $\left(\mathbf{A}\right)_{ij}$）表示第 $i$ 行第 $j$ 列的元素。
:::

::: example {#ex-la-reading-shape title="一张表能接收几个输入？"}
设两台仪器分别读出 $x+2y-z$ 和 $2x+4y$。第一行的三个系数决定第一条读数，第二行末尾的零表示 $z$ 不影响第二台仪器。

$$
\begin{bmatrix}1&2&-1\\2&4&0\end{bmatrix}
\begin{bmatrix}1\\1\\2\end{bmatrix}
=\begin{bmatrix}1+2-2\\2+4\end{bmatrix}
=\begin{bmatrix}1\\6\end{bmatrix}.
$$ {numbered=false}

系数矩阵有三列，所以接收三个数。它有两行，所以输出两个数。
:::

::: definition {#def-la-tensor-intro title="张量"}
在数值计算与深度学习中，张量（Tensor）常被表示为带有若干轴的多维数组；在严格的多线性代数意义上，张量是定义在向量空间及其对偶空间上的多线性对象，其分量在基变换下遵循确定的协变与逆变规律（详述见 @ref(sec-la-tensors)）。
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

## 向量运算、范数与距离 {#sec-la-vector-ops}

向量的基本线性结构由加法与数乘确定，而几何直觉——诸如长度、夹角、正交性与距离——则由内积、范数与外积等运算赋予。

### 线性运算与多种向量乘积

对同维向量 $\mathbf{a}, \mathbf{b} \in \RR^n$ 与标量 $\lambda \in \RR$，向量加法与数乘按分量逐一定义：

$$
\mathbf{a} + \mathbf{b} = \begin{bmatrix} a_1 + b_1 \\ a_2 + b_2 \\ \vdots \\ a_n + b_n \end{bmatrix},
  \qquad
  \lambda \mathbf{v} = \begin{bmatrix} \lambda v_1 \\ \lambda v_2 \\ \vdots \\ \lambda v_n \end{bmatrix}.
$$ {numbered=false}

几何上，自由向量仅由**大小**与**方向**唯一确定，具有平移不变性（与起点位置无关）；空间中从点 $A$ 指向点 $B$ 的位移向量记作 $\overrightarrow{AB} = B - A$。向量加法可等价地由**平行四边形法则**（以两向量为邻边作平行四边形，对角线即为和向量）或**三角形法则**（将各向量依次首尾相接，由首起点指向末终点，直接推广至多向量求和）给出；数乘沿原直线缩放向量长度，并在 $\lambda < 0$ 时反转其方向。

向量之间存在四种性质迥异的乘积，各自服务于不同的代数与几何目的。

::: definition {#def-la-dot title="欧氏点积"}
对 $\mathbf{a}, \mathbf{b} \in \RR^n$，其欧氏点积（Dot Product）定义为

$$
\mathbf{a} \cdot \mathbf{b} = \mathbf{a}^{\mathsf{T}} \mathbf{b} = \sum_{i=1}^n a_i b_i.
$$ {#eq-la-dot}

当 $\mathbf{a}, \mathbf{b}$ 均非零时，点积满足几何表示 $\mathbf{a} \cdot \mathbf{b} = \left\lVert \mathbf{a} \right\rVert_2 \left\lVert \mathbf{b} \right\rVert_2 \cos\theta$，其中 $\theta \in \left[0, \pi\right]$ 为两向量的夹角。
:::

欧氏点积将两个向量映射为一个标量，满足交换律 $\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$、分配律 $\mathbf{a} \cdot \left(\mathbf{b} + \mathbf{c}\right) = \mathbf{a} \cdot \mathbf{b} + \mathbf{a} \cdot \mathbf{c}$ 与数乘相容性 $\left(k\mathbf{a}\right) \cdot \mathbf{b} = \mathbf{a} \cdot \left(k\mathbf{b}\right) = k\left(\mathbf{a} \cdot \mathbf{b}\right)$。

::: example {#ex-la-dot-signal title="点积为零时哪条读数不变？"}
取 $\mathbf u=\left(1,2\right)^{\mathsf T}$、$\mathbf v=\left(-2,1\right)^{\mathsf T}$。它们的点积为 $-2+2=0$。把输入沿 $\mathbf v$ 移动一步，第一条读数的改变量正好是这个点积。第二条的系数是第一条的两倍，因此也不变。
:::

点积常用来判断以下三件事。

1. **夹角与方向相似度计算**：由 $\cos\theta = \frac{\mathbf{a} \cdot \mathbf{b}}{\left\lVert \mathbf{a} \right\rVert_2 \left\lVert \mathbf{b} \right\rVert_2} = \hat{\mathbf{a}} \cdot \hat{\mathbf{b}}$ 直接求得两非零向量的夹角；单位向量点积取值于 $\left[-1, 1\right]$，越接近 $1$ 方向越一致，越接近 $-1$ 方向越相反。
2. **半空间判定**。固定非零法向量 $\mathbf a$。点积为正或为负分别表示 $\mathbf b$ 位于过原点的分界超平面的两侧。点积为零时，$\mathbf b$ 落在这个超平面上。
3. **投影长度**。与单位方向做点积得到带符号的投影长度，见 @ref(eq-la-vec-proj)。

在三维欧氏空间 $\RR^3$ 中，还可以定义保持向量输出的叉积（Cross Product）：

$$
\mathbf{a} \times \mathbf{b} = \begin{bmatrix} a_2 b_3 - a_3 b_2 \\ a_3 b_1 - a_1 b_3 \\ a_1 b_2 - a_2 b_1 \end{bmatrix}.
$$ {#eq-la-cross}

直接计算可知 $\mathbf{a}^{\mathsf{T}} \left(\mathbf{a} \times \mathbf{b}\right) = \mathbf{b}^{\mathsf{T}} \left(\mathbf{a} \times \mathbf{b}\right) = 0$，即叉积同时垂直于两个输入向量；其欧氏模长为 $\left\lVert \mathbf{a} \times \mathbf{b} \right\rVert_2 = \left\lVert \mathbf{a} \right\rVert_2 \left\lVert \mathbf{b} \right\rVert_2 \sin\theta$，恰等于两向量所张平行四边形的面积。方向在右手坐标系中遵循右手定则（在左手坐标系中遵循左手定则，但坐标分量展开式 @ref(eq-la-cross) 在两种坐标系下完全相同）。代数上，叉积不满足交换律，而满足反交换律 $\mathbf{a} \times \mathbf{b} = -\mathbf{b} \times \mathbf{a}$、自乘为零 $\mathbf{a} \times \mathbf{a} = \mathbf{0}$、分配律 $\mathbf{a} \times \left(\mathbf{b} + \mathbf{c}\right) = \mathbf{a} \times \mathbf{b} + \mathbf{a} \times \mathbf{c}$ 及数乘相容性 $\mathbf{a} \times \left(k\mathbf{b}\right) = k\left(\mathbf{a} \times \mathbf{b}\right)$。

将左因子 $\mathbf{a} = \left(a_1, a_2, a_3\right)^{\mathsf{T}}$ 写作反对称矩阵（亦称对偶矩阵或帽矩阵）$\left[\mathbf{a}\right]_{\times}$，三维叉积即可等价表示为矩阵–向量乘法：

$$
\mathbf{a} \times \mathbf{b} = \left[\mathbf{a}\right]_{\times}\mathbf{b}
= \begin{bmatrix}
  0 & -a_3 & a_2 \\
  a_3 & 0 & -a_1 \\
  -a_2 & a_1 & 0
\end{bmatrix}
\begin{bmatrix} b_1 \\ b_2 \\ b_3 \end{bmatrix}.
$$ {#eq-la-cross-matrix}

叉积除广泛用于三维曲面法线、切线空间构造以及力学中的力矩与角动量分析外，在计算几何与图形光栅化中还承担两项基础判定：

1. **左右侧判定**：将共面向量 $\mathbf{a}, \mathbf{b}$ 置于 $xy$ 平面并令其共起点，若 $\mathbf{a} \times \mathbf{b}$ 与 $z$ 轴正方向同向（即 $a_1 b_2 - a_2 b_1 > 0$），则 $\mathbf{b}$ 位于 $\mathbf{a}$ 的左侧；若反向，则位于右侧。
2. **点在三角形内外判定**：在平面内判断点 $P$ 是否位于 $\triangle ABC$ 内部，只需按固定绕序检验 $\overrightarrow{AB} \times \overrightarrow{AP}$、$\overrightarrow{BC} \times \overrightarrow{BP}$ 与 $\overrightarrow{CA} \times \overrightarrow{CP}$ 的方向是否全部一致（即点 $P$ 均落在三条有向边的同一侧）。

需注意区分三维叉积与适用于任意维度的外积（Outer Product，亦称张量积）。对任意 $\mathbf{a} \in \RR^m$ 与 $\mathbf{b} \in \RR^n$，二者的外积生成一个 $m \times n$ 矩阵：

$$
\mathbf{a} \otimes \mathbf{b} = \mathbf{a}\mathbf{b}^{\mathsf{T}} = \begin{bmatrix}
    a_1 b_1 & \cdots & a_1 b_n \\
    \vdots & \ddots & \vdots \\
    a_m b_1 & \cdots & a_m b_n
  \end{bmatrix} \in \RR^{m \times n}.
$$ {#eq-la-outer}

由于该矩阵的每一列都是 $\mathbf{a}$ 的标量倍数，只要 $\mathbf{a} \neq \mathbf{0}$ 且 $\mathbf{b} \neq \mathbf{0}$，外积矩阵的秩恒为 $1$。这正是后续谱分解与奇异值分解将复杂矩阵拆分为秩一分量之和的代数根源。

此外，在信号处理与神经网络中还频繁使用要求形状一致的阿达玛积（Hadamard Product，即逐元素乘积），记作 $\mathbf{a} \odot \mathbf{b}$，其分量为 $\left(\mathbf{a} \odot \mathbf{b}\right)_i = a_i b_i$；该定义可直接推广至同尺寸矩阵 $\left(\mathbf{A} \odot \mathbf{B}\right)_{ij} = A_{ij} B_{ij}$。

### 向量范数、投影与距离度量

为了在抽象向量空间中严格刻画向量的大小与逼近误差，需要引入满足三条几何公理的范数概念。

::: definition {#def-la-vec-norm title="向量范数"}
设 $V$ 为数域 $\FF$（$\RR$ 或 $\CC$）上的向量空间。若映射 $\left\lVert \cdot \right\rVert \colon V \to \left[0, +\infty\right)$ 对任意 $\mathbf{x}, \mathbf{y} \in V$ 与 $\alpha \in \FF$ 满足以下三条公理：

1. 正定性：$\left\lVert \mathbf{x} \right\rVert \geq 0$，且 $\left\lVert \mathbf{x} \right\rVert = 0 \iff \mathbf{x} = \mathbf{0}$；
2. 绝对齐次性：$\left\lVert \alpha \mathbf{x} \right\rVert = \left\lvert \alpha \right\rvert\left\lVert \mathbf{x} \right\rVert$；
3. 三角不等式：$\left\lVert \mathbf{x} + \mathbf{y} \right\rVert \leq \left\lVert \mathbf{x} \right\rVert + \left\lVert \mathbf{y} \right\rVert$，

则称 $\left\lVert \cdot \right\rVert$ 为 $V$ 上的向量范数（Vector Norm）。在 $\RR^n$ 上，对任意实数 $p \geq 1$，定义 $L_p$ 范数为

$$
\left\lVert \mathbf{x} \right\rVert_p = \left(\sum_{i=1}^n \left\lvert x_i \right\rvert^p\right)^{1/p}.
$$ {#eq-la-lp-norm}
:::

常用的向量范数及其几何特征汇总于 @ref(tab-la-vector-norms)。当 $p$ 从 $1$ 连续增大至 $+\infty$ 时，二维平面中单位球 $\left\{\mathbf{x} \in \RR^2 \mid \left\lVert \mathbf{x} \right\rVert_p \leq 1\right\}$ 的几何轮廓从顶点落在坐标轴上的菱形平滑过渡为标准欧氏圆，最终趋近于正方形（见 @ref(fig-la-lp-balls)）。正是 $L_1$ 单位球在坐标轴上的尖角几何，使得 $L_1$ 正则化（如 Lasso 回归）倾向于产生稀疏解。

::: table {#tab-la-vector-norms caption="常用向量范数及其定义与几何含义"}
| **范数名称** | **数学公式** | **几何与统计含义** |
| --- | --- | --- |
| $L_1$ 范数 | $\displaystyle \left\lVert \mathbf{x} \right\rVert_1 = \sum_{i=1}^n \left\lvert x_i \right\rvert$ | 曼哈顿范数，促进稀疏性 |
| $L_2$ 范数 | $\displaystyle \left\lVert \mathbf{x} \right\rVert_2 = \sqrt{\sum_{i=1}^n x_i^2}$ | 欧几里得长度，旋转不变 |
| $L_p$ 范数 | $\displaystyle \left\lVert \mathbf{x} \right\rVert_p = \left(\sum_{i=1}^n \left\lvert x_i \right\rvert^p\right)^{1/p}$ | 广义 $p$-范数（$p \geq 1$） |
| $L_\infty$ 范数 | $\left\lVert \mathbf{x} \right\rVert_\infty = \max_{1 \leq i \leq n} \left\lvert x_i \right\rvert$ | 最大分量范数（切比雪夫范数） |
| $L_0$“范数” | $\left\lVert \mathbf{x} \right\rVert_0 = \left\lvert \left\{i \mid x_i \neq 0\right\} \right\rvert$ | 非零分量个数（违背齐次性，非真范数） |
:::

![在同一尺度下比较四种范数的单位球，依次为菱形、圆、圆角方形和正方形](../assets/figures/la-balls.svg) {#fig-la-lp-balls caption="四幅图使用相同刻度。观察边界与坐标轴、对角线的交点，沿坐标轴的半径始终为 1，沿对角线的半径逐渐增大。"}

::: example {#ex-la-three-distances title="同一段位移的三种长度"}
从原点走到 $\left(3,4\right)$。若只能沿坐标轴走，最短路程为 $3+4=7$。若可以沿直线走，距离为 $\sqrt{3^2+4^2}=5$。若两个方向可同时以单位速度独立移动，最短用时为 $\max\left(3,4\right)=4$。这三个数分别对应 $1$、$2$ 和 $\infty$ 范数。
:::

对任意非零向量 $\mathbf{v} \in \RR^n$，将其除以自身欧氏长度得到归一化（单位化）向量 $\hat{\mathbf{v}} = \mathbf{v} / \left\lVert \mathbf{v} \right\rVert_2$，它保留了 $\mathbf{v}$ 的方向而将长度规范为 $1$，常用于纯粹表征方向（零向量方向任意，不存在对应的单位向量）。在几何分解中，向量 $\mathbf{a}$ 沿非零向量 $\mathbf{b}$（其单位向量记为 $\hat{\mathbf{b}} = \mathbf{b} / \left\lVert \mathbf{b} \right\rVert_2$）的带符号标量投影长度为 $k = \left\lVert \mathbf{a} \right\rVert_2 \cos\theta = \mathbf{a} \cdot \hat{\mathbf{b}}$，对应的正交投影向量为

$$
\proj_{\mathbf{b}} \mathbf{a} = \left(\mathbf{a} \cdot \hat{\mathbf{b}}\right)\hat{\mathbf{b}} = \frac{\mathbf{a}^{\mathsf{T}} \mathbf{b}}{\mathbf{b}^{\mathsf{T}} \mathbf{b}} \mathbf{b},
$$ {#eq-la-vec-proj}

容易验证残差向量 $\mathbf{a} - \proj_{\mathbf{b}}\mathbf{a}$ 与 $\mathbf{b}$ 正交：$\mathbf{b}^{\mathsf{T}} \left(\mathbf{a} - \proj_{\mathbf{b}}\mathbf{a}\right) = 0$。

向量范数自然诱导空间上的距离 $d\left(\mathbf{a}, \mathbf{b}\right) = \left\lVert \mathbf{a} - \mathbf{b} \right\rVert$。在数据分析与统计建模中，除各 $L_p$ 距离外，还常使用衡量方向一致性的余弦相似度以及计入变量相关性与尺度差异的马氏距离（要求协方差矩阵 $\boldsymbol{\Sigma}$ 对称正定），各项公式归纳于 @ref(tab-la-distances)。

::: table {#tab-la-distances caption="常见距离度量与相似度公式"}
| **概念** | **公式** |
| --- | --- |
| 欧氏距离（Euclidean Distance） | $\displaystyle \left\lVert \mathbf{a} - \mathbf{b} \right\rVert_2 = \sqrt{\sum_{i=1}^n \left(a_i - b_i\right)^2}$ |
| 曼哈顿距离（Manhattan Distance） | $\displaystyle \left\lVert \mathbf{a} - \mathbf{b} \right\rVert_1 = \sum_{i=1}^n \left\lvert a_i - b_i \right\rvert$ |
| 闵可夫斯基距离（Minkowski Distance） | $\displaystyle \left\lVert \mathbf{a} - \mathbf{b} \right\rVert_p = \left(\sum_{i=1}^n \left\lvert a_i - b_i \right\rvert^p\right)^{1/p}$ |
| 切比雪夫距离（Chebyshev Distance） | $\left\lVert \mathbf{a} - \mathbf{b} \right\rVert_\infty = \max_i \left\lvert a_i - b_i \right\rvert$ |
| 余弦相似度（Cosine Similarity） | $\dfrac{\mathbf{a}^{\mathsf{T}} \mathbf{b}}{\left\lVert \mathbf{a} \right\rVert_2 \left\lVert \mathbf{b} \right\rVert_2}$（$\mathbf{a}, \mathbf{b} \neq \mathbf{0}$） |
| 马氏距离（Mahalanobis Distance） | $\sqrt{\left(\mathbf{a} - \mathbf{b}\right)^{\mathsf{T}} \boldsymbol{\Sigma}^{-1} \left(\mathbf{a} - \mathbf{b}\right)}$（$\boldsymbol{\Sigma} \succ \mathbf{0}$） |
:::

## 矩阵运算与克罗内克积 {#sec-la-matrix-ops}

### 线性运算、矩阵乘法与转置共轭

同尺寸矩阵的加法与数乘同样按分量定义：$\left(\mathbf{A} + \mathbf{B}\right)_{ij} = A_{ij} + B_{ij}$，$\left(\lambda \mathbf{A}\right)_{ij} = \lambda A_{ij}$。矩阵乘法则体现了线性变换的复合结构：若 $\mathbf{A} \in \RR^{m \times n}$，$\mathbf{B} \in \RR^{n \times p}$，则乘积 $\mathbf{A}\mathbf{B} \in \RR^{m \times p}$ 的第 $\left(i, j\right)$ 元素为左矩阵第 $i$ 行与右矩阵第 $j$ 列的点积：

$$
\left(\mathbf{A}\mathbf{B}\right)_{ij} = \sum_{k=1}^n A_{ik} B_{kj}.
$$ {#eq-la-matmul}

在列向量约定下，$\mathbf{A}\mathbf{B}\mathbf{x} = \mathbf{A}\left(\mathbf{B}\mathbf{x}\right)$ 对应先施加线性变换 $\mathbf{B}$、再施加线性变换 $\mathbf{A}$。除了逐元素点积视角外，矩阵乘法还有另外三种富有洞察力的等价视角[@strang-la]：按列视角中 $\mathbf{A}\mathbf{B}$ 的第 $j$ 列是 $\mathbf{A}$ 各列的线性组合（系数为 $\mathbf{B}$ 的第 $j$ 列）；按行视角中 $\mathbf{A}\mathbf{B}$ 的第 $i$ 行是 $\mathbf{B}$ 各行的线性组合；按外积展开视角中 $\displaystyle \mathbf{A}\mathbf{B} = \sum_{k=1}^n \mathbf{a}_k \mathbf{b}_k^{\mathsf{T}}$（$\mathbf{a}_k$ 为 $\mathbf{A}$ 的第 $k$ 列，$\mathbf{b}_k^{\mathsf{T}}$ 为 $\mathbf{B}$ 的第 $k$ 行），它直接将乘积拆解为 $n$ 个秩一矩阵（$\mathbf{u}\mathbf{v}^{\mathsf{T}}$）之和——正如任何秩为 $r$ 的矩阵皆可视作 $r$ 个秩一「积木」的线性叠加。

::: example {#ex-la-order-matmul title="先拉伸还是先旋转？"}
令 $\mathbf D$ 沿横轴放大两倍，$\mathbf R$ 将平面逆时针旋转直角。

$$
\mathbf D=\begin{bmatrix}2&0\\0&1\end{bmatrix},
\qquad
\mathbf R=\begin{bmatrix}0&-1\\1&0\end{bmatrix}.
$$ {numbered=false}

对 $\mathbf e_1$，先拉伸再旋转得到 $\left(0,2\right)^{\mathsf T}$。交换顺序，旋转后已经落在纵轴，横向拉伸不再改变它，结果是 $\left(0,1\right)^{\mathsf T}$。仅这一个输入就说明 $\mathbf R\mathbf D\ne\mathbf D\mathbf R$。
:::

将上述行视角与列视角具体用于线性方程组 $\mathbf{A}\mathbf{x} = \mathbf{b}$，便得到 Strang 强调的两幅互补几何图像：

- **行图像（Row Picture）**：矩阵的每一行定义一个超平面（二维为直线、三维为平面），方程组的解是所有超平面的公共交点；
- **列图像（Column Picture）**：将 $\mathbf{A}\mathbf{x} = x_1 \mathbf{a}_1 + \dots + x_n \mathbf{a}_n = \mathbf{b}$ 视作寻找列向量 $\mathbf{a}_1, \dots, \mathbf{a}_n$ 的线性组合系数以合成目标向量 $\mathbf{b}$。当维数升高时，高维超平面相交难以直观想象，而列图像直接导向列空间与可解性理论。

在矩阵消元运算中，左乘矩阵作用于行，右乘矩阵作用于列。两类最基本的操作矩阵在后续三角分解与行列式理论中反复出现：

- **初等消元矩阵（Elementary Elimination Matrix）**：将单位矩阵第 $\left(i, j\right)$ 元（$i \neq j$）置为 $-\ell_{ij}$ 得到 $\mathbf{E}_{ij} = \mathbf{I}_m - \ell_{ij}\mathbf{e}_i \mathbf{e}_j^{\mathsf{T}}$。左乘 $\mathbf{E}_{ij}\mathbf{A}$ 等价于将 $\mathbf{A}$ 的第 $i$ 行减去第 $j$ 行的 $\ell_{ij}$ 倍；其逆矩阵只需反转符号，即

$$
\mathbf{E}_{ij}^{-1} = \mathbf{I}_m + \ell_{ij}\mathbf{e}_i \mathbf{e}_j^{\mathsf{T}}.
$$ {#eq-la-elim-matrix}

- **置换矩阵（Permutation Matrix）**：由单位矩阵重排行（或列）得到，每行每列恰含一个 $1$、其余为 $0$。$n$ 阶置换矩阵共有 $n!$ 个，构成乘法群（对称群 $S_n$ 的矩阵表示），且任一置换矩阵皆为正交矩阵，满足 $\mathbf{P}^{-1} = \mathbf{P}^{\mathsf{T}}$。

进一步从结构化视角审视矩阵，任意 $m \times n$ 矩阵都可同时被看作 $1$ 个整体算子、$mn$ 个标量、$n$ 个列向量或 $m$ 个行向量；而在矩阵分解与动力系统推导中，真正反复出现的矩阵乘法组合可提炼为四类「实用乘法模式」（Practical Patterns）[@hiranabe-art-la]，汇总于 @ref(tab-la-mul-patterns)。

::: table {#tab-la-mul-patterns caption="矩阵乘法的四类实用结构模式（依据《The Art of Linear Algebra》整理）"}
| **模式** | **矩阵形式** | **代数展开与几何动作** | **典型出现场景** |
| --- | --- | --- | --- |
| 模式 P1（右乘列组合） | $\mathbf{A}\mathbf{B}$ | $\mathbf{A}\mathbf{B}$ 的每一列皆为 $\mathbf{A}$ 各列的线性组合；特例 $\mathbf{A}\mathbf{D}$ 将第 $j$ 列缩放 $d_j$ 倍 | $\mathbf{A} = \mathbf{C}\mathbf{R}$、$\mathbf{A} = \mathbf{Q}\mathbf{R}$ |
| 模式 P2（左乘行组合） | $\mathbf{E}\mathbf{A}$ | $\mathbf{E}\mathbf{A}$ 的每一行皆为 $\mathbf{A}$ 各行的线性组合；特例 $\mathbf{D}\mathbf{A}$ 将第 $i$ 行缩放 $d_i$ 倍 | 高斯消元 $\mathbf{E}\mathbf{A} = \mathbf{U}$、$\mathbf{A} = \mathbf{C}\mathbf{R}$ |
| 模式 P3（基–对角–坐标） | $\mathbf{X}\mathbf{D}\mathbf{c}$ | $\displaystyle \sum_{i=1}^n d_i c_i \mathbf{x}_i$：将各基向量按对角倍率与坐标加权叠加 | 差分方程 $\mathbf{A}^k\mathbf{u}_0$、微分方程 $\mathrm{e}^{\mathbf{A}t}\mathbf{u}_0$ |
| 模式 P4（夹心秩一展开） | $\mathbf{U}\mathbf{D}\mathbf{V}^{\mathsf{T}}$ | $\displaystyle \sum_{i=1}^r d_i \mathbf{u}_i \mathbf{v}_i^{\mathsf{T}}$：将矩阵拆解为带权重的秩一外积之和 | 谱分解 $\mathbf{Q}\boldsymbol{\Lambda}\mathbf{Q}^{\mathsf{T}}$、奇异值分解 $\mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$ |
:::

矩阵乘法满足结合律 $\left(\mathbf{A}\mathbf{B}\right)\mathbf{C} = \mathbf{A}\left(\mathbf{B}\mathbf{C}\right)$、左右分配律 $\mathbf{A}\left(\mathbf{B} + \mathbf{C}\right) = \mathbf{A}\mathbf{B} + \mathbf{A}\mathbf{C}$ 与 $\left(\mathbf{A} + \mathbf{B}\right)\mathbf{C} = \mathbf{A}\mathbf{C} + \mathbf{B}\mathbf{C}$，以及数乘相容性 $\lambda\left(\mathbf{A}\mathbf{B}\right) = \left(\lambda \mathbf{A}\right)\mathbf{B} = \mathbf{A}\left(\lambda \mathbf{B}\right)$。然而，与实数乘法存在两项根本差异：其一，矩阵乘法一般不满足交换律，即通常 $\mathbf{A}\mathbf{B} \neq \mathbf{B}\mathbf{A}$（甚至一侧有定义而另一侧无定义）；其二，消去律一般不成立，非零矩阵之积可能为零矩阵（称为零因子），故由 $\mathbf{A}\mathbf{B} = \mathbf{A}\mathbf{C}$ 不能推出 $\mathbf{B} = \mathbf{C}$，除非 $\mathbf{A}$ 左可逆。

矩阵的转置（Transpose）定义为 $\left(\mathbf{A}^{\mathsf{T}}\right)_{ij} = A_{ji}$，满足 $\left(\mathbf{A}^{\mathsf{T}}\right)^{\mathsf{T}} = \mathbf{A}$ 与反序律 $\left(\mathbf{A}\mathbf{B}\right)^{\mathsf{T}} = \mathbf{B}^{\mathsf{T}} \mathbf{A}^{\mathsf{T}}$。对于复矩阵 $\mathbf{A} \in \CC^{m \times n}$，记逐元素复共轭矩阵为 $\overline{A}_{ij} = \overline{a_{ij}}$，定义共轭转置（Conjugate Transpose / Hermitian Transpose）为

$$
\mathbf{A}^{\mathrm{H}} = \mathbf{A}^* = \overline{\mathbf{A}}^{\mathsf{T}},
$$ {numbered=false}

它同样满足反序律 $\left(\mathbf{A}\mathbf{B}\right)^{\mathrm{H}} = \mathbf{B}^{\mathrm{H}} \mathbf{A}^{\mathrm{H}}$，是复数域上内积、酉矩阵与埃尔米特矩阵的核心运算。

### 矩阵的迹及其循环不变性

::: definition {#def-la-trace title="矩阵的迹"}
设 $\mathbf{A} \in \FF^{n \times n}$ 为方阵，其主对角线元素之和称为 $\mathbf{A}$ 的迹（Trace），记作

$$
\tr\left(\mathbf{A}\right) = \sum_{i=1}^n A_{ii}.
$$ {#eq-la-trace}
:::

迹算子是线性的，满足 $\tr\left(\alpha \mathbf{A} + \beta \mathbf{B}\right) = \alpha \tr\left(\mathbf{A}\right) + \beta \tr\left(\mathbf{B}\right)$ 且 $\tr\left(\mathbf{A}^{\mathsf{T}}\right) = \tr\left(\mathbf{A}\right)$。它在矩阵微积分与量子力学中最常被运用的性质是循环不变性。

::: proposition {#prop-la-trace-cyclic title="迹的循环不变性"}
对任意尺寸兼容使得乘积为方阵的矩阵 $\mathbf{A} \in \FF^{m \times n}$ 与 $\mathbf{B} \in \FF^{n \times m}$，有

$$
\tr\left(\mathbf{A}\mathbf{B}\right) = \tr\left(\mathbf{B}\mathbf{A}\right).
$$ {#eq-la-trace-cyclic}

推广至多个兼容矩阵，迹在循环置换下保持不变：$\tr\left(\mathbf{A}\mathbf{B}\mathbf{C}\right) = \tr\left(\mathbf{B}\mathbf{C}\mathbf{A}\right) = \tr\left(\mathbf{C}\mathbf{A}\mathbf{B}\right)$。
:::

::: proof
直接按矩阵乘法 @ref(eq-la-matmul) 与迹的定义展开，交换有限双重求和次序即得：

$$
\begin{aligned}
\tr\left(\mathbf{A}\mathbf{B}\right) &= \sum_{i=1}^m \left(\mathbf{A}\mathbf{B}\right)_{ii} \\
  &= \sum_{i=1}^m \sum_{k=1}^n A_{ik} B_{ki} \\
  &= \sum_{k=1}^n \sum_{i=1}^m B_{ki} A_{ik} \\
  &= \sum_{k=1}^n \left(\mathbf{B}\mathbf{A}\right)_{kk} \\
  &= \tr\left(\mathbf{B}\mathbf{A}\right).
\end{aligned}
$$ {numbered=false}

三矩阵情形将 $\mathbf{A}\mathbf{B}$ 视作整体并重复应用 @ref(eq-la-trace-cyclic) 即证。
:::

需要警惕的是，循环不变性并不允许任意交换乘积中矩阵的相对次序；对于三个以上矩阵，一般 $\tr\left(\mathbf{A}\mathbf{B}\mathbf{C}\right) \neq \tr\left(\mathbf{A}\mathbf{C}\mathbf{B}\right)$。

::: example {#ex-la-rect-trace title="两个不同大小的方阵可以有相同的迹"}
取 $\mathbf u=\left(1,2\right)^{\mathsf T}$、$\mathbf v=\left(3,4\right)^{\mathsf T}$。乘积 $\mathbf u\mathbf v^{\mathsf T}$ 的对角元为 $3,8$，迹为 $11$。反过来 $\mathbf v^{\mathsf T}\mathbf u$ 是只有一个元素 $11$ 的方阵。两边的迹相等，矩阵的尺寸却不同。
:::

### 克罗内克积、向量化与分块矩阵

在处理矩阵方程（如西尔维斯特方程 $\mathbf{A}\mathbf{X} + \mathbf{X}\mathbf{B} = \mathbf{C}$）、多元高斯分布与矩阵微积分时，将矩阵运算转化为向量线性变换的利器是克罗内克积与列优先向量化。

::: definition {#def-la-kron-vec title="克罗内克积与列优先向量化"}
设 $\mathbf{A} \in \FF^{m \times n}$，$\mathbf{B} \in \FF^{p \times q}$，定义二者的克罗内克积（Kronecker Product）$\mathbf{A} \otimes \mathbf{B} \in \FF^{\left(mp\right) \times \left(nq\right)}$ 为如下分块矩阵：

$$
\mathbf{A} \otimes \mathbf{B} = \begin{bmatrix}
      a_{11} \mathbf{B} & \cdots & a_{1n} \mathbf{B} \\
      \vdots & \ddots & \vdots \\
      a_{m1} \mathbf{B} & \cdots & a_{mn} \mathbf{B}
    \end{bmatrix}.
$$ {#eq-la-kron}

将矩阵 $\mathbf{X} = \left[\mathbf{x}_1, \mathbf{x}_2, \dots, \mathbf{x}_n\right] \in \FF^{m \times n}$ 按列依次首尾拼接为单个长列向量，称为列优先向量化（Vectorization）：

$$
\vecop\left(\mathbf{X}\right) = \begin{bmatrix} \mathbf{x}_1 \\ \mathbf{x}_2 \\ \vdots \\ \mathbf{x}_n \end{bmatrix} \in \FF^{mn}.
$$ {numbered=false}
:::

例如对二阶矩阵

$$
\mathbf{X} = \begin{bmatrix} a & b \\ c & d \end{bmatrix},
$$ {numbered=false}

其列优先向量化结果为 $\vecop\left(\mathbf{X}\right) = \left(a, c, b, d\right)^{\mathsf{T}}$。克罗内克积满足混合乘积律 $\left(\mathbf{A} \otimes \mathbf{B}\right)\left(\mathbf{C} \otimes \mathbf{D}\right) = \left(\mathbf{A}\mathbf{C}\right) \otimes \left(\mathbf{B}\mathbf{D}\right)$（当维度兼容时）与转置律 $\left(\mathbf{A} \otimes \mathbf{B}\right)^{\mathsf{T}} = \mathbf{A}^{\mathsf{T}} \otimes \mathbf{B}^{\mathsf{T}}$，并与向量化通过下述经典恒等式紧密相连。

::: proposition {#prop-la-vec-kron title="向量化与克罗内克积恒等式"}
对任意维度兼容的矩阵 $\mathbf{A} \in \FF^{m \times p}$、$\mathbf{X} \in \FF^{p \times q}$ 与 $\mathbf{B} \in \FF^{q \times n}$，在列优先向量化约定下恒有

$$
\vecop\left(\mathbf{A}\mathbf{X}\mathbf{B}\right) = \left(\mathbf{B}^{\mathsf{T}} \otimes \mathbf{A}\right)\,\vecop\left(\mathbf{X}\right).
$$ {#eq-la-vec-kron}
:::

::: proof
将 $\mathbf{X}$ 按列分块为 $\mathbf{X} = \left[\mathbf{x}_1, \dots, \mathbf{x}_q\right]$，并将 $\mathbf{B}$ 的第 $j$ 列记作 $\mathbf{b}_j = \left(b_{1j}, \dots, b_{qj}\right)^{\mathsf{T}}$（$1 \leq j \leq n$）。由矩阵乘法的列组合视角，$\mathbf{A}\mathbf{X}\mathbf{B}$ 的第 $j$ 列为

$$
\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)_{:, j} = \mathbf{A}\left(\mathbf{X} \mathbf{b}_j\right) = \mathbf{A} \sum_{k=1}^q b_{kj} \mathbf{x}_k = \sum_{k=1}^q \left(b_{kj} \mathbf{A}\right) \mathbf{x}_k.
$$ {numbered=false}

另一方面，$\left(\mathbf{B}^{\mathsf{T}}\right)_{jk} = b_{kj}$，故按克罗内克积的定义 @ref(eq-la-kron)，$\mathbf{B}^{\mathsf{T}} \otimes \mathbf{A}$ 的第 $j$ 个块行恰好为 $\left[b_{1j} \mathbf{A}, \, b_{2j} \mathbf{A}, \, \dots, \, b_{qj} \mathbf{A}\right]$。将该块行右乘长列向量 $\vecop\left(\mathbf{X}\right) = \left(\mathbf{x}_1^{\mathsf{T}}, \dots, \mathbf{x}_q^{\mathsf{T}}\right)^{\mathsf{T}}$，所得第 $j$ 个长度为 $m$ 的子向量恰为 $\displaystyle \sum_{k=1}^q \left(b_{kj} \mathbf{A}\right)\mathbf{x}_k$。由于所有 $j = 1, \dots, n$ 均逐块一致， @ref(eq-la-vec-kron) 得证。
:::

类似地，将大型矩阵划分为若干尺寸兼容的子矩阵即得到分块矩阵（Block Matrix），例如

$$
\mathbf{M} = \begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{C} & \mathbf{D} \end{bmatrix}.
$$ {numbered=false}

只要相邻矩阵的列分块与行分块尺寸匹配，分块矩阵的乘法、转置和求逆均按形式与标量元素一致的规则进行（唯一须注意子块乘法不可交换）。分块思想在舒尔补（@ref(def-la-schur-comp)）与 Cholesky 分解证明（@ref(thm-la-cholesky)）中将发挥关键作用。

## 常见特殊矩阵 {#sec-la-special-matrices}

具有特定对称性、正交性、稀疏性或代数约束的矩阵在理论推导与工程计算中反复出现[@horn-johnson-matrix]。为便于检索与对比，我们将常见特殊矩阵按“结构与对称类”及“代数性质与统计结构类”分别归纳于 @ref(tab-la-special-matrices-1) 与 @ref(tab-la-special-matrices-2)。

::: table {#tab-la-special-matrices-1 caption="常见特殊矩阵分类（一）：基本形状、对称性与正交结构"}
| **中文名称** | **英文名称** | **定义或核心性质** |
| --- | --- | --- |
| 方阵 / 矩形矩阵 | Square / Rectangular Matrix | 行数等于列数（$m = n$）或不等于列数（$m \neq n$） |
| 零矩阵 | Zero Matrix | 所有元素均为 $0$ |
| 单位矩阵 | Identity Matrix | 方阵且 $I_{ij} = \delta_{ij}$ |
| 对角 / 数量矩阵 | Diagonal / Scalar Matrix | 非主对角元素全为 $0$；数量矩阵满足 $\mathbf{A} = \lambda \mathbf{I}$ |
| 上 / 下三角矩阵 | Upper / Lower Triangular | 主对角线以下（或以上）元素全为 $0$ |
| 对称矩阵 | Symmetric Matrix | 实方阵满足 $\mathbf{A}^{\mathsf{T}} = \mathbf{A}$ |
| 反对称矩阵 | Skew-Symmetric Matrix | 实方阵满足 $\mathbf{A}^{\mathsf{T}} = -\mathbf{A}$（主对角线必全为 $0$） |
| 埃尔米特矩阵 | Hermitian Matrix | 复方阵满足 $\mathbf{A}^{\mathrm{H}} = \mathbf{A}$ |
| 反埃尔米特矩阵 | Skew-Hermitian Matrix | 复方阵满足 $\mathbf{A}^{\mathrm{H}} = -\mathbf{A}$ |
| 正交矩阵 | Orthogonal Matrix | 实方阵满足 $\mathbf{Q}^{\mathsf{T}} \mathbf{Q} = \mathbf{Q} \mathbf{Q}^{\mathsf{T}} = \mathbf{I}$ |
| 酉矩阵 | Unitary Matrix | 复方阵满足 $\mathbf{U}^{\mathrm{H}} \mathbf{U} = \mathbf{U} \mathbf{U}^{\mathrm{H}} = \mathbf{I}$ |
| 正规矩阵 | Normal Matrix | 满足 $\mathbf{A} \mathbf{A}^{\mathrm{H}} = \mathbf{A}^{\mathrm{H}} \mathbf{A}$（包含实对称、正交与埃尔米特阵） |
| 旋转矩阵 | Rotation Matrix | 满足 $\mathbf{R}^{\mathsf{T}} \mathbf{R} = \mathbf{I}$ 且 $\det\left(\mathbf{R}\right) = 1$ |
| 超平面反射矩阵 | Householder Reflection | $\mathbf H=\mathbf I-2\mathbf u\mathbf u^{\mathsf T}$，其中 $\mathbf u$ 为实单位法向量。法向分量反向，超平面内的向量不变 |
| 置换矩阵 | Permutation Matrix | 每行每列恰含一个 $1$、其余为 $0$，用于交换行或列 |
:::

::: table {#tab-la-special-matrices-2 caption="常见特殊矩阵分类（二）：代数约束、稀疏结构与统计矩阵"}
| **中文名称** | **英文名称** | **定义或核心性质** |
| --- | --- | --- |
| 奇异 / 非奇异矩阵 | Singular / Nonsingular | 方阵不可逆（$\det\left(\mathbf{A}\right) = 0$）或可逆（$\det\left(\mathbf{A}\right) \neq 0$） |
| 稀疏 / 稠密矩阵 | Sparse / Dense Matrix | 绝大多数元素为 $0$，或大部分元素非零 |
| 带状矩阵 | Banded Matrix | 非零元素集中在主对角线附近的窄带内 |
| 投影 / 幂等矩阵 | Projection / Idempotent | 满足 $\mathbf{P}^2 = \mathbf{P}$（若同时对称则为正交投影矩阵） |
| 幂零矩阵 | Nilpotent Matrix | 存在正整数 $k \geq 1$ 使 $\mathbf{A}^k = \mathbf{0}$ |
| 对合矩阵 | Involutory Matrix | 满足 $\mathbf{A}^2 = \mathbf{I}$（即自身为其逆矩阵） |
| 托普利茨矩阵 | Toeplitz Matrix | 每条平行于主对角线的对角线元素相等（$A_{ij} = c_{i-j}$） |
| 汉克尔矩阵 | Hankel Matrix | 每条平行于反对角线的对角线元素相等（$A_{ij} = c_{i+j}$） |
| 范德蒙德矩阵 | Vandermonde Matrix | $V_{ij} = x_i^{j-1}$，用于多项式插值 |
| 格拉姆矩阵 | Gram Matrix | $G_{ij} = \left\langle \mathbf{v}_i, \mathbf{v}_j \right\rangle$，恒对称半正定 |
| 随机矩阵 | Stochastic Matrix | 元素非负，且每行（或每列）元素之和为 $1$ |
| 协方差矩阵 | Covariance Matrix | 描述随机向量各分量间协方差的对称半正定矩阵 |
| 正定矩阵 | Positive Definite Matrix | 对称且对任意非零 $\mathbf{x}$ 恒有 $\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} > 0$ |
:::

::: exercise {#ex-la-matmul-check title="可否消去矩阵因子？"}
沿用 @ref(eq-la-running-matrix) 的 $\mathbf A$。若 $\mathbf A\mathbf x=\mathbf A\mathbf y$，能否推出 $\mathbf x=\mathbf y$？请给出计算依据。
:::

::: solution {fold="closed"}
取 $\mathbf x=\left(3,0\right)^{\mathsf T}$、$\mathbf y=\left(1,1\right)^{\mathsf T}$。两个输入不同，但输出都是 $\left(3,6\right)^{\mathsf T}$。它们的差被 $\mathbf A$ 送到了零。
:::
