---
id: ch-la-numerical
title: "矩阵分析与数值线性代数"
---

# 矩阵分析与数值线性代数

右端读数只改动千分之一，解也只会改动千分之一吗？先在精确计算中测量问题对输入的敏感度，再讨论浮点计算引入的额外误差 [@horn-johnson-matrix]。

## 矩阵范数与条件数 {#sec-la-norms-cond}

### 常用矩阵范数

矩阵范数将矩阵映射为非负实数，同样满足正定性、绝对齐次性与三角不等式；许多矩阵范数还满足次乘性 $\left\lVert \mathbf{A}\mathbf{B} \right\rVert \leq \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{B} \right\rVert$。最重要的一类是由向量 $L_p$ 范数自然诱导的算子范数（Induced Matrix Norm）：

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

注意到所有沙滕 $p$-范数（包括谱范数、Frobenius 范数与核范数）仅依赖于矩阵的奇异值，因而在左乘或右乘任意正交（酉）矩阵时保持不变，称作酉不变范数（Unitarily Invariant Norms）。其中核范数是矩阵秩函数 $\rank\left(\mathbf{A}\right)$ 在单位谱范数球上的最紧凸包络，因而在低秩矩阵补全与压缩感知中扮演着与向量 $L_1$ 范数平行的角色。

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

## 线性方程组的直接法与迭代法 {#sec-la-solvers}

对于中小规模稠密矩阵，基于矩阵分解的直接法以确定步数给出高精度解；对于偏微分方程离散、图网络与科学仿真中动辄数百万维的大型稀疏矩阵，直接分解往往引发严重的非零元“填充（Fill-in）”，此时必须转向仅依赖矩阵–向量乘法（SpMV）的迭代法。主流直接与迭代求解器汇总于 @ref(tab-la-solvers)。

::: table {#tab-la-solvers caption="线性方程组常用直接求解器与迭代求解器"}
| **算法名称** | **类别** | **适用矩阵与核心特征** |
| --- | --- | --- |
| LU 求解器（选主元） | 直接法 | 一般稠密方阵，复杂度 $O\left(n^3\right)$ |
| Cholesky 求解器 | 直接法 | 实对称正定矩阵，计算量与内存为 LU 的一半 |
| QR 求解器 | 直接法 | 满列秩最小二乘问题，避免条件数平方 |
| SVD 求解器 | 直接法 | 秩亏或严重病态系统，数值最稳健 |
| 雅可比（Jacobi）迭代 | 定常迭代 | 将 $\mathbf{A} = \mathbf{D} + \mathbf{L} + \mathbf{U}$ 分裂，天然高度并行 |
| 高斯–赛德尔 / SOR | 定常迭代 | 原地更新加速收敛，SOR 引入松弛因子 $\omega$ |
| 共轭梯度法（CG） | Krylov 子空间 | 大规模对称正定稀疏系统，精确算术下至多 $n$ 步收敛 |
| MINRES | Krylov 子空间 | 大规模实对称不定稀疏系统 |
| GMRES / BiCGSTAB | Krylov 子空间 | 一般非对称大规模稀疏系统 |
| LSQR | Krylov 子空间 | 大规模稀疏最小二乘问题 |
| 多重网格法（Multigrid） | 分层迭代 | 椭圆型 PDE 离散系统，常可达到最优 $O\left(n\right)$ 复杂度 |
:::

对于一般定常分裂迭代 $\mathbf{x}^{\left(k+1\right)} = \mathbf{T}\mathbf{x}^{\left(k\right)} + \mathbf{c}$（如雅可比迭代中 $\mathbf{T} = -\mathbf{D}^{-1}\left(\mathbf{L} + \mathbf{U}\right)$），误差向量 $\mathbf{e}^{\left(k\right)} = \mathbf{x}^{\left(k\right)} - \mathbf{x}^*$ 满足 $\mathbf{e}^{\left(k\right)} = \mathbf{T}^k \mathbf{e}^{\left(0\right)}$。利用若尔当标准形易证：该迭代对任意初值均收敛于真解的充要条件是迭代矩阵的谱半径严格小于 $1$，即 $\rho\left(\mathbf{T}\right) < 1$。

::: example {#ex-la-jacobi-step title="雅可比迭代怎样更新两个分量？"}
解 $2x+y=3$、$x+2y=3$。每一轮都用上一轮的值，分别算 $x'=\left(3-y\right)/2$ 和 $y'=\left(3-x\right)/2$。从零出发，两个分量一直相等，依次为 $0,1.5,0.75,1.125$。相对于真解 $1$，每步误差变为前一步的 $-1/2$，所以从两侧交替靠近。
:::

对于对称正定系统 $\mathbf{A}\mathbf{x} = \mathbf{b}$，共轭梯度法（Conjugate Gradient, CG）等价于在依次扩张的 Krylov 子空间 $\mathcal{K}_k\left(\mathbf{A}, \mathbf{r}_0\right) = \Span\left(\mathbf{r}_0, \mathbf{A}\mathbf{r}_0, \dots, \mathbf{A}^{k-1}\mathbf{r}_0\right)$ 上极小化二次能量函数 $\frac{1}{2}\mathbf{x}^{\mathsf{T}} \mathbf{A}\mathbf{x} - \mathbf{b}^{\mathsf{T}}\mathbf{x}$。它每次迭代生成关于 $\mathbf{A}$ 共轭的搜索方向（$\mathbf{p}_i^{\mathsf{T}} \mathbf{A} \mathbf{p}_j = 0$，$i \neq j$），第 $k$ 步的 $\mathbf{A}$-范数误差满足经典切比雪夫界

$$
\left\lVert \mathbf{x}_k - \mathbf{x}^* \right\rVert_{\mathbf{A}} \leq 2 \left(\frac{\sqrt{\kappa_2\left(\mathbf{A}\right)} - 1}{\sqrt{\kappa_2\left(\mathbf{A}\right)} + 1}\right)^k \left\lVert \mathbf{x}_0 - \mathbf{x}^* \right\rVert_{\mathbf{A}},
$$ {#eq-la-cg-bound}

其收敛速度依赖于 $\sqrt{\kappa_2\left(\mathbf{A}\right)}$ 而非梯度下降的 $\kappa_2\left(\mathbf{A}\right)$，因此配合良好预条件器后具有极高效率。

为高效存储大规模稀疏矩阵并加速 SpMV，数值库普遍采用压缩存储格式：COO（Coordinate）用三个等长数组记录非零元的行号、列号与值，最适合矩阵构建与增量组装；CSR（Compressed Sparse Row）按行压缩行指针，适合高效行切片与标准 SpMV；CSC（Compressed Sparse Column）按列压缩，适合列切片与稀疏直接分解；BSR（Block Sparse Row）面向小稠密块结构；DIA（Diagonal）与 ELL（ELLPACK）则分别针对带状对角矩阵与每行非零元个数相近的 GPU 并行计算。

## 特征值数值算法 {#sec-la-eigen-algos}

依据阿贝尔–鲁菲尼定理，阶数 $n \geq 5$ 的一般多项式不存在根式求根公式，这意味着任何通用特征值算法本质上都必须是迭代算法。常见谱计算方法汇总于 @ref(tab-la-eigen-algos)。

::: table {#tab-la-eigen-algos caption="常用特征值与奇异值数值算法"}
| **算法名称** | **核心思想与适用场景** |
| --- | --- |
| 幂迭代（Power Iteration） | 反复计算 $\mathbf{x}_{k+1} = \mathbf{A}\mathbf{x}_k / \left\lVert \mathbf{A}\mathbf{x}_k \right\rVert_2$，以比值 $\left\lvert \lambda_2 / \lambda_1 \right\rvert$ 线性收敛至主导特征向量 |
| 反迭代（Inverse Iteration） | 对 $\left(\mathbf{A} - \mu \mathbf{I}\right)^{-1}$ 施幂迭代，快速锁定最接近移位 $\mu$ 的特征值与特征向量 |
| 瑞利商迭代（RQI） | 每步将移位 $\mu_k$ 动态更新为当前瑞利商 $R_{\mathbf{A}}\left(\mathbf{x}_k\right)$，对对称矩阵呈局部三次收敛 |
| QR 算法 | 反复执行正交相似更新 $\mathbf{A}_k = \mathbf{Q}_k \mathbf{R}_k \mapsto \mathbf{A}_{k+1} = \mathbf{R}_k \mathbf{Q}_k$（配合 Hessenberg 约化与原点移位），收敛至舒尔形，是中小规模稠密矩阵求全部特征值的标准算法 |
| Lanczos / Arnoldi 迭代 | 在 Krylov 子空间上将大型稀疏对称/一般矩阵投影为极小维三对角/上 Hessenberg 矩阵，高效提取极端特征对 |
| Jacobi 特征值算法 | 通过一系列平面 Givens 旋转消去对称矩阵最大非对角元，数值精度高且易于并行 |
| 随机化 SVD（Randomized SVD） | 利用随机高斯投影矩阵 $\mathbf{Y} = \mathbf{A}\boldsymbol{\Omega}$ 捕获列空间主要子空间，再在低维空间精确 SVD，极大加速超大规模矩阵的低秩分解 |
:::

## 矩阵函数与低秩更新恒等式 {#sec-la-mat-funcs}

### 矩阵指数与一般矩阵函数

借助绝对收敛的幂级数，标量解析函数可自然延拓至方阵空间。其中最重要的是矩阵指数（Matrix Exponential）：

$$
\mathrm{e}^{\mathbf{A}} = \exp\left(\mathbf{A}\right) = \sum_{k=0}^\infty \frac{\mathbf{A}^k}{k!} = \mathbf{I} + \mathbf{A} + \frac{\mathbf{A}^2}{2!} + \frac{\mathbf{A}^3}{3!} + \cdots.
$$ {#eq-la-mat-exp}

由于 $\left\lVert \mathbf{A}^k / k! \right\rVert \leq \left\lVert \mathbf{A} \right\rVert^k / k!$，该级数对任意有限维方阵 $\mathbf{A} \in \CC^{n \times n}$ 恒绝对收敛。须小心矩阵乘法的非交换性：$\mathrm{e}^{\mathbf{A} + \mathbf{B}} = \mathrm{e}^{\mathbf{A}} \mathrm{e}^{\mathbf{B}}$ 一般仅在 $\mathbf{A}\mathbf{B} = \mathbf{B}\mathbf{A}$ 时成立；但 $\mathrm{e}^{t\mathbf{A}}$ 与 $\mathrm{e}^{s\mathbf{A}}$ 恒交换，且 $\frac{\mathrm{d} }{\mathrm{d} t} \mathrm{e}^{t\mathbf{A}} = \mathbf{A} \mathrm{e}^{t\mathbf{A}} = \mathrm{e}^{t\mathbf{A}} \mathbf{A}$，由此立得齐次常系数线性微分方程组 $\frac{\mathrm{d} \mathbf{x}}{\mathrm{d} t} = \mathbf{A}\mathbf{x}$ 的唯一精确解为 $\mathbf{x}\left(t\right) = \mathrm{e}^{t\mathbf{A}}\mathbf{x}\left(0\right)$。

若方阵 $\mathbf{A} = \mathbf{P}\boldsymbol{\Lambda}\mathbf{P}^{-1}$ 可对角化，则对任何在特征值处有定义的标量函数 $f$，直接定义

$$
f\left(\mathbf{A}\right) = \mathbf{P}\,\diag\left(f\left(\lambda_1\right), \dots, f\left(\lambda_n\right)\right)\,\mathbf{P}^{-1},
$$ {numbered=false}

如矩阵对数 $\log \mathbf{A}$、正定矩阵平方根 $\mathbf{A}^{1/2}$、矩阵幂 $\mathbf{A}^\alpha$ 与矩阵符号函数 $\operatorname{sign}\left(\mathbf{A}\right)$；对不可对角化矩阵，则可通过若尔当块上的泰勒展开或柯西积分公式严格定义。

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
（1）直接将 $\mathbf{A} + \mathbf{U}\mathbf{C}\mathbf{V}$ 与 @ref(eq-la-woodbury) 右端相乘并化简：

$$
\begin{aligned}
&\left(\mathbf{A} + \mathbf{U}\mathbf{C}\mathbf{V}\right)\left(\mathbf{A}^{-1} - \mathbf{A}^{-1} \mathbf{U} \left(\mathbf{C}^{-1} + \mathbf{V} \mathbf{A}^{-1} \mathbf{U}\right)^{-1} \mathbf{V} \mathbf{A}^{-1}\right) \\
    &\quad = \mathbf{I}_n + \mathbf{U} \mathbf{C} \mathbf{V} \mathbf{A}^{-1} - \mathbf{U} \left(\mathbf{C}^{-1} + \mathbf{V} \mathbf{A}^{-1} \mathbf{U}\right)^{-1} \mathbf{V} \mathbf{A}^{-1} - \mathbf{U} \mathbf{C} \mathbf{V} \mathbf{A}^{-1} \mathbf{U} \left(\mathbf{C}^{-1} + \mathbf{V} \mathbf{A}^{-1} \mathbf{U}\right)^{-1} \mathbf{V} \mathbf{A}^{-1} \\
    &\quad = \mathbf{I}_n + \mathbf{U} \mathbf{C} \mathbf{V} \mathbf{A}^{-1} - \mathbf{U} \mathbf{C} \left(\mathbf{C}^{-1} + \mathbf{V} \mathbf{A}^{-1} \mathbf{U}\right)\left(\mathbf{C}^{-1} + \mathbf{V} \mathbf{A}^{-1} \mathbf{U}\right)^{-1} \mathbf{V} \mathbf{A}^{-1} \\
    &\quad = \mathbf{I}_n + \mathbf{U} \mathbf{C} \mathbf{V} \mathbf{A}^{-1} - \mathbf{U} \mathbf{C} \mathbf{V} \mathbf{A}^{-1} = \mathbf{I}_n,
\end{aligned}
$$ {numbered=false}

即证@ref(eq-la-woodbury)；令 $k = 1, \mathbf{C} = 1$ 立得@ref(eq-la-sherman-morrison)。

（3）构造分块矩阵

$$
\mathbf{M} = \begin{bmatrix} \mathbf{A} & -\mathbf{U} \\ \mathbf{V} & \mathbf{C}^{-1} \end{bmatrix}.
$$ {numbered=false}

从两个方向应用 @ref(prop-la-schur-det) 的舒尔补行列式公式：先消去左上角可逆块 $\mathbf{A}$，得 $\det\left(\mathbf{M}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{C}^{-1} + \mathbf{V} \mathbf{A}^{-1} \mathbf{U}\right)$；再消去右下角可逆块 $\mathbf{C}^{-1}$（等价于对行列同时置换行块与列块后用 @ref(prop-la-schur-det)），得 $\det\left(\mathbf{M}\right) = \det\left(\mathbf{C}^{-1}\right)\det\left(\mathbf{A} + \mathbf{U}\mathbf{C}\mathbf{V}\right)$。令两式相等并两边同乘 $\det\left(\mathbf{C}\right)$，即证@ref(eq-la-mat-det-general)；取 $k = 1, \mathbf{C} = 1$ 立得@ref(eq-la-mat-det-lemma)。
:::

::: exercise {#ex-la-cond-check title="放大整个矩阵会改善条件数吗？"}
将 @ref(ex-la-cond-diagonal) 的矩阵乘以 $1000$。求新矩阵和它的正规方程系数矩阵的谱条件数。
:::

::: solution {fold="closed"}
新矩阵的奇异值为 $1000,1$，比值仍为 $1000$。正规方程的系数矩阵为 $\diag\left(10^6,1\right)$，条件数为 $10^6$。整体缩放并未改变两个方向之间的相对伸缩。
:::
