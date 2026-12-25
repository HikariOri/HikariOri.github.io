---
id: ch-ca-integration
title: "复积分与柯西积分理论"
---

# 复积分与柯西积分理论

复变函数理论之所以呈现出远超实分析的刚性与美感，根本动力来自柯西建立的复积分理论[@ahlfors-complex; @stein-shakarchi-complex]。本章首先定义复平面上的围道积分并建立基本的模长估计（ML 不等式），随后系统阐述柯西积分定理与柯西积分公式，进而推导高阶导数公式、柯西估计、刘维尔定理、代数学基本定理、最大模原理以及莫雷拉定理、恒等定理与施瓦茨引理等一系列深刻的结构性结论。

## 复曲线积分与柯西积分定理 {#sec-ca-cauchy-theorem}

### 复曲线积分的定义与 ML 不等式

设 $C$ 是复平面上的一条分段光滑有向曲线（围道，Contour），其参数方程为 $z = z\left(t\right)$（$a \leq t \leq b$），其中 $z\left(t\right) = x\left(t\right) + \mathrm{i}y\left(t\right)$ 连续且分段连续可微。

::: definition {#def-ca-contour-integral title="复曲线积分"}
设函数 $f$ 在分段光滑有向曲线 $C$ 上连续，定义 $f$ 沿 $C$ 的复曲线积分（Complex Contour Integral）为

$$
\int_C f\left(z\right) \dif z \coloneqq \int_a^b f\left(z\left(t\right)\right) z'\left(t\right) \dif t.
$$ {#eq-ca-contour-integral}

  当 $C$ 为闭曲线时，常记作 $\displaystyle \oint_C f\left(z\right) \dif z$；若无特别说明，简单闭曲线默认取正向（逆时针方向，使曲线所围内部区域始终位于前进方向的左侧）。
:::

复曲线积分的值与保持定向的参数化选择无关；若将曲线定向反转（记作 $-C$），则积分变号：$\displaystyle \int_{-C} f\left(z\right) \dif z = -\int_C f\left(z\right) \dif z$。将 $f = u + \mathrm{i}v$ 与 $\mathrm{d}z = \mathrm{d}x + \mathrm{i}\,\mathrm{d}y$ 代入定义 @ref(eq-ca-contour-integral)，复积分可分解为两个实平面第二型曲线积分（@ref(def-va-line-vector)）：

$$
\int_C f\left(z\right) \dif z = \int_C \left(u \dif x - v \dif y\right) + \mathrm{i}\int_C \left(v \dif x + u \dif y\right).
$$ {#eq-ca-contour-real-imag}

与实变定积分不同，一般连续复变函数的积分强烈依赖路径选择。例如，对非解析函数 $f\left(z\right) = \bar{z}$ 从 $0$ 到 $1 + \mathrm{i}$ 积分：沿直线段得 $1$（或沿 $0 \to 1 \to 1 + \mathrm{i}$ 与 $0 \to \mathrm{i} \to 1 + \mathrm{i}$ 分别得到不同结果）；再如考察绕原点逆时针一周的圆周 $C_R \colon z\left(t\right) = R\mathrm{e}^{\mathrm{i}t}$（$0 \leq t \leq 2\pi$），对任意整数 $n \in \ZZ$ 直接参数化计算得

$$
\oint_{\left\lvert z \right\rvert = R} z^n \dif z = \int_0^{2\pi} R^n \mathrm{e}^{\mathrm{i}nt} \cdot \mathrm{i}R\mathrm{e}^{\mathrm{i}t} \dif t = \mathrm{i}R^{n+1} \int_0^{2\pi} \mathrm{e}^{\mathrm{i}\left(n+1\right)t} \dif t =
  \begin{cases}
    2\pi\mathrm{i}, & n = -1, \\
    0, & n \neq -1.
  \end{cases}
$$ {#eq-ca-circle-power}

这一看似朴素的基本积分正是整个柯西积分公式与留数理论的代数内核。

在估计无穷远圆弧或小圆弧上复积分的极限行为时，最常使用的分析工具是 ML 不等式。

::: lemma {#lem-ca-ml title="ML 不等式（Estimation Lemma）"}
设 $C$ 为长度为 $\displaystyle L = \int_a^b \left\lvert z'\left(t\right) \right\rvert \dif t$ 的分段光滑曲线，函数 $f$ 在 $C$ 上连续且满足 $\left\lvert f\left(z\right) \right\rvert \leq M$（对一切 $z \in C$），则有

$$
\left\lvert \int_C f\left(z\right) \dif z \right\rvert \leq M L.
$$ {#eq-ca-ml}
:::

::: proof
由复值积分的模长不等式直接得到

$$
\begin{aligned}
\left\lvert \int_C f\left(z\right) \dif z \right\rvert &= \left\lvert \int_a^b f\left(z\left(t\right)\right) z'\left(t\right) \dif t \right\rvert \\
  &\leq \int_a^b \left\lvert f\left(z\left(t\right)\right) \right\rvert \left\lvert z'\left(t\right) \right\rvert \dif t \\
  &\leq M \int_a^b \left\lvert z'\left(t\right) \right\rvert \dif t \\
  &= M L.
\end{aligned}
$$ {numbered=false}
:::

### 柯西积分定理与原函数存在性

当被积函数在区域内解析时，复曲线积分呈现出惊人的路径无关性。

::: theorem {#thm-ca-cauchy-theorem title="柯西积分定理（柯西–古萨定理，Cauchy–Goursat Theorem）"}
设函数 $f$ 在单连通区域 $D \subseteq \CC$ 内解析，$C$ 为 $D$ 内任意一条分段光滑闭曲线，则

$$
\oint_C f\left(z\right) \dif z = 0.
$$ {#eq-ca-cauchy-theorem}
:::

在早期柯西的证明中，若额外假设 $f'$ 连续（从而 $u, v$ 具有连续一阶偏导数），则对@ref(eq-ca-contour-real-imag)应用格林公式（@ref(thm-va-green)）并代入 C–R 方程 @ref(eq-ca-cr)，立得

$$
\oint_C f\left(z\right) \dif z = \iint_{\Omega} \left(-v_x - u_y\right) \dif x \dif y + \mathrm{i}\iint_{\Omega} \left(u_x - v_y\right) \dif x \dif y = 0.
$$ {numbered=false}

古萨（Goursat）通过巧妙的三角形四等分逼近论证，完全去除了 $f'$ 连续的冗余假设，证明了仅由复可微性即可推出@ref(eq-ca-cauchy-theorem)[@ahlfors-complex; @stein-shakarchi-complex]。

柯西积分定理直接带来两项极其有用的推论：

1. 路径无关性与原函数存在性：若 $f$ 在单连通区域 $D$ 内解析，则对 $D$ 内连接相同起点与终点的任意两条分段光滑曲线 $C_1, C_2$，有 $\displaystyle \int_{C_1} f\left(z\right) \dif z = \int_{C_2} f\left(z\right) \dif z$。由此固定基准点 $z_0 \in D$，函数

$$
F\left(z\right) \coloneqq \int_{z_0}^z f\left(\zeta\right) \dif\zeta
$$ {#eq-ca-antiderivative}

  在 $D$ 上良定义且解析，满足 $F'\left(z\right) = f\left(z\right)$，同时牛顿–莱布尼茨公式 $\displaystyle \int_{z_1}^{z_2} f\left(z\right) \dif z = F\left(z_2\right) - F\left(z_1\right)$ 成立。

2. 多连通区域的围道变形原理：设 $D$ 是由外边界正向简单闭曲线 $C$ 与内部互不相交的若干正向简单闭曲线 $C_1, \dots, C_m$ 围成的有界多连通区域。若 $f$ 在 $D$ 内解析且在闭包 $\overline{D}$ 上连续，则通过引入割线将 $D$ 剖分为单连通区域并应用@ref(thm-ca-cauchy-theorem)，割线上的往返积分相互抵消，遂得

$$
\oint_C f\left(z\right) \dif z = \sum_{k=1}^{m} \oint_{C_k} f\left(z\right) \dif z.
$$ {#eq-ca-multiply-connected}

  特别地，只要积分路径在连续变形过程中不跨越 $f$ 的奇点，其围道积分值便保持不变。

## 柯西积分公式与高阶导数公式 {#sec-ca-cauchy-formula}

### 柯西积分公式

若被积函数在闭曲线内部出现一阶极点 $\left(z - z_0\right)^{-1}$，围道积分不再为零，而是精确地提取出解析函数在内部点 $z_0$ 处的取值。

::: theorem {#thm-ca-cauchy-formula title="柯西积分公式（Cauchy's Integral Formula）"}
设 $C$ 为正向分段光滑简单闭曲线，$f$ 在 $C$ 所围区域 $D$ 内解析并在闭包 $\overline{D} = D \cup C$ 上连续。则对区域内部任意一点 $z_0 \in D$，恒有

$$
f\left(z_0\right) = \frac{1}{2\pi\mathrm{i}} \oint_C \frac{f\left(z\right)}{z - z_0} \dif z.
$$ {#eq-ca-cauchy-formula}
:::

::: proof
取充分小的半径 $\rho > 0$，使正向圆周 $C_\rho \colon \left\lvert z - z_0 \right\rvert = \rho$ 完全落在 $D$ 内。函数 $g\left(z\right) \coloneqq f\left(z\right) / \left(z - z_0\right)$ 在 $C$ 与 $C_\rho$ 围成的双连通区域内解析，由多连通区域变形公@ref(eq-ca-multiply-connected)与基本圆周积分 @ref(eq-ca-circle-power)得

$$
\begin{aligned}
\oint_C \frac{f\left(z\right)}{z - z_0} \dif z &= \oint_{C_\rho} \frac{f\left(z\right)}{z - z_0} \dif z \\
  &= f\left(z_0\right) \oint_{C_\rho} \frac{\mathrm{d}z}{z - z_0} + \oint_{C_\rho} \frac{f\left(z\right) - f\left(z_0\right)}{z - z_0} \dif z \\
  &= 2\pi\mathrm{i} f\left(z_0\right) + I_\rho.
\end{aligned}
$$ {numbered=false}

  因 $f$ 在 $z_0$ 处连续，对任意 $\varepsilon > 0$，当 $\rho$ 充分小时，在 $C_\rho$ 上有 $\left\lvert f\left(z\right) - f\left(z_0\right) \right\rvert < \varepsilon$。由 ML 不等@ref(eq-ca-ml)得

$$
\left\lvert I_\rho \right\rvert \leq \frac{\varepsilon}{\rho} \cdot 2\pi\rho = 2\pi\varepsilon.
$$ {numbered=false}

  因 $\varepsilon > 0$ 任意而 $I_\rho$ 与 $\rho$ 无关，故 $I_\rho = 0$，即证@ref(eq-ca-cauchy-formula)。
:::

柯西积分公式揭示了解析函数的一项惊人特性：解析函数在区域内部每一点的取值都被其在边界曲线 $C$ 上的取值完全唯一地编码。

### 高阶导数公式、柯西估计与平均值性质

对@ref(eq-ca-cauchy-formula)中的参数 $z_0$ 在积分号下逐次求导（可由控制收敛与差分估计严格证明其合法性[@stein-shakarchi-complex]），即得高阶导数公式。

::: theorem {#thm-ca-cauchy-higher title="高阶柯西积分公式"}
在@ref(thm-ca-cauchy-formula) 的条件下，函数 $f$ 在区域 $D$ 内存在任意阶复导数，且对一切 $z_0 \in D$ 与整数 $n \geq 0$ 有

$$
f^{\left(n\right)}\left(z_0\right) = \frac{n!}{2\pi\mathrm{i}} \oint_C \frac{f\left(z\right)}{\left(z - z_0\right)^{n+1}} \dif z.
$$ {#eq-ca-cauchy-higher}
:::

@ref(thm-ca-cauchy-higher) 直接蕴含解析函数的无穷次可微性：在复分析中，开集上只要一次复可微，其导函数本身亦自动解析，从而任意阶导数均存在且解析；这与实变函数（例如 $C^1$ 函数未必二阶可微）形成鲜明对比。

::: example {#exa-ca-cauchy-higher-eval title="利用高阶柯西积分公式求围道积分"}
计算围道积分 $\displaystyle I_1 = \oint_{\left\lvert z \right\rvert = 2} \frac{\mathrm{e}^z}{\left(z - 1\right)^3} \dif z$ 与 $\displaystyle I_2 = \oint_{\left\lvert z \right\rvert = 1} \frac{\sin z}{z^4} \dif z$。
  对于 $I_1$，分子 $f\left(z\right) = \mathrm{e}^z$ 为整函数且 $z_0 = 1$ 位于圆盘 $\left\lvert z \right\rvert < 2$ 内部，由@ref(eq-ca-cauchy-higher)取 $n = 2$ 得

$$
I_1 = \frac{2\pi\mathrm{i}}{2!} \left.\frac{\mathrm{d}^{2} \mathrm{e}^z}{\mathrm{d} z^{2}}\right|_{z=1} = \pi\mathrm{i}\mathrm{e}.
$$ {numbered=false}

  对于 $I_2$，分子 $g\left(z\right) = \sin z$ 为整函数且 $z_0 = 0$ 在单位圆内部，取 $n = 3$ 且 $g'''\left(0\right) = -\cos 0 = -1$，得

$$
I_2 = \frac{2\pi\mathrm{i}}{3!} g'''\left(0\right) = -\frac{\pi\mathrm{i}}{3}.
$$ {numbered=false}
:::

将 ML 不等式直接应用于以 $z_0$ 为中心、半径为 $R$ 的圆周上的高阶积分公@ref(eq-ca-cauchy-higher)，立刻获得对各阶导数的精确控制。

::: corollary {#cor-ca-cauchy-estimates title="柯西估计（Cauchy's Estimates）与平均值性质"}
设 $f$ 在闭圆盘 $\left\lvert z - z_0 \right\rvert \leq R$ 的邻域内解析，且在圆周 $\left\lvert z - z_0 \right\rvert = R$ 上满足 $\left\lvert f\left(z\right) \right\rvert \leq M$，则对一切非负整数 $n \geq 0$ 有柯西估计：

$$
\left\lvert f^{\left(n\right)}\left(z_0\right) \right\rvert \leq \frac{n! M}{R^n}.
$$ {#eq-ca-cauchy-estimates}

  同时，在@ref(eq-ca-cauchy-formula)中令 $z = z_0 + R\mathrm{e}^{\mathrm{i}\theta}$ 即得平均值性质（Mean Value Property）：

$$
f\left(z_0\right) = \frac{1}{2\pi} \int_0^{2\pi} f\left(z_0 + R\mathrm{e}^{\mathrm{i}\theta}\right) \dif\theta.
$$ {#eq-ca-mean-value}
:::

对@ref(eq-ca-mean-value)取实部可知，调和函数在圆心处的取值同样等于其在圆周上的算术平均值。

## 刘维尔定理、最大模原理与解析函数刚性 {#sec-ca-rigidity}

### 刘维尔定理与代数学基本定理

柯西估计表明，整函数在全局范围内的增长速度严格制约其高阶导数，最著名的推论便是刘维尔定理。

::: theorem {#thm-ca-liouville title="刘维尔定理（Liouville's Theorem）"}
若 $f$ 为整函数且在全平面有界（即存在常数 $M > 0$ 使对一切 $z \in \CC$ 有 $\left\lvert f\left(z\right) \right\rvert \leq M$），则 $f$ 必为常数函数。
:::

::: proof
对任意固定点 $z_0 \in \CC$ 与任意半径 $R > 0$，由柯西估计 @ref(eq-ca-cauchy-estimates)（取 $n = 1$）得

$$
\left\lvert f'\left(z_0\right) \right\rvert \leq \frac{M}{R}.
$$ {numbered=false}

  令 $R \to \infty$ 得 $f'\left(z_0\right) = 0$。因 $z_0 \in \CC$ 任意且复平面连通，故 $f$ 在 $\CC$ 上恒为常数。
:::

类似地，若整函数满足多项式增长估计 $\left\lvert f\left(z\right) \right\rvert \leq A + B\left\lvert z \right\rvert^m$，则由 $n > m$ 时的柯西估计 $\left\lvert f^{\left(n\right)}\left(0\right) \right\rvert \leq n!\left(A + B R^m\right) / R^n \to 0$ 可证 $f$ 必为次数不超过 $m$ 的多项式。刘维尔定理还给出了代数学基本定理最简洁的复分析证明。

::: theorem {#thm-ca-fta title="代数学基本定理（Fundamental Theorem of Algebra）"}
任意次数 $n \geq 1$ 的复系数多项式 $p\left(z\right) = a_n z^n + \dots + a_1 z + a_0$（$a_n \neq 0$）在复数域 $\CC$ 中至少存在一个零点。
:::

::: proof
反设 $p\left(z\right)$ 在 $\CC$ 上没有零点，则倒数函数 $f\left(z\right) \coloneqq 1 / p\left(z\right)$ 在全平面解析（即整函数）。由于当 $\left\lvert z \right\rvert \to \infty$ 时 $\left\lvert p\left(z\right) \right\rvert = \left\lvert z \right\rvert^n \left\lvert a_n + a_{n-1} z^{-1} + \dots + a_0 z^{-n} \right\rvert \to \infty$，存在 $R > 0$ 使得当 $\left\lvert z \right\rvert > R$ 时 $\left\lvert f\left(z\right) \right\rvert \leq 1$。又因连续函数 $\left\lvert f\left(z\right) \right\rvert$ 在紧闭圆盘 $\left\lvert z \right\rvert \leq R$ 上有界，故 $f$ 为有界整函数。由刘维尔定理，$f$ 恒为常数，从而 $p\left(z\right)$ 为常数，与 $\deg p = n \geq 1$ 矛盾。
:::

### 最大模原理与最小模原理

::: theorem {#thm-ca-max-modulus title="最大模原理与最小模原理"}
设 $f$ 在区域 $D \subseteq \CC$ 内解析且非常数，则 $\left\lvert f\left(z\right) \right\rvert$ 不能在 $D$ 的任何内点取得局部最大值。特别地，若 $D$ 为有界区域且 $f$ 在闭包 $\overline{D}$ 上连续，则最大模必在边界 $\partial D$ 上取得：

$$
\max_{z \in \overline{D}} \left\lvert f\left(z\right) \right\rvert = \max_{z \in \partial D} \left\lvert f\left(z\right) \right\rvert.
$$ {#eq-ca-max-modulus}

  此外，若非常数解析函数 $f$ 在 $D$ 内无零点，则对 $1 / f$ 应用最大模原理可知，$\left\lvert f\left(z\right) \right\rvert$ 亦不能在 $D$ 的任何内点取得局部最小值（最小模原理）。
:::

::: remark
平均值性质 @ref(eq-ca-mean-value)直观地解释了最大模原理：若内点 $z_0$ 处达到局部最大模 $M = \left\lvert f\left(z_0\right) \right\rvert$，则对足够小的半径 $r$，有

$$
M = \left\lvert f\left(z_0\right) \right\rvert \leq \frac{1}{2\pi} \int_0^{2\pi} \left\lvert f\left(z_0 + r\mathrm{e}^{\mathrm{i}\theta}\right) \right\rvert \dif\theta \leq M,
$$ {numbered=false}

  迫使圆周上恒有 $\left\lvert f \right\rvert = M$，进而由连通性与解析性推出 $f$ 在 $D$ 上恒为常数。由此亦见，若求 $f\left(z\right) = z^2 + 2$ 在闭单位圆盘 $\left\lvert z \right\rvert \leq 1$ 上的极值，因 $f$ 无零点，最大模 $3$ 与最小模 $1$ 均在单位圆周上分别于 $z = \pm 1$ 与 $z = \pm\mathrm{i}$ 处取得。
:::

### 莫雷拉定理、恒等定理与施瓦茨引理

围绕柯西积分理论，还衍生出一组刻画解析函数全局刚性（Rigidity）与几何约束的核心定理，汇总于@ref(tab-ca-rigidity-theorems)。

::: table {#tab-ca-rigidity-theorems caption="解析函数的其他核心结构定理"}
| **定理名称** | **核心结论与意义** |
| --- | --- |
| 莫雷拉定理（Morera's Theorem） | 柯西积分定理的逆定理：若 $f$ 在区域 $D$ 内连续，且沿 $D$ 内每个内部包含于 $D$ 的三角形边界积分均为零，则 $f$ 在 $D$ 内解析。常用于证明一致收敛极限函数的解析性 |
| 恒等定理（Identity Theorem） | 若区域 $D$ 上的两解析函数 $f, g$ 在某点集 $S \subseteq D$ 上相等，且 $S$ 在 $D$ 内存在聚点，则在全区域 $D$ 上恒有 $f \equiv g$。它保证了解析延拓的唯一性 |
| 开映射定理（Open Mapping Theorem） | 非常数解析函数将任意开集映射为开集，直接蕴含最大模原理与调和函数的极值原理 |
| 施瓦茨引理（Schwarz Lemma） | 若全纯函数 $f \colon \mathbb{D} \to \mathbb{D}$ 映单位圆盘 $\mathbb{D} = \left\{z \mid \left\lvert z \right\rvert < 1\right\}$ 到自身且 $f\left(0\right) = 0$，则对一切 $z \in \mathbb{D}$ 有 $\left\lvert f\left(z\right) \right\rvert \leq \left\lvert z \right\rvert$ 及 $\left\lvert f'\left(0\right) \right\rvert \leq 1$；等号成立当且仅当 $f\left(z\right) = \mathrm{e}^{\mathrm{i}\theta} z$ 为旋转变换 |
:::

作为施瓦茨引理的重要推广，结合单位圆盘的莫比乌斯自同构 $\varphi_a\left(z\right) = \frac{z - a}{1 - \bar{a}z}$（$\left\lvert a \right\rvert < 1$），可导出对任意全纯自映射 $f \colon \mathbb{D} \to \mathbb{D}$ 均成立的施瓦茨–皮克不等式（Schwarz–Pick Inequality）：

$$
\begin{aligned}
\left\lvert \frac{f\left(z\right) - f\left(w\right)}{1 - \overline{f\left(w\right)} f\left(z\right)} \right\rvert &\leq \left\lvert \frac{z - w}{1 - \bar{w}z} \right\rvert, \\
\frac{\left\lvert f'\left(z\right) \right\rvert}{1 - \left\lvert f\left(z\right) \right\rvert^2} &\leq \frac{1}{1 - \left\lvert z \right\rvert^2} \qquad \left(z, w \in \mathbb{D}\right),
\end{aligned}
$$ {#eq-ca-schwarz-pick}

这从几何上表明单位圆盘上的全纯自映射在庞加莱双曲度量下必为压缩映射[@ahlfors-complex]。
