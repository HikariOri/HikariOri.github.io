---
id: ch-na-nonlinear
title: "非线性方程与方程组的数值求解"
---

# 非线性方程与方程组的数值求解

求解非线性方程 $f\left(x\right) = 0$ 或非线性方程组 $\mathbf{F}\left(\mathbf{x}\right) = \mathbf{0}$ 是科学计算中最基础的数值任务之一。诸如五次以上代数方程 $x^5 + x - 1 = 0$（由 Abel–Ruffini 定理一般无根式解）、超越方程 $\mathrm{e}^{-x} = x$ 与 $x = \cos x$、金融中的内部收益率（IRR）与隐含波动率反演、以及隐式微分方程的时间步进，都必须借助迭代算法逐次逼近零点[@burden-faires; @nocedal-wright]。

## 一元非线性方程的经典求根算法 {#sec-na-scalar-root}

### 二分法与包围区间思想

二分法（Bisection Method）直接建立在连续函数的介值定理之上：若 $f \in C\left[a, b\right]$ 且满足端点异号条件 $f\left(a\right)f\left(b\right) < 0$，则开区间 $\left(a, b\right)$ 内至少存在一个实根 $x^*$。算法在每一步计算当前包围区间 $\left[a_k, b_k\right]$ 的中点 $c_k = \left(a_k + b_k\right)/2$（实际编程中为防 $a_k + b_k$ 溢出或偏离区间，推荐写作 $a_k + \left(b_k - a_k\right)/2$）：若 $f\left(c_k\right) = 0$ 则已得精确根；若 $f\left(a_k\right)f\left(c_k\right) < 0$ 则令 $\left[a_{k+1}, b_{k+1}\right] = \left[a_k, c_k\right]$，否则令 $\left[a_{k+1}, b_{k+1}\right] = \left[c_k, b_k\right]$。

经过 $n$ 次区间折半后，包围区间长度严格满足 $b_n - a_n = \left(b - a\right) / 2^n$。若以第 $n$ 个区间的中点 $x_n \coloneqq \left(a_n + b_n\right)/2$ 作为近似解，则其绝对误差满足先验上界

$$
\left\lvert x_n - x^* \right\rvert \leq \frac{b - a}{2^{n+1}}.
$$ {#eq-na-bisection-bound}

因此，欲使绝对误差不超过容限 $\varepsilon > 0$，所需的区间折半次数上界为 $n \geq \log_2\bigl(\left(b - a\right)/\varepsilon\bigr) - 1$（或若记 $x_1 = \left(a+b\right)/2$ 为第 $1$ 步，则 $n \geq \lceil\log_2\left(\left(b-a\right)/\varepsilon\right)\rceil$ 即可保证半宽 $\leq \varepsilon$）。二分法的突出优点是全局必然收敛、不需要导数信息且对函数光滑性要求极低；缺点是收敛速度仅为线性的（约每 $3.32$ 步增加 $1$ 位十进制精度），且无法检测偶数重根（无变号特征）。

### 不动点迭代与压缩映射定理

将求根问题 $f\left(x\right) = 0$ 等价改写为不动点方程 $x = g\left(x\right)$，便可构造不动点迭代（Fixed-point Iteration）：

$$
x_{k+1} = g\left(x_k\right), \qquad k = 0, 1, 2, \dots.
$$ {#eq-na-fixed-point}

例如 $x = \cos x$ 直接给出 $x_{k+1} = \cos x_k$。然而同一个方程往往存在多种等价改写方式，它们的收敛性可能截然相反。其收敛理论由泛函分析中的 Banach 压缩映射定理刻画。

::: theorem {#thm-na-fixed-point title="不动点迭代的全局与局部收敛定理"}
1. （全局压缩条件）设 $g \in C\left[a, b\right]$ 将闭区间 $\left[a, b\right]$ 映入自身（即对一切 $x \in \left[a, b\right]$ 有 $g\left(x\right) \in \left[a, b\right]$），且存在常数 $q \in \left(0, 1\right)$ 使得对一切 $x, y \in \left[a, b\right]$ 满足 $\left\lvert g\left(x\right) - g\left(y\right) \right\rvert \leq q \left\lvert x - y \right\rvert$（特别地，当 $g$ 可微且 $\left\lvert g'\left(x\right) \right\rvert \leq q < 1$ 时成立）。则 $g$ 在 $\left[a, b\right]$ 内存在唯一不动点 $x^*$，对任意初值 $x_0 \in \left[a, b\right]$ 迭代 @ref(eq-na-fixed-point)均收敛于 $x^*$，且满足误差估计

$$
\left\lvert x_k - x^* \right\rvert \leq q^k \left\lvert x_0 - x^* \right\rvert, \qquad
      \left\lvert x_k - x^* \right\rvert \leq \frac{q^k}{1 - q}\left\lvert x_1 - x_0 \right\rvert.
$$ {#eq-na-fp-error}

2. （局部收敛判据）设 $x^* = g\left(x^*\right)$ 且 $g'$ 在 $x^*$ 附近连续。若 $\left\lvert g'\left(x^*\right) \right\rvert < 1$，则存在 $x^*$ 的邻域使得从其中任意初值出发迭代均收敛于 $x^*$，且当 $g'\left(x^*\right) \neq 0$ 时为线性收敛，渐近误差常数为 $\left\lvert g'\left(x^*\right) \right\rvert$；若 $\left\lvert g'\left(x^*\right) \right\rvert > 1$，则对任意 $x_0 \neq x^*$ 迭代在局部发散。
:::

::: proof
存在性可由辅助函数 $h\left(x\right) = g\left(x\right) - x$ 在端点 $h\left(a\right) \geq 0$、$h\left(b\right) \leq 0$ 上应用介值定理直接证得。若存在两个不动点 $x^*, y^*$，则 $\left\lvert x^* - y^* \right\rvert = \left\lvert g\left(x^*\right) - g\left(y^*\right) \right\rvert \leq q \left\lvert x^* - y^* \right\rvert$，由 $q < 1$ 必有 $x^* = y^*$。误差界由递推 $\left\lvert x_k - x^* \right\rvert = \left\lvert g\left(x_{k-1}\right) - g\left(x^*\right) \right\rvert \leq q \left\lvert x_{k-1} - x^* \right\rvert \leq q^k \left\lvert x_0 - x^* \right\rvert$ 立得；再对 $\displaystyle \left\lvert x_m - x_k \right\rvert \leq \sum_{j=k}^{m-1} q^j \left\lvert x_1 - x_0 \right\rvert$ 令 $m \to \infty$ 即得第二式。局部判据由 $g'$ 的连续性在充分小邻域 $\left[x^* - \delta, x^* + \delta\right]$ 上保证 $\left\lvert g'\left(x\right) \right\rvert \leq q < 1$ 及自映射性即可归结到情形 $1$。
:::

若进一步有 $g'\left(x^*\right) = \cdots = g^{\left(p-1\right)}\left(x^*\right) = 0$ 而 $g^{\left(p\right)}\left(x^*\right) \neq 0$，则由 Taylor 展开 $x_{k+1} - x^* = \frac{g^{\left(p\right)}\left(x^*\right)}{p!}\left(x_k - x^*\right)^p + O\left(e_k^{p+1}\right)$ 可知迭代具有局部 $p$ 阶收敛速度。这正是构造牛顿法等高阶迭代的统一理论出发点。

### 牛顿–拉夫森法、重根退化与全局化策略

设 $f$ 在当前近似点 $x_k$ 处可微，用一阶切线逼近曲线 $f\left(x\right) \approx f\left(x_k\right) + f'\left(x_k\right)\left(x - x_k\right)$ 并令其为零，即得到经典的牛顿–拉夫森法（Newton–Raphson Method）：

$$
x_{k+1} = x_k - \frac{f\left(x_k\right)}{f'\left(x_k\right)}, \qquad k = 0, 1, 2, \dots.
$$ {#eq-na-newton}

几何上，每一步由点 $\left(x_k, f\left(x_k\right)\right)$ 沿曲线切线延伸至横轴，以切线的横截距作为下一次迭代点，示于@ref(fig-na-newton-geom)。例如求解 $x^2 - a = 0$（$a > 0$）时，@ref(eq-na-newton)给出古老的巴比伦（Heron）开方迭代 $x_{k+1} = \frac{1}{2}\left(x_k + a / x_k\right)$。

![牛顿–拉夫森法的切线几何解释：沿 (x_k, f(x_k)) 处切线与横轴的交点迅速逼近单根 x^*](../assets/figures/fig-na-newton-geom.svg) {#fig-na-newton-geom caption="牛顿–拉夫森法的切线几何解释：沿 (x_k, f(x_k)) 处切线与横轴的交点迅速逼近单根 x^*"}

::: theorem {#thm-na-newton-conv title="牛顿法的局部二次收敛性与重根退化"}
设 $f \in C^2\left[a, b\right]$，$x^* \in \left(a, b\right)$ 满足 $f\left(x^*\right) = 0$。

1. 若 $x^*$ 为单根（$f'\left(x^*\right) \neq 0$），则存在 $x^*$ 的邻域使得从其中任意初值 $x_0$ 出发的牛顿序列 @ref(eq-na-newton)均收敛至 $x^*$，且误差 $e_k \coloneqq x_k - x^*$ 满足二次收敛关系

$$
e_{k+1} = \frac{f''\left(x^*\right)}{2 f'\left(x^*\right)} e_k^2 + O\left(e_k^3\right).
$$ {#eq-na-newton-quad}

若额外有 $f''\left(x^*\right) = 0$（拐点单根）且 $f \in C^3$，则局部收敛阶至少为 $3$。

2. 若 $x^*$ 为 $m$ 重根（$m \geq 2$），即 $f\left(x\right) = \left(x - x^*\right)^m h\left(x\right)$ 且 $h\left(x^*\right) \neq 0$，则标准牛顿法退化为线性收敛，渐近误差常数为 $1 - \frac{1}{m}$。若已知重数 $m$，采用修正牛顿法 $x_{k+1} = x_k - m \frac{f\left(x_k\right)}{f'\left(x_k\right)}$ 或对无重根辅助函数 $u\left(x\right) \coloneqq f\left(x\right) / f'\left(x\right)$ 施用标准牛顿法，均可恢复局部二次收敛。
:::

::: proof
将牛顿法视作不动点迭代 $g\left(x\right) = x - f\left(x\right)/f'\left(x\right)$。对单根情形，直接求导得

$$
\begin{aligned}
g'\left(x\right) &= 1 - \frac{\left[f'\left(x\right)\right]^2 - f\left(x\right)f''\left(x\right)}{\left[f'\left(x\right)\right]^2} \\
  &= \frac{f\left(x\right)f''\left(x\right)}{\left[f'\left(x\right)\right]^2}.
\end{aligned}
$$ {numbered=false}

  在 $x^*$ 处因 $f\left(x^*\right) = 0$ 且 $f'\left(x^*\right) \neq 0$，故 $g'\left(x^*\right) = 0$，由@ref(thm-na-fixed-point) 知局部收敛。进一步由 Taylor 展开

$$
0 = f\left(x^*\right) = f\left(x_k\right) - e_k f'\left(x_k\right) + \frac{1}{2} e_k^2 f''\left(\xi_k\right),
$$ {numbered=false}

  两边除以 $f'\left(x_k\right)$ 并移项，得 $e_{k+1} = e_k - \frac{f\left(x_k\right)}{f'\left(x_k\right)} = \frac{f''\left(\xi_k\right)}{2 f'\left(x_k\right)} e_k^2$，令 $k \to \infty$ 即得@ref(eq-na-newton-quad)。对于 $m$ 重根，代入 $f\left(x\right) = \left(x - x^*\right)^m h\left(x\right)$ 得

$$
\begin{aligned}
\frac{f\left(x\right)}{f'\left(x\right)} &= \frac{\left(x - x^*\right) h\left(x\right)}{m h\left(x\right) + \left(x - x^*\right) h'\left(x\right)} \\
  &= \frac{x - x^*}{m} + O\left(\left(x - x^*\right)^2\right),
\end{aligned}
$$ {numbered=false}

  因此标准牛顿法满足 $e_{k+1} = \left(1 - \frac{1}{m}\right) e_k + O\left(e_k^2\right)$，而乘以系数 $m$ 后一次项精确消去，恢复 $e_{k+1} = O\left(e_k^2\right)$。
:::

需要警惕的是，牛顿法的收敛性本质上是局部的：若初值远离真根，迭代可能发散、陷入周期循环（例如 $f\left(x\right) = x^3 - 2x + 2$ 从 $x_0 = 0$ 出发在 $0$ 与 $1$ 之间周期振荡），或在 $f'\left(x_k\right) \approx 0$ 处产生极大跳跃。在复平面上，即使对于极简单的方程 $z^3 - 1 = 0$，三个根的吸引域边界也呈现出高度复杂的牛顿分形（Newton Fractal）结构。为此，工程级求根器通常结合阻尼步长（Damped Newton）、线搜索（Line Search）、信赖域（Trust Region），或将牛顿法与二分法融合为安全包围混合算法：始终维护异号区间，一旦牛顿步越出当前区间或步长缩减过慢，便自动回退至二分步。

## 割线法、高阶加速与多元牛顿法 {#sec-na-secant-multivariate}

### 割线法、高阶格式与加速技术

在许多工程问题中，目标函数 $f$ 的解析导数 $f'$ 难以求得或计算代价高昂。用最近两步的差商替代切线斜率 $f'\left(x_k\right) \approx \frac{f\left(x_k\right) - f\left(x_{k-1}\right)}{x_k - x_{k-1}}$，便得到无需显式导数的割线法（Secant Method）：

$$
x_{k+1} = x_k - f\left(x_k\right)\frac{x_k - x_{k-1}}{f\left(x_k\right) - f\left(x_{k-1}\right)}.
$$ {#eq-na-secant}

在单根邻域内，割线法误差满足递推 $e_{k+1} \approx \frac{f''\left(x^*\right)}{2 f'\left(x^*\right)} e_k e_{k-1}$。设 $e_{k+1} \sim C e_k^p$，代入得 $p^2 - p - 1 = 0$，故其收敛阶恰为黄金分割数 $p = \frac{1 + \sqrt{5}}{2} \approx 1.618$。由于割线法每步仅需一次新的函数求值（而牛顿法需一次函数求值加一次导数求值），在单位计算量效率（效率指数 $p^{1/w}$）上，割线法的 $1.618 > \sqrt{2} \approx 1.414$ 在导数求值代价与函数相当时往往更具优势。

除二分法、牛顿法与割线法外，数值分析还发展出多种高阶与加速求根方法，汇总于@ref(tab-na-root-methods)。其中 Halley 法利用一阶与二阶导数构造局部三阶收敛格式：

$$
x_{k+1} = x_k - \frac{2 f\left(x_k\right) f'\left(x_k\right)}{2\left[f'\left(x_k\right)\right]^2 - f\left(x_k\right) f''\left(x_k\right)};
$$ {#eq-na-halley}

而对于线性收敛的迭代序列 $\left\{x_k\right\}$（满足 $x_{k+1} - x^* \approx \lambda\left(x_k - x^*\right)$），Aitken $\Delta^2$ 加速公式通过消去公比 $\lambda$ 构造更快收敛的新序列：

$$
\hat{x}_k = x_k - \frac{\left(x_{k+1} - x_k\right)^2}{x_{k+2} - 2 x_{k+1} + x_k}.
$$ {#eq-na-aitken}

将 Aitken 加速每步反馈回不动点迭代本身，即得无导数但具备局部二次收敛性的 Steffensen 方法。实际科学计算库（如 SciPy 的 `brentq`）中最推崇的一维稳健求根算法则是 Brent 方法，它有机结合了二分法、割线法与逆二次插值，在保证全局收敛的同时通常呈现超线性速度。

::: table {#tab-na-root-methods caption="常用一维与高维求根及加速算法概览"}
| **算法名称** | **核心构造思想** | **主要性质与适用场景** |
| --- | --- | --- |
| 试位法（Regula Falsi） | 割线交点结合端点异号包围 | 保证包围，但单侧停滞时收敛较慢 |
| Brent 方法 | 融合二分、割线与逆二次插值 | 工业级标配，兼具全局稳健性与超线性速度 |
| Halley 方法 | 引入 $f'$ 与 $f''$ 的二阶有理逼近 | 单根处局部三次收敛，需二阶导数 |
| Steffensen 方法 | 对不动点迭代嵌入 Aitken $\Delta^2$ 加速 | 不显式求导，单不动点处局部二次收敛 |
| Müller 方法 | 经三点构造二次插值抛物线求根 | 可直接追踪复数根，收敛阶约 $1.84$ |
| Aitken $\Delta^2$ 加速 | 外推消去线性收敛序列主导比值 | 通用序列加速工具，需防分母消去误差 |
| Anderson 加速 | 对历史多步不动点残差做最小二乘外推 | 广泛用于高维不动点问题与自洽场迭代 |
:::

### 多元牛顿法与实用停止准则

考虑 $n$ 维非线性方程组 $\mathbf{F}\left(\mathbf{x}\right) = \left(f_1\left(\mathbf{x}\right), \dots, f_n\left(\mathbf{x}\right)\right)^{\mathsf{T}} = \mathbf{0}$，其中 $\mathbf{F} \colon \RR^n \to \RR^n$ 连续可微。定义 $\mathbf{F}$ 在 $\mathbf{x}$ 处的 Jacobian 矩阵 $\mathbf{J}_{\mathbf{F}}\left(\mathbf{x}\right) \in \RR^{n \times n}$，其第 $\left(i, j\right)$ 元为 $\frac{\partial f_i}{\partial x_j}\left(\mathbf{x}\right)$。利用多元一阶 Taylor 展开 $\mathbf{F}\left(\mathbf{x}_k + \Delta\mathbf{x}_k\right) \approx \mathbf{F}\left(\mathbf{x}_k\right) + \mathbf{J}_{\mathbf{F}}\left(\mathbf{x}_k\right)\Delta\mathbf{x}_k = \mathbf{0}$，即得多元牛顿法（Multivariate Newton Method）。

在实际数值计算中，切忌显式计算逆矩阵 $\mathbf{J}_{\mathbf{F}}\left(\mathbf{x}_k\right)^{-1}$，而应当在每一步转化为求解线性方程组并执行更新：

$$
\mathbf{J}_{\mathbf{F}}\left(\mathbf{x}_k\right)\Delta\mathbf{x}_k = -\mathbf{F}\left(\mathbf{x}_k\right), \qquad
    \mathbf{x}_{k+1} = \mathbf{x}_k + \Delta\mathbf{x}_k.
$$ {#eq-na-multi-newton}

当真解 $\mathbf{x}^*$ 处 Jacobian 矩阵非奇异且 $\mathbf{J}_{\mathbf{F}}$ 局部 Lipschitz 连续时，多元牛顿法同样保持局部二次收敛性；反之，若 $\mathbf{J}_{\mathbf{F}}\left(\mathbf{x}_k\right)$ 接近奇异，线性子系统将高度病态，步长大幅振荡甚至发散。对于高维非线性系统（如非线性有限元、隐式 PDE 步进与化学反应平衡），每步组装并分解稠密 Jacobian 代价过高，实践中常采用拟牛顿 Broyden 法（秩一更新 Jacobian 近似）、Newton–Krylov 法（以 GMRES 等迭代法不精确求解@ref(eq-na-multi-newton)），以及利用有限差分或正向自动微分计算方向导数 $\mathbf{J}_{\mathbf{F}}\left(\mathbf{x}_k\right)\mathbf{v}$ 的无 Jacobian 牛顿–Krylov 法（JFNK）。

::: remark
设计迭代求根与优化算法的停止条件时，不可仅依赖单一指标。步长极小 $\left\lVert \mathbf{x}_{k+1} - \mathbf{x}_k \right\rVert \leq \mathrm{atol} + \mathrm{rtol}\left\lVert \mathbf{x}_{k+1} \right\rVert$ 可能仅仅意味着迭代停滞（例如慢收敛序列）；而残差极小 $\left\lVert \mathbf{F}\left(\mathbf{x}_k\right) \right\rVert \leq \varepsilon_f$ 在平坦根附近也可能对应较大的自变量误差。稳健的程序应同时检验步长容限、残差范数、最大迭代次数以及有限性（排除 `NaN` 与 $\infty$），并在退出时明确返回收敛状态标志。
:::
