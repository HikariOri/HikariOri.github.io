---
id: ch-ts-foundations
title: "时间序列基础、相关性分析与平滑差分"
---

# 时间序列基础、相关性分析与平滑差分

时间序列分析（Time Series Analysis）研究按时间顺序排列的随机观测数据，揭示其动态依赖结构、周期规律、波动特征与未来条件分布[@hamilton-ts; @brockwell-davis]。与经典独立同分布统计样本（@ref(math-probability::def-prob-iid)）的根本差异在于，时间序列的观测顺序携带了因果与演化信息，不可随意打乱。从概率视角看，无论是趋势外推、波动率建模、隐状态滤波还是量化金融中的技术指标，核心数学目标均指向给定截至当前的信息流滤过 $\mathcal{F}_t$（@ref(math-probability::def-sp-filtration)）时未来观测的条件分布 $p\left(X_{t+h} \mid \mathcal{F}_t\right)$。

## 时间序列分解、趋势、季节性与平稳性 {#sec-ts-stationarity}

::: definition {#def-ts-decomposition title="时间序列与结构分解"}
设 $T$ 为时间索引集，随机变量族 $\left\{X_t\right\}_{t \in T}$ 称为时间序列（离散情形记作 $X_1, X_2, \dots, X_n$）。经典分解将其拆分为长期趋势 $T_t$、固定周期季节项 $S_t$（满足 $S_{t+m} = S_t$）、非固定周期循环项 $C_t$ 与随机残差 $R_t$：

$$
X_t = T_t + S_t + C_t + R_t \quad \text{（加法模型）}, \qquad
    X_t = T_t S_t C_t R_t \quad \text{（乘法模型）}.
$$ {#eq-ts-decomp}
:::

当季节性振幅随序列水平成比例扩大时应采用 @ref(eq-ts-decomp) 中的乘法模型，对其取自然对数即可转化为加法结构。实际建模中常借助经典移动平均分解、STL（基于局部回归 LOESS 的季节–趋势分解）与多重季节性分解 MSTL 提取各成分。趋势分析按形式可分为线性趋势 $X_t = \beta_0 + \beta_1 t + \varepsilon_t$、指数趋势 $X_t = A \mathrm{e}^{b t}$ 与多项式趋势；按生成机理则必须严格区分确定性趋势（时间的确定函数，可通过回归去趋势）与随机趋势（随机冲击持久累积，如随机游走，须经差分消除）。固定周期 $m$ 的季节成分亦可由傅里叶级数（@ref(math-analysis::def-calc-fourier-series)）刻画：

$$
S_t = \sum_{k = 1}^{K} \left[a_k \cos\left(\frac{2\pi k t}{m}\right) + b_k \sin\left(\frac{2\pi k t}{m}\right)\right].
$$ {numbered=false}

::: definition {#def-ts-stationarity title="严格平稳与弱平稳"}
若对任意时刻 $t_1, \dots, t_n$ 与任意平移 $h$，有限维联合分布满足 $\left(X_{t_1}, \dots, X_{t_n}\right) \stackrel{\mathrm{d}}{=} \left(X_{t_1+h}, \dots, X_{t_n+h}\right)$，则称 $\left\{X_t\right\}$ 为严格平稳过程。若过程二阶矩有限且满足

$$
\mathbb{E}\left[X_t\right] = \mu, \qquad \operatorname{Var}\left(X_t\right) = \sigma^2 < \infty, \qquad \operatorname{Cov}\left(X_t, X_{t+k}\right) = \gamma\left(k\right),
$$ {#eq-ts-weak-stat}

  即均值与方差恒定、自协方差仅依赖于时间间隔 $k$，则称其为弱平稳（协方差平稳）过程。
:::

严格平稳与弱平稳（@ref(def-ts-stationarity)，亦参见随机过程篇 @ref(math-probability::def-sp-stationarity)）在一般情形下互不蕴含：严格平稳若缺乏有限二阶矩（例如独立同分布柯西序列）则未必弱平稳；反之弱平稳（@ref(eq-ts-weak-stat)）仅约束前两阶矩，一般不推导出严格平稳，但对高斯过程二者完全等价。

::: definition {#def-ts-wn-rw title="白噪声与随机游走"}
满足 $\mathbb{E}\left[\varepsilon_t\right] = 0$、$\operatorname{Var}\left(\varepsilon_t\right) = \sigma^2$ 且对一切 $t \neq s$ 有 $\operatorname{Cov}\left(\varepsilon_t, \varepsilon_s\right) = 0$ 的序列称为白噪声，记作 $\varepsilon_t \sim \mathrm{WN}\left(0, \sigma^2\right)$；若进一步 $\varepsilon_t \iid \mathcal{N}\left(0, \sigma^2\right)$，则称为高斯白噪声。由白噪声逐期累加生成的非平稳过程

$$
X_t = X_{t-1} + \mu + \varepsilon_t = X_0 + t\mu + \sum_{i = 1}^{t} \varepsilon_i
$$ {#eq-ts-rw}

  称为带漂移 $\mu$ 的随机游走（$\mu = 0$ 时为纯随机游走）。
:::

当 $X_0$ 固定且 $\varepsilon_t$ 独立同分布时，随机游走 @ref(eq-ts-rw)（其离散对称特例见 @ref(math-probability::def-sp-random-walk)）满足 $\mathbb{E}\left[X_t\right] = X_0 + t\mu$ 与 $\operatorname{Var}\left(X_t\right) = t\sigma^2$。因方差随时间线性发散，随机游走是非平稳的；然而其一阶差分 $\Delta X_t = X_t - X_{t-1} = \mu + \varepsilon_t$ 立即退化为平稳序列。需要注意，白噪声仅保证无线性自相关，并不自动蕴含统计独立：例如 $X_t = Z_t Z_{t-1}$（$Z_t \iid \mathcal{N}\left(0, 1\right)$）为零均值白噪声，但 $\operatorname{Cov}\left(X_t^2, X_{t-1}^2\right) > 0$，这正是金融收益率缺乏线性自相关却存在波动率聚集的根源。

## 滞后算子、自相关函数与白噪声检验 {#sec-ts-acf-pacf}

引入后移（滞后）算子 $B$（亦记作 $L$），定义 $B X_t \coloneqq X_{t-1}$ 与 $B^k X_t \coloneqq X_{t-k}$，则一阶差分可写作 $\Delta X_t = \left(1 - B\right) X_t$，季节差分写作 $\Delta_m X_t = \left(1 - B^m\right) X_t$。对弱平稳序列，自协方差函数为 $\gamma\left(k\right) = \operatorname{Cov}\left(X_t, X_{t-k}\right)$，自相关函数（ACF）定义为标准化比值

$$
\begin{aligned}
\rho\left(k\right) &\coloneqq \frac{\gamma\left(k\right)}{\gamma\left(0\right)} \in \left[-1, 1\right], \\
\hat{\rho}\left(k\right) &= \frac{\sum_{t = k + 1}^{n} \left(X_t - \bar{X}\right)\left(X_{t-k} - \bar{X}\right)}{\sum_{t = 1}^{n} \left(X_t - \bar{X}\right)^2}.
\end{aligned}
$$ {#eq-ts-acf}

在大样本独立白噪声下，由中心极限定理（@ref(math-probability::thm-prob-clt)）可知单个非零滞后的样本自相关 @ref(eq-ts-acf) 近似服从 $\mathcal{N}\left(0, 1 / n\right)$，常用 95% 显著性边界为 $\pm 1.96 / \sqrt{n}$。

为剥离中间滞后 $X_{t-1}, \dots, X_{t-k+1}$ 的间接传递效应，引入偏自相关函数（PACF）：在 $k$ 阶线性自回归 $\displaystyle X_t = c + \sum_{j = 1}^{k} \phi_{k j} X_{t-j} + \varepsilon_t$ 中，末项系数 $\operatorname{PACF}\left(k\right) \coloneqq \phi_{k k}$ 度量 $X_t$ 与 $X_{t-k}$ 的纯线性直接相关。经典平稳线性过程的理论 ACF 与 PACF 识别特征归纳于 @ref(tab-ts-acf-pacf-id)。对双变量平稳序列，互相关函数（CCF）定义为 $\rho_{XY}\left(k\right) = \operatorname{Cov}\left(X_t, Y_{t-k}\right) / \left(\sigma_X \sigma_Y\right)$，可探测领先–滞后结构，但绝不能将高互相关直接等同于因果关系。

::: table {#tab-ts-acf-pacf-id caption="经典平稳线性过程的理论 ACF 与 PACF 识别特征"}
| **模型类别** | **理论 ACF 形态** | **理论 PACF 形态** |
| --- | --- | --- |
| 白噪声 $\mathrm{WN}\left(0, \sigma^2\right)$ | 全部非零滞后为 $0$ | 全部非零滞后为 $0$ |
| $\mathrm{AR}\left(p\right)$ | 指数衰减或阻尼正弦拖尾 | 滞后 $p$ 阶后截尾 |
| $\mathrm{MA}\left(q\right)$ | 滞后 $q$ 阶后截尾 | 指数衰减或阻尼正弦拖尾 |
| $\mathrm{ARMA}\left(p, q\right)$ | 拖尾（$k > q - p$） | 拖尾 |
:::

::: proposition {#prop-ts-ljung-box title="Ljung–Box 白噪声联合检验"}
为联合检验原假设 $H_0 \colon \rho\left(1\right) = \rho\left(2\right) = \dots = \rho\left(m\right) = 0$，构造统计量

$$
Q_{\mathrm{LB}} = n\left(n + 2\right) \sum_{k = 1}^{m} \frac{\hat{\rho}\left(k\right)^2}{n - k}.
$$ {#eq-ts-ljung-box}

  在独立白噪声原假设下 $Q_{\mathrm{LB}} \xrightarrow{\mathrm{d}} \chi_m^2$（参见 @ref(thm-stat-chisq)）；若检验的是已拟合 $\mathrm{ARMA}\left(p, q\right)$ 的残差序列，则渐近自由度修正为 $m - p - q$。
:::

## 滑动窗口、平滑预测与收益率变换 {#sec-ts-smoothing-returns}

滑动窗口 $W_t = \left\{X_{t-n+1}, \dots, X_t\right\}$ 仅利用最近 $n$ 期历史数据计算滚动均值、滚动方差、极值与分位数。一般因果移动平均写作 $\displaystyle M_t = \sum_{i = 0}^{n - 1} w_i X_{t-i}$（$\displaystyle \sum w_i = 1$）：简单移动平均（SMA）取等权 $w_i = 1 / n$；线性加权移动平均（WMA）令近期权重线性递增；指数移动平均（EMA）按递归公式

$$
\begin{aligned}
\mathrm{EMA}_t &= \alpha X_t + \left(1 - \alpha\right) \mathrm{EMA}_{t-1} \\
  &= \left(1 - \alpha\right)^t \mathrm{EMA}_0 + \sum_{k = 0}^{t - 1} \alpha\left(1 - \alpha\right)^k X_{t-k}
\end{aligned}
$$ {#eq-ts-ema}

式 @ref(eq-ts-ema) 赋予历史以几何衰减权重，金融实践中常取 $\alpha = 2 / \left(n + 1\right)$，其权重半衰期为 $\ln\left(0.5\right) / \ln\left(1 - \alpha\right)$。

在此基础上，指数平滑（Exponential Smoothing）发展出完整的状态空间预测族 ETS（Error–Trend–Seasonality）：简单指数平滑（SES）仅维护水平状态 $\ell_t = \alpha X_t + \left(1 - \alpha\right)\ell_{t-1}$；Holt 线性趋势法引入趋势项 $b_t$，迭代 $\ell_t = \alpha X_t + \left(1 - \alpha\right)\left(\ell_{t-1} + b_{t-1}\right)$、$b_t = \beta\left(\ell_t - \ell_{t-1}\right) + \left(1 - \beta\right) b_{t-1}$，给出预测 $\hat{X}_{t+h \mid t} = \ell_t + h b_t$；Holt–Winters 三次指数平滑进一步加入周期 $m$ 的季节状态 $s_t$：

$$
\begin{aligned}
\ell_t &= \alpha\left(X_t - s_{t-m}\right) + \left(1 - \alpha\right)\left(\ell_{t-1} + b_{t-1}\right), \\
  b_t &= \beta\left(\ell_t - \ell_{t-1}\right) + \left(1 - \beta\right) b_{t-1}, \\
  s_t &= \gamma\left(X_t - \ell_{t-1} - b_{t-1}\right) + \left(1 - \gamma\right) s_{t-m}.
\end{aligned}
$$ {numbered=false}

对于金融资产价格序列 $P_t > 0$，通常先转换为简单收益率 $r_t = \left(P_t - P_{t-1}\right) / P_{t-1}$ 或对数收益率 $R_t = \ln\left(P_t / P_{t-1}\right) = \Delta \ln P_t$。简单收益率具有跨资产线性加权可加性（适合投资组合计算），而对数收益率具有跨期严格可加性：

$$
\ln\frac{P_T}{P_0} = \sum_{t = 1}^{T} R_t, \qquad 1 + r_{\mathrm{total}} = \prod_{t = 1}^{T} \left(1 + r_t\right).
$$ {numbered=false}

当单期涨跌幅较小时有 $R_t \approx r_t$，但对数收益率在随机微积分与统计检验中更便于保证价格非负并消除尺度漂移。
