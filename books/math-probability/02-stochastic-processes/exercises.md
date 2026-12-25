---
id: ch-sp-exercises
title: "随机过程综合习题与参考答案"
---

# 随机过程综合习题与参考答案

## 综合习题 {#sec-sp-exercises}

本章收录 120 道随机过程与随机微积分综合习题，按知识体系分为十二个专题，涵盖测度与条件期望、平稳性与随机游走、马尔可夫链、泊松与更新过程、布朗运动与高斯过程、经典连续金融模型、滤过与鞅论、Itô 随机微积分、SDE 数值求解与 PDE 对偶、Girsanov 测度变换与衍生品定价、SPDE 与随机控制，以及数值仿真与综合随机建模。全部题目的参考答案与核心提示默认折叠附于对应习题下方，点击「解答」即可展开核对。除另有说明外，本章约定 $W_t$ 表示标准布朗运动，$\mathcal{F}_t$ 表示相应的自然滤过（必要时作通常增广），$\Phi\left(x\right)$ 表示标准正态分布的累积分布函数，所有随机微分方程默认采用 Itô 形式。

### 概率论与测度论基础

::: exercise {#ex-sp-1 title="概率空间"}
连续抛掷两次公平硬币。

1. 写出样本空间 $\Omega$；
2. 写出完整的 $\sigma$-代数 $\mathcal{F}$（可用幂集表示）；
3. 定义事件 $A$ 为“至少出现一次正面”，计算 $\mathbb{P}\left(A\right)$；
4. 写出第一次抛掷后所生成的 $\sigma$-代数 $\mathcal{F}_1$。
:::

::: solution {fold="closed"}
$\Omega = \left\{\text{HH}, \text{HT}, \text{TH}, \text{TT}\right\}$；$\mathcal{F} = 2^\Omega$，含 $\left\lvert \mathcal{F} \right\rvert = 16$ 个事件；$A = \left\{\text{HH}, \text{HT}, \text{TH}\right\}$，$\mathbb{P}\left(A\right) = 3/4$；$\mathcal{F}_1 = \left\{\emptyset, \Omega, \left\{\text{HH}, \text{HT}\right\}, \left\{\text{TH}, \text{TT}\right\}\right\}$。
:::

::: exercise {#ex-sp-2 title="随机变量与概率测度"}
设随机变量 $X$ 的分布列如下：

| **$X$** | $-2$ | $0$ | $3$ |
| --- | --- | --- | --- |
| **概率** | $0.2$ | $0.5$ | $0.3$ |

  求 $\mathbb{E}\left[X\right]$、$\mathbb{E}\left[X^2\right]$、$\operatorname{Var}\left(X\right)$ 以及 $\mathbb{P}\left(X \geq 0\right)$。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[X\right] = 0.5$，$\mathbb{E}\left[X^2\right] = 3.5$，$\operatorname{Var}\left(X\right) = 3.25$，$\mathbb{P}\left(X \geq 0\right) = 0.8$。
:::

::: exercise {#ex-sp-3 title="条件概率与贝叶斯公式"}
假设某市场存在两种潜在状态：$\mathbb{P}\left(\text{Bull}\right) = 0.6$，$\mathbb{P}\left(\text{Bear}\right) = 0.4$。已知 $\mathbb{P}\left(\text{Up} \mid \text{Bull}\right) = 0.7$，$\mathbb{P}\left(\text{Up} \mid \text{Bear}\right) = 0.3$。求市场上涨的概率，以及在观察到市场上涨之后市场处于牛市状态的条件概率。
:::

::: solution {fold="closed"}
$\mathbb{P}\left(\text{Up}\right) = 0.6 \times 0.7 + 0.4 \times 0.3 = 0.54$；$\mathbb{P}\left(\text{Bull} \mid \text{Up}\right) = 0.42 / 0.54 = 7/9 \approx 0.7778$。
:::

::: exercise {#ex-sp-4 title="条件期望"}
设 $X, Y$ 相互独立且 $X, Y \sim \mathcal{N}\left(0, 1\right)$，令 $Z = 3X + 2Y + 1$。求 $\mathbb{E}\left[Z \mid X\right]$、$\mathbb{E}\left[Z \mid Y\right]$、$\operatorname{Var}\left(Z \mid X\right)$，并利用全期望公式求 $\mathbb{E}\left[Z\right]$。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[Z \mid X\right] = 3X + 1$，$\mathbb{E}\left[Z \mid Y\right] = 2Y + 1$，$\operatorname{Var}\left(Z \mid X\right) = 4$，$\mathbb{E}\left[Z\right] = 1$。
:::

::: exercise {#ex-sp-5 title="全方差公式"}
设 $Y \sim \mathcal{N}\left(0, 2\right)$（第二个参数为方差），且 $X \mid \left(Y = y\right) \sim \mathcal{N}\left(2y, 3\right)$。要求使用全方差公式

$$
\operatorname{Var}\left(X\right) = \mathbb{E}\left[\operatorname{Var}\left(X \mid Y\right)\right] + \operatorname{Var}\left(\mathbb{E}\left[X \mid Y\right]\right)
$$ {numbered=false}

  求 $\mathbb{E}\left[X\right]$ 与 $\operatorname{Var}\left(X\right)$。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[X\right] = 0$，$\operatorname{Var}\left(X\right) = 3 + 4 \times 2 = 11$。
:::

::: exercise {#ex-sp-6 title="勒贝格积分"}
设概率空间为 $\Omega = \left[0, 1\right]$，$\mathcal{F} = \mathcal{B}\left(\left[0, 1\right]\right)$，概率测度为限制在该区间上的勒贝格测度。定义 $X\left(\omega\right) = \omega^2$。求：

1. $X$ 的累积分布函数；
2. $X$ 的概率密度函数；
3. $\mathbb{E}\left[X\right]$（分别从样本空间积分与概率密度积分两个角度计算）；
4. $\operatorname{Var}\left(X\right)$。
:::

::: solution {fold="closed"}
分布函数与密度函数为

$$
F_X\left(x\right) = \begin{cases} 0, & x < 0, \\ \sqrt{x}, & 0 \leq x \leq 1, \\ 1, & x > 1, \end{cases}
  \qquad f_X\left(x\right) = \frac{1}{2\sqrt{x}} \quad \left(0 < x < 1\right).
$$ {numbered=false}

期望与方差为 $\displaystyle \mathbb{E}\left[X\right] = \int_0^1 \omega^2\dif\omega = \int_0^1 \frac{x}{2\sqrt{x}}\dif x = 1/3$，$\operatorname{Var}\left(X\right) = 1/5 - 1/9 = 4/45$。
:::

::: exercise {#ex-sp-7 title="随机变量收敛"}
设 $X_n\left(\omega\right) = \omega^n$（$\omega \in \left[0, 1\right]$），概率测度为 $\left[0, 1\right]$ 上的均匀概率测度。判断 $X_n$ 是否：

1. 几乎必然收敛到 $0$；
2. 依概率收敛到 $0$；
3. 在 $L^1$ 中收敛到 $0$；
4. 在 $L^2$ 中收敛到 $0$；
5. 依分布收敛到 $0$。

要求给出数学证明。
:::

::: solution {fold="closed"}
五种收敛均成立。除零测集 $\left\{1\right\}$ 外 $X_n\left(\omega\right) \to 0$，故几乎必然收敛（从而依概率与依分布收敛）；对任意有限 $p \geq 1$，$\mathbb{E}\left[\left\lvert X_n \right\rvert^p\right] = 1 / \left(n p + 1\right) \to 0$，故在所有 $L^p$ 中收敛。
:::

::: exercise {#ex-sp-8 title="概率收敛与矩收敛的区别"}
定义随机变量序列

$$
X_n = \begin{cases}
      n, & \text{概率为 } 1 / n, \\
      0, & \text{概率为 } 1 - 1 / n.
    \end{cases}
$$ {numbered=false}

  判断 $X_n$ 是否依概率收敛到 $0$，计算 $\displaystyle \lim_{n \to \infty} \mathbb{E}\left[X_n\right]$ 与 $\displaystyle \lim_{n \to \infty} \mathbb{E}\left[X_n^2\right]$，并解释为什么依概率收敛不能保证期望收敛。
:::

::: solution {fold="closed"}
对任意 $\varepsilon > 0$ 有 $\mathbb{P}\left(\left\lvert X_n \right\rvert > \varepsilon\right) = 1 / n \to 0$，故依概率收敛到 $0$；但 $\mathbb{E}\left[X_n\right] = 1$，$\mathbb{E}\left[X_n^2\right] = n \to +\infty$。缺少一致可积性（Uniform Integrability）等控制条件时，依概率收敛不能保证期望收敛。
:::

::: exercise {#ex-sp-9 title="Radon–Nikodym 导数"}
在样本空间 $\Omega = \left\{\omega_1, \omega_2, \omega_3\right\}$ 上定义两种概率测度与随机变量 $X$：

| **结果** | **$\PP$** | **$\QQ$** | **$X$** |
| --- | --- | --- | --- |
| $\omega_1$ | $0.5$ | $0.3$ | $10$ |
| $\omega_2$ | $0.3$ | $0.4$ | $20$ |
| $\omega_3$ | $0.2$ | $0.3$ | $50$ |

  求 $Z = \frac{\mathrm{d} \QQ}{\mathrm{d} \PP}$，并验证 $\EE^{\PP}\left[Z\right] = 1$ 及 $\EE^{\QQ}\left[X\right] = \EE^{\PP}\left[Z X\right]$。
:::

::: solution {fold="closed"}
$Z = \left(3/5, 4/3, 3/2\right)$，验证 $\EE^{\PP}\left[Z\right] = 0.5\left(3/5\right) + 0.3\left(4/3\right) + 0.2\left(3/2\right) = 1$，$\EE^{\QQ}\left[X\right] = \EE^{\PP}\left[Z X\right] = 26$。
:::

::: exercise {#ex-sp-10 title="条件期望与最小均方误差"}
证明对于平方可积随机变量 $X$ 和子 $\sigma$-代数 $\mathcal{G}$，条件期望 $Y^* = \mathbb{E}\left[X \mid \mathcal{G}\right]$ 是优化问题

$$
\min_{Y \in L^2\left(\mathcal{G}\right)} \mathbb{E}\left[\left(X - Y\right)^2\right]
$$ {numbered=false}

  的解；进一步证明正交分解恒等式

$$
\mathbb{E}\left[\left(X - Y\right)^2\right] = \mathbb{E}\left[\left(X - Y^*\right)^2\right] + \mathbb{E}\left[\left(Y^* - Y\right)^2\right],
$$ {numbered=false}

  并思考该结论与线性回归、卡尔曼滤波及机器学习中均方误差损失的联系。
:::

::: solution {fold="closed"}
分解 $X - Y = \left(X - Y^*\right) + \left(Y^* - Y\right)$。由 $\mathbb{E}\left[X - Y^* \mid \mathcal{G}\right] = 0$ 及 $Y^* - Y$ 为 $\mathcal{G}$-可测，交叉项 $\mathbb{E}\left[\left(X - Y^*\right)\left(Y^* - Y\right)\right] = 0$，展开平方即得正交分解（详见@ref(prop-sp-cond-exp-l2)）。这本质上是 $L^2$ 希尔伯特空间上的正交投影，与最小二乘回归、卡尔曼滤波及均方误差最优预测一致。
:::

### 随机过程基础、平稳性与随机游走

::: exercise {#ex-sp-11 title="随机过程分类"}
判断以下过程的时间指标和状态空间分别是离散还是连续，并说明其样本路径特征：

1. 每日股票收盘价；
2. 每小时服务器请求数量；
3. 截至连续时刻 $t$ 的订单累计数量；
4. 布朗粒子的连续位置；
5. 每次抛硬币后的累计正面数；
6. 连续时间中的设备运行或故障状态。
:::

::: solution {fold="closed"}
依次为：

1. 离散时间、连续状态（实数模型）；
2. 离散时间、离散状态；
3. 连续时间、离散状态（右连续阶梯路径）；
4. 连续时间、连续状态（连续不可微路径）；
5. 离散时间、离散状态；
6. 连续时间、离散状态（二态阶梯路径）。
:::

::: exercise {#ex-sp-12 title="随机过程的统计特征"}
设 $X_t = A + B t$，其中 $A, B$ 相互独立，$A \sim \mathcal{N}\left(2, 1\right)$，$B \sim \mathcal{N}\left(3, 4\right)$。求 $\mathbb{E}\left[X_t\right]$、$\operatorname{Var}\left(X_t\right)$、$\operatorname{Cov}\left(X_s, X_t\right)$，并判断该过程是否平稳、是否具有独立增量。
:::

::: solution {fold="closed"}
均值 $\mathbb{E}\left[X_t\right] = 2 + 3t$，方差 $\operatorname{Var}\left(X_t\right) = 1 + 4t^2$，协方差 $\operatorname{Cov}\left(X_s, X_t\right) = 1 + 4 s t$；均值与方差随时间变化故非平稳，任意增量 $X_t - X_s = B\left(t - s\right)$ 共享同一随机斜率 $B$ 故不具独立增量。
:::

::: exercise {#ex-sp-13 title="对称随机游走"}
设 $\displaystyle S_n = \sum_{i = 1}^n \xi_i$，其中 $\xi_i$ 独立同分布且 $\mathbb{P}\left(\xi_i = 1\right) = \mathbb{P}\left(\xi_i = -1\right) = 0.5$。求：

1. $\mathbb{E}\left[S_{100}\right]$；
2. $\operatorname{Var}\left(S_{100}\right)$；
3. $\mathbb{P}\left(S_{10} = 0\right)$；
4. $\mathbb{P}\left(S_{10} = 4\right)$；
5. $\operatorname{Cov}\left(S_{20}, S_{50}\right)$。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[S_{100}\right] = 0$，$\operatorname{Var}\left(S_{100}\right) = 100$，$\mathbb{P}\left(S_{10} = 0\right) = \binom{10}{5} / 2^{10} = 252/1024$，$\mathbb{P}\left(S_{10} = 4\right) = \binom{10}{7} / 2^{10} = 120/1024$，$\operatorname{Cov}\left(S_{20}, S_{50}\right) = 20$。
:::

::: exercise {#ex-sp-14 title="非对称随机游走"}
设 $\xi_i$ 独立同分布，$\mathbb{P}\left(\xi_i = 1\right) = 0.65$，$\mathbb{P}\left(\xi_i = -1\right) = 0.35$，$\displaystyle S_n = \sum_{i = 1}^n \xi_i$。求 $\mathbb{E}\left[S_n\right]$、$\operatorname{Var}\left(S_n\right)$，并使用中心极限定理与连续性修正近似计算 $\mathbb{P}\left(S_{100} > 40\right)$。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[S_n\right] = 0.3 n$，$\operatorname{Var}\left(S_n\right) = 0.91 n$；由步长为偶数（$S_{100}$ 仅取偶数）作连续性修正 $S_{100} \geq 41$（边界取 $41$），得 $\mathbb{P}\left(S_{100} > 40\right) \approx 1 - \Phi\left(\left(41 - 30\right) / \sqrt{91}\right) \approx 0.124$。
:::

::: exercise {#ex-sp-15 title="随机游走的缩放极限"}
定义 $\displaystyle W_t^{(n)} = \frac{1}{\sqrt{n}} \sum_{k = 1}^{\lfloor n t \rfloor} \xi_k$，其中 $\xi_k$ 独立同分布，均值为 $0$，方差为 $1$。证明：

$$
\lim_{n \to \infty} \mathbb{E}\left[W_t^{(n)}\right] = 0, \qquad \lim_{n \to \infty} \operatorname{Cov}\left(W_s^{(n)}, W_t^{(n)}\right) = \min\left(s, t\right),
$$ {numbered=false}

  利用中心极限定理证明固定时刻 $t$ 下 $W_t^{(n)} \xrightarrow{\mathrm{d}} \mathcal{N}\left(0, t\right)$，并思考为何仅证明固定时刻分布收敛还不足以完整证明 Donsker 定理。
:::

::: solution {fold="closed"}
协方差为 $\lfloor n\min\left(s, t\right) \rfloor / n \to \min\left(s, t\right)$，固定 $t$ 由经典中心极限定理得 $W_t^{(n)} \xrightarrow{\mathrm{d}} \mathcal{N}\left(0, t\right)$；完整证明 Donsker 定理还须证明任意有限维分布联合收敛以及路径空间分布族的紧性（Tightness）。
:::

::: exercise {#ex-sp-16 title="平稳过程判断"}
设 $\varepsilon_t$ 为均值 $0$、方差 $1$ 的独立同分布白噪声，$W_t$ 为标准布朗运动，$A, B$ 为相互独立的标准正态变量。判断以下过程是否弱平稳并说明理由：

$$
\begin{aligned}
X_t^{(1)} &= \varepsilon_t, \\
X_t^{(2)} &= t + \varepsilon_t, \\
X_t^{(3)} &= W_t, \\
X_t^{(4)} &= A\cos t + B\sin t, \\
X_t^{(5)} &= \varepsilon_t + 0.5\varepsilon_{t - 1}.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
1. 、(4)、(5) 为弱平稳（对 (4) 有 $\operatorname{Cov}\left(X_t^{(4)}, X_{t + h}^{(4)}\right) = \cos h$）；
2. 均值随 $t$ 线性增长，(3) 方差随 $t$ 线性增长，故二者非平稳。
:::

::: exercise {#ex-sp-17 title="自协方差与自相关"}
设 $\mathrm{MA}\left(1\right)$ 过程 $X_t = \varepsilon_t + 0.8\varepsilon_{t - 1}$，其中 $\varepsilon_t \iid \mathcal{N}\left(0, 4\right)$。求 $\mathbb{E}\left[X_t\right]$、$\operatorname{Var}\left(X_t\right)$、自协方差函数 $\gamma\left(h\right) = \operatorname{Cov}\left(X_t, X_{t + h}\right)$，以及 $\rho\left(1\right), \rho\left(2\right), \rho\left(10\right)$。
:::

::: solution {fold="closed"}
均值 $0$，方差 $4\left(1 + 0.64\right) = 6.56$；自协方差 $\gamma\left(\pm 1\right) = 4 \times 0.8 = 3.2$，其余非零滞后为 $0$；自相关 $\rho\left(1\right) = 3.2 / 6.56 \approx 0.4878$，$\rho\left(2\right) = \rho\left(10\right) = 0$。
:::

::: exercise {#ex-sp-18 title="AR(1) 与平稳性"}
设 $X_t = 0.7 X_{t - 1} + \varepsilon_t$，其中 $\varepsilon_t$ 为方差 $1$ 的零均值独立白噪声，过程从平稳分布开始且未来创新与过去状态独立。求：

1. 长期均值；
2. 平稳方差；
3. 自协方差函数；
4. 自相关函数；
5. 给定 $X_t = 3$ 时未来五期的条件期望。
:::

::: solution {fold="closed"}
1. 长期均值 $0$；
2. 平稳方差 $1 / \left(1 - 0.7^2\right) = 1/0.51$；
3. $\gamma\left(h\right) = 0.7^{\left\lvert h \right\rvert} / 0.51$；
4. $\rho\left(h\right) = 0.7^{\left\lvert h \right\rvert}$；
5. $\mathbb{E}\left[X_{t + h} \mid X_t = 3\right] = 3\left(0.7\right)^h$，未来五期依次为 $2.1, 1.47, 1.029, 0.7203, 0.50421$。
:::

::: exercise {#ex-sp-19 title="平稳增量与平稳过程"}
证明算术布朗运动 $X_t = 2t + 3 W_t$ 具有独立增量与平稳增量，但不是弱平稳过程；并求 $X_5 - X_2$ 的概率分布。
:::

::: solution {fold="closed"}
由标准布朗运动的独立平稳增量性，立知 $X_t = 2t + 3 W_t$ 具有独立增量与平稳增量；但 $\mathbb{E}\left[X_t\right] = 2t$、$\operatorname{Var}\left(X_t\right) = 9t$ 均依赖时间，故非弱平稳；$X_5 - X_2 = 6 + 3\left(W_5 - W_2\right) \sim \mathcal{N}\left(6, 27\right)$。
:::

::: exercise {#ex-sp-20 title="平稳性与遍历性"}
设 $X_t = A + \varepsilon_t$，其中 $A \sim \mathcal{N}\left(0, 1\right)$，$\varepsilon_t$ 为独立同分布标准正态序列，且 $A$ 与整个噪声序列独立。证明该过程严格平稳但不具有均值遍历性；比较 $\displaystyle \lim_{N \to \infty} \frac{1}{N}\sum_{t = 1}^N X_t$ 与 $\mathbb{E}\left[X_t\right]$，并解释为什么只观察一条很长的时间序列不一定能获得总体统计特征。
:::

::: solution {fold="closed"}
任意平移不改变联合分布故严格平稳，且 $\mathbb{E}\left[X_t\right] = 0$；但由大数律知 $\displaystyle \frac{1}{N}\sum_{t = 1}^N X_t = A + \frac{1}{N}\sum_{t = 1}^N \varepsilon_t \xrightarrow{\mathrm{a.s.}} A$，极限为非退化随机变量 $A$ 而非总体均值 $0$，故不具均值遍历性。单一路径被初始随机实现 $A$ 锁定，无法反映总体分布。
:::

### 马尔可夫过程与马尔可夫链

::: exercise {#ex-sp-21 title="状态转移矩阵"}
某市场包含牛市和熊市两个状态，一步转移矩阵为

$$
\mathbf{P} = \begin{bmatrix} 0.8 & 0.2 \\ 0.3 & 0.7 \end{bmatrix}.
$$ {numbered=false}

  求：

1. 当前为牛市下一期为熊市的概率；
2. 当前为熊市下一期为牛市的概率；
3. 两步转移矩阵 $\mathbf{P}^2$；
4. 三步转移矩阵 $\mathbf{P}^3$。
:::

::: solution {fold="closed"}
一步转移概率分别为 $0.2$ 和 $0.3$；两步与三步转移矩阵为

$$
\mathbf{P}^2 = \begin{bmatrix} 0.7 & 0.3 \\ 0.45 & 0.55 \end{bmatrix}, \qquad \mathbf{P}^3 = \begin{bmatrix} 0.65 & 0.35 \\ 0.525 & 0.475 \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-sp-22 title="马尔可夫链路径概率"}
沿用@ref(ex-sp-21) 的转移矩阵。初始状态为牛市，计算未来四步恰好按 $\text{Bull} \to \text{Bear} \to \text{Bear} \to \text{Bull} \to \text{Bull}$ 演化的概率，并计算第四步处于牛市的概率，比较两者的含义。
:::

::: solution {fold="closed"}
指定路径概率为 $0.2 \times 0.7 \times 0.3 \times 0.8 = 0.0336$；第四步处于牛市的概率为 $\left(\mathbf{P}^4\right)_{11} = 0.625$，它涵盖全部第 4 步到达牛市的不同中间路径概率之和。
:::

::: exercise {#ex-sp-23 title="平稳分布"}
给定转移矩阵

$$
\mathbf{P} = \begin{bmatrix} 0.9 & 0.1 \\ 0.4 & 0.6 \end{bmatrix},
$$ {numbered=false}

  求平稳分布 $\boldsymbol{\pi} = \boldsymbol{\pi} \mathbf{P}$，并解释长期情形下系统处于两个状态的时间比例。
:::

::: solution {fold="closed"}
解 $\boldsymbol{\pi} = \boldsymbol{\pi} \mathbf{P}$ 得 $\boldsymbol{\pi} = \left(0.8, 0.2\right)$，表明长期运行下系统约 80% 的时间处于状态 1、20% 的时间处于状态 2。
:::

::: exercise {#ex-sp-24 title="三状态马尔可夫链"}
设三状态转移矩阵为

$$
\mathbf{P} = \begin{bmatrix} 0.7 & 0.2 & 0.1 \\ 0.3 & 0.4 & 0.3 \\ 0.2 & 0.3 & 0.5 \end{bmatrix}.
$$ {numbered=false}

  求：

1. 平稳分布；
2. 第二大特征值的模；
3. 判断是否不可约；
4. 判断是否非周期；
5. 求 $\displaystyle \lim_{n \to \infty} \mathbf{P}^n$。
:::

::: solution {fold="closed"}
1. 平稳分布 $\boldsymbol{\pi} = \left(21/46,\, 13/46,\, 12/46\right)$；
2. 特征值为 $1, \left(3 + \sqrt{3}\right) / 10, \left(3 - \sqrt{3}\right) / 10$，第二大特征值模为 $\left(3 + \sqrt{3}\right) / 10 \approx 0.4732$；
3. (4) 矩阵全正故不可约且非周期；(5) $\displaystyle \lim_{n \to \infty} \mathbf{P}^n$ 的每一行均为 $\boldsymbol{\pi}$。
:::

::: exercise {#ex-sp-25 title="吸收马尔可夫链"}
给定转移矩阵（状态 3 为吸收状态）

$$
\mathbf{P} = \begin{bmatrix} 0.5 & 0.3 & 0.2 \\ 0.1 & 0.6 & 0.3 \\ 0 & 0 & 1 \end{bmatrix}.
$$ {numbered=false}

  求：

1. 暂态转移矩阵 $\mathbf{Q}$；
2. 基本矩阵 $\mathbf{N} = \left(\mathbf{I} - \mathbf{Q}\right)^{-1}$；
3. 从状态 1 和状态 2 出发到达吸收状态的期望步数；
4. 最终被吸收的概率。
:::

::: solution {fold="closed"}
暂态转移矩阵与基本矩阵为

$$
\mathbf{Q} = \begin{bmatrix} 0.5 & 0.3 \\ 0.1 & 0.6 \end{bmatrix}, \qquad \mathbf{N} = \left(\mathbf{I} - \mathbf{Q}\right)^{-1} = \frac{1}{0.17}\begin{bmatrix} 0.4 & 0.3 \\ 0.1 & 0.5 \end{bmatrix}.
$$ {numbered=false}

从状态 1、2 出发到达吸收状态的期望步数分别为 $\mathbf{N}\mathbf{1}$ 的两分量 $70/17$ 与 $60/17$；因仅有一个吸收态，最终吸收概率均为 $1$。
:::

::: exercise {#ex-sp-26 title="首次到达时间"}
考虑两状态马尔可夫链

$$
\mathbf{P} = \begin{bmatrix} 0.75 & 0.25 \\ 0.4 & 0.6 \end{bmatrix},
$$ {numbered=false}

  初始状态为 1。定义 $\tau = \inf\left\{n \geq 1 \mid X_n = 2\right\}$，求 $\mathbb{P}\left(\tau = k\right)$、$\mathbb{E}\left[\tau\right]$ 与 $\operatorname{Var}\left(\tau\right)$。
:::

::: solution {fold="closed"}
$\mathbb{P}\left(\tau = k\right) = 0.75^{k - 1}\left(0.25\right)$（$k \geq 1$，参数 $p = 0.25$ 的几何分布），$\mathbb{E}\left[\tau\right] = 4$，$\operatorname{Var}\left(\tau\right) = \left(1 - 0.25\right) / 0.25^2 = 12$。
:::

::: exercise {#ex-sp-27 title="赌徒破产问题"}
某人初始资金为 $i$，每轮以概率 $p$ 赢得 1 单位、以概率 $q = 1 - p$ 损失 1 单位，资金达到 $0$ 或 $N$ 时停止。建立并求解差分方程，求：

1. $p = q = 0.5$ 时先达到 $N$ 的概率；
2. $p \neq q$ 时先达到 $N$ 的概率；
3. $N = 100, i = 40, p = 0.5$ 时的破产概率；
4. 公平情形下的期望游戏轮数。
:::

::: solution {fold="closed"}
设 $h_i$ 为从 $i$ 出发先达 $N$ 的概率，满足 $h_i = p h_{i + 1} + q h_{i - 1}$（$h_0 = 0, h_N = 1$），解得

$$
h_i = \begin{cases} i / N, & p = q = 0.5, \\[4pt] \dfrac{1 - \left(q / p\right)^i}{1 - \left(q / p\right)^N}, & p \neq q,\; 0 < p < 1. \end{cases}
$$ {numbered=false}

当 $N = 100, i = 40, p = 0.5$ 时破产概率为 $1 - 40/100 = 60\%$；公平情形下期望轮数满足 $e_i = 1 + \frac{1}{2}\left(e_{i + 1} + e_{i - 1}\right)$，解得 $\EE_i\left[\tau\right] = i\left(N - i\right)$，数值为 $40 \times 60 = 2400$ 轮。
:::

::: exercise {#ex-sp-28 title="连续时间马尔可夫链"}
给定生成矩阵

$$
\mathbf{Q} = \begin{bmatrix} -2 & 2 \\ 3 & -3 \end{bmatrix}.
$$ {numbered=false}

  求：

1. 转移矩阵 $\mathbf{P}\left(t\right) = \mathrm{e}^{t \mathbf{Q}}$；
2. 从状态 1 出发在 $t = 1$ 时处于状态 2 的概率；
3. 两个状态的平均停留时间；
4. 平稳分布。
:::

::: solution {fold="closed"}
特征值为 $0, -5$，矩阵指数为

$$
\mathbf{P}\left(t\right) = \mathrm{e}^{t \mathbf{Q}} = \begin{bmatrix} 0.6 + 0.4 \mathrm{e}^{-5t} & 0.4 - 0.4 \mathrm{e}^{-5t} \\ 0.6 - 0.6 \mathrm{e}^{-5t} & 0.4 + 0.6 \mathrm{e}^{-5t} \end{bmatrix},
$$ {numbered=false}

$P_{12}\left(1\right) = 0.4\left(1 - \mathrm{e}^{-5}\right) \approx 0.3973$；两状态平均停留时间分别为 $1/2$ 与 $1/3$；平稳分布 $\boldsymbol{\pi} = \left(0.6, 0.4\right)$。
:::

::: exercise {#ex-sp-29 title="细致平衡与可逆性"}
给定转移矩阵

$$
\mathbf{P} = \begin{bmatrix} 0.5 & 0.5 \\ 0.25 & 0.75 \end{bmatrix},
$$ {numbered=false}

  求平稳分布并验证细致平衡条件 $\pi_i P_{ij} = \pi_j P_{ji}$；进一步证明：若有限状态马尔可夫链的某个概率分布满足细致平衡条件，则它必为平稳分布。
:::

::: solution {fold="closed"}
$\boldsymbol{\pi} = \left(1/3, 2/3\right)$，检验细致平衡 $\left(1/3\right)\left(0.5\right) = \left(2/3\right)\left(0.25\right) = 1/6$。一般证明见@ref(prop-sp-detailed-balance)：对 $\pi_i P_{ij} = \pi_j P_{ji}$ 关于 $i$ 求和得 $\displaystyle \sum_i \pi_i P_{ij} = \pi_j \sum_i P_{ji} = \pi_j$。
:::

::: exercise {#ex-sp-30 title="生灭过程与排队论"}
考虑容量无限的 M/M/1 排队系统，到达速率 $\lambda = 3$，服务速率 $\mu = 5$。求：

1. 系统利用率 $\rho$；
2. 稳态下系统中有 $n$ 个顾客的概率；
3. 系统为空的概率；
4. 平均系统人数 $L$；
5. 平均逗留时间 $W$；
6. 解释当 $\lambda \geq \mu$ 时为何不存在可归一化的稳态分布。
:::

::: solution {fold="closed"}
1. $\rho = 3/5 = 0.6$；
2. $\pi_n = \left(1 - \rho\right)\rho^n = 0.4\left(0.6\right)^n$；
3. $\mathbb{P}\left(N = 0\right) = 0.4$；
4. $L = \rho / \left(1 - \rho\right) = 1.5$；
5. 由 Little 公式 $W = L / \lambda = 1 / \left(\mu - \lambda\right) = 0.5$；
6. 当 $\rho \geq 1$ 时几何级数 $\displaystyle \sum_{n = 0}^\infty \rho^n$ 发散，无法归一化为概率分布。
:::

### 泊松过程、更新过程与点过程

::: exercise {#ex-sp-31 title="泊松过程基本计算"}
某服务器平均每分钟收到 3 次请求（齐次泊松过程）。求 $\mathbb{P}\left(N_1 = 0\right)$、$\mathbb{P}\left(N_1 = 3\right)$、$\mathbb{P}\left(N_2 = 5\right)$、$\mathbb{P}\left(N_2 \geq 1\right)$，以及 10 分钟内请求总次数的期望、方差与标准差。
:::

::: solution {fold="closed"}
$\mathbb{P}\left(N_1 = 0\right) = \mathrm{e}^{-3}$，$\mathbb{P}\left(N_1 = 3\right) = 3^3 \mathrm{e}^{-3} / 3!$，$\mathbb{P}\left(N_2 = 5\right) = 6^5 \mathrm{e}^{-6} / 5!$，$\mathbb{P}\left(N_2 \geq 1\right) = 1 - \mathrm{e}^{-6}$；10 分钟内均值 $30$、方差 $30$、标准差 $\sqrt{30}$。
:::

::: exercise {#ex-sp-32 title="泊松过程的独立增量"}
设 $N_t$ 为强度 $\lambda = 2$ 的齐次泊松过程。求 $\mathbb{P}\left(N_3 - N_1 = 4\right)$、$\mathbb{P}\left(N_3 = 5 \mid N_1 = 2\right)$、$\operatorname{Cov}\left(N_2, N_5\right)$，并证明一般地 $\operatorname{Cov}\left(N_s, N_t\right) = \lambda\min\left(s, t\right)$。
:::

::: solution {fold="closed"}
$\mathbb{P}\left(N_3 - N_1 = 4\right) = 4^4 \mathrm{e}^{-4} / 4!$，$\mathbb{P}\left(N_3 = 5 \mid N_1 = 2\right) = \mathbb{P}\left(N_3 - N_1 = 3\right) = 4^3 \mathrm{e}^{-4} / 3!$，$\operatorname{Cov}\left(N_2, N_5\right) = 4$；一般地对 $s \leq t$ 将 $N_t = N_s + \left(N_t - N_s\right)$ 并利用独立增量即得 $\operatorname{Cov}\left(N_s, N_t\right) = \operatorname{Var}\left(N_s\right) = \lambda\min\left(s, t\right)$。
:::

::: exercise {#ex-sp-33 title="指数等待时间"}
设交易事件按强度 $\lambda = 6$ 次/分钟的泊松过程到达。求：

1. 第一次事件的期望等待时间；
2. 等待时间超过 30 秒的概率；
3. 等待时间的中位数；
4. 已等待 10 秒仍无事件，继续等待超过 20 秒的概率，并解释其与指数分布无记忆性的关系。
:::

::: solution {fold="closed"}
1. $1/6$ 分钟（10 秒）；
2. $\mathrm{e}^{-6 \times 0.5} = \mathrm{e}^{-3} \approx 0.0498$；
3. $10\ln 2$ 秒；
4. 由指数分布无记忆性，等于从零开始等待超过 20 秒的概率 $\mathrm{e}^{-2} \approx 0.1353$。
:::

::: exercise {#ex-sp-34 title="第 $n$ 次事件的到达时间"}
设 $N_t \sim \operatorname{Poisson}\left(4t\right)$，$T_5$ 为第 5 次事件到达时刻。求：

1. $T_5$ 的分布；
2. $\mathbb{E}\left[T_5\right]$；
3. $\operatorname{Var}\left(T_5\right)$；
4. $\mathbb{P}\left(T_5 > 2\right)$；
5. 验证 $\mathbb{P}\left(T_n > t\right) = \mathbb{P}\left(N_t < n\right)$。
:::

::: solution {fold="closed"}
1. $T_5 \sim \operatorname{Gamma}\left(5, 4\right)$；
2. $\mathbb{E}\left[T_5\right] = 5/4 = 1.25$；
3. $\operatorname{Var}\left(T_5\right) = 5/16 = 0.3125$；
4. $\displaystyle \mathbb{P}\left(T_5 > 2\right) = \mathbb{P}\left(N_2 < 5\right) = \mathrm{e}^{-8}\sum_{k = 0}^4 8^k / k!$；
5. 两者均描述“截至时刻 $t$ 事件发生次数不足 $n$ 次”这一同一事件。
:::

::: exercise {#ex-sp-35 title="非齐次泊松过程"}
设某非齐次泊松过程的强度函数为 $\lambda\left(t\right) = 2 + 3t$（$t \geq 0$）。求累计强度函数 $\displaystyle \Lambda\left(t\right) = \int_0^t \lambda\left(s\right)\dif s$，以及 $\mathbb{E}\left[N_2\right]$、$\mathbb{P}\left(N_2 = 4\right)$ 与 $\mathbb{P}\left(N_3 - N_1 = 5\right)$。
:::

::: solution {fold="closed"}
$\Lambda\left(t\right) = 2t + 1.5 t^2$，$\mathbb{E}\left[N_2\right] = \Lambda\left(2\right) = 10$，$\mathbb{P}\left(N_2 = 4\right) = 10^4 \mathrm{e}^{-10} / 4!$；因 $\Lambda\left(3\right) - \Lambda\left(1\right) = 19.5 - 3.5 = 16$，故 $\mathbb{P}\left(N_3 - N_1 = 5\right) = 16^5 \mathrm{e}^{-16} / 5!$。
:::

::: exercise {#ex-sp-36 title="泊松过程的叠加与稀疏化"}
买单和卖单分别按相互独立的泊松过程到达，强度为 $\lambda_B = 8$、$\lambda_S = 5$（每分钟）。求一分钟内：

1. 总订单数的分布；
2. 总订单数的期望与方差；
3. 下一笔订单为买单的概率；
4. 已知总共收到 10 笔订单，其中恰有 7 笔为买单的概率。
:::

::: solution {fold="closed"}
1. $\operatorname{Poisson}\left(13\right)$；
2. 期望与方差均为 $13$；
3. $8/13$；
4. 给定总数时各笔订单独立以概率 $8/13$ 为买单，故条件分布为二项分布，概率为 $\binom{10}{7}\left(8/13\right)^7 \left(5/13\right)^3$。
:::

::: exercise {#ex-sp-37 title="复合泊松过程"}
设 $\displaystyle X_t = \sum_{i = 1}^{N_t} Y_i$，其中 $N_t$ 为强度 $\lambda = 3$ 的泊松过程，$Y_i \iid \mathcal{N}\left(2, 4\right)$ 且独立于 $N_t$。推导 $\mathbb{E}\left[X_t\right] = \lambda t\,\mathbb{E}\left[Y\right]$ 与 $\operatorname{Var}\left(X_t\right) = \lambda t\,\mathbb{E}\left[Y^2\right]$，并求 $t = 5$ 时的期望与方差。
:::

::: solution {fold="closed"}
对 $N_t$ 条件化用全期望与全方差公式：$\mathbb{E}\left[X_t\right] = \mathbb{E}\left[N_t \mathbb{E}\left[Y\right]\right] = \lambda t\,\mathbb{E}\left[Y\right]$，$\operatorname{Var}\left(X_t\right) = \mathbb{E}\left[N_t\operatorname{Var}\left(Y\right)\right] + \operatorname{Var}\left(N_t\mathbb{E}\left[Y\right]\right) = \lambda t\,\mathbb{E}\left[Y^2\right]$；代入 $t = 5$ 得均值 $3 \times 5 \times 2 = 30$，方差 $3 \times 5 \times \left(4 + 4\right) = 120$。
:::

::: exercise {#ex-sp-38 title="更新过程"}
某设备每次更换后的寿命独立同分布 $\tau_i \sim \operatorname{Gamma}\left(4, 2\right)$（第二参数为速率，单位：小时）。求：

1. 单个设备的期望寿命；
2. 长期每小时平均更换次数；
3. 第 10 次更换时间 $T_{10}$ 的分布；
4. $T_{10}$ 的期望与方差；
5. 说明该更新过程与泊松过程的区别。
:::

::: solution {fold="closed"}
1. 期望寿命 $4/2 = 2$ 小时；
2. 由基本更新定理，长期速率 $1/2 = 0.5$ 次/小时；
3. $T_{10} \sim \operatorname{Gamma}\left(40, 2\right)$；
4. 均值 $20$、方差 $10$；
5. 间隔不服从指数分布，失去无记忆性与独立平稳增量。
:::

::: exercise {#ex-sp-39 title="更新方程"}
定义更新函数 $m\left(t\right) = \mathbb{E}\left[N\left(t\right)\right]$，等待时间分布函数为 $F\left(t\right)$。证明更新方程

$$
m\left(t\right) = F\left(t\right) + \int_0^t m\left(t - s\right)\dif F\left(s\right),
$$ {numbered=false}

  并验证当等待时间服从指数分布 $\operatorname{Exp}\left(\lambda\right)$ 时，$m\left(t\right) = \lambda t$。
:::

::: solution {fold="closed"}
对首次更新时间 $\tau_1$ 条件化：若 $\tau_1 > t$ 则 $N\left(t\right) = 0$，若 $\tau_1 = s \leq t$ 则 $N\left(t\right) = 1 + N'\left(t - s\right)$（$N'$ 为独立同分布的新更新过程），取期望得 $\displaystyle m\left(t\right) = \int_0^t \left(1 + m\left(t - s\right)\right)\dif F\left(s\right) = F\left(t\right) + \int_0^t m\left(t - s\right)\dif F\left(s\right)$。代入 $F\left(t\right) = 1 - \mathrm{e}^{-\lambda t}$ 与 $m\left(t\right) = \lambda t$ 积分验证两端恒等。
:::

::: exercise {#ex-sp-40 title="计数过程的极大似然估计"}
在时间区间 $\left[0, T\right]$ 内观察到齐次泊松过程共发生 $n$ 次事件。写出关于 $\lambda$ 的似然函数与对数似然函数，证明极大似然估计为 $\hat{\lambda} = n / T$，求该估计量的期望与方差；若 30 分钟观察到 240 次事件，给出强度估计值。
:::

::: solution {fold="closed"}
似然函数 $L\left(\lambda\right) = \left(\lambda T\right)^n \mathrm{e}^{-\lambda T} / n!$，对数似然 $\ell\left(\lambda\right) = n\ln\lambda - \lambda T + \text{const}$，令 $\ell'\left(\lambda\right) = 0$ 得 $\hat{\lambda} = n / T$；$\mathbb{E}\left[\hat{\lambda}\right] = \lambda$（无偏），$\operatorname{Var}\left(\hat{\lambda}\right) = \lambda / T$；30 分钟 240 次事件得 $\hat{\lambda} = 8$ 次/分钟。
:::

### 布朗运动与高斯过程

::: exercise {#ex-sp-41 title="布朗运动基本概率"}
设 $W_t$ 为标准布朗运动，求 $\mathbb{P}\left(W_1 > 1\right)$、$\mathbb{P}\left(W_4 > 2\right)$、$\mathbb{P}\left(-2 < W_4 < 2\right)$ 与 $\mathbb{P}\left(W_9 < 0\right)$。
:::

::: solution {fold="closed"}
依次为 $1 - \Phi\left(1\right) \approx 0.1587$、$1 - \Phi\left(1\right) \approx 0.1587$、$2\Phi\left(1\right) - 1 \approx 0.6827$、$0.5$。
:::

::: exercise {#ex-sp-42 title="布朗运动增量"}
求下列随机变量的概率分布（注意后两项中不同时刻不独立）：$W_5 - W_2$、$2 W_3$、$W_4 + W_2$、$W_5 - 2 W_2$。
:::

::: solution {fold="closed"}
$W_5 - W_2 \sim \mathcal{N}\left(0, 3\right)$，$2 W_3 \sim \mathcal{N}\left(0, 12\right)$，$W_4 + W_2 \sim \mathcal{N}\left(0, 4 + 2 + 2 \times 2\right) = \mathcal{N}\left(0, 10\right)$，$W_5 - 2 W_2 \sim \mathcal{N}\left(0, 5 + 4 \times 2 - 4 \times 2\right) = \mathcal{N}\left(0, 5\right)$。
:::

::: exercise {#ex-sp-43 title="布朗运动的联合分布"}
考虑随机向量 $\mathbf{X} = \left(W_1, W_2, W_4\right)^{\mathsf{T}}$，求其均值向量、协方差矩阵、相关系数矩阵与联合概率分布类型。
:::

::: solution {fold="closed"}
服从零均值三元正态分布，协方差矩阵与相关系数矩阵分别为

$$
\boldsymbol{\Sigma} = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 2 \\ 1 & 2 & 4 \end{bmatrix}, \qquad
  \mathbf{R} = \begin{bmatrix} 1 & 1 / \sqrt{2} & 1/2 \\ 1 / \sqrt{2} & 1 & 1 / \sqrt{2} \\ 1/2 & 1 / \sqrt{2} & 1 \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-sp-44 title="条件分布与条件期望"}
已知 $W_2 = 3$。求 $\mathbb{E}\left[W_5 \mid W_2 = 3\right]$、$\operatorname{Var}\left(W_5 \mid W_2 = 3\right)$、$\mathbb{P}\left(W_5 > 4 \mid W_2 = 3\right)$，再求 $W_1 \mid \left(W_2 = 3\right)$ 的条件概率分布，并解释为何预测过去与预测未来的条件分布形态不同。
:::

::: solution {fold="closed"}
$W_5 \mid \left(W_2 = 3\right) \sim \mathcal{N}\left(3, 3\right)$，故条件均值 $3$、条件方差 $3$，$\mathbb{P}\left(W_5 > 4 \mid W_2 = 3\right) = 1 - \Phi\left(1 / \sqrt{3}\right) \approx 0.2819$；由二元高斯条件公式得 $W_1 \mid \left(W_2 = 3\right) \sim \mathcal{N}\left(1.5, 0.5\right)$。向前预测仅受当前状态约束而方差随时间发散，回溯过去则同时被起点 $W_0 = 0$ 与终点 $W_2 = 3$ 钳制，呈现布朗桥式的线性插值均值与收缩方差。
:::

::: exercise {#ex-sp-45 title="布朗运动协方差证明"}
证明 $\operatorname{Cov}\left(W_s, W_t\right) = \min\left(s, t\right)$，进而证明对 $0 < s \leq t$ 有 $\operatorname{Corr}\left(W_s, W_t\right) = \sqrt{s / t}$；解释为什么布朗运动具有独立增量，却不意味着 $W_s$ 与 $W_t$ 相互独立。
:::

::: solution {fold="closed"}
证明见@ref(prop-sp-bm-cov)。独立增量表明不重叠区间上的变化量独立，但不同时刻的位置 $W_s$ 与 $W_t$ 共享从 $0$ 到 $\min\left(s, t\right)$ 的全部历史累积增量，因而显著正相关而不独立。
:::

::: exercise {#ex-sp-46 title="布朗运动最大值与反射原理"}
定义 $M_T = \max_{0 \leq t \leq T} W_t$。利用反射原理推导对 $a > 0$ 有 $\mathbb{P}\left(M_T \geq a\right) = 2\mathbb{P}\left(W_T \geq a\right)$，计算 $\mathbb{P}\left(M_4 \geq 2\right)$，并推导 $\mathbb{E}\left[M_T\right]$。
:::

::: solution {fold="closed"}
由强马尔可夫性与对称性，越过水平 $a$ 后在剩余时间内向上或向下演化概率相等，故 $\mathbb{P}\left(M_T \geq a, W_T < a\right) = \mathbb{P}\left(W_T > a\right)$，从而 $\mathbb{P}\left(M_T \geq a\right) = 2\mathbb{P}\left(W_T \geq a\right)$；$\mathbb{P}\left(M_4 \geq 2\right) = 2\left[1 - \Phi\left(1\right)\right] \approx 0.3173$；积分尾概率得 $\displaystyle \mathbb{E}\left[M_T\right] = \int_0^\infty 2\left[1 - \Phi\left(a / \sqrt{T}\right)\right]\dif a = \sqrt{2 T / \pi}$。
:::

::: exercise {#ex-sp-47 title="布朗运动首次到达时间"}
定义 $\tau_a = \inf\left\{t \geq 0 \mid W_t = a\right\}$（$a > 0$）。利用反射原理推导 $\mathbb{P}\left(\tau_a \leq t\right) = 2\left[1 - \Phi\left(a / \sqrt{t}\right)\right]$，进一步求：

1. $\tau_a$ 的概率密度函数；
2. $\mathbb{P}\left(\tau_1 \leq 1\right)$；
3. $\mathbb{E}\left[\tau_a\right]$ 是否有限；
4. $\tau_a$ 是否几乎必然有限。
:::

::: solution {fold="closed"}
1. 对 $\mathbb{P}\left(\tau_a \leq t\right)$ 求导得密度 $f_{\tau_a}\left(t\right) = \frac{a}{\sqrt{2\pi t^3}} \mathrm{e}^{-a^2 / \left(2t\right)}$（$t > 0$）；
2. $\mathbb{P}\left(\tau_1 \leq 1\right) = 2\left[1 - \Phi\left(1\right)\right] \approx 0.3173$；
3. 尾部按 $t^{-3/2}$ 慢速衰减故 $\mathbb{E}\left[\tau_a\right] = +\infty$；
4. 令 $t \to +\infty$ 得 $\mathbb{P}\left(\tau_a < +\infty\right) = 1$（几乎必然有限）。
:::

::: exercise {#ex-sp-48 title="布朗桥"}
定义 $B_t = W_t - \frac{t}{T} W_T$（$0 \leq t \leq T$）。证明 $B_0 = B_T = 0$，求 $\mathbb{E}\left[B_t\right]$、$\operatorname{Var}\left(B_t\right)$、$\operatorname{Cov}\left(B_s, B_t\right)$，并证明 $B_t$ 与 $W_T$ 相互独立。
:::

::: solution {fold="closed"}
完整证明见@ref(prop-sp-brownian-bridge)：$\mathbb{E}\left[B_t\right] = 0$，$\operatorname{Var}\left(B_t\right) = t - t^2 / T$，$\operatorname{Cov}\left(B_s, B_t\right) = \min\left(s, t\right) - s t / T$，且 $\operatorname{Cov}\left(B_t, W_T\right) = 0$ 结合联合高斯性推出独立性。
:::

::: exercise {#ex-sp-49 title="分数布朗运动"}
设分数布朗运动的协方差函数为 $R_H\left(s, t\right) = \tfrac{1}{2}\left(s^{2H} + t^{2H} - \left\lvert t - s \right\rvert^{2H}\right)$。求相邻单位增量 $\Delta_1 = B_1^H - B_0^H$ 与 $\Delta_2 = B_2^H - B_1^H$ 的协方差，计算 $H = 0.25, 0.5, 0.75$ 时的数值，并解释 Hurst 指数与增量持续性的关系。
:::

::: solution {fold="closed"}
$\operatorname{Cov}\left(\Delta_1, \Delta_2\right) = \mathbb{E}\left[B_1^H\left(B_2^H - B_1^H\right)\right] = 2^{2H - 1} - 1$；当 $H = 0.25, 0.5, 0.75$ 时依次约为 $-0.2929, 0, 0.4142$。$H > 0.5$ 时正相关（持续性），$H < 0.5$ 时负相关（反持续性）。
:::

::: exercise {#ex-sp-50 title="高斯过程"}
设零均值高斯过程的协方差核为 $k\left(s, t\right) = \sigma^2 \exp\left(-\left(s - t\right)^2 / \left(2\ell^2\right)\right)$，取 $\sigma = 1, \ell = 1$。在 $t = 0, 1, 2$ 处构造协方差矩阵；已知 $X_0 = 1, X_2 = -1$，使用多元高斯条件分布公式求 $X_1$ 的条件分布，并解释长度尺度 $\ell$ 对样本路径的影响。
:::

::: solution {fold="closed"}
协方差矩阵为

$$
\mathbf{K} = \begin{bmatrix} 1 & \mathrm{e}^{-1/2} & \mathrm{e}^{-2} \\ \mathrm{e}^{-1/2} & 1 & \mathrm{e}^{-1/2} \\ \mathrm{e}^{-2} & \mathrm{e}^{-1/2} & 1 \end{bmatrix}.
$$ {numbered=false}

由对称性条件均值为 $0$，条件方差为 $1 - 2 \mathrm{e}^{-1} / \left(1 + \mathrm{e}^{-2}\right) \approx 0.3519$，即 $X_1 \mid \left(X_0 = 1, X_2 = -1\right) \sim \mathcal{N}\left(0, 0.3519\right)$。长度尺度 $\ell$ 越大，相距较远时刻的相关性越强，样本路径越平滑。
:::

### GBM、OU、CIR、Levy 与 Hawkes 过程

::: exercise {#ex-sp-51 title="算术布朗运动"}
设 $\mathrm{d}X_t = 0.5\dif t + 2\dif W_t$，$X_0 = 10$。求解析解、$X_4$ 的分布、$\mathbb{P}\left(X_4 > 15\right)$ 与 $\mathbb{P}\left(X_4 < 0\right)$，并说明算术布朗运动作为非负资产价格模型的缺陷。
:::

::: solution {fold="closed"}
$X_t = 10 + 0.5 t + 2 W_t$，$X_4 \sim \mathcal{N}\left(12, 16\right)$，$\mathbb{P}\left(X_4 > 15\right) = 1 - \Phi\left(0.75\right) \approx 0.2266$，$\mathbb{P}\left(X_4 < 0\right) = \Phi\left(-3\right) \approx 0.00135$；正态支撑涵盖负半轴，允许价格取负值且绝对波动不随价格缩放。
:::

::: exercise {#ex-sp-52 title="GBM 价格模型"}
设资产价格满足 $\mathrm{d}S_t = 0.1 S_t \dif t + 0.2 S_t \dif W_t$，$S_0 = 100$（时间单位：年）。求一年后的 $\mathbb{E}\left[S_1\right]$、$\operatorname{Var}\left(S_1\right)$、$\operatorname{Median}\left(S_1\right)$、$\mathbb{P}\left(S_1 > 120\right)$ 与 $\mathbb{P}\left(S_1 < 80\right)$。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[S_1\right] = 100 \mathrm{e}^{0.1} \approx 110.5171$，$\operatorname{Var}\left(S_1\right) = 100^2 \mathrm{e}^{0.2}\left(\mathrm{e}^{0.04} - 1\right) \approx 498.4639$，$\operatorname{Median}\left(S_1\right) = 100 \mathrm{e}^{0.08} \approx 108.3287$，$\mathbb{P}\left(S_1 > 120\right) = 1 - \Phi\left(\left(\ln 1.2 - 0.08\right) / 0.2\right) \approx 30.4463\%$，$\mathbb{P}\left(S_1 < 80\right) = \Phi\left(\left(\ln 0.8 - 0.08\right) / 0.2\right) \approx 6.4795\%$。
:::

::: exercise {#ex-sp-53 title="GBM 与波动率拖累"}
设 $S_t = S_0 \exp\left(\left(\mu - \tfrac{1}{2}\sigma^2\right) t + \sigma W_t\right)$。证明

$$
\lim_{t \to \infty} \frac{1}{t}\ln\frac{S_t}{S_0} = \mu - \frac{1}{2}\sigma^2 \quad \text{a.s.}
$$ {numbered=false}

  取 $\mu = 0.1, \sigma = 0.6$ 计算长期对数增长率，并解释为何期望价格不断增长而几乎每条样本路径的长期价格却趋于零。
:::

::: solution {fold="closed"}
证明见@ref(prop-sp-gbm-moments)。当 $\mu = 0.1, \sigma = 0.6$ 时长期对数增长率为 $0.1 - 0.18 = -0.08$：期望价格按 $\mathrm{e}^{0.1 t}$ 指数发散（由极少数超高右尾路径拉高均值），而几乎每条典型样本路径却以 $-8\%$ 的年化对数速率衰减至零。
:::

::: exercise {#ex-sp-54 title="OU 过程基本计算"}
给定 $\mathrm{d}X_t = 2\left(10 - X_t\right)\dif t + 3\dif W_t$，$X_0 = 16$。求：

1. $X_1$ 的期望和方差；
2. $X_2$ 的概率分布；
3. 长期平稳分布；
4. 均值回归半衰期；
5. $\mathbb{P}\left(X_1 > 12\right)$。
:::

::: solution {fold="closed"}
1. $\mathbb{E}\left[X_1\right] = 10 + 6 \mathrm{e}^{-2} \approx 10.8120$，$\operatorname{Var}\left(X_1\right) = \frac{9}{4}\left(1 - \mathrm{e}^{-4}\right) \approx 2.2088$；
2. $X_2 \sim \mathcal{N}\left(10.1099, 2.2492\right)$；
3. 平稳分布 $\mathcal{N}\left(10, 2.25\right)$；
4. 半衰期 $\left(\ln 2\right) / 2 \approx 0.3466$；
5. $\mathbb{P}\left(X_1 > 12\right) = 1 - \Phi\left(\left(12 - 10.8120\right) / \sqrt{2.2088}\right) \approx 0.2120$。
:::

::: exercise {#ex-sp-55 title="OU 过程的解析求解"}
考虑 $\mathrm{d}X_t = \kappa\left(\theta - X_t\right)\dif t + \sigma \dif W_t$。使用积分因子 $Y_t = \mathrm{e}^{\kappa t} X_t$ 推导其解析解；随后证明在平稳状态下 $\operatorname{Cov}\left(X_t, X_{t + h}\right) = \frac{\sigma^2}{2\kappa} \mathrm{e}^{-\kappa\left\lvert h \right\rvert}$ 以及 $\rho\left(h\right) = \mathrm{e}^{-\kappa\left\lvert h \right\rvert}$。
:::

::: solution {fold="closed"}
完整推导见@ref(prop-sp-ou-sol) 与@ref(prop-sp-ou-props)：$\mathrm{d}\left(\mathrm{e}^{\kappa t} X_t\right) = \kappa\theta \mathrm{e}^{\kappa t}\dif t + \sigma \mathrm{e}^{\kappa t}\dif W_t$，积分即得解析解；再利用平稳方差 $\sigma^2 / \left(2\kappa\right)$ 与未来布朗增量独立性即证自协方差呈指数衰减。
:::

::: exercise {#ex-sp-56 title="OU 过程与 AR(1) 参数转换"}
假设离散采样后的 OU 过程满足 $X_{n + 1} = a + b X_n + \varepsilon_n$，其中 $a = 0.5, b = 0.9, \operatorname{Var}\left(\varepsilon_n\right) = 0.04$，采样间隔 $\Delta t = 1$。要求使用 OU 过程的精确离散转移分布（而非 Euler 近似）反推连续参数 $\kappa, \theta, \sigma$。
:::

::: solution {fold="closed"}
对照精确转移系数 $b = \mathrm{e}^{-\kappa \Delta t}$、$a = \theta\left(1 - b\right)$ 及 $\operatorname{Var}\left(\varepsilon_n\right) = \frac{\sigma^2}{2\kappa}\left(1 - b^2\right)$，解得 $\kappa = -\ln\left(0.9\right) \approx 0.10536$，$\theta = a / \left(1 - b\right) = 5$，$\sigma = \sqrt{2\kappa \times 0.04 / \left(1 - 0.81\right)} \approx 0.2106$。
:::

::: exercise {#ex-sp-57 title="CIR 过程"}
设 $\mathrm{d}X_t = 3\left(0.04 - X_t\right)\dif t + 0.3\sqrt{X_t}\dif W_t$，$X_0 = 0.06$。求：

1. 是否满足 Feller 条件；
2. $\mathbb{E}\left[X_1\right]$；
3. 长期均值；
4. 平稳 Gamma 分布的形状与速率参数；
5. 平稳方差；
6. 比较 CIR 与 OU 在利率和方差建模中的差异。
:::

::: solution {fold="closed"}
1. $2\kappa\theta = 0.24 > 0.09 = \sigma^2$，满足 Feller 条件；
2. $\mathbb{E}\left[X_1\right] = 0.04 + 0.02 \mathrm{e}^{-3} \approx 0.0410$；
3. 长期均值 $0.04$；
4. 平稳分布为 $\operatorname{Gamma}\left(2\kappa\theta / \sigma^2, 2\kappa / \sigma^2\right) = \operatorname{Gamma}\left(8/3, 200/3\right)$；
5. 平稳方差 $\theta\sigma^2 / \left(2\kappa\right) = 0.0006$；
6. CIR 保正且方差与状态水平成正比，OU 允许取负且波动恒定。
:::

::: exercise {#ex-sp-58 title="跳跃扩散过程"}
考虑 $\displaystyle X_t = \mu t + \sigma W_t + \sum_{i = 1}^{N_t} Y_i$，其中 $\mu = 0.1, \sigma = 0.2, \lambda = 2$，$Y_i \iid \mathcal{N}\left(-0.05, 0.01\right)$，各驱动源相互独立。求 $\mathbb{E}\left[X_1\right]$、$\operatorname{Var}\left(X_1\right)$ 及 $X_t$ 的特征函数，并解释加入负均值跳跃后连续漂移率与整体期望增长率的区别。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[X_1\right] = 0.1 + 2\left(-0.05\right) = 0$，$\operatorname{Var}\left(X_1\right) = 0.04 + 2\left(0.01 + 0.0025\right) = 0.065$；特征函数为

$$
\mathbb{E}\left[\mathrm{e}^{\mathrm{i} u X_t}\right] = \exp\left\{t\left[0.1 \mathrm{i} u - 0.02 u^2 + 2\left(\mathrm{e}^{-0.05 \mathrm{i} u - 0.005 u^2} - 1\right)\right]\right\}.
$$ {numbered=false}

尽管连续漂移率为正（$0.1$），但高频负均值跳跃完全抵消了正漂移，使总体期望增长率归零。
:::

::: exercise {#ex-sp-59 title="Lévy 过程与特征函数"}
设 $\displaystyle L_t = b t + \sigma W_t + \sum_{i = 1}^{N_t} Y_i$，其中 $W_t, N_t, \left(Y_i\right)$ 相互独立，$N_t$ 为强度 $\lambda$ 的泊松过程，$Y_i$ 独立同分布。

1. 证明 $L_t$ 是 Lévy 过程；
2. 推导 $\mathbb{E}\left[\mathrm{e}^{\mathrm{i} u L_t}\right] = \mathrm{e}^{t \psi\left(u\right)}$ 并求出 $\psi\left(u\right)$；
3. 写出对应的 Lévy 测度；
4. 说明有限活跃跳跃与无限活跃跳跃的区别，以及为何 $H \neq 0.5$ 时的分数布朗运动不是 Lévy 过程。
:::

::: solution {fold="closed"}
1. 三分量独立且均具独立平稳增量与随机连续性，故 $L_t$ 为 Lévy 过程；
2. $\psi\left(u\right) = \mathrm{i} b u - \frac{1}{2}\sigma^2 u^2 + \lambda\left(\phi_Y\left(u\right) - 1\right)$；
3. Lévy 测度 $\nu\left(\mathrm{d}z\right) = \lambda F_Y\left(\mathrm{d}z\right)$（$z \neq 0$）；
4. 有限活跃指 $\nu\left(\RR \setminus \left\{0\right\}\right) < +\infty$（有限时间内有限次跳），无限活跃指 $\nu\left(\RR \setminus \left\{0\right\}\right) = +\infty$；$H \neq 0.5$ 时 fBM 增量不独立故非 Lévy 过程。
:::

::: exercise {#ex-sp-60 title="Hawkes 自激点过程"}
考虑指数核 Hawkes 过程 $\displaystyle \lambda\left(t\right) = \mu + \sum_{t_i < t} \alpha \mathrm{e}^{-\beta\left(t - t_i\right)}$，参数 $\mu = 2, \alpha = 0.6, \beta = 1.5$。已知历史事件发生在 $t_1 = 1, t_2 = 1.2, t_3 = 1.5$（无更早事件）。求：

1. 时刻 $t = 2$ 的条件强度；
2. 分支比；
3. 是否满足标准平稳条件；
4. 平稳长期平均强度；
5. 若 $\alpha$ 增至 $2$ 会发生什么？
:::

::: solution {fold="closed"}
1. $\lambda\left(2\right) = 2 + 0.6\left(\mathrm{e}^{-1.5} + \mathrm{e}^{-1.2} + \mathrm{e}^{-0.75}\right) \approx 2.5980$；
2. 分支比 $n = 0.6 / 1.5 = 0.4$；
3. 满足平稳条件 $n < 1$；
4. 长期平均强度 $\bar{\lambda} = 2 / \left(1 - 0.4\right) = 10/3$；
5. 若 $\alpha = 2$ 则 $n = 4/3 > 1$，自激导致速率超临界发散，平稳条件失效。
:::

### 滤过、鞅、停时与二次变差

::: exercise {#ex-sp-61 title="滤过"}
连续抛掷三次硬币，记结果为 $X_1, X_2, X_3$，定义 $\mathcal{F}_n = \sigma\left(X_1, \dots, X_n\right)$。

1. $\mathcal{F}_0, \mathcal{F}_1, \mathcal{F}_2, \mathcal{F}_3$ 各包含多少个事件？
2. 判断事件 $\left\{X_3 = H\right\}$ 是否属于 $\mathcal{F}_1$；
3. 判断事件 $\left\{X_1 = X_2\right\}$ 是否属于 $\mathcal{F}_2$；
4. 解释为何 $\mathcal{F}_1 \subseteq \mathcal{F}_2$。
:::

::: solution {fold="closed"}
1. $\mathcal{F}_n$ 有 $2^n$ 个原子，故事件数为 $2^{2^n}$，依次为 $2, 4, 16, 256$；
2. $\left\{X_3 = H\right\} \notin \mathcal{F}_1$；
3. $\left\{X_1 = X_2\right\} \in \mathcal{F}_2$；
4. 信息随时间单调累积，前两次抛掷可分辨前一次抛掷的所有事件，故 $\mathcal{F}_1 \subseteq \mathcal{F}_2$。
:::

::: exercise {#ex-sp-62 title="适应过程"}
相对于布朗运动的自然滤过，判断以下过程是否为适应过程，并指出哪些过程使用了未来信息：

$$
\begin{aligned}
X_t &= W_t, \\
Y_t &= W_{t + 1}, \\
Z_t &= \int_0^t W_s \dif s, \\
A_t &= \max_{0 \leq s \leq t} W_s, \\
B_t &= W_T \;\; \left(0 \leq t \leq T\right).
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
$X_t, Z_t, A_t$ 仅依赖 $\left[0, t\right]$ 上的历史路径故适应；$Y_t = W_{t + 1}$ 与 $B_t = W_T$（对 $t < T$）均预知了未来信息，非适应过程。
:::

::: exercise {#ex-sp-63 title="随机游走的鞅性质"}
设 $\displaystyle S_n = \sum_{i = 1}^n \xi_i$，其中 $\xi_i$ 独立同分布，$\mathbb{E}\left[\xi_i\right] = \mu$，$\operatorname{Var}\left(\xi_i\right) = \sigma^2$。证明 $M_n = S_n - n\mu$ 是一个鞅，并进一步证明 $M_n^2 - n\sigma^2$ 也是一个鞅。
:::

::: solution {fold="closed"}
记零均值变量 $\eta_i = \xi_i - \mu$，则 $M_{n + 1} = M_n + \eta_{n + 1}$。对 $\mathcal{F}_n$ 取条件期望，利用 $\eta_{n + 1}$ 独立于 $\mathcal{F}_n$ 即得 $\mathbb{E}\left[M_{n + 1} \mid \mathcal{F}_n\right] = M_n$，以及 $\mathbb{E}\left[M_{n + 1}^2 - \left(n + 1\right)\sigma^2 \mid \mathcal{F}_n\right] = M_n^2 + \sigma^2 - \left(n + 1\right)\sigma^2 = M_n^2 - n\sigma^2$。
:::

::: exercise {#ex-sp-64 title="布朗运动的鞅"}
证明下列四个过程均为鞅（先用条件期望与独立增量证明，再用 Itô 公式重新验证）：

$$
\begin{aligned}
M_t^{(1)} &= W_t, \\
M_t^{(2)} &= W_t^2 - t, \\
M_t^{(3)} &= \mathrm{e}^{\theta W_t - \frac{1}{2}\theta^2 t}, \\
M_t^{(4)} &= W_t^3 - 3 t W_t.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
前三个的完整证明见@ref(prop-sp-bm-martingales)；对 $M_t^{(4)} = W_t^3 - 3 t W_t$，令 $\Delta W = W_t - W_s$ 展开立方并利用 $\mathbb{E}\left[\Delta W\right] = \mathbb{E}\left[\left(\Delta W\right)^3\right] = 0$ 与 $\mathbb{E}\left[\left(\Delta W\right)^2\right] = t - s$ 立得鞅性；或用 Itô 公式直接验得四个过程的漂移系数均为零。
:::

::: exercise {#ex-sp-65 title="上鞅与下鞅"}
判断以下过程是鞅、上鞅还是下鞅（给出条件期望推导）：

$$
X_t = W_t^2, \quad Y_t = -W_t^2, \quad Z_t = \mathrm{e}^{W_t}, \quad A_t = W_t + t, \quad B_t = W_t - t.
$$ {numbered=false}
:::

::: solution {fold="closed"}
$W_t^2, \mathrm{e}^{W_t}, W_t + t$ 为下鞅（例如由 Jensen 不等式或直接展开得 $\mathbb{E}\left[W_t^2 \mid \mathcal{F}_s\right] = W_s^2 + t - s \geq W_s^2$）；$-W_t^2, W_t - t$ 为上鞅。
:::

::: exercise {#ex-sp-66 title="停时判断"}
用停时定义 $\left\{\tau \leq t\right\} \in \mathcal{F}_t$ 判断以下随机时间是否为自然滤过下的停时（$\tau_2$ 若有多个最大值取最早者）：

$$
\begin{aligned}
\tau_1 &= \inf\left\{t \geq 0 \mid W_t \geq 2\right\}, \qquad \tau_2 = \argmax_{0 \leq t \leq 10} W_t, \qquad \tau_3 = \inf\left\{t \geq 0 \mid \left\lvert W_t \right\rvert \geq 1\right\}, \\
    \tau_4 &= 5, \qquad \tau_5 = \sup\left\{t \leq 10 \mid W_t = 0\right\}.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
$\tau_1, \tau_3, \tau_4$ 为停时；$\tau_2, \tau_5$ 不是停时，判定全局最大值时刻或最后零点时刻均须观测 $\left(t, 10\right]$ 上的未来轨道。
:::

::: exercise {#ex-sp-67 title="可选停止定理与退出时间"}
设 $\tau = \inf\left\{t \geq 0 \mid W_t \notin \left(-a, b\right)\right\}$（$a, b > 0$）。利用鞅 $W_t$ 与 $W_t^2 - t$ 求：

1. 先到达 $b$ 的概率；
2. 先到达 $-a$ 的概率；
3. $\mathbb{E}\left[\tau\right]$。

说明为何需先对有界停时 $\tau \wedge n$ 应用可选停止定理再取极限。
:::

::: solution {fold="closed"}
完整推导见@ref(ex-sp-exit-time)：$\mathbb{P}\left(W_\tau = b\right) = a / \left(a + b\right)$，$\mathbb{P}\left(W_\tau = -a\right) = b / \left(a + b\right)$，$\mathbb{E}\left[\tau\right] = a b$。因 $\tau$ 无界不能直接套用有界停时版本的可选停止定理，须先作截断 $\tau \wedge n$ 再用单调与控制收敛定理取极限。
:::

::: exercise {#ex-sp-68 title="布朗运动二次变差"}
将区间 $\left[0, T\right]$ 等分为 $n$ 个子区间，定义 $\displaystyle Q_n = \sum_{i = 0}^{n - 1} \left(W_{t_{i + 1}} - W_{t_i}\right)^2$。证明 $\mathbb{E}\left[Q_n\right] = T$，$\operatorname{Var}\left(Q_n\right) = 2 T^2 / n$，从而 $Q_n \xrightarrow{L^2} T$，并解释其与 Itô 运算规则 $\left(\mathrm{d}W_t\right)^2 = \mathrm{d}t$ 的联系。
:::

::: solution {fold="closed"}
完整证明见@ref(thm-sp-bm-qv)：因 $\Delta W_i \sim \mathcal{N}\left(0, T / n\right)$ 独立，得 $\mathbb{E}\left[Q_n\right] = T$ 与 $\operatorname{Var}\left(Q_n\right) = 2 T^2 / n \to 0$，故 $Q_n \xrightarrow{L^2} T$，此即 Itô 规则 $\left(\mathrm{d}W_t\right)^2 = \mathrm{d}t$ 的严格数学含义。
:::

::: exercise {#ex-sp-69 title="二次协变差"}
设 $W_t, B_t$ 为两个独立的标准布朗运动，$\left\lvert \rho \right\rvert \leq 1$，定义

$$
X_t = 2t + 3 W_t, \qquad Y_t = 4t + 2\rho W_t + 2\sqrt{1 - \rho^2}\,B_t.
$$ {numbered=false}

  求 $\left[X\right]_t$、$\left[Y\right]_t$、$\left[X, Y\right]_t$，并计算 $\rho = 0.6, t = 2$ 时的具体数值。
:::

::: solution {fold="closed"}
$\left[X\right]_t = 9t$，$\left[Y\right]_t = \left(4\rho^2 + 4\left(1 - \rho^2\right)\right) t = 4t$，$\left[X, Y\right]_t = 6\rho t$；当 $\rho = 0.6, t = 2$ 时依次为 $18, 8, 7.2$。
:::

::: exercise {#ex-sp-70 title="半鞅与补偿过程"}
设 $N_t$ 是强度为 $\lambda$ 的泊松过程。证明 $M_t = N_t - \lambda t$ 是鞅并写出 $N_t$ 的半鞅分解；进一步求实际二次变差 $\left[N\right]_t, \left[M\right]_t$ 以及可预测二次变差 $\left\langle M \right\rangle_t$，并解释两者之间的区别。
:::

::: solution {fold="closed"}
由独立增量与 $\mathbb{E}\left[N_t - N_s\right] = \lambda\left(t - s\right)$ 知 $M_t = N_t - \lambda t$ 为鞅，半鞅分解为 $N_t = M_t + \lambda t$。因泊松路径每次跳跃幅度为 $1$ 且无连续扩散部分，实际二次变差为 $\displaystyle \left[N\right]_t = \left[M\right]_t = \sum_{s \leq t}\left(\Delta N_s\right)^2 = N_t$；而可预测二次变差（使 $M_t^2 - \left\langle M \right\rangle_t$ 成鞅的可预测增过程）为 $\left\langle M \right\rangle_t = \lambda t$。
:::

### Ito 积分与随机微积分

::: exercise {#ex-sp-71 title="确定性被积函数的 Itô 积分"}
计算下列随机积分的期望、方差与概率分布：

$$
\begin{aligned}
I_1 &= \int_0^T 1\dif W_t, \\
I_2 &= \int_0^T t\dif W_t, \\
I_3 &= \int_0^T \mathrm{e}^{-t}\dif W_t, \\
I_4 &= \int_0^T \sin\left(t\right)\dif W_t.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
四个积分的被积函数均确定性平方可积，故均服从零均值正态分布，由 Itô 等距得方差依次为 $\operatorname{Var}\left(I_1\right) = T$，$\operatorname{Var}\left(I_2\right) = T^3 / 3$，$\operatorname{Var}\left(I_3\right) = \left(1 - \mathrm{e}^{-2T}\right) / 2$，$\operatorname{Var}\left(I_4\right) = \frac{T}{2} - \frac{\sin\left(2T\right)}{4}$。
:::

::: exercise {#ex-sp-72 title="随机被积函数与 Itô 等距"}
设 $\displaystyle I = \int_0^T W_t \dif W_t$。求 $\mathbb{E}\left[I\right]$ 与 $\operatorname{Var}\left(I\right)$；使用 Itô 公式证明 $I = \tfrac{1}{2}\left(W_T^2 - T\right)$；判断 $I$ 是否服从正态分布并给出其分布表达式。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[I\right] = 0$，$\displaystyle \operatorname{Var}\left(I\right) = \int_0^T \mathbb{E}\left[W_t^2\right]\dif t = T^2 / 2$；由@ref(ex-sp-ito-w2) 得 $I = \frac{1}{2}\left(W_T^2 - T\right)$；对 $T > 0$ 不服从正态分布，而是服从平移缩放卡方分布 $I \stackrel{\mathrm{d}}{=} \frac{T}{2}\left(\chi_1^2 - 1\right)$。
:::

::: exercise {#ex-sp-73 title="Itô 公式基础练习"}
使用 Itô 公式计算：

$$
\mathrm{d}\left(W_t^2\right), \quad \mathrm{d}\left(W_t^3\right), \quad \mathrm{d}\left(W_t^4\right), \quad \mathrm{d}\left(\mathrm{e}^{W_t}\right), \quad \mathrm{d}\left(\sin W_t\right), \quad \mathrm{d}\left(\cos W_t\right), \quad \mathrm{d}\left(t W_t\right).
$$ {numbered=false}
:::

::: solution {fold="closed"}
由一维 Itô 公式逐一求得：

$$
\begin{aligned}
\mathrm{d}\left(W^2\right) &= 2 W\dif W + \mathrm{d}t, \qquad \mathrm{d}\left(W^3\right) = 3 W^2\dif W + 3 W\dif t, \qquad \mathrm{d}\left(W^4\right) = 4 W^3\dif W + 6 W^2\dif t, \\
  \mathrm{d}\left(\mathrm{e}^W\right) &= \mathrm{e}^W\dif W + \tfrac{1}{2} \mathrm{e}^W\dif t, \qquad \mathrm{d}\left(\sin W\right) = \cos W\dif W - \tfrac{1}{2}\sin W\dif t, \\
  \mathrm{d}\left(\cos W\right) &= -\sin W\dif W - \tfrac{1}{2}\cos W\dif t, \qquad \mathrm{d}\left(t W\right) = t\dif W + W\dif t.
\end{aligned}
$$ {numbered=false}
:::

::: exercise {#ex-sp-74 title="构造多项式鞅"}
考虑 $M_t = W_t^4 + a t W_t^2 + b t^2$，求常数 $a, b$ 使 $M_t$ 成为鞅，并据此推导 $\mathbb{E}\left[W_t^4\right]$。进一步尝试构造一个以 $W_t^6$ 为最高次项的类似多项式鞅。
:::

::: solution {fold="closed"}
对 $M_t$ 施用 Itô 公式令 $\mathrm{d}t$ 系数为零，得 $6 W_t^2 + a W_t^2 + a t + 2 b t = 0$，解得 $a = -6, b = 3$，即 $M_t = W_t^4 - 6 t W_t^2 + 3 t^2$；由 $\mathbb{E}\left[M_t\right] = 0$ 立得 $\mathbb{E}\left[W_t^4\right] = 3 t^2$。同理可得六阶 Hermite 多项式鞅 $W_t^6 - 15 t W_t^4 + 45 t^2 W_t^2 - 15 t^3$。
:::

::: exercise {#ex-sp-75 title="随机分部积分"}
推导 $\displaystyle \int_0^T t\dif W_t$ 与 $\displaystyle \int_0^T W_t \dif t$ 之间的关系；分别用随机分部积分与协方差函数两种方法求 $\displaystyle \operatorname{Var}\bigl(\int_0^T W_t \dif t\bigr)$ 与 $\displaystyle \operatorname{Cov}\bigl(W_T, \int_0^T W_t \dif t\bigr)$。
:::

::: solution {fold="closed"}
由 $\mathrm{d}\left(t W_t\right) = t\dif W_t + W_t\dif t$ 积分得 $\displaystyle \int_0^T t\dif W_t = T W_T - \int_0^T W_t\dif t$，从而 $\displaystyle \int_0^T W_t\dif t = \int_0^T \left(T - t\right)\dif W_t$；由 Itô 等距得 $\displaystyle \operatorname{Var}\left(\int_0^T W_t\dif t\right) = \int_0^T \left(T - t\right)^2\dif t = T^3 / 3$，$\displaystyle \operatorname{Cov}\left(W_T, \int_0^T W_t\dif t\right) = \int_0^T \left(T - t\right)\dif t = T^2 / 2$（用二重协方差积分 $\displaystyle \iint \min\left(s, t\right)\dif s\dif t$ 亦得同解）。
:::

::: exercise {#ex-sp-76 title="一般 Itô 过程的变量变换"}
给定 $\mathrm{d}X_t = \left(2 X_t + 1\right)\dif t + 3 X_t \dif W_t$，分别求 $\mathrm{d}\left(X_t^2\right)$、$\mathrm{d}\left(X_t^3\right)$、$\mathrm{d}\left(\mathrm{e}^{X_t}\right)$，以及在 $X_t > 0$ 区间内的 $\mathrm{d}\left(\ln X_t\right)$。
:::

::: solution {fold="closed"}
省略下标 $t$，由一维 Itô 公式得：

$$
\begin{aligned}
\mathrm{d}\left(X^2\right) &= \left(13 X^2 + 2 X\right)\dif t + 6 X^2\dif W, \qquad \mathrm{d}\left(X^3\right) = \left(33 X^3 + 3 X^2\right)\dif t + 9 X^3\dif W, \\
  \mathrm{d}\left(\mathrm{e}^X\right) &= \mathrm{e}^X\left(2 X + 1 + 4.5 X^2\right)\dif t + 3 X \mathrm{e}^X\dif W, \qquad \mathrm{d}\left(\ln X\right) = \left(\frac{1}{X} - \frac{5}{2}\right)\dif t + 3\dif W.
\end{aligned}
$$ {numbered=false}
:::

::: exercise {#ex-sp-77 title="多维 Itô 公式"}
设 $\mathrm{d}X_t = \mu_X \dif t + \sigma_X \dif W_t^1$，$\mathrm{d}Y_t = \mu_Y \dif t + \sigma_Y \dif W_t^2$，其中 $\mathrm{d}\left[W^1, W^2\right]_t = \rho\dif t$。求：

1. $\mathrm{d}\left(X_t Y_t\right)$；
2. $\mathrm{d}\left(X_t^2 + Y_t^2\right)$；
3. $\mathrm{d}\left(\mathrm{e}^{X_t + Y_t}\right)$；
4. $X_t, Y_t \neq 0$ 时的 $\mathrm{d}\left(X_t / Y_t\right)$。
:::

::: solution {fold="closed"}
记 $A = \sigma_X^2 + \sigma_Y^2 + 2\rho\sigma_X\sigma_Y$，由多维 Itô 公式得：

$$
\begin{aligned}
\mathrm{d}\left(X Y\right) &= \left(Y\mu_X + X\mu_Y + \rho\sigma_X\sigma_Y\right)\dif t + Y\sigma_X\dif W^1 + X\sigma_Y\dif W^2, \\
  \mathrm{d}\left(X^2 + Y^2\right) &= \left(2 X\mu_X + 2 Y\mu_Y + \sigma_X^2 + \sigma_Y^2\right)\dif t + 2 X\sigma_X\dif W^1 + 2 Y\sigma_Y\dif W^2, \\
  \mathrm{d}\left(\mathrm{e}^{X + Y}\right) &= \mathrm{e}^{X + Y}\left(\mu_X + \mu_Y + \tfrac{1}{2} A\right)\dif t + \mathrm{e}^{X + Y}\left(\sigma_X\dif W^1 + \sigma_Y\dif W^2\right), \\
  \mathrm{d}\left(X / Y\right) &= \left(\frac{\mu_X}{Y} - \frac{X\mu_Y}{Y^2} - \frac{\rho\sigma_X\sigma_Y}{Y^2} + \frac{X\sigma_Y^2}{Y^3}\right)\dif t + \frac{\sigma_X}{Y}\dif W^1 - \frac{X\sigma_Y}{Y^2}\dif W^2.
\end{aligned}
$$ {numbered=false}
:::

::: exercise {#ex-sp-78 title="Itô 与 Stratonovich 转换"}
将下列 Stratonovich 方程转换为等价的 Itô 方程，并求第一个方程的解析解：

$$
\begin{aligned}
\mathrm{d}X_t &= a X_t \dif t + b X_t \circ \mathrm{d}W_t, \\
\mathrm{d}Y_t &= -k Y_t \dif t + \sigma Y_t^2 \circ \mathrm{d}W_t, \\
\mathrm{d}Z_t &= \sin\left(Z_t\right)\dif t + \cos\left(Z_t\right)\circ \mathrm{d}W_t.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
由转换公@ref(eq-sp-strat-to-ito)加上 $\frac{1}{2} b b'$ 漂移修正，三式等价 Itô 方程依次为 $\mathrm{d}X = \left(a + b^2 / 2\right) X\dif t + b X\dif W$、$\mathrm{d}Y = \left(-k Y + \sigma^2 Y^3\right)\dif t + \sigma Y^2\dif W$ 与 $\mathrm{d}Z = \left(\sin Z - \frac{1}{2}\sin Z\cos Z\right)\dif t + \cos Z\dif W$；第一式解析解为 $X_t = X_0 \mathrm{e}^{a t + b W_t}$。
:::

::: exercise {#ex-sp-79 title="随机指数与指数鞅"}
设 $\mathrm{d}X_t = a\left(t\right) X_t \dif t + b\left(t\right) X_t \dif W_t$（$a, b$ 为满足可积条件的确定性函数，$X_0 = x > 0$）。求解析解；进一步证明 $\displaystyle Z_t = \exp\left(\int_0^t b\left(s\right)\dif W_s - \tfrac{1}{2}\int_0^t b\left(s\right)^2\dif s\right)$ 是鞅，并计算 $\mathbb{E}\left[Z_t^p\right]$（$p \in \RR$）。
:::

::: solution {fold="closed"}
对 $\ln X_t$ 应用 Itô 公式得 $\displaystyle X_t = x\exp\Bigl(\int_0^t \left(a\left(s\right) - \tfrac{1}{2} b\left(s\right)^2\right)\dif s + \int_0^t b\left(s\right)\dif W_s\Bigr)$；因 $\displaystyle \int_s^t b\left(u\right)\dif W_u \sim \mathcal{N}\bigl(0, \int_s^t b\left(u\right)^2\dif u\bigr)$ 独立于 $\mathcal{F}_s$，由正态矩母函数立证 $Z_t$ 为鞅，且 $\displaystyle \mathbb{E}\left[Z_t^p\right] = \exp\Bigl(\tfrac{p\left(p - 1\right)}{2}\int_0^t b\left(s\right)^2\dif s\Bigr)$。
:::

::: exercise {#ex-sp-80 title="含跳跃的 Itô 公式"}
设 $X_t = x_0 + \mu t + \sigma W_t + c N_t$，其中 $N_t$ 为与 $W_t$ 独立的泊松过程。使用含跳跃的 Itô 公式计算 $\mathrm{d}\left(X_t^2\right)$ 与 $\mathrm{d}\left(\mathrm{e}^{X_t}\right)$，明确区分连续漂移项、连续布朗噪声项、连续二次变差修正项与跳跃修正项，并说明忽略跳跃修正会导致何种错误。
:::

::: solution {fold="closed"}
应用含跳跃 Itô 公@ref(eq-sp-ito-jumps)得：

$$
\begin{aligned}
\mathrm{d}\left(X_t^2\right) &= \left(2\mu X_{t-} + \sigma^2\right)\dif t + 2\sigma X_{t-}\dif W_t + \left(2 c X_{t-} + c^2\right)\dif N_t, \\
  \mathrm{d}\left(\mathrm{e}^{X_t}\right) &= \mathrm{e}^{X_{t-}}\left(\mu + \tfrac{1}{2}\sigma^2\right)\dif t + \sigma \mathrm{e}^{X_{t-}}\dif W_t + \mathrm{e}^{X_{t-}}\left(\mathrm{e}^c - 1\right)\dif N_t.
\end{aligned}
$$ {numbered=false}

若忽略跳跃修正项，将遗漏 $c^2$ 或 $\mathrm{e}^c - 1 - c$ 等有限跳变高阶项，导致方程系统性失真。
:::

### SDE、数值求解、生成元与 PDE

::: exercise {#ex-sp-81 title="SDE 解析求解"}
分别求下列 SDE 的解析解及 $t = 1$ 时的期望与方差：

$$
\begin{aligned}
\mathrm{d}X_t &= 3\dif t + 2\dif W_t \;\; \left(X_0 = 1\right), \\
\mathrm{d}Y_t &= 2 Y_t \dif t + Y_t \dif W_t \;\; \left(Y_0 = 1\right), \\
\mathrm{d}Z_t &= -2 Z_t \dif t + 3\dif W_t \;\; \left(Z_0 = 1\right).
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
三个方程的解析解及 $t = 1$ 处的矩汇总如下：

| **过程** | **解析解** | **$t = 1$ 期望** | **$t = 1$ 方差** |
| --- | --- | --- | --- |
| $X_t$ | $1 + 3t + 2 W_t$ | $4$ | $4$ |
| $Y_t$ | $\mathrm{e}^{1.5 t + W_t}$ | $\mathrm{e}^2$ | $\mathrm{e}^4\left(\mathrm{e} - 1\right)$ |
| $Z_t$ | $\displaystyle \mathrm{e}^{-2t} + 3\int_0^t \mathrm{e}^{-2\left(t - s\right)}\dif W_s$ | $\mathrm{e}^{-2}$ | $\frac{9}{4}\left(1 - \mathrm{e}^{-4}\right)$ |
:::

::: exercise {#ex-sp-82 title="一般线性 SDE"}
考虑常系数一般线性 SDE $\mathrm{d}X_t = \left(a X_t + b\right)\dif t + \left(c X_t + d\right)\dif W_t$。构造齐次解 $G_t = \exp\left(\left(a - c^2 / 2\right) t + c W_t\right)$，用随机分部积分与 Itô 公式计算 $\mathrm{d}\left(G_t^{-1} X_t\right)$，进而推导原方程的解析积分表达式。
:::

::: solution {fold="closed"}
完整推导见@ref(prop-sp-ou-sol)：$\mathrm{d}\left(G_t^{-1} X_t\right) = \left(b - c d\right) G_t^{-1}\dif t + d G_t^{-1}\dif W_t$，积分即得 $\displaystyle X_t = G_t\Bigl[X_0 + \left(b - c d\right)\int_0^t G_s^{-1}\dif s + d\int_0^t G_s^{-1}\dif W_s\Bigr]$。
:::

::: exercise {#ex-sp-83 title="SDE 的存在性与唯一性"}
判断以下四个 SDE 的系数是否满足全局 Lipschitz 条件与线性增长条件，并讨论能否直接应用经典存在唯一性定理（第四式在非负状态空间及正参数下考虑）：

1. $\mathrm{d}X_t = -2 X_t \dif t + 3\dif W_t$；
2. $\mathrm{d}X_t = X_t^3 \dif t + X_t \dif W_t$；
3. $\mathrm{d}X_t = \sin\left(X_t\right)\dif t + \cos\left(X_t\right)\dif W_t$；
4. $\mathrm{d}X_t = \kappa\left(\theta - X_t\right)\dif t + \sigma\sqrt{X_t}\dif W_t$。
:::

::: solution {fold="closed"}
1. 与 (3) 均满足全局 Lipschitz 与线性增长条件，可直接应用@ref(thm-sp-sde-eu)；
2. 的 $X_t^3$ 两条件均违背，存在有限时间爆炸风险；(4) 在非负空间满足线性增长，但 $\sqrt{x}$ 在零点导数发散不满足全局 Lipschitz，需用专门平方根扩散理论。
:::

::: exercise {#ex-sp-84 title="Euler–Maruyama 手算"}
考虑 $\mathrm{d}X_t = 2\left(5 - X_t\right)\dif t + \mathrm{d}W_t$，$X_0 = 8$，步长 $\Delta t = 0.25$。给定标准正态随机数：

| **$n$** | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- |
| **$Z_n$** | $0.4$ | $-1.2$ | $0.8$ | $-0.3$ |

  用 Euler–Maruyama 方法依次计算 $X_{0.25}, X_{0.5}, X_{0.75}, X_1$。
:::

::: solution {fold="closed"}
取 $\sqrt{\Delta t} = 0.5$，按 $X_{n + 1} = X_n + 0.5\left(5 - X_n\right) + 0.5 Z_n$ 递推得：$X_{0.25} = 6.7$，$X_{0.5} = 5.25$，$X_{0.75} = 5.525$，$X_1 = 5.1125$。
:::

::: exercise {#ex-sp-85 title="Milstein 与精确解比较"}
考虑 GBM：$\mathrm{d}S_t = 0.1 S_t \dif t + 0.4 S_t \dif W_t$，取 $S_0 = 100, \Delta t = 0.25, Z_0 = 0.5$。分别用 Euler–Maruyama、Milstein 方法与 GBM 精确转移公式计算 $S_{0.25}$，并比较两个数值格式相对于精确值的绝对误差。
:::

::: solution {fold="closed"}
$\Delta W_0 = 0.25$，Euler–Maruyama 得 $112.5000$（绝对误差 $1.4289$）；Milstein 加上 $\frac{1}{2}\left(0.4\right)^2\left(100\right)\left(0.25^2 - 0.25\right) = -1.5$ 得 $111.0000$（绝对误差 $0.0711$）；精确解为 $100\exp\left(0.005 + 0.1\right) \approx 111.0711$。
:::

::: exercise {#ex-sp-86 title="强收敛与弱收敛"}
设某 SDE 数值格式的强误差满足 $e\left(h\right) = C h^{1/2}$，当 $h = 0.04$ 时误差为 $0.02$。求 $h = 0.01$ 与 $h = 0.0025$ 时的理论误差；若另一算法的强收敛阶为 $1$ 且在 $h = 0.04$ 时具有相同误差，重新计算上述结果，并解释强收敛与弱收敛分别衡量什么。
:::

::: solution {fold="closed"}
强收敛阶 $0.5$ 时 $C = 0.1$，$h = 0.01$ 与 $0.0025$ 的误差依次为 $0.01$ 与 $0.005$；强收敛阶 $1$ 时 $C = 0.5$，对应误差依次为 $0.005$ 与 $0.00125$。强收敛衡量路径逐轨道逼近精度，弱收敛衡量终端分布与期望的逼近精度。
:::

::: exercise {#ex-sp-87 title="无穷小生成元"}
考虑 OU 过程 $\mathrm{d}X_t = \kappa\left(\theta - X_t\right)\dif t + \sigma\dif W_t$。求其生成元 $\mathcal{L}$，计算 $\mathcal{L} x$、$\mathcal{L} x^2$、$\mathcal{L} x^3$、$\mathcal{L} \mathrm{e}^{a x}$，并利用 Dynkin 公式建立一阶矩与二阶矩的常微分方程。
:::

::: solution {fold="closed"}
$\mathcal{L} f = \kappa\left(\theta - x\right) f' + \frac{1}{2}\sigma^2 f''$，故 $\mathcal{L} x = \kappa\left(\theta - x\right)$，$\mathcal{L} x^2 = 2\kappa x\left(\theta - x\right) + \sigma^2$，$\mathcal{L} x^3 = 3\kappa x^2\left(\theta - x\right) + 3\sigma^2 x$，$\mathcal{L} \mathrm{e}^{a x} = \mathrm{e}^{a x}\left[a\kappa\left(\theta - x\right) + \frac{1}{2} a^2\sigma^2\right]$；由 Dynkin 公式得矩方程 $m_1' = \kappa\left(\theta - m_1\right)$ 与 $m_2' = 2\kappa\theta m_1 - 2\kappa m_2 + \sigma^2$。
:::

::: exercise {#ex-sp-88 title="Fokker–Planck 方程"}
考虑一维扩散 $\mathrm{d}X_t = -\kappa X_t \dif t + \sigma\dif W_t$。写出其 Fokker–Planck 方程，在零概率流条件下求平稳概率密度 $p_\infty\left(x\right)$，并验证其对应分布 $\mathcal{N}\left(0, \sigma^2 / \left(2\kappa\right)\right)$。
:::

::: solution {fold="closed"}
Fokker–Planck 方程为 $p_t = \kappa\partial_x\left(x p\right) + \frac{1}{2}\sigma^2 p_{xx}$；零概率流条件 $-\kappa x p_\infty - \frac{1}{2}\sigma^2 p_\infty' = 0$ 积分归一化得 $p_\infty\left(x\right) = \sqrt{\kappa / \left(\pi\sigma^2\right)} \mathrm{e}^{-\kappa x^2 / \sigma^2}$，即 $\mathcal{N}\left(0, \sigma^2 / \left(2\kappa\right)\right)$。
:::

::: exercise {#ex-sp-89 title="Kolmogorov 后向方程"}
设 $\mathrm{d}X_s = \mu\dif s + \sigma\dif W_s$，定义 $u\left(t, x\right) = \mathbb{E}\left[X_T^2 \mid X_t = x\right]$。先用条件正态分布直接求 $u\left(t, x\right)$，再验证其满足 $u_t + \mu u_x + \tfrac{1}{2}\sigma^2 u_{xx} = 0$ 及终端条件 $u\left(T, x\right) = x^2$。
:::

::: solution {fold="closed"}
给定 $X_t = x$ 有 $X_T \sim \mathcal{N}\left(x + \mu\left(T - t\right),\, \sigma^2\left(T - t\right)\right)$，故 $u\left(t, x\right) = \left(x + \mu\left(T - t\right)\right)^2 + \sigma^2\left(T - t\right)$；计算 $u_t = -2\mu\left(x + \mu\left(T - t\right)\right) - \sigma^2$、$u_x = 2\left(x + \mu\left(T - t\right)\right)$、$u_{xx} = 2$，代入直接验证满足后向方程与终端条件。
:::

::: exercise {#ex-sp-90 title="Feynman–Kac 公式"}
考虑 PDE $u_t + \tfrac{1}{2}\sigma^2 u_{xx} + \mu u_x - r u = 0$，终端条件 $u\left(T, x\right) = \mathrm{e}^{a x}$。写出对应的 SDE，用 Feynman–Kac 公式表示其解，借助正态矩母函数求出闭式解析解，并代回原 PDE 验证。
:::

::: solution {fold="closed"}
对应 SDE 为 $\mathrm{d}X_s = \mu\dif s + \sigma\dif W_s$，由 Feynman–Kac 公式（@ref(thm-sp-feynman-kac)）得 $u\left(t, x\right) = \mathrm{e}^{-r\left(T - t\right)}\EE_{t, x}\left[\mathrm{e}^{a X_T}\right] = \exp\left(a x + \left(a\mu + \tfrac{1}{2} a^2\sigma^2 - r\right)\left(T - t\right)\right)$，求偏导代入即验。
:::

### 测度变换、Girsanov 与金融随机分析

::: exercise {#ex-sp-91 title="离散风险中性测度"}
一只股票当前价格 $100$，一期后可能涨至 $120$ 或跌至 $90$，无风险资产一期增长因子为 $1.05$。求：

1. 风险中性上涨概率 $q$ 与下跌概率 $1 - q$；
2. 执行价 $K = 100$ 的欧式看涨与看跌期权价格；
3. 验证贴现股票价格在风险中性测度下的鞅性质。
:::

::: solution {fold="closed"}
1. 由 $120 q + 90\left(1 - q\right) = 105$ 解得 $q = 0.5$，$1 - q = 0.5$；
2. 看涨期权 $C_0 = 0.5\left(20\right) / 1.05 \approx 9.5238$，看跌期权 $P_0 = 0.5\left(10\right) / 1.05 \approx 4.7619$；
3. $\EE^{\QQ}\left[S_1 / 1.05\right] = \left(0.5 \times 120 + 0.5 \times 90\right) / 1.05 = 100 = S_0$。
:::

::: exercise {#ex-sp-92 title="二叉树模型与动态复制"}
沿用@ref(ex-sp-91) 的模型，构造由股票与无风险资产组成的投资组合 $V = \Delta S + B$ 使其到期支付与执行价 $100$ 的欧式看涨期权完全一致。求 $\Delta, B, V_0$，并验证复制组合定价与风险中性期望定价一致。
:::

::: solution {fold="closed"}
联立 $120\Delta + 1.05 B = 20$ 与 $90\Delta + 1.05 B = 0$，解得 $\Delta = 2/3$，$B = -60/1.05$，初始复制成本 $V_0 = 100\Delta + B = 200/3 - 60/1.05 = 10/1.05 \approx 9.5238$，与风险中性定价完全一致。
:::

::: exercise {#ex-sp-93 title="Girsanov 定理基础"}
设真实世界测度 $\PP$ 下 $\mathrm{d}X_t = 3\dif t + 2\dif W_t^{\PP}$，希望通过测度变换使 $X_t$ 在 $\QQ$ 下满足 $\mathrm{d}X_t = \mathrm{d}t + 2\dif W_t^{\QQ}$。求 Girsanov 参数 $\theta$、Radon–Nikodym 密度过程 $Z_t$、$W_t^{\QQ}$ 与 $W_t^{\PP}$ 的关系，并验证 Novikov 条件。
:::

::: solution {fold="closed"}
由 $3 - 2\theta = 1$ 得 $\theta = 1$，$Z_t = \exp\left(-W_t^{\PP} - \frac{1}{2} t\right)$，$W_t^{\QQ} = W_t^{\PP} + t$；对任意有限 $T$ 有 $\displaystyle \EE^{\PP}\left[\mathrm{e}^{\frac{1}{2}\int_0^T 1^2\dif s}\right] = \mathrm{e}^{T / 2} < +\infty$，Novikov 条件成立。
:::

::: exercise {#ex-sp-94 title="指数倾斜与正态测度变换"}
设在测度 $\PP$ 下 $W_T \sim \mathcal{N}\left(0, T\right)$，定义新概率测度

$$
\frac{\mathrm{d} \QQ}{\mathrm{d} \PP} = \mathrm{e}^{-\theta W_T - \frac{1}{2}\theta^2 T}.
$$ {numbered=false}

  直接使用 $\EE^{\QQ}\left[\mathrm{e}^{u W_T}\right] = \EE^{\PP}\left[\mathrm{e}^{u W_T} \frac{\mathrm{d} \QQ}{\mathrm{d} \PP}\right]$ 推导 $W_T$ 在 $\QQ$ 下的矩母函数与分布，并与 Girsanov 定理比较。
:::

::: solution {fold="closed"}
$\EE^{\QQ}\left[\mathrm{e}^{u W_T}\right] = \mathrm{e}^{-\frac{1}{2}\theta^2 T}\EE^{\PP}\left[\mathrm{e}^{\left(u - \theta\right) W_T}\right] = \mathrm{e}^{-\frac{1}{2}\theta^2 T + \frac{1}{2}\left(u - \theta\right)^2 T} = \mathrm{e}^{-\theta u T + \frac{1}{2} u^2 T}$，表明 $W_T$ 在 $\QQ$ 下服从 $\mathcal{N}\left(-\theta T, T\right)$，与 Girsanov 定理 $W_T^{\PP} = W_T^{\QQ} - \theta T$ 吻合。
:::

::: exercise {#ex-sp-95 title="风险中性 GBM"}
设 $\mathrm{d}S_t = 0.12 S_t \dif t + 0.25 S_t \dif W_t^{\PP}$，无风险利率 $r = 0.04$。求：

1. 市场风险价格 $\theta$；
2. 风险中性测度下的 SDE；
3. $\QQ$ 下 $S_T$ 的分布；
4. 证明贴现价格 $\mathrm{e}^{-r t} S_t$ 是 $\QQ$-鞅；
5. 比较 $\EE^{\PP}\left[S_T\right]$ 与 $\EE^{\QQ}\left[S_T\right]$。
:::

::: solution {fold="closed"}
1. $\theta = \left(0.12 - 0.04\right) / 0.25 = 0.32$；
2. $\mathrm{d}S_t = 0.04 S_t\dif t + 0.25 S_t\dif W_t^{\QQ}$；
3. $\QQ$ 下 $\ln S_T \sim \mathcal{N}\bigl(\ln S_0 + 0.00875 T,\; 0.0625 T\bigr)$；
4. 贴现价格 $\mathrm{e}^{-0.04 t} S_t = S_0 \exp\bigl(0.25 W_t^{\QQ} - 0.03125 t\bigr)$ 为标准指数鞅；
5. $\EE^{\PP}\left[S_T\right] = S_0 \mathrm{e}^{0.12 T} > S_0 \mathrm{e}^{0.04 T} = \EE^{\QQ}\left[S_T\right]$。
:::

::: exercise {#ex-sp-96 title="Black–Scholes PDE 推导"}
假设无股息股票满足 $\mathrm{d}S_t = \mu S_t \dif t + \sigma S_t \dif W_t$，衍生品价格为 $V\left(t, S_t\right)$。用 Itô 公式计算 $\mathrm{d}V$，构造局部 Delta 对冲组合消除布朗风险，利用自融资与无套利条件推导

$$
V_t + r S V_S + \frac{1}{2}\sigma^2 S^2 V_{SS} - r V = 0,
$$ {numbered=false}

  并解释为什么 PDE 中不包含真实世界漂移率 $\mu$。
:::

::: solution {fold="closed"}
完整推导见@ref(thm-sp-black-scholes)：选 $\Delta = V_S$ 消除布朗随机项与漂移 $\mu$，由无套利 $\mathrm{d}\Pi_t = r\Pi_t\dif t$ 即得 Black–Scholes PDE。真实世界漂移 $\mu$ 在 Delta 对冲中被完全抵消。
:::

::: exercise {#ex-sp-97 title="欧式期权定价"}
给定 $S_0 = 100, K = 105, T = 1, r = 0.03, \sigma = 0.2$（无股息，连续复利）。用 Black–Scholes 公式计算 $d_1, d_2$、欧式看涨与看跌期权价格、看涨期权 Delta、Gamma 与 Vega。
:::

::: solution {fold="closed"}
$d_1 \approx 0.006049$，$d_2 \approx -0.193951$；看涨期权 $C \approx 7.1281$，看跌期权 $P \approx 9.0248$；$\Delta_C = \Phi\left(d_1\right) \approx 0.502413$，$\Gamma = \phi\left(d_1\right) / \left(S_0\sigma\sqrt{T}\right) \approx 0.019947$，$\operatorname{Vega} = S_0\phi\left(d_1\right)\sqrt{T} \approx 39.8935$（每 1% 波动率变动对应约 $0.398935$）。
:::

::: exercise {#ex-sp-98 title="Monte Carlo 期权定价"}
对看涨期权支付 $H\left(S_T\right) = \max\left(S_T - K, 0\right)$，证明蒙特卡洛估计量 $\displaystyle \hat{C}_N = \frac{\mathrm{e}^{-r T}}{N}\sum_{i = 1}^N \max\left(S_T^{(i)} - K, 0\right)$ 在独立精确模拟下无偏；推导其方差、标准误差与渐近 95% 置信区间；若希望标准误差缩小至原来的 $1/10$，样本数需扩大多少倍？
:::

::: solution {fold="closed"}
记 $Y = \mathrm{e}^{-r T}\left(S_T - K\right)^+$，独立同分布抽样下 $\mathbb{E}\left[\hat{C}_N\right] = \mathbb{E}\left[Y\right] = C$（无偏），$\operatorname{Var}\left(\hat{C}_N\right) = \operatorname{Var}\left(Y\right) / N$，标准误差 $\operatorname{SE} = s_Y / \sqrt{N}$，渐近 95% 置信区间为 $\hat{C}_N \pm 1.96\operatorname{SE}$；误差缩小为 $1/10$ 需将样本数扩大至 $100$ 倍。
:::

::: exercise {#ex-sp-99 title="Heston 随机波动率模型"}
给定 Heston 模型 $\mathrm{d}S_t = \mu S_t \dif t + \sqrt{v_t}\,S_t \dif W_t^S$，$\mathrm{d}v_t = \kappa\left(\theta - v_t\right)\dif t + \xi\sqrt{v_t}\dif W_t^v$，其中 $\mathrm{d}\left[W^S, W^v\right]_t = \rho\dif t$。求：

1. $\mathrm{d}\ln S_t$；
2. 二维状态 $\left(S_t, v_t\right)$ 的生成元；
3. 风险中性 Heston PDE；
4. 解释 $\rho < 0$ 的建模意义及不完备市场中波动率风险溢价的必要性。
:::

::: solution {fold="closed"}
1. $\mathrm{d}\ln S_t = \left(\mu - \frac{1}{2} v_t\right)\dif t + \sqrt{v_t}\dif W_t^S$；
2. 生成元

$$
\mathcal{L} f = \mu S f_S + \kappa\left(\theta - v\right) f_v + \frac{1}{2} v S^2 f_{SS} + \rho\xi v S f_{Sv} + \frac{1}{2}\xi^2 v f_{vv};
$$ {numbered=false}

(3) 风险中性 PDE 为 $f_t + \mathcal{L}^{\QQ} f - r f = 0$（价格漂移换为 $r S$，方差漂移采风险中性参数）；(4) $\rho < 0$ 刻画下跌伴随波动率飙升的杠杆效应；方差不可直接交易致市场不完备，须指定波动率风险溢价以唯一确定测度 $\QQ$。
:::

::: exercise {#ex-sp-100 title="Merton 跳跃扩散定价"}
风险中性资产价格满足 $\mathrm{d}S_t / S_{t-} = \left(r - \lambda k\right)\dif t + \sigma\dif W_t + \left(Y - 1\right)\dif N_t$，其中 $k = \mathbb{E}\left[Y - 1\right]$，$\ln Y \sim \mathcal{N}\left(\mu_J, \sigma_J^2\right)$，各驱动独立。求：

1. $S_T$ 的解析路径表达式；
2. $k$ 的表达式；
3. 给定 $N_T = n$ 时 $\ln S_T$ 的条件分布；
4. 验证 $\EE^{\QQ}\left[S_T\right] = S_0 \mathrm{e}^{r T}$；
5. 推导欧式看涨期权价格的泊松加权级数形式。
:::

::: solution {fold="closed"}
1. $\displaystyle S_T = S_0 \exp\bigl(\left(r - \lambda k - \tfrac{1}{2}\sigma^2\right) T + \sigma W_T\bigr)\prod_{i = 1}^{N_T} Y_i$；
2. $k = \mathrm{e}^{\mu_J + \frac{1}{2}\sigma_J^2} - 1$；
3. 给定 $N_T = n$ 时 $\ln S_T \sim \mathcal{N}\left(m_n, v_n\right)$，其中 $m_n = \ln S_0 + \left(r - \lambda k - \frac{1}{2}\sigma^2\right) T + n\mu_J$，$v_n = \sigma^2 T + n\sigma_J^2$；
4. 对 $N_T$ 条件化取期望得 $\displaystyle S_0 \mathrm{e}^{\left(r - \lambda k\right) T} \allowbreak \sum_{n = 0}^\infty \frac{\mathrm{e}^{-\lambda T}\left(\lambda T\left(1 + k\right)\right)^n}{n!} = S_0 \mathrm{e}^{r T}$；
5. 对 $N_T$ 全期望展开得泊松加权 Black–Scholes 级数（$v_n > 0$）：

$$
C = \mathrm{e}^{-r T}\sum_{n = 0}^\infty \frac{\mathrm{e}^{-\lambda T}\left(\lambda T\right)^n}{n!}\left[\mathrm{e}^{m_n + \frac{1}{2} v_n}\Phi\left(a_n\right) - K\Phi\left(b_n\right)\right],
$$ {numbered=false}

其中 $a_n = \left(m_n + v_n - \ln K\right) / \sqrt{v_n}$，$b_n = \left(m_n - \ln K\right) / \sqrt{v_n}$。
:::

### SPDE、随机控制与高级应用

::: exercise {#ex-sp-101 title="ODE、PDE、SDE、SPDE 区分"}
对以下五个方程分类，说明状态变量、驱动项与解的性质，并特别解释最后一式为何虽描述随机系统却不一定是 SPDE：

$$
\begin{aligned}
\frac{\mathrm{d} x}{\mathrm{d} t} &= -k x, \qquad u_t = \kappa u_{xx}, \qquad \mathrm{d}X_t = -k X_t \dif t + \sigma\dif W_t, \\
    u_t &= \kappa u_{xx} + \sigma \xi\left(t, x\right), \qquad p_t = -\partial_x\left(b p\right) + \frac{1}{2}\partial_{xx}\left(\sigma^2 p\right).
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
依次为 ODE、PDE、SDE、SPDE、确定性 PDE（Fokker–Planck 方程）。最后一项在确定性系数与初值下，其解为确定性的概率密度函数而非随机场，故不属于 SPDE。
:::

::: exercise {#ex-sp-102 title="随机热方程与谱分解"}
在 $\left[0, L\right]$ 上考虑 $\mathrm{d}u = \kappa u_{xx}\dif t + \sigma\dif W_t\left(x\right)$（$u\left(t, 0\right) = u\left(t, L\right) = 0$，柱状 Wiener 噪声）。取标准正交基 $e_n\left(x\right) = \sqrt{2 / L}\sin\left(n\pi x / L\right)$，展开 $\displaystyle u\left(t, x\right) = \sum_{n = 1}^\infty a_n\left(t\right) e_n\left(x\right)$。求：

1. 拉普拉斯算子特征值；
2. 各 Fourier 系数 $a_n\left(t\right)$ 满足的 SDE；
3. 各模态平稳方差；
4. 解释高频模态衰减更快的原因；
5. 判断一维平稳随机场的期望 $L^2$ 能量是否有限。
:::

::: solution {fold="closed"}
完整推导见@ref(ex-sp-she-fourier)：特征值 $-\lambda_n = -\left(n\pi / L\right)^2$；各模态满足独立 OU 方程 $\mathrm{d}a_n = -\kappa\lambda_n a_n\dif t + \sigma\dif\beta_n\left(t\right)$，平稳方差 $\sigma^2 / \left(2\kappa\lambda_n\right)$；高频衰减率与 $n^2$ 成正比；平稳期望 $L^2$ 能量为 $\sigma^2 L^2 / \left(12\kappa\right) < +\infty$。
:::

::: exercise {#ex-sp-103 title="SPDE 数值离散"}
对一维随机热方程 $u_t = \kappa u_{xx} + \sigma\xi\left(t, x\right)$（时空白噪声），在空间网格 $\Delta x$ 与时间步长 $\Delta t$ 下进行显式有限差分离散。

1. 写出二阶中心差分格式；
2. 推导噪声尺度 $\sigma\sqrt{\Delta t / \Delta x}\,Z_i^n$；
3. 写出完整更新公式；
4. 给出确定性扩散部分的显式稳定性条件；
5. 解释为何不能忽略网格尺度直接使用固定方差噪声。
:::

::: solution {fold="closed"}
完整显式有限差分更新格式为

$$
u_i^{n + 1} = u_i^n + \frac{\kappa\Delta t}{\left(\Delta x\right)^2}\left(u_{i + 1}^n - 2 u_i^n + u_{i - 1}^n\right) + \sigma\sqrt{\frac{\Delta t}{\Delta x}}\,Z_i^n,
$$ {numbered=false}

确定性扩散显式稳定性条件为 $\kappa\Delta t / \left(\Delta x\right)^2 \leq 1/2$。噪声尺度源于时空白噪声在单元上的积分方差正比于 $\Delta t\,\Delta x$，除以空间平均宽度 $\Delta x$ 后标准差必为 $\sqrt{\Delta t / \Delta x}$，若忽略网格尺度则细化网格时解无法收敛至正确极限。
:::

::: exercise {#ex-sp-104 title="随机动态规划"}
系统处于状态 $x$，可选动作 $a \in \left\{0, 1\right\}$，下一期状态 $X_{n + 1} = x + a + \varepsilon_n$（$\mathbb{P}\left(\varepsilon_n = 1\right) = \mathbb{P}\left(\varepsilon_n = -1\right) = 0.5$）。单步成本 $c\left(x, a\right) = x^2 + 2a$，终端成本 $V_2\left(x\right) = x^2$。求：

1. $V_1\left(x\right)$ 的表达式；
2. $x = -2, 0, 2$ 时的最优动作；
3. 初始状态 $X_0 = -1$ 时的 $V_0\left(-1\right)$ 与最优初始动作。
:::

::: solution {fold="closed"}
$V_1\left(x\right) = \min_{a \in \left\{0, 1\right\}}\left\{x^2 + 2a + \left(x + a\right)^2 + 1\right\} = \min\left\{2 x^2 + 1,\, 2 x^2 + 2 x + 4\right\}$；$x = -2, 0, 2$ 时的最优动作与价值依次为 $\left(1, 8\right)$、$\left(0, 1\right)$、$\left(0, 9\right)$；$X_0 = -1$ 时计算两动作期望总成本得 $V_0\left(-1\right) = 5.5$，最优初始动作为 $a = 0$。
:::

::: exercise {#ex-sp-105 title="HJB 与线性二次控制"}
考虑系统 $\mathrm{d}X_t = a_t \dif t + \sigma\dif W_t$ 与目标函数 $\displaystyle J\left(a\right) = \mathbb{E}\left[\int_0^T \left(X_t^2 + a_t^2\right)\dif t + X_T^2\right]$。

1. 建立 HJB 方程；
2. 设 $V\left(t, x\right) = P\left(t\right) x^2 + C\left(t\right)$，推导最优控制 $a^*\left(t, x\right)$；
3. 推导 $P\left(t\right)$ 满足的 Riccati 方程；
4. 求出 $P\left(t\right), C\left(t\right)$ 与最优价值函数。
:::

::: solution {fold="closed"}
HJB 方程为 $V_t + \min_a\left\{x^2 + a^2 + a V_x\right\} + \frac{1}{2}\sigma^2 V_{xx} = 0$，极小化得最优控制 $a^* = -V_x / 2 = -P\left(t\right) x$；代入二次拟解得 Riccati 方程 $P' = P^2 - 1$（$P\left(T\right) = 1$）与 $C' = -\sigma^2 P$（$C\left(T\right) = 0$），解得常数解 $P\left(t\right) \equiv 1$、$C\left(t\right) = \sigma^2\left(T - t\right)$，故最优价值函数 $V\left(t, x\right) = x^2 + \sigma^2\left(T - t\right)$，最优反馈策略 $a_t^* = -X_t$。
:::

::: exercise {#ex-sp-106 title="最优停时与美式看跌期权"}
考虑两期美式看跌期权二叉树模型：$S_0 = 100, u = 1.2, d = 0.8, R = 1.05, K = 100$。求：

1. 风险中性概率；
2. 所有终端节点支付；
3. 第一期各节点的继续持有价值；
4. 哪些节点应提前行权；
5. 初始美式看跌期权价格。
:::

::: solution {fold="closed"}
风险中性概率 $q = \left(1.05 - 0.8\right) / \left(1.2 - 0.8\right) = 0.625$；终端节点支付（$u^2, u d, d^2$）依次为 $0, 4, 36$；第一期上涨节点继续持有价值 $1.4286 > 0$（继续持有），下跌节点继续持有价值 $\left(0.625 \times 4 + 0.375 \times 36\right) / 1.05 \approx 15.2381 < 20$（应提前行权，取 $20$）；初始美式看跌期权价格 $V_0 = \left(0.625 \times 1.4286 + 0.375 \times 20\right) / 1.05 \approx 7.9932$。
:::

::: exercise {#ex-sp-107 title="卡尔曼滤波"}
考虑一维状态空间模型 $X_t = X_{t - 1} + w_t$，$Y_t = X_t + v_t$，独立噪声 $w_t \sim \mathcal{N}\left(0, Q\right)$、$v_t \sim \mathcal{N}\left(0, R\right)$，其中 $Q = 0.2, R = 0.5$。已知上一期估计 $\hat{X}_{t - 1} = 10, P_{t - 1} = 0.8$，当前观测 $Y_t = 12$。求预测状态、预测误差方差、Kalman 增益、更新后的状态估计及估计误差方差。
:::

::: solution {fold="closed"}
预测状态 $\hat{X}_t^- = 10$，预测方差 $P_t^- = 0.8 + 0.2 = 1$，Kalman 增益 $K_t = 1 / \left(1 + 0.5\right) = 2/3$，更新状态估计 $\hat{X}_t = 10 + \frac{2}{3}\left(12 - 10\right) = 34/3$，更新误差方差 $P_t = \left(1 - 2/3\right) \times 1 = 1/3$。
:::

::: exercise {#ex-sp-108 title="Langevin 动力学"}
设 $\mathrm{d}X_t = -U'\left(X_t\right)\dif t + \sqrt{2 / \beta}\dif W_t$，势能 $U\left(x\right) = \tfrac{1}{2} k x^2$（$k > 0$）。

1. 证明其为 OU 过程特例；
2. 写出 Fokker–Planck 方程；
3. 推导平稳密度 $p_\infty\left(x\right) \propto \mathrm{e}^{-\beta U\left(x\right)}$ 及平稳方差；
4. 若改为双势阱 $U\left(x\right) = \tfrac{1}{4} x^4 - \tfrac{1}{2} x^2$，分析势能极小值位置及低温情形下样本分布特征。
:::

::: solution {fold="closed"}
1. $-U'\left(x\right) = -k x$，故 $\mathrm{d}X_t = -k X_t\dif t + \sqrt{2 / \beta}\dif W_t$ 为零均值 OU 过程；
2. (3) 由@ref(prop-sp-langevin-inv) 得平稳分布 $\mathcal{N}\left(0, 1 / \left(\beta k\right)\right)$；(4) 双势阱 $U\left(x\right) = \frac{1}{4} x^4 - \frac{1}{2} x^2$ 的极小值位于 $x = \pm 1$、局部极大值位于 $x = 0$，低温（大 $\beta$）时平稳密度呈现双峰结构，样本高度集中于两势阱底部并偶发越垒跃迁。
:::

::: exercise {#ex-sp-109 title="扩散生成模型"}
考虑前向 SDE $\mathrm{d}X_t = -\tfrac{1}{2}\beta X_t \dif t + \sqrt{\beta}\dif W_t$（$\beta > 0$），初值 $X_0 \sim \mathcal{N}\left(m_0, v_0\right)$ 且独立于未来布朗增量。求：

1. $X_t$ 的解析解；
2. 均值与方差；
3. 概率密度 $p_t\left(x\right)$；
4. 分数函数 $\partial_x \ln p_t\left(x\right)$；
5. 反向时间 SDE；
6. 解释为何 $t \to \infty$ 时前向分布趋向标准正态分布。
:::

::: solution {fold="closed"}
1. $\displaystyle X_t = \mathrm{e}^{-\beta t / 2} X_0 + \sqrt{\beta}\int_0^t \mathrm{e}^{-\beta\left(t - s\right) / 2}\dif W_s$；
2. $m_t = m_0 \mathrm{e}^{-\beta t / 2}$，$v_t = 1 + \left(v_0 - 1\right)\mathrm{e}^{-\beta t}$；
3. $p_t\left(x\right) = \mathcal{N}\left(x; m_t, v_t\right)$；
4. 分数函数 $\partial_x\ln p_t\left(x\right) = -\left(x - m_t\right) / v_t$；
5. 反向时间 SDE 为

$$
\mathrm{d}X_t = \left[-\frac{\beta}{2} X_t + \beta\frac{X_t - m_t}{v_t}\right]\dif t + \sqrt{\beta}\dif\overline{W}_t;
$$ {numbered=false}

(6) 当 $t \to \infty$ 时 $m_t \to 0$ 且 $v_t \to 1$，前向分布忘却初值并收敛至标准正态分布。
:::

::: exercise {#ex-sp-110 title="高级随机分析综合题"}
完成以下四个独立小题：

1. **(A)**  局部时与 Tanaka 公式：利用 $\displaystyle \left\lvert W_t \right\rvert = \int_0^t \operatorname{sgn}\left(W_s\right)\dif W_s + L_t^0$ 求 $\mathbb{E}\left[L_t^0\right]$（标准对称局部时）；
2. **(B)**  Lévy 刻画定理：陈述莱维布朗运动刻画定理，并说明连续局部鞅与布朗运动的关系；
3. **(C)**  后向随机微分方程（BSDE）：在平方可积解范围内求 $\mathrm{d}Y_t = Z_t \dif W_t$（终端条件 $Y_T = W_T^2$）的解 $\left(Y_t, Z_t\right)$；
4. **(D)**  Malliavin 微积分：设 $F = W_T^3$，求其 Malliavin 导数 $D_s F$，并解释它与普通导数的区别。
:::

::: solution {fold="closed"}
(A) 对 Tanaka 公式取期望（随机积分零均值），得 $\mathbb{E}\left[L_t^0\right] = \mathbb{E}\left[\left\lvert W_t \right\rvert\right] = \sqrt{2 t / \pi}$；(B) 见@ref(lem-sp-levy-char)：满足 $M_0 = 0$ 与 $\left[M\right]_t = t$ 的连续局部鞅必为标准布朗运动；(C) 由 $\displaystyle W_T^2 - T = W_t^2 - t + \int_t^T 2 W_s\dif W_s$ 立即读出唯一平方可积解 $Y_t = W_t^2 + T - t$ 与 $Z_t = 2 W_t$；(D) $D_s F = 3 W_T^2 \mathbf{1}_{\left[0, T\right]}\left(s\right)$，刻画随机泛函沿 Cameron–Martin 路径方向扰动的随机变分导数。
:::

### 数值仿真与综合随机建模

::: exercise {#ex-sp-111 title="随机游走与布朗运动模拟"}
数值模拟 1000 条对称随机游走路径，每条 1000 步，使用 $1 / \sqrt{n}$ 空间缩放。完成以下分析：

1. 绘制 20 条样本路径；
2. 计算终点的样本均值与方差；
3. 绘制终点直方图并与标准正态密度对比；
4. 比较不同时间步数下的收敛现象。
:::

::: solution {fold="closed"}
生成 $1000 \times 1000$ 独立对称 $\pm 1$ 步长阵列，除以 $\sqrt{1000}$ 后沿时间轴累加。终点样本均值趋近 $0$、样本方差趋近 $1$，直方图与标准正态密度高度吻合；步数越密，路径形态越逼近连续布朗运动。
:::

::: exercise {#ex-sp-112 title="马尔可夫链模拟"}
对转移矩阵

$$
\mathbf{P} = \begin{bmatrix} 0.8 & 0.1 & 0.1 \\ 0.2 & 0.6 & 0.2 \\ 0.1 & 0.3 & 0.6 \end{bmatrix}
$$ {numbered=false}

  模拟 $100{,}000$ 次状态转移。完成：

1. 绘制前 100 步状态演化；
2. 统计三状态经验频率；
3. 求理论平稳分布并比较；
4. 利用转移频数反向估计转移矩阵。
:::

::: solution {fold="closed"}
理论平稳分布由 $\boldsymbol{\pi} = \boldsymbol{\pi} \mathbf{P}$ 解得 $\boldsymbol{\pi} = \left(10/23,\, 7/23,\, 6/23\right) \approx \left(0.4348,\, 0.3043,\, 0.2609\right)$；转移矩阵的极大似然估计为经验转移频数行归一化 $\displaystyle \hat{P}_{ij} = N_{ij} / \sum_k N_{ik}$。
:::

::: exercise {#ex-sp-113 title="泊松过程与 Hawkes 过程模拟"}
分别模拟 $\lambda_{\mathrm{Poisson}} = 4$ 与 $\displaystyle \lambda_{\mathrm{Hawkes}}\left(t\right) = 2 + \sum_{t_i < t} 0.8 \mathrm{e}^{-1.6\left(t - t_i\right)}$（空历史启动并适当设置预热区间，两者长期平均强度均为 4）。完成：

1. 用指数等待时间生成泊松事件；
2. 用 Ogata 稀疏化算法模拟 Hawkes 过程；
3. 绘制事件时刻与 Hawkes 条件强度；
4. 比较事件聚集性及不同窗口内事件数的均值与方差。
:::

::: solution {fold="closed"}
两模型长期平均强度均为 $4$（Hawkes 分支比 $0.8 / 1.6 = 0.5$）。Ogata 稀疏化算法维护当前强度上界 $U = \lambda\left(t^+\right)$，抽等待时间 $\Delta t \sim \operatorname{Exp}\left(U\right)$，以概率 $\lambda\left(t + \Delta t\right) / U$ 接受事件（接受时强度跃升 $\alpha$，拒绝时仅作指数衰减更新）。Hawkes 过程显著过离散，窗口计数方差远大于均值。
:::

::: exercise {#ex-sp-114 title="GBM 价格路径与参数估计"}
模拟 $\mathrm{d}S_t = 0.08 S_t \dif t + 0.3 S_t \dif W_t$（$S_0 = 100, T = 1, N = 252$），生成 $10{,}000$ 条路径。完成：

1. 验证期末分布的理论均值与方差；
2. 根据对数收益率反估 $\mu, \sigma$；
3. 比较均值与中位数；
4. 绘制 5%、50%、95% 分位数随时间的演化曲线。
:::

::: solution {fold="closed"}
记对数收益率 $R_i = \ln\left(S_{i + 1} / S_i\right)$，极大似然估计为 $\hat{\sigma} = \sqrt{\widehat{\operatorname{Var}}\left(R_i\right) / \Delta t}$、$\hat{\mu} = \overline{R} / \Delta t + \frac{1}{2}\hat{\sigma}^2$；理论值 $\mathbb{E}\left[S_1\right] = 100 \mathrm{e}^{0.08} \approx 108.33$，$\operatorname{Median}\left(S_1\right) = 100 \mathrm{e}^{0.035} \approx 103.56$，$p$-分位数曲线为 $Q_p\left(t\right) = S_0\exp\left(\left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma\sqrt{t}\,\Phi^{-1}\left(p\right)\right)$。
:::

::: exercise {#ex-sp-115 title="OU 过程与均值回归参数估计"}
模拟 $\mathrm{d}X_t = 1.5\left(5 - X_t\right)\dif t + 0.8\dif W_t$（$X_0 = 10$，总时长 100，步长 0.01）。完成：

1. 用精确离散转移公式生成路径；
2. 用 $\mathrm{AR}\left(1\right)$ 回归估计离散参数并反推连续 OU 参数及半衰期；
3. 绘制样本自相关函数并与理论自相关函数比较；
4. 分析样本长度对估计误差的影响。
:::

::: solution {fold="closed"}
采用精确离散格式 $X_{n + 1} = \theta + \left(X_n - \theta\right)\mathrm{e}^{-\kappa\Delta t} + \sigma\sqrt{\left(1 - \mathrm{e}^{-2\kappa\Delta t}\right) / \left(2\kappa\right)}\,Z_n$ 生成路径；理论半衰期 $\left(\ln 2\right) / 1.5 \approx 0.4621$，平稳方差 $0.8^2 / 3 \approx 0.2133$；回归估计须检验斜率 $\hat{b} \in \left(0, 1\right)$，样本总时长越长，漂移回归速度 $\kappa$ 的估计偏差越小。
:::

::: exercise {#ex-sp-116 title="二次变差数值验证"}
在 $\left[0, 1\right]$ 上生成含 $65{,}536 = 2^{16}$ 步的布朗运动路径，对 $X_t = t^2$、$Y_t = W_t$、$Z_t = 3 W_t + 2t$ 在嵌套划分 $n = 2^4, 2^5, \dots, 2^{16}$ 上计算平方增量和，验证其分别收敛至 $0, 1, 9$，并重复多条路径检验。
:::

::: solution {fold="closed"}
在最细网格 $N = 2^{16}$ 上生成单条布朗轨道，按步距 $2^{16 - k}$（$k = 4, \dots, 16$）子采样并累加相邻平方差；随着 $k$ 增大，三个过程的平方增量和分别清晰收敛至 $0$、$1$ 与 $9$。
:::

::: exercise {#ex-sp-117 title="SDE 数值算法收敛实验"}
对 GBM $\mathrm{d}X_t = 0.2 X_t \dif t + 0.5 X_t \dif W_t$（$X_0 = 1, T = 1$），在 $\Delta t = 2^{-3}, 2^{-4}, \dots, 2^{-10}$ 上使用共同布朗路径比较 Euler–Maruyama、Milstein 与精确解，计算强误差

$$
e_{\mathrm{strong}}\left(h\right) = \frac{1}{M}\sum_{i = 1}^M \left\lvert X_T^{(i, h)} - X_T^{(i)} \right\rvert
$$ {numbered=false}

  与弱误差

$$
e_{\mathrm{weak}}\left(h\right) = \left\lvert \frac{1}{M}\sum_{i = 1}^M \left(\left(X_T^{(i, h)}\right)^2 - \left(X_T^{(i)}\right)^2\right) \right\rvert,
$$ {numbered=false}

  绘制双对数误差图并做线性回归估计收敛阶。
:::

::: solution {fold="closed"}
先在最细步长 $\Delta t = 2^{-10}$ 上生成布朗增量，再逐层两两合并构造粗网格增量以确保共同驱动路径；双对数回归斜率应分别逼近 $0.5$（Euler–Maruyama 强阶）与 $1.0$（Milstein 强阶）；理论二阶矩 $\mathbb{E}\left[X_T^2\right] = \mathrm{e}^{\left(2\mu + \sigma^2\right) T} = \mathrm{e}^{0.65}$ 可用于核验弱误差。
:::

::: exercise {#ex-sp-118 title="Monte Carlo 定价与方差缩减"}
给定 $S_0 = 100, K = 100, r = 0.05, \sigma = 0.2, T = 1$，分别用 Black–Scholes 解析公式、普通蒙特卡洛、对偶变量法（Antithetic Variates）与控制变量法（以贴现终端价格为控制变量，期望为 $S_0$）在 $N = 10^3, 10^4, 10^5, 10^6$ 下计算欧式看涨期权价格，比较估计值、标准误差、95% 置信区间与计算效率。
:::

::: solution {fold="closed"}
Black–Scholes 解析价格为 $C \approx 10.4506$。对偶变量法配对 $\left(Z, -Z\right)$ 以独立对均值估计方差；控制变量法取 $X = \mathrm{e}^{-r T} S_T$（已知 $\mathbb{E}\left[X\right] = S_0$），构造 $Y_{\mathrm{CV}} = Y - b\left(X - S_0\right)$，最优系数 $b^* = \operatorname{Cov}\left(X, Y\right) / \operatorname{Var}\left(X\right)$（宜用独立预备样本估计 $b^*$ 以免引入小样本偏差），可大幅降低标准误差。
:::

::: exercise {#ex-sp-119 title="随机热方程模拟"}
在 $\left[0, 1\right]$ 上用@ref(ex-sp-103) 的有限差分法模拟 $u_t = 0.1 u_{xx} + 0.05\xi\left(t, x\right)$，边界条件 $u\left(t, 0\right) = u\left(t, 1\right) = 0$，初值 $u\left(0, x\right) = \sin\left(\pi x\right)$。完成：

1. 绘制不同时刻温度场与时空热力图；
2. 对比有噪与无噪解并验证多条路径均值逼近确定性热方程解；
3. 研究空间网格变化对噪声尺度与显式稳定性的影响。
:::

::: solution {fold="closed"}
无噪确定性解及多路径理论均值场为 $\mathbb{E}\left[u\left(t, x\right)\right] = \mathrm{e}^{-0.1\pi^2 t}\sin\left(\pi x\right)$；例如取 $\Delta x = 0.02, \Delta t = 0.001$，稳定性参数 $0.1\left(0.001\right) / 0.02^2 = 0.25 \leq 0.5$，单步单格噪声标准差为 $0.05\sqrt{0.001 / 0.02} \approx 0.01118$。
:::

::: exercise {#ex-sp-120 title="完整随机系统建模项目"}
对假想金融市场构建综合随机模型（含 GBM 价格扩散、CIR 随机方差、Merton 跳跃扩散、Hawkes 自激强度与相关布朗运动）：

$$
\begin{aligned}
\frac{\mathrm{d}S_t}{S_{t-}} &= \left(\mu - \lambda_t k\right)\dif t + \sqrt{v_t}\dif W_t^S + \left(Y - 1\right)\dif N_t, \\
    \mathrm{d}v_t &= \kappa\left(\theta - v_t\right)\dif t + \xi\sqrt{v_t}\dif W_t^v, \qquad \lambda_t = \lambda_0 + \sum_{t_i < t} \alpha \mathrm{e}^{-\beta\left(t - t_i\right)},
\end{aligned}
$$ {numbered=false}

  其中 $\ln Y \sim \mathcal{N}\left(\mu_J, \sigma_J^2\right)$，跳跃标记独立同分布且独立于连续噪声，事件过程从空历史启动。参数设定如下（时间单位：年）：

| **参数** | **数值** | **参数** | **数值** | **参数** | **数值** |
| --- | --- | --- | --- | --- | --- |
| $S_0$ | $100$ | $\mu$ | $0.08$ | $v_0$ | $0.04$ |
| $\kappa$ | $3$ | $\theta$ | $0.04$ | $\xi$ | $0.3$ |
| $\rho$ | $-0.6$ | $\lambda_0$ | $2$ | $\alpha$ | $0.8$ |
| $\beta$ | $1.6$ | $\mu_J$ | $-0.03$ | $\sigma_J$ | $0.08$ |

  要求完成：

1. 检验 Feller 条件与 Hawkes 平稳条件并计算长期平均跳跃强度；
2. 构造相关布朗运动与正值保持 CIR 离散格式；
3. 模拟价格、方差与跳跃强度路径；
4. 分析对数收益率的均值、方差、偏度、峰度以及收益率与平方收益率的自相关；
5. 与标准 GBM 对照并估计 VaR 与 Expected Shortfall；
6. 讨论厚尾、波动率聚集、跳跃聚集以及参数可识别性与模型风险。
:::

::: solution {fold="closed"}
1. Feller 条件 $2\kappa\theta = 0.24 > 0.09 = \xi^2$ 成立；Hawkes 分支比 $0.8 / 1.6 = 0.5 < 1$ 平稳，长期平均跳跃强度 $4$ 次/年，长期平均方差 $0.04$（均方根波动率 $20\%$），平均相对跳幅 $k = \mathrm{e}^{-0.03 + 0.0032} - 1 \approx -2.6444\%$；
2. 用 Cholesky 构造相关增量 $\Delta W^S = \sqrt{\Delta t}\,Z_1$、$\Delta W^v = \sqrt{\Delta t}\,\left(\rho Z_1 + \sqrt{1 - \rho^2} Z_2\right)$，方差步进采用全截断正值保持格式；
3. –(4) 对数价格步进 $\displaystyle \Delta\ln S = \left(\mu - \lambda_t k - \frac{1}{2} v_t\right)\Delta t + \sqrt{v_t}\,\Delta W_t^S + \sum_{j = 1}^{\Delta N_t} \ln Y_j$，统计呈现负偏度、高峰度与平方收益率显著正自相关；(5)–(6) 对损失 $L$ 按 $\operatorname{VaR}_\alpha\left(L\right) = F_L^{-1}\left(\alpha\right)$ 与 $\displaystyle \operatorname{ES}_\alpha\left(L\right) = \frac{1}{1 - \alpha}\int_\alpha^1 \operatorname{VaR}_u\left(L\right)\dif u$ 估计，尾部风险显著高于同波动率 GBM，同时高维耦合参数在有限样本下存在可识别性与模型误设风险。
:::
