---
id: ch-sp-martingales
title: "测度论基础、滤过与鞅理论"
---

# 测度论基础、滤过与鞅理论

要对处处不可微的布朗运动建立严格的随机积分与微分方程理论，初等概率论的离散求和与黎曼积分已力不从心，必须依托现代测度论、信息滤过、条件期望与鞅论的公理化框架[@billingsley-pm; @durrett-probability; @karatzas-shreve]。本章在 @ref(math-foundations::part-sets, text="《数学基础》集合论") 集合测度基础（@ref(math-foundations::def-sets-sigma-algebra)、@ref(math-foundations::def-sets-borel) 与@ref(math-foundations::def-sets-measure-space)）之上，系统建立条件期望的正交投影理论、随机变量收敛层级、滤过与鞅理论、可选停止定理以及布朗运动二次变差的严格 $L^2$ 证明。

## 测度论、条件期望与收敛模式 {#sec-sp-measure-theory}

### 概率空间、勒贝格积分与极限定理

测度空间 $\left(\Omega, \mathcal{F}, \mu\right)$ 为事件族 $\mathcal{F}$（参见@ref(math-foundations::def-sets-sigma-algebra)）赋予满足非负性、$\mu\left(\emptyset\right) = 0$ 与可数可加性的测度 $\mu$。当总测度满足 $\PP\left(\Omega\right) = 1$ 时，三元组 $\left(\Omega, \mathcal{F}, \PP\right)$ 即为 Kolmogorov 公理化概率空间（@ref(def-prob-kolmogorov)）。在随机过程理论中，$\sigma$-代数不仅规定哪些事件可被赋予概率，更承担着刻画“截至某一时刻所能观测到的全部信息”的核心角色。

::: definition {#def-sp-prob-space title="可测函数与勒贝格期望"}
设 $\left(\Omega, \mathcal{F}, \PP\right)$ 为概率空间，$\mathcal{B}\left(\RR\right)$ 为实轴上的博雷尔 $\sigma$-代数（@ref(math-foundations::def-sets-borel)）。映射 $X \colon \Omega \to \RR$ 称为随机变量，若对任意 $B \in \mathcal{B}\left(\RR\right)$ 均有原像 $X^{-1}\left(B\right) = \left\{\omega \in \Omega \mid X\left(\omega\right) \in B\right\} \in \mathcal{F}$。对非负简单随机变量 $\displaystyle X = \sum_{i = 1}^n a_i \mathbf{1}_{A_i}$（$a_i \geq 0, A_i \in \mathcal{F}$），定义其勒贝格积分为 $\displaystyle \int_\Omega X \dif \PP = \sum_{i = 1}^n a_i \PP\left(A_i\right)$；一般非负可测函数的积分通过单调递增简单函数逼近的上确界定义，对满足 $\displaystyle \int_\Omega \left\lvert X \right\rvert \dif \PP < +\infty$ 的可积随机变量 $X \in L^1\left(\Omega, \mathcal{F}, \PP\right)$，其数学期望定义为

$$
\mathbb{E}\left[X\right] = \int_\Omega X\left(\omega\right)\dif \PP\left(\omega\right) = \int_\Omega X^+ \dif \PP - \int_\Omega X^- \dif \PP.
$$ {#eq-sp-expect-lebesgue}
:::

勒贝格积分按值域分层加权，因而具备比黎曼积分强大得多的极限交换性质。随机分析中频繁调用的测度论核心工具汇总于@ref(tab-sp-measure-theorems)（严格证明参见[@billingsley-pm; @durrett-probability]）。

::: table {#tab-sp-measure-theorems caption="随机分析中常用的测度论与积分极限定理"}
| **定理名称** | **英文名称** | **核心作用** |
| --- | --- | --- |
| 单调收敛定理 | Monotone Convergence (MCT) | 对 $0 \leq X_n \uparrow X$，允许直接交换极限与期望 |
| 控制收敛定理 | Dominated Convergence (DCT) | 若 $X_n \to X$ a.s. 且 $\left\lvert X_n \right\rvert \leq Y \in L^1$，则 $\mathbb{E}\left[X_n\right] \to \mathbb{E}\left[X\right]$ |
| 法图引理 | Fatou's Lemma | 对非负列 $X_n \geq 0$，有 $\displaystyle \mathbb{E}\left[\liminf_n X_n\right] \leq \liminf_n \mathbb{E}\left[X_n\right]$ |
| 富比尼/托内利定理 | Fubini–Tonelli Theorem | 绝对可积或非负情形下交换时间积分与概率期望的次序 |
| 拉东–尼科迪姆定理 | Radon–Nikodym Theorem | 刻画绝对连续测度间的密度导数，支撑条件期望与测度变换 |
| 博雷尔–坎泰利引理 | Borel–Cantelli Lemma | 依据 $\displaystyle \sum_n \mathbb{P}\left(A_n\right)$ 收敛性判定事件是否无限多次发生 |
:::

### 关于子 sigma-代数的条件期望

初等概率论依赖零概率不能作分母的条件概率公式 $\mathbb{P}\left(A \mid B\right) = \mathbb{P}\left(A \cap B\right) / \mathbb{P}\left(B\right)$，在面对连续随机变量或整个连续路径历史信息时面临根本困难。Kolmogorov 借助 Radon–Nikodym 定理，以子 $\sigma$-代数上的局部积分一致性给出了完全一般的条件期望定义。

::: definition {#def-sp-cond-exp title="条件期望"}
设 $X \in L^1\left(\Omega, \mathcal{F}, \PP\right)$，$\mathcal{G} \subseteq \mathcal{F}$ 为子 $\sigma$-代数。随机变量 $Y$ 称为 $X$ 关于 $\mathcal{G}$ 的条件期望（Conditional Expectation），记作 $Y = \mathbb{E}\left[X \mid \mathcal{G}\right]$，若满足：

1. $Y$ 是 $\mathcal{G}$-可测且可积的；

2. 对任意事件 $A \in \mathcal{G}$，满足局部积分一致条件：

$$
\int_A Y \dif \PP = \int_A X \dif \PP, \qquad \text{即 } \mathbb{E}\left[\mathbf{1}_{A} Y\right] = \mathbb{E}\left[\mathbf{1}_{A} X\right].
$$ {#eq-sp-cond-exp}
:::

由 Radon–Nikodym 定理可证满足@ref(def-sp-cond-exp) 的随机变量必然存在，且在几乎必然相等的意义下唯一。由 @ref(eq-sp-cond-exp)直接推出条件期望的一系列基本代数与序结构性质，归纳于@ref(tab-sp-cond-exp-props)。

::: table {#tab-sp-cond-exp-props caption="条件期望的基本运算性质"}
| **性质** | **数学表述（几乎必然成立）** |
| --- | --- |
| 线性性与保序性 | $\mathbb{E}\left[a X + b Y \mid \mathcal{G}\right] = a\mathbb{E}\left[X \mid \mathcal{G}\right] + b\mathbb{E}\left[Y \mid \mathcal{G}\right]$；若 $X \leq Y$ a.s. 则 $\mathbb{E}\left[X \mid \mathcal{G}\right] \leq \mathbb{E}\left[Y \mid \mathcal{G}\right]$ |
| 全期望公式 | $\mathbb{E}\left[\mathbb{E}\left[X \mid \mathcal{G}\right]\right] = \mathbb{E}\left[X\right]$（在 @ref(eq-sp-cond-exp)中取 $A = \Omega$） |
| 塔式性质（迭代期望） | 若 $\mathcal{G} \subseteq \mathcal{H} \subseteq \mathcal{F}$，则 $\mathbb{E}\left[\mathbb{E}\left[X \mid \mathcal{H}\right] \mid \mathcal{G}\right] = \mathbb{E}\left[X \mid \mathcal{G}\right]$ |
| 已知因子提出 | 若 $Z$ 为 $\mathcal{G}$-可测且 $X, Z X \in L^1$，则 $\mathbb{E}\left[Z X \mid \mathcal{G}\right] = Z\mathbb{E}\left[X \mid \mathcal{G}\right]$ |
| 独立性消去 | 若 $X$ 与 $\mathcal{G}$ 相互独立，则 $\mathbb{E}\left[X \mid \mathcal{G}\right] = \mathbb{E}\left[X\right]$ |
| 条件 Jensen 不等式 | 若 $\varphi$ 为凸函数且 $X, \varphi\left(X\right) \in L^1$，则 $\varphi\left(\mathbb{E}\left[X \mid \mathcal{G}\right]\right) \leq \mathbb{E}\left[\varphi\left(X\right) \mid \mathcal{G}\right]$ |
:::

在平方可积空间 $L^2\left(\Omega, \mathcal{F}, \PP\right)$ 中，条件期望具有极为清晰的几何解释：它是 $X$ 向闭子空间 $L^2\left(\Omega, \mathcal{G}, \PP\right)$ 的正交投影，即利用信息 $\mathcal{G}$ 预测 $X$ 时的最小均方误差估计量。

::: proposition {#prop-sp-cond-exp-l2 title="条件期望的 L2 正交投影性质"}
设 $X \in L^2\left(\Omega, \mathcal{F}, \PP\right)$，记 $Y^* = \mathbb{E}\left[X \mid \mathcal{G}\right]$。则 $Y^* \in L^2\left(\Omega, \mathcal{G}, \PP\right)$，且对任意 $Y \in L^2\left(\Omega, \mathcal{G}, \PP\right)$ 成立勾股分解

$$
\mathbb{E}\left[\left(X - Y\right)^2\right] = \mathbb{E}\left[\left(X - Y^*\right)^2\right] + \mathbb{E}\left[\left(Y^* - Y\right)^2\right].
$$ {#eq-sp-cond-exp-pythagoras}

  特别地，$Y^*$ 是最小均方误差问题 $\min_{Y \in L^2\left(\mathcal{G}\right)} \mathbb{E}\left[\left(X - Y\right)^2\right]$ 的唯一解（几乎必然意义下）。
:::

::: proof
由条件 Jensen 不等式，$\left(Y^*\right)^2 = \left(\mathbb{E}\left[X \mid \mathcal{G}\right]\right)^2 \leq \mathbb{E}\left[X^2 \mid \mathcal{G}\right]$，两端取期望得 $\mathbb{E}\left[\left(Y^*\right)^2\right] \leq \mathbb{E}\left[X^2\right] < +\infty$，故 $Y^* \in L^2\left(\Omega, \mathcal{G}, \PP\right)$。对任意 $Y \in L^2\left(\Omega, \mathcal{G}, \PP\right)$，令 $Z = Y^* - Y \in L^2\left(\Omega, \mathcal{G}, \PP\right)$，则由已知因子提出性质与全期望公式：

$$
\mathbb{E}\left[\left(X - Y^*\right) Z\right] = \mathbb{E}\left[\mathbb{E}\left[\left(X - Y^*\right) Z \mid \mathcal{G}\right]\right] = \mathbb{E}\left[Z\,\mathbb{E}\left[X - Y^* \mid \mathcal{G}\right]\right] = \mathbb{E}\left[Z \cdot 0\right] = 0.
$$ {numbered=false}

  将 $X - Y$ 拆分为 $\left(X - Y^*\right) + \left(Y^* - Y\right)$ 并展开平方期望，交叉项恰为零，立即得到 @ref(eq-sp-cond-exp-pythagoras)。由于 $\mathbb{E}\left[\left(Y^* - Y\right)^2\right] \geq 0$ 且等号成立当且仅当 $Y = Y^*$ 几乎必然成立，最小均方误差最优性与唯一性同时得证。
:::

### 随机变量的四种收敛模式

在随机积分构造与随机微分方程数值分析中，需严格区分随机变量序列的四种主要收敛方式，总结于@ref(tab-sp-convergence-modes)。

::: table {#tab-sp-convergence-modes caption="随机变量序列的四种主要收敛方式对比"}
| **收敛模式** | **记号与定义** | **说明与典型场景** |
| --- | --- | --- |
| 几乎必然收敛 | $X_n \xrightarrow{\mathrm{a.s.}} X$：$\displaystyle \mathbb{P}\left(\lim_{n \to \infty} X_n = X\right) = 1$ | 除零测集外逐轨道收敛（大数律、鞅收敛） |
| 依概率收敛 | $X_n \xrightarrow{\PP} X$：$\displaystyle \forall \varepsilon > 0, \lim_n \mathbb{P}\left(\left\lvert X_n - X \right\rvert > \varepsilon\right) = 0$ | 弱大数律、一般半鞅二次变差收敛 |
| $L^p$ 收敛（$p \geq 1$） | $X_n \xrightarrow{L^p} X$：$\displaystyle \lim_n \mathbb{E}\left[\left\lvert X_n - X \right\rvert^p\right] = 0$ | $L^2$ 希尔伯特空间构造 Itô 积分、强收敛阶 |
| 依分布收敛 | $X_n \xrightarrow{\mathrm{d}} X$：在 $F_X$ 连续点处 $F_{X_n}\left(x\right) \to F_X\left(x\right)$ | 中心极限定理、弱收敛数值格式 |
:::

这四种收敛满足单向蕴含链：几乎必然收敛与 $L^p$ 收敛（$p \geq 1$）各自均蕴含依概率收敛，而依概率收敛又蕴含依分布收敛；反方向在无附加条件时均不成立。此外，几乎必然收敛与 $L^p$ 收敛互不蕴含，但在一致可积性（Uniform Integrability）条件下，依概率收敛等价于 $L^1$ 收敛。

## 滤过、适应过程与鞅理论 {#sec-sp-martingales}

### 滤过与适应过程

为了数学化地刻画随时间推移逐步揭示的信息流，并在随机积分中严格禁止“偷看未来”，我们引入滤过与各类可测适应性概念。

::: definition {#def-sp-filtration title="滤过与滤过概率空间"}
设概率空间 $\left(\Omega, \mathcal{F}, \PP\right)$ 给定。若一族子 $\sigma$-代数 $\left\{\mathcal{F}_t \mid t \geq 0\right\}$（满足 $\mathcal{F}_t \subseteq \mathcal{F}$）关于时间单调递增，即对任意 $0 \leq s \leq t$ 有

$$
\mathcal{F}_s \subseteq \mathcal{F}_t,
$$ {#eq-sp-filtration}

  则称 $\mathbb{F} = \left\{\mathcal{F}_t \mid t \geq 0\right\}$ 为滤过（Filtration），四元组 $\left(\Omega, \mathcal{F}, \mathbb{F}, \PP\right)$ 称为滤过概率空间（Filtered Probability Space）。由随机过程 $X$ 截至时刻 $t$ 的全部历史生成的最小 $\sigma$-代数 $\mathcal{F}_t^X = \sigma\left(X_s : 0 \leq s \leq t\right)$ 称为过程 $X$ 的自然滤过（Natural Filtration）。若滤过还满足右连续性（$\displaystyle \mathcal{F}_t = \bigcap_{u > t} \mathcal{F}_u$）且 $\mathcal{F}_0$ 包含所有 $\PP$-零测集，则称其满足通常条件（Usual Conditions）。
:::

在随机积分与停时理论中，按照过程对信息流依赖的精细程度，需区分四类可测性，如@ref(tab-sp-measurability)所示。其中最基础的是适应过程（Adapted Process）：对每个 $t \geq 0$，$X_t$ 均为 $\mathcal{F}_t$-可测，确保决策或状态在时刻 $t$ 仅依赖截至 $t$ 的历史信息。

::: table {#tab-sp-measurability caption="滤过概率空间上随机过程的四类可测性"}
| **过程类别** | **数学含义与作用** |
| --- | --- |
| 适应过程（Adapted） | 对每个 $t \geq 0$，$X_t$ 为 $\mathcal{F}_t$-可测；不预知未来 |
| 渐进可测（Progressively Measurable） | 对每个 $t \geq 0$，$\left(s, \omega\right) \mapsto X_s\left(\omega\right)$ 在 $\left[0, t\right] \times \Omega$ 上关于 $\mathcal{B}\left(\left[0, t\right]\right) \otimes \mathcal{F}_t$ 联合可测；保证时间积分 $\displaystyle \int_0^t X_s \dif s$ 适应 |
| 可预测过程（Predictable） | 关于由左连续适应过程生成的 $\sigma$-代数可测；一般半鞅随机积分被积函数的自然空间 |
| 可选过程（Optional） | 关于由右连续有左极限适应过程生成的 $\sigma$-代数可测；停时理论的基本框架 |
:::

### 鞅、下鞅、上鞅与局部鞅

鞅（Martingale）是“无偏公平博弈”的严格数学抽象：无论过去发生了何种历史轨迹，给定截至当前的全部信息，系统未来任一时刻的条件期望都恰好等于当前值。

::: definition {#def-sp-martingale title="鞅、下鞅与上鞅"}
设 $\left(\Omega, \mathcal{F}, \mathbb{F}, \PP\right)$ 为滤过概率空间。实值过程 $\left\{M_t \mid t \geq 0\right\}$ 称为关于滤过 $\mathbb{F}$ 的鞅（Martingale），若同时满足：

1. 适应性：对一切 $t \geq 0$，$M_t$ 为 $\mathcal{F}_t$-可测；

2. 可积性：对一切 $t \geq 0$，$\mathbb{E}\left[\left\lvert M_t \right\rvert\right] < +\infty$；

3. 鞅性质：对任意 $0 \leq s \leq t$，几乎必然成立

$$
\mathbb{E}\left[M_t \mid \mathcal{F}_s\right] = M_s.
$$ {#eq-sp-martingale}

  若将 @ref(eq-sp-martingale)中的等号替换为 $\geq$（即期望呈上升趋势），则称 $M_t$ 为下鞅（Submartingale）；若替换为 $\leq$（期望呈下降趋势），则称 $M_t$ 为上鞅（Supermartingale）。离散时间情形的定义完全平行。
:::

下面直接利用布朗运动的独立正态增量公理，验证随机微积分中最常使用的三个连续时间基本鞅。

::: proposition {#prop-sp-bm-martingales title="标准布朗运动的三大基本鞅"}
设 $W_t$ 为标准布朗运动，$\mathcal{F}_t = \sigma\left(W_u : 0 \leq u \leq t\right)$ 为其自然滤过，常数 $\theta \in \RR$。则以下三个过程均是关于 $\left\{\mathcal{F}_t \mid t \geq 0\right\}$ 的连续鞅：

$$
M_t^{(1)} = W_t, \qquad M_t^{(2)} = W_t^2 - t, \qquad M_t^{(3)} = \exp\left(\theta W_t - \frac{1}{2}\theta^2 t\right).
$$ {#eq-sp-bm-martingales}
:::

::: proof
三个过程显然均适应于 $\mathcal{F}_t$，且因 $W_t \sim \mathcal{N}\left(0, t\right)$ 具有任意阶矩与有限指数矩，可积性均满足。固定 $0 \leq s \leq t$，记增量 $\Delta W = W_t - W_s$。由@ref(def-sp-brownian) 的独立增量性，$\Delta W$ 与 $\mathcal{F}_s$ 相互独立且服从 $\mathcal{N}\left(0, t - s\right)$，从而 $\mathbb{E}\left[\Delta W \mid \mathcal{F}_s\right] = 0$，$\mathbb{E}\left[\left(\Delta W\right)^2 \mid \mathcal{F}_s\right] = t - s$，以及 $\mathbb{E}\left[\mathrm{e}^{\theta \Delta W} \mid \mathcal{F}_s\right] = \mathrm{e}^{\frac{1}{2}\theta^2 \left(t - s\right)}$。依次验证：

1. $\mathbb{E}\left[W_t \mid \mathcal{F}_s\right] = \mathbb{E}\left[W_s + \Delta W \mid \mathcal{F}_s\right] = W_s + 0 = W_s$；

2. 利用 $W_s$ 为 $\mathcal{F}_s$-可测并展开平方：

$$
\begin{aligned}
\mathbb{E}\left[W_t^2 - t \mid \mathcal{F}_s\right]
      &= \mathbb{E}\left[W_s^2 + 2 W_s \Delta W + \left(\Delta W\right)^2 - t \mid \mathcal{F}_s\right] \\
      &= W_s^2 + 2 W_s \mathbb{E}\left[\Delta W \mid \mathcal{F}_s\right] + \mathbb{E}\left[\left(\Delta W\right)^2 \mid \mathcal{F}_s\right] - t \\
      &= W_s^2 + 0 + \left(t - s\right) - t = W_s^2 - s;
\end{aligned}
$$ {numbered=false}

3. 提出 $\mathcal{F}_s$-可测因子 $M_s^{(3)}$：

$$
\begin{aligned}
\mathbb{E}\left[M_t^{(3)} \mid \mathcal{F}_s\right] &= M_s^{(3)} \mathrm{e}^{-\frac{1}{2}\theta^2\left(t - s\right)}\,\mathbb{E}\left[\mathrm{e}^{\theta \Delta W} \mid \mathcal{F}_s\right] \\
  &= M_s^{(3)} \mathrm{e}^{-\frac{1}{2}\theta^2\left(t - s\right)} \mathrm{e}^{\frac{1}{2}\theta^2\left(t - s\right)} \\
  &= M_s^{(3)}.
\end{aligned}
$$ {numbered=false}

  因此三者均为鞅。
:::

类似地，对于强度 $\lambda$ 的齐次泊松过程 $N_t$，扣除线性趋势后的补偿泊松过程 $M_t = N_t - \lambda t$ 同样是关于自然滤过的右连续鞅。

在随机微积分与金融无套利理论中，很多由随机积分产生的过程未必满足全局可积性，需弱化为局部鞅。

::: definition {#def-sp-local-martingale title="局部鞅"}
设适应过程 $M_t$ 满足 $M_0 = 0$（或 $M_0$ 为 $\mathcal{F}_0$-可测）。若存在一列关于滤过 $\mathbb{F}$ 的递增停时（见@ref(def-sp-stopping-time)）$\tau_n \uparrow +\infty$（几乎必然），使得对每个 $n \in \NN^+$，停止过程 $M_{t \wedge \tau_n} - M_0$ 都是真正的鞅，则称 $M_t$ 为局部鞅（Local Martingale），称 $\left(\tau_n\right)$ 为局部化序列。
:::

每个真正的鞅都是局部鞅（只需取 $\tau_n \equiv n$），但反之不成立：三维布朗运动模长的倒数 $\left\lVert \mathbf{B}_t \right\rVert^{-1}$（从非零点出发）就是经典的严格局部鞅反例，其期望随时间严格递减。在金融数学中，局部鞅与真鞅的差异直接关联到资产价格泡沫的存在性。鞅论的其他核心结构定理汇总于@ref(tab-sp-martingale-theorems)（系统证明参见[@durrett-probability; @karatzas-shreve]）。

::: table {#tab-sp-martingale-theorems caption="鞅理论的核心极限定理与分解定理"}
| **定理名称** | **英文名称** | **主要结论** |
| --- | --- | --- |
| 杜布极大不等式 | Doob's Inequalities | 对非负下鞅控制 $\mathbb{P}\left(\sup_{s \leq t} X_s \geq \lambda\right) \leq \mathbb{E}\left[X_t\right] / \lambda$ 及 $L^p$ 极大范数 |
| 鞅收敛定理 | Martingale Convergence | 若下鞅满足 $\sup_t \mathbb{E}\left[X_t^+\right] < +\infty$，则 $X_t$ 几乎必然收敛于某可积变量 $X_\infty$ |
| 鞅表示定理 | Martingale Representation | 布朗滤过下的任意局部鞅均可唯一表示为关于该布朗运动的随机积分 |
| 杜布–迈耶分解 | Doob–Meyer Decomposition | 适当下鞅可唯一分解为局部鞅与可预测增过程（补偿子）之和 |
| 可选停止定理 | Optional Stopping (OST) | 适当条件下在停时处鞅仍保持初始期望 $\mathbb{E}\left[M_\tau\right] = \mathbb{E}\left[M_0\right]$ |
:::

## 停时、可选停止定理与强马尔可夫性质 {#sec-sp-stopping-time}

### 停时与停时 sigma-代数

在动态决策与路径触发分析中，我们经常需要在某个由随机路径触发的时刻中止过程（如价格触及止损线、粒子首次逃离区域）。这种“不依赖未来信息即可在当下判断是否已经触发”的随机时刻称为停时。

::: definition {#def-sp-stopping-time title="停时与停时 sigma-代数"}
设 $\left(\Omega, \mathcal{F}, \mathbb{F}, \PP\right)$ 为滤过概率空间。随机时间 $\tau \colon \Omega \to \left[0, +\infty\right]$ 称为关于滤过 $\mathbb{F}$ 的停时（Stopping Time），若对任意确定时刻 $t \geq 0$ 均有

$$
\left\{\tau \leq t\right\} \in \mathcal{F}_t.
$$ {#eq-sp-stopping-time}

  与停时 $\tau$ 关联的截至 $\tau$ 时刻的全部信息由停时 $\sigma$-代数刻画：

$$
\mathcal{F}_\tau = \left\{A \in \mathcal{F} \mid \forall t \geq 0,\; A \cap \left\{\tau \leq t\right\} \in \mathcal{F}_t\right\}.
$$ {numbered=false}
:::

例如，布朗运动首次到达水平 $a > 0$ 的首中时 $\tau_a = \inf\left\{t \geq 0 \mid W_t \geq a\right\}$ 是停时，因为由路径连续性有 $\left\{\tau_a \leq t\right\} = \left\{\max_{0 \leq s \leq t} W_s \geq a\right\} \in \mathcal{F}_t$；任意确定常数 $\tau \equiv c$ 也是停时。反之，布朗运动在 $\left[0, T\right]$ 上达到全局最大值的时刻 $\tau^* = \argmax_{0 \leq t \leq T} W_t$ 或最后一次经过零点的时刻 $\sup\left\{t \leq T \mid W_t = 0\right\}$ 均不是停时，因为判定它们是否已在时刻 $t < T$ 发生必须知悉 $\left(t, T\right]$ 上的未来路径。

### 可选停止定理的严格证明与应用

可选停止定理断言：在适当正则条件下，参与者无法通过任何不预知未来的停止策略从公平博弈（鞅）中系统性地获取正的期望收益。下面先完整证明离散时间有界停时的核心命题，再推广至连续时间右连续鞅。

::: theorem {#thm-sp-ost title="可选停止定理（有界停时情形）"}
1. 设 $\left(M_n\right)_{n \geq 0}$ 为离散时间 $\mathbb{F}$-鞅，$\sigma \leq \tau \leq N$ 为有界停时（$N \in \NN$ 为确定常数），则 $M_\sigma, M_\tau \in L^1$ 且几乎必然成立

$$
\mathbb{E}\left[M_\tau \mid \mathcal{F}_\sigma\right] = M_\sigma, \qquad \text{特别地 } \mathbb{E}\left[M_\tau\right] = \mathbb{E}\left[M_0\right].
$$ {#eq-sp-ost-discrete}

2. 设 $\left\{M_t \mid t \geq 0\right\}$ 为连续时间右连续 $\mathbb{F}$-鞅，$\tau \leq T$ 为有界停时（$T < +\infty$ 为确定常数），则 $M_\tau \in L^1$ 且

$$
\mathbb{E}\left[M_\tau\right] = \mathbb{E}\left[M_0\right].
$$ {#eq-sp-ost-cont}
:::

::: proof
首先证明离散情形。因 $\tau \leq N$，有 $\displaystyle \left\lvert M_\tau \right\rvert \leq \sum_{k = 0}^N \left\lvert M_k \right\rvert \in L^1$，故 $M_\tau \in L^1$，同理 $M_\sigma \in L^1$。对任意 $A \in \mathcal{F}_\sigma$，将 $M_\tau - M_\sigma$ 改写为示性函数加权的伸缩和：

$$
M_\tau - M_\sigma = \sum_{k = 1}^N \left(M_k - M_{k - 1}\right)\mathbf{1}_{\left\{\sigma < k \leq \tau\right\}}.
$$ {numbered=false}

  考察事件 $A_k = A \cap \left\{\sigma \leq k - 1\right\} \cap \left\{\tau \leq k - 1\right\}^{\mathrm{c}}$。一方面，因 $A \in \mathcal{F}_\sigma$，由停时 $\sigma$-代数定义知 $A \cap \left\{\sigma \leq k - 1\right\} \in \mathcal{F}_{k - 1}$；另一方面，因 $\tau$ 为停时，有 $\left\{\tau \leq k - 1\right\} \in \mathcal{F}_{k - 1}$，其补集亦属于 $\mathcal{F}_{k - 1}$。因此 $A_k \in \mathcal{F}_{k - 1}$。注意到 $\mathbf{1}_{A}\mathbf{1}_{\left\{\sigma < k \leq \tau\right\}} = \mathbf{1}_{A_k}$，对每一项应用条件期望与鞅性质 @ref(eq-sp-martingale)：

$$
\mathbb{E}\left[\mathbf{1}_{A_k}\left(M_k - M_{k - 1}\right)\right] = \mathbb{E}\left[\mathbf{1}_{A_k}\,\mathbb{E}\left[M_k - M_{k - 1} \mid \mathcal{F}_{k - 1}\right]\right] = 0.
$$ {numbered=false}

  对 $k = 1, \dots, N$ 求和得 $\displaystyle \int_A \left(M_\tau - M_\sigma\right)\dif \PP = 0$。因 $M_\sigma$ 为 $\mathcal{F}_\sigma$-可测且 $A \in \mathcal{F}_\sigma$ 任意，由条件期望@ref(def-sp-cond-exp) 即得 $\mathbb{E}\left[M_\tau \mid \mathcal{F}_\sigma\right] = M_\sigma$。取 $\sigma \equiv 0$ 并两端取期望即得 $\mathbb{E}\left[M_\tau\right] = \mathbb{E}\left[M_0\right]$。

  现证连续时间右连续鞅情形。对每个正整数 $n$，将有界停时 $\tau \leq T$ 向上离散化至二进网格：

$$
\tau_n = \frac{k}{2^n} T \quad \text{当 } \frac{k - 1}{2^n} T \leq \tau < \frac{k}{2^n} T \;\; \left(k = 1, \dots, 2^n\right), \qquad \tau_n = T \quad \text{当 } \tau = T.
$$ {numbered=false}

  易检验对每个网格点 $t_{n, k} = k 2^{-n} T$ 有 $\displaystyle \left\{\tau_n \leq t_{n, k}\right\} = \left\{\tau < t_{n, k}\right\} = \bigcup_{m = 1}^\infty \left\{\tau \leq t_{n, k} - 1 / m\right\} \in \mathcal{F}_{t_{n, k}}$，故 $\tau_n$ 为取值于有限网格 $\left\{k 2^{-n} T\right\}_{k = 0}^{2^n}$ 的离散停时，且满足 $\tau_n \downarrow \tau$（逐点递减收敛于 $\tau$）。由已证的离散时间可选停止定理，对每个 $n$ 均有

$$
M_{\tau_n} = \mathbb{E}\left[M_T \mid \mathcal{F}_{\tau_n}\right] \quad \text{a.s.}, \qquad \mathbb{E}\left[M_{\tau_n}\right] = \mathbb{E}\left[M_0\right].
$$ {numbered=false}

  由于随机变量族 $\left\{\mathbb{E}\left[M_T \mid \mathcal{G}\right] \mid \mathcal{G} \subseteq \mathcal{F}\right\}$ 自动一致可积（由单个可积变量 $M_T \in L^1$ 控制），序列 $\left(M_{\tau_n}\right)_{n \geq 1}$ 一致可积。又因路径右连续且 $\tau_n \downarrow \tau$，有 $M_{\tau_n} \to M_\tau$ 几乎必然成立。一致可积性与几乎必然收敛共同蕴含 $L^1$ 收敛，从而 $\displaystyle \mathbb{E}\left[M_\tau\right] = \lim_{n \to \infty} \mathbb{E}\left[M_{\tau_n}\right] = \mathbb{E}\left[M_0\right]$。
:::

需要特别警惕的是，若停时 $\tau$ 无界，切不可直接套用 $\mathbb{E}\left[M_\tau\right] = \mathbb{E}\left[M_0\right]$。例如对标准布朗运动 $W_t$ 与首中时 $\tau_1 = \inf\left\{t \geq 0 \mid W_t = 1\right\}$，已知 $\tau_1 < +\infty$ 几乎必然成立，故 $W_{\tau_1} = 1$，但 $\mathbb{E}\left[W_{\tau_1}\right] = 1 \neq 0 = \mathbb{E}\left[W_0\right]$！处理无界停时的标准策略是先对有界停时 $\tau \wedge n$ 应用@ref(thm-sp-ost)，再借助控制收敛定理或单调收敛定理取 $n \to +\infty$ 的极限。

::: example {#ex-sp-exit-time title="布朗运动的对称区间首出概率与期望退出时间"}
设 $a, b > 0$，定义布朗运动首次离开开区间 $\left(-a, b\right)$ 的退出时间 $\tau = \inf\left\{t \geq 0 \mid W_t \notin \left(-a, b\right)\right\}$。对有界停时 $\tau \wedge n$，应用@ref(thm-sp-ost) 于鞅 $W_t$ 与 $W_t^2 - t$（@ref(prop-sp-bm-martingales)），分别得

$$
\mathbb{E}\left[W_{\tau \wedge n}\right] = 0, \qquad \mathbb{E}\left[W_{\tau \wedge n}^2\right] = \mathbb{E}\left[\tau \wedge n\right].
$$ {numbered=false}

  由于对一切 $n$ 均有 $\left\lvert W_{\tau \wedge n} \right\rvert \leq \max\left(a, b\right)$，右端一致有界，由单调收敛定理立得 $\displaystyle \mathbb{E}\left[\tau\right] = \lim_{n \to \infty} \mathbb{E}\left[\tau \wedge n\right] \leq \max\left(a, b\right)^2 < +\infty$，因而 $\tau < +\infty$ 几乎必然成立。再对 $\left\lvert W_{\tau \wedge n} \right\rvert \leq \max\left(a, b\right)$ 应用控制收敛定理令 $n \to +\infty$，得 $\mathbb{E}\left[W_\tau\right] = 0$ 与 $\mathbb{E}\left[\tau\right] = \mathbb{E}\left[W_\tau^2\right]$。记 $p = \mathbb{P}\left(W_\tau = b\right)$，则 $b p - a\left(1 - p\right) = 0$，解得首出概率与期望退出时间：

$$
\mathbb{P}\left(W_\tau = b\right) = \frac{a}{a + b}, \qquad \mathbb{P}\left(W_\tau = -a\right) = \frac{b}{a + b}, \qquad \mathbb{E}\left[\tau\right] = b^2 \frac{a}{a + b} + a^2 \frac{b}{a + b} = a b.
$$ {numbered=false}
:::

### 强马尔可夫性质

普通马尔可夫性质断言过程在确定时刻 $t$ 之后忘却过去，而强马尔可夫性质将这一重生结构推广至任意有限停时 $\tau$。

::: definition {#def-sp-strong-markov title="强马尔可夫性质"}
设时间齐次马尔可夫过程 $X$ 的转移半群为 $P_t f\left(x\right) = \mathbb{E}\left[f\left(X_t\right) \mid X_0 = x\right]$。若对任意有限 $\mathbb{F}$-停时 $\tau$、任意 $t \geq 0$ 及有界 Borel 可测函数 $f$ 均几乎必然成立

$$
\mathbb{E}\left[f\left(X_{\tau + t}\right) \mid \mathcal{F}_\tau\right] = \left(P_t f\right)\left(X_\tau\right),
$$ {#eq-sp-strong-markov}

  则称 $X$ 具有强马尔可夫性质（Strong Markov Property）。
:::

标准布朗运动具有强马尔可夫性质：对任意几乎必然有限的停时 $\tau$，平移过程 $\tilde{W}_t = W_{\tau + t} - W_\tau$（$t \geq 0$）仍为标准布朗运动且独立于 $\mathcal{F}_\tau$。结合布朗路径的对称性，即可严格导出著名的反射原理（Reflection Principle）：记 $M_T = \max_{0 \leq t \leq T} W_t$，对任意 $a > 0$，在首中时 $\tau_a$ 之后将路径关于水平线 $y = a$ 反射保持概率不变，由此推得 $\mathbb{P}\left(M_T \geq a\right) = \mathbb{P}\left(\tau_a \leq T\right) = 2\mathbb{P}\left(W_T \geq a\right) = 2\left(1 - \Phi\left(a / \sqrt{T}\right)\right)$。

## 变差、布朗运动二次变差与半鞅 {#sec-sp-variation}

### 全变差、二次变差与布朗运动的 L2 二次变差定理

设 $\Pi = \left\{0 = t_0 < t_1 < \dots < t_n = t\right\}$ 为区间 $\left[0, t\right]$ 的任意有限划分，其网格直径记为 $\left\lvert \Pi \right\rvert = \max_{0 \leq i < n} \left(t_{i + 1} - t_i\right)$。

::: definition {#def-sp-variation title="全变差、二次变差与二次协变差"}
1. 路径 $X$ 在 $\left[0, t\right]$ 上的全变差（Total Variation）定义为

$$
V_t\left(X\right) = \sup_{\Pi} \sum_{i = 0}^{n - 1} \left\lvert X_{t_{i + 1}} - X_{t_i} \right\rvert.
$$ {numbered=false}

若对每个有限 $t$ 有 $V_t\left(X\right) < +\infty$，称 $X$ 为有限变差过程（Finite Variation Process）。

2. 过程 $X$ 的二次变差（Quadratic Variation）定义为沿网格直径趋零的划分列在依概率收敛意义下的极限（若存在）：

$$
\left[X\right]_t = \lim_{\left\lvert \Pi \right\rvert \to 0} \sum_{i = 0}^{n - 1} \left(X_{t_{i + 1}} - X_{t_i}\right)^2.
$$ {#eq-sp-qv-def}

3. 两过程 $X, Y$ 的二次协变差（Quadratic Covariation）定义为依概率极限

$$
\left[X, Y\right]_t = \lim_{\left\lvert \Pi \right\rvert \to 0} \sum_{i = 0}^{n - 1} \left(X_{t_{i + 1}} - X_{t_i}\right)\left(Y_{t_{i + 1}} - Y_{t_i}\right).
$$ {#eq-sp-qcov-def}
:::

对任意连续有限变差函数 $f$，由于 $\displaystyle \sum_i \left\lvert f\left(t_{i + 1}\right) - f\left(t_i\right) \right\rvert^2 \leq \max_i \left\lvert f\left(t_{i + 1}\right) - f\left(t_i\right) \right\rvert \cdot V_t\left(f\right) \to 0$，其二次变差恒为零。然而，标准布朗运动展现出截然不同的非零确定性二次变差，这构成整个 Itô 微积分的代数与分析基石。

::: theorem {#thm-sp-bm-qv title="标准布朗运动的二次变差定理"}
设 $W_t$ 为标准布朗运动，对区间 $\left[0, t\right]$ 的任意划分 $\Pi = \left\{0 = t_0 < t_1 < \dots < t_n = t\right\}$，定义二次变差和

$$
Q_\Pi\left(W\right) = \sum_{i = 0}^{n - 1} \left(W_{t_{i + 1}} - W_{t_i}\right)^2.
$$ {numbered=false}

  则当网格直径 $\left\lvert \Pi \right\rvert \to 0$ 时，$Q_\Pi\left(W\right)$ 在 $L^2\left(\Omega, \mathcal{F}, \PP\right)$ 中收敛于确定常数 $t$，即

$$
\lim_{\left\lvert \Pi \right\rvert \to 0} \mathbb{E}\left[\left(Q_\Pi\left(W\right) - t\right)^2\right] = 0, \qquad \text{从而 } \left[W\right]_t = t.
$$ {#eq-sp-bm-qv}

  进一步，若划分列满足 $\displaystyle \sum_{k = 1}^\infty \left\lvert \Pi_k \right\rvert < +\infty$（例如等分或二进加密划分），则 $Q_{\Pi_k}\left(W\right) \to t$ 几乎必然成立，且布朗运动在任意非退化区间 $\left[0, t\right]$（$t > 0$）上的全变差几乎必然为 $+\infty$。
:::

::: proof
记 $\Delta t_i = t_{i + 1} - t_i$ 与 $\Delta W_i = W_{t_{i + 1}} - W_{t_i}$。由于 $\displaystyle \sum_{i = 0}^{n - 1} \Delta t_i = t$，可将误差写成独立零均值随机变量之和：

$$
Q_\Pi\left(W\right) - t = \sum_{i = 0}^{n - 1} \left(\left(\Delta W_i\right)^2 - \Delta t_i\right).
$$ {numbered=false}

  因布朗增量相互独立，且 $\Delta W_i \sim \mathcal{N}\left(0, \Delta t_i\right)$，令 $Z_i = \Delta W_i / \sqrt{\Delta t_i} \iid \mathcal{N}\left(0, 1\right)$，有 $\mathbb{E}\left[\left(\Delta W_i\right)^2 - \Delta t_i\right] = 0$ 以及四阶矩 $\mathbb{E}\left[Z_i^4\right] = 3$，从而单项方差为

$$
\begin{aligned}
\mathbb{E}\left[\left(\left(\Delta W_i\right)^2 - \Delta t_i\right)^2\right] &= \left(\Delta t_i\right)^2\,\mathbb{E}\left[\left(Z_i^2 - 1\right)^2\right] \\
  &= \left(\Delta t_i\right)^2 \left(3 - 2 + 1\right) \\
  &= 2\left(\Delta t_i\right)^2.
\end{aligned}
$$ {numbered=false}

  利用独立性消去所有交叉项，得

$$
\begin{aligned}
\mathbb{E}\left[\left(Q_\Pi\left(W\right) - t\right)^2\right] &= \sum_{i = 0}^{n - 1} 2\left(\Delta t_i\right)^2 \\
  &\leq 2\left\lvert \Pi \right\rvert \sum_{i = 0}^{n - 1} \Delta t_i \\
  &= 2 t \left\lvert \Pi \right\rvert.
\end{aligned}
$$ {numbered=false}

  当 $\left\lvert \Pi \right\rvert \to 0$ 时右端趋于 $0$，即证 $Q_\Pi\left(W\right) \xrightarrow{L^2} t$（进而依概率收敛于 $t$）。

  若划分列满足 $\displaystyle \sum_{k = 1}^\infty \left\lvert \Pi_k \right\rvert < +\infty$，则由切比雪夫不等式，对任意 $\varepsilon > 0$ 有

$$
\begin{aligned}
\sum_{k = 1}^\infty \mathbb{P}\left(\left\lvert Q_{\Pi_k}\left(W\right) - t \right\rvert > \varepsilon\right) &\leq \frac{2t}{\varepsilon^2} \sum_{k = 1}^\infty \left\lvert \Pi_k \right\rvert \\
  &< +\infty.
\end{aligned}
$$ {numbered=false}

  由第一 Borel–Cantelli 引理，对任意有理数 $\varepsilon > 0$，事件 $\left\{\left\lvert Q_{\Pi_k}\left(W\right) - t \right\rvert > \varepsilon\right\}$ 几乎必然仅发生有限次，故 $Q_{\Pi_k}\left(W\right) \to t$ 几乎必然成立。最后，注意到不等式

$$
\begin{aligned}
Q_{\Pi_k}\left(W\right) &\leq \left(\max_{0 \leq i < n_k} \left\lvert \Delta W_i \right\rvert\right) \cdot \sum_{i = 0}^{n_k - 1} \left\lvert \Delta W_i \right\rvert \\
  &\leq \left(\max_{0 \leq i < n_k} \left\lvert \Delta W_i \right\rvert\right) \cdot V_t\left(W\right).
\end{aligned}
$$ {numbered=false}

  因布朗路径在闭区间 $\left[0, t\right]$ 上几乎必然一致连续，当 $\left\lvert \Pi_k \right\rvert \to 0$ 时最大增量趋于 $0$；而左端几乎必然收敛于 $t > 0$，故必有 $V_t\left(W\right) = +\infty$ 几乎必然成立。
:::

若两个标准布朗运动 $W^1, W^2$ 具有瞬时相关系数 $\rho \in \left[-1, 1\right]$（即 $W_t^2 = \rho W_t^1 + \sqrt{1 - \rho^2} B_t$，其中 $B$ 与 $W^1$ 独立），同类 $L^2$ 论证立即给出 $\left[W^1, W^2\right]_t = \rho t$。@ref(fig-sp-brownian-qv)直观展示了标准布朗运动的粗糙路径形态，以及随时间网格不断加密时平方增量和向确定性直线 $\left[W\right]_t = t$ 收敛的数值验证。

![标准布朗运动样本路径（左）及其二次变差 (W)_t → t 随网格加密的收敛验证（右）](../assets/figures/sp_brownian_qv.png) {#fig-sp-brownian-qv caption="标准布朗运动样本路径（左）及其二次变差 [W]_t → t 随网格加密的收敛验证（右）"}

### 半鞅：现代随机积分的统一驱动类

将局部鞅（刻画纯粹随机波动与补偿跳跃）与有限变差过程（刻画确定性漂移与有界变差跳跃）叠加，即得现代随机分析最一般的积分驱动过程——半鞅。

::: definition {#def-sp-semimartingale title="半鞅"}
滤过概率空间上的右连续有左极限适应过程 $X_t$ 称为半鞅（Semimartingale），若它可以分解为

$$
X_t = X_0 + M_t + A_t,
$$ {#eq-sp-semimartingale}

  其中 $M_t$ 为局部鞅（$M_0 = 0$），$A_t$ 为适应的有限变差过程（$A_0 = 0$）。
:::

布朗运动、Itô 过程、齐次与复合泊松过程以及所有 Lévy 过程均为半鞅（而 $H \neq 1/2$ 时的分数布朗运动不是半鞅）。Bichteler–Dellacherie 定理进一步指出，半鞅恰好是能对全体有界可预测被积函数连续定义随机积分的最广泛过程类。下一章我们将以连续半鞅中最核心的布朗运动与 Itô 过程为对象，系统构建 Itô 随机微积分。
