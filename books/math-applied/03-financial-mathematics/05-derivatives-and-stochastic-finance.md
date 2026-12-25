---
id: ch-fin-derivatives-stochastic
title: "金融衍生品定价与随机金融工程"
---

# 金融衍生品定价与随机金融工程

衍生品定价是现代金融数学皇冠上的明珠，其理论核心并非预测未来资产价格走势，而是基于无套利原理、动态复制组合与风险中性鞅测度[@hull-derivatives; @shreve-scf1; @shreve-scf2]。本章从无套利远期定价与期权平价出发，推导离散二叉树模型与连续时间布莱克–斯科尔斯–默顿（BSM）公式，讨论希腊字母、隐含波动率、蒙特卡洛数值方法以及随机波动率与跳跃扩散模型。

## 无套利原理、远期定价与看涨看跌平价 {#sec-fin-no-arb-parity}

严格数学意义上的套利（Arbitrage）指初始净成本 $V_0 = 0$、到期几乎必然无亏损 $\mathbb{P}(V_T \geq 0) = 1$ 且以正概率获利 $\mathbb{P}(V_T > 0) > 0$ 的自融资策略。无套利假设导出“一价定律”：到期现金流完全相同的两个组合在任意时刻必具相等市场价值。

对于现价 $S_0$、连续无风险利率 $r$、连续股息率或便利收益 $q$、连续仓储成本率 $u$、期限 $T$ 的资产，持有成本（Cost of Carry）远期理论价格为

$$
F_{0,T} = S_0\,\mathrm{e}^{(r + u - q)T}.
$$ {#eq-fin-forward}

欧式看涨期权（Call）与看跌期权（Put）赋予持有者在到期日 $T$ 以行权价 $K$ 买入或卖出标的资产的权利，其到期收益函数分别为 $C_T = (S_T - K)^+$ 与 $P_T = (K - S_T)^+$；美式期权则允许在 $[0, T]$ 任意时刻提前行权。

::: proposition {#prop-fin-put-call-parity title="欧式期权看涨–看跌平价关系（Put–Call Parity）"}
对无股息标的资产、相同行权价 $K$ 与相同到期日 $T$ 的欧式看涨期权 $C$ 与欧式看跌期权 $P$，无套利要求

$$
C - P = S_0 - K\mathrm{e}^{-rT}.
$$ {#eq-fin-pcp}
:::

::: proof
构造组合 A（持有 $1$ 份看涨期权与面值 $K$ 的零息债 $K\mathrm{e}^{-rT}$）与组合 B（持有 $1$ 份看跌期权与 $1$ 股标的资产）。到期时，两者收益恒为 $\max(S_T, K)$，故由无套利原理必有 $C + K\mathrm{e}^{-rT} = P + S_0$，移项即得@ref(eq-fin-pcp)。
:::

利用看涨与看跌期权的不同行权价组合，可构造牛市/熊市价差（Bull/Bear Spread）、跨式（Straddle）、宽跨式（Strangle）与蝶式（Butterfly）等具有定制化收益剖面的衍生品策略。

## 离散二叉树模型与风险中性定价 {#sec-fin-binomial}

在单期二叉树模型中，当前股价 $S_0$ 经过 $\Delta t$ 后仅有两种可能状态：上涨至 $S_u = u S_0$ 或下跌至 $S_d = d S_0$，无套利要求 $d < \mathrm{e}^{r\Delta t} < u$。设期权在两状态的收益为 $V_u, V_d$，通过持有 $\Delta = \frac{V_u - V_d}{S_u - S_d}$ 股标的与无风险借贷 $B = \mathrm{e}^{-r\Delta t}(V_u - \Delta S_u)$ 可精确复制期权收益，从而唯一确定期权现值

$$
V_0 = \mathrm{e}^{-r\Delta t}\left[p^* V_u + (1 - p^*) V_d\right], \qquad
  p^* \coloneqq \frac{\mathrm{e}^{r\Delta t} - d}{u - d},
$$ {#eq-fin-binomial-price}

其中 $p^* \in (0, 1)$ 称为风险中性概率，在此测度下贴现股价是鞅（$\mathrm{e}^{-r\Delta t}\mathbb{E}^{\mathbb{Q}}[S_{\Delta t}] = S_0$，参见 @ref(math-probability::def-sp-martingale) 与资产定价基本定理 @ref(math-probability::thm-sp-ftap)），且期权价格与真实世界上涨概率无关。在多期考克斯–罗斯–鲁宾斯坦（CRR）重组二叉树中，令 $u = \mathrm{e}^{\sigma\sqrt{\Delta t}}$、$d = 1/u$，从到期日逐层倒推即可定价欧式期权；若在每个节点比较继续持有价值与即时行权价值 $\max(V_{\mathrm{hold}}, \mathrm{Payoff}(S))$，即可优雅地处理美式期权提前行权问题。

## 布朗运动、伊藤引理与 Black–Scholes–Merton 模型 {#sec-fin-bsm}

设 $(\Omega, \mathcal{F}, (\mathcal{F}_t)_{t\geq 0}, \mathbb{P})$ 为带滤子概率空间（@ref(math-probability::def-sp-filtration)），$W_t$ 为标准布朗运动（@ref(math-probability::def-sp-brownian)：$W_0 = 0$，独立正态增量 $W_t - W_s \sim \mathcal{N}(0, t-s)$，连续轨道，$\operatorname{Cov}(W_s, W_t) = \min(s, t)$）。经典股票价格动力学由几何布朗运动（GBM，@ref(math-probability::def-sp-gbm)）随机微分方程描述[@oksendal-sde]：

$$
\dif S_t = \mu S_t \dif t + \sigma S_t \dif W_t.
$$ {#eq-fin-gbm-sde}

由伊藤引理（Itô's Lemma，@ref(math-probability::thm-sp-ito)），对二阶连续可微函数 $f(t, S_t)$ 有

$$
\dif f(t, S_t) = \left(\frac{\partial f}{\partial t} + \mu S_t \frac{\partial f}{\partial S} + \frac{1}{2}\sigma^2 S_t^2 \frac{\partial^2 f}{\partial S^2}\right)\dif t + \sigma S_t \frac{\partial f}{\partial S}\dif W_t.
$$ {#eq-fin-ito}

取 $f(S) = \ln S$ 得 $\dif(\ln S_t) = \left(\mu - \frac{1}{2}\sigma^2\right)\dif t + \sigma \dif W_t$，积分即得 GBM 解析解（对数正态分布）：

$$
S_t = S_0 \exp\left[\left(\mu - \frac{1}{2}\sigma^2\right)t + \sigma W_t\right],
$$ {#eq-fin-gbm-sol}

其中 $-\frac{1}{2}\sigma^2$ 项正是标准布朗运动二阶变差 $(\dif W_t)^2 = \dif t$（@ref(math-probability::thm-sp-bm-qv)）带来的伊藤修正。

::: theorem {#thm-fin-bsm title="布莱克–斯科尔斯–默顿（BSM）微分方程与欧式期权公式"}
在无套利、连续无摩擦交易、无股息、常数利率 $r$ 与常数波动率 $\sigma$ 的 GBM 市场中，任意欧式衍生品价格 $V(t, S)$ 满足 Black–Scholes 偏微分方程（可化归为一维热传导方程求解，参见 @ref(math-differential-equations::eq-de-black-scholes) 与 @ref(math-probability::thm-sp-black-scholes)）：

$$
\frac{\partial V}{\partial t} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} + r S \frac{\partial V}{\partial S} - r V = 0.
$$ {#eq-fin-bs-pde}

对于到期期限 $T$、行权价 $K$ 的欧式看涨与看跌期权，其闭式解为

$$
C  = S_0 \Phi(d_1) - K\mathrm{e}^{-rT}\Phi(d_2),
$$ {#eq-fin-bs-call}

$$
P  = K\mathrm{e}^{-rT}\Phi(-d_2) - S_0 \Phi(-d_1),
$$ {#eq-fin-bs-put}

其中 $\Phi$ 为标准正态累积分布函数，且

$$
d_1 = \frac{\ln(S_0/K) + (r + \sigma^2/2)T}{\sigma\sqrt{T}}, \qquad
  d_2 = d_1 - \sigma\sqrt{T}.
$$ {#eq-fin-bs-d1d2}
:::

::: proof
构造动态 Delta 对冲组合 $\Pi = V - \frac{\partial V}{\partial S} S$，对 $\Pi$ 应用伊藤引理 @ref(eq-fin-ito)：随机项 $\sigma S \frac{\partial V}{\partial S}\dif W_t$ 精确抵消，组合在无穷小时间 $\dif t$ 内无风险，故无套利要求 $\dif \Pi = r \Pi \dif t$，化简即得 PDE @ref(eq-fin-bs-pde)。等价地，利用吉尔萨诺夫定理（@ref(math-probability::thm-sp-girsanov)）引入市场风险价格 $\lambda = (\mu - r)/\sigma$ 与风险中性布朗运动 $W_t^{\mathbb{Q}} = W_t^{\mathbb{P}} + \lambda t$，股价在等价鞅测度 $\mathbb{Q}$ 下满足 $\dif S_t = r S_t \dif t + \sigma S_t \dif W_t^{\mathbb{Q}}$，结合 Feynman–Kac 公式（@ref(math-probability::thm-sp-feynman-kac)）对一般终端收益执行风险中性期望定价

$$
V_t = \mathrm{e}^{-r(T-t)}\mathbb{E}^{\mathbb{Q}}\left[\mathrm{Payoff}_T \mid \mathcal{F}_t\right],
$$ {#eq-fin-rn-pricing}

将对数正态密度直接积分即得@ref(eq-fin-bs-call)与@ref(eq-fin-bs-put)。
:::

## 希腊字母、隐含波动率与扩展随机模型 {#sec-fin-greeks-iv-models}

期权的风险管理围绕希腊字母（Greeks）展开，它们本质上是期权价值函数 $V(S, t, \sigma, r)$ 的各阶偏导数。对无股息欧式看涨期权，核心希腊字母为：$\Delta = \frac{\partial C}{\partial S} = \Phi(d_1)$、$\Gamma = \frac{\partial^2 C}{\partial S^2} = \frac{\varphi(d_1)}{S\sigma\sqrt{T}}$、$\mathcal{V} = \frac{\partial C}{\partial \sigma} = S\varphi(d_1)\sqrt{T}$、$\Theta = \frac{\partial C}{\partial t} = -\frac{S\varphi(d_1)\sigma}{2\sqrt{T}} - rK\mathrm{e}^{-rT}\Phi(d_2)$ 与 $\rho = \frac{\partial C}{\partial r} = K T \mathrm{e}^{-rT}\Phi(d_2)$。如@ref(fig-fin-bs-greeks)所示，随着临近到期，平值期权的 $\Delta$ 趋向阶跃函数，而 $\Gamma$ 急剧攀升，带来显著的尾部对冲风险。组合损益可通过多元泰勒展开（@ref(math-analysis::thm-calc-taylor-multi)）分解为

$$
\Delta V \approx \Delta\,\Delta S + \frac{1}{2}\Gamma(\Delta S)^2 + \mathcal{V}\,\Delta\sigma + \Theta\,\Delta t + \rho\,\Delta r.
$$ {#eq-fin-greeks-taylor}

![Black–Scholes 欧式看涨期权价格曲面及核心希腊字母（Delta、Gamma）随标的与期限的演化](../assets/figures/fin_bs_price_greeks.png) {#fig-fin-bs-greeks caption="Black–Scholes 欧式看涨期权价格曲面及核心希腊字母（Delta、Gamma）随标的与期限的演化"}

由市场期权报价反解方程 $C_{\mathrm{BS}}(\sigma_{\mathrm{IV}}) = C_{\mathrm{market}}$ 所得波动率称为隐含波动率（Implied Volatility）。由于 $\mathcal{V} > 0$，可借助牛顿迭代（@ref(math-numerical-analysis::thm-na-newton-conv)）$\sigma_{n+1} = \sigma_n - \frac{C_{\mathrm{BS}}(\sigma_n) - C_{\mathrm{market}}}{\mathcal{V}(\sigma_n)}$ 高效求根。实证市场中不同行权价与期限的隐含波动率并非平坦常数，而是呈现波动率微笑（Smile）或偏斜（Skew），促使现代金融工程发展了超越常波动率 BSM 的随机模型[@cont-tankov]：

**·** 奥恩斯坦–乌伦贝克（OU）均值回复过程（@ref(math-probability::def-sp-ou)）：$\dif X_t = \theta(\mu - X_t)\dif t + \sigma \dif W_t$，其解析解为高斯过程，均值回复半衰期为 $\ln 2 / \theta$，广泛用于价差与利差建模。

**·** 赫斯顿（Heston）随机波动率模型（方差过程遵循 CIR 扩散 @ref(math-probability::def-sp-cir)）：

$$
\begin{aligned}
\dif S_t &= \mu S_t \dif t + \sqrt{v_t} S_t \dif W_t^S, \\
\dif v_t &= \kappa(\theta - v_t)\dif t + \xi\sqrt{v_t}\dif W_t^v, \\
\dif W_t^S \dif W_t^v &= \rho\,\dif t,
\end{aligned}
$$ {#eq-fin-heston}

  负相关 $\rho < 0$ 自然产生股票市场的杠杆效应（对照离散时间非对称 GARCH @ref(math-statistics::sec-ts-garch)）与左偏隐含波动率曲面，满足费勒条件 $2\kappa\theta > \xi^2$ 时方差严格为正。

**·** 默顿（Merton）跳跃扩散模型（参见 Lévy 与跳跃过程 @ref(math-probability::sec-sp-jumps-levy-hawkes)）：$\frac{\dif S_t}{S_{t-}} = (\mu - \lambda\kappa_J)\dif t + \sigma \dif W_t + (J - 1)\dif N_t$，其中 $N_t$ 为强度 $\lambda$ 的泊松过程（@ref(math-probability::def-sp-poisson)），$\ln J \sim \mathcal{N}(m_J, \delta_J^2)$，$\kappa_J = \mathrm{e}^{m_J + \delta_J^2/2} - 1$，刻画突发极端跳空与厚尾分布。

对于高维路径依赖期权（如亚式、障碍、回望期权）或复杂 SDE，常采用蒙特卡洛模拟（@ref(math-probability::sec-prob-monte-carlo)）估计风险中性期望 $\displaystyle \hat{C} = \mathrm{e}^{-rT}\frac{1}{N}\sum_{i=1}^{N}\mathrm{Payoff}(S_T^{(i)})$，其标准误收敛率为 $O(N^{-1/2})$，可辅以对偶变量（Antithetic Variates）与控制变量（Control Variates）显著降低方差；一般 SDE 的数值离散则采用强收敛阶 $0.5$ 的欧拉–丸山格式与强收敛阶 $1.0$ 的米尔斯坦（Milstein）格式（@ref(math-probability::sec-sp-sde-numerics)）。
