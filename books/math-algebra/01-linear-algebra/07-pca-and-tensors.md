---
id: ch-la-pca-tensors
title: "统计线性代数与张量代数"
---

# 统计线性代数与张量代数

将一批二维观测压成每个样本一个数，应当保留哪个方向？先看投影后的方差，再检查把数据投回原空间时丢掉了多少信息。后半章把矩阵乘法中对一个指标的求和推广到多维数组 [@deisenroth-mml]。

## 协方差结构与主成分分析 {#sec-la-pca}

### 均值向量、协方差矩阵与相关系数矩阵

考虑 $N$ 个 $d$ 维实值观测样本 $\mathbf{x}_1, \mathbf{x}_2, \dots, \mathbf{x}_N \in \RR^d$。样本均值向量为 $\displaystyle \bar{\mathbf{x}} = \frac{1}{N}\sum_{i=1}^N \mathbf{x}_i$。将各样本减去均值后按行排成中心化数据矩阵 $\mathbf{X} \in \RR^{N \times d}$（第 $i$ 行为 $\left(\mathbf{x}_i - \bar{\mathbf{x}}\right)^{\mathsf{T}}$），则无偏样本协方差矩阵为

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

### 主成分分析（PCA）的变分推导与 SVD 等价性

主成分分析（Principal Component Analysis, PCA）旨在寻找 $k$ 个（$k \leq d$）两两正交的单位主轴方向 $\mathbf{v}_1, \dots, \mathbf{v}_k \in \RR^d$，使得高维数据投影至该 $k$ 维子空间时既保留最大信息（投影方差最大），又产生最小重构误差。

::: theorem {#thm-la-pca title="主成分分析的谱解与 SVD 等价性"}
设 $\mathbf{X} \in \RR^{N \times d}$ 为中心化数据矩阵，$\mathbf{S} = \frac{1}{N - 1} \mathbf{X}^{\mathsf{T}} \mathbf{X}$ 为其样本协方差矩阵，特征值按降序排列为 $\lambda_1 \geq \lambda_2 \geq \dots \geq \lambda_d \geq 0$，对应标准正交特征向量为 $\mathbf{v}_1, \dots, \mathbf{v}_d$。则：

1. 逐次最大化投影方差：在约束 $\left\lVert \mathbf{w} \right\rVert_2 = 1$ 且 $\mathbf{w} \perp \mathbf{v}_1, \dots, \mathbf{v}_{j-1}$ 下，使样本投影方差 $\mathbf{w}^{\mathsf{T}} \mathbf{S} \mathbf{w}$ 达到最大的单位方向恰为 $\mathbf{v}_j$，对应最大方差为 $\lambda_j$；

2. 最小化重构误差：在所有 $k$ 维正交投影矩阵 $\mathbf{P} = \mathbf{W} \mathbf{W}^{\mathsf{T}}$（$\mathbf{W} \in \RR^{d \times k},\; \mathbf{W}^{\mathsf{T}} \mathbf{W} = \mathbf{I}_k$）中，极小化总平方重构误差 $\displaystyle \sum_{i=1}^N \left\lVert \tilde{\mathbf{x}}_i - \mathbf{P} \tilde{\mathbf{x}}_i \right\rVert_2^2 = \left\lVert \mathbf{X} - \mathbf{X} \mathbf{W} \mathbf{W}^{\mathsf{T}} \right\rVert_{\mathrm{F}}^2$ 的最优子空间由 $\mathbf{V}_k = \left[\mathbf{v}_1, \dots, \mathbf{v}_k\right]$ 张成，最小重构误差为 $\displaystyle \left(N - 1\right)\sum_{j=k+1}^d \lambda_j$；

3. 与 SVD 的等价性：若中心化数据矩阵的 SVD 为 $\mathbf{X} = \mathbf{U} \boldsymbol{\Sigma} \mathbf{V}^{\mathsf{T}}$（非零奇异值 $\sigma_1 \geq \dots \geq \sigma_r > 0$），则

$$
\mathbf{S} = \frac{1}{N - 1} \mathbf{V} \left(\boldsymbol{\Sigma}^{\mathsf{T}} \boldsymbol{\Sigma}\right) \mathbf{V}^{\mathsf{T}},
$$ {#eq-la-pca-svd}

即 PCA 的主成分方向恰好是 $\mathbf{X}$ 的右奇异向量，对应特征值为 $\lambda_j = \sigma_j^2 / \left(N - 1\right)$，降维得分矩阵为 $\mathbf{Z} = \mathbf{X} \mathbf{V}_k = \mathbf{U}_k \boldsymbol{\Sigma}_k$。
:::

::: proof
（1）直接应用库朗–菲舍尔极小极大定理与瑞利商极值（@ref(thm-la-courant-fischer)）：在 $\left\lVert \mathbf{w} \right\rVert_2 = 1$ 下，$\mathbf{w}^{\mathsf{T}} \mathbf{S} \mathbf{w} = R_{\mathbf{S}}\left(\mathbf{w}\right)$ 的最大值为 $\lambda_1$，在 $\mathbf{v}_1$ 处取得；继而限制在正交补子空间 $\Span\left(\mathbf{v}_1, \dots, \mathbf{v}_{j-1}\right)^\perp = \Span\left(\mathbf{v}_j, \dots, \mathbf{v}_d\right)$ 上，瑞利商最大值为 $\lambda_j$，在 $\mathbf{v}_j$ 处取得。

（2）注意到矩阵 $\mathbf{B} = \mathbf{X} \mathbf{W} \mathbf{W}^{\mathsf{T}}$ 的秩不超过 $k$，由 Eckart–Young–Mirsky 定理（@ref(thm-la-eckart-young)），$\left\lVert \mathbf{X} - \mathbf{B} \right\rVert_{\mathrm{F}}^2$ 的全局下界为 $\displaystyle \sum_{j=k+1}^r \sigma_j^2 = \left(N - 1\right)\sum_{j=k+1}^d \lambda_j$，且截断 SVD $\mathbf{X}_k = \mathbf{U}_k \boldsymbol{\Sigma}_k \mathbf{V}_k^{\mathsf{T}} = \mathbf{X} \mathbf{V}_k \mathbf{V}_k^{\mathsf{T}}$ 恰好具有 $\mathbf{X} \mathbf{W} \mathbf{W}^{\mathsf{T}}$ 形态并达到该下界，故取 $\mathbf{W} = \mathbf{V}_k$ 全局最优。

（3）将 $\mathbf{X} = \mathbf{U} \boldsymbol{\Sigma} \mathbf{V}^{\mathsf{T}}$ 代入@ref(eq-la-sample-cov) 并利用 $\mathbf{U}^{\mathsf{T}} \mathbf{U} = \mathbf{I}_N$，直接化简得 $\mathbf{S} = \frac{1}{N - 1} \mathbf{V} \boldsymbol{\Sigma}^{\mathsf{T}} \mathbf{U}^{\mathsf{T}} \mathbf{U} \boldsymbol{\Sigma} \mathbf{V}^{\mathsf{T}} = \frac{1}{N - 1} \mathbf{V} \left(\boldsymbol{\Sigma}^{\mathsf{T}} \boldsymbol{\Sigma}\right) \mathbf{V}^{\mathsf{T}}$。由于 $\mathbf{V}$ 正交且 $\boldsymbol{\Sigma}^{\mathsf{T}} \boldsymbol{\Sigma}$ 为对角阵，此即 $\mathbf{S}$ 的谱分解，各项对应关系立得。
:::

::: example {#ex-la-pca-four title="四个样本怎样选一条轴？"}
取已中心化的四个样本 $\left(-2,-1\right)$、$\left(-2,1\right)$、$\left(2,-1\right)$、$\left(2,1\right)$。每行一个样本。两列平方和分别为 $16,4$，交叉乘积之和为零。样本协方差矩阵为

$$
\mathbf S=\frac13\begin{bmatrix}16&0\\0&4\end{bmatrix}.
$$ {numbered=false}

最大特征值对应横轴，解释方差比例为 $16/20=80\%$。投到横轴后每个样本的纵坐标损失为 $1$ 或 $-1$，总重构误差平方和为 $4$。若保留纵轴，平方和就会升至 $16$。
:::

![四个样本投影到横轴，四条垂直残差的长度都是一](../assets/figures/la-pca.svg) {#fig-la-pca caption="实心点是原始样本，空心点是重构结果。每对上下排列的样本共用一个投影点。"}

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

## 张量代数与张量分解 {#sec-la-tensors}

### 多线性映射、张量积与协变/逆变变换

若映射 $T \colon V_1 \times V_2 \times \dots \times V_k \to W$ 对每一个变元在其余变元固定时均满足线性性，则称 $T$ 为 $k$-重多线性映射（Multilinear Map；$k = 2$ 时称双线性映射）。两有限维向量空间 $V, W$ 的张量积空间 $V \otimes W$ 是编码所有双线性映射的泛代数构造，满足维数乘积律 $\dim\left(V \otimes W\right) = \dim\left(V\right)\dim\left(W\right)$；对坐标向量 $\mathbf{a} \in \RR^m$ 与 $\mathbf{b} \in \RR^n$，其张量积对应外积矩阵 $\left(\mathbf{a} \otimes \mathbf{b}\right)_{ij} = a_i b_j$。

::: proposition {#prop-la-tensor-universal title="有限维张量积的泛性质与诱导内积"}
对有限维向量空间 $V, W$，可将张量积严格定义为对偶空间上的双线性泛函空间 $V \otimes W \coloneqq \mathcal{B}\left(V^*, W^*\right)$，其中纯张量 $\mathbf{v} \otimes \mathbf{w}$ 定义为 $\left(\mathbf{v} \otimes \mathbf{w}\right)\left(\varphi, \tau\right) = \varphi\left(\mathbf{v}\right)\tau\left(\mathbf{w}\right)$[@axler-ladw]。则：

1. **基与维数**：若 $\left\{\mathbf{e}_1, \dots, \mathbf{e}_m\right\}$ 与 $\left\{\mathbf{f}_1, \dots, \mathbf{f}_n\right\}$ 分别为 $V, W$ 的基，则 $\left\{\mathbf{e}_j \otimes \mathbf{f}_k\right\}$ 构成 $V \otimes W$ 的一组基，故 $\dim\left(V \otimes W\right) = mn$（一般张量并非单个纯张量 $\mathbf{v} \otimes \mathbf{w}$，而是纯张量的线性组合——这正是量子力学中「纠缠态」无法写成直积态的代数根源）；
2. **泛性质（双线性映射线性化）**：对任意向量空间 $U$ 与任意双线性映射 $\Gamma \colon V \times W \to U$，存在唯一的线性映射 $\hat{\Gamma} \colon V \otimes W \to U$，使得对一切 $\left(\mathbf{v}, \mathbf{w}\right) \in V \times W$ 满足 $\hat{\Gamma}\left(\mathbf{v} \otimes \mathbf{w}\right) = \Gamma\left(\mathbf{v}, \mathbf{w}\right)$；
3. **内积空间的张量积**：若 $V, W$ 为内积空间，则 $V \otimes W$ 上存在唯一的内积满足

$$
\left\langle \mathbf{v} \otimes \mathbf{w}, \mathbf{u} \otimes \mathbf{x} \right\rangle = \left\langle \mathbf{v}, \mathbf{u} \right\rangle_V \left\langle \mathbf{w}, \mathbf{x} \right\rangle_W,
$$ {#eq-la-tensor-inner}

且 $V, W$ 的标准正交基之张量积 $\left\{\mathbf{e}_j \otimes \mathbf{f}_k\right\}$ 自动构成 $V \otimes W$ 的标准正交基。
:::

在微分几何与理论物理中，张量的严格定义必须区分向量空间 $V$ 与其对偶空间 $V^*$。

::: definition {#def-la-pq-tensor title="$\\left(p, q\\right)$ 型张量"}
设 $V$ 为有限维实向量空间，$V^*$ 为其对偶空间。空间

$$
T^p_q\left(V\right) = \underbrace{V \otimes \cdots \otimes V}_{p \text{ 个}} \otimes \underbrace{V^* \otimes \cdots \otimes V^*}_{q \text{ 个}}
$$ {numbered=false}

中的元素称为 $\left(p, q\right)$ 型张量（Type $\left(p, q\right)$ Tensor），其逆变阶数为 $p$、协变阶数为 $q$，总阶数为 $p + q$。等价地，$\left(p, q\right)$ 型张量可视为多线性泛函 $\left(V^*\right)^p \times V^q \to \RR$。
:::

在基变换 $\displaystyle \tilde{\mathbf{e}}_j = \sum_i P^i{}_j \mathbf{e}_i$ 下，逆变分量（上标）按逆矩阵 $\mathbf{P}^{-1}$ 变换（与基向量变换方向相反，如坐标向量 $\tilde{v}^i = \left(\mathbf{P}^{-1}\right)^i{}_k v^k$），而协变分量（下标）按原矩阵 $\mathbf{P}$ 变换（与基向量变换方向一致，如对偶协向量 $\tilde{\omega}_j = \omega_l P^l{}_j$）。这种配对设计保证了自然缩并 $\tilde{\omega}_i \tilde{v}^i = \omega_j v^j$ 是与坐标系选取完全无关的几何不变量。常见低阶张量类型列于 @ref(tab-la-tensor-types)。

::: table {#tab-la-tensor-types caption="常见 $\\left(p, q\\right)$ 型张量的分量记号与几何含义"}
| **张量类型** | **分量记号** | **几何与代数含义** |
| --- | --- | --- |
| $\left(0, 0\right)$ 型标量 | $a$ | 坐标无关的零阶不变量 |
| $\left(1, 0\right)$ 型逆变向量 | $v^i$ | 切向量，分量按 $\mathbf{P}^{-1}$ 变换 |
| $\left(0, 1\right)$ 型协变向量 | $\omega_i$ | 协向量 / 线性泛函，分量按 $\mathbf{P}$ 变换 |
| $\left(2, 0\right)$ 型张量 | $T^{ij}$ | 二阶逆变张量 |
| $\left(0, 2\right)$ 型张量 | $T_{ij}$ | 二阶协变张量（如度量张量与双线性型） |
| $\left(1, 1\right)$ 型混合张量 | $T^i{}_j$ | 线性算子 $V \to V$，按相似变换 $\mathbf{P}^{-1} \mathbf{T} \mathbf{P}$ 变换 |
| $\left(p, q\right)$ 型一般张量 | $T^{i_1 \cdots i_p}{}_{j_1 \cdots j_q}$ | $p$ 次逆变、$q$ 次协变的多线性对象 |
:::

### 爱因斯坦求和约定、张量缩并及 einsum 记号

在爱因斯坦求和约定（Einstein Summation Convention）下，同一哑指标在同一单项式中成对出现在一个上标和一个下标时自动对该指标求和（在标准欧氏正交坐标系下常不区分上下标）。将一对兼容指标配对求和以将张量阶数降低 $2$ 的运算称为张量缩并（Tensor Contraction）。例如，矩阵–向量乘法 $y^i = A^i{}_j x^j$、矩阵乘法 $\displaystyle C_{ij} = \sum_k A_{ik} B_{kj}$ 与矩阵迹 $\tr\left(\mathbf{A}\right) = A^i{}_i$ 全都是张量缩并的特例。

除缩并外，高阶多维数组运算还包括轴置换（Transpose / Permutation）、将高阶张量沿第 $n$ 轴展开为二维矩阵的模式展开（Matricization / Mode-$n$ Unfolding，记作 $\mathcal{T}_{\left(n\right)}$），以及张量 $\mathcal{T} \in \RR^{I_1 \times \dots \times I_N}$ 与矩阵 $\mathbf{U} \in \RR^{J \times I_n}$ 沿第 $n$ 维缩并的模式乘积（Mode-$n$ Product）$\mathcal{Y} = \mathcal{T} \times_n \mathbf{U}$，其分量为

$$
\left(\mathcal{T} \times_n \mathbf{U}\right)_{i_1 \cdots i_{n-1} j i_{n+1} \cdots i_N}
  = \sum_{i_n = 1}^{I_n} \mathcal{T}_{i_1 \cdots i_n \cdots i_N} U_{j i_n}.
$$ {numbered=false}

现代数值计算库将爱因斯坦求和约定直接化作简洁的声明式字符串记号 `einsum`，常见线性代数与张量运算的对应关系归纳于 @ref(tab-la-einsum)。需要区分的是，数组重构（Reshape）与广播（Broadcasting）属于面向内存布局的数值操作，一般并不对应坐标无关的几何张量运算。

::: table {#tab-la-einsum caption="爱因斯坦求和与 `einsum` 记号常见运算对照"}
| **`einsum` 表达式** | **数学公式** | **运算名称** |
| --- | --- | --- |
| `einsum("i,i->", a, b)` | $\displaystyle \sum_i a_i b_i$ | 向量点积 |
| `einsum("i,j->ij", a, b)` | $a_i b_j$ | 向量外积 |
| `einsum("ik,kj->ij", A, B)` | $\displaystyle \sum_k A_{ik} B_{kj}$ | 矩阵乘法 |
| `einsum("bik,bkj->bij", A, B)` | $\displaystyle \sum_k A_{bik} B_{bkj}$ | 批量矩阵乘法 |
| `einsum("ii->", A)` | $\displaystyle \sum_i A_{ii}$ | 矩阵的迹 |
| `einsum("ijk,kl->ijl", T, A)` | $\displaystyle \sum_k T_{ijk} A_{kl}$ | 三阶张量模式缩并 |
:::

::: example {#ex-la-contract title="缩并后还剩哪几个指标？"}
给定两个矩阵切片 $\mathbf T_1=\begin{bmatrix}1&2\\3&4\end{bmatrix}$、$\mathbf T_2=\begin{bmatrix}0&1\\1&0\end{bmatrix}$，令 $T_{ijk}$ 是第 $k$ 个切片的第 $i$ 行第 $j$ 列。用权重 $\left(2,-1\right)$ 沿第三个指标求和，得到

$$
\mathbf Y=2\mathbf T_1-\mathbf T_2
=\begin{bmatrix}2&3\\5&8\end{bmatrix}.
$$ {numbered=false}

例如右上角为 $2\cdot2-1=3$。切片编号已经求和消去，行号和列号留下来。
:::

### 张量秩与张量分解

二维矩阵仅有一种“秩”的概念，而三阶及以上张量则衍生出多种互不等价的秩，并对应各自的低秩分解形式（务必牢记张量的阶数、形状与秩是三个独立概念）：

1. CP 分解（Canonical Polyadic / PARAFAC Decomposition）：将三阶张量近似表示为 $R$ 个秩一张量（三向量外积）之和：

$$
\mathcal{T} \approx \sum_{r=1}^R \mathbf{a}_r \otimes \mathbf{b}_r \otimes \mathbf{c}_r.
$$ {#eq-la-cp-decomp}

使上式精确成立所需的最小项数 $R$ 称为张量的 CP 秩（CP Rank）。与矩阵不同，高阶张量的最佳低秩 CP 近似未必存在（低秩张量集合未必闭），且判定 CP 秩一般是 NP 难问题。

2. Tucker 分解：将张量分解为一个小型核心张量 $\mathcal{G} \in \RR^{R_1 \times R_2 \times R_3}$ 与三个因子矩阵 $\mathbf{A}, \mathbf{B}, \mathbf{C}$ 的多模式乘积：

$$
\mathcal{T} \approx \mathcal{G} \times_1 \mathbf{A} \times_2 \mathbf{B} \times_3 \mathbf{C}.
$$ {#eq-la-tucker-decomp}

各模式展开矩阵的秩所组成的元组 $\left(\rank\left(\mathcal{T}_{\left(1\right)}\right), \rank\left(\mathcal{T}_{\left(2\right)}\right), \rank\left(\mathcal{T}_{\left(3\right)}\right)\right)$ 称为 Tucker 秩（或多线性秩，Multilinear Rank）。当因子矩阵均取列标准正交矩阵时，可通过高阶奇异值分解（HOSVD，即对每个模式展开做截断 SVD）或高阶正交迭代（HOOI）稳定求解。

3. 张量列（Tensor Train, TT）与张量网络（Tensor Network）：将超高阶张量拆解为一维链式缩并的三阶核张量序列，链节处的辅助维度称为 TT 秩，成功突破了指数级维数灾难，广泛用于量子多体波函数压缩与高维偏微分方程求解。

在物理学与工程力学中，张量提供了书写不依赖于观测者坐标系的自然定律的通用语言：二阶张量的代表包括连续介质中的柯西应力张量与应变张量、刚体力学中的转动惯量张量、黎曼几何中的度量张量、医学影像中的水分子扩散张量以及统计协方差张量；四阶张量的代表则包括各向异性弹性力学的本构弹性张量（连接二阶应力与二阶应变）以及广义相对论中刻画时空弯曲的黎曼曲率张量。

::: exercise {#ex-la-pca-check title="第一主成分会随平移改变吗？"}
把四个样本同时加上 $\left(10,5\right)$。重新中心化后，第一主轴方向和样本 $\left(12,6\right)$ 的重构点分别是什么？
:::

::: solution {fold="closed"}
新均值为 $\left(10,5\right)$。减去均值，得到原来的中心化矩阵，第一主轴方向仍然水平。中心化后的 $\left(2,1\right)$ 投影为 $\left(2,0\right)$，加回均值得 $\left(12,5\right)$。
:::
