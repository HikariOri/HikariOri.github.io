---
id: ch-ma-psd-perturbation
title: "正定矩阵、矩阵不等式与扰动理论"
---

# 正定矩阵、矩阵不等式与扰动理论

正定矩阵将实数轴上的正负符号与大小偏序推广至矩阵空间，是凸优化、概率统计、控制理论与理论物理的核心研究对象；矩阵不等式精确刻画谱、奇异值、迹与行列式之间的深层制约；而矩阵扰动理论则定量回答当输入矩阵存在测量或舍入误差时，逆矩阵、线性方程解、特征值及特征子空间如何响应[@horn-johnson-matrix; @golub-vanloan]。

## 正定矩阵、Loewner 偏序与舒尔补 {#sec-ma-psd-schur}

### 二次型、正定性判据与 Gram 矩阵

对于埃尔米特矩阵 $\mathbf{A} \in \CC^{n \times n}$，实值函数 $q\left(\mathbf{x}\right) \coloneqq \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x}$ 称为埃尔米特二次型（实数情形写作 $\displaystyle q\left(\mathbf{x}\right) = \mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x} = \sum_{i,j} a_{ij} x_i x_j$，实对称二次型定性基础见 @ref(sec-la-quadratic) 与 @ref(def-la-definiteness)）。对于任意一般实方阵 $\mathbf{B}$，总可唯一拆分为对称部分与反对称部分之和 $\mathbf{B} = \frac{1}{2}\left(\mathbf{B} + \mathbf{B}^{\mathsf{T}}\right) + \frac{1}{2}\left(\mathbf{B} - \mathbf{B}^{\mathsf{T}}\right)$；由于反对称部分恒满足 $\mathbf{x}^{\mathsf{T}}\mathbf{K}\mathbf{x} = 0$，故实二次型完全由对称部分决定。依据二次型的符号特征，埃尔米特矩阵划分为五类，汇总于@ref(tab-ma-definiteness)。几何上，正定矩阵对应向上严格开口的碗状抛物面，而不定矩阵对应鞍点曲面。

::: table {#tab-ma-definiteness caption="埃尔米特矩阵的正定性分类与谱刻画"}
| **类型** | **二次型定义** | **特征值条件** |
| --- | --- | --- |
| 正定（Positive Definite，$\mathbf{A} \succ \mathbf{0}$） | $\forall\,\mathbf{x} \neq \mathbf{0},\; \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} > 0$ | 全部特征值严格为正 |
| 半正定（Positive Semidefinite，$\mathbf{A} \succeq \mathbf{0}$） | $\forall\,\mathbf{x},\; \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} \geq 0$ | 全部特征值非负 |
| 负定（Negative Definite，$\mathbf{A} \prec \mathbf{0}$） | $\forall\,\mathbf{x} \neq \mathbf{0},\; \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} < 0$ | 全部特征值严格为负 |
| 半负定（Negative Semidefinite，$\mathbf{A} \preceq \mathbf{0}$） | $\forall\,\mathbf{x},\; \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} \leq 0$ | 全部特征值非正 |
| 不定（Indefinite） | 二次型可取正值亦可取负值 | 同时存在正特征值与负特征值 |
:::

::: theorem {#thm-ma-pd-criteria title="埃尔米特正定矩阵的等价刻画与 Sylvester 判据"}
设 $\mathbf{A} \in \CC^{n \times n}$ 为埃尔米特矩阵，则以下五个命题等价：

1. $\mathbf{A}$ 正定，即对任意非零向量 $\mathbf{x} \in \CC^n$ 有 $\mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} > 0$；
2. $\mathbf{A}$ 的所有特征值均严格大于零，等价地 $\lambda_{\min}\left(\mathbf{A}\right) > 0$；
3. Sylvester 判据（实对称情形见 @ref(thm-la-sylvester)）：$\mathbf{A}$ 的所有 $n$ 个顺序主子式（Leading Principal Minors）$\Delta_1, \Delta_2, \dots, \Delta_n$ 均严格大于零；
4. 存在可逆矩阵 $\mathbf{B} \in \CC^{n \times n}$ 使得 $\mathbf{A} = \mathbf{B}^{\mathrm{H}}\mathbf{B}$；
5. $\mathbf{A}$ 存在唯一的对角元严格为正的下三角 Cholesky 分解（@ref(thm-la-cholesky)）$\mathbf{A} = \mathbf{L}\mathbf{L}^{\mathrm{H}}$。
:::

::: proof
由埃尔米特矩阵的酉对角化，正定性等价于全部特征值为正。对 @ref(thm-la-sylvester) 的消元证明将转置换成共轭转置，得到顺序主子式判据与正主元分解 $A=LDL^{\mathrm H}$。把 $\sqrt D$ 并入 $L$ 即得 Cholesky 因子。若有两个这样的因子，它们的商为正对角元的下三角酉矩阵，只能是单位矩阵。取因子的共轭转置为 $B$ 即得第 4 条，反向由 $x^{\mathrm H}Ax=\left\lVert Bx\right\rVert^2$ 得证。
:::

::: remark
对于二阶实对称矩阵 $\left[\begin{smallmatrix} a & b \\ b & c \end{smallmatrix}\right]$，Sylvester 判据退化为 $a > 0$ 且 $ac - b^2 > 0$。但必须格外注意：判定矩阵半正定（$\mathbf{A} \succeq \mathbf{0}$）时，不能只检查顺序主子式非负，而必须要求全部 $2^n - 1$ 个主子式均非负！例如 $\left[\begin{smallmatrix} 0 & 0 \\ 0 & -1 \end{smallmatrix}\right]$ 的两个顺序主子式均为 $0 \geq 0$，但该矩阵显然半负定而非半正定。
:::

对任意矩形矩阵 $\mathbf{X} \in \CC^{m \times n}$，其 Gram 矩阵 $\mathbf{G} \coloneqq \mathbf{X}^{\mathrm{H}}\mathbf{X}$ 恒满足 $\mathbf{x}^{\mathrm{H}}\mathbf{G}\mathbf{x} = \left\lVert \mathbf{X}\mathbf{x} \right\rVert_2^2 \geq 0$，故必为半正定矩阵 $\mathbf{X}^{\mathrm{H}}\mathbf{X} \succeq \mathbf{0}$，其元素 $G_{ij} = \mathbf{x}_i^{\mathrm{H}}\mathbf{x}_j$ 记录列向量间的两两内积，且 $\ker\left(\mathbf{X}^{\mathrm{H}}\mathbf{X}\right) = \ker\left(\mathbf{X}\right)$。反之，任一半正定矩阵 $\mathbf{A} = \mathbf{U}\boldsymbol{\Lambda}\mathbf{U}^{\mathrm{H}}$ 均可写成 $\mathbf{X}^{\mathrm{H}}\mathbf{X}$（取 $\mathbf{X} = \boldsymbol{\Lambda}^{1/2}\mathbf{U}^{\mathrm{H}}$），从而 Gram 矩阵刻画了全部半正定矩阵，在核方法、协方差估计、距离几何与高斯过程中居于基础地位。

### Loewner 偏序、Sylvester 惯性定律与舒尔补

在全体 $n$ 阶埃尔米特矩阵空间上，通过半正定锥可诱导一种非逐元素的偏序关系，称为 Loewner 偏序（Loewner Order）：

$$
\mathbf{A} \succeq \mathbf{B} \iff \mathbf{A} - \mathbf{B} \succeq \mathbf{0}, \qquad
  \mathbf{A} \succ \mathbf{B} \iff \mathbf{A} - \mathbf{B} \succ \mathbf{0}.
$$ {numbered=false}

显然 $\mathbf{A} \succeq \mathbf{B}$ 等价于对所有向量 $\mathbf{x}$ 有 $\mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} \geq \mathbf{x}^{\mathrm{H}}\mathbf{B}\mathbf{x}$。由 Courant–Fischer 定理（@ref(thm-ma-courant-fischer)）立知，若 $\mathbf{A} \succeq \mathbf{B}$，则对应降序特征值逐个满足 $\lambda_k\left(\mathbf{A}\right) \geq \lambda_k\left(\mathbf{B}\right)$。

::: proposition {#prop-ma-loewner title="Loewner 偏序的合同保持性与求逆逆序律"}
设 $\mathbf{A}, \mathbf{B} \in \CC^{n \times n}$ 为埃尔米特矩阵，则：

1. 合同保序性：若 $\mathbf{A} \succeq \mathbf{B}$，则对任意矩阵 $\mathbf{C} \in \CC^{n \times m}$ 成立 $\mathbf{C}^{\mathrm{H}}\mathbf{A}\mathbf{C} \succeq \mathbf{C}^{\mathrm{H}}\mathbf{B}\mathbf{C}$；

2. 求逆逆序律：若 $\mathbf{A} \succeq \mathbf{B} \succ \mathbf{0}$，则

$$
\mathbf{A}^{-1} \preceq \mathbf{B}^{-1}.
$$ {#eq-ma-loewner-inv}
:::

::: proof
第一条由 $\mathbf{y}^{\mathrm{H}}\mathbf{C}^{\mathrm{H}}\left(\mathbf{A} - \mathbf{B}\right)\mathbf{C}\mathbf{y} = \left(\mathbf{C}\mathbf{y}\right)^{\mathrm{H}}\left(\mathbf{A} - \mathbf{B}\right)\left(\mathbf{C}\mathbf{y}\right) \geq 0$ 直接得证。对第二条，用 $\mathbf{C} = \mathbf{B}^{-1/2}$ 对 $\mathbf{A} \succeq \mathbf{B}$ 作合同变换得 $\mathbf{M} \coloneqq \mathbf{B}^{-1/2}\mathbf{A}\mathbf{B}^{-1/2} \succeq \mathbf{I}$。因 $\mathbf{M}$ 为埃尔米特矩阵且全部特征值不小于 $1$，其逆矩阵 $\mathbf{M}^{-1} = \mathbf{B}^{1/2}\mathbf{A}^{-1}\mathbf{B}^{1/2}$ 的全部特征值均不超过 $1$，即 $\mathbf{B}^{1/2}\mathbf{A}^{-1}\mathbf{B}^{1/2} \preceq \mathbf{I}$。再以 $\mathbf{B}^{-1/2}$ 合同变换回原空间，即得 $\mathbf{A}^{-1} \preceq \mathbf{B}^{-1}$。
:::

由于矩阵乘法不交换，绝不能将实数单调性机械照搬到 Loewner 偏序上。例如，尽管 $\mathbf{A} = \left[\begin{smallmatrix} 2 & 1 \\ 1 & 2 \end{smallmatrix}\right] \succeq \mathbf{B} = \left[\begin{smallmatrix} 1 & 1 \\ 1 & 2 \end{smallmatrix}\right] \succ \mathbf{0}$，但直接计算得 $\mathbf{A}^2 - \mathbf{B}^2 = \left[\begin{smallmatrix} 3 & 1 \\ 1 & 0 \end{smallmatrix}\right]$，其行列式为 $-1 < 0$，故 $\mathbf{A}^2 \succeq \mathbf{B}^2$ 并不成立！

合同变换与正定性之间最深刻的桥梁是 Sylvester 惯性定律与舒尔补定理[@horn-johnson-matrix]。记埃尔米特矩阵 $\mathbf{A}$ 的惯性指数（Inertia）为三元组 $\operatorname{In}\left(\mathbf{A}\right) \coloneqq \left(n_+, n_-, n_0\right)$，分别表示其正、负、零特征值的个数。

::: theorem {#thm-ma-inertia-schur title="Sylvester 惯性定律与舒尔补半正定判据"}
1. （Sylvester 惯性定律）设 $\mathbf{A} \in \CC^{n \times n}$ 为埃尔米特矩阵，$\mathbf{P} \in \CC^{n \times n}$ 非奇异，则合同变换保持惯性指数不变：

$$
\operatorname{In}\left(\mathbf{P}^{\mathrm{H}}\mathbf{A}\mathbf{P}\right) = \operatorname{In}\left(\mathbf{A}\right).
$$ {#eq-ma-inertia}

2. （舒尔补定理）设分块矩阵 $\mathbf{M} = \left[\begin{smallmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{C} & \mathbf{D} \end{smallmatrix}\right]$ 中 $\mathbf{A}$ 可逆，定义 $\mathbf{A}$ 的舒尔补为 $\mathbf{S} \coloneqq \mathbf{D} - \mathbf{C}\mathbf{A}^{-1}\mathbf{B}$。则 $\det\left(\mathbf{M}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{S}\right)$；当 $\mathbf{S}$ 亦可逆时，分块逆矩阵为

$$
\mathbf{M}^{-1} = \begin{bmatrix}
        \mathbf{A}^{-1} + \mathbf{A}^{-1}\mathbf{B}\mathbf{S}^{-1}\mathbf{C}\mathbf{A}^{-1} & -\mathbf{A}^{-1}\mathbf{B}\mathbf{S}^{-1} \\
        -\mathbf{S}^{-1}\mathbf{C}\mathbf{A}^{-1} & \mathbf{S}^{-1}
      \end{bmatrix}.
$$ {#eq-ma-block-inv}

特别地，若 $\mathbf{M} = \left[\begin{smallmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{B}^{\mathrm{H}} & \mathbf{D} \end{smallmatrix}\right]$ 为埃尔米特矩阵且 $\mathbf{A} \succ \mathbf{0}$，则成立惯性可加式 $\operatorname{In}\left(\mathbf{M}\right) = \operatorname{In}\left(\mathbf{A}\right) + \operatorname{In}\left(\mathbf{D} - \mathbf{B}^{\mathrm{H}}\mathbf{A}^{-1}\mathbf{B}\right)$，从而

$$
\mathbf{M} \succeq \mathbf{0} \iff \mathbf{D} - \mathbf{B}^{\mathrm{H}}\mathbf{A}^{-1}\mathbf{B} \succeq \mathbf{0}, \qquad
        \mathbf{M} \succ \mathbf{0} \iff \mathbf{D} - \mathbf{B}^{\mathrm{H}}\mathbf{A}^{-1}\mathbf{B} \succ \mathbf{0}.
$$ {#eq-ma-schur-psd}
:::

::: proof
第一部分可由 Courant–Fischer 定理或子空间维数交集论证：若 $\mathbf{P}^{\mathrm{H}}\mathbf{A}\mathbf{P}$ 的正惯性指数严格大于 $\mathbf{A}$ 的正惯性指数，则 $\mathbf{P}$ 将 $\mathbf{P}^{\mathrm{H}}\mathbf{A}\mathbf{P}$ 的正特征子空间映入 $\CC^n$ 后必与 $\mathbf{A}$ 的非正特征子空间有非零交集，导出矛盾；对负惯性指数与零度同理。

  对第二部分，令可逆分块三角矩阵 $\mathbf{L} = \left[\begin{smallmatrix} \mathbf{I} & \mathbf{0} \\ -\mathbf{B}^{\mathrm{H}}\mathbf{A}^{-1} & \mathbf{I} \end{smallmatrix}\right]$，直接相乘得合同对角化

$$
\mathbf{L}\mathbf{M}\mathbf{L}^{\mathrm{H}} = \begin{bmatrix} \mathbf{A} & \mathbf{0} \\ \mathbf{0} & \mathbf{D} - \mathbf{B}^{\mathrm{H}}\mathbf{A}^{-1}\mathbf{B} \end{bmatrix}.
$$ {numbered=false}

  结合 Sylvester 惯性定律立得惯性可加式与充要判据 @ref(eq-ma-schur-psd)。
:::

在凸优化与控制理论中，舒尔补可将非线性二次分数约束等价转化为线性矩阵不等式（LMI）。例如，当 $\mathbf{A} \succ \mathbf{0}$ 时，约束 $t \geq \mathbf{x}^{\mathsf{T}}\mathbf{A}^{-1}\mathbf{x}$ 严格等价于

$$
\begin{bmatrix} \mathbf{A} & \mathbf{x} \\ \mathbf{x}^{\mathsf{T}} & t \end{bmatrix} \succeq \mathbf{0},
$$ {numbered=false}

从而能直接纳入半正定规划（SDP）求解框架。此外，在多元正态分布中，条件协方差矩阵 $\boldsymbol{\Sigma}_{22 \mid 1} = \boldsymbol{\Sigma}_{22} - \boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{\Sigma}_{12}$ 正是联合协方差矩阵的舒尔补。

## 经典矩阵不等式、主序与算子函数 {#sec-ma-inequalities}

### Cauchy–Schwarz、Weyl、交错定理与 Hadamard 不等式

在 Frobenius 内积 $\left\langle \mathbf{A}, \mathbf{B} \right\rangle_{\mathrm{F}} = \tr\left(\mathbf{A}^{\mathrm{H}}\mathbf{B}\right)$ 下，立即得到矩阵 Cauchy–Schwarz 不等式

$$
\left\lvert \tr\left(\mathbf{A}^{\mathrm{H}}\mathbf{B}\right) \right\rvert \leq \left\lVert \mathbf{A} \right\rVert_{\mathrm{F}}\left\lVert \mathbf{B} \right\rVert_{\mathrm{F}},
$$ {numbered=false}

等号成立当且仅当 $\mathbf{A}, \mathbf{B}$ 线性相关。对于半正定矩阵 $\mathbf{M} \succeq \mathbf{0}$，定义半内积 $\left\langle \mathbf{x}, \mathbf{y} \right\rangle_{\mathbf{M}} = \mathbf{x}^{\mathrm{H}}\mathbf{M}\mathbf{y}$，亦有 $\left\lvert \mathbf{x}^{\mathrm{H}}\mathbf{M}\mathbf{y} \right\rvert^2 \leq \left(\mathbf{x}^{\mathrm{H}}\mathbf{M}\mathbf{x}\right)\left(\mathbf{y}^{\mathrm{H}}\mathbf{M}\mathbf{y}\right)$。

对于埃尔米特矩阵之和与主子矩阵的特征值定位，Courant–Fischer 极小极大定理直接导出两大基石性不等式[@horn-johnson-matrix]。

::: theorem {#thm-ma-weyl-interlacing title="Weyl 特征值不等式与 Cauchy 特征值交错定理"}
以下设埃尔米特矩阵的特征值均按降序排列 $\lambda_1 \geq \lambda_2 \geq \dots \geq \lambda_n$。

1. （Weyl 不等式）设 $\mathbf{A}, \mathbf{B} \in \CC^{n \times n}$ 为埃尔米特矩阵，则对满足 $i + j - 1 \leq n$ 的任意正整数 $i, j$，成立

$$
\lambda_{i+j-1}\left(\mathbf{A} + \mathbf{B}\right) \leq \lambda_i\left(\mathbf{A}\right) + \lambda_j\left(\mathbf{B}\right).
$$ {#eq-ma-weyl-gen}

特别地，对任意 $k \in \left\{1, \dots, n\right\}$ 与埃尔米特扰动 $\mathbf{E}$，有

$$
\lambda_k\left(\mathbf{A}\right) + \lambda_{\min}\left(\mathbf{E}\right)
        \leq \lambda_k\left(\mathbf{A} + \mathbf{E}\right)
        \leq \lambda_k\left(\mathbf{A}\right) + \lambda_{\max}\left(\mathbf{E}\right), \qquad
        \left\lvert \lambda_k\left(\mathbf{A} + \mathbf{E}\right) - \lambda_k\left(\mathbf{A}\right) \right\rvert \leq \left\lVert \mathbf{E} \right\rVert_2.
$$ {#eq-ma-weyl-pert}

2. （Cauchy 交错定理）设 $\mathbf{A} \in \CC^{n \times n}$ 为埃尔米特矩阵，$\mathbf{B} \in \CC^{\left(n-1\right) \times \left(n-1\right)}$ 是删去 $\mathbf{A}$ 的同一行与同一列所得的主子矩阵，则二者的特征值严格交错：

$$
\lambda_1\left(\mathbf{A}\right) \geq \lambda_1\left(\mathbf{B}\right) \geq \lambda_2\left(\mathbf{A}\right) \geq \dots \geq \lambda_{n-1}\left(\mathbf{B}\right) \geq \lambda_n\left(\mathbf{A}\right).
$$ {#eq-ma-interlacing}
:::

::: proof
对 Weyl 不等式，取 $\mathbf{A}$ 对应 $\lambda_i, \dots, \lambda_n$ 的特征子空间 $U$（维数 $n - i + 1$）以及 $\mathbf{B}$ 对应 $\lambda_j, \dots, \lambda_n$ 的特征子空间 $V$（维数 $n - j + 1$）。设 $W = U \cap V$，则 $\dim\left(W\right) \geq n - i - j + 2 = n - \left(i + j - 1\right) + 1$。由 Courant–Fischer 定理的第二形式，

$$
\lambda_{i+j-1}\left(\mathbf{A} + \mathbf{B}\right)
    \leq \max_{\substack{\mathbf{x} \in W \\ \left\lVert \mathbf{x} \right\rVert_2 = 1}} \left(\mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} + \mathbf{x}^{\mathrm{H}}\mathbf{B}\mathbf{x}\right)
    \leq \lambda_i\left(\mathbf{A}\right) + \lambda_j\left(\mathbf{B}\right).
$$ {numbered=false}

  取 $j = 1$ 得右半界；对 $\mathbf{A} = \left(\mathbf{A} + \mathbf{E}\right) + \left(-\mathbf{E}\right)$ 应用右半界得左半界，结合 $\max\left(\left\lvert \lambda_{\min}\left(\mathbf{E}\right) \right\rvert, \left\lvert \lambda_{\max}\left(\mathbf{E}\right) \right\rvert\right) = \left\lVert \mathbf{E} \right\rVert_2$ 即证@ref(eq-ma-weyl-pert)。

  对 Cauchy 交错定理，不失一般性设 $\mathbf{B}$ 位于 $\mathbf{A}$ 左上角，将 $\CC^{n-1}$ 等距嵌入为 $H \coloneqq \left\{\left(\mathbf{y}^{\mathsf{T}}, 0\right)^{\mathsf{T}} \mid \mathbf{y} \in \CC^{n-1}\right\} \subseteq \CC^n$。由 Courant–Fischer 定理，

$$
\lambda_i\left(\mathbf{B}\right)
    = \max_{\substack{S \subseteq H \\ \dim S = i}} \min_{\substack{\mathbf{x} \in S \\ \left\lVert \mathbf{x} \right\rVert_2 = 1}} \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x}
    \leq \max_{\dim S = i} \min_{\substack{\mathbf{x} \in S \\ \left\lVert \mathbf{x} \right\rVert_2 = 1}} \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x}
    = \lambda_i\left(\mathbf{A}\right).
$$ {numbered=false}

  同理，对 $-\mathbf{A}$ 与 $-\mathbf{B}$ 应用上式即得 $\lambda_i\left(\mathbf{B}\right) \geq \lambda_{i+1}\left(\mathbf{A}\right)$。
:::

Weyl 不等式表明埃尔米特矩阵的特征值具有极佳的扰动稳定性：任何埃尔米特扰动 $\mathbf{E}$ 对每个特征值的偏移量都不超过扰动谱范数 $\left\lVert \mathbf{E} \right\rVert_2$。Cauchy 交错定理的几何分布示意如@ref(fig-ma-interlacing) 所示，广泛应用于图谱理论、主子矩阵特征值估计与降维分析。

![Cauchy 特征值交错定理示意：(n - 1) 阶主子矩阵 B 的特征值严格嵌入原矩阵 A 相邻特征值构成的闭区间中](../assets/figures/fig-ma-interlacing.svg) {#fig-ma-interlacing caption="Cauchy 特征值交错定理示意：(n - 1) 阶主子矩阵 B 的特征值严格嵌入原矩阵 A 相邻特征值构成的闭区间中"}

::: proposition {#prop-ma-hadamard title="Hadamard 行列式不等式"}
设 $\mathbf{A} = \left[\mathbf{a}_1, \dots, \mathbf{a}_n\right] \in \CC^{n \times n}$，则

$$
\left\lvert \det\left(\mathbf{A}\right) \right\rvert \leq \prod_{j=1}^{n} \left\lVert \mathbf{a}_j \right\rVert_2.
$$ {#eq-ma-hadamard-gen}

  特别地，若 $\mathbf{H} = \left(h_{ij}\right) \in \CC^{n \times n}$ 为埃尔米特半正定矩阵，则

$$
\det\left(\mathbf{H}\right) \leq \prod_{i=1}^{n} h_{ii}.
$$ {#eq-ma-hadamard-psd}
:::

::: proof
若 $\mathbf{A}$ 奇异则@ref(eq-ma-hadamard-gen)平凡。设 $\mathbf{A}$ 非奇异，作 QR 分解 $\mathbf{A} = \mathbf{Q}\mathbf{R}$，因 $\mathbf{Q}$ 酉矩阵故 $\displaystyle \left\lvert \det\left(\mathbf{A}\right) \right\rvert = \prod_{j=1}^{n}\left\lvert r_{jj} \right\rvert$；又因各列满足 $\displaystyle \left\lVert \mathbf{a}_j \right\rVert_2^2 = \left\lVert \mathbf{r}_j \right\rVert_2^2 = \sum_{i=1}^{j}\left\lvert r_{ij} \right\rvert^2 \geq \left\lvert r_{jj} \right\rvert^2$，连乘即证@ref(eq-ma-hadamard-gen)。对半正定矩阵 $\mathbf{H} = \mathbf{B}^{\mathrm{H}}\mathbf{B}$，注意到 $h_{ii} = \left\lVert \mathbf{b}_i \right\rVert_2^2$ 且 $\det\left(\mathbf{H}\right) = \left\lvert \det\left(\mathbf{B}\right) \right\rvert^2$，立即导出@ref(eq-ma-hadamard-psd)。
:::

几何上，Hadamard 不等式表明平行多面体的体积不超过各棱长之积，仅当列向量两两正交（或含零列）时取等号；在统计意义上，它说明在固定各变量边际方差时，变量间的相关性永远不会增大协方差矩阵的广义方差 $\det\left(\boldsymbol{\Sigma}\right)$。

### von Neumann 迹不等式、主序理论与算子函数

::: theorem {#thm-ma-von-neumann title="von Neumann 迹不等式"}
设 $\mathbf{A}, \mathbf{B} \in \CC^{m \times n}$，二者的奇异值分别按降序排列为 $\sigma_1\left(\mathbf{A}\right) \geq \dots \geq \sigma_q\left(\mathbf{A}\right)$ 与 $\sigma_1\left(\mathbf{B}\right) \geq \dots \geq \sigma_q\left(\mathbf{B}\right)$（$q = \min\left(m, n\right)$），则

$$
\left\lvert \tr\left(\mathbf{A}^{\mathrm{H}}\mathbf{B}\right) \right\rvert \leq \sum_{i=1}^{q} \sigma_i\left(\mathbf{A}\right)\sigma_i\left(\mathbf{B}\right).
$$ {#eq-ma-von-neumann}

  由此立得核范数与谱范数互为对偶范数：

$$
\left\lVert \mathbf{A} \right\rVert_* = \max_{\left\lVert \mathbf{B} \right\rVert_2 \leq 1} \operatorname{Re}\tr\left(\mathbf{B}^{\mathrm{H}}\mathbf{A}\right).
$$ {numbered=false}
:::

::: proof
写出两矩阵的奇异值分解 $A=\sum_i a_i u_i v_i^{\mathrm H}$、$B=\sum_j b_j x_j y_j^{\mathrm H}$。展开迹并用三角不等式，左端不超过 $\sum_{i,j}a_i b_j c_{ij}$，其中 $c_{ij}=\left|u_i^{\mathrm H}x_j\right|\left|v_i^{\mathrm H}y_j\right|$。由柯西–施瓦茨不等式和向量组的正交归一性，$C$ 每行、每列之和均不超过 $1$，故左上角 $k\times l$ 子块的元素和至多为 $\min\left(k,l\right)$。

令 $a_{q+1}=b_{q+1}=0$，写 $a_i=\sum_{k=i}^q\left(a_k-a_{k+1}\right)$，对 $b_j$ 同理。代入上界后，各子块元素和的系数均非负。将 $C$ 换成单位矩阵时每个子块都达到上述上界，故原式不超过 $\sum_i a_i b_i$。若 $\left\lVert B\right\rVert_2\le1$，则 $b_i\le1$，取 $B=\sum_i u_i v_i^{\mathrm H}$ 即达核范数上界。
:::

当 $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathrm{H}}$ 时，取 $\mathbf{B} = \mathbf{U}\mathbf{I}_{m \times n}\mathbf{V}^{\mathrm{H}}$ 满足 $\left\lVert \mathbf{B} \right\rVert_2 = 1$ 且 $\displaystyle \tr\left(\mathbf{B}^{\mathrm{H}}\mathbf{A}\right) = \sum_{i}\sigma_i\left(\mathbf{A}\right) = \left\lVert \mathbf{A} \right\rVert_*$，从而达到对偶上界。von Neumann 迹不等式是低秩矩阵优化、核范数次梯度刻画与正交 Procrustes 问题的核心工具。

在刻画向量分量的均匀程度与特征值分布时，主序理论（Majorization）提供了简洁而强有力的框架。设 $\mathbf{x}, \mathbf{y} \in \RR^n$ 的分量按降序重排后记作 $x_1^\downarrow \geq \dots \geq x_n^\downarrow$ 与 $y_1^\downarrow \geq \dots \geq y_n^\downarrow$。若对一切 $k = 1, \dots, n - 1$ 成立部分和不等式 $\displaystyle \sum_{i=1}^{k} x_i^\downarrow \leq \sum_{i=1}^{k} y_i^\downarrow$，且总和相等 $\displaystyle \sum_{i=1}^{n} x_i^\downarrow = \sum_{i=1}^{n} y_i^\downarrow$，则称 $\mathbf{x}$ 被 $\mathbf{y}$ 主序控制，记作 $\mathbf{x} \prec \mathbf{y}$。直观上，$\mathbf{x}$ 比 $\mathbf{y}$ 分布得更加均匀，例如 $\left(2, 2, 2\right) \prec \left(4, 1, 1\right)$。著名的 Schur–Horn 定理指出：任意埃尔米特矩阵 $\mathbf{A}$ 的对角元向量必然被其特征值向量主序控制，即

$$
\diag\left(\mathbf{A}\right) \prec \boldsymbol{\lambda}\left(\mathbf{A}\right),
$$ {numbered=false}

并且反之对任意满足 $\mathbf{d} \prec \boldsymbol{\lambda}$ 的实向量对，总存在以 $\boldsymbol{\lambda}$ 为谱、以 $\mathbf{d}$ 为对角元的埃尔米特矩阵。

进一步地，在 Loewner 偏序下可将实函数的单调性与凸性推广到矩阵算子函数：若对一切同阶埃尔米特矩阵满足 $\mathbf{A} \preceq \mathbf{B} \implies f\left(\mathbf{A}\right) \preceq f\left(\mathbf{B}\right)$，称 $f$ 为算子单调函数（Operator Monotone）；若对一切 $t \in \left[0, 1\right]$ 成立 $f\left(t\mathbf{A} + \left(1 - t\right)\mathbf{B}\right) \preceq t f\left(\mathbf{A}\right) + \left(1 - t\right)f\left(\mathbf{B}\right)$，称 $f$ 为算子凸函数（Operator Convex）。这类性质比标量单调性或凸性严格得多，常见代表汇总于@ref(tab-ma-op-monotone)。

::: table {#tab-ma-op-monotone caption="正定矩阵锥上常见矩阵函数的算子单调性与算子凹凸性"}
| **矩阵函数（定义于正定锥 $\mathbb{S}_{++}^n$）** | **算子性质** |
| --- | --- |
| $\mathbf{A}^{1/2}$ 与 $\mathbf{A}^p$（$0 < p < 1$） | 算子单调递增、算子凹 |
| $\log\mathbf{A}$ | 算子单调递增、算子凹 |
| $\mathbf{A}^{-1}$ | 算子单调递减、算子凸 |
| $\mathbf{A}^2$ | 算子凸，但一般不是算子单调函数 |
:::

其中幂函数的算子单调性由著名的 Löwner–Heinz 不等式保证：

$$
\mathbf{0} \preceq \mathbf{A} \preceq \mathbf{B} \implies \mathbf{A}^p \preceq \mathbf{B}^p \quad \left(0 < p \leq 1\right).
$$ {numbered=false}

另一条在量子统计力学、矩阵集中不等式与高维统计中举足轻重的非交换不等式是 Golden–Thompson 不等式：对任意同阶埃尔米特矩阵 $\mathbf{A}, \mathbf{B}$，恒成立

$$
\tr\left(\mathrm{e}^{\mathbf{A} + \mathbf{B}}\right) \leq \tr\left(\mathrm{e}^{\mathbf{A}}\mathrm{e}^{\mathbf{B}}\right),
$$ {#eq-ma-golden-thompson}

仅当 $\mathbf{A}\mathbf{B} = \mathbf{B}\mathbf{A}$ 时等号总能成立。

## 矩阵扰动理论、伪谱与低秩更新 {#sec-ma-perturbation}

实际应用中的矩阵不可避免地包含测量误差、统计采样噪声或浮点舍入误差。研究当矩阵发生加性扰动 $\mathbf{A} \mapsto \mathbf{A} + \mathbf{E}$ 时，逆矩阵、线性方程解、特征值与特征子空间的偏移界，是矩阵分析的核心任务[@horn-johnson-matrix; @golub-vanloan; @trefethen-bau]。

### 逆矩阵与线性方程组的扰动分析

设 $\mathbf{A}$ 非奇异且存在相容次乘性范数满足 $\left\lVert \mathbf{A}^{-1}\mathbf{E} \right\rVert < 1$。将 $\left(\mathbf{A} + \mathbf{E}\right)^{-1} = \left(\mathbf{I} + \mathbf{A}^{-1}\mathbf{E}\right)^{-1}\mathbf{A}^{-1}$ 按 Neumann 级数（@ref(thm-ma-neumann-gelfand)）展开，即得

$$
\begin{aligned}
\left(\mathbf{A} + \mathbf{E}\right)^{-1} &= \sum_{k=0}^{\infty} \left(-1\right)^k \left(\mathbf{A}^{-1}\mathbf{E}\right)^k \mathbf{A}^{-1} \\
  &= \mathbf{A}^{-1} - \mathbf{A}^{-1}\mathbf{E}\mathbf{A}^{-1} + O\left(\left\lVert \mathbf{E} \right\rVert^2\right),
\end{aligned}
$$ {numbered=false}

其一阶项与@ref(ch-ma-functions-calculus)逆矩阵的微分公式完全吻合。对于同时受到系数扰动 $\Delta\mathbf{A}$ 与右端扰动 $\Delta\mathbf{b}$ 的线性方程组 $\left(\mathbf{A} + \Delta\mathbf{A}\right)\left(\mathbf{x} + \Delta\mathbf{x}\right) = \mathbf{b} + \Delta\mathbf{b}$，将误差方程整理为 $\left(\mathbf{I} + \mathbf{A}^{-1}\Delta\mathbf{A}\right)\Delta\mathbf{x} = \mathbf{A}^{-1}\left(\Delta\mathbf{b} - \Delta\mathbf{A}\mathbf{x}\right)$；只要满足 $\kappa\left(\mathbf{A}\right)\frac{\left\lVert \Delta\mathbf{A} \right\rVert}{\left\lVert \mathbf{A} \right\rVert} < 1$，对任意相容诱导范数即得经典相对误差界：

$$
\frac{\left\lVert \Delta\mathbf{x} \right\rVert}{\left\lVert \mathbf{x} \right\rVert}
  \leq \frac{\kappa\left(\mathbf{A}\right)}{1 - \kappa\left(\mathbf{A}\right)\frac{\left\lVert \Delta\mathbf{A} \right\rVert}{\left\lVert \mathbf{A} \right\rVert}}
  \left(\frac{\left\lVert \Delta\mathbf{A} \right\rVert}{\left\lVert \mathbf{A} \right\rVert} + \frac{\left\lVert \Delta\mathbf{b} \right\rVert}{\left\lVert \mathbf{b} \right\rVert}\right).
$$ {#eq-ma-lin-pert}

由此可见，条件数 $\kappa\left(\mathbf{A}\right)$ 同时支配右端项误差与系数矩阵误差对解的放大倍率。

### 特征值、特征子空间与奇异值扰动

对一般可对角化（未必正规）矩阵，特征值的扰动敏感性不仅取决于扰动大小，还强烈受特征向量矩阵条件数 $\kappa\left(\mathbf{V}\right)$ 制约。

::: theorem {#thm-ma-bauer-fike title="Bauer–Fike 特征值扰动定理"}
设 $\mathbf{A} \in \CC^{n \times n}$ 可对角化，即 $\mathbf{A} = \mathbf{V}\boldsymbol{\Lambda}\mathbf{V}^{-1}$，其中 $\boldsymbol{\Lambda} = \diag\left(\lambda_1, \dots, \lambda_n\right)$。则对任意扰动矩阵 $\mathbf{E} \in \CC^{n \times n}$ 及 $\mathbf{A} + \mathbf{E}$ 的任一特征值 $\mu$，必存在 $\mathbf{A}$ 的某个特征值 $\lambda_i$，使得在诱导 $p$-范数下成立

$$
\left\lvert \mu - \lambda_i \right\rvert \leq \kappa_p\left(\mathbf{V}\right)\left\lVert \mathbf{E} \right\rVert_p.
$$ {#eq-ma-bauer-fike}

  特别地，当 $\mathbf{A}$ 为正规矩阵时可选取酉矩阵 $\mathbf{V}$ 使 $\kappa_2\left(\mathbf{V}\right) = 1$，此时 $\min_i\left\lvert \mu - \lambda_i \right\rvert \leq \left\lVert \mathbf{E} \right\rVert_2$。
:::

::: proof
若 $\mu \in \sigma\left(\mathbf{A}\right)$，不等式平凡。设 $\mu \notin \sigma\left(\mathbf{A}\right)$，则 $\boldsymbol{\Lambda} - \mu\mathbf{I}$ 可逆。令 $D=\Lambda-\mu I$、$F=V^{-1}EV$。由分解式

$$
A+E-\mu I=VD\left(I+D^{-1}F\right)V^{-1}
$$ {numbered=false}

及左端矩阵的奇异性，必有矩阵 $\mathbf{I} + \left(\boldsymbol{\Lambda} - \mu\mathbf{I}\right)^{-1}\mathbf{V}^{-1}\mathbf{E}\mathbf{V}$ 奇异。由 Neumann 级数定理的逆否命题，必有

$$
\begin{aligned}
1 \leq \left\lVert \left(\boldsymbol{\Lambda} - \mu\mathbf{I}\right)^{-1}\mathbf{V}^{-1}\mathbf{E}\mathbf{V} \right\rVert_p &\leq \left\lVert \left(\boldsymbol{\Lambda} - \mu\mathbf{I}\right)^{-1} \right\rVert_p \left\lVert \mathbf{V}^{-1} \right\rVert_p \left\lVert \mathbf{E} \right\rVert_p \left\lVert \mathbf{V} \right\rVert_p.
\end{aligned}
$$ {numbered=false}

  注意到对角矩阵的诱导 $p$-范数等于主对角元绝对值的最大值，即 $\left\lVert \left(\boldsymbol{\Lambda} - \mu\mathbf{I}\right)^{-1} \right\rVert_p = \max_i \left\lvert \mu - \lambda_i \right\rvert^{-1} = \left(\min_i\left\lvert \mu - \lambda_i \right\rvert\right)^{-1}$，移项即证@ref(eq-ma-bauer-fike)。
:::

当研究特征子空间的旋转角度而非特征值偏移时，决定稳定性的关键参数变为谱间隔（Spectral Gap）。Davis–Kahan $\sin\boldsymbol{\Theta}$ 定理指出：设埃尔米特矩阵 $\mathbf{A}$ 与受扰埃尔米特矩阵 $\widetilde{\mathbf{A}} = \mathbf{A} + \mathbf{E}$ 对应目标特征子空间的正交基矩阵分别为 $\mathbf{U}_1, \widetilde{\mathbf{U}}_1$，两子空间之间的主角（Principal Angles）构成对角矩阵 $\boldsymbol{\Theta}$，若 $\mathbf{A}$ 的目标谱簇与 $\widetilde{\mathbf{A}}$ 的其余谱之间存在正分离间隙 $\delta > 0$，则有典型界

$$
\left\lVert \sin\boldsymbol{\Theta} \right\rVert_2 \leq \frac{\left\lVert \mathbf{E} \right\rVert_2}{\delta}, \qquad
  \left\lVert \sin\boldsymbol{\Theta} \right\rVert_{\mathrm{F}} \leq \frac{\left\lVert \mathbf{E} \right\rVert_{\mathrm{F}}}{\delta}.
$$ {#eq-ma-davis-kahan}

该结果揭示了一个在高维主成分分析、因子模型与谱聚类中极为深刻的道理：即便特征值本身在 Weyl 不等式下依然非常稳定，只要相邻特征值过于接近（$\delta$ 极小），特征向量仍可能因微小扰动而发生剧烈旋转。针对一般矩形矩阵的奇异值与正规矩阵整体特征值，还有如下紧致结果。

::: proposition {#prop-ma-sv-pert title="奇异值 Weyl 扰动与 Hoffman–Wielandt 定理"}
1. 对任意同维矩阵 $\mathbf{A}, \mathbf{E} \in \CC^{m \times n}$，降序排列的奇异值恒满足

$$
\left\lvert \sigma_i\left(\mathbf{A} + \mathbf{E}\right) - \sigma_i\left(\mathbf{A}\right) \right\rvert \leq \left\lVert \mathbf{E} \right\rVert_2.
$$ {#eq-ma-sv-weyl}

更一般地，对任意满足 $i + j - 1 \leq \min\left(m, n\right)$ 的下标，有 $\sigma_{i+j-1}\left(\mathbf{A} + \mathbf{E}\right) \leq \sigma_i\left(\mathbf{A}\right) + \sigma_j\left(\mathbf{E}\right)$。

2. （Hoffman–Wielandt 定理）若 $\mathbf{A}, \mathbf{B} \in \CC^{n \times n}$ 均为正规矩阵，则存在特征值的某个排列 $\pi$，使得

$$
\sum_{i=1}^{n} \left\lvert \lambda_i\left(\mathbf{A}\right) - \lambda_{\pi\left(i\right)}\left(\mathbf{B}\right) \right\rvert^2
      \leq \left\lVert \mathbf{A} - \mathbf{B} \right\rVert_{\mathrm{F}}^2.
$$ {#eq-ma-hoffman-wielandt}
:::

::: proof
第一条可通过构造埃尔米特 Jordan–Wielandt 增广矩阵 $\mathcal{H}\left(\mathbf{A}\right) \coloneqq \left[\begin{smallmatrix} \mathbf{0} & \mathbf{A} \\ \mathbf{A}^{\mathrm{H}} & \mathbf{0} \end{smallmatrix}\right]$ 将奇异值转化为埃尔米特矩阵的特征值 $\pm\sigma_i\left(\mathbf{A}\right)$，再直接应用 Weyl 不等式（@ref(thm-ma-weyl-interlacing)）立得。相应地，奇异子空间的扰动界可由将 Davis–Kahan 定理推广至矩形矩阵的 Wedin 定理给出。
:::

### 非正规矩阵的伪谱与低秩求逆更新

当矩阵高度非正规甚至亏损（不可对角化）时，传统谱 $\sigma\left(\mathbf{A}\right)$ 不足以反映其真实数值稳定性。为此引入 $\varepsilon$-伪谱（$\varepsilon$-Pseudospectrum）[@trefethen-bau]：对任意 $\varepsilon > 0$，定义

$$
\begin{aligned}
\sigma_{\varepsilon}\left(\mathbf{A}\right) &\coloneqq \sigma\left(\mathbf{A}\right) \cup \left\{z \in \CC \mid \left\lVert \left(z\mathbf{I} - \mathbf{A}\right)^{-1} \right\rVert_2 > \frac{1}{\varepsilon}\right\} \\
  &= \bigcup_{\left\lVert \mathbf{E} \right\rVert_2 < \varepsilon} \sigma\left(\mathbf{A} + \mathbf{E}\right).
\end{aligned}
$$ {#eq-ma-pseudospectrum}

伪谱直观描绘了在谱范数小于 $\varepsilon$ 的一切复扰动下特征值可能扩散到的复平面区域。对于正规矩阵，$\sigma_{\varepsilon}\left(\mathbf{A}\right)$ 仅仅是各特征值周围半径为 $\varepsilon$ 的开圆盘之并；而对于亏损矩阵，伪谱扩张会远大于 $\varepsilon$。例如对二阶幂零若尔当块 $\mathbf{A} = \left[\begin{smallmatrix} 0 & 1 \\ 0 & 0 \end{smallmatrix}\right]$ 施加扰动 $\mathbf{E} = \left[\begin{smallmatrix} 0 & 0 \\ \varepsilon & 0 \end{smallmatrix}\right]$，原特征值全为 $0$，扰动后特征值却跃变为 $\lambda_{\pm} = \pm\sqrt{\varepsilon}$；对于 $n$ 阶幂零若尔当块，量级为 $\varepsilon$ 的微扰甚至引发 $\varepsilon^{1/n}$ 量级的谱分裂。

当矩阵仅发生低秩结构化扰动（而非一般稠密扰动）时，无需重新进行 $O\left(n^3\right)$ 分解即可精确更新其逆矩阵与行列式。

::: theorem {#thm-ma-woodbury title="Sherman–Morrison 公式、Woodbury 恒等式与矩阵行列式引理"}
设 $\mathbf{A} \in \CC^{n \times n}$ 非奇异，且以下各公式中涉及的逆矩阵均存在，则：

1. （Sherman–Morrison 秩一更新公式）对 $\mathbf{u}, \mathbf{v} \in \CC^n$ 且 $1 + \mathbf{v}^{\mathrm{H}}\mathbf{A}^{-1}\mathbf{u} \neq 0$，有

$$
\left(\mathbf{A} + \mathbf{u}\mathbf{v}^{\mathrm{H}}\right)^{-1}
      = \mathbf{A}^{-1} - \frac{\mathbf{A}^{-1}\mathbf{u}\mathbf{v}^{\mathrm{H}}\mathbf{A}^{-1}}{1 + \mathbf{v}^{\mathrm{H}}\mathbf{A}^{-1}\mathbf{u}}.
$$ {#eq-ma-sherman-morrison}

2. （Woodbury 矩阵恒等式）对 $\mathbf{U} \in \CC^{n \times k}$、$\mathbf{C} \in \CC^{k \times k}$、$\mathbf{V} \in \CC^{k \times n}$，有

$$
\left(\mathbf{A} + \mathbf{U}\mathbf{C}\mathbf{V}\right)^{-1}
        = \mathbf{A}^{-1} - \mathbf{A}^{-1}\mathbf{U}\left(\mathbf{C}^{-1} + \mathbf{V}\mathbf{A}^{-1}\mathbf{U}\right)^{-1}\mathbf{V}\mathbf{A}^{-1}.
$$ {#eq-ma-woodbury}

3. （矩阵行列式引理）对秩一更新与一般秩-$k$ 更新，分别成立

$$
\det\left(\mathbf{A} + \mathbf{u}\mathbf{v}^{\mathrm{H}}\right) = \det\left(\mathbf{A}\right)\left(1 + \mathbf{v}^{\mathrm{H}}\mathbf{A}^{-1}\mathbf{u}\right), \qquad
      \det\left(\mathbf{A} + \mathbf{U}\mathbf{C}\mathbf{V}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{C}\right)\det\left(\mathbf{C}^{-1} + \mathbf{V}\mathbf{A}^{-1}\mathbf{U}\right).
$$ {#eq-ma-det-lemma}
:::

::: proof
对 Woodbury 恒等式，直接将 $\mathbf{A} + \mathbf{U}\mathbf{C}\mathbf{V}$ 与右端相乘：

$$
\begin{aligned}
\left(\mathbf{A} + \mathbf{U}\mathbf{C}\mathbf{V}\right)\left(\mathbf{A}^{-1} - \mathbf{A}^{-1}\mathbf{U}\left(\mathbf{C}^{-1} + \mathbf{V}\mathbf{A}^{-1}\mathbf{U}\right)^{-1}\mathbf{V}\mathbf{A}^{-1}\right)
    &= \mathbf{I} + \mathbf{U}\mathbf{C}\mathbf{V}\mathbf{A}^{-1} - \mathbf{U}\left(\mathbf{I} + \mathbf{C}\mathbf{V}\mathbf{A}^{-1}\mathbf{U}\right)\left(\mathbf{C}^{-1} + \mathbf{V}\mathbf{A}^{-1}\mathbf{U}\right)^{-1}\mathbf{V}\mathbf{A}^{-1} \\
    &= \mathbf{I} + \mathbf{U}\mathbf{C}\mathbf{V}\mathbf{A}^{-1} - \mathbf{U}\mathbf{C}\mathbf{V}\mathbf{A}^{-1} = \mathbf{I}.
\end{aligned}
$$ {numbered=false}

  取 $k = 1$、$\mathbf{C} = 1$ 即得 Sherman–Morrison 公式。矩阵行列式引理则直接由对分块矩阵 $\left[\begin{smallmatrix} \mathbf{A} & -\mathbf{U} \\ \mathbf{V} & \mathbf{C}^{-1} \end{smallmatrix}\right]$ 分别按左上块与右下块取舒尔补行列式立得。
:::

当 $k \ll n$ 且 $\mathbf{A}$ 具有对角或稀疏易解结构时，Woodbury 恒等式把 $n$ 阶矩阵求逆化归为 $k$ 阶小矩阵求逆，在递归最小二乘、金融因子模型协方差求逆、高斯过程稀疏近似与拟牛顿优化中极为实用。由 Woodbury 恒等式与分块舒尔补还可导出一组在统计推断、岭回归与卡尔曼滤波中频繁使用的精确求逆恒等式[@petersen-matrix-cookbook]。

::: proposition {#prop-ma-searle-block-inv title="Searle 求逆恒等式族与分块矩阵显式求逆"}
在各逆矩阵均存在的前提下，成立如下精确代数恒等式：

1. （Searle 恒等式与推拉恒等式）

$$
\left(\mathbf{I} + \mathbf{A}\mathbf{B}\right)^{-1}\mathbf{A} = \mathbf{A}\left(\mathbf{I} + \mathbf{B}\mathbf{A}\right)^{-1}, \qquad
      \left(\mathbf{A}^{-1} + \mathbf{B}^{-1}\right)^{-1} = \mathbf{A}\left(\mathbf{A} + \mathbf{B}\right)^{-1}\mathbf{B} = \mathbf{B}\left(\mathbf{A} + \mathbf{B}\right)^{-1}\mathbf{A},
$$ {#eq-ma-searle-push}

$$
\mathbf{A} - \mathbf{A}\left(\mathbf{A} + \mathbf{B}\right)^{-1}\mathbf{A} = \mathbf{B} - \mathbf{B}\left(\mathbf{A} + \mathbf{B}\right)^{-1}\mathbf{B}.
$$ {numbered=false}

2. （卡尔曼滤波正定等价恒等式）若 $\mathbf{P} \succ \mathbf{0}$、$\mathbf{R} \succ \mathbf{0}$，则信息形式增益与协方差形式增益恒等：

$$
\left(\mathbf{P}^{-1} + \mathbf{B}^{\mathsf{T}}\mathbf{R}^{-1}\mathbf{B}\right)^{-1}\mathbf{B}^{\mathsf{T}}\mathbf{R}^{-1}
      = \mathbf{P}\mathbf{B}^{\mathsf{T}}\left(\mathbf{B}\mathbf{P}\mathbf{B}^{\mathsf{T}} + \mathbf{R}\right)^{-1}.
$$ {#eq-ma-kalman-inv}

3. （分块矩阵双舒尔补显式求逆）设分块矩阵 $\mathbf{M} = \left[\begin{smallmatrix} \mathbf{A}_{11} & \mathbf{A}_{12} \\ \mathbf{A}_{21} & \mathbf{A}_{22} \end{smallmatrix}\right]$ 及其对角块 $\mathbf{A}_{11}, \mathbf{A}_{22}$ 均非奇异，记两舒尔补为 $\mathbf{S}_1 \coloneqq \mathbf{A}_{11} - \mathbf{A}_{12}\mathbf{A}_{22}^{-1}\mathbf{A}_{21}$ 与 $\mathbf{S}_2 \coloneqq \mathbf{A}_{22} - \mathbf{A}_{21}\mathbf{A}_{11}^{-1}\mathbf{A}_{12}$，则

$$
\begin{bmatrix} \mathbf{A}_{11} & \mathbf{A}_{12} \\ \mathbf{A}_{21} & \mathbf{A}_{22} \end{bmatrix}^{-1}
      = \begin{bmatrix} \mathbf{S}_1^{-1} & -\mathbf{A}_{11}^{-1}\mathbf{A}_{12}\mathbf{S}_2^{-1} \\ -\mathbf{S}_2^{-1}\mathbf{A}_{21}\mathbf{A}_{11}^{-1} & \mathbf{S}_2^{-1} \end{bmatrix}
      = \begin{bmatrix} \mathbf{A}_{11}^{-1} + \mathbf{A}_{11}^{-1}\mathbf{A}_{12}\mathbf{S}_2^{-1}\mathbf{A}_{21}\mathbf{A}_{11}^{-1} & -\mathbf{A}_{11}^{-1}\mathbf{A}_{12}\mathbf{S}_2^{-1} \\ -\mathbf{S}_2^{-1}\mathbf{A}_{21}\mathbf{A}_{11}^{-1} & \mathbf{S}_2^{-1} \end{bmatrix}.
$$ {#eq-ma-dual-schur-inv}
:::

::: proof
推拉恒等式由 $\mathbf{A}\left(\mathbf{I} + \mathbf{B}\mathbf{A}\right) = \left(\mathbf{I} + \mathbf{A}\mathbf{B}\right)\mathbf{A}$ 左右分别乘逆立得。对于@ref(eq-ma-kalman-inv)，在等式 $\mathbf{B}^{\mathsf{T}}\mathbf{R}^{-1}\left(\mathbf{B}\mathbf{P}\mathbf{B}^{\mathsf{T}} + \mathbf{R}\right) = \left(\mathbf{P}^{-1} + \mathbf{B}^{\mathsf{T}}\mathbf{R}^{-1}\mathbf{B}\right)\mathbf{P}\mathbf{B}^{\mathsf{T}}$ 两端分别左乘 $\left(\mathbf{P}^{-1} + \mathbf{B}^{\mathsf{T}}\mathbf{R}^{-1}\mathbf{B}\right)^{-1}$、右乘 $\left(\mathbf{B}\mathbf{P}\mathbf{B}^{\mathsf{T}} + \mathbf{R}\right)^{-1}$ 即证。分块求逆公式@ref(eq-ma-dual-schur-inv)对块 LDU 分解直接取逆即得（亦见前文@ref(eq-ma-block-inv)）；特别当在线性回归中向设计矩阵 $\mathbf{X}$ 追加新特征列 $\widetilde{\mathbf{X}} = \left[\mathbf{X},\; \mathbf{v}\right]$ 时，对 $\widetilde{\mathbf{X}}^{\mathsf{T}}\widetilde{\mathbf{X}}$ 应用@ref(eq-ma-dual-schur-inv) 即可在 $O\left(p^2\right)$ 代价内递推更新 $\left(\widetilde{\mathbf{X}}^{\mathsf{T}}\widetilde{\mathbf{X}}\right)^{-1}$。
:::

