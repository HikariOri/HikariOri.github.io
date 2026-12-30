---
id: ch-sp-ito-calculus
title: "随机积分与 Ito 微积分"
---

# 随机积分与 Ito 微积分

上一章@ref(thm-sp-bm-qv) 已经证明，标准布朗运动在任意正长度区间上全变差几乎必然无穷，却具有有限且确定性的非零二次变差 $\left[W\right]_t = t$。这一根本特性意味着经典黎曼–斯蒂尔切斯积分无法直接赋予 $\displaystyle \int_0^T H_t \dif W_t$ 意义，同时也使经典牛顿–莱布尼茨链式法则在随机路径上失效。本章严格构造 Itô 随机积分，证明核心的 Itô 等距与一维 Itô 公式，并将其推广至多维情形、随机分部积分与 Stratonovich 积分[@oksendal-sde; @karatzas-shreve; @shreve-scf2]。

## 随机微积分的动机与 Ito 乘法规则 {#sec-sp-ito-motivation}

在经典多元微积分中，对二阶连续可微函数 $f\left(t, x\right)$ 施用二阶泰勒展开（参见 @ref(math-analysis::thm-calc-taylor-multi)），若 $x\left(t\right)$ 为光滑函数，则 $\left(\mathrm{d}x\right)^2 = \left(x'\left(t\right)\right)^2 \left(\mathrm{d}t\right)^2 = o\left(\mathrm{d}t\right)$ 在一阶微分中自动消失，由此得到链式法则 $\mathrm{d}f = f_t \dif t + f_x \dif x$。然而对于标准布朗运动，增量 $\Delta W_t$ 的标准差为 $\sqrt{\Delta t}$，其平方 $\left(\Delta W_t\right)^2$ 具有与 $\Delta t$ 同阶的期望与确定性累积极限 $\displaystyle \sum \left(\Delta W_i\right)^2 \to t$。因此在展开 $\mathrm{d}f\left(t, W_t\right)$ 时，二阶项 $\frac{1}{2} f_{xx}\left(t, W_t\right)\left(\mathrm{d}W_t\right)^2$ 绝不能丢弃，而必须保留为 $\frac{1}{2} f_{xx}\left(t, W_t\right)\dif t$。

这一二次变差运算规律常简记为@ref(tab-sp-ito-multiplication)所示的 Itô 微分乘法规则：

$$
\left(\mathrm{d}W_t\right)^2 = \mathrm{d}t, \qquad \mathrm{d}W_t \dif t = 0, \qquad \left(\mathrm{d}t\right)^2 = 0.
$$ {#eq-sp-ito-rules}

需要强调，@ref(eq-sp-ito-rules)仅是对二次（协）变差 $\left[W\right]_t = t$、$\left[W, t\right]_t = 0$ 与 $\left[t\right]_t = 0$ 的形式化记忆口诀，其严格数学含义将在本章@ref(sec-sp-ito-formula)通过 Itô 公式的完整证明加以确立。

::: table {#tab-sp-ito-multiplication caption="Itô 微分乘法表（二次协变差运算规则简记）"}
| **$\times$** | **$\mathrm{d}t$** | **$\mathrm{d}W_t$** |
| --- | --- | --- |
| $\mathrm{d}t$ | $0$ | $0$ |
| $\mathrm{d}W_t$ | $0$ | $\mathrm{d}t$ |
:::

## Ito 积分的构造与 Ito 等距 {#sec-sp-ito-integral}

设 $\left(\Omega, \mathcal{F}, \mathbb{F}, \PP\right)$ 为满足通常条件的滤过概率空间，$W_t$ 为 $\mathbb{F}$-标准布朗运动（即 $W_t$ 适应于 $\mathbb{F}$ 且对任意 $0 \leq s < t$，$W_t - W_s$ 独立于 $\mathcal{F}_s$）。固定有限时间终点 $T > 0$，记 $\mathcal{L}^2\left(\left[0, T\right] \times \Omega\right)$ 为满足平方可积条件

$$
\left\lVert H \right\rVert_{\mathcal{L}^2}^2 = \mathbb{E}\left[\int_0^T H_t^2 \dif t\right] < +\infty
$$ {numbered=false}

的全体渐进可测实值过程 $H = \left\{H_t \mid 0 \leq t \leq T\right\}$ 构成的希尔伯特空间。

Itô 积分的构造遵循两步逼近法，核心原则在于离散求和时严格采用子区间的左端点取值（非预见规则），以保证被积函数与未来布朗增量相互独立，从而继承鞅结构。

第一步，定义初等适应过程（Elementary / Simple Adapted Process）：若存在划分 $0 = t_0 < t_1 < \dots < t_n = T$ 及有界随机变量 $\xi_i \in L^\infty\left(\Omega, \mathcal{F}_{t_i}, \PP\right)$（$i = 0, \dots, n - 1$），使得

$$
H_t\left(\omega\right) = \sum_{i = 0}^{n - 1} \xi_i\left(\omega\right)\,\mathbf{1}_{\left(t_i, t_{i + 1}\right]}\left(t\right), \qquad t \in \left(0, T\right],
$$ {#eq-sp-elementary-proc}

则自然定义其在 $\left[0, T\right]$ 上的 Itô 积分为有限和

$$
I\left(H\right) = \int_0^T H_t \dif W_t = \sum_{i = 0}^{n - 1} \xi_i \left(W_{t_{i + 1}} - W_{t_i}\right).
$$ {#eq-sp-ito-elem-def}

第二步，借助下述核心的 Itô 等距定理，将线性算子 $I$ 从稠密子空间（初等适应过程）唯一连续延拓至整个希尔伯特空间 $\mathcal{L}^2\left(\left[0, T\right] \times \Omega\right)$。

::: theorem {#thm-sp-ito-integral title="Ito 等距与随机积分的鞅性质"}
对任意 $H \in \mathcal{L}^2\left(\left[0, T\right] \times \Omega\right)$，Itô 积分 $\displaystyle I\left(H\right) = \int_0^T H_t \dif W_t$ 在 $L^2\left(\Omega, \mathcal{F}_T, \PP\right)$ 中良定义，且满足：

1. 线性性与零期望性：对常数 $a, b \in \RR$ 与 $H, K \in \mathcal{L}^2$ 有 $I\left(a H + b K\right) = a I\left(H\right) + b I\left(K\right)$，且 $\displaystyle \mathbb{E}\left[\int_0^T H_t \dif W_t\right] = 0$；

2. Itô 等距（Itô Isometry）：随机积分的二阶矩等于被积函数平方时间积分的期望：

$$
\mathbb{E}\left[\left(\int_0^T H_t \dif W_t\right)^2\right] = \mathbb{E}\left[\int_0^T H_t^2 \dif t\right];
$$ {#eq-sp-ito-isometry}

3. 连续平方可积鞅性质：不定随机积分过程 $\displaystyle M_t = \int_0^t H_s \dif W_s = \int_0^T H_s \mathbf{1}_{\left[0, t\right]}\left(s\right)\dif W_s$（$0 \leq t \leq T$）存在几乎必然连续的修改版本，它是关于 $\mathbb{F}$ 的平方可积鞅，其二次变差为 $\displaystyle \left[M\right]_t = \int_0^t H_s^2 \dif s$。
:::

::: proof
首先对初等适应过程 $H$（形如 @ref(eq-sp-elementary-proc)）验证零期望与 Itô 等距。记 $\Delta W_i = W_{t_{i + 1}} - W_{t_i}$ 与 $\Delta t_i = t_{i + 1} - t_i$。因 $\xi_i$ 为 $\mathcal{F}_{t_i}$-可测而 $\Delta W_i$ 独立于 $\mathcal{F}_{t_i}$ 且零均值，有

$$
\mathbb{E}\left[\xi_i \Delta W_i\right] = \mathbb{E}\left[\xi_i\,\mathbb{E}\left[\Delta W_i \mid \mathcal{F}_{t_i}\right]\right] = 0,
$$ {numbered=false}

  求和即得 $\mathbb{E}\left[I\left(H\right)\right] = 0$。现展开平方期望：

$$
\mathbb{E}\left[I\left(H\right)^2\right] = \sum_{i = 0}^{n - 1} \mathbb{E}\left[\xi_i^2 \left(\Delta W_i\right)^2\right] + 2 \sum_{0 \leq i < j \leq n - 1} \mathbb{E}\left[\xi_i \xi_j \Delta W_i \Delta W_j\right].
$$ {numbered=false}

  对于对角项，利用 $\xi_i^2$ 为 $\mathcal{F}_{t_i}$-可测与 $\mathbb{E}\left[\left(\Delta W_i\right)^2 \mid \mathcal{F}_{t_i}\right] = \Delta t_i$，得

$$
\begin{aligned}
\mathbb{E}\left[\xi_i^2 \left(\Delta W_i\right)^2\right] &= \mathbb{E}\left[\xi_i^2\,\mathbb{E}\left[\left(\Delta W_i\right)^2 \mid \mathcal{F}_{t_i}\right]\right] \\
  &= \mathbb{E}\left[\xi_i^2 \Delta t_i\right].
\end{aligned}
$$ {numbered=false}

  对于非对角交叉项（$i < j$），注意到 $\xi_i, \xi_j$ 及 $\Delta W_i = W_{t_{i + 1}} - W_{t_i}$（因 $t_{i + 1} \leq t_j$）全部为 $\mathcal{F}_{t_j}$-可测，而 $\Delta W_j$ 独立于 $\mathcal{F}_{t_j}$ 且均值为零，故由塔式性质

$$
\mathbb{E}\left[\xi_i \xi_j \Delta W_i \Delta W_j\right] = \mathbb{E}\left[\xi_i \xi_j \Delta W_i\,\mathbb{E}\left[\Delta W_j \mid \mathcal{F}_{t_j}\right]\right] = 0.
$$ {numbered=false}

  将所有项合并，立得初等过程的 Itô 等距：

$$
\mathbb{E}\left[I\left(H\right)^2\right] = \sum_{i = 0}^{n - 1} \mathbb{E}\left[\xi_i^2 \left(t_{i + 1} - t_i\right)\right] = \mathbb{E}\left[\int_0^T H_t^2 \dif t\right].
$$ {numbered=false}

  其次，由测度论逼近定理（参见[@oksendal-sde; @karatzas-shreve]），初等适应过程全体在希尔伯特空间 $\mathcal{L}^2\left(\left[0, T\right] \times \Omega\right)$ 中稠密。对任意 $H \in \mathcal{L}^2$，选取初等适应过程列 $\left(H^{(k)}\right)$ 满足 $\left\lVert H^{(k)} - H \right\rVert_{\mathcal{L}^2} \to 0$。由已证的线性性与等距关系，

$$
\mathbb{E}\left[\left(I\left(H^{(k)}\right) - I\left(H^{(m)}\right)\right)^2\right] = \left\lVert H^{(k)} - H^{(m)} \right\rVert_{\mathcal{L}^2}^2 \to 0 \qquad \left(k, m \to \infty\right).
$$ {numbered=false}

  因此 $\left(I\left(H^{(k)}\right)\right)$ 是完备空间 $L^2\left(\Omega, \mathcal{F}_T, \PP\right)$ 中的柯西列，存在唯一极限记作 $\displaystyle I\left(H\right) = \int_0^T H_t \dif W_t$（且易证该极限不依赖于逼近列的选取）。由于 $L^2$ 收敛保持期望与二阶矩，零期望性、线性性与 Itô 等距 @ref(eq-sp-ito-isometry)在极限下全部保持。

  最后验证鞅性质。对任意 $0 \leq s < t \leq T$，先对初等过程 $H^{(k)}$ 容易直接检验 $\mathbb{E}\left[M_t^{(k)} - M_s^{(k)} \mid \mathcal{F}_s\right] = 0$（因为落在 $\left(s, t\right]$ 上的每一布朗增量关于 $\mathcal{F}_s$ 的条件期望均为零）。再由条件期望在 $L^2$ 上的非扩张性（@ref(prop-sp-cond-exp-l2)），当 $M_u^{(k)} \xrightarrow{L^2} M_u$ 时即有 $\mathbb{E}\left[M_t \mid \mathcal{F}_s\right] = M_s$ 几乎必然成立。利用 Doob 极大不等式对适当子列可构造一致收敛的连续版本，从而 $M_t$ 为连续平方可积鞅。
:::

当被积函数 $h\left(t\right)$ 为确定性平方可积函数（$h \in L^2\left(\left[0, T\right]\right)$）时，初等逼近和均为零均值正态随机变量，其 $L^2$ 极限仍服从正态分布，故 $\displaystyle \int_0^T h\left(t\right)\dif W_t \sim \mathcal{N}\left(0, \int_0^T h\left(t\right)^2 \dif t\right)$。例如 $\displaystyle \int_0^T t \dif W_t \sim \mathcal{N}\left(0, T^3 / 3\right)$。若通过局部化将条件放宽为几乎必然局部平方可积 $\displaystyle \int_0^T H_t^2 \dif t < +\infty$ a.s.，则 Itô 积分仍可在依概率收敛意义下定义，此时 $\displaystyle M_t = \int_0^t H_s \dif W_s$ 为连续局部鞅（未必是真鞅）。

## Ito 公式与多维推广 {#sec-sp-ito-formula}

::: definition {#def-sp-ito-process title="Ito 过程"}
形如

$$
X_t = X_0 + \int_0^t \mu_s \dif s + \int_0^t \sigma_s \dif W_s, \qquad 0 \leq t \leq T,
$$ {#eq-sp-ito-process}

  的连续适应过程称为一维 Itô 过程，其中漂移过程 $\mu_s$ 与扩散过程 $\sigma_s$ 渐进可测且几乎必然满足 $\displaystyle \int_0^T \left\lvert \mu_s \right\rvert\dif s < +\infty$ 与 $\displaystyle \int_0^T \sigma_s^2 \dif s < +\infty$。上式通常简写为随机微分形式 $\mathrm{d}X_t = \mu_t \dif t + \sigma_t \dif W_t$。
:::

Itô 公式（Itô's Formula / Itô's Lemma）是随机微积分的“链式法则”，其核心地位相当于经典微积分中的微积分基本定理与复合函数求导法则。下面我们给出其完整表述与严格推导。

::: theorem {#thm-sp-ito title="一维 Ito 公式"}
设 $X_t$ 为 Itô 过程 @ref(eq-sp-ito-process)，函数 $f\left(t, x\right) \in C^{1, 2}\left(\left[0, T\right] \times \RR\right)$（对 $t$ 一阶连续可微、对 $x$ 二阶连续可微）。则 $f\left(t, X_t\right)$ 仍为 Itô 过程，且对一切 $t \in \left[0, T\right]$ 几乎必然满足积分形式

$$
f\left(t, X_t\right) = f\left(0, X_0\right) + \int_0^t \left(\frac{\partial f}{\partial s} + \mu_s \frac{\partial f}{\partial x} + \frac{1}{2}\sigma_s^2 \frac{\partial^{2} f}{\partial x^{2}}\right)\left(s, X_s\right)\dif s + \int_0^t \sigma_s \frac{\partial f}{\partial x}\left(s, X_s\right)\dif W_s,
$$ {numbered=false}

  其随机微分形式记作：

$$
\mathrm{d}f\left(t, X_t\right) = \left(\frac{\partial f}{\partial t} + \mu_t \frac{\partial f}{\partial x} + \frac{1}{2}\sigma_t^2 \frac{\partial^{2} f}{\partial x^{2}}\right)\dif t + \sigma_t \frac{\partial f}{\partial x}\dif W_t.
$$ {#eq-sp-ito-lemma}

  利用二次变差 $\mathrm{d}\left[X\right]_t = \sigma_t^2 \dif t$，上式亦可紧凑写作 $\mathrm{d}f\left(t, X_t\right) = f_t \dif t + f_x \dif X_t + \tfrac{1}{2} f_{xx} \dif \left[X\right]_t$。
:::

::: proof
通过引入停时序列 $\displaystyle \tau_R = \inf\left\{s \geq 0 \mid \left\lvert X_s \right\rvert \geq R \text{ 或 } \int_0^s \left(\left\lvert \mu_u \right\rvert + \sigma_u^2\right)\dif u \geq R\right\} \wedge T$ 作局部化，可以将一般情形归约到 $f, f_t, f_x, f_{xx}$ 一致有界且一致连续，同时 $\mu_s, \sigma_s$ 亦一致有界的情形（为清晰呈现核心分析机制，下面设 $\mu_s, \sigma_s$ 为有界连续适应过程，一般渐进可测情形再由标准 $\mathcal{L}^2$ 稠密逼近完成，参见[@karatzas-shreve; @oksendal-sde]）。

  固定 $t \in \left(0, T\right]$，取 $\left[0, t\right]$ 的一列细化划分 $\Pi = \left\{0 = t_0 < t_1 < \dots < t_n = t\right\}$，令网格直径 $\left\lvert \Pi \right\rvert \to 0$。记 $\Delta t_i = t_{i + 1} - t_i$，$\Delta X_i = X_{t_{i + 1}} - X_{t_i}$ 与 $\Delta W_i = W_{t_{i + 1}} - W_{t_i}$。将总增量作伸缩和分解，并对每一子区间施用关于时间一阶、关于空间二阶的泰勒中值公式（@ref(math-analysis::thm-calc-taylor)）：

$$
\begin{aligned}
f\left(t, X_t\right) - f\left(0, X_0\right)
    &= \sum_{i = 0}^{n - 1} \left[f\left(t_{i + 1}, X_{t_{i + 1}}\right) - f\left(t_i, X_{t_{i + 1}}\right)\right] + \sum_{i = 0}^{n - 1} \left[f\left(t_i, X_{t_{i + 1}}\right) - f\left(t_i, X_{t_i}\right)\right] \\
    &= \underbrace{\sum_{i = 0}^{n - 1} f_t\left(\xi_i, X_{t_{i + 1}}\right)\Delta t_i}_{I_1}
     + \underbrace{\sum_{i = 0}^{n - 1} f_x\left(t_i, X_{t_i}\right)\Delta X_i}_{I_2}
     + \underbrace{\frac{1}{2}\sum_{i = 0}^{n - 1} f_{xx}\left(t_i, \eta_i\right)\left(\Delta X_i\right)^2}_{I_3},
\end{aligned}
$$ {numbered=false}

  其中 $\xi_i \in \left(t_i, t_{i + 1}\right)$，而 $\eta_i$ 介于 $X_{t_i}$ 与 $X_{t_{i + 1}}$ 之间。逐项考察 $\left\lvert \Pi \right\rvert \to 0$ 时的极限：

1. 时间一阶项 $I_1$：因 $f_t$ 与 $X_s$ 均连续，随着 $\left\lvert \Pi \right\rvert \to 0$，黎曼和 $I_1$ 几乎必然收敛于 $\displaystyle \int_0^t f_t\left(s, X_s\right)\dif s$。

2. 空间一阶项 $I_2$：将 $\displaystyle \Delta X_i = \int_{t_i}^{t_{i + 1}} \mu_s \dif s + \int_{t_i}^{t_{i + 1}} \sigma_s \dif W_s$ 代入，拆分为漂移和与随机积分和：

$$
I_2 = \sum_{i = 0}^{n - 1} \int_{t_i}^{t_{i + 1}} f_x\left(t_i, X_{t_i}\right)\mu_s \dif s + \sum_{i = 0}^{n - 1} \int_{t_i}^{t_{i + 1}} f_x\left(t_i, X_{t_i}\right)\sigma_s \dif W_s.
$$ {numbered=false}

第一项几乎必然收敛于 $\displaystyle \int_0^t f_x\left(s, X_s\right)\mu_s \dif s$；对第二项应用 Itô 等距 @ref(eq-sp-ito-isometry)，因被积函数 $f_x\left(t_i, X_{t_i}\right)\sigma_s \to f_x\left(s, X_s\right)\sigma_s$ 在 $\mathcal{L}^2$ 中收敛（控制收敛定理），该项在 $L^2$ 中收敛于 $\displaystyle \int_0^t f_x\left(s, X_s\right)\sigma_s \dif W_s$。

3. 空间二阶项 $I_3$：先将中值点 $\eta_i$ 替换为左端点 $X_{t_i}$，差值绝对值受限于

$$
\frac{1}{2} \max_{0 \leq i < n} \left\lvert f_{xx}\left(t_i, \eta_i\right) - f_{xx}\left(t_i, X_{t_i}\right) \right\rvert \cdot \sum_{i = 0}^{n - 1} \left(\Delta X_i\right)^2.
$$ {numbered=false}

由 $X$ 路径的连续性与 $f_{xx}$ 的一致连续性，前面最大偏差因子几乎必然趋于 $0$，而后面 $\displaystyle \sum_i \left(\Delta X_i\right)^2$ 依概率有界，故替换误差依概率趋于 $0$。再将 $\Delta X_i = A_i + B_i$（其中 $\displaystyle A_i = \int_{t_i}^{t_{i + 1}} \mu_s \dif s$，$\displaystyle B_i = \int_{t_i}^{t_{i + 1}} \sigma_s \dif W_s$）平方展开：

$$
\left(\Delta X_i\right)^2 = A_i^2 + 2 A_i B_i + B_i^2.
$$ {numbered=false}

因 $\mu$ 有界，有 $\left\lvert A_i \right\rvert \leq M \Delta t_i$，于是 $\displaystyle \sum_i A_i^2 \leq M^2 \left\lvert \Pi \right\rvert\, t \to 0$，且由柯西–施瓦茨不等式 $\displaystyle \sum_i \left\lvert A_i B_i \right\rvert \leq M \left\lvert \Pi \right\rvert \sum_i \left\lvert B_i \right\rvert \to 0$（依概率，因为 $\max_i \left\lvert B_i \right\rvert \to 0$ 而 $\displaystyle \sum_i \left\lvert A_i \right\rvert \leq M t$）。最后处理主导项 $\displaystyle \frac{1}{2}\sum_i f_{xx}\left(t_i, X_{t_i}\right) B_i^2$：记 $c_i = f_{xx}\left(t_i, X_{t_i}\right)$（为有界 $\mathcal{F}_{t_i}$-可测变量），考察其与 $\displaystyle \frac{1}{2}\sum_i c_i \int_{t_i}^{t_{i + 1}} \sigma_s^2 \dif s$ 的差：

$$
R_\Pi = \sum_{i = 0}^{n - 1} c_i \left(B_i^2 - \int_{t_i}^{t_{i + 1}} \sigma_s^2 \dif s\right).
$$ {numbered=false}

记 $\displaystyle \zeta_i = B_i^2 - \int_{t_i}^{t_{i + 1}} \sigma_s^2 \dif s$。由 Itô 积分的鞅性质与条件 Itô 等距知 $\mathbb{E}\left[\zeta_i \mid \mathcal{F}_{t_i}\right] = 0$，故不同子区间的项两两正交，交叉项期望为零！于是

$$
\begin{aligned}
\mathbb{E}\left[R_\Pi^2\right] &= \sum_{i = 0}^{n - 1} \mathbb{E}\left[c_i^2 \zeta_i^2\right] \\
  &\leq \left\lVert f_{xx} \right\rVert_\infty^2 \sum_{i = 0}^{n - 1} \mathbb{E}\left[\zeta_i^2\right].
\end{aligned}
$$ {numbered=false}

利用 Burkholder–Davis–Gundy 不等式（或对有界 $\sigma$ 直接估计四阶矩 $\mathbb{E}\left[B_i^4\right] \leq C \left(\Delta t_i\right)^2$），得 $\mathbb{E}\left[\zeta_i^2\right] \leq C' \left(\Delta t_i\right)^2$，进而 $\mathbb{E}\left[R_\Pi^2\right] \leq C'' \left\lvert \Pi \right\rvert\, t \to 0$。同时黎曼和 $\displaystyle \frac{1}{2}\sum_i f_{xx}\left(t_i, X_{t_i}\right)\int_{t_i}^{t_{i + 1}}\sigma_s^2 \dif s$ 几乎必然收敛于 $\displaystyle \frac{1}{2}\int_0^t f_{xx}\left(s, X_s\right)\sigma_s^2 \dif s$。

  综上所述，等式右端依概率收敛于所求积分表达式，结合两侧过程样本路径的连续性即知该恒等式对一切 $t \in \left[0, T\right]$ 同时几乎必然成立。
:::

与经典链式法则相比，@ref(eq-sp-ito-lemma)多出的二阶项 $\tfrac{1}{2}\sigma_t^2 f_{xx}\dif t$ 称为 Itô 修正项（Itô Correction）。正是这一修正项造就了随机微积分中许多反直觉却至关重要的结果。

::: example {#ex-sp-ito-w2 title="计算 int W dW"}
对 $X_t = W_t$（$\mu_t = 0, \sigma_t = 1$）与 $f\left(x\right) = x^2$（$f'\left(x\right) = 2x, f''\left(x\right) = 2$），直接应用@ref(thm-sp-ito) 得

$$
\mathrm{d}\left(W_t^2\right) = 2 W_t \dif W_t + \frac{1}{2}\left(2\right)\dif t = 2 W_t \dif W_t + \mathrm{d}t.
$$ {numbered=false}

  在 $\left[0, T\right]$ 上积分并整理，立即得到随机微积分最著名的基本积分公式：

$$
\int_0^T W_t \dif W_t = \frac{1}{2}\left(W_T^2 - T\right).
$$ {#eq-sp-int-w-dw}

  若误用经典微积分将得到错误的 $\frac{1}{2} W_T^2$，遗漏了非零的 $-\frac{1}{2} T$ 修正项。同时@ref(eq-sp-int-w-dw)直接表明 $\frac{1}{2}\left(W_T^2 - T\right)$ 是 Itô 积分，从而再次印证 $W_t^2 - t$ 是零均值鞅！
:::

::: example {#ex-sp-ito-gbm title="几何布朗运动解析解的严格推导"}
考虑 GBM 方程 $\mathrm{d}S_t = \mu S_t \dif t + \sigma S_t \dif W_t$（$S_0 > 0$）。在 $S > 0$ 处取 $f\left(S\right) = \ln S$，则 $f'\left(S\right) = 1 / S$，$f''\left(S\right) = -1 / S^2$。由@ref(thm-sp-ito)，

$$
\begin{aligned}
\mathrm{d}\left(\ln S_t\right) &= \left(\mu S_t \cdot \frac{1}{S_t} + \frac{1}{2}\sigma^2 S_t^2 \cdot \left(-\frac{1}{S_t^2}\right)\right)\dif t + \sigma S_t \cdot \frac{1}{S_t}\dif W_t \\
  &= \left(\mu - \frac{1}{2}\sigma^2\right)\dif t + \sigma \dif W_t.
\end{aligned}
$$ {numbered=false}

  两边从 $0$ 到 $t$ 积分得 $\ln S_t - \ln S_0 = \left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma W_t$，两端取指数即严格导出@ref(eq-sp-gbm-sol)。反之，将 $S_t = S_0 \exp\left(\left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma W_t\right)$ 视作 $g\left(t, W_t\right)$ 再次套用 Itô 公式，立即可验证其满足原方程且处处严格为正。
:::

将上述证明按多变量二阶泰勒展开平行推广，即得多维 Itô 公式。

::: theorem {#thm-sp-ito-multidim title="多维 Ito 公式"}
设 $\mathbf{W}_t = \left(W_t^1, \dots, W_t^m\right)^{\mathsf{T}}$ 为 $m$ 维标准布朗运动（各分量相互独立），$n$ 维 Itô 过程 $\mathbf{X}_t \in \RR^n$ 满足

$$
\mathrm{d}\mathbf{X}_t = \mathbf{b}_t \dif t + \boldsymbol{\Sigma}_t \dif \mathbf{W}_t,
$$ {numbered=false}

  其中漂移向量 $\mathbf{b}_t \in \RR^n$，扩散矩阵 $\boldsymbol{\Sigma}_t \in \RR^{n \times m}$，记瞬时扩散协方差矩阵 $\mathbf{A}_t = \boldsymbol{\Sigma}_t \boldsymbol{\Sigma}_t^{\mathsf{T}} = \left(a_{ij}\left(t\right)\right)_{n \times n}$。对任意 $f\left(t, \mathbf{x}\right) \in C^{1, 2}\left(\left[0, T\right] \times \RR^n\right)$，有

$$
\mathrm{d}f\left(t, \mathbf{X}_t\right) = \left(\frac{\partial f}{\partial t} + \nabla f^{\mathsf{T}} \mathbf{b}_t + \frac{1}{2}\tr\left(\mathbf{A}_t \nabla^2 f\right)\right)\dif t + \nabla f^{\mathsf{T}} \boldsymbol{\Sigma}_t \dif \mathbf{W}_t,
$$ {#eq-sp-ito-multidim}

  其中 $\nabla f$ 为空间梯度向量，$\nabla^2 f = \left(\partial^2 f / \left(\partial x_i \partial x_j\right)\right)$ 为海森矩阵，$\displaystyle \tr\left(\mathbf{A}_t \nabla^2 f\right) = \sum_{i, j = 1}^n a_{ij}\left(t\right)\frac{\partial^2 f}{\partial x_i \partial x_j}$。
:::

## 随机分部积分与 Stratonovich 积分 {#sec-sp-ibp-stratonovich}

### 随机乘积法则与分部积分

在多维 Itô 公式中取二元双线性函数 $f\left(x, y\right) = x y$，立得随机微积分中的乘积法则。

::: proposition {#prop-sp-ito-ibp title="随机分部积分（Itô 乘积法则）"}
设 $X_t, Y_t$ 为两个由同一滤过下布朗运动驱动的连续 Itô 过程（或一般连续半鞅），则乘积 $X_t Y_t$ 满足

$$
\mathrm{d}\left(X_t Y_t\right) = X_t \dif Y_t + Y_t \dif X_t + \mathrm{d}\left[X, Y\right]_t,
$$ {#eq-sp-ito-ibp}

  积分形式即 $\displaystyle X_T Y_T - X_0 Y_0 = \int_0^T X_t \dif Y_t + \int_0^T Y_t \dif X_t + \left[X, Y\right]_T$。特别地，若其中之一为确定性光滑函数（如 $X_t = g\left(t\right)$），则 $\left[g, Y\right]_t = 0$，公式退化为经典分部积分形式。
:::

::: proof
记 $\mathrm{d}X_t = \mu_t^X \dif t + \left(\boldsymbol{\sigma}_t^X\right)^{\mathsf{T}} \dif \mathbf{W}_t$ 与 $\mathrm{d}Y_t = \mu_t^Y \dif t + \left(\boldsymbol{\sigma}_t^Y\right)^{\mathsf{T}} \dif \mathbf{W}_t$。对 $f\left(x, y\right) = x y$，其偏导数为 $f_x = y$，$f_y = x$，$f_{xx} = f_{yy} = 0$，$f_{xy} = f_{yx} = 1$。代入多维 Itô 公@ref(eq-sp-ito-multidim)，得

$$
\begin{aligned}
\mathrm{d}\left(X_t Y_t\right)
    &= \left(Y_t \mu_t^X + X_t \mu_t^Y + \left(\boldsymbol{\sigma}_t^X\right)^{\mathsf{T}} \boldsymbol{\sigma}_t^Y\right)\dif t + Y_t \left(\boldsymbol{\sigma}_t^X\right)^{\mathsf{T}} \dif \mathbf{W}_t + X_t \left(\boldsymbol{\sigma}_t^Y\right)^{\mathsf{T}} \dif \mathbf{W}_t \\
    &= X_t \dif Y_t + Y_t \dif X_t + \left(\boldsymbol{\sigma}_t^X\right)^{\mathsf{T}} \boldsymbol{\sigma}_t^Y \dif t.
\end{aligned}
$$ {numbered=false}

  而二次协变差恰为 $\mathrm{d}\left[X, Y\right]_t = \left(\boldsymbol{\sigma}_t^X\right)^{\mathsf{T}} \boldsymbol{\sigma}_t^Y \dif t$，故 @ref(eq-sp-ito-ibp)得证。
:::

若过程允许存在跳跃（一般 càdlàg 半鞅），则@ref(eq-sp-ito-ibp)中的被积项须取左极限写作 $X_{t-} \dif Y_t + Y_{t-} \dif X_t + \mathrm{d}\left[X, Y\right]_t$。取 $X_t = t$、$Y_t = W_t$ 可立即得出 $\displaystyle \int_0^T W_t \dif t = T W_T - \int_0^T t \dif W_t = \int_0^T \left(T - t\right)\dif W_t$，由此利用 Itô 等距即轻松求得时间积分布朗运动的方差为 $\displaystyle \int_0^T \left(T - t\right)^2 \dif t = T^3 / 3$。

### Stratonovich 积分与两类微积分的转换

与 Itô 积分强制在子区间左端点求值不同，Stratonovich 积分采用区间中点对称逼近：对连续半鞅 $H_t$，定义 Stratonovich 积分（记作 $\circ \mathrm{d}W_t$）为

$$
\int_0^T H_t \circ \mathrm{d}W_t = \lim_{\left\lvert \Pi \right\rvert \to 0} \sum_{i = 0}^{n - 1} \frac{H_{t_i} + H_{t_{i + 1}}}{2}\,\left(W_{t_{i + 1}} - W_{t_i}\right).
$$ {numbered=false}

将中点改写为 $\frac{1}{2}\left(H_{t_i} + H_{t_{i + 1}}\right) = H_{t_i} + \frac{1}{2}\left(H_{t_{i + 1}} - H_{t_i}\right)$ 并取极限，立即得到 Itô 积分与 Stratonovich 积分之间的精确转换公式：

$$
\int_0^T H_t \circ \mathrm{d}W_t = \int_0^T H_t \dif W_t + \frac{1}{2}\left[H, W\right]_T.
$$ {#eq-sp-stratonovich-conv}

例如取 $H_t = W_t$，因 $\left[W, W\right]_T = T$，结合 @ref(eq-sp-int-w-dw)即得 $\displaystyle \int_0^T W_t \circ \mathrm{d}W_t = \tfrac{1}{2}\left(W_T^2 - T\right) + \tfrac{1}{2} T = \tfrac{1}{2} W_T^2$，恰好恢复了经典微积分公式！更一般地，对于一维单噪声 Stratonovich 随机微分方程

$$
\mathrm{d}X_t = a\left(X_t\right)\dif t + b\left(X_t\right) \circ \mathrm{d}W_t
$$ {numbered=false}

（其中 $b \in C^1$），由 Itô 公式可知 $\mathrm{d}b\left(X_t\right) = b'\left(X_t\right) b\left(X_t\right) \dif W_t + \left(\cdots\right)\dif t$，从而 $\mathrm{d}\left[b\left(X\right), W\right]_t = b\left(X_t\right) b'\left(X_t\right)\dif t$。代入 @ref(eq-sp-stratonovich-conv)便得完全等价的 Itô 形式：

$$
\mathrm{d}X_t = \left(a\left(X_t\right) + \frac{1}{2} b\left(X_t\right) b'\left(X_t\right)\right)\dif t + b\left(X_t\right)\dif W_t.
$$ {#eq-sp-strat-to-ito}

两种随机积分各有不可替代的理论与工程优势，主要对比汇总于@ref(tab-sp-ito-vs-strat)：金融数学因必须遵守“不能预知未来”的交易策略可测性且高度依赖鞅性质，几乎全部采用 Itô 积分；而物理系统（Wong–Zakai 定理表明宽带光滑物理噪声的极限对应 Stratonovich 方程）与黎曼流形上的随机微分几何因要求坐标变换不变性，常偏爱 Stratonovich 积分。

::: table {#tab-sp-ito-vs-strat caption="Itô 积分与 Stratonovich 积分的核心特性对比"}
| **对比维度** | **Itô 积分（$\mathrm{d}W_t$）** | **Stratonovich 积分（$\circ \mathrm{d}W_t$）** |
| --- | --- | --- |
| 离散求值点 | 子区间左端点（严格非预见） | 子区间中点（对称平均） |
| 链式法则 | 含二阶 Itô 修正项 $\frac{1}{2} f_{xx} \dif \left[X\right]_t$ | 保留经典一阶链式法则 |
| 鞅性质 | 在平方可积条件下为真鞅（零期望） | 一般不具有鞅性质，期望非零 |
| 流形坐标不变性 | 否（坐标变换引入二阶导漂移） | 是（自然适配微分几何与物理极限） |
| 主要应用领域 | 金融数学、鞅定价、随机滤波 | 物理噪声动力学、流形上的随机分析 |
:::
