---
id: ch-sp-continuous-models
title: "布朗运动与连续随机过程模型"
---

# 布朗运动与连续随机过程模型

前一章讨论的随机游走与计数过程分别在离散时间或离散状态上演化。为了刻画微观粒子的连续随机扩散、金融资产价格的连续波动以及高频市场中的跳跃与自激聚集现象，本章系统引入现代随机分析最核心的连续驱动源——标准布朗运动，并以此为基础构建算术与几何布朗运动、Ornstein–Uhlenbeck（OU）过程、Cox–Ingersoll–Ross（CIR）过程、跳跃扩散、Lévy 过程、Hawkes 自激点过程以及高斯过程与分数布朗运动等经典模型[@karatzas-shreve; @cont-tankov]。

## 标准布朗运动与样本路径性质 {#sec-sp-brownian}

### 标准布朗运动的定义与协方差结构

布朗运动（Brownian Motion）又称维纳过程（Wiener Process），常记作 $W_t$ 或 $B_t$，是连续时间高斯过程、连续鞅与扩散过程理论的共同基石。

::: definition {#def-sp-brownian title="标准布朗运动"}
定义在概率空间 $\left(\Omega, \mathcal{F}, \PP\right)$ 上的实值随机过程 $\left\{W_t \mid t \geq 0\right\}$ 称为标准布朗运动（Standard Brownian Motion），若满足以下四条公理：

1. 初始为零：$W_0 = 0$（几乎必然）；
2. 独立增量：对任意 $0 = t_0 < t_1 < \dots < t_n$，增量 $W_{t_1} - W_{t_0}, W_{t_2} - W_{t_1}, \dots, W_{t_n} - W_{t_{n - 1}}$ 相互独立；
3. 正态平稳增量：对任意 $0 \leq s < t$，增量服从均值为 $0$、方差为 $t - s$ 的正态分布，即 $W_t - W_s \sim \mathcal{N}\left(0, t - s\right)$；
4. 路径连续：对几乎每个 $\omega \in \Omega$，样本路径 $t \mapsto W_t\left(\omega\right)$ 在 $\left[0, +\infty\right)$ 上连续。
:::

标准布朗运动的存在性并非平凡：可由相容的高斯有限维分布通过 Kolmogorov 扩张定理构造过程，再借助 Kolmogorov 连续性定理选取几乎必然连续的修改版本，或通过 Haar 小波与 Schauder 函数的 Lévy–Ciesielski 级数显式构造（详细构造参见[@karatzas-shreve]）。下面给出布朗运动最基本的二阶统计特征。

::: proposition {#prop-sp-bm-cov title="布朗运动的协方差函数与高斯性"}
设 $\left\{W_t \mid t \geq 0\right\}$ 为标准布朗运动，则它是一个零均值高斯过程，其自协方差函数为

$$
\operatorname{Cov}\left(W_s, W_t\right) = \min\left(s, t\right), \qquad \forall s, t \geq 0.
$$ {#eq-sp-bm-cov}

  特别地，对任意 $0 < s \leq t$，相关系数为 $\operatorname{Corr}\left(W_s, W_t\right) = \sqrt{s / t}$。
:::

::: proof
对任意有限递增时刻 $0 < t_1 < t_2 < \dots < t_n$，增量向量 $\Delta \mathbf{W} = \left(W_{t_1}, W_{t_2} - W_{t_1}, \dots, W_{t_n} - W_{t_{n - 1}}\right)^{\mathsf{T}}$ 的各分量相互独立且服从零均值正态分布，故 $\Delta \mathbf{W}$ 服从多元正态分布。由于向量 $\left(W_{t_1}, \dots, W_{t_n}\right)^{\mathsf{T}}$ 是 $\Delta \mathbf{W}$ 的线性变换（部分和矩阵作用），其必仍服从多元正态分布，从而 $W$ 为零均值高斯过程。

  不妨设 $0 \leq s \leq t$。将 $W_t$ 写为 $W_t = W_s + \left(W_t - W_s\right)$。由独立增量性知 $W_s = W_s - W_0$ 与 $W_t - W_s$ 相互独立且均值均为 $0$，于是

$$
\begin{aligned}
\operatorname{Cov}\left(W_s, W_t\right) &= \mathbb{E}\left[W_s W_t\right] \\
  &= \mathbb{E}\left[W_s^2\right] + \mathbb{E}\left[W_s\right]\,\mathbb{E}\left[W_t - W_s\right] \\
  &= s + 0 \\
  &= s \\
  &= \min\left(s, t\right).
\end{aligned}
$$ {numbered=false}

  当 $0 < s \leq t$ 时，结合 $\operatorname{Std}\left(W_s\right) = \sqrt{s}$ 与 $\operatorname{Std}\left(W_t\right) = \sqrt{t}$，即得 $\operatorname{Corr}\left(W_s, W_t\right) = s / \sqrt{st} = \sqrt{s / t}$。
:::

### 路径正则性、缩放不变性与离散模拟

布朗运动在分析学上展现出极为奇异的样本路径性质。一方面，其样本路径几乎必然处处连续（甚至对任意 $\alpha \in \left(0, 1/2\right)$ 局部满足 $\alpha$-Hölder 连续）；另一方面，Paley–Wiener–Zygmund 定理表明，布朗运动的样本路径几乎必然在 $\left[0, +\infty\right)$ 上处处不可微，且在任意非退化闭区间上具有无穷全变差（参见[@karatzas-shreve]）。@ref(tab-sp-bm-props) 总结了标准布朗运动的主要结构属性。

::: table {#tab-sp-bm-props caption="标准布朗运动的核心数学性质"}
| **性质** | **结论与说明** |
| --- | --- |
| 样本路径连续性 | 几乎必然处处连续，且局部 $\alpha$-Hölder 连续（$0 < \alpha < 1/2$） |
| 样本路径可微性 | 几乎必然处处不可微，无法在经典意义下定义导数 $\frac{\mathrm{d} W_t}{\mathrm{d} t}$ |
| 变差性质 | 任意非退化区间上全变差几乎必然为 $+\infty$，但二次变差 $\left[W\right]_t = t$ |
| 增量结构 | 同时具备独立增量与平稳增量 |
| 分布与过程类别 | 零均值高斯过程、强马尔可夫过程、相对于自然滤过的连续鞅 |
| 平稳性 | 非平稳过程（方差 $\operatorname{Var}\left(W_t\right) = t$ 随时间线性发散） |
| 布朗缩放不变性 | 对任意常数 $c > 0$，过程 $\tilde{W}_t = c^{-1/2} W_{ct}$ 仍为标准布朗运动 |
:::

正因为布朗运动处处不可微且不具有限变差，经典黎曼–斯蒂尔切斯积分无法直接对其施用，而其非平凡的二次变差 $\left[W\right]_t = t$（将在@ref(ch-sp-martingales)@ref(thm-sp-bm-qv) 严格证明）正是构筑 Itô 随机微积分的根本出发点。在离散时间网格 $0 = t_0 < t_1 < \dots < t_N = T$（步长 $\Delta t_i = t_{i + 1} - t_i$）上，依据独立正态增量公理，标准布朗运动的精确递推生成格式为

$$
W_{t_{i + 1}} = W_{t_i} + \sqrt{\Delta t_i}\,Z_i, \qquad Z_i \iid \mathcal{N}\left(0, 1\right).
$$ {#eq-sp-bm-discrete}

值得高度留意的是，随机增量幅度与步长的平方根 $\sqrt{\Delta t}$ 成正比而非与 $\Delta t$ 成正比。这一平方根尺度律是整个随机微分方程数值方法、金融风险度量和扩散生成模型的底层标度规律。

## 算术布朗运动与几何布朗运动 {#sec-sp-abm-gbm}

以标准布朗运动为噪声源，加入确定性漂移即可构造最基本的线性与乘性扩散过程。

::: definition {#def-sp-abm title="算术布朗运动（ABM）"}
设常数 $\mu \in \RR$ 为漂移率（Drift），$\sigma > 0$ 为扩散系数（Diffusion Coefficient），初始值 $X_0 \in \RR$。过程

$$
X_t = X_0 + \mu t + \sigma W_t
$$ {#eq-sp-abm}

  称为算术布朗运动（Arithmetic Brownian Motion），其随机微分形式记作 $\mathrm{d}X_t = \mu \dif t + \sigma \dif W_t$。
:::

算术布朗运动在任意时刻 $t > 0$ 服从正态分布 $X_t \sim \mathcal{N}\left(X_0 + \mu t, \sigma^2 t\right)$。由于正态分布的支撑集为整条实轴，ABM 始终以正概率取负值，因此通常不适合直接刻画具有有限责任、必须严格为正的股票价格，而是常用于绝对价差或允许取负的物理位移建模。

为了确保资产价格恒为正值且收益率波动与当前价格水平成比例，Samuelson 提出以乘性随机扰动取代加性扰动，从而建立几何布朗运动。

::: definition {#def-sp-gbm title="几何布朗运动（GBM）"}
设常数 $\mu \in \RR$，$\sigma > 0$，初值 $S_0 > 0$。满足乘性随机微分方程

$$
\mathrm{d}S_t = \mu S_t \dif t + \sigma S_t \dif W_t
$$ {#eq-sp-gbm-sde}

  的随机过程 $\left\{S_t \mid t \geq 0\right\}$ 称为几何布朗运动（Geometric Brownian Motion）。应用@ref(ch-sp-ito-calculus)的 Itô 公式（参见@ref(ex-sp-ito-gbm)），可得其唯一显式解析解：

$$
S_t = S_0 \exp\left[\left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma W_t\right].
$$ {#eq-sp-gbm-sol}
:::

@ref(eq-sp-gbm-sol)中漂移项出现 $-\tfrac{1}{2}\sigma^2 t$ 修正，它源于布朗运动的非零二次变差，在金融数学中具有极其重要的统计后果。

::: proposition {#prop-sp-gbm-moments title="GBM 的矩、中位数与波动率拖累效应"}
设 $S_t$ 由 @ref(eq-sp-gbm-sol)给出（$S_0 > 0$）。则对任意 $t > 0$：

1. 对数收益率服从正态分布 $\ln\left(S_t / S_0\right) \sim \mathcal{N}\left(\left(\mu - \tfrac{1}{2}\sigma^2\right) t,\, \sigma^2 t\right)$，从而 $S_t$ 服从对数正态分布；

2. $S_t$ 的期望、中位数与方差分别为

$$
\mathbb{E}\left[S_t\right]  = S_0 \mathrm{e}^{\mu t}, \qquad \operatorname{Median}\left(S_t\right) = S_0 \mathrm{e}^{\left(\mu - \frac{1}{2}\sigma^2\right) t},
$$ {#eq-sp-gbm-mean-med}

$$
\operatorname{Var}\left(S_t\right)  = S_0^2 \mathrm{e}^{2\mu t}\left(\mathrm{e}^{\sigma^2 t} - 1\right);
$$ {#eq-sp-gbm-var}

3. 沿几乎每条样本路径，长期年化对数增长率满足

$$
\lim_{t \to +\infty} \frac{1}{t}\ln\frac{S_t}{S_0} = \mu - \frac{1}{2}\sigma^2 \quad \text{a.s.}
$$ {#eq-sp-gbm-drag}
:::

::: proof
由 $W_t \sim \mathcal{N}\left(0, t\right)$ 知正态随机变量的矩母函数满足 $\mathbb{E}\left[\mathrm{e}^{c W_t}\right] = \mathrm{e}^{c^2 t / 2}$（对任意 $c \in \RR$）。分别取 $c = \sigma$ 与 $c = 2\sigma$，计算一阶与二阶矩：

$$
\begin{aligned}
\mathbb{E}\left[S_t\right] &= S_0 \mathrm{e}^{\left(\mu - \frac{1}{2}\sigma^2\right) t}\,\mathbb{E}\left[\mathrm{e}^{\sigma W_t}\right] \\
  &= S_0 \mathrm{e}^{\left(\mu - \frac{1}{2}\sigma^2\right) t} \mathrm{e}^{\frac{1}{2}\sigma^2 t} \\
  &= S_0 \mathrm{e}^{\mu t}, \\
\mathbb{E}\left[S_t^2\right] &= S_0^2 \mathrm{e}^{\left(2\mu - \sigma^2\right) t}\,\mathbb{E}\left[\mathrm{e}^{2\sigma W_t}\right] \\
  &= S_0^2 \mathrm{e}^{\left(2\mu - \sigma^2\right) t} \mathrm{e}^{2\sigma^2 t} \\
  &= S_0^2 \mathrm{e}^{\left(2\mu + \sigma^2\right) t}.
\end{aligned}
$$ {numbered=false}

  由此立得 $\operatorname{Var}\left(S_t\right) = \mathbb{E}\left[S_t^2\right] - \left(\mathbb{E}\left[S_t\right]\right)^2 = S_0^2 \mathrm{e}^{2\mu t}\left(\mathrm{e}^{\sigma^2 t} - 1\right)$。因指数函数严格递增且 $W_t$ 关于 $0$ 对称，中位数即对应 $W_t = 0$ 的取值 $S_0 \mathrm{e}^{\left(\mu - \frac{1}{2}\sigma^2\right) t}$。

  最后，由于 $\displaystyle W_n = \sum_{k = 1}^n \left(W_k - W_{k - 1}\right)$ 是独立同分布标准正态变量之和，结合强大数律与区间最大振荡控制可得布朗运动强大数律 $\displaystyle \lim_{t \to \infty} W_t / t = 0$（几乎必然）。代入 $\tfrac{1}{t}\ln\left(S_t / S_0\right) = \mu - \tfrac{1}{2}\sigma^2 + \sigma \left(W_t / t\right)$ 即证 @ref(eq-sp-gbm-drag)。
:::

@ref(prop-sp-gbm-moments) 揭示了著名的波动率拖累（Volatility Drag）效应：即便期望价格 $\mathbb{E}\left[S_t\right] = S_0 \mathrm{e}^{\mu t}$ 指数增长，只要 $\mu < \tfrac{1}{2}\sigma^2$，典型样本路径仍几乎必然以指数速度衰减趋于零，期望的增长完全由极少数概率极小但取值极大的右尾路径所拉高（参见@ref(fig-sp-gbm-ou)左图）。GBM 是 Black–Scholes 期权定价理论的基石，但其常波动率与连续路径假设使其无法刻画真实金融市场中的波动率聚集、杠杆效应与极端跳跃厚尾。

## 均值回归过程、OU 过程与 CIR 过程 {#sec-sp-ou-cir}

与长期发散的布朗运动和 GBM 不同，许多物理与经济变量（如热平衡下的粒子速度、短期利率、大宗商品价格及配对交易价差）在偏离某一长期均衡水平 $\theta$ 后，会受到回复力牵引而向 $\theta$ 回归。一般的均值回归扩散方程具有形式

$$
\mathrm{d}X_t = \kappa\left(\theta - X_t\right)\dif t + \sigma\left(X_t, t\right)\dif W_t, \qquad \kappa > 0,
$$ {numbered=false}

其中 $\kappa$ 刻画均值回归速度。当 $X_t > \theta$ 时漂移项为负，推动状态向下回复；当 $X_t < \theta$ 时漂移项为正，推动状态向上回复。

::: definition {#def-sp-ou title="Ornstein–Uhlenbeck（OU）过程"}
设常数 $\kappa > 0$，$\theta \in \RR$，$\sigma > 0$。满足线性加性噪声随机微分方程

$$
\mathrm{d}X_t = \kappa\left(\theta - X_t\right)\dif t + \sigma \dif W_t
$$ {#eq-sp-ou-sde}

  的随机过程称为 Ornstein–Uhlenbeck（OU）过程。由积分因子法（详见@ref(ch-sp-sde-pde)@ref(prop-sp-ou-sol)）可得其显式解：

$$
X_t = \theta + \left(X_0 - \theta\right) \mathrm{e}^{-\kappa t} + \sigma \int_0^t \mathrm{e}^{-\kappa\left(t - s\right)} \dif W_s.
$$ {#eq-sp-ou-sol}
:::

OU 过程是唯一同时具备高斯性、马尔可夫性与平稳不变分布的非退化连续扩散过程。

::: proposition {#prop-sp-ou-props title="OU 过程的分布、平稳性与半衰期"}
给定确定初值 $X_0 \in \RR$，OU 过程 @ref(eq-sp-ou-sol)在时刻 $t \geq 0$ 服从正态分布，其均值、方差与任意两时刻 $0 \leq s \leq t$ 的自协方差分别为

$$
\mathbb{E}\left[X_t\right]  = \theta + \left(X_0 - \theta\right) \mathrm{e}^{-\kappa t},
$$ {#eq-sp-ou-mean}

$$
\operatorname{Var}\left(X_t\right)  = \frac{\sigma^2}{2\kappa}\left(1 - \mathrm{e}^{-2\kappa t}\right),
$$ {#eq-sp-ou-var}

$$
\operatorname{Cov}\left(X_s, X_t\right)  = \frac{\sigma^2}{2\kappa} \mathrm{e}^{-\kappa\left(t - s\right)}\left(1 - \mathrm{e}^{-2\kappa s}\right).
$$ {#eq-sp-ou-cov}

  当 $t \to +\infty$ 时，$X_t$ 依分布收敛至平稳高斯分布 $\mathcal{N}\left(\theta, \sigma^2 / \left(2\kappa\right)\right)$。若初值 $X_0 \sim \mathcal{N}\left(\theta, \sigma^2 / \left(2\kappa\right)\right)$ 且独立于 $\left\{W_t \mid t \geq 0\right\}$，则 OU 过程为严格平稳过程，其自协方差函数为 $\gamma\left(h\right) = \frac{\sigma^2}{2\kappa} \mathrm{e}^{-\kappa \left\lvert h \right\rvert}$。此外，期望偏离量衰减至一半所需的半衰期（Half-life）为 $t_{1/2} = \left(\ln 2\right) / \kappa$。
:::

::: proof
在 @ref(eq-sp-ou-sol)中，随机积分 $\displaystyle I_t = \sigma \int_0^t \mathrm{e}^{-\kappa\left(t - s\right)} \dif W_s$ 的被积函数为确定性平方可积函数，故 $I_t$ 服从零均值正态分布（详见@ref(ch-sp-ito-calculus)）。立即得到 $\mathbb{E}\left[X_t\right] = \theta + \left(X_0 - \theta\right)\mathrm{e}^{-\kappa t}$。由 Itô 等距（@ref(thm-sp-ito-integral)）计算方差：

$$
\begin{aligned}
\operatorname{Var}\left(X_t\right) &= \mathbb{E}\left[I_t^2\right] \\
  &= \sigma^2 \int_0^t \mathrm{e}^{-2\kappa\left(t - s\right)} \dif s \\
  &= \frac{\sigma^2}{2\kappa}\left(1 - \mathrm{e}^{-2\kappa t}\right).
\end{aligned}
$$ {numbered=false}

  对 $0 \leq s \leq t$，利用解的流性质 $\displaystyle X_t - \theta = \left(X_s - \theta\right) \mathrm{e}^{-\kappa\left(t - s\right)} + \sigma \int_s^t \mathrm{e}^{-\kappa\left(t - u\right)} \dif W_u$，注意到右端第二项仅依赖区间 $\left[s, t\right]$ 上的布朗增量，与 $X_s$ 相互独立且零均值，从而

$$
\begin{aligned}
\operatorname{Cov}\left(X_s, X_t\right) &= \mathrm{e}^{-\kappa\left(t - s\right)} \operatorname{Var}\left(X_s\right) \\
  &= \frac{\sigma^2}{2\kappa} \mathrm{e}^{-\kappa\left(t - s\right)}\left(1 - \mathrm{e}^{-2\kappa s}\right).
\end{aligned}
$$ {numbered=false}

  令 $t \to +\infty$，$\mathbb{E}\left[X_t\right] \to \theta$ 且 $\operatorname{Var}\left(X_t\right) \to \sigma^2 / \left(2\kappa\right)$，得平稳极限分布。若 $X_0 \sim \mathcal{N}\left(\theta, \sigma^2 / \left(2\kappa\right)\right)$ 独立于 $W$，则 $\operatorname{Var}\left(X_t\right) = \mathrm{e}^{-2\kappa t}\frac{\sigma^2}{2\kappa} + \frac{\sigma^2}{2\kappa}\left(1 - \mathrm{e}^{-2\kappa t}\right) = \frac{\sigma^2}{2\kappa}$ 恒为常数，故 $\operatorname{Cov}\left(X_s, X_t\right) = \frac{\sigma^2}{2\kappa} \mathrm{e}^{-\kappa\left\lvert t - s \right\rvert}$。最后由 $\mathrm{e}^{-\kappa t_{1/2}} = 1/2$ 解得半衰期 $t_{1/2} = \left(\ln 2\right) / \kappa$。
:::

在固定步长 $\Delta t > 0$ 下离散采样 OU 过程，由上述流性质可得精确的离散一阶自回归关系：

$$
X_{t + \Delta t} = \theta\left(1 - \mathrm{e}^{-\kappa \Delta t}\right) + \mathrm{e}^{-\kappa \Delta t} X_t + \sigma \sqrt{\frac{1 - \mathrm{e}^{-2\kappa \Delta t}}{2\kappa}}\, Z, \qquad Z \sim \mathcal{N}\left(0, 1\right).
$$ {numbered=false}

@ref(fig-sp-gbm-ou)对比展示了 GBM 的波动率拖累特征与 OU 过程围绕长期均值 $\theta$ 的均值回归轨迹。

![几何布朗运动的波动率拖累效应（左）与 Ornstein–Uhlenbeck 过程的均值回归路径及稳态区间（右）](../assets/figures/sp_gbm_ou_paths.png) {#fig-sp-gbm-ou caption="几何布朗运动的波动率拖累效应（左）与 Ornstein–Uhlenbeck 过程的均值回归路径及稳态区间（右）"}

OU 过程在物理上对应过阻尼简谐势中的布朗粒子，在金融中对应 Vasicek 利率模型与配对交易价差模型。然而其高斯边缘分布允许过程穿越零点取负值，在名义利率或资产瞬时方差建模中存在天然缺陷。为此，Cox、Ingersoll 与 Ross 引入平方根扩散系数构造了非负均值回归过程。

::: definition {#def-sp-cir title="Cox–Ingersoll–Ross（CIR）过程"}
设常数 $\kappa, \theta, \sigma > 0$ 且初值 $X_0 \geq 0$。满足平方根随机微分方程

$$
\mathrm{d}X_t = \kappa\left(\theta - X_t\right)\dif t + \sigma \sqrt{X_t}\dif W_t
$$ {#eq-sp-cir-sde}

  的非负过程称为 Cox–Ingersoll–Ross（CIR）过程。当 $X_0 > 0$ 且参数满足 Feller 条件

$$
2\kappa\theta \geq \sigma^2
$$ {#eq-sp-feller}

  时，过程几乎必然严格保持为正，永不触及零边界；其平稳分布为伽马分布 $\operatorname{Gamma}\left(2\kappa\theta / \sigma^2,\, 2\kappa / \sigma^2\right)$，平稳均值与方差分别为 $\theta$ 与 $\theta \sigma^2 / \left(2\kappa\right)$。
:::

需要指出，扩散系数 $\sigma\sqrt{x}$ 在 $x = 0$ 处导数发散，不满足经典全局 Lipschitz 条件，但由 Yamada–Watanabe 路径唯一性定理（参见[@karatzas-shreve]）仍可保证 @ref(eq-sp-cir-sde)存在唯一非负强解。CIR 过程除用于短期利率建模外，更是@ref(ch-sp-finance) Heston 随机波动率模型中刻画瞬时方差的核心方程。

## 跳跃扩散、Levy 过程与 Hawkes 自激点过程 {#sec-sp-jumps-levy-hawkes}

连续扩散过程无法刻画突发宏观事件、闪崩或订单簿密集冲击所引发的不连续跳跃。将连续扩散与点过程结合，便进入含跳跃随机过程的世界[@cont-tankov]。

### 跳跃扩散与 Merton 模型

在标准扩散方程中叠加复合泊松跳跃驱动，得到一般跳跃扩散过程（Jump Diffusion）：

$$
\mathrm{d}X_t = \mu\left(X_{t-}, t\right)\dif t + \sigma\left(X_{t-}, t\right)\dif W_t + J_t \dif N_t,
$$ {numbered=false}

其中 $\displaystyle X_{t-} = \lim_{s \uparrow t} X_s$ 表示左极限，$N_t$ 为计数过程，$J_t$ 为跳跃幅度。

::: example {#ex-sp-merton-jd title="Merton 跳跃扩散模型"}
Merton 将对数正态跳跃引入几何布朗运动，提出资产价格动力学

$$
\frac{\mathrm{d}S_t}{S_{t-}} = \left(\mu - \lambda k\right)\dif t + \sigma \dif W_t + \left(Y - 1\right)\dif N_t,
$$ {#eq-sp-merton-jd}

  其中 $N_t$ 为强度 $\lambda > 0$ 的齐次泊松过程，$Y_i > 0$ 为独立同分布且独立于 $\left(W, N\right)$ 的跳跃倍率（通常设 $\ln Y_i \sim \mathcal{N}\left(\mu_J, \sigma_J^2\right)$），常数 $k = \mathbb{E}\left[Y_1 - 1\right] = \mathrm{e}^{\mu_J + \frac{1}{2}\sigma_J^2} - 1$。漂移项中扣除 $-\lambda k$ 恰好抵消泊松跳跃的平均期望贡献，从而使资产总期望收益率保持为 $\mathbb{E}\left[S_t\right] = S_0 \mathrm{e}^{\mu t}$。
:::

### Levy 过程与 Levy–Khintchine 公式

布朗运动、齐次泊松过程与复合泊松过程均共同满足独立平稳增量结构，它们皆属于统一而优美的 Lévy 过程族。

::: definition {#def-sp-levy title="Lévy 过程"}
实值随机过程 $\left\{X_t \mid t \geq 0\right\}$ 称为 Lévy 过程（Lévy Process），若满足：

1. $X_0 = 0$（几乎必然）；
2. 具有独立增量与平稳增量；
3. 随机连续（Stochastically Continuous）：对任意 $\varepsilon > 0$ 与 $t \geq 0$，均有 $\displaystyle \lim_{s \to t} \mathbb{P}\left(\left\lvert X_t - X_s \right\rvert > \varepsilon\right) = 0$。

  按照标准约定，总选取具有 càdlàg（右连续且处处存在左极限）样本路径的版本。
:::

由于独立平稳增量蕴含着对任意正整数 $n$ 可将 $X_t$ 拆分为 $n$ 个独立同分布的增量之和，Lévy 过程在任意时刻的边缘分布必然是无穷可分分布（Infinitely Divisible Distribution）。这一结构完全由其对数特征函数（特征指数）刻画。

::: theorem {#thm-sp-levy-khintchine title="Lévy–Khintchine 公式"}
设 $\left\{X_t \mid t \geq 0\right\}$ 为实值 Lévy 过程，则对任意 $t \geq 0$ 与 $u \in \RR$，其特征函数具有指数形式 $\mathbb{E}\left[\mathrm{e}^{\mathrm{i} u X_t}\right] = \mathrm{e}^{t \psi\left(u\right)}$，其中特征指数为

$$
\psi\left(u\right) = \mathrm{i} b u - \frac{1}{2}\sigma^2 u^2 + \int_{\RR \setminus \left\{0\right\}} \left(\mathrm{e}^{\mathrm{i} u x} - 1 - \mathrm{i} u x \mathbf{1}_{\left\{\left\lvert x \right\rvert \leq 1\right\}}\right) \nu\left(\mathrm{d}x\right).
$$ {#eq-sp-levy-khintchine}

  这里 $b \in \RR$，$\sigma \geq 0$，而 $\nu$ 是 $\RR \setminus \left\{0\right\}$ 上满足可积条件 $\displaystyle \int_{\RR \setminus \left\{0\right\}} \min\left(1, x^2\right)\,\nu\left(\mathrm{d}x\right) < +\infty$ 的 Borel 测度，称为 Lévy 测度。三元组 $\left(b, \sigma^2, \nu\right)$ 唯一确定过程的概率分布，称为 Lévy 三元组（Lévy Triplet）[@cont-tankov]。
:::

从路径分解的视角看，Lévy–Itô 分解定理表明任意 Lévy 过程均可唯一表示为四个相互独立分量的叠加：确定性线性漂移 $bt$、连续高斯布朗运动 $\sigma W_t$、仅含大跳跃（$\left\lvert x \right\rvert > 1$）的复合泊松过程，以及经均值补偿后 $L^2$ 收敛的小跳跃（$0 < \left\lvert x \right\rvert \leq 1$）纯跳跃鞅。当 $\nu\left(\RR \setminus \left\{0\right\}\right) < +\infty$ 时，过程在有限时间内仅有有限次跳跃，称为有限活跃跳跃过程（如复合泊松过程）；当 $\nu\left(\RR \setminus \left\{0\right\}\right) = +\infty$ 时，过程在任意非空时间区间内几乎必然发生无穷多次微小跳跃，称为无限活跃过程（如 Variance Gamma、Normal Inverse Gaussian 与 CGMY 等现代金融模型[@cont-tankov]）。

### Hawkes 自激点过程

泊松过程与一般 Lévy 过程均要求增量独立，因此无法刻画事件在时间上“扎堆爆发”的自激聚集效应。Hawkes 过程通过令瞬时到达强度依赖于历史事件时刻，精准建模了这种传染与记忆机制。

::: definition {#def-sp-hawkes title="Hawkes 自激点过程"}
设计数过程 $N_t$ 的事件发生时刻序列为 $0 < t_1 < t_2 < \dots$。若其关于自然滤过的条件强度函数（Conditional Intensity）满足

$$
\lambda\left(t\right) = \mu + \sum_{t_i < t} \phi\left(t - t_i\right),
$$ {#eq-sp-hawkes}

  其中 $\mu > 0$ 为外生基础强度，非负可积函数 $\phi \colon \left(0, +\infty\right) \to \left[0, +\infty\right)$ 为激发核（Excitation Kernel），则称 $N_t$ 为线性 Hawkes 过程（Self-exciting Point Process）。最常用的指数衰减核为 $\phi\left(t\right) = \alpha \mathrm{e}^{-\beta t}$（$\alpha \geq 0, \beta > 0$），对应

$$
\lambda\left(t\right) = \mu + \sum_{t_i < t} \alpha \mathrm{e}^{-\beta\left(t - t_i\right)}.
$$ {numbered=false}
:::

定义分支比（Branching Ratio）为激发核的总积分 $\displaystyle n = \int_0^{+\infty} \phi\left(t\right)\dif t$（指数核下 $n = \alpha / \beta$），它度量单次事件在未来平均直接诱发的子代事件数。把 Hawkes 过程视为按基础强度 $\mu$ 移民、每个个体产生平均 $n$ 个后代的簇生分支过程，可见当且仅当 $n < 1$ 时过程存在有限平均强度的平稳版本。在平稳状态下对 @ref(eq-sp-hawkes)两端取期望，利用 $\mathbb{E}\left[\mathrm{d}N_s\right] = \bar{\lambda}\dif s$（其中 $\bar{\lambda} = \mathbb{E}\left[\lambda\left(t\right)\right]$ 为常数），立即解得长期平均事件强度：

$$
\bar{\lambda} = \mu + \int_{-\infty}^t \phi\left(t - s\right)\,\bar{\lambda}\dif s = \mu + n \bar{\lambda} \implies \bar{\lambda} = \frac{\mu}{1 - n}.
$$ {#eq-sp-hawkes-mean}

对于指数核，即 $\bar{\lambda} = \mu / \left(1 - \alpha / \beta\right)$；若 $n \geq 1$，自激反馈将导致事件速率呈指数或临界爆发，平稳性失效。@ref(fig-sp-poisson-hawkes)直观比较了齐次泊松过程与指数核 Hawkes 过程的样本路径及条件强度演化，清晰呈现了后者的事件聚集特征。Hawkes 过程现已广泛用于高频限价订单簿成交建模、金融市场冲击、地震余震序列与信息网络级联传播。

![齐次泊松计数过程样本路径（左）与指数核 Hawkes 自激过程条件强度及事件聚集演化（右）](../assets/figures/sp_poisson_hawkes.png) {#fig-sp-poisson-hawkes caption="齐次泊松计数过程样本路径（左）与指数核 Hawkes 自激过程条件强度及事件聚集演化（右）"}

## 高斯过程、分数布朗运动与布朗桥 {#sec-sp-other-processes}

除上述扩散与跳跃过程外，现代统计机器学习与随机分析中还频繁涉及三类重要的连续高斯族模型。

首先是高斯过程（Gaussian Process），记作 $X\left(t\right) \sim \mathcal{GP}\left(m\left(t\right), k\left(s, t\right)\right)$。若过程在任意有限时刻集上的联合分布均为多元正态分布，则其全部有限维分布由均值函数 $m\left(t\right) = \mathbb{E}\left[X\left(t\right)\right]$ 与对称半正定协方差核 $k\left(s, t\right) = \operatorname{Cov}\left(X\left(s\right), X\left(t\right)\right)$ 唯一确定。布朗运动与 OU 过程均为特例，但一般高斯过程（如采用径向基核 $k\left(s, t\right) = \sigma^2 \exp\bigl(-\left(s - t\right)^2 / \left(2\ell^2\right)\bigr)$ 的光滑随机函数）不具备马尔可夫性，它是非参数贝叶斯回归与贝叶斯优化的核心先验模型。

其次是分数布朗运动（Fractional Brownian Motion, fBM），它是引入赫斯特指数（Hurst Exponent）$H \in \left(0, 1\right)$ 后对布朗运动自相似结构的推广：$\left\{B_t^H \mid t \geq 0\right\}$ 为零均值连续高斯过程，满足 $B_0^H = 0$ 及协方差函数

$$
\mathbb{E}\left[B_s^H B_t^H\right] = \frac{1}{2}\left(s^{2H} + t^{2H} - \left\lvert t - s \right\rvert^{2H}\right).
$$ {#eq-sp-fbm-cov}

考察相邻单位增量 $\Delta_1 = B_1^H - B_0^H$ 与 $\Delta_2 = B_2^H - B_1^H$，由 @ref(eq-sp-fbm-cov)直接算出 $\operatorname{Cov}\left(\Delta_1, \Delta_2\right) = 2^{2H - 1} - 1$。可见：当 $H = 1/2$ 时增量不相关，退化为标准布朗运动；当 $H \in \left(1/2, 1\right)$ 时相邻增量正相关，呈现长程记忆与趋势持续性；当 $H \in \left(0, 1/2\right)$ 时相邻增量负相关，呈现反持续性与粗糙路径振荡（现代粗糙波动率模型即采用 $H \approx 0.1$）。需要注意，只要 $H \neq 1/2$，分数布朗运动既非马尔可夫过程亦非半鞅，无法直接套用标准 Itô 随机积分，而需借助 Malliavin 微积分或粗糙路径理论。

第三类是两端受约束的布朗桥（Brownian Bridge），它在非参数统计（如 Kolmogorov–Smirnov 检验）与蒙特卡洛路径构造中尤为重要。

::: proposition {#prop-sp-brownian-bridge title="布朗桥的协方差结构与独立性"}
设 $W_t$ 为 $\left[0, T\right]$ 上的标准布朗运动，定义布朗桥 $B_t = W_t - \frac{t}{T} W_T$（$0 \leq t \leq T$）。则 $B_0 = B_T = 0$，$B_t$ 为零均值连续高斯过程，对任意 $0 \leq s, t \leq T$ 有

$$
\operatorname{Cov}\left(B_s, B_t\right) = \min\left(s, t\right) - \frac{s t}{T},
$$ {#eq-sp-bb-cov}

  且整个过程 $\left\{B_t \mid 0 \leq t \leq T\right\}$ 与终点随机变量 $W_T$ 相互独立。
:::

::: proof
显然 $B_0 = W_0 = 0$，$B_T = W_T - W_T = 0$，且 $\mathbb{E}\left[B_t\right] = 0$。利用 $\mathbb{E}\left[W_s W_t\right] = \min\left(s, t\right)$ 展开协方差：

$$
\begin{aligned}
\mathbb{E}\left[B_s B_t\right] &= \mathbb{E}\left[W_s W_t\right] - \frac{t}{T}\mathbb{E}\left[W_s W_T\right] - \frac{s}{T}\mathbb{E}\left[W_T W_t\right] + \frac{s t}{T^2}\mathbb{E}\left[W_T^2\right] \\
  &= \min\left(s, t\right) - \frac{s t}{T} - \frac{s t}{T} + \frac{s t}{T} \\
  &= \min\left(s, t\right) - \frac{s t}{T}.
\end{aligned}
$$ {numbered=false}

  进一步，对任意 $t \in \left[0, T\right]$ 计算 $B_t$ 与 $W_T$ 的协方差：

$$
\operatorname{Cov}\left(B_t, W_T\right) = \mathbb{E}\left[W_t W_T\right] - \frac{t}{T}\mathbb{E}\left[W_T^2\right] = t - \frac{t}{T}\cdot T = 0.
$$ {numbered=false}

  由于对任意有限时刻集 $t_1, \dots, t_n \in \left[0, T\right]$，向量 $\left(B_{t_1}, \dots, B_{t_n}, W_T\right)$ 均为标准布朗运动的线性变换而服从联合高斯分布，不相关性即等价于相互独立，从而过程 $B$ 与终点 $W_T$ 相互独立。
:::

此外，随机过程家族中还包括多维布朗运动的径向贝塞尔过程（Bessel Process）、具有随机强度的考克斯过程（Cox Process）、生灭过程（Birth–Death Process）、分支过程（Branching Process）、电报过程（Telegraph Process）以及用于随机时间变换的非降 Lévy 从属过程（Subordinator）。最后，将前两章所介绍的主要离散与连续随机过程模型的路径性质与核心特征系统汇总于@ref(tab-sp-models-comparison)。

::: table {#tab-sp-models-comparison caption="主要随机过程模型的路径性质与核心结构特征对比"}
| **模型名称** | **路径连续性** | **状态空间** | **核心概率特征** |
| --- | --- | --- | --- |
| 随机游走（Random Walk） | 离散时间 | 离散或连续 | 独立同分布步长累计，缩放极限为布朗运动 |
| 马尔可夫链（Markov Chain） | 视时间集而定 | 离散 | 当前状态完全决定未来分布（无后效性） |
| 泊松过程（Poisson） | 否（阶梯跳跃） | $\NN$ | 独立平稳计数增量，等待时间服从指数分布 |
| 更新过程（Renewal） | 否（阶梯跳跃） | $\NN$ | 一般独立同分布正等待时间 |
| 标准布朗运动（BM） | 是（几乎必然） | $\RR$ | 零均值正态独立平稳增量，处处不可微 |
| 算术布朗运动（ABM） | 是 | $\RR$ | 常漂移与加性高斯噪声，允许取负值 |
| 几何布朗运动（GBM） | 是 | $\left(0, +\infty\right)$ | 乘性噪声，对数正态分布，存在波动率拖累 |
| OU 过程 | 是 | $\RR$ | 线性高斯均值回归，存在高斯平稳分布 |
| CIR 过程 | 是 | $\left[0, +\infty\right)$ | 平方根扩散非负均值回归，Feller 条件保正 |
| 跳跃扩散（Jump Diffusion） | 否 | $\RR$ 或 $\RR^+$ | 连续扩散叠加泊松离散跳跃 |
| Lévy 过程 | 视三元组而定 | $\RR$ 或 $\RR^d$ | 平稳独立增量与随机连续，统一扩散与跳跃 |
| Hawkes 计数过程 | 否 | $\NN$ | 历史事件激发未来强度，刻画事件聚集 |
| 分数布朗运动（fBM） | 是 | $\RR$ | 由 Hurst 指数控制增量正/负长程相关，非半鞅 |
:::
