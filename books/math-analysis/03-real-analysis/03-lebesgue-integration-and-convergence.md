---
id: ch-mt-integration
title: "勒贝格积分与三大收敛定理"
---

# 勒贝格积分与三大收敛定理

勒贝格积分（Lebesgue Integral）是整部测度论的核心枢纽。与经典微积分中沿自变量定义域作纵向区间剖分的黎曼积分不同，勒贝格积分通过函数取值将定义域横向划分为若干水平层可测集，再用函数高度乘以对应水平集的测度来累面积分[@folland-real; @stein-shakarchi-real; @rudin-pma]。这一视角的转换不仅使积分得以摆脱欧氏空间区间的束缚而推广至任意抽象测度空间，更催生了单调收敛定理、法图引理与控制收敛定理三大极限定理，彻底革新了现代分析中极限与积分交换的理论面貌。

## 勒贝格积分的构造与基本性质 {#sec-mt-lebesgue-integral}

### 黎曼积分与勒贝格积分的本质对比

在黎曼积分中，人们将定义域区间 $\left[a, b\right]$ 切分为细小区间，并在每个子区间上取函数值的上下界构造达布和；倘若函数高度剧烈振荡（例如在有理点与无理点之间频繁跳跃），纵向小区间上的振幅便不会趋于零，导致黎曼积分失效。勒贝格积分则采取完全对偶的策略：先对值域作分层划分，再考察函数落入每个高度层的原像集合（即水平集），用测度衡量这些原像集合的大小。只要函数是可测的，即便其间断点处处稠密，水平集依然可测，积分随之迎刃而解。@ref(tab-mt-riemann-vs-lebesgue) 从六个维度系统对比了两种积分理论。

::: table {#tab-mt-riemann-vs-lebesgue caption="黎曼积分与勒贝格积分的系统对比"}
| **比较维度** | **黎曼积分（Riemann）** | **勒贝格积分（Lebesgue）** |
| --- | --- | --- |
| 核心思想 | 沿定义域纵向剖分小区间 | 按函数值域横向划分可测水平集 |
| 数学基础 | 区间长度与黎曼和/达布和 | 抽象测度空间与可测函数 |
| 适用空间 | 主要限于欧氏空间 $\RR^n$ 上的有界区域 | 任意测度空间 $\left(X, \mathcal{F}, \mu\right)$ |
| 零测集修改 | 改变零测集上取值可能破坏可积性 | 在零测集上作可测修改不改变可积性与积分值 |
| 极限与积分交换 | 苛刻（通常需一致收敛） | 完备强有力（MCT、Fatou、DCT） |
| 现代概率论适配 | 难以统一离散、连续与奇异分布 | 直接奠定数学期望与现代概率论基础 |
:::

### 勒贝格积分的四步构造法

在任意测度空间 $\left(X, \mathcal{F}, \mu\right)$ 上，勒贝格积分遵循“指示函数 $\to$ 非负简单函数 $\to$ 非负可测函数 $\to$ 一般可测函数”的四步递进构造，其中始终采用测度论标准约定 $0 \cdot \left(+\infty\right) = 0$。

::: definition {#def-mt-lebesgue-integral title="勒贝格积分"}
设 $\left(X, \mathcal{F}, \mu\right)$ 为测度空间。

1. 非负简单函数：若非负简单函数 $\displaystyle \phi = \sum_{i=1}^{n} a_i \mathbf{1}_{A_i}$（$a_i \geq 0$，$A_i \in \mathcal{F}$ 两两不交），定义其勒贝格积分为

$$
\int_X \phi \dif\mu \coloneqq \sum_{i=1}^{n} a_i \mu\left(A_i\right) \in \left[0, +\infty\right].
$$ {#eq-mt-simple-integral}

特别地，对任意可测集 $A \in \mathcal{F}$ 有 $\displaystyle \int_X \mathbf{1}_{A} \dif\mu = \mu\left(A\right)$。可以验证，@ref(eq-mt-simple-integral)的值不依赖于简单函数的具体表示方式。

2. 非负可测函数：对任意非负可测函数 $f \colon X \to \left[0, +\infty\right]$，定义其勒贝格积分为全部下方逼近非负简单函数积分的上确界：

$$
\int_X f \dif\mu \coloneqq \sup\left\{\int_X \phi \dif\mu \mid 0 \leq \phi \leq f,\ \phi\text{ 为非负简单函数}\right\} \in \left[0, +\infty\right].
$$ {#eq-mt-nonneg-integral}

3. 一般广义实值可测函数：记 $f$ 的正部与负部为 $f^+ \coloneqq \max\left(f, 0\right) \geq 0$ 与 $f^- \coloneqq \max\left(-f, 0\right) \geq 0$，则 $f = f^+ - f^-$ 且 $\left\lvert f \right\rvert = f^+ + f^-$。只要 $\displaystyle \int_X f^+ \dif\mu$ 与 $\displaystyle \int_X f^- \dif\mu$ 不同时为 $+\infty$，即称 $f$ 的勒贝格积分存在，定义为

$$
\int_X f \dif\mu \coloneqq \int_X f^+ \dif\mu - \int_X f^- \dif\mu.
$$ {#eq-mt-general-integral}

若 $\displaystyle \int_X \left\lvert f \right\rvert \dif\mu = \int_X f^+ \dif\mu + \int_X f^- \dif\mu < \infty$，则称 $f$ 是勒贝格可积（Lebesgue Integrable）的，记作 $f \in L^1\left(X, \mathcal{F}, \mu\right)$ 或 $f \in L^1\left(\mu\right)$。

4. 复值可测函数与可测子集积分：若 $f = u + \mathrm{i}v$（$u, v$ 为实值可测函数）满足 $\displaystyle \int_X \left\lvert f \right\rvert \dif\mu < \infty$，则定义 $\displaystyle \int_X f \dif\mu \coloneqq \int_X u \dif\mu + \mathrm{i}\int_X v \dif\mu$。对任意可测子集 $A \in \mathcal{F}$，定义 $f$ 在 $A$ 上的积分为 $\displaystyle \int_A f \dif\mu \coloneqq \int_X f \mathbf{1}_{A} \dif\mu$。
:::

需要特别警惕的是：若 $\displaystyle \int_X f^+ \dif\mu = \int_X f^- \dif\mu = +\infty$，则勒贝格积分不存在（未定义）。这解释了勒贝格积分与微积分中条件收敛反常积分或柯西主值的本质分野：例如 $f\left(x\right) = \sin x / x$ 在 $\left(1, +\infty\right)$ 上反常黎曼积分条件收敛，但由于 $\displaystyle \int_1^\infty \left\lvert \sin x \right\rvert / x \dif x = +\infty$，其正部与负部积分皆发散，因而不具备勒贝格积分；类似地，$1 / x$ 在 $\left(-1, 1\right) \setminus \left\{0\right\}$ 上对称柯西主值为 $0$，但勒贝格积分同样未定义。

### 勒贝格积分的基本性质与分层积分公式

::: proposition {#prop-mt-integral-basic title="勒贝格积分的基本性质"}
设 $f, g \in L^1\left(\mu\right)$，$a, b \in \RR$（或 $\CC$），则：

1. 线性性：$af + bg \in L^1\left(\mu\right)$ 且 $\displaystyle \int_X \left(af + bg\right) \dif\mu = a \int_X f \dif\mu + b \int_X g \dif\mu$；
2. 单调性：若 $f \leq g$ $\mu$-a.e.，则 $\displaystyle \int_X f \dif\mu \leq \int_X g \dif\mu$；
3. 积分三角不等式：$\displaystyle \left\lvert \int_X f \dif\mu \right\rvert \leq \int_X \left\lvert f \right\rvert \dif\mu$；
4. 几乎处处不变性：若 $f = g$ $\mu$-a.e.，则 $\displaystyle \int_X f \dif\mu = \int_X g \dif\mu$；
5. 非负函数零积分判据：设 $h \geq 0$ 可测，则 $\displaystyle \int_X h \dif\mu = 0 \iff h = 0$ $\mu$-a.e.；
6. 集合可数可加性：若 $h \geq 0$ 可测且 $\left\{A_n\right\}$ 两两不交，则 $\displaystyle \int_{\bigsqcup_n A_n} h \dif\mu = \sum_{n=1}^{\infty} \int_{A_n} h \dif\mu$。
:::

::: proof
此处仅证关键的 (5)。若 $h = 0$ $\mu$-a.e.，则任一非负简单函数 $0 \leq \phi \leq h$ 均满足 $\phi = 0$ $\mu$-a.e.，从而 $\displaystyle \int_X \phi \dif\mu = 0$，取上确界得 $\displaystyle \int_X h \dif\mu = 0$。反之，若 $\displaystyle \int_X h \dif\mu = 0$，将 $\left\{h > 0\right\}$ 写作递增并 $\displaystyle \bigcup_{n=1}^{\infty} E_n$，其中 $E_n \coloneqq \left\{h \geq 1 / n\right\}$。因 $\frac{1}{n} \mathbf{1}_{E_n} \leq h$，有 $\displaystyle \frac{1}{n}\mu\left(E_n\right) \leq \int_X h \dif\mu = 0$，故 $\mu\left(E_n\right) = 0$。由可数次可加性得 $\displaystyle \mu\left(\left\{h > 0\right\}\right) \leq \sum_{n=1}^{\infty} \mu\left(E_n\right) = 0$，即 $h = 0$ $\mu$-a.e.。
:::

::: example {#exa-mt-dirichlet title="狄利克雷函数的勒贝格积分"}
考察定义在 $\left[0, 1\right]$ 上的狄利克雷函数 $f\left(x\right) = \mathbf{1}_{\QQ}\left(x\right)$。由于有理数与无理数在每个非退化子区间内均稠密，该函数的黎曼下积分为 $0$ 而黎曼上积分为 $1$，故处处不连续且黎曼不可积。然而 $\QQ \cap \left[0, 1\right]$ 是可数集，满足 $\lambda\left(\QQ \cap \left[0, 1\right]\right) = 0$，于是 $f = 0$ $\lambda$-a.e.，其勒贝格积分立即给出

$$
\int_{\left[0, 1\right]} \mathbf{1}_{\QQ} \dif\lambda = \lambda\left(\QQ \cap \left[0, 1\right]\right) = 0.
$$ {numbered=false}
:::

勒贝格积分“按高度分层”的几何直觉集中体现于下述优美的分层积分公式（严格证明可由@ref(ch-mt-product-lp)的 Tonelli 定理立得）。

::: proposition {#prop-mt-layer-cake title="分层积分公式（Layer Cake Representation）"}
设 $\left(X, \mathcal{F}, \mu\right)$ 为 $\sigma$-有限测度空间，$f \colon X \to \left[0, +\infty\right]$ 为非负可测函数。则对任意 $p > 0$，均有

$$
\int_X f^p \dif\mu = p \int_0^\infty t^{p-1} \mu\bigl(\left\{x \in X \mid f\left(x\right) > t\right\}\bigr) \dif t.
$$ {#eq-mt-layer-cake}

  特别地，取 $p = 1$ 得 $\displaystyle \int_X f \dif\mu = \int_0^\infty \mu\left(\left\{f > t\right\}\right) \dif t$；在概率空间中，非负随机变量 $X \geq 0$ 的数学期望可通过尾概率积分表示为 $\displaystyle \EE\left[X\right] = \int_0^\infty \PP\left(X > t\right) \dif t$。
:::

@ref(fig-mt-riemann-lebesgue)通过定义域纵切与值域横切的几何对比，直观呈现了黎曼积分与勒贝格积分在构造思想上的根本差异。

![黎曼积分（定义域划分）与勒贝格积分（值域水平集划分）的几何对比](../assets/figures/mt_riemann_vs_lebesgue.png) {#fig-mt-riemann-lebesgue caption="黎曼积分（定义域划分）与勒贝格积分（值域水平集划分）的几何对比"}

## 三大积分收敛定理 {#sec-mt-convergence-theorems}

现代分析中反复遭遇的核心问题在于：何时可以合法地交换极限与积分运算，即

$$
\lim_{n \to \infty} \int_X f_n \dif\mu \stackrel{?}{=} \int_X \lim_{n \to \infty} f_n \dif\mu.
$$ {#eq-mt-limit-integral-q}

测度论给出了三块环环相扣的基石——单调收敛定理、法图引理与控制收敛定理，构成“简单函数逼近 $\implies$ MCT $\implies$ Fatou $\implies$ DCT”的严密逻辑链条[@folland-real; @stein-shakarchi-real; @durrett-probability]。

### 单调收敛定理（MCT）

::: theorem {#thm-mt-mct title="单调收敛定理（Monotone Convergence Theorem / Beppo Levi 定理）"}
设 $\left\{f_n\right\}_{n=1}^{\infty}$ 是 $\left(X, \mathcal{F}, \mu\right)$ 上的非负可测函数列，且单调递增趋于 $f$，即

$$
0 \leq f_1\left(x\right) \leq f_2\left(x\right) \leq \dots, \qquad f\left(x\right) = \lim_{n \to \infty} f_n\left(x\right) \quad \forall x \in X
$$ {numbered=false}

  （或 $\mu$-a.e. 成立）。则

$$
\lim_{n \to \infty} \int_X f_n \dif\mu = \int_X f \dif\mu,
$$ {#eq-mt-mct}

  两侧允许同时取 $+\infty$。
:::

::: proof
由 $f_n \leq f_{n+1} \leq f$ 及积分单调性知数列 $\displaystyle \int_X f_n \dif\mu$ 单调递增且有上界 $\displaystyle \int_X f \dif\mu$，故极限 $\displaystyle L \coloneqq \lim_{n \to \infty} \int_X f_n \dif\mu \leq \int_X f \dif\mu$ 存在。为证反向不等式，任取满足 $0 \leq \phi \leq f$ 的非负简单函数 $\displaystyle \phi = \sum_{i=1}^{m} a_i \mathbf{1}_{A_i}$ 以及常数 $c \in \left(0, 1\right)$。定义递增可测集列

$$
E_n \coloneqq \left\{x \in X \mid f_n\left(x\right) \geq c\phi\left(x\right)\right\}, \qquad n = 1, 2, \dots
$$ {numbered=false}

  因 $f_n\left(x\right) \uparrow f\left(x\right) \geq \phi\left(x\right)$ 且 $c < 1$，无论 $f\left(x\right) = 0$ 还是 $f\left(x\right) > 0$，必存在足够大的 $n$ 使 $f_n\left(x\right) \geq c\phi\left(x\right)$，因此 $E_n \uparrow X$。由单调性与简单函数积分定义，对每个 $n$ 有

$$
\begin{aligned}
\int_X f_n \dif\mu &\geq \int_{E_n} f_n \dif\mu \\
  &\geq c \int_{E_n} \phi \dif\mu \\
  &= c \sum_{i=1}^{m} a_i \mu\left(A_i \cap E_n\right).
\end{aligned}
$$ {numbered=false}

  因 $A_i \cap E_n \uparrow A_i$，由测度的从下连续性（@ref(thm-mt-measure-continuity)）令 $n \to \infty$ 得

$$
L = \lim_{n \to \infty} \int_X f_n \dif\mu \geq c \sum_{i=1}^{m} a_i \mu\left(A_i\right) = c \int_X \phi \dif\mu.
$$ {numbered=false}

  先令 $c \uparrow 1$ 得 $\displaystyle L \geq \int_X \phi \dif\mu$，再对一切满足 $0 \leq \phi \leq f$ 的简单函数 $\phi$ 取上确界即得 $\displaystyle L \geq \int_X f \dif\mu$。合并双向不等式证毕。
:::

MCT 无需假设存在可积控制函数，仅凭非负性与单调递增即可保证极限与积分交换，且立刻推出：若 $\phi_n \uparrow f$ 为逼近非负可测函数 $f$ 的简单函数列，则 $\displaystyle \int_X f \dif\mu = \lim_{n \to \infty} \int_X \phi_n \dif\mu$，从而容易验证非负可测函数积分的线性性。

### 法图引理（Fatou's Lemma）

当非负函数列不再单调时，积分质量可能在极限过程中集中消失或逃逸至无穷远，此时等式退化为单向不等式。

::: theorem {#thm-mt-fatou title="法图引理（Fatou's Lemma）"}
设 $\left\{f_n\right\}_{n=1}^{\infty}$ 为 $\left(X, \mathcal{F}, \mu\right)$ 上的任意非负可测函数列，则

$$
\int_X \liminf_{n \to \infty} f_n \dif\mu \leq \liminf_{n \to \infty} \int_X f_n \dif\mu.
$$ {#eq-mt-fatou}
:::

::: proof
对每个 $n \geq 1$，定义 $g_n\left(x\right) \coloneqq \inf_{k \geq n} f_k\left(x\right)$。则 $\left\{g_n\right\}$ 是非负可测函数列，单调递增且逐点收敛于 $\displaystyle \liminf_{n \to \infty} f_n$。对每个 $k \geq n$ 均有 $g_n \leq f_k$，故 $\displaystyle \int_X g_n \dif\mu \leq \inf_{k \geq n} \int_X f_k \dif\mu$。两边令 $n \to \infty$ 并对左侧应用单调收敛@ref(thm-mt-mct)，即得

$$
\begin{aligned}
\int_X \liminf_{n \to \infty} f_n \dif\mu &= \lim_{n \to \infty} \int_X g_n \dif\mu \\
  &\leq \lim_{n \to \infty} \inf_{k \geq n} \int_X f_k \dif\mu \\
  &= \liminf_{n \to \infty} \int_X f_n \dif\mu.
\end{aligned}
$$ {numbered=false}
:::

Fatou 引理不仅给出了极限函数积分的可靠上界，还在变分法与优化理论中确立了 $L^1$ 积分泛函的下半连续性。注意@ref(eq-mt-fatou)的不等号可以严格成立：例如令 $f_n\left(x\right) = x$（$n$ 为奇）与 $1 - x$（$n$ 为偶）定义于 $\left[0, 1\right]$，则 $\displaystyle \liminf_n f_n\left(x\right) = \min\left(x, 1 - x\right)$ 的积分为 $1 / 4$，而每项积分恒为 $1 / 2$，呈现严格不等式 $1 / 4 < 1 / 2$。

### 控制收敛定理（DCT）与三大定理对比

对一般带符号或复值可测函数列，只要能用同一个可积函数从上方统一压制其绝对值，就能彻底杜绝积分质量失控，从而不仅恢复极限与积分交换，还能直接获得更强的 $L^1$ 收敛。

::: theorem {#thm-mt-dct title="控制收敛定理（Dominated Convergence Theorem，DCT）"}
设 $\left\{f_n\right\}_{n=1}^{\infty}$ 为 $\left(X, \mathcal{F}, \mu\right)$ 上的实值（或复值）可测函数列，满足 $f_n \to f$ $\mu$-a.e.。若存在非负可积函数 $g \in L^1\left(\mu\right)$ 使得对一切 $n \geq 1$ 均有

$$
\left\lvert f_n\left(x\right) \right\rvert \leq g\left(x\right) \quad \mu\text{-a.e.},
$$ {numbered=false}

  则 $f \in L^1\left(\mu\right)$，且

$$
\lim_{n \to \infty} \int_X \left\lvert f_n - f \right\rvert \dif\mu = 0, \qquad
    \lim_{n \to \infty} \int_X f_n \dif\mu = \int_X f \dif\mu.
$$ {#eq-mt-dct}
:::

::: proof
由 $\left\lvert f_n \right\rvert \leq g$ $\mu$-a.e. 与 $f_n \to f$ $\mu$-a.e. 立得 $\left\lvert f \right\rvert \leq g$ $\mu$-a.e.，故 $f \in L^1\left(\mu\right)$ 且 $\left\lvert f_n - f \right\rvert \leq 2g$ $\mu$-a.e.。令 $h_n \coloneqq 2g - \left\lvert f_n - f \right\rvert$，则 $h_n \geq 0$ $\mu$-a.e. 且 $h_n \to 2g$ $\mu$-a.e.。对非负函数列 $\left\{h_n\right\}$ 应用法图@ref(thm-mt-fatou)：

$$
\begin{aligned}
\int_X 2g \dif\mu &= \int_X \liminf_{n \to \infty} h_n \dif\mu \\
  &\leq \liminf_{n \to \infty} \int_X \left(2g - \left\lvert f_n - f \right\rvert\right) \dif\mu \\
  &= \int_X 2g \dif\mu - \limsup_{n \to \infty} \int_X \left\lvert f_n - f \right\rvert \dif\mu.
\end{aligned}
$$ {numbered=false}

  由于 $\displaystyle \int_X 2g \dif\mu < \infty$，两边消去 $\displaystyle \int_X 2g \dif\mu$ 得 $\displaystyle \limsup_{n \to \infty} \int_X \left\lvert f_n - f \right\rvert \dif\mu \leq 0$，从而 $\displaystyle \lim_{n \to \infty} \int_X \left\lvert f_n - f \right\rvert \dif\mu = 0$。最后由积分三角不等式 $\displaystyle \left\lvert \int_X f_n \dif\mu - \int_X f \dif\mu \right\rvert \leq \int_X \left\lvert f_n - f \right\rvert \dif\mu \to 0$ 即得极限与积分交换。
:::

@ref(tab-mt-conv-theorems) 对比了三大收敛定理的核心条件与结论。回顾@ref(ch-mt-lebesgue-measurable)的两个经典反例即可洞悉控制函数的必要性：对于 $\left[0, 1\right]$ 上的尖峰函数 $f_n = n \mathbf{1}_{\left(0, 1 / n\right)}$，其质量不断向原点集中坍缩，逐点收敛于 $0$ 但积分恒为 $1$，其逐点上包络 $\sup_n f_n\left(x\right) \geq \frac{1}{2x}$ 在原点附近不可积；对于 $\RR$ 上的平移函数 $f_n = \mathbf{1}_{\left[n, n + 1\right)}$，其质量逃逸至无穷远，逐点收敛于 $0$ 但积分恒为 $1$，其上包络在 $\left[1, +\infty\right)$ 上恒不小于 $1$ 而不可积。这两种“质量集中”与“质量逃逸”正是极限与积分交换失败的根本病灶，而单一可积控制函数 $g \in L^1\left(\mu\right)$ 恰好同时封堵了这两条漏洞。

::: table {#tab-mt-conv-theorems caption="测度论三大积分收敛定理对比"}
| **定理名称** | **核心前提条件** | **主要结论** |
| --- | --- | --- |
| 单调收敛定理（MCT） | 非负可测、单调递增 $0 \leq f_n \uparrow f$ | $\displaystyle \lim_n \int f_n \dif\mu = \int f \dif\mu$（允许 $+\infty$） |
| 法图引理（Fatou） | 非负可测 $f_n \geq 0$（无需单调或收敛） | $\displaystyle \int \liminf_n f_n \dif\mu \leq \liminf_n \int f_n \dif\mu$ |
| 控制收敛定理（DCT） | $f_n \to f$ a.e. 且存在 $g \in L^1$ 使 $\left\lvert f_n \right\rvert \leq g$ a.e. | $\displaystyle \lim_n \int f_n \dif\mu = \int f \dif\mu$ 且 $\left\lVert f_n - f \right\rVert_1 \to 0$ |
:::

## 积分的绝对连续性与极限交换推论 {#sec-mt-integral-corollaries}

### 积分的绝对连续性

可积函数的积分不能在小测度集合上聚集任意大的质量，这一性质称为积分的绝对连续性，也是@ref(ch-mt-signed-diff-apps)测度绝对连续概念的前奏。

::: proposition {#prop-mt-integral-ac title="积分的绝对连续性"}
若 $f \in L^1\left(X, \mathcal{F}, \mu\right)$，则对任意 $\varepsilon > 0$，存在 $\delta > 0$，使得对一切可测集 $A \in \mathcal{F}$，

$$
\mu\left(A\right) < \delta \implies \int_A \left\lvert f \right\rvert \dif\mu < \varepsilon.
$$ {#eq-mt-integral-ac}
:::

::: proof
运用截断技巧，令 $g_M \coloneqq \left\lvert f \right\rvert \mathbf{1}_{\left\{\left\lvert f \right\rvert > M\right\}}$（$M \in \NN^+$）。因 $0 \leq g_M \leq \left\lvert f \right\rvert \in L^1\left(\mu\right)$ 且 $\left\lvert f \right\rvert < \infty$ $\mu$-a.e.，故 $g_M \to 0$ $\mu$-a.e.。由控制收敛@ref(thm-mt-dct) 得 $\displaystyle \lim_{M \to \infty} \int_X g_M \dif\mu = 0$，于是存在 $M_0 > 0$ 使得 $\displaystyle \int_{\left\{\left\lvert f \right\rvert > M_0\right\}} \left\lvert f \right\rvert \dif\mu < \varepsilon / 2$。取 $\delta \coloneqq \varepsilon / \left(2 M_0\right)$，则对任意满足 $\mu\left(A\right) < \delta$ 的可测集 $A$，均有

$$
\begin{aligned}
\int_A \left\lvert f \right\rvert \dif\mu &= \int_{A \cap \left\{\left\lvert f \right\rvert \leq M_0\right\}} \left\lvert f \right\rvert \dif\mu + \int_{A \cap \left\{\left\lvert f \right\rvert > M_0\right\}} \left\lvert f \right\rvert \dif\mu \\
  &\leq M_0 \mu\left(A\right) + \int_{\left\{\left\lvert f \right\rvert > M_0\right\}} \left\lvert f \right\rvert \dif\mu \\
  &< \frac{\varepsilon}{2} + \frac{\varepsilon}{2} \\
  &= \varepsilon.
\end{aligned}
$$ {numbered=false}
:::

### 积分与无穷级数交换及积分号下求导

结合 MCT 与 DCT，可以极为简洁地建立无穷级数逐项积分与含参变量积分求导的严格判据，这两项工具在数理统计、傅里叶分析与概率论中应用极为广泛。

::: corollary {#cor-mt-sum-integral title="积分与无穷级数的交换"}
设 $\left\{f_n\right\}_{n=1}^{\infty}$ 为测度空间 $\left(X, \mathcal{F}, \mu\right)$ 上的可测函数列。

1. 若 $f_n \geq 0$ 对一切 $n$ 成立，则由 MCT 立得

$$
\int_X \left(\sum_{n=1}^{\infty} f_n\right) \dif\mu = \sum_{n=1}^{\infty} \int_X f_n \dif\mu.
$$ {#eq-mt-mct-sum}

2. 若 $\left\{f_n\right\}$ 为一般实值或复值可测函数列且满足 $\displaystyle \sum_{n=1}^{\infty} \int_X \left\lvert f_n \right\rvert \dif\mu < \infty$，则级数 $\displaystyle \sum_{n=1}^{\infty} f_n\left(x\right)$ $\mu$-a.e. 绝对收敛于可积函数，且@ref(eq-mt-mct-sum)依然成立。
:::

::: proof
对 (1)，对递增部分和 $\displaystyle S_N = \sum_{n=1}^{N} f_n$ 应用@ref(thm-mt-mct) 即得。对 (2)，由 (1) 知 $\displaystyle g \coloneqq \sum_{n=1}^{\infty} \left\lvert f_n \right\rvert \in L^1\left(\mu\right)$，从而 $g < \infty$ $\mu$-a.e.，故部分和 $S_N$ $\mu$-a.e. 收敛且满足 $\left\lvert S_N \right\rvert \leq g \in L^1\left(\mu\right)$；应用控制收敛@ref(thm-mt-dct) 即可交换极限与积分。
:::

::: theorem {#thm-mt-diff-under-int title="积分号下求导（Leibniz 积分规则）"}
设 $\left(X, \mathcal{F}, \mu\right)$ 为测度空间，$I \subseteq \RR$ 为开区间，$f \colon X \times I \to \RR$ 满足：

1. 对每个 $t \in I$，$x \mapsto f\left(x, t\right)$ 属于 $L^1\left(\mu\right)$；
2. 对 $\mu$-a.e. 的 $x \in X$，$t \mapsto f\left(x, t\right)$ 在 $I$ 上可微；
3. 存在非负可积函数 $g \in L^1\left(\mu\right)$，使得对一切 $t \in I$ 与 $\mu$-a.e. 的 $x \in X$ 均有 $\left\lvert \frac{\partial f}{\partial t}\left(x, t\right) \right\rvert \leq g\left(x\right)$。

  则函数 $\displaystyle F\left(t\right) \coloneqq \int_X f\left(x, t\right) \dif\mu\left(x\right)$ 在 $I$ 上处处可微，且

$$
F'\left(t\right) = \frac{\mathrm{d} }{\mathrm{d} t} \int_X f\left(x, t\right) \dif\mu\left(x\right) = \int_X \frac{\partial f}{\partial t}\left(x, t\right) \dif\mu\left(x\right).
$$ {#eq-mt-leibniz-rule}
:::

::: proof
固定 $t \in I$ 并任取趋于 $0$ 的非零实数列 $\left\{h_n\right\}$（使 $t + h_n \in I$）。考察差商 $D_n\left(x\right) \coloneqq \bigl(f\left(x, t + h_n\right) - f\left(x, t\right)\bigr) / h_n$。由拉格朗日中值定理，存在介于 $t$ 与 $t + h_n$ 之间的 $\xi_n$ 使 $\left\lvert D_n\left(x\right) \right\rvert = \left\lvert \frac{\partial f}{\partial t}\left(x, \xi_n\right) \right\rvert \leq g\left(x\right)$ $\mu$-a.e.，且 $D_n\left(x\right) \to \frac{\partial f}{\partial t}\left(x, t\right)$ $\mu$-a.e.。由控制收敛@ref(thm-mt-dct) 得 $\displaystyle \lim_{n \to \infty} \left(F\left(t + h_n\right) - F\left(t\right)\right) / h_n = \int_X \frac{\partial f}{\partial t}\left(x, t\right) \dif\mu\left(x\right)$，因 $\left\{h_n\right\}$ 任意，故@ref(eq-mt-leibniz-rule)成立。
:::

::: remark
关于勒贝格积分与经典黎曼积分的相容性，勒贝格本人给出了精确的刻画（Lebesgue 黎曼可积准则）：紧区间 $\left[a, b\right]$ 上的有界实值函数 $f$ 黎曼可积，当且仅当其不连续点集的勒贝格测度为零；且此时 $f$ 必为勒贝格可积，两种积分值完全一致[@rudin-pma; @folland-real]。这就保证了微积分中全部经典定积分计算公式（如牛顿–莱布尼茨公式、分部积分法）在勒贝格理论中均可无缝沿用。
:::
