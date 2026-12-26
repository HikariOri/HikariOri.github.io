---
id: ch-stat-advanced
title: "多元统计、时间序列与统计学习"
---

# 多元统计、时间序列与统计学习

随着现代数据形态从单变量独立样本拓展至高维向量、动态演化序列与大规模预测系统，经典数理统计自然延伸出三大前沿分支：处理高维联合相依结构的多元统计分析、刻画跨期动态与尾部风险的时间序列与极值理论，以及为现代机器学习提供泛化保证的统计学习理论。本章将这三部分统一在同一数学框架之下，揭示其与线性代数、概率论及最优化的深层联系[@hastie-esl; @wasserman-aos]。

## 多元统计分析 {#sec-stat-multivariate}

### 随机向量、多元正态分布与马氏距离

设 $d$ 维随机向量 $\mathbf{X} = \left(X_1, \dots, X_d\right)^{\mathsf{T}}$ 具有有限二阶矩，其均值向量与协方差矩阵分别定义为

$$
\boldsymbol{\mu} = \mathbb{E}\left[\mathbf{X}\right], \qquad \boldsymbol{\Sigma} = \mathbb{E}\left[\left(\mathbf{X} - \boldsymbol{\mu}\right)\left(\mathbf{X} - \boldsymbol{\mu}\right)^{\mathsf{T}}\right],
$$ {#eq-stat-cov-mat}

其中第 $\left(i, j\right)$ 元素 $\Sigma_{ij} = \operatorname{Cov}\left(X_i, X_j\right)$。对任意向量 $\mathbf{a} \in \RR^d$，有 $\mathbf{a}^{\mathsf{T}}\boldsymbol{\Sigma}\mathbf{a} = \operatorname{Var}\left(\mathbf{a}^{\mathsf{T}}\mathbf{X}\right) \geq 0$，故任意协方差矩阵必为实对称半正定矩阵。样本均值向量 $\displaystyle \overline{\mathbf{X}} = \frac{1}{n}\sum_{i=1}^n \mathbf{X}_i$ 与无偏样本协方差矩阵 $\displaystyle \mathbf{S} = \frac{1}{n - 1}\sum_{i=1}^n \left(\mathbf{X}_i - \overline{\mathbf{X}}\right)\left(\mathbf{X}_i - \overline{\mathbf{X}}\right)^{\mathsf{T}}$ 亦具有同样对称半正定性，且 $\rank\left(\mathbf{S}\right) \leq \min\left(n - 1, d\right)$。

多元统计的中心模型是多元正态分布 $\mathbf{X} \sim \mathcal{N}_d\left(\boldsymbol{\mu}, \boldsymbol{\Sigma}\right)$（其概率论性质详见《概率论》@ref(math-probability::eq-prob-mvn)）。当 $\boldsymbol{\Sigma}$ 正定时，联合概率密度函数为

$$
f\left(\mathbf{x}\right) = \frac{1}{\left(2\pi\right)^{d/2}\det\left(\boldsymbol{\Sigma}\right)^{1/2}} \exp\left(-\frac{1}{2}\left(\mathbf{x} - \boldsymbol{\mu}\right)^{\mathsf{T}} \boldsymbol{\Sigma}^{-1}\left(\mathbf{x} - \boldsymbol{\mu}\right)\right).
$$ {#eq-stat-mvn}

多元正态分布对仿射变换封闭（若 $\mathbf{Y} = \mathbf{A}\mathbf{X} + \mathbf{b}$，则 $\mathbf{Y} \sim \mathcal{N}\left(\mathbf{A}\boldsymbol{\mu} + \mathbf{b}, \mathbf{A}\boldsymbol{\Sigma}\mathbf{A}^{\mathsf{T}}\right)$），其所有边缘分布与条件分布仍为正态分布，且分量间不相关严格等价于统计独立。

密度 @ref(eq-stat-mvn)指数中出现的二次型平方根定义了考虑各维度尺度与变量相关性的马氏距离（Mahalanobis Distance）：

$$
D_{\mathrm{M}}\left(\mathbf{x}, \boldsymbol{\mu}\right) = \sqrt{\left(\mathbf{x} - \boldsymbol{\mu}\right)^{\mathsf{T}} \boldsymbol{\Sigma}^{-1}\left(\mathbf{x} - \boldsymbol{\mu}\right)}.
$$ {#eq-stat-mahalanobis}

令白化变换 $\mathbf{Z} = \boldsymbol{\Sigma}^{-1/2}\left(\mathbf{X} - \boldsymbol{\mu}\right) \sim \mathcal{N}_d\left(\mathbf{0}, \mathbf{I}_d\right)$，则 $D_{\mathrm{M}}^2\left(\mathbf{X}, \boldsymbol{\mu}\right) = \left\lVert \mathbf{Z} \right\rVert_2^2 \sim \chi_d^2$。因此马氏距离不仅对非奇异线性变换保持不变，还为多元异常值检测提供了精确的 $\chi_d^2$ 分位数阈值。

## 协方差结构与主成分分析 {#sec-la-pca}

### 均值向量、协方差矩阵与相关系数矩阵

考察 $N\geq 2$ 个 $d$ 维实值观测样本 $\mathbf{x}_1, \mathbf{x}_2, \dots, \mathbf{x}_N \in \RR^d$。样本均值向量为 $\displaystyle \bar{\mathbf{x}} = \frac{1}{N}\sum_{i=1}^N \mathbf{x}_i$。将各样本减去均值后按行排成中心化数据矩阵 $\mathbf{X} \in \RR^{N \times d}$（第 $i$ 行为 $\left(\mathbf{x}_i - \bar{\mathbf{x}}\right)^{\mathsf{T}}$），则样本协方差矩阵为

$$
\begin{aligned}
\mathbf{S} &= \frac{1}{N - 1} \sum_{i=1}^N \left(\mathbf{x}_i - \bar{\mathbf{x}}\right)\left(\mathbf{x}_i - \bar{\mathbf{x}}\right)^{\mathsf{T}} \\
  &= \frac{1}{N - 1} \mathbf{X}^{\mathsf{T}} \mathbf{X} \in \RR^{d \times d}.
\end{aligned}
$$ {#eq-la-sample-cov}

在概率论层面，若 $\mathbf{x}$ 为具有均值 $\boldsymbol{\mu} = \mathbb{E}\left[\mathbf{x}\right]$ 的随机向量，其总体协方差矩阵定义为 $\boldsymbol{\Sigma} = \mathbb{E}\left[\left(\mathbf{x} - \boldsymbol{\mu}\right)\left(\mathbf{x} - \boldsymbol{\mu}\right)^{\mathsf{T}}\right]$，第 $\left(j, k\right)$ 元素为 $\Sigma_{jk} = \operatorname{Cov}\left(x_j, x_k\right)$，主对角线为各分量方差 $\sigma_j^2$。对任意非零向量 $\mathbf{w} \in \RR^d$，线性投影 $\mathbf{w}^{\mathsf{T}} \mathbf{x}$ 的方差满足

$$
\operatorname{Var}\left(\mathbf{w}^{\mathsf{T}} \mathbf{x}\right) = \mathbf{w}^{\mathsf{T}} \boldsymbol{\Sigma} \mathbf{w} \geq 0,
$$ {numbered=false}

同理样本投影方差为 $\mathbf{w}^{\mathsf{T}} \mathbf{S} \mathbf{w} = \frac{1}{N - 1}\left\lVert \mathbf{X}\mathbf{w} \right\rVert_2^2 \geq 0$，因此无论总体协方差矩阵还是样本协方差矩阵均恒为实对称半正定矩阵。为消除不同特征量纲的差异，当各分量方差均严格为正时，令 $\mathbf{D} = \diag\left(\Sigma_{11}, \dots, \Sigma_{dd}\right)$，定义相关系数矩阵 $\mathbf{R} = \mathbf{D}^{-1/2} \boldsymbol{\Sigma} \mathbf{D}^{-1/2}$，其元素 $R_{jk} = \Sigma_{jk} / \sqrt{\Sigma_{jj}\Sigma_{kk}} \in \left[-1, 1\right]$，主对角线全为 $1$。

### 主成分分析（PCA）及其变分原理

主成分分析（Principal Component Analysis，PCA）通过寻找一组相互正交的低维投影方向，最大程度保留高维数据的总体方差信息。下面以拉格朗日乘子法严格确立 PCA 与协方差矩阵特征值分解及数据矩阵奇异值分解（SVD）的等价性。

::: proposition {#prop-stat-pca-var title="主成分分析的最大方差特征值定理"}
设中心化随机向量 $\mathbf{X} \in \RR^d$（$\mathbb{E}\left[\mathbf{X}\right] = \mathbf{0}$）的协方差矩阵为 $\boldsymbol{\Sigma}$，其特征值按降序排列为 $\lambda_1 \geq \lambda_2 \geq \dots \geq \lambda_d \geq 0$，对应的标准正交特征向量为 $\mathbf{v}_1, \dots, \mathbf{v}_d$。则：

1. 使投影方差 $\operatorname{Var}\left(\mathbf{w}^{\mathsf{T}}\mathbf{X}\right) = \mathbf{w}^{\mathsf{T}}\boldsymbol{\Sigma}\mathbf{w}$ 达到最大的单位方向向量 $\mathbf{w}$（$\left\lVert \mathbf{w} \right\rVert_2 = 1$）可取为第一特征向量 $\mathbf{v}_1$，最大方差为 $\lambda_1$；
2. 逐次在与前 $k - 1$ 个主方向正交的单位向量中最大化投影方差，所得第 $k$ 主方向可取为 $\mathbf{v}_k$，对应方差为 $\lambda_k$；
3. 前 $k$ 个主成分构成的降维投影矩阵 $\mathbf{V}_k = \left[\mathbf{v}_1, \dots, \mathbf{v}_k\right]$ 同时最小化线性 $k$ 维子空间重构的均方误差，且累计解释方差比例为 $\displaystyle \sum_{i=1}^k \lambda_i / \sum_{j=1}^d \lambda_j$。
:::

::: proof
构造拉格朗日函数 $\mathcal{L}\left(\mathbf{w}, \lambda\right) = \mathbf{w}^{\mathsf{T}}\boldsymbol{\Sigma}\mathbf{w} - \lambda\left(\mathbf{w}^{\mathsf{T}}\mathbf{w} - 1\right)$。对 $\mathbf{w}$ 求梯度令之为零，得特征值方程 $\boldsymbol{\Sigma}\mathbf{w} = \lambda\mathbf{w}$。左乘 $\mathbf{w}^{\mathsf{T}}$ 并利用 $\mathbf{w}^{\mathsf{T}}\mathbf{w} = 1$ 得目标函数值为 $\mathbf{w}^{\mathsf{T}}\boldsymbol{\Sigma}\mathbf{w} = \lambda$，因此极大值必取自最大特征值 $\lambda_1$ 对应的单位特征向量 $\mathbf{v}_1$。

  对一般第 $k$ 主方向，在单位约束 $\mathbf{w}^{\mathsf{T}}\mathbf{w} = 1$ 与正交约束 $\mathbf{w}^{\mathsf{T}}\mathbf{v}_j = 0$（$j = 1, \dots, k - 1$）下将 $\mathbf{w}$ 在全空间标准正交基 $\left\{\mathbf{v}_1, \dots, \mathbf{v}_d\right\}$ 上展开为 $\displaystyle \mathbf{w} = \sum_{i=k}^d c_i \mathbf{v}_i$（满足 $\displaystyle \sum_{i=k}^d c_i^2 = 1$）。直接代入得

$$
\mathbf{w}^{\mathsf{T}}\boldsymbol{\Sigma}\mathbf{w} = \sum_{i=k}^{d} \lambda_i c_i^2 \leq \lambda_k \sum_{i=k}^{d} c_i^2 = \lambda_k,
$$ {numbered=false}

  当取 $\mathbf{w} = \mathbf{v}_k$（即 $c_k = 1$，其余为零）时达到上界 $\lambda_k$。对于重构误差，设 $\mathbf{P} = \mathbf{V}_k\mathbf{V}_k^{\mathsf{T}}$ 为向 $\operatorname{span}\left(\mathbf{v}_1, \dots, \mathbf{v}_k\right)$ 的正交投影，则 $\displaystyle \mathbb{E}\left[\left\lVert \mathbf{X} - \mathbf{P}\mathbf{X} \right\rVert_2^2\right] = \tr\left(\boldsymbol{\Sigma}\right) - \tr\left(\mathbf{V}_k^{\mathsf{T}}\boldsymbol{\Sigma}\mathbf{V}_k\right) = \sum_{j=k+1}^d \lambda_j$；由 Ky Fan 极值原理知最大化 $\tr\left(\mathbf{W}^{\mathsf{T}}\boldsymbol{\Sigma}\mathbf{W}\right)$ 与最小化重构误差完全等价。
:::

### 从总体方差到样本重构

::: theorem {#thm-la-pca title="主成分分析的谱解与 SVD 等价性"}
设 $N\ge 2$，$1\le k\le \rank(\mathbf X)$，$\mathbf{X} \in \RR^{N \times d}$ 为中心化数据矩阵，$\mathbf{S} = \frac{1}{N - 1} \mathbf{X}^{\mathsf{T}} \mathbf{X}$ 为其样本协方差矩阵，特征值按降序排列为 $\lambda_1 \geq \lambda_2 \geq \dots \geq \lambda_d \geq 0$，对应标准正交特征向量为 $\mathbf{v}_1, \dots, \mathbf{v}_d$。则：

1. 逐次最大化投影方差：在约束 $\left\lVert \mathbf{w} \right\rVert_2 = 1$ 且 $\mathbf{w} \perp \mathbf{v}_1, \dots, \mathbf{v}_{j-1}$ 下，使样本投影方差 $\mathbf{w}^{\mathsf{T}} \mathbf{S} \mathbf{w}$ 达到最大的单位方向可取为 $\mathbf{v}_j$，对应最大方差为 $\lambda_j$；

2. 最小化重构误差：在所有 $k$ 维正交投影矩阵 $\mathbf{P} = \mathbf{W} \mathbf{W}^{\mathsf{T}}$（$\mathbf{W} \in \RR^{d \times k},\; \mathbf{W}^{\mathsf{T}} \mathbf{W} = \mathbf{I}_k$）中，极小化总平方重构误差 $\displaystyle \sum_{i=1}^N \left\lVert \tilde{\mathbf{x}}_i - \mathbf{P} \tilde{\mathbf{x}}_i \right\rVert_2^2 = \left\lVert \mathbf{X} - \mathbf{X} \mathbf{W} \mathbf{W}^{\mathsf{T}} \right\rVert_{\mathrm{F}}^2$ 的一个最优子空间由 $\mathbf{V}_k = \left[\mathbf{v}_1, \dots, \mathbf{v}_k\right]$ 张成，最小重构误差为 $\displaystyle \left(N - 1\right)\sum_{j=k+1}^d \lambda_j$；

3. 与 SVD 的等价性：若中心化数据矩阵的 SVD 为 $\mathbf{X} = \mathbf{U} \boldsymbol{\Sigma} \mathbf{V}^{\mathsf{T}}$（非零奇异值 $\sigma_1 \geq \dots \geq \sigma_r > 0$），则

$$
\mathbf{S} = \frac{1}{N - 1} \mathbf{V} \left(\boldsymbol{\Sigma}^{\mathsf{T}} \boldsymbol{\Sigma}\right) \mathbf{V}^{\mathsf{T}},
$$ {#eq-la-pca-svd}

即 PCA 的主成分方向可取为 $\mathbf{X}$ 的右奇异向量，对应特征值为 $\lambda_j = \sigma_j^2 / \left(N - 1\right)$，降维得分矩阵为 $\mathbf{Z} = \mathbf{X} \mathbf{V}_k = \mathbf{U}_k \boldsymbol{\Sigma}_k$。
:::

::: proof
（1）直接应用库朗–菲舍尔极小极大定理与瑞利商极值（@ref(math-algebra::thm-la-courant-fischer)）：在 $\left\lVert \mathbf{w} \right\rVert_2 = 1$ 下，$\mathbf{w}^{\mathsf{T}} \mathbf{S} \mathbf{w} = R_{\mathbf{S}}\left(\mathbf{w}\right)$ 的最大值为 $\lambda_1$，在 $\mathbf{v}_1$ 处取得；继而限制在正交补子空间 $\Span\left(\mathbf{v}_1, \dots, \mathbf{v}_{j-1}\right)^\perp = \Span\left(\mathbf{v}_j, \dots, \mathbf{v}_d\right)$ 上，瑞利商最大值为 $\lambda_j$，在 $\mathbf{v}_j$ 处取得。

（2）注意到矩阵 $\mathbf{B} = \mathbf{X} \mathbf{W} \mathbf{W}^{\mathsf{T}}$ 的秩不超过 $k$，由 Eckart–Young–Mirsky 定理（@ref(math-algebra::thm-la-eckart-young)），$\left\lVert \mathbf{X} - \mathbf{B} \right\rVert_{\mathrm{F}}^2$ 的全局下界为 $\displaystyle \sum_{j=k+1}^r \sigma_j^2 = \left(N - 1\right)\sum_{j=k+1}^d \lambda_j$，且截断 SVD $\mathbf{X}_k = \mathbf{U}_k \boldsymbol{\Sigma}_k \mathbf{V}_k^{\mathsf{T}} = \mathbf{X} \mathbf{V}_k \mathbf{V}_k^{\mathsf{T}}$ 恰好具有 $\mathbf{X} \mathbf{W} \mathbf{W}^{\mathsf{T}}$ 形态并达到该下界，故取 $\mathbf{W} = \mathbf{V}_k$ 全局最优。

（3）将 $\mathbf{X} = \mathbf{U} \boldsymbol{\Sigma} \mathbf{V}^{\mathsf{T}}$ 代入@ref(eq-la-sample-cov) 并利用 $\mathbf{U}^{\mathsf{T}} \mathbf{U} = \mathbf{I}_N$，直接化简得 $\mathbf{S} = \frac{1}{N - 1} \mathbf{V} \boldsymbol{\Sigma}^{\mathsf{T}} \mathbf{U}^{\mathsf{T}} \mathbf{U} \boldsymbol{\Sigma} \mathbf{V}^{\mathsf{T}} = \frac{1}{N - 1} \mathbf{V} \left(\boldsymbol{\Sigma}^{\mathsf{T}} \boldsymbol{\Sigma}\right) \mathbf{V}^{\mathsf{T}}$。由于 $\mathbf{V}$ 正交且 $\boldsymbol{\Sigma}^{\mathsf{T}} \boldsymbol{\Sigma}$ 为对角阵，此即 $\mathbf{S}$ 的谱分解，各项对应关系立得。
:::

若最大特征值有重数，第一主轴可能有多种选择。即使特征值互异，向量的符号也可以改变，投影点不变。

::: example {#ex-stat-pca-variance title="四个样本的方差解释率"}
沿用 @ref(math-algebra::ex-la-pca-four) 的四个点 $(\pm 2,\pm1)$，四种符号组合各取一次。样本量为 $4$，因此协方差矩阵是 $\operatorname{diag}(16/3,4/3)$。第一主轴水平，解释了 $16/20=80\%$ 的总方差。丢弃的方差乘以 $N-1$ 得 $4$，恰好等于四个点到横轴的距离平方和。
:::

::: exercise {#ex-la-pca-check title="中心化主成分分析的平移不变性"}
把四个样本同时加上 $\left(10,5\right)$。重新中心化后，第一主轴方向和样本 $\left(12,6\right)$ 的重构点分别是什么？
:::

::: solution {fold="closed"}
新均值为 $\left(10,5\right)$。减去均值，得到原来的中心化矩阵，第一主轴方向仍然水平。中心化后的 $\left(2,1\right)$ 投影为 $\left(2,0\right)$，加回均值得 $\left(12,5\right)$。
:::

在实际降维中，常用第 $j$ 主成分的解释方差比例 $\displaystyle r_j = \lambda_j / \sum_{l=1}^d \lambda_l$ 及前 $k$ 主成分的累计解释方差比例 $\displaystyle R_k = \left(\sum_{j=1}^k \lambda_j\right) / \left(\sum_{l=1}^d \lambda_l\right)$ 来决定保留维数 $k$。当特征量纲差异悬殊时，应先作 Z-Score 标准化（等价于对相关系数矩阵而非原始协方差矩阵做谱分解）。

利用协方差矩阵的谱分解还可以执行白化（Whitening）变换：若总体协方差矩阵 $\boldsymbol{\Sigma} = \mathbf{V} \boldsymbol{\Lambda} \mathbf{V}^{\mathsf{T}} \succ \mathbf{0}$，令线性变换 $\mathbf{z} = \boldsymbol{\Lambda}^{-1/2} \mathbf{V}^{\mathsf{T}} \left(\mathbf{x} - \boldsymbol{\mu}\right)$（PCA 白化），则变换后随机向量的协方差变为

$$
\operatorname{Cov}\left(\mathbf{z}\right) = \boldsymbol{\Lambda}^{-1/2} \mathbf{V}^{\mathsf{T}} \boldsymbol{\Sigma} \mathbf{V} \boldsymbol{\Lambda}^{-1/2} = \boldsymbol{\Lambda}^{-1/2} \boldsymbol{\Lambda} \boldsymbol{\Lambda}^{-1/2} = \mathbf{I}_d,
$$ {numbered=false}

从而同时消除了各维度之间的线性相关性并将各轴方差统一归一化为 $1$（若进一步左乘 $\mathbf{V}$ 得 $\mathbf{z}_{\mathrm{ZCA}} = \mathbf{V} \boldsymbol{\Lambda}^{-1/2} \mathbf{V}^{\mathsf{T}} \left(\mathbf{x} - \boldsymbol{\mu}\right)$，称为 ZCA 白化，能在保持各分量不相关且单位方差的同时尽可能接近原始坐标系）。除 PCA 外，统计学与机器学习中还广泛衍生出若干线性代数驱动的多元分析方法，简要对照于 @ref(tab-la-stat-methods)。

::: table {#tab-la-stat-methods caption="多元统计分析中的核心线性代数方法"}
| **方法名称** | **简称** | **核心线性代数思想** |
| --- | --- | --- |
| 主成分分析 / 核 PCA | PCA / KPCA | 在原空间或再生核希尔伯特空间中最大化投影方差 |
| 线性判别分析 | LDA | 最大化类间散度与类内散度之比（广义瑞利商与广义特征值） |
| 独立成分分析 | ICA | 白化后寻找使非高斯性最大、统计独立的潜在源方向 |
| 典型相关分析 | CCA | 寻找两组随机向量间相关系数最大的线性组合对（广义 SVD） |
| 因子分析 | FA | 用低维公共因子与对角特异方差分解协方差 $\boldsymbol{\Sigma} = \mathbf{B} \mathbf{B}^{\mathsf{T}} + \boldsymbol{\Psi}$ |
| 线性 / 岭 / Lasso 回归 | OLS / Ridge / Lasso | 最小二乘投影及其 $L_2$、$L_1$ 范数正则化扩展 |
:::

### 样本协方差与降维练习

::: exercise {#ex-la-113 title="样本协方差与相关系数矩阵"}
给定三个二维样本 $\mathbf{x}_1 = \left(1, 1\right)^{\mathsf{T}}$，$\mathbf{x}_2 = \left(2, 3\right)^{\mathsf{T}}$，$\mathbf{x}_3 = \left(3, 2\right)^{\mathsf{T}}$。求均值向量、中心化数据矩阵、样本协方差矩阵（分母取 $N - 1$）与相关系数矩阵。
:::

::: solution {fold="closed"}
均值 $\bar{\mathbf{x}} = \left(2, 2\right)^{\mathsf{T}}$，中心化数据矩阵与样本协方差矩阵分别为

$$
\mathbf{X} = \begin{bmatrix} -1 & -1 \\ 0 & 1 \\ 1 & 0 \end{bmatrix}, \qquad
  \mathbf{S} = \frac{1}{2} \mathbf{X}^{\mathsf{T}} \mathbf{X} = \begin{bmatrix} 1 & \frac{1}{2} \\ \frac{1}{2} & 1 \end{bmatrix};
$$ {numbered=false}

因两分量样本方差均为 $1$，相关系数矩阵与 $\mathbf{S}$ 相同。
:::

::: exercise {#ex-la-114 title="主成分分析降维与重构"}
对@ref(ex-la-113) 的数据执行 PCA 降至一维，求第一主成分方向、各样本主成分得分、解释方差比例及利用第一主成分重构后的样本。
:::

::: solution {fold="closed"}
第一主成分方向 $\mathbf{v}_1 = \frac{1}{\sqrt{2}}\left(1, 1\right)^{\mathsf{T}}$，得分 $\mathbf{z} = \left(-\sqrt{2}, \frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)^{\mathsf{T}}$，对应特征值 $1.5$，解释方差比例 $75\%$；重构样本依次为 $\left(1, 1\right)^{\mathsf{T}},\; \left(2.5, 2.5\right)^{\mathsf{T}},\; \left(2.5, 2.5\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-la-115 title="PCA 白化"}
设零均值随机向量 $\mathbf{x}$ 的协方差矩阵为

$$
\boldsymbol{\Sigma} = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix},
$$ {numbered=false}

  求 PCA 白化矩阵 $\mathbf{W}$ 使得 $\mathbf{z} = \mathbf{W}\mathbf{x}$ 满足 $\operatorname{Cov}\left(\mathbf{z}\right) = \mathbf{I}$，并验证结果。
:::

::: solution {fold="closed"}
白化矩阵为

$$
\mathbf{W} = \boldsymbol{\Lambda}^{-1/2} \mathbf{V}^{\mathsf{T}} = \begin{bmatrix} \frac{1}{\sqrt{6}} & \frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \end{bmatrix},
$$ {numbered=false}

直接验证得 $\mathbf{W} \boldsymbol{\Sigma} \mathbf{W}^{\mathsf{T}} = \mathbf{I}_2$。
:::

::: exercise {#ex-la-116 title="马氏距离与欧氏距离"}
给定 $\mathbf{a} = \left(2, 3\right)^{\mathsf{T}}$，$\mathbf{b} = \left(0, 0\right)^{\mathsf{T}}$ 及协方差矩阵 $\boldsymbol{\Sigma} = \diag\left(4, 9\right)$，计算欧氏距离与马氏距离，并解释二者差异。
:::

::: solution {fold="closed"}
欧氏距离为 $\sqrt{13}$，马氏距离为 $\sqrt{2}$；马氏距离按各主轴标准差对坐标进行了尺度归一化。
:::

::: exercise {#ex-la-117 title="PCA 与 SVD 的等价性证明"}
设 $\mathbf{X} \in \RR^{N \times d}$ 是中心化数据矩阵，其 SVD 为 $\mathbf{X} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$。证明

$$
\frac{1}{N - 1} \mathbf{X}^{\mathsf{T}} \mathbf{X} = \mathbf{V} \frac{\boldsymbol{\Sigma}^{\mathsf{T}} \boldsymbol{\Sigma}}{N - 1} \mathbf{V}^{\mathsf{T}},
$$ {numbered=false}

  并进一步证明 $\max_{\left\lVert \mathbf{w} \right\rVert_2 = 1} \operatorname{Var}\left(\mathbf{X}\mathbf{w}\right)$ 的解为最大奇异值对应的右奇异向量之一。
:::

::: solution {fold="closed"}
将 $\mathbf{X} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$ 代入 $\frac{1}{N - 1} \mathbf{X}^{\mathsf{T}} \mathbf{X}$ 并用 $\mathbf{U}^{\mathsf{T}} \mathbf{U} = \mathbf{I}$ 即证第一式；最大化投影方差等价于最大化 $\mathbf{S}$ 的瑞利商，由@ref(thm-la-pca) 知最优方向为最大奇异值对应的右奇异向量。
:::

::: exercise {#ex-la-118 title="标准化对 PCA 的影响"}
设两不相关特征的协方差矩阵为 $\boldsymbol{\Sigma} = \diag\left(100, 1\right)$。求原始数据的第一主成分与解释方差比例；再对特征做 Z-Score 标准化后执行 PCA，讨论 PCA 对特征量纲的敏感性。
:::

::: solution {fold="closed"}
标准化前第一主成分为 $\pm\left(1, 0\right)^{\mathsf{T}}$，解释方差比例为 $\frac{100}{101}$；Z-Score 标准化后协方差矩阵变为 $\mathbf{I}_2$，任意单位方向均可作为第一主成分，解释方差比例均为 $50\%$，表明 PCA 对特征量纲高度敏感。
:::

::: exercise {#ex-la-119 title="因子模型协方差结构"}
设 $\mathbf{x} = \mathbf{B} f + \boldsymbol{\varepsilon}$，其中 $\mathbf{B} = \left(1, 2\right)^{\mathsf{T}}$，$\operatorname{Var}\left(f\right) = 3$，$\operatorname{Cov}\left(\boldsymbol{\varepsilon}\right) = \diag\left(1, 2\right)$，且 $f$ 与 $\boldsymbol{\varepsilon}$ 不相关。求 $\mathbf{x}$ 的协方差矩阵，并推导一般多因子模型的协方差公式。
:::

::: solution {fold="closed"}
协方差矩阵为

$$
\operatorname{Cov}\left(\mathbf{x}\right) = \mathbf{B} \operatorname{Var}\left(f\right) \mathbf{B}^{\mathsf{T}} + \operatorname{Cov}\left(\boldsymbol{\varepsilon}\right)
  = \begin{bmatrix} 4 & 6 \\ 6 & 14 \end{bmatrix};
$$ {numbered=false}

一般地，展开协方差会出现交叉项 $B\operatorname{Cov}\left(f,\varepsilon\right)$ 及其转置。若因子与噪声不相关，则两项均为零，故 $\boldsymbol{\Sigma}_{\mathbf{x}} = \mathbf{B} \boldsymbol{\Sigma}_{\mathbf{f}} \mathbf{B}^{\mathsf{T}} + \boldsymbol{\Sigma}_{\boldsymbol{\varepsilon}}$。
:::

::: exercise {#ex-la-120 title="LDA 与广义瑞利商"}
给定类内散度矩阵 $\mathbf{S}_W = \diag\left(2, 1\right)$ 与类间散度矩阵 $\mathbf{S}_B = \mathbf{d}\mathbf{d}^{\mathsf{T}}$（$\mathbf{d} = \left(2, 1\right)^{\mathsf{T}}$），求使 $J\left(\mathbf{w}\right) = \left(\mathbf{w}^{\mathsf{T}} \mathbf{S}_B \mathbf{w}\right) / \left(\mathbf{w}^{\mathsf{T}} \mathbf{S}_W \mathbf{w}\right)$ 最大的非零向量 $\mathbf{w}$，转化为广义特征值问题并求最大值。
:::

::: solution {fold="closed"}
对应广义特征值问题 $\mathbf{S}_B \mathbf{w} = \lambda \mathbf{S}_W \mathbf{w}$；因 $\mathbf{S}_B = \mathbf{d}\mathbf{d}^{\mathsf{T}}$ 秩为 $1$，非零广义特征值所对应的全部非零特征向量均平行于 $\mathbf{S}_W^{-1}\mathbf{d} = \left(1, 1\right)^{\mathsf{T}}$，最大广义瑞利商为 $\mathbf{d}^{\mathsf{T}} \mathbf{S}_W^{-1}\mathbf{d} = 3$。
:::

## 时间序列分析、极值理论与金融统计 {#sec-stat-ts-evt}

### 平稳性、自回归移动平均与波动率模型

按时间索引排列的随机变量序列 $\left\{X_t : t \in \ZZ\right\}$ 构成离散时间随机过程。探索性分解常将其拆为趋势项 $T_t$、季节项 $S_t$、周期项 $C_t$ 与随机扰动项 $\varepsilon_t$ 之和：$X_t = T_t + S_t + C_t + \varepsilon_t$。统计推断要能从单条历史样本轨迹学习总体规律，离不开平稳性假定。

::: definition {#def-stat-stationarity title="严平稳、弱平稳与自相关函数"}
1. 若对任意有限时刻组 $\left(t_1, \dots, t_k\right)$ 与任意平移量 $h \in \ZZ$，$\left(X_{t_1}, \dots, X_{t_k}\right)$ 与 $\left(X_{t_1+h}, \dots, X_{t_k+h}\right)$ 具有相同联合分布，称 $\left\{X_t\right\}$ 严平稳（Strictly Stationary）。
2. 若二阶矩存在，且均值 $\mathbb{E}\left[X_t\right] = \mu$ 为常数、自协方差 $\gamma\left(k\right) = \operatorname{Cov}\left(X_t, X_{t-k}\right)$ 仅依赖于时间滞后 $k$ 而与绝对时刻 $t$ 无关，称 $\left\{X_t\right\}$ 弱平稳（Weakly Stationary）。
3. 对方差非零的弱平稳序列，滞后 $k$ 阶自相关函数（ACF）定义为 $\rho\left(k\right) = \gamma\left(k\right)/\gamma\left(0\right)$；在剔除中间滞后项 $X_{t-1}, \dots, X_{t-k+1}$ 的线性影响后，$X_t$ 与 $X_{t-k}$ 之间的净相关称为偏自相关函数（PACF）。
:::

最基础的构建模块是零均值、恒定方差 $\sigma_\varepsilon^2$ 且跨期不相关的白噪声序列 $\left\{\varepsilon_t\right\}$。引入滞后算子 $L X_t = X_{t-1}$ 与差分算子 $\Delta X_t = \left(1 - L\right)X_t = X_t - X_{t-1}$，经典的线性时间序列模型可表述如下：

1. $p$ 阶自回归模型 $\operatorname{AR}\left(p\right)$：$\displaystyle X_t = c + \sum_{i=1}^p \phi_i X_{t-i} + \varepsilon_t$，其平稳性要求特征多项式 $\displaystyle 1 - \sum_{i=1}^p \phi_i z^i = 0$ 的全部复根均位于单位圆外。以一阶 $\operatorname{AR}\left(1\right)$ 模型 $X_t = c + \phi X_{t-1} + \varepsilon_t$ 为例，当 $\left\lvert \phi \right\rvert < 1$ 时可展开为收敛无穷和 $\displaystyle X_t = \frac{c}{1 - \phi} + \sum_{j=0}^\infty \phi^j \varepsilon_{t-j}$，直接算得无条件均值 $\mu = \frac{c}{1 - \phi}$、无条件方差 $\gamma\left(0\right) = \frac{\sigma_\varepsilon^2}{1 - \phi^2}$ 以及几何衰减的自相关函数 $\rho\left(k\right) = \phi^{\left\lvert k \right\rvert}$；而当 $\phi = 1, c = 0$ 时退化为非平稳随机游走 $X_t = X_{t-1} + \varepsilon_t$（存在单位根，$\operatorname{Var}\left(X_t\right) = t\sigma_\varepsilon^2$ 随时间线性发散，需经一阶差分才平稳）。

2. $q$ 阶移动平均模型 $\operatorname{MA}\left(q\right)$：$\displaystyle X_t = \mu + \varepsilon_t + \sum_{j=1}^q \theta_j \varepsilon_{t-j}$。$\operatorname{MA}\left(q\right)$ 天然弱平稳，且其 ACF 在滞后超过 $q$ 后严格截尾为零；当特征根均在单位圆外时具可逆性。

3. 结合二者得 $\operatorname{ARMA}\left(p, q\right)$，对含单位根的非平稳序列经 $d$ 阶差分后建模即得 $\operatorname{ARIMA}\left(p, d, q\right)$（含季节周期则扩展为 $\operatorname{SARIMA}$）。实践中常用 ADF 单位根检验与 KPSS 平稳性检验联合诊断单整阶数；多变量情形推广为向量自回归（VAR），若非平稳向量序列存在某个平稳线性组合则称其具有协整（Cointegration）关系，应采用向量误差修正模型（VECM）刻画长期均衡与短期偏离修正。

4. 条件异方差模型：金融资产收益率往往呈现零均值、近乎无自相关但波动率聚集（Volatility Clustering）的特征。Engle 与 Bollerslev 提出的 $\operatorname{GARCH}\left(1, 1\right)$ 模型以动态条件方差刻画这一现象：

$$
\varepsilon_t = \sigma_t z_t, \qquad \sigma_t^2 = \omega + \alpha \varepsilon_{t-1}^2 + \beta \sigma_{t-1}^2,
$$ {#eq-stat-garch}

  其中 $z_t \iid \mathcal{N}\left(0, 1\right)$（或标准化 $t$ 分布），$\omega > 0, \alpha \geq 0, \beta \geq 0$。当持续性参数 $\alpha + \beta < 1$ 时过程存在有限长期无条件方差 $\bar{\sigma}^2 = \frac{\omega}{1 - \alpha - \beta}$，且 $h$ 步条件方差预测以 $\left(\alpha + \beta\right)^h$ 的速率向 $\bar{\sigma}^2$ 均值回归。

对于含不可观测隐状态的动态系统，离散隐状态由隐马尔可夫模型（HMM）刻画，连续隐状态则由状态空间模型描述：在线性高斯假定下卡尔曼滤波（Kalman Filter）给出精确的递归后验更新，非线性非高斯系统则借助序贯蒙特卡洛（粒子滤波）近似跟踪。

### 极值理论与金融风险度量

中心极限定理刻画随机变量之和（平均行为）的极限分布，而极值理论（Extreme Value Theory，EVT）则刻画样本极大值 $M_n = \max\left(X_1, \dots, X_n\right)$ 及超过高阈值的极端尾部事件规律。

::: theorem {#thm-stat-evt title="广义极值分布（GEV）与广义帕累托分布（GPD）"}
1. （Fisher–Tippett–Gnedenko 定理）设 $X_1, \dots, X_n$ 独立同分布。若存在归一化常数列 $a_n > 0, b_n \in \RR$ 使 $\left(M_n - b_n\right)/a_n$ 依分布收敛于某非退化分布 $G$，则 $G$ 必属于广义极值分布（GEV）族：

$$
G\left(x\right) = \exp\left\{-\left(1 + \xi\frac{x - \mu}{\sigma}\right)^{-1/\xi}\right\}, \qquad \sigma > 0,\; 1 + \xi\frac{x - \mu}{\sigma} > 0
$$ {#eq-stat-gev}

（$\xi = 0$ 取连续极限 $\exp\left(-\mathrm{e}^{-\left(x - \mu\right)/\sigma}\right)$）。形状参数 $\xi$ 决定尾部类型：$\xi = 0$ 为指数型轻尾的 Gumbel 分布；$\xi > 0$ 为重尾幂律的 Fréchet 分布；$\xi < 0$ 为存在有限上界的 Reverse Weibull 分布。

2. （Pickands–Balkema–de Haan 定理）对足够高的阈值 $u$，条件超额损失 $Y = X - u \mid \left(X > u\right)$ 的极限分布由广义帕累托分布（GPD）刻画：

$$
F\left(y\right) = 1 - \left(1 + \frac{\xi y}{\sigma}\right)^{-1/\xi}, \qquad y \geq 0,\; \sigma > 0,\; 1 + \frac{\xi y}{\sigma} > 0
$$ {#eq-stat-gpd}

（$\xi = 0$ 对应指数分布 $1 - \mathrm{e}^{-y/\sigma}$；$\xi < 1$ 时均值有限，$\xi < 1/2$ 时方差有限）。
:::

相应地，极值统计建模形成两条标准路径：区块极大值法（Block Maxima）按时间区块提取极大值拟合 GEV，而超阈值法（Peaks Over Threshold，POT）充分利用所有超过高阈值 $u$ 的尾部观测拟合 GPD，数据利用效率通常更高。

在量化金融与风险管理中，资产收益常用简单收益率 $r_t = P_t/P_{t-1} - 1$ 或具备时间可加性的对数收益率 $\ln\left(P_t/P_{t-1}\right)$ 表示；组合表现由年化波动率、最大回撤（Maximum Drawdown）、夏普比率（Sharpe Ratio，超额收益与总波动之比）、索提诺比率（下行波动）与卡玛比率（年化收益与最大回撤之比）综合衡量。极端尾部风险则由风险价值（Value at Risk，VaR）与期望损失（Expected Shortfall，ES / CVaR）量化：对损失随机变量 $L$（分布函数 $F_L$）与置信水平 $\alpha \in \left(0, 1\right)$，

$$
\operatorname{VaR}_\alpha\left(L\right) = F_L^{-1}\left(\alpha\right), \qquad
  \operatorname{ES}_\alpha\left(L\right) = \frac{1}{1 - \alpha}\int_\alpha^1 \operatorname{VaR}_u\left(L\right)\dif u.
$$ {#eq-stat-var-es}

$\operatorname{VaR}_\alpha$ 仅刻画损失分位点，对突破阈值后的极端尾损大小视而不见且一般不满足次可加性（可能惩罚分散投资）；$\operatorname{ES}_\alpha$ 衡量最坏 $1 - \alpha$ 尾部情形下的平均损失，满足单调性、平移不变性、正齐次性与次可加性，因而是严格的一致性风险度量（Coherent Risk Measure）。

## 统计学习理论 {#sec-stat-slt}

统计学习理论（Statistical Learning Theory）研究如何仅凭从未知联合分布 $P\left(X, Y\right)$ 独立抽取的有限训练集 $S = \left\{\left(X_1, Y_1\right), \dots, \left(X_n, Y_n\right)\right\}$，在假设空间 $\mathcal{H}$ 中选出具有优良样本外泛化能力的预测函数 $f \colon \mathcal{X} \to \mathcal{Y}$[@hastie-esl; @wasserman-aos]。

### 经验风险、结构风险与预测误差分解

给定非负损失函数 $L\left(y, f\left(x\right)\right)$，预测器 $f$ 的真实风险（Expected Risk）与在训练集 $S$ 上的经验风险（Empirical Risk）分别定义为

$$
R\left(f\right) = \EE_{\left(X, Y\right) \sim P}\left[L\left(Y, f\left(X\right)\right)\right], \qquad
  \widehat{R}_n\left(f\right) = \frac{1}{n}\sum_{i=1}^{n} L\left(Y_i, f\left(X_i\right)\right).
$$ {numbered=false}

经验风险最小化（ERM）直接求解 $\hat{f} = \argmin_{f \in \mathcal{H}} \widehat{R}_n\left(f\right)$，但当 $\mathcal{H}$ 过于庞大时极易过拟合训练噪声；结构风险最小化（SRM）在经验风险之外叠加复杂度惩罚 $\Omega\left(f\right)$，即

$$
\hat{f} = \argmin_{f \in \mathcal{H}} \left[\widehat{R}_n\left(f\right) + \lambda\Omega\left(f\right)\right],
$$ {#eq-stat-srm}

这正是第四章岭回归与 Lasso 背后的统一统计学习原理。

对于回归问题中的平方损失，样本外期望预测误差与点估计 MSE（@ref(prop-stat-mse-decomp)）相呼应，呈现出经典的三项分解。

::: proposition {#prop-stat-bv-tradeoff title="回归预测误差的偏差–方差分解"}
设数据生成过程为 $Y = f^*\left(X\right) + \varepsilon$，其中测试噪声 $\varepsilon$ 与训练集 $S$ 独立，且满足 $\mathbb{E}\left[\varepsilon \mid X = x\right] = 0$、$\operatorname{Var}\left(\varepsilon \mid X = x\right) = \sigma_\varepsilon^2\left(x\right)$。对由训练集 $S$ 学得的随机预测器 $\hat{f}\left(x\right)$，在固定测试点 $x$ 处的期望平方预测误差分解为[@hastie-esl]

$$
\EE_{S, \varepsilon}\left[\left(Y - \hat{f}\left(x\right)\right)^2 \mid X = x\right]
    = \left[\operatorname{Bias}\left(\hat{f}\left(x\right)\right)\right]^2 + \operatorname{Var}\left(\hat{f}\left(x\right)\right) + \sigma_\varepsilon^2\left(x\right),
$$ {#eq-stat-bv-tradeoff}

  其中 $\operatorname{Bias}\left(\hat{f}\left(x\right)\right) = \EE_S\left[\hat{f}\left(x\right)\right] - f^*\left(x\right)$。
:::

::: proof
记 $\bar{f}\left(x\right) = \EE_S\left[\hat{f}\left(x\right)\right]$，将误差拆为三项：$Y - \hat{f}\left(x\right) = \varepsilon + \left(f^*\left(x\right) - \bar{f}\left(x\right)\right) + \left(\bar{f}\left(x\right) - \hat{f}\left(x\right)\right)$。平方后取关于训练集 $S$ 与测试噪声 $\varepsilon$ 的联合期望。因 $\varepsilon$ 零均值且独立于 $S$，所有含 $\varepsilon$ 的交叉项期望均为零；又因 $f^*\left(x\right) - \bar{f}\left(x\right)$ 为确定常数且 $\EE_S\left[\bar{f}\left(x\right) - \hat{f}\left(x\right)\right] = 0$，剩余交叉项亦为零。于是

$$
\EE_{S, \varepsilon}\left[\left(Y - \hat{f}\left(x\right)\right)^2 \mid X = x\right]
    = \mathbb{E}\left[\varepsilon^2 \mid X = x\right] + \left(\bar{f}\left(x\right) - f^*\left(x\right)\right)^2 + \EE_S\left[\left(\hat{f}\left(x\right) - \bar{f}\left(x\right)\right)^2\right],
$$ {numbered=false}

  三项依次为不可约噪声方差 $\sigma_\varepsilon^2\left(x\right)$、偏差平方与估计方差，@ref(eq-stat-bv-tradeoff)得证。
:::

在经典参数与低维学习区域，随模型复杂度升高，偏差单调下降而方差上升，测试风险呈 U 形曲线；但在现代深度神经网络等过参数化区域，超过插值阈值后隐式最小范数偏置可使测试误差再度下降，呈现双下降（Double Descent）现象。

### 集中不等式、Hoeffding 泛化界与 VC 维

由于 ERM 学习器 $\hat{f}$ 依赖于训练数据本身，仅仅对单个固定函数应用大数定律不足以控制 $R\left(\hat{f}\right) - \widehat{R}_n\left(\hat{f}\right)$，而必须建立假设空间上的一致收敛界（Uniform Convergence Bound）。核心概率工具是 Hoeffding 集中不等式：若独立随机变量 $Z_1, \dots, Z_n$ 几乎必然满足 $a_i \leq Z_i \leq b_i$，则对任意 $\varepsilon > 0$ 有

$$
\mathbb{P}\left(\left\lvert \frac{1}{n}\sum_{i=1}^{n}\left(Z_i - \mathbb{E}\left[Z_i\right]\right) \right\rvert \geq \varepsilon\right) \leq 2\exp\left(-\frac{2 n^2 \varepsilon^2}{\sum_{i=1}^{n}\left(b_i - a_i\right)^2}\right).
$$ {#eq-stat-hoeffding}

将其与布尔并集上界结合，即可严格证明有限假设空间的泛化误差界。

::: theorem {#thm-stat-hoeffding-bound title="有限假设空间的 Hoeffding 泛化界"}
设假设空间 $\mathcal{H}$ 有限（$\left\lvert \mathcal{H} \right\rvert = M < \infty$），损失函数取值于 $\left[0, 1\right]$，训练样本独立同分布于 $P$。则对任意置信参数 $\delta \in \left(0, 1\right)$，至少以概率 $1 - \delta$ 对一切 $f \in \mathcal{H}$ 一致成立

$$
\left\lvert R\left(f\right) - \widehat{R}_n\left(f\right) \right\rvert \leq \sqrt{\frac{\ln\left(2M / \delta\right)}{2n}}.
$$ {#eq-stat-finite-gen-bound}

  特别地，设 $\hat{f} = \argmin_{f \in \mathcal{H}} \widehat{R}_n\left(f\right)$ 为 ERM 解，$f^* = \argmin_{f \in \mathcal{H}} R\left(f\right)$ 为类内最优假设，则至少以概率 $1 - \delta$ 有

$$
R\left(\hat{f}\right) - R\left(f^*\right) \leq 2\sqrt{\frac{\ln\left(2M / \delta\right)}{2n}}.
$$ {numbered=false}
:::

::: proof
对任意固定函数 $f \in \mathcal{H}$，令 $Z_i = L\left(Y_i, f\left(X_i\right)\right) \in \left[0, 1\right]$，则 $Z_1, \dots, Z_n$ 独立同分布，均值 $\mathbb{E}\left[Z_i\right] = R\left(f\right)$，样本均值 $\displaystyle \frac{1}{n}\sum_{i=1}^n Z_i = \widehat{R}_n\left(f\right)$。应用 Hoeffding 不等@ref(eq-stat-hoeffding)（取 $a_i = 0, b_i = 1$），得

$$
\mathbb{P}\left(\left\lvert R\left(f\right) - \widehat{R}_n\left(f\right) \right\rvert \geq \varepsilon\right) \leq 2 \mathrm{e}^{-2 n \varepsilon^2}.
$$ {numbered=false}

  对全部 $M$ 个假设应用概率并集上界：

$$
\begin{aligned}
\mathbb{P}\left(\sup_{f \in \mathcal{H}} \left\lvert R\left(f\right) - \widehat{R}_n\left(f\right) \right\rvert \geq \varepsilon\right) &\leq \sum_{f \in \mathcal{H}} \mathbb{P}\left(\left\lvert R\left(f\right) - \widehat{R}_n\left(f\right) \right\rvert \geq \varepsilon\right) \\
  &\leq 2 M \mathrm{e}^{-2 n \varepsilon^2}.
\end{aligned}
$$ {numbered=false}

  令右端等于 $\delta$，解出 $\varepsilon = \sqrt{\frac{\ln\left(2M/\delta\right)}{2n}}$，即证@ref(eq-stat-finite-gen-bound)以至少 $1 - \delta$ 的概率一致成立。在该高概率事件上，由 $\widehat{R}_n\left(\hat{f}\right) \leq \widehat{R}_n\left(f^*\right)$ 立得

$$
\begin{aligned}
R\left(\hat{f}\right) - R\left(f^*\right) &= \left[R\left(\hat{f}\right) - \widehat{R}_n\left(\hat{f}\right)\right] + \left[\widehat{R}_n\left(\hat{f}\right) - \widehat{R}_n\left(f^*\right)\right] + \left[\widehat{R}_n\left(f^*\right) - R\left(f^*\right)\right] \\
  &\leq \varepsilon + 0 + \varepsilon \\
  &= 2\varepsilon.
\end{aligned}
$$ {numbered=false}
:::

当假设空间 $\mathcal{H}$ 包含无穷多个函数（如 $\RR^d$ 中的线性分类器）时，无法直接使用基数 $\left\lvert \mathcal{H} \right\rvert$。Vapnik 与 Chervonenkis 引入了刻画无穷二分类函数类组合复杂度的 VC 维（Vapnik–Chervonenkis Dimension）：若 $\mathcal{H}$ 能对某组 $d$ 个样本点实现全部 $2^d$ 种二分类标记，则称 $\mathcal{H}$ 能打散（Shatter）这组点；$\mathcal{H}$ 的 VC 维即其能打散的最大样本点数（例如 $\RR^d$ 中带截距超平面分类器的 VC 维为 $d + 1$）。借助 Sauer–Shelah 引理与对称化技巧，有限基数界推广为经典的 VC 泛化界。

::: theorem {#thm-stat-vc-bound title="VC 泛化误差界"}
设二分类假设空间 $\mathcal{H}$ 具有有限 VC 维 $d$（$1 \leq d \leq n$），在 $0\text{–}1$ 损失与独立同分布数据下，至少以概率 $1 - \delta$ 对所有 $f \in \mathcal{H}$ 一致成立

$$
R\left(f\right) \leq \widehat{R}_n\left(f\right) + O\left(\sqrt{\frac{d\ln\left(\mathrm{e} n / d\right) + \ln\left(1 / \delta\right)}{n}}\right).
$$ {#eq-stat-vc-bound}
:::

围绕泛化理论，统计学习还发展出 PAC（Probably Approximately Correct）可学习性与样本复杂度理论、直接刻画数据相关函数类拟合随机符号噪声能力的 Rademacher 复杂度、针对方差较小时更紧致的 Bernstein 不等式、基于扰动单样本输出敏感度的算法稳定性分析，以及指出“脱离先验归纳偏置不存在对一切分布普适最优学习算法”的没有免费午餐（No Free Lunch）定理。

### 信息论基础、模型选择与分类评价

信息论为最大似然估计、逻辑回归与变分推断提供了统一的概率散度语言。对离散概率分布 $P = \left(p_x\right)$ 与 $Q = \left(q_x\right)$（连续情形将求和替换为积分），定义香农信息熵 $\displaystyle H\left(P\right) = -\sum_x p_x \ln p_x$、交叉熵 $\displaystyle H\left(P, Q\right) = -\sum_x p_x \ln q_x$、Kullback–Leibler（KL）散度 $\displaystyle D_{\mathrm{KL}}\left(P \,\|\, Q\right) = \sum_x p_x \ln\left(p_x / q_x\right)$、对称化的 Jensen–Shannon 散度，以及衡量随机变量联合依赖强度的互信息 $I\left(X; Y\right) = D_{\mathrm{KL}}\left(p\left(x, y\right) \,\|\, p\left(x\right)p\left(y\right)\right)$（此外还有基于最优传输成本的 Wasserstein 距离）。

::: proposition {#prop-stat-ce-kl title="交叉熵分解与吉布斯不等式"}
设概率分布 $P$ 关于 $Q$ 绝对连续（$p_x > 0 \Rightarrow q_x > 0$），则交叉熵与 KL 散度满足恒等式

$$
H\left(P, Q\right) = H\left(P\right) + D_{\mathrm{KL}}\left(P \,\|\, Q\right),
$$ {#eq-stat-ce-kl}

  且恒有 $D_{\mathrm{KL}}\left(P \,\|\, Q\right) \geq 0$，等号成立当且仅当 $P = Q$ 几乎处处成立。
:::

::: proof
直接展开定义即得恒等@ref(eq-stat-ce-kl)：

$$
\begin{aligned}
H\left(P\right) + D_{\mathrm{KL}}\left(P \,\|\, Q\right) &= -\sum_{x} p_x \ln p_x + \sum_{x} p_x \left(\ln p_x - \ln q_x\right) \\
  &= -\sum_{x} p_x \ln q_x \\
  &= H\left(P, Q\right).
\end{aligned}
$$ {numbered=false}

  为证非负性，利用基本初等不等式 $\ln t \leq t - 1$（$t > 0$，等号成立当且仅当 $t = 1$）。对所有 $p_x > 0$ 的点应用该不等式于 $t = q_x / p_x$：

$$
\begin{aligned}
-D_{\mathrm{KL}}\left(P \,\|\, Q\right) &= \sum_{x: p_x > 0} p_x \ln\frac{q_x}{p_x} \\
  &\leq \sum_{x: p_x > 0} p_x \left(\frac{q_x}{p_x} - 1\right) \\
  &= \sum_{x: p_x > 0} q_x - 1 \\
  &\leq 0,
\end{aligned}
$$ {numbered=false}

  故 $D_{\mathrm{KL}}\left(P \,\|\, Q\right) \geq 0$；等号成立当且仅当对所有 $p_x > 0$ 有 $q_x / p_x = 1$ 且 $\displaystyle \sum_{x: p_x > 0} q_x = 1$，即 $P = Q$。
:::

由 @ref(eq-stat-ce-kl) 可知，当真实分布 $P$ 固定且相关熵有限时，最小化总体交叉熵等价于最小化 $D_{\mathrm{KL}}\left(P\Vert Q\right)$。有限样本中，最小化经验负对数似然等价于最大似然估计。对有限离散样本空间，此时散度的第一项是经验分布 $\widehat P_n$，通常不同于 $P$。基于 KL 散度渐近无偏估计与拉普拉斯边缘似然近似，导出模型选择的两大经典信息准则（$k$ 为自由参数个数，$\hat{L}$ 为最大似然值，$n$ 为样本量）：

$$
\operatorname{AIC} = 2k - 2\ln\hat{L}, \qquad \operatorname{BIC} = k\ln n - 2\ln\hat{L}.
$$ {#eq-stat-aic-bic}

当 $n \geq 8$ 时 $\ln n > 2$，因此 BIC 对模型复杂度的惩罚比 AIC 更重：理论上 AIC 倾向于最小化样本外预测误差，而 BIC 在真实模型包含于候选模型族时具备模型选择一致性。

在二分类预测任务的实际评估中，须依据混淆矩阵的真阳性（TP）、真阴性（TN）、假阳性（FP）与假阴性（FN）全面度量模型表现，常用指标汇总于@ref(tab-stat-cls-metrics)。当类别严重不平衡或假阴性与假阳性的业务代价高度不对称时，单纯依赖准确率（Accuracy）极具误导性，应结合精确率–召回率曲线（PR-AUC）、ROC-AUC、校准概率评分（Log Loss 与 Brier Score）以及成本敏感的最优贝叶斯决策阈值进行综合权衡。

::: table {#tab-stat-cls-metrics caption="二分类模型核心评价指标"}
| **评价指标** | **数学定义或含义** |
| --- | --- |
| 准确率（Accuracy） | $\left(\mathrm{TP} + \mathrm{TN}\right) / \left(\mathrm{TP} + \mathrm{TN} + \mathrm{FP} + \mathrm{FN}\right)$ |
| 精确率（Precision，$P$） | $\mathrm{TP} / \left(\mathrm{TP} + \mathrm{FP}\right)$ |
| 召回率（Recall，$R$） | $\mathrm{TP} / \left(\mathrm{TP} + \mathrm{FN}\right)$ |
| 特异度（Specificity） | $\mathrm{TN} / \left(\mathrm{TN} + \mathrm{FP}\right)$ |
| $F_1$ 分数 | $2 P R / \left(P + R\right)$（精确率与召回率的调和平均） |
| 假阳性率（FPR） | $\mathrm{FP} / \left(\mathrm{FP} + \mathrm{TN}\right)$ |
| ROC-AUC / PR-AUC | ROC 曲线（TPR–FPR）与 PR 曲线下面积 |
| Log Loss / Brier Score | 预测概率的负对数似然与均方校准误差 |
:::

## 扩展分支与延伸阅读 {#sec-stat-roadmap}

本章乃至整个数理统计篇建立起的核心理论，自然延伸至当代数理统计的众多前沿专题：生存分析（Kaplan–Meier 乘积极限估计与 Cox 比例风险模型）处理含右删失的寿命与事件时间数据；因果推断（潜在结果框架、因果有向无环图 DAG、倾向得分与双重稳健估计）与计量经济学（工具变量、双重差分、断点回归）超越相关性直接识别干预效应；高维统计与随机矩阵理论（Marchenko–Pastur 谱定律与协方差收缩估计）揭示 $p/n \to c > 0$ 情形下经典渐近理论的相变；空间统计与函数型数据分析面向连续场与曲线数据；缺失数据分析（MCAR/MAR/MNAR 与多重插补）、序贯检验（SPRT）、统计决策理论（极小极大与容许性）及概率图模型则持续拓展统计推理的边界。

希望进一步深研的读者可依次参阅以下经典著作：Casella 与 Berger[@casella-berger] 系统建构了充分性、完备性、Cramér–Rao 界、Neyman–Pearson 引理与似然比检验的严格数理体系；Wasserman[@wasserman-aos] 以凝练的现代视角贯通概率极限、非参数平滑、Bootstrap、多重检验与统计学习基础；Hastie、Tibshirani 与 Friedman[@hastie-esl] 深入剖析线性与广义线性模型、Ridge/Lasso 正则化与高维预测理论；Gelman 等[@gelman-bda] 全面覆盖共轭与层次模型、MCMC/HMC 与变分推断；概率极限理论的测度论根基可回溯至 Durrett[@durrett-probability]。

::: remark
数理统计的精髓并非机械套用检验公式或孤立计算数值，而是在信息残缺与随机噪声并存的现实世界中，借助概率模型、几何直觉与最优化工具，对未知规律作出诚实且可量化不确定性的科学推断。
:::
