---
id: ch-prob-bridges
title: "随机过程导论、蒙特卡洛方法与应用衔接"
---

# 随机过程导论、蒙特卡洛方法与应用衔接

概率论的生命力在于其向外延展的桥梁作用：引入时间指标后即步入随机过程与随机微积分的世界；借助伪随机数与极限定理便发展出高维蒙特卡洛计算与马尔可夫链蒙特卡洛（MCMC）算法；反演数据与参数的关系则开启了数理统计与贝叶斯推断的大门。本章概述这三大延伸方向，并以计算机图形学、金融数学、统计物理与机器学习中的代表性模型收束全篇[@ross-probability; @casella-berger; @deisenroth-mml]。

## 随机过程导论 {#sec-prob-processes}

随机过程是一族按时间或空间指标集 $T$（典型地取离散时间 $T = \NN$ 或连续时间 $T = \left[0, +\infty\right)$）排列的随机变量 $\left\{X_t\right\}_{t \in T}$。刻画随机过程结构的三类基础性质包括：平稳性（严平稳要求任意有限维联合分布具时间平移不变性，宽平稳要求均值恒定且协方差函数仅依赖时间差）、独立增量性（互不重叠时间区间上的增量相互独立）以及马尔可夫性（给定当前状态后，未来演化与过去历史条件独立）。

### 随机游走、马尔可夫链与细致平衡

离散时间随机过程的最简原型是一维对称随机游走：$\displaystyle S_n = \sum_{i=1}^n X_i$（$S_0 = 0$），其中步长 $X_i$ 独立同分布且 $\mathbb{P}\left(X_i = 1\right) = \mathbb{P}\left(X_i = -1\right) = 1/2$。直接计算可得 $\mathbb{E}\left[S_n\right] = 0$、$\operatorname{Var}\left(S_n\right) = n$，以及对任意 $m, n \in \NN$ 有 $\operatorname{Cov}\left(S_m, S_n\right) = \min\left(m, n\right)$。

更一般地，取值于可数状态空间 $\mathcal{S}$ 的离散时间马尔可夫链（DTMC）满足马尔可夫性质

$$
\mathbb{P}\left(X_{n+1} = j \mid X_n = i, X_{n-1} = i_{n-1}, \dots, X_0 = i_0\right) = P_{ij},
$$ {numbered=false}

其中一步转移概率矩阵 $\mathbf{P} = \left(P_{ij}\right)$ 非负且每行之和为 $1$。由全概率公式归纳可得查普曼–柯尔莫哥洛夫方程（Chapman–Kolmogorov Equation）：$n$ 步转移概率矩阵恰为矩阵幂 $\mathbf{P}^n$。若概率行向量 $\boldsymbol{\pi}$ 满足 $\boldsymbol{\pi} \mathbf{P} = \boldsymbol{\pi}$，则称 $\boldsymbol{\pi}$ 为该链的平稳分布（Stationary Distribution）；对不可约、非周期且正常返的马尔可夫链，无论从何种初始分布出发，$n$ 步状态分布均收敛至唯一的平稳分布 $\boldsymbol{\pi}$。

::: proposition {#prop-prob-detailed-balance title="细致平衡条件蕴含平稳分布"}
设概率分布 $\boldsymbol{\pi}$ 与转移矩阵 $\mathbf{P}$ 对所有状态 $i, j \in \mathcal{S}$ 满足细致平衡条件（Detailed Balance）：

$$
\pi_i P_{ij} = \pi_j P_{ji}.
$$ {#eq-prob-detailed-balance}

  则 $\boldsymbol{\pi}$ 必为该马尔可夫链的平稳分布（此时亦称该链关于 $\boldsymbol{\pi}$ 时间可逆）。
:::

::: proof
对@ref(eq-prob-detailed-balance)两边关于指标 $i \in \mathcal{S}$ 求和，并利用转移矩阵行和为 $1$ 的性质 $\displaystyle \sum_i P_{ji} = 1$，立得

$$
\begin{aligned}
\left(\boldsymbol{\pi} \mathbf{P}\right)_j &= \sum_{i \in \mathcal{S}} \pi_i P_{ij} \\
  &= \sum_{i \in \mathcal{S}} \pi_j P_{ji} \\
  &= \pi_j \sum_{i \in \mathcal{S}} P_{ji} \\
  &= \pi_j.
\end{aligned}
$$ {numbered=false}

  因上式对所有 $j \in \mathcal{S}$ 成立，故 $\boldsymbol{\pi} \mathbf{P} = \boldsymbol{\pi}$。
:::

### 泊松过程、布朗运动与鞅

在连续时间随机过程中，泊松过程与布朗运动分别是跳跃型计数过程与连续路径扩散过程的典范：

1. 齐次泊松过程：速率为 $\lambda > 0$ 的计数过程 $\left\{N\left(t\right)\right\}_{t \geq 0}$ 满足 $N\left(0\right) = 0$、独立平稳增量，且任意长度 $t$ 区间内的事件到达数 $N\left(t\right) \sim \operatorname{Poisson}\left(\lambda t\right)$。等价地，相邻事件到达时间间隔 $\tau_i \iid \operatorname{Exponential}\left(\lambda\right)$，第 $k$ 次事件的到达时刻 $\displaystyle S_k = \sum_{i=1}^k \tau_i \sim \operatorname{Gamma}\left(k, \lambda\right)$。
2. 标准布朗运动（维纳过程）：

::: definition {#def-prob-brownian title="标准布朗运动（Standard Brownian Motion）"}
连续时间随机过程 $\left\{W_t\right\}_{t \geq 0}$ 称为标准布朗运动，若它满足：

1. 初值为零：$W_0 = 0$ a.s.；
2. 独立增量：对任意 $0 \leq s < t$，增量 $W_t - W_s$ 与历史过程 $\left\{W_u\right\}_{0 \leq u \leq s}$ 相互独立；
3. 高斯平稳增量：$W_t - W_s \sim \mathcal{N}\left(0, t - s\right)$；
4. 连续轨道：样本路径 $t \mapsto W_t\left(\omega\right)$ 几乎必然处处连续（但可以证明它几乎必然处处不可微）。
:::

布朗运动是零均值高斯过程，协方差函数为 $\operatorname{Cov}\left(W_s, W_t\right) = \min\left(s, t\right)$，且对任意 $0 \leq s < t$ 满足条件分布 $W_t \mid \left(W_s = x\right) \sim \mathcal{N}\left(x, t - s\right)$。关于布朗运动的严格构造、二次变差与伊藤随机微积分理论，将在本卷 @ref(part-sp) 随机过程与随机微积分中全面展开。

将“公平博弈”的直觉公理化，则得到贯穿现代概率论的鞅（Martingale）概念。

::: definition {#def-prob-martingale title="离散时间鞅（Martingale）"}
设 $\left\{\mathcal{F}_n\right\}_{n \geq 0}$ 为概率空间上的递增信息流（滤子，即 $\mathcal{F}_0 \subseteq \mathcal{F}_1 \subseteq \cdots \subseteq \mathcal{F}$）。若适应过程 $\left\{M_n\right\}_{n \geq 0}$（即每个 $M_n$ 关于 $\mathcal{F}_n$ 可测）满足 $\mathbb{E}\left[\left\lvert M_n \right\rvert\right] < +\infty$ 且对一切 $n \geq 0$ 有

$$
\mathbb{E}\left[M_{n+1} \mid \mathcal{F}_n\right] = M_n \qquad \text{a.s.},
$$ {#eq-prob-martingale}

  则称 $\left\{M_n\right\}$ 为关于 $\left\{\mathcal{F}_n\right\}$ 的鞅（若将等号改为 $\geq$ 或 $\leq$，则分别称为下鞅或上鞅）。
:::

::: example {#ex-prob-rw-martingale title="随机游走及其二次补偿鞅"}
设 $X_1, X_2, \dots$ 独立同分布，满足 $\mathbb{E}\left[X_i\right] = 0$ 与 $\operatorname{Var}\left(X_i\right) = \sigma^2 < +\infty$，记自然滤子 $\mathcal{F}_n = \sigma\left(X_1, \dots, X_n\right)$ 及部分和 $\displaystyle S_n = \sum_{i=1}^n X_i$。因 $S_n$ 关于 $\mathcal{F}_n$ 可测且 $X_{n+1} \perp \mathcal{F}_n$，有

$$
\mathbb{E}\left[S_{n+1} \mid \mathcal{F}_n\right] = S_n + \mathbb{E}\left[X_{n+1} \mid \mathcal{F}_n\right] = S_n + \mathbb{E}\left[X_{n+1}\right] = S_n,
$$ {numbered=false}

  故 $\left\{S_n\right\}$ 是鞅。进一步考察 $N_n = S_n^2 - n\sigma^2$：

$$
\begin{aligned}
\mathbb{E}\left[S_{n+1}^2 \mid \mathcal{F}_n\right] &= \mathbb{E}\left[S_n^2 + 2 S_n X_{n+1} + X_{n+1}^2 \mid \mathcal{F}_n\right] \\
  &= S_n^2 + 2 S_n \mathbb{E}\left[X_{n+1}\right] + \mathbb{E}\left[X_{n+1}^2\right] \\
  &= S_n^2 + \sigma^2,
\end{aligned}
$$ {numbered=false}

  从而 $\mathbb{E}\left[N_{n+1} \mid \mathcal{F}_n\right] = S_n^2 + \sigma^2 - \left(n + 1\right)\sigma^2 = N_n$，即 $\left\{S_n^2 - n\sigma^2\right\}$ 亦为鞅（而当 $\sigma^2 > 0$ 时，$S_n^2$ 本身是严格下鞅）。
:::

## 蒙特卡洛方法与随机采样算法 {#sec-prob-monte-carlo}

### 蒙特卡洛积分与维数无关收敛率

当积分维数高达数十乃至数千维时，确定性网格求积法（如梯形法则或高斯求积）的计算复杂度随维数呈指数爆炸（维数灾难）。蒙特卡洛（Monte Carlo）方法将高维积分改写为数学期望 $\displaystyle I = \mathbb{E}\left[g\left(\mathbf{X}\right)\right] = \int g\left(\mathbf{x}\right) p\left(\mathbf{x}\right) \dif \mathbf{x}$，通过从 $p\left(\mathbf{x}\right)$ 独立抽取样本 $\mathbf{X}_1, \dots, \mathbf{X}_N$ 构造无偏估计量

$$
\hat{I}_N = \frac{1}{N}\sum_{i=1}^N g\left(\mathbf{X}_i\right).
$$ {#eq-prob-mc-estimator}

由强大数定律（@ref(thm-prob-slln)）保证 $\hat{I}_N \xrightarrow{\mathrm{a.s.}} I$；若 $\sigma_g^2 = \operatorname{Var}\left(g\left(\mathbf{X}\right)\right) < +\infty$，则估计方差为 $\operatorname{Var}\left(\hat{I}_N\right) = \sigma_g^2 / N$，均方根误差为 $\sigma_g / \sqrt{N} = O\left(N^{-1/2}\right)$，且由中心极限定理（@ref(thm-prob-clt)）可直接构造渐近置信区间。尤为关键的是，$O\left(N^{-1/2}\right)$ 的收敛速率完全独立于积分维数 $d$。

### 逆变换采样、Box–Muller 变换与拒绝采样

实现蒙特卡洛模拟的前提是从目标分布高效生成独立样本，一切随机采样算法皆以标准均匀随机数 $U \sim \mathcal{U}\left(0, 1\right)$ 为起点：

1. 逆变换采样（Inverse Transform Sampling）：设目标分布具有连续严格递增的 CDF $F$（或一般情形取分位数函数 $Q\left(u\right) = \inf\left\{x \mid F\left(x\right) \geq u\right\}$）。令 $X = Q\left(U\right)$，因 $Q\left(u\right) \leq x \iff u \leq F\left(x\right)$，立得

$$
\mathbb{P}\left(X \leq x\right) = \mathbb{P}\left(Q\left(U\right) \leq x\right) = \mathbb{P}\left(U \leq F\left(x\right)\right) = F\left(x\right),
$$ {numbered=false}

  故 $X$ 精确服从分布 $F$。例如对指数分布 $F\left(x\right) = 1 - \mathrm{e}^{-\lambda x}$，逆变换给出 $X = -\frac{1}{\lambda}\ln\left(1 - U\right) \sim \operatorname{Exponential}\left(\lambda\right)$。

2. Box–Muller 变换：标准正态分布的 CDF $\Phi\left(z\right)$ 无初等反函数，但可通过二维极坐标变换精确采样。

::: proposition {#prop-prob-box-muller title="Box–Muller 精确高斯采样"}
设 $U_1, U_2 \iid \mathcal{U}\left(0, 1\right)$，定义

$$
Z_1 = \sqrt{-2\ln U_1}\cos\left(2\pi U_2\right), \qquad Z_2 = \sqrt{-2\ln U_1}\sin\left(2\pi U_2\right).
$$ {#eq-prob-box-muller}

  则 $Z_1, Z_2 \iid \mathcal{N}\left(0, 1\right)$。
:::

::: proof
令 $R = \sqrt{-2\ln U_1} > 0$ 与 $\Theta = 2\pi U_2 \in \left(0, 2\pi\right)$。显然 $R$ 与 $\Theta$ 独立，且 $\mathbb{P}\left(R \leq r\right) = \mathbb{P}\left(U_1 \geq \mathrm{e}^{-r^2/2}\right) = 1 - \mathrm{e}^{-r^2/2}$，求导得 $f_R\left(r\right) = r \mathrm{e}^{-r^2/2}$；同时 $f_\Theta\left(\theta\right) = \frac{1}{2\pi}$。故联合密度为 $f_{R,\Theta}\left(r, \theta\right) = \frac{r}{2\pi} \mathrm{e}^{-r^2/2}$。在极坐标变换 $\left(z_1, z_2\right) = \left(r\cos\theta, r\sin\theta\right)$ 下，正向雅可比行列式为 $r$，故逆变换雅可比行列式为 $1/r$。由多元变量代换定理（@ref(thm-prob-jacobian)）得

$$
\begin{aligned}
f_{Z_1, Z_2}\left(z_1, z_2\right) &= f_{R,\Theta}\left(r, \theta\right)\cdot \frac{1}{r} \\
  &= \frac{1}{2\pi} \mathrm{e}^{-\left(z_1^2 + z_2^2\right)/2} \\
  &= \frac{1}{\sqrt{2\pi}} \mathrm{e}^{-z_1^2/2} \cdot \frac{1}{\sqrt{2\pi}} \mathrm{e}^{-z_2^2/2},
\end{aligned}
$$ {numbered=false}

  恰好分解为两个独立标准正态密度的乘积。
:::

当目标密度 $p\left(x\right)$ 无法求逆时，可采用拒绝采样（Rejection Sampling）：选取易于采样的提议密度 $q\left(x\right)$ 与包络常数 $M \geq 1$ 使得 $p\left(x\right) \leq M q\left(x\right)$ 处处成立；不断从 $q$ 中抽取候选 $x$ 及独立 $u \sim \mathcal{U}\left(0, 1\right)$，当且仅当 $u \leq p\left(x\right) / \left(M q\left(x\right)\right)$ 时接受 $x$。易验证被接受样本精确服从 $p\left(x\right)$，平均每次接受需消耗 $M$ 次提议。

### 重要性采样与 Metropolis–Hastings 算法

为降低蒙特卡洛估计方差（或在罕见尾部区域集中采样），重要性采样（Importance Sampling）借助测度变换公@ref(eq-prob-radon-nikodym)改从支撑覆盖被积函数的提议密度 $q\left(\mathbf{x}\right)$ 独立采样：

$$
\begin{aligned}
I &= \int g\left(\mathbf{x}\right) \dif \mathbf{x} \\
  &= \int \frac{g\left(\mathbf{x}\right)}{q\left(\mathbf{x}\right)} q\left(\mathbf{x}\right) \dif \mathbf{x} \\
  &\approx \hat{I}_N^{\mathrm{IS}} \\
  &= \frac{1}{N}\sum_{i=1}^N \frac{g\left(\mathbf{X}_i\right)}{q\left(\mathbf{X}_i\right)}, \qquad \mathbf{X}_i \iid q.
\end{aligned}
$$ {#eq-prob-importance-sampling}

只要 $g\left(\mathbf{x}\right) \neq 0 \implies q\left(\mathbf{x}\right) > 0$，估计量 $\hat{I}_N^{\mathrm{IS}}$ 严格无偏。特别地，当 $g\left(\mathbf{x}\right) \geq 0$ 且选择理想提议密度 $q^*\left(\mathbf{x}\right) = g\left(\mathbf{x}\right) / I \propto g\left(\mathbf{x}\right)$ 时，每个采样项 $g\left(\mathbf{X}_i\right)/q^*\left(\mathbf{X}_i\right) \equiv I$ 恒为常数，理论上达到零方差；反之若提议分布尾部比目标函数更轻，则重要性权重可能出现无穷方差。

在现代贝叶斯推断与统计物理中，目标后验分布往往仅知未归一化密度 $\tilde{p}\left(\mathbf{x}\right) = Z p\left(\mathbf{x}\right)$，而归一化常数 $\displaystyle Z = \int \tilde{p}\left(\mathbf{x}\right) \dif \mathbf{x}$ 难以求积。马尔可夫链蒙特卡洛（MCMC）的核心思想是构造一个以 $p\left(\mathbf{x}\right)$ 为平稳分布的遍历马尔可夫链，无需计算 $Z$ 即可抽取渐近服从 $p\left(\mathbf{x}\right)$ 的样本序列。

::: theorem {#thm-prob-mh title="Metropolis–Hastings 算法的细致平衡性"}
设目标分布 $p\left(\mathbf{x}\right) \propto \tilde{p}\left(\mathbf{x}\right) > 0$，$q\left(\mathbf{y} \mid \mathbf{x}\right)$ 为给定当前状态 $\mathbf{x}$ 时的提议转移密度。每步从 $q\left(\cdot \mid \mathbf{x}\right)$ 生成候选状态 $\mathbf{y}$，并以接受概率

$$
a\left(\mathbf{x}, \mathbf{y}\right) = \min\left(1,\; \frac{\tilde{p}\left(\mathbf{y}\right) q\left(\mathbf{x} \mid \mathbf{y}\right)}{\tilde{p}\left(\mathbf{x}\right) q\left(\mathbf{y} \mid \mathbf{x}\right)}\right)
$$ {#eq-prob-mh-accept}

  转移至 $\mathbf{y}$（否则保持在 $\mathbf{x}$）。则所得马尔可夫链的转移核严格满足关于目标分布 $p\left(\mathbf{x}\right)$ 的细致平衡条件，从而以 $p\left(\mathbf{x}\right)$ 为平稳分布。
:::

::: proof
首先注意到比值 $\tilde{p}\left(\mathbf{y}\right)/\tilde{p}\left(\mathbf{x}\right) = p\left(\mathbf{y}\right)/p\left(\mathbf{x}\right)$ 自动消去了未知归一化常数 $Z$。对任意 $\mathbf{x} \neq \mathbf{y}$，从 $\mathbf{x}$ 转移至 $\mathbf{y}$ 的转移密度为 $K\left(\mathbf{x}, \mathbf{y}\right) = q\left(\mathbf{y} \mid \mathbf{x}\right) a\left(\mathbf{x}, \mathbf{y}\right)$。直接计算平衡流：

$$
\begin{aligned}
p\left(\mathbf{x}\right) K\left(\mathbf{x}, \mathbf{y}\right)
    &= p\left(\mathbf{x}\right) q\left(\mathbf{y} \mid \mathbf{x}\right) \min\left(1,\; \frac{p\left(\mathbf{y}\right) q\left(\mathbf{x} \mid \mathbf{y}\right)}{p\left(\mathbf{x}\right) q\left(\mathbf{y} \mid \mathbf{x}\right)}\right) \\
    &= \min\left(p\left(\mathbf{x}\right) q\left(\mathbf{y} \mid \mathbf{x}\right),\; p\left(\mathbf{y}\right) q\left(\mathbf{x} \mid \mathbf{y}\right)\right).
\end{aligned}
$$ {numbered=false}

  右端关于 $\mathbf{x}$ 与 $\mathbf{y}$ 完全对称，故 $p\left(\mathbf{x}\right) K\left(\mathbf{x}, \mathbf{y}\right) = p\left(\mathbf{y}\right) K\left(\mathbf{y}, \mathbf{x}\right)$。与@ref(prop-prob-detailed-balance) 同理，两边对 $\mathbf{x}$ 积分即证 $\displaystyle \int p\left(\mathbf{x}\right) K\left(\mathbf{x}, \mathbf{y}\right) \dif \mathbf{x} = p\left(\mathbf{y}\right)$。
:::

当提议分布对称（如高斯随机游走 $q\left(\mathbf{y} \mid \mathbf{x}\right) = q\left(\mathbf{x} \mid \mathbf{y}\right)$）时，接受率简化为 $a\left(\mathbf{x}, \mathbf{y}\right) = \min\left(1, \tilde{p}\left(\mathbf{y}\right)/\tilde{p}\left(\mathbf{x}\right)\right)$（即经典 Metropolis 算法）。实际部署 MCMC 时通常丢弃链初期尚未混合的预烧期（Burn-in）样本，并结合接受率、自相关函数（ACF）与有效样本量（ESS）诊断收敛质量。

## 数理统计与贝叶斯推断衔接 {#sec-prob-statistics}

概率论研究已知分布参数时样本的随机行为，而数理统计则反向由观测样本 $D = \left\{x_1, \dots, x_n\right\}$ 推断未知参数 $\theta$（系统理论详见 @ref(math-statistics::part-stat, text="《统计学》数理统计") 与[@casella-berger]）。

### 极大似然估计与正态抽样分布

给定参数化模型 $p\left(x \mid \theta\right)$，似然函数与对数似然函数定义为 $\displaystyle L\left(\theta\right) = \prod_{i=1}^n p\left(x_i \mid \theta\right)$ 与 $\displaystyle \ell\left(\theta\right) = \sum_{i=1}^n \ln p\left(x_i \mid \theta\right)$，极大似然估计（MLE）选取使观测样本出现概率最大的参数 $\hat{\theta}_{\mathrm{MLE}} = \argmax_\theta \ell\left(\theta\right)$。评价估计量 $\hat{\theta}$ 优劣的核心指标包括无偏性（$\mathbb{E}\left[\hat{\theta}\right] = \theta$）、相合性（$\hat{\theta}_n \xrightarrow{P} \theta$）以及均方误差的偏差–方差分解：

$$
\operatorname{MSE}\left(\hat{\theta}\right) = \mathbb{E}\left[\left(\hat{\theta} - \theta\right)^2\right] = \left(\mathbb{E}\left[\hat{\theta}\right] - \theta\right)^2 + \operatorname{Var}\left(\hat{\theta}\right).
$$ {numbered=false}

在正则条件下，任何无偏估计量的方差受限于克拉默–拉奥下界（Fisher 信息之逆），而 MLE 具有相合性与渐近正态性；但有限样本下 MLE 可能存在偏差（例如正态方差的 MLE $\displaystyle \hat{\sigma}_{\mathrm{MLE}}^2 = \frac{1}{n}\sum \left(X_i - \overline{X}\right)^2$ 期望为 $\frac{n - 1}{n}\sigma^2$，向下有偏）。

正态总体下的小样本精确推断建立在如下基本抽样定理之上。

::: theorem {#thm-prob-normal-sampling title="正态总体基本抽样定理"}
设 $X_1, \dots, X_n \iid \mathcal{N}\left(\mu, \sigma^2\right)$，定义样本均值 $\displaystyle \overline{X} = \frac{1}{n}\sum_{i=1}^n X_i$ 与无偏样本方差 $\displaystyle S^2 = \frac{1}{n - 1}\sum_{i=1}^n \left(X_i - \overline{X}\right)^2$，则：

1. $\overline{X} \sim \mathcal{N}\left(\mu, \sigma^2 / n\right)$；
2. $\dfrac{\left(n - 1\right) S^2}{\sigma^2} \sim \chi_{n - 1}^2$；
3. 样本均值 $\overline{X}$ 与样本方差 $S^2$ 相互独立（科克伦定理）；
4. 枢轴统计量 $\dfrac{\overline{X} - \mu}{S / \sqrt{n}} \sim t_{n - 1}$。
:::

### 贝叶斯推断、共轭先验与区间检验概览

与将参数视为未知常数的频率派不同，贝叶斯统计将参数 $\theta$ 建模为随机变量，通过贝叶斯定理（@ref(thm-prob-bayes)）将先验分布 $p\left(\theta\right)$ 与似然 $p\left(D \mid \theta\right)$ 融合成后验分布 $p\left(\theta \mid D\right) \propto p\left(D \mid \theta\right) p\left(\theta\right)$。基于后验分布，点估计可取最大后验估计 $\hat{\theta}_{\mathrm{MAP}} = \argmax_\theta p\left(\theta \mid D\right)$（对应带先验正则化的极大似然）或平方损失下最优的后验均值 $\mathbb{E}\left[\theta \mid D\right]$；对新观测的预测则通过对参数后验积分得到后验预测分布 $\displaystyle p\left(x_{\mathrm{new}} \mid D\right) = \int p\left(x_{\mathrm{new}} \mid \theta\right) p\left(\theta \mid D\right) \dif \theta$。

若先验与后验属于同一参数分布族，称该先验为相应似然的共轭先验（Conjugate Prior），其解析更新规则如@ref(tab-prob-conjugate)所示。此外，在频率派统计推断中，置信区间构造随机区间 $\left[L\left(\mathbf{X}\right), U\left(\mathbf{X}\right)\right]$ 使重复抽样覆盖真值 $\theta$ 的概率达到 $1 - \alpha$；假设检验则在原假设 $H_0$ 与备择假设 $H_1$ 间作决策，控制第一类错误（弃真）概率不超过显著性水平 $\alpha$，并尽可能提高检验功效 $1 - \beta$（降低第二类错误存伪概率）。

::: table {#tab-prob-conjugate caption="常见似然模型及其贝叶斯共轭先验与后验更新规则"}
| **似然模型** | **共轭先验** | **后验分布更新规则** |
| --- | --- | --- |
| $\operatorname{Binomial}\left(n, p\right)$（$k$ 次成功） | $\operatorname{Beta}\left(\alpha, \beta\right)$ | $\operatorname{Beta}\left(\alpha + k,\; \beta + n - k\right)$ |
| $\operatorname{Multinomial}\left(n, \mathbf{p}\right)$（计数 $\mathbf{c}$） | $\operatorname{Dirichlet}\left(\boldsymbol{\alpha}\right)$ | $\operatorname{Dirichlet}\left(\boldsymbol{\alpha} + \mathbf{c}\right)$ |
| $\operatorname{Poisson}\left(\lambda\right)$（$n$ 样本和 $S$） | $\operatorname{Gamma}\left(\alpha, \beta\right)$ | $\operatorname{Gamma}\left(\alpha + S,\; \beta + n\right)$ |
| $\mathcal{N}\left(\mu, \sigma^2\right)$（$\sigma^2$ 已知，$n$ 样本） | $\mathcal{N}\left(\mu_0, \tau_0^2\right)$ | 精度相加 $\tau_n^{-2} = \tau_0^{-2} + n\sigma^{-2}$，均值 $\mu_n = \tau_n^2\left(\mu_0\tau_0^{-2} + n\overline{x}\sigma^{-2}\right)$ |
:::

## 跨学科应用视角 {#sec-prob-applications}

概率论的核心概念在当代科学与工程的众多前沿领域发挥着决定性作用。

### 计算机图形学：路径追踪与三维高斯泼溅

在基于物理的渲染（PBR）中，像素亮度由半球反射积分 $\displaystyle I = \int_{\Omega^+} L_i\left(\omega\right) f_r \cos\theta \dif \omega$（立体角元 $\mathrm{d}\omega = \sin\theta \dif \theta \dif \phi$）决定。对于漫反射积分 $\displaystyle \int_{\Omega^+} \cos\theta \dif \omega = \pi$，若采用均匀半球密度 $p_1\left(\omega\right) = 1/\left(2\pi\right)$，蒙特卡洛估计方差为 $\pi^2 / \left(3 N\right)$；而采用余弦加权半球重要性采样 $p_2\left(\omega\right) = \cos\theta / \pi$（经逆变换采样公式 $\phi = 2\pi v$、$\cos\theta = \sqrt{u}$ 实现），估计量在常入射辐射下达到零方差，大幅加速路径追踪收敛。

在三维场景重建领域的三维高斯泼溅（3D Gaussian Splatting, 3DGS）中，每个空间基元由三维高斯分布刻画，其协方差矩阵通过旋转矩阵 $\mathbf{R} \in \mathrm{SO}\left(3\right)$ 与对角尺度矩阵 $\mathbf{S}$ 分解为 $\boldsymbol{\Sigma} = \mathbf{R} \mathbf{S} \mathbf{S}^{\mathsf{T}} \mathbf{R}^{\mathsf{T}}$，在梯度优化过程中天然保证对称正定性。在透视投影至二维成像平面时，利用仿射变换公式（@ref(prop-prob-affine-cov)）与相机投影映射的一阶雅可比矩阵 $\mathbf{J}$，可将三维椭球协方差高效近似投影为屏幕空间二维协方差 $\boldsymbol{\Sigma}_{\mathrm{2D}} \approx \mathbf{J} \mathbf{W} \boldsymbol{\Sigma} \mathbf{W}^{\mathsf{T}} \mathbf{J}^{\mathsf{T}}$（$\mathbf{W}$ 为世界到相机坐标系的旋转矩阵）。

### 金融数学、统计物理与机器学习

在量化金融与风险管理中，两资产收益率 $R_A, R_B$ 构成的组合 $R_p = w R_A + \left(1 - w\right) R_B$ 满足 $\mathbb{E}\left[R_p\right] = w\mu_A + \left(1 - w\right)\mu_B$ 及 $\operatorname{Var}\left(R_p\right) = w^2\sigma_A^2 + \left(1 - w\right)^2\sigma_B^2 + 2 w\left(1 - w\right)\rho_{AB}\sigma_A\sigma_B$，负相关资产的引入可有效对冲波动率。对于损失随机变量 $L$，置信水平 $\alpha$ 下的风险价值与条件风险价值（Expected Shortfall）定义为

$$
\operatorname{VaR}_\alpha\left(L\right) = Q_L\left(\alpha\right), \qquad \operatorname{ES}_\alpha\left(L\right) = \mathbb{E}\left[L \mid L > Q_L\left(\alpha\right)\right].
$$ {#eq-prob-var-es}

在正态假设 $L \sim \mathcal{N}\left(0, \sigma^2\right)$ 下可解析求得 $\operatorname{ES}_\alpha = \frac{\sigma\phi\left(\Phi^{-1}\left(\alpha\right)\right)}{1 - \alpha}$；但真实金融收益普遍呈现厚尾特征，若错误采用轻尾高斯假设，将严重低估极端黑天鹅亏损。

在统计力学中，热平衡系统处于能量为 $E_i$ 的微观态的概率服从玻尔兹曼分布 $\mathbb{P}\left(E_i\right) = \mathrm{e}^{-\beta E_i} / Z$，其中 $\beta = 1/\left(k_{\mathrm{B}} T\right)$，配分函数 $\displaystyle Z\left(\beta\right) = \sum_i \mathrm{e}^{-\beta E_i}$ 本质上正是能量分布的拉普拉斯变换；系统平均能量与能量涨落方差直接等于配分函数对数的导数：

$$
\mathbb{E}\left[E\right] = -\frac{\partial \ln Z}{\partial \beta}, \qquad \operatorname{Var}\left(E\right) = \frac{\partial^{2} \ln Z}{\partial \beta^{2}}.
$$ {numbered=false}

而在现代生成式机器学习中，变分自编码器（VAE）通过琴生不等式与 KL 散度推导证据下界（ELBO）近似难解后验；扩散模型（Diffusion Models）则构造前向高斯加噪马尔可夫链，并通过学习对数密度梯度（分数函数 $\nabla_{\mathbf{x}} \ln p_t\left(\mathbf{x}\right)$）实现高维复杂数据分布的高质量反向采样[@deisenroth-mml]。

::: remark
本部分建立的公理化概率、分布族、极限定理与测度论框架，直接延伸为 @ref(math-statistics::part-stat, text="《统计学》数理统计") 的系统推断理论与本卷 @ref(part-sp) 的连续时间随机过程及伊藤随机微积分体系。
:::
