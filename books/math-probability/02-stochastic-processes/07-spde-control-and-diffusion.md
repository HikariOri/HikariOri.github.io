---
id: ch-sp-spde-control
title: "SPDE、随机控制与现代扩散前沿"
---

# SPDE、随机控制与现代扩散前沿

前六章建立的经典 Itô 随机微分方程主要刻画有限维状态向量 $\mathbf{X}_t \in \RR^n$ 随时间的演化。然而在统计物理、流体湍流、无限维金融利率曲线、动态最优决策、状态估计以及当代人工智能扩散生成模型中，随机系统往往延展到无限维空间函数（随机场），或与控制策略、不完全观测及逆向生成深度耦合。本章简要而系统地勾勒随机偏微分方程（SPDE）、随机最优控制（HJB 方程与 LQG 理论）、随机滤波、Langevin 采样与扩散生成模型，以及含跳跃 Itô 微积分的核心理论框架[@oksendal-sde; @cont-tankov; @evans-pde]，并在章末汇总本部分的完整公式与理论脉络。

## 随机偏微分方程（SPDE） {#sec-sp-spde}

### 随机场、白噪声与经典 SPDE 模型

有限维随机微分方程描述随时间演化的随机向量 $\mathbf{X}_t\left(\omega\right)$，而随机偏微分方程（Stochastic Partial Differential Equation, SPDE）研究同时依赖时间 $t$ 与空间坐标 $\mathbf{x} \in D \subseteq \RR^d$ 的随机场（Random Field）$u\left(t, \mathbf{x}, \omega\right)$ 的演化规律，一般抽象形式可写作

$$
\mathrm{d}u = \left(\mathcal{L} u + F\left(u\right)\right)\dif t + G\left(u\right)\dif W_t,
$$ {numbered=false}

其中 $\mathcal{L}$ 为空间微分算子（如拉普拉斯算子 $\Delta$），$W_t$ 通常为取值于无限维希尔伯特空间的广义噪声过程。四类核心微分方程的对照如@ref(tab-sp-de-comparison)所示。

::: table {#tab-sp-de-comparison caption="常微分方程、偏微分方程、SDE 与 SPDE 的结构对比"}
| **方程类型** | **未知对象** | **随机驱动** | **典型示例** |
| --- | --- | --- | --- |
| ODE | 确定性曲线 $x\left(t\right)$ | 无 | 指数衰减 $\dot{x} = -k x$ |
| PDE | 确定性场 $u\left(t, \mathbf{x}\right)$ | 无 | 热传导方程、Fokker–Planck 方程 |
| SDE | 有限维过程 $\mathbf{X}_t\left(\omega\right)$ | 有（有限维噪声） | 几何布朗运动、OU 与 Heston 模型 |
| SPDE | 随机场 $u\left(t, \mathbf{x}, \omega\right)$ | 有（时空白噪声/无限维噪声） | 随机热方程、随机 Navier–Stokes 方程 |
:::

白噪声（White Noise）在形式上可理解为标准布朗运动的广义时间导数 $\xi\left(t\right) = \frac{\mathrm{d} W_t}{\mathrm{d} t}$，其广义协方差核满足 $\mathbb{E}\left[\xi\left(t\right)\xi\left(s\right)\right] = \delta\left(t - s\right)$（狄拉克 $\delta$ 函数）。推广到时空域上，时空白噪声（Space-time White Noise）$\xi\left(t, \mathbf{x}\right)$ 满足形式协方差

$$
\mathbb{E}\left[\xi\left(t, \mathbf{x}\right)\,\xi\left(s, \mathbf{y}\right)\right] = \delta\left(t - s\right)\,\delta\left(\mathbf{x} - \mathbf{y}\right),
$$ {numbered=false}

即在任意不同时间与不同空间点上完全不相关且具有无穷瞬时方差；若空间相关性由非平凡协方差核 $q\left(\mathbf{x}, \mathbf{y}\right)$ 刻画，则称为空间有色噪声（Colored Noise）。

数学物理中最具代表性的三类 SPDE 如下：

1. 随机热方程（Stochastic Heat Equation）：在热传导方程中注入加性或乘性随机源，呈现扩散平滑效应与随机粗糙扰动之间的竞争：

$$
\frac{\partial u}{\partial t} = \kappa \Delta u + \sigma \xi\left(t, \mathbf{x}\right), \qquad \kappa > 0.
$$ {#eq-sp-she}

2. 随机波动方程（Stochastic Wave Equation）：刻画随机外力或随机介质中的振动与波传播：

$$
\frac{\partial^{2} u}{\partial t^{2}} = c^2 \Delta u + \sigma \xi\left(t, \mathbf{x}\right).
$$ {numbered=false}

3. 随机 Navier–Stokes 方程：刻画受随机体积力驱动的不可压缩黏性流体湍流：

$$
\mathrm{d}\mathbf{u} = \left(\nu \Delta \mathbf{u} - \left(\mathbf{u} \cdot \nabla\right)\mathbf{u} - \nabla p + \mathbf{f}\right)\dif t + G\left(\mathbf{u}\right)\dif W_t, \qquad \nabla \cdot \mathbf{u} = 0.
$$ {numbered=false}

::: remark
尽管 Fokker–Planck 方程 @ref(eq-sp-fokker-planck)刻画的是随机扩散过程的状态分布，但在确定性系数与初始条件下，其解 $p\left(t, x\right)$ 是确定性的概率密度函数而非随机场，因此 Fokker–Planck 方程本身属于确定性 PDE 而非通常意义上的 SPDE。
:::

### 温和解、谱分解与数值离散

由于时空白噪声高度粗糙，SPDE 的解通常不具备经典二阶可微性，必须在弱解/变分解（Weak/Variational Solution）、广义函数解（Distributional Solution）或半群理论框架下的温和解（Mild Solution）意义下加以严格界定。在希尔伯特空间 $H$ 上，借助柱状布朗运动（Cylindrical Brownian Motion）与迹类协方差算子定义的 $Q$-Wiener 过程，抽象半线性随机演化方程 $\mathrm{d}u_t = \left(A u_t + F\left(u_t\right)\right)\dif t + G\left(u_t\right)\dif W_t$（其中 $A$ 生成 $C_0$-半群 $\mathrm{e}^{t A}$）的温和解由杜哈梅尔变分常数公式定义：

$$
u_t = \mathrm{e}^{t A} u_0 + \int_0^t \mathrm{e}^{\left(t - s\right) A} F\left(u_s\right)\dif s + \int_0^t \mathrm{e}^{\left(t - s\right) A} G\left(u_s\right)\dif W_s,
$$ {#eq-sp-mild-sol}

其中最后一项称为随机卷积（Stochastic Convolution）。

::: example {#ex-sp-she-fourier title="一维随机热方程的傅里叶谱分解与稳态能量"}
在区间 $\left[0, L\right]$ 上考察带齐次 Dirichlet 边界条件 $u\left(t, 0\right) = u\left(t, L\right) = 0$ 的一维随机热方程 @ref(eq-sp-she)。拉普拉斯算子 $\Delta = \partial_{xx}$ 在 $L^2\left(\left[0, L\right]\right)$ 上具有标准正交特征基 $e_n\left(x\right) = \sqrt{2 / L}\sin\left(n\pi x / L\right)$（$n \in \NN^+$），对应特征值 $-\lambda_n = -\left(n\pi / L\right)^2$。将解与柱状白噪声沿该正交基展开为 $\displaystyle u\left(t, x\right) = \sum_{n = 1}^\infty a_n\left(t\right) e_n\left(x\right)$，代入方程并利用正交性投影，立得各模态系数 $a_n\left(t\right)$ 满足相互独立的 Ornstein–Uhlenbeck 方程：

$$
\mathrm{d}a_n\left(t\right) = -\kappa \lambda_n a_n\left(t\right)\dif t + \sigma \dif \beta_n\left(t\right), \qquad n = 1, 2, \dots,
$$ {numbered=false}

  其中 $\beta_n\left(t\right)$ 为一列相互独立的一维标准布朗运动。由@ref(prop-sp-ou-props)，第 $n$ 个模态的衰减速率与 $n^2$ 成正比（高频振荡被扩散迅速抹平），其平稳方差为 $\operatorname{Var}\left(a_n\left(\infty\right)\right) = \sigma^2 / \left(2\kappa \lambda_n\right)$。由 Parseval 恒等式及著名的巴塞尔级数 $\displaystyle \sum_{n = 1}^\infty n^{-2} = \pi^2 / 6$，稳态随机场的期望 $L^2$ 总能量有限且等于

$$
\begin{aligned}
\mathbb{E}\left[\left\lVert u\left(\infty, \cdot\right) \right\rVert_{L^2}^2\right] &= \sum_{n = 1}^\infty \frac{\sigma^2 L^2}{2\kappa \pi^2 n^2} \\
  &= \frac{\sigma^2 L^2}{12\kappa} \\
  &< +\infty.
\end{aligned}
$$ {numbered=false}

  需要注意，若空间维数 $d \geq 2$，特征值按 $\lambda_{\mathbf{n}} \sim \left\lVert \mathbf{n} \right\rVert^2$ 增长使得级数 $\displaystyle \sum \lambda_{\mathbf{n}}^{-1}$ 发散，此时由时空白噪声驱动的随机热方程不再存在函数值解，而仅能作为广义分布（Schwartz 分布）存在。
:::

SPDE 的主流数值求解框架涵盖有限差分法（FDM）、有限元法（FEM）、谱方法与伽辽金截断（Galerkin Method），以及不确定性量化中的多项式混沌展开（PCE）与随机配置法。对于一维随机热方程的显式有限差分离散，在空间步长 $\Delta x$ 与时间步长 $\Delta t$ 下，时空白噪声在单个时空网格单元上的积分方差正比于 $\Delta t\,\Delta x$，除以空间平均宽度 $\Delta x$ 后对应的离散噪声增量项必带有尺度因子 $\sigma\sqrt{\Delta t / \Delta x}\,Z_i^n$。至于 Kardar–Parisi–Zhang（KPZ）方程等高维或非线性奇异 SPDE，经典随机微积分面临广义函数相乘发散的根本障碍，需借助重整化与 Hairer 创立的正则结构理论（Regularity Structures）处理。

## 随机最优控制与动态规划 {#sec-sp-control}

### 受控随机系统与 Hamilton–Jacobi–Bellman 方程

随机最优控制研究如何在随机扰动下动态选择适应控制策略 $\mathbf{a}_t \in \mathcal{A}$，以最小化长期期望累计成本（或最大化期望效用）[@oksendal-sde]。考虑受控扩散系统

$$
\mathrm{d}\mathbf{X}_t = \mathbf{b}\left(t, \mathbf{X}_t, \mathbf{a}_t\right)\dif t + \boldsymbol{\Sigma}\left(t, \mathbf{X}_t, \mathbf{a}_t\right)\dif \mathbf{W}_t, \qquad \mathbf{X}_0 = \mathbf{x}_0,
$$ {#eq-sp-ctrl-sde}

其有限时域目标泛函定义为运行成本 $c$ 与终端成本 $g$ 的期望之和：

$$
J\left(\mathbf{a}\right) = \mathbb{E}\left[\int_0^T c\left(t, \mathbf{X}_t, \mathbf{a}_t\right)\dif t + g\left(\mathbf{X}_T\right)\right].
$$ {#eq-sp-ctrl-obj}

在离散时间下，动态规划基于 Bellman 最优性原理——“最优策略的任意后缀子策略对相应中间状态而言亦必最优”，导出逆向递推的离散 Bellman 方程：

$$
V_n\left(x\right) = \min_{a \in \mathcal{A}} \left\{c_n\left(x, a\right) + \mathbb{E}\left[V_{n + 1}\left(X_{n + 1}\right) \mid X_n = x,\, a_n = a\right]\right\}.
$$ {numbered=false}

将这一思想推向连续时间极限，便得到刻画最优价值函数 $\displaystyle V\left(t, \mathbf{x}\right) = \inf_{\mathbf{a}} \EE_{t, \mathbf{x}}\left[\int_t^T c\left(s, \mathbf{X}_s, \mathbf{a}_s\right)\dif s + g\left(\mathbf{X}_T\right)\right]$ 的非线性偏微分方程——Hamilton–Jacobi–Bellman（HJB）方程。

::: theorem {#thm-sp-hjb title="Hamilton–Jacobi–Bellman（HJB）方程与验证原理"}
对每个固定控制值 $\mathbf{a} \in \mathcal{A}$，记受控扩散 @ref(eq-sp-ctrl-sde)对应的空间生成元为

$$
\left(\mathcal{L}^{\mathbf{a}} V\right)\left(t, \mathbf{x}\right) = \mathbf{b}\left(t, \mathbf{x}, \mathbf{a}\right)^{\mathsf{T}} \nabla V + \frac{1}{2}\tr\left(\boldsymbol{\Sigma}\left(t, \mathbf{x}, \mathbf{a}\right)\boldsymbol{\Sigma}\left(t, \mathbf{x}, \mathbf{a}\right)^{\mathsf{T}} \nabla^2 V\right).
$$ {numbered=false}

  若价值函数 $V \in C^{1, 2}\left(\left[0, T\right) \times \RR^n\right)$ 充分光滑且满足适当多项式增长条件，则它满足如下非线性终端值偏微分方程（HJB 方程）：

$$
\frac{\partial V}{\partial t}\left(t, \mathbf{x}\right) + \inf_{\mathbf{a} \in \mathcal{A}} \left\{c\left(t, \mathbf{x}, \mathbf{a}\right) + \left(\mathcal{L}^{\mathbf{a}} V\right)\left(t, \mathbf{x}\right)\right\} = 0, \qquad V\left(T, \mathbf{x}\right) = g\left(\mathbf{x}\right).
$$ {#eq-sp-hjb}

  反之（验证定理），若 $W \in C^{1, 2}$ 满足 @ref(eq-sp-hjb)及相应可积条件，且逐点极小化映射 $\mathbf{a}^*\left(t, \mathbf{x}\right) \in \argmin_{\mathbf{a} \in \mathcal{A}} \left\{c + \mathcal{L}^{\mathbf{a}} W\right\}$ 诱导出合法反馈控制，则 $W\left(t, \mathbf{x}\right) = V\left(t, \mathbf{x}\right)$ 且 $\mathbf{a}_t^* = \mathbf{a}^*\left(t, \mathbf{X}_t^*\right)$ 为全局最优控制策略。
:::

::: proof
我们给出验证定理的严格证明与 HJB 方程的动态规划推导机制。设 $W \in C^{1, 2}$ 满足 HJB 方程 @ref(eq-sp-hjb)。任取可行适应控制 $\mathbf{a} = \left(\mathbf{a}_s\right)_{t \leq s \leq T}$，记对应受控轨迹为 $\mathbf{X}_s$（$\mathbf{X}_t = \mathbf{x}$）。对 $W\left(s, \mathbf{X}_s\right)$ 在 $\left[t, T\right]$ 上应用多维 Itô 公式（@ref(thm-sp-ito-multidim)）并取条件期望（在适当平方可积条件下随机积分项期望为零）：

$$
\EE_{t, \mathbf{x}}\left[W\left(T, \mathbf{X}_T\right)\right] = W\left(t, \mathbf{x}\right) + \EE_{t, \mathbf{x}}\left[\int_t^T \left(W_s + \mathcal{L}^{\mathbf{a}_s} W\right)\left(s, \mathbf{X}_s\right)\dif s\right].
$$ {numbered=false}

  由 HJB 方程 @ref(eq-sp-hjb)，对任意 $\mathbf{a}_s \in \mathcal{A}$ 恒有 $W_s + \mathcal{L}^{\mathbf{a}_s} W + c\left(s, \mathbf{X}_s, \mathbf{a}_s\right) \geq 0$，即 $W_s + \mathcal{L}^{\mathbf{a}_s} W \geq -c\left(s, \mathbf{X}_s, \mathbf{a}_s\right)$。代入上式并结合终端条件 $W\left(T, \mathbf{X}_T\right) = g\left(\mathbf{X}_T\right)$，移项得

$$
W\left(t, \mathbf{x}\right) \leq \EE_{t, \mathbf{x}}\left[\int_t^T c\left(s, \mathbf{X}_s, \mathbf{a}_s\right)\dif s + g\left(\mathbf{X}_T\right)\right] = J\left(t, \mathbf{x}; \mathbf{a}\right).
$$ {numbered=false}

  因 $\mathbf{a}$ 任意，故 $W\left(t, \mathbf{x}\right) \leq V\left(t, \mathbf{x}\right)$。当选用逐点达到下确界的反馈策略 $\mathbf{a}^*$ 时，上述每一步不等号均变为严格等号，从而 $W\left(t, \mathbf{x}\right) = J\left(t, \mathbf{x}; \mathbf{a}^*\right) \geq V\left(t, \mathbf{x}\right)$，故 $W = V$ 且 $\mathbf{a}^*$ 最优。反之，从 Bellman 原理出发，在短区间 $\left[t, t + h\right]$ 内取常控制 $\mathbf{a}$ 并对 $V\left(t + h, \mathbf{X}_{t + h}\right) - V\left(t, \mathbf{x}\right)$ 施用 Itô 公式后除以 $h$ 令 $h \downarrow 0$，即直观导出 @ref(eq-sp-hjb)。
:::

当控制集退化为单点（无控制决策）时，HJB 方程立即退化为线性 Feynman–Kac 偏微分方程（@ref(thm-sp-feynman-kac)）。在一般退化扩散或有界控制约束下，价值函数 $V$ 未必二阶可微，此时需在 Crandall–Lions 黏性解（Viscosity Solution）框架下理解方程 @ref(eq-sp-hjb)。

### 线性二次高斯控制（LQG）、最优停时与随机最大值原理

在线性状态方程 $\mathrm{d}\mathbf{X}_t = \left(\mathbf{A} \mathbf{X}_t + \mathbf{B} \mathbf{a}_t\right)\dif t + \mathbf{G} \dif \mathbf{W}_t$ 与二次型成本泛函

$$
J\left(\mathbf{a}\right) = \mathbb{E}\left[\int_0^T \left(\mathbf{X}_t^{\mathsf{T}} \mathbf{Q} \mathbf{X}_t + \mathbf{a}_t^{\mathsf{T}} \mathbf{R} \mathbf{a}_t\right)\dif t + \mathbf{X}_T^{\mathsf{T}} \mathbf{F} \mathbf{X}_T\right]
$$ {numbered=false}

（其中 $\mathbf{Q}, \mathbf{F} \succeq 0$，$\mathbf{R} \succ 0$）构成的标准线性二次高斯（LQG）问题中，尝试二次型拟解 $V\left(t, \mathbf{x}\right) = \mathbf{x}^{\mathsf{T}} \mathbf{P}\left(t\right) \mathbf{x} + \gamma\left(t\right)$ 代入 HJB 方程 @ref(eq-sp-hjb)，对 $\mathbf{a}$ 配方求极小，立即显式解出线性状态反馈最优控制 $\mathbf{a}_t^* = -\mathbf{K}\left(t\right)\mathbf{X}_t$，反馈增益矩阵为 $\mathbf{K}\left(t\right) = \mathbf{R}^{-1} \mathbf{B}^{\mathsf{T}} \mathbf{P}\left(t\right)$，而对称正半定矩阵函数 $\mathbf{P}\left(t\right)$ 满足逆向矩阵 Riccati 常微分方程：

$$
-\dot{\mathbf{P}}\left(t\right) = \mathbf{A}^{\mathsf{T}} \mathbf{P}\left(t\right) + \mathbf{P}\left(t\right) \mathbf{A} - \mathbf{P}\left(t\right) \mathbf{B} \mathbf{R}^{-1} \mathbf{B}^{\mathsf{T}} \mathbf{P}\left(t\right) + \mathbf{Q}, \qquad \mathbf{P}\left(T\right) = \mathbf{F}.
$$ {#eq-sp-riccati}

值得注意的是，噪声强度 $\mathbf{G}$ 仅改变附加常数项 $\displaystyle \gamma\left(t\right) = \int_t^T \tr\left(\mathbf{G} \mathbf{G}^{\mathsf{T}} \mathbf{P}\left(s\right)\right)\dif s$，而不改变最优反馈增益 $\mathbf{K}\left(t\right)$（确定性等价原理）；当状态无法直接观测而只能通过线性高斯含噪渠道观测时，最优策略恰好由 Kalman 滤波状态估计与全状态 LQR 反馈增益直接串联构成，即著名的分离原理（Separation Principle）。

与连续调控并行的两类重要随机决策理论包括：其一是最优停时（Optimal Stopping）问题，决策变量是关于滤过的停时 $\tau \in \mathcal{T}_{t, T}$，目标为最大化 $V\left(t, x\right) = \sup_{\tau} \EE_{t, x}\left[\mathrm{e}^{-r\left(\tau - t\right)} g\left(X_\tau\right)\right]$（典型应用如美式期权提前行权与设备最佳更换时机）。其理论核心是 Snell 包络（最小超调上鞅），在马尔可夫扩散框架下状态空间被自由边界划分为继续等待区域与立即停止区域，价值函数满足变分不等式（障碍问题）：

$$
\max\left\{g\left(x\right) - V\left(t, x\right),\; V_t + \mathcal{L} V - r V\right\} = 0.
$$ {numbered=false}

其二是随机最大值原理（Stochastic Maximum Principle），将 Pontryagin 极大值原理推广至随机环境：定义哈密顿量 $H\left(t, x, a, p, q\right) = c\left(t, x, a\right) + p b\left(t, x, a\right) + q \sigma\left(t, x, a\right)$，其中伴随变量 $\left(p_t, q_t\right)$ 满足由终端条件 $p_T = g'\left(X_T\right)$ 逆向驱动的后向随机微分方程（BSDE）$\mathrm{d}p_t = -H_x \dif t + q_t \dif W_t$。相较于遭遇维数灾难的 HJB 偏微分方程，随机最大值原理与 BSDE 在高维与非马尔可夫控制问题中具有独特优势。

## 随机滤波、Langevin 动力学与扩散生成模型 {#sec-sp-advanced}

### 随机滤波与马尔可夫决策过程

在工程导航、信号处理与隐状态金融模型中，系统真实状态 $\mathrm{d}X_t = b\left(X_t\right)\dif t + \sigma\left(X_t\right)\dif W_t$ 往往不可直接观测，观测者仅能获取受独立噪声 $V_t$ 污染的观测过程 $\mathrm{d}Y_t = h\left(X_t\right)\dif t + \mathrm{d}V_t$。由@ref(prop-sp-cond-exp-l2) 的正交投影定理，最小均方误差意义下的最优实时状态估计即条件期望 $\hat{X}_t = \mathbb{E}\left[X_t \mid \mathcal{F}_t^Y\right]$。@ref(tab-sp-filtering) 概述了随机滤波的主要方法体系。

::: table {#tab-sp-filtering caption="随机滤波的核心算法与理论方程汇总"}
| **方法 / 方程** | **英文名称** | **适用范围与核心特点** |
| --- | --- | --- |
| 卡尔曼滤波 | Kalman Filter | 离散时间线性高斯系统，闭式递推均值与协方差 |
| 卡尔曼–布西滤波 | Kalman–Bucy Filter | 连续时间线性高斯系统，增益由前向 Riccati 方程给出 |
| 扩展 / 无迹卡尔曼滤波 | EKF / UKF | 通过雅可比线性化或 Sigma 点近似处理非线性系统 |
| 粒子滤波 | Particle Filter | 序贯蒙特卡洛（SMC）加权重采样，适配非线性非高斯系统 |
| Kushner–Stratonovich 方程 | Kushner–Stratonovich | 刻画非线性滤波归一化条件密度的非线性 SPDE |
| Zakai 方程 | Zakai Equation | 借助 Girsanov 变换将条件分布演化线性化为未归一化线性 SPDE |
:::

在离散时间随机控制与人工智能领域，受控马尔可夫链自然发展为五元组 $\left(\mathcal{S}, \mathcal{A}, P, R, \gamma\right)$ 定义的马尔可夫决策过程（MDP），其折扣最优价值函数满足 Bellman 最优方程：

$$
V^*\left(s\right) = \max_{a \in \mathcal{A}} \left[R\left(s, a\right) + \gamma \sum_{s' \in \mathcal{S}} P\left(s' \mid s, a\right) V^*\left(s'\right)\right].
$$ {numbered=false}

当环境转移核 $P$ 与奖励 $R$ 未知时，强化学习（Reinforcement Learning）通过与随机环境交互采样（Q 学习、策略梯度与 Actor–Critic 算法）在线逼近最优价值与最优策略。

### 过阻尼 Langevin 动力学与扩散生成模型

随机微分方程与 Fokker–Planck 方程在现代贝叶斯统计采样与深度生成式人工智能中焕发出强大的生命力。给定光滑势能函数 $U \colon \RR^d \to \RR$ 与逆温度参数 $\beta > 0$，过阻尼 Langevin 动力学（Overdamped Langevin Dynamics）定义为梯度流叠加各向同性布朗噪声：

$$
\mathrm{d}\mathbf{X}_t = -\nabla U\left(\mathbf{X}_t\right)\dif t + \sqrt{\frac{2}{\beta}} \dif \mathbf{W}_t.
$$ {#eq-sp-langevin}

::: proposition {#prop-sp-langevin-inv title="Langevin 动力学的玻尔兹曼不变分布"}
若配分函数 $\displaystyle Z = \int_{\RR^d} \mathrm{e}^{-\beta U\left(\mathbf{x}\right)}\dif \mathbf{x} < +\infty$，则玻尔兹曼–吉布斯密度 $p_\infty\left(\mathbf{x}\right) = Z^{-1} \mathrm{e}^{-\beta U\left(\mathbf{x}\right)}$ 是过阻尼 Langevin 方程 @ref(eq-sp-langevin)的平稳不变密度。
:::

::: proof
方程 @ref(eq-sp-langevin)的漂移为 $\mathbf{b}\left(\mathbf{x}\right) = -\nabla U\left(\mathbf{x}\right)$，扩散协方差矩阵为 $\mathbf{A} = \frac{2}{\beta} \mathbf{I}_d$。高维 Fokker–Planck 方程（@ref(thm-sp-fokker-planck) 的高维推广）的伴随算子作用为

$$
\begin{aligned}
\mathcal{L}^* p &= -\nabla \cdot \left(\mathbf{b} p\right) + \frac{1}{2}\sum_{i = 1}^d \frac{\partial^2}{\partial x_i^2}\left(\frac{2}{\beta} p\right) \\
  &= \nabla \cdot \left(p \nabla U + \frac{1}{\beta}\nabla p\right).
\end{aligned}
$$ {numbered=false}

  将 $p_\infty\left(\mathbf{x}\right) = Z^{-1} \mathrm{e}^{-\beta U\left(\mathbf{x}\right)}$ 代入，注意到 $\nabla p_\infty = -\beta p_\infty \nabla U$，括号内的概率流向量恒为零：

$$
p_\infty \nabla U + \frac{1}{\beta}\nabla p_\infty = p_\infty \nabla U - p_\infty \nabla U = \mathbf{0}.
$$ {numbered=false}

  故 $\mathcal{L}^* p_\infty \equiv 0$，即 $p_\infty$ 为平稳不变密度。
:::

这一结论直接催生了基于梯度的蒙特卡洛采样算法：要从仅知未归一化对数密度的目标分布 $\pi\left(\mathbf{x}\right) \propto \mathrm{e}^{-U\left(\mathbf{x}\right)}$ 中抽样，只需令 $\beta = 1$ 并沿 $\mathrm{d}\mathbf{X}_t = \nabla \ln \pi\left(\mathbf{X}_t\right)\dif t + \sqrt{2}\dif \mathbf{W}_t$ 作时间离散演化（即朗之万蒙特卡洛与随机梯度朗之万动力学 SGLD），无需计算难解的归一化常数 $Z$！

进一步地，现代基于分数的扩散生成模型（Score-based Diffusion Models）将复杂高维数据分布 $p_0$（如自然图像、蛋白质结构或音频）通过前向加噪 SDE

$$
\mathrm{d}\mathbf{X}_t = \mathbf{f}\left(\mathbf{X}_t, t\right)\dif t + g\left(t\right)\dif \mathbf{W}_t, \qquad 0 \leq t \leq T,
$$ {#eq-sp-forward-sde}

逐步破坏并转化为易于采样的先验高斯分布 $p_T \approx \mathcal{N}\left(\mathbf{0}, \mathbf{I}\right)$（例如取 OU 型漂移 $\mathbf{f}\left(\mathbf{x}, t\right) = -\frac{1}{2}\beta\left(t\right)\mathbf{x}$ 与 $g\left(t\right) = \sqrt{\beta\left(t\right)}$）。Anderson 的经典时间反转定理表明，在时间从 $T$ 逆向流向 $0$ 的过程中，边际密度同为 $p_t\left(\mathbf{x}\right)$ 的逆向过程满足反向时间 SDE：

$$
\mathrm{d}\mathbf{X}_t = \left[\mathbf{f}\left(\mathbf{X}_t, t\right) - g\left(t\right)^2 \nabla_{\mathbf{x}} \ln p_t\left(\mathbf{X}_t\right)\right]\dif t + g\left(t\right)\dif \overline{\mathbf{W}}_t,
$$ {#eq-sp-reverse-sde}

其中 $\overline{\mathbf{W}}_t$ 为反向标准布朗运动，而 $\mathbf{s}_\theta\left(\mathbf{x}, t\right) \approx \nabla_{\mathbf{x}} \ln p_t\left(\mathbf{x}\right)$ 称为分数函数（Score Function）。通过去噪分数匹配（Denoising Score Matching）训练深度神经网络逼近未知分数函数后，从纯高斯噪声出发沿 @ref(eq-sp-reverse-sde)（或与其具有相同边缘密度演化的确定性概率流 ODE）逆向积分，即可生成高质量新样本。

### 点过程补偿子与含跳跃 Ito 公式

在含跳跃的半鞅理论中，处理离散事件与一般 Lévy 驱动 SDE 依赖补偿子与泊松随机测度[@cont-tankov]。对具有可预测条件强度 $\lambda_t$（直观上 $\mathbb{P}\left(\mathrm{d}N_t = 1 \mid \mathcal{F}_{t-}\right) = \lambda_t \dif t$）的计数过程 $N_t$，定义可预测增过程（补偿子）$\displaystyle A_t = \int_0^t \lambda_s \dif s$，则补偿计数过程 $\displaystyle M_t = N_t - \int_0^t \lambda_s \dif s$ 在适当可积条件下为局部鞅。进一步引入记录时刻 $t$、跳幅 $z$ 的泊松随机测度 $N\left(\mathrm{d}t, \mathrm{d}z\right)$ 及补偿测度 $\tilde{N}\left(\mathrm{d}t, \mathrm{d}z\right) = N\left(\mathrm{d}t, \mathrm{d}z\right) - \mathrm{d}t\,\nu\left(\mathrm{d}z\right)$，一般含连续扩散与无限活跃跳跃的半鞅可表示为

$$
\mathrm{d}X_t = b\left(X_{t-}\right)\dif t + \sigma\left(X_{t-}\right)\dif W_t + \int_{\left\lvert z \right\rvert \leq 1} \gamma\left(X_{t-}, z\right)\tilde{N}\left(\mathrm{d}t, \mathrm{d}z\right) + \int_{\left\lvert z \right\rvert > 1} \gamma\left(X_{t-}, z\right) N\left(\mathrm{d}t, \mathrm{d}z\right).
$$ {numbered=false}

对一般一维 càdlàg 半鞅 $X_t$（记跳幅 $\Delta X_s = X_s - X_{s-}$，二次变差的连续部分为 $\left[X\right]^{\mathrm{c}}$）与 $f \in C^2\left(\RR\right)$，含跳跃的 Itô 公式写为：

$$
f\left(X_t\right) = f\left(X_0\right) + \int_0^t f'\left(X_{s-}\right)\dif X_s + \frac{1}{2}\int_0^t f''\left(X_{s-}\right)\dif \left[X\right]_s^{\mathrm{c}} + \sum_{0 < s \leq t} \left[f\left(X_s\right) - f\left(X_{s-}\right) - f'\left(X_{s-}\right)\Delta X_s\right].
$$ {#eq-sp-ito-jumps}

当过程连续（$\Delta X_s \equiv 0$）时，最后一项跳跃修正求和自动消失，@ref(eq-sp-ito-jumps)精确退化回第四章的一维 Itô 公式（@ref(thm-sp-ito)）。

### 高级随机分析研究方向概览

@ref(tab-sp-advanced-topics) 简明列出本部分延伸出去的若干现代随机分析专题，供进一步研读[@karatzas-shreve; @cont-tankov; @durrett-probability] 时索引。

::: table {#tab-sp-advanced-topics caption="高级随机分析核心专题概览"}
| **专题名称** | **英文名称** | **核心研究对象** |
| --- | --- | --- |
| 局部时与田中公式 | Local Time & Tanaka Formula | 将 Itô 公式推广至 $\left\lvert W_t \right\rvert$ 等凸非光滑函数，刻画某点停留密度 |
| 随机时间变换 | Dambis–Dubins–Schwarz | 将任意连续局部鞅表示为按二次变差 $\left[M\right]_t$ 变速的布朗运动 |
| Malliavin 微积分 | Malliavin Calculus | Wiener 路径空间上的无限维随机变分，用于证明密度光滑性与期权 Greeks |
| 粗糙路径理论 | Rough Path Theory | 突破半鞅限制，严格建立由 $H < 1/2$ 分数布朗运动驱动的粗糙微分方程 |
| 平均场博弈 | Mean Field Games | 将 HJB 控制方程与 Fokker–Planck 分布方程耦合刻画大规模智能体均衡 |
| 大偏差理论 | Large Deviations Theory | 量化稀有极端路径事件概率的指数衰减速率函数（Freidlin–Wentzell 理论） |
:::

## 核心公式速查与理论脉络 {#sec-sp-summary}

回顾本篇的全部七章内容，随机过程与随机微积分并非零散模型的堆砌，而是围绕“演化建模—信息与鞅结构—不可微路径微积分—SDE 与 PDE 对偶—测度变换与动态决策”五大支柱严密构筑的统一体系。@ref(tab-sp-core-formulas) 汇总了全部分最核心的数学公式，而@ref(tab-sp-theory-map)则从八个基本理论问题的视角梳理了整套学科的内在逻辑脉络。

::: table {#tab-sp-core-formulas caption="随机过程与随机微积分核心公式速查"}
| **核心主题** | **关键公式** |
| --- | --- |
| 马尔可夫链与平稳分布 | $\boldsymbol{\pi}_n = \boldsymbol{\pi}_0 \mathbf{P}^n$，$\boldsymbol{\pi} = \boldsymbol{\pi} \mathbf{P}$；连续时间 $\mathbf{P}\left(t\right) = \mathrm{e}^{t \mathbf{Q}}$ |
| 齐次泊松过程 | $N_t - N_s \sim \operatorname{Poisson}\left(\lambda\left(t - s\right)\right)$，间隔 $\tau_i \sim \operatorname{Exp}\left(\lambda\right)$ |
| 标准布朗运动 | $W_t - W_s \sim \mathcal{N}\left(0, t - s\right)$，$\operatorname{Cov}\left(W_s, W_t\right) = \min\left(s, t\right)$，$\left[W\right]_t = t$ |
| 几何布朗运动（GBM） | $\mathrm{d}S_t = \mu S_t \dif t + \sigma S_t \dif W_t \implies S_t = S_0 \exp\left(\left(\mu - \tfrac{1}{2}\sigma^2\right) t + \sigma W_t\right)$ |
| Ornstein–Uhlenbeck 过程 | $\mathrm{d}X_t = \kappa\left(\theta - X_t\right)\dif t + \sigma \dif W_t$，稳态 $\mathcal{N}\left(\theta, \sigma^2 / \left(2\kappa\right)\right)$ |
| 鞅与 Itô 等距 | $\mathbb{E}\left[M_t \mid \mathcal{F}_s\right] = M_s$；$\displaystyle \mathbb{E}\left[\left(\int_0^T H_t \dif W_t\right)^2\right] = \mathbb{E}\left[\int_0^T H_t^2 \dif t\right]$ |
| 一维 Itô 公式 | $\mathrm{d}f\left(t, X_t\right) = \left(f_t + \mu f_x + \tfrac{1}{2}\sigma^2 f_{xx}\right)\dif t + \sigma f_x \dif W_t$ |
| Euler–Maruyama 与 Milstein | $X_{n + 1} = X_n + b\Delta t + \sigma\Delta W_n + \tfrac{1}{2}\sigma\sigma'\left(\left(\Delta W_n\right)^2 - \Delta t\right)$ |
| 生成元与 Fokker–Planck | $\mathcal{L} f = b f' + \tfrac{1}{2}\sigma^2 f''$；$\partial_t p = \mathcal{L}^* p = -\partial_x\left(b p\right) + \tfrac{1}{2}\partial_{xx}\left(\sigma^2 p\right)$ |
| Girsanov 测度变换 | $\displaystyle \left.\frac{\mathrm{d} \QQ}{\mathrm{d} \PP}\right\vert _{\mathcal{F}_T} = \exp\left(-\int_0^T \theta_s \dif W_s^{\PP} - \tfrac{1}{2}\int_0^T \theta_s^2 \dif s\right)$，$\displaystyle W_t^{\QQ} = W_t^{\PP} + \int_0^t \theta_s \dif s$ |
| Black–Scholes PDE | $V_t + r S V_S + \tfrac{1}{2}\sigma^2 S^2 V_{SS} - r V = 0$，$V_t = \mathrm{e}^{-r\left(T - t\right)}\EE^{\QQ}\left[H \mid \mathcal{F}_t\right]$ |
| HJB 与反向扩散 SDE | $V_t + \inf_a\left(c + \mathcal{L}^a V\right) = 0$；$\mathrm{d}\mathbf{X}_t = \left[\mathbf{f} - g^2\nabla\ln p_t\right]\dif t + g\dif \overline{\mathbf{W}}_t$ |
:::

::: table {#tab-sp-theory-map caption="随机过程与随机微积分的八大核心理论问题与对应工具"}
| **核心科学问题** | **对应理论支柱** |
| --- | --- |
| 如何严格刻画随时间演化的随机现象与依赖结构？ | 随机过程、有限维分布、平稳性与遍历性 |
| 如何建模离散与连续状态间的无记忆概率转移？ | 马尔可夫链、生成矩阵与泊松/更新过程 |
| 如何构造连续时间的高斯随机噪声驱动源？ | 标准布朗运动、Lévy 与 Hawkes 过程 |
| 如何形式化时间信息流与公平随机博弈？ | 滤过、条件期望、鞅与停时理论 |
| 如何对处处不可微且无限全变差的路径建立微积分？ | 二次变差、Itô 积分与 Itô 公式 |
| 如何描述微观随机动力系统与宏观分布演化的对偶？ | SDE、Fokker–Planck 与 Feynman–Kac 公式 |
| 如何重分配路径权重以消除漂移或完成无套利定价？ | Radon–Nikodym、Girsanov 定理与风险中性定价 |
| 如何在随机场与不确定环境中进行滤波、采样与决策？ | SPDE、HJB 最优控制、Kalman 滤波与扩散模型 |
:::
