---
id: ch-fin-tvm-equity
title: "资金时间价值与股票估值数学"
---

# 资金时间价值与股票估值数学

金融数学（Financial Mathematics）将微积分、线性代数、概率论、数理统计、优化理论与随机微积分统一于资产定价、投资组合配置与风险管理之中[@luenberger-investment; @hull-derivatives]。本章从最底层的资金时间价值与现金流贴现出发，建立复利、年金、收益率与通胀换算的精确关系，继而系统阐述企业财务比率、自由现金流贴现（DCF）、股利贴现（DDM）、加权平均资本成本（WACC）以及 CAPM 与多因子资产定价模型。

## 利息、复利与资金时间价值 {#sec-fin-tvm}

在存在正机会成本的金融市场中，今天的 $1$ 元资金严格优于未来某时刻的 $1$ 元资金。设本金（现值）为 $\mathrm{PV}$、终值为 $\mathrm{FV}$、名义年利率为 $r$、投资期限为 $t$ 年、每年复利次数为 $m$。

::: definition {#def-fin-compounding title="单利、离散复利与连续复利"}
1. 单利（Simple Interest）：仅本金计息，$\mathrm{FV} = \mathrm{PV}\left(1 + rt\right)$，呈线性增长。

2. 离散复利（Compound Interest）：每年复利 $m$ 次，利息滚动计入本金：

$$
\mathrm{FV} = \mathrm{PV}\left(1 + \frac{r}{m}\right)^{mt}.
$$ {#eq-fin-compound}

3. 连续复利（Continuous Compounding）：令 $m \to \infty$，由极限 $\displaystyle \lim_{m\to\infty}(1 + r/m)^m = \mathrm{e}^r$ 得

$$
\mathrm{FV} = \mathrm{PV}\,\mathrm{e}^{rt}, \qquad \mathrm{PV} = \mathrm{FV}\,\mathrm{e}^{-rt}.
$$ {#eq-fin-continuous}

从微分方程视角看，连续复利等价于一阶线性常微分方程（@ref(math-differential-equations::sec-de-first-order)）$\frac{\dif V}{\dif t} = rV$ 的初值解 $V(t) = V(0)\mathrm{e}^{rt}$。
:::

在消费借贷与去中心化金融（DeFi）中，常需区分名义年百分率（$\mathrm{APR} = mi$，不含期内复利）与有效年百分收益率（$\mathrm{APY}$）：

$$
\mathrm{APY} = \left(1 + \frac{\mathrm{APR}}{m}\right)^m - 1 \xrightarrow{m\to\infty} \mathrm{e}^{\mathrm{APR}} - 1.
$$ {#eq-fin-apy}

若考虑通货膨胀率 $\pi$，名义利率 $r_{\mathrm{nom}}$ 与反映真实购买力变化的实际利率 $r_{\mathrm{real}}$ 满足费雪方程（Fisher Equation）：

$$
1 + r_{\mathrm{nom}} = \left(1 + r_{\mathrm{real}}\right)(1 + \pi)
  \implies r_{\mathrm{real}} = \frac{1 + r_{\mathrm{nom}}}{1 + \pi} - 1 \approx r_{\mathrm{nom}} - \pi.
$$ {#eq-fin-fisher}

## 现金流贴现、年金与收益率度量 {#sec-fin-npv-annuity}

设项目在各期产生的净现金流为 $\mathrm{CF}_0, \mathrm{CF}_1, \dots, \mathrm{CF}_T$，贴现率为 $r$。净现值（$\NPV$）与内部收益率（$\IRR$）定义为

$$
\NPV(r) \coloneqq \sum_{t=0}^{T} \frac{\mathrm{CF}_t}{(1 + r)^t}, \qquad
  \NPV(\IRR) = 0.
$$ {#eq-fin-npv-irr}

当初始投入为 $I_0 > 0$ 且后续现金流均为正时，$\NPV(r)$ 关于 $r > -1$ 严格递减，$\IRR$ 唯一；但当现金流符号多次变号时，由笛卡尔符号法则可能出现多个 $\IRR$ 或无实数解。实际工程中还使用处理不规则日期的 $\mathrm{XIRR}$ 以及分离融资成本与再投资利率的修正内部收益率（$\mathrm{MIRR}$）。

::: proposition {#prop-fin-annuity title="年金与永续年金估值公式"}
设每期贴现率为 $r > 0$，总期数为 $n$：

1. 普通年金（每期期末支付 $\mathrm{PMT}$）：

$$
\mathrm{PV} = \mathrm{PMT}\,\frac{1 - (1 + r)^{-n}}{r}, \qquad
    \mathrm{FV} = \mathrm{PMT}\,\frac{(1 + r)^n - 1}{r}.
$$ {#eq-fin-ordinary-annuity}

  先付年金（每期期初支付）的现值与终值均为普通年金的 $(1 + r)$ 倍。

2. 增长年金（首期现金流 $C_1$，每期按 $g$ 增长）：当 $r \neq g$ 时

$$
\mathrm{PV} = \frac{C_1}{r - g}\left[1 - \left(\frac{1 + g}{1 + r}\right)^n\right];
$$ {#eq-fin-growing-annuity}

  当 $r = g$ 时取极限得 $\mathrm{PV} = \frac{n C_1}{1 + r}$。

3. 永续年金（$n \to \infty$）：恒定永续年金现值为 $\mathrm{PV} = C/r$；当 $r > g$ 时，增长型永续年金现值为 $\mathrm{PV} = C_1/(r - g)$。
:::

对单期资产价格变化 $P_{t-1} \to P_t$（若含股利 $D_t$ 则计入分子），简单收益率与对数收益率分别为

$$
R_t = \frac{P_t - P_{t-1}}{P_{t-1}}, \qquad
  r_t = \ln\left(\frac{P_t}{P_{t-1}}\right) = \ln(1 + R_t).
$$ {#eq-fin-returns}

对数收益率具有严格的时间可加性：$\displaystyle \sum_{t=1}^{n} r_t = \ln(P_n / P_0)$，而简单收益率按连乘复合：$\displaystyle 1 + R_{\mathrm{cum}} = \prod_{t=1}^{n}(1 + R_t)$。多期复合年增长率（$\mathrm{CAGR}$）定义为

$$
\mathrm{CAGR} = \left(\frac{V_T}{V_0}\right)^{1/T} - 1.
$$ {#eq-fin-cagr}

由于 $\ln(1 + x)$ 是严格凹函数，由琴生不等式（@ref(math-probability::thm-prob-jensen)）可知，只要各期收益率不全相等，几何平均增长率严格小于算术平均收益率，且波动率越大，“波动率拖累（Volatility Drag）”越显著（近似相差 $\frac{1}{2}\sigma^2$，连续时间对应结论见 @ref(math-probability::prop-sp-gbm-moments)）。

## 企业财务指标与相对估值 {#sec-fin-ratios}

会计恒等式 $\mathrm{Assets} = \mathrm{Liabilities} + \mathrm{Equity}$ 刻画了企业的资产负债结构。利润表自上而下依次为营业收入（$\mathrm{Revenue}$）、毛利润、息税前利润（$\mathrm{EBIT}$）、息税折旧摊销前利润（$\mathrm{EBITDA}$）与净利润（$\mathrm{Net\ Income}$）。常用估值与盈利比率汇总于@ref(tab-fin-ratios)。

::: table {#tab-fin-ratios caption="股票核心财务比率与相对估值指标"}
| **指标** | **定义公式** | **适用场景与局限** |
| --- | --- | --- |
| 市盈率 $\mathrm{P/E}$ | $\mathrm{Price} / \mathrm{EPS}$ | 盈利稳定企业；亏损时失效 |
| 市净率 $\mathrm{P/B}$ | $\mathrm{Price} / \mathrm{BVPS}$ | 银行等重资产行业；轻资产失真 |
| 市销率 $\mathrm{P/S}$ | $\mathrm{Market\ Cap} / \mathrm{Revenue}$ | 早期未盈利企业；忽略利润率与负债 |
| 市盈增长比 $\mathrm{PEG}$ | $(\mathrm{P/E}) / (100\, g_{\mathrm{EPS}})$ | 成长股对比；高度依赖盈利增速预测 |
| 净资产收益率 $\mathrm{ROE}$ | $\mathrm{Net\ Income} / \mathrm{Average\ Equity}$ | 杜邦分解可区分盈利、周转与杠杆 |
| 投入资本回报率 $\mathrm{ROIC}$ | $\mathrm{NOPAT} / \mathrm{Average\ IC}$ | 与 $\mathrm{WACC}$ 对比衡量经济利润 |
| 企业价值倍数 $\mathrm{EV/EBITDA}$ | $\mathrm{EV} / \mathrm{EBITDA}$ | 消除资本结构差异，跨杠杆同业比较 |
:::

杜邦分析（DuPont Analysis）将 $\mathrm{ROE}$ 分解为盈利能力、营运效率与财务杠杆三项乘积：

$$
\mathrm{ROE} = \frac{\mathrm{Net\ Income}}{\mathrm{Revenue}} \times \frac{\mathrm{Revenue}}{\mathrm{Average\ Assets}} \times \frac{\mathrm{Average\ Assets}}{\mathrm{Average\ Equity}}.
$$ {#eq-fin-dupont}

企业价值（Enterprise Value）衡量整个经营主体的市场价值：

$$
\mathrm{EV} = \mathrm{Market\ Cap} + \mathrm{Debt} + \mathrm{Preferred\ Equity} + \mathrm{Minority\ Interest} - \mathrm{Cash}.
$$ {#eq-fin-ev}

记税后净营业利润 $\mathrm{NOPAT} = \mathrm{EBIT}(1 - T)$（$T$ 为所得税率），则经济利润为 $(\mathrm{ROIC} - \mathrm{WACC}) \times \mathrm{IC}$，当且仅当 $\mathrm{ROIC} > \mathrm{WACC}$ 时企业持续创造超额经济价值。

## 自由现金流贴现、股利贴现与资产定价模型 {#sec-fin-dcf-capm}

企业自由现金流（$\mathrm{FCFF}$，归属全部资本提供者）与股权自由现金流（$\mathrm{FCFE}$，归属普通股股东）分别为

$$
\mathrm{FCFF}  = \mathrm{EBIT}(1 - T) + \mathrm{D\&A} - \mathrm{CapEx} - \Delta \mathrm{NWC},
$$ {#eq-fin-fcff}

$$
\mathrm{FCFE}  = \mathrm{FCFF} - \mathrm{Interest}(1 - T) + \mathrm{Net\ Borrowing}.
$$ {#eq-fin-fcfe}

两阶段现金流贴现模型（DCF）使用加权平均资本成本（$\mathrm{WACC}$）对 $\mathrm{FCFF}$ 贴现：

$$
V_{\mathrm{ops}} = \sum_{t=1}^{N} \frac{\mathrm{FCFF}_t}{(1 + \mathrm{WACC})^t} + \frac{\mathrm{TV}_N}{(1 + \mathrm{WACC})^N}, \qquad
  \mathrm{TV}_N = \frac{\mathrm{FCFF}_{N+1}}{\mathrm{WACC} - g},
$$ {#eq-fin-dcf}

其中加权平均资本成本综合股权成本 $K_e$ 与税后债务成本 $K_d(1 - T)$（债务利息抵税形成税盾）：

$$
\mathrm{WACC} = \frac{E}{D + E} K_e + \frac{D}{D + E} K_d(1 - T).
$$ {#eq-fin-wacc}

对于分红稳定的企业，股利贴现模型（DDM）以股权资本成本 $K_e$ 贴现股息，永续增长情形即戈登增长模型（Gordon Growth Model）$P_0 = D_1 / (K_e - g)$，其可持续增长率近似为 $g = \mathrm{ROE} \times (1 - \mathrm{Payout\ Ratio})$。

::: theorem {#thm-fin-capm-apt title="资本资产定价模型（CAPM）与多因子定价"}
在无摩擦均衡市场中，资本资产定价模型（CAPM）给出资产 $i$ 的期望收益率与系统性风险敏感度 $\beta_i$（由协方差与相关系数 @ref(math-probability::def-prob-covariance) 刻画）的线性关系（证券市场线，SML）：

$$
\mathbb{E}[R_i] = R_f + \beta_i\left(\mathbb{E}[R_m] - R_f\right), \qquad
  \beta_i \coloneqq \frac{\operatorname{Cov}(R_i, R_m)}{\operatorname{Var}(R_m)} = \rho_{im}\frac{\sigma_i}{\sigma_m}.
$$ {#eq-fin-capm}

罗斯的套利定价理论（APT）在无套利与大样本风险分散条件下将单因子推广为 $K$ 个系统性风险因子 $\displaystyle \mathbb{E}[R_i] = R_f + \sum_{k=1}^{K} \beta_{ik}\lambda_k$。实证金融中常写成线性因子回归模型（参见多元线性回归 @ref(math-statistics::sec-stat-regression)）

$$
R_i - R_f = \alpha_i + \sum_{k=1}^{K} \beta_{ik} F_k + \varepsilon_i,
$$ {#eq-fin-factor-model}

典型代表为法玛–弗伦奇三因子模型（市场 $\mathrm{MKT}$、规模 $\mathrm{SMB}$、价值 $\mathrm{HML}$）、卡哈特四因子模型（增加动量 $\mathrm{UMD}$）与法玛–弗伦奇五因子模型（增加盈利 $\mathrm{RMW}$ 与投资 $\mathrm{CMA}$）。
:::
