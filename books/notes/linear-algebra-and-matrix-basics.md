---
id: ch-notes-la-matrix
title: "线性代数与矩阵分析基础"
tags: ["线性代数", "矩阵分析", "图形学"]
---

# 线性代数与矩阵分析基础

> 本章为面向计算机图形学的线性代数与矩阵分析速查笔记。严格公理化推导与习题可参阅 @ref(math-algebra::part-la, text="代数学：线性代数") 与 @ref(math-algebra::part-ma, text="代数学：矩阵分析")；图形学几何变换实战参见 @ref(games101-transformation::sec-texel-post, text="GAMES101：变换")；常用矩阵恒等式速查参见 @ref(ch-notes-matrix-analysis, text="矩阵分析笔记")。

## 向量空间（Vector Space） {#sec-notes-la-vector-space}

详见 @ref(math-algebra::sec-la-vector-spaces, text="向量空间、基与维数")。一个**向量空间**（vector space）是集合 $V$ 连同其上的加法运算和标量乘法运算，满足以下公理（对所有 $\boldsymbol{u}, \boldsymbol{v}, \boldsymbol{w} \in V$ 及标量 $a, b \in \mathbb{F}$）：

- **交换律（commutativity）**：$\boldsymbol{u} + \boldsymbol{v} = \boldsymbol{v} + \boldsymbol{u}$。
- **结合律（associativity）**：$\left(\boldsymbol{u} + \boldsymbol{v}\right) + \boldsymbol{w} = \boldsymbol{u} + \left(\boldsymbol{v} + \boldsymbol{w}\right)$，且 $\left(ab\right)\boldsymbol{v} = a\left(b\boldsymbol{v}\right)$。
- **加法单位元（additive identity）**：存在零元素 $\boldsymbol{0} \in V$，使得 $\boldsymbol{v} + \boldsymbol{0} = \boldsymbol{v}$。
- **加法逆元（additive inverse）**：对任意 $\boldsymbol{v} \in V$，存在 $\boldsymbol{w} \in V$ 使得 $\boldsymbol{v} + \boldsymbol{w} = \boldsymbol{0}$。
- **标量乘法单位元（multiplicative identity）**：$1\boldsymbol{v} = \boldsymbol{v}$。
- **分配律（distributive properties）**：$a\left(\boldsymbol{u} + \boldsymbol{v}\right) = a\boldsymbol{u} + a\boldsymbol{v}$，且 $\left(a + b\right)\boldsymbol{v} = a\boldsymbol{v} + b\boldsymbol{v}$。

数域 $\mathbb{F}$ 一般取实数域 $\mathbb{R}$ 或复数域 $\mathbb{C}$。

$V$ 中的向量组 $\boldsymbol{v}_1, \boldsymbol{v}_2, \cdots, \boldsymbol{v}_m$ 的线性组合是形如

$$
a_1 \boldsymbol{v}_1 + a_2 \boldsymbol{v}_2 + \cdots + a_m \boldsymbol{v}_m
$$

的向量，其中 $a_1, a_2, \cdots, a_m \in \mathbb{F}$。

对于向量组 $\left\{\boldsymbol{u}_1, \boldsymbol{u}_2, \cdots, \boldsymbol{u}_n\right\}$，**线性相关**指的是在 $\mathbb{F}$ 中存在不全为 $0$ 的一组数 $a_1, a_2, \cdots, a_n$ 使得

$$
a_1 \boldsymbol{u}_1 + a_2 \boldsymbol{u}_2 + \cdots + a_n \boldsymbol{u}_n = \boldsymbol{0}
$$

若 $a_1 \neq 0$，则可移项改写为

$$
\boldsymbol{u}_1 = -\frac{a_2}{a_1}\boldsymbol{u}_2 - \frac{a_3}{a_1}\boldsymbol{u}_3 - \cdots - \frac{a_n}{a_1}\boldsymbol{u}_n
$$

说明 $\boldsymbol{u}_1$ 可以表示为 $\boldsymbol{u}_2, \boldsymbol{u}_3, \cdots, \boldsymbol{u}_n$ 的线性组合。

**线性无关**：$\mathbb{F}$ 中不存在不全为 $0$ 的这样一组数（即上述线性组合等于 $\boldsymbol{0}$ 当且仅当 $a_1 = a_2 = \cdots = a_n = 0$）。

### 向量空间的维数 {#sec-notes-la-dimension}

- 有限维向量空间的维数是该向量空间中任意一组基所含向量的个数。
- 有限维向量空间 $V$ 的维数记为 $\dim V$。

向量空间中任意一组基的长度实际上就是该空间中能找到的线性无关向量个数的最大值。

$\dim V$ 个线性无关的向量构成空间的一组基矢（basis vectors）：

- 空间中任意向量都可以唯一地表示为这组基矢的线性组合（可由反证法给出唯一性）。
- 线性组合的系数（coefficients）称为该矢量在这组基下的坐标（coordinates）。

### 图形学研究的维度 {#sec-notes-la-gfx-dims}

- **低维向量和向量空间（2D–4D）**：
  - 物理与几何空间：Mesh、曲线、点云的坐标及导数。
    - 欧几里得空间（$x, y, z$）
    - 闵可夫斯基空间（$x, y, z, \mathrm{i}ct$ 或 $(ct, x, y, z)$）
    - 颜色空间：RGB、CMYK（参见 @ref(games101-color-and-perception::sec-texel-post, text="颜色与感知")）
- **高维向量和向量空间**：
  - 灰度数字图像上所有像素值组成的向量：一张 $1920 \times 1080$ 的灰度图像维度高达约 $207$ 万。
  - 二维或三维图形的所有自由度组成的向量：
    - 《原神》中纳西妲网格模型的自由度约为 $45459$；
    - SIGGRAPH 水体模拟求解的向量维度一般在 $10^6 \sim 10^7$。

## 线性映射（Linear Mapping） {#sec-notes-la-linear-map}

参见 @ref(math-algebra::sec-la-linear-maps, text="线性映射、坐标变换与仿射变换")：

- 设 $f \colon V \to W$，$V, W$ 均为数域 $\mathbb{F}$ 上的向量空间，若满足：
  - 可加性：$f\left(\boldsymbol{u} + \boldsymbol{v}\right) = f\left(\boldsymbol{u}\right) + f\left(\boldsymbol{v}\right)$
  - 齐次性：$f\left(\alpha \boldsymbol{v}\right) = \alpha f\left(\boldsymbol{v}\right)$
- 推论：
  - $f\left(\boldsymbol{0}\right) = \boldsymbol{0}$
  - $f\left(a\boldsymbol{u} + b\boldsymbol{v}\right) = a f\left(\boldsymbol{u}\right) + b f\left(\boldsymbol{v}\right)$
- 低维空间的几何变换：
  - 缩放、旋转、错切是线性映射；
  - 平移不是线性映射（因为不保持原点 $\boldsymbol{0}$ 不变）；
  - 仿射变换（affine transformation）$=$ 线性变换（缩放、旋转、错切等）$+$ 平移。

## 矩阵（Matrix） {#sec-notes-la-matrix}

- **什么是矩阵**：
  - 形式上：二维数组阵列（2D array）。
  - 意义上：线性映射在给定基下的一种坐标表示。
- **矩阵运算的意义**（参见 @ref(math-algebra::sec-la-matrix-ops, text="矩阵运算与克罗内克积")）：
  - 矩阵与向量的乘法：给出向量在变换后空间中的坐标；
  - 矩阵的乘法：多次线性变换的复合。
- **方阵**：$n \times n$ 的矩阵，表示变换前后向量空间的维数相同。
- **单位矩阵**：一般记为 $\mathbf{E}$ 或 $\mathbf{I}$。

## 矩阵单目运算 {#sec-notes-la-unary}

常用恒等式速查参见 @ref(ch-notes-matrix-analysis, text="矩阵分析笔记")，完整理论参见 @ref(math-algebra::sec-la-rank-det, text="秩、四大基本子空间与行列式")。

- **转置（Transpose）** $\mathbf{A}^{\mathrm{T}}$：将 $\mathbf{A}$ 的所有元素行、列下标互换。
  - 意义：线性映射在其对偶空间上诱导的伴随（对偶）映射所对应的矩阵。
  - 性质：$\left(\mathbf{A}\mathbf{B}\right)^{\mathrm{T}} = \mathbf{B}^{\mathrm{T}}\mathbf{A}^{\mathrm{T}}$。
- **行列式（Determinant）** $\det\left(\mathbf{A}\right) = \left|\mathbf{A}\right|$：
  - 意义：线性变换对空间的定向体积缩放倍数（绝对值为体积比，正负号表示是否保持定向）。
  - 定义：在 $n$ 阶方阵中选 $n$ 个元素使每行每列各有一个元素被选出，求其乘积，再按列排列的奇偶性乘以 $\pm 1$ 后求和（Leibniz 公式）。
  - 计算方法：
    - $2$ 阶与 $3$ 阶方阵：对角线法则（Sarrus 法则）；
    - 高阶方阵：高斯消元化为上三角矩阵后取主对角线元素之积（注意行交换变号）。
  - 性质：转置不变，即 $\det\left(\mathbf{A}^{\mathrm{T}}\right) = \det\left(\mathbf{A}\right)$；交换两行（或两列）行列式变号。
- **迹（Trace）** $\tr\left(\mathbf{A}\right)$：方阵主对角线元素之和。
  - 意义：等于矩阵所有特征值（计入代数重数）之和。
  - 性质：
    - $\tr\left(\mathbf{A}\right) = \tr\left(\mathbf{A}^{\mathrm{T}}\right)$
    - $\tr\left(\mathbf{A}\mathbf{B}\right) = \tr\left(\mathbf{B}\mathbf{A}\right)$
    - $\tr\left(\mathbf{A} + \mathbf{B}\right) = \tr\left(\mathbf{A}\right) + \tr\left(\mathbf{B}\right)$
- **逆矩阵（Inverse）** $\mathbf{A}^{-1}$：满足 $\mathbf{A}\mathbf{A}^{-1} = \mathbf{A}^{-1}\mathbf{A} = \mathbf{I}$ 的方阵。
  - 求解：伴随矩阵法（$\mathbf{A}^{-1} = \frac{1}{\det\left(\mathbf{A}\right)}\mathbf{A}^*$）；高斯–约旦消元法。
  - 性质：
    - $\left(\mathbf{A}\mathbf{B}\right)^{-1} = \mathbf{B}^{-1}\mathbf{A}^{-1}$
    - $\det\left(\mathbf{A}^{-1}\right) = \left[\det\left(\mathbf{A}\right)\right]^{-1}$，即 $\det\left(\mathbf{A}^{-1}\right)\det\left(\mathbf{A}\right) = 1$
- **伴随矩阵（Adjugate）** $\mathbf{A}^{*}$（或 $\adj\left(\mathbf{A}\right)$）：由 $\mathbf{A}$ 的代数余子式矩阵**转置**得到，即 $\left(\mathbf{A}^{*}\right)_{ij} = A_{ji}$。
  - 代数余子式 $A_{ij} = \left(-1\right)^{i+j} M_{ij}$；
  - $M_{ij}$ 为余子式，即删除第 $i$ 行第 $j$ 列后的子方阵行列式；
  - 性质：$\mathbf{A}\mathbf{A}^{*} = \mathbf{A}^{*}\mathbf{A} = \det\left(\mathbf{A}\right)\mathbf{I}$。

## 特征值（Eigenvalues） {#sec-notes-la-eigenvalues}

详见 @ref(math-algebra::sec-la-eigenvalues, text="特征值、特征向量与谱定理")。对于 $n$ 阶方阵 $\mathbf{A}$，若存在非零向量 $\boldsymbol{u}$ 和标量 $\lambda$ 满足 $\mathbf{A}\boldsymbol{u} = \lambda \boldsymbol{u}$，则称 $\lambda$ 为 $\mathbf{A}$ 的特征值，$\boldsymbol{u}$ 为对应于 $\lambda$ 的特征向量。同一特征值对应的全部特征向量连同零向量构成一个特征子空间（若 $\mathbf{A}\boldsymbol{u} = \lambda\boldsymbol{u}$ 且 $\mathbf{A}\boldsymbol{v} = \lambda\boldsymbol{v}$，则 $\mathbf{A}\left(\boldsymbol{u} + \boldsymbol{v}\right) = \lambda\left(\boldsymbol{u} + \boldsymbol{v}\right)$）。

求解特征值即求解齐次线性方程组 $\left(\lambda \mathbf{I} - \mathbf{A}\right)\boldsymbol{u} = \boldsymbol{0}$ 的非零解，等价于特征方程：

$$
\det\left(\lambda \mathbf{I} - \mathbf{A}\right) = 0
$$

这是一个关于 $\lambda$ 的一元 $n$ 次多项式方程。

特征值的几何意义：对于特定的特征方向，该线性变换的作用效果等价于纯标量缩放。

### 矩阵多项式的特征值

对于矩阵多项式

$$
f\left(\mathbf{A}\right) = c_k \mathbf{A}^{k} + c_{k-1} \mathbf{A}^{k-1} + \cdots + c_1 \mathbf{A} + c_0 \mathbf{I}
$$

若 $\lambda$ 是 $\mathbf{A}$ 的特征值，则 $f\left(\lambda\right)$ 为 $f\left(\mathbf{A}\right)$ 的特征值。

设 $\mathbf{A}$ 的全部特征值为 $\left\{\lambda_1, \lambda_2, \cdots, \lambda_n\right\}$，则 $f\left(\mathbf{A}\right)$ 的全部特征值由 $\left\{f\left(\lambda_1\right), f\left(\lambda_2\right), \cdots, f\left(\lambda_n\right)\right\}$ 给出。

重要概念：

- **谱半径（spectral radius）**：特征值模长的最大值 $\rho\left(\mathbf{A}\right) = \max_i \left|\lambda_i\right|$；
- **条件数（condition number）**：在 $2$-范数下为最大与最小奇异值之比 $\kappa_2\left(\mathbf{A}\right) = \frac{\sigma_{\max}\left(\mathbf{A}\right)}{\sigma_{\min}\left(\mathbf{A}\right)}$（当 $\mathbf{A}$ 为实对称或正规矩阵时，退化为 $\frac{\left|\lambda_{\max}\right|}{\left|\lambda_{\min}\right|}$，详见 @ref(math-algebra::sec-la-norms-cond, text="矩阵范数与条件数")）。

## 赋范向量空间（Normed Vector Space） {#sec-notes-la-normed}

### 度量空间

一般的向量空间中元素无法直接比较「远近」。对于集合 $V$，若存在度量函数 $d \colon V \times V \to \mathbb{R}$，对任意 $x, y, z \in V$ 满足：

- 非负性：$d\left(x, y\right) \geqslant 0$
- 正定性（不可区分者的同一性）：$d\left(x, y\right) = 0 \Leftrightarrow x = y$
- 对称性：$d\left(x, y\right) = d\left(y, x\right)$
- 三角不等式：$d\left(x, z\right) \leqslant d\left(x, y\right) + d\left(y, z\right)$

则称定义了度量函数的集合 $\left(V, d\right)$ 为**度量空间（metric space）**，度量函数 $d$ 又称为「距离」。

### 赋范向量空间

在向量空间 $V$ 上赋予一个**范数** $\left\|\cdot\right\| \colon V \to \mathbb{R}$，即称为**赋范向量空间**。范数自然诱导出平移不变且齐次的度量 $d\left(\boldsymbol{u}, \boldsymbol{v}\right) = \left\|\boldsymbol{u} - \boldsymbol{v}\right\|$（但并非向量空间上的任意度量都可由范数诱导）。范数对任意 $\boldsymbol{u}, \boldsymbol{v} \in V$ 与 $a \in \mathbb{F}$ 满足：

- 非负性：$\left\|\boldsymbol{u}\right\| \geqslant 0$
- 正定性：$\left\|\boldsymbol{u}\right\| = 0 \Leftrightarrow \boldsymbol{u} = \boldsymbol{0}$
- 绝对齐次性：$\left\|a\boldsymbol{u}\right\| = \left|a\right|\left\|\boldsymbol{u}\right\|$
- 次可加性（三角不等式）：$\left\|\boldsymbol{u} + \boldsymbol{v}\right\| \leqslant \left\|\boldsymbol{u}\right\| + \left\|\boldsymbol{v}\right\|$

## 内积空间（Inner Product Space） {#sec-notes-la-inner-product}

详见 @ref(math-algebra::sec-la-inner-product, text="内积空间、正交与投影")。内积是定义在向量空间 $V$ 上的映射 $\left\langle \cdot, \cdot \right\rangle \colon V \times V \to \mathbb{F}$（$\mathbb{F} = \mathbb{R}$ 或 $\mathbb{C}$），满足（按第二分量共轭线性约定，或第一分量共轭线性）：

- 共轭对称性：$\left\langle \boldsymbol{u}, \boldsymbol{v} \right\rangle = \overline{\left\langle \boldsymbol{v}, \boldsymbol{u} \right\rangle}$
- 线性性：$\left\langle \boldsymbol{u}, \boldsymbol{v} + \boldsymbol{w} \right\rangle = \left\langle \boldsymbol{u}, \boldsymbol{v} \right\rangle + \left\langle \boldsymbol{u}, \boldsymbol{w} \right\rangle$，$\left\langle \boldsymbol{u}, a\boldsymbol{v} \right\rangle = \overline{a}\left\langle \boldsymbol{u}, \boldsymbol{v} \right\rangle$（实数域下退化为双线性）
- 正定性：$\left\langle \boldsymbol{u}, \boldsymbol{u} \right\rangle \geqslant 0$，且等号成立当且仅当 $\boldsymbol{u} = \boldsymbol{0}$

赋范向量空间与内积空间的关系：

- 内积自然诱导出范数 $\left\|\boldsymbol{u}\right\| = \sqrt{\left\langle \boldsymbol{u}, \boldsymbol{u} \right\rangle}$ 与度量 $d\left(\boldsymbol{u}, \boldsymbol{v}\right) = \sqrt{\left\langle \boldsymbol{u} - \boldsymbol{v}, \boldsymbol{u} - \boldsymbol{v} \right\rangle}$；
- 范数只给出了向量的长度；
- 内积进一步给出了向量之间的夹角与正交性。

![线性空间、度量空间、赋范线性空间和内积空间的关系](assets/la-img-001.png){#fig-notes-la-spaces}

## 内积与正交 {#sec-notes-la-orthogonal}

### 正交基底与单位正交基底

在实内积空间中，非零向量 $\boldsymbol{u}, \boldsymbol{v}$ 的夹角满足

$$
\theta_{\boldsymbol{u}\boldsymbol{v}} = \arccos \frac{\left\langle \boldsymbol{u}, \boldsymbol{v} \right\rangle}{\sqrt{\left\langle \boldsymbol{u}, \boldsymbol{u} \right\rangle\left\langle \boldsymbol{v}, \boldsymbol{v} \right\rangle}}
$$

当 $\cos\theta_{\boldsymbol{u}\boldsymbol{v}} = 0$（即 $\left\langle \boldsymbol{u}, \boldsymbol{v} \right\rangle = 0$）时，称这两个向量正交。

- 一组两两之间相互正交的非零基底称为**正交基底**。
- 模长均为 $1$ 的基底称为**单位基底**。
- 通过施密特（Gram–Schmidt）正交化与规范化，可以将任意一组线性无关基底化为**单位正交基底**（标准正交基）。

在三维单位正交基底 $\left\{\boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3\right\}$ 下，设 $\boldsymbol{u} = u_1 \boldsymbol{e}_1 + u_2 \boldsymbol{e}_2 + u_3 \boldsymbol{e}_3$、$\boldsymbol{v} = v_1 \boldsymbol{e}_1 + v_2 \boldsymbol{e}_2 + v_3 \boldsymbol{e}_3$，则

$$
\begin{aligned}
\left\langle \boldsymbol{u}, \boldsymbol{v} \right\rangle &= \left\langle u_1 \boldsymbol{e}_1 + u_2 \boldsymbol{e}_2 + u_3 \boldsymbol{e}_3, v_1 \boldsymbol{e}_1 + v_2 \boldsymbol{e}_2 + v_3 \boldsymbol{e}_3 \right\rangle \\
  &= u_1 v_1 + u_2 v_2 + u_3 v_3
\end{aligned}
$$

- **正交变换**：保持任意两个向量内积不变的实线性变换（将标准正交基映为标准正交基）。
- **正交矩阵**：正交变换对应的矩阵 $\mathbf{R}$，满足 $\mathbf{R}^{\mathrm{T}} = \mathbf{R}^{-1}$，几何上对应旋转（$\det \mathbf{R} = +1$）或包含镜像反射的变换（$\det \mathbf{R} = -1$）。
- **笛卡尔坐标系（Cartesian coordinates）**：$\mathbb{R}^n$ 中的一组标准正交基加上原点构成的坐标系，此时 $\left\langle \boldsymbol{u}, \boldsymbol{v} \right\rangle = \boldsymbol{u}^{\mathrm{T}}\boldsymbol{v} = \boldsymbol{v}^{\mathrm{T}}\boldsymbol{u}$。

## 幺正空间与幺正变换 {#sec-notes-la-unitary}

**幺正（unitary）空间**（数学上又译为**酉空间**）：定义了内积的复数域 $\mathbb{C}$ 上的线性空间，标准内积通过埃尔米特（Hermite）型给出：

$$
\left\langle \boldsymbol{u}, \boldsymbol{v} \right\rangle = \sum_{i=1}^{n} u_i \overline{v_i} = \boldsymbol{v}^{\mathrm{H}}\boldsymbol{u}
$$

**幺正变换**（又译为**酉变换**）：

- 将幺正空间中的标准正交基（规范正交基）映射为标准正交基的保内积线性变换，其矩阵满足 $\mathbf{U}^{\mathrm{H}}\mathbf{U} = \mathbf{I}$。
- 正交变换可视为幺正变换在实数域 $\mathbb{R}$ 上的特例。
- 幺正空间与幺正变换的应用：
  - 量子力学：波函数定义在复希尔伯特空间中，时间演化算子为幺正算子；
  - 幺正性：算子（operator）保内积与概率守恒；
  - 线性算子：无限维空间（例如函数空间）上的线性变换同样存在特征值、内积等概念。

## 低维变换矩阵 {#sec-notes-la-transforms}

更完整的三维变换与旋转讨论见 @ref(games101-transformation::sec-texel-post, text="GAMES101：变换") 与 @ref(quaternions-and-3d-rotation::sec-texel-post, text="四元数与 3D 旋转")。

- 2D 线性变换：
  - 一般线性变换：$\begin{bmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{bmatrix} \begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} a_{11}x + a_{12}y \\ a_{21}x + a_{22}y \end{bmatrix}$
  - 缩放：$\operatorname{scale}\left(s_x, s_y\right) = \begin{bmatrix} s_x & 0 \\ 0 & s_y \end{bmatrix}$
  - 错切：$\operatorname{shear}_x\left(s\right) = \begin{bmatrix} 1 & s \\ 0 & 1 \end{bmatrix},\quad \operatorname{shear}_y\left(s\right) = \begin{bmatrix} 1 & 0 \\ s & 1 \end{bmatrix}$
  - 旋转：$\operatorname{rotate}\left(\phi\right) = \begin{bmatrix} \cos\phi & -\sin\phi \\ \sin\phi & \cos\phi \end{bmatrix}$

绕任意轴的 3D 旋转：

$$
\mathbf{R}^{\mathrm{T}}\begin{bmatrix}
\cos\phi & -\sin\phi & 0 \\
\sin\phi & \cos\phi & 0 \\
0 & 0 & 1
\end{bmatrix}\mathbf{R}
$$

其中 $\mathbf{R}$ 为将旋转轴旋转对齐至 $z$ 轴的正交矩阵。

## 齐次坐标（Homogeneous Coordinates） {#sec-notes-la-homogeneous}

实质：用 $n + 1$ 个数表示 $n$ 维坐标。

2D 齐次坐标到欧氏坐标（$w \neq 0$）：

$$
\left(x, y, w\right) \to \left(\frac{x}{w}, \frac{y}{w}\right)
$$

3D 齐次坐标到欧氏坐标（$w \neq 0$）：

$$
\left(x, y, z, w\right) \to \left(\frac{x}{w}, \frac{y}{w}, \frac{z}{w}\right)
$$

齐次坐标的非零等比例缩放不影响其表示的 $n$ 维坐标。

2D 仿射变换矩阵：

$$
\begin{bmatrix}
a_{11} & a_{12} & t_x \\
a_{21} & a_{22} & t_y \\
0 & 0 & 1
\end{bmatrix}\begin{bmatrix} x \\ y \\ 1 \end{bmatrix}
= \begin{bmatrix} a_{11}x + a_{12}y + t_x \\ a_{21}x + a_{22}y + t_y \\ 1 \end{bmatrix}
$$

平移变换一般在线性变换之后执行，主流 DCC 软件（Houdini、Blender 等）默认顺序为：**缩放 → 旋转 → 平移**（列向量右乘形式为 $\mathbf{T}\mathbf{R}\mathbf{S}\boldsymbol{v}$）。

![齐次坐标等比例缩放](assets/la-img-002.png){#fig-notes-la-homogeneous}

## 矩阵的变换 {#sec-notes-la-matrix-transforms}

矩阵是线性变换在特定基下的表示，因此矩阵的变换本质上是线性变换或二次型在不同基底下的转换。

### 相似变换

存在可逆矩阵 $\mathbf{P}$ 使得 $\mathbf{P}^{-1}\mathbf{A}\mathbf{P} = \mathbf{B}$，称矩阵 $\mathbf{A}, \mathbf{B}$ 相似，记作 $\mathbf{A} \sim \mathbf{B}$。

意义：$\mathbf{A}$ 与 $\mathbf{B}$ 可看作同一个线性变换在不同基底下的矩阵表示。

相似对角化：当存在 $n$ 个线性无关的特征向量时，可以将矩阵相似对角化；这说明在特征向量构成的基底下，该线性变换等价于沿各坐标轴的纯缩放变换。

### 合同变换

存在可逆矩阵 $\mathbf{C}$ 使得 $\mathbf{C}^{\mathrm{T}}\mathbf{A}\mathbf{C} = \mathbf{B}$，称矩阵 $\mathbf{A}, \mathbf{B}$ 合同，记作 $\mathbf{A} \simeq \mathbf{B}$。

意义：$\mathbf{A}$ 与 $\mathbf{B}$ 可看作同一个二次型在不同基底下的矩阵表示。

## 二次型 {#sec-notes-la-quadratic}

详见 @ref(math-algebra::sec-la-quadratic, text="二次型、正定性与瑞利商")。

**二次型（Quadratic Form）**是 $n$ 个变量的二次齐次多项式。在齐次坐标下，一般平面圆锥曲线 $Ax^2 + 2Bxy + Cy^2 + 2Dx + 2Ey + F = 0$ 可表示为

$$
\begin{bmatrix} x & y & 1 \end{bmatrix}\begin{bmatrix}
A & B & D \\
B & C & E \\
D & E & F
\end{bmatrix}\begin{bmatrix} x \\ y \\ 1 \end{bmatrix} = 0
$$

一般二次型写作 $Q\left(\boldsymbol{x}\right) = \boldsymbol{x}^{\mathrm{T}}\mathbf{A}\boldsymbol{x}$（令其为 $0$ 即得对应的二次超曲面方程）。经可逆坐标变换 $\boldsymbol{y} = \mathbf{C}\boldsymbol{x}$ 后：

$$
\boldsymbol{x}^{\mathrm{T}}\left(\mathbf{C}^{\mathrm{T}}\mathbf{A}\mathbf{C}\right)\boldsymbol{x} = \left(\mathbf{C}\boldsymbol{x}\right)^{\mathrm{T}}\mathbf{A}\left(\mathbf{C}\boldsymbol{x}\right)
$$

应用：通过正交合同变换可将任意朝向的椭圆方程化为标准形式 $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$：

$$
\begin{bmatrix} x & y & 1 \end{bmatrix}\begin{bmatrix}
\frac{1}{a^2} & 0 & 0 \\
0 & \frac{1}{b^2} & 0 \\
0 & 0 & -1
\end{bmatrix}\begin{bmatrix} x \\ y \\ 1 \end{bmatrix} = 0
$$

## 正定矩阵与对称矩阵 {#sec-notes-la-psd-sym}

### 正定矩阵（Positive-definite Matrix）

定义：对称矩阵（或埃尔米特矩阵）$\mathbf{A}$ 满足对任意非零向量 $\boldsymbol{x} \neq \boldsymbol{0}$ 均有 $\boldsymbol{x}^{\mathrm{T}}\mathbf{A}\boldsymbol{x} > 0$（复情形为 $\boldsymbol{x}^{\mathrm{H}}\mathbf{A}\boldsymbol{x} > 0$），则称 $\mathbf{A}$ 为正定矩阵。

意义：构建恒取正值的二次型。例如二元二阶可微函数 $f\left(x, y\right)$ 的二阶微分由海森（Hessian）矩阵给出：

$$
\mathrm{d}^2 f = \begin{bmatrix} \mathrm{d}x & \mathrm{d}y \end{bmatrix}\begin{bmatrix}
\frac{\partial^2 f}{\partial x^2} & \frac{\partial^2 f}{\partial x\,\partial y} \\
\frac{\partial^2 f}{\partial x\,\partial y} & \frac{\partial^2 f}{\partial y^2}
\end{bmatrix}\begin{bmatrix} \mathrm{d}x \\ \mathrm{d}y \end{bmatrix}
$$

给出沿任意方向的二阶变化率（曲率）。

性质：正定矩阵的所有特征值均为正实数（若不限定对称性，特征值全正不能推出 $\boldsymbol{x}^{\mathrm{T}}\mathbf{A}\boldsymbol{x} > 0$）。

半正定矩阵：满足对任意 $\boldsymbol{x}$ 均有 $\boldsymbol{x}^{\mathrm{T}}\mathbf{A}\boldsymbol{x} \geqslant 0$ 的对称矩阵。

### 对称矩阵

实对称矩阵定义：$\mathbb{R}$ 上满足 $\mathbf{A}^{\mathrm{T}} = \mathbf{A}$ 的方阵。

性质：

- 一定可以被正交矩阵相似对角化（谱定理）；
- 只要特征值全为正数，就等价于正定矩阵。

复数域 $\mathbb{C}$ 上的埃尔米特（Hermitian）矩阵满足 $\mathbf{A}^{\mathrm{H}} = \mathbf{A}$（另见 @ref(ch-notes-matrix-analysis, text="矩阵分析笔记")）。

## 矩阵分解（Decomposition） {#sec-notes-la-decompositions}

完整算法与证明参见 @ref(math-algebra::sec-la-lu-qr-chol, text="三角分解与正交三角分解") 与 @ref(math-algebra::sec-la-svd, text="奇异值分解与低秩近似")。

### PLU 分解

$\mathbf{A} = \mathbf{P}\mathbf{L}\mathbf{U}$

- 要求：方阵（可推广至一般矩阵）；
- $\mathbf{P}$ 为置换矩阵（permutation matrix），$\mathbf{L}$ 为单位下三角矩阵，$\mathbf{U}$ 为上三角矩阵；
- 当 $\mathbf{P} = \mathbf{I}$ 时退化为 $\mathbf{L}\mathbf{U}$ 分解；
- 应用：带部分主元的高斯消元法求解线性方程组。

![矩阵的 PLU 分解](assets/la-img-003.png){#fig-notes-la-plu}

### 乔里斯基（Cholesky）分解

$\mathbf{A} = \mathbf{L}\mathbf{L}^{\mathrm{H}}$（实情形为 $\mathbf{A} = \mathbf{L}\mathbf{L}^{\mathrm{T}}$）

- 要求：对称正定（或埃尔米特正定）方阵；
- $\mathbf{L}$ 为对角元为正的下三角矩阵；
- 应用：高效求解（稀疏）对称正定线性方程组。

![矩阵的 Cholesky 分解](assets/la-img-004.png){#fig-notes-la-cholesky}

### QR 分解

$\mathbf{A} = \mathbf{Q}\mathbf{R}$

- 要求：$\mathbf{A} \in \mathbb{C}^{m \times n}$（常见 $m \geqslant n$ 且列满秩）；
- $\mathbf{Q} \in \mathbb{C}^{m \times m}$ 为幺正矩阵（实情形为正交矩阵），$\mathbf{R} \in \mathbb{C}^{m \times n}$ 为上三角矩阵；
- 当 $m > n$ 时，$\mathbf{R}$ 的下半部分为零矩阵；
- 求解：Gram–Schmidt 正交化、Givens 旋转或 Householder（豪斯霍尔德）反射变换；
- 应用：最小二乘求解、特征值 QR 迭代、分解形变梯度。

![矩阵的 QR 分解](assets/la-img-005.png){#fig-notes-la-qr}

### 奇异值分解（SVD）

$\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathrm{H}}$

- 要求：任意矩阵 $\mathbf{A} \in \mathbb{C}^{m \times n}$；
- $\mathbf{U} \in \mathbb{C}^{m \times m}$ 与 $\mathbf{V} \in \mathbb{C}^{n \times n}$ 均为幺正矩阵，$\boldsymbol{\Sigma} \in \mathbb{R}^{m \times n}$ 为广义对角矩阵；
- 主对角元称为奇异值 $\sigma_i$，均为非负实数；
- 若 $m = n$，则有 $\left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right)^{1/2} = \mathbf{V}\boldsymbol{\Sigma}\mathbf{V}^{\mathrm{H}}$；
- 当 $\mathbf{A}$ 是实对称半正定矩阵时，特征值与奇异值重合。

![矩阵的奇异值分解](assets/la-img-006.png){#fig-notes-la-svd}

## 向量与矩阵的范数 {#sec-notes-la-norms}

详见 @ref(math-algebra::sec-la-vector-ops, text="向量运算、范数与距离") 与 @ref(math-algebra::sec-la-norms-cond, text="矩阵范数与条件数")。

### 向量范数

设 $\boldsymbol{x} \in \mathbb{R}^{n}$：

- $L_0$「范数」：$\displaystyle \left\|\boldsymbol{x}\right\|_0 = \sum_{i=1}^n \mathbf{1}\left(x_i \neq 0\right)$（非零元素个数）
- $L_1$ 范数：$\displaystyle \left\|\boldsymbol{x}\right\|_1 = \sum_{i=1}^n \left|x_i\right| = \left|x_1\right| + \left|x_2\right| + \cdots + \left|x_n\right|$
- $L_2$ 范数：$\displaystyle \left\|\boldsymbol{x}\right\|_2 = \sqrt{\sum_{i=1}^n x_i^2} = \left(x_1^2 + x_2^2 + \cdots + x_n^2\right)^{1/2}$（欧几里得范数）
- $L_p$ 范数：$\left\|\boldsymbol{x}\right\|_p = \left(\left|x_1\right|^p + \left|x_2\right|^p + \cdots + \left|x_n\right|^p\right)^{1/p} \quad \left(p \geqslant 1\right)$
- $L_{\infty}$ 范数：$\left\|\boldsymbol{x}\right\|_{\infty} = \max\left\{\left|x_1\right|, \left|x_2\right|, \cdots, \left|x_n\right|\right\}$

$L_0$「范数」不满足绝对齐次性，严格而言不是数学意义上的范数，且非凸不可导，直接作为优化目标时求解为 NP-hard 问题（通常以 $L_1$ 范数做凸松弛）。

### 矩阵范数

设 $\mathbf{A} \in \mathbb{R}^{m \times n}$：

#### 诱导范数（Induced / Operator Norm）

$$
\begin{aligned}
\left\|\mathbf{A}\right\| &= \max\left\{\left\|\mathbf{A}\boldsymbol{x}\right\| : \boldsymbol{x} \in \mathbb{R}^n,\;\left\|\boldsymbol{x}\right\| = 1\right\} \\
  &= \max\left\{\frac{\left\|\mathbf{A}\boldsymbol{x}\right\|}{\left\|\boldsymbol{x}\right\|} : \boldsymbol{x} \in \mathbb{R}^n,\;\left\|\boldsymbol{x}\right\| \neq 0\right\}
\end{aligned}
$$

由向量的 $L_p$ 范数可诱导矩阵的算子 $L_p$ 范数：

$$
\left\|\mathbf{A}\right\|_p = \max\left\{\frac{\left\|\mathbf{A}\boldsymbol{x}\right\|_p}{\left\|\boldsymbol{x}\right\|_p} : \boldsymbol{x} \in \mathbb{R}^n,\;\left\|\boldsymbol{x}\right\|_p \neq 0\right\}
$$

几何意义：$\mathbf{A}$ 作为线性变换对向量模长的最大放大倍数。

诱导范数的相容性：$\left\|\mathbf{A}\boldsymbol{x}\right\| \leqslant \left\|\mathbf{A}\right\|\left\|\boldsymbol{x}\right\|$，因为对任意 $\boldsymbol{x} \neq \boldsymbol{0}$：

$$
\frac{\left\|\mathbf{A}\boldsymbol{x}\right\|}{\left\|\boldsymbol{x}\right\|} \leqslant \max\left\{\frac{\left\|\mathbf{A}\boldsymbol{u}\right\|}{\left\|\boldsymbol{u}\right\|} : \boldsymbol{u} \in \mathbb{R}^n,\;\left\|\boldsymbol{u}\right\| \neq 0\right\} = \left\|\mathbf{A}\right\|
$$

常用诱导范数：

- 列和范数：$\displaystyle \left\|\mathbf{A}\right\|_1 = \max_{1 \leqslant j \leqslant n} \sum_{i=1}^m \left|a_{ij}\right|$
- 谱范数：$\left\|\mathbf{A}\right\|_2 = \sigma_{\max}\left(\mathbf{A}\right)$（最大奇异值）
- 行和范数：$\displaystyle \left\|\mathbf{A}\right\|_{\infty} = \max_{1 \leqslant i \leqslant m} \sum_{j=1}^n \left|a_{ij}\right|$

#### 元素形式范数（Entrywise Norm）

将矩阵按元素拉直为向量并取向量 $L_p$ 范数（注意：元素形式 $L_p$ 范数在 $p > 2$ 时一般不满足矩阵乘积次乘性 / 相容性 $\left\|\mathbf{A}\mathbf{B}\right\| \leqslant \left\|\mathbf{A}\right\|\left\|\mathbf{B}\right\|$）：

- 元素 $L_1$ 范数：$\displaystyle \left\|\mathbf{A}\right\|_{1,1} = \sum_{i=1}^m \sum_{j=1}^n \left|a_{ij}\right|$
- Frobenius 范数（Schur 范数 / 元素 $L_2$ 范数）：$\displaystyle \left\|\mathbf{A}\right\|_{\mathrm{F}} = \left(\sum_{i=1}^m \sum_{j=1}^n a_{ij}^2\right)^{1/2} = \sqrt{\tr\left(\mathbf{A}^{\mathrm{T}}\mathbf{A}\right)}$
- 最大元素范数：$\left\|\mathbf{A}\right\|_{\max} = \max_{1 \leqslant i \leqslant m} \max_{1 \leqslant j \leqslant n} \left|a_{ij}\right|$

#### 沙滕（Schatten）范数

一类酉不变（不随左右幺正变换而改变）的矩阵范数：

- 一般定义：$\displaystyle \left\|\mathbf{A}\right\|_{S_p} = \left(\sum_{i=1}^{\min\left\{m, n\right\}} \sigma_i^p\right)^{1/p}$（$\sigma_i$ 为 $\mathbf{A}$ 的奇异值）
- $\displaystyle \left\|\mathbf{A}\right\|_{S_1} = \sum_i \sigma_i$：核范数（nuclear norm）
- $\left\|\mathbf{A}\right\|_{S_2} = \left\|\mathbf{A}\right\|_{\mathrm{F}}$：Frobenius 范数
- $\left\|\mathbf{A}\right\|_{S_\infty} = \sigma_{\max}\left(\mathbf{A}\right)$：谱范数

## 矩阵求导 {#sec-notes-la-derivatives}

完整矩阵微积分体系参见 @ref(math-algebra::sec-la-mat-calc, text="向量与矩阵微积分") 与 @ref(math-algebra::sec-ma-matrix-calculus, text="矩阵微分与 Fréchet 导数")。

矩阵求导在图形学中的应用：

- 伴随方法（adjoint method）与可微渲染中求物理量相对初始参数的导数（深度学习中的反向传播）；
- 软体仿真中由弹性势能函数对形变梯度求导得到第一 Piola–Kirchhoff 应力张量。

### 布局

**分子布局（分母转置）**：

$$
\frac{\partial \boldsymbol{f}_{2 \times 1}\left(\boldsymbol{x}\right)}{\partial \boldsymbol{x}^{\mathrm{T}}_{3 \times 1}} =
\begin{bmatrix}
\frac{\partial f_1}{\partial x_1} & \frac{\partial f_1}{\partial x_2} & \frac{\partial f_1}{\partial x_3} \\
\frac{\partial f_2}{\partial x_1} & \frac{\partial f_2}{\partial x_2} & \frac{\partial f_2}{\partial x_3}
\end{bmatrix}_{2 \times 3}
$$

**分母布局（分子转置）**：

$$
\frac{\partial \boldsymbol{f}^{\mathrm{T}}_{2 \times 1}\left(\boldsymbol{x}\right)}{\partial \boldsymbol{x}_{3 \times 1}} =
\begin{bmatrix}
\frac{\partial f_1}{\partial x_1} & \frac{\partial f_2}{\partial x_1} \\
\frac{\partial f_1}{\partial x_2} & \frac{\partial f_2}{\partial x_2} \\
\frac{\partial f_1}{\partial x_3} & \frac{\partial f_2}{\partial x_3}
\end{bmatrix}_{3 \times 2}
$$

从本质上说，$m$ 个分量的函数对 $n$ 个变元求导，所得结果共有 $mn$ 个偏导数；所谓布局只是约定这 $mn$ 个偏导数的排列形状。

### 向量变元的实值标量函数 $f\left(\boldsymbol{x}\right)$

设列向量 $\boldsymbol{x}_{n \times 1} = \begin{bmatrix} x_1 & x_2 & \cdots & x_n \end{bmatrix}^{\mathrm{T}}$，则分母布局下的梯度为

$$
\begin{aligned}
\nabla_{\boldsymbol{x}} f\left(\boldsymbol{x}\right) &= \frac{\partial f\left(\boldsymbol{x}\right)}{\partial \boldsymbol{x}_{n \times 1}} \\
  &= \begin{bmatrix} \frac{\partial f}{\partial x_1} & \frac{\partial f}{\partial x_2} & \cdots & \frac{\partial f}{\partial x_n} \end{bmatrix}^{\mathrm{T}}
\end{aligned}
$$

运算法则：

$$
\begin{aligned}
\frac{\partial c}{\partial \boldsymbol{x}} &= \boldsymbol{0} \\
\frac{\partial \left[c_1 f\left(\boldsymbol{x}\right) + c_2 g\left(\boldsymbol{x}\right)\right]}{\partial \boldsymbol{x}} &= c_1 \frac{\partial f\left(\boldsymbol{x}\right)}{\partial \boldsymbol{x}} + c_2 \frac{\partial g\left(\boldsymbol{x}\right)}{\partial \boldsymbol{x}} \\
\frac{\partial \left[f\left(\boldsymbol{x}\right) g\left(\boldsymbol{x}\right)\right]}{\partial \boldsymbol{x}} &= \frac{\partial f\left(\boldsymbol{x}\right)}{\partial \boldsymbol{x}} g\left(\boldsymbol{x}\right) + f\left(\boldsymbol{x}\right) \frac{\partial g\left(\boldsymbol{x}\right)}{\partial \boldsymbol{x}} \\
\frac{\partial \left[\frac{f\left(\boldsymbol{x}\right)}{g\left(\boldsymbol{x}\right)}\right]}{\partial \boldsymbol{x}} &= \frac{1}{g^2\left(\boldsymbol{x}\right)}\left[\frac{\partial f\left(\boldsymbol{x}\right)}{\partial \boldsymbol{x}} g\left(\boldsymbol{x}\right) - f\left(\boldsymbol{x}\right)\frac{\partial g\left(\boldsymbol{x}\right)}{\partial \boldsymbol{x}}\right]
\end{aligned}
$$

常用公式（假设 $\boldsymbol{a}_{n \times 1}, \boldsymbol{b}_{n \times 1}$ 为常向量，$\mathbf{A}_{n \times n}$ 为常矩阵）：

$$
\begin{aligned}
\frac{\partial \left(\boldsymbol{x}^{\mathrm{T}}\boldsymbol{a}\right)}{\partial \boldsymbol{x}} &= \frac{\partial \left(\boldsymbol{a}^{\mathrm{T}}\boldsymbol{x}\right)}{\partial \boldsymbol{x}} = \boldsymbol{a} \\
\frac{\partial \left(\boldsymbol{x}^{\mathrm{T}}\boldsymbol{x}\right)}{\partial \boldsymbol{x}} &= 2\boldsymbol{x} \\
\frac{\partial \left(\boldsymbol{x}^{\mathrm{T}}\mathbf{A}\boldsymbol{x}\right)}{\partial \boldsymbol{x}} &= \left(\mathbf{A} + \mathbf{A}^{\mathrm{T}}\right)\boldsymbol{x} \\
\frac{\partial \left(\boldsymbol{a}^{\mathrm{T}}\boldsymbol{x}\boldsymbol{x}^{\mathrm{T}}\boldsymbol{b}\right)}{\partial \boldsymbol{x}} &= \frac{\partial \left(\boldsymbol{x}^{\mathrm{T}}\boldsymbol{a}\boldsymbol{b}^{\mathrm{T}}\boldsymbol{x}\right)}{\partial \boldsymbol{x}} = \left(\boldsymbol{a}\boldsymbol{b}^{\mathrm{T}} + \boldsymbol{b}\boldsymbol{a}^{\mathrm{T}}\right)\boldsymbol{x}
\end{aligned}
$$

### 矩阵变元的实值标量函数 $f\left(\mathbf{X}\right)$

设 $\mathbf{X}_{m \times n} = \left(x_{ij}\right)_{m \times n}$，则分母布局下：

$$
\nabla_{\mathbf{X}} f\left(\mathbf{X}\right) = \frac{\partial f\left(\mathbf{X}\right)}{\partial \mathbf{X}_{m \times n}} =
\begin{bmatrix}
\frac{\partial f}{\partial x_{11}} & \cdots & \frac{\partial f}{\partial x_{1n}} \\
\vdots & \ddots & \vdots \\
\frac{\partial f}{\partial x_{m1}} & \cdots & \frac{\partial f}{\partial x_{mn}}
\end{bmatrix}
$$

运算法则：

$$
\begin{aligned}
\frac{\partial \left[c_1 f\left(\mathbf{X}\right) + c_2 g\left(\mathbf{X}\right)\right]}{\partial \mathbf{X}} &= c_1 \frac{\partial f\left(\mathbf{X}\right)}{\partial \mathbf{X}} + c_2 \frac{\partial g\left(\mathbf{X}\right)}{\partial \mathbf{X}} \\
\frac{\partial \left[f\left(\mathbf{X}\right) g\left(\mathbf{X}\right)\right]}{\partial \mathbf{X}} &= \frac{\partial f\left(\mathbf{X}\right)}{\partial \mathbf{X}} g\left(\mathbf{X}\right) + f\left(\mathbf{X}\right) \frac{\partial g\left(\mathbf{X}\right)}{\partial \mathbf{X}} \\
\frac{\partial \left[\frac{f\left(\mathbf{X}\right)}{g\left(\mathbf{X}\right)}\right]}{\partial \mathbf{X}} &= \frac{1}{g^2\left(\mathbf{X}\right)}\left[\frac{\partial f\left(\mathbf{X}\right)}{\partial \mathbf{X}} g\left(\mathbf{X}\right) - f\left(\mathbf{X}\right)\frac{\partial g\left(\mathbf{X}\right)}{\partial \mathbf{X}}\right]
\end{aligned}
$$

常用公式（以下 $\boldsymbol{a}, \boldsymbol{b}$ 为常向量）：

$$
\begin{aligned}
\frac{\partial \left(\boldsymbol{a}^{\mathrm{T}}\mathbf{X}\boldsymbol{b}\right)}{\partial \mathbf{X}} &= \boldsymbol{a}\boldsymbol{b}^{\mathrm{T}} \qquad \left(\boldsymbol{a} \in \mathbb{R}^m,\;\boldsymbol{b} \in \mathbb{R}^n\right) \\
\frac{\partial \left(\boldsymbol{a}^{\mathrm{T}}\mathbf{X}^{\mathrm{T}}\boldsymbol{b}\right)}{\partial \mathbf{X}} &= \boldsymbol{b}\boldsymbol{a}^{\mathrm{T}} \qquad \left(\boldsymbol{a} \in \mathbb{R}^n,\;\boldsymbol{b} \in \mathbb{R}^m\right) \\
\frac{\partial \left(\boldsymbol{a}^{\mathrm{T}}\mathbf{X}\mathbf{X}^{\mathrm{T}}\boldsymbol{b}\right)}{\partial \mathbf{X}} &= \left(\boldsymbol{a}\boldsymbol{b}^{\mathrm{T}} + \boldsymbol{b}\boldsymbol{a}^{\mathrm{T}}\right)\mathbf{X} \qquad \left(\boldsymbol{a}, \boldsymbol{b} \in \mathbb{R}^m\right) \\
\frac{\partial \left(\boldsymbol{a}^{\mathrm{T}}\mathbf{X}^{\mathrm{T}}\mathbf{X}\boldsymbol{b}\right)}{\partial \mathbf{X}} &= \mathbf{X}\left(\boldsymbol{b}\boldsymbol{a}^{\mathrm{T}} + \boldsymbol{a}\boldsymbol{b}^{\mathrm{T}}\right) \qquad \left(\boldsymbol{a}, \boldsymbol{b} \in \mathbb{R}^n\right)
\end{aligned}
$$

## 矩阵函数的微分 {#sec-notes-la-differential}

向量变元的实值标量函数 $f\left(\boldsymbol{x}\right)$，$\boldsymbol{x}_{n \times 1} = \begin{bmatrix} x_1 & x_2 & \cdots & x_n \end{bmatrix}^{\mathrm{T}}$：

$$
\begin{aligned}
\mathrm{d}f\left(\boldsymbol{x}\right) &= \begin{bmatrix} \frac{\partial f}{\partial x_1} & \frac{\partial f}{\partial x_2} & \cdots & \frac{\partial f}{\partial x_n} \end{bmatrix}\begin{bmatrix} \mathrm{d}x_1 \\ \mathrm{d}x_2 \\ \vdots \\ \mathrm{d}x_n \end{bmatrix} \\
  &= \tr\left(\begin{bmatrix} \frac{\partial f}{\partial x_1} & \frac{\partial f}{\partial x_2} & \cdots & \frac{\partial f}{\partial x_n} \end{bmatrix}\begin{bmatrix} \mathrm{d}x_1 \\ \mathrm{d}x_2 \\ \vdots \\ \mathrm{d}x_n \end{bmatrix}\right) \\
  &= \left(\nabla_{\boldsymbol{x}} f\right)^{\mathrm{T}}\,\mathrm{d}\boldsymbol{x}
\end{aligned}
$$

矩阵变元的实值标量函数 $f\left(\mathbf{X}\right)$，$\mathbf{X}_{m \times n} = \left(x_{ij}\right)_{m \times n}$：

$$
\mathrm{d}f\left(\mathbf{X}\right) = \tr\left(
\begin{bmatrix}
\frac{\partial f}{\partial x_{11}} & \frac{\partial f}{\partial x_{21}} & \cdots & \frac{\partial f}{\partial x_{m1}} \\
\frac{\partial f}{\partial x_{12}} & \frac{\partial f}{\partial x_{22}} & \cdots & \frac{\partial f}{\partial x_{m2}} \\
\vdots & \vdots & \ddots & \vdots \\
\frac{\partial f}{\partial x_{1n}} & \frac{\partial f}{\partial x_{2n}} & \cdots & \frac{\partial f}{\partial x_{mn}}
\end{bmatrix}_{n \times m}
\begin{bmatrix}
\mathrm{d}x_{11} & \mathrm{d}x_{12} & \cdots & \mathrm{d}x_{1n} \\
\mathrm{d}x_{21} & \mathrm{d}x_{22} & \cdots & \mathrm{d}x_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
\mathrm{d}x_{m1} & \mathrm{d}x_{m2} & \cdots & \mathrm{d}x_{mn}
\end{bmatrix}_{m \times n}
\right)
$$

矩阵变元的实值矩阵函数 $\mathbf{F}\left(\mathbf{X}\right)$，$\mathbf{F}_{p \times q} = \left(f_{ij}\right)_{p \times q}$：

$$
\mathrm{d}\mathbf{F}_{p \times q}\left(\mathbf{X}\right) =
\begin{bmatrix}
\mathrm{d}f_{11}\left(\mathbf{X}\right) & \mathrm{d}f_{12}\left(\mathbf{X}\right) & \cdots & \mathrm{d}f_{1q}\left(\mathbf{X}\right) \\
\mathrm{d}f_{21}\left(\mathbf{X}\right) & \mathrm{d}f_{22}\left(\mathbf{X}\right) & \cdots & \mathrm{d}f_{2q}\left(\mathbf{X}\right) \\
\vdots & \vdots & \ddots & \vdots \\
\mathrm{d}f_{p1}\left(\mathbf{X}\right) & \mathrm{d}f_{p2}\left(\mathbf{X}\right) & \cdots & \mathrm{d}f_{pq}\left(\mathbf{X}\right)
\end{bmatrix}_{p \times q}
$$

微分运算法则：

- 常数微分法则：$\mathrm{d}\mathbf{A}_{m \times n} = \mathbf{0}_{m \times n}$
- 微分线性法则：$\mathrm{d}\left[c_1 \mathbf{F}\left(\mathbf{X}\right) + c_2 \mathbf{G}\left(\mathbf{X}\right)\right] = c_1\,\mathrm{d}\mathbf{F}\left(\mathbf{X}\right) + c_2\,\mathrm{d}\mathbf{G}\left(\mathbf{X}\right)$
- 微分乘积法则：$\mathrm{d}\left[\mathbf{F}\left(\mathbf{X}\right)\mathbf{G}\left(\mathbf{X}\right)\right] = \left[\mathrm{d}\mathbf{F}\left(\mathbf{X}\right)\right]\mathbf{G}\left(\mathbf{X}\right) + \mathbf{F}\left(\mathbf{X}\right)\left[\mathrm{d}\mathbf{G}\left(\mathbf{X}\right)\right]$（乘子顺序不可交换）
  - $\mathrm{d}\left[\mathbf{F}\left(\mathbf{X}\right)\mathbf{G}\left(\mathbf{X}\right)\mathbf{H}\left(\mathbf{X}\right)\right] = \left[\mathrm{d}\mathbf{F}\left(\mathbf{X}\right)\right]\mathbf{G}\left(\mathbf{X}\right)\mathbf{H}\left(\mathbf{X}\right) + \mathbf{F}\left(\mathbf{X}\right)\left[\mathrm{d}\mathbf{G}\left(\mathbf{X}\right)\right]\mathbf{H}\left(\mathbf{X}\right) + \mathbf{F}\left(\mathbf{X}\right)\mathbf{G}\left(\mathbf{X}\right)\left[\mathrm{d}\mathbf{H}\left(\mathbf{X}\right)\right]$
- 微分转置法则：$\mathrm{d}\mathbf{F}^{\mathrm{T}}_{p \times q}\left(\mathbf{X}\right) = \left[\mathrm{d}\mathbf{F}_{p \times q}\left(\mathbf{X}\right)\right]^{\mathrm{T}}$

### 利用矩阵微分求导

设 $f\left(\mathbf{X}\right)$，$\mathbf{X}_{m \times n} = \left(x_{ij}\right)_{m \times n}$，则

$$
\begin{aligned}
\mathrm{d}\mathbf{X}_{m \times n} &=
\begin{bmatrix}
\mathrm{d}x_{11} & \mathrm{d}x_{12} & \cdots & \mathrm{d}x_{1n} \\
\mathrm{d}x_{21} & \mathrm{d}x_{22} & \cdots & \mathrm{d}x_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
\mathrm{d}x_{m1} & \mathrm{d}x_{m2} & \cdots & \mathrm{d}x_{mn}
\end{bmatrix}_{m \times n} \\
\frac{\partial f\left(\mathbf{X}\right)}{\partial \mathbf{X}^{\mathrm{T}}_{m \times n}} &=
\begin{bmatrix}
\frac{\partial f}{\partial x_{11}} & \frac{\partial f}{\partial x_{21}} & \cdots & \frac{\partial f}{\partial x_{m1}} \\
\frac{\partial f}{\partial x_{12}} & \frac{\partial f}{\partial x_{22}} & \cdots & \frac{\partial f}{\partial x_{m2}} \\
\vdots & \vdots & \ddots & \vdots \\
\frac{\partial f}{\partial x_{1n}} & \frac{\partial f}{\partial x_{2n}} & \cdots & \frac{\partial f}{\partial x_{mn}}
\end{bmatrix}_{n \times m}
\end{aligned}
$$

注意到 $\mathrm{d}\left(\mathbf{A}\mathbf{X}\mathbf{B}\right) = \mathbf{A}\left(\mathrm{d}\mathbf{X}\right)\mathbf{B}$（$\mathbf{A}_{p \times m}, \mathbf{B}_{n \times q}$ 为常矩阵），结合核心微分恒等式

$$
\mathrm{d}f\left(\mathbf{X}\right) = \tr\left[\left(\frac{\partial f\left(\mathbf{X}\right)}{\partial \mathbf{X}}\right)^{\mathrm{T}}\,\mathrm{d}\mathbf{X}\right]
$$ {#eq-notes-la-trace-diff}

即可直接读出矩阵导数 $\frac{\partial f}{\partial \mathbf{X}}$。

## 内积、外积与向量积 {#sec-notes-la-products}

三维矢量运算的完整性质另见 @ref(math-analysis::sec-va-vector-algebra, text="三维矢量代数与并矢运算")。

### 内积（标量积 / 点积）

$$
\boldsymbol{a} \cdot \boldsymbol{b} = \left\langle \boldsymbol{a}, \boldsymbol{b} \right\rangle = \left\|\boldsymbol{a}\right\|\left\|\boldsymbol{b}\right\|\cos\theta
$$

向量的内积得到一个标量，其值为模长之积乘以夹角余弦。

### 叉积（向量积）

$$
\begin{aligned}
\left\|\boldsymbol{a} \times \boldsymbol{b}\right\| &= \left\|\boldsymbol{a}\right\|\left\|\boldsymbol{b}\right\|\sin\theta \\
\boldsymbol{a} \cdot \left(\boldsymbol{a} \times \boldsymbol{b}\right) &= 0 \\
\boldsymbol{b} \cdot \left(\boldsymbol{a} \times \boldsymbol{b}\right) &= 0
\end{aligned}
$$

向量叉积得到一个向量：

- 方向垂直于原来的两个向量，由右手螺旋法则确定；
- 大小为向量模长之积乘以夹角正弦（即两向量所张平行四边形的面积）。

![叉积示意](assets/la-img-007.png){#fig-notes-la-cross}

2D（伪叉积标量形式）：

$$
\begin{bmatrix} a_x \\ a_y \end{bmatrix} \times \begin{bmatrix} b_x \\ b_y \end{bmatrix} = a_x b_y - b_x a_y
$$

3D 叉积行列式形式：

$$
\begin{bmatrix} a_x \\ a_y \\ a_z \end{bmatrix} \times \begin{bmatrix} b_x \\ b_y \\ b_z \end{bmatrix} = \det\begin{bmatrix}
\boldsymbol{e}_x & \boldsymbol{e}_y & \boldsymbol{e}_z \\
a_x & a_y & a_z \\
b_x & b_y & b_z
\end{bmatrix}
$$

叉乘矩阵（反对称矩阵 $\left[\boldsymbol{a}\right]_{\times}$，满足 $\mathbf{A} + \mathbf{A}^{\mathrm{T}} = \mathbf{0}$）：

$$
\boldsymbol{a} \times \boldsymbol{b} = \mathbf{A}\boldsymbol{b} =
\begin{bmatrix}
0 & -a_z & a_y \\
a_z & 0 & -a_x \\
-a_y & a_x & 0
\end{bmatrix}\begin{bmatrix} b_x \\ b_y \\ b_z \end{bmatrix}
$$

### 外积（张量积）

$$
\boldsymbol{a} \otimes \boldsymbol{b} = \mathbf{A} = \boldsymbol{a}\boldsymbol{b}^{\mathrm{H}}
$$

实数域上的矩阵表示：

$$
\begin{bmatrix} a_x \\ a_y \\ a_z \end{bmatrix}\begin{bmatrix} b_x & b_y & b_z \end{bmatrix} =
\begin{bmatrix}
a_x b_x & a_x b_y & a_x b_z \\
a_y b_x & a_y b_y & a_y b_z \\
a_z b_x & a_z b_y & a_z b_z
\end{bmatrix}
$$

性质：$\tr\left(\boldsymbol{a} \otimes \boldsymbol{b}\right) = \boldsymbol{a} \cdot \boldsymbol{b}$（实情形）。

### 克罗内克（Kronecker）积

详见 @ref(math-algebra::sec-ma-products-equations, text="矩阵乘积、向量化与矩阵方程")：

$$
\mathbf{A}_{m \times n} \otimes \mathbf{B}_{p \times q} =
\begin{bmatrix}
a_{11}\mathbf{B} & \cdots & a_{1n}\mathbf{B} \\
\vdots & \ddots & \vdots \\
a_{m1}\mathbf{B} & \cdots & a_{mn}\mathbf{B}
\end{bmatrix}_{mp \times nq}
$$
