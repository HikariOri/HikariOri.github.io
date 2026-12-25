---
id: ch-va-algebra-curves
title: "矢量代数、场的概念与空间曲线几何"
---

# 矢量代数、场的概念与空间曲线几何

矢量分析（Vector Analysis），又称向量微积分（Vector Calculus），是研究欧氏空间与光滑流形上的标量场、矢量场、张量场及其微分运算、积分理论与整体拓扑性质的数学分支[@marsden-tromba; @apostol-calculus]。如果说线性代数（@ref(math-algebra::part-la, text="《代数学》线性代数")）侧重于向量空间与线性映射的代数结构，微积分（@ref(part-calc)，参见多元与向量微积分 @ref(ch-calc-multi)、@ref(ch-calc-vector)）侧重于一元与多元函数的分析性质，那么矢量分析则将代数、分析与空间几何有机融合，构成了经典电磁学、流体力学、连续介质力学、热传导、偏微分方程与现代微分几何的共同语言。

全部分除特别说明外，均以配备标准欧氏内积（@ref(math-algebra::def-la-dot)）与右手定向的三维空间 $\RR^3$ 为基本舞台，并逐步拓展至一般 $n$ 维欧氏空间、正交曲线坐标系、张量分析与外微分形式。我们将标量场与分量记作斜体字母（如 $f, \phi, P, Q, R$），将拉丁矢量、矢量场与矩阵统一记作正体粗体（如 $\mathbf{r}, \mathbf{F}, \mathbf{v}, \mathbf{J}$），将希腊矢量与张量记作粗体（如 $\boldsymbol{\omega}, \boldsymbol{\tau}, \boldsymbol{\sigma}$）。

## 三维矢量代数与并矢运算 {#sec-va-vector-algebra}

### 标量、矢量、张量与基本线性运算

物理与几何空间中的量按坐标旋转下的变换规律，可分为标量、矢量与高阶张量（汇总于@ref(tab-va-scalar-vector-tensor)）。标量仅由单一数值刻画，不随坐标系旋转而改变；矢量同时具有大小与方向；二阶及更高阶张量则刻画多方向之间的线性耦合关系，例如连续介质中截面法向与面力矢量之间的线性映射由二阶应力张量给出。

::: table {#tab-va-scalar-vector-tensor caption="空间物理量的基本类型与典型实例"}
| **类型** | **英文名称** | **典型物理量** |
| --- | --- | --- |
| 标量 | Scalar | 温度、质量、能量、压强、电势 |
| 矢量 | Vector | 位移、速度、加速度、力、电场强度、磁感应强度 |
| 张量 | Tensor | 应力张量、应变张量、惯性张量、度量张量 |
:::

在三维右手笛卡尔坐标系下，取沿三个坐标轴正方向的标准正交基矢 $\mathbf{e}_x, \mathbf{e}_y, \mathbf{e}_z$（部分文献亦记作 $\mathbf{i}, \mathbf{j}, \mathbf{k}$）。任意矢量 $\mathbf{A} \in \RR^3$ 均可唯一展开为

$$
\mathbf{A} = A_x\mathbf{e}_x + A_y\mathbf{e}_y + A_z\mathbf{e}_z = \begin{bmatrix} A_x \\ A_y \\ A_z \end{bmatrix},
$$ {numbered=false}

在行文中亦常简记为列向量的转置形式 $\left(A_x, A_y, A_z\right)^{\mathsf{T}}$。矢量 $\mathbf{A}$ 的欧氏模长定义为

$$
\left\lVert \mathbf{A} \right\rVert = \sqrt{A_x^2 + A_y^2 + A_z^2}.
$$ {numbered=false}

当 $\mathbf{A} \neq \mathbf{0}$ 时，其对应的单位矢量（仅保留方向、模长为 $1$）定义为

$$
\hat{\mathbf{A}} \coloneqq \frac{\mathbf{A}}{\left\lVert \mathbf{A} \right\rVert}.
$$ {numbered=false}

### 点积、叉积与几何物理应用

点积与叉积是三维欧氏空间中连接代数坐标与空间几何的两类核心二元运算[@marsden-tromba]。

::: definition {#def-va-dot-product title="点积与矢量投影"}
设 $\mathbf{A} = \left(A_x, A_y, A_z\right)^{\mathsf{T}}$ 与 $\mathbf{B} = \left(B_x, B_y, B_z\right)^{\mathsf{T}}$ 为 $\RR^3$ 中任意两矢量，其点积（又称数量积或内积）定义为

$$
\mathbf{A} \cdot \mathbf{B} \coloneqq A_x B_x + A_y B_y + A_z B_z = \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{B} \right\rVert\cos\theta,
$$ {#eq-va-dot-product}

  其中 $\theta \in \left[0, \pi\right]$ 为两非零矢量的夹角。当 $\mathbf{B} \neq \mathbf{0}$ 时，$\mathbf{A}$ 在 $\mathbf{B}$ 方向上的标量投影与矢量投影分别定义为

$$
\operatorname{comp}_{\mathbf{B}}\mathbf{A} \coloneqq \frac{\mathbf{A} \cdot \mathbf{B}}{\left\lVert \mathbf{B} \right\rVert}, \qquad
    \proj_{\mathbf{B}}\mathbf{A} \coloneqq \frac{\mathbf{A} \cdot \mathbf{B}}{\left\lVert \mathbf{B} \right\rVert^2}\mathbf{B}.
$$ {numbered=false}
:::

点积满足交换律 $\mathbf{A} \cdot \mathbf{B} = \mathbf{B} \cdot \mathbf{A}$、双线性性与正定性 $\mathbf{A} \cdot \mathbf{A} = \left\lVert \mathbf{A} \right\rVert^2 \geq 0$。对于两个非零矢量，$\mathbf{A} \cdot \mathbf{B} = 0$ 当且仅当 $\mathbf{A} \perp \mathbf{B}$。在力学与分析中，点积广泛用于计算恒力做功 $W = \mathbf{F} \cdot \mathbf{s} = \left\lVert \mathbf{F} \right\rVert\left\lVert \mathbf{s} \right\rVert\cos\theta$、判断正交分解、度量信号相关性以及构造方向导数。

::: definition {#def-va-cross-product title="叉积（矢量积）"}
设 $\mathbf{A}, \mathbf{B} \in \RR^3$，其叉积 $\mathbf{A} \times \mathbf{B}$ 是一个同时垂直于 $\mathbf{A}$ 与 $\mathbf{B}$ 的矢量，由右手定则确定方向 $\hat{\mathbf{n}}$，其模长等于两矢量张成的平行四边形面积：

$$
\mathbf{A} \times \mathbf{B} = \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{B} \right\rVert\sin\theta\,\hat{\mathbf{n}}.
$$ {#eq-va-cross-geom}

  在右手标准正交基下，叉积可用形式三阶行列式展开为

$$
\mathbf{A} \times \mathbf{B}
    = \begin{vmatrix}
      \mathbf{e}_x & \mathbf{e}_y & \mathbf{e}_z \\
      A_x & A_y & A_z \\
      B_x & B_y & B_z
    \end{vmatrix}
    = \begin{bmatrix}
      A_y B_z - A_z B_y \\
      A_z B_x - A_x B_z \\
      A_x B_y - A_y B_x
    \end{bmatrix}.
$$ {#eq-va-cross-det}
:::

叉积满足双线性性与反交换律 $\mathbf{A} \times \mathbf{B} = -\mathbf{B} \times \mathbf{A}$，由此立得 $\mathbf{A} \times \mathbf{A} = \mathbf{0}$；对两非零矢量而言，$\mathbf{A} \times \mathbf{B} = \mathbf{0}$ 当且仅当两者共线（$\mathbf{A} \parallel \mathbf{B}$）。需要指出的是，经典三维叉积依赖于三维空间的特殊几何结构，不能直接推广为任意维数下保持双线性、正交性与面积模长性质的二元矢量运算；高维空间中对应的是外代数中的楔积（Exterior Product）。在物理学中，叉积直接定义了力矩 $\boldsymbol{\tau} = \mathbf{r} \times \mathbf{F}$、角动量 $\mathbf{L} = \mathbf{r} \times \mathbf{p}$ 以及带电粒子在电磁场中所受的洛伦兹力 $\mathbf{F} = q\left(\mathbf{E} + \mathbf{v} \times \mathbf{B}\right)$。

### 三重积与并矢积

将点积与叉积组合可构成两类重要的三重积，它们分别是空间体积与矢量分解的核心工具。

::: definition {#def-va-triple-products title="标量三重积与矢量三重积"}
设 $\mathbf{A}, \mathbf{B}, \mathbf{C} \in \RR^3$。

1. 标量三重积（混合积）定义为

$$
\mathbf{A} \cdot \left(\mathbf{B} \times \mathbf{C}\right)
      = \begin{vmatrix}
        A_x & A_y & A_z \\
        B_x & B_y & B_z \\
        C_x & C_y & C_z
      \end{vmatrix}.
$$ {#eq-va-scalar-triple}

其绝对值 $V = \left\lvert \mathbf{A} \cdot \left(\mathbf{B} \times \mathbf{C}\right) \right\rvert$ 等于三矢量张成的平行六面体体积，对应的四面体体积为 $V / 6$；三矢量共面（线性相关）当且仅当标量三重积为零。行列式的行轮换不变性立即给出循环对称性：

$$
\mathbf{A} \cdot \left(\mathbf{B} \times \mathbf{C}\right)
      = \mathbf{B} \cdot \left(\mathbf{C} \times \mathbf{A}\right)
      = \mathbf{C} \cdot \left(\mathbf{A} \times \mathbf{B}\right).
$$ {numbered=false}

2. 矢量三重积定义为 $\mathbf{A} \times \left(\mathbf{B} \times \mathbf{C}\right)$，其结果仍为矢量，且必位于由 $\mathbf{B}$ 与 $\mathbf{C}$ 张成的平面内。
:::

::: proposition {#prop-va-bac-cab title="矢量三重积展开（BAC–CAB 公式）与 Jacobi 恒等式"}
对任意 $\mathbf{A}, \mathbf{B}, \mathbf{C} \in \RR^3$，恒成立

$$
\mathbf{A} \times \left(\mathbf{B} \times \mathbf{C}\right)
      = \mathbf{B}\left(\mathbf{A} \cdot \mathbf{C}\right) - \mathbf{C}\left(\mathbf{A} \cdot \mathbf{B}\right).
$$ {#eq-va-bac-cab}

  由此推出叉积满足 Jacobi 恒等式：

$$
\mathbf{A} \times \left(\mathbf{B} \times \mathbf{C}\right)
    + \mathbf{B} \times \left(\mathbf{C} \times \mathbf{A}\right)
    + \mathbf{C} \times \left(\mathbf{A} \times \mathbf{B}\right) = \mathbf{0},
$$ {numbered=false}

  但一般不满足结合律，即通常 $\left(\mathbf{A} \times \mathbf{B}\right) \times \mathbf{C} \neq \mathbf{A} \times \left(\mathbf{B} \times \mathbf{C}\right)$。
:::

::: proof
按@ref(eq-va-cross-det)展开左端第一分量：

$$
\begin{aligned}
\left[\mathbf{A} \times \left(\mathbf{B} \times \mathbf{C}\right)\right]_x
    &= A_y\left(B_x C_y - B_y C_x\right) - A_z\left(B_z C_x - B_x C_z\right) \\
    &= B_x\left(A_x C_x + A_y C_y + A_z C_z\right) - C_x\left(A_x B_x + A_y B_y + A_z B_z\right) \\
    &= B_x\left(\mathbf{A} \cdot \mathbf{C}\right) - C_x\left(\mathbf{A} \cdot \mathbf{B}\right),
\end{aligned}
$$ {numbered=false}

  其中第二步添减了 $A_x B_x C_x$；其余两分量轮换同理。将@ref(eq-va-bac-cab)轮换三次相加，六项成对抵消即得 Jacobi 恒等式。至于非结合性，取 $\mathbf{A} = \mathbf{B} = \mathbf{e}_x,\; \mathbf{C} = \mathbf{e}_y$，则 $\left(\mathbf{e}_x \times \mathbf{e}_x\right) \times \mathbf{e}_y = \mathbf{0}$，而 $\mathbf{e}_x \times \left(\mathbf{e}_x \times \mathbf{e}_y\right) = \mathbf{e}_x \times \mathbf{e}_z = -\mathbf{e}_y \neq \mathbf{0}$。
:::

除点积与叉积外，两个列矢量 $\mathbf{A}, \mathbf{B} \in \RR^3$ 还可构造并矢积（Dyadic Product / Outer Product）：

$$
\mathbf{A} \otimes \mathbf{B} \coloneqq \mathbf{A}\mathbf{B}^{\mathsf{T}}
  = \begin{bmatrix} A_x \\ A_y \\ A_z \end{bmatrix}
    \begin{bmatrix} B_x & B_y & B_z \end{bmatrix}
  = \begin{bmatrix}
    A_x B_x & A_x B_y & A_x B_z \\
    A_y B_x & A_y B_y & A_y B_z \\
    A_z B_x & A_z B_y & A_z B_z
  \end{bmatrix}.
$$ {#eq-va-dyadic}

并矢积生成秩至多为 $1$ 的二阶张量，在正交投影算子 $\mathbf{P} = \hat{\mathbf{u}}\hat{\mathbf{u}}^{\mathsf{T}}$、惯性张量与连续介质应力分析中频繁出现。@ref(tab-va-vector-ops)汇总了三维矢量代数中的五种基本乘积及其输出类型。

::: table {#tab-va-vector-ops caption="三维矢量代数中的五种基本乘积运算对比"}
| **运算名称** | **数学记号** | **输出对象类型** |
| --- | --- | --- |
| 点积（数量积） | $\mathbf{A} \cdot \mathbf{B}$ | 标量 |
| 叉积（矢量积） | $\mathbf{A} \times \mathbf{B}$ | 矢量 |
| 并矢积（外积） | $\mathbf{A} \otimes \mathbf{B} = \mathbf{A}\mathbf{B}^{\mathsf{T}}$ | 二阶张量 |
| 标量三重积（混合积） | $\mathbf{A} \cdot \left(\mathbf{B} \times \mathbf{C}\right)$ | 标量 |
| 矢量三重积 | $\mathbf{A} \times \left(\mathbf{B} \times \mathbf{C}\right)$ | 矢量 |
:::

### 空间解析几何：平面、直线、距离与二次曲面

三维矢量代数为空间解析几何提供了最简洁的坐标无关表达：

1. **平面与直线方程**：过点 $P_0\left(x_0, y_0, z_0\right)$ 且法向量为 $\mathbf{n} = \left(A, B, C\right)^{\mathsf{T}}$ 的平面具有点法式 $A\left(x - x_0\right) + B\left(y - y_0\right) + C\left(z - z_0\right) = 0$（一般式 $Ax + By + Cz + D = 0$；截距式 $\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$）。过点 $M_0\left(x_0, y_0, z_0\right)$ 且方向向量为 $\mathbf{s} = \left(l, m, n\right)^{\mathsf{T}}$ 的空间直线具有对称式 $\frac{x - x_0}{l} = \frac{y - y_0}{m} = \frac{z - z_0}{n}$ 与参数式 $\mathbf{r}\left(t\right) = \mathbf{r}_0 + t\mathbf{s}$；若直线由两非平行平面交线给出，其方向向量直接由法向量叉积给出：$\mathbf{s} = \mathbf{n}_1 \times \mathbf{n}_2$。
2. **三大经典矢量距离公式**：
   - 点 $P_0\left(x_0, y_0, z_0\right)$ 到平面 $Ax + By + Cz + D = 0$ 的距离：$\displaystyle d = \frac{\left\lvert A x_0 + B y_0 + C z_0 + D \right\rvert}{\sqrt{A^2 + B^2 + C^2}}$（两平行平面间距离为 $\frac{\left\lvert D_2 - D_1 \right\rvert}{\sqrt{A^2 + B^2 + C^2}}$）；
   - 点 $M_1$ 到过 $M_0$、方向向量为 $\mathbf{s}$ 的空间直线距离（平行四边形面积除以底边长）：$\displaystyle d = \frac{\left\lVert \overrightarrow{M_0 M_1} \times \mathbf{s} \right\rVert}{\left\lVert \mathbf{s} \right\rVert}$；
   - 两条异面直线（分别过 $M_1, M_2$，方向向量为 $\mathbf{s}_1, \mathbf{s}_2$）之间的公垂线距离（平行六面体体积除以底面积）：$\displaystyle d = \frac{\left\lvert \overrightarrow{M_1 M_2} \cdot \left(\mathbf{s}_1 \times \mathbf{s}_2\right) \right\rvert}{\left\lVert \mathbf{s}_1 \times \mathbf{s}_2 \right\rVert}$。
3. **旋转曲面与常见二次曲面**：将坐标面曲线 $f\left(x, y\right) = 0$ 绕 $x$ 轴旋转一周所得旋转曲面方程只需保留旋转轴变量 $x$、将另一变量替换为 $\pm\sqrt{y^2 + z^2}$，即 $f\left(x, \pm\sqrt{y^2 + z^2}\right) = 0$。空间中最常见的二次曲面与柱面标准方程汇总于@ref(tab-va-quadrics)。

::: table {#tab-va-quadrics caption="空间解析几何常见二次曲面与柱面标准方程（$a, b, c, p, q > 0$）"}
| **曲面名称** | **标准方程** | **核心几何特征** |
| --- | --- | --- |
| 椭球面（含球面） | $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2} = 1$ | 有界封闭曲面；$a = b = c$ 时为球面 |
| 单叶双曲面 | $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = 1$ | 连通直纹面（含两族直母线） |
| 双叶双曲面 | $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = 1$ | 沿 $x$ 轴分离为两支（$\left\lvert x \right\rvert \geq a$） |
| 椭圆锥面 | $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = \dfrac{z^2}{c^2}$ | 过原点的二次锥面；$a = b$ 为圆锥面 |
| 椭圆抛物面 | $z = \dfrac{x^2}{2p} + \dfrac{y^2}{2q}$ | 向上开口的碗状曲面（对应正定二次型） |
| 双曲抛物面（马鞍面） | $z = \dfrac{x^2}{2p} - \dfrac{y^2}{2q}$ | 典型鞍面（旋转 $45^\circ$ 后亦写作 $z = xy$） |
| 椭圆/双曲/抛物柱面 | $\dfrac{x^2}{a^2} \pm \dfrac{y^2}{b^2} = 1$ 或 $y = a x^2$ | 方程不含 $z$，母线平行于 $z$ 轴 |
:::

## 标量场、矢量场、张量场与几何直观 {#sec-va-fields}

### 场的数学定义

所谓场（Field），是定义在欧氏空间区域 $\Omega \subseteq \RR^n$（或时空区域 $\Omega \times \RR$）上的映射，它为区域内每一个空间点赋予某种确定类型的数学对象：

1. 标量场（Scalar Field）：实值函数 $f \colon \Omega \subseteq \RR^n \to \RR$，例如三维空间中的温度分布 $T\left(x, y, z\right) = 100 - x^2 - y^2 - z^2$ 或电势分布。

2. 矢量场（Vector Field）：向量值函数 $\mathbf{F} \colon \Omega \subseteq \RR^n \to \RR^m$。三维经典矢量场通常取 $n = m = 3$，按分量记作

$$
\mathbf{F}\left(x, y, z\right) = \begin{bmatrix} P\left(x, y, z\right) \\ Q\left(x, y, z\right) \\ R\left(x, y, z\right) \end{bmatrix},
$$ {numbered=false}

  例如绕 $z$ 轴逆时针匀速旋转的刚体速度场 $\mathbf{v}\left(x, y, z\right) = \left(-y, x, 0\right)^{\mathsf{T}}$。

3. 张量场（Tensor Field）：为区域中每一点赋予一个张量，例如连续介质力学中的柯西应力张量场

$$
\boldsymbol{\sigma}\left(x, y, z\right) = \begin{bmatrix}
      \sigma_{xx} & \sigma_{xy} & \sigma_{xz} \\
      \sigma_{yx} & \sigma_{yy} & \sigma_{yz} \\
      \sigma_{zx} & \sigma_{zy} & \sigma_{zz}
    \end{bmatrix},
$$ {numbered=false}

  其中每个分量均为空间坐标的函数。

### 等值面与场线

可视化与几何分析场的空间结构依赖两类基本几何对象。对于标量场 $f$，满足 $f\left(x, y\right) = c$ 的点集称为等值线（Level Curve），满足 $f\left(x, y, z\right) = c$ 的点集称为等值面（Level Surface）。例如标量场 $f\left(x, y, z\right) = x^2 + y^2 + z^2$ 的等值面是一族以原点为球心的同心球面 $x^2 + y^2 + z^2 = c$（$c > 0$）。等温线、等压面、等势面与优化理论中的目标函数等高线均属于等值集。

对于矢量场 $\mathbf{F} = \left(P, Q, R\right)^{\mathsf{T}}$，若空间曲线 $\mathbf{r}\left(s\right)$ 在每一点的切向量均与该点的矢量场同向，即满足自治常微分方程组

$$
\frac{\mathrm{d} \mathbf{r}}{\mathrm{d} s} = \mathbf{F}\left(\mathbf{r}\left(s\right)\right),
$$ {#eq-va-field-line}

则称该积分曲线为 $\mathbf{F}$ 的场线（Field Line）；在流体力学中，固定时刻速度场的场线称为流线（Streamline）。在各分量均非零的区域，@ref(eq-va-field-line)可改写为对称比例微分方程

$$
\frac{\mathrm{d}x}{P\left(x, y, z\right)} = \frac{\mathrm{d}y}{Q\left(x, y, z\right)} = \frac{\mathrm{d}z}{R\left(x, y, z\right)}.
$$ {numbered=false}

::: example {#exa-va-field-line title="旋转矢量场的场线"}
求矢量场 $\mathbf{F}\left(x, y, z\right) = \left(-y, x, 0\right)^{\mathsf{T}}$ 的场线族。由@ref(eq-va-field-line)得 $\mathrm{d}z / \mathrm{d}s = 0$，故 $z = c_1$ 为常数；在水平面内满足 $\mathrm{d}y / \mathrm{d}x = -x / y$，分离变量积分得 $x^2 + y^2 = c_2$（$c_2 \geq 0$）。因此其场线是平行于 $xy$ 平面、以 $z$ 轴为中心的同心圆族（含 $z$ 轴上的奇异平衡点）。
:::

::: remark
对于随时间演化的非稳态速度场 $\mathbf{v}\left(\mathbf{r}, t\right)$，必须严格区分三类曲线：流线（Streamline）是固定某一瞬时与速度场处处相切的曲线；迹线（Pathline）是单个流体质点随时间走过的真实轨迹，满足 $\mathrm{d}\mathbf{r}/\mathrm{d}t = \mathbf{v}\left(\mathbf{r}\left(t\right), t\right)$；染色线（Streakline）是某一时刻所有曾经过同一固定注入点的流体质点所连成的曲线。仅在稳态流动（$\partial\mathbf{v}/\partial t = \mathbf{0}$）中，三者才完全重合。
:::

## 矢量值函数微积分与空间曲线的 Frenet 标架 {#sec-va-curves-frenet}

### 矢量值函数的导数与定长正交性

设参数曲线由矢量值函数 $\mathbf{r} \colon I \subseteq \RR \to \RR^3$ 给出，即 $\mathbf{r}\left(t\right) = \left(x\left(t\right), y\left(t\right), z\left(t\right)\right)^{\mathsf{T}}$。其导数按分量定义为

$$
\mathbf{r}'\left(t\right) = \frac{\mathrm{d} \mathbf{r}}{\mathrm{d} t} = \begin{bmatrix} x'\left(t\right) \\ y'\left(t\right) \\ z'\left(t\right) \end{bmatrix}.
$$ {numbered=false}

在质点运动学中，若 $t$ 表示时间，则 $\mathbf{r}\left(t\right)$ 为位置矢量，$\mathbf{v}\left(t\right) = \frac{\mathrm{d} \mathbf{r}}{\mathrm{d} t}$ 为速度，$\mathbf{a}\left(t\right) = \frac{\mathrm{d}^{2} \mathbf{r}}{\mathrm{d} t^{2}}$ 为加速度，$\mathbf{j}\left(t\right) = \frac{\mathrm{d}^{3} \mathbf{r}}{\mathrm{d} t^{3}}$ 为加加速度（Jerk）。

可微矢量值函数 $\mathbf{A}\left(t\right), \mathbf{B}\left(t\right)$ 与可微标量函数 $f\left(t\right)$ 满足如下 Leibniz 乘积求导法则：

$$
\begin{aligned}
\frac{\mathrm{d} }{\mathrm{d} t}\left(f\mathbf{A}\right) &= f'\mathbf{A} + f\mathbf{A}', \\
  \frac{\mathrm{d} }{\mathrm{d} t}\left(\mathbf{A} \cdot \mathbf{B}\right) &= \mathbf{A}' \cdot \mathbf{B} + \mathbf{A} \cdot \mathbf{B}', \\
  \frac{\mathrm{d} }{\mathrm{d} t}\left(\mathbf{A} \times \mathbf{B}\right) &= \mathbf{A}' \times \mathbf{B} + \mathbf{A} \times \mathbf{B}',
\end{aligned}
$$ {numbered=false}

其中叉积求导必须严格保持因子先后顺序。

::: proposition {#prop-va-const-length title="定长矢量的导数正交性"}
若可微矢量值函数 $\mathbf{A}\left(t\right)$ 具有恒定模长 $\left\lVert \mathbf{A}\left(t\right) \right\rVert \equiv c$，则对所有 $t$ 成立

$$
\mathbf{A}\left(t\right) \cdot \mathbf{A}'\left(t\right) = 0,
$$ {#eq-va-const-length}

  即模长不变的非零矢量，其变化率恒与自身正交。
:::

::: proof
对恒等式 $\mathbf{A}\left(t\right) \cdot \mathbf{A}\left(t\right) = c^2$ 两端关于 $t$ 求导，得 $2\mathbf{A}\left(t\right) \cdot \mathbf{A}'\left(t\right) = 0$，即证@ref(eq-va-const-length)。
:::

### 弧长、曲率、挠率与 Frenet–Serret 公式

设 $\mathbf{r} \colon \left[a, b\right] \to \RR^3$ 为正则光滑空间曲线，即 $\mathbf{r}'\left(t\right) \neq \mathbf{0}$。曲线从起点 $a$ 到参数 $t$ 的弧长函数定义为

$$
s\left(t\right) \coloneqq \int_a^t \left\lVert \mathbf{r}'\left(\tau\right) \right\rVert\dif\tau, \qquad \frac{\mathrm{d} s}{\mathrm{d} t} = \left\lVert \mathbf{r}'\left(t\right) \right\rVert > 0.
$$ {#eq-va-arc-length}

由于 $s\left(t\right)$ 严格递增，可用弧长 $s$ 重新参数化曲线（自然参数化），此时速度矢量恒为单位矢量 $\left\lVert \frac{\mathrm{d} \mathbf{r}}{\mathrm{d} s} \right\rVert \equiv 1$。

::: definition {#def-va-frenet-frame title="曲率、挠率与 Frenet 活动标架"}
设空间曲线 $\mathbf{r}$ 具有三阶连续导数且 $\mathbf{r}' \times \mathbf{r}'' \neq \mathbf{0}$，定义以下几何不变量与正交单位标架：

1. 单位切向量（Unit Tangent Vector）：$\mathbf{T} \coloneqq \dfrac{\mathbf{r}'}{\left\lVert \mathbf{r}' \right\rVert} = \frac{\mathrm{d} \mathbf{r}}{\mathrm{d} s}$。

2. 曲率（Curvature）与曲率半径（Radius of Curvature）：度量曲线偏离直线的弯曲程度，

$$
\kappa \coloneqq \left\lVert \frac{\mathrm{d} \mathbf{T}}{\mathrm{d} s} \right\rVert = \frac{\left\lVert \mathbf{r}' \times \mathbf{r}'' \right\rVert}{\left\lVert \mathbf{r}' \right\rVert^3}, \qquad \rho \coloneqq \frac{1}{\kappa}.
$$ {#eq-va-curvature}

3. 主法向量（Principal Normal Vector）与副法向量（Binormal Vector）：在 $\kappa > 0$ 处定义

$$
\mathbf{N} \coloneqq \frac{1}{\kappa}\frac{\mathrm{d} \mathbf{T}}{\mathrm{d} s}, \qquad
      \mathbf{B} \coloneqq \mathbf{T} \times \mathbf{N}.
$$ {numbered=false}

三者 $\left\{\mathbf{T}, \mathbf{N}, \mathbf{B}\right\}$ 在曲线每一点构成右手标准正交标架，称为 Frenet 标架；由 $\mathbf{T}, \mathbf{N}$ 张成的平面称为密切平面。

4. 挠率（Torsion）：度量曲线偏离密切平面的空间扭转程度，定义为 $\tau \coloneqq -\frac{\mathrm{d} \mathbf{B}}{\mathrm{d} s} \cdot \mathbf{N}$。用一般参数 $t$ 表示为

$$
\tau = \frac{\left(\mathbf{r}' \times \mathbf{r}''\right) \cdot \mathbf{r}'''}{\left\lVert \mathbf{r}' \times \mathbf{r}'' \right\rVert^2}.
$$ {#eq-va-torsion}
:::

![空间正则曲线上的 Frenet 活动标架 T, N, B 与密切平面示意](../assets/figures/fig-va-frenet-frame.svg) {#fig-va-frenet-frame caption="空间正则曲线上的 Frenet 活动标架 T, N, B 与密切平面示意"}

Frenet 标架随弧长 $s$ 的演化完全由曲率 $\kappa$ 与挠率 $\tau$ 控制，这组线性常微分方程在机器人轨迹规划、轨道力学、计算机图形学与微分几何中处于基础地位[@apostol-calculus]。

::: theorem {#thm-va-frenet-serret title="Frenet–Serret 公式"}
设空间曲线 $\mathbf{r}\left(s\right)$ 按弧长参数化且处处满足 $\kappa\left(s\right) > 0$，则其活动标架满足反对称微分方程组

$$
\frac{\mathrm{d} }{\mathrm{d} s}\begin{bmatrix} \mathbf{T} \\ \mathbf{N} \\ \mathbf{B} \end{bmatrix}
      = \begin{bmatrix}
        0 & \kappa & 0 \\
        -\kappa & 0 & \tau \\
        0 & -\tau & 0
      \end{bmatrix}
      \begin{bmatrix} \mathbf{T} \\ \mathbf{N} \\ \mathbf{B} \end{bmatrix},
$$ {#eq-va-frenet-serret}

  即 $\frac{\mathrm{d} \mathbf{T}}{\mathrm{d} s} = \kappa\mathbf{N}$，$\frac{\mathrm{d} \mathbf{N}}{\mathrm{d} s} = -\kappa\mathbf{T} + \tau\mathbf{B}$ 以及 $\frac{\mathrm{d} \mathbf{B}}{\mathrm{d} s} = -\tau\mathbf{N}$。
:::

::: proof
第一式 $\frac{\mathrm{d} \mathbf{T}}{\mathrm{d} s} = \kappa\mathbf{N}$ 由主法向量的定义直接成立。因为 $\mathbf{B} = \mathbf{T} \times \mathbf{N}$ 是单位矢量，由@ref(prop-va-const-length) 知 $\frac{\mathrm{d} \mathbf{B}}{\mathrm{d} s} \perp \mathbf{B}$；同时对其求导得

$$
\frac{\mathrm{d} \mathbf{B}}{\mathrm{d} s} = \frac{\mathrm{d} \mathbf{T}}{\mathrm{d} s} \times \mathbf{N} + \mathbf{T} \times \frac{\mathrm{d} \mathbf{N}}{\mathrm{d} s}
    = \kappa\left(\mathbf{N} \times \mathbf{N}\right) + \mathbf{T} \times \frac{\mathrm{d} \mathbf{N}}{\mathrm{d} s}
    = \mathbf{T} \times \frac{\mathrm{d} \mathbf{N}}{\mathrm{d} s},
$$ {numbered=false}

  故 $\frac{\mathrm{d} \mathbf{B}}{\mathrm{d} s} \perp \mathbf{T}$。由此可见 $\frac{\mathrm{d} \mathbf{B}}{\mathrm{d} s}$ 必平行于 $\mathbf{N}$，结合挠率定义 $\tau = -\frac{\mathrm{d} \mathbf{B}}{\mathrm{d} s} \cdot \mathbf{N}$ 即得 $\frac{\mathrm{d} \mathbf{B}}{\mathrm{d} s} = -\tau\mathbf{N}$。最后对正交关系 $\mathbf{N} \cdot \mathbf{N} = 1$、$\mathbf{N} \cdot \mathbf{T} = 0$ 与 $\mathbf{N} \cdot \mathbf{B} = 0$ 求导，分别得到 $\frac{\mathrm{d} \mathbf{N}}{\mathrm{d} s} \cdot \mathbf{N} = 0$、$\frac{\mathrm{d} \mathbf{N}}{\mathrm{d} s} \cdot \mathbf{T} = -\mathbf{N} \cdot \frac{\mathrm{d} \mathbf{T}}{\mathrm{d} s} = -\kappa$ 与 $\frac{\mathrm{d} \mathbf{N}}{\mathrm{d} s} \cdot \mathbf{B} = -\mathbf{N} \cdot \frac{\mathrm{d} \mathbf{B}}{\mathrm{d} s} = \tau$，按标准正交基展开立得 $\frac{\mathrm{d} \mathbf{N}}{\mathrm{d} s} = -\kappa\mathbf{T} + \tau\mathbf{B}$。
:::

将 Frenet 标架应用于运动学，即可把质点加速度唯一分解为沿切线方向改变速率大小的切向分量，以及沿主法线方向改变运动方向的法向分量。

::: proposition {#prop-va-accel-decomp title="加速度的切向与法向分解"}
设质点沿正则曲线运动的速率为 $v\left(t\right) = \frac{\mathrm{d} s}{\mathrm{d} t} = \left\lVert \mathbf{v}\left(t\right) \right\rVert > 0$，则其加速度满足

$$
\mathbf{a} = \frac{\mathrm{d} v}{\mathrm{d} t}\mathbf{T} + v^2\kappa\mathbf{N}.
$$ {#eq-va-accel-decomp}

  特别地，对于半径为 $R$ 的圆周运动，$\kappa = 1 / R$，法向（向心）加速度大小为 $v^2 / R$。
:::

::: proof
由 $\mathbf{v} = v\mathbf{T}$ 关于时间 $t$ 求导，并利用链式法则 $\frac{\mathrm{d} \mathbf{T}}{\mathrm{d} t} = \frac{\mathrm{d} \mathbf{T}}{\mathrm{d} s}\frac{\mathrm{d} s}{\mathrm{d} t} = v\kappa\mathbf{N}$，立即得

$$
\mathbf{a} = \frac{\mathrm{d} \mathbf{v}}{\mathrm{d} t} = \frac{\mathrm{d} v}{\mathrm{d} t}\mathbf{T} + v\frac{\mathrm{d} \mathbf{T}}{\mathrm{d} t} = \frac{\mathrm{d} v}{\mathrm{d} t}\mathbf{T} + v^2\kappa\mathbf{N}.
$$ {numbered=false}

  加速度矢量恒落于密切平面内，不含副法向 $\mathbf{B}$ 分量。
:::

::: example {#exa-va-helix title="圆柱螺旋线的曲率、挠率与 Frenet 标架"}
考察圆柱螺旋线 $\mathbf{r}\left(t\right) = \left(a\cos t, a\sin t, bt\right)^{\mathsf{T}}$（$a > 0$），记 $c \coloneqq \sqrt{a^2 + b^2}$。依次求导得

$$
\mathbf{r}'\left(t\right) = \begin{bmatrix} -a\sin t \\ a\cos t \\ b \end{bmatrix}, \qquad
    \mathbf{r}''\left(t\right) = \begin{bmatrix} -a\cos t \\ -a\sin t \\ 0 \end{bmatrix}, \qquad
    \mathbf{r}'''\left(t\right) = \begin{bmatrix} a\sin t \\ -a\cos t \\ 0 \end{bmatrix}.
$$ {numbered=false}

  因 $\left\lVert \mathbf{r}'\left(t\right) \right\rVert = c$，故弧长 $s = ct$。计算得 $\mathbf{r}' \times \mathbf{r}'' = \left(ab\sin t, -ab\cos t, a^2\right)^{\mathsf{T}}$，其模长为 $ac$，且 $\left(\mathbf{r}' \times \mathbf{r}''\right) \cdot \mathbf{r}''' = a^2 b$。代入@ref(eq-va-curvature)与@ref(eq-va-torsion)即得常曲率与常挠率：

$$
\kappa = \frac{a}{a^2 + b^2}, \qquad \tau = \frac{b}{a^2 + b^2}.
$$ {numbered=false}

  其 Frenet 标架为 $\mathbf{T} = \frac{1}{c}\left(-a\sin t, a\cos t, b\right)^{\mathsf{T}}$、$\mathbf{N} = \left(-\cos t, -\sin t, 0\right)^{\mathsf{T}}$ 与 $\mathbf{B} = \frac{1}{c}\left(b\sin t, -b\cos t, a\right)^{\mathsf{T}}$。当 $b = 0$ 时螺旋线退化为半径 $a$ 的平面圆，此时 $\kappa = 1/a$ 且 $\tau = 0$。
:::

@ref(fig-va-frenet-helix)绘制了三维圆柱螺旋线及其沿程正交演化之切向量 $\mathbf{T}$、主法向量 $\mathbf{N}$ 与副法向量 $\mathbf{B}$。

![圆柱螺旋线的空间轨迹与 Frenet–Serret 活动标架 (T, N, B)](../assets/figures/va_frenet_helix.png) {#fig-va-frenet-helix caption="圆柱螺旋线的空间轨迹与 Frenet–Serret 活动标架 (T, N, B)"}
