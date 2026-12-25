---
id: ch-prob-limits
title: "极限定理与概率不等式"
---

# 极限定理与概率不等式

当独立随机试验重复进行成千上万次时，微观个体的不可预测性会在宏观汇总中涌现出惊人的确定性与普适形态——样本均值向总体均值收敛（大数定律），标准化涨落向正态分布坍缩（中心极限定理）。本章首先严格区分随机变量序列的四种收敛模式，随后利用特征函数与集中不等式证明经典极限定理，并系统建立从矩界到指数集中界的概率不等式工具箱[@durrett-probability; @billingsley-pm; @ross-probability]。

## 随机变量序列的收敛模式 {#sec-prob-convergence}

### 四种主要收敛模式及其蕴含关系

由于随机变量是样本空间上的可测函数，讨论序列 $\left\{X_n\right\}_{n=1}^\infty$ 趋近于 $X$ 存在多种严格程度不同的数学刻画。

::: definition {#def-prob-convergence title="随机变量序列的四种收敛"}
设 $\left\{X_n\right\}_{n=1}^\infty$ 与 $X$ 为实值随机变量（前三种模式要求定义在同一概率空间 $\left(\Omega, \mathcal{F}, \PP\right)$ 上）：

1. 几乎必然收敛（Almost Sure Convergence），记作 $X_n \xrightarrow{\mathrm{a.s.}} X$，若

$$
\mathbb{P}\left(\left\{\omega \in \Omega \mid \lim_{n \to \infty} X_n\left(\omega\right) = X\left(\omega\right)\right\}\right) = 1;
$$ {#eq-prob-conv-as}

2. $L^p$ 收敛（$p \geq 1$；特别地 $p = 2$ 时称为均方收敛），记作 $X_n \xrightarrow{L^p} X$，若

$$
\lim_{n \to \infty} \mathbb{E}\left[\left\lvert X_n - X \right\rvert^p\right] = 0;
$$ {#eq-prob-conv-lp}

3. 依概率收敛（Convergence in Probability），记作 $X_n \xrightarrow{P} X$，若对任意 $\varepsilon > 0$，均有

$$
\lim_{n \to \infty} \mathbb{P}\left(\left\lvert X_n - X \right\rvert \geq \varepsilon\right) = 0;
$$ {#eq-prob-conv-prob}

4. 依分布收敛（Convergence in Distribution 或弱收敛），记作 $X_n \xrightarrow{d} X$，若在 $F_X$ 的每一个连续点 $x \in \RR$ 处均有

$$
\lim_{n \to \infty} F_{X_n}\left(x\right) = F_X\left(x\right).
$$ {#eq-prob-conv-dist}
:::

上述四种收敛模式满足如下严格的强弱层级关系：

$$
X_n \xrightarrow{\mathrm{a.s.}} X \implies X_n \xrightarrow{P} X \implies X_n \xrightarrow{d} X, \qquad
  X_n \xrightarrow{L^p} X \implies X_n \xrightarrow{P} X \quad \left(p \geq 1\right),
$$ {#eq-prob-conv-hierarchy}

且由李雅普诺夫不等式（本质为琴生不等式），若 $p > q \geq 1$，则 $L^p$ 收敛蕴含 $L^q$ 收敛。

::: proposition {#prop-prob-conv-implications title="收敛模式间的基本蕴含证明"}
几乎必然收敛与 $L^p$ 收敛（$p \geq 1$）均蕴含依概率收敛，且依概率收敛蕴含依分布收敛。
:::

::: proof
首先设 $X_n \xrightarrow{\mathrm{a.s.}} X$。任取 $\varepsilon > 0$，令 $\displaystyle B_m = \bigcup_{n=m}^\infty \left\{\left\lvert X_n - X \right\rvert \geq \varepsilon\right\}$。显然 $B_1 \supseteq B_2 \supseteq \cdots$，且 $\displaystyle \bigcap_{m=1}^\infty B_m = \limsup_{n \to \infty}\left\{\left\lvert X_n - X \right\rvert \geq \varepsilon\right\}$ 中的每个样本点均不满足 $X_n\left(\omega\right) \to X\left(\omega\right)$，故 $\displaystyle \mathbb{P}\left(\bigcap_{m=1}^\infty B_m\right) = 0$。由概率测度的上连续性（@ref(thm-prob-continuity)），

$$
\begin{aligned}
0 \leq \limsup_{n \to \infty} \mathbb{P}\left(\left\lvert X_n - X \right\rvert \geq \varepsilon\right) &\leq \lim_{m \to \infty} \mathbb{P}\left(B_m\right) \\
  &= \mathbb{P}\left(\bigcap_{m=1}^\infty B_m\right) \\
  &= 0,
\end{aligned}
$$ {numbered=false}

  故 $X_n \xrightarrow{P} X$。其次，若 $X_n \xrightarrow{L^p} X$，由马尔可夫不等式（@ref(thm-prob-markov-chebyshev)）立得

$$
\begin{aligned}
\mathbb{P}\left(\left\lvert X_n - X \right\rvert \geq \varepsilon\right) &= \mathbb{P}\left(\left\lvert X_n - X \right\rvert^p \geq \varepsilon^p\right) \\
  &\leq \frac{\mathbb{E}\left[\left\lvert X_n - X \right\rvert^p\right]}{\varepsilon^p} \to 0.
\end{aligned}
$$ {numbered=false}

  最后，设 $X_n \xrightarrow{P} X$，$x$ 为 $F_X$ 的连续点。对任意 $\varepsilon > 0$，利用事件包含 $\left\{X_n \leq x\right\} \subseteq \left\{X \leq x + \varepsilon\right\} \cup \left\{\left\lvert X_n - X \right\rvert \geq \varepsilon\right\}$ 得 $F_{X_n}\left(x\right) \leq F_X\left(x + \varepsilon\right) + \mathbb{P}\left(\left\lvert X_n - X \right\rvert \geq \varepsilon\right)$；对称地，$F_X\left(x - \varepsilon\right) \leq F_{X_n}\left(x\right) + \mathbb{P}\left(\left\lvert X_n - X \right\rvert \geq \varepsilon\right)$。令 $n \to \infty$ 得 $\displaystyle F_X\left(x - \varepsilon\right) \leq \liminf F_{X_n}\left(x\right) \leq \limsup F_{X_n}\left(x\right) \leq F_X\left(x + \varepsilon\right)$，再令 $\varepsilon \to 0^+$ 并利用 $F_X$ 在 $x$ 处连续即证 $F_{X_n}\left(x\right) \to F_X\left(x\right)$。
:::

需要警惕的是，几乎必然收敛与 $L^p$ 收敛互不蕴含，且除极限为确定常数 $c$ 时 $X_n \xrightarrow{d} c \iff X_n \xrightarrow{P} c$ 外，上述逆蕴含一般均不成立。各类关系的补充条件与经典反例归结于@ref(tab-prob-convergence)。

::: table {#tab-prob-convergence caption="随机变量序列收敛模式的蕴含关系与典型反例"}
| **收敛关系** | **是否成立** | **补充说明与典型反例** |
| --- | --- | --- |
| $\mathrm{a.s.} \implies P$ | 成立 | 由概率测度连续性保证；反之仅保证存在几乎必然收敛的子列 |
| $L^p \implies P$ | 成立 | 由马尔可夫不等式推出；逆向成立需附加一致可积性条件 |
| $\mathrm{a.s.} \iff L^2$ | 互不蕴含 | $X_n = n\mathbf{1}_{\left(0, 1/n\right)}$ 满足 $\mathrm{a.s.} \to 0$ 但 $L^2$ 发散；打字机序列 $L^2 \to 0$ 但处处不收敛 |
| $P \implies d$ | 成立 | 逆向一般不成立（如 $X_n = \left(-1\right)^n Z$）；仅当极限为常数 $c$ 时 $d \implies P$ |
:::

### 连续映射定理、斯卢茨基定理与勒维连续性定理

在渐近统计推断中，下面三条定理是将收敛性质沿复合函数、代数运算与特征函数传递的核心工具（严格测度论证明详见[@durrett-probability; @billingsley-pm]）。

::: theorem {#thm-prob-cmt title="连续映射定理（Continuous Mapping Theorem）"}
设函数 $g \colon \RR^d \to \RR^m$ 的不连续点集 $D_g$ 满足 $\mathbb{P}\left(\mathbf{X} \in D_g\right) = 0$。若 $\mathbf{X}_n \to \mathbf{X}$ 按几乎必然、依概率或依分布收敛，则 $g\left(\mathbf{X}_n\right) \to g\left(\mathbf{X}\right)$ 按相应的收敛模式成立。
:::

::: theorem {#thm-prob-slutsky title="斯卢茨基定理（Slutsky's Theorem）"}
设 $X_n \xrightarrow{d} X$ 且 $Y_n \xrightarrow{P} c$（$c \in \RR$ 为确定常数），则

$$
X_n + Y_n \xrightarrow{d} X + c, \qquad X_n Y_n \xrightarrow{d} c X, \qquad \frac{X_n}{Y_n} \xrightarrow{d} \frac{X}{c} \quad \left(c \neq 0\right).
$$ {#eq-prob-slutsky}
:::

::: theorem {#thm-prob-levy-cont title="勒维连续性定理（Lévy's Continuity Theorem）"}
随机变量序列 $X_n \xrightarrow{d} X$ 当且仅当对所有 $t \in \RR$ 均有特征函数逐点收敛：$\displaystyle \lim_{n \to \infty} \varphi_{X_n}\left(t\right) = \varphi_X\left(t\right)$。更一般地，若极限 $\displaystyle \varphi\left(t\right) = \lim_{n \to \infty} \varphi_{X_n}\left(t\right)$ 对一切 $t \in \RR$ 存在且在 $t = 0$ 处连续，则 $\varphi\left(t\right)$ 必为某个随机变量 $X$ 的特征函数，且 $X_n \xrightarrow{d} X$。
:::

## 大数定律与中心极限定理 {#sec-prob-limit-theorems}

设 $X_1, X_2, \dots \iid F$，其样本均值记为 $\displaystyle \overline{X}_n = \frac{1}{n}\sum_{i=1}^n X_i$。

### 弱大数定律与强大数定律

大数定律（Law of Large Numbers）为概率的频率解释提供了严密的数学保证：随着独立重复试验次数趋于无穷，样本算术平均稳定地收敛于总体数学期望。

::: theorem {#thm-prob-lln title="弱大数定律（WLLN）"}
设 $X_1, X_2, \dots \iid F$，具有有限期望 $\mu = \mathbb{E}\left[X_1\right]$（即 $\mathbb{E}\left[\left\lvert X_1 \right\rvert\right] < +\infty$），则样本均值依概率收敛于总体均值：

$$
\overline{X}_n = \frac{1}{n}\sum_{i=1}^n X_i \xrightarrow{P} \mu.
$$ {#eq-prob-wlln}
:::

::: proof
我们先在有限方差条件 $\sigma^2 = \operatorname{Var}\left(X_1\right) < +\infty$ 下给出切比雪夫证明。由期望线性性与独立随机变量的方差可加性，有 $\mathbb{E}\left[\overline{X}_n\right] = \mu$ 与 $\displaystyle \operatorname{Var}\left(\overline{X}_n\right) = \frac{1}{n^2}\sum_{i=1}^n \sigma^2 = \frac{\sigma^2}{n}$。对任意 $\varepsilon > 0$，应用切比雪夫不等式（@ref(thm-prob-markov-chebyshev)）得

$$
\mathbb{P}\left(\left\lvert \overline{X}_n - \mu \right\rvert \geq \varepsilon\right) \leq \frac{\operatorname{Var}\left(\overline{X}_n\right)}{\varepsilon^2} = \frac{\sigma^2}{n\varepsilon^2} \xrightarrow{n \to \infty} 0,
$$ {numbered=false}

  即证 $\overline{X}_n \xrightarrow{P} \mu$。

  若仅假设 $\mathbb{E}\left[\left\lvert X_1 \right\rvert\right] < +\infty$ 而方差未必有限（辛钦弱大数定律），可利用特征函数证明：由@ref(prop-prob-cf-properties) 的泰勒展开 @ref(eq-prob-cf-taylor)（取 $n = 1$），有 $\varphi_{X_1}\left(u\right) = 1 + \mathrm{i}\mu u + o\left(\left\lvert u \right\rvert\right)$（$u \to 0$）。对任意固定的 $t \in \RR$，样本均值的特征函数为

$$
\begin{aligned}
\varphi_{\overline{X}_n}\left(t\right) &= \left(\varphi_{X_1}\left(t/n\right)\right)^n \\
  &= \left(1 + \frac{\mathrm{i}\mu t}{n} + o\left(\frac{1}{n}\right)\right)^n \\
  &\xrightarrow{n \to \infty} \mathrm{e}^{\mathrm{i}\mu t}.
\end{aligned}
$$ {numbered=false}

  因为 $\mathrm{e}^{\mathrm{i}\mu t}$ 恰好是常随机变量 $\mu$ 的特征函数，由勒维连续性定理（@ref(thm-prob-levy-cont)）得 $\overline{X}_n \xrightarrow{d} \mu$；由于极限为确定常数，这等价于 $\overline{X}_n \xrightarrow{P} \mu$。
:::

若将依概率收敛加强为几乎必然收敛（即以概率 $1$ 保证每一条样本轨道均趋于 $\mu$），则得到柯尔莫哥洛夫强大数定律。

::: theorem {#thm-prob-slln title="柯尔莫哥洛夫强大数定律（SLLN）"}
对独立同分布随机变量序列 $\left\{X_n\right\}_{n=1}^\infty$，样本均值几乎必然收敛于某个有限常数 $\mu$（即 $\overline{X}_n \xrightarrow{\mathrm{a.s.}} \mu$）当且仅当 $\mathbb{E}\left[\left\lvert X_1 \right\rvert\right] < +\infty$ 且 $\mu = \mathbb{E}\left[X_1\right]$。
:::

::: proof
一般一阶矩条件下的完整证明可借助截断法与柯尔莫哥洛夫三级数定理完成（详见[@durrett-probability]）。此处给出有限四阶矩 $\mathbb{E}\left[X_1^4\right] < +\infty$ 条件下的简洁证明。不失一般性设 $\mu = 0$，令 $\displaystyle S_n = \sum_{i=1}^n X_i$。展开 $\displaystyle S_n^4 = \sum_{i,j,k,l} X_i X_j X_k X_l$ 并取期望：由独立性与零均值，凡含某个指标仅出现一次的项期望均为零，仅余形如 $\mathbb{E}\left[X_i^4\right]$ 的 $n$ 项与形如 $\mathbb{E}\left[X_i^2\right]\mathbb{E}\left[X_j^2\right]$（$i \neq j$）的 $3 n\left(n - 1\right)$ 项，故

$$
\mathbb{E}\left[S_n^4\right] = n\,\mathbb{E}\left[X_1^4\right] + 3 n\left(n - 1\right)\left(\mathbb{E}\left[X_1^2\right]\right)^2 \leq C n^2,
$$ {numbered=false}

  其中常数 $C = \mathbb{E}\left[X_1^4\right] + 3\left(\mathbb{E}\left[X_1^2\right]\right)^2 < +\infty$。对任意 $\varepsilon > 0$，应用马尔可夫不等式得

$$
\begin{aligned}
\sum_{n=1}^\infty \mathbb{P}\left(\left\lvert \overline{X}_n \right\rvert \geq \varepsilon\right) &= \sum_{n=1}^\infty \mathbb{P}\left(S_n^4 \geq n^4 \varepsilon^4\right) \\
  &\leq \sum_{n=1}^\infty \frac{\mathbb{E}\left[S_n^4\right]}{n^4 \varepsilon^4} \\
  &\leq \frac{C}{\varepsilon^4} \sum_{n=1}^\infty \frac{1}{n^2} \\
  &< +\infty.
\end{aligned}
$$ {numbered=false}

  由第一波莱尔–坎泰利引理（@ref(lem-prob-borel-cantelli)），对任意 $\varepsilon > 0$ 有 $\mathbb{P}\left(\left\lvert \overline{X}_n \right\rvert \geq \varepsilon \text{ 无限次}\right) = 0$。沿有理数 $\varepsilon_k = 1/k$ 取可数并，即得 $\mathbb{P}\left(\overline{X}_n \to 0\right) = 1$。
:::

### 中心极限定理与 Delta 方法

大数定律指明了样本均值收敛的极限位置 $\mu$，而中心极限定理（Central Limit Theorem, CLT）进一步刻画了误差 $\overline{X}_n - \mu$ 以 $n^{-1/2}$ 速率收缩时的渐近分布形态——无论总体分布本身是离散的、偏态的还是多峰的，只要方差有限，大量独立微小扰动之和的标准化分布普适地趋近于标准正态分布。

::: theorem {#thm-prob-clt title="林德伯格–勒维中心极限定理（Lindeberg–Lévy CLT）"}
设 $X_1, X_2, \dots \iid F$，具有有限均值 $\mu = \mathbb{E}\left[X_1\right]$ 与有限正方差 $\sigma^2 = \operatorname{Var}\left(X_1\right) \in \left(0, +\infty\right)$，则标准化样本均值依分布收敛于标准正态分布：

$$
\frac{\sqrt{n}\,\left(\overline{X}_n - \mu\right)}{\sigma} = \frac{\sum_{i=1}^n X_i - n\mu}{\sigma\sqrt{n}} \xrightarrow{d} \mathcal{N}\left(0, 1\right).
$$ {#eq-prob-clt}
:::

::: proof
令标准化随机变量 $Y_i = \left(X_i - \mu\right)/\sigma$，则 $Y_1, Y_2, \dots$ 独立同分布，满足 $\mathbb{E}\left[Y_1\right] = 0$ 与 $\mathbb{E}\left[Y_1^2\right] = 1$，且待求统计量为 $\displaystyle S_n = \frac{1}{\sqrt{n}}\sum_{i=1}^n Y_i$。由特征函数的独立乘积与尺度性质（@ref(prop-prob-cf-properties)），对任意固定 $t \in \RR$ 有

$$
\begin{aligned}
\varphi_{S_n}\left(t\right) &= \mathbb{E}\left[\exp\left(\mathrm{i} t \frac{Y_1 + \cdots + Y_n}{\sqrt{n}}\right)\right] \\
  &= \prod_{k=1}^n \varphi_{Y_k}\left(\frac{t}{\sqrt{n}}\right) \\
  &= \left[\varphi_{Y_1}\left(\frac{t}{\sqrt{n}}\right)\right]^n.
\end{aligned}
$$ {numbered=false}

  由于 $\mathbb{E}\left[Y_1^2\right] = 1 < +\infty$，由@ref(prop-prob-cf-properties) 的二阶泰勒展开 @ref(eq-prob-cf-taylor)，当 $u \to 0$ 时

$$
\begin{aligned}
\varphi_{Y_1}\left(u\right) &= 1 + \mathrm{i} u\,\mathbb{E}\left[Y_1\right] + \frac{\left(\mathrm{i} u\right)^2}{2}\mathbb{E}\left[Y_1^2\right] + o\left(u^2\right) \\
  &= 1 - \frac{u^2}{2} + o\left(u^2\right).
\end{aligned}
$$ {numbered=false}

  代入 $u = t / \sqrt{n}$（固定 $t$ 令 $n \to \infty$），得

$$
\varphi_{S_n}\left(t\right) = \left(1 - \frac{t^2}{2 n} + o\left(\frac{1}{n}\right)\right)^n.
$$ {numbered=false}

  记 $z_n = -\frac{t^2}{2} + n \cdot o\left(1/n\right)$，则 $z_n \to -t^2 / 2$。应用复数列极限恒等式：若复数列 $z_n \to z \in \CC$，则 $\left(1 + z_n / n\right)^n \to \mathrm{e}^z$，从而对一切 $t \in \RR$ 有

$$
\lim_{n \to \infty} \varphi_{S_n}\left(t\right) = \exp\left(-\frac{t^2}{2}\right).
$$ {numbered=false}

  右端恰好是标准正态分布 $\mathcal{N}\left(0, 1\right)$ 的特征函数 @ref(eq-prob-normal-mgf-cf)。由勒维连续性定理（@ref(thm-prob-levy-cont)）即证 $S_n \xrightarrow{d} \mathcal{N}\left(0, 1\right)$。
:::

即使总体分布呈现强烈偏态（例如指数分布 $\operatorname{Exponential}\left(1\right)$），随着样本容量 $n$ 增大，标准化样本均值的经验分布依然迅速逼近标准正态钟形曲线，如@ref(fig-prob-clt)所示。

![指数总体标准化样本均值向标准正态分布的中心极限定理收敛演示](../assets/figures/prob_clt_convergence.png) {#fig-prob-clt caption="指数总体标准化样本均值向标准正态分布的中心极限定理收敛演示"}

::: corollary {#cor-prob-delta-method title="Delta 方法（Delta Method）"}
设随机变量序列 $\left\{T_n\right\}$ 满足 $\sqrt{n}\left(T_n - \theta\right) \xrightarrow{d} \mathcal{N}\left(0, \sigma^2\right)$，且实函数 $g$ 在 $\theta$ 处可微，则

$$
\sqrt{n}\left(g\left(T_n\right) - g\left(\theta\right)\right) \xrightarrow{d} \mathcal{N}\left(0, \left(g'\left(\theta\right)\right)^2 \sigma^2\right).
$$ {#eq-prob-delta-method}
:::

::: proof
因 $T_n - \theta = \frac{1}{\sqrt{n}}\cdot \sqrt{n}\left(T_n - \theta\right) \xrightarrow{P} 0$，利用 $g$ 在 $\theta$ 处的可微性写成 $g\left(T_n\right) - g\left(\theta\right) = \left(g'\left(\theta\right) + R\left(T_n\right)\right)\left(T_n - \theta\right)$，其中当 $x \to \theta$ 时 $R\left(x\right) \to 0$。由连续映射定理知 $R\left(T_n\right) \xrightarrow{P} 0$，于是

$$
\sqrt{n}\left(g\left(T_n\right) - g\left(\theta\right)\right) = \left(g'\left(\theta\right) + R\left(T_n\right)\right) \cdot \sqrt{n}\left(T_n - \theta\right).
$$ {numbered=false}

  应用斯卢茨基定理（@ref(thm-prob-slutsky)）立得右端依分布收敛于 $g'\left(\theta\right)\cdot \mathcal{N}\left(0, \sigma^2\right) = \mathcal{N}\left(0, \left(g'\left(\theta\right)\right)^2 \sigma^2\right)$。
:::

经典 CLT 沿着收敛速度、独立非同分布、无限方差与极值四个方向延伸出四块重要理论基石：

- 贝里–埃森定理（Berry–Esseen Theorem）：若三阶绝对中心矩 $\rho = \mathbb{E}\left[\left\lvert X_1 - \mu \right\rvert^3\right] < +\infty$，则标准化和的分布函数与标准正态分布的一致误差满足 $\sup_{x \in \RR} \left\lvert F_{S_n}\left(x\right) - \Phi\left(x\right) \right\rvert \leq \frac{C \rho}{\sigma^3 \sqrt{n}}$（$C$ 为绝对常数），定量刻画了 $O\left(n^{-1/2}\right)$ 的收敛速率。
- 林德伯格–费勒中心极限定理（Lindeberg–Feller CLT）：将 CLT 推广至独立但不同分布的三角阵列，只要单个分量的极端方差贡献满足一致渐近可忽略的林德伯格条件即可保证渐近正态性。
- 广义中心极限定理：当方差无限（如帕累托或柯西重尾分布）时，适当归一化的部分和不再收敛到正态分布，而收敛到 $\alpha$-稳定分布（$\alpha \in \left(0, 2\right]$，其中 $\alpha = 2$ 为正态分布，$\alpha = 1$ 包含柯西分布）。
- 费希尔–蒂皮特–格涅坚科极值定理（Fisher–Tippett–Gnedenko Theorem）：若独立同分布样本最大值 $M_n = \max\left(X_1, \dots, X_n\right)$ 经线性规范化 $\left(M_n - b_n\right)/a_n$ 依分布收敛于某非退化分布，则该极限分布必属于广义极值分布族 GEV（@ref(eq-prob-gev)）。

## 概率不等式与集中界 {#sec-prob-inequalities}

与依赖 $n \to \infty$ 的渐近极限定理不同，概率不等式在有限样本容量 $n$ 下对尾概率与矩关系给出严格的非渐近上下界，是证明极限定理以及分析统计学习泛化误差的核心武器。

### 马尔可夫不等式与切比雪夫不等式

::: theorem {#thm-prob-markov-chebyshev title="马尔可夫不等式与切比雪夫不等式"}
1. 马尔可夫不等式（Markov's Inequality）：设非负随机变量 $X \geq 0$ 具有有限期望，则对任意 $a > 0$，有

$$
\mathbb{P}\left(X \geq a\right) \leq \frac{\mathbb{E}\left[X\right]}{a}.
$$ {#eq-prob-markov}

2. 切比雪夫不等式（Chebyshev's Inequality）：设随机变量 $X$ 具有有限均值 $\mu$ 与有限方差 $\sigma^2 = \operatorname{Var}\left(X\right)$，则对任意 $\varepsilon > 0$，有

$$
\mathbb{P}\left(\left\lvert X - \mu \right\rvert \geq \varepsilon\right) \leq \frac{\operatorname{Var}\left(X\right)}{\varepsilon^2}.
$$ {#eq-prob-chebyshev}
:::

::: proof
因 $X \geq 0$，在事件 $\left\{X \geq a\right\}$ 上有 $X \geq a$，而在其补集上有 $X \geq 0$，故逐点不等式 $X \geq a\,\mathbf{1}_{\left\{X \geq a\right\}}$ 恒成立。两边取数学期望并注意到 $\mathbb{E}\left[\mathbf{1}_{A}\right] = \mathbb{P}\left(A\right)$，得 $\mathbb{E}\left[X\right] \geq a\,\mathbb{P}\left(X \geq a\right)$，除以 $a > 0$ 即证@ref(eq-prob-markov)。将马尔可夫不等式应用于非负随机变量 $\left(X - \mu\right)^2$ 与阈值 $\varepsilon^2 > 0$，立刻得到

$$
\begin{aligned}
\mathbb{P}\left(\left\lvert X - \mu \right\rvert \geq \varepsilon\right) &= \mathbb{P}\left(\left(X - \mu\right)^2 \geq \varepsilon^2\right) \\
  &\leq \frac{\mathbb{E}\left[\left(X - \mu\right)^2\right]}{\varepsilon^2} \\
  &= \frac{\operatorname{Var}\left(X\right)}{\varepsilon^2}.
\end{aligned}
$$ {numbered=false}
:::

### 矩不等式与琴生不等式

在概率空间 $L^p\left(\Omega, \mathcal{F}, \PP\right)$ 中，经典分析学中的积分不等式全部成立：

- 柯西–施瓦茨不等式：$\left(\mathbb{E}\left[XY\right]\right)^2 \leq \mathbb{E}\left[X^2\right]\mathbb{E}\left[Y^2\right]$；
- 赫尔德不等式（Hölder's Inequality）：对共轭指数 $p, q > 1$（$1/p + 1/q = 1$），$\mathbb{E}\left[\left\lvert XY \right\rvert\right] \leq \left(\mathbb{E}\left[\left\lvert X \right\rvert^p\right]\right)^{1/p}\left(\mathbb{E}\left[\left\lvert Y \right\rvert^q\right]\right)^{1/q}$；
- 闵可夫斯基不等式（Minkowski's Inequality）：对 $p \geq 1$，$\left(\mathbb{E}\left[\left\lvert X + Y \right\rvert^p\right]\right)^{1/p} \leq \left(\mathbb{E}\left[\left\lvert X \right\rvert^p\right]\right)^{1/p} + \left(\mathbb{E}\left[\left\lvert Y \right\rvert^p\right]\right)^{1/p}$。

而与凸性直接关联的琴生不等式则是信息论、变分推断与鞅论中最频繁使用的不等式。

::: theorem {#thm-prob-jensen title="琴生不等式（Jensen's Inequality）"}
设 $\varphi \colon I \to \RR$ 为定义在区间 $I \subseteq \RR$ 上的凸函数，随机变量 $X$ 几乎必然取值于 $I$，且 $\mathbb{E}\left[\left\lvert X \right\rvert\right] < +\infty$、$\mathbb{E}\left[\left\lvert \varphi\left(X\right) \right\rvert\right] < +\infty$，则

$$
\varphi\left(\mathbb{E}\left[X\right]\right) \leq \mathbb{E}\left[\varphi\left(X\right)\right].
$$ {#eq-prob-jensen}

  若 $\varphi$ 严格凸，则等号成立当且仅当 $X$ 几乎必然等于常数 $\mathbb{E}\left[X\right]$。若 $\varphi$ 为凹函数，不等号方向反转。
:::

::: proof
记 $\mu = \mathbb{E}\left[X\right] \in I$。若 $\mu$ 为区间 $I$ 的端点，则由 $X \in I$ a.s. 必有 $X = \mu$ a.s.，@ref(eq-prob-jensen)显然取等。若 $\mu$ 为 $I$ 的内点，由凸函数的支撑线性质，存在次梯度斜率 $c \in \RR$（当 $\varphi$ 在 $\mu$ 可微时 $c = \varphi'\left(\mu\right)$），使得对一切 $x \in I$ 均有

$$
\varphi\left(x\right) \geq \varphi\left(\mu\right) + c\left(x - \mu\right).
$$ {numbered=false}

  将 $x = X$ 代入并两边取数学期望，利用期望单调性与线性性即得

$$
\mathbb{E}\left[\varphi\left(X\right)\right] \geq \varphi\left(\mu\right) + c\,\mathbb{E}\left[X - \mu\right] = \varphi\left(\mu\right) = \varphi\left(\mathbb{E}\left[X\right]\right).
$$ {numbered=false}

  当 $\varphi$ 严格凸时，对一切 $x \neq \mu$ 有严格不等号 $\varphi\left(x\right) > \varphi\left(\mu\right) + c\left(x - \mu\right)$，故非负随机变量 $\varphi\left(X\right) - \varphi\left(\mu\right) - c\left(X - \mu\right)$ 的期望为零当且仅当 $\mathbb{P}\left(X = \mu\right) = 1$。
:::

### 切尔诺夫界与霍夫丁集中不等式

马尔可夫与切比雪夫不等式仅利用低阶矩信息，所得尾概率界仅按多项式速率 $O\left(a^{-1}\right)$ 或 $O\left(\varepsilon^{-2}\right)$ 衰减。当随机变量具有有限的矩生成函数或有界支撑时，通过将马尔可夫不等式施加于指数函数 $\mathrm{e}^{t X}$ 上，可得到远为紧致的指数衰减上界。

::: theorem {#thm-prob-chernoff title="切尔诺夫界（Chernoff Bound）"}
设随机变量 $X$ 的矩生成函数 $M_X\left(t\right) = \mathbb{E}\left[\mathrm{e}^{t X}\right]$ 在某正区间内有限，则对任意实数 $a \in \RR$，均有

$$
\mathbb{P}\left(X \geq a\right) \leq \inf_{t > 0} \mathrm{e}^{-t a} M_X\left(t\right).
$$ {#eq-prob-chernoff}
:::

::: proof
对任意 $t > 0$，函数 $x \mapsto \mathrm{e}^{t x}$ 严格递增且恒正，因此事件 $\left\{X \geq a\right\}$ 等价于 $\left\{\mathrm{e}^{t X} \geq \mathrm{e}^{t a}\right\}$。对非负随机变量 $\mathrm{e}^{t X}$ 应用马尔可夫不等式（@ref(thm-prob-markov-chebyshev)）得

$$
\mathbb{P}\left(X \geq a\right) = \mathbb{P}\left(\mathrm{e}^{t X} \geq \mathrm{e}^{t a}\right) \leq \frac{\mathbb{E}\left[\mathrm{e}^{t X}\right]}{\mathrm{e}^{t a}} = \mathrm{e}^{-t a} M_X\left(t\right).
$$ {numbered=false}

  因上式对所有 $t > 0$ 一致成立，对右端关于 $t > 0$ 取下确界即证@ref(eq-prob-chernoff)。
:::

将切尔诺夫界与有界随机变量的次高斯 MGF 上界相结合，即导出统计学习理论与随机算法分析中最著名的霍夫丁不等式。

::: theorem {#thm-prob-hoeffding title="霍夫丁不等式（Hoeffding's Inequality）"}
设 $X_1, \dots, X_n$ 为相互独立的随机变量，且几乎必然有界于 $a_i \leq X_i \leq b_i$（$i = 1, \dots, n$）。令 $\displaystyle S_n = \sum_{i=1}^n X_i$，则对任意 $t > 0$，有

$$
\mathbb{P}\left(\left\lvert S_n - \mathbb{E}\left[S_n\right] \right\rvert \geq t\right) \leq 2\exp\left(-\frac{2 t^2}{\sum_{i=1}^n \left(b_i - a_i\right)^2}\right).
$$ {#eq-prob-hoeffding}

  特别地，若 $X_i \in \left[0, 1\right]$，则样本均值 $\overline{X}_n$ 满足 $\mathbb{P}\left(\left\lvert \overline{X}_n - \mathbb{E}\left[\overline{X}_n\right] \right\rvert \geq \varepsilon\right) \leq 2 \mathrm{e}^{-2 n \varepsilon^2}$。
:::

::: proof
记中心化变量 $Y_i = X_i - \mathbb{E}\left[X_i\right]$，则 $\mathbb{E}\left[Y_i\right] = 0$ 且 $Y_i$ 落在长度为 $b_i - a_i$ 的有界区间内。首先利用霍夫丁引理（Hoeffding's Lemma）：对任意零均值且取值于 $\left[c, d\right]$ 的随机变量 $Y$，记 $\psi\left(s\right) = \ln \mathbb{E}\left[\mathrm{e}^{s Y}\right]$，计算二阶导数可知 $\psi''\left(s\right)$ 恰好是某倾斜分布下 $Y$ 的方差；而取值于 $\left[c, d\right]$ 的任意随机变量方差不超过 $\left(d - c\right)^2 / 4$，结合 $\psi\left(0\right) = \psi'\left(0\right) = 0$ 与泰勒展开得 $\psi\left(s\right) \leq \frac{1}{8} s^2 \left(d - c\right)^2$，即

$$
\mathbb{E}\left[\mathrm{e}^{s Y_i}\right] \leq \exp\left(\frac{s^2 \left(b_i - a_i\right)^2}{8}\right), \qquad \forall s \in \RR.
$$ {numbered=false}

  由独立性与切尔诺夫界（@ref(thm-prob-chernoff)），对任意 $s > 0$ 有

$$
\begin{aligned}
\mathbb{P}\left(S_n - \mathbb{E}\left[S_n\right] \geq t\right) &\leq \mathrm{e}^{-s t} \prod_{i=1}^n \mathbb{E}\left[\mathrm{e}^{s Y_i}\right] \\
  &\leq \exp\left(-s t + \frac{s^2}{8}\sum_{i=1}^n \left(b_i - a_i\right)^2\right).
\end{aligned}
$$ {numbered=false}

  选取使右端指数最小的 $\displaystyle s^* = \frac{4 t}{\sum_{i=1}^n \left(b_i - a_i\right)^2} > 0$，代入即得单侧上界 $\displaystyle \exp\left(-\frac{2 t^2}{\sum_{i=1}^n \left(b_i - a_i\right)^2}\right)$。对 $-Y_i$ 重复相同论证得到另一侧上界，利用并集界相加即证@ref(eq-prob-hoeffding)。
:::

::: remark
在方差远小于支撑宽度平方时，可进一步使用结合方差信息的伯恩斯坦不等式（Bernstein's Inequality）；而当求和项不再独立但构成有界差分鞅时，霍夫丁不等式自然推广为阿祖马–霍夫丁不等式（Azuma–Hoeffding Inequality）。各类核心概率不等式的条件与衰减速率归纳于@ref(tab-prob-inequalities)。
:::

::: table {#tab-prob-inequalities caption="常见概率不等式与集中界对照"}
| **不等式** | **核心假设** | **数学形式** | **衰减速率与典型用途** |
| --- | --- | --- | --- |
| 马尔可夫 | $X \geq 0,\; a > 0$ | $\mathbb{P}\left(X \geq a\right) \leq \mathbb{E}\left[X\right] / a$ | $O\left(a^{-1}\right)$，仅需一阶矩 |
| 切比雪夫 | $\operatorname{Var}\left(X\right) = \sigma^2 < +\infty$ | $\mathbb{P}\left(\left\lvert X - \mu \right\rvert \geq \varepsilon\right) \leq \sigma^2 / \varepsilon^2$ | $O\left(\varepsilon^{-2}\right)$，证明 WLLN |
| 琴生 | $\varphi$ 为凸函数 | $\varphi\left(\mathbb{E}\left[X\right]\right) \leq \mathbb{E}\left[\varphi\left(X\right)\right]$ | 证明吉布斯不等式与 ELBO |
| 切尔诺夫 | $M_X\left(t\right)$ 在 $t > 0$ 有限 | $\mathbb{P}\left(X \geq a\right) \leq \inf_{t > 0} \mathrm{e}^{-t a} M_X\left(t\right)$ | 指数级尾部上界 |
| 霍夫丁 | 独立且 $X_i \in \left[a_i, b_i\right]$ | $\displaystyle \mathbb{P}\left(\left\lvert S_n - \mathbb{E}\left[S_n\right] \right\rvert \geq t\right) \leq 2 \mathrm{e}^{-\frac{2 t^2}{\sum \left(b_i - a_i\right)^2}}$ | 次高斯指数集中、PAC 泛化界 |
:::
