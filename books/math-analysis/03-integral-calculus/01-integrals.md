---
id: ch-calc-integrals
title: 一元积分学
---

# 一元积分学

## 一元积分学 {#sec-calc-int1}

### 原函数、不定积分与黎曼定积分

::: definition {#def-calc-antiderivative title="原函数与不定积分"}
若函数 $F$ 在区间 $I$ 上可导且满足 $F'\left(x\right) = f\left(x\right)$，则称 $F$ 是 $f$ 在 $I$ 上的一个原函数（Antiderivative）。由中值定理推论，同一区间上任意两个原函数仅相差一个常数；$f$ 的全体原函数称为其不定积分（Indefinite Integral），记作

$$
\int f\left(x\right)\dif x = F\left(x\right) + C.
$$ {#eq-calc-indef-integral}
:::

常用基本不定积分公式如@ref(tab-calc-basic-integrals)所示（均在对应有效区间上成立）。

::: table {#tab-calc-basic-integrals caption="基本初等函数不定积分公式"}
| **被积函数** | **不定积分** | **被积函数** | **不定积分** |
| --- | --- | --- | --- |
| $x^\alpha\;\left(\alpha \neq -1\right)$ | $\dfrac{x^{\alpha+1}}{\alpha + 1} + C$ | $\sin x$ | $-\cos x + C$ |
| $\dfrac{1}{x}$ | $\ln\left\lvert x \right\rvert + C$ | $\cos x$ | $\sin x + C$ |
| $\mathrm{e}^x$ | $\mathrm{e}^x + C$ | $\sec^2 x$ | $\tan x + C$ |
| $a^x\;\left(a > 0, a \neq 1\right)$ | $\dfrac{a^x}{\ln a} + C$ | $\tan x$ | $-\ln\left\lvert \cos x \right\rvert + C$ |
| $\sec x$ | $\ln\left\lvert \sec x + \tan x \right\rvert + C$ | $\csc x$ | $\ln\left\lvert \csc x - \cot x \right\rvert + C$ |
| $\dfrac{1}{x^2 + a^2}$ | $\dfrac{1}{a}\arctan\dfrac{x}{a} + C$ | $\dfrac{1}{x^2 - a^2}$ | $\dfrac{1}{2a}\ln\left\lvert \dfrac{x - a}{x + a} \right\rvert + C$ |
| $\dfrac{1}{\sqrt{a^2 - x^2}}$ | $\arcsin\dfrac{x}{a} + C$（$a > 0$） | $\dfrac{1}{\sqrt{x^2 \pm a^2}}$ | $\ln\left\lvert x + \sqrt{x^2 \pm a^2} \right\rvert + C$ |
| $\sqrt{a^2 - x^2}$ | $\dfrac{x}{2}\sqrt{a^2 - x^2} + \dfrac{a^2}{2}\arcsin\dfrac{x}{a} + C$ | $\sec x \tan x$ | $\sec x + C$ |
:::

与作为微分逆运算的不定积分不同，定积分是从几何面积与物理累积直接构造的分析对象。

::: definition {#def-calc-riemann-integral title="黎曼和与黎曼定积分"}
设 $f$ 在闭区间 $\left[a, b\right]$ 上有界。对 $\left[a, b\right]$ 的任意划分 $P \colon a = x_0 < x_1 < \dots < x_n = b$，记 $\Delta x_i = x_i - x_{i-1}$、细度 $\left\lVert P \right\rVert = \max_{1 \leq i \leq n} \Delta x_i$，并在每个子区间 $\left[x_{i-1}, x_i\right]$ 上任取采样点 $\xi_i$，构造黎曼和 $\displaystyle S\left(f, P, \xi\right) = \sum_{i=1}^n f\left(\xi_i\right)\Delta x_i$。若存在常数 $I \in \RR$，使得对任意 $\varepsilon > 0$ 存在 $\delta > 0$，当 $\left\lVert P \right\rVert < \delta$ 时无论样本点 $\xi_i$ 如何选取均有 $\left\lvert S\left(f, P, \xi\right) - I \right\rvert < \varepsilon$，则称 $f$ 在 $\left[a, b\right]$ 上黎曼可积（记作 $f \in \mathcal{R}\left(\left[a, b\right]\right)$），称 $I$ 为 $f$ 在 $\left[a, b\right]$ 上的定积分：

$$
\int_a^b f\left(x\right)\dif x = \lim_{\left\lVert P \right\rVert \to 0} \sum_{i=1}^n f\left(\xi_i\right)\Delta x_i.
$$ {#eq-calc-riemann-sum}
:::

借助达布上下和与海涅–康托尔一致连续性@ref(thm-calc-heine-cantor)，易证任意闭区间上的连续函数（乃至仅有有限个间断点的有界函数或单调函数）皆黎曼可积。黎曼积分满足线性性、区间可加性 $\displaystyle \int_a^b = \int_a^c + \int_c^b$ 以及单调保序性（$\displaystyle f \leq g \Rightarrow \int_a^b f \leq \int_a^b g$）。

### 微积分基本定理与积分计算方法

直接用黎曼和定义计算定积分往往极为繁琐；微积分基本定理以惊人的简洁将求面积问题归结为求原函数，完成了微分与积分的大统一[@apostol-calculus]。

::: theorem {#thm-calc-ftc title="微积分基本定理（Fundamental Theorem of Calculus）"}
设函数 $f$ 在闭区间 $\left[a, b\right]$ 上连续，则：

1. 第一基本定理：变上限积分函数

$$
F\left(x\right) = \int_a^x f\left(t\right)\dif t \qquad \left(x \in \left[a, b\right]\right)
$$ {numbered=false}

在 $\left[a, b\right]$ 上处处可导，且满足 $F'\left(x\right) = f\left(x\right)$。

2. 第二基本定理（牛顿–莱布尼茨公式）：若 $G$ 是 $f$ 在 $\left[a, b\right]$ 上的任意一个原函数，则

$$
\int_a^b f\left(x\right)\dif x = G\left(b\right) - G\left(a\right).
$$ {#eq-calc-ftc}
:::

::: proof
第一基本定理：任取 $x \in \left[a, b\right]$ 与非零增量 $h$（使 $x + h \in \left[a, b\right]$）。由积分区间可加性，

$$
\frac{F\left(x + h\right) - F\left(x\right)}{h} - f\left(x\right) = \frac{1}{h} \int_x^{x+h} \left(f\left(t\right) - f\left(x\right)\right)\dif t.
$$ {numbered=false}

  任给 $\varepsilon > 0$，因 $f$ 在 $x$ 连续，存在 $\delta > 0$ 使当 $\left\lvert t - x \right\rvert < \delta$ 时有 $\left\lvert f\left(t\right) - f\left(x\right) \right\rvert < \varepsilon$。故当 $0 < \left\lvert h \right\rvert < \delta$ 时，

$$
\left\lvert \frac{F\left(x + h\right) - F\left(x\right)}{h} - f\left(x\right) \right\rvert \leq \frac{1}{\left\lvert h \right\rvert} \left\lvert \int_x^{x+h} \varepsilon \dif t \right\rvert = \varepsilon,
$$ {numbered=false}

  这说明 $F'\left(x\right) = f\left(x\right)$（端点处对应单侧导数）。

  第二基本定理：因 $F$ 与 $G$ 均为 $f$ 在 $\left[a, b\right]$ 上的原函数，$\left(G - F\right)'\left(x\right) = 0$ 对一切 $x \in \left(a, b\right)$ 成立。由拉格朗日中值@ref(thm-calc-mvt)，存在常数 $C$ 使 $G\left(x\right) - F\left(x\right) \equiv C$。取 $x = a$ 得 $C = G\left(a\right) - F\left(a\right) = G\left(a\right)$；再取 $x = b$ 得

$$
\int_a^b f\left(x\right)\dif x = F\left(b\right) = G\left(b\right) - C = G\left(b\right) - G\left(a\right).
$$ {numbered=false}
:::

将链式法则与乘积求导法则反向代入@ref(thm-calc-ftc)，即得解析计算积分的两大核心公式：

**·** 换元积分法（Substitution）：若 $u = g\left(x\right)$ 在 $\left[a, b\right]$ 上连续可导且 $f$ 连续，则

$$
\int_a^b f\left(g\left(x\right)\right) g'\left(x\right)\dif x = \int_{g\left(a\right)}^{g\left(b\right)} f\left(u\right)\dif u.
$$ {#eq-calc-sub}

**·** 分部积分法（Integration by Parts）：若 $u, v \in C^1\left(\left[a, b\right]\right)$，则

$$
\int_a^b u\left(x\right) v'\left(x\right)\dif x = \left[u\left(x\right) v\left(x\right)\right]_a^b - \int_a^b u'\left(x\right) v\left(x\right)\dif x.
$$ {#eq-calc-ibp}

在此基础上，结合有理函数的部分分式分解（Partial Fraction Decomposition）、根式问题的三角换元（如 $x = a\sin\theta, a\tan\theta, a\sec\theta$）以及下述定积分对称性与递推公式，可大幅简化高次三角函数与对称区间积分的计算。

::: proposition {#prop-calc-symmetry-wallis title="定积分对称性、区间再现公式、积分中值定理与华里士公式"}
1. **奇偶性与周期性**：若 $f$ 在对称区间 $\left[-a, a\right]$ 上连续，则偶函数满足 $\displaystyle \int_{-a}^{a} f\left(x\right)\dif x = 2\int_0^a f\left(x\right)\dif x$，奇函数积分为 $0$；若 $f$ 以 $T$ 为周期，则对任意 $a \in \RR$ 有 $\displaystyle \int_a^{a+T} f\left(x\right)\dif x = \int_0^T f\left(x\right)\dif x$。
2. **区间再现公式（King's Rule）**：作代换 $t = a + b - x$ 立得 $\displaystyle \int_a^b f\left(x\right)\dif x = \int_a^b f\left(a + b - x\right)\dif x$，常用推论为 $\displaystyle \int_0^\pi x f\left(\sin x\right)\dif x = \frac{\pi}{2}\int_0^\pi f\left(\sin x\right)\dif x$。
3. **积分第一中值定理**：若 $f, g \in C\left(\left[a, b\right]\right)$ 且 $g\left(x\right)$ 在 $\left[a, b\right]$ 上不变号，则存在 $\xi \in \left[a, b\right]$ 使 $\displaystyle \int_a^b f\left(x\right)g\left(x\right)\dif x = f\left(\xi\right)\int_a^b g\left(x\right)\dif x$（特别取 $g \equiv 1$ 得 $\displaystyle \int_a^b f\left(x\right)\dif x = f\left(\xi\right)\left(b - a\right)$）。
4. **华里士公式（Wallis / 点火公式）**：对任意正整数 $n \geq 1$，由分部积分递推 $I_n = \frac{n - 1}{n}I_{n-2}$ 得

$$
\int_0^{\pi/2} \sin^n x \dif x = \int_0^{\pi/2} \cos^n x \dif x =
\begin{cases}
  \dfrac{\left(n - 1\right)!!}{n!!} \cdot \dfrac{\pi}{2}, & n \text{ 为偶数}, \\[8pt]
  \dfrac{\left(n - 1\right)!!}{n!!}, & n \text{ 为奇数}.
\end{cases}
$$ {#eq-calc-wallis}
:::

::: example {#ex-calc-ftc title="牛顿–莱布尼茨公式与分部积分"}
直接应用@ref(eq-calc-ftc)得 $\displaystyle \int_0^2 x^2 \dif x = \left[x^3 / 3\right]_0^2 = 8 / 3$。对于 $\displaystyle \int_1^{\mathrm{e}} \ln x \dif x$，取 $u = \ln x, \mathrm{d}v = \mathrm{d}x$，由分部积分 @ref(eq-calc-ibp)得

$$
\int_1^{\mathrm{e}} \ln x \dif x = \left[x \ln x\right]_1^{\mathrm{e}} - \int_1^{\mathrm{e}} x \cdot \frac{1}{x}\dif x = \mathrm{e} - \left(\mathrm{e} - 1\right) = 1.
$$ {numbered=false}
:::

### 反常积分与定积分的几何物理应用

黎曼定积分要求区间有限且被积函数有界；若打破这两项限制，则需通过极限定义反常积分（Improper Integral）。

::: definition {#def-calc-improper-integral title="两类反常积分"}
1. 无穷区间反常积分：若 $f$ 在任意有限闭区间 $\left[a, b\right]$（$b > a$）上可积，定义

$$
\int_a^{+\infty} f\left(x\right)\dif x = \lim_{b \to +\infty} \int_a^b f\left(x\right)\dif x.
$$ {#eq-calc-improper-int}

当右侧极限有限存在时称积分收敛，否则称发散。双侧无穷积分 $\displaystyle \int_{-\infty}^{+\infty} f\left(x\right)\dif x$ 收敛要求拆分为 $\displaystyle \int_{-\infty}^c + \int_c^{+\infty}$ 后两者各自独立收敛。

2. 无界函数反常积分（瑕积分）：若 $f$ 在 $x = a$ 的右邻域无界而在任意 $\left[a + \varepsilon, b\right]$ 上可积，定义 $\displaystyle \int_a^b f\left(x\right)\dif x = \lim_{\varepsilon \to 0^+} \int_{a+\varepsilon}^b f\left(x\right)\dif x$。
:::

两类基准 $p$-积分提供了比较判别法最常用的标尺：

$$
\int_1^{+\infty} \frac{\mathrm{d}x}{x^p} \text{ 收敛} \iff p > 1, \qquad
  \int_0^1 \frac{\mathrm{d}x}{x^p} \text{ 收敛} \iff p < 1.
$$ {numbered=false}

若 $\displaystyle \int_a^{+\infty} \left\lvert f\left(x\right) \right\rvert\dif x$ 收敛，称原积分绝对收敛（绝对收敛必蕴含收敛）；若原积分收敛但绝对值积分发散（如狄利克雷积分 $\displaystyle \int_0^{+\infty} \frac{\sin x}{x}\dif x = \frac{\pi}{2}$），则称条件收敛。当奇点位于区间内部且普通反常积分发散时，有时采用对称挖去奇点邻域的极限 $\displaystyle \lim_{\varepsilon \to 0^+} \left(\int_a^{c-\varepsilon} + \int_{c+\varepsilon}^b\right) f\left(x\right)\dif x$，称为柯西主值（Cauchy Principal Value）。

最后，将微元思想（把整体分割为无穷小局部后积分求和）应用于几何与物理问题，立得@ref(tab-calc-int-apps)中的经典公式。

::: table {#tab-calc-int-apps caption="一元定积分的核心几何、物理与概率应用"}
| **应用问题** | **积分计算公式** |
| --- | --- |
| 两曲线 $f, g$ 围成的平面面积 | $\displaystyle A = \int_a^b \left\lvert f\left(x\right) - g\left(x\right) \right\rvert\dif x$ |
| 绕 $x$ 轴旋转体体积（圆盘法） | $\displaystyle V = \pi \int_a^b f\left(x\right)^2 \dif x$ |
| 绕 $y$ 轴旋转体体积（圆柱壳法，$a \geq 0$） | $\displaystyle V = 2\pi \int_a^b x \left\lvert f\left(x\right) \right\rvert\dif x$ |
| 光滑曲线 $y = f\left(x\right)$ 的弧长 | $\displaystyle L = \int_a^b \sqrt{1 + f'\left(x\right)^2}\dif x$ |
| 绕 $x$ 轴旋转曲面的侧面积 | $\displaystyle S = 2\pi \int_a^b \left\lvert f\left(x\right) \right\rvert\sqrt{1 + f'\left(x\right)^2}\dif x$ |
| 区间平均值、变力做功与连续概率 | $\displaystyle \bar{f} = \frac{1}{b - a}\int_a^b f\left(x\right)\dif x,\; W = \int_a^b F\left(x\right)\dif x,\; \mathbb{P}\left(a \leq X \leq b\right) = \int_a^b p\left(x\right)\dif x$ |
:::
