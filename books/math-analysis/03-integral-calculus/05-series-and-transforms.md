---
id: ch-calc-series-transforms
title: "无穷级数、泰勒展开与积分变换"
---

# 无穷级数、泰勒展开与积分变换

微积分的核心思想之一是用简单的基本函数去逼近并分解复杂函数。本章沿着两条互补的主线展开：其一是从数项级数与一致收敛出发，建立幂级数与局部多项式逼近的泰勒定理[@apostol-calculus; @rudin-pma]；其二是基于三角函数与复指数的正交性，构建全局频域分解的傅里叶级数、连续傅里叶变换、卷积定理与拉普拉斯变换[@stein-shakarchi-fourier]。

## 数项级数与函数项级数 {#sec-calc-series}

### 数项级数与收敛判别法

给定实数列 $\left\{a_n\right\}_{n=1}^\infty$，定义其部分和数列 $\displaystyle S_N = \sum_{n=1}^N a_n$。若极限 $\displaystyle S = \lim_{N \to \infty} S_N$ 有限存在，则称无穷级数 $\displaystyle \sum_{n=1}^\infty a_n$ 收敛且和为 $S$；否则称其发散。最基本的基准级数包括：等比级数 $\displaystyle \sum_{n=0}^\infty a r^n$（当且仅当 $\left\lvert r \right\rvert < 1$ 时收敛于 $\frac{a}{1 - r}$）、调和级数 $\displaystyle \sum_{n=1}^\infty \frac{1}{n}$（发散）、$p$-级数 $\displaystyle \sum_{n=1}^\infty \frac{1}{n^p}$（当且仅当 $p > 1$ 时收敛）以及裂项相消级数。

若级数 $\displaystyle \sum a_n$ 收敛，则必满足必要条件 $\displaystyle \lim_{n \to \infty} a_n = 0$（其逆否命题即通项判别法）。若 $\displaystyle \sum \left\lvert a_n \right\rvert$ 收敛，称原级数绝对收敛（Absolute Convergence）；由柯西准则可知绝对收敛必蕴含收敛，且任意重排不改变级数和。若 $\displaystyle \sum a_n$ 收敛但 $\displaystyle \sum \left\lvert a_n \right\rvert$ 发散，称条件收敛（Conditional Convergence），例如交错调和级数 $\displaystyle \sum_{n=1}^\infty \frac{\left(-1\right)^{n-1}}{n} = \ln 2$。常用收敛判别法系统归纳于@ref(tab-calc-series-tests)。

::: table {#tab-calc-series-tests caption="数项级数常用收敛判别法汇总"}
| **判别法** | **适用条件与核心判据** |
| --- | --- |
| 比较与极限比较判别法 | 正项级数 $0 \leq a_n \leq b_n$：大收敛则小收敛，小发散则大发散；若 $a_n / b_n \to c \in \left(0, +\infty\right)$ 则同敛散 |
| 比值判别法（达朗贝尔） | 设 $\displaystyle \rho = \lim_{n \to \infty}\left\lvert a_{n+1} / a_n \right\rvert$：$\rho < 1$ 绝对收敛，$\rho > 1$ 发散，$\rho = 1$ 不定 |
| 根值判别法（柯西） | 设 $\displaystyle \rho = \limsup_{n \to \infty}\left\lvert a_n \right\rvert^{1/n}$：$\rho < 1$ 绝对收敛，$\rho > 1$ 发散，$\rho = 1$ 不定 |
| 积分判别法 | $f \geq 0$ 单调递减连续，则 $\displaystyle \sum_{n=1}^\infty f\left(n\right)$ 与 $\displaystyle \int_1^\infty f\left(x\right)\dif x$ 同敛散 |
| 莱布尼茨交错判别法 | $b_n \geq 0$ 单调递减且 $b_n \to 0$，则 $\displaystyle \sum \left(-1\right)^{n-1} b_n$ 收敛 |
| 狄利克雷与阿贝尔判别法 | 处理一般乘积级数 $\displaystyle \sum a_n b_n$（如傅里叶级数条件收敛分析） |
:::

::: proposition {#prop-calc-leibniz-series title="莱布尼茨交错级数判别法（Alternating Series Test）"}
设实数列 $\left\{b_n\right\}_{n=1}^\infty$ 单调递减、非负且 $\displaystyle \lim_{n \to \infty} b_n = 0$，则交错级数 $\displaystyle \sum_{n=1}^\infty \left(-1\right)^{n-1} b_n$ 收敛于某极限 $S$，且截断余项满足误差界 $\left\lvert S - S_N \right\rvert \leq b_{N+1}$。
:::

::: proof
考察偶数项部分和 $S_{2m}$ 与奇数项部分和 $S_{2m-1}$。由于 $S_{2m+2} - S_{2m} = b_{2m+1} - b_{2m+2} \geq 0$ 且 $S_{2m+1} - S_{2m-1} = -\left(b_{2m} - b_{2m+1}\right) \leq 0$，故 $\left\{S_{2m}\right\}$ 单调递增而 $\left\{S_{2m-1}\right\}$ 单调递减。又因 $S_{2m} \leq S_{2m} + b_{2m+1} = S_{2m+1} \leq S_1$，两子列分别上有界与下有界。由单调有界收敛@ref(thm-calc-mct) 知二者皆收敛，且 $\displaystyle \lim_{m \to \infty}\left(S_{2m+1} - S_{2m}\right) = \lim_{m \to \infty} b_{2m+1} = 0$，故它们收敛于共同极限 $S$。最后，对任意 $N$，$S$ 介于相邻部分和 $S_N$ 与 $S_{N+1}$ 之间，故 $\left\lvert S - S_N \right\rvert \leq \left\lvert S_{N+1} - S_N \right\rvert = b_{N+1}$。
:::

### 一致收敛与魏尔斯特拉斯优级数判别法

考察定义在集合 $E \subseteq \RR$ 上的函数列 $\left\{f_n\left(x\right)\right\}$ 与函数项级数 $\displaystyle \sum_{n=1}^\infty u_n\left(x\right)$。若对每个固定的 $x \in E$，数列 $\left\{f_n\left(x\right)\right\}$ 收敛于 $f\left(x\right)$，称 $\left\{f_n\right\}$ 逐点收敛（Pointwise Convergence）于 $f$；然而逐点收敛未必保持连续性、可积性与可微性（例如 $f_n\left(x\right) = x^n$ 在 $\left[0, 1\right]$ 上逐点收敛于不连续函数）。能够安全交换极限、积分与求和次序的关键性质是一致收敛。

::: definition {#def-calc-uniform-conv title="一致收敛（Uniform Convergence）"}
若对任意 $\varepsilon > 0$，存在与 $x$ 无关的 $N \in \NN^+$，使得对一切 $n > N$ 与一切 $x \in E$ 恒有 $\left\lvert f_n\left(x\right) - f\left(x\right) \right\rvert < \varepsilon$（等价于 $\sup_{x \in E}\left\lvert f_n\left(x\right) - f\left(x\right) \right\rvert \to 0$），则称函数列 $\left\{f_n\right\}$ 在 $E$ 上一致收敛于 $f$。函数项级数 $\displaystyle \sum_{n=1}^\infty u_n\left(x\right)$ 一致收敛是指其部分和函数列 $\displaystyle S_N\left(x\right) = \sum_{n=1}^N u_n\left(x\right)$ 一致收敛。
:::

::: theorem {#thm-calc-weierstrass-m title="魏尔斯特拉斯优级数判别法（Weierstrass $M$-test）"}
设函数项级数 $\displaystyle \sum_{n=1}^\infty u_n\left(x\right)$ 定义在集合 $E$ 上。若存在非负常数数列 $\left\{M_n\right\}$，使得对所有 $n \in \NN^+$ 与所有 $x \in E$ 均有 $\left\lvert u_n\left(x\right) \right\rvert \leq M_n$，且正项数项级数 $\displaystyle \sum_{n=1}^\infty M_n$ 收敛，则 $\displaystyle \sum_{n=1}^\infty u_n\left(x\right)$ 在 $E$ 上一致且绝对收敛。
:::

::: proof
由 $\displaystyle \sum_{n=1}^\infty M_n$ 收敛及实数柯西准则，对任意 $\varepsilon > 0$，存在 $N \in \NN^+$ 使得当 $m > n > N$ 时有 $\displaystyle \sum_{k=n+1}^m M_k < \varepsilon$。于是对一切 $x \in E$ 与任意 $m > n > N$，部分和 $\displaystyle S_n\left(x\right) = \sum_{k=1}^n u_k\left(x\right)$ 满足

$$
\begin{aligned}
\left\lvert S_m\left(x\right) - S_n\left(x\right) \right\rvert &= \left\lvert \sum_{k=n+1}^m u_k\left(x\right) \right\rvert \\
  &\leq \sum_{k=n+1}^m \left\lvert u_k\left(x\right) \right\rvert \\
  &\leq \sum_{k=n+1}^m M_k \\
  &< \varepsilon.
\end{aligned}
$$ {numbered=false}

  首先对每个固定 $x \in E$，$\left\{S_n\left(x\right)\right\}$ 为柯西列，故逐点收敛于某极限函数 $S\left(x\right)$（且由比较判别法绝对收敛）。在上述不等式中固定 $n > N$ 并令 $m \to \infty$，得对一切 $x \in E$ 与 $n > N$ 均有 $\left\lvert S\left(x\right) - S_n\left(x\right) \right\rvert \leq \varepsilon$，从而证明一致收敛性。
:::

一致收敛赋予函数项级数三条分析学中至关重要的运算交换定理[@rudin-pma]：若每个 $u_n \in C\left(\left[a, b\right]\right)$ 且 $\displaystyle \sum u_n$ 在 $\left[a, b\right]$ 上一致收敛于 $S$，则和函数 $S$ 必连续，且允许逐项积分 $\displaystyle \int_a^b \sum_{n=1}^\infty u_n\left(x\right)\dif x = \sum_{n=1}^\infty \int_a^b u_n\left(x\right)\dif x$；若每个 $u_n \in C^1\left(\left[a, b\right]\right)$、$\displaystyle \sum u_n\left(x_0\right)$ 在某点收敛且导数级数 $\displaystyle \sum u_n'\left(x\right)$ 一致收敛，则 $S$ 可导且允许逐项求导 $\displaystyle S'\left(x\right) = \sum_{n=1}^\infty u_n'\left(x\right)$。

## 幂级数与泰勒展开 {#sec-calc-taylor}

### 幂级数、收敛半径与解析函数

以 $a$ 为展开中心的幂级数（Power Series）形如 $\displaystyle \sum_{n=0}^\infty c_n \left(x - a\right)^n$。根据柯西–阿达马公式（Cauchy–Hadamard Formula），其收敛半径 $R \in \left[0, +\infty\right]$ 由

$$
\frac{1}{R} = \limsup_{n \to \infty} \left\lvert c_n \right\rvert^{1/n}
$$ {#eq-calc-cauchy-hadamard}

唯一确定（若 $\displaystyle \lim \left\lvert c_{n+1}/c_n \right\rvert$ 存在，亦等于 $1 / R$）。幂级数在开区间 $\left(a - R, a + R\right)$ 内绝对收敛，在任意闭子区间 $\left[a - r, a + r\right]$（$r < R$）上由魏尔斯特拉斯判别法 @ref(thm-calc-weierstrass-m) 一致收敛，而在 $\left\lvert x - a \right\rvert > R$ 处发散；端点 $x = a \pm R$ 的敛散性则需单独判别。由此，幂级数在收敛开区间内部可以任意次逐项求导和逐项积分，且不改变收敛半径。

::: remark
若函数 $f$ 在每一点的某邻域内都能表示为收敛的幂级数，称 $f$ 为实解析函数（Real Analytic Function）。解析函数必属于 $C^\infty$ 类，但反之不成立：经典反例 $g\left(x\right) = \mathrm{e}^{-1/x^2}$（$x \neq 0$）、$g\left(0\right) = 0$ 在原点处无穷阶可导且满足 $g^{(n)}\left(0\right) = 0$（$\forall n \geq 0$），其在原点的泰勒级数恒为零，却仅在 $x = 0$ 这一点等于 $g\left(x\right)$。
:::

### 一元泰勒定理与多元泰勒展开

泰勒定理指出：足够光滑的函数在展开点附近可由高阶多项式精确逼近，并给出截断余项的显式解析表达。

::: theorem {#thm-calc-taylor title="泰勒定理（Taylor's Theorem）"}
设函数 $f$ 在包含展开中心 $a$ 的闭区间上具有直至 $n$ 阶的连续导数，并在开区间内部具有 $\left(n + 1\right)$ 阶导数，则对区间内任意 $x$，成立泰勒展开

$$
f\left(x\right) = \sum_{k=0}^n \frac{f^{(k)}\left(a\right)}{k!}\left(x - a\right)^k + R_n\left(x\right),
$$ {#eq-calc-taylor}

  其中余项 $R_n\left(x\right)$ 具有以下两种标准形式：

1. 拉格朗日余项（Lagrange Remainder）：存在严格介于 $a$ 与 $x$ 之间的点 $\xi$，使得

$$
R_n\left(x\right) = \frac{f^{(n+1)}\left(\xi\right)}{\left(n + 1\right)!}\left(x - a\right)^{n+1}.
$$ {#eq-calc-lagrange-rem}

2. 积分余项（Integral Remainder）：若 $f^{(n+1)}$ 连续，则

$$
R_n\left(x\right) = \frac{1}{n!}\int_a^x \left(x - t\right)^n f^{(n+1)}\left(t\right)\dif t.
$$ {#eq-calc-integral-rem}

  当且仅当 $\displaystyle \lim_{n \to \infty} R_n\left(x\right) = 0$ 时，$f\left(x\right)$ 在该点等于其无穷泰勒级数 $\displaystyle \sum_{k=0}^\infty \frac{f^{(k)}\left(a\right)}{k!}\left(x - a\right)^k$。
:::

::: proof
先证拉格朗日余项 @ref(eq-calc-lagrange-rem)。当 $x = a$ 时显然成立；固定 $x \neq a$，选取常数 $M$ 使得

$$
f\left(x\right) = \sum_{k=0}^n \frac{f^{(k)}\left(a\right)}{k!}\left(x - a\right)^k + M \left(x - a\right)^{n+1},
$$ {numbered=false}

  构造关于变量 $t$（介于 $a$ 与 $x$ 之间）的辅助函数

$$
\varphi\left(t\right) = f\left(x\right) - \sum_{k=0}^n \frac{f^{(k)}\left(t\right)}{k!}\left(x - t\right)^k - M\left(x - t\right)^{n+1}.
$$ {numbered=false}

  直接验证得 $\varphi\left(x\right) = 0$ 且由 $M$ 的选取有 $\varphi\left(a\right) = 0$。对 $\varphi\left(t\right)$ 逐项求导，利用乘积法则展开后相邻项形成裂项相消：

$$
\begin{aligned}
\varphi'\left(t\right) &= -\frac{f^{(n+1)}\left(t\right)}{n!}\left(x - t\right)^n + \left(n + 1\right) M \left(x - t\right)^n \\
  &= \left(\left(n + 1\right) M - \frac{f^{(n+1)}\left(t\right)}{n!}\right)\left(x - t\right)^n.
\end{aligned}
$$ {numbered=false}

  对 $\varphi$ 在 $a$ 与 $x$ 构成的闭区间上应用罗尔@ref(thm-calc-rolle)，存在严格介于 $a$ 与 $x$ 之间的 $\xi$ 使 $\varphi'\left(\xi\right) = 0$。因 $x - \xi \neq 0$，立即解得 $M = \frac{f^{(n+1)}\left(\xi\right)}{\left(n + 1\right)!}$，即证@ref(eq-calc-lagrange-rem)。

  再证积分余项 @ref(eq-calc-integral-rem)。对 $n$ 施数学归纳法：当 $n = 0$ 时，由牛顿–莱布尼茨公@ref(eq-calc-ftc)有 $\displaystyle f\left(x\right) - f\left(a\right) = \int_a^x f'\left(t\right)\dif t$，成立。假设对 $n - 1$ 成立，对余项 $\displaystyle R_{n-1}\left(x\right) = \frac{1}{\left(n - 1\right)!}\int_a^x \left(x - t\right)^{n-1} f^{(n)}\left(t\right)\dif t$ 施用分部积分 @ref(eq-calc-ibp)（取 $u = f^{(n)}\left(t\right)$，$\mathrm{d}v = \frac{\left(x - t\right)^{n-1}}{\left(n - 1\right)!}\dif t$，对应 $v = -\frac{\left(x - t\right)^n}{n!}$），得

$$
\begin{aligned}
R_{n-1}\left(x\right) &= \left[-\frac{\left(x - t\right)^n}{n!} f^{(n)}\left(t\right)\right]_{t=a}^{t=x} + \frac{1}{n!}\int_a^x \left(x - t\right)^n f^{(n+1)}\left(t\right)\dif t \\
  &= \frac{f^{(n)}\left(a\right)}{n!}\left(x - a\right)^n + R_n\left(x\right),
\end{aligned}
$$ {numbered=false}

  移项即完成归纳。
:::

展开中心取 $a = 0$ 时称为麦克劳林展开（Maclaurin Expansion）。六个最常用初等函数的麦克劳林级数汇总于@ref(tab-calc-maclaurin)，@ref(fig-calc-taylor)直观展示了 $\sin x$ 的各阶麦克劳林多项式逐步扩大逼近范围的几何过程。

::: table {#tab-calc-maclaurin caption="常见初等函数的麦克劳林级数展开与收敛区间"}
| **函数** | **麦克劳林级数展开** | **收敛区间** |
| --- | --- | --- |
| $\mathrm{e}^x$ | $\displaystyle 1 + x + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \cdots = \sum_{n=0}^\infty \dfrac{x^n}{n!}$ | $\RR$ |
| $\sin x$ | $\displaystyle x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots = \sum_{n=0}^\infty \dfrac{\left(-1\right)^n x^{2n + 1}}{\left(2n + 1\right)!}$ | $\RR$ |
| $\cos x$ | $\displaystyle 1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots = \sum_{n=0}^\infty \dfrac{\left(-1\right)^n x^{2n}}{\left(2n\right)!}$ | $\RR$ |
| $\ln\left(1 + x\right)$ | $\displaystyle x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \cdots = \sum_{n=1}^\infty \dfrac{\left(-1\right)^{n-1} x^n}{n}$ | $\left(-1, 1\right]$ |
| $\dfrac{1}{1 - x}$ | $\displaystyle 1 + x + x^2 + x^3 + \cdots = \sum_{n=0}^\infty x^n$ | $\left(-1, 1\right)$ |
| $\arctan x$ | $\displaystyle x - \dfrac{x^3}{3} + \dfrac{x^5}{5} - \cdots = \sum_{n=0}^\infty \dfrac{\left(-1\right)^n x^{2n + 1}}{2n + 1}$ | $\left[-1, 1\right]$ |
:::

![sin x 在原点处的各阶麦克劳林多项式逼近](../assets/figures/calc_taylor_approx.png) {#fig-calc-taylor caption="sin x 在原点处的各阶麦克劳林多项式逼近"}

将一元泰勒定理沿着直线段 $\phi\left(t\right) = f\left(\mathbf{x} + t\mathbf{h}\right)$（$t \in \left[0, 1\right]$）施用，并借助多元链式法则计算 $\phi'\left(0\right) = \nabla f\left(\mathbf{x}\right)^{\mathsf{T}} \mathbf{h}$ 与 $\phi''\left(0\right) = \mathbf{h}^{\mathsf{T}} \mathbf{H}_f\left(\mathbf{x}\right)\mathbf{h}$，立得多元优化与二阶极值判别的核心基础。

::: theorem {#thm-calc-taylor-multi title="多元二阶泰勒展开"}
设标量函数 $f \colon U \subseteq \RR^n \to \RR$ 在开集 $U$ 上二阶连续可微（$f \in C^2\left(U\right)$），则对 $\mathbf{x} \in U$ 附近充分小的增量 $\mathbf{h} \in \RR^n$，成立

$$
f\left(\mathbf{x} + \mathbf{h}\right) = f\left(\mathbf{x}\right) + \nabla f\left(\mathbf{x}\right)^{\mathsf{T}} \mathbf{h} + \frac{1}{2}\mathbf{h}^{\mathsf{T}} \mathbf{H}_f\left(\mathbf{x}\right)\mathbf{h} + o\left(\left\lVert \mathbf{h} \right\rVert^2\right).
$$ {#eq-calc-taylor-multi}
:::

::: remark
在确定性光滑路径下，增量高阶项满足 $\left(\mathrm{d}x\right)^2 = o\left(\mathrm{d}t\right)$，因此经典微分的链式法则仅保留一阶项；然而在 @ref(math-probability::part-sp, text="《概率论》随机过程与随机微积分") 中，布朗运动轨道的粗糙性导致非零二次变差 $\left(\mathrm{d}W_t\right)^2 = \mathrm{d}t$，使得泰勒展开 @ref(eq-calc-taylor-multi)中的二阶项不再消失，从而催生了随机微积分中最著名的伊藤引理。
:::

## 傅里叶分析与积分变换 {#sec-calc-fourier}

### 傅里叶级数、帕塞瓦尔恒等式与吉布斯现象

泰勒展开仅利用函数在单一点处的各阶导数进行局部多项式逼近；与之形成鲜明对比，傅里叶分析立足于函数在区间上的全局积分信息，在平方可积函数空间 $L^2\left(\left[-\pi, \pi\right]\right)$ 中利用三角正交基展开任意周期信号[@stein-shakarchi-fourier]。

::: definition {#def-calc-fourier-series title="傅里叶级数（Fourier Series）"}
设 $f$ 是以 $2\pi$ 为周期的绝对可积函数，其傅里叶级数定义为

$$
\begin{aligned}
f\left(x\right) &\sim \frac{a_0}{2} + \sum_{n=1}^\infty \left(a_n \cos\left(nx\right) + b_n \sin\left(nx\right)\right) \\
  &= \sum_{k=-\infty}^{\infty} \hat{f}_k \mathrm{e}^{\mathrm{i} k x},
\end{aligned}
$$ {#eq-calc-fourier-series}

  其中实系数与复系数分别由正交投影积分给出：

$$
\begin{aligned}
a_n &= \frac{1}{\pi}\int_{-\pi}^{\pi} f\left(x\right)\cos\left(nx\right)\dif x, \\
b_n &= \frac{1}{\pi}\int_{-\pi}^{\pi} f\left(x\right)\sin\left(nx\right)\dif x, \\
\hat{f}_k &= \frac{1}{2\pi}\int_{-\pi}^{\pi} f\left(x\right) \mathrm{e}^{-\mathrm{i} k x}\dif x.
\end{aligned}
$$ {#eq-calc-fourier-coeff}
:::

在 $L^2\left(\left[-\pi, \pi\right]\right)$ 上定义厄米特内积 $\displaystyle \left\langle f, g \right\rangle_{L^2} = \frac{1}{2\pi}\int_{-\pi}^{\pi} f\left(x\right)\overline{g\left(x\right)}\dif x$（对应 @ref(math-algebra::part-la, text="《代数学》线性代数") 内积空间 @ref(math-algebra::def-la-inner-product) 的无穷维推广），则复指数族 $\left\{\mathrm{e}^{\mathrm{i} k x}\right\}_{k \in \ZZ}$ 构成标准正交系：$\left\langle \mathrm{e}^{\mathrm{i} k x}, \mathrm{e}^{\mathrm{i} m x} \right\rangle_{L^2} = \delta_{k m}$。由此可立即导出能量守恒形式的帕塞瓦尔恒等式。

::: theorem {#thm-calc-parseval title="帕塞瓦尔恒等式（Parseval's Identity）"}
设 $f$ 在 $\left[-\pi, \pi\right]$ 上平方可积（即 $\displaystyle \int_{-\pi}^{\pi} \left\lvert f\left(x\right) \right\rvert^2 \dif x < \infty$），其傅里叶系数由@ref(eq-calc-fourier-coeff)给出，则时域（空域）总能量等于各频率分量平方和：

$$
\begin{aligned}
\frac{1}{2\pi}\int_{-\pi}^{\pi} \left\lvert f\left(x\right) \right\rvert^2 \dif x &= \sum_{k=-\infty}^{\infty} \left\lvert \hat{f}_k \right\rvert^2 \\
  &= \frac{a_0^2}{4} + \frac{1}{2}\sum_{n=1}^\infty \left(a_n^2 + b_n^2\right).
\end{aligned}
$$ {#eq-calc-parseval}
:::

::: proof
记第 $N$ 阶傅里叶部分和 $\displaystyle S_N\left(x\right) = \sum_{k=-N}^N \hat{f}_k \mathrm{e}^{\mathrm{i} k x}$。由 $\left\{\mathrm{e}^{\mathrm{i} k x}\right\}$ 的标准正交性与 $\hat{f}_k = \left\langle f, \mathrm{e}^{\mathrm{i} k x} \right\rangle_{L^2}$，直接展开余项的 $L^2$ 范数平方得

$$
\begin{aligned}
0 \leq \left\lVert f - S_N \right\rVert_{L^2}^2 &= \left\lVert f \right\rVert_{L^2}^2 - 2\operatorname{Re}\left\langle f, S_N \right\rangle_{L^2} + \left\lVert S_N \right\rVert_{L^2}^2 \\
  &= \left\lVert f \right\rVert_{L^2}^2 - \sum_{k=-N}^N \left\lvert \hat{f}_k \right\rvert^2.
\end{aligned}
$$ {numbered=false}

  该式首先表明对一切 $N$ 均成立贝塞尔不等式（Bessel's Inequality）$\displaystyle \sum_{k=-N}^N \left\lvert \hat{f}_k \right\rvert^2 \leq \left\lVert f \right\rVert_{L^2}^2$，且在所有阶数不超过 $N$ 的三角多项式中，$S_N$ 是 $f$ 的最佳均方逼近。进一步地，由费耶尔定理（Fejér's Theorem）可知三角多项式在连续周期函数空间中按一致范数稠密，进而在 $L^2\left(\left[-\pi, \pi\right]\right)$ 中按 $L^2$ 范数稠密：对任意 $\varepsilon > 0$，存在阶数为 $M$ 的三角多项式 $P_M$ 使 $\left\lVert f - P_M \right\rVert_{L^2} < \varepsilon$。由最佳逼近性质，对一切 $N \geq M$ 有 $\left\lVert f - S_N \right\rVert_{L^2} \leq \left\lVert f - P_M \right\rVert_{L^2} < \varepsilon$，故 $\displaystyle \lim_{N \to \infty}\left\lVert f - S_N \right\rVert_{L^2}^2 = 0$，移项即得帕塞瓦尔恒等@ref(eq-calc-parseval)。实系数形式由 $\hat{f}_0 = a_0 / 2$ 与 $\left\lvert \hat{f}_n \right\rvert^2 + \left\lvert \hat{f}_{-n} \right\rvert^2 = \left(a_n^2 + b_n^2\right) / 2$ 换算即得。
:::

帕塞瓦尔恒等式不仅在信号处理中代表能量守恒，还能优雅地导出诸多经典数论级数和（例如将其应用于 $f\left(x\right) = x$ 即可证明欧拉巴塞尔问题 $\displaystyle \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$，参见@ref(ex-calc-104)）。需要指出，当周期函数存在跳跃间断点（如方波）时，尽管 $S_N$ 在 $L^2$ 范数下收敛且在间断点收敛于左右极限均值 $\frac{1}{2}\left(f\left(x_0^+\right) + f\left(x_0^-\right)\right)$，但在间断点两侧始终保留约占跳幅 $9\%$ 的固定过冲振荡，即著名的吉布斯现象（Gibbs Phenomenon，见@ref(fig-calc-fourier-gibbs)）。

![方波的傅里叶级数部分和与间断点附近的吉布斯过冲现象](../assets/figures/calc_fourier_gibbs.png) {#fig-calc-fourier-gibbs caption="方波的傅里叶级数部分和与间断点附近的吉布斯过冲现象"}

### 连续傅里叶变换与卷积定理

令周期 $T \to +\infty$，离散频谱趋于连续频谱，傅里叶级数自然过渡为实轴上的连续傅里叶变换[@stein-shakarchi-fourier]。

::: definition {#def-calc-fourier-transform title="连续傅里叶变换与逆变换"}
设 $f \in L^1\left(\RR\right)$（即 $\displaystyle \int_{-\infty}^{+\infty}\left\lvert f\left(t\right) \right\rvert\dif t < \infty$）。采用角频率 $\omega$ 约定时，$f$ 的傅里叶变换 $\hat{f} = \mathcal{F}\left\{f\right\}$ 及其逆变换（在适当正则性条件下）分别定义为

$$
\hat{f}\left(\omega\right) = \int_{-\infty}^{+\infty} f\left(t\right) \mathrm{e}^{-\mathrm{i}\omega t}\dif t, \qquad
      f\left(t\right) = \frac{1}{2\pi}\int_{-\infty}^{+\infty} \hat{f}\left(\omega\right) \mathrm{e}^{\mathrm{i}\omega t}\dif\omega.
$$ {#eq-calc-fourier}
:::

傅里叶变换具有深刻的代数与分析性质：线性性、时移对应频域相移、尺度压缩对应频域展宽（不确定性原理的根源）、微分变为乘以 $\mathrm{i}\omega$（$\widehat{f'}\left(\omega\right) = \mathrm{i}\omega\hat{f}\left(\omega\right)$），以及在 $L^2\left(\RR\right)$ 上保持范数的普朗歇尔定理（Plancherel's Theorem）：$\displaystyle \int_{-\infty}^{\infty}\left\lvert f\left(t\right) \right\rvert^2\dif t = \frac{1}{2\pi}\int_{-\infty}^{\infty}\left\lvert \hat{f}\left(\omega\right) \right\rvert^2\dif\omega$。泰勒展开与傅里叶展开的本质差异对照见@ref(tab-calc-taylor-vs-fourier)。

::: table {#tab-calc-taylor-vs-fourier caption="泰勒展开与傅里叶展开的核心特性对比"}
| **对比维度** | **泰勒展开（Taylor）** | **傅里叶展开（Fourier）** |
| --- | --- | --- |
| 基函数系 | 幂函数 $\left(x - a\right)^k$ | 正弦、余弦或复指数 $\mathrm{e}^{\mathrm{i}\omega t}$ |
| 系数来源 | 展开点处的各阶局部导数 | 函数在定义域上的全局积分 |
| 核心视角 | 局部光滑逼近与多项式线性化 | 全局频域分解与正交能量投影 |
| 典型应用 | 数值逼近、误差估计、二阶优化 | 信号滤波、图像压缩、波动与热传导 PDE |
:::

在信号滤波、线性时不变系统响应、图像模糊以及概率论中独立随机变量求和的密度计算里，卷积扮演着核心运算角色。

::: definition {#def-calc-convolution title="连续卷积与离散卷积"}
两个函数 $f, g \in L^1\left(\RR\right)$ 的连续卷积定义为

$$
\left(f * g\right)\left(t\right) = \int_{-\infty}^{+\infty} f\left(\tau\right) g\left(t - \tau\right)\dif\tau,
$$ {#eq-calc-convolution}

  离散序列卷积则相应定义为 $\displaystyle \left(f * g\right)\left[n\right] = \sum_{k=-\infty}^{\infty} f\left[k\right] g\left[n - k\right]$。
:::

::: theorem {#thm-calc-conv-theorem title="卷积定理（Convolution Theorem）"}
若 $f, g \in L^1\left(\RR\right)$，则卷积 $f * g \in L^1\left(\RR\right)$，且时域卷积的傅里叶变换等于频域傅里叶变换的逐点乘积：

$$
\mathcal{F}\left\{f * g\right\}\left(\omega\right) = \mathcal{F}\left\{f\right\}\left(\omega\right)\cdot\mathcal{F}\left\{g\right\}\left(\omega\right).
$$ {#eq-calc-conv-theorem}
:::

::: proof
首先由托内利定理估算绝对积分：

$$
\begin{aligned}
\int_{-\infty}^{+\infty}\!\!\int_{-\infty}^{+\infty} \left\lvert f\left(\tau\right) g\left(t - \tau\right) \right\rvert\dif t\dif\tau &= \int_{-\infty}^{+\infty}\left\lvert f\left(\tau\right) \right\rvert\left(\int_{-\infty}^{+\infty}\left\lvert g\left(u\right) \right\rvert\dif u\right)\dif\tau \\
  &= \left\lVert f \right\rVert_{L^1}\left\lVert g \right\rVert_{L^1} \\
  &< \infty,
\end{aligned}
$$ {numbered=false}

  故 $f * g \in L^1\left(\RR\right)$ 且满足富比尼@ref(thm-calc-fubini) 交换积分次序的条件。展开定义@ref(eq-calc-fourier)并令 $u = t - \tau$：

$$
\begin{aligned}
\mathcal{F}\left\{f * g\right\}\left(\omega\right)
    &= \int_{-\infty}^{+\infty} \left(\int_{-\infty}^{+\infty} f\left(\tau\right) g\left(t - \tau\right)\dif\tau\right) \mathrm{e}^{-\mathrm{i}\omega t}\dif t \\
    &= \int_{-\infty}^{+\infty} f\left(\tau\right) \mathrm{e}^{-\mathrm{i}\omega\tau}\left(\int_{-\infty}^{+\infty} g\left(t - \tau\right) \mathrm{e}^{-\mathrm{i}\omega\left(t - \tau\right)}\dif t\right)\dif\tau \\
    &= \left(\int_{-\infty}^{+\infty} f\left(\tau\right) \mathrm{e}^{-\mathrm{i}\omega\tau}\dif\tau\right)\left(\int_{-\infty}^{+\infty} g\left(u\right) \mathrm{e}^{-\mathrm{i}\omega u}\dif u\right)
    = \hat{f}\left(\omega\right)\hat{g}\left(\omega\right).
\end{aligned}
$$ {numbered=false}
:::

### 拉普拉斯变换与现代积分变换谱系

对于仅定义在半轴 $\left[0, +\infty\right)$ 上且允许呈指数增长的因果信号（如控制系统输入与微分方程初值问题），傅里叶积分可能发散。引入实部衰减因子 $\mathrm{e}^{-\sigma t}$ 构成复频率 $s = \sigma + \mathrm{i}\omega$，即得拉普拉斯变换。

::: definition {#def-calc-laplace-transform title="单边拉普拉斯变换（Laplace Transform）"}
设函数 $f$ 在 $\left[0, +\infty\right)$ 上分段连续且具有指数增长阶 $\left\lvert f\left(t\right) \right\rvert \leq M \mathrm{e}^{c t}$，其拉普拉斯变换定义为

$$
F\left(s\right) = \mathcal{L}\left\{f\left(t\right)\right\} = \int_0^{+\infty} f\left(t\right) \mathrm{e}^{-s t}\dif t \qquad \left(\operatorname{Re}\left(s\right) > c\right).
$$ {#eq-calc-laplace}
:::

对导函数施用分部积分 @ref(eq-calc-ibp)并利用 $\displaystyle \lim_{t \to +\infty} f\left(t\right) \mathrm{e}^{-s t} = 0$，立得其核心微分性质：

$$
\mathcal{L}\left\{f'\left(t\right)\right\} = s F\left(s\right) - f\left(0\right), \qquad \mathcal{L}\left\{f''\left(t\right)\right\} = s^2 F\left(s\right) - s f\left(0\right) - f'\left(0\right).
$$ {#eq-calc-laplace-deriv}

这一性质直接将带初始条件的常系数线性微分方程转化为关于 $F\left(s\right)$ 的有理代数方程，经部分分式分解与查表逆变换即可一步求得特解。

除连续傅里叶与拉普拉斯变换外，数字计算、多尺度信号分析与几何物理领域还发展出丰富的离散与广义变换工具，扼要列于@ref(tab-calc-other-transforms)。

::: table {#tab-calc-other-transforms caption="工程与现代分析中常用的其他重要变换工具"}
| **变换名称** | **简称 / 英文** | **核心用途与数学特点** |
| --- | --- | --- |
| 离散与快速傅里叶变换 | DFT / FFT | 有限长离散信号频谱分析，FFT 将复杂度由 $O\left(N^2\right)$ 降至 $O\left(N\log N\right)$ |
| 离散余弦变换 | DCT | 实值偶延拓频域基，构成 JPEG 等图像与视频压缩核心 |
| 短时傅里叶与小波变换 | STFT / Wavelet | 克服全局傅里叶无时间定位的局限，实现多尺度时频局部分析 |
| $Z$-变换 | $Z$-Transform | 拉普拉斯变换的离散时间对应，用于数字滤波器与递推系统分析 |
| 希尔伯特与汉克尔变换 | Hilbert / Hankel | 分别用于解析信号相位构造及二维/高维径向对称问题 |
| 球谐函数展开 | Spherical Harmonics | 球面 $S^2$ 上拉普拉斯算子的正交特征函数基，用于量子力学与光照渲染 |
:::
