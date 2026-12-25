---
id: ch-mt-product-lp
title: "乘积测度、多重积分与 Lp 空间"
---

# 乘积测度、多重积分与 Lp 空间

从一维积分迈向高维多重积分与无限维函数空间，是测度论走向分析学核心腹地的关键跨越。本章由两大主题构成：前半部分构造乘积测度空间，系统阐明 Tonelli 定理、Fubini 定理、推前测度与高维变量替换公式，并延伸至动力系统中的测度保持变换[@folland-real; @billingsley-pm]；后半部分全面建立勒贝格函数空间 $L^p\left(\mu\right)$ 的范数理论、经典积分不等式（Young、Hölder、Minkowski 与 Jensen 不等式）、Banach 完备性（Riesz–Fischer 定理）、Hilbert 正交结构、对偶空间刻画以及超越控制收敛定理的一致可积性与 Vitali 收敛定理[@stein-shakarchi-real; @durrett-probability]。

## 乘积测度与 Fubini–Tonelli 定理 {#sec-mt-product-fubini}

### 乘积 sigma-代数、乘积测度与截面

::: definition {#def-mt-product-measure title="乘积 $\\sigma$-代数与乘积测度"}
设 $\left(X, \mathcal{F}\right)$ 与 $\left(Y, \mathcal{G}\right)$ 为两个可测空间。称 $A \times B$（$A \in \mathcal{F},\ B \in \mathcal{G}$）为可测矩形，由全体可测矩形生成的 $\sigma$-代数称为乘积 $\sigma$-代数（Product $\sigma$-Algebra）：

$$
\mathcal{F} \otimes \mathcal{G} \coloneqq \sigma\bigl(\left\{A \times B \mid A \in \mathcal{F},\ B \in \mathcal{G}\right\}\bigr).
$$ {#eq-mt-product-sigma}

  进一步，设 $\left(X, \mathcal{F}, \mu\right)$ 与 $\left(Y, \mathcal{G}, \nu\right)$ 为两个 $\sigma$-有限测度空间。则在 $\left(X \times Y, \mathcal{F} \otimes \mathcal{G}\right)$ 上存在唯一的测度 $\mu \otimes \nu$（称为乘积测度，Product Measure），使得对一切可测矩形 $A \times B$ 满足

$$
\left(\mu \otimes \nu\right)\left(A \times B\right) = \mu\left(A\right) \nu\left(B\right)
$$ {#eq-mt-product-measure}

  （约定 $0 \cdot \infty = 0$）。
:::

由于可分度量空间的乘积拓扑具有可数开矩形基，在欧氏空间中有 $\mathcal{B}\left(\RR^2\right) = \mathcal{B}\left(\RR\right) \otimes \mathcal{B}\left(\RR\right)$，且二维勒贝格测度 $\lambda^2$ 恰好是一维 Borel 长度测度乘积 $\lambda\big|_{\mathcal{B}\left(\RR\right)} \otimes \lambda\big|_{\mathcal{B}\left(\RR\right)}$ 的完备化。

为将高维测度归约为低维切片，对任意子集 $E \subseteq X \times Y$ 及函数 $f \colon X \times Y \to \overline{\RR}$，分别定义其 $x$-截面与 $y$-截面（Sections）：

$$
E_x \coloneqq \left\{y \in Y \mid \left(x, y\right) \in E\right\}, \qquad
  E^y \coloneqq \left\{x \in X \mid \left(x, y\right) \in E\right\},
$$ {numbered=false}

以及截面函数 $f_x\left(y\right) \coloneqq f\left(x, y\right)$ 与 $f^y\left(x\right) \coloneqq f\left(x, y\right)$。借助单调类定理（@ref(thm-mt-monotone-class)）可证：若 $E \in \mathcal{F} \otimes \mathcal{G}$，则对每个 $x \in X$ 有 $E_x \in \mathcal{G}$、对每个 $y \in Y$ 有 $E^y \in \mathcal{F}$；在 $\sigma$-有限前提下，切片测度函数 $x \mapsto \nu\left(E_x\right)$ 与 $y \mapsto \mu\left(E^y\right)$ 分别 $\mathcal{F}$-可测与 $\mathcal{G}$-可测，且满足切片体积公式

$$
\left(\mu \otimes \nu\right)\left(E\right) = \int_X \nu\left(E_x\right) \dif\mu\left(x\right) = \int_Y \mu\left(E^y\right) \dif\nu\left(y\right).
$$ {#eq-mt-cavalieri}

### Tonelli 定理与 Fubini 定理

由截面体积公@ref(eq-mt-cavalieri)出发，经由简单函数与单调收敛定理，立即导出多重积分化累次积分的两大基石定理[@folland-real; @stein-shakarchi-real]。

::: theorem {#thm-mt-fubini-tonelli title="Tonelli 定理与 Fubini 定理"}
设 $\left(X, \mathcal{F}, \mu\right)$ 与 $\left(Y, \mathcal{G}, \nu\right)$ 为 $\sigma$-有限测度空间，$f \colon X \times Y \to \overline{\RR}$（或 $\CC$）为 $\mathcal{F} \otimes \mathcal{G}$-可测函数。

1. （Tonelli 定理）若 $f \geq 0$，则 $\displaystyle x \mapsto \int_Y f\left(x, y\right) \dif\nu\left(y\right)$ 为 $\mathcal{F}$-可测，$\displaystyle y \mapsto \int_X f\left(x, y\right) \dif\mu\left(x\right)$ 为 $\mathcal{G}$-可测，且（两侧均允许取 $+\infty$）：

$$
\begin{aligned}
\int_{X \times Y} f \dif\left(\mu \otimes \nu\right) &= \int_X \left(\int_Y f\left(x, y\right) \dif\nu\left(y\right)\right) \dif\mu\left(x\right) \\
  &= \int_Y \left(\int_X f\left(x, y\right) \dif\mu\left(x\right)\right) \dif\nu\left(y\right).
\end{aligned}
$$ {#eq-mt-tonelli}

2. （Fubini 定理）若 $f \in L^1\left(\mu \otimes \nu\right)$（即 $\displaystyle \int_{X \times Y} \left\lvert f \right\rvert \dif\left(\mu \otimes \nu\right) < \infty$），则对 $\mu$-a.e. 的 $x$ 有 $f_x \in L^1\left(\nu\right)$、对 $\nu$-a.e. 的 $y$ 有 $f^y \in L^1\left(\mu\right)$，相应的内层积分函数分别属于 $L^1\left(\mu\right)$ 与 $L^1\left(\nu\right)$，且@ref(eq-mt-tonelli)在有限值意义下成立。
:::

实战中通常先对非负函数 $\left\lvert f \right\rvert$ 应用 Tonelli 定理计算任一累次积分以验证 $\displaystyle \int_{X \times Y} \left\lvert f \right\rvert \dif\left(\mu \otimes \nu\right) < \infty$，再调用 Fubini 定理合法交换 $f$ 的积分次序。@ref(tab-mt-fubini-vs-tonelli) 概括了二者的适用边界。

::: table {#tab-mt-fubini-vs-tonelli caption="Tonelli 定理与 Fubini 定理的条件与结论对比"}
| **定理** | **函数条件（$\sigma$-有限空间）** | **结论特点** |
| --- | --- | --- |
| Tonelli 定理 | 非负 $\mathcal{F} \otimes \mathcal{G}$-可测函数 $f \geq 0$ | 必可交换次序，积分值允许为 $+\infty$ |
| Fubini 定理 | 绝对可积函数 $f \in L^1\left(\mu \otimes \nu\right)$ | 积分有限，两累次积分几乎处处有定义且相等 |
:::

::: example {#exa-mt-fubini-counter title="Fubini 定理绝对可积条件不可省略"}
在单位开正方形 $\left(0, 1\right)^2$ 上考虑 $f\left(x, y\right) = \left(x^2 - y^2\right) / \left(x^2 + y^2\right)^2$。注意到 $\frac{\partial }{\partial y}\bigl(y / \left(x^2 + y^2\right)\bigr) = \left(x^2 - y^2\right) / \left(x^2 + y^2\right)^2$，直接计算两个累次积分得

$$
\begin{aligned}
\int_0^1 \left(\int_0^1 f\left(x, y\right) \dif y\right) \dif x &= \int_0^1 \frac{1}{1 + x^2} \dif x = \frac{\pi}{4}, \\
\int_0^1 \left(\int_0^1 f\left(x, y\right) \dif x\right) \dif y &= -\int_0^1 \frac{1}{1 + y^2} \dif y = -\frac{\pi}{4}.
\end{aligned}
$$ {numbered=false}

  两个有限累次积分并不相等，原因恰在于 $\displaystyle \int_{\left(0, 1\right)^2} \left\lvert f\left(x, y\right) \right\rvert \dif x \dif y = +\infty$，不满足 Fubini 定理的绝对可积前提。
:::

### 推前测度、变量替换公式与测度保持变换

::: definition {#def-mt-pushforward title="推前测度与测度保持变换"}
设 $T \colon \left(X, \mathcal{F}\right) \to \left(Y, \mathcal{G}\right)$ 为可测映射，$\mu$ 为 $\left(X, \mathcal{F}\right)$ 上的测度。

1. 定义 $Y$ 上的推前测度（Pushforward Measure / 像测度）$T_*\mu \colon \mathcal{G} \to \left[0, +\infty\right]$ 为

$$
\left(T_*\mu\right)\left(B\right) \coloneqq \mu\left(T^{-1}\left(B\right)\right), \qquad \forall B \in \mathcal{G},
$$ {#eq-mt-pushforward}

亦记为 $T_*\mu = \mu \circ T^{-1}$。

2. 当 $\left(Y, \mathcal{G}\right) = \left(X, \mathcal{F}\right)$ 时，若满足 $T_*\mu = \mu$（即对一切 $A \in \mathcal{F}$ 有 $\mu\left(T^{-1}\left(A\right)\right) = \mu\left(A\right)$），则称 $T$ 为测度保持变换（Measure-Preserving Transformation），同时称 $\mu$ 为 $T$ 的不变测度（Invariant Measure）。
:::

对指示函数立即验证 $\displaystyle \int_Y \mathbf{1}_{B} \dif\left(T_*\mu\right) = \mu\left(T^{-1}\left(B\right)\right) = \int_X \left(\mathbf{1}_{B} \circ T\right) \dif\mu$；经由简单函数逼近与单调收敛定理，立得极为一般的推前测度积分公式：对任意非负可测函数或 $T_*\mu$-可积函数 $g \colon Y \to \overline{\RR}$，均有

$$
\int_Y g\left(y\right) \dif\left(T_*\mu\right)\left(y\right) = \int_X g\left(T\left(x\right)\right) \dif\mu\left(x\right).
$$ {#eq-mt-pushforward-int}

在概率论中，随机变量 $X$ 的概率分布即概率测度 $\PP$ 经 $X$ 诱导的推前测度 $X_*\PP$，而@ref(eq-mt-pushforward-int)正是“无意识统计学家法则” $\displaystyle \EE\left[g\left(X\right)\right] = \int_{\RR} g\left(x\right) \dif\left(X_*\PP\right)\left(x\right)$ 的严格测度论表述。在欧氏空间 $\RR^n$ 中，若 $U, V \subseteq \RR^n$ 为开集且 $T \colon U \to V$ 为 $C^1$ 微分同胚，则勒贝格测度下的变量替换公式（Change of Variables）表现为

$$
\int_V f\left(y\right) \dif y = \int_U f\left(T\left(x\right)\right) \left\lvert \det \mathbf{J}_T\left(x\right) \right\rvert \dif x,
$$ {#eq-mt-change-of-var}

其中 $\mathbf{J}_T\left(x\right) = \left[\frac{\partial T_i}{\partial x_j}\left(x\right)\right]$ 为雅可比矩阵，行列式绝对值 $\left\lvert \det \mathbf{J}_T\left(x\right) \right\rvert$ 刻画局部体积缩放因子（如二维极坐标 $x = r\cos\theta, y = r\sin\theta$ 对应 $\dif x \dif y = r \dif r \dif\theta$）。此外，在动力系统与马尔可夫链中，平稳分布满足 $\pi \mathbf{P} = \pi$ 正是概率测度在随机转移演化下保持不变的离散体现。

## Lp 空间与经典积分不等式 {#sec-mt-lp-inequalities}

### Lp 空间与本质上确界

为赋予可测函数空间以严格的范数结构，必须将仅在零测集上不同的函数视作同一元素（否则 $\displaystyle \int_X \left\lvert f \right\rvert^p \dif\mu = 0$ 仅能推出 $f = 0$ $\mu$-a.e. 而非处处为零，破坏范数的正定性）。

::: definition {#def-mt-lp-space title="$L^p$ 空间与 $L^\\infty$ 空间"}
设 $\left(X, \mathcal{F}, \mu\right)$ 为测度空间。

1. 对 $1 \leq p < \infty$，定义 $L^p\left(X, \mathcal{F}, \mu\right)$（简记 $L^p\left(\mu\right)$）为全体满足 $\displaystyle \int_X \left\lvert f \right\rvert^p \dif\mu < \infty$ 的可测函数关于“$\mu$-a.e. 相等”所构成的等价类 $\left[f\right]$ 的集合（通常略去方括号记作 $f$），其 $L^p$ 范数定义为

$$
\left\lVert f \right\rVert_p \coloneqq \left(\int_X \left\lvert f \right\rvert^p \dif\mu\right)^{1 / p}.
$$ {#eq-mt-lp-norm}

2. 对 $p = \infty$，定义可测函数 $f$ 的本质上确界（Essential Supremum）与 $L^\infty$ 范数为

$$
\begin{aligned}
\left\lVert f \right\rVert_\infty &\coloneqq \operatorname{ess\,sup}_{x \in X} \left\lvert f\left(x\right) \right\rvert \\
  &\coloneqq \inf\left\{M \geq 0 \mid \left\lvert f\left(x\right) \right\rvert \leq M\ \mu\text{-a.e.}\right\},
\end{aligned}
$$ {#eq-mt-linf-norm}

称满足 $\left\lVert f \right\rVert_\infty < \infty$ 的等价类全体为本质有界函数空间 $L^\infty\left(X, \mathcal{F}, \mu\right)$。
:::

本质上确界自动忽略零测集上的孤立异常值：例如在 $\left[0, 1\right]$ 上取 $f\left(0\right) = 100$ 而对 $x \in \left(0, 1\right]$ 取 $f\left(x\right) = 1$，则普通上确界 $\sup f = 100$，但 $\left\lVert f \right\rVert_\infty = \operatorname{ess\,sup} f = 1$。@ref(tab-mt-lp-types) 列举了分析与概率论中最常见的五类 $L^p$ 空间，其中序列空间 $\ell^p$ 本质上是自然数集 $\NN$ 配备计数测度所生成的 $L^p$ 空间。

::: table {#tab-mt-lp-types caption="常见 $L^p$ 函数空间与序列空间概览"}
| **空间记号** | **范数有限条件** | **典型应用领域** |
| --- | --- | --- |
| $L^1\left(\mu\right)$ | $\displaystyle \int_X \left\lvert f \right\rvert \dif\mu < \infty$ | 勒贝格可积函数、概率密度、条件期望 |
| $L^2\left(\mu\right)$ | $\displaystyle \int_X \left\lvert f \right\rvert^2 \dif\mu < \infty$ | 希尔伯特空间、方差、傅里叶分析、量子力学 |
| $L^p\left(\mu\right)$ | $\displaystyle \int_X \left\lvert f \right\rvert^p \dif\mu < \infty$（$1 < p < \infty$） | 自反巴拿赫空间、偏微分方程与调和分析 |
| $L^\infty\left(\mu\right)$ | $\operatorname{ess\,sup} \left\lvert f \right\rvert < \infty$ | 本质有界控制、对偶估计、随机控制 |
| $\ell^p$ | $\displaystyle \sum_{n=1}^{\infty} \left\lvert x_n \right\rvert^p < \infty$ | 计数测度特例、离散信号与序列分析 |
:::

### Young、Hölder、Minkowski 与 Jensen 不等式

确立 $L^p$ 成为赋范线性空间的核心在于证明三角不等式（Minkowski 不等式），而其背后的基石是共轭指数下的 Young 不等式与 Hölder 不等式[@folland-real; @rudin-pma]。称 $p, q \in \left[1, \infty\right]$ 为一对共轭指数（Conjugate Exponents），若它们满足 $1 / p + 1 / q = 1$（约定 $1 / \infty = 0$，即 $p = 1$ 与 $q = \infty$ 共轭）。

::: lemma {#lem-mt-young title="Young 不等式"}
设 $1 < p, q < \infty$ 且 $1 / p + 1 / q = 1$。则对任意非负实数 $a, b \geq 0$，均有

$$
ab \leq \frac{a^p}{p} + \frac{b^q}{q},
$$ {#eq-mt-young}

  等号成立当且仅当 $a^p = b^q$。
:::

::: proof
若 $a = 0$ 或 $b = 0$ 则显然成立。当 $a, b > 0$ 时，由自然对数函数的严格凹性得

$$
\ln\left(ab\right) = \frac{1}{p}\ln\left(a^p\right) + \frac{1}{q}\ln\left(b^q\right) \leq \ln\left(\frac{a^p}{p} + \frac{b^q}{q}\right),
$$ {numbered=false}

  两边取指数即得@ref(eq-mt-young)，且等号当且仅当 $a^p = b^q$ 时成立。
:::

::: theorem {#thm-mt-holder-minkowski title="Hölder 不等式与 Minkowski 不等式"}
设 $p, q \in \left[1, \infty\right]$ 满足 $1 / p + 1 / q = 1$，$f, g$ 为 $\left(X, \mathcal{F}, \mu\right)$ 上的可测函数。

1. （Hölder 不等式）若 $f \in L^p\left(\mu\right)$ 且 $g \in L^q\left(\mu\right)$，则 $fg \in L^1\left(\mu\right)$ 且

$$
\int_X \left\lvert fg \right\rvert \dif\mu \leq \left\lVert f \right\rVert_p \left\lVert g \right\rVert_q.
$$ {#eq-mt-holder}

特别地，当 $p = q = 2$ 时退化为 Cauchy–Schwarz 不等式 $\displaystyle \left\lvert \int_X fg \dif\mu \right\rvert \leq \left\lVert f \right\rVert_2 \left\lVert g \right\rVert_2$。

2. （Minkowski 不等式）对任意 $1 \leq p \leq \infty$ 与 $f, g \in L^p\left(\mu\right)$，均有 $f + g \in L^p\left(\mu\right)$ 且

$$
\left\lVert f + g \right\rVert_p \leq \left\lVert f \right\rVert_p + \left\lVert g \right\rVert_p.
$$ {#eq-mt-minkowski}
:::

::: proof
对 (1)，端点情形 $p = 1, q = \infty$ 由 $\left\lvert f\left(x\right) g\left(x\right) \right\rvert \leq \left\lvert f\left(x\right) \right\rvert \left\lVert g \right\rVert_\infty$ $\mu$-a.e. 两边积分立得。对 $1 < p < \infty$，若 $\left\lVert f \right\rVert_p = 0$ 或 $\left\lVert g \right\rVert_q = 0$，则 $fg = 0$ $\mu$-a.e.，不等式平凡成立。否则令 $a = \left\lvert f\left(x\right) \right\rvert / \left\lVert f \right\rVert_p$、$b = \left\lvert g\left(x\right) \right\rvert / \left\lVert g \right\rVert_q$ 代入@ref(lem-mt-young) 得

$$
\frac{\left\lvert f\left(x\right) g\left(x\right) \right\rvert}{\left\lVert f \right\rVert_p \left\lVert g \right\rVert_q} \leq \frac{1}{p} \frac{\left\lvert f\left(x\right) \right\rvert^p}{\left\lVert f \right\rVert_p^p} + \frac{1}{q} \frac{\left\lvert g\left(x\right) \right\rvert^q}{\left\lVert g \right\rVert_q^q}.
$$ {numbered=false}

  两边关于 $\mu$ 积分，右侧恰等于 $1 / p + 1 / q = 1$，乘以 $\left\lVert f \right\rVert_p \left\lVert g \right\rVert_q$ 即得 @ref(eq-mt-holder)。

  对 (2)，$p = 1$ 与 $p = \infty$ 直接由实数三角不等式得出。当 $1 < p < \infty$ 时，由 $\left\lvert f + g \right\rvert^p \leq 2^p \left(\left\lvert f \right\rvert^p + \left\lvert g \right\rvert^p\right)$ 知 $f + g \in L^p\left(\mu\right)$。若 $\left\lVert f + g \right\rVert_p = 0$ 则平凡；否则利用 $\left\lvert f + g \right\rvert^p \leq \left(\left\lvert f \right\rvert + \left\lvert g \right\rvert\right) \left\lvert f + g \right\rvert^{p-1}$ 并对右侧两项分别应用 Hölder 不等式（注意 $\left(p - 1\right) q = p$）：

$$
\begin{aligned}
\int_X \left\lvert f + g \right\rvert^p \dif\mu &\leq \left(\left\lVert f \right\rVert_p + \left\lVert g \right\rVert_p\right) \left(\int_X \left\lvert f + g \right\rvert^{\left(p-1\right) q} \dif\mu\right)^{1 / q} \\
  &= \left(\left\lVert f \right\rVert_p + \left\lVert g \right\rVert_p\right) \left\lVert f + g \right\rVert_p^{p / q}.
\end{aligned}
$$ {numbered=false}

  两边除以 $\left\lVert f + g \right\rVert_p^{p / q}$ 并利用 $p - p / q = 1$ 即证得@ref(eq-mt-minkowski)。
:::

需要指出，当 $0 < p < 1$ 时虽仍可定义集合 $L^p\left(\mu\right)$，但@ref(eq-mt-lp-norm)不再满足三角不等式，仅构成拟范数（Quasi-norm）。此外，在概率测度空间上，凸函数与积分的交换遵循詹森不等式。

::: theorem {#thm-mt-jensen title="詹森不等式（Jensen's Inequality）"}
设 $\left(X, \mathcal{F}, \mu\right)$ 为概率测度空间（$\mu\left(X\right) = 1$），$f \in L^1\left(\mu\right)$ 为实值函数，$\varphi \colon \RR \to \RR$ 为凸函数。若 $\varphi \circ f \in L^1\left(\mu\right)$（或在非负意义下积分存在），则

$$
\varphi\left(\int_X f \dif\mu\right) \leq \int_X \varphi\left(f\right) \dif\mu.
$$ {#eq-mt-jensen}
:::

::: proof
记 $\displaystyle c \coloneqq \int_X f \dif\mu \in \RR$。由凸函数的支撑线性质，存在斜率 $k \in \RR$（次梯度），使得对一切 $t \in \RR$ 有 $\varphi\left(t\right) \geq \varphi\left(c\right) + k\left(t - c\right)$。令 $t = f\left(x\right)$ 并对两侧关于概率测度 $\mu$ 积分，利用 $\mu\left(X\right) = 1$ 与 $\displaystyle \int_X \left(f - c\right) \dif\mu = 0$，即得 $\displaystyle \int_X \varphi\left(f\right) \dif\mu \geq \varphi\left(c\right)$。
:::

在概率论中，@ref(eq-mt-jensen)写作 $\varphi\left(\EE\left[X\right]\right) \leq \EE\left[\varphi\left(X\right)\right]$；取 $\varphi\left(t\right) = t^2$ 立得 $\left(\EE\left[X\right]\right)^2 \leq \EE\left[X^2\right]$，即方差非负 $\operatorname{Var}\left(X\right) \geq 0$。

### 有限测度空间上的 Lp 包含关系

若测度空间有限（$\mu\left(X\right) < \infty$）且 $1 \leq p < q \leq \infty$，则必有包含关系 $L^q\left(\mu\right) \subseteq L^p\left(\mu\right)$ 及范数控制

$$
\left\lVert f \right\rVert_p \leq \mu\left(X\right)^{1 / p - 1 / q} \left\lVert f \right\rVert_q.
$$ {#eq-mt-lp-inclusion}

事实上，当 $q < \infty$ 时对 $\left\lvert f \right\rvert^p$ 与常数 $1$ 施加共轭指数 $r = q / p$ 与 $r' = q / \left(q - p\right)$ 的 Hölder 不等式即得 $\displaystyle \int \left\lvert f \right\rvert^p \dif\mu \leq \bigl(\int \left\lvert f \right\rvert^q \dif\mu\bigr)^{p / q} \mu\left(X\right)^{1 - p / q}$，两边取 $p$ 次方根即证；$q = \infty$ 情形直接由 $\left\lvert f \right\rvert \leq \left\lVert f \right\rVert_\infty$ $\mu$-a.e. 积分可得。特别地，在概率空间上 $\left\lVert X \right\rVert_p$ 关于 $p$ 单调不减，高阶矩有限必蕴含低阶矩有限。然而在无限测度空间中不存在普遍包含关系：例如 $f\left(x\right) = x^{-1} \mathbf{1}_{\left[1, \infty\right)}\left(x\right)$ 属于 $L^2\left(\RR\right) \setminus L^1\left(\RR\right)$，而 $g\left(x\right) = x^{-1 / 2} \mathbf{1}_{\left(0, 1\right)}\left(x\right)$ 属于 $L^1\left(\RR\right) \setminus L^2\left(\RR\right)$。

## 完备性、对偶性与一致可积性 {#sec-mt-lp-completeness}

### Riesz–Fischer 定理与 L2 希尔伯特空间

由 Minkowski 不等式知 $\left(L^p\left(\mu\right), \left\lVert \cdot \right\rVert_p\right)$ 是赋范向量空间。经典黎曼可积函数空间在 $L^p$ 范数下并不完备，而勒贝格函数空间则克服了这一根本缺陷，成为完备的 Banach 空间。

::: theorem {#thm-mt-riesz-fischer title="Riesz–Fischer 定理"}
对任意测度空间 $\left(X, \mathcal{F}, \mu\right)$ 与任意 $1 \leq p \leq \infty$，空间 $L^p\left(X, \mathcal{F}, \mu\right)$ 都是 Banach 空间（即每个柯西序列均在 $L^p$ 范数下收敛于空间内某个元素）。
:::

::: proof
先证 $1 \leq p < \infty$。设 $\left\{f_n\right\}$ 是 $L^p\left(\mu\right)$ 中的柯西序列，则可严格递增选取子列指标 $\left\{n_k\right\}_{k=1}^{\infty}$ 使得 $\left\lVert f_{n_{k+1}} - f_{n_k} \right\rVert_p \leq 2^{-k}$。定义单调递增的非负函数列 $\displaystyle g_m \coloneqq \sum_{k=1}^{m} \left\lvert f_{n_{k+1}} - f_{n_k} \right\rvert$ 及其极限 $\displaystyle g \coloneqq \sum_{k=1}^{\infty} \left\lvert f_{n_{k+1}} - f_{n_k} \right\rvert$。由 Minkowski 不等式，$\displaystyle \left\lVert g_m \right\rVert_p \leq \sum_{k=1}^{m} 2^{-k} < 1$；对 $g_m^p \uparrow g^p$ 应用单调收敛@ref(thm-mt-mct) 得 $\left\lVert g \right\rVert_p \leq 1 < \infty$，故 $g\left(x\right) < \infty$ $\mu$-a.e.。从而级数 $\displaystyle f_{n_1}\left(x\right) + \sum_{k=1}^{\infty} \left(f_{n_{k+1}}\left(x\right) - f_{n_k}\left(x\right)\right)$ 在几乎处处绝对收敛于某可测函数 $f\left(x\right)$（在零测集上置为 $0$），即 $f_{n_k} \to f$ $\mu$-a.e.。进一步，对一切 $k$ 有 $\left\lvert f_{n_k} - f \right\rvert \leq g \in L^p\left(\mu\right)$，因此 $\left\lvert f_{n_k} - f \right\rvert^p \leq g^p \in L^1\left(\mu\right)$；应用控制收敛@ref(thm-mt-dct) 得 $\left\lVert f_{n_k} - f \right\rVert_p \to 0$，且 $f \in L^p\left(\mu\right)$。最后，一个存在收敛子列的柯西序列自身必收敛于同一极限，故 $\left\lVert f_n - f \right\rVert_p \to 0$。

  对于 $p = \infty$，设 $\left\{f_n\right\}$ 为 $L^\infty$ 柯西列。对每对 $m, n$ 存在零测集 $N_{m, n}$ 使 $N_{m, n}^c$ 上 $\left\lvert f_m - f_n \right\rvert \leq \left\lVert f_m - f_n \right\rVert_\infty$，且对每个 $n$ 存在零测集 $M_n$ 使 $M_n^c$ 上 $\left\lvert f_n \right\rvert \leq \left\lVert f_n \right\rVert_\infty$。记 $\displaystyle N \coloneqq \bigl(\bigcup_{m, n} N_{m, n}\bigr) \cup \bigl(\bigcup_n M_n\bigr)$，则 $\mu\left(N\right) = 0$，且 $\left\{f_n\right\}$ 在 $X \setminus N$ 上一致柯西，从而一致收敛于有界可测函数 $f$（在 $N$ 上置 $0$），即 $\left\lVert f_n - f \right\rVert_\infty \to 0$。
:::

在 $p = 2$ 时，复值（或实值）空间 $L^2\left(\mu\right)$ 不仅完备，还装备有内积结构

$$
\left\langle f, g \right\rangle \coloneqq \int_X f\left(x\right) \overline{g\left(x\right)} \dif\mu\left(x\right), \qquad \left\lVert f \right\rVert_2 = \sqrt{\left\langle f, f \right\rangle},
$$ {#eq-mt-l2-inner}

因而构成希尔伯特空间（Hilbert Space）。希尔伯特空间中的正交投影定理表明：对任意闭线性子空间 $V \subseteq L^2\left(\mu\right)$ 与任意 $f \in L^2\left(\mu\right)$，存在唯一的正交投影 $P_V f \in V$ 使得 $\left\lVert f - P_V f \right\rVert_2 = \min_{h \in V} \left\lVert f - h \right\rVert_2$，且残差满足正交条件 $f - P_V f \perp V$。这不仅将傅里叶级数展开置于严格几何框架之下，更是@ref(ch-mt-signed-diff-apps)证明条件期望与 Radon–Nikodym 定理的核心武器。

### Lp 空间的对偶刻画

由 Hölder 不等式，若 $1 / p + 1 / q = 1$，则每个 $g \in L^q\left(\mu\right)$ 均可诱导 $L^p\left(\mu\right)$ 上的有界线性泛函

$$
T_g\left(f\right) \coloneqq \int_X f g \dif\mu, \qquad \left\lVert T_g \right\rVert \leq \left\lVert g \right\rVert_q.
$$ {#eq-mt-lp-dual}

在 $\sigma$-有限测度空间上，Riesz 表示定理的 $L^p$ 版本确立了上述对应对一切 $1 \leq p < \infty$ 均为等距同构[@folland-real]：

$$
\left(L^p\left(\mu\right)\right)^* \cong L^q\left(\mu\right) \qquad \left(1 \leq p < \infty,\ \frac{1}{p} + \frac{1}{q} = 1\right).
$$ {numbered=false}

由此推知，当 $1 < p < \infty$ 时 $L^p\left(\mu\right)$ 是自反巴拿赫空间（Reflexive Space，即 $\left(L^p\right)^{**} \cong L^p$）。但需特别留意端点情形：当 $p = \infty$ 时，在一般无限维测度空间上 $\left(L^\infty\left(\mu\right)\right)^* \not\cong L^1\left(\mu\right)$，其对偶空间严格大于 $L^1\left(\mu\right)$（包含仅有限可加的有界集合函数）；同理 $L^1\left(\mu\right)$ 与 $L^\infty\left(\mu\right)$ 一般均非自反空间。

### 一致可积性与 Vitali 收敛定理

控制收敛定理要求存在单一控制函数 $g \in L^1\left(\mu\right)$ 逐点压制整个序列，这一充分条件在概率论与鞅论中往往过于严格。寻求有限测度空间上“依测度收敛推出 $L^1$ 收敛”的精确充要条件，自然引出一致可积性。

::: definition {#def-mt-ui title="一致可积性（Uniform Integrability）"}
测度空间 $\left(X, \mathcal{F}, \mu\right)$ 上的一族可测函数 $\mathcal{H} \subseteq L^1\left(\mu\right)$ 称为一致可积（Uniformly Integrable，简记 UI）的，如果大值尾部积分可被一致控制，即

$$
\lim_{K \to \infty} \sup_{f \in \mathcal{H}} \int_{\left\{\left\lvert f \right\rvert > K\right\}} \left\lvert f \right\rvert \dif\mu = 0.
$$ {#eq-mt-ui}
:::

需要注意，$L^1$ 有界并不蕴含一致可积：尖峰函数列 $f_n = n \mathbf{1}_{\left(0, 1 / n\right)}$ 在 $\left[0, 1\right]$ 上恒有 $\left\lVert f_n \right\rVert_1 = 1$，但对任意 $K > 0$，只要 $n > K$ 就有 $\displaystyle \int_{\left\{\left\lvert f_n \right\rvert > K\right\}} \left\lvert f_n \right\rvert \dif\lambda = 1$，故不一致可积。反之，在有限测度空间上，检验一致可积性有两项极为常用的充分判据：(i) 被单个可积函数控制（$\left\lvert f \right\rvert \leq g \in L^1$）；(ii) 存在 $p > 1$ 使高阶矩一致有界（$\displaystyle \sup_{f \in \mathcal{H}} \int_X \left\lvert f \right\rvert^p \dif\mu \leq C < \infty$），其证明显然，因 $\displaystyle \int_{\left\{\left\lvert f \right\rvert > K\right\}} \left\lvert f \right\rvert \dif\mu \leq K^{1 - p} \int_X \left\lvert f \right\rvert^p \dif\mu \leq C K^{1 - p} \to 0$。

::: theorem {#thm-mt-vitali-conv title="Vitali 收敛定理"}
设 $\left(X, \mathcal{F}, \mu\right)$ 为有限测度空间（$\mu\left(X\right) < \infty$），$\left\{f_n\right\}_{n=1}^{\infty} \subseteq L^1\left(\mu\right)$，$f$ 为有限实值可测函数。则 $\left\lVert f_n - f \right\rVert_1 \to 0$（从而 $f \in L^1\left(\mu\right)$ 且 $\displaystyle \int_X f_n \dif\mu \to \int_X f \dif\mu$）当且仅当以下两条件同时成立：

1. $f_n \xrightarrow{\mu} f$（依测度收敛）；
2. $\left\{f_n\right\}_{n=1}^{\infty}$ 是一致可积的。
:::

::: proof
此处概述充分性证明。由 $f_n \xrightarrow{\mu} f$ 及 Riesz 子列@ref(thm-mt-riesz-subseq) 可取子列 $f_{n_k} \xrightarrow{\text{a.e.}} f$；由一致可积性与有限测度知 $\sup_n \left\lVert f_n \right\rVert_1 < \infty$，再由 Fatou 引理得 $f \in L^1\left(\mu\right)$。对任意 $K > 0$ 引入截断函数 $\tau_K\left(y\right) \coloneqq \max\left(-K, \min\left(y, K\right)\right)$，则 $\left\lvert \tau_K\left(f_n\right) - \tau_K\left(f\right) \right\rvert \leq \left\lvert f_n - f \right\rvert$ 且被 $2K$ 控制。利用三角不等式：

$$
\int_X \left\lvert f_n - f \right\rvert \dif\mu
    \leq \int_{\left\{\left\lvert f_n \right\rvert > K\right\}} \left\lvert f_n \right\rvert \dif\mu + \int_{\left\{\left\lvert f \right\rvert > K\right\}} \left\lvert f \right\rvert \dif\mu + \int_X \left\lvert \tau_K\left(f_n\right) - \tau_K\left(f\right) \right\rvert \dif\mu.
$$ {numbered=false}

  任给 $\varepsilon > 0$，由 $\left\{f_n\right\}$ 一致可积与 $f \in L^1\left(\mu\right)$，可先选定足够大的 $K$ 使前两项之和对一切 $n$ 均小于 $\varepsilon / 2$。固定此 $K$，将第三项按 $\left\{\left\lvert f_n - f \right\rvert \leq \delta\right\}$ 与 $\left\{\left\lvert f_n - f \right\rvert > \delta\right\}$ 拆分（取 $\delta = \varepsilon / \bigl(4\mu\left(X\right) + 1\bigr)$），得第三项不超过 $\delta\mu\left(X\right) + 2K\mu\left(\left\{\left\lvert f_n - f \right\rvert > \delta\right\}\right)$；由 $f_n \xrightarrow{\mu} f$，当 $n$ 充分大时第三项小于 $\varepsilon / 2$，故 $\left\lVert f_n - f \right\rVert_1 < \varepsilon$。
:::
