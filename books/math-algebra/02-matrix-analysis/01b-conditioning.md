---
id: ch-la-numerical
title: "条件数、扰动与低秩更新"
---

# 条件数、扰动与低秩更新

右端读数只改动千分之一，解也只会改动千分之一吗？先在精确计算中测量问题对输入的敏感度，再讨论浮点计算引入的额外误差 [@horn-johnson-matrix]。

## 矩阵范数与条件数 {#sec-la-norms-cond}

先用 @ref(def-ma-induced-norm) 中的诱导范数衡量输入和输出。在欧氏范数下，最大放大倍数就是最大奇异值。

$$
\left\lVert \mathbf{A} \right\rVert_p = \sup_{\mathbf{x} \neq \mathbf{0}} \frac{\left\lVert \mathbf{A}\mathbf{x} \right\rVert_p}{\left\lVert \mathbf{x} \right\rVert_p} = \max_{\left\lVert \mathbf{x} \right\rVert_p = 1} \left\lVert \mathbf{A}\mathbf{x} \right\rVert_p,
$$ {#eq-la-induced-norm}

它度量线性变换 $\mathbf{A}$ 在对应向量范数下的最大放大倍率，且由定义天然满足相容性 $\left\lVert \mathbf{A}\mathbf{x} \right\rVert_p \leq \left\lVert \mathbf{A} \right\rVert_p \left\lVert \mathbf{x} \right\rVert_p$ 与次乘性。常用矩阵范数的等价计算公式汇总于 @ref(tab-la-matrix-norms)。

::: table {#tab-la-matrix-norms caption="常用矩阵范数及其等价表达式"}
| **矩阵范数** | **等价公式与几何含义** |
| --- | --- |
| 弗罗贝尼乌斯范数（Frobenius Norm） | $\displaystyle \left\lVert \mathbf{A} \right\rVert_{\mathrm{F}} = \sqrt{\sum_{i,j} \left\lvert A_{ij} \right\rvert^2} = \sqrt{\tr\left(\mathbf{A}^{\mathrm{H}} \mathbf{A}\right)} = \sqrt{\sum_i \sigma_i^2}$ |
| 谱范数（Spectral Norm / 诱导 $L_2$ 范数） | $\left\lVert \mathbf{A} \right\rVert_2 = \sigma_{\max}\left(\mathbf{A}\right) = \sqrt{\lambda_{\max}\left(\mathbf{A}^{\mathrm{H}} \mathbf{A}\right)}$ |
| 诱导 $L_1$ 范数 | $\displaystyle \left\lVert \mathbf{A} \right\rVert_1 = \max_j \sum_i \left\lvert A_{ij} \right\rvert$（最大列绝对值和） |
| 诱导 $L_\infty$ 范数 | $\displaystyle \left\lVert \mathbf{A} \right\rVert_\infty = \max_i \sum_j \left\lvert A_{ij} \right\rvert$（最大行绝对值和） |
| 核范数（Nuclear / Trace Norm） | $\displaystyle \left\lVert \mathbf{A} \right\rVert_* = \sum_i \sigma_i\left(\mathbf{A}\right) = \tr\left(\sqrt{\mathbf{A}^{\mathrm{H}} \mathbf{A}}\right)$ |
| 沙滕 $p$-范数（Schatten $p$-Norm） | $\displaystyle \left\lVert \mathbf{A} \right\rVert_{S_p} = \left(\sum_i \sigma_i\left(\mathbf{A}\right)^p\right)^{1/p}$（$p = 1, 2, \infty$ 依次为核、$\mathrm{F}$、谱范数） |
:::

### 条件数、扰动界与数值稳定性

::: definition {#def-la-cond title="矩阵条件数"}
设 $\mathbf{A} \in \RR^{n \times n}$ 为可逆方阵，$\left\lVert \cdot \right\rVert$ 为某诱导矩阵范数。定义 $\mathbf{A}$ 关于线性方程组求解问题的条件数（Condition Number）为

$$
\kappa\left(\mathbf{A}\right) = \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{A}^{-1} \right\rVert.
$$ {#eq-la-cond}

在谱范数下，借助 SVD 立得 $\kappa_2\left(\mathbf{A}\right) = \sigma_{\max}\left(\mathbf{A}\right) / \sigma_{\min}\left(\mathbf{A}\right) \geq 1$；奇异方阵的条件数约定为 $+\infty$。
:::

::: example {#ex-la-cond-diagonal title="输入的误差沿哪个方向放大？"}
令 $\mathbf D=\diag\left(1,0.001\right)$，右端为 $\mathbf b=\left(1,0\right)^{\mathsf T}$。原解是 $\left(1,0\right)^{\mathsf T}$。保持矩阵不变，分别扰动右端的两个分量。

| 新右端 | 新解 | 解的相对误差 |
| --- | --- | --- |
| $\left(1.001,0\right)^{\mathsf T}$ | $\left(1.001,0\right)^{\mathsf T}$ | $0.001$ |
| $\left(1,0.001\right)^{\mathsf T}$ | $\left(1,1\right)^{\mathsf T}$ | $1$ |

两次扰动的欧氏长度相同。第二次的相对误差放大了 $1000$ 倍，恰好达到谱条件数。第一行说明条件数描述的是最坏情况。
:::

::: proposition {#prop-la-cond-ata title="线性系统扰动界与正规方程条件数平方"}
1. 设 $\mathbf{A}\mathbf{x} = \mathbf{b}$（$\mathbf{b} \neq \mathbf{0}$）且 $\mathbf{A}\left(\mathbf{x} + \Delta\mathbf{x}\right) = \mathbf{b} + \Delta\mathbf{b}$，其中 $\mathbf{A}$ 可逆，则解的相对误差满足

$$
\frac{\left\lVert \Delta\mathbf{x} \right\rVert}{\left\lVert \mathbf{x} \right\rVert} \leq \kappa\left(\mathbf{A}\right)\,\frac{\left\lVert \Delta\mathbf{b} \right\rVert}{\left\lVert \mathbf{b} \right\rVert}.
$$ {#eq-la-pert-bound}

2. 对任意满列秩矩阵 $\mathbf{A} \in \RR^{m \times n}$，其正规方程系数矩阵 $\mathbf{A}^{\mathsf{T}} \mathbf{A}$ 的谱条件数满足

$$
\kappa_2\left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right) = \kappa_2\left(\mathbf{A}\right)^2,
$$ {#eq-la-cond-square}

其中满列秩矩形矩阵的条件数定义为 $\kappa_2\left(\mathbf{A}\right) = \sigma_{\max}\left(\mathbf{A}\right) / \sigma_{\min}\left(\mathbf{A}\right)$。
:::

::: proof
（1）两方程相减得 $\mathbf{A}\,\Delta\mathbf{x} = \Delta\mathbf{b}$，即 $\Delta\mathbf{x} = \mathbf{A}^{-1}\Delta\mathbf{b}$，故由相容性有 $\left\lVert \Delta\mathbf{x} \right\rVert \leq \left\lVert \mathbf{A}^{-1} \right\rVert\left\lVert \Delta\mathbf{b} \right\rVert$。另一方面，$\left\lVert \mathbf{b} \right\rVert = \left\lVert \mathbf{A}\mathbf{x} \right\rVert \leq \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{x} \right\rVert$，即 $1 / \left\lVert \mathbf{x} \right\rVert \leq \left\lVert \mathbf{A} \right\rVert / \left\lVert \mathbf{b} \right\rVert$。两式相乘立得@ref(eq-la-pert-bound)。

（2）设 $\mathbf{A}$ 的非零奇异值为 $\sigma_1 \geq \dots \geq \sigma_n > 0$。由 SVD 知 $\mathbf{A}^{\mathsf{T}} \mathbf{A}$ 对称正定，其特征值（亦即奇异值）恰好为 $\sigma_1^2 \geq \dots \geq \sigma_n^2 > 0$，故

$$
\kappa_2\left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right) = \frac{\sigma_1^2}{\sigma_n^2} = \left(\frac{\sigma_1}{\sigma_n}\right)^2 = \kappa_2\left(\mathbf{A}\right)^2.
$$ {numbered=false}
:::

@ref(eq-la-cond-square) 从定量上解释了为何在最小二乘计算中应尽量避免显式构造正规方程 $\mathbf{A}^{\mathsf{T}} \mathbf{A}$：在 IEEE 754 双精度浮点算术下（机器精度 $\epsilon_{\mathrm{mach}} \approx 2.2 \times 10^{-16}$），一旦原矩阵条件数达到 $\kappa_2\left(\mathbf{A}\right) \sim 10^8$，$\mathbf{A}^{\mathsf{T}} \mathbf{A}$ 的条件数便飙升至 $10^{16}$，有效数字几乎丧失殆尽，而 QR 或 SVD 方法仅承受原始条件数 $10^8$ 的损失。

数值分析中需清晰辨别一组核心误差概念：条件性（Conditioning）刻画数学问题本身对输入扰动的固有敏感度，与所用算法无关；数值稳定性（Numerical Stability）刻画特定算法抑制舍入误差传播的能力。前向误差（Forward Error）指计算解 $\hat{\mathbf{x}}$ 与真解 $\mathbf{x}$ 之差 $\left\lVert \hat{\mathbf{x}} - \mathbf{x} \right\rVert$；后向误差（Backward Error）指将计算解视为某个轻微扰动问题 $\left(\mathbf{A} + \Delta \mathbf{A}\right)\hat{\mathbf{x}} = \mathbf{b}$ 的精确解所需的最小相对扰动 $\left\lVert \Delta \mathbf{A} \right\rVert / \left\lVert \mathbf{A} \right\rVert$。若一个算法总能产生很小的后向误差，称其后向稳定；即使使用后向稳定算法，当问题本身高度病态（$\kappa\left(\mathbf{A}\right)$ 极大）时，前向误差仍不可避免地被放大。此外，在浮点计算中通常按给定容差阈值截断微小奇异值来判定有效维数，称为数值秩（Numerical Rank）；而在迭代求解中通过左乘或右乘易于求逆的预条件矩阵 $\mathbf{M}^{-1}$ 改善谱分布、降低条件数，称为预条件处理（Preconditioning）。

::: exercise {#ex-la-cond-check title="放大整个矩阵会改善条件数吗？"}
将 @ref(ex-la-cond-diagonal) 的矩阵乘以 $1000$。求新矩阵和它的正规方程系数矩阵的谱条件数。
:::

::: solution {fold="closed"}
新矩阵的奇异值为 $1000,1$，比值仍为 $1000$。正规方程的系数矩阵为 $\diag\left(10^6,1\right)$，条件数为 $10^6$。整体缩放并未改变两个方向之间的相对伸缩。
:::

## 矩阵函数与低秩更新 {#sec-la-mat-funcs}

对角阵上的两个操作很容易混淆。给每个对角元取指数得到矩阵指数，给每个元素逐个取指数却会把非对角的零变成一。对 $\mathbf D=\operatorname{diag}(s,t)$ 有

$$
\mathrm e^{\mathbf D}=\operatorname{diag}(\mathrm e^s,\mathrm e^t).
$$ {#eq-la-mat-exp}

这个结果来自 @ref(eq-ma-expm) 中的幂级数。另一类常见问题是只改变少数方向以后，怎样复用已有的逆矩阵。

### Sherman–Morrison、Woodbury 与矩阵行列式引理

在卡尔曼滤波、高斯过程增量更新、拟牛顿优化（BFGS）与在线岭回归中，经常遇到原矩阵 $\mathbf{A}$ 的逆与行列式已知，需对低秩修正矩阵 $\mathbf{A} + \mathbf{U}\mathbf{C}\mathbf{V}$ 快速更新其逆与行列式。下述三条恒等式将 $O\left(n^3\right)$ 重算降至 $O\left(n^2 k\right)$（$k$ 为修正秩）。

::: proposition {#prop-la-matrix-identities title="Woodbury 矩阵恒等式、Sherman–Morrison 公式与矩阵行列式引理"}
设 $\mathbf{A} \in \FF^{n \times n}$、$\mathbf{C} \in \FF^{k \times k}$ 可逆，$\mathbf{U} \in \FF^{n \times k}$、$\mathbf{V} \in \FF^{k \times n}$，且 $\mathbf{C}^{-1} + \mathbf{V} \mathbf{A}^{-1} \mathbf{U}$ 可逆。则有：

1. Woodbury 矩阵恒等式（低秩更新求逆）：

$$
\left(\mathbf{A} + \mathbf{U}\mathbf{C}\mathbf{V}\right)^{-1} = \mathbf{A}^{-1} - \mathbf{A}^{-1} \mathbf{U} \left(\mathbf{C}^{-1} + \mathbf{V} \mathbf{A}^{-1} \mathbf{U}\right)^{-1} \mathbf{V} \mathbf{A}^{-1}.
$$ {#eq-la-woodbury}

2. Sherman–Morrison 公式（取 $k = 1$，$\mathbf{C} = 1$，$\mathbf{U} = \mathbf{u}$，$\mathbf{V} = \mathbf{v}^{\mathsf{T}}$，要求 $1 + \mathbf{v}^{\mathsf{T}} \mathbf{A}^{-1}\mathbf{u} \neq 0$）：

$$
\left(\mathbf{A} + \mathbf{u}\mathbf{v}^{\mathsf{T}}\right)^{-1} = \mathbf{A}^{-1} - \frac{\mathbf{A}^{-1} \mathbf{u}\mathbf{v}^{\mathsf{T}} \mathbf{A}^{-1}}{1 + \mathbf{v}^{\mathsf{T}} \mathbf{A}^{-1} \mathbf{u}}.
$$ {#eq-la-sherman-morrison}

3. 矩阵行列式引理（Matrix Determinant Lemma）：

$$
\det\left(\mathbf{A} + \mathbf{U}\mathbf{C}\mathbf{V}\right)  = \det\left(\mathbf{A}\right)\det\left(\mathbf{C}\right)\det\left(\mathbf{C}^{-1} + \mathbf{V} \mathbf{A}^{-1} \mathbf{U}\right),
$$ {#eq-la-mat-det-general}

$$
\det\left(\mathbf{A} + \mathbf{u}\mathbf{v}^{\mathsf{T}}\right)  = \det\left(\mathbf{A}\right)\left(1 + \mathbf{v}^{\mathsf{T}} \mathbf{A}^{-1} \mathbf{u}\right).
$$ {#eq-la-mat-det-lemma}
:::

::: proof
前两式由 @ref(thm-ma-woodbury) 得到，其中第二式令更新的秩至多为一即可。为了同时求出行列式，构造分块矩阵

$$
\mathbf{M} = \begin{bmatrix} \mathbf{A} & -\mathbf{U} \\ \mathbf{V} & \mathbf{C}^{-1} \end{bmatrix}.
$$ {numbered=false}

从两个方向应用 @ref(prop-la-schur-det) 的舒尔补行列式公式：先消去左上角可逆块 $\mathbf{A}$，得 $\det\left(\mathbf{M}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{C}^{-1} + \mathbf{V} \mathbf{A}^{-1} \mathbf{U}\right)$；再消去右下角可逆块 $\mathbf{C}^{-1}$（等价于对行列同时置换行块与列块后用 @ref(prop-la-schur-det)），得 $\det\left(\mathbf{M}\right) = \det\left(\mathbf{C}^{-1}\right)\det\left(\mathbf{A} + \mathbf{U}\mathbf{C}\mathbf{V}\right)$。令两式相等并两边同乘 $\det\left(\mathbf{C}\right)$，即证@ref(eq-la-mat-det-general)；取 $k = 1, \mathbf{C} = 1$ 立得@ref(eq-la-mat-det-lemma)。
:::

迭代解法和特征值算法见 @ref(math-numerical-analysis::sec-la-solvers, text="数值分析的求解器选择") 与 @ref(math-numerical-analysis::sec-la-eigen-algos, text="谱计算方法")。
