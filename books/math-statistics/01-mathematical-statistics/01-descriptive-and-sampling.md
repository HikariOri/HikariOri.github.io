---
id: ch-stat-descriptive
title: "描述性统计与抽样分布"
---

# 描述性统计与抽样分布

概率论由已知的概率模型出发，研究随机事件的发生规律与随机变量的分布特征；数理统计（Mathematical Statistics）则执行逆向的科学推理——在总体分布部分未知或完全未知的情形下，依据有限观测样本对总体的数字特征、参数乃至整个分布结构作出带有量化不确定性的统计推断（系统导论参见[@casella-berger; @wasserman-aos]）。本章作为数理统计篇的起点，首先梳理用于概括和探索数据的描述性统计量，随后建立抽样理论的基本框架，最后推导正态总体下的三大经典抽样分布及其与大数定律、中心极限定理的衔接。

## 描述性统计 {#sec-stat-descriptive}

描述性统计（Descriptive Statistics）旨在对已观测到的样本数据 $x_1, x_2, \dots, x_n$ 进行凝练的数值概括与结构探索，而不急于对未知总体作出参数推断。通常从集中趋势、位置分布、离散程度、分布形态以及变量间关系五个维度刻画数据。

### 集中趋势与均值不等式

刻画数据中心位置的最基本指标是各类平均数与稳健位置统计量，其适用场景取决于数据的尺度类型与极端值特征。

::: definition {#def-stat-means title="算术平均数、几何平均数、调和平均数与均方根"}
设观测样本为 $x_1, x_2, \dots, x_n \in \RR$。

1. 算术平均数（Arithmetic Mean）定义为

$$
\overline{x} = \frac{1}{n}\sum_{i=1}^{n} x_i.
$$ {#eq-stat-arith-mean}

算术平均数具有线性性，且恰好是使平方误差之和最小的中心位置：$\displaystyle \overline{x} = \argmin_{a \in \RR} \sum_{i=1}^{n}\left(x_i - a\right)^2$，但其数值易受极端异常值牵引。

2. 当 $x_1, \dots, x_n > 0$ 时，几何平均数（Geometric Mean）定义为

$$
G = \left(\prod_{i=1}^{n} x_i\right)^{1/n} = \exp\left(\frac{1}{n}\sum_{i=1}^{n}\ln x_i\right),
$$ {#eq-stat-geom-mean}

适用于正数间的乘性关系与复利增长。若连续 $n$ 期的收益率为 $r_i$（$1 + r_i > 0$），则几何平均年化收益率为 $\displaystyle r_G = \left(\prod_{i=1}^{n}\left(1 + r_i\right)\right)^{1/n} - 1$。

3. 当 $x_1, \dots, x_n > 0$ 时，调和平均数（Harmonic Mean）适用于比率、速度与单位成本的平均：

$$
H = \frac{n}{\sum_{i=1}^{n} 1/x_i}.
$$ {#eq-stat-harm-mean}

4. 均方根（Root Mean Square，RMS）定义为

$$
Q = x_{\mathrm{RMS}} = \sqrt{\frac{1}{n}\sum_{i=1}^{n} x_i^2},
$$ {#eq-stat-rms}

广泛用于误差能量、信号强度与波动幅度度量。
:::

在众多统计与金融应用中，不同观测具有不同的重要程度或样本权重 $w_i \geq 0$（且 $\displaystyle \sum_{i=1}^n w_i > 0$），由此导出加权平均数（Weighted Mean）：

$$
\overline{x}_w = \frac{\sum_{i=1}^{n} w_i x_i}{\sum_{i=1}^{n} w_i}.
$$ {#eq-stat-weighted-mean}

当权重归一化至 $\displaystyle \sum_{i=1}^{n} w_i = 1$ 时，$\displaystyle \overline{x}_w = \sum_{i=1}^{n} w_i x_i$，自然对应于投资组合收益率、移动平均与加权最小二乘中的中心计算。

对任意正数样本，上述四种基本平均数满足严格的单调排序关系。

::: proposition {#prop-stat-mean-ineq title="均值不等式链"}
对任意正实数 $x_1, x_2, \dots, x_n > 0$，记 $H, G, A, Q$ 分别为其调和平均数、几何平均数、算术平均数与均方根，则恒有

$$
H \leq G \leq A \leq Q,
$$ {#eq-stat-mean-ineq}

  且任意一个等号成立当且仅当 $x_1 = x_2 = \dots = x_n$。
:::

::: proof
首先证明 $G \leq A$。函数 $\varphi\left(t\right) = -\ln t$ 在 $\left(0, +\infty\right)$ 上二阶导数 $\varphi''\left(t\right) = t^{-2} > 0$，故为严格凸函数。由琴生（Jensen）不等式得

$$
\begin{aligned}
-\ln\left(\frac{1}{n}\sum_{i=1}^{n} x_i\right) &\leq \frac{1}{n}\sum_{i=1}^{n} \left(-\ln x_i\right) \\
  &= -\ln\left(\prod_{i=1}^{n} x_i\right)^{1/n},
\end{aligned}
$$ {numbered=false}

  整理即得 $G \leq A$；由严格凸性知等号成立当且仅当所有 $x_i$ 相等。

  其次将已证的 $G \leq A$ 应用于正数组 $1/x_1, \dots, 1/x_n$，得到

$$
\left(\prod_{i=1}^{n} \frac{1}{x_i}\right)^{1/n} \leq \frac{1}{n}\sum_{i=1}^{n}\frac{1}{x_i},
$$ {numbered=false}

  两端取倒数即得 $H \leq G$，等号条件相同。

  最后证明 $A \leq Q$。在 $\RR^n$ 中对向量 $\left(x_1, \dots, x_n\right)$ 与 $\left(1, \dots, 1\right)$ 应用柯西–施瓦茨（Cauchy–Schwarz）不等式，有

$$
\begin{aligned}
\left(\sum_{i=1}^{n} x_i \cdot 1\right)^2 &\leq \left(\sum_{i=1}^{n} x_i^2\right)\left(\sum_{i=1}^{n} 1^2\right) \\
  &= n\sum_{i=1}^{n} x_i^2,
\end{aligned}
$$ {numbered=false}

  两边除以 $n^2$ 并开算术平方根即得 $A \leq Q$，等号成立当且仅当 $\left(x_1, \dots, x_n\right)$ 与 $\left(1, \dots, 1\right)$ 线性相关，即 $x_1 = \dots = x_n$。
:::

当数据存在严重偏斜或异常值时，算术平均数可能严重偏离数据主体，此时需借助基于排序的位置统计量。将样本从小到大重排为次序统计量（Order Statistics）$x_{\left(1\right)} \leq x_{\left(2\right)} \leq \dots \leq x_{\left(n\right)}$。

::: definition {#def-stat-median-quantile title="中位数、众数、截尾平均数与分位数"}
1. 中位数（Median）定义为

$$
\operatorname{Median}\left(x\right) =
      \begin{cases}
        x_{\left(\left(n + 1\right)/2\right)}, & n \text{ 为奇数}, \\
        \dfrac{x_{\left(n/2\right)} + x_{\left(n/2+1\right)}}{2}, & n \text{ 为偶数}.
      \end{cases}
$$ {#eq-stat-median}

中位数对极端值不敏感，且是使绝对误差之和最小的中心位置：$\displaystyle \operatorname{Median}\left(x\right) \in \argmin_{a \in \RR}\sum_{i=1}^{n}\left\lvert x_i - a \right\rvert$。

2. 众数（Mode）指离散数据中频数最高的值，或连续概率密度函数取得局部或全局峰值的点。一个分布可以有单峰、多峰或不存在唯一众数。

3. $\alpha$-截尾平均数（Trimmed Mean）指从排序样本两端各剔除比例为 $\alpha$ 的极端观测后计算剩余数据的算术平均数，兼顾平均数的估计效率与中位数的稳健性。

4. 对任意总体分布函数 $F\left(x\right)$，其 $p$ 分位数（Quantile，$0 < p < 1$）一般定义为广义逆函数

$$
Q\left(p\right) = \inf\left\{x \in \RR \mid F\left(x\right) \geq p\right\}.
$$ {#eq-stat-quantile}

三个四分位数（Quartiles）依次为 $Q_1 = Q\left(0.25\right)$、$Q_2 = Q\left(0.5\right)$、$Q_3 = Q\left(0.75\right)$；按 $1\%$ 或 $10\%$ 步长划分则分别称为百分位数（Percentiles）与十分位数（Deciles）。
:::

最小值、$Q_1$、中位数、$Q_3$ 与最大值合称五数概括（Five-number Summary），构成简化箱线图的基础。在实际的 Tukey 箱线图中，箱须通常仅延伸至 $\left[Q_1 - 1.5\operatorname{IQR},\, Q_3 + 1.5\operatorname{IQR}\right]$ 内的最远观测值（其中四分位距 $\operatorname{IQR} = Q_3 - Q_1$），落在该区间之外的数据点被标记为潜在异常值。

### 离散程度、贝塞尔校正与标准误

仅知数据的中心位置不足以描述其分布全貌，还需度量观测值围绕中心的散布幅度。最直观的离散量是极差（Range）$R = x_{\left(n\right)} - x_{\left(1\right)}$，但它仅依赖两个极端值，稳定性较差。数理统计中最核心的离散度量是方差与标准差。

::: definition {#def-stat-dispersion title="总体方差、样本方差与标准误"}
1. 总体方差（Population Variance）度量随机变量 $X$ 围绕总体均值 $\mu = \mathbb{E}\left[X\right]$ 的平均平方偏离：

$$
\sigma^2 = \operatorname{Var}\left(X\right) = \mathbb{E}\left[\left(X - \mu\right)^2\right].
$$ {#eq-stat-pop-var}

对于容量为 $N$ 的有限总体，可写为 $\displaystyle \sigma^2 = \frac{1}{N}\sum_{i=1}^{N}\left(x_i - \mu\right)^2$。

2. 给定样本 $X_1, \dots, X_n$，当总体均值 $\mu$ 未知时，样本方差（Sample Variance）与样本标准差（Sample Standard Deviation）分别定义为

$$
S^2 = \frac{1}{n - 1}\sum_{i=1}^{n}\left(X_i - \overline{X}\right)^2, \qquad S = \sqrt{S^2}.
$$ {#eq-stat-sample-var}

3. 标准误（Standard Error，SE）衡量统计量本身在重复抽样下的标准差，而非原始数据的离散度。对独立同分布（i.i.d.）样本，样本均值的真实标准误为 $\sigma/\sqrt{n}$，其样本估计为

$$
\widehat{\operatorname{SE}}\left(\overline{X}\right) = \frac{S}{\sqrt{n}}.
$$ {#eq-stat-se}
:::

@ref(eq-stat-sample-var)中分母取 $n - 1$ 而非 $n$ 称为贝塞尔校正（Bessel's Correction）。从几何上看，偏差向量 $\left(X_1 - \overline{X}, \dots, X_n - \overline{X}\right)$ 受到线性约束 $\displaystyle \sum_{i=1}^n \left(X_i - \overline{X}\right) = 0$，因此仅落在 $\left(n - 1\right)$ 维超平面上，消耗了一个自由度。下面给出其无偏性的严格证明。

::: proposition {#prop-stat-sample-var-unbiased title="样本方差的无偏性"}
设 $X_1, \dots, X_n$ 为独立同分布随机变量，具有有限均值 $\mu$ 与有限方差 $\sigma^2$（$n \geq 2$），则样本方差 $S^2$ 满足 $\mathbb{E}\left[S^2\right] = \sigma^2$。
:::

::: proof
先建立离差平方和的代数恒等式。将 $X_i - \overline{X} = \left(X_i - \mu\right) - \left(\overline{X} - \mu\right)$ 代入平方和展开，得

$$
\begin{aligned}
\sum_{i=1}^{n}\left(X_i - \overline{X}\right)^2
    &= \sum_{i=1}^{n}\left[\left(X_i - \mu\right) - \left(\overline{X} - \mu\right)\right]^2 \\
    &= \sum_{i=1}^{n}\left(X_i - \mu\right)^2 - 2\left(\overline{X} - \mu\right)\sum_{i=1}^{n}\left(X_i - \mu\right) + n\left(\overline{X} - \mu\right)^2.
\end{aligned}
$$ {numbered=false}

  注意到 $\displaystyle \sum_{i=1}^{n}\left(X_i - \mu\right) = n\left(\overline{X} - \mu\right)$，交叉项与末项合并后给出关键恒等式

$$
\sum_{i=1}^{n}\left(X_i - \overline{X}\right)^2 = \sum_{i=1}^{n}\left(X_i - \mu\right)^2 - n\left(\overline{X} - \mu\right)^2.
$$ {#eq-stat-ss-identity}

  对@ref(eq-stat-ss-identity)两端取期望。由同分布性有 $\mathbb{E}\left[\left(X_i - \mu\right)^2\right] = \sigma^2$；由独立性有 $\mathbb{E}\left[\left(\overline{X} - \mu\right)^2\right] = \operatorname{Var}\left(\overline{X}\right) = \sigma^2 / n$。于是

$$
\mathbb{E}\left[\sum_{i=1}^{n}\left(X_i - \overline{X}\right)^2\right] = n\sigma^2 - n \cdot \frac{\sigma^2}{n} = \left(n - 1\right)\sigma^2,
$$ {numbered=false}

  两边同除以 $n - 1$ 即得 $\mathbb{E}\left[S^2\right] = \sigma^2$。
:::

::: remark
上述证明并未假设总体服从正态分布，仅需二阶矩存在且样本独立同分布。另一方面，除以 $n$ 的经验方差 $\displaystyle \hat{\sigma}_n^2 = \frac{1}{n}\sum_{i=1}^n \left(X_i - \overline{X}\right)^2$ 虽具有偏差 $-\sigma^2/n$，却在正态模型中恰好是方差的最大似然估计，且有时均方误差更小。此外，切勿混淆标准差 $S$ 与标准误 $\widehat{\operatorname{SE}}\left(\overline{X}\right)$：当样本量 $n \to \infty$ 时，$S$ 趋近总体固有标准差 $\sigma$ 而不会趋于零，但样本均值的标准误以 $O\left(n^{-1/2}\right)$ 的速率收敛于零。
:::

除方差与标准差外，稳健统计与探索性分析中还常用四分位距 $\operatorname{IQR} = Q_3 - Q_1$、平均绝对偏差 $\displaystyle \frac{1}{n}\sum_{i=1}^n \left\lvert x_i - \overline{x} \right\rvert$、中位数绝对偏差 $\operatorname{MAD} = \operatorname{Median}\left(\left\lvert x_i - m \right\rvert\right)$（$m$ 为样本中位数）以及用于无量纲比较的变异系数 $\operatorname{CV} = s / \overline{x}$（适用于均值为正的比例尺度数据）。

### 分布形态、矩与累积量

除中心与尺度外，分布的不对称性与尾部厚重程度由高阶标准化中心矩刻画。

::: definition {#def-stat-moments-shape title="矩、偏度、峰度与累积量"}
在相应期望存在的条件下，随机变量 $X$ 的 $k$ 阶原点矩、中心矩与标准化中心矩分别定义为

$$
m_k = \mathbb{E}\left[X^k\right], \qquad \mu_k = \mathbb{E}\left[\left(X - \mu\right)^k\right], \qquad \eta_k = \frac{\mu_k}{\sigma^k}.
$$ {#eq-stat-moments}

1. 偏度（Skewness）即三阶标准化中心矩 $\gamma_1 = \eta_3 = \mathbb{E}\left[\left(\left(X - \mu\right)/\sigma\right)^3\right]$，衡量分布的不对称方向。对称且三阶矩存在的分布必有 $\gamma_1 = 0$，但反之不成立。

2. 峰度（Kurtosis）即四阶标准化中心矩 $\beta_2 = \eta_4 = \mathbb{E}\left[\left(\left(X - \mu\right)/\sigma\right)^4\right]$，超额峰度（Excess Kurtosis）定义为 $\gamma_2 = \beta_2 - 3$。正态分布的峰度恒为 $3$（$\gamma_2 = 0$，称为正态型峰度 / Mesokurtic）；$\gamma_2 > 0$ 称为高峰度（Leptokurtic），$\gamma_2 < 0$ 称为低峰度（Platykurtic）。

3. 若矩母函数在零点邻域内存在，定义累积量生成函数（Cumulant Generating Function）$K_X\left(t\right) = \ln\mathbb{E}\left[\mathrm{e}^{tX}\right]$，则第 $n$ 阶累积量（Cumulant）为

$$
\kappa_n = K_X^{\left(n\right)}\left(0\right).
$$ {#eq-stat-cumulants}
:::

对 $K_X\left(t\right)$ 逐阶求导可得前四阶累积量依次为 $\kappa_1 = \mu$、$\kappa_2 = \sigma^2$、$\kappa_3 = \mu_3$ 与 $\kappa_4 = \mu_4 - 3\sigma^4$，可见超额峰度恰为 $\kappa_4 / \kappa_2^2$。累积量之所以在高阶统计理论中至关重要，是因为对独立随机变量 $X, Y$，有 $K_{X+Y}\left(t\right) = K_X\left(t\right) + K_Y\left(t\right)$，故各阶累积量对独立和直接满足可加性。

::: remark
峰度并非单纯描述密度峰顶的尖锐程度，而是对远离均值的极端观测高度敏感。在金融资产收益率分析中，实证分布普遍呈现显著正超额峰度与厚尾特征，若直接套用正态假设将系统性地低估极端风险。
:::

### 变量关系、数据变换与经验分布函数

研究成对观测 $\left(x_1, y_1\right), \dots, \left(x_n, y_n\right)$ 之间的相依结构时，最经典的度量是样本协方差与皮尔逊（Pearson）线性相关系数：

$$
s_{xy} = \frac{1}{n - 1}\sum_{i=1}^{n}\left(x_i - \overline{x}\right)\left(y_i - \overline{y}\right), \qquad r_{xy} = \frac{s_{xy}}{s_x s_y}.
$$ {#eq-stat-cov-corr}

由柯西–施瓦茨不等式可知 $\left\lvert r_{xy} \right\rvert \leq 1$，且 $\left\lvert r_{xy} \right\rvert = 1$ 当且仅当散点严格落在一条非水平非垂直的直线上。然而 Pearson 相关系数只捕捉线性关联；若变量间存在非线性单调关系，应改用基于排序名次的斯皮尔曼（Spearman）秩相关系数或基于一致/不一致样本对比例的肯德尔（Kendall）$\tau$ 系数。若需在剔除混杂变量 $Z$ 的线性影响后衡量 $X$ 与 $Y$ 的净关联，则采用偏相关系数；而要刻画任意非线性统计依赖，则需借助信息论中的互信息 $I\left(X; Y\right)$（见@ref(sec-stat-slt)）。需要牢记，零相关并不意味着统计独立，统计相关亦不能直接推出因果关系。

在正式建模之前，探索性数据分析（Exploratory Data Analysis，EDA）通常会对原始变量实施尺度标准化或分布变换：Z-score 标准化 $z = \left(x - \overline{x}\right)/s$ 消除量纲差异；最小最大归一化将数据线性映射至 $\left[0, 1\right]$；稳健缩放利用中位数与 $\operatorname{IQR}$ 削弱异常值干扰；对数变换与 Box–Cox 幂变换则用于缓解右偏并稳定方差；Q-Q 图（Quantile–Quantile Plot）通过将样本分位数与理论分位数逐点对照，直观诊断分布偏离正态或厚尾的程度。

作为连接描述性统计与非参数推断的基石，样本的完整经验信息可以凝练为经验分布函数。

::: definition {#def-stat-ecdf title="经验分布函数（Empirical CDF）"}
给定样本 $X_1, \dots, X_n$，经验分布函数（Empirical Cumulative Distribution Function）定义为

$$
\widehat{F}_n\left(x\right) = \frac{1}{n}\sum_{i=1}^{n}\mathbf{1}_{\left\{X_i \leq x\right\}}, \qquad x \in \RR.
$$ {#eq-stat-ecdf}
:::

对任意固定 $x \in \RR$，若样本独立同分布于 $F$，则 $n\widehat{F}_n\left(x\right) \sim \operatorname{Binomial}\left(n, F\left(x\right)\right)$，故 $\mathbb{E}\left[\widehat{F}_n\left(x\right)\right] = F\left(x\right)$ 且 $\operatorname{Var}\left(\widehat{F}_n\left(x\right)\right) = F\left(x\right)\left(1 - F\left(x\right)\right)/n$。更深刻地，Glivenko–Cantelli 定理表明 $\sup_{x \in \RR}\left\lvert \widehat{F}_n\left(x\right) - F\left(x\right) \right\rvert \xrightarrow{\mathrm{a.s.}} 0$，即经验分布函数一致几乎必然收敛于真实总体分布函数[@wasserman-aos]。

## 抽样理论 {#sec-stat-sampling-theory}

抽样理论（Sampling Theory）研究如何从总体（Population）中获取具有统计代表性的样本（Sample），并严格区分总体特征与样本计算结果。

### 总体、样本与统计量

在概率模型视角下，总体常被抽象为一个概率分布 $F$（或分布族 $\left\{F_\theta : \theta \in \Theta\right\}$），而容量为 $n$ 的简单随机样本是独立同分布于 $F$ 的随机向量 $\left(X_1, \dots, X_n\right)$。描述总体分布的未知常数称为参数（Parameter，如 $\mu, \sigma^2, p, \rho$）；仅由样本与已知常数构造、不含任何未知参数的可测函数 $T = T\left(X_1, \dots, X_n\right)$ 称为统计量（Statistic）。用于估计未知参数的统计量称为估计量（Estimator，是随机变量），其在具体观测数据 $\left(x_1, \dots, x_n\right)$ 上的取值称为估计值（Estimate，是确定数值）。总体参数与常见样本统计量的对应关系汇总于@ref(tab-stat-pop-sample)。

::: table {#tab-stat-pop-sample caption="总体参数与对应样本统计量"}
| **总体参数** | **样本统计量** |
| --- | --- |
| 总体均值 $\mu$ | 样本均值 $\overline{X}$ |
| 总体方差 $\sigma^2$ | 样本方差 $S^2$ |
| 总体标准差 $\sigma$ | 样本标准差 $S$ |
| 总体相关系数 $\rho$ | 样本相关系数 $r$ |
| 总体比例 $p$ | 样本比例 $\hat{p}$ |
| 总体分布函数 $F\left(x\right)$ | 经验分布函数 $\widehat{F}_n\left(x\right)$ |
:::

### 抽样方法与偏差来源

在有限总体调查与蒙特卡洛计算中，常用的抽样机制各有适用场景：简单随机抽样（Simple Random Sampling）保证等容量样本组合被等概率抽中；系统抽样（Systematic Sampling）随机确定起点后按固定步长抽取；分层抽样（Stratified Sampling）先按同质属性将总体分层再于层内抽样，能显著降低估计方差；整群抽样（Cluster Sampling）与多阶段抽样（Multistage Sampling）常用于地理分散的大规模调查以降低实施成本；方便抽样（Convenience Sampling）虽易于获取数据，却往往破坏概率抽样前提；而在计算统计中，重要性抽样（Importance Sampling）从易于采样的提议分布抽样并乘以似然比权重，以估计目标分布下的高维期望或稀有事件概率。

统计推断的误差可分为两类截然不同的成分：一是抽样误差（Sampling Error），源自有限随机抽样固有的随机波动，通常随样本量增大以 $O\left(n^{-1/2}\right)$ 减小；二是系统性偏差（Systematic Bias），包括抽样偏差、选择偏差（Selection Bias）、仅观察存活个体而忽略淘汰者的幸存者偏差（Survivorship Bias）、无应答偏差（Non-response Bias）、测量误差（Measurement Error），以及反复在同一历史数据上筛选模式导致的数据窥探偏差（Data Snooping Bias）。

::: remark
增大样本容量能够有效压缩随机抽样误差，但无法自动消除由抽样机制缺陷或选择机制失真引起的系统性偏差。一个容量庞大却存在严重选择偏差的样本，只会以极高的置信度收敛到错误的数值。
:::

## 抽样分布与极限理论 {#sec-stat-sampling-dist}

由于样本 $\left(X_1, \dots, X_n\right)$ 是随机向量，任何统计量 $T\left(X_1, \dots, X_n\right)$ 本身都是随机变量。在重复抽样意义下，$T$ 所服从的概率分布称为抽样分布（Sampling Distribution）。准确刻画统计量的精确或渐近抽样分布，是构造置信区间与假设检验的数学前提。

### 样本均值的大样本行为

设 $X_1, \dots, X_n \iid F$，总体均值与有限方差分别为 $\mu$ 与 $\sigma^2$。由期望的线性性与独立随机变量之和的方差可加性，直接可得

$$
\mathbb{E}\left[\overline{X}\right] = \mu, \qquad \operatorname{Var}\left(\overline{X}\right) = \frac{\sigma^2}{n}.
$$ {#eq-stat-xbar-moments}

在样本量趋于无穷时，《概率论》建立的大数定律（@ref(math-probability::thm-prob-lln)）与中心极限定理（@ref(math-probability::thm-prob-clt)）共同主宰着样本均值的渐近行为[@durrett-probability; @wasserman-aos]。

::: theorem {#thm-stat-lln-clt title="大数定律与中心极限定理（统计形式）"}
设 $X_1, X_2, \dots$ 为独立同分布随机变量序列。

1. 若 $\mathbb{E}\left[\left\lvert X_1 \right\rvert\right] < \infty$ 且 $\mu = \mathbb{E}\left[X_1\right]$，则样本均值 $\displaystyle \overline{X}_n = \frac{1}{n}\sum_{i=1}^n X_i$ 满足弱大数定律 $\overline{X}_n \xrightarrow{\PP} \mu$ 与强大数定律 $\overline{X}_n \xrightarrow{\mathrm{a.s.}} \mu$。

2. 若进一步有有限非零方差 $\sigma^2 = \operatorname{Var}\left(X_1\right) \in \left(0, \infty\right)$，则标准化样本均值依分布收敛于标准正态分布：

$$
\frac{\sqrt{n}\left(\overline{X}_n - \mu\right)}{\sigma} \xrightarrow{d} \mathcal{N}\left(0, 1\right).
$$ {#eq-stat-clt}
:::

大数定律保证了样本均值作为总体均值估计量的一致性，告诉我们它最终收敛到何处；中心极限定理则刻画了 $\overline{X}_n - \mu$ 以 $n^{-1/2}$ 的尺度围绕零点作高斯涨落的普适规律。例如，即使总体为非正态的均匀分布 $U\left(0, 1\right)$（$\mu = 1/2, \sigma^2 = 1/12$），当 $n$ 增至 $30$ 左右时，$\overline{X}_n$ 的分布已与 $\mathcal{N}\left(1/2, 1/\left(12n\right)\right)$ 极为贴近。

### 正态总体下的三大抽样分布：chi-squared、t 与 F 分布

当样本容量有限且总体服从正态分布 $X_1, \dots, X_n \iid \mathcal{N}\left(\mu, \sigma^2\right)$ 时，我们可以脱离大样本近似，获得精确的有限样本抽样分布。首先定义卡方分布：若 $Z_1, \dots, Z_k \iid \mathcal{N}\left(0, 1\right)$，则平方和 $\displaystyle U = \sum_{i=1}^{k} Z_i^2$ 服从自由度为 $k$ 的卡方分布（Chi-squared Distribution），记作 $U \sim \chi_k^2$。它等价于 $\operatorname{Gamma}\left(k/2, 1/2\right)$ 分布（速率参数化），具有均值 $k$ 与方差 $2k$，且独立卡方变量之和仍服从自由度相加的卡方分布。

正态抽样理论的核心基石是样本均值与样本方差的联合结构定理，其证明展现了线性代数正交变换在数理统计中的优美威力。

::: theorem {#thm-stat-chisq title="正态总体的抽样分布定理（Fisher 定理）"}
设 $X_1, \dots, X_n \iid \mathcal{N}\left(\mu, \sigma^2\right)$（$n \geq 2$），$\overline{X}$ 与 $S^2$ 分别为样本均值与样本方差。则：

1. $\overline{X} \sim \mathcal{N}\left(\mu, \sigma^2 / n\right)$；

2. $\overline{X}$ 与 $S^2$ 相互独立；

3. 标准化样本方差服从自由度为 $n - 1$ 的卡方分布：

$$
\frac{\left(n - 1\right)S^2}{\sigma^2} \sim \chi_{n-1}^2.
$$ {#eq-stat-chisq}
:::

::: proof
令 $Z_i = \left(X_i - \mu\right)/\sigma$，则随机向量 $\mathbf{Z} = \left(Z_1, \dots, Z_n\right)^{\mathsf{T}} \sim \mathcal{N}_n\left(\mathbf{0}, \mathbf{I}_n\right)$，且 $\overline{X} = \mu + \sigma \overline{Z}$、$\displaystyle \left(n - 1\right)S^2/\sigma^2 = \sum_{i=1}^n \left(Z_i - \overline{Z}\right)^2$。

  构造一个 $n \times n$ 实正交矩阵 $\mathbf{H}$（例如 Helmert 正交矩阵），使其第一行为单位向量 $\mathbf{h}_1^{\mathsf{T}} = \left(\frac{1}{\sqrt{n}}, \dots, \frac{1}{\sqrt{n}}\right)$，其余 $n - 1$ 行 $\mathbf{h}_2^{\mathsf{T}}, \dots, \mathbf{h}_n^{\mathsf{T}}$ 为 $\mathbf{h}_1$ 正交补空间的任意一组标准正交基。令 $\mathbf{Y} = \mathbf{H}\mathbf{Z}$。因为 $\mathbf{H}$ 正交（$\mathbf{H}\mathbf{H}^{\mathsf{T}} = \mathbf{I}_n$），标准多元正态分布具有正交旋转不变性：$\mathbf{Y}$ 的均值向量为 $\mathbf{0}$，协方差矩阵为 $\mathbf{H}\mathbf{I}_n\mathbf{H}^{\mathsf{T}} = \mathbf{I}_n$，从而分量 $Y_1, Y_2, \dots, Y_n \iid \mathcal{N}\left(0, 1\right)$。

  直接计算第一分量得 $Y_1 = \mathbf{h}_1^{\mathsf{T}} \mathbf{Z} = \sqrt{n}\overline{Z}$，故 $\overline{X} = \mu + \frac{\sigma}{\sqrt{n}}Y_1 \sim \mathcal{N}\left(\mu, \sigma^2/n\right)$，证毕 (1)。进一步，正交变换保持欧氏范数不变，即 $\displaystyle \sum_{i=1}^n Y_i^2 = \left\lVert \mathbf{Y} \right\rVert_2^2 = \left\lVert \mathbf{Z} \right\rVert_2^2 = \sum_{i=1}^n Z_i^2$。结合@ref(eq-stat-ss-identity)（对 $Z_i$ 应用，$\mu_Z = 0$），有

$$
\begin{aligned}
\frac{\left(n - 1\right)S^2}{\sigma^2} &= \sum_{i=1}^{n}\left(Z_i - \overline{Z}\right)^2 \\
  &= \sum_{i=1}^{n} Z_i^2 - n\overline{Z}^2 \\
  &= \sum_{i=1}^{n} Y_i^2 - Y_1^2 \\
  &= \sum_{i=2}^{n} Y_i^2.
\end{aligned}
$$ {numbered=false}

  由此立见：$\overline{X}$ 仅是 $Y_1$ 的函数，而 $S^2$ 仅是 $\left(Y_2, \dots, Y_n\right)$ 的函数。因为 $Y_1$ 与 $\left(Y_2, \dots, Y_n\right)$ 相互独立，故 $\overline{X}$ 与 $S^2$ 相互独立，证毕 (2)；同时 $\displaystyle \sum_{i=2}^n Y_i^2$ 是 $n - 1$ 个独立标准正态随机变量的平方和，故服从 $\chi_{n-1}^2$ 分布，证毕 (3)。
:::

实际上，样本均值与样本方差的独立性是正态分布的特征性质（Geary 定理）：在有限方差的独立同分布样本中，$\overline{X}$ 与 $S^2$ 独立当且仅当总体服从正态分布。

当总体方差 $\sigma^2$ 未知时，用样本标准差 $S$ 替代 $\sigma$ 标准化样本均值，便得到统计推断中最常用的 $t$ 分布。

::: definition {#def-stat-t-f-dist title="Student's t 分布与 F 分布"}
1. 设 $Z \sim \mathcal{N}\left(0, 1\right)$ 与 $U \sim \chi_\nu^2$ 相互独立，则随机变量

$$
T = \frac{Z}{\sqrt{U / \nu}}
$$ {#eq-stat-t-def}

服从自由度为 $\nu$ 的 Student's $t$ 分布，记作 $T \sim t_\nu$。

2. 设 $U \sim \chi_{d_1}^2$ 与 $V \sim \chi_{d_2}^2$ 相互独立，则随机变量

$$
F = \frac{U / d_1}{V / d_2}
$$ {#eq-stat-f-dist}

服从第一自由度为 $d_1$、第二自由度为 $d_2$ 的 $F$ 分布，记作 $F \sim F_{d_1, d_2}$。
:::

结合@ref(thm-stat-chisq) 与@ref(def-stat-t-f-dist)，立得正态总体均值与双总体方差比较的精确抽样分布。

::: corollary {#cor-stat-t-f-sampling title="正态样本的 t 统计量与 F 统计量"}
1. 若 $X_1, \dots, X_n \iid \mathcal{N}\left(\mu, \sigma^2\right)$（$n \geq 2$），则

$$
T = \frac{\overline{X} - \mu}{S / \sqrt{n}} \sim t_{n-1}.
$$ {#eq-stat-t-dist}

2. 若 $X_1, \dots, X_{n_1} \iid \mathcal{N}\left(\mu_1, \sigma_1^2\right)$ 与 $Y_1, \dots, Y_{n_2} \iid \mathcal{N}\left(\mu_2, \sigma_2^2\right)$ 相互独立，其样本方差分别为 $S_1^2, S_2^2$，则

$$
\frac{S_1^2 / \sigma_1^2}{S_2^2 / \sigma_2^2} \sim F_{n_1 - 1,\, n_2 - 1}.
$$ {#eq-stat-f-ratio}
:::

::: proof
对 (1)，记 $Z = \frac{\overline{X} - \mu}{\sigma/\sqrt{n}} \sim \mathcal{N}\left(0, 1\right)$ 与 $U = \frac{\left(n - 1\right)S^2}{\sigma^2} \sim \chi_{n-1}^2$。由@ref(thm-stat-chisq) 知 $Z$ 与 $U$ 相互独立，直接化简比值即得

$$
\begin{aligned}
\frac{Z}{\sqrt{U / \left(n - 1\right)}} &= \frac{\left(\overline{X} - \mu\right) / \left(\sigma/\sqrt{n}\right)}{\sqrt{S^2 / \sigma^2}} \\
  &= \frac{\overline{X} - \mu}{S / \sqrt{n}} \\
  &\sim t_{n-1}.
\end{aligned}
$$ {numbered=false}

  对 (2)，由独立样本假设知 $U = \left(n_1 - 1\right)S_1^2/\sigma_1^2 \sim \chi_{n_1 - 1}^2$ 与 $V = \left(n_2 - 1\right)S_2^2/\sigma_2^2 \sim \chi_{n_2 - 1}^2$ 相互独立，代入@ref(def-stat-t-f-dist) 即得@ref(eq-stat-f-ratio)。
:::

由于分母 $S$ 引入了额外的随机性，$t_\nu$ 分布关于零点对称但比标准正态分布具有更厚的尾部（例如 $\nu = 1$ 时退化为不存在数学期望的柯西分布；$\nu > 2$ 时方差为 $\nu/\left(\nu - 2\right) > 1$）。随着自由度 $\nu \to \infty$，由大数定律知 $U/\nu \xrightarrow{\PP} 1$，再由 Slutsky 定理可知 $t_\nu \xrightarrow{d} \mathcal{N}\left(0, 1\right)$。类似地，若 $T \sim t_\nu$，则 $T^2 = Z^2 / \left(U/\nu\right) \sim F_{1, \nu}$，这一联系在方差分析与线性回归的 $t$ 检验和 $F$ 检验等价性中反复出现。在查表与构造双侧置信区间时，记分布的上 $\alpha$ 分位点满足 $\PP\left(X > q_\alpha\right) = \alpha$，则 $t$ 分布的对称性与 $F$ 分布的倒数性（$F \sim F_{d_1, d_2} \implies 1/F \sim F_{d_2, d_1}$）给出两条常用换算恒等式：

$$
t_{1-\alpha}\left(\nu\right) = -t_\alpha\left(\nu\right), \qquad F_{1-\alpha}\left(d_1, d_2\right) = \frac{1}{F_\alpha\left(d_2, d_1\right)}.
$$ {numbered=false}

除正态均值与方差统计量外，在可靠性工程、极值分析与非参数统计中还频繁研究样本排序后得到的次序统计量分布。

::: proposition {#prop-stat-order-dist title="次序统计量的精确分布"}
设 $X_1, \dots, X_n$ 为来自连续型总体（分布函数 $F\left(x\right)$、概率密度 $f\left(x\right)$）的简单随机样本，将其从小到大排为次序统计量 $X_{\left(1\right)} \leq X_{\left(2\right)} \leq \dots \leq X_{\left(n\right)}$。则：

1. **最大与最小次序统计量**：

$$
F_{\left(n\right)}\left(x\right) = \left[F\left(x\right)\right]^n, \qquad f_{\left(n\right)}\left(x\right) = n\left[F\left(x\right)\right]^{n-1} f\left(x\right),
$$ {numbered=false}

$$
F_{\left(1\right)}\left(x\right) = 1 - \left[1 - F\left(x\right)\right]^n, \qquad f_{\left(1\right)}\left(x\right) = n\left[1 - F\left(x\right)\right]^{n-1} f\left(x\right).
$$ {numbered=false}

2. **一般第 $k$ 次序统计量（$1 \leq k \leq n$）**：由事件 $\left\{X_{\left(k\right)} \leq x\right\}$ 等价于至少有 $k$ 个样本不超过 $x$，得其分布函数与概率密度为

$$
\begin{aligned}
F_{\left(k\right)}\left(x\right) &= \sum_{j=k}^{n} \binom{n}{j} \left[F\left(x\right)\right]^j \left[1 - F\left(x\right)\right]^{n-j}, \\
f_{\left(k\right)}\left(x\right) &= \frac{n!}{\left(k - 1\right)!\left(n - k\right)!}\left[F\left(x\right)\right]^{k-1}\left[1 - F\left(x\right)\right]^{n-k} f\left(x\right).
\end{aligned}
$$ {#eq-stat-order-pdf}
:::

