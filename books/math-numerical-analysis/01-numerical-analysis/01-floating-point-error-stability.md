---
id: ch-na-fp-stability
title: "浮点算术、误差分析与数值稳定性"
---

# 浮点算术、误差分析与数值稳定性

数值计算与数值分析（Numerical Computing & Numerical Analysis）是连接纯数学、应用数学、计算机科学与工程科学的桥梁，也是科学计算、计算物理、计算流体力学、量化金融以及人工智能与机器学习的底层数学支柱[@burden-faires; @trefethen-bau]。在古典分析中，人们致力于求取问题的初等解析解；然而在科学与工程实践中，绝大多数高维线性系统 $\mathbf{A}\mathbf{x} = \mathbf{b}$、超越方程 $x = \cos x$、复杂定积分、非线性偏微分方程（如 Navier–Stokes 方程）、金融随机微分方程以及超大规模神经网络优化问题均不存在闭式解析解，或即使存在也难以直接求值。数值分析的核心使命，便是在有限精度、有限时间与有限存储资源的约束下，设计并分析能够给出可靠近似解的离散算法，系统回答结果的精确性（Accuracy）、算法的稳定性（Stability）、逼近的收敛性（Convergence）以及计算效率（Efficiency）四大根本问题。

## 数值分析学科体系与浮点算术基础 {#sec-na-fp-basics}

### 数值分析的知识版图与基本问题

现代数值分析已从早期的手算近似表发展为覆盖基础离散数学工具与大规模高性能计算的完整学科体系，其主要研究领域及其核心议题归纳于@ref(tab-na-taxonomy)。贯穿各分支的统一方法论是将连续数学模型转化为可在计算机上执行的有限步代数或迭代过程，并定量刻画离散化与有限精度算术带来的全部误差。

::: table {#tab-na-taxonomy caption="数值分析与现代科学计算的核心知识体系"}
| **知识领域** | **英文名称** | **主要研究内容** |
| --- | --- | --- |
| 误差分析与浮点运算 | Error Analysis & Floating-point Arithmetic | 实数有限表示、舍入误差、截断误差与传播机理 |
| 条件数与数值稳定性 | Conditioning & Numerical Stability | 问题敏感性、后向误差与算法对误差的放大特性 |
| 非线性方程求根 | Nonlinear Equations | 二分法、不动点迭代、牛顿法、割线法与混合算法 |
| 数值线性代数 | Numerical Linear Algebra | 矩阵分解、直接与迭代求解、特征值与矩阵函数 |
| 插值与函数逼近 | Interpolation & Approximation Theory | 多项式与样条插值、最小二乘、正交多项式与最佳逼近 |
| 数值微分与数值积分 | Numerical Differentiation & Quadrature | 有限差分、外推、自动微分、牛顿–柯特斯与高斯求积 |
| 微分方程数值解 | Numerical ODEs & PDEs | Runge–Kutta、多步法、刚性/辛积分、FDM、FEM、FVM、谱方法 |
| 快速变换与数值优化 | Fast Transforms & Numerical Optimization | DFT/FFT、梯度法、拟牛顿法、信赖域与约束/随机优化 |
| 随机计算与反问题 | Stochastic Computing & Inverse Problems | 蒙特卡洛、SDE 离散、正则化、数据同化与伴随方法 |
| 高性能科学计算 | High-performance Scientific Computing | 稀疏存储、无矩阵算法、混合精度、并行计算、AMR、降阶与 UQ |
:::

### 浮点数的 IEEE 754 标准表示

计算机仅能使用有限个二进制位存储数值，无法精确表示连续实数轴上的全部元素，因而采用浮点数（Floating-point Number）进行科学记数法形式的近似表示。

::: definition {#def-na-fp-system title="浮点数系统"}
设基数 $\beta \in \NN$（$\beta \geq 2$，现代计算机普遍取 $\beta = 2$），有效数位宽 $t \in \NN$，指数范围满足 $e_{\min} \leq e \leq e_{\max}$。规范化浮点数的标准形式定义为

$$
x = \left(-1\right)^s \cdot m \cdot \beta^e,
$$ {#eq-na-fp-form}

  其中 $s \in \left\{0, 1\right\}$ 为符号位（Sign），$e \in \ZZ$ 为指数（Exponent），$m = d_0.d_1 d_2 \cdots d_{t-1}$ 为有效数（Significand，亦称尾数），各位数字 $d_k \in \left\{0, 1, \dots, \beta - 1\right\}$ 且规范化数满足 $d_0 \neq 0$。
:::

在 IEEE 754 二进制浮点标准中，由于规范化二进制有效数的首位恒为 $1$，存储时将该首位作为隐藏位（Implicit Leading Bit）省略，仅显式存放小数点后的尾数位（Fraction），并将指数加上偏移量（Bias）以无符号整数形式存储。常见的 IEEE 754 及深度学习扩展浮点格式参数汇总于@ref(tab-na-ieee754)，单精度（Float32）与双精度（Float64）的位段结构示于@ref(fig-na-ieee754-layout)。

::: table {#tab-na-ieee754 caption="常见二进制浮点格式的参数与有效精度比较"}
| **格式类型** | **总位数** | **符号位** | **指数位（偏移）** | **显式尾数位（含隐藏位）** | **近似十进制有效数字** |
| --- | --- | --- | --- | --- | --- |
| Float16 | $16$ | $1$ | $5$（$15$） | $10$（$11$） | $3 \sim 4$ 位 |
| BFloat16 | $16$ | $1$ | $8$（$127$） | $7$（$8$） | $2 \sim 3$ 位 |
| Float32（单精度） | $32$ | $1$ | $8$（$127$） | $23$（$24$） | 约 $7$ 位 |
| Float64（双精度） | $64$ | $1$ | $11$（$1023$） | $52$（$53$） | $15 \sim 16$ 位 |
| Binary128（四倍精度） | $128$ | $1$ | $15$（$16383$） | $112$（$113$） | 约 $34$ 位 |
:::

![IEEE 754 单精度（Float32）与双精度（Float64）浮点数的二进制位段结构](../assets/figures/fig-na-ieee754-layout.svg) {#fig-na-ieee754-layout caption="IEEE 754 单精度（Float32）与双精度（Float64）浮点数的二进制位段结构"}

十进制有理数 $0.1 = 1 / 10$ 的分母含有素因子 $5$，故其在二进制下为无限循环小数 $\left(0.0001100110011\cdots\right)_2$。在有限位浮点存储中必须截断或舍入，这正是计算机中执行 $0.1 + 0.2$ 得到 $0.30000000000000004$ 而非精确 $0.3$ 的根本原因。同样地，由于每次基本运算后均需执行舍入，浮点加法与乘法一般不严格满足实数域上的结合律与分配律。

### 机器精度、标准浮点误差模型与误差分类

::: definition {#def-na-mach-eps title="机器精度与单位舍入误差"}
在 IEEE 754 二进制规范化浮点系统中，机器精度（Machine Epsilon）$\varepsilon_{\mathrm{mach}}$ 定义为数字 $1$ 与其严格大于 $1$ 的最小相邻浮点数之间的间距，即

$$
\varepsilon_{\mathrm{mach}} = 2^{1-t},
$$ {numbered=false}

  其中 $t$ 为包含隐藏位在内的二进制有效位数。在默认“舍入到最近偶数”（Round-to-Nearest-Even）规则下，单位舍入误差（Unit Roundoff）定义为

$$
u \coloneqq \frac{\varepsilon_{\mathrm{mach}}}{2} = 2^{-t}.
$$ {#eq-na-unit-roundoff}
:::

具体而言，对于单精度 Float32（$t = 24$），有 $\varepsilon_{\mathrm{mach}} = 2^{-23} \approx 1.192093 \times 10^{-7}$，$u = 2^{-24} \approx 5.96 \times 10^{-8}$；对于双精度 Float64（$t = 53$），有 $\varepsilon_{\mathrm{mach}} = 2^{-52} \approx 2.220446 \times 10^{-16}$，$u = 2^{-53} \approx 1.11 \times 10^{-16}$。应当区分机器精度与最小正浮点数：前者刻画 $1$ 附近的相对间距，后者则由指数下界 $e_{\min}$ 及次正规数（Subnormal Number）决定（Float64 最小正规范化数约为 $2.225 \times 10^{-308}$）。

在精确运算结果落入规范化浮点数范围、既不上溢也不下溢的条件下，IEEE 754 标准保证四则基本运算 $\circ \in \left\{+, -, \times, /\right\}$ 与开方运算满足标准浮点误差模型（Fundamental Axiom of Floating-point Arithmetic）[@trefethen-bau]：

$$
\operatorname{fl}\left(x \circ y\right) = \left(x \circ y\right)\left(1 + \delta\right), \qquad \left\lvert \delta \right\rvert \leq u,
$$ {#eq-na-fp-model}

其中 $\operatorname{fl}\left(\cdot\right)$ 表示浮点计算结果，$\delta$ 依赖于运算数与运算符但受单位舍入误差 $u$ 一致控制。

为了定量评估近似值 $\hat{x}$ 与真实值 $x$ 的偏离，定义绝对误差（Absolute Error）$E_{\mathrm{abs}} \coloneqq \left\lvert x - \hat{x} \right\rvert$，以及当 $x \neq 0$ 时的相对误差（Relative Error）$E_{\mathrm{rel}} \coloneqq \left\lvert x - \hat{x} \right\rvert / \left\lvert x \right\rvert$。例如，当 $x = 1000$、$\hat{x} = 999.9$ 时，绝对误差为 $0.1$，相对误差仅为 $10^{-4}$（即 $0.01\%$）。在工程软件（如 ODE 求解器与迭代求根器）中，由于真实解可能接近零或量级很大，通常采用混合误差容限准则：

$$
\left\lvert x - \hat{x} \right\rvert \leq \mathrm{atol} + \mathrm{rtol} \cdot \left\lvert x \right\rvert,
$$ {#eq-na-mixed-tol}

其中 $\mathrm{atol}$ 与 $\mathrm{rtol}$ 分别为绝对误差容限与相对误差容限。

从产生机理来看，科学计算中的误差主要分为五类，如@ref(tab-na-error-types)所示。例如将指数级数 $\displaystyle \mathrm{e}^x = \sum_{k=0}^{\infty} x^k / k!$ 截断为 $1 + x + x^2 / 2$ 所产生的偏差即为截断误差；在数值分析的诸多算法（如有限差分微分）中，总误差往往由截断误差与舍入误差相互竞争决定。

::: table {#tab-na-error-types caption="科学计算中五类主要误差来源与典型实例"}
| **误差类型** | **产生原因** | **典型实例** |
| --- | --- | --- |
| 舍入误差（Round-off Error） | 有限位浮点表示与运算舍入 | $0.1$ 无法精确表示为二进制浮点数 |
| 截断误差（Truncation Error） | 以有限过程替代无限数学过程 | 截断 Taylor 级数或无限连分式 |
| 离散误差（Discretization Error） | 将连续微分/积分算子映射到离散网格 | 有限差分或有限元逼近 PDE |
| 迭代误差（Iteration Error） | 迭代算法在有限步提前终止 | 牛顿法或共轭梯度法按容限停机 |
| 建模误差（Modeling Error） | 数学模型对物理现实的简化假设 | 抛体运动中忽略空气阻力或线性化假设 |
:::

## 灾难性消去、上下溢与稳健数值技巧 {#sec-na-cancellation-overflow}

### 浮点误差的累积传播与灾难性消去

当连续执行 $n$ 次浮点乘法或内积运算时，每一步引入的相对扰动 $1 + \delta_k$ 会逐级累积。利用标准模型 @ref(eq-na-fp-model)可以给出经典的高斯–威尔金森式累积误差上界[@golub-vanloan]。

::: lemma {#lem-na-gamma-n title="浮点乘积误差累积引理"}
设 $\left\lvert \delta_k \right\rvert \leq u$（$k = 1, \dots, n$），且满足 $n u < 1$。记 $\displaystyle \prod_{k=1}^{n}\left(1 + \delta_k\right)^{\rho_k} = 1 + \theta_n$（其中 $\rho_k \in \left\{-1, 1\right\}$），则必有

$$
\left\lvert \theta_n \right\rvert \leq \gamma_n \coloneqq \frac{n u}{1 - n u}.
$$ {#eq-na-gamma-n}
:::

::: proof
对 $n$ 施数学归纳法。当 $n = 1$ 且 $\rho_1 = 1$ 时，$\left\lvert \theta_1 \right\rvert = \left\lvert \delta_1 \right\rvert \leq u \leq \frac{u}{1 - u}$；当 $\rho_1 = -1$ 时，$\left\lvert \frac{1}{1+\delta_1} - 1 \right\rvert = \frac{\left\lvert \delta_1 \right\rvert}{\left\lvert 1+\delta_1 \right\rvert} \leq \frac{u}{1 - u}$。设对 $n - 1$ 成立，即 $\left\lvert \theta_{n-1} \right\rvert \leq \frac{\left(n-1\right)u}{1 - \left(n-1\right)u}$。若 $\rho_n = 1$，则

$$
\begin{aligned}
\left\lvert \theta_n \right\rvert &= \left\lvert \theta_{n-1} + \delta_n + \theta_{n-1}\delta_n \right\rvert \\
  &\leq \frac{\left(n-1\right)u}{1 - \left(n-1\right)u}\left(1 + u\right) + u \\
  &= \frac{n u}{1 - \left(n-1\right)u} \\
  &\leq \frac{n u}{1 - n u}.
\end{aligned}
$$ {numbered=false}

  若 $\rho_n = -1$，则

$$
\begin{aligned}
\left\lvert \theta_n \right\rvert &= \left\lvert \frac{1 + \theta_{n-1}}{1 + \delta_n} - 1 \right\rvert \\
  &\leq \frac{\left\lvert \theta_{n-1} \right\rvert + u}{1 - u} \\
  &\leq \frac{1}{1 - u}\left(\frac{\left(n-1\right)u}{1 - \left(n-1\right)u} + u\right) \\
  &= \frac{n u - \left(n-1\right)u^2}{\left(1 - u\right)\left(1 - \left(n-1\right)u\right)} \\
  &\leq \frac{n u}{1 - n u},
\end{aligned}
$$ {numbered=false}

  其中最后一步利用了 $\left(1 - u\right)\left(1 - \left(n-1\right)u\right) = 1 - n u + \left(n-1\right)u^2 \geq 1 - n u$。归纳完成。
:::

在实际计算中，各步舍入误差的正负号往往近似随机抵消，因而真实误差通常按 $O\left(\sqrt{n}\,u\right)$ 增长，远小于最坏情况界 $\gamma_n$。然而，在减法运算中却潜伏着远比累积舍入更为危险的现象——灾难性消去（Catastrophic Cancellation）：当两个非常接近的近似数相减时，高位相同的有效数字彼此抵消，低位原本微小的舍入误差瞬间上升为主导分量，导致相对误差剧增乃至全部有效数字丧失。

::: example {#exa-na-cancellation title="根式差分与一元二次方程的数值稳定变形"}
考虑计算函数 $f\left(x\right) = \sqrt{x + 1} - \sqrt{x}$ 在大自变量 $x > 0$ 处的函数值。当 $x = 10^{16}$ 时，在 Float64 下 $x + 1$ 舍入为 $x$，直接相减竟返回 $0$（相对误差高达 $100\%$）。通过分子有理化改写为数学上完全等价的形式

$$
f\left(x\right) = \frac{1}{\sqrt{x + 1} + \sqrt{x}},
$$ {numbered=false}

  相减转化为同号相加，完全消除了有效数字损失。

  类似地，对于实系数一元二次方程 $a x^2 + b x + c = 0$（$a \neq 0$，$\Delta \coloneqq b^2 - 4ac \geq 0$），当 $b^2 \gg 4\left\lvert ac \right\rvert$ 时，标准求根公式 $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$ 在计算与 $-b$ 异号的那个较小根时会遭遇严重消去。稳健的数值算法是先计算避免异号相消的主根，再利用韦达定理求另一根：令

$$
q \coloneqq -\frac{1}{2}\left(b + \operatorname{copysign}\left(\sqrt{b^2 - 4ac},\, b\right)\right),
$$ {#eq-na-stable-quad}

  其中 $\operatorname{copysign}\left(y, b\right)$ 取 $y$ 的幅值与 $b$ 的符号；当 $q \neq 0$ 时取 $x_1 = q / a$ 与 $x_2 = c / q$（$q = 0$ 时单独返回双零根；若系数极大或极小，还应先对系数整体缩放以防 $b^2$ 上溢或下溢）。
:::

### 上溢、下溢、Log-Sum-Exp 技巧与补偿求和

除了消去误差外，当中间结果超过最大可表示浮点数时会发生上溢（Overflow，常返回 $\infty$ 或 `NaN`），小到低于最小正规范化数时会发生下溢（Underflow，进入次正规区甚至被截断为零）。例如在统计最大似然估计中，独立样本的联合似然 $\displaystyle L\left(\theta\right) = \prod_{i=1}^{n} p\left(x_i \mid \theta\right)$ 当样本量 $n$ 较大时极易下溢为零，因此工程实践一律在对数空间中计算对数似然 $\displaystyle \ell\left(\theta\right) = \sum_{i=1}^{n} \ln p\left(x_i \mid \theta\right)$。

在机器学习、贝叶斯推断与统计物理中，频繁需要计算对数配分函数 $\displaystyle L = \ln\left(\sum_{i=1}^{n} \mathrm{e}^{x_i}\right)$ 及 Softmax 概率分布。当某些分量 $x_i$ 很大（例如 $x_i = 1000$）时，$\mathrm{e}^{x_i}$ 直接上溢；当所有分量均为大负数时，指数项全部下溢为零导致 $\ln 0$。令 $m \coloneqq \max_{1 \leq i \leq n} x_i$，借助平移不变性即可获得完全免疫上溢且抑制全下溢的 Log-Sum-Exp 技巧与稳定 Softmax 公式：

$$
\begin{aligned}
\ln\left(\sum_{i=1}^{n} \mathrm{e}^{x_i}\right) &= m + \ln\left(\sum_{i=1}^{n} \mathrm{e}^{x_i - m}\right), \\
\operatorname{softmax}\left(x_i\right) &= \frac{\mathrm{e}^{x_i - m}}{\sum_{j=1}^{n} \mathrm{e}^{x_j - m}}.
\end{aligned}
$$ {#eq-na-lse}

此时每个指数的自变量满足 $x_i - m \leq 0$，故 $\mathrm{e}^{x_i - m} \in \left(0, 1\right]$ 且至少有一项等于 $1$，从而求和结果必落于 $\left[1, n\right]$ 之间。

另一类典型精度损失出现在大规模浮点数累加（大数吞噬小数）中。Kahan 补偿求和（Compensated Summation）通过维护一个低位舍入误差补偿变量 $c$，在累加每项时回收上一轮丢失的低位尾数，将 $n$ 项求和的相对误差上界由 $O\left(n u\right)$ 降至 $O\left(u + n u^2\right)$。@ref(tab-na-stable-tricks)汇总了数值计算中最常用的等价稳定化改造技巧。

::: table {#tab-na-stable-tricks caption="容易损失精度或溢出的数学表达式及其数值稳定替代方案"}
| **易失真表达式** | **主要风险** | **推荐稳定实现** |
| --- | --- | --- |
| $\sqrt{x + 1} - \sqrt{x}$（$x \gg 1$） | 灾难性消去 | $1 / \left(\sqrt{x + 1} + \sqrt{x}\right)$ |
| $\mathrm{e}^x - 1$（$x \approx 0$） | 灾难性消去 | 标准库函数 `expm1(x)` |
| $\ln\left(1 + x\right)$（$x \approx 0$） | $1 + x$ 吞噬低位精度 | 标准库函数 `log1p(x)` |
| $\sqrt{x^2 + y^2}$ | 平方项中间上溢或下溢 | 缩放公式或 `hypot(x, y)` |
| 大量浮点数顺序累加 | 大数吞噬小数、误差 $O\left(n u\right)$ | Kahan 补偿求和、成对求和或 `math.fsum` |
| $\displaystyle \ln\sum_{i} \mathrm{e}^{x_i}$ 与 Softmax | 指数上溢或全下溢 | Log-Sum-Exp 平移公@ref(eq-na-lse) |
:::

## 条件数、后向误差分析与收敛阶 {#sec-na-conditioning-stability}

### 问题的条件数与适定性

数值误差的放大可能源自问题本身的固有敏感性，也可能源自求解算法的缺陷。条件数（Condition Number）严格刻画数学问题本身（与任何具体算法无关）对输入扰动的放大倍率[@trefethen-bau]。

::: definition {#def-na-cond title="标量函数与可逆矩阵的条件数"}
1. 设 $y = f\left(x\right)$ 在 $x \neq 0$ 处可微且 $f\left(x\right) \neq 0$，则问题 $f$ 在 $x$ 处的局部相对条件数定义为

$$
\begin{aligned}
\kappa_f\left(x\right) &\coloneqq \lim_{\varepsilon \to 0^+} \sup_{\left\lvert \Delta x \right\rvert \leq \varepsilon \left\lvert x \right\rvert} \frac{\left\lvert f\left(x + \Delta x\right) - f\left(x\right) \right\rvert / \left\lvert f\left(x\right) \right\rvert}{\left\lvert \Delta x \right\rvert / \left\lvert x \right\rvert} \\
  &= \left\lvert \frac{x f'\left(x\right)}{f\left(x\right)} \right\rvert.
\end{aligned}
$$ {#eq-na-scalar-cond}

2. 对于给定诱导矩阵范数 $\left\lVert \cdot \right\rVert$ 与可逆方阵 $\mathbf{A} \in \CC^{n \times n}$，矩阵 $\mathbf{A}$ 的条件数定义为

$$
\kappa\left(\mathbf{A}\right) \coloneqq \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{A}^{-1} \right\rVert, \qquad
        \kappa_2\left(\mathbf{A}\right) = \frac{\sigma_{\max}\left(\mathbf{A}\right)}{\sigma_{\min}\left(\mathbf{A}\right)},
$$ {#eq-na-mat-cond}

其中 $\sigma_{\max}\left(\mathbf{A}\right)$ 与 $\sigma_{\min}\left(\mathbf{A}\right)$ 分别为 $\mathbf{A}$ 的最大与最小奇异值。若 $\mathbf{A}$ 奇异，约定 $\kappa\left(\mathbf{A}\right) = \infty$。
:::

由一阶 Taylor 展开，标量问题满足 $\left\lvert \Delta y \right\rvert / \left\lvert y \right\rvert \lesssim \kappa_f\left(x\right) \left\lvert \Delta x \right\rvert / \left\lvert x \right\rvert$。对于线性方程组 $\mathbf{A}\mathbf{x} = \mathbf{b}$，矩阵条件数直接控制解的相对扰动上界。

::: theorem {#thm-na-rhs-pert title="线性方程组右端项扰动上界"}
设 $\mathbf{A} \in \CC^{n \times n}$ 非奇异，$\mathbf{b} \neq \mathbf{0}$，精确解为 $\mathbf{x} = \mathbf{A}^{-1}\mathbf{b}$。若右端项受扰动 $\Delta\mathbf{b}$ 变为 $\mathbf{b} + \Delta\mathbf{b}$，相应解记为 $\mathbf{x} + \Delta\mathbf{x}$，则对任意相容范数成立

$$
\frac{\left\lVert \Delta\mathbf{x} \right\rVert}{\left\lVert \mathbf{x} \right\rVert} \leq \kappa\left(\mathbf{A}\right)\frac{\left\lVert \Delta\mathbf{b} \right\rVert}{\left\lVert \mathbf{b} \right\rVert}.
$$ {#eq-na-rhs-pert}
:::

::: proof
由 $\mathbf{A}\left(\mathbf{x} + \Delta\mathbf{x}\right) = \mathbf{b} + \Delta\mathbf{b}$ 减去 $\mathbf{A}\mathbf{x} = \mathbf{b}$ 得 $\Delta\mathbf{x} = \mathbf{A}^{-1}\Delta\mathbf{b}$，故 $\left\lVert \Delta\mathbf{x} \right\rVert \leq \left\lVert \mathbf{A}^{-1} \right\rVert\left\lVert \Delta\mathbf{b} \right\rVert$。另一方面，由 $\mathbf{b} = \mathbf{A}\mathbf{x}$ 有 $\left\lVert \mathbf{b} \right\rVert \leq \left\lVert \mathbf{A} \right\rVert\left\lVert \mathbf{x} \right\rVert$，即 $\frac{1}{\left\lVert \mathbf{x} \right\rVert} \leq \frac{\left\lVert \mathbf{A} \right\rVert}{\left\lVert \mathbf{b} \right\rVert}$。两式相乘立得 @ref(eq-na-rhs-pert)。
:::

经验上，若在双精度浮点算术（$u \approx 10^{-16}$）下求解条件数为 $\kappa\left(\mathbf{A}\right) \approx 10^d$ 的问题，即使采用后向稳定算法，最坏情况下也可能损失约 $d$ 位十进制有效数字；当 $\kappa\left(\mathbf{A}\right) \gtrsim 10^{16}$ 时，双精度计算结果可能完全失去有效精度。需要严格区分三类问题性态：良态问题（Well-conditioned Problem）条件数较小，对输入误差不敏感；病态问题（Ill-conditioned Problem）解虽存在唯一且连续依赖数据，但条件数极大，对微小扰动高度敏感；不适定问题（Ill-posed Problem，按 Hadamard 意义）则根本违反存在性、唯一性或连续依赖性中的至少一条。

测试算法稳定性与病态行为的最著名基准是希尔伯特矩阵（Hilbert Matrix）$\mathbf{H}_n \in \RR^{n \times n}$，其元素定义为 $\left(\mathbf{H}_n\right)_{ij} \coloneqq \frac{1}{i + j - 1}$。例如三阶希尔伯特矩阵为

$$
\mathbf{H}_3 = \begin{bmatrix}
    1 & 1/2 & 1/3 \\
    1/2 & 1/3 & 1/4 \\
    1/3 & 1/4 & 1/5
  \end{bmatrix}.
$$ {numbered=false}

虽然 $\mathbf{H}_n$ 对所有 $n \geq 1$ 均对称正定且严格可逆，但其 $2$-范数条件数随维数呈指数级暴涨（渐近满足 $\kappa_2\left(\mathbf{H}_n\right) \sim \left(1 + \sqrt{2}\right)^{4n} / \sqrt{n}$）：$\kappa_2\left(\mathbf{H}_3\right) \approx 5.24 \times 10^2$，$\kappa_2\left(\mathbf{H}_6\right) \approx 1.50 \times 10^7$，$\kappa_2\left(\mathbf{H}_{10}\right) \approx 1.60 \times 10^{13}$，至 $n = 13$ 时已在双精度下近乎数值奇异。

### 前向误差、后向误差与数值稳定性

Wilkinson 创立的后向误差分析（Backward Error Analysis）是现代数值分析最具威力的理论框架之一[@trefethen-bau; @golub-vanloan]。设某问题映射为 $y = f\left(x\right)$，算法给出的近似解为 $\hat{y} = \tilde{f}\left(x\right)$：

1. 前向误差（Forward Error）衡量计算结果与真实解的差距：$E_f = \left\lVert \hat{y} - y \right\rVert$（或相对形式 $\left\lVert \hat{y} - y \right\rVert / \left\lVert y \right\rVert$）。
2. 后向误差（Backward Error）反过来询问：计算结果 $\hat{y}$ 是否恰好是某个微小扰动输入 $x + \Delta x$ 的精确解，即 $\hat{y} = f\left(x + \Delta x\right)$？使该式成立的最小 $\left\lVert \Delta x \right\rVert$（或 $\left\lVert \Delta x \right\rVert/\left\lVert x \right\rVert$）称为后向误差。

若算法对所有合法输入均产生与机器精度同阶的后向误差（$O\left(u\right)$），则称该算法是后向稳定的（Backward Stable）。对于线性系统 $\mathbf{A}\mathbf{x} = \mathbf{b}$，定义近似解 $\hat{\mathbf{x}}$ 的残差（Residual）$\mathbf{r} \coloneqq \mathbf{b} - \mathbf{A}\hat{\mathbf{x}}$，则 $\mathbf{A}\hat{\mathbf{x}} = \mathbf{b} - \mathbf{r}$ 表明 $\hat{\mathbf{x}}$ 恰为右端项扰动 $-\mathbf{r}$ 后的精确解。结合真实误差 $\mathbf{e} \coloneqq \mathbf{x} - \hat{\mathbf{x}} = \mathbf{A}^{-1}\mathbf{r}$ 与@ref(thm-na-rhs-pert)，即得数值分析的核心法则：

$$
\text{前向误差} \lesssim \text{条件数} \times \text{后向误差}, \qquad
    \frac{\left\lVert \mathbf{x} - \hat{\mathbf{x}} \right\rVert}{\left\lVert \mathbf{x} \right\rVert} \leq \kappa\left(\mathbf{A}\right)\frac{\left\lVert \mathbf{b} - \mathbf{A}\hat{\mathbf{x}} \right\rVert}{\left\lVert \mathbf{b} \right\rVert}.
$$ {#eq-na-fwd-bwd}

@ref(eq-na-fwd-bwd)揭示了两项至关重要的推论：第一，小残差并不保证小误差——当 $\mathbf{A}$ 高度病态时，哪怕残差极小，真实前向误差依然可能巨大；在实践中常用归一化残差 $\eta \coloneqq \left\lVert \mathbf{b} - \mathbf{A}\hat{\mathbf{x}} \right\rVert / \bigl(\left\lVert \mathbf{A} \right\rVert\left\lVert \hat{\mathbf{x}} \right\rVert + \left\lVert \mathbf{b} \right\rVert\bigr)$ 评估矩阵与右端项联合意义下的后向误差。第二，必须明确区分问题性态与算法性质：@ref(tab-na-five-concepts)总结了数值分析的五个核心评价维度。即便使用后向稳定的算法，也无法在给定精度下准确求解极端病态的问题；反之，即使问题本身十分良态，选用不稳定的算法（例如无选主元高斯消元或不稳定递推）同样会彻底摧毁精度。

::: table {#tab-na-five-concepts caption="数值分析中五个核心评价概念的辨析"}
| **概念** | **研究对象** | **核心含义** |
| --- | --- | --- |
| 条件性（Conditioning） | 数学问题本身 | 输入微小扰动导致精确解发生变化的固有敏感程度 |
| 稳定性（Stability） | 数值算法 | 算法在有限精度执行过程中是否会不合理地放大误差 |
| 精确性（Accuracy） | 最终计算结果 | 计算解与真实数学解之间的前向误差大小 |
| 收敛性（Convergence） | 迭代或离散族 | 随着迭代步数增加或步长趋于零，近似解是否趋近真解 |
| 复杂度（Complexity） | 计算资源消耗 | 算法所需的浮点运算量、存储空间与数据通信成本 |
:::

### 迭代序列的收敛阶

对于迭代算法生成的近似序列 $\left\{x_k\right\}$（收敛至真解 $x^*$），令误差 $e_k \coloneqq \left\lvert x_k - x^* \right\rvert$（高维情形取范数 $\left\lVert \mathbf{x}_k - \mathbf{x}^* \right\rVert$）。

::: definition {#def-na-conv-order title="收敛阶与渐近误差常数"}
设 $e_k > 0$ 且 $\displaystyle \lim_{k \to \infty} e_k = 0$。若存在实数 $p \geq 1$ 与常数 $C > 0$，使得

$$
\lim_{k \to \infty} \frac{e_{k+1}}{e_k^p} = C,
$$ {#eq-na-conv-order}

  则称序列 $\left\{x_k\right\}$ 具有 $p$ 阶收敛速度（Order of Convergence $p$），常数 $C$ 称为渐近误差常数（Asymptotic Error Constant）。
:::

按收敛阶与常数取值，迭代算法呈现出截然不同的加速特性，归纳于@ref(tab-na-conv-rates)。对于线性收敛（$p = 1, 0 < C < 1$），每迭代一步有效数字呈常数增长；而对于二次收敛（$p = 2$），一旦误差进入局部吸引域（例如 $e_k \sim 10^{-2}$），每步迭代的精确有效数字位数几乎翻倍（$10^{-2} \to 10^{-4} \to 10^{-8} \to 10^{-16}$），数步之内即可达到双精度机器极限。

::: table {#tab-na-conv-rates caption="常见迭代收敛速率分类与代表算法"}
| **收敛类型** | **阶数与特征** | **典型算法** |
| --- | --- | --- |
| 次线性收敛（Sublinear） | $p = 1$ 且 $C = 1$（如 $e_k = O\left(k^{-\alpha}\right)$） | 一般光滑凸函数的梯度下降 |
| 线性收敛（Linear） | $p = 1$ 且 $0 < C < 1$ | 二分法区间宽度、压缩不动点迭代、强凸梯度下降 |
| 超线性收敛（Superlinear） | $\displaystyle \lim_{k\to\infty} e_{k+1}/e_k = 0$ | BFGS 等拟牛顿法 |
| 黄金分割阶（Order $\varphi$） | $p = \left(1 + \sqrt{5}\right)/2 \approx 1.618$ | 割线法（单根） |
| 二次收敛（Quadratic） | $p = 2$ | 牛顿–拉夫森法（单根） |
| 三次收敛（Cubic） | $p = 3$ | Halley 法、埃尔米特矩阵瑞利商迭代 |
:::
