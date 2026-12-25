---
id: ch-ca-analytic
title: "复数、复平面与解析函数"
---

# 复数、复平面与解析函数

复变函数（Complex Analysis）与积分变换（Integral Transforms）是现代数学分析与应用数学的两大核心支柱，也是连接偏微分方程、数学物理、信号处理、控制理论、量子力学、流体力学及金融数学的重要桥梁[@ahlfors-complex; @stein-shakarchi-complex]。复变函数研究以复数为自变量的函数，其核心围绕解析性、复积分、幂级数与洛朗级数展开、孤立奇点、留数定理以及共形映射展开；积分变换则通过积分核将原空间中的函数、微分方程或积分方程映入变换空间，使微分、积分与卷积等复杂算子化为代数乘法运算。二者之间存在深刻的内在联系：傅里叶变换与拉普拉斯变换的反演往往借助复平面上的围道积分与留数定理完成，而解析函数的奇点分布与收敛域结构则直接支配积分变换的收敛性与系统稳定性。@ref(tab-ca-overview) 概括了本篇的知识体系。

::: table {#tab-ca-overview caption="复变函数与积分变换整体知识体系"}
| **知识模块** | **英文名称** | **核心研究内容** |
| --- | --- | --- |
| 复数理论 | Complex Numbers | 复数代数运算、几何表示、欧拉公式与单位根 |
| 解析函数 | Analytic Functions | 复可微性、柯西–黎曼方程、调和函数与初等复函数 |
| 复积分 | Complex Integration | 围道积分、柯西积分定理、柯西积分公式与刚性定理 |
| 复级数 | Complex Series | 幂级数、泰勒展开与多圆环洛朗展开 |
| 留数理论 | Residue Theory | 孤立奇点分类、留数计算、实积分求值与辐角原理 |
| 共形映射 | Conformal Mapping | 保角变换、莫比乌斯变换、黎曼映射定理与解析延拓 |
| 傅里叶分析 | Fourier Analysis | 傅里叶级数、傅里叶变换、卷积、广义函数与频谱分析 |
| 拉普拉斯变换 | Laplace Transform | 收敛域、布罗姆维奇反演、常微分方程与线性系统响应 |
| $Z$ 变换与离散变换 | $Z$-Transform & DFT | 离散时间系统、采样定理、快速傅里叶变换与稳定性 |
| 广义变换与时频分析 | Generalized & Time-Frequency | 梅林、汉克尔、希尔伯特、拉东变换与短时傅里叶、小波分析 |
:::

本章从复数域的代数与几何结构出发，建立复平面上的点集拓扑概念，继而严格引入复极限、复导数、柯西–黎曼方程与调和函数，并系统讨论基本初等复变函数及其多值分支结构。

## 复数代数、几何表示与复平面拓扑 {#sec-ca-complex-plane}

### 复数域、模、辐角与共轭

::: definition {#def-ca-complex-number title="复数与复数域"}
形如

$$
z = x + \mathrm{i}y, \qquad x, y \in \RR
$$ {#eq-ca-complex-form}

  的数称为复数（Complex Number），其中虚数单位 $\mathrm{i}$ 满足 $\mathrm{i}^2 = -1$。实数 $x = \operatorname{Re}\left(z\right)$ 称为 $z$ 的实部（Real Part），$y = \operatorname{Im}\left(z\right)$ 称为 $z$ 的虚部（Imaginary Part）。全体复数在通常的复数加法与乘法下构成复数域（Complex Field）：

$$
\CC \coloneqq \left\{x + \mathrm{i}y \mid x, y \in \RR\right\}.
$$ {#eq-ca-complex-field}
:::

在几何上，复数 $z = x + \mathrm{i}y$ 与二维欧氏平面 $\RR^2$ 上的点 $\left(x, y\right)$（或从原点出发的二维向量）一一对应；赋予这种对应关系的平面称为复平面（Complex Plane），其中横轴称为实轴，纵轴称为虚轴。与普通二维向量空间不同，复数域还配备了满足域公理的乘法与除法结构。

对任意复数 $z = x + \mathrm{i}y$，定义其模（Modulus）与共轭复数（Complex Conjugate）分别为

$$
\left\lvert z \right\rvert \coloneqq \sqrt{x^2 + y^2}, \qquad \bar{z} \coloneqq x - \mathrm{i}y.
$$ {#eq-ca-modulus-conjugate}

共轭运算与实部、虚部及模之间满足下列基本恒等式：

$$
z\bar{z} = \left\lvert z \right\rvert^2, \qquad \operatorname{Re} z = \frac{z + \bar{z}}{2}, \qquad \operatorname{Im} z = \frac{z - \bar{z}}{2\mathrm{i}}, \qquad \overline{z_1 z_2} = \bar{z}_1 \bar{z}_2.
$$ {#eq-ca-conjugate-props}

借助共轭复数，任意非零复数 $z \neq 0$ 的乘法逆元可显式写为

$$
\frac{1}{z} = \frac{\bar{z}}{\left\lvert z \right\rvert^2}, \qquad z \neq 0.
$$ {numbered=false}

模长还满足经典的三角不等式（Triangle Inequality）及其反形式：对任意 $z_1, z_2 \in \CC$，有

$$
\bigl\lvert \left\lvert z_1 \right\rvert - \left\lvert z_2 \right\rvert \bigr\rvert \leq \left\lvert z_1 + z_2 \right\rvert \leq \left\lvert z_1 \right\rvert + \left\lvert z_2 \right\rvert.
$$ {#eq-ca-triangle-ineq}

对非零复数 $z$，其对应向量与正实轴之间的有向夹角称为 $z$ 的辐角（Argument），是一个相差 $2\pi$ 整数倍的多值量：

$$
\arg z = \theta + 2k\pi, \qquad k \in \ZZ.
$$ {#eq-ca-argument}

通常约定辐角主值（Principal Argument）$\operatorname{Arg} z$ 唯一落在半开区间 $\left(-\pi, \pi\right]$ 内，即 $-\pi < \operatorname{Arg} z \leq \pi$；零复数 $z = 0$ 没有确定的辐角。

### 欧拉公式、指数形式与棣莫弗公式

连接指数函数、三角函数与复数几何的核心桥梁是欧拉公式。

  对任意实数 $\theta \in \RR$，欧拉公式（Euler's Formula）给出

$$
\mathrm{e}^{\mathrm{i}\theta} = \cos\theta + \mathrm{i}\sin\theta.
$$ {#eq-ca-euler-formula}

  特别地，取 $\theta = \pi$ 即得欧拉恒等式 $\mathrm{e}^{\mathrm{i}\pi} + 1 = 0$。

由@ref(eq-ca-euler-formula)与共轭关系 $\mathrm{e}^{-\mathrm{i}\theta} = \cos\theta - \mathrm{i}\sin\theta$ 立即导出三角函数的指数表示：

$$
\cos\theta = \frac{\mathrm{e}^{\mathrm{i}\theta} + \mathrm{e}^{-\mathrm{i}\theta}}{2}, \qquad \sin\theta = \frac{\mathrm{e}^{\mathrm{i}\theta} - \mathrm{e}^{-\mathrm{i}\theta}}{2\mathrm{i}}.
$$ {#eq-ca-trig-from-euler}

令 $r = \left\lvert z \right\rvert$ 且 $\theta \in \arg z$，则任意非零复数具有代数形式 $z = x + \mathrm{i}y$、三角形式 $z = r\left(\cos\theta + \mathrm{i}\sin\theta\right)$ 以及指数形式 $z = r\mathrm{e}^{\mathrm{i}\theta}$ 三种等价表达。在指数形式下，复数的乘除运算呈现出极其清晰的几何结构：

$$
z_1 z_2 = r_1 r_2 \mathrm{e}^{\mathrm{i}\left(\theta_1 + \theta_2\right)}, \qquad \frac{z_1}{z_2} = \frac{r_1}{r_2}\mathrm{e}^{\mathrm{i}\left(\theta_1 - \theta_2\right)} \quad \left(z_2 \neq 0\right).
$$ {#eq-ca-polar-mul-div}

由此可见，复数相乘在几何上对应“模相乘、辐角相加”，复数相除对应“模相除、辐角相减”；特别地，乘以单位复数 $\mathrm{e}^{\mathrm{i}\theta}$ 等价于绕原点逆时针旋转角度 $\theta$ 而保持长度不变，乘以 $\mathrm{i} = \mathrm{e}^{\mathrm{i}\pi / 2}$ 即逆时针旋转 $90^\circ$。

::: proposition {#prop-ca-demoivre title="棣莫弗公式与复数开方"}
对任意实数 $\theta \in \RR$ 与整数 $n \in \ZZ$，有棣莫弗公式（De Moivre's Formula）：

$$
\left(\cos\theta + \mathrm{i}\sin\theta\right)^n = \cos\left(n\theta\right) + \mathrm{i}\sin\left(n\theta\right), \qquad z^n = r^n \mathrm{e}^{\mathrm{i}n\theta}.
$$ {#eq-ca-demoivre}

  对任意非零复数 $z = r\mathrm{e}^{\mathrm{i}\theta}$ 与正整数 $n \geq 1$，方程 $w^n = z$ 在 $\CC$ 中恰有 $n$ 个互异的 $n$ 次方根：

$$
w_k = \sqrt[n]{r}\exp\left(\mathrm{i}\frac{\theta + 2k\pi}{n}\right), \qquad k = 0, 1, \dots, n - 1.
$$ {#eq-ca-nth-roots}
:::

这 $n$ 个方根均匀分布在以原点为圆心、半径为 $\sqrt[n]{r}$ 的圆周上，相邻两根的辐角相差 $2\pi / n$，构成圆内接正 $n$ 边形的顶点。特别地，方程 $z^n = 1$ 的全部解 $\omega_k = \mathrm{e}^{2\pi\mathrm{i}k / n}$（$k = 0, 1, \dots, n - 1$）称为 $n$ 次单位根（Roots of Unity）。例如五次单位根构成单位圆上的正五边形，相邻辐角间隔 $72^\circ$。单位根的正交性是抽象代数中分圆扩张以及数字信号处理中离散傅里叶变换（DFT）与快速傅里叶变换（FFT）的核心基石。

### 复平面上的集合与拓扑

复变函数的分析理论建立在复平面的度量拓扑基础之上[@rudin-pma; @ahlfors-complex]。设 $z_0 \in \CC$，$r > 0$，称开圆盘 $B\left(z_0, r\right) \coloneqq \left\{z \in \CC \mid \left\lvert z - z_0 \right\rvert < r\right\}$ 为 $z_0$ 的 $r$-邻域，称 $B^*\left(z_0, r\right) \coloneqq \left\{z \in \CC \mid 0 < \left\lvert z - z_0 \right\rvert < r\right\}$ 为 $z_0$ 的去心邻域。@ref(tab-ca-topology) 汇总了复分析中最常使用的点集拓扑概念。

::: table {#tab-ca-topology caption="复平面上的基本点集拓扑概念"}
| **概念** | **英文术语** | **数学含义** |
| --- | --- | --- |
| 邻域 | Neighborhood | 以某点为中心的开圆盘 $B\left(z_0, r\right)$ |
| 去心邻域 | Punctured Neighborhood | 去掉中心点的开圆盘 $0 < \left\lvert z - z_0 \right\rvert < r$ |
| 开集 | Open Set | 每一点都存在完全包含于该集合内的邻域 |
| 闭集 | Closed Set | 包含自身全部极限点（等价于补集为开集） |
| 连通集 | Connected Set | 无法分解为两个互不相交的非空相对开集之并 |
| 区域 | Domain | 非空、开且连通的复平面子集 |
| 单连通区域 | Simply Connected Domain | 区域内任意闭曲线皆可在区域内连续收缩为一点 |
| 多连通区域 | Multiply Connected Domain | 存在无法在区域内连续收缩为一点的闭曲线（含“空洞”） |
| 紧集 | Compact Set | 在 $\CC$ 中等价于有界闭集（海涅–博雷尔定理） |
| 扩充复平面 | Extended Complex Plane | 加入无穷远点 $\infty$ 构成的黎曼球面 $\widehat{\CC} \coloneqq \CC \cup \left\{\infty\right\}$ |
:::

在复分析中，单连通性（Simple Connectedness）扮演着至关重要的拓扑角色：它是柯西积分定理、解析函数原函数存在定理以及单值解析复对数分支存在定理的关键前提条件。如果区域内部存在空洞（例如去心圆盘 $0 < \left\lvert z \right\rvert < 1$ 或圆环 $1 < \left\lvert z \right\rvert < 3$），则环绕空洞的闭合曲线无法在区域内连续收缩为一点，此时围绕该闭曲线的解析函数积分未必为零。

## 复极限、复可微性与柯西–黎曼方程 {#sec-ca-cr-equations}

### 复变函数、复极限与复导数

设 $D \subseteq \CC$ 为非空集合，映射 $f \colon D \to \CC$ 称为复变函数，记作 $w = f\left(z\right)$。将自变量写为 $z = x + \mathrm{i}y$，函数值相应分解为实部与虚部：

$$
f\left(z\right) = u\left(x, y\right) + \mathrm{i}v\left(x, y\right),
$$ {#eq-ca-real-imag-decomp}

其中 $u, v \colon D \to \RR$ 为二元实值函数。因此从实分析视角看，复变函数本质上是二维映射 $\left(x, y\right) \mapsto \left(u\left(x, y\right), v\left(x, y\right)\right)$。例如，对平方函数 $f\left(z\right) = z^2$，展开得 $f\left(x + \mathrm{i}y\right) = \left(x^2 - y^2\right) + 2\mathrm{i}xy$，即 $u\left(x, y\right) = x^2 - y^2$、$v\left(x, y\right) = 2xy$。

复极限 $\displaystyle \lim_{z \to z_0} f\left(z\right) = L$ 是指对任意 $\varepsilon > 0$，存在 $\delta > 0$，使得对所有满足 $0 < \left\lvert z - z_0 \right\rvert < \delta$ 的 $z \in D$ 均有 $\left\lvert f\left(z\right) - L \right\rvert < \varepsilon$；若进一步有 $\displaystyle \lim_{z \to z_0} f\left(z\right) = f\left(z_0\right)$，则称 $f$ 在 $z_0$ 处连续。与一元实函数只需考虑左右极限不同，复平面上点 $z$ 可以从任意方向、沿任意曲线路径趋近 $z_0$，因此仅验证沿实轴与虚轴方向极限相等并不足以断言复极限存在。

::: definition {#def-ca-complex-derivative title="复导数与全纯函数"}
设函数 $f$ 在 $z_0$ 的某个邻域内有定义。若极限

$$
f'\left(z_0\right) \coloneqq \lim_{\Delta z \to 0} \frac{f\left(z_0 + \Delta z\right) - f\left(z_0\right)}{\Delta z}
$$ {#eq-ca-complex-derivative}

  存在（且为有限复数），则称 $f$ 在点 $z_0$ 处复可微（Complex Differentiable），并称 $f'\left(z_0\right)$ 为 $f$ 在 $z_0$ 处的复导数（Complex Derivative）。如果 $f$ 在开集 $\Omega \subseteq \CC$ 内的每一点都复可微，则称 $f$ 在 $\Omega$ 上全纯（Holomorphic）或解析（Analytic）。
:::

复可微性要求差商 $\left(f\left(z_0 + \Delta z\right) - f\left(z_0\right)\right) / \Delta z$ 在 $\Delta z$ 沿复平面上一切方向趋于 $0$ 时均趋于同一个极限，这一条件远比二元实函数的可微性严格。例如 $f\left(z\right) = z^2$ 在全平面复可微且 $f'\left(z\right) = 2z$；而共轭函数 $f\left(z\right) = \bar{z}$ 处处不可复微，因为其差商满足

$$
\frac{\overline{\Delta z}}{\Delta z} =
  \begin{cases}
    1, & \Delta z \in \RR \setminus \left\{0\right\}, \\
    -1, & \Delta z \in \mathrm{i}\RR \setminus \left\{0\right\},
  \end{cases}
$$ {numbered=false}

沿实轴与虚轴趋于 $0$ 时得到不同极限。类似地，模平方函数 $f\left(z\right) = \left\lvert z \right\rvert^2 = z\bar{z}$ 仅在原点 $z = 0$ 处复可微（导数为 $0$），却在任何非空开集上都不解析。

### 柯西–黎曼方程与调和函数

将复导数的定义分别沿实轴增量 $\Delta z = \Delta x$ 与虚轴增量 $\Delta z = \mathrm{i}\Delta y$ 取极限，便立即得到刻画复可微性的核心偏微分方程组[@ahlfors-complex]。

::: theorem {#thm-ca-cr title="柯西–黎曼方程（Cauchy–Riemann Equations）"}
设 $f\left(z\right) = u\left(x, y\right) + \mathrm{i}v\left(x, y\right)$ 定义在 $z_0 = x_0 + \mathrm{i}y_0$ 的邻域内。

1. 必要性：若 $f$ 在 $z_0$ 处复可微，则 $u, v$ 在 $\left(x_0, y_0\right)$ 处的一阶偏导数存在，且满足柯西–黎曼方程（简称 C–R 方程）：

$$
\frac{\partial u}{\partial x} = \frac{\partial v}{\partial y}, \qquad \frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x},
$$ {#eq-ca-cr}

同时复导数可表示为

$$
\begin{aligned}
f'\left(z_0\right) &= u_x\left(x_0, y_0\right) + \mathrm{i}v_x\left(x_0, y_0\right) \\
  &= v_y\left(x_0, y_0\right) - \mathrm{i}u_y\left(x_0, y_0\right).
\end{aligned}
$$ {#eq-ca-cr-deriv}

2. 充分性：若实部 $u$ 与虚部 $v$ 在 $\left(x_0, y_0\right)$ 处实可微（特别地，若 $u, v$ 的一阶偏导数在 $\left(x_0, y_0\right)$ 的邻域内连续），且在该点满足 C–R 方程 @ref(eq-ca-cr)，则 $f$ 在 $z_0$ 处复可微。
:::

::: proof
必要性：若 $f'\left(z_0\right)$ 存在，则令 $\Delta z = \Delta x \to 0$（$\Delta x \in \RR$）得

$$
\begin{aligned}
f'\left(z_0\right) &= \lim_{\Delta x \to 0} \frac{u\left(x_0 + \Delta x, y_0\right) - u\left(x_0, y_0\right)}{\Delta x} + \mathrm{i}\lim_{\Delta x \to 0}\frac{v\left(x_0 + \Delta x, y_0\right) - v\left(x_0, y_0\right)}{\Delta x} \\
  &= u_x + \mathrm{i}v_x.
\end{aligned}
$$ {numbered=false}

  再令 $\Delta z = \mathrm{i}\Delta y \to 0$（$\Delta y \in \RR$），利用 $1 / \mathrm{i} = -\mathrm{i}$ 得

$$
\begin{aligned}
f'\left(z_0\right) &= \lim_{\Delta y \to 0} \frac{u\left(x_0, y_0 + \Delta y\right) - u\left(x_0, y_0\right)}{\mathrm{i}\Delta y} + \mathrm{i}\lim_{\Delta y \to 0}\frac{v\left(x_0, y_0 + \Delta y\right) - v\left(x_0, y_0\right)}{\mathrm{i}\Delta y} \\
  &= v_y - \mathrm{i}u_y.
\end{aligned}
$$ {numbered=false}

  比较两式的实部与虚部，即得@ref(eq-ca-cr)与@ref(eq-ca-cr-deriv)。

  充分性：由 $u, v$ 在 $\left(x_0, y_0\right)$ 处实可微，对 $\Delta z = \Delta x + \mathrm{i}\Delta y$ 有

$$
\begin{aligned}
\Delta u &= u_x \Delta x + u_y \Delta y + o\left(\left\lvert \Delta z \right\rvert\right), \\
    \Delta v &= v_x \Delta x + v_y \Delta y + o\left(\left\lvert \Delta z \right\rvert\right).
\end{aligned}
$$ {numbered=false}

  代入 C–R 方程 $v_y = u_x$ 与 $u_y = -v_x$，重组得

$$
\begin{aligned}
\Delta f &= \Delta u + \mathrm{i}\Delta v \\
  &= u_x\left(\Delta x + \mathrm{i}\Delta y\right) + \mathrm{i}v_x\left(\Delta x + \mathrm{i}\Delta y\right) + o\left(\left\lvert \Delta z \right\rvert\right) \\
  &= \left(u_x + \mathrm{i}v_x\right)\Delta z + o\left(\left\lvert \Delta z \right\rvert\right).
\end{aligned}
$$ {numbered=false}

  两边除以 $\Delta z$ 并令 $\Delta z \to 0$，即证 $f'\left(z_0\right) = u_x + \mathrm{i}v_x$ 存在。
:::

需要警惕的是，仅在一点满足 C–R 方程而缺乏实可微性（或偏导数连续性）并不能保证该点复可微。例如函数 $f\left(z\right) = \left(x^3 + \mathrm{i}y^3\right) / \left(x^2 + y^2\right)$（$z \neq 0$）且 $f\left(0\right) = 0$ 在原点处满足 $u_x = v_y = 1$、$u_y = -v_x = 0$，但沿直线 $y = x$ 趋于原点时差商极限为 $1 / 2$，与沿实轴的极限 $1$ 矛盾，故在原点不可复微。

正如@ref(ch-ca-integration)与@ref(ch-ca-residues)将严格证明的，复分析中有一个与实分析截然不同的刚性奇迹：只要函数在开集上一次复可微（全纯），它便自动无限次复可微，并且在每一点的邻域内均可展开为收敛的泰勒幂级数（解析）。因此，在复分析中“全纯”与“解析”完全等价。@ref(tab-ca-analytic-types) 归纳了复分析中几类最常见的函数族。

::: table {#tab-ca-analytic-types caption="复分析中的主要解析函数类型"}
| **函数类型** | **英文术语** | **核心定义与示例** |
| --- | --- | --- |
| 全纯函数 | Holomorphic Function | 在指定开集 $\Omega$ 内处处复可微的函数 |
| 解析函数 | Analytic Function | 在每一点邻域内可展为收敛幂级数（在 $\CC$ 上与全纯等价） |
| 整函数 | Entire Function | 在整个复平面 $\CC$ 上解析，如 $z^n, \mathrm{e}^z, \sin z, \cos z$ |
| 亚纯函数 | Meromorphic Function | 在区域内除孤立极点外处处解析，如 $1/z, \tan z$ |
| 有理函数 | Rational Function | 两多项式之商 $P\left(z\right) / Q\left(z\right)$，是扩充复平面上的全部亚纯函数 |
:::

::: definition {#def-ca-harmonic title="调和函数与调和共轭"}
设 $u \colon \Omega \to \RR$ 在区域 $\Omega \subseteq \RR^2$ 内具有连续二阶偏导数。若 $u$ 满足二维拉普拉斯方程（Laplace's Equation）

$$
\Delta u \coloneqq \frac{\partial^{2} u}{\partial x^{2}} + \frac{\partial^{2} u}{\partial y^{2}} = 0,
$$ {#eq-ca-laplace-eq}

  则称 $u$ 为 $\Omega$ 上的调和函数（Harmonic Function）。若 $u, v$ 均为 $\Omega$ 上的调和函数且满足 C–R 方程 @ref(eq-ca-cr)（即 $f = u + \mathrm{i}v$ 在 $\Omega$ 上解析），则称 $v$ 为 $u$ 的调和共轭函数（Harmonic Conjugate）。
:::

由于解析函数无限次可微，对其 C–R 方程分别关于 $x$ 与 $y$ 再次求偏导并利用混合偏导数对称性，立刻得到 $u_{xx} + u_{yy} = v_{yx} - v_{xy} = 0$ 与 $v_{xx} + v_{yy} = -u_{yx} + u_{xy} = 0$，即解析函数的实部与虚部必为调和函数。反之，在单连通区域内，任意调和函数 $u$ 皆存在调和共轭 $v$（在相差一个实常数意义下唯一），从而可构造出解析函数 $f = u + \mathrm{i}v$。这一联系使复分析成为求解二维静电场势、稳态热传导与不可压缩无旋流体势场问题的强力工具。

::: example {#exa-ca-cr-harmonic title="利用 C–R 方程验证解析性与构造调和共轭"}
对于 $f\left(z\right) = z^2$，实部 $u = x^2 - y^2$、虚部 $v = 2xy$ 在全平面连续可微，且 $u_x = 2x = v_y$、$u_y = -2y = -v_x$，故 $z^2$ 为整函数。反之，若已知调和函数 $u\left(x, y\right) = x^3 - 3xy^2$，欲求其调和共轭 $v$ 使 $f\left(0\right) = 0$：由 C–R 方程得 $v_y = u_x = 3x^2 - 3y^2$，关于 $y$ 积分得 $v\left(x, y\right) = 3x^2 y - y^3 + \varphi\left(x\right)$；再由 $v_x = -u_y = 6xy$ 得 $6xy + \varphi'\left(x\right) = 6xy$，故 $\varphi\left(x\right) \equiv C$ 为常数。结合 $f\left(0\right) = 0$ 得 $C = 0$，于是 $v = 3x^2 y - y^3$，$f\left(z\right) = z^3$。
:::

### Wirtinger 导数

在现代复数优化、通信信号处理与复值神经网络中，经常需要处理同时显式依赖 $z$ 与 $\bar{z}$ 的非全纯函数（尤其是实值损失函数）。为此引入 Wirtinger 微分算子：

$$
\frac{\partial }{\partial z} \coloneqq \frac{1}{2}\left(\frac{\partial }{\partial x} - \mathrm{i}\frac{\partial }{\partial y}\right), \qquad \frac{\partial }{\partial \bar{z}} \coloneqq \frac{1}{2}\left(\frac{\partial }{\partial x} + \mathrm{i}\frac{\partial }{\partial y}\right).
$$ {#eq-ca-wirtinger}

直接展开 $\frac{\partial f}{\partial \bar{z}} = \frac{1}{2}\left[\left(u_x - v_y\right) + \mathrm{i}\left(v_x + u_y\right)\right]$ 可见，对实可微函数 $f$ 而言，柯西–黎曼方程 @ref(eq-ca-cr)等价于极为紧凑的单一复方程：

$$
\frac{\partial f}{\partial \bar{z}} = 0.
$$ {#eq-ca-wirtinger-cr}

形式上，Wirtinger 导数允许我们将 $z$ 与 $\bar{z}$ 视作彼此独立的变元按常规微积分法则求导。例如，实值二次损失函数 $L\left(z\right) = \left\lvert z \right\rvert^2 = z\bar{z}$ 虽非全纯函数，却满足 $\frac{\partial L}{\partial z} = \bar{z}$ 与 $\frac{\partial L}{\partial \bar{z}} = z$；在基于梯度的复变量优化中，实函数 $L\left(z\right)$ 的最速上升方向恰由共轭梯度 $\frac{\partial L}{\partial \bar{z}}$ 给出。

## 基本初等复变函数与多值分支 {#sec-ca-elementary-functions}

将实分析中的指数、对数、幂函数及三角函数延拓到复平面时，不仅保持了原有的微分法则与代数恒等式，更揭示出周期性、无界性与多值分支等全新现象[@ahlfors-complex; @stein-shakarchi-complex]。

### 复指数函数、复三角函数与双曲函数

::: definition {#def-ca-exp title="复指数函数"}
对任意复数 $z = x + \mathrm{i}y \in \CC$，定义复指数函数（Complex Exponential）为

$$
\mathrm{e}^z = \exp\left(z\right) \coloneqq \mathrm{e}^x\left(\cos y + \mathrm{i}\sin y\right).
$$ {#eq-ca-exp}
:::

易验证 $u = \mathrm{e}^x \cos y$ 与 $v = \mathrm{e}^x \sin y$ 在全平面满足 C–R 方程，故 $\mathrm{e}^z$ 是整函数，且满足 $\frac{\mathrm{d} \mathrm{e}^z}{\mathrm{d} z} = \mathrm{e}^z$ 与加法定理 $\mathrm{e}^{z_1 + z_2} = \mathrm{e}^{z_1}\mathrm{e}^{z_2}$。复指数函数永不取零，并具有下列特征性质：

$$
\mathrm{e}^{z + 2\pi\mathrm{i}} = \mathrm{e}^z, \qquad \left\lvert \mathrm{e}^z \right\rvert = \mathrm{e}^{\operatorname{Re} z}, \qquad \arg\left(\mathrm{e}^z\right) = \operatorname{Im} z + 2k\pi \quad \left(k \in \ZZ\right).
$$ {#eq-ca-exp-props}

这表明 $\mathrm{e}^z$ 是以 $2\pi\mathrm{i}$ 为基本周期的纯虚周期函数；其实部控制振幅衰减或增长，虚部控制相位旋转。在物理与工程中，含复频率参数的指数信号 $\mathrm{e}^{\left(-a + \mathrm{i}\omega\right)t} = \mathrm{e}^{-at}\mathrm{e}^{\mathrm{i}\omega t}$（$a > 0$）将指数衰减包络 $\mathrm{e}^{-at}$ 与角频率为 $\omega$ 的谐波振荡统一为单一复指数，是描述阻尼振荡与线性系统模态响应的通用语言。

借助复指数函数，可直接将正弦、余弦与双曲函数解析延拓为整个复平面上的整函数：

$$
\sin z \coloneqq \frac{\mathrm{e}^{\mathrm{i}z} - \mathrm{e}^{-\mathrm{i}z}}{2\mathrm{i}}, \quad \cos z \coloneqq \frac{\mathrm{e}^{\mathrm{i}z} + \mathrm{e}^{-\mathrm{i}z}}{2}, \quad \sinh z \coloneqq \frac{\mathrm{e}^z - \mathrm{e}^{-z}}{2}, \quad \cosh z \coloneqq \frac{\mathrm{e}^z + \mathrm{e}^{-z}}{2}.
$$ {#eq-ca-trig-hyp}

两类函数在复平面上通过旋转自变量 $90^\circ$ 彼此转化：

$$
\sin\left(\mathrm{i}z\right) = \mathrm{i}\sinh z, \qquad \cos\left(\mathrm{i}z\right) = \cosh z.
$$ {#eq-ca-trig-hyp-rel}

所有实三角恒等式（如 $\sin^2 z + \cos^2 z = 1$）与求导公式在复平面上依然成立；但必须注意，$\sin z$ 与 $\cos z$ 在复平面上不再有界。事实上，由 $\left\lvert \sin\left(x + \mathrm{i}y\right) \right\rvert^2 = \sin^2 x + \sinh^2 y$ 可知，当 $\left\lvert y \right\rvert \to \infty$ 时 $\left\lvert \sin z \right\rvert$ 呈指数增长，因此方程 $\sin z = 2$ 在复数域中存在无穷多解。

### 复对数函数、复幂函数与分支割线

由于复指数函数以 $2\pi\mathrm{i}$ 为周期，其逆映射自然呈现多值性。

::: definition {#def-ca-log-power title="复对数与复幂函数"}
对任意非零复数 $z = r\mathrm{e}^{\mathrm{i}\theta} \in \CC \setminus \left\{0\right\}$，定义多值复对数函数（Complex Logarithm）及其主值（Principal Branch）分别为

$$
\log z \coloneqq \ln\left\lvert z \right\rvert + \mathrm{i}\arg z = \ln r + \mathrm{i}\left(\theta + 2k\pi\right) \quad \left(k \in \ZZ\right), \qquad \operatorname{Log} z \coloneqq \ln\left\lvert z \right\rvert + \mathrm{i}\operatorname{Arg} z.
$$ {#eq-ca-log}

  对任意复常数 $\alpha \in \CC$，定义一般复幂函数（Complex Power Function）为

$$
z^\alpha \coloneqq \exp\left(\alpha \log z\right).
$$ {#eq-ca-power}
:::

例如，$\log\left(-1\right) = \mathrm{i}\left(\pi + 2k\pi\right)$（$k \in \ZZ$），主值 $\operatorname{Log}\left(-1\right) = \mathrm{i}\pi$；对复幂 $\mathrm{i}^{\mathrm{i}}$，计算得

$$
\mathrm{i}^{\mathrm{i}} = \exp\left(\mathrm{i}\log\mathrm{i}\right) = \exp\left(\mathrm{i} \cdot \mathrm{i}\left(\frac{\pi}{2} + 2k\pi\right)\right) = \mathrm{e}^{-\pi / 2 - 2k\pi} \qquad \left(k \in \ZZ\right),
$$ {numbered=false}

其主值为 $\mathrm{e}^{-\pi / 2} \approx 0.20788$，揭示了两个虚数作幂运算可得到正实数的奇妙事实。当 $\alpha$ 为整数时，$z^\alpha$ 为单值函数；当 $\alpha = p / q$ 为既约分数时，$z^\alpha$ 恰有 $q$ 个分支；当 $\alpha$ 为无理数或非实复数时，$z^\alpha$ 具有无穷多个分支。

多值函数的本质障碍源于分支点（Branch Point）。以平方根函数 $w = \sqrt{z} = \sqrt{r}\,\mathrm{e}^{\mathrm{i}\theta / 2}$ 为例，当点 $z$ 围绕原点 $z = 0$ 逆时针旋转一周（$\theta \mapsto \theta + 2\pi$）时，函数值变为

$$
\sqrt{r}\,\mathrm{e}^{\mathrm{i}\left(\theta + 2\pi\right) / 2} = -\sqrt{r}\,\mathrm{e}^{\mathrm{i}\theta / 2},
$$ {numbered=false}

未能回到初始值，故 $z = 0$（以及无穷远点 $\infty$）是 $\sqrt{z}$ 的分支点。同样，无法在整个去心平面 $\CC \setminus \left\{0\right\}$ 上定义连续的单值对数函数。为了在区域上构造单值解析分支，需要从复平面中移除一条连接分支点的曲线，称为支割线（Branch Cut）。最常见的构造是挖去非正实轴，令割缝平面为

$$
\CC_{-} \coloneqq \CC \setminus \left(-\infty, 0\right].
$$ {#eq-ca-slit-plane}

在单连通区域 $\CC_{-}$ 上，辐角主值 $\operatorname{Arg} z \in \left(-\pi, \pi\right)$ 连续且调和，从而主值对数 $\operatorname{Log} z$ 与主值幂函数 $\exp\left(\alpha\operatorname{Log} z\right)$ 在 $\CC_{-}$ 上均单值解析，且满足求导法则

$$
\frac{\mathrm{d} \operatorname{Log} z}{\mathrm{d} z} = \frac{1}{z}, \qquad z \in \CC \setminus \left(-\infty, 0\right].
$$ {#eq-ca-log-deriv}

在使用主值运算时须格外小心：由于 $\operatorname{Arg} z$ 被限制在 $\left(-\pi, \pi\right]$ 内，实数情形常见的恒等式 $\operatorname{Log}\left(z_1 z_2\right) = \operatorname{Log} z_1 + \operatorname{Log} z_2$、$\sqrt{z_1 z_2} = \sqrt{z_1}\sqrt{z_2}$ 以及 $\operatorname{Log}\left(\mathrm{e}^z\right) = z$ 在复平面上并不恒成立，仅当辐角之和（或 $\operatorname{Im} z$）恰好落在主值区间 $\left(-\pi, \pi\right]$ 内时才成立。
