---
id: ch-ts-arima
title: "单位根检验与经典 ARIMA 预测模型"
---

# 单位根检验与经典 ARIMA 预测模型

平稳性决定了历史统计规律能否外推至未来。本章首先从特征多项式与单位根出发，建立平稳性判据与 ADF/KPSS 统计检验体系，随后系统推导 $\mathrm{AR}$、$\mathrm{MA}$、$\mathrm{ARMA}$ 模型的统计性质与多步预测公式，并将其推广至含差分、季节性与外生变量的 $\mathrm{ARIMA}$ / $\mathrm{SARIMA}$ / $\mathrm{ARIMAX}$ 框架[@hamilton-ts; @brockwell-davis]。

## 单位根、单整阶数与平稳性检验 {#sec-ts-unit-roots}

考察一阶自回归 $X_t = \phi X_{t-1} + \varepsilon_t$：反复迭代得 $\displaystyle X_t = \phi^t X_0 + \sum_{i = 0}^{t - 1} \phi^i \varepsilon_{t-i}$。当 $\left\lvert \phi \right\rvert < 1$ 时过程存在唯一因果平稳解，方差为 $\sigma_\varepsilon^2 / \left(1 - \phi^2\right)$，冲击以几何速率 $\phi^k$ 衰减；当 $\phi = 1$ 时即为单位根过程（随机游走 @ref(def-ts-wn-rw)），冲击永久累积；当 $\left\lvert \phi \right\rvert > 1$ 时因果递推呈指数爆炸。对一般 $\mathrm{AR}\left(p\right)$ 过程，定义滞后特征多项式 $\Phi\left(z\right) \coloneqq 1 - \phi_1 z - \dots - \phi_p z^p$。

::: theorem {#thm-ts-causality title="线性自回归过程的因果平稳条件"}
$\mathrm{AR}\left(p\right)$ 过程 $\Phi\left(B\right) X_t = c + \varepsilon_t$ 存在唯一因果平稳解（可表为过去白噪声的绝对可和线性组合 $\displaystyle X_t = \mu + \sum_{j = 0}^{\infty} \psi_j \varepsilon_{t-j}$）的充要条件是特征方程 $\Phi\left(z\right) = 0$ 的全部复根均严格位于复平面单位圆之外（即 $\left\lvert z \right\rvert > 1$）。
:::

若非平稳序列经过 $d$ 次差分后首次变为平稳过程（@ref(def-ts-stationarity)），则称其为 $d$ 阶单整序列，记作 $X_t \sim I\left(d\right)$。例如平稳序列为 $I\left(0\right)$，随机游走（@ref(eq-ts-rw)）为 $I\left(1\right)$。在假设检验框架（@ref(sec-stat-hypothesis)）下，实证中通常联合使用两类原假设互补的检验：

::: definition {#def-ts-adf-kpss title="ADF 检验与 KPSS 检验"}
增广迪基–富勒（ADF）检验基于带滞后差分项的辅助回归

$$
\Delta X_t = c + \beta t + \gamma X_{t-1} + \sum_{i = 1}^{p} \delta_i \Delta X_{t-i} + \varepsilon_t, \qquad \gamma = \phi - 1,
$$ {#eq-ts-adf}

  检验原假设 $H_0 \colon \gamma = 0$（存在单位根）对备择假设 $H_1 \colon \gamma < 0$；统计量 $\mathrm{ADF} = \hat{\gamma} / \operatorname{SE}\left(\hat{\gamma}\right)$ 在原假设下服从非标准的 Dickey–Fuller 分布。相反，KPSS 检验以“水平平稳或趋势平稳”为原假设 $H_0$，以存在随机趋势为备择假设，统计量为

$$
\mathrm{KPSS} = \frac{\sum_{t = 1}^{n} S_t^2}{n^2 \hat{\sigma}_{\mathrm{LR}}^2}, \qquad S_t = \sum_{i = 1}^{t} \hat{\varepsilon}_i,
$$ {#eq-ts-kpss}

  其中 $\hat{\sigma}_{\mathrm{LR}}^2$ 为残差长期方差估计（如 Newey–West 核估计）。
:::

结合 @ref(eq-ts-adf) 与 @ref(eq-ts-kpss)：当 ADF 拒绝单位根且 KPSS 不拒绝平稳时，证据一致支持平稳；当 ADF 不拒绝单位根且 KPSS 拒绝平稳时，支持非平稳；若两者同时拒绝，常提示存在结构突变或非线性机制，应结合 Phillips–Perron（PP）、DF–GLS 或允许内生断点的 Zivot–Andrews 检验综合研判。

## AR、MA 与 ARMA 模型理论 {#sec-ts-arma}

::: definition {#def-ts-arma title="$\\mathrm{ARMA}\\left(p, q\\right)$ 模型"}
设 $\varepsilon_t \sim \mathrm{WN}\left(0, \sigma_\varepsilon^2\right)$。若时间序列 $\left\{X_t\right\}$ 满足

$$
X_t = c + \sum_{i = 1}^{p} \phi_i X_{t-i} + \varepsilon_t + \sum_{j = 1}^{q} \theta_j \varepsilon_{t-j},
$$ {#eq-ts-arma}

  即中心化滞后算子形式 $\Phi\left(B\right)\left(X_t - \mu\right) = \Theta\left(B\right)\varepsilon_t$，其中 $\Theta\left(B\right) = 1 + \theta_1 B + \dots + \theta_q B^q$，则称其为 $\mathrm{ARMA}\left(p, q\right)$ 过程。当 $q = 0$ 时退化为 $\mathrm{AR}\left(p\right)$，当 $p = 0$ 时退化为 $\mathrm{MA}\left(q\right)$。
:::

由 @ref(def-ts-arma) 与 @ref(thm-ts-causality) 导出的两类基本特例的性质构成模型识别的基石（参见 @ref(tab-ts-acf-pacf-id)）：

1. 平稳 $\mathrm{AR}\left(1\right)$（$X_t = c + \phi X_{t-1} + \varepsilon_t$，$\left\lvert \phi \right\rvert < 1$）：长期均值 $\mu = c / \left(1 - \phi\right)$，方差 $\gamma\left(0\right) = \sigma_\varepsilon^2 / \left(1 - \phi^2\right)$，自相关 $\rho\left(k\right) = \phi^k$（指数拖尾），而偏自相关在 $k \geq 2$ 处恒为零（$1$ 阶截尾）。由条件期望的最小均方误差最优性（@ref(math-probability::thm-prob-cond-exp-opt)），其最小均方误差 $h$ 步预测与预测误差方差分别为

$$
\begin{aligned}
\hat{X}_{t+h \mid t} &= \mu + \phi^h\left(X_t - \mu\right), \\
\operatorname{Var}\left(e_{t+h \mid t}\right) &= \sigma_\varepsilon^2 \sum_{j = 0}^{h - 1} \phi^{2j} \\
  &= \sigma_\varepsilon^2 \frac{1 - \phi^{2h}}{1 - \phi^2}.
\end{aligned}
$$ {numbered=false}

  随预测步长 $h \to \infty$，点预测回归长期均值 $\mu$，预测方差单调收敛至无条件方差 $\gamma\left(0\right)$。一般 $\mathrm{AR}\left(p\right)$ 的自协方差满足 Yule–Walker 递推方程 $\displaystyle \gamma\left(k\right) = \sum_{i = 1}^{p} \phi_i \gamma\left(k - i\right)$（$k \geq 1$），可用 OLS、Yule–Walker 矩估计或极大似然估计（@ref(def-stat-mle)）估计参数。

2. $\mathrm{MA}\left(1\right)$（$X_t = \mu + \varepsilon_t + \theta \varepsilon_{t-1}$）：对任意有限 $\theta$ 均弱平稳，方差 $\gamma\left(0\right) = \sigma_\varepsilon^2\left(1 + \theta^2\right)$，一阶自相关 $\rho\left(1\right) = \theta / \left(1 + \theta^2\right) \in \left[-1/2, 1/2\right]$，且对一切 $k \geq 2$ 有 $\rho\left(k\right) = 0$（$1$ 阶截尾）。为使创新项 $\varepsilon_t$ 可由当前与历史观测唯一稳定恢复（可逆性），要求 $\Theta\left(z\right) = 0$ 的全部根落在单位圆外（$\mathrm{MA}\left(1\right)$ 即 $\left\lvert \theta \right\rvert < 1$）。

![平稳 AR(1) 与可逆 MA(1) 的模拟样本 ACF 对比（拖尾与截尾特征）](../assets/figures/ts_ar_ma_acf.png) {#fig-ts-ar-ma-acf caption="平稳 AR(1) 与可逆 MA(1) 的模拟样本 ACF 对比（拖尾与截尾特征）"}

如@ref(fig-ts-ar-ma-acf)所示，样本自相关受有限样本方差影响会在理论值附近波动，因此 Box–Jenkins 建模流程除目视 ACF/PACF 外，还须结合 AIC/BIC 信息准则（@ref(sec-ts-evaluation)）与残差 Ljung–Box 检验（@ref(prop-ts-ljung-box)）共同定阶。

## ARIMA、SARIMA 与带外生变量的 ARIMAX {#sec-ts-sarima}

当原序列 $X_t \sim I\left(d\right)$ 非平稳而 $d$ 阶差分 $\Delta^d X_t$ 满足平稳 $\mathrm{ARMA}\left(p, q\right)$（@ref(eq-ts-arma)）时，即得差分自回归移动平均模型 $\mathrm{ARIMA}\left(p, d, q\right)$：

$$
\Phi\left(B\right)\left(1 - B\right)^d X_t = c + \Theta\left(B\right)\varepsilon_t.
$$ {#eq-ts-arima}

在 @ref(eq-ts-arima) 基础上进一步引入周期 $m$ 的季节自回归多项式 $\Phi_P\left(B^m\right)$、季节差分 $\left(1 - B^m\right)^D$ 与季节移动平均多项式 $\Theta_Q\left(B^m\right)$，构成乘积季节模型 $\mathrm{SARIMA}\left(p, d, q\right)\left(P, D, Q\right)_m$：

$$
\Phi_p\left(B\right)\Phi_P\left(B^m\right)\left(1 - B\right)^d \left(1 - B^m\right)^D X_t = c + \Theta_q\left(B\right)\Theta_Q\left(B^m\right)\varepsilon_t.
$$ {#eq-ts-sarima}

若存在外部解释变量向量 $\mathbf{Z}_t$（如利率、成交量或节假日哑变量），则可将 @ref(eq-ts-arima) 与 @ref(eq-ts-sarima) 拓展为带 ARIMA 误差的动态回归（ARIMAX）：$X_t = \beta_0 + \boldsymbol{\beta}^{\mathsf{T}} \mathbf{Z}_t + u_t$ 且 $\Phi\left(B\right)\left(1 - B\right)^d u_t = \Theta\left(B\right)\varepsilon_t$。需要注意，过高的差分阶数会导致过度差分（Over-differencing），人为引入单位根 MA 项并放大方差；且 ARIMAX 在多步样本外预测时须同步提供未来外生变量 $\mathbf{Z}_{t+h}$ 的预测值。
