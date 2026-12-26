---
id: ch-na-nla
title: "数值线性代数：直接法、迭代法与特征值计算"
---

# 数值线性代数：直接法、迭代法与特征值计算

数值线性代数（Numerical Linear Algebra）构成了现代科学计算的发动机[@trefethen-bau; @golub-vanloan]。无论是微分方程的离散求解、非线性优化的牛顿步、机器学习的参数回归，还是量子力学与结构振动中的模态分析，最终几乎全部归结为三类核心矩阵计算问题：线性方程组 $\mathbf{A}\mathbf{x} = \mathbf{b}$、线性最小二乘 $\min_{\mathbf{x}} \left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2$ 以及特征值问题 $\mathbf{A}\mathbf{x} = \lambda\mathbf{x}$。本章系统阐述稠密矩阵分解与直接求解、大型稀疏系统的迭代与预条件方法，以及特征值与矩阵函数的数值算法。

## 直接解法与核心矩阵分解 {#sec-na-direct-decompositions}

### 高斯消元、选主元与 LU / Cholesky 分解

求解一般稠密线性方程组 $\mathbf{A}\mathbf{x} = \mathbf{b}$（$\mathbf{A} \in \RR^{n \times n}$ 非奇异）的最经典直接法是高斯消元法（Gaussian Elimination）：通过一系列初等行变换将增广矩阵化为上三角系统 $\mathbf{U}\mathbf{x} = \mathbf{c}$，再执行回代（Back Substitution）：

$$
x_i = \frac{1}{u_{ii}}\left(c_i - \sum_{j=i+1}^{n} u_{ij} x_j\right), \qquad i = n, n - 1, \dots, 1.
$$ {numbered=false}

消元过程的主导浮点运算量约为 $\frac{2}{3}n^3$ 次，回代仅需 $n^2$ 次，故总复杂度为 $O\left(n^3\right)$。

若消元过程中出现零主元或绝对值极小的主元 $u_{kk}$，除以 $u_{kk}$ 会产生极大乘数 $l_{ik} = a_{ik}^{\left(k\right)} / u_{kk}$，导致后续元素剧烈增长（元素增长因子过大），进而淹没低位有效数字引发灾难性数值不稳定。为此必须引入选主元（Pivoting）策略：部分选主元（Partial Pivoting）在第 $k$ 步从当前列第 $k$ 至第 $n$ 行中选取绝对值最大者换至主元位置，保证所有乘数满足 $\left\lvert l_{ik} \right\rvert \leq 1$，在绝大多数实际问题中均表现后向稳定；完全选主元（Complete Pivoting）则在剩余子矩阵全部元素中选取最大者同时交换行与列，稳定性更强但搜索开销更高。

从矩阵代数视角看，带部分选主元的高斯消元等价于构造置换矩阵 $\mathbf{P}$、单位下三角矩阵 $\mathbf{L}$（主对角元全为 $1$）与上三角矩阵 $\mathbf{U}$，满足 LU 分解：

$$
\mathbf{P}\mathbf{A} = \mathbf{L}\mathbf{U}.
$$ {#eq-na-lu}

一旦完成分解，求解 $\mathbf{A}\mathbf{x} = \mathbf{b}$ 只需执行两次 $O\left(n^2\right)$ 的三角代换：先前代求解 $\mathbf{L}\mathbf{y} = \mathbf{P}\mathbf{b}$，再回代求解 $\mathbf{U}\mathbf{x} = \mathbf{y}$。当系数矩阵 $\mathbf{A}$ 固定而右端项 $\mathbf{b}$ 多次变化时，只需执行一次 $O\left(n^3\right)$ 的分解并反复复用。在数值编程中，应当严禁为了求解 $\mathbf{A}\mathbf{x} = \mathbf{b}$ 而显式计算逆矩阵 $\mathbf{A}^{-1}$ 再左乘 $\mathbf{b}$——显式求逆不仅计算量更大（约 $2n^3$ 次浮点运算），且会带来更差的后向误差界。

当系数矩阵具有特殊结构时，应当优先利用结构以成倍降低复杂度并提升稳定性。对于实对称正定（SPD）矩阵 $\mathbf{A} = \mathbf{A}^{\mathsf{T}} \succ \mathbf{0}$，存在唯一主对角元全为正的下三角矩阵 $\mathbf{L}$ 给出 Cholesky 分解（@ref(math-algebra::thm-la-cholesky)，复埃尔米特正定情形为 $\mathbf{A} = \mathbf{L}\mathbf{L}^{\mathrm{H}}$）：

$$
\mathbf{A} = \mathbf{L}\mathbf{L}^{\mathsf{T}}.
$$ {#eq-na-cholesky}

Cholesky 分解无需选主元即天然数值稳定（因为 $\displaystyle \sum_{j=1}^{i} l_{ij}^2 = a_{ii}$ 自动约束了因子元素大小），运算量约为 $\frac{1}{3}n^3$，仅为 LU 分解的一半，且只需存储矩阵下三角部分，广泛应用于协方差矩阵分解、高斯过程、卡尔曼滤波、二次规划与有限元刚度方程。对于一维微分方程或三次样条产生的三对角系统 $a_i x_{i-1} + b_i x_i + c_i x_{i+1} = d_i$，采用无选主元 LU 消元特化得到的 Thomas 追赶算法可将时间与存储复杂度均降至 $O\left(n\right)$（需注意：若矩阵不满足对角占优或对称正定，未经选主元的 Thomas 算法仍可能遭遇小主元不稳定）。

### QR 分解与奇异值分解

正交变换在数值线性代数中具有不可替代的地位，因为正交（酉）矩阵的 $2$-范数条件数恒为 $1$，不会放大欧氏范数下的舍入误差[@trefethen-bau]。对于任意矩阵 $\mathbf{A} \in \RR^{m \times n}$（$m \geq n$），QR 分解将其表为

$$
\mathbf{A} = \mathbf{Q}\mathbf{R}, \qquad \mathbf{Q}^{\mathsf{T}}\mathbf{Q} = \mathbf{I},
$$ {#eq-na-qr}

其中在完全 QR 分解中 $\mathbf{Q} \in \RR^{m \times m}$ 正交、$\mathbf{R} \in \RR^{m \times n}$ 上梯形；在薄 QR（Reduced / Thin QR）分解中 $\mathbf{Q} \in \RR^{m \times n}$ 列标准正交、$\mathbf{R} \in \RR^{n \times n}$ 上三角。构造 QR 分解的四类经典算法比较于@ref(tab-na-qr-methods)。

::: table {#tab-na-qr-methods caption="四类经典 QR 分解算法的构造机理与数值特性对比"}
| **算法** | **基本工具** | **数值稳定性与适用场景** |
| --- | --- | --- |
| 经典 Gram–Schmidt（CGS） | 批量投影正交化 | 概念直观，但病态列下易严重损失正交性 |
| 修正 Gram–Schmidt（MGS） | 逐列即时更新正交化 | 稳定性显著优于 CGS，重构误差与正交误差受 $\kappa_2\left(\mathbf{A}\right)u$ 控制 |
| Householder 反射 | 反射矩阵 $\mathbf{H} = \mathbf{I} - 2\mathbf{v}\mathbf{v}^{\mathsf{T}}/\left(\mathbf{v}^{\mathsf{T}}\mathbf{v}\right)$ | 稠密 QR 黄金标准，正交性达机器精度 $O\left(u\right)$ |
| Givens 旋转 | 平面旋转 $\mathbf{G} = \left[\begin{smallmatrix}\cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{smallmatrix}\right]$ | 精确逐元消零，最适合稀疏/带状/Hessenberg 矩阵及秩一更新 |
:::

在 Householder 反射中，为将非零向量 $\mathbf{x} \in \RR^m$ 映至 $\pm\left\lVert \mathbf{x} \right\rVert_2 \mathbf{e}_1$，取反射向量 $\mathbf{v} = \mathbf{x} + \operatorname{sign}\left(x_1\right)\left\lVert \mathbf{x} \right\rVert_2 \mathbf{e}_1$（符号与 $x_1$ 同号以避免首分量发生灾难性消去），相应反射矩阵 $\mathbf{H} = \mathbf{I} - 2\frac{\mathbf{v}\mathbf{v}^{\mathsf{T}}}{\mathbf{v}^{\mathsf{T}}\mathbf{v}}$ 既对称又正交（$\mathbf{H}^{\mathsf{T}} = \mathbf{H}$ 且 $\mathbf{H}^2 = \mathbf{I}$）。

更为一般且数值上最可靠的矩阵分解工具是奇异值分解（Singular Value Decomposition，SVD；参见 @ref(math-algebra::thm-la-svd) 与 @ref(math-algebra::thm-ma-svd)）：任意实矩阵 $\mathbf{A} \in \RR^{m \times n}$（复矩阵将转置换为共轭转置）均可分解为

$$
\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}, \qquad
    \mathbf{U}^{\mathsf{T}}\mathbf{U} = \mathbf{I}, \qquad
    \mathbf{V}^{\mathsf{T}}\mathbf{V} = \mathbf{I},
$$ {#eq-na-svd}

其中 $\boldsymbol{\Sigma} = \diag\left(\sigma_1, \dots, \sigma_p\right)$（$p = \min\left(m, n\right)$），奇异值按非增序排列 $\sigma_1 \geq \sigma_2 \geq \cdots \geq \sigma_r > 0 = \sigma_{r+1} = \cdots = \sigma_p$（$r = \rank\left(\mathbf{A}\right)$）。借助 SVD 可立即构造 Moore–Penrose 伪逆（@ref(math-algebra::def-la-pinv)）$\mathbf{A}^+ = \mathbf{V}\boldsymbol{\Sigma}^+\mathbf{U}^{\mathsf{T}}$（将 $\boldsymbol{\Sigma}$ 中所有非零奇异值取倒数后转置），从而统一给出任意超定、欠定乃至秩亏线性最小二乘问题的最小范数解 $\mathbf{x}^+ = \mathbf{A}^+\mathbf{b}$。SVD 在降维、主成分分析（PCA）、图像压缩与病态反问题中的理论核心则是最佳低秩逼近定理[@golub-vanloan; @horn-johnson-matrix]。

::: theorem {#thm-na-eym title="Eckart–Young–Mirsky 最佳低秩逼近定理"}
设 $\displaystyle \mathbf{A} = \sum_{i=1}^{r} \sigma_i \mathbf{u}_i \mathbf{v}_i^{\mathsf{T}} \in \RR^{m \times n}$ 为奇异值分解（$r = \rank\left(\mathbf{A}\right)$）。对任意 $1 \leq k < r$，定义截断矩阵 $\displaystyle \mathbf{A}_k \coloneqq \sum_{i=1}^{k} \sigma_i \mathbf{u}_i \mathbf{v}_i^{\mathsf{T}}$，则对一切秩不超过 $k$ 的矩阵 $\mathbf{B} \in \RR^{m \times n}$，在谱范数与 Frobenius 范数下均成立

$$
\begin{aligned}
\min_{\rank\left(\mathbf{B}\right) \leq k} \left\lVert \mathbf{A} - \mathbf{B} \right\rVert_2 &= \left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_2 = \sigma_{k+1}, \\
\min_{\rank\left(\mathbf{B}\right) \leq k} \left\lVert \mathbf{A} - \mathbf{B} \right\rVert_{\mathrm{F}} &= \left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_{\mathrm{F}} = \sqrt{\sum_{i=k+1}^{r} \sigma_i^2}.
\end{aligned}
$$ {#eq-na-eym}
:::

谱范数的下界由 $\ker B$ 与前 $k+1$ 个右奇异向量张成空间的交给出。Frobenius 范数的下界可将各列正交投影到 $\im B$ 后求得。两种范数下的证明见 @ref(math-algebra::thm-la-eckart-young)。

除 LU、Cholesky、QR 与 SVD 外，现代数值线性代数还频繁使用 $\mathbf{L}\mathbf{D}\mathbf{L}^{\mathsf{T}}$、Schur、极分解（Polar）、Hessenberg 约化、对称三对角化、非负矩阵分解（NMF）及列选主元秩揭示 QR（Rank-revealing QR）。值得强调的是，尽管 Jordan 标准形（@ref(math-algebra::thm-ma-jordan)）在纯理论分析中地位重要，但它在数值计算中极不稳定（任意微小扰动都可能破坏亏损块的约当结构），因此实用特征值与矩阵函数算法几乎一律采用酉相似下的 Schur 分解（@ref(math-algebra::thm-ma-schur)）$\mathbf{A} = \mathbf{Q}\mathbf{T}\mathbf{Q}^{\mathrm{H}}$（$\mathbf{T}$ 上三角）。@ref(tab-na-solver-choice)归纳了面向不同矩阵结构的推荐求解器选择原则。

::: table {#tab-na-solver-choice caption="按矩阵代数与稀疏结构选择数值线性代数求解器的实用指南"}
| **矩阵结构** | **推荐分解或算法** | **主要原因与注意事项** |
| --- | --- | --- |
| 一般稠密方阵 | 带部分选主元 LU（$\mathbf{P}\mathbf{A} = \mathbf{L}\mathbf{U}$） | 通用稳健，约 $\frac{2}{3}n^3$ 浮点运算 |
| 对称正定稠密矩阵 | Cholesky（$\mathbf{A} = \mathbf{L}\mathbf{L}^{\mathsf{T}}$） | 无需选主元，计算量减半（约 $\frac{1}{3}n^3$） |
| 对称不定稠密矩阵 | $\mathbf{L}\mathbf{D}\mathbf{L}^{\mathsf{T}}$（Bunch–Kaufman 选主元） | 保持对称性且避免对角元过小 |
| 三对角与带状矩阵 | Thomas 算法 / 带状 LU | 复杂度降至 $O\left(n\right)$ 或 $O\left(n b^2\right)$（$b$ 为带宽） |
| 大型稀疏正定矩阵 | 预条件共轭梯度法（PCG） | 避免直接法填充（Fill-in），内存需求 $O\left(\mathrm{nnz}\right)$ |
| 大型稀疏非对称矩阵 | 预条件 GMRES、BiCGSTAB | 面向流体、对流扩散等非对称 PDE 离散系统 |
| Toeplitz / 循环矩阵 | Levinson 递推或 FFT 快速求解 | 利用移位不变性降至 $O\left(n^2\right)$ 或 $O\left(n\log n\right)$ |
| 超定或秩亏矩阵 | Householder QR、LSQR、SVD | 避免正规方程条件数平方化，可靠判断数值秩 |
:::

### 直接法与迭代法的存储开销 {#sec-la-solvers}

@ref(tab-na-solver-choice) 按矩阵结构选择解法。实际动手前还要算一笔存储账。设系统有 $n$ 个未知量，下面只比较需要保存的主要数据，忽略常数个工作向量。

::: table {#tab-la-solvers caption="线性方程组求解算法的额外存储需求"}
| 方法 | 需要保存的数据 | 哪个量可能先超出内存？ |
| --- | --- | --- |
| 稀疏 LU 或 Cholesky | 消元所得的三角因子 | 消元产生的新非零元可能远多于原矩阵的非零元 |
| Jacobi、Gauss–Seidel 或 SOR | 对角元和当前解等少数向量 | 迭代向量只占 $O(n)$，仍须考虑矩阵存储 |
| CG、MINRES 或 BiCGSTAB | 短递推所需的若干向量 | 预条件器的存储可能超过迭代本身 |
| GMRES | 当前周期的正交基和小型 Hessenberg 矩阵 | 周期长度为 $m$ 时，约需 $O(nm+m^2)$ |
| LSQR | 左右两侧的递推向量 | 需能作用 $A$ 与 $A^{\mathsf T}$，不必存储 $A^{\mathsf T}A$ |
| 多重网格 | 各层算子及网格间的传递关系 | 层数与粗网格算子的稠密程度都会影响存储量 |
:::

::: example {#ex-na-gmres-memory title="GMRES 基向量的存储量"}
设 $n=10^6$，每个实数占 8 字节。仅保存 50 个长度为 $n$ 的向量就需要 $4\times 10^8$ 字节，即约 400 MB。若在 20 步时重启，这部分按 20 个向量估算约为 160 MB。实际还要为下一向量、预条件器等留出空间。缩短周期可能增加总迭代次数。
:::

为高效存储大规模稀疏矩阵并加速 SpMV，数值库普遍采用压缩存储格式：COO（Coordinate）用三个等长数组记录非零元的行号、列号与值，最适合矩阵构建与增量组装；CSR（Compressed Sparse Row）按行压缩行指针，适合高效行切片与标准 SpMV；CSC（Compressed Sparse Column）按列压缩，适合列切片与稀疏直接分解；BSR（Block Sparse Row）面向小稠密块结构；DIA（Diagonal）与 ELL（ELLPACK）则分别针对带状对角矩阵与每行非零元个数相近的 GPU 并行计算。

## 大型稀疏线性系统的迭代算法与预条件 {#sec-na-iterative-solvers}

### 经典定常迭代与谱半径收敛定理

当线性方程组源自二维或三维 PDE 离散时，系数矩阵维度 $n$ 往往高达数百万乃至数十亿，但每行仅有常数个非零元素（稀疏矩阵）。若对稀疏矩阵直接施行 LU 分解，消元过程会在原本为零的位置产生大量新的非零元——即填充（Fill-in）现象，使存储与计算成本急剧膨胀。迭代法（Iterative Methods）仅依赖矩阵–向量乘法 $\mathbf{v} \mapsto \mathbf{A}\mathbf{v}$，无需改变矩阵稀疏模式，因而成为大规模线性求解的基石。

将非奇异矩阵 $\mathbf{A}$ 拆分为对角部分 $\mathbf{D}$、严格下三角部分 $\mathbf{L}$ 与严格上三角部分 $\mathbf{U}$，即 $\mathbf{A} = \mathbf{D} + \mathbf{L} + \mathbf{U}$（设 $a_{ii} \neq 0$），可得三类经典定常分裂迭代：

1. Jacobi 迭代法：$\mathbf{x}^{\left(k+1\right)} = \mathbf{D}^{-1}\bigl(\mathbf{b} - \left(\mathbf{L} + \mathbf{U}\right)\mathbf{x}^{\left(k\right)}\bigr)$，分量形式为 $\displaystyle x_i^{\left(k+1\right)} = \frac{1}{a_{ii}}\bigl(b_i - \sum_{j \neq i} a_{ij} x_j^{\left(k\right)}\bigr)$。所有分量仅依赖上一轮向量，天然易于并行化。

2. Gauss–Seidel 迭代法：在更新第 $i$ 个分量时即时利用本轮已算出的 $x_1^{\left(k+1\right)}, \dots, x_{i-1}^{\left(k+1\right)}$，矩阵形式为 $\mathbf{x}^{\left(k+1\right)} = \left(\mathbf{D} + \mathbf{L}\right)^{-1}\bigl(\mathbf{b} - \mathbf{U}\mathbf{x}^{\left(k\right)}\bigr)$，在许多椭圆离散问题上收敛速度约为 Jacobi 的两倍。

3. 逐次超松弛法（Successive Over-Relaxation，SOR）：引入松弛因子 $\omega \in \RR$ 对 Gauss–Seidel 增量加权外推：

$$
\left(\mathbf{D} + \omega\mathbf{L}\right)\mathbf{x}^{\left(k+1\right)} = \omega\mathbf{b} + \bigl[\left(1 - \omega\right)\mathbf{D} - \omega\mathbf{U}\bigr]\mathbf{x}^{\left(k\right)}.
$$ {#eq-na-sor}

  当 $\omega = 1$ 时退化为 Gauss–Seidel；由 Ostrowski–Reich 定理，当 $\mathbf{A}$ 对称正定时，SOR 收敛的充要条件为 $0 < \omega < 2$，恰当选取 $\omega \in \left(1, 2\right)$ 可大幅加速收敛。

上述方法均可统一写作一般线性定常迭代 $\mathbf{x}^{\left(k+1\right)} = \mathbf{B}\mathbf{x}^{\left(k\right)} + \mathbf{c}$。设真解满足 $\mathbf{x}^* = \mathbf{B}\mathbf{x}^* + \mathbf{c}$，则误差 $\mathbf{e}^{\left(k\right)} \coloneqq \mathbf{x}^{\left(k\right)} - \mathbf{x}^*$ 满足递推 $\mathbf{e}^{\left(k+1\right)} = \mathbf{B}\mathbf{e}^{\left(k\right)} = \mathbf{B}^{k+1}\mathbf{e}^{\left(0\right)}$。

::: theorem {#thm-na-spectral-conv title="线性定常迭代的谱半径收敛定理"}
线性迭代 $\mathbf{x}^{\left(k+1\right)} = \mathbf{B}\mathbf{x}^{\left(k\right)} + \mathbf{c}$ 对任意初值 $\mathbf{x}^{\left(0\right)}$ 均收敛于唯一不动点 $\mathbf{x}^*$，当且仅当迭代矩阵 $\mathbf{B}$ 的谱半径严格小于 $1$：

$$
\rho\left(\mathbf{B}\right) \coloneqq \max_{i} \left\lvert \lambda_i\left(\mathbf{B}\right) \right\rvert < 1.
$$ {#eq-na-rho-lt-1}

  充分条件之一是存在某种诱导矩阵范数使得 $\left\lVert \mathbf{B} \right\rVert < 1$（例如 $\mathbf{A}$ 严格行对角占优时 Jacobi 与 Gauss–Seidel 必收敛）。
:::

::: proof
由矩阵分析中矩阵幂极限的刻画（将 $\mathbf{B}$ 化为 Jordan 标准形，或对任意 $\varepsilon > 0$ 构造诱导范数使 $\left\lVert \mathbf{B} \right\rVert \leq \rho\left(\mathbf{B}\right) + \varepsilon$），$\displaystyle \lim_{k \to \infty} \mathbf{B}^k = \mathbf{0}$ 当且仅当 $\rho\left(\mathbf{B}\right) < 1$[@horn-johnson-matrix]。当 $\rho\left(\mathbf{B}\right) < 1$ 时 $1$ 不是 $\mathbf{B}$ 的特征值，故 $\mathbf{I} - \mathbf{B}$ 非奇异、不动点唯一，且对一切 $\mathbf{e}^{\left(0\right)}$ 有 $\mathbf{e}^{\left(k\right)} = \mathbf{B}^k \mathbf{e}^{\left(0\right)} \to \mathbf{0}$。反之若存在 $\left\lvert \lambda \right\rvert \geq 1$ 及对应特征向量 $\mathbf{v} \neq \mathbf{0}$，取 $\mathbf{e}^{\left(0\right)} = \mathbf{v}$ 得 $\left\lVert \mathbf{e}^{\left(k\right)} \right\rVert = \left\lvert \lambda \right\rvert^k\left\lVert \mathbf{v} \right\rVert \not\to 0$。
:::

::: example {#ex-la-jacobi-step title="二元线性方程组的雅可比迭代"}
解 $2x+y=3$、$x+2y=3$。每一轮都用上一轮的值，分别算 $x'=\left(3-y\right)/2$ 和 $y'=\left(3-x\right)/2$。从零出发，两个分量一直相等，依次为 $0,1.5,0.75,1.125$。相对于真解 $1$，每步误差变为前一步的 $-1/2$，所以从两侧交替靠近。
:::

### 共轭梯度法、Krylov 子空间与预条件技术

求解大型实对称正定（SPD）线性方程组 $\mathbf{A}\mathbf{x} = \mathbf{b}$ 等价于最小化严格凸二次能量泛函

$$
\phi\left(\mathbf{x}\right) \coloneqq \frac{1}{2}\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x} - \mathbf{b}^{\mathsf{T}}\mathbf{x}, \qquad \nabla\phi\left(\mathbf{x}\right) = \mathbf{A}\mathbf{x} - \mathbf{b}.
$$ {numbered=false}

最速下降法（负梯度方向）在等高线狭长的病态椭圆谷中会产生剧烈之字形振荡；共轭梯度法（Conjugate Gradient，CG）则构造一组两两关于 $\mathbf{A}$ 共轭的搜索方向 $\mathbf{p}_i^{\mathsf{T}}\mathbf{A}\mathbf{p}_j = 0$（$i \neq j$），使每步一维精确线搜索在已张成的整个子空间上同时达到全局最优。从任意初值 $\mathbf{x}_0$ 出发，设 $\mathbf{r}_0 = \mathbf{b} - \mathbf{A}\mathbf{x}_0$、$\mathbf{p}_0 = \mathbf{r}_0$，第 $k$ 步（$k = 0, 1, \dots$）的核心更新为

$$
\begin{aligned}
      \alpha_k &= \frac{\mathbf{r}_k^{\mathsf{T}}\mathbf{r}_k}{\mathbf{p}_k^{\mathsf{T}}\mathbf{A}\mathbf{p}_k}, &
      \mathbf{x}_{k+1} &= \mathbf{x}_k + \alpha_k \mathbf{p}_k, &
      \mathbf{r}_{k+1} &= \mathbf{r}_k - \alpha_k \mathbf{A}\mathbf{p}_k, \\
      \beta_k &= \frac{\mathbf{r}_{k+1}^{\mathsf{T}}\mathbf{r}_{k+1}}{\mathbf{r}_k^{\mathsf{T}}\mathbf{r}_k}, &
      \mathbf{p}_{k+1} &= \mathbf{r}_{k+1} + \beta_k \mathbf{p}_k.
    \end{aligned}
$$ {#eq-na-cg-alg}

::: theorem {#thm-na-cg-conv title="共轭梯度法的正交性、有限步终止与收敛上界"}
设 $\mathbf{A} \in \RR^{n \times n}$ 对称正定。在精确算术下，只要算法尚未终止（$\mathbf{r}_k \neq \mathbf{0}$），由@ref(eq-na-cg-alg)生成的残差与搜索方向满足两两正交性 $\mathbf{r}_i^{\mathsf{T}}\mathbf{r}_j = 0$（$i \neq j$）与 $\mathbf{A}$-共轭性 $\mathbf{p}_i^{\mathsf{T}}\mathbf{A}\mathbf{p}_j = 0$（$i \neq j$），且至多经过 $n$ 步必得精确解 $\mathbf{x}^*$。此外，记能量范数 $\left\lVert \mathbf{e} \right\rVert_{\mathbf{A}} \coloneqq \sqrt{\mathbf{e}^{\mathsf{T}}\mathbf{A}\mathbf{e}}$，第 $k$ 步近似解在仿射 Krylov 子空间 $\mathbf{x}_0 + \mathcal{K}_k\left(\mathbf{A}, \mathbf{r}_0\right)$ 内极小化 $\left\lVert \mathbf{x} - \mathbf{x}^* \right\rVert_{\mathbf{A}}$，并满足切比雪夫多项式误差界

$$
\left\lVert \mathbf{x}_k - \mathbf{x}^* \right\rVert_{\mathbf{A}} \leq 2\left(\frac{\sqrt{\kappa_2\left(\mathbf{A}\right)} - 1}{\sqrt{\kappa_2\left(\mathbf{A}\right)} + 1}\right)^k \left\lVert \mathbf{x}_0 - \mathbf{x}^* \right\rVert_{\mathbf{A}}.
$$ {#eq-na-cg-bound}
:::

::: example {#ex-na-cg-factor title="条件数与共轭梯度法的迭代次数"}
把 @ref(eq-na-cg-bound) 右端的衰减因子记为 $q$，则

$$
q=\frac{\sqrt{\kappa_2(A)}-1}{\sqrt{\kappa_2(A)}+1}.
$$ {#eq-la-cg-bound}

当条件数为 $9$ 时，$q=1/2$。若希望误差的能量范数至多为初始值的百分之一，只需

$$
2q^k\leq 0.01\quad\Longleftrightarrow\quad k\geq 8.
$$ {#eq-ma-cg-bound}

这是精确算术下的充分条件，具体问题可能更早达到要求。
:::

在浮点运算中，由于舍入误差破坏长期正交性，CG 实际上被当作高速迭代法使用，其收敛速度由条件数平方根 $\sqrt{\kappa_2\left(\mathbf{A}\right)}$ 以及特征值聚团分布共同决定（显著优于最速下降法的 $\kappa_2\left(\mathbf{A}\right)$）。CG 是更为宏大的 Krylov 子空间方法家族的奠基成员：定义第 $m$ 阶 Krylov 子空间为

$$
\mathcal{K}_m\left(\mathbf{A}, \mathbf{r}_0\right) \coloneqq \Span\left\{\mathbf{r}_0, \mathbf{A}\mathbf{r}_0, \mathbf{A}^2\mathbf{r}_0, \dots, \mathbf{A}^{m-1}\mathbf{r}_0\right\}.
$$ {#eq-na-krylov}

例如广义极小残差法（GMRES）通过 Arnoldi 过程构造 $\mathcal{K}_m\left(\mathbf{A}, \mathbf{r}_0\right)$ 的标准正交基 $\mathbf{V}_m$（满足关系 $\mathbf{A}\mathbf{V}_m = \mathbf{V}_{m+1}\bar{\mathbf{H}}_m$，其中 $\bar{\mathbf{H}}_m$ 为 $\left(m + 1\right) \times m$ 上 Hessenberg 矩阵），在每一步求解小规模最小二乘问题 $\min_{\mathbf{x} \in \mathbf{x}_0 + \mathcal{K}_m} \left\lVert \mathbf{b} - \mathbf{A}\mathbf{x} \right\rVert_2$，广泛应用于一般非对称稀疏系统。为控制随 $m$ 线性增长的存储与正交化开销，大规模计算常采用重启动 GMRES($m$) 或短递推的 BiCGSTAB。@ref(tab-na-krylov-family)汇总了主要 Krylov 子空间求解器。

::: table {#tab-na-krylov-family caption="主要 Krylov 子空间线性求解器与特征值算法家族"}
| **方法名称** | **适用矩阵类型** | **核心最优性或结构特性** |
| --- | --- | --- |
| CG | 对称正定（SPD） | 极小化 $\mathbf{A}$-范数误差，三项短递推 |
| MINRES | 对称矩阵（含不定） | 基于 Lanczos 极小化 $2$-范数残差 |
| GMRES | 一般非对称方阵 | 基于 Arnoldi 极小化 $2$-范数残差，常配重启动 |
| BiCG / BiCGSTAB | 一般非对称方阵 | 双正交短递推，BiCGSTAB 显著平滑残差振荡 |
| LSQR / LSMR | 大规模稀疏最小二乘 | 基于 Golub–Kahan 双对角化，避免形成 $\mathbf{A}^{\mathsf{T}}\mathbf{A}$ |
| Lanczos / Arnoldi | 大规模稀疏特征值 | 分别将对称 / 一般矩阵投影为三对角 / Hessenberg 矩阵 |
:::

在工业级大规模计算中，单纯更换 Krylov 迭代法的效果往往远不如引入高效的预条件技术（Preconditioning）。预条件的核心思想是构造易于求逆且近似 $\mathbf{A}$ 的非奇异矩阵 $\mathbf{M}$，将原方程转化为左预条件系统 $\mathbf{M}^{-1}\mathbf{A}\mathbf{x} = \mathbf{M}^{-1}\mathbf{b}$（或右预条件、对称分裂预条件 $\mathbf{L}_M^{-1}\mathbf{A}\mathbf{L}_M^{-\mathsf{T}}$ 以维持 CG 所需的对称正定性），使得预条件系统的条件数显著降低且特征值高度聚团。常见预条件器包括对角 Jacobi 预条件、不完全 LU 分解（ILU）、不完全 Cholesky 分解（IC）、对称逐次超松弛（SSOR）、分块预条件、区域分解（Domain Decomposition）以及代数多重网格（AMG）。

## 特征值算法与矩阵函数计算 {#sec-na-eigen-matfunc}

### 幂迭代、反幂法与瑞利商迭代

依据 Abel–Ruffini 定理，五阶及以上矩阵的特征值不存在有限步代数求根公式，因此一切特征值数值算法本质上都是迭代的[@trefethen-bau; @golub-vanloan]。最基础的方法是幂迭代法（Power Iteration）：从单位向量 $\mathbf{x}_0$ 出发，反复执行矩阵乘法与归一化

$$
\mathbf{x}_{k+1} = \frac{\mathbf{A}\mathbf{x}_k}{\left\lVert \mathbf{A}\mathbf{x}_k \right\rVert_2},
$$ {numbered=false}

并借助瑞利商（Rayleigh Quotient）实时估计特征值：

$$
\lambda_k = \frac{\mathbf{x}_k^{\mathrm{H}}\mathbf{A}\mathbf{x}_k}{\mathbf{x}_k^{\mathrm{H}}\mathbf{x}_k}.
$$ {#eq-na-rayleigh}

若 $\mathbf{A}$ 可对角化且具有唯一模最大特征值 $\left\lvert \lambda_1 \right\rvert > \left\lvert \lambda_2 \right\rvert \geq \cdots \geq \left\lvert \lambda_n \right\rvert$，同时初值 $\mathbf{x}_0$ 在主特征向量 $\mathbf{v}_1$ 方向上的分量非零，则 $\mathbf{x}_k$ 按线性速率 $\left\lvert \lambda_2 / \lambda_1 \right\rvert^k$ 收敛至主特征方向；对埃尔米特矩阵而言，瑞利商估计量因驻点性质进一步具有二倍收敛速度 $\left\lvert \lambda_k - \lambda_1 \right\rvert = O\bigl(\left\lvert \lambda_2 / \lambda_1 \right\rvert^{2k}\bigr)$。幂迭代是 Google PageRank 与主成分提取等大规模主模态计算的核心工具。

当 $\left\lvert \lambda_2 / \lambda_1 \right\rvert$ 接近 $1$ 时幂迭代收敛缓慢，且它只能提取模最大特征值。通过引入移位 $\mu \in \CC$ 并对 $\left(\mathbf{A} - \mu\mathbf{I}\right)^{-1}$ 施用幂迭代，即得带移位的反幂法（Shift-and-Invert / Inverse Iteration）：每步求解线性系统 $\left(\mathbf{A} - \mu\mathbf{I}\right)\mathbf{y}_{k+1} = \mathbf{x}_k$ 再单位化 $\mathbf{x}_{k+1} = \mathbf{y}_{k+1} / \left\lVert \mathbf{y}_{k+1} \right\rVert_2$。该方法以速率 $\left\lvert \lambda_j - \mu \right\rvert / \min_{i \neq j} \left\lvert \lambda_i - \mu \right\rvert$ 迅速收敛到距离 $\mu$ 最近的特征值 $\lambda_j$（取 $\mu = 0$ 则提取模最小特征值）。进一步在每步将固定移位替换为当前瑞利商 $\mu_k = \mathbf{x}_k^{\mathrm{H}}\mathbf{A}\mathbf{x}_k / \left(\mathbf{x}_k^{\mathrm{H}}\mathbf{x}_k\right)$，便得到瑞利商迭代（Rayleigh Quotient Iteration，RQI）：

$$
\left(\mathbf{A} - \mu_k\mathbf{I}\right)\mathbf{y}_{k+1} = \mathbf{x}_k, \qquad \mathbf{x}_{k+1} = \frac{\mathbf{y}_{k+1}}{\left\lVert \mathbf{y}_{k+1} \right\rVert_2}.
$$ {numbered=false}

对于埃尔米特矩阵的单特征值，瑞利商迭代在局部具有惊人的三次收敛速度（每步精确有效位数约增至三倍）。

### QR 特征值算法与大规模稀疏特征值求解

欲同时求取稠密中小规模矩阵的全部特征值与 Schur 形式，标准算法是 Francis 与 Kublanovskaya 发展的 QR 算法（QR Algorithm）。其基本迭代从 $\mathbf{A}_0 = \mathbf{A}$ 开始，交替执行 QR 分解与逆序相乘：

$$
\mathbf{A}_k = \mathbf{Q}_k \mathbf{R}_k, \qquad \mathbf{A}_{k+1} = \mathbf{R}_k \mathbf{Q}_k.
$$ {#eq-na-qr-eig}

由于 $\mathbf{A}_{k+1} = \mathbf{R}_k \mathbf{Q}_k = \mathbf{Q}_k^{\mathrm{H}}\left(\mathbf{Q}_k \mathbf{R}_k\right)\mathbf{Q}_k = \mathbf{Q}_k^{\mathrm{H}}\mathbf{A}_k\mathbf{Q}_k$，每一步均为酉相似变换，严格保持全部特征值及对称性。直接对满矩阵做 QR 迭代每步代价为 $O\left(n^3\right)$，因此实际算法（如 LAPACK 的核心例程）包含三项关键加速技术：首先通过有限步 Householder 酉相似将矩阵约化为上 Hessenberg 矩阵（对称矩阵直接约化为三对角矩阵），使单步 QR 迭代降至 $O\left(n^2\right)$（对称情形仅 $O\left(n\right)$）；其次采用 Wilkinson 移位或 Francis 双步隐式移位实现局部二次乃至三次收敛；最后当次对角元小至机器精度以下时实施降阶（Deflation），把矩阵分裂为更小规模的子问题逐一求解，最终稳定输出实/复 Schur 分解。

对于维数极高（$n \sim 10^5 \text{--} 10^8$）且仅需少数极端特征值或低秩奇异结构的稀疏系统，常用投影与随机化算法归纳于@ref(tab-na-large-eig)。此外，在结构振动（刚度矩阵 $\mathbf{K}$ 与质量矩阵 $\mathbf{M}$）、有限元、量子化学与线性判别分析中，普遍出现广义特征值问题 $\mathbf{A}\mathbf{x} = \lambda\mathbf{B}\mathbf{x}$；当 $\mathbf{B}$ 对称正定时，可借助 Cholesky 分解 $\mathbf{B} = \mathbf{L}\mathbf{L}^{\mathsf{T}}$ 令 $\mathbf{y} = \mathbf{L}^{\mathsf{T}}\mathbf{x}$，化归为标准对称特征值问题 $\left(\mathbf{L}^{-1}\mathbf{A}\mathbf{L}^{-\mathsf{T}}\right)\mathbf{y} = \lambda\mathbf{y}$ 求解。

::: table {#tab-na-large-eig caption="大规模稀疏特征值与低秩逼近主流算法"}
| **算法名称** | **主要适用问题** | **基本思想** |
| --- | --- | --- |
| Lanczos 算法 | 大型对称/埃尔米特矩阵极端特征值 | 构造三对角 Krylov 投影矩阵并计算 Ritz 值（常配重正交化） |
| Arnoldi 算法（IRAM） | 大型一般非对称矩阵部分特征值 | 构造上 Hessenberg 投影矩阵，结合隐式重启动控制内存 |
| LOBPCG | 大型对称广义特征值问题 | 局部最优分块预条件共轭梯度，天然支持预条件加速 |
| Davidson 算法 | 量子化学对角占优大型矩阵 | 结合对角预条件扩展搜索子空间 |
| 子空间迭代（Subspace Iteration） | 多个主特征向量同时提取 | 块幂迭代结合 Rayleigh–Ritz 投影正交化 |
| 随机化 SVD（Randomized SVD） | 超大规模近似低秩矩阵分解 | 随机高斯投影、幂迭代增强、QR 正交化与小矩阵 SVD |
:::

### 按所需的谱信息选择方法 {#sec-la-eigen-algos}

只要少数几个方向时，可以避免计算整个谱。选取方法前还要问能否解移位方程，以及能否高效计算矩阵与向量的乘积。

::: table {#tab-la-eigen-algos caption="从计算目标选择谱算法"}
| 计算目标 | 方法 | 使用条件或代价 |
| --- | --- | --- |
| 模最大的特征值及方向 | 幂迭代 | 典型情形是可对角化且主特征值模严格占优，初值含有该方向的非零分量 |
| 指定移位附近的特征对 | 反迭代 | 反复解移位方程，固定移位时可以复用分解 |
| 精化一个已有近似 | 瑞利商迭代 | 对称矩阵的单特征值附近可局部三次收敛，移位变化会增加求解成本 |
| 稠密矩阵的整个谱 | 带移位 QR | 先约化到 Hessenberg 形，对称时可约化到三对角形 |
| 稀疏矩阵的少数极端特征对 | Lanczos 或 Arnoldi | 只需矩阵向量乘积，注意基向量的正交性 |
| 实对称矩阵的完整正交特征基 | Jacobi 旋转 | 反复用平面旋转消去非对角元 |
| 大矩阵的低秩近似 | 随机化 SVD | 先估算主要列空间，再对压缩矩阵做 SVD |
:::

### 矩阵函数的数值计算

矩阵函数（如矩阵指数 $\displaystyle \mathrm{e}^{\mathbf{A}} \coloneqq \sum_{k=0}^{\infty} \frac{\mathbf{A}^k}{k!}$、矩阵对数 $\log\mathbf{A}$、矩阵平方根 $\mathbf{A}^{1/2}$ 以及三角函数 $\sin\mathbf{A}$）在常微分方程组 $\frac{\mathrm{d} \mathbf{x}}{\mathrm{d} t} = \mathbf{A}\mathbf{x}$（解析解 $\mathbf{x}\left(t\right) = \mathrm{e}^{t\mathbf{A}}\mathbf{x}\left(0\right)$）、控制论与量子演化中居于中心位置。直接截断幂级数或利用特征分解 $\mathbf{V}\mathrm{e}^{\boldsymbol{\Lambda}}\mathbf{V}^{-1}$ 计算 $\mathrm{e}^{\mathbf{A}}$ 在矩阵范数很大（严重灾难性消去）或矩阵接近亏损（$\kappa_2\left(\mathbf{V}\right)$ 极大）时均可能彻底失败。

现代计算矩阵指数的标准方法（如 SciPy 的 `expm`）是缩放与平方法（Scaling and Squaring）结合对角 Padé 逼近：利用恒等式

$$
\mathrm{e}^{\mathbf{A}} = \left(\mathrm{e}^{\mathbf{A} / 2^s}\right)^{2^s},
$$ {#eq-na-scale-square}

先选取非负整数 $s$ 使 $\left\lVert \mathbf{A} / 2^s \right\rVert$ 足够小，对缩小后的矩阵施用高阶有理 Padé 逼近（例如 $\left[13/13\right]$ 阶），再连续执行 $s$ 次矩阵平方。对于一般解析矩阵函数 $f\left(\mathbf{A}\right)$，标准方法为基于 Schur 分解的 Schur–Parlett 算法；而在高维稀疏动力系统中，人们往往仅需计算矩阵指数作用于向量的结果 $\mathrm{e}^{t\mathbf{A}}\mathbf{v}$，此时无需显式构造稠密的 $\mathrm{e}^{t\mathbf{A}}$，直接利用 Krylov 子空间（Arnoldi 或 Lanczos）将运算投影至低维 Hessenberg/三对角矩阵即可高效完成。

## 从误差诊断到正则化 {#sec-ma-numerical-la}

### 小残差是否保证解准确

在有限精度浮点算术下，记方程 $\mathbf{A}\mathbf{x} = \mathbf{b}$ 的精确解为 $\mathbf{x}$，计算解为 $\hat{\mathbf{x}}$。前向误差（Forward Error）$\left\lVert \hat{\mathbf{x}} - \mathbf{x} \right\rVert$ 衡量输出与真解的距离；后向误差（Backward Error）则反过来询问：$\hat{\mathbf{x}}$ 是某受扰问题 $\left(\mathbf{A} + \Delta\mathbf{A}\right)\hat{\mathbf{x}} = \mathbf{b} + \Delta\mathbf{b}$ 的精确解时，所需最小相对扰动有多小？记残差为 $\mathbf{r} \coloneqq \mathbf{b} - \mathbf{A}\hat{\mathbf{x}}$，归一化残差指标

$$
\eta \coloneqq \frac{\left\lVert \mathbf{r} \right\rVert}{\left\lVert \mathbf{A} \right\rVert\left\lVert \hat{\mathbf{x}} \right\rVert + \left\lVert \mathbf{b} \right\rVert}
$$ {numbered=false}

定量刻画了范数意义下的最小相对后向误差。数值线性代数最核心的一条经验定律可概括为：

$$
\text{相对前向误差量级} \lesssim \kappa\left(\mathbf{A}\right) \times \text{相对后向误差量级}.
$$ {numbered=false}

较小的后向误差说明算出的结果精确地解了一个邻近问题。问题本身很敏感时，两个邻近问题的解却可能相距很远。求解时可直接使用分解，无须先构造逆矩阵。尤其在满列秩最小二乘问题中，正规方程把条件数平方，详见 @ref(math-algebra::prop-la-cond-ata)。

$$
\kappa_2\left(\mathbf{A}^{\mathsf{T}}\mathbf{A}\right) = \kappa_2\left(\mathbf{A}\right)^2,
$$ {#eq-ma-cond-square}

若最小奇异值很小，优先考虑 QR 或 SVD。

### 用正则化抑制小奇异值方向的噪声

当面对病态线性逆问题 $\mathbf{A}\mathbf{x} \approx \mathbf{b}$ 且观测 $\mathbf{b}$ 含噪声时，直接求伪逆 $\displaystyle \mathbf{A}^+\mathbf{b} = \sum_{i:\sigma_i>0} \sigma_i^{-1}\left(\mathbf{u}_i^{\mathsf{T}}\mathbf{b}\right)\mathbf{v}_i$ 会被极小奇异值 $\sigma_i \ll 1$ 剧烈放大噪声。Tikhonov 正则化（岭回归）通过加入 $\ell_2$ 惩罚项稳定求解：

$$
\begin{aligned}
\min_{\mathbf{x}} \left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2 + \alpha\left\lVert \mathbf{x} \right\rVert_2^2
  \implies \mathbf{x}_\alpha &= \left(\mathbf{A}^{\mathsf{T}}\mathbf{A} + \alpha\mathbf{I}\right)^{-1}\mathbf{A}^{\mathsf{T}}\mathbf{b} \\
  &= \sum_{i=1}^{r} \frac{\sigma_i}{\sigma_i^2 + \alpha}\left(\mathbf{u}_i^{\mathsf{T}}\mathbf{b}\right)\mathbf{v}_i.
\end{aligned}
$$ {#eq-ma-tikhonov}

正则化参数 $\alpha > 0$ 把滤波因子 $\sigma_i^{-1}$ 平滑修正为 $\frac{\sigma_i}{\sigma_i^2 + \alpha}$：对大奇异值（$\sigma_i^2 \gg \alpha$）几乎保持信号不失真，对小奇异值（$\sigma_i^2 \ll \alpha$）则将其压制至趋近于零，在偏差与方差之间取得权衡。可以用 @ref(tab-ma-algo-guide) 区分几种常见的误差来源。

::: table {#tab-ma-algo-guide caption="数值误差的来源与诊断方法"}
| 现象 | 先检查 | 可尝试的处理 |
| --- | --- | --- |
| 残差小，右端略有变化解就大变 | 条件数与小奇异值 | 结合噪声水平考虑截断 SVD 或 Tikhonov 正则化 |
| 正规方程的解明显偏离 QR 解 | 条件数平方与工作精度 | 直接对原矩阵做 QR 或 SVD |
| 迭代残差下降很慢 | 尺度差异与预条件后的谱 | 缩放变量，比较预条件前后的迭代次数 |
| 矩阵只改变少数方向 | 更新的秩和小系统是否病态 | 比较重新分解与 @ref(math-algebra::thm-ma-woodbury, text="低秩更新") 的残差 |
| 指数作用在一个向量上时内存不足 | 是否真的需要整个矩阵指数 | 用 Krylov 投影近似指数对该向量的作用 |
:::

## 迭代与误差练习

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
精确解为 $\left(5,5,5\right)^{\mathsf T}$。三个方程为 $x_1=\left(15+x_2\right)/4$、$x_2=\left(10+x_1+x_3\right)/4$、$x_3=\left(10+x_2\right)/3$。Jacobi 法右侧全用旧值，Gauss–Seidel 法立即使用已更新的分量。代入整理得到

$$
T_J=\begin{bmatrix}0&1/4&0\\1/4&0&1/4\\0&1/3&0\end{bmatrix},
\qquad
T_{GS}=\begin{bmatrix}0&1/4&0\\0&1/16&1/4\\0&1/48&1/12\end{bmatrix}.
$$ {numbered=false}

初值为零，故下表第一行也是相应迭代的常数向量。其后每步按 $x^{\left(k+1\right)}=Tx^{\left(k\right)}+x^{\left(1\right)}$ 计算，表内保留六位小数。

| 步数 | Jacobi | Gauss–Seidel |
| --- | --- | --- |
| 1 | $3.750000,2.500000,3.333333$ | $3.750000,3.437500,4.479167$ |
| 2 | $4.375000,4.270833,4.166667$ | $4.609375,4.772135,4.924045$ |
| 3 | $4.817708,4.635417,4.756944$ | $4.943034,4.966770,4.988923$ |

特征多项式依次为 $t\left(t^2-7/48\right)$ 和 $t^2\left(t-7/48\right)$，故谱半径分别为 $\sqrt{7/48}$ 和 $7/48$。本例中后者等于前者的平方，这一关系描述渐近误差衰减，不能直接推断实际运行时间。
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
特征方程为 $\lambda^2-7\lambda+11=0$，得 $\lambda_{1,2}=\left(7\pm\sqrt5\right)/2$。最大特征值约为 $4.618034$。令 $y_k=A^kx_0$，则每一步归一化的结果为 $x_k=y_k/\left\lVert y_k\right\rVert_2$。瑞利商不受归一化影响。

| $k$ | $x_k$ | 瑞利商 $y_k^{\mathsf T}Ay_k/\left(y_k^{\mathsf T}y_k\right)$ |
| --- | --- | --- |
| 1 | $\left(4,1\right)^{\mathsf T}/\sqrt{17}$ | $75/17\approx4.411765$ |
| 2 | $\left(17,7\right)^{\mathsf T}/\sqrt{338}$ | $1541/338\approx4.559172$ |
| 3 | $\left(75,38\right)^{\mathsf T}/\sqrt{7069}$ | $32532/7069\approx4.602065$ |

在标准正交特征基下，两个分量之比为 $t_k=\left(c_2/c_1\right)\left(\lambda_2/\lambda_1\right)^k$，其中 $c_i$ 是初始坐标。瑞利商与最大特征值的绝对误差为 $\left(\lambda_1-\lambda_2\right)t_k^2/\left(1+t_k^2\right)$，故误差按比值的平方衰减。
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
取归一化后的 $\left(1,0.2,0.1\right)^{\mathsf T}$ 为初值。每一步解 $\left(A-\mu I\right)y=x$，再令 $x=y/\left\lVert y\right\rVert_2$，以 $\theta=x^{\mathsf T}Ax$ 为估计值。每次求解前，若 $\left\lVert Ax-\theta x\right\rVert_2<10^{-7}$ 则停止。双精度计算的一组结果如下。

| 方法 | 位移 | 求解次数 | 估计值 | 最终残差范数 |
| --- | --- | ---: | ---: | ---: |
| 反幂迭代 | $0$ | 14 | 0.58578644 | $7.53\times10^{-8}$ |
| 固定位移反幂迭代 | $2.1$ | 7 | 2.00000000 | $2.32\times10^{-8}$ |
| 瑞利商迭代 | 当前 $\theta$ | 4 | 2.00000000 | $2.01\times10^{-10}$ |

特征值为 $2-\sqrt2,2,2+\sqrt2$。前两种方法的方向误差渐近线性衰减，因子分别为 $\left(2-\sqrt2\right)/2$ 和 $0.1/\left(\sqrt2-0.1\right)$。瑞利商迭代在实对称矩阵的单特征向量附近有局部三次收敛性，最终收敛到哪个特征对取决于初值。若位移恰等于特征值，系数矩阵奇异，须先检查残差，未达到精度时可微调位移。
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
第 $1$ 步：$\mathbf{r}_0 = \mathbf{p}_0 = \left(1, 2\right)^{\mathsf{T}}$，$\alpha_0 = \frac{1}{4}$，$\mathbf{x}_1 = \left(\frac{1}{4}, \frac{1}{2}\right)^{\mathsf{T}}$，$\mathbf{r}_1 = \left(-\frac{1}{2}, \frac{1}{4}\right)^{\mathsf{T}}$，$\beta_0 = \frac{1}{16}$，$\mathbf{p}_1 = \left(-\frac{7}{16}, \frac{3}{8}\right)^{\mathsf{T}}$；第 $2$ 步：$\alpha_1 = \frac{4}{11}$，$\mathbf{x}_2 = \left(\frac{1}{11}, \frac{7}{11}\right)^{\mathsf{T}}$，恰好等于精确解且 $\mathbf{p}_0^{\mathsf{T}}\mathbf{A}\mathbf{p}_1 = 0$、$\mathbf{r}_0^{\mathsf{T}}\mathbf{r}_1 = 0$。精确算术下，非零搜索方向两两 $A$-共轭，因而线性无关。若算法未提前得到精确解，至多 $n$ 次迭代后这些方向便张成全空间，正交于全部方向的残差只能为零。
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
对非零向量 $x$，有 $x^{\mathsf T}Ax=x^{\mathsf T}Dx+0.01\left(\mathbf1^{\mathsf T}x\right)^2>0$。由最大、最小特征值之比得 $\kappa_2\left(A\right)\approx991669.93$。

注意 $M=D+0.01I$。令 $u=M^{-1/2}\mathbf1$，则

$$
M^{-1/2}AM^{-1/2}=I-0.01M^{-1}+0.01uu^{\mathsf T}.
$$ {numbered=false}

因此还存在对角修正项。预条件后的最小与最大特征值约为 $0.99051$ 与 $1.07119$。以零向量为初值，相对残差容差为 $10^{-8}$，双精度下一次实验中 CG 与 PCG 分别迭代了 $1139$ 和 $4$ 次。精确算术下的有限步终止结论依赖搜索方向的共轭性，浮点运算可能破坏该性质，实际次数随实现而变。

```python
import numpy as np
from scipy.sparse.linalg import cg
import matplotlib.pyplot as plt

A = np.diag(np.logspace(0, 6, 100)) + 0.01
b = np.ones(100)
for label, inv in [('CG', None), ('PCG', np.diag(1 / np.diag(A)))]:
    history = [1.0]
    def record(x):
        history.append(np.linalg.norm(b - A @ x) / np.linalg.norm(b))
    x, info = cg(A, b, M=inv, rtol=1e-8, atol=0, maxiter=5000, callback=record)
    print(label, info, len(history) - 1, history[-1])
    plt.semilogy(history, label=label)
plt.xlabel('Iteration')
plt.ylabel('Relative residual')
plt.legend()
plt.show()
```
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
用 70 位十进制精度构造精确分数的近似值。Hilbert 矩阵是单项式在区间 $\left[0,1\right]$ 上的 Gram 矩阵，正定，故可用最大、最小特征值之比计算条件数。

| $n$ | 3 | 5 | 8 | 10 | 12 | 15 |
| --- | --- | --- | --- | --- | --- | --- |
| $\kappa_2$ | $524.06$ | $4.7661\times10^5$ | $1.5258\times10^{10}$ | $1.6026\times10^{13}$ | $1.7132\times10^{16}$ | $6.1166\times10^{20}$ |

对四种解分别记录相对前向误差 $\|\hat x-\mathbf1\|_2/\sqrt n$ 与相对残差 $\|H\hat x-b\|_2/\|b\|_2$。高精度对照组应在高精度下直接构造 $H,b$，避免放大已舍入的双精度输入。条件数大意味着对某些扰动敏感，不能断言每个右端或每种算法都会出现同样大的误差。显式求逆后再乘右端还会引入额外舍入误差。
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
直接求逆得 $\left(1.001,0.9,11\right)^{\mathsf T}$。对每个分量求导并令其为零，得 $x_i=\sigma_i b_i/\left(\sigma_i^2+\alpha\right)$。用无噪声右端求解时，第 $i$ 个分量相对于真值的偏差为 $-\alpha/\left(\sigma_i^2+\alpha\right)$。下表均用欧氏范数。

| $\alpha$ | 解误差 | 残差 | 解范数 | 无噪声偏差 |
| --- | --- | --- | --- | --- |
| $10^{-10}$ | 9.89159 | 0.0000109 | 10.97396 | 0.00990 |
| $10^{-8}$ | 4.50111 | 0.0005500 | 5.66232 | 0.50000 |
| $10^{-6}$ | 0.89772 | 0.0010927 | 1.34458 | 0.99015 |
| $10^{-4}$ | 1.14031 | 0.0046335 | 1.09741 | 1.11794 |
| $10^{-2}$ | 1.40795 | 0.0133731 | 0.99113 | 1.40726 |

以残差为横坐标、解范数为纵坐标，在双对数坐标中依次连接这五个点得到离散 L 曲线。给定五个候选值中 $10^{-6}$ 的解误差最小。未知真解时不能据此直接选择参数，可结合噪声估计或在转弯区域加密取样。
:::

::: exercise {#ex-la-135 title="数值计算实验：病态线性系统分析"}
构造 $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$，其中 $\mathbf{U}, \mathbf{V} \in \RR^{10 \times 10}$ 为随机正交矩阵，奇异值为 $\sigma_i = 10^{-8i / 9}$（$i = 0, \dots, 9$）。选取真实解 $\mathbf{x}_{\mathrm{true}}$ 并生成带噪右端项 $\mathbf{b} = \mathbf{A}\mathbf{x}_{\mathrm{true}} + \boldsymbol{\varepsilon}$，设计数值实验比较正规方程、QR 分解、SVD 最小二乘求解器与吉洪诺夫正则化四种方法的残差范数、真实解误差与条件数敏感性，并讨论噪声水平与正则化系数的影响。
:::

::: solution {fold="closed"}
实验设计要点：通过随机高斯矩阵的 QR 分解生成正交阵 $\mathbf{U}, \mathbf{V}$，构造 $\kappa_2\left(\mathbf{A}\right) = 10^8$ 的病态矩阵 $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$；四种方法分别对应解 $\left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)\mathbf{x} = \mathbf{A}^{\mathsf{T}} \mathbf{b}$、解 $\mathbf{R}\mathbf{x} = \mathbf{Q}^{\mathsf{T}} \mathbf{b}$、以 SVD 计算 $\mathbf{V}\boldsymbol{\Sigma}^+ \mathbf{U}^{\mathsf{T}} \mathbf{b}$ 以及求解增广最小二乘 $\min_{\mathbf{x}} \left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2 + \lambda\left\lVert \mathbf{x} \right\rVert_2^2$。核心数值结论在于残差误差远不等于真实解误差：在 $\kappa_2\left(\mathbf{A}\right) = 10^8$ 时正规方程条件数平方至 $10^{16}$ 导致严重精度崩溃，QR 与 SVD 在无噪或微噪时能保持约 $8$ 位有效数字，但在观测噪声较大时仍会被小奇异值倒数放大；适当选取吉洪诺夫正则化系数 $\lambda$ 可滤除小奇异值噪声分量，显著降低真实解误差。
:::
