---
id: ch-sp-fundamentals
title: "随机过程基础与经典离散模型"
---

# 随机过程基础与经典离散模型

随机过程与随机微积分（Stochastic Processes & Stochastic Calculus）是概率论、测度论、微积分与微分方程深度交叉形成的现代数学分支，核心任务在于刻画随机现象随时间或空间的动态演化规律，并对其建立分析、推断与控制框架[@oksendal-sde; @karatzas-shreve]。如果说经典概率论（参见 @ref(part-prob)）聚焦于单个或有限个随机变量的静态分布结构，那么随机过程理论研究的是由时间或空间指标参数化的整个随机变量族，而随机微积分则进一步解决如何对处处不可微的随机路径建立积分学与微分方程理论。本章首先给出随机过程的严格定义与统计刻画，继而系统展开随机游走、离散与连续时间马尔可夫链、泊松过程及更新过程等基础模型。

## 随机过程的基本概念与统计结构 {#sec-sp-fundamentals}

### 随机过程的定义与双重视角

在公理化概率空间框架（参见@ref(def-prob-kolmogorov) 与 @ref(math-foundations::part-sets, text="《数学基础》集合论") 集合测度基础）下，随机过程将不确定性赋予整条时间演化轨道。

::: definition {#def-sp-process title="随机过程"}
设 $\left(\Omega, \mathcal{F}, \PP\right)$ 为概率空间，$\left(S, \mathcal{S}\right)$ 为可测状态空间，$T$ 为非空指标集（通常取时间集合）。若映射

$$
X \colon T \times \Omega \to S, \qquad \left(t, \omega\right) \mapsto X_t\left(\omega\right),
$$ {#eq-sp-process-def}

  满足对每个固定的 $t \in T$，映射 $\omega \mapsto X_t\left(\omega\right)$ 均为 $\left(\mathcal{F}, \mathcal{S}\right)$-可测函数（即 $S$-值随机变量），则称随机变量族 $X = \left\{X_t \mid t \in T\right\}$ 为定义在 $\left(\Omega, \mathcal{F}, \PP\right)$ 上、取值于状态空间 $S$ 的随机过程（Stochastic Process）。
:::

@ref(def-sp-process) 天然提供了观察随机过程的两个互补视角。当固定时刻 $t \in T$ 时，$X_t\left(\cdot\right)$ 是一个取值于 $S$ 的随机变量，其概率分布刻画了系统在该横截面上的不确定性；当固定样本点 $\omega \in \Omega$ 时，映射 $t \mapsto X_t\left(\omega\right)$ 是一条以 $T$ 为定义域的确定性函数，称为过程对应于实现 $\omega$ 的样本路径（Sample Path）或轨道。例如，若 $S_t$ 表示某金融资产在时刻 $t$ 的价格，则不同的随机结果 $\omega$ 对应市场未来可能出现的各条价格轨迹，而固定某一未来时刻 $t_0$ 时，所有轨迹在 $t_0$ 处的取值共同形成随机变量 $S_{t_0}$ 的横截面分布。

根据时间指标集 $T$ 与状态空间 $S$ 各自为离散集合（有限集或可数集）还是连续区间，可将随机过程划分为四种基本类型，如@ref(tab-sp-classification)所示。当 $T = \NN$（或 $\ZZ$）时，过程称为离散时间随机过程（Discrete-time Stochastic Process），通常写作序列 $\left(X_n\right)_{n \geq 0}$；当 $T = \left[0, +\infty\right)$ 或 $\left[0, T_0\right]$ 时，过程称为连续时间随机过程（Continuous-time Stochastic Process），记作 $\left\{X_t \mid t \geq 0\right\}$。

::: table {#tab-sp-classification caption="随机过程按时间指标与状态空间的四种基本分类"}
| **时间指标 $T$** | **状态空间 $S$** | **典型代表模型** |
| --- | --- | --- |
| 离散 | 离散 | 有限或可数状态离散时间马尔可夫链、简单随机游走 |
| 离散 | 连续 | 离散时间自回归序列（AR/MA）、每日资产收益率序列 |
| 连续 | 离散 | 泊松计数过程、连续时间马尔可夫链、更新过程 |
| 连续 | 连续 | 标准布朗运动、几何布朗运动、Ornstein–Uhlenbeck 过程 |
:::

::: remark
时间指标连续并不意味着样本路径必然连续。例如齐次泊松过程定义在连续时间 $T = \left[0, +\infty\right)$ 上，但其每条样本路径均呈右连续左极限存在的阶梯状跳跃形态。
:::

### 矩函数、有限维分布与平稳性

在实值随机过程的研究中，若对一切 $t \in T$ 均有 $\mathbb{E}\left[X_t^2\right] < +\infty$，则称 $X$ 为二阶过程（Second-order Process），其一阶与二阶统计结构由下述特征函数刻画。

::: definition {#def-sp-moments title="均值、方差、自协方差与有限维分布"}
设 $\left\{X_t \mid t \in T\right\}$ 为实值二阶随机过程。

1. 均值函数（Mean Function）定义为 $m_X\left(t\right) = \mathbb{E}\left[X_t\right]$；

2. 方差函数（Variance Function）定义为 $v_X\left(t\right) = \operatorname{Var}\left(X_t\right) = \mathbb{E}\left[\left(X_t - m_X\left(t\right)\right)^2\right]$；

3. 自协方差函数（Autocovariance Function）定义为

$$
C_X\left(s, t\right) = \operatorname{Cov}\left(X_s, X_t\right) = \mathbb{E}\left[\left(X_s - m_X\left(s\right)\right)\left(X_t - m_X\left(t\right)\right)\right];
$$ {#eq-sp-autocov}

4. 当 $v_X\left(s\right) v_X\left(t\right) > 0$ 时，自相关函数（Autocorrelation Function）定义为

$$
\rho_X\left(s, t\right) = \frac{C_X\left(s, t\right)}{\sqrt{v_X\left(s\right) v_X\left(t\right)}}.
$$ {numbered=false}

5. 对任意正整数 $n$ 与任意有限个时刻 $t_1, \dots, t_n \in T$，随机向量 $\left(X_{t_1}, X_{t_2}, \dots, X_{t_n}\right)$ 的联合概率分布称为该过程的一族有限维分布（Finite-dimensional Distributions）。
:::

在乘积空间 $S^T$ 的柱状 $\sigma$-代数上，一族满足对称性与边缘相容性的有限维分布唯一确定随机过程的法则（Kolmogorov 扩张定理，参见[@billingsley-pm; @durrett-probability]）。由此可见，仅知悉每个单独时刻 $t$ 处 $X_t$ 的边缘分布远不足以确定整个过程，因为边缘分布完全丢失了不同时刻之间的跨期依赖结构。

当随机系统的统计规律不随时间原点平移而改变时，便得到平稳性的概念。

::: definition {#def-sp-stationarity title="严格平稳与弱平稳"}
设指标集 $T$ 对平移封闭（如 $T = \NN, \ZZ, \left[0, +\infty\right)$ 或 $\RR$）。

1. 若对任意正整数 $n$、任意时刻 $t_1, \dots, t_n \in T$ 以及任意使 $t_k + h \in T$ 成立的平移量 $h$，均有有限维分布相等

$$
\left(X_{t_1}, \dots, X_{t_n}\right) \stackrel{\mathrm{d}}{=} \left(X_{t_1 + h}, \dots, X_{t_n + h}\right),
$$ {#eq-sp-strict-stat}

则称 $X$ 为严格平稳过程（Strictly Stationary Process）。

2. 若 $X$ 为二阶过程，且存在常数 $\mu \in \RR$、$\sigma^2 \in \left[0, +\infty\right)$ 以及仅依赖于时间差 $h$ 的函数 $\gamma\left(h\right)$，使得对一切合法的 $t, t + h \in T$ 成立

$$
\mathbb{E}\left[X_t\right] = \mu, \qquad \operatorname{Var}\left(X_t\right) = \sigma^2, \qquad \operatorname{Cov}\left(X_t, X_{t + h}\right) = \gamma\left(h\right),
$$ {#eq-sp-weak-stat}

则称 $X$ 为弱平稳过程（Weakly Stationary Process，又称宽平稳或二阶平稳过程）。
:::

若严格平稳过程具有有限二阶矩，则必为弱平稳过程；反之一般不成立，但对高斯过程而言，由于联合分布完全由均值函数与自协方差函数唯一决定，弱平稳与严格平稳完全等价。需要注意，平稳性是概率法则层面而非单条样本路径外观的性质。在实际金融时间序列建模中，资产价格通常呈现明显的非平稳漂移与扩散，而对数收益率在较短时期内往往可近似视为弱平稳过程。

### 独立增量、平稳增量与遍历性

除平稳性外，刻画动态随机演化的另一核心结构是增量性质。对任意 $s < t$，称差值 $X_t - X_s$ 为过程在区间 $\left[s, t\right]$ 上的增量（Increment）。若对任意递增时刻序列 $t_0 < t_1 < \dots < t_n$，增量 $X_{t_1} - X_{t_0}, X_{t_2} - X_{t_1}, \dots, X_{t_n} - X_{t_{n - 1}}$ 相互独立，则称过程具有独立增量（Independent Increments）；若对任意 $t$ 与 $h > 0$，增量 $X_{t + h} - X_t$ 的概率分布仅依赖于时间长度 $h$ 而不依赖于起点 $t$，则称过程具有平稳增量（Stationary Increments）。标准布朗运动与齐次泊松过程均同时具备独立增量与平稳增量，但二者均不是平稳过程，因为它们的方差随时间线性增长。

在实际统计推断与物理观测中，我们往往只能记录一条足够长的样本路径，而无法在相同初始条件下重复观测无数条平行轨道。遍历性（Ergodicity）理论正是研究能否以单条路径上的时间平均替代总体概率期望。例如，对平稳过程 $\left\{X_t \mid t \geq 0\right\}$，均值遍历性要求在适当收敛意义（如 $L^2$ 或几乎必然收敛）下满足

$$
\lim_{T \to +\infty} \frac{1}{T} \int_0^T X_t \dif t = \mathbb{E}\left[X_0\right].
$$ {#eq-sp-ergodicity}

平稳性本身并不自动蕴含遍历性。例如设 $X_t = A + \varepsilon_t$，其中 $A \sim \mathcal{N}\left(0, 1\right)$ 为一次抽取后固定不变的随机偏移量，$\varepsilon_t$ 为独立于 $A$ 的标准正态白噪声，则过程严格平稳且总体均值 $\mathbb{E}\left[X_t\right] = 0$，但沿单条路径的时间平均几乎必然收敛于随机变量 $A$ 而非 $0$，因而失去均值遍历性。

## 随机游走与马尔可夫链 {#sec-sp-markov}

### 简单对称随机游走

随机游走（Random Walk）是离散时间随机过程最经典的原型，也是经由时间与空间缩放构造连续时间布朗运动的出发点。

::: definition {#def-sp-random-walk title="简单对称随机游走"}
设 $\xi_1, \xi_2, \dots$ 是独立同分布随机变量序列，满足 $\mathbb{P}\left(\xi_i = +1\right) = \mathbb{P}\left(\xi_i = -1\right) = \tfrac{1}{2}$。给定初值 $X_0$，定义部分和序列

$$
X_n = X_0 + \sum_{i = 1}^n \xi_i, \qquad n \in \NN,
$$ {#eq-sp-random-walk}

  称为简单对称随机游走（Simple Symmetric Random Walk）。
:::

当 $X_0 = 0$ 时，利用独立性与 $\mathbb{E}\left[\xi_i\right] = 0$、$\operatorname{Var}\left(\xi_i\right) = 1$，立得 $\mathbb{E}\left[X_n\right] = 0$，$\operatorname{Var}\left(X_n\right) = n$，标准差 $\operatorname{Std}\left(X_n\right) = \sqrt{n}$。此外，对任意 $0 \leq m \leq n$，将 $X_n$ 拆分为 $X_m + \left(X_n - X_m\right)$ 并利用增量独立性，即得 $\operatorname{Cov}\left(X_m, X_n\right) = \operatorname{Var}\left(X_m\right) = \min\left(m, n\right)$。

随机游走的波动幅度按步数的平方根 $\sqrt{n}$ 扩张。由中心极限定理（@ref(thm-prob-clt)），对每个固定时刻 $t > 0$，缩放过程 $\displaystyle W_t^{(n)} = n^{-1/2} \sum_{k = 1}^{\lfloor n t \rfloor} \xi_k$ 依分布收敛于 $\mathcal{N}\left(0, t\right)$；更深刻地，在连续路径空间 $C\left(\left[0, T\right]\right)$ 上进行线性插值后，整个随机游走路径族弱收敛至标准布朗运动，这即著名的 Donsker 不变原理（参见[@durrett-probability]）。

### 离散时间马尔可夫链与 Chapman–Kolmogorov 方程

随机游走具有如下关键特征：在已知当前位置的条件下，未来一步的走向仅取决于当前位置，而与此前经过的全部路径无关。将这一“无记忆性”抽象到一般状态空间，便得到马尔可夫过程。

::: definition {#def-sp-markov title="离散时间马尔可夫链与转移矩阵"}
设状态空间 $S$ 为有限或可数集合。离散时间随机过程 $\left(X_n\right)_{n \geq 0}$ 称为马尔可夫链（Markov Chain），若对一切 $n \in \NN$ 及状态 $i_0, i_1, \dots, i_{n - 1}, i, j \in S$（当条件事件概率为正时），均满足马尔可夫性质（Markov Property）：

$$
\mathbb{P}\left(X_{n + 1} = j \mid X_n = i, X_{n - 1} = i_{n - 1}, \dots, X_0 = i_0\right) = \mathbb{P}\left(X_{n + 1} = j \mid X_n = i\right).
$$ {#eq-sp-markov-prop}

  若右端一步转移概率不依赖于时刻 $n$，则称该链时间齐次（Time-homogeneous），记 $P_{ij} = \mathbb{P}\left(X_{n + 1} = j \mid X_n = i\right)$。矩阵 $\mathbf{P} = \left(P_{ij}\right)_{i, j \in S}$ 称为一步状态转移矩阵（Transition Matrix），其元素满足非负性与行和归一化条件：

$$
P_{ij} \geq 0, \qquad \sum_{j \in S} P_{ij} = 1 \quad \left(\forall i \in S\right).
$$ {#eq-sp-transition-matrix}
:::

需要注意，马尔可夫性质断言的是给定当前状态后过去与未来的条件独立性，而绝不意味着不同时刻的状态无条件独立，也不要求过程平稳。进一步定义 $n$ 步转移概率为 $P_{ij}^{(n)} = \mathbb{P}\left(X_{m + n} = j \mid X_m = i\right)$（约定 $\mathbf{P}^{(0)} = \mathbf{I}$）。多步转移概率满足如下基本半群恒等式。

::: proposition {#prop-sp-ck title="Chapman–Kolmogorov 方程"}
对时间齐次离散时间马尔可夫链，任意非负整数 $m, n \in \NN$ 及状态 $i, j \in S$ 满足

$$
P_{ij}^{(m + n)} = \sum_{k \in S} P_{ik}^{(m)} P_{kj}^{(n)}.
$$ {#eq-sp-ck}

  写成矩阵形式即 $\mathbf{P}^{(m + n)} = \mathbf{P}^{(m)} \mathbf{P}^{(n)}$，从而 $\mathbf{P}^{(n)} = \mathbf{P}^n$。若初始分布为行向量 $\boldsymbol{\pi}_0 = \left(\mathbb{P}\left(X_0 = i\right)\right)_{i \in S}$，则时刻 $n$ 的边缘分布行向量为 $\boldsymbol{\pi}_n = \boldsymbol{\pi}_0 \mathbf{P}^n$。
:::

::: proof
按时刻 $m$ 所处状态 $X_m = k$ 对事件 $\left\{X_{m + n} = j\right\}$ 作全概率分解，并依次应用条件概率乘法公式与马尔可夫性质 @ref(eq-sp-markov-prop)：

$$
\begin{aligned}
P_{ij}^{(m + n)}
    &= \mathbb{P}\left(X_{m + n} = j \mid X_0 = i\right) \\
    &= \sum_{k \in S} \mathbb{P}\left(X_{m + n} = j,\, X_m = k \mid X_0 = i\right) \\
    &= \sum_{k \in S} \mathbb{P}\left(X_m = k \mid X_0 = i\right)\,\mathbb{P}\left(X_{m + n} = j \mid X_m = k,\, X_0 = i\right) \\
    &= \sum_{k \in S} \mathbb{P}\left(X_m = k \mid X_0 = i\right)\,\mathbb{P}\left(X_{m + n} = j \mid X_m = k\right) \\
    &= \sum_{k \in S} P_{ik}^{(m)} P_{kj}^{(n)},
\end{aligned}
$$ {numbered=false}

  其中对使 $\mathbb{P}\left(X_m = k \mid X_0 = i\right) = 0$ 的项直接贡献为零，无需定义相应条件概率。由数学归纳法立即得出 $\mathbf{P}^{(n)} = \mathbf{P}^n$。再由全概率公式，对每个 $j \in S$ 有

$$
\begin{aligned}
\left(\boldsymbol{\pi}_n\right)_j &= \mathbb{P}\left(X_n = j\right) \\
  &= \sum_{i \in S} \mathbb{P}\left(X_0 = i\right) \mathbb{P}\left(X_n = j \mid X_0 = i\right) \\
  &= \sum_{i \in S} \left(\boldsymbol{\pi}_0\right)_i \left(\mathbf{P}^n\right)_{ij} \\
  &= \left(\boldsymbol{\pi}_0 \mathbf{P}^n\right)_j,
\end{aligned}
$$ {numbered=false}

  即 $\boldsymbol{\pi}_n = \boldsymbol{\pi}_0 \mathbf{P}^n$。
:::

::: example {#ex-sp-market-mc title="三状态市场马尔可夫链"}
考虑将金融市场划分为牛市（Bull）、熊市（Bear）与震荡（Sideways）三种状态，假设其一步转移矩阵为

$$
\mathbf{P} = \begin{bmatrix}
      0.7 & 0.1 & 0.2 \\
      0.2 & 0.6 & 0.2 \\
      0.3 & 0.2 & 0.5
    \end{bmatrix}.
$$ {numbered=false}

  每行元素非负且和为 $1$。若初始处于牛市，即 $\boldsymbol{\pi}_0 = \left(1, 0, 0\right)$，则两步后分布为 $\boldsymbol{\pi}_2 = \boldsymbol{\pi}_0 \mathbf{P}^2 = \left(0.57, 0.17, 0.26\right)$，随着步数 $n$ 增大，$\boldsymbol{\pi}_n$ 迅速趋近于唯一平稳分布。
:::

### 平稳分布、细致平衡与遍历结构

::: definition {#def-sp-stationary-dist title="平稳分布"}
设 $\mathbf{P}$ 为离散时间马尔可夫链的一步转移矩阵。若概率行向量 $\boldsymbol{\pi} = \left(\pi_i\right)_{i \in S}$（满足 $\pi_i \geq 0$ 且 $\displaystyle \sum_{i \in S} \pi_i = 1$）满足不动点方程

$$
\boldsymbol{\pi} = \boldsymbol{\pi} \mathbf{P}, \qquad \text{即 } \pi_j = \sum_{i \in S} \pi_i P_{ij} \quad \left(\forall j \in S\right),
$$ {#eq-sp-stationary-dist}

  则称 $\boldsymbol{\pi}$ 为该马尔可夫链的平稳分布（Stationary Distribution）或不变测度。
:::

一旦链以平稳分布 $\boldsymbol{\pi}$ 作为初始分布启动，由归纳法可知对一切 $n \geq 0$ 均有 $\boldsymbol{\pi}_n = \boldsymbol{\pi} \mathbf{P}^n = \boldsymbol{\pi}$，此时整个马尔可夫链构成严格平稳过程。在物理统计力学与马尔可夫链蒙特卡洛（MCMC）采样中，直接求解全局平衡方程 $\boldsymbol{\pi} = \boldsymbol{\pi} \mathbf{P}$ 往往较困难，因而常借助更为严格的局部对称条件——细致平衡方程。

::: proposition {#prop-sp-detailed-balance title="细致平衡蕴含平稳性"}
若概率分布 $\boldsymbol{\pi} = \left(\pi_i\right)_{i \in S}$ 对任意状态 $i, j \in S$ 满足细致平衡条件（Detailed Balance）

$$
\pi_i P_{ij} = \pi_j P_{ji},
$$ {#eq-sp-detailed-balance}

  则 $\boldsymbol{\pi}$ 必为转移矩阵 $\mathbf{P}$ 的平稳分布，且在平稳状态下该链具有时间可逆性。
:::

::: proof
对@ref(eq-sp-detailed-balance)两端关于 $i \in S$ 求和，并利用转移矩阵行和为一的性质 @ref(eq-sp-transition-matrix)，得

$$
\sum_{i \in S} \pi_i P_{ij} = \sum_{i \in S} \pi_j P_{ji} = \pi_j \sum_{i \in S} P_{ji} = \pi_j,
$$ {numbered=false}

  此即 $\boldsymbol{\pi} \mathbf{P} = \boldsymbol{\pi}$。进一步，对任意有限路径 $\left(i_0, i_1, \dots, i_n\right)$，反复运用细致平衡条件可得

$$
\begin{aligned}
\pi_{i_0} P_{i_0 i_1} \cdots P_{i_{n - 1} i_n} &= \pi_{i_1} P_{i_1 i_0} P_{i_1 i_2} \cdots P_{i_{n - 1} i_n} \\
  &= \dots \\
  &= \pi_{i_n} P_{i_n i_{n - 1}} \cdots P_{i_1 i_0},
\end{aligned}
$$ {numbered=false}

  说明平稳状态下 $\left(X_0, X_1, \dots, X_n\right)$ 与时间反转序列 $\left(X_n, X_{n - 1}, \dots, X_0\right)$ 具有完全相同的联合分布。
:::

马尔可夫链的长期渐近行为由状态空间的结构性分类决定（系统证明参见[@durrett-probability]），核心概念汇总于@ref(tab-sp-markov-concepts)。对于有限状态、不可约且非周期的马尔可夫链，存在唯一的平稳分布 $\boldsymbol{\pi}$，且无论初始分布 $\boldsymbol{\pi}_0$ 如何，均有 $\displaystyle \lim_{n \to \infty} \left(\boldsymbol{\pi}_0 \mathbf{P}^n\right)_j = \pi_j$；其收敛速率由转移矩阵的第二大特征值模长控制。

::: table {#tab-sp-markov-concepts caption="马尔可夫链核心结构概念汇总"}
| **中文术语** | **英文名称** | **数学含义** |
| --- | --- | --- |
| 不可约性 | Irreducibility | 任意两状态 $i, j$ 均存在 $n \geq 0$ 使 $P_{ij}^{(n)} > 0$（互通） |
| 常返性 | Recurrence | 从状态 $i$ 出发以概率 $1$ 在有限步内返回 $i$ |
| 暂留性 | Transience | 从状态 $i$ 出发存在正概率永不返回 $i$ |
| 周期性 | Periodicity | 集合 $\left\{n \geq 1 \mid P_{ii}^{(n)} > 0\right\}$ 的最大公约数 $d\left(i\right) > 1$（$d\left(i\right) = 1$ 称非周期） |
| 吸收状态 | Absorbing State | 一旦进入永不离开，即 $P_{ii} = 1$ |
| 细致平衡 | Detailed Balance | 满足 $\pi_i P_{ij} = \pi_j P_{ji}$，保证时间可逆性 |
| 混合时间 | Mixing Time | 状态分布按全变差距离逼近平稳分布 $\boldsymbol{\pi}$ 所需的时间尺度 |
:::

### 连续时间马尔可夫链与 Kolmogorov 微分方程

当离散状态间的跳转不再局限于固定离散步长，而是可在连续时间轴 $\left[0, +\infty\right)$ 上任意时刻发生时，便引出连续时间马尔可夫链（CTMC）。

::: definition {#def-sp-ctmc title="连续时间马尔可夫链与生成矩阵"}
设有限状态空间 $S$ 上的连续时间时间齐次马尔可夫过程 $\left\{X_t \mid t \geq 0\right\}$ 的转移概率矩阵为 $\mathbf{P}\left(t\right) = \left(P_{ij}\left(t\right)\right)_{i, j \in S}$，其中 $P_{ij}\left(t\right) = \mathbb{P}\left(X_{s + t} = j \mid X_s = i\right)$，满足半群性质 $\mathbf{P}\left(s + t\right) = \mathbf{P}\left(s\right) \mathbf{P}\left(t\right)$ 与连续性 $\displaystyle \lim_{t \downarrow 0} \mathbf{P}\left(t\right) = \mathbf{I}$。定义其生成矩阵（Generator Matrix，又称 $\mathbf{Q}$-矩阵）为右导数

$$
\mathbf{Q} = \mathbf{P}'\left(0\right) = \lim_{h \downarrow 0} \frac{\mathbf{P}\left(h\right) - \mathbf{I}}{h}.
$$ {#eq-sp-q-matrix}

  矩阵 $\mathbf{Q}$ 的非对角元表示瞬时跳转速率，对角元表示离开速率的相反数，满足

$$
Q_{ij} \geq 0 \quad \left(i \neq j\right), \qquad Q_{ii} = -\sum_{j \neq i} Q_{ij} \leq 0.
$$ {numbered=false}
:::

利用 Chapman–Kolmogorov 半群恒等式 $\mathbf{P}\left(t + h\right) - \mathbf{P}\left(t\right) = \mathbf{P}\left(t\right)\left(\mathbf{P}\left(h\right) - \mathbf{I}\right) = \left(\mathbf{P}\left(h\right) - \mathbf{I}\right) \mathbf{P}\left(t\right)$，两端同除以 $h > 0$ 并令 $h \downarrow 0$，立即推得有限状态 CTMC 的 Kolmogorov 前向与后向常微分方程组：

$$
\frac{\mathrm{d} \mathbf{P}\left(t\right)}{\mathrm{d} t} = \mathbf{P}\left(t\right) \mathbf{Q} = \mathbf{Q} \mathbf{P}\left(t\right), \qquad \mathbf{P}\left(0\right) = \mathbf{I}.
$$ {#eq-sp-ctmc-kolmogorov}

其唯一解由矩阵指数给出：$\displaystyle \mathbf{P}\left(t\right) = \mathrm{e}^{t \mathbf{Q}} = \sum_{k = 0}^\infty \frac{t^k}{k!} \mathbf{Q}^k$。在概率路径层面，处于状态 $i$ 时系统先等待一个服从指数分布 $\operatorname{Exp}\left(-Q_{ii}\right)$ 的随机停留时间，随后以概率 $Q_{ij} / \left(-Q_{ii}\right)$ 跳转到状态 $j \neq i$。若概率行向量 $\boldsymbol{\pi}$ 满足 $\boldsymbol{\pi} \mathbf{Q} = \mathbf{0}$，则对一切 $t \geq 0$ 均有 $\boldsymbol{\pi} \mathbf{P}\left(t\right) = \boldsymbol{\pi} \mathrm{e}^{t \mathbf{Q}} = \boldsymbol{\pi}$，即 $\boldsymbol{\pi}$ 为 CTMC 的平稳分布。CTMC 广泛运用于排队系统（如 M/M/1 队列）、通信网络、可靠性分析与化学反应动力学。

## 泊松过程与更新过程 {#sec-sp-poisson-renewal}

### 齐次泊松过程及其等价刻画

计数过程（Counting Process）是指取值于 $\NN$、初值 $N_0 = 0$ 且样本路径右连续、单调非降的连续时间过程，用于记录截至时刻 $t$ 某类随机事件（如订单到达、服务器请求或设备故障）累计发生的次数。最基本的计数模型是齐次泊松过程。

::: definition {#def-sp-poisson title="齐次泊松过程"}
设 $\lambda > 0$ 为常数。计数过程 $\left\{N_t \mid t \geq 0\right\}$ 称为强度（Intensity）或速率为 $\lambda$ 的齐次泊松过程（Homogeneous Poisson Process），若满足：

1. $N_0 = 0$（几乎必然）；

2. 具有独立增量；

3. 对任意 $0 \leq s < t$，增量服从泊松分布 $N_t - N_s \sim \operatorname{Poisson}\left(\lambda\left(t - s\right)\right)$，即

$$
\mathbb{P}\left(N_t - N_s = k\right) = \frac{\left(\lambda\left(t - s\right)\right)^k \mathrm{e}^{-\lambda\left(t - s\right)}}{k!}, \qquad k \in \NN.
$$ {#eq-sp-poisson-pmf}
:::

由 @ref(eq-sp-poisson-pmf)直接得出 $\mathbb{E}\left[N_t\right] = \lambda t$、$\operatorname{Var}\left(N_t\right) = \lambda t$，以及对任意 $s, t \geq 0$ 有自协方差 $\operatorname{Cov}\left(N_s, N_t\right) = \lambda \min\left(s, t\right)$。齐次泊松过程与指数等待时间之间存在深刻的一一对应关系。

::: proposition {#prop-sp-poisson-interarrival title="泊松过程的到达时间间隔结构"}
设 $\left\{N_t \mid t \geq 0\right\}$ 为强度 $\lambda > 0$ 的齐次泊松过程，记第 $n$ 次事件到达时刻为 $T_n = \inf \left\{t \geq 0 \mid N_t \geq n\right\}$（约定 $T_0 = 0$），相邻事件间隔为 $\tau_n = T_n - T_{n - 1}$（$n \geq 1$）。则 $\tau_1, \tau_2, \dots$ 相互独立同分布于指数分布 $\operatorname{Exp}\left(\lambda\right)$，且第 $n$ 次到达时刻服从爱尔朗/伽马分布 $T_n \sim \operatorname{Gamma}\left(n, \lambda\right)$。
:::

::: proof
首先，对任意 $t > 0$，事件 $\left\{\tau_1 > t\right\}$ 与 $\left\{N_t = 0\right\}$ 完全等价，因此

$$
\mathbb{P}\left(\tau_1 > t\right) = \mathbb{P}\left(N_t = 0\right) = \mathrm{e}^{-\lambda t},
$$ {numbered=false}

  即 $\tau_1 \sim \operatorname{Exp}\left(\lambda\right)$。一般地，记 $0 < t_1 < t_2 < \dots < t_n$ 为递増时刻，取充分小的正增量 $h_1, \dots, h_n$ 使各区间 $\left[t_k, t_k + h_k\right]$ 互不相交。事件 $\left\{T_1 \in \left(t_1, t_1 + h_1\right], \dots, T_n \in \left(t_n, t_n + h_n\right]\right\}$ 的发生要求在 $\left(0, t_1\right]$ 及各间隔区间 $\left(t_{k - 1} + h_{k - 1}, t_k\right]$ 内均无事件到达，而在每个 $\left(t_k, t_k + h_k\right]$ 内恰好到达 $1$ 次事件（忽略 $o\left(h_k\right)$ 阶多重跳跃）。利用独立增量性，其联合概率为

$$
\mathrm{e}^{-\lambda t_1} \left(\lambda h_1 \mathrm{e}^{-\lambda h_1}\right) \mathrm{e}^{-\lambda\left(t_2 - t_1 - h_1\right)} \left(\lambda h_2 \mathrm{e}^{-\lambda h_2}\right) \cdots \mathrm{e}^{-\lambda\left(t_n - t_{n - 1} - h_{n - 1}\right)} \left(\lambda h_n \mathrm{e}^{-\lambda h_n}\right) + o\left(h_1 \cdots h_n\right).
$$ {numbered=false}

  除以 $h_1 \cdots h_n$ 并令各 $h_k \downarrow 0$，得 $\left(T_1, \dots, T_n\right)$ 的联合概率密度函数为

$$
f_{T_1, \dots, T_n}\left(t_1, \dots, t_n\right) = \lambda^n \mathrm{e}^{-\lambda t_n}, \qquad 0 < t_1 < t_2 < \dots < t_n.
$$ {numbered=false}

  作线性变量替换 $\tau_1 = t_1, \tau_2 = t_2 - t_1, \dots, \tau_n = t_n - t_{n - 1}$（雅可比行列式为 $1$），由于 $\displaystyle t_n = \sum_{k = 1}^n \tau_k$，立即得到联合密度分解为

$$
f_{\tau_1, \dots, \tau_n}\left(s_1, \dots, s_n\right) = \prod_{k = 1}^n \left(\lambda \mathrm{e}^{-\lambda s_k}\right), \qquad s_1, \dots, s_n > 0.
$$ {numbered=false}

  这证明了 $\tau_1, \dots, \tau_n$ 相互独立同分布于 $\operatorname{Exp}\left(\lambda\right)$。独立同分布指数随机变量之和服从伽马分布，故 $\displaystyle T_n = \sum_{k = 1}^n \tau_k \sim \operatorname{Gamma}\left(n, \lambda\right)$。
:::

### 非齐次泊松过程与复合泊松过程

在实际问题中，事件到达率往往随时间周期性波动（例如股票市场开盘与收盘阶段成交密集，盘中相对平缓），且每次事件往往伴随着随机规模的冲击（如单笔交易金额或单次保险理赔额）。为此自然发展出泊松过程的两类核心推广：

第一类是非齐次泊松过程（Nonhomogeneous Poisson Process），允许强度为非负局部可积函数 $\lambda\left(t\right)$。定义累计强度函数 $\displaystyle \Lambda\left(t\right) = \int_0^t \lambda\left(s\right) \dif s$，过程仍具有独立增量，但在任意区间 $\left[s, t\right]$ 上增量满足

$$
N_t - N_s \sim \operatorname{Poisson}\left(\Lambda\left(t\right) - \Lambda\left(s\right)\right).
$$ {numbered=false}

第二类是复合泊松过程（Compound Poisson Process）：设 $N_t$ 为强度 $\lambda$ 的齐次泊松过程，$Y_1, Y_2, \dots$ 为独立同分布且独立于 $N_t$ 的随机跳幅（假设 $\mathbb{E}\left[Y_1^2\right] < +\infty$），定义

$$
X_t = \sum_{i = 1}^{N_t} Y_i,
$$ {#eq-sp-compound-poisson}

约定当 $N_t = 0$ 时空和为零。利用全期望与全方差公式对 $N_t$ 条件化，可得

$$
\begin{aligned}
\mathbb{E}\left[X_t\right] &= \mathbb{E}\left[\mathbb{E}\left[X_t \mid N_t\right]\right] = \mathbb{E}\left[N_t \mathbb{E}\left[Y_1\right]\right] = \lambda t\,\mathbb{E}\left[Y_1\right], \\
  \operatorname{Var}\left(X_t\right) &= \mathbb{E}\left[\operatorname{Var}\left(X_t \mid N_t\right)\right] + \operatorname{Var}\left(\mathbb{E}\left[X_t \mid N_t\right]\right)  \\
  &= \mathbb{E}\left[N_t \operatorname{Var}\left(Y_1\right)\right] + \operatorname{Var}\left(N_t \mathbb{E}\left[Y_1\right]\right) = \lambda t\left(\operatorname{Var}\left(Y_1\right) + \left(\mathbb{E}\left[Y_1\right]\right)^2\right) = \lambda t\,\mathbb{E}\left[Y_1^2\right].
\end{aligned}
$$

复合泊松过程是金融跳跃扩散模型与一般 Lévy 过程的核心构件（详见@ref(sec-sp-jumps-levy-hawkes)）。

### 更新过程与基本更新定理

若放宽@ref(prop-sp-poisson-interarrival) 中等待时间服从指数分布的限制，允许事件间隔服从任意正值分布，则得到更广泛的更新过程。

::: definition {#def-sp-renewal title="更新过程"}
设 $\tau_1, \tau_2, \dots$ 为独立同分布的严格正随机变量（分布函数记为 $F$，满足 $F\left(0\right) = 0$）。记第 $n$ 次更新时刻为 $\displaystyle T_n = \sum_{i = 1}^n \tau_i$（约定 $T_0 = 0$），则计数过程

$$
N\left(t\right) = \sup \left\{n \in \NN \mid T_n \leq t\right\}
$$ {#eq-sp-renewal}

  称为更新过程（Renewal Process）。当 $\tau_i \sim \operatorname{Exp}\left(\lambda\right)$ 时退化为齐次泊松过程。
:::

由于一般的非指数等待时间不具备无记忆性，更新过程通常既不具有独立增量，也不具有马尔可夫性。但其长期平均更新速率仍由单次期望寿命的倒数精确决定。

::: theorem {#thm-sp-elementary-renewal title="基本更新定理（Elementary Renewal Theorem）"}
设 $N\left(t\right)$ 为更新过程，记平均等待时间 $\mu = \mathbb{E}\left[\tau_1\right] \in \left(0, +\infty\right]$（约定 $1 / \left(+\infty\right) = 0$）。则单位时间内的平均更新次数满足

$$
\lim_{t \to +\infty} \frac{\mathbb{E}\left[N\left(t\right)\right]}{t} = \frac{1}{\mu}.
$$ {#eq-sp-elementary-renewal}
:::

基本更新定理的严格证明结合了强大数律与 Wald 恒等式（参见[@durrett-probability]）：由 $T_{N\left(t\right)} \leq t < T_{N\left(t\right) + 1}$ 两端除以 $N\left(t\right)$ 并利用强大数律 $T_n / n \to \mu$（几乎必然），立得样本路径版本的更新极限定理 $\displaystyle \lim_{t \to \infty} N\left(t\right) / t = 1 / \mu$（几乎必然）；而证明期望形@ref(eq-sp-elementary-renewal)需对截断等待时间应用 Wald 恒等式控制超调量 $T_{N\left(t\right) + 1} - t$。更新过程在工业设备维护、可靠性工程与排队论的稳态分析中占据基础地位。
