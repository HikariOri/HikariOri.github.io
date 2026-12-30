---
id: ch-calc-continuity
title: 连续性与一致连续性
---

# 连续性与一致连续性

## 连续函数与闭区间连续性定理 {#sec-calc-continuity}

### 点态连续性、间断点分类与连续性强弱谱系

::: definition {#def-calc-continuity title="函数在一点的连续性"}
设函数 $f$ 在点 $a$ 的某邻域内有定义。若满足

$$
\lim_{x \to a} f\left(x\right) = f\left(a\right),
$$ {#eq-calc-continuity}

  即对任意 $\varepsilon > 0$ 存在 $\delta > 0$，使 $\left\lvert x - a \right\rvert < \delta \implies \left\lvert f\left(x\right) - f\left(a\right) \right\rvert < \varepsilon$，则称 $f$ 在点 $a$ 处连续（Continuous）。若 $f$ 在区间 $I$ 内每一点均连续（闭区间端点分别考察单侧连续），则称 $f$ 在 $I$ 上连续，记作 $f \in C\left(I\right)$。
:::

若函数在 $x = a$ 处不满足连续条件 @ref(eq-calc-continuity)，称 $a$ 为间断点（Discontinuity）。按左右极限的存在性，间断点主要分为两类：第一类间断点指左右极限均有限存在，包括可去间断点（左右极限相等但与 $f\left(a\right)$ 不等或无定义，如 $x = 0$ 之于 $\frac{\sin x}{x}$）与跳跃间断点（左右极限存在但不相等，如 $x = 0$ 之于 $\frac{\left\lvert x \right\rvert}{x}$）；第二类间断点指至少一侧极限不存在，包括无穷间断点（如 $x = 0$ 之于 $1/x$）与振荡间断点（如 $x = 0$ 之于 $\sin\left(1/x\right)$）。

在现代分析、偏微分方程与数值优化中，仅靠逐点连续性往往不足，常按对自变量扰动的控制强度将连续性细分为@ref(tab-calc-cont-hierarchy)所示的强弱谱系。

::: table {#tab-calc-cont-hierarchy caption="连续性与正则性的强弱谱系"}
| **连续性层级** | **严格定义与分析意义** |
| --- | --- |
| 逐点连续（Pointwise） | 每个 $x_0$ 的 $\delta = \delta\left(\varepsilon, x_0\right)$ 允许依赖于位置 $x_0$ |
| 一致连续（Uniform） | $\forall \varepsilon > 0,\, \exists \delta > 0$ 使任意 $\left\lvert x - y \right\rvert < \delta \Rightarrow \left\lvert f\left(x\right) - f\left(y\right) \right\rvert < \varepsilon$，$\delta$ 与位置无关 |
| 赫尔德连续（Hölder） | 存在 $C > 0, \alpha \in \left(0, 1\right]$ 使 $\left\lvert f\left(x\right) - f\left(y\right) \right\rvert \leq C \left\lvert x - y \right\rvert^\alpha$ |
| 利普希茨连续（Lipschitz） | $\alpha = 1$ 的赫尔德连续：$\left\lvert f\left(x\right) - f\left(y\right) \right\rvert \leq K \left\lvert x - y \right\rvert$，保证变化率全局有界 |
| $k$ 阶光滑（$C^k$） | 具有直至 $k$ 阶的连续导数；$C^\infty$ 表示无穷阶连续可微 |
:::

在有界或一般定义域上，上述条件构成严格蕴含链：$C^1$（闭区间上）$\implies$ 利普希茨连续 $\implies$ 赫尔德连续 $\implies$ 一致连续 $\implies$ 逐点连续；而反向一般均不成立（例如 $f\left(x\right) = x^2$ 在 $\RR$ 上逐点连续但非一致连续，详见@ref(ex-calc-10)）。

### 闭区间上连续函数的三大基本定理

闭区间 $\left[a, b\right]$ 在实直线拓扑中既是闭集又有界，因而是紧致集（Compact Set）。紧致性与连通性赋予了闭区间上连续函数三条极为深刻的整体性质[@rudin-pma]。

::: theorem {#thm-calc-ivt title="介值定理（Intermediate Value Theorem）与零点存在定理"}
设 $f \in C\left(\left[a, b\right]\right)$ 且 $f\left(a\right) \neq f\left(b\right)$。对严格介于 $f\left(a\right)$ 与 $f\left(b\right)$ 之间的任意实数 $\gamma$，至少存在一点 $c \in \left(a, b\right)$ 使得 $f\left(c\right) = \gamma$。特别地，若 $f\left(a\right) f\left(b\right) < 0$，则至少存在一点 $c \in \left(a, b\right)$ 使得 $f\left(c\right) = 0$（波尔查诺零点存在定理）。
:::

::: proof
不妨设 $f\left(a\right) < \gamma < f\left(b\right)$（否则考察 $-f$）。令 $g\left(x\right) = f\left(x\right) - \gamma$，则 $g \in C\left(\left[a, b\right]\right)$ 且 $g\left(a\right) < 0 < g\left(b\right)$，只需证存在 $c \in \left(a, b\right)$ 使 $g\left(c\right) = 0$。构造集合

$$
S = \left\{x \in \left[a, b\right] \mid g\left(x\right) < 0\right\}.
$$ {numbered=false}

  因 $a \in S$ 且 $S$ 以 $b$ 为上界，由@ref(ax-calc-completeness) 知存在上确界 $c = \sup S \in \left[a, b\right]$。由局部保号性（@ref(thm-calc-limit-unique) 对连续函数的推论）知 $c > a$ 且 $c < b$。若 $g\left(c\right) < 0$，则由连续性存在 $\delta > 0$ 使在 $\left[c, c + \delta\right) \subseteq \left[a, b\right]$ 上均有 $g\left(x\right) < 0$，与 $c$ 是 $S$ 的上界矛盾；若 $g\left(c\right) > 0$，则存在 $\delta > 0$ 使在 $\left(c - \delta, c\right]$ 上均有 $g\left(x\right) > 0$，这意味着 $c - \delta$ 亦为 $S$ 的上界，与 $c$ 是最小上界矛盾。由三歧性必有 $g\left(c\right) = 0$，即 $f\left(c\right) = \gamma$。
:::

::: theorem {#thm-calc-evt title="魏尔斯特拉斯最值定理（Extreme Value Theorem）"}
若 $f \in C\left(\left[a, b\right]\right)$，则 $f$ 在 $\left[a, b\right]$ 上有界，且必在 $\left[a, b\right]$ 内某两点 $x_{\min}, x_{\max}$ 处分别取得全局最小值与全局最大值。
:::

::: proof
先证有界性：若 $f$ 在 $\left[a, b\right]$ 上无界，则对每个 $n \in \NN^+$ 存在 $x_n \in \left[a, b\right]$ 使 $\left\lvert f\left(x_n\right) \right\rvert > n$。因 $\left\{x_n\right\}$ 有界，由@ref(thm-calc-bw) 存在收敛子列 $x_{n_k} \to x_0$；由闭区间闭性知 $x_0 \in \left[a, b\right]$。据连续性应有 $f\left(x_{n_k}\right) \to f\left(x_0\right)$，与 $\left\lvert f\left(x_{n_k}\right) \right\rvert > n_k \to \infty$ 矛盾，故 $f$ 有界。

  再证最大值可达（最小值同理）：令 $M = \sup_{x \in \left[a, b\right]} f\left(x\right) \in \RR$。对每个 $n \in \NN^+$，由上确界性质存在 $y_n \in \left[a, b\right]$ 满足 $M - 1 / n < f\left(y_n\right) \leq M$。由@ref(thm-calc-bw) 抽出收敛子列 $y_{n_k} \to x_{\max} \in \left[a, b\right]$；再次利用连续性得 $\displaystyle f\left(x_{\max}\right) = \lim_{k \to \infty} f\left(y_{n_k}\right) = M$。
:::

::: theorem {#thm-calc-heine-cantor title="海涅–康托尔一致连续性定理（Heine–Cantor Theorem）"}
闭区间 $\left[a, b\right]$ 上的连续函数 $f \in C\left(\left[a, b\right]\right)$ 必在 $\left[a, b\right]$ 上一致连续。
:::

::: proof
反证法。假设 $f$ 在 $\left[a, b\right]$ 上不一致连续，则存在 $\varepsilon_0 > 0$，使得对任意 $n \in \NN^+$ 均存在 $x_n, y_n \in \left[a, b\right]$ 满足 $\left\lvert x_n - y_n \right\rvert < 1 / n$ 但 $\left\lvert f\left(x_n\right) - f\left(y_n\right) \right\rvert \geq \varepsilon_0$。由@ref(thm-calc-bw)，有界列 $\left\{x_n\right\}$ 存在收敛子列 $x_{n_k} \to x_0 \in \left[a, b\right]$。又由 $\left\lvert y_{n_k} - x_0 \right\rvert \leq \left\lvert y_{n_k} - x_{n_k} \right\rvert + \left\lvert x_{n_k} - x_0 \right\rvert < 1 / n_k + \left\lvert x_{n_k} - x_0 \right\rvert \to 0$，得 $y_{n_k} \to x_0$。因 $f$ 在 $x_0$ 连续，应有 $\displaystyle \lim_{k \to \infty} \left\lvert f\left(x_{n_k}\right) - f\left(y_{n_k}\right) \right\rvert = \left\lvert f\left(x_0\right) - f\left(x_0\right) \right\rvert = 0$，与 $\left\lvert f\left(x_{n_k}\right) - f\left(y_{n_k}\right) \right\rvert \geq \varepsilon_0 > 0$ 矛盾。故 $f$ 一致连续。
:::

::: remark
最值@ref(thm-calc-evt) 与一致连续性@ref(thm-calc-heine-cantor) 严格依赖于定义域的紧致性（闭且有界）。例如 $f\left(x\right) = 1 / x$ 在开区间 $\left(0, 1\right)$ 上连续，却既无界又不一致连续；在闭区间 $\left[a, b\right]$ 上，@ref(thm-calc-heine-cantor) 将直接保证连续函数的黎曼可积性（@ref(sec-calc-int1)）。
:::
