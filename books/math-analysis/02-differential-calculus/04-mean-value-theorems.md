---
id: ch-calc-mean-value
title: 微分中值定理与函数性态
---

# 微分中值定理与函数性态

## 从局部极值到区间上的变化 {#sec-calc-mean-value}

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
