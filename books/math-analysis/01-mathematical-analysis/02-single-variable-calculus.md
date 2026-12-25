---
id: ch-calc-single
title: "一元微分学与一元积分学"
---

# 一元微分学与一元积分学

建立在极限与连续性基础之上，一元微积分系统解决两类互逆的基本问题：其一是求曲线切线与瞬时变化率（微分学），其二是求曲边梯形面积与总累积量（积分学）。这两大分支最终通过微积分基本定理紧密联结，构成整个经典数学分析的枢纽[@apostol-calculus]。

## 一元微分学 {#sec-calc-diff1}

### 导数、微分与可微性

导数刻画函数在一点的瞬时变化率，其几何意义为函数图像曲线在该点的切线斜率。

::: definition {#def-calc-derivative title="导数（Derivative）"}
设函数 $f$ 在点 $x$ 的某邻域内有定义。若差商极限

$$
f'\left(x\right) = \lim_{h \to 0} \frac{f\left(x + h\right) - f\left(x\right)}{h}
$$ {#eq-calc-derivative}

  有限存在，则称 $f$ 在点 $x$ 处可导（Differentiable），并将该极限称为 $f$ 在 $x$ 处的导数。常用莱布尼茨与拉格朗日记号记作

$$
f'\left(x\right) = y' = \frac{\mathrm{d} y}{\mathrm{d} x} = \frac{\mathrm{d} }{\mathrm{d} x} f\left(x\right).
$$ {numbered=false}
:::

![导数、切线与一阶线性微分近似的几何示意](../assets/figures/derivative.png) {#fig-calc-derivative caption="导数、切线与一阶线性微分近似的几何示意"}

::: example {#ex-calc-derivative-square title="平方函数的导数与物理语义"}
令 $f\left(x\right) = x^2$，由@ref(def-calc-derivative) 计算得

$$
f'\left(x\right) = \lim_{h \to 0} \frac{\left(x + h\right)^2 - x^2}{h} = \lim_{h \to 0} \left(2x + h\right) = 2x.
$$ {numbered=false}

  在 $x = 1$ 处切线斜率为 $2$（见@ref(fig-calc-derivative)），在 $x = 3$ 处瞬时变化率为 $6$。在不同科学领域中，一阶导数承载着统一的变化率语义：位移 $s\left(t\right)$ 的导数为速度 $v\left(t\right)$，速度的导数为加速度 $a\left(t\right)$，能量 $E\left(t\right)$ 的导数为功率 $P\left(t\right)$，地形高度 $h\left(x\right)$ 的导数为坡度，连续理想模型中资产价格 $P\left(t\right)$ 的导数为瞬时价格变化率。
:::

与导数紧密伴随的概念是微分（Differential）：导数是瞬时变化率，而微分则是函数增量 $\Delta y = f\left(x + \Delta x\right) - f\left(x\right)$ 的主线性部分。

::: definition {#def-calc-differential title="微分（Differential）"}
若存在与 $\Delta x$ 无关的常数 $A$，使得当 $\Delta x \to 0$ 时函数增量满足

$$
\Delta y = f\left(x + \Delta x\right) - f\left(x\right) = A \Delta x + o\left(\left\lvert \Delta x \right\rvert\right),
$$ {#eq-calc-diff-expansion}

  则称 $f$ 在 $x$ 处可微，并称线性主部 $\mathrm{d}y = A \dif x$ 为 $f$ 在 $x$ 处的微分。在一元情形下，$f$ 在 $x$ 处可微当且仅当 $f$ 在 $x$ 处可导，且必有 $A = f'\left(x\right)$，即 $\mathrm{d}y = f'\left(x\right)\dif x$。
:::

::: proposition {#prop-calc-diff-cont title="可微必连续"}
若函数 $f$ 在点 $x_0$ 处可导，则 $f$ 必在 $x_0$ 处连续。反之不成立。
:::

::: proof
由@ref(def-calc-derivative) 知当 $h \to 0$ 时，

$$
\begin{aligned}
\lim_{h \to 0} \left(f\left(x_0 + h\right) - f\left(x_0\right)\right) &= \lim_{h \to 0} \left(\frac{f\left(x_0 + h\right) - f\left(x_0\right)}{h} \cdot h\right) \\
  &= f'\left(x_0\right) \cdot 0 \\
  &= 0,
\end{aligned}
$$ {numbered=false}

  故 $\displaystyle \lim_{x \to x_0} f\left(x\right) = f\left(x_0\right)$，即 $f$ 在 $x_0$ 连续。反例取 $f\left(x\right) = \left\lvert x \right\rvert$，它在 $x = 0$ 处连续，但左导数为 $-1$、右导数为 $+1$，因而在原点不可导。
:::

### 基本求导公式、求导法则与高阶导数

利用@ref(def-calc-derivative) 与重要极限（@ref(prop-calc-important-limits)），可以逐一推导全部基本初等函数的导数，结果汇总于@ref(tab-calc-basic-derivs)。

::: table {#tab-calc-basic-derivs caption="基本初等函数求导公式"}
| **函数 $f\left(x\right)$** | **导数 $f'\left(x\right)$** | **函数 $f\left(x\right)$** | **导数 $f'\left(x\right)$** |
| --- | --- | --- | --- |
| $C$（常数） | $0$ | $\sin x$ | $\cos x$ |
| $x^\alpha$（$\alpha \in \RR$） | $\alpha x^{\alpha - 1}$ | $\cos x$ | $-\sin x$ |
| $\mathrm{e}^x$ | $\mathrm{e}^x$ | $\tan x$ | $\sec^2 x$ |
| $a^x$（$a > 0$） | $a^x \ln a$ | $\arcsin x$ | $1 / \sqrt{1 - x^2}$ |
| $\ln x$ | $1 / x$ | $\arccos x$ | $-1 / \sqrt{1 - x^2}$ |
| $\log_a x$ | $1 / \left(x \ln a\right)$ | $\arctan x$ | $1 / \left(1 + x^2\right)$ |
| $\sinh x$ | $\cosh x$ | $\cosh x$ | $\sinh x$ |
:::

若 $f, g$ 在点 $x$ 均可导，则其线性组合、乘积与商（$g\left(x\right) \neq 0$）亦在 $x$ 处可导，满足

$$
\left(\alpha f + \beta g\right)' = \alpha f' + \beta g', \quad
  \left(f g\right)' = f' g + f g', \quad
  \left(\frac{f}{g}\right)' = \frac{f' g - f g'}{g^2}.
$$ {numbered=false}

若严格单调连续函数 $f$ 在 $x_0$ 可导且 $f'\left(x_0\right) \neq 0$，则其反函数 $f^{-1}$ 在 $y_0 = f\left(x_0\right)$ 处可导，且 $\left(f^{-1}\right)'\left(y_0\right) = 1 / f'\left(x_0\right)$。复合函数的求导由链式法则给出，它同时也是高维微分与深度神经网络反向传播的理论源头。

::: theorem {#thm-calc-chain-rule title="一元链式法则（Chain Rule）"}
若 $u = g\left(x\right)$ 在 $x_0$ 处可导，$y = f\left(u\right)$ 在 $u_0 = g\left(x_0\right)$ 处可导，则复合函数 $h\left(x\right) = f\left(g\left(x\right)\right)$ 在 $x_0$ 处可导，且

$$
h'\left(x_0\right) = f'\left(g\left(x_0\right)\right) g'\left(x_0\right), \qquad \text{即 } \frac{\mathrm{d} y}{\mathrm{d} x} = \frac{\mathrm{d} y}{\mathrm{d} u}\frac{\mathrm{d} u}{\mathrm{d} x}.
$$ {#eq-calc-chain-rule}
:::

::: proof
直接写成 $\frac{\Delta y}{\Delta u} \cdot \frac{\Delta u}{\Delta x}$ 在 $\Delta u = 0$ 时会出现除零漏洞，故引入卡拉西奥多里（Carathéodory）辅助函数：

$$
\varphi\left(u\right) =
    \begin{cases}
      \dfrac{f\left(u\right) - f\left(u_0\right)}{u - u_0}, & u \neq u_0, \\[6pt]
      f'\left(u_0\right), & u = u_0.
    \end{cases}
$$ {numbered=false}

  因 $f$ 在 $u_0$ 可导，$\varphi$ 在 $u_0$ 处连续，且对定义域内一切 $u$（含 $u = u_0$）恒有 $f\left(u\right) - f\left(u_0\right) = \varphi\left(u\right)\left(u - u_0\right)$。代入 $u = g\left(x\right)$ 并在 $x \neq x_0$ 时同除以 $x - x_0$，得

$$
\frac{f\left(g\left(x\right)\right) - f\left(g\left(x_0\right)\right)}{x - x_0} = \varphi\left(g\left(x\right)\right)\frac{g\left(x\right) - g\left(x_0\right)}{x - x_0}.
$$ {numbered=false}

  当 $x \to x_0$ 时，由@ref(prop-calc-diff-cont) 知 $g\left(x\right) \to g\left(x_0\right) = u_0$，进而由 $\varphi$ 的连续性得 $\varphi\left(g\left(x\right)\right) \to \varphi\left(u_0\right) = f'\left(u_0\right)$。两边取极限即证 $h'\left(x_0\right) = f'\left(g\left(x_0\right)\right) g'\left(x_0\right)$。
:::

对导函数逐次求导即得高阶导数 $f''\left(x\right) = \frac{\mathrm{d}^{2} f}{\mathrm{d} x^{2}}, \dots, f^{(n)}\left(x\right) = \frac{\mathrm{d}^{n} f}{\mathrm{d} x^{n}}$。例如对 $f\left(x\right) = x^4$ 有 $f' = 4x^3, f'' = 12x^2, f''' = 24x, f^{(4)} = 24$ 且 $f^{(5)} = 0$。若 $u, v$ 均 $n$ 阶可导，则乘积的 $n$ 阶导数由与二项式定理同构的**莱布尼茨公式（Leibniz Formula）**给出：

$$
\left(u v\right)^{\left(n\right)} = \sum_{k=0}^{n} \binom{n}{k} u^{\left(n - k\right)} v^{\left(k\right)}.
$$ {#eq-calc-leibniz-deriv}

在经典运动学中，位移 $s\left(t\right)$ 的一至三阶时间导数依次对应速度（Velocity）、加速度（Acceleration）与加加速度（Jerk），四至六阶导数亦偶称 Snap、Crackle 与 Pop。对于隐式方程 $F\left(x, y\right) = 0$ 或幂指函数 $y = u\left(x\right)^{v\left(x\right)}$，结合链式法则可分别施以隐函数求导法与对数求导法；对于参数曲线 $x = x\left(t\right), y = y\left(t\right)$（$x'\left(t\right) \neq 0$），则有 $\frac{\mathrm{d} y}{\mathrm{d} x} = \frac{y'\left(t\right)}{x'\left(t\right)}$ 与 $\frac{\mathrm{d}^{2} y}{\mathrm{d} x^{2}} = \frac{y'' x' - y' x''}{\left(x'\right)^3}$。

### 微分中值定理与函数性态分析

微分中值定理建立起“局部导数符号”与“区间整体增量”之间的桥梁，是一元微分学最核心的理论支柱[@rudin-pma]。

::: lemma {#lem-calc-fermat title="费马引理（Fermat's Theorem）"}
设函数 $f$ 在开区间 $\left(a, b\right)$ 内可导，且在内部一点 $c \in \left(a, b\right)$ 处取得局部极值（极大值或极小值），则必有 $f'\left(c\right) = 0$。
:::

::: proof
不妨设 $c$ 为局部极大值点（极小值考察 $-f$）。则存在 $\delta > 0$ 使当 $\left\lvert h \right\rvert < \delta$ 时有 $f\left(c + h\right) \leq f\left(c\right)$。当 $h \in \left(0, \delta\right)$ 时差商 $\frac{f\left(c + h\right) - f\left(c\right)}{h} \leq 0$，令 $h \to 0^+$ 得 $f'\left(c\right) \leq 0$；当 $h \in \left(-\delta, 0\right)$ 时差商 $\frac{f\left(c + h\right) - f\left(c\right)}{h} \geq 0$，令 $h \to 0^-$ 得 $f'\left(c\right) \geq 0$。两式联立必有 $f'\left(c\right) = 0$。
:::

::: theorem {#thm-calc-rolle title="罗尔定理（Rolle's Theorem）"}
若函数 $f$ 在闭区间 $\left[a, b\right]$ 上连续，在开区间 $\left(a, b\right)$ 内可导，且满足 $f\left(a\right) = f\left(b\right)$，则至少存在一点 $c \in \left(a, b\right)$ 使得 $f'\left(c\right) = 0$。
:::

::: proof
由最值@ref(thm-calc-evt)，$f$ 在 $\left[a, b\right]$ 上取得最大值 $M$ 与最小值 $m$。若 $M = m$，则 $f$ 为常函数，区间内任意点均满足 $f'\left(c\right) = 0$。若 $M > m$，由于 $f\left(a\right) = f\left(b\right)$，最值 $M$ 与 $m$ 中至少有一个在开区间 $\left(a, b\right)$ 的某内部点 $c$ 处取到；由费马@ref(lem-calc-fermat) 立得 $f'\left(c\right) = 0$。
:::

::: theorem {#thm-calc-mvt title="拉格朗日中值定理（Mean Value Theorem）"}
若函数 $f$ 在闭区间 $\left[a, b\right]$ 上连续，在开区间 $\left(a, b\right)$ 内可导，则至少存在一点 $c \in \left(a, b\right)$，使得

$$
f'\left(c\right) = \frac{f\left(b\right) - f\left(a\right)}{b - a}.
$$ {#eq-calc-mvt}
:::

::: proof
构造减去割线方程的辅助函数

$$
\varphi\left(x\right) = f\left(x\right) - f\left(a\right) - \frac{f\left(b\right) - f\left(a\right)}{b - a}\left(x - a\right).
$$ {numbered=false}

  显然 $\varphi$ 在 $\left[a, b\right]$ 上连续、在 $\left(a, b\right)$ 内可导，且 $\varphi\left(a\right) = \varphi\left(b\right) = 0$。对其应用罗尔@ref(thm-calc-rolle)，存在 $c \in \left(a, b\right)$ 使 $\varphi'\left(c\right) = 0$，展开即得@ref(eq-calc-mvt)。
:::

::: theorem {#thm-calc-cauchy-mvt title="柯西中值定理（Cauchy's Mean Value Theorem）"}
设函数 $f, g$ 在 $\left[a, b\right]$ 上连续，在 $\left(a, b\right)$ 内可导，且对一切 $x \in \left(a, b\right)$ 有 $g'\left(x\right) \neq 0$，则存在 $c \in \left(a, b\right)$ 使得

$$
\frac{f'\left(c\right)}{g'\left(c\right)} = \frac{f\left(b\right) - f\left(a\right)}{g\left(b\right) - g\left(a\right)}.
$$ {#eq-calc-cauchy-mvt}
:::

::: proof
首先 $g\left(b\right) \neq g\left(a\right)$（否则由罗尔定理存在 $g'\left(\xi\right) = 0$，矛盾）。令 $\psi\left(x\right) = \left[f\left(b\right) - f\left(a\right)\right] g\left(x\right) - \left[g\left(b\right) - g\left(a\right)\right] f\left(x\right)$，则 $\psi\left(a\right) = \psi\left(b\right) = f\left(b\right) g\left(a\right) - f\left(a\right) g\left(b\right)$。对 $\psi$ 应用罗尔@ref(thm-calc-rolle) 并除以 $\left[g\left(b\right) - g\left(a\right)\right] g'\left(c\right) \neq 0$ 即证。
:::

柯西中值定理直接导出了计算 $0/0$ 与 $\infty/\infty$ 型未定式极限的强有力工具——洛必达法则。

::: theorem {#thm-calc-lhopital title="洛必达法则（L'Hôpital's Rule）"}
设 $f, g$ 在 $a$ 的某去心邻域内可导且 $g'\left(x\right) \neq 0$，满足 $\displaystyle \lim_{x \to a} f\left(x\right) = \lim_{x \to a} g\left(x\right) = 0$（或 $\displaystyle \lim_{x \to a} \left\lvert g\left(x\right) \right\rvert = +\infty$）。若导数比极限 $\displaystyle \lim_{x \to a} \frac{f'\left(x\right)}{g'\left(x\right)} = L$（有限或 $\pm\infty$）存在，则

$$
\lim_{x \to a} \frac{f\left(x\right)}{g\left(x\right)} = L.
$$ {numbered=false}
:::

借助拉格朗日中值@ref(thm-calc-mvt)，可系统判定函数的单调性、极值与凹凸性：在区间 $I$ 内，若 $f' \geq 0$（$f' > 0$）则 $f$ 单调递增（严格递增）；若 $f' \leq 0$（$f' < 0$）则单调递减（严格递减）。定义域内导数为零（驻点，Stationary Point）或导数不存在的点统称为临界点（Critical Point）。在二阶可导函数的驻点 $f'\left(x_0\right) = 0$ 处，若 $f''\left(x_0\right) > 0$ 则 $x_0$ 为严格局部极小值点，若 $f''\left(x_0\right) < 0$ 则为严格局部极大值点，若 $f''\left(x_0\right) = 0$ 则需借助高阶导数进一步判别。

当 $f''\left(x\right) \geq 0$ 时曲线向上弯曲，称为凸函数（Convex Function）；当 $f''\left(x\right) \leq 0$ 时称为凹函数（Concave Function）；凹凸性发生改变的分界点称为拐点（Inflection Point）。刻画平面曲线 $y = f\left(x\right)$ 弯曲剧烈程度的几何不变量是曲率（Curvature）：

$$
\kappa\left(x\right) = \frac{\left\lvert f''\left(x\right) \right\rvert}{\left(1 + f'\left(x\right)^2\right)^{3/2}}.
$$ {#eq-calc-curvature}

此外，在数值求根问题中，利用切线线性化 $f\left(x_k\right) + f'\left(x_k\right)\left(x - x_k\right) = 0$ 导出牛顿迭代法 $x_{k+1} = x_k - f\left(x_k\right) / f'\left(x_k\right)$，在单根附近具有局部二次收敛速度。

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
