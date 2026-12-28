---
id: ch-la-objects
title: 向量与矩阵运算
---

# 向量与矩阵运算

在 @ref(eq-la-running-matrix) 中，每一列都记录了一个未知量对两条读数的影响。本章沿用列向量约定，先学会计算长度、方向与矩阵乘积，再讨论怎么把一个矩阵拆成几块来算。默认使用实数，复数情形会单独标明 [@strang-la; @axler-ladw]。

## 标量、向量与矩阵 {#sec-la-objects}

读一个公式时，先检查每个对象有几个分量、每个指标能取哪些值。两个对象即使存着同一组数，行列顺序不同，也可能无法做同一种运算。

::: definition {#def-la-scalar-vector title="标量与向量"}
标量（Scalar）是指取自给定数域（通常为 $\RR$ 或 $\CC$）的单个数值，例如质量、温度、长度或优化步长。本章先用一列数表示向量（vector）。下一章将从加法和数乘出发，给出 @ref(def-la-vec-space, text="线性空间的一般定义")。在有限维实坐标空间 $\RR^n$ 中，向量默认表示为由 $n$ 个有序实数排成的列向量：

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
| 方向向量 | Direction Vector | $\mathbf{d} \in \RR^n$，$\mathbf d\ne\mathbf 0$ |
:::

将若干同维列向量并排组织，便得到线性代数最核心的计算载体——矩阵。

::: definition {#def-la-matrix title="矩阵"}
按 $m$ 行 $n$ 列排布的二维数表称为 $m \times n$ 矩阵（Matrix）。实数域上的 $m \times n$ 矩阵记作

$$
\mathbf{A} = \begin{bmatrix}
      a_{11} & \cdots & a_{1n} \\
      \vdots & \ddots & \vdots \\
      a_{m1} & \cdots & a_{mn}
\end{bmatrix},
$$ {#eq-la-matrix}

这里 $\mathbf A\in\RR^{m\times n}$。$a_{ij}$ 表示第 $i$ 行第 $j$ 列的元素，也记作 $A_{ij}$ 或 $\left(\mathbf A\right)_{ij}$。
:::

::: example {#ex-la-reading-shape title="矩阵的输入维数"}
设两台仪器分别读出 $x+2y-z$ 和 $2x+4y$。第一行的三个系数决定第一条读数，第二行末尾的零表示 $z$ 不影响第二台仪器。

$$
\begin{bmatrix}1&2&-1\\2&4&0\end{bmatrix}
\begin{bmatrix}1\\1\\2\end{bmatrix}
=\begin{bmatrix}1\\6\end{bmatrix}.
$$ {numbered=false}

两个分量依次为 $1+2-2=1$ 和 $2+4=6$。系数矩阵有三列，所以接收三个数。它有两行，所以输出两个数。
:::

表示一个矩阵的元素要指定行和列。若把一批同样大小的矩阵叠在一起，还需指定第几张。关于多个指标的运算，见 @ref(ch-tensor-contractions, text="缩并与张量分解")。

## 向量运算、范数与距离 {#sec-la-vector-ops}

两个向量可以相加。若要比较长度，须选定范数。若还要谈夹角，可以选定内积。以下先用实坐标的点积说明这些几何量的联系。

### 线性运算与多种向量乘积

对同维向量 $\mathbf{a}, \mathbf{b}, \mathbf v \in \RR^n$ 与标量 $\lambda \in \RR$，向量加法与数乘按分量逐一定义：

$$
\mathbf{a} + \mathbf{b} = \begin{bmatrix} a_1 + b_1 \\ a_2 + b_2 \\ \vdots \\ a_n + b_n \end{bmatrix},
  \qquad
  \lambda \mathbf{v} = \begin{bmatrix} \lambda v_1 \\ \lambda v_2 \\ \vdots \\ \lambda v_n \end{bmatrix}.
$$ {numbered=false}

从点 $A$ 指向点 $B$ 的位移向量记作 $\overrightarrow{AB}=B-A$。同时平移两点不改变它。将两个向量首尾相接，从第一个起点指向第二个终点的向量就是它们的和。把这两个向量改画为同一起点的两条邻边，和向量就是平行四边形的对角线。数乘使长度变成原来的 $\left|\lambda\right|$ 倍。对非零向量，负倍数反向，零倍数得到零向量。

向量之间存在四种性质迥异的乘积，各自服务于不同的代数与几何目的。

::: definition {#def-la-dot title="欧氏点积"}
对 $\mathbf{a}, \mathbf{b} \in \RR^n$，其欧氏点积（Dot Product）定义为

$$
\mathbf{a} \cdot \mathbf{b} = \mathbf{a}^{\mathsf{T}} \mathbf{b} = \sum_{i=1}^n a_i b_i.
$$ {#eq-la-dot}
:::

记 $\left\lVert\mathbf a\right\rVert_2=\sqrt{\mathbf a\cdot\mathbf a}$。点积为零称为**正交**（orthogonal）。两个非零向量的夹角 $\theta\in\left[0,\pi\right]$ 由下式确定。

$$
\cos\theta=\frac{\mathbf a\cdot\mathbf b}
{\left\lVert\mathbf a\right\rVert_2\left\lVert\mathbf b\right\rVert_2}.
$$ {numbered=false}

由 @ref(thm-la-cauchy-schwarz)，右端属于 $\left[-1,1\right]$。在平面或三维空间中，展开 $\left\lVert\mathbf a-\mathbf b\right\rVert_2^2$，再与余弦定理比较，就得到同一公式。

欧氏点积将两个向量映射为一个标量，满足交换律 $\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$、分配律 $\mathbf{a} \cdot \left(\mathbf{b} + \mathbf{c}\right) = \mathbf{a} \cdot \mathbf{b} + \mathbf{a} \cdot \mathbf{c}$ 与数乘相容性 $\left(k\mathbf{a}\right) \cdot \mathbf{b} = \mathbf{a} \cdot \left(k\mathbf{b}\right) = k\left(\mathbf{a} \cdot \mathbf{b}\right)$。

::: example {#ex-la-dot-signal title="点积与正交方向"}
取 $\mathbf u=\left(1,2\right)^{\mathsf T}$、$\mathbf v=\left(-2,1\right)^{\mathsf T}$。它们的点积为 $-2+2=0$。把输入沿 $\mathbf v$ 移动一步，第一条读数的改变量正好是这个点积。第二条的系数是第一条的两倍，因此也不变。
:::

点积常用来判断以下三件事。

1. **夹角与方向**　把两个非零向量分别除以各自的长度，所得单位向量的点积就是夹角的余弦。它越接近 $1$，方向越接近。
2. **半空间判定**　固定非零法向量 $\mathbf a$。点积为正或为负分别表示 $\mathbf b$ 位于过原点的分界超平面的两侧。点积为零时，$\mathbf b$ 落在这个超平面上。
3. **投影长度**　与单位方向做点积得到带符号的投影长度，见 @ref(eq-la-vec-proj)。

在三维欧氏空间 $\RR^3$ 中选定右手标准正交基，定义**叉积**（cross product）为

$$
\mathbf{a} \times \mathbf{b} = \begin{bmatrix} a_2 b_3 - a_3 b_2 \\ a_3 b_1 - a_1 b_3 \\ a_1 b_2 - a_2 b_1 \end{bmatrix}.
$$ {#eq-la-cross}

将分量式分别与 $\mathbf a,\mathbf b$ 做点积，各项两两抵消，故叉积与二者都正交。交换两个输入使各分量变号，固定其中一个输入时，叉积对另一个输入满足加法和数乘的分配规律。把三个分量的平方相加，得到

$$
\begin{aligned}
\left\lVert\mathbf a\times\mathbf b\right\rVert_2^2
&=\sum_{i<j}\left(a_i b_j-a_j b_i\right)^2\\
&=\left\lVert\mathbf a\right\rVert_2^2\left\lVert\mathbf b\right\rVert_2^2
-\left(\mathbf a\cdot\mathbf b\right)^2.
\end{aligned}
$$ {numbered=false}

两个输入都非零时，开方得 $\left\lVert\mathbf a\right\rVert_2\left\lVert\mathbf b\right\rVert_2\sin\theta$，即平行四边形的面积。若有零向量或两个向量共线，叉积为零。

![交换两个向量，叉积沿同一条法线反向，单位法向量只记录方向](../assets/figures/la-cross-orientation.png) {#fig-la-cross-directions caption="固定右手定向，交换两条边会翻转法线。只有两向量不共线时，才能将叉积单位化。"}

::: example {#ex-la-cross-orientation title="改变坐标系定向时的符号"}
固定空间的右手定向，取右手标准正交基，则 $\mathbf e_1\times\mathbf e_2=\mathbf e_3$。若只把第三个基向量改为 $\mathbf f_3=-\mathbf e_3$，前两个输入没变，结果在新基下的第三分量却是 $-1$。因此保持同一个叉积运算时，在左手标准正交基下使用 @ref(eq-la-cross) 须给整个右端加负号。
:::

将左因子 $\mathbf{a} = \left(a_1, a_2, a_3\right)^{\mathsf{T}}$ 写作反对称矩阵（亦称对偶矩阵或帽矩阵）$\left[\mathbf{a}\right]_{\times}$，三维叉积即可等价表示为矩阵–向量乘法：

$$
\begin{aligned}
\mathbf a\times\mathbf b&=\left[\mathbf a\right]_\times\mathbf b,\\
\left[\mathbf a\right]_\times&=\begin{bmatrix}
  0 & -a_3 & a_2 \\
  a_3 & 0 & -a_1 \\
  -a_2 & a_1 & 0
\end{bmatrix}.
\end{aligned}
$$ {#eq-la-cross-matrix}

在平面几何中，叉积的符号可以用来判定位置。

1. **左右侧判定**　在右手坐标系的 $xy$ 平面内，从正 $z$ 轴向原点看。若 $a_1b_2-a_2b_1>0$，则从共同起点出发的 $\mathbf b$ 在 $\mathbf a$ 左侧，若小于零则在右侧。
2. **三角形内外判定**　在定向平面上沿非退化三角形的三条边依次行进。对每条边，如 $AB$，计算 $\overrightarrow{AB}\times\overrightarrow{AP}$ 的法向分量。三个分量严格同号时，$P$ 在内部。若同为非负或同为非正且有零，则在边界上。若正负都有，则在外部。这是因为闭三角形是三条边所在直线各自包含对顶点的闭半平面的交。

对 $\mathbf a\in\RR^m$ 和 $\mathbf b\in\RR^n$，**外积**（outer product）是把列向量与行向量相乘得到的矩阵

$$
\mathbf{a}\mathbf{b}^{\mathsf{T}} = \begin{bmatrix}
    a_1 b_1 & \cdots & a_1 b_n \\
    \vdots & \ddots & \vdots \\
    a_m b_1 & \cdots & a_m b_n
  \end{bmatrix}.
$$ {#eq-la-outer}

由于该矩阵的每一列都是 $\mathbf{a}$ 的标量倍数，只要 $\mathbf{a} \neq \mathbf{0}$ 且 $\mathbf{b} \neq \mathbf{0}$，外积矩阵的秩恒为 $1$。这正是后续谱分解与奇异值分解将复杂矩阵拆分为秩一分量之和的代数根源。

三维叉积、秩一外积和克罗内克积的输出形状不同。取同长的实列向量，外积满足 $\tr\left(\mathbf a\mathbf b^{\mathsf T}\right)=\mathbf b^{\mathsf T}\mathbf a$。复数情形中，映射 $x\mapsto a\left(b^{\mathrm H}x\right)$ 的矩阵是 $ab^{\mathrm H}$，迹为 $b^{\mathrm H}a$。按 @ref(sec-ma-products-equations) 的记号，两个列向量的克罗内克积 $a\otimes b$ 仍是列向量。使用张量积记号时要先说明如何把张量表示成矩阵。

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

为什么 @ref(tab-la-vector-norms) 中的 $p$ 范数都满足三角不等式？取 $1\le p<\infty$，记 $a=\left\lVert x\right\rVert_p$、$b=\left\lVert y\right\rVert_p$。若其一为零，结论显然。否则利用实函数 $t\mapsto\left|t\right|^p$ 的凸性，得

$$
\begin{aligned}
\left|\frac{x_i+y_i}{a+b}\right|^p
&\le \frac a{a+b}\left|\frac{x_i}{a}\right|^p
+\frac b{a+b}\left|\frac{y_i}{b}\right|^p.
\end{aligned}
$$ {numbered=false}

这里的凸性可由绝对值的三角不等式和 $t^p$ 在非负半轴上递增且凸得到。对 $i$ 求和，右边恰为 $1$，故 $\left\lVert x+y\right\rVert_p\le a+b$。当 $p=\infty$ 时，逐项用 $\left|x_i+y_i\right|\le\left\lVert x\right\rVert_\infty+\left\lVert y\right\rVert_\infty$ 再取最大值即可。

二维闭单位球由 $\left\lVert x\right\rVert_p\le1$ 定义。观察 @ref(fig-la-lp-balls) 的第一象限，令两个坐标都等于 $t$，边界条件就是 $2t^p=1$。交点的坐标从 $1/2$ 增大到趋近于 $1$，而正半轴上的截距始终为 $1$。

::: table {#tab-la-vector-norms caption="常用向量范数及其定义与几何含义"}
| **范数名称** | **数学公式** | **几何与统计含义** |
| --- | --- | --- |
| $L_1$ 范数 | $\displaystyle \left\lVert \mathbf{x} \right\rVert_1 = \sum_{i=1}^n \left\lvert x_i \right\rvert$ | 曼哈顿范数，促进稀疏性 |
| $L_2$ 范数 | $\displaystyle \left\lVert \mathbf{x} \right\rVert_2 = \sqrt{\sum_{i=1}^n x_i^2}$ | 欧几里得长度，旋转不变 |
| $L_p$ 范数 | $\displaystyle \left\lVert \mathbf{x} \right\rVert_p = \left(\sum_{i=1}^n \left\lvert x_i \right\rvert^p\right)^{1/p}$ | 广义 $p$-范数（$p \geq 1$） |
| $L_\infty$ 范数 | $\left\lVert \mathbf{x} \right\rVert_\infty = \max_{1 \leq i \leq n} \left\lvert x_i \right\rvert$ | 最大分量范数（切比雪夫范数） |
| $L_0$「范数」 | $\left\lVert \mathbf{x} \right\rVert_0 = \left\lvert \left\{i \mid x_i \neq 0\right\} \right\rvert$ | 非零分量个数（违背齐次性，非真范数） |
:::

![在同一尺度下比较四种范数的单位球，依次为菱形、圆、圆角方形和正方形](../assets/figures/la-balls.svg) {#fig-la-lp-balls caption="四幅图使用相同刻度。观察边界与坐标轴、对角线的交点，沿坐标轴的半径始终为 1，沿对角线的半径逐渐增大。"}

记号 $\left\lVert x\right\rVert_0$ 只数非零分量。它在每个分量都非零时局部恒定，有零分量时给该分量任意小的非零扰动，计数就会跳变。把非零向量乘以 $2$ 也不会使计数加倍，故它不满足范数的绝对齐次性。寻找满足线性方程组的最稀疏解时，常用 $1$ 范数作凸松弛，两者的最优解未必相同。

::: example {#ex-la-three-distances title="同一段位移的三种长度"}
从原点走到 $\left(3,4\right)$。若只能沿坐标轴走，最短路程为 $3+4=7$。若可以沿直线走，距离为 $\sqrt{3^2+4^2}=5$。若两个方向可同时以单位速度独立移动，最短用时为 $\max\left(3,4\right)=4$。这三个数分别对应 $1$、$2$ 和 $\infty$ 范数。
:::

非零向量 $\mathbf b$ 的单位向量为 $\hat{\mathbf b}=\mathbf b/\left\lVert\mathbf b\right\rVert_2$。零向量没有方向，不能单位化。要把 $\mathbf a$ 分解为沿 $\mathbf b$ 的分量 $t\mathbf b$ 和与它正交的余量，须有

$$
0=\mathbf b^{\mathsf T}\left(\mathbf a-t\mathbf b\right)
=\mathbf b^{\mathsf T}\mathbf a-t\mathbf b^{\mathsf T}\mathbf b.
$$ {numbered=false}

由于 $\mathbf b^{\mathsf T}\mathbf b>0$，解出 $t$ 就得到正交投影

$$
\proj_{\mathbf{b}} \mathbf{a} = \left(\mathbf{a} \cdot \hat{\mathbf{b}}\right)\hat{\mathbf{b}} = \frac{\mathbf{a}^{\mathsf{T}} \mathbf{b}}{\mathbf{b}^{\mathsf{T}} \mathbf{b}} \mathbf{b},
$$ {#eq-la-vec-proj}

投影向量的带符号长度为 $\mathbf a\cdot\hat{\mathbf b}$。例如 $\mathbf a=\left(-3,4\right)^{\mathsf T}$、$\mathbf b=\left(2,0\right)^{\mathsf T}$ 时，系数 $t=-3/2$，带符号长度为 $-3$，投影向量为 $\left(-3,0\right)^{\mathsf T}$。余量 $\left(0,4\right)^{\mathsf T}$ 确实与 $\mathbf b$ 正交。

范数诱导距离 $d\left(\mathbf a,\mathbf b\right)=\left\lVert\mathbf a-\mathbf b\right\rVert$。在 @ref(tab-la-distances) 中记 $\mathbf h=\mathbf a-\mathbf b$。马氏距离使用对称正定的协方差矩阵 $\boldsymbol\Sigma$ 来计入各方向的尺度和相关性。余弦相似度只比较方向，两个不同的同向非零向量也可以有相似度 $1$。

::: table {#tab-la-distances caption="常见距离度量与相似度公式"}
| **概念** | **公式** |
| --- | --- |
| 欧氏距离（Euclidean distance） | $\displaystyle\sqrt{\sum_i h_i^2}$ |
| 曼哈顿距离（Manhattan distance） | $\displaystyle\sum_i\left\lvert h_i\right\rvert$ |
| 闵可夫斯基距离（Minkowski distance） | $\displaystyle\left(\sum_i\left\lvert h_i\right\rvert^p\right)^{1/p}$，$p\ge1$ |
| 切比雪夫距离（Chebyshev distance） | $\max_i\left\lvert h_i\right\rvert$ |
| 余弦相似度（Cosine Similarity） | $\dfrac{\mathbf{a}^{\mathsf{T}} \mathbf{b}}{\left\lVert \mathbf{a} \right\rVert_2 \left\lVert \mathbf{b} \right\rVert_2}$（$\mathbf{a}, \mathbf{b} \neq \mathbf{0}$） |
| 马氏距离（Mahalanobis distance） | $\sqrt{\mathbf h^{\mathsf T}\boldsymbol\Sigma^{-1}\mathbf h}$ |
:::

## 矩阵运算与克罗内克积 {#sec-la-matrix-ops}

### 线性运算、矩阵乘法与转置共轭

同尺寸矩阵的加法与数乘同样按分量定义：$\left(\mathbf{A} + \mathbf{B}\right)_{ij} = A_{ij} + B_{ij}$，$\left(\lambda \mathbf{A}\right)_{ij} = \lambda A_{ij}$。矩阵乘法则体现了线性变换的复合结构：若 $\mathbf{A} \in \RR^{m \times n}$，$\mathbf{B} \in \RR^{n \times p}$，则乘积 $\mathbf{A}\mathbf{B} \in \RR^{m \times p}$ 的第 $\left(i, j\right)$ 元素为左矩阵第 $i$ 行与右矩阵第 $j$ 列的点积：

$$
\left(\mathbf{A}\mathbf{B}\right)_{ij} = \sum_{k=1}^n A_{ik} B_{kj}.
$$ {#eq-la-matmul}

在列向量约定下，$\mathbf A\mathbf B\mathbf x$ 表示先用 $\mathbf B$，再用 $\mathbf A$。固定 @ref(eq-la-matmul) 的列指标 $j$，就看出乘积的第 $j$ 列是 $\mathbf A$ 各列的线性组合，系数来自 $\mathbf B$ 的第 $j$ 列。固定行指标 $i$ 则得到 $\mathbf B$ 各行的线性组合 [@strang-la]。

还可以固定求和指标 $k$。记 $\mathbf a_k$ 为 $\mathbf A$ 的第 $k$ 列，$\mathbf b_k^{\mathsf T}$ 为 $\mathbf B$ 的第 $k$ 行，则

$$
\mathbf A\mathbf B=\sum_{k=1}^n\mathbf a_k\mathbf b_k^{\mathsf T}.
$$ {numbered=false}

每项的秩至多为 $1$。若取到零列或零行，相应的外积就是零矩阵。

::: example {#ex-la-order-matmul title="伸缩与旋转的复合次序"}
令 $\mathbf D$ 沿横轴放大两倍，$\mathbf R$ 将平面逆时针旋转直角。

$$
\mathbf D=\begin{bmatrix}2&0\\0&1\end{bmatrix},
\qquad
\mathbf R=\begin{bmatrix}0&-1\\1&0\end{bmatrix}.
$$ {numbered=false}

对 $\mathbf e_1$，先拉伸再旋转得到 $\left(0,2\right)^{\mathsf T}$。交换顺序，旋转后已经落在纵轴，横向拉伸不再改变它，结果是 $\left(0,1\right)^{\mathsf T}$。仅这一个输入就说明 $\mathbf R\mathbf D\ne\mathbf D\mathbf R$。
:::

将上述行视角与列视角具体用于线性方程组 $\mathbf{A}\mathbf{x} = \mathbf{b}$，便得到 Strang 强调的两幅互补几何图像：

- **行图像（row picture）**　系数非全零的方程定义一个超平面。零系数行的右端若为零，不加限制，若非零，整个方程组无解。解集是各方程解集的交。
- **列图像（Column Picture）**：将 $\mathbf{A}\mathbf{x} = x_1 \mathbf{a}_1 + \dots + x_n \mathbf{a}_n = \mathbf{b}$ 视作寻找列向量 $\mathbf{a}_1, \dots, \mathbf{a}_n$ 的线性组合系数以合成目标向量 $\mathbf{b}$。当维数升高时，高维超平面相交难以直观想象，而列图像直接导向列空间与可解性理论。

记 $I_m$ 为主对角线全为 $1$、其余元素全为 $0$ 的 $m$ 阶单位矩阵。若同阶方阵 $M,N$ 满足 $MN=NM=I_m$，就称它们互逆，记 $N=M^{-1}$。左乘可以组合行，右乘可以组合列。以下两种矩阵能实现初等行变换。

- **初等消元矩阵（Elementary Elimination Matrix）**：将单位矩阵第 $\left(i, j\right)$ 元（$i \neq j$）置为 $-\ell_{ij}$ 得到 $\mathbf{E}_{ij} = \mathbf{I}_m - \ell_{ij}\mathbf{e}_i \mathbf{e}_j^{\mathsf{T}}$。左乘 $\mathbf{E}_{ij}\mathbf{A}$ 等价于将 $\mathbf{A}$ 的第 $i$ 行减去第 $j$ 行的 $\ell_{ij}$ 倍；其逆矩阵只需反转符号，即

$$
\mathbf{E}_{ij}^{-1} = \mathbf{I}_m + \ell_{ij}\mathbf{e}_i \mathbf{e}_j^{\mathsf{T}}.
$$ {#eq-la-elim-matrix}

- **置换矩阵（Permutation Matrix）**：由单位矩阵重排行（或列）得到，每行每列恰含一个 $1$、其余为 $0$。$n$ 阶置换矩阵共有 $n!$ 个，构成乘法群（对称群 $S_n$ 的矩阵表示），且任一置换矩阵皆为正交矩阵，满足 $\mathbf{P}^{-1} = \mathbf{P}^{\mathsf{T}}$。

同一个乘积，可以按列算、按行算，也可以写成外积之和 [@hiranabe-art-la]。@ref(tab-la-mul-patterns) 中的 $D$ 是对角矩阵，对角元为 $d_i$。小写 $x_i,u_i,v_i$ 分别表示矩阵 $X,U,V$ 的第 $i$ 列。

::: table {#tab-la-mul-patterns caption="矩阵乘法的四种读法"}
| 乘积 | 计算方法 | 应用 |
| --- | --- | --- |
| $AB$ | 右乘组合列，$AD$ 将第 $j$ 列乘以 $d_j$ | 列秩分解、QR 分解 |
| $EA$ | 左乘组合行，$DA$ 将第 $i$ 行乘以 $d_i$ | 高斯消元 |
| $XDc$ | 先缩放坐标，再求和 $\displaystyle\sum_i d_i c_i x_i$ | 差分方程、微分方程 |
| $UDV^{\mathsf T}$ | 对各列的外积加权求和 $\displaystyle\sum_i d_i u_i v_i^{\mathsf T}$ | 谱分解、奇异值分解 |
:::

矩阵乘法的分配律和数乘相容性直接来自有限和。要证明结合律，设 $\mathbf C$ 有 $p$ 行，比较两边的第 $\left(i,j\right)$ 个元素。

$$
\begin{aligned}
\left(\left(\mathbf A\mathbf B\right)\mathbf C\right)_{ij}
&=\sum_{\ell=1}^p\sum_{k=1}^n A_{ik}B_{k\ell}C_{\ell j}\\
&=\sum_{k=1}^n A_{ik}\sum_{\ell=1}^p B_{k\ell}C_{\ell j}\\
&=\left(\mathbf A\left(\mathbf B\mathbf C\right)\right)_{ij}.
\end{aligned}
$$ {numbered=false}

@ref(ex-la-order-matmul) 表明因子一般不能交换。消去公共因子也有条件。若有左逆 $L\mathbf A=I_n$，则在 $\mathbf A\mathbf B=\mathbf A\mathbf C$ 两边左乘 $L$ 就得 $\mathbf B=\mathbf C$。若存在非零向量被 $\mathbf A$ 映到零，这个推论就会失效，见 @ref(ex-la-matmul-check)。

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
\begin{aligned}
&\mathbf A\otimes\mathbf B\\
&=\begin{bmatrix}
a_{11}\mathbf B & \cdots & a_{1n}\mathbf B\\
\vdots & \ddots & \vdots\\
a_{m1}\mathbf B & \cdots & a_{mn}\mathbf B
\end{bmatrix}.
\end{aligned}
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
\begin{aligned}
&\vecop\left(\mathbf A\mathbf X\mathbf B\right)\\
&=\left(\mathbf B^{\mathsf T}\otimes\mathbf A\right)\vecop\left(\mathbf X\right).
\end{aligned}
$$ {#eq-la-vec-kron}
:::

::: proof
将 $\mathbf{X}$ 按列分块为 $\mathbf{X} = \left[\mathbf{x}_1, \dots, \mathbf{x}_q\right]$，并将 $\mathbf{B}$ 的第 $j$ 列记作 $\mathbf{b}_j = \left(b_{1j}, \dots, b_{qj}\right)^{\mathsf{T}}$（$1 \leq j \leq n$）。由矩阵乘法的列组合视角，$\mathbf{A}\mathbf{X}\mathbf{B}$ 的第 $j$ 列为

$$
\begin{aligned}
\left(\mathbf A\mathbf X\mathbf B\right)_{:,j}
&=\mathbf A\left(\mathbf X\mathbf b_j\right)\\
&=\mathbf A\sum_{k=1}^q b_{kj}\mathbf x_k\\
&=\sum_{k=1}^q\left(b_{kj}\mathbf A\right)\mathbf x_k.
\end{aligned}
$$ {numbered=false}

另一方面，$\left(\mathbf{B}^{\mathsf{T}}\right)_{jk} = b_{kj}$，故按克罗内克积的定义 @ref(eq-la-kron)，$\mathbf{B}^{\mathsf{T}} \otimes \mathbf{A}$ 的第 $j$ 个块行恰好为 $\left[b_{1j} \mathbf{A}, \, b_{2j} \mathbf{A}, \, \dots, \, b_{qj} \mathbf{A}\right]$。将该块行右乘长列向量 $\vecop\left(\mathbf{X}\right) = \left(\mathbf{x}_1^{\mathsf{T}}, \dots, \mathbf{x}_q^{\mathsf{T}}\right)^{\mathsf{T}}$，所得第 $j$ 个长度为 $m$ 的子向量恰为 $\displaystyle \sum_{k=1}^q \left(b_{kj} \mathbf{A}\right)\mathbf{x}_k$。由于所有 $j = 1, \dots, n$ 均逐块一致， @ref(eq-la-vec-kron) 得证。
:::

类似地，将大型矩阵划分为若干尺寸兼容的子矩阵即得到分块矩阵（Block Matrix），例如

$$
\mathbf{M} = \begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{C} & \mathbf{D} \end{bmatrix}.
$$ {numbered=false}

分块乘法要求左因子的列分块与右因子的行分块匹配，且要保留因子的次序。转置要交换块的位置并转置每一块。求逆还须检查可逆性，不能逐块取逆。

::: example {#ex-la-block-inverse title="上三角分块矩阵的逆"}
设 $A,D$ 可逆。由 $Dy=v$ 先解出 $y=D^{-1}v$，再代入 $Ax+By=u$，得

$$
x=A^{-1}u-A^{-1}BD^{-1}v.
$$ {numbered=false}

故逆矩阵右上块是 $-A^{-1}BD^{-1}$，见 @ref(ex-la-16)。反过来，整体可逆也不能保证对角块可逆。例如交换两坐标的矩阵 $\begin{bmatrix}0&1\\1&0\end{bmatrix}$ 是自己的逆，两个对角元却都为零。
:::

更一般的分块消元见 @ref(def-la-schur-comp) 和 @ref(thm-la-cholesky)。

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
| 旋转矩阵 | Rotation Matrix | 实方阵满足 $\mathbf{R}^{\mathsf{T}} \mathbf{R} = \mathbf{I}$ 且 $\det\left(\mathbf{R}\right) = 1$ |
| 超平面反射矩阵 | Householder Reflection | $\mathbf H=\mathbf I-2\mathbf u\mathbf u^{\mathsf T}$，其中 $\mathbf u$ 为实单位法向量。法向分量反向，超平面内的向量不变 |
| 置换矩阵 | Permutation Matrix | 每行每列恰含一个 $1$、其余为 $0$，用于交换行或列 |
:::

::: table {#tab-la-special-matrices-2 caption="常见特殊矩阵分类（二）：代数约束、稀疏结构与统计矩阵"}
| **中文名称** | **英文名称** | **定义或核心性质** |
| --- | --- | --- |
| 奇异 / 非奇异矩阵 | Singular / Nonsingular | 方阵不可逆（$\det\left(\mathbf{A}\right) = 0$）或可逆（$\det\left(\mathbf{A}\right) \neq 0$） |
| 稀疏 / 稠密矩阵 | Sparse / Dense Matrix | 绝大多数元素为 $0$，或大部分元素非零 |
| 带状矩阵 | Banded Matrix | 非零元素集中在主对角线附近的窄带内 |
| 投影 / 幂等矩阵 | Projection / Idempotent | 满足 $\mathbf{P}^2 = \mathbf{P}$（再要求实对称或复埃尔米特即为正交投影） |
| 幂零矩阵 | Nilpotent Matrix | 存在正整数 $k \geq 1$ 使 $\mathbf{A}^k = \mathbf{0}$ |
| 对合矩阵 | Involutory Matrix | 满足 $\mathbf{A}^2 = \mathbf{I}$（即自身为其逆矩阵） |
| 托普利茨矩阵 | Toeplitz Matrix | 每条平行于主对角线的对角线元素相等（$A_{ij} = c_{i-j}$） |
| 汉克尔矩阵 | Hankel Matrix | 每条平行于反对角线的对角线元素相等（$A_{ij} = c_{i+j}$） |
| 范德蒙德矩阵 | Vandermonde Matrix | $V_{ij} = x_i^{j-1}$，用于多项式插值 |
| 格拉姆矩阵 | Gram Matrix | $G_{ij} = \left\langle \mathbf{v}_i, \mathbf{v}_j \right\rangle$，实情形对称半正定，复情形为半正定埃尔米特矩阵 |
| 随机矩阵 | Stochastic Matrix | 元素非负，且每行（或每列）元素之和为 $1$ |
| 协方差矩阵 | Covariance Matrix | 描述随机向量各分量间协方差的对称半正定矩阵 |
| 正定矩阵 | Positive Definite Matrix | 对称且对任意非零 $\mathbf{x}$ 恒有 $\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} > 0$ |
:::

::: exercise {#ex-la-matmul-check title="矩阵消去律的条件"}
沿用 @ref(eq-la-running-matrix) 的 $\mathbf A$。若 $\mathbf A\mathbf x=\mathbf A\mathbf y$，能否推出 $\mathbf x=\mathbf y$？请给出计算依据。
:::

::: solution {fold="closed"}
取 $\mathbf x=\left(3,0\right)^{\mathsf T}$、$\mathbf y=\left(1,1\right)^{\mathsf T}$。两个输入不同，但输出都是 $\left(3,6\right)^{\mathsf T}$。它们的差被 $\mathbf A$ 送到了零。
:::
