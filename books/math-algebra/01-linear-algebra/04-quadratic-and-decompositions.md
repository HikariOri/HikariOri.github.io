---
id: ch-la-decompositions
title: 二次型、正定矩阵与矩阵分解
---

# 二次型、正定矩阵与矩阵分解

消元记录了哪些倍数？投影留下了哪些方向？想用更少的数据保存一个变换，应保留什么？对应这三个问题，本章分别展开三角分解、正交分解和奇异值分解 [@strang-la; @horn-johnson-matrix]。

## 二次型、正定性与瑞利商 {#sec-la-quadratic}

### 二次型与定性判据

实向量 $\mathbf{x} \in \RR^n$ 的二次齐次多项式 $f\left(\mathbf{x}\right) = \mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x}$ 称为二次型（Quadratic Form）。由于标量等于自身转置，对任意实方阵 $\mathbf{A}$ 恒有 $\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} = \mathbf{x}^{\mathsf{T}} \left(\frac{\mathbf{A} + \mathbf{A}^{\mathsf{T}}}{2}\right) \mathbf{x}$，因此在不失一般性的前提下，研究实二次型一律约定系数矩阵 $\mathbf{A}$ 为实对称矩阵。

::: definition {#def-la-definiteness title="实对称矩阵的定性分类"}
设 $\mathbf{A} \in \RR^{n \times n}$ 为实对称矩阵。依据二次型 $\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x}$ 在 $\RR^n \setminus \left\{\mathbf{0}\right\}$ 上的取值符号，将 $\mathbf{A}$ 分为五类，其等价特征值条件汇总于 @ref(tab-la-definiteness)。
:::

::: table {#tab-la-definiteness caption="实对称矩阵的定性分类、记号与特征值判据"}
| **定性类别** | **记号** | **二次型条件** | **特征值条件** |
| --- | --- | --- | --- |
| 正定（Positive Definite, PD） | $\mathbf{A} \succ \mathbf{0}$ | $\forall \mathbf{x} \neq \mathbf{0},\; \mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} > 0$ | 全部 $\lambda_i > 0$ |
| 半正定（Positive Semidefinite, PSD） | $\mathbf{A} \succeq \mathbf{0}$ | $\forall \mathbf{x} \in \RR^n,\; \mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} \geq 0$ | 全部 $\lambda_i \geq 0$ |
| 负定（Negative Definite, ND） | $\mathbf{A} \prec \mathbf{0}$ | $\forall \mathbf{x} \neq \mathbf{0},\; \mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} < 0$ | 全部 $\lambda_i < 0$ |
| 半负定（Negative Semidefinite, NSD） | $\mathbf{A} \preceq \mathbf{0}$ | $\forall \mathbf{x} \in \RR^n,\; \mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} \leq 0$ | 全部 $\lambda_i \leq 0$ |
| 不定（Indefinite） | – | 同时存在使之正与负的向量 | 同时存在正特征值与负特征值 |
:::

二次型与特征值判据的等价性直接源于谱@ref(thm-la-spectral)：令 $\mathbf{A} = \mathbf{Q} \boldsymbol{\Lambda} \mathbf{Q}^{\mathsf{T}}$ 并作正交坐标变换 $\mathbf{y} = \mathbf{Q}^{\mathsf{T}} \mathbf{x}$，则 $\displaystyle \mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} = \mathbf{y}^{\mathsf{T}} \boldsymbol{\Lambda} \mathbf{y} = \sum_{i=1}^n \lambda_i y_i^2$，二次型化为不含交叉项的纯平方和。几何上，二维正定二次型（如 $x^2 + y^2$）构成向上开口的碗形曲面，其等值线为封闭同心椭圆；半正定退化二次型（如 $x^2$）沿零特征方向平坦，等值线退化为平行直线；不定二次型（如 $x^2 - y^2$）呈鞍面，等值线为双曲线族，如 @ref(fig-la-quad-forms) 所示。

![三个平面上的二次型等值线，分别为椭圆、平行线和双曲线](../assets/figures/la-quadratic.svg) {#fig-la-quad-forms caption="左图沿任意非零方向都取正值。中图沿纵轴取零。右图在两条对角线上取零，跨过它们时改变符号。"}

无需求解特征值即可直接判定正定性的经典工具是西尔维斯特判据。

::: theorem {#thm-la-sylvester title="西尔维斯特判据（Sylvester's Criterion）"}
实对称矩阵 $\mathbf{A} \in \RR^{n \times n}$ 正定，当且仅当其全部 $n$ 个顺序主子式（Leading Principal Minors）严格大于零：

$$
\det\left(\mathbf{A}_{1:k, 1:k}\right) > 0, \qquad k = 1, 2, \dots, n.
$$ {#eq-la-sylvester}

相应地，$\mathbf{A}$ 半正定当且仅当其全部主子式（包括所有非顺序主子式，共 $2^n - 1$ 个）均非负。
:::

将特征值、二次型、行列式、高斯消元主元与矩阵分解融会贯通，便得到 Gilbert Strang 概括的实对称正定矩阵五项等价判据[@strang-la]。

::: theorem {#thm-la-pd-five-tests title="实对称矩阵正定性的五项等价判据"}
对实对称矩阵 $\mathbf{A} \in \RR^{n \times n}$，以下五条命题两两等价：

1. **能量（二次型）判据**：对任意非零向量 $\mathbf{x} \in \RR^n$，恒有 $\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} > 0$；
2. **特征值判据**：$\mathbf{A}$ 的全部 $n$ 个实特征值严格大于零（$\lambda_1, \dots, \lambda_n > 0$）；
3. **行列式判据**：$\mathbf{A}$ 的全部 $n$ 个顺序主子式严格大于零（@ref(thm-la-sylvester)）；
4. **主元判据**：无需行交换即可完成高斯消元，且全部 $n$ 个主元严格大于零（即 $\mathbf{A} = \mathbf{L}\mathbf{D}\mathbf{L}^{\mathsf{T}}$ 中对角阵 $\mathbf{D} \succ \mathbf{0}$，相邻顺序主子式之比 $d_k = \det\left(\mathbf{A}_{1:k, 1:k}\right) / \det\left(\mathbf{A}_{1:k-1, 1:k-1}\right) > 0$）；
5. **因子分解判据**：存在列满秩矩阵 $\mathbf{R} \in \RR^{m \times n}$ 使得 $\mathbf{A} = \mathbf{R}^{\mathsf{T}} \mathbf{R}$（如 Cholesky 分解 $\mathbf{A} = \mathbf{L}\mathbf{L}^{\mathsf{T}}$， @ref(thm-la-cholesky)）。
:::

::: example {#ex-la-check-positive title="顺序主子式与配方怎样互相核对？"}
取 $\mathbf H=\begin{bmatrix}2&1\\1&2\end{bmatrix}$。两个顺序主子式为 $2$ 和 $3$，故正定。直接配方也能看到原因。

$$
2x^2+2xy+2y^2
=2\left(x+\frac y2\right)^2+\frac32y^2.
$$ {numbered=false}

只有 $x=y=0$ 时两项才同时为零。换成 @ref(eq-la-running-matrix) 的 $\mathbf A$，二次型为 $\left(x+2y\right)^2$，整条 $x=-2y$ 上都取零，所以它只满足半正定条件。
:::

在一般可逆线性变换 $\mathbf{x} = \mathbf{P}\mathbf{y}$ 下，二次型变为 $\mathbf{y}^{\mathsf{T}} \left(\mathbf{P}^{\mathsf{T}} \mathbf{A} \mathbf{P}\right) \mathbf{y}$。西尔维斯特惯性定律（Sylvester's Law of Inertia）指出：虽然合同变换 $\mathbf{B} = \mathbf{P}^{\mathsf{T}} \mathbf{A} \mathbf{P}$ 一般会改变具体特征值，但正特征值个数 $n_+$、负特征值个数 $n_-$ 与零特征值个数 $n_0$（统称惯性指数）保持严格不变。将这一定律应用于无行交换对称消元 $\mathbf{A} = \mathbf{L}\mathbf{D}\mathbf{L}^{\mathsf{T}}$，立得一条极其实用的推论：**实对称矩阵正、负主元的个数分别等于其正、负特征值的个数**（主元即配方法得到的平方项系数，而特征值对应正交主轴化）。在几何与最优化中，二次型水平集 $\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} = 1$（$\mathbf{A} \succ \mathbf{0}$）构成 $n$ 维椭球，其各条主轴方向恰为 $\mathbf{A}$ 的特征向量 $\mathbf{q}_i$，半轴长度为 $1 / \sqrt{\lambda_i}$；多元二阶可微函数在驻点 $\nabla f\left(\mathbf{x}^*\right) = \mathbf{0}$ 处取得严格局部极小值的充分条件正是海森矩阵 $\mathbf{H}\left(\mathbf{x}^*\right) \succ \mathbf{0}$。

由任意矩阵 $\mathbf{A} \in \RR^{m \times n}$ 构造的格拉姆矩阵 $\mathbf{G} = \mathbf{A}^{\mathsf{T}} \mathbf{A}$ 恒满足 $\mathbf{x}^{\mathsf{T}} \mathbf{G} \mathbf{x} = \left\lVert \mathbf{A}\mathbf{x} \right\rVert_2^2 \geq 0$，故必对称半正定；且 $\mathbf{G} \succ \mathbf{0}$ 当且仅当 $\ker\left(\mathbf{A}\right) = \left\{\mathbf{0}\right\}$（即 $\mathbf{A}$ 满列秩）。在全部 $n$ 阶实对称矩阵空间 $\mathbb{S}^n$ 上，引入勒夫纳偏序（Löwner Partial Order）：定义 $\mathbf{A} \succeq \mathbf{B} \iff \mathbf{A} - \mathbf{B} \succeq \mathbf{0}$。容易验证它满足自反性、反对称性与传递性，因而是 $\mathbb{S}^n$ 上的偏序关系（参见 @ref(math-foundations::def-sets-orders)），它是半正定规划（SDP）与协方差比较的基本语言[@boyd-vandenberghe-convex]。

### 瑞利商与库朗–菲舍尔极小极大定理

实对称矩阵的特征值不仅是代数方程的根，还具有极其优雅的变分极值刻画，这是主成分分析、谱聚类与力学振动模态分析的共同基石。

::: definition {#def-la-rayleigh title="瑞利商（Rayleigh Quotient）"}
对实对称矩阵 $\mathbf{A} \in \RR^{n \times n}$ 与非零向量 $\mathbf{x} \in \RR^n$，定义瑞利商为

$$
R_{\mathbf{A}}\left(\mathbf{x}\right) = \frac{\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x}}{\mathbf{x}^{\mathsf{T}} \mathbf{x}}.
$$ {#eq-la-rayleigh}
:::

::: theorem {#thm-la-courant-fischer title="库朗–菲舍尔极小极大定理（Courant–Fischer Min-Max Theorem）"}
设实对称矩阵 $\mathbf{A} \in \RR^{n \times n}$ 的特征值按降序排列为 $\lambda_1 \geq \lambda_2 \geq \dots \geq \lambda_n$。则对每个 $k \in \left\{1, 2, \dots, n\right\}$，有

$$
\begin{aligned}
\lambda_k &= \max_{\dim\left(W\right) = k} \min_{\mathbf{x} \in W \setminus \left\{\mathbf{0}\right\}} R_{\mathbf{A}}\left(\mathbf{x}\right) \\
  &= \min_{\dim\left(U\right) = n - k + 1} \max_{\mathbf{x} \in U \setminus \left\{\mathbf{0}\right\}} R_{\mathbf{A}}\left(\mathbf{x}\right).
\end{aligned}
$$ {#eq-la-courant-fischer}

特别地，取 $k = 1$ 与 $k = n$ 得瑞利商极值定理：

$$
\lambda_n = \min_{\mathbf{x} \neq \mathbf{0}} R_{\mathbf{A}}\left(\mathbf{x}\right) \leq R_{\mathbf{A}}\left(\mathbf{x}\right) \leq \max_{\mathbf{x} \neq \mathbf{0}} R_{\mathbf{A}}\left(\mathbf{x}\right) = \lambda_1,
$$ {#eq-la-rayleigh-bounds}

上下界分别在对应于 $\lambda_1$ 与 $\lambda_n$ 的特征向量方向上取得。
:::

::: proof
由谱@ref(thm-la-spectral)，取 $\mathbf{A}$ 的标准正交特征向量基 $\left\{\mathbf{q}_1, \dots, \mathbf{q}_n\right\}$ 使 $\mathbf{A}\mathbf{q}_i = \lambda_i \mathbf{q}_i$。对任意非零 $\displaystyle \mathbf{x} = \sum_{i=1}^n c_i \mathbf{q}_i$，由正交性得

$$
R_{\mathbf{A}}\left(\mathbf{x}\right) = \frac{\sum_{i=1}^n \lambda_i c_i^2}{\sum_{i=1}^n c_i^2}.
$$ {numbered=false}

先证@ref(eq-la-courant-fischer) 第一式（第二式对 $-\mathbf{A}$ 应用第一式立得）。一方面，取特定的 $k$ 维子空间 $W_k = \Span\left(\mathbf{q}_1, \dots, \mathbf{q}_k\right)$；对任意 $\mathbf{x} \in W_k \setminus \left\{\mathbf{0}\right\}$，有 $c_{k+1} = \dots = c_n = 0$，从而

$$
R_{\mathbf{A}}\left(\mathbf{x}\right) = \frac{\sum_{i=1}^k \lambda_i c_i^2}{\sum_{i=1}^k c_i^2} \geq \lambda_k,
$$ {numbered=false}

且在 $\mathbf{x} = \mathbf{q}_k$ 处取等，故 $\max_{\dim\left(W\right) = k} \min_{\mathbf{x} \in W \setminus \left\{\mathbf{0}\right\}} R_{\mathbf{A}}\left(\mathbf{x}\right) \geq \lambda_k$。

另一方面，任取任意 $k$ 维子空间 $W \subseteq \RR^n$，考察 $\left(n - k + 1\right)$ 维子空间 $V_k = \Span\left(\mathbf{q}_k, \dots, \mathbf{q}_n\right)$。由子空间维数公式：

$$
\dim\left(W \cap V_k\right) = \dim\left(W\right) + \dim\left(V_k\right) - \dim\left(W + V_k\right) \geq k + \left(n - k + 1\right) - n = 1,
$$ {numbered=false}

故存在非零向量 $\mathbf{x}_0 \in W \cap V_k$。由于 $\mathbf{x}_0 \in V_k$，其前 $k - 1$ 个系数为零，于是

$$
\begin{aligned}
\min_{\mathbf{x} \in W \setminus \left\{\mathbf{0}\right\}} R_{\mathbf{A}}\left(\mathbf{x}\right) &\leq R_{\mathbf{A}}\left(\mathbf{x}_0\right) \\
  &= \frac{\sum_{i=k}^n \lambda_i c_i^2}{\sum_{i=k}^n c_i^2} \\
  &\leq \lambda_k.
\end{aligned}
$$ {numbered=false}

因 $W$ 任意，对所有 $k$ 维子空间取最大值仍不超过 $\lambda_k$。结合两方向不等式， @ref(eq-la-courant-fischer) 得证。
:::

## 三角分解与正交三角分解 {#sec-la-lu-qr-chol}

选分解方法时，先看输入矩阵满足什么条件，再看想保留什么信息。 @ref(fig-la-five-factorizations) 并列展示了列行分解、三角分解、正交三角分解、对称特征分解与奇异值分解 [@hiranabe-art-la]。

![五大核心矩阵分解直观图解：CR、LU、QR、对称特征分解与 SVD（引自 Kenji Hiranabe《The Art of Linear Algebra》，中译 Kefang Liu，CC BY-NC 4.0）](../assets/figures/la_five_factorizations.png) {#fig-la-five-factorizations caption="五大核心矩阵分解直观图解：CR、LU、QR、对称特征分解与 SVD（图源：Kenji Hiranabe《The Art of Linear Algebra》，中译 Kefang Liu）"}

::: table {#tab-la-decompositions caption="主流矩阵分解形式与适用条件总览"}
| **分解名称** | **矩阵形式** | **适用条件** |
| --- | --- | --- |
| 列–行秩分解（CR） | $\mathbf{A} = \mathbf{C}\mathbf{R}$ | 任意矩形矩阵（@ref(prop-la-cr-decomp)） |
| LU / LDU 分解 | $\mathbf{P}\mathbf{A} = \mathbf{L}\mathbf{U}$ 或 $\mathbf{P}\mathbf{A} = \mathbf{L}\mathbf{D}\mathbf{U}$ | 一般方阵（配合行置换选主元） |
| QR 分解 | $\mathbf{A} = \mathbf{Q}\mathbf{R}$ | 任意矩形矩阵 |
| Cholesky 分解 | $\mathbf{A} = \mathbf{L} \mathbf{L}^{\mathsf{T}}$ | 实对称正定矩阵（$\mathbf{A} \succ \mathbf{0}$） |
| $\mathbf{L}\mathbf{D}\mathbf{L}^{\mathsf{T}}$ 分解 | $\mathbf{A} = \mathbf{L} \mathbf{D} \mathbf{L}^{\mathsf{T}}$ | 实对称矩阵（不定情形配合置换与分块） |
| 特征分解 | $\mathbf{A} = \mathbf{P} \boldsymbol{\Lambda} \mathbf{P}^{-1}$ | 可对角化方阵（实对称阵为 $\mathbf{Q}\boldsymbol{\Lambda}\mathbf{Q}^{\mathsf{T}}$） |
| 奇异值分解（SVD） | $\mathbf{A} = \mathbf{U} \boldsymbol{\Sigma} \mathbf{V}^{\mathsf{T}}$ | 任意实（或复）矩形矩阵 |
| 舒尔分解（Schur） | $\mathbf{A} = \mathbf{Q} \mathbf{T} \mathbf{Q}^{\mathrm{H}}$ | 任意复方阵（实阵对应准上三角实舒尔形） |
| 若尔当标准形（Jordan） | $\mathbf{A} = \mathbf{P} \mathbf{J} \mathbf{P}^{-1}$ | 任意复方阵 |
| 极分解（Polar） | $\mathbf{A} = \mathbf{Q} \mathbf{H}$ | 任意矩阵（矩形情形 $\mathbf{Q}$ 为部分等距） |
| 非负矩阵分解（NMF） | $\mathbf{A} \approx \mathbf{W} \mathbf{H}$ | 元素非负矩阵 |
| FFT 蝶形分解 | $\mathbf{F}_{2m} = \left[\begin{smallmatrix}\mathbf{I}_m & \mathbf{D}_m \\ \mathbf{I}_m & -\mathbf{D}_m\end{smallmatrix}\right]\left[\begin{smallmatrix}\mathbf{F}_m & \mathbf{0} \\ \mathbf{0} & \mathbf{F}_m\end{smallmatrix}\right]\mathbf{P}$ | 偶数阶离散傅里叶矩阵（@ref(prop-la-fft-factor)） |
:::

### LU 分解与 QR 分解

高斯消元过程的矩阵记录便是 LU 分解：对一般方阵 $\mathbf{A} \in \RR^{n \times n}$，引入行置换矩阵 $\mathbf{P}$（用于选主元，避免零主元或极小主元引发数值不稳定），可将其分解为 $\mathbf{P}\mathbf{A} = \mathbf{L}\mathbf{U}$，其中 $\mathbf{L}$ 为主对角线全为 $1$ 的单位下三角矩阵，$\mathbf{U}$ 为上三角矩阵。在无行交换情形下，若消元矩阵按从左到右逐列消元写作 $\mathbf{E}\mathbf{A} = \mathbf{U}$（其中 $\mathbf{E} = \cdots \mathbf{E}_{32}\mathbf{E}_{31}\mathbf{E}_{21}$），其逆 $\mathbf{L} = \mathbf{E}^{-1} = \mathbf{E}_{21}^{-1}\mathbf{E}_{31}^{-1}\mathbf{E}_{32}^{-1}\cdots$ 具有一个极其优雅的结构优势[@strang-la]：虽然乘积 $\mathbf{E}$ 会因先前行减法而产生交叉耦合项，但在反向乘积 $\mathbf{L}$ 中，每一步消元的乘子 $\ell_{ij}$（@ref(eq-la-elim-matrix)）直接无干扰地落入 $\mathbf{L}$ 的第 $\left(i, j\right)$ 位置，因此 $\mathbf{L}$ 的稀疏性与非零填充远优于 $\mathbf{E}$。从矩阵乘法的外积视角（列乘行之和）看，LU 分解还有一层极为直观的**递归秩一剥离（Recursive Rank-1 Peeling）**图景[@hiranabe-art-la]：

$$
\mathbf{A} = \mathbf{l}_1 \mathbf{u}_1^{\mathsf{T}} + \begin{bmatrix} 0 & \mathbf{0}^{\mathsf{T}} \\ \mathbf{0} & \mathbf{A}_2 \end{bmatrix}
= \mathbf{l}_1 \mathbf{u}_1^{\mathsf{T}} + \mathbf{l}_2 \mathbf{u}_2^{\mathsf{T}} + \dots + \mathbf{l}_n \mathbf{u}_n^{\mathsf{T}} = \mathbf{L}\mathbf{U},
$$ {#eq-la-lu-peeling}

其中 $\mathbf{u}_1^{\mathsf{T}}$ 为 $\mathbf{A}$ 的第 $1$ 行，$\mathbf{l}_1$ 为 $\mathbf{A}$ 的第 $1$ 列除以主元 $a_{11}$；剥离出秩一外积 $\mathbf{l}_1 \mathbf{u}_1^{\mathsf{T}}$ 后，右下角余块 $\mathbf{A}_2$ 恰好是 $a_{11}$ 的舒尔补（@ref(def-la-schur-comp)），对 $\mathbf{A}_2$ 递归执行同一剥离操作即可将 $\mathbf{A}$ 完整拆解为 $n$ 个逐级缩小的秩一矩阵之和。LU 分解本身耗费约 $\frac{2}{3}n^3$ 次浮点运算（乘法与加法各约 $\frac{1}{3}n^3$ 次）；分解完成后，求解 $\mathbf{A}\mathbf{x} = \mathbf{b}$ 只需两步 $O\left(n^2\right)$ 运算：先由前向代入解 $\mathbf{L}\mathbf{y} = \mathbf{P}\mathbf{b}$，再由回代解 $\mathbf{U}\mathbf{x} = \mathbf{y}$，尤其适合系数矩阵固定而右端项反复变化的批量求解；同时行列式直接由 $\mathbf{U}$ 的对角元乘积读出：$\displaystyle \det\left(\mathbf{A}\right) = \det\left(\mathbf{P}\right)^{-1} \prod_{i=1}^n U_{ii}$。若将 $\mathbf{U}$ 的主对角元进一步提出，即得对称化的 $\mathbf{P}\mathbf{A} = \mathbf{L}\mathbf{D}\mathbf{U}$ 分解。

::: example {#ex-la-reuse-lu title="把第一次消元的倍数存起来"}
回到 @ref(ex-la-first-elimination)。第二行减去第一行的两倍，得到上三角矩阵 $\mathbf U$。把倍数 $2$ 写在下三角矩阵的对应位置。

$$
\begin{bmatrix}1&2\\2&3\end{bmatrix}
=\begin{bmatrix}1&0\\2&1\end{bmatrix}
\begin{bmatrix}1&2\\0&-1\end{bmatrix}.
$$ {numbered=false}

右端为 $\left(3,5\right)^{\mathsf T}$ 时，先解 $\mathbf L\mathbf z=\mathbf b$ 得 $\mathbf z=\left(3,-1\right)^{\mathsf T}$，再解 $\mathbf U\mathbf x=\mathbf z$ 得 $\mathbf x=\left(1,1\right)^{\mathsf T}$。若只改变右端，两张三角矩阵都可复用。
:::

对于任意列满秩矩形矩阵 $\mathbf{A} \in \RR^{m \times n}$（$m \geq n$），薄 QR 分解（Reduced QR Decomposition）写为 $\mathbf{A} = \mathbf{Q}\mathbf{R}$，其中 $\mathbf{Q} \in \RR^{m \times n}$ 满足 $\mathbf{Q}^{\mathsf{T}} \mathbf{Q} = \mathbf{I}_n$，$\mathbf{R} \in \RR^{n \times n}$ 为主对角元为正的上三角矩阵（若将 $\mathbf{Q}$ 补齐为 $m \times m$ 正交阵并在 $\mathbf{R}$ 下方补零行，则称完全 QR 分解）。算法实现主要有三种：修正 Gram–Schmidt（MGS）算法直接对应@ref(thm-la-gram-schmidt) 的矩阵形式；Householder 反射（利用正交对称反射阵 $\mathbf{H} = \mathbf{I} - 2\mathbf{v}\mathbf{v}^{\mathsf{T}} / \left(\mathbf{v}^{\mathsf{T}} \mathbf{v}\right)$ 逐列将主对角线以下元素一次性清零）具有极佳的数值后向稳定性；Givens 旋转则逐个将指定非零元素清零，擅长处理稀疏与带状矩阵。利用 QR 分解求解满列秩最小二乘问题，因正交变换保欧氏范数，$\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2 = \left\lVert \mathbf{Q}\mathbf{R}\mathbf{x} - \mathbf{b} \right\rVert_2$ 直接归结为求解上三角系统 $\mathbf{R}\mathbf{x} = \mathbf{Q}^{\mathsf{T}} \mathbf{b}$，彻底避开了构造 $\mathbf{A}^{\mathsf{T}} \mathbf{A}$ 的数值风险。

### Cholesky 分解的存在性与唯一性

当系数矩阵对称正定时，LU 分解的对称版本——Cholesky 分解只需一般 LU 分解一半的计算量（约 $\frac{1}{3}n^3$ 次浮点运算）且无须选主元即天然数值稳定。

::: theorem {#thm-la-cholesky title="Cholesky 分解"}
任意实对称正定矩阵 $\mathbf{A} \in \RR^{n \times n}$ 均存在唯一的分解

$$
\mathbf{A} = \mathbf{L} \mathbf{L}^{\mathsf{T}},
$$ {#eq-la-cholesky}

其中 $\mathbf{L} \in \RR^{n \times n}$ 为主对角线元素全为严格正数的下三角矩阵。
:::

::: proof
先用数学归纳法证明存在性。当 $n = 1$ 时，$\mathbf{A} = \left[a_{11}\right]$ 且 $a_{11} > 0$，取 $\mathbf{L} = \left[\sqrt{a_{11}}\right]$ 即成立。假设对所有 $\left(n - 1\right)$ 阶实对称正定矩阵定理成立。将 $n$ 阶实对称正定矩阵 $\mathbf{A}$ 按首行首列分块为

$$
\mathbf{A} = \begin{bmatrix} a_{11} & \mathbf{w}^{\mathsf{T}} \\ \mathbf{w} & \mathbf{C} \end{bmatrix},
$$ {numbered=false}

其中 $\mathbf{w} \in \RR^{n-1}$，$\mathbf{C} \in \RR^{\left(n - 1\right) \times \left(n - 1\right)}$ 对称。取 $\mathbf{x} = \mathbf{e}_1$ 知 $a_{11} = \mathbf{e}_1^{\mathsf{T}} \mathbf{A} \mathbf{e}_1 > 0$，故可令 $l_{11} = \sqrt{a_{11}} > 0$ 与 $\mathbf{l} = \mathbf{w} / l_{11}$。由 @ref(prop-la-schur-det) 的分块消元，构造

$$
\mathbf{A} = \begin{bmatrix} l_{11} & \mathbf{0}^{\mathsf{T}} \\ \mathbf{l} & \mathbf{I}_{n-1} \end{bmatrix}
        \begin{bmatrix} 1 & \mathbf{0}^{\mathsf{T}} \\ \mathbf{0} & \mathbf{S} \end{bmatrix}
        \begin{bmatrix} l_{11} & \mathbf{l}^{\mathsf{T}} \\ \mathbf{0} & \mathbf{I}_{n-1} \end{bmatrix},
$$ {numbered=false}

其中舒尔补 $\mathbf{S} = \mathbf{C} - \mathbf{l}\mathbf{l}^{\mathsf{T}} = \mathbf{C} - \frac{1}{a_{11}} \mathbf{w}\mathbf{w}^{\mathsf{T}}$ 显然对称。为证 $\mathbf{S} \succ \mathbf{0}$，任取非零向量 $\mathbf{y} \in \RR^{n-1}$，构造非零向量 $\mathbf{z} = \left(-\frac{1}{a_{11}}\mathbf{w}^{\mathsf{T}} \mathbf{y},\; \mathbf{y}^{\mathsf{T}}\right)^{\mathsf{T}} \in \RR^n$，直接展开得

$$
\begin{aligned}
0 < \mathbf{z}^{\mathsf{T}} \mathbf{A} \mathbf{z} &= \frac{\left(\mathbf{w}^{\mathsf{T}} \mathbf{y}\right)^2}{a_{11}} - 2\frac{\left(\mathbf{w}^{\mathsf{T}} \mathbf{y}\right)^2}{a_{11}} + \mathbf{y}^{\mathsf{T}} \mathbf{C} \mathbf{y} \\
  &= \mathbf{y}^{\mathsf{T}} \mathbf{S} \mathbf{y}.
\end{aligned}
$$ {numbered=false}

因此 $\mathbf{S}$ 是 $\left(n - 1\right)$ 阶实对称正定矩阵。由归纳假设，存在主对角元全为正的下三角矩阵 $\mathbf{L}_2 \in \RR^{\left(n - 1\right) \times \left(n - 1\right)}$ 使 $\mathbf{S} = \mathbf{L}_2 \mathbf{L}_2^{\mathsf{T}}$。令

$$
\mathbf{L} = \begin{bmatrix} l_{11} & \mathbf{0}^{\mathsf{T}} \\ \mathbf{l} & \mathbf{L}_2 \end{bmatrix},
$$ {numbered=false}

则 $\mathbf{L}$ 为主对角元全正的下三角矩阵，且 $\mathbf{L} \mathbf{L}^{\mathsf{T}} = \mathbf{A}$，存在性得证。

下证唯一性。设 $\mathbf{A} = \mathbf{L}_1 \mathbf{L}_1^{\mathsf{T}} = \mathbf{L}_2 \mathbf{L}_2^{\mathsf{T}}$，其中 $\mathbf{L}_1, \mathbf{L}_2$ 均为主对角元全正的下三角矩阵。因对角元全正，二者均可逆，令 $\mathbf{M} = \mathbf{L}_2^{-1} \mathbf{L}_1$。一方面，下三角矩阵的逆与乘积仍为下三角矩阵，且 $\mathbf{M}$ 的主对角元 $M_{ii} = \left(\mathbf{L}_1\right)_{ii} / \left(\mathbf{L}_2\right)_{ii} > 0$；另一方面，由 $\mathbf{L}_1 \mathbf{L}_1^{\mathsf{T}} = \mathbf{L}_2 \mathbf{L}_2^{\mathsf{T}}$ 整理得 $\mathbf{M} \mathbf{M}^{\mathsf{T}} = \mathbf{L}_2^{-1} \mathbf{L}_1 \mathbf{L}_1^{\mathsf{T}} \mathbf{L}_2^{-\mathsf{T}} = \mathbf{I}_n$，即 $\mathbf{M}$ 为正交矩阵，故 $\mathbf{M}^{\mathsf{T}} = \mathbf{M}^{-1}$ 既是上三角矩阵又是下三角矩阵，从而 $\mathbf{M}$ 必为对角矩阵。结合 $M_{ii}^2 = 1$ 与 $M_{ii} > 0$ 得 $\mathbf{M} = \mathbf{I}_n$，即 $\mathbf{L}_1 = \mathbf{L}_2$。
:::

Cholesky 分解广泛应用于多元高斯随机向量采样（若 $\mathbf{z} \sim \mathcal{N}\left(\mathbf{0}, \mathbf{I}\right)$，则 $\boldsymbol{\mu} + \mathbf{L}\mathbf{z} \sim \mathcal{N}\left(\boldsymbol{\mu}, \mathbf{L} \mathbf{L}^{\mathsf{T}}\right)$）、高斯过程回归与有限元求解器。对于对称但未必正定的矩阵，可采用无开方的 $\mathbf{A} = \mathbf{L} \mathbf{D} \mathbf{L}^{\mathsf{T}}$ 分解（对称不定情形需结合 Bunch–Kaufman 选主元与 $2 \times 2$ 分块对角元）。

## 奇异值分解与低秩近似 {#sec-la-svd}

矩形矩阵的输入与输出维数可以不同。奇异值分解分别在输入空间和输出空间里选正交基，用非负数记录各个方向的伸缩。

### 奇异值分解的存在性

::: theorem {#thm-la-svd title="奇异值分解定理（SVD）"}
设 $\mathbf{A} \in \RR^{m \times n}$ 为任意实矩阵且 $\rank\left(\mathbf{A}\right) = r$。则存在正交矩阵 $\mathbf{U} \in \RR^{m \times m}$、正交矩阵 $\mathbf{V} \in \RR^{n \times n}$ 以及广义对角矩阵 $\boldsymbol{\Sigma} \in \RR^{m \times n}$，使得

$$
\mathbf{A} = \mathbf{U} \boldsymbol{\Sigma} \mathbf{V}^{\mathsf{T}} = \sum_{i=1}^r \sigma_i \mathbf{u}_i \mathbf{v}_i^{\mathsf{T}},
$$ {#eq-la-svd}

其中 $\boldsymbol{\Sigma}$ 仅在主对角线前 $r$ 个位置为正实数 $\sigma_1 \geq \sigma_2 \geq \dots \geq \sigma_r > 0$（称为 $\mathbf{A}$ 的非零奇异值），其余元素全为零；$\mathbf{U}$ 的列 $\mathbf{u}_1, \dots, \mathbf{u}_m$ 称为左奇异向量，$\mathbf{V}$ 的列 $\mathbf{v}_1, \dots, \mathbf{v}_n$ 称为右奇异向量。
:::

::: proof
考察实对称半正定矩阵 $\mathbf{A}^{\mathsf{T}} \mathbf{A} \in \RR^{n \times n}$。由谱@ref(thm-la-spectral)，存在正交矩阵 $\mathbf{V} = \left[\mathbf{v}_1, \dots, \mathbf{v}_n\right] \in \RR^{n \times n}$ 使 $\mathbf{A}^{\mathsf{T}} \mathbf{A} \mathbf{v}_i = \lambda_i \mathbf{v}_i$，且特征值按降序排列为 $\lambda_1 \geq \dots \geq \lambda_r > 0 = \lambda_{r+1} = \dots = \lambda_n$（注意 $\ker\left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right) = \ker\left(\mathbf{A}\right)$，因为 $\mathbf{A}^{\mathsf{T}} \mathbf{A} \mathbf{x} = \mathbf{0} \iff \left\lVert \mathbf{A}\mathbf{x} \right\rVert_2^2 = 0 \iff \mathbf{A}\mathbf{x} = \mathbf{0}$，故 $\rank\left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right) = \rank\left(\mathbf{A}\right) = r$）。

令 $\sigma_i = \sqrt{\lambda_i} > 0$（$1 \leq i \leq r$）。对任意 $1 \leq i, j \leq n$，计算 $\mathbf{A}\mathbf{v}_i$ 与 $\mathbf{A}\mathbf{v}_j$ 的内积：

$$
\begin{aligned}
\left(\mathbf{A}\mathbf{v}_i\right)^{\mathsf{T}} \left(\mathbf{A}\mathbf{v}_j\right) &= \mathbf{v}_i^{\mathsf{T}} \left(\mathbf{A}^{\mathsf{T}} \mathbf{A} \mathbf{v}_j\right) \\
  &= \lambda_j \left(\mathbf{v}_i^{\mathsf{T}} \mathbf{v}_j\right) \\
  &= \lambda_j \delta_{ij}.
\end{aligned}
$$ {numbered=false}

由此可见：当 $i > r$ 时 $\left\lVert \mathbf{A}\mathbf{v}_i \right\rVert_2 = 0$，即 $\mathbf{A}\mathbf{v}_i = \mathbf{0}$；当 $1 \leq i \leq r$ 时 $\left\lVert \mathbf{A}\mathbf{v}_i \right\rVert_2 = \sigma_i > 0$，定义

$$
\mathbf{u}_i = \frac{1}{\sigma_i} \mathbf{A}\mathbf{v}_i \in \RR^m, \qquad i = 1, \dots, r,
$$ {numbered=false}

则 $\left\{\mathbf{u}_1, \dots, \mathbf{u}_r\right\}$ 构成 $\RR^m$ 中的标准正交向量组（事实上恰为 $\operatorname{Col}\left(\mathbf{A}\right)$ 的标准正交基）。利用 Gram–Schmidt 过程将其扩充为 $\RR^m$ 的完整标准正交基 $\left\{\mathbf{u}_1, \dots, \mathbf{u}_m\right\}$，构成正交矩阵 $\mathbf{U} = \left[\mathbf{u}_1, \dots, \mathbf{u}_m\right] \in \RR^{m \times m}$。

现在逐列检验 $\mathbf{A}\mathbf{V} = \mathbf{U}\boldsymbol{\Sigma}$：对 $1 \leq i \leq r$，$\left(\mathbf{A}\mathbf{V}\right)_{:, i} = \mathbf{A}\mathbf{v}_i = \sigma_i \mathbf{u}_i = \left(\mathbf{U}\boldsymbol{\Sigma}\right)_{:, i}$；对 $r < i \leq n$，$\left(\mathbf{A}\mathbf{V}\right)_{:, i} = \mathbf{A}\mathbf{v}_i = \mathbf{0} = \left(\mathbf{U}\boldsymbol{\Sigma}\right)_{:, i}$。因此 $\mathbf{A}\mathbf{V} = \mathbf{U}\boldsymbol{\Sigma}$，右乘 $\mathbf{V}^{\mathsf{T}} = \mathbf{V}^{-1}$ 即证@ref(eq-la-svd)。
:::

::: example {#ex-la-svd-axes title="把单位圆变成椭圆"}
取 $\mathbf M=\begin{bmatrix}0&-1\\3&0\end{bmatrix}$。第一列和第二列正交，长度分别是 $3$ 和 $1$。把列分别单位化，就得到

$$
\mathbf M=
\begin{bmatrix}0&-1\\1&0\end{bmatrix}
\begin{bmatrix}3&0\\0&1\end{bmatrix}
\mathbf I_2.
$$ {numbered=false}

从右往左看，先保留输入坐标，再将横向拉长三倍，最后逆时针旋转直角。长轴最终指向纵轴。一般的正交因子也可能包含反射。
:::

![单位圆先沿横轴伸长三倍，再转过直角成为长轴竖直的椭圆](../assets/figures/la-svd.svg) {#fig-la-svd-geom caption="跟踪实心点和空心点。两点从标准基向量出发，最后分别落在纵轴正向和横轴负向。"}

::: example {#ex-la-running-svd title="有一个奇异值为零时"}
@ref(ex-la-projector-eigen) 中 $\mathbf A=5\mathbf q\mathbf q^{\mathsf T}$，取单位向量 $\mathbf w=\left(-2,1\right)^{\mathsf T}/\sqrt5$。用 $\mathbf q,\mathbf w$ 同时作左右两组基，奇异值就是 $5,0$。单位圆的像退化成从 $-5\mathbf q$ 到 $5\mathbf q$ 的线段，沿 $\mathbf w$ 的信息完全丢失。
:::

从代数结构看，SVD 一次性给出了四大基本子空间的标准正交基：$\left\{\mathbf{u}_1, \dots, \mathbf{u}_r\right\}$ 张成 $\operatorname{Col}\left(\mathbf{A}\right)$，$\left\{\mathbf{u}_{r+1}, \dots, \mathbf{u}_m\right\}$ 张成 $\ker\left(\mathbf{A}^{\mathsf{T}}\right)$，$\left\{\mathbf{v}_1, \dots, \mathbf{v}_r\right\}$ 张成 $\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$，$\left\{\mathbf{v}_{r+1}, \dots, \mathbf{v}_n\right\}$ 张成 $\ker\left(\mathbf{A}\right)$。同时立即给出 $\mathbf{A}^{\mathsf{T}} \mathbf{A} = \mathbf{V}\boldsymbol{\Sigma}^{\mathsf{T}} \boldsymbol{\Sigma} \mathbf{V}^{\mathsf{T}}$、$\mathbf{A} \mathbf{A}^{\mathsf{T}} = \mathbf{U}\boldsymbol{\Sigma}\boldsymbol{\Sigma}^{\mathsf{T}} \mathbf{U}^{\mathsf{T}}$、$\rank\left(\mathbf{A}\right) = \left\lvert \left\{i \mid \sigma_i > 0\right\} \right\rvert$、谱范数 $\left\lVert \mathbf{A} \right\rVert_2 = \sigma_1$、Frobenius 范数 $\displaystyle \left\lVert \mathbf{A} \right\rVert_{\mathrm{F}} = \sqrt{\sum_{i=1}^r \sigma_i^2}$ 以及伪逆 $\mathbf{A}^+ = \mathbf{V}\boldsymbol{\Sigma}^+ \mathbf{U}^{\mathsf{T}}$。特征分解与奇异值分解的异同汇总于 @ref(tab-la-eigen-vs-svd)。

::: table {#tab-la-eigen-vs-svd caption="特征分解与奇异值分解（SVD）核心特征对比"}
| **对比维度** | **特征分解（Eigendecomposition）** | **奇异值分解（SVD）** |
| --- | --- | --- |
| 适用矩阵 | 可对角化方阵 | 任意实或复矩形矩阵 |
| 分解形式 | $\mathbf{A} = \mathbf{P} \boldsymbol{\Lambda} \mathbf{P}^{-1}$ | $\mathbf{A} = \mathbf{U} \boldsymbol{\Sigma} \mathbf{V}^{\mathsf{T}}$ |
| 数值范围 | 特征值可正可负甚至为复数 | 奇异值恒为非负实数 |
| 基的正交性 | 特征向量一般不正交 | 左右奇异向量均构成标准正交基 |
| 几何意义 | 同一空间内的不变方向及伸缩比 | 输入与输出空间的主轴及拉伸程度 |
| 典型用途 | 动力系统、马尔可夫链、谱分析 | 最佳低秩近似、伪逆、PCA 与降噪 |
:::

### 截断 SVD 与 Eckart–Young–Mirsky 定理

在图像压缩、推荐系统与潜在语义分析中，往往希望用秩不超过 $k$（$1 \leq k < r$）的低秩矩阵 $\mathbf{B}$ 尽可能好地逼近原矩阵 $\mathbf{A}$。将 SVD 外积展开 @ref(eq-la-svd) 仅保留前 $k$ 个最大奇异值项，得到截断 SVD：

$$
\mathbf{A}_k = \sum_{i=1}^k \sigma_i \mathbf{u}_i \mathbf{v}_i^{\mathsf{T}}.
$$ {#eq-la-trunc-svd}

下述经典定理证明：无论在谱范数还是 Frobenius 范数下，截断 SVD 都是全局最优的低秩近似。

::: theorem {#thm-la-eckart-young title="Eckart–Young–Mirsky 最优低秩近似定理"}
设 $\mathbf{A} \in \RR^{m \times n}$ 的奇异值为 $\sigma_1 \geq \sigma_2 \geq \dots \geq \sigma_r > 0$，且 $1 \leq k < r$。则对任意满足 $\rank\left(\mathbf{B}\right) \leq k$ 的矩阵 $\mathbf{B} \in \RR^{m \times n}$，截断 SVD $\mathbf{A}_k$ 在谱范数与 Frobenius 范数下均达到全局最小近似误差：

$$
\min_{\rank\left(\mathbf{B}\right) \leq k} \left\lVert \mathbf{A} - \mathbf{B} \right\rVert_2  = \left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_2 = \sigma_{k+1},
$$ {#eq-la-eym-2}

$$
\min_{\rank\left(\mathbf{B}\right) \leq k} \left\lVert \mathbf{A} - \mathbf{B} \right\rVert_{\mathrm{F}}  = \left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_{\mathrm{F}} = \sqrt{\sum_{i=k+1}^r \sigma_i^2}.
$$ {#eq-la-eym-f}
:::

::: proof
直接计算残差 $\displaystyle \mathbf{A} - \mathbf{A}_k = \sum_{i=k+1}^r \sigma_i \mathbf{u}_i \mathbf{v}_i^{\mathsf{T}}$，其非零奇异值恰好为 $\sigma_{k+1}, \dots, \sigma_r$，故立得 $\left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_2 = \sigma_{k+1}$ 与 $\displaystyle \left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_{\mathrm{F}}^2 = \sum_{i=k+1}^r \sigma_i^2$。以下证明任意 $\rank\left(\mathbf{B}\right) \leq k$ 的矩阵都不可能取得更小误差。

首先证谱范数下界 @ref(eq-la-eym-2)。由秩–零度定理，$\dim\left(\ker \mathbf{B}\right) = n - \rank\left(\mathbf{B}\right) \geq n - k$。考察由前 $k + 1$ 个右奇异向量张成的子空间 $V_{k+1} = \Span\left(\mathbf{v}_1, \dots, \mathbf{v}_{k+1}\right)$（维数 $k + 1$）。由维数公式：

$$
\dim\left(\ker \mathbf{B} \cap V_{k+1}\right) \geq \left(n - k\right) + \left(k + 1\right) - n = 1,
$$ {numbered=false}

故存在单位向量 $\mathbf{x} \in \ker \mathbf{B} \cap V_{k+1}$（满足 $\left\lVert \mathbf{x} \right\rVert_2 = 1$ 与 $\mathbf{B}\mathbf{x} = \mathbf{0}$）。将其展开为 $\displaystyle \mathbf{x} = \sum_{i=1}^{k+1} c_i \mathbf{v}_i$（$\displaystyle \sum_{i=1}^{k+1} c_i^2 = 1$），则

$$
\begin{aligned}
\left\lVert \mathbf{A} - \mathbf{B} \right\rVert_2^2 &\geq \left\lVert \left(\mathbf{A} - \mathbf{B}\right)\mathbf{x} \right\rVert_2^2 \\
  &= \left\lVert \mathbf{A}\mathbf{x} \right\rVert_2^2 \\
  &= \left\lVert \sum_{i=1}^{k+1} \sigma_i c_i \mathbf{u}_i \right\rVert_2^2 \\
  &= \sum_{i=1}^{k+1} \sigma_i^2 c_i^2 \\
  &\geq \sigma_{k+1}^2 \sum_{i=1}^{k+1} c_i^2 \\
  &= \sigma_{k+1}^2,
\end{aligned}
$$ {numbered=false}

开方即得 $\left\lVert \mathbf{A} - \mathbf{B} \right\rVert_2 \geq \sigma_{k+1}$。

再证 Frobenius 范数下界 @ref(eq-la-eym-f)。对任意 $j \geq 1$，记矩阵 $\mathbf{M}$ 的第 $j$ 大奇异值为 $\sigma_j\left(\mathbf{M}\right)$（当 $j > \rank\left(\mathbf{M}\right)$ 时约定为 $0$）。任取 $\rank\left(\mathbf{B}\right) \leq k$，令 $\mathbf{C} = \mathbf{A} - \mathbf{B}$。对任意 $i \in \left\{1, \dots, r - k\right\}$，取 $\mathbf{C}$ 的截断 SVD 记作 $\mathbf{C}_{i-1}$（秩不超过 $i - 1$），则 $\rank\left(\mathbf{B} + \mathbf{C}_{i-1}\right) \leq k + i - 1$。将刚证完的谱范数最优性应用于秩不超过 $k + i - 1$ 的矩阵 $\mathbf{B} + \mathbf{C}_{i-1}$，得到外尔奇异值不等式（Weyl's Inequality for Singular Values）：

$$
\begin{aligned}
\sigma_{k+i}\left(\mathbf{A}\right) &\leq \left\lVert \mathbf{A} - \left(\mathbf{B} + \mathbf{C}_{i-1}\right) \right\rVert_2 \\
  &= \left\lVert \mathbf{C} - \mathbf{C}_{i-1} \right\rVert_2 \\
  &= \sigma_i\left(\mathbf{C}\right) \\
  &= \sigma_i\left(\mathbf{A} - \mathbf{B}\right).
\end{aligned}
$$ {numbered=false}

将上述不等式对 $i = 1, \dots, r - k$ 平方求和，并利用 Frobenius 范数等于全体奇异值平方和的平方根，立得

$$
\begin{aligned}
\left\lVert \mathbf{A} - \mathbf{B} \right\rVert_{\mathrm{F}}^2 &= \sum_{i=1}^{\min\left(m, n\right)} \sigma_i\left(\mathbf{A} - \mathbf{B}\right)^2 \\
  &\geq \sum_{i=1}^{r-k} \sigma_i\left(\mathbf{A} - \mathbf{B}\right)^2 \\
  &\geq \sum_{i=1}^{r-k} \sigma_{k+i}\left(\mathbf{A}\right)^2 \\
  &= \sum_{j=k+1}^r \sigma_j^2 \\
  &= \left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_{\mathrm{F}}^2.
\end{aligned}
$$ {numbered=false}

两式均证毕。
:::

::: example {#ex-la-svd-approx title="删去哪一列代价最低？"}
在 @ref(ex-la-svd-axes) 中保留较大的奇异值 $3$，得到 $\mathbf M_1=\begin{bmatrix}0&0\\3&0\end{bmatrix}$。误差矩阵只剩右上角的 $-1$，谱范数和 Frobenius 范数都为 $1$。若反过来只保留第二列，误差变成 $3$。上面的定理还排除了所有其他秩一矩阵能把误差降到 $1$ 以下的可能。
:::

## 舒尔分解、若尔当标准形、极分解与非负分解 {#sec-la-other-decomp}

对于不可对角化的非对称方阵，矩阵理论提供了两种互补的三角化分解：偏重数值稳定性的舒尔分解，以及偏重代数极简性的若尔当标准形。

::: theorem {#thm-la-schur title="舒尔三角化定理（Schur Decomposition）"}
任意复方阵 $\mathbf{A} \in \CC^{n \times n}$ 均酉相似于一个上三角矩阵：存在酉矩阵 $\mathbf{Q} \in \CC^{n \times n}$（$\mathbf{Q}^{\mathrm{H}} \mathbf{Q} = \mathbf{I}_n$）与上三角矩阵 $\mathbf{T} \in \CC^{n \times n}$，使得

$$
\mathbf{A} = \mathbf{Q} \mathbf{T} \mathbf{Q}^{\mathrm{H}},
$$ {#eq-la-schur}

且 $\mathbf{T}$ 的主对角线元素恰好为 $\mathbf{A}$ 的全部特征值。
:::

@ref(thm-la-schur) 的证明与实对称谱@ref(thm-la-spectral) 完全平行：任取 $\mathbf{A}$ 的一个单位特征向量 $\mathbf{q}_1$，扩充为 $\CC^n$ 的标准正交基构成酉矩阵 $\mathbf{Q}_1 = \left[\mathbf{q}_1, \mathbf{U}_1\right]$，则 $\mathbf{Q}_1^{\mathrm{H}} \mathbf{A} \mathbf{Q}_1$ 的第一列在 $\left(\lambda_1, \mathbf{0}^{\mathsf{T}}\right)^{\mathsf{T}}$ 处已呈上三角分块（区别仅在于非对称时右上块未必为零），随后对右下 $\left(n - 1\right)$ 阶子块施数学归纳法即可。对实方阵，若要求全部在实数域内分解，可得实舒尔分解 $\mathbf{A} = \mathbf{Q} \mathbf{T} \mathbf{Q}^{\mathsf{T}}$，其中 $\mathbf{Q}$ 实正交，$\mathbf{T}$ 为主对角线由 $1 \times 1$ 实特征值块和对应共轭复特征值对的 $2 \times 2$ 块组成的准上三角矩阵。正因为舒尔分解采用酉变换（条件数为 $1$），它成为数值线性代数中 QR 算法求特征值的标准目标形式。

在纯代数理论与线性常微分方程研究中，面对不可对角化的复线性算子（几何重数小于代数重数），我们需要将普通特征向量推广为**广义特征向量**，从而将全空间彻底拆解为相互独立的不变子块[@axler-ladw]。

::: theorem {#thm-la-gen-eigenspace title="幂零算子与广义特征空间分解定理"}
设 $V$ 为 $n$ 维复向量空间，$T \colon V \to V$ 为线性算子，互异特征值为 $\lambda_1, \dots, \lambda_m \in \CC$。定义 $\lambda$ 对应的**广义特征空间（Generalized Eigenspace）**为 $G\left(\lambda, T\right) = \left\{\mathbf{v} \in V \mid \exists k \geq 1,\; \left(T - \lambda I\right)^k \mathbf{v} = \mathbf{0}\right\}$。则：

1. **幂零算子界**：若算子 $N$ 幂零（存在 $k \geq 1$ 使 $N^k = 0$），则必有 $N^n = 0$，且 $N$ 仅有 $0$ 为特征值，在某组基下呈严格上三角矩阵；一般算子满足直和分解 $V = \ker\left(T^n\right) \oplus \im\left(T^n\right)$；
2. **广义特征空间分解**：每个广义特征空间满足 $G\left(\lambda_k, T\right) = \ker\left(\left(T - \lambda_k I\right)^n\right)$，且全空间唯一分解为 $T$-不变直和

$$
V = G\left(\lambda_1, T\right) \oplus G\left(\lambda_2, T\right) \oplus \dots \oplus G\left(\lambda_m, T\right),
$$ {#eq-la-gen-eigenspace}

其中 $\dim\left(G\left(\lambda_k, T\right)\right) = d_k$ 恰好等于特征值 $\lambda_k$ 的代数重数，而限制算子 $\left.\left(T - \lambda_k I\right)\right\rvert_{G\left(\lambda_k, T\right)}$ 为幂零算子。
:::

@ref(thm-la-gen-eigenspace) 直接给出凯莱–哈密顿定理（@ref(thm-la-cayley-hamilton)）的另一条无需行列式与舒尔分解的纯算子证明：特征多项式 $\displaystyle p_T\left(z\right) = \prod_{k=1}^m \left(z - \lambda_k\right)^{d_k}$ 作用在每个 $G\left(\lambda_k, T\right)$ 上时，因幂零算子满足 $\left(T - \lambda_k I\right)^{d_k}\rvert_{G\left(\lambda_k, T\right)} = 0$，故 $p_T\left(T\right)$ 在全部直和分量上均为零。进一步在每个幂零子块中选取极大循环链基，若允许一般可逆相似变换 $\mathbf{A} = \mathbf{P} \mathbf{J} \mathbf{P}^{-1}$，便得到任意复方阵的若尔当标准形（Jordan Canonical Form），其中 $\mathbf{J} = \diag\left(\mathbf{J}_{k_1}\left(\lambda_1\right), \dots, \mathbf{J}_{k_s}\left(\lambda_s\right)\right)$ 由若干如下结构的若尔当块构成：

$$
\mathbf{J}_k\left(\lambda\right) = \begin{bmatrix}
    \lambda & 1 & & \\
    & \lambda & \ddots & \\
    & & \ddots & 1 \\
    & & & \lambda
  \end{bmatrix}.
$$ {numbered=false}

每个特征值 $\lambda$ 对应的若尔当块个数等于其几何重数，所有对应块尺寸之和等于其代数重数。虽然若尔当标准形完整刻画了复方阵的相似不变量，但次对角线的 $1$ 对微小元素扰动极度敏感（可能使重特征值分裂并改变块结构），故实际数值软件从不直接计算若尔当形。

此外，在连续介质力学与机器学习中还有两类重要分解：

- 极分解（Polar Decomposition）：仿照复数的极坐标 $z = \mathrm{e}^{\mathrm{i}\theta} r$，任意方阵可分解为 $\mathbf{A} = \mathbf{Q} \mathbf{H}$，其中 $\mathbf{Q}$ 正交、$\mathbf{H} = \left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)^{1/2} \succeq \mathbf{0}$（由 SVD $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$ 直接构造 $\mathbf{Q} = \mathbf{U} \mathbf{V}^{\mathsf{T}}$、$\mathbf{H} = \mathbf{V}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$）。它将任意形变唯一拆解为沿正交主轴的纯拉伸变形 $\mathbf{H}$ 与刚体旋转/反射 $\mathbf{Q}$，广泛用于弹性力学与计算机动画。
- 非负矩阵分解（Non-negative Matrix Factorization, NMF）：对元素非负的数据矩阵 $\mathbf{A} \in \RR_{\geq 0}^{m \times n}$，寻求低秩非负因子 $\mathbf{W} \in \RR_{\geq 0}^{m \times k}$ 与 $\mathbf{H} \in \RR_{\geq 0}^{k \times n}$ 使 $\mathbf{A} \approx \mathbf{W} \mathbf{H}$。由于禁止负号抵消，NMF 自动学习出「局部叠加」的语义基（如文本主题词或人脸五官部件），但该优化问题非凸，一般通过交替最小二乘或乘法更新求解局部最优。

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

::: exercise {#ex-la-svd-check title="同一个变换的三个尺度"}
沿用 @ref(ex-la-svd-axes)，求单位向量经 $\mathbf M$ 变换后的最大和最小长度。单位正方形的面积放大几倍？
:::

::: solution {fold="closed"}
长度平方为 $9x^2+y^2=1+8x^2$，故长度在 $1$ 与 $3$ 之间，两端分别由纵轴与横轴上的单位向量取得。面积因子为两个奇异值之积 $3$，也等于行列式的绝对值。
:::

