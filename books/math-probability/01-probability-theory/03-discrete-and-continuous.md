---
id: ch-prob-distributions
title: "离散与连续概率分布族"
---

# 离散与连续概率分布族

特定随机生成机制往往对应着具有解析结构的标准概率分布族。本章系统梳理概率论与统计推断中最核心的离散概率分布、连续概率分布、厚尾分布与极值分布，阐明其生成机制、数字特征与尾部行为[@ross-probability; @casella-berger]。

## 离散概率分布 {#sec-prob-discrete}

离散概率分布刻画计数、试验结果类别与等待试验次数等离散随机现象。

### 伯努利分布、二项分布与多项分布

最基本的离散随机模型是仅含成功（$1$）与失败（$0$）两种结果的单次试验。若随机变量 $X$ 以概率 $p \in \left[0, 1\right]$ 取值 $1$、以概率 $1 - p$ 取值 $0$，则称 $X$ 服从参数为 $p$ 的伯努利分布（Bernoulli Distribution），记作 $X \sim \operatorname{Bernoulli}\left(p\right)$，其概率质量函数与数字特征为

$$
p_X\left(x\right) = p^x \left(1 - p\right)^{1 - x} \quad \left(x \in \left\{0, 1\right\}\right), \qquad \mathbb{E}\left[X\right] = p, \qquad \operatorname{Var}\left(X\right) = p\left(1 - p\right).
$$ {#eq-prob-bernoulli}

将 $n$ 次相互独立的 $\operatorname{Bernoulli}\left(p\right)$ 试验结果相加，设 $\displaystyle X = \sum_{i=1}^n X_i$ 表示总成功次数，则称 $X$ 服从二项分布（Binomial Distribution），记作 $X \sim \operatorname{Binomial}\left(n, p\right)$：

$$
\mathbb{P}\left(X = k\right) = \binom{n}{k} p^k \left(1 - p\right)^{n - k} \quad \left(k = 0, 1, \dots, n\right), \qquad \mathbb{E}\left[X\right] = n p, \qquad \operatorname{Var}\left(X\right) = n p\left(1 - p\right).
$$ {#eq-prob-binomial}

利用示性变量分解与期望、方差的可加性，无需展开复杂组合级数即可立刻得出 $\displaystyle \mathbb{E}\left[X\right] = \sum_{i=1}^n \mathbb{E}\left[X_i\right] = n p$ 与 $\displaystyle \operatorname{Var}\left(X\right) = \sum_{i=1}^n \operatorname{Var}\left(X_i\right) = n p\left(1 - p\right)$。

若单次试验共有 $K$ 个互斥类别且出现概率满足 $p_k \geq 0$、$\displaystyle \sum_{k=1}^K p_k = 1$，则单次试验结果服从类别分布（Categorical Distribution）$\operatorname{Categorical}\left(p_1, \dots, p_K\right)$；重复独立进行 $n$ 次类别试验，各类别出现次数组成的随机向量 $\left(X_1, \dots, X_K\right)$ 服从多项分布（Multinomial Distribution）$\operatorname{Multinomial}\left(n; p_1, \dots, p_K\right)$：

$$
\mathbb{P}\left(X_1 = x_1, \dots, X_K = x_K\right) = \frac{n!}{x_1! \cdots x_K!} \prod_{i=1}^K p_i^{x_i}, \qquad \sum_{i=1}^K x_i = n.
$$ {#eq-prob-multinomial}

每个边缘分量 $X_i \sim \operatorname{Binomial}\left(n, p_i\right)$ 满足 $\mathbb{E}\left[X_i\right] = n p_i$、$\operatorname{Var}\left(X_i\right) = n p_i\left(1 - p_i\right)$；由于总和受约束 $\displaystyle \sum_{i=1}^K X_i = n$，不同类别计数呈负相关：$\operatorname{Cov}\left(X_i, X_j\right) = -n p_i p_j$（$i \neq j$）。

### 几何分布、负二项分布与超几何分布

在独立重复的 $\operatorname{Bernoulli}\left(p\right)$ 试验（$0 < p \leq 1$）中，记首次获得成功所需的总试验次数为 $X$，则称 $X$ 服从几何分布（Geometric Distribution），记作 $X \sim \operatorname{Geometric}\left(p\right)$：

$$
\mathbb{P}\left(X = k\right) = \left(1 - p\right)^{k - 1} p \quad \left(k = 1, 2, \dots\right), \qquad \mathbb{E}\left[X\right] = \frac{1}{p}, \qquad \operatorname{Var}\left(X\right) = \frac{1 - p}{p^2}.
$$ {#eq-prob-geometric}

::: proposition {#prop-prob-geom-memoryless title="几何分布的无记忆性"}
设 $X \sim \operatorname{Geometric}\left(p\right)$，则对任意正整数 $m, n \in \NN^+$，均有

$$
\mathbb{P}\left(X > m + n \mid X > m\right) = \mathbb{P}\left(X > n\right).
$$ {#eq-prob-geom-memoryless}

  反之，几何分布是支撑于 $\NN^+$ 上唯一具有无记忆性的离散分布。
:::

::: proof
事件 $\left\{X > k\right\}$ 等价于前 $k$ 次独立试验全部失败，故 $\mathbb{P}\left(X > k\right) = \left(1 - p\right)^k$。按条件概率定义有

$$
\begin{aligned}
\mathbb{P}\left(X > m + n \mid X > m\right) &= \frac{\mathbb{P}\left(X > m + n\right)}{\mathbb{P}\left(X > m\right)} \\
  &= \frac{\left(1 - p\right)^{m + n}}{\left(1 - p\right)^m} \\
  &= \left(1 - p\right)^n \\
  &= \mathbb{P}\left(X > n\right).
\end{aligned}
$$ {numbered=false}

  反之，若 $\NN^+$ 上随机变量 $X$ 满足@ref(eq-prob-geom-memoryless)，记 $q = \mathbb{P}\left(X > 1\right) \in \left[0, 1\right)$，由归纳法立得 $\mathbb{P}\left(X > k\right) = q^k$，从而 $\mathbb{P}\left(X = k\right) = \mathbb{P}\left(X > k - 1\right) - \mathbb{P}\left(X > k\right) = q^{k - 1}\left(1 - q\right)$，即 $X \sim \operatorname{Geometric}\left(1 - q\right)$。
:::

若将等待目标推广为获得第 $r$ 次成功所需的总试验次数 $X$（$k \geq r$），则 $X$ 等价于 $r$ 个独立同分布 $\operatorname{Geometric}\left(p\right)$ 变量之和，服从负二项分布（Negative Binomial Distribution）$\operatorname{NegBin}\left(r, p\right)$：

$$
\mathbb{P}\left(X = k\right) = \binom{k - 1}{r - 1} p^r \left(1 - p\right)^{k - r}, \qquad \mathbb{E}\left[X\right] = \frac{r}{p}, \qquad \operatorname{Var}\left(X\right) = \frac{r\left(1 - p\right)}{p^2}.
$$ {#eq-prob-negbin}

::: remark
部分统计文献将负二项分布定义为第 $r$ 次成功之前的失败次数 $Y = X - r \in \NN$，此时 $\mathbb{E}\left[Y\right] = r\left(1 - p\right)/p$，而方差不变。使用时需留意具体参数化约定。
:::

上述分布均建立在有放回或独立试验假设之上。对于有限总体无放回抽样：设总体共含 $N$ 个个体，其中 $K$ 个具有目标属性，不放回随机抽取 $n$ 个，则样本中目标个体数 $X$ 服从超几何分布（Hypergeometric Distribution）$\operatorname{Hypergeom}\left(N, K, n\right)$：

$$
\mathbb{P}\left(X = k\right) = \frac{\binom{K}{k}\binom{N - K}{n - k}}{\binom{N}{n}}, \qquad \mathbb{E}\left[X\right] = n \frac{K}{N}, \qquad \operatorname{Var}\left(X\right) = n \frac{K}{N}\left(1 - \frac{K}{N}\right)\frac{N - n}{N - 1}.
$$ {#eq-prob-hypergeom}

与二项分布相比，方差中多出的有限总体修正因子 $\left(N - n\right)/\left(N - 1\right) \leq 1$ 反映了不放回抽样引入的负相关性；当 $N \to \infty$ 且 $K/N \to p$ 时，超几何分布逐点收敛至 $\operatorname{Binomial}\left(n, p\right)$。

### 泊松分布与泊松极限定理

泊松分布（Poisson Distribution）刻画给定时间或空间范围内以恒定平均速率 $\lambda > 0$ 独立发生的稀有随机事件总次数，记作 $X \sim \operatorname{Poisson}\left(\lambda\right)$：

$$
\mathbb{P}\left(X = k\right) = \frac{\lambda^k \mathrm{e}^{-\lambda}}{k!} \quad \left(k = 0, 1, 2, \dots\right), \qquad \mathbb{E}\left[X\right] = \operatorname{Var}\left(X\right) = \lambda.
$$ {#eq-prob-poisson}

泊松分布与二项分布之间存在经典的稀有事件逼近关系。

::: theorem {#thm-prob-poisson-limit title="泊松极限定理（Poisson Limit Theorem）"}
设 $X_n \sim \operatorname{Binomial}\left(n, p_n\right)$。若当 $n \to \infty$ 时有 $n p_n \to \lambda > 0$，则对任意固定的 $k \in \NN$，

$$
\lim_{n \to \infty} \mathbb{P}\left(X_n = k\right) = \frac{\lambda^k \mathrm{e}^{-\lambda}}{k!}.
$$ {#eq-prob-poisson-limit}
:::

::: proof
令 $\lambda_n = n p_n$，则 $\lambda_n \to \lambda$ 且 $p_n = \lambda_n / n \to 0$。对固定的 $k \in \NN$ 与充分大的 $n \geq k$，展开二项概率质量函数：

$$
\begin{aligned}
\mathbb{P}\left(X_n = k\right) &= \frac{n\left(n - 1\right)\cdots\left(n - k + 1\right)}{k!} \left(\frac{\lambda_n}{n}\right)^k \left(1 - \frac{\lambda_n}{n}\right)^{n - k} \\
  &= \frac{\lambda_n^k}{k!} \prod_{j=0}^{k-1}\left(1 - \frac{j}{n}\right) \cdot \left(1 - \frac{\lambda_n}{n}\right)^n \left(1 - \frac{\lambda_n}{n}\right)^{-k}.
\end{aligned}
$$ {numbered=false}

  当 $n \to \infty$ 时，$\lambda_n^k \to \lambda^k$，有限乘积 $\displaystyle \prod_{j=0}^{k-1}\left(1 - j/n\right) \to 1$，$\left(1 - \lambda_n / n\right)^{-k} \to 1$，同时由重要极限有 $\left(1 - \lambda_n / n\right)^n = \exp\left(n\ln\left(1 - \lambda_n / n\right)\right) \to \mathrm{e}^{-\lambda}$。将四项极限相乘即证@ref(eq-prob-poisson-limit)。
:::

典型离散分布（二项、泊松与几何分布）的概率质量函数形态如@ref(fig-prob-discrete)所示，主要离散分布的支撑集与数字特征汇总于@ref(tab-prob-discrete-dists)。此外，在细分应用中还会遇到离散均匀分布（等概率整数采样）、泊松二项分布（不同成功概率的独立伯努利之和）、Beta–二项分布（分层计数模型）、斯凯拉姆分布（两独立泊松变量之差）、零膨胀泊松分布（含额外零点的计数数据）以及齐普夫分布（词频与幂律排名建模）。

![常见离散概率分布（二项分布、泊松分布与几何分布）的概率质量函数对比](../assets/figures/prob_discrete_dists.png) {#fig-prob-discrete caption="常见离散概率分布（二项分布、泊松分布与几何分布）的概率质量函数对比"}

::: table {#tab-prob-discrete-dists caption="常见离散概率分布的核心特征对照"}
| **分布族** | **支撑集** | **均值 / 方差** | **核心生成机制与性质** |
| --- | --- | --- | --- |
| $\operatorname{Bernoulli}\left(p\right)$ | $\left\{0, 1\right\}$ | $p$,  $p\left(1 - p\right)$ | 单次二值随机试验基础单元 |
| $\operatorname{Binomial}\left(n, p\right)$ | $\left\{0, \dots, n\right\}$ | $n p$,  $n p\left(1 - p\right)$ | $n$ 次独立伯努利试验成功总数 |
| $\operatorname{Geometric}\left(p\right)$ | $\NN^+$ | $1/p$,  $\left(1 - p\right)/p^2$ | 首次成功所需次数、离散无记忆性 |
| $\operatorname{NegBin}\left(r, p\right)$ | $\left\{r, r + 1, \dots\right\}$ | $r/p$,  $r\left(1 - p\right)/p^2$ | 第 $r$ 次成功所需总试验次数 |
| $\operatorname{Hypergeom}\left(N, K, n\right)$ | 有限整数区间 | $n\frac{K}{N}$,  $n\frac{K}{N}\left(1 - \frac{K}{N}\right)\frac{N - n}{N - 1}$ | 有限总体无放回抽样 |
| $\operatorname{Poisson}\left(\lambda\right)$ | $\NN$ | $\lambda$,  $\lambda$ | 稀有事件计数、均值与方差相等 |
:::

## 连续概率分布、厚尾分布与极值分布 {#sec-prob-continuous}

连续概率分布刻画时间间隔、空间坐标、测量误差、资产收益率与极端损失等连续随机量。

### 均匀分布、正态分布与对数正态分布

区间 $\left[a, b\right]$（$a < b$）上的均匀分布（Uniform Distribution）$X \sim \mathcal{U}\left(a, b\right)$ 具有常数密度 $f\left(x\right) = \frac{1}{b - a}\mathbf{1}_{\left[a, b\right]}\left(x\right)$，其均值与方差分别为 $\mathbb{E}\left[X\right] = \left(a + b\right)/2$ 与 $\operatorname{Var}\left(X\right) = \left(b - a\right)^2 / 12$。标准均匀分布 $U \sim \mathcal{U}\left(0, 1\right)$ 是伪随机数发生器与逆变换采样的源分布。

正态分布（Normal / Gaussian Distribution）是概率论与统计学中最核心的连续分布。称 $X \sim \mathcal{N}\left(\mu, \sigma^2\right)$（$\mu \in \RR, \sigma > 0$），若其概率密度函数为

$$
f\left(x\right) = \frac{1}{\sqrt{2\pi\sigma^2}} \exp\left(-\frac{\left(x - \mu\right)^2}{2\sigma^2}\right), \qquad x \in \RR.
$$ {#eq-prob-normal-pdf}

由经典高斯积分 $\displaystyle \int_{-\infty}^{+\infty} \mathrm{e}^{-z^2 / 2} \dif z = \sqrt{2\pi}$ 可验证@ref(eq-prob-normal-pdf)满足归一化条件。当 $\mu = 0, \sigma = 1$ 时称为标准正态分布 $Z \sim \mathcal{N}\left(0, 1\right)$，其密度与分布函数习惯记为 $\phi\left(z\right)$ 与 $\Phi\left(z\right)$。任意正态变量均可表为仿射变换 $X = \mu + \sigma Z$，由此立得 $\mathbb{E}\left[X\right] = \mu$ 与 $\operatorname{Var}\left(X\right) = \sigma^2$。进一步，配方积分给出其矩生成函数与特征函数：

$$
M_X\left(t\right) = \exp\left(\mu t + \frac{1}{2}\sigma^2 t^2\right), \qquad \varphi_X\left(t\right) = \exp\left(\mathrm{i}\mu t - \frac{1}{2}\sigma^2 t^2\right).
$$ {#eq-prob-normal-mgf-cf}

由特征函数乘积法则立刻推知正态分布对独立线性组合封闭：若 $X_1 \sim \mathcal{N}\left(\mu_1, \sigma_1^2\right)$ 与 $X_2 \sim \mathcal{N}\left(\mu_2, \sigma_2^2\right)$ 独立，则 $a X_1 + b X_2 \sim \mathcal{N}\left(a\mu_1 + b\mu_2, a^2\sigma_1^2 + b^2\sigma_2^2\right)$。正态分布遵循 68–95–99.7 经验法则：落在区间 $\mu \pm \sigma$、$\mu \pm 2\sigma$ 与 $\mu \pm 3\sigma$ 内的概率分别约为 $68.27\%$、$95.45\%$ 与 $99.73\%$。

若正随机变量 $X > 0$ 满足 $\ln X \sim \mathcal{N}\left(\mu, \sigma^2\right)$，则称 $X$ 服从对数正态分布 $\operatorname{LogNormal}\left(\mu, \sigma^2\right)$：

$$
\begin{aligned}
f\left(x\right) &= \frac{1}{x\sigma\sqrt{2\pi}}\exp\left(-\frac{\left(\ln x - \mu\right)^2}{2\sigma^2}\right), \\
\mathbb{E}\left[X\right] &= \mathrm{e}^{\mu + \sigma^2 / 2}, \\
\operatorname{Var}\left(X\right) &= \left(\mathrm{e}^{\sigma^2} - 1\right)\mathrm{e}^{2\mu + \sigma^2}.
\end{aligned}
$$ {#eq-prob-lognormal}

对数正态分布自然产生于大量微小独立正因子的乘积（取对数后适用中心极限定理），广泛用于资产价格几何布朗运动模型与颗粒尺寸建模。

### 指数分布、伽马分布与贝塔分布

指数分布（Exponential Distribution）$X \sim \operatorname{Exponential}\left(\lambda\right)$（$\lambda > 0$）描述齐次泊松过程中相邻两次事件到达的等待时间，其密度、分布函数与数字特征（$x \geq 0$）为

$$
f\left(x\right) = \lambda \mathrm{e}^{-\lambda x}, \qquad F\left(x\right) = 1 - \mathrm{e}^{-\lambda x}, \qquad \mathbb{E}\left[X\right] = \frac{1}{\lambda}, \qquad \operatorname{Var}\left(X\right) = \frac{1}{\lambda^2}.
$$ {#eq-prob-exponential}

指数分布的风险率恒为常数 $h\left(t\right) = \lambda$，反映无老化效应；与几何分布相呼应，它是支撑于 $\left[0, +\infty\right)$ 上唯一具有无记忆性的连续分布：对任意 $s, t \geq 0$，

$$
\mathbb{P}\left(X > s + t \mid X > s\right) = \frac{\mathrm{e}^{-\lambda\left(s + t\right)}}{\mathrm{e}^{-\lambda s}} = \mathrm{e}^{-\lambda t} = \mathbb{P}\left(X > t\right).
$$ {numbered=false}

将指数等待时间推广为等待第 $\alpha$ 次事件到达的累计时间，便得到采用形状–速率参数化的伽马分布（Gamma Distribution）$X \sim \operatorname{Gamma}\left(\alpha, \beta\right)$（$\alpha > 0, \beta > 0, x > 0$）：

$$
f\left(x\right) = \frac{\beta^\alpha}{\Gamma\left(\alpha\right)} x^{\alpha - 1} \mathrm{e}^{-\beta x}, \qquad \mathbb{E}\left[X\right] = \frac{\alpha}{\beta}, \qquad \operatorname{Var}\left(X\right) = \frac{\alpha}{\beta^2},
$$ {#eq-prob-gamma}

其中欧拉伽马函数定义为 $\displaystyle \Gamma\left(\alpha\right) = \int_0^{+\infty} t^{\alpha - 1} \mathrm{e}^{-t} \dif t$，满足递推关系 $\Gamma\left(\alpha + 1\right) = \alpha \Gamma\left(\alpha\right)$ 与 $\Gamma\left(1/2\right) = \sqrt{\pi}$。当 $\alpha = 1$ 时 $\operatorname{Gamma}\left(1, \beta\right) = \operatorname{Exponential}\left(\beta\right)$；当 $\alpha \in \NN^+$ 时亦称爱尔朗分布（Erlang Distribution）。

为了对取值于单位区间 $\left[0, 1\right]$ 的未知概率参数建模，引入贝塔分布（Beta Distribution）$X \sim \operatorname{Beta}\left(\alpha, \beta\right)$（$\alpha, \beta > 0$）：

$$
f\left(x\right) = \frac{x^{\alpha - 1}\left(1 - x\right)^{\beta - 1}}{B\left(\alpha, \beta\right)} \quad \left(0 < x < 1\right), \qquad B\left(\alpha, \beta\right) = \frac{\Gamma\left(\alpha\right)\Gamma\left(\beta\right)}{\Gamma\left(\alpha + \beta\right)},
$$ {#eq-prob-beta}

其均值与方差分别为 $\mathbb{E}\left[X\right] = \frac{\alpha}{\alpha + \beta}$ 与 $\operatorname{Var}\left(X\right) = \frac{\alpha\beta}{\left(\alpha + \beta\right)^2\left(\alpha + \beta + 1\right)}$。特别地，$\operatorname{Beta}\left(1, 1\right) = \mathcal{U}\left(0, 1\right)$；贝塔分布是伯努利分布与二项分布的贝叶斯共轭先验。

### 抽样三大分布：卡方分布、学生 t 分布与 F 分布

正态总体的统计推断自然导出以下三大经典抽样分布[@casella-berger]：

1. 卡方分布（Chi-squared Distribution）：若 $Z_1, \dots, Z_k \iid \mathcal{N}\left(0, 1\right)$，则平方和 $\displaystyle X = \sum_{i=1}^k Z_i^2 \sim \chi_k^2$，称 $k$ 为自由度。事实上 $\chi_k^2 = \operatorname{Gamma}\left(k/2, 1/2\right)$，其密度（$x > 0$）为

$$
f\left(x\right) = \frac{x^{k/2 - 1} \mathrm{e}^{-x / 2}}{2^{k/2} \Gamma\left(k/2\right)}, \qquad \mathbb{E}\left[X\right] = k, \qquad \operatorname{Var}\left(X\right) = 2 k.
$$ {#eq-prob-chi2}

2. 学生 $t$ 分布（Student's $t$-Distribution）：若 $Z \sim \mathcal{N}\left(0, 1\right)$ 与 $V \sim \chi_\nu^2$ 相互独立，则 $T = Z / \sqrt{V / \nu} \sim t_\nu$，其密度、均值与方差为

$$
\begin{aligned}
f\left(t\right) &= \frac{\Gamma\left(\frac{\nu + 1}{2}\right)}{\sqrt{\nu\pi}\,\Gamma\left(\frac{\nu}{2}\right)} \left(1 + \frac{t^2}{\nu}\right)^{-\left(\nu + 1\right)/2}, \\
\mathbb{E}\left[T\right] &= 0 \;\; \left(\nu > 1\right), \\
\operatorname{Var}\left(T\right) &= \frac{\nu}{\nu - 2} \;\; \left(\nu > 2\right).
\end{aligned}
$$ {#eq-prob-t-dist}

  当自由度 $\nu$ 较小时，$t_\nu$ 具有显著厚于正态分布的多项式尾部 $\left\lvert t \right\rvert^{-\left(\nu + 1\right)}$；当 $\nu \to \infty$ 时，由大数定律 $V / \nu \to 1$ 与斯卢茨基定理知 $t_\nu$ 依分布收敛至 $\mathcal{N}\left(0, 1\right)$。

3. $F$ 分布（$F$-Distribution）：若 $U \sim \chi_{d_1}^2$ 与 $V \sim \chi_{d_2}^2$ 相互独立，则 $F = \left(U / d_1\right) / \left(V / d_2\right) \sim F\left(d_1, d_2\right)$，其密度（$x > 0$）与矩为

$$
\begin{aligned}
f\left(x\right) &= \frac{\left(d_1 / d_2\right)^{d_1 / 2} x^{d_1 / 2 - 1}}{B\left(d_1 / 2, d_2 / 2\right)\,\left(1 + d_1 x / d_2\right)^{\left(d_1 + d_2\right)/2}}, \\
\mathbb{E}\left[F\right] &= \frac{d_2}{d_2 - 2} \;\; \left(d_2 > 2\right),
\end{aligned}
$$ {#eq-prob-f-dist}

  且当 $d_2 > 4$ 时 $\operatorname{Var}\left(F\right) = \frac{2 d_2^2 \left(d_1 + d_2 - 2\right)}{d_1 \left(d_2 - 2\right)^2 \left(d_2 - 4\right)}$。显然 $T_\nu^2 \sim F\left(1, \nu\right)$。

### 工程、物理与统计建模中的其他经典连续分布

除上述核心族外，可靠性分析、信号处理、机器学习与统计力学中广泛出现下列连续分布：

- 拉普拉斯分布（Laplace Distribution）：$f\left(x\right) = \frac{1}{2 b} \mathrm{e}^{-\left\lvert x - \mu \right\rvert/b}$，均值 $\mu$、方差 $2 b^2$，对应 $L_1$ 稀疏正则化（Lasso）的先验与差分隐私拉普拉斯机制。
- 逻辑斯蒂分布（Logistic Distribution）：CDF 为平移缩放的 Sigmoid 函数 $F\left(x\right) = \left(1 + \mathrm{e}^{-\left(x - \mu\right)/s}\right)^{-1}$，密度 $f\left(x\right) = \frac{\mathrm{e}^{-\left(x - \mu\right)/s}}{s\left(1 + \mathrm{e}^{-\left(x - \mu\right)/s}\right)^2}$，均值 $\mu$、方差 $\pi^2 s^2 / 3$。
- 威布尔分布（Weibull Distribution，$x \geq 0, k > 0, \lambda > 0$）：$F\left(x\right) = 1 - \mathrm{e}^{-\left(x/\lambda\right)^k}$，$f\left(x\right) = \frac{k}{\lambda}\left(x/\lambda\right)^{k - 1} \mathrm{e}^{-\left(x/\lambda\right)^k}$，风险率 $h\left(x\right) = \frac{k}{\lambda}\left(x/\lambda\right)^{k - 1}$ 随形状参数 $k < 1$、$k = 1$、$k > 1$ 分别呈递减、恒定与递增趋势，广泛用于机械与电子寿命分析。
- 瑞利分布（Rayleigh Distribution）与麦克斯韦–玻尔兹曼分布（Maxwell–Boltzmann Distribution）：二维各向同性零均值高斯向量 $\left(X, Y\right)^{\mathsf{T}} \sim \mathcal{N}\left(\mathbf{0}, \sigma^2 \mathbf{I}_2\right)$ 的模长 $R = \sqrt{X^2 + Y^2}$ 服从瑞利分布，$f\left(r\right) = \frac{r}{\sigma^2} \mathrm{e}^{-r^2 / \left(2\sigma^2\right)}$（$r \geq 0$），均值 $\sigma\sqrt{\pi/2}$、方差 $\frac{4 - \pi}{2}\sigma^2$；三维情形模长 $R = \sqrt{X^2 + Y^2 + Z^2}$ 服从麦克斯韦–玻尔兹曼分布，$f\left(r\right) = \sqrt{\frac{2}{\pi}}\frac{r^2}{\sigma^3} \mathrm{e}^{-r^2 / \left(2\sigma^2\right)}$，刻画理想气体分子的平衡态速率分布。

此外，在专项建模中还常用到三角分布（有界不确定性）、逆伽马分布（正态方差的共轭先验）、逆高斯分布（带漂移布朗运动首达时间）、冯·米塞斯分布（圆周方向统计）以及莱斯分布（非零均值二维高斯向量模长）。

### 厚尾分布与极值分布族

当极端事件发生的概率按多项式而非指数速率衰减时，高斯模型将严重低估尾部风险。柯西分布（Cauchy Distribution）$\operatorname{Cauchy}\left(x_0, \gamma\right)$（$\gamma > 0$）即标准 $t_1$ 分布的位置–尺度族：

$$
f\left(x\right) = \frac{1}{\pi\gamma} \cdot \frac{1}{1 + \left(\left(x - x_0\right)/\gamma\right)^2}, \qquad x \in \RR.
$$ {#eq-prob-cauchy}

由于 $\displaystyle \int_{-\infty}^{+\infty} \left\lvert x \right\rvert f\left(x\right) \dif x = +\infty$，柯西分布的数学期望与方差均不存在；更令人惊异的是，标准柯西分布的特征函数为 $\varphi\left(t\right) = \mathrm{e}^{-\left\lvert t \right\rvert}$，因此 $n$ 个独立同分布标准柯西变量的样本均值 $\overline{X}_n$ 的特征函数为 $\left(\mathrm{e}^{-\left\lvert t \right\rvert/n}\right)^n = \mathrm{e}^{-\left\lvert t \right\rvert}$，即样本均值与单个样本同分布，永远不会向任何常数收敛——这构成了大数定律需要一阶矩有限的经典反例。

帕累托分布（Pareto Distribution）$X \sim \operatorname{Pareto}\left(x_m, \alpha\right)$（$x \geq x_m > 0, \alpha > 0$）是最具代表性的幂律分布：

$$
f\left(x\right) = \frac{\alpha x_m^\alpha}{x^{\alpha + 1}}, \qquad \mathbb{P}\left(X > x\right) = \left(\frac{x_m}{x}\right)^\alpha.
$$ {#eq-prob-pareto}

直接积分可知其 $r$ 阶矩有限当且仅当 $r < \alpha$：当 $\alpha > 1$ 时 $\mathbb{E}\left[X\right] = \frac{\alpha x_m}{\alpha - 1}$，当 $\alpha > 2$ 时 $\operatorname{Var}\left(X\right) = \frac{\alpha x_m^2}{\left(\alpha - 1\right)^2\left(\alpha - 2\right)}$。

在极端气象、水文与金融危机分析中，极值理论（Extreme Value Theory, EVT）通过两大极限定理导出两类统一分布族：

1. 广义极值分布（GEV，用于区块最大值 Block Maxima 建模）：对位置 $\mu \in \RR$、尺度 $\sigma > 0$ 与形状参数 $\xi \in \RR$，在支撑区域 $1 + \xi \left(x - \mu\right)/\sigma > 0$ 上，其 CDF 为

$$
F\left(x\right) = \exp\left(-\left[1 + \xi \frac{x - \mu}{\sigma}\right]^{-1/\xi}\right).
$$ {#eq-prob-gev}

  当 $\xi > 0$ 时称为弗雷歇（Fréchet）型（多项式重尾、无上界）；当 $\xi \to 0$ 时取极限得耿贝尔（Gumbel）型 $F\left(x\right) = \exp\left(-\mathrm{e}^{-\left(x - \mu\right)/\sigma}\right)$（指数型尾部、支撑为 $\RR$）；当 $\xi < 0$ 时称为反向威布尔（Reverse Weibull）型（具有有限右端点上界 $\mu - \sigma/\xi$）。

2. 广义帕累托分布（GPD，用于超阈值峰值 POT 建模）：描述随机变量超过高阈值后的条件超额量，在 $x \geq 0$ 且 $1 + \xi x/\sigma > 0$ 上的 CDF 为

$$
F\left(x\right) = 1 - \left(1 + \xi \frac{x}{\sigma}\right)^{-1/\xi}.
$$ {#eq-prob-gpd}

  当 $\xi \to 0$ 时退化为速率 $1/\sigma$ 的指数分布；当 $\xi < 1$ 时均值为 $\sigma/\left(1 - \xi\right)$；当 $\xi < 1/2$ 时方差为 $\sigma^2 / \left(\left(1 - \xi\right)^2\left(1 - 2\xi\right)\right)$。

正态分布与多项式厚尾分布（$t_3$、柯西）的尾部衰减差异以及贝塔分布随参数演化的形状族如@ref(fig-prob-continuous)所示，核心连续分布的特征归纳于@ref(tab-prob-continuous-dists)。

![标准正态与多项式厚尾分布（t_3、柯西）的尾部对比及贝塔分布形状族](../assets/figures/prob_continuous_dists.png) {#fig-prob-continuous caption="标准正态与多项式厚尾分布（t_3、柯西）的尾部对比及贝塔分布形状族"}

::: table {#tab-prob-continuous-dists caption="常见连续概率分布的支撑集、数字特征与尾部特性对照"}
| **分布族** | **支撑集** | **均值 / 方差** | **尾部特征与核心角色** |
| --- | --- | --- | --- |
| $\mathcal{U}\left(a, b\right)$ | $\left[a, b\right]$ | $\frac{a + b}{2}$,  $\frac{\left(b - a\right)^2}{12}$ | 紧支撑、伪随机数与逆变换基础 |
| $\mathcal{N}\left(\mu, \sigma^2\right)$ | $\RR$ | $\mu$,  $\sigma^2$ | 次高斯轻尾 $\mathrm{e}^{-x^2 / 2}$、CLT 极限 |
| $\operatorname{Exponential}\left(\lambda\right)$ | $\left[0, +\infty\right)$ | $1/\lambda$,  $1/\lambda^2$ | 指数尾、唯一连续无记忆分布 |
| $\operatorname{Gamma}\left(\alpha, \beta\right)$ | $\left(0, +\infty\right)$ | $\alpha/\beta$,  $\alpha/\beta^2$ | 指数尾、等待时间与卡方母族 |
| $\operatorname{Beta}\left(\alpha, \beta\right)$ | $\left[0, 1\right]$ | $\frac{\alpha}{\alpha + \beta}$,  $\frac{\alpha\beta}{\left(\alpha + \beta\right)^2\left(\alpha + \beta + 1\right)}$ | 紧支撑、二项共轭先验与次序统计量 |
| $t_\nu$ | $\RR$ | $0$ ($\nu > 1$),  $\frac{\nu}{\nu - 2}$ ($\nu > 2$) | 多项式尾 $\left\lvert t \right\rvert^{-\left(\nu + 1\right)}$、小样本推断 |
| $\operatorname{Cauchy}\left(x_0, \gamma\right)$ | $\RR$ | 均不存在 | 极厚尾 $x^{-2}$、大数定律经典反例 |
| $\operatorname{Pareto}\left(x_m, \alpha\right)$ | $\left[x_m, +\infty\right)$ | $\frac{\alpha x_m}{\alpha - 1}$ ($\alpha > 1$) | 幂律重尾 $x^{-\alpha}$、仅 $< \alpha$ 阶矩有限 |
:::
