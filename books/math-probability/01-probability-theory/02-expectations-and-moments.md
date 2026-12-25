---
id: ch-prob-moments
title: "数字特征、条件期望与生成函数"
---

# 数字特征、条件期望与生成函数

概率分布完整刻画了随机变量的全部统计信息，但在理论分析与实际建模中，我们常常需要用少量具有明确几何或物理意义的数字特征概括分布的中心位置、离散程度与变量间的相依结构。本章系统建立数学期望、方差、协方差矩阵与条件期望的代数与极值性质，并引入矩生成函数、特征函数与累积量等变换工具，为极限定理的严格证明奠定分析基础[@ross-probability; @durrett-probability]。

## 数学期望、方差与协方差结构 {#sec-prob-characteristics}

### 数学期望与无意识统计学家定律

::: definition {#def-prob-expectation title="数学期望"}
设 $X$ 为随机变量。在离散情形下，若 $\displaystyle \sum_x \left\lvert x \right\rvert p_X\left(x\right) < +\infty$，定义其数学期望（Expectation 或均值）为

$$
\mathbb{E}\left[X\right] = \sum_x x p_X\left(x\right);
$$ {#eq-prob-expectation-disc}

  在绝对连续情形下，若 $\displaystyle \int_{-\infty}^{+\infty} \left\lvert x \right\rvert f_X\left(x\right) \dif x < +\infty$，定义其数学期望为

$$
\mathbb{E}\left[X\right] = \int_{-\infty}^{+\infty} x f_X\left(x\right) \dif x.
$$ {#eq-prob-expectation-cont}

  更一般地，对定义在概率空间 $\left(\Omega, \mathcal{F}, \PP\right)$ 上的任意可积随机变量 $X$，其数学期望统一定义为勒贝格积分 $\displaystyle \mathbb{E}\left[X\right] = \int_\Omega X\left(\omega\right) \dif \PP\left(\omega\right)$（详见@ref(sec-prob-measure)）。
:::

上述定义中要求绝对收敛（$\mathbb{E}\left[\left\lvert X \right\rvert\right] < +\infty$）至关重要：若仅条件收敛，则级数重排或广义积分的不同趋近方式可能给出不同极限，导致期望无良定义（例如柯西分布虽关于原点对称，但 $\mathbb{E}\left[\left\lvert X \right\rvert\right] = +\infty$，故数学期望不存在）。

在计算随机变量函数 $g\left(X\right)$ 的期望时，通常无需先求出 $Y = g\left(X\right)$ 的分布，而可直接基于 $X$ 的分布加权求积。这一极其实用的结论常被称为无意识统计学家定律（Law of the Unconscious Statistician, LOTUS）。

::: theorem {#thm-prob-lotus title="无意识统计学家定律（LOTUS）"}
设 $X$ 为随机变量，$g \colon \RR \to \RR$ 为博雷尔可测函数。只要相应的绝对求和或积分有限，则

$$
\mathbb{E}\left[g\left(X\right)\right] =
    \begin{cases}
      \displaystyle \sum_x g\left(x\right) p_X\left(x\right), & X \text{ 为离散随机变量}, \\[10pt]
      \displaystyle \int_{-\infty}^{+\infty} g\left(x\right) f_X\left(x\right) \dif x, & X \text{ 为绝对连续随机变量}.
    \end{cases}
$$ {#eq-prob-lotus}

  类似结论对多维随机向量函数 $g\left(X_1, \dots, X_n\right)$ 亦成立。
:::

::: proof
我们对离散情形给出直接证明（一般情形本质上是测度论中的推进测度变量代换公式 $\displaystyle \int_\Omega g\left(X\right) \dif \PP = \allowbreak \int_\RR g\left(x\right) \dif \mu_X\left(x\right)$）。设 $Y = g\left(X\right)$ 取值于可数集 $\mathcal{Y}$。因 $\displaystyle \sum_x \left\lvert g\left(x\right) \right\rvert p_X\left(x\right) \allowbreak < +\infty$，绝对收敛级数允许任意分组重排，按 $g\left(x\right) = y$ 的原像纤维将 $x$ 归类得

$$
\begin{aligned}
\sum_x g\left(x\right) p_X\left(x\right) &= \sum_{y \in \mathcal{Y}} \sum_{x:\, g\left(x\right) = y} y \, \mathbb{P}\left(X = x\right) \\
  &= \sum_{y \in \mathcal{Y}} y \, \mathbb{P}\left(g\left(X\right) = y\right) \\
  &= \mathbb{E}\left[Y\right].
\end{aligned}
$$ {numbered=false}
:::

数学期望最重要的代数特性是线性性——尤为关键的是，线性性完全不要求随机变量相互独立。

::: theorem {#thm-prob-exp-linear title="期望的线性性与独立乘积法则"}
设 $X, Y$ 为定义在同一概率空间上且具有有限期望的随机变量，$a, b, c \in \RR$ 为常数，则

$$
\mathbb{E}\left[a X + b Y + c\right] = a \mathbb{E}\left[X\right] + b \mathbb{E}\left[Y\right] + c.
$$ {#eq-prob-exp-linear}

  此外，若 $X$ 与 $Y$ 相互独立，则 $XY$ 亦具有有限期望，且

$$
\mathbb{E}\left[X Y\right] = \mathbb{E}\left[X\right]\mathbb{E}\left[Y\right].
$$ {#eq-prob-exp-prod}
:::

::: proof
在绝对连续（或离散）联合分布框架下，由 LOTUS（@ref(thm-prob-lotus)）与积分（或绝对收敛级数）的线性性及富比尼定理，有

$$
\begin{aligned}
\mathbb{E}\left[a X + b Y + c\right]
    &= \iint_{\RR^2} \left(a x + b y + c\right) f_{X,Y}\left(x, y\right) \dif x \dif y \\
    &= a \int_\RR x \left(\int_\RR f_{X,Y}\left(x, y\right) \dif y\right) \dif x + b \int_\RR y \left(\int_\RR f_{X,Y}\left(x, y\right) \dif x\right) \dif y + c \\
    &= a \mathbb{E}\left[X\right] + b \mathbb{E}\left[Y\right] + c.
\end{aligned}
$$ {numbered=false}

  在一般概率空间上，@ref(eq-prob-exp-linear)直接源于勒贝格积分的线性性。当 $X \perp Y$ 且联合密度存在时，$f_{X,Y}\left(x, y\right) = f_X\left(x\right) f_Y\left(y\right)$ 几乎处处成立，由托内利–富比尼定理先验得 $\mathbb{E}\left[\left\lvert XY \right\rvert\right] = \mathbb{E}\left[\left\lvert X \right\rvert\right]\mathbb{E}\left[\left\lvert Y \right\rvert\right] < +\infty$，进而分离变量得

$$
\begin{aligned}
\mathbb{E}\left[XY\right] &= \iint_{\RR^2} x y f_X\left(x\right) f_Y\left(y\right) \dif x \dif y \\
  &= \left(\int_\RR x f_X\left(x\right) \dif x\right)\left(\int_\RR y f_Y\left(y\right) \dif y\right) \\
  &= \mathbb{E}\left[X\right]\mathbb{E}\left[Y\right].
\end{aligned}
$$ {numbered=false}
:::

利用期望的线性性与示性函数分解（将计数问题拆分为若干伯努利示性变量之和），往往能够绕过复杂的联合分布而瞬间求得期望，这被称为示性函数法。

### 方差、协方差与相关系数

::: definition {#def-prob-variance title="方差与标准差"}
设随机变量 $X$ 具有有限二阶矩（$\mathbb{E}\left[X^2\right] < +\infty$），记 $\mu = \mathbb{E}\left[X\right]$。$X$ 的方差（Variance）定义为偏差平方的期望，标准差（Standard Deviation）定义为方差的算术平方根：

$$
\operatorname{Var}\left(X\right) = \mathbb{E}\left[\left(X - \mu\right)^2\right] = \mathbb{E}\left[X^2\right] - \left(\mathbb{E}\left[X\right]\right)^2, \qquad \operatorname{Std}\left(X\right) = \sqrt{\operatorname{Var}\left(X\right)}.
$$ {#eq-prob-variance}
:::

@ref(eq-prob-variance)中第二个等号由期望线性性立得：$\mathbb{E}\left[\left(X - \mu\right)^2\right] = \mathbb{E}\left[X^2 - 2\mu X + \mu^2\right] = \mathbb{E}\left[X^2\right] - 2\mu^2 + \mu^2 = \mathbb{E}\left[X^2\right] - \mu^2$。因为 $\left(X - \mu\right)^2 \geq 0$，恒有 $\operatorname{Var}\left(X\right) \geq 0$，且 $\operatorname{Var}\left(X\right) = 0$ 当且仅当 $\mathbb{P}\left(X = \mu\right) = 1$（即 $X$ 几乎必然为常数）。对任意常数 $a, b \in \RR$，显然有 $\operatorname{Var}\left(a X + b\right) = a^2 \operatorname{Var}\left(X\right)$。若 $X$ 具有有限正方差 $\sigma^2 > 0$，标准化变换（Z-score Normalization）$Z = \left(X - \mu\right)/\sigma$ 生成零均值、单位方差的无量纲随机变量，但必须注意标准化仅改变位置与尺度，并不改变分布的偏态或尾部形状。

为了衡量两个随机变量共同偏离各自均值的线性协同趋势，我们引入协方差与皮尔逊相关系数。

::: definition {#def-prob-covariance title="协方差与皮尔逊相关系数"}
设 $X, Y$ 具有有限二阶矩，记 $\mu_X = \mathbb{E}\left[X\right]$、$\mu_Y = \mathbb{E}\left[Y\right]$。它们的协方差（Covariance）定义为

$$
\operatorname{Cov}\left(X, Y\right) = \mathbb{E}\left[\left(X - \mu_X\right)\left(Y - \mu_Y\right)\right] = \mathbb{E}\left[XY\right] - \mathbb{E}\left[X\right]\mathbb{E}\left[Y\right].
$$ {#eq-prob-covariance}

  当 $\sigma_X = \operatorname{Std}\left(X\right) > 0$ 且 $\sigma_Y = \operatorname{Std}\left(Y\right) > 0$ 时，皮尔逊相关系数（Pearson Correlation Coefficient）定义为

$$
\rho_{X,Y} = \operatorname{Corr}\left(X, Y\right) = \frac{\operatorname{Cov}\left(X, Y\right)}{\sigma_X \sigma_Y}.
$$ {#eq-prob-correlation}
:::

协方差是平方可积随机变量空间 $L^2\left(\Omega, \mathcal{F}, \PP\right)$ 上的半正定双线性对称型：对任意实常数 $a, b$，展开平方并应用期望线性性即得

$$
\operatorname{Var}\left(a X + b Y\right) = a^2 \operatorname{Var}\left(X\right) + b^2 \operatorname{Var}\left(Y\right) + 2 a b \,\operatorname{Cov}\left(X, Y\right).
$$ {#eq-prob-var-sum}

更一般地，$\displaystyle \operatorname{Var}\left(\sum_{i=1}^n X_i\right) = \sum_{i=1}^n \operatorname{Var}\left(X_i\right) + 2 \sum_{1 \leq i < j \leq n} \operatorname{Cov}\left(X_i, X_j\right)$。若 $X$ 与 $Y$ 相互独立，由@ref(thm-prob-exp-linear) 知 $\operatorname{Cov}\left(X, Y\right) = 0$（即不相关），此时和的方差等于方差之和。然而逆命题不成立：例如取 $X \sim \mathcal{U}\left(-1, 1\right)$ 与 $Y = X^2$，由对称性易知 $\mathbb{E}\left[X\right] = \mathbb{E}\left[X^3\right] = 0$，故 $\operatorname{Cov}\left(X, Y\right) = 0$，但 $Y$ 完全由 $X$ 确定，二者高度相依。

::: proposition {#prop-prob-corr-bound title="相关系数的有界性"}
设 $X, Y$ 具有有限正方差，则 $-1 \leq \rho_{X,Y} \leq 1$；且 $\left\lvert \rho_{X,Y} \right\rvert = 1$ 当且仅当存在常数 $a \neq 0$ 与 $b \in \RR$，使得 $\mathbb{P}\left(Y = a X + b\right) = 1$（正号对应 $a > 0$，负号对应 $a < 0$）。
:::

::: proof
令中心化变量 $\tilde{X} = X - \mu_X$、$\tilde{Y} = Y - \mu_Y$。对任意实数 $t \in \RR$，二次函数

$$
q\left(t\right) = \mathbb{E}\left[\left(t \tilde{X} + \tilde{Y}\right)^2\right] = \sigma_X^2 t^2 + 2\,\operatorname{Cov}\left(X, Y\right)\,t + \sigma_Y^2 \geq 0
$$ {numbered=false}

  恒非负。因此该关于 $t$ 的二次多项式判别式必非正：

$$
\Delta = 4\left(\operatorname{Cov}\left(X, Y\right)\right)^2 - 4 \sigma_X^2 \sigma_Y^2 \leq 0 \implies \left\lvert \operatorname{Cov}\left(X, Y\right) \right\rvert \leq \sigma_X \sigma_Y,
$$ {numbered=false}

  两边除以 $\sigma_X \sigma_Y > 0$ 即得 $\left\lvert \rho_{X,Y} \right\rvert \leq 1$。等号成立当且仅当存在实根 $t_0 \in \RR$ 使 $\mathbb{E}\left[\left(t_0 \tilde{X} + \tilde{Y}\right)^2\right] = 0$，即 $t_0 \tilde{X} + \tilde{Y} = 0$ 几乎必然成立，从而 $Y = -t_0 X + \left(\mu_Y + t_0 \mu_X\right)$ a.s.，且由 $\sigma_Y > 0$ 知 $a = -t_0 \neq 0$。
:::

皮尔逊相关系数仅刻画线性关联强度，在实际数据分析中常辅以斯皮尔曼秩相关（衡量单调关系）、肯德尔秩相关（衡量序对一致性）以及距离相关（可检验任意非线性相依）。同时必须谨记：统计相关性本身并不蕴含因果关系。

### 协方差矩阵与仿射变换

::: definition {#def-prob-cov-matrix title="协方差矩阵"}
设随机向量 $\mathbf{X} = \left(X_1, \dots, X_n\right)^{\mathsf{T}}$ 的每个分量均平方可积，其均值向量为 $\boldsymbol{\mu} = \mathbb{E}\left[\mathbf{X}\right] = \left(\mathbb{E}\left[X_1\right], \dots, \mathbb{E}\left[X_n\right]\right)^{\mathsf{T}}$。定义 $\mathbf{X}$ 的协方差矩阵（Covariance Matrix）为 $n \times n$ 矩阵

$$
\boldsymbol{\Sigma} = \mathbb{E}\left[\left(\mathbf{X} - \boldsymbol{\mu}\right)\left(\mathbf{X} - \boldsymbol{\mu}\right)^{\mathsf{T}}\right] = \left(\operatorname{Cov}\left(X_i, X_j\right)\right)_{1 \leq i, j \leq n}.
$$ {#eq-prob-cov-matrix}
:::

协方差矩阵的对角元为各分量的方差 $\sigma_i^2$，非对角元为两两协方差。显然 $\boldsymbol{\Sigma}^{\mathsf{T}} = \boldsymbol{\Sigma}$ 对称；且对任意确定性向量 $\mathbf{v} \in \RR^n$，有

$$
\begin{aligned}
\mathbf{v}^{\mathsf{T}} \boldsymbol{\Sigma} \mathbf{v} &= \mathbb{E}\left[\mathbf{v}^{\mathsf{T}} \left(\mathbf{X} - \boldsymbol{\mu}\right)\left(\mathbf{X} - \boldsymbol{\mu}\right)^{\mathsf{T}} \mathbf{v}\right] \\
  &= \mathbb{E}\left[\left(\mathbf{v}^{\mathsf{T}} \left(\mathbf{X} - \boldsymbol{\mu}\right)\right)^2\right] \\
  &= \operatorname{Var}\left(\mathbf{v}^{\mathsf{T}} \mathbf{X}\right) \\
  &\geq 0,
\end{aligned}
$$ {numbered=false}

故协方差矩阵恒为对称半正定矩阵。依据《代数学》实对称矩阵的谱定理（@ref(math-algebra::thm-la-spectral)），任意协方差矩阵均可正交对角化为 $\boldsymbol{\Sigma} = \mathbf{Q} \boldsymbol{\Lambda} \mathbf{Q}^{\mathsf{T}}$，其中 $\mathbf{Q}$ 为正交矩阵，$\boldsymbol{\Lambda} = \diag\left(\lambda_1, \dots, \lambda_n\right)$ 且 $\lambda_i \geq 0$。在几何上，特征向量定义了随机云的主轴方向，特征值的平方根刻画沿各主轴的标准差尺度——这正是主成分分析（PCA）、卡尔曼滤波以及三维高斯泼溅（3D Gaussian Splatting）的几何根基[@deisenroth-mml]。

::: proposition {#prop-prob-affine-cov title="随机向量的仿射变换"}
设随机向量 $\mathbf{X} \in \RR^n$ 的均值与协方差矩阵为 $\boldsymbol{\mu}_X$ 与 $\boldsymbol{\Sigma}_X$。对任意常数矩阵 $\mathbf{A} \in \RR^{m \times n}$ 与常向量 $\mathbf{b} \in \RR^m$，令 $\mathbf{Y} = \mathbf{A} \mathbf{X} + \mathbf{b}$，则

$$
\mathbb{E}\left[\mathbf{Y}\right] = \mathbf{A} \boldsymbol{\mu}_X + \mathbf{b}, \qquad \boldsymbol{\Sigma}_Y = \mathbf{A} \boldsymbol{\Sigma}_X \mathbf{A}^{\mathsf{T}}.
$$ {#eq-prob-cov-affine}
:::

::: proof
按分量应用期望线性性即得 $\boldsymbol{\mu}_Y = \mathbb{E}\left[\mathbf{A} \mathbf{X} + \mathbf{b}\right] = \mathbf{A} \boldsymbol{\mu}_X + \mathbf{b}$。由此 $\mathbf{Y} - \boldsymbol{\mu}_Y = \mathbf{A}\left(\mathbf{X} - \boldsymbol{\mu}_X\right)$，代入协方差矩阵定义 @ref(eq-prob-cov-matrix)并再次利用矩阵乘法与期望的线性性，得

$$
\begin{aligned}
\boldsymbol{\Sigma}_Y &= \mathbb{E}\left[\mathbf{A}\left(\mathbf{X} - \boldsymbol{\mu}_X\right)\left(\mathbf{X} - \boldsymbol{\mu}_X\right)^{\mathsf{T}} \mathbf{A}^{\mathsf{T}}\right] \\
  &= \mathbf{A} \, \mathbb{E}\left[\left(\mathbf{X} - \boldsymbol{\mu}_X\right)\left(\mathbf{X} - \boldsymbol{\mu}_X\right)^{\mathsf{T}}\right] \mathbf{A}^{\mathsf{T}} \\
  &= \mathbf{A} \boldsymbol{\Sigma}_X \mathbf{A}^{\mathsf{T}}.
\end{aligned}
$$ {numbered=false}
:::

## 条件期望、全方差公式与均方最优预测 {#sec-prob-cond-exp}

### 条件期望与全期望公式

在已知随机变量 $Y$ 取值 $y$ 的条件下，$X$ 的条件期望定义为关于条件分布的数学期望：在离散情形下记为 $\displaystyle \mathbb{E}\left[X \mid Y = y\right] = \sum_x x \, p_{X \mid Y}\left(x \mid y\right)$，在绝对连续情形下为

$$
\mathbb{E}\left[X \mid Y = y\right] = \int_{-\infty}^{+\infty} x \, f_{X \mid Y}\left(x \mid y\right) \dif x.
$$ {#eq-prob-cond-exp}

若令 $h\left(y\right) = \mathbb{E}\left[X \mid Y = y\right]$，则复合对象 $\mathbb{E}\left[X \mid Y\right] \coloneqq h\left(Y\right)$ 不再是一个确定常数，而是依赖于 $Y$ 的随机变量。理解这一从“数”到“随机变量”的跃迁，是掌握现代概率论与鞅论的关键。

::: theorem {#thm-prob-total-exp title="全期望公式（Law of Total Expectation）"}
设 $\mathbb{E}\left[\left\lvert X \right\rvert\right] < +\infty$，则条件期望的期望等于无条件期望：

$$
\mathbb{E}\left[X\right] = \EE\left[\mathbb{E}\left[X \mid Y\right]\right].
$$ {#eq-prob-total-exp}

  更一般地，对任意关于 $Y$ 可测的有界函数 $g\left(Y\right)$，有提取已知项性质 $\mathbb{E}\left[g\left(Y\right) X \mid Y\right] = g\left(Y\right)\mathbb{E}\left[X \mid Y\right]$；对嵌套子 $\sigma$-代数 $\mathcal{G}_1 \subseteq \mathcal{G}_2$，成立塔式性质（Tower Property）$\mathbb{E}\left[\mathbb{E}\left[X \mid \mathcal{G}_2\right] \mid \mathcal{G}_1\right] = \mathbb{E}\left[X \mid \mathcal{G}_1\right]$ a.s.。
:::

::: proof
以绝对连续情形为例（离散情形将积分换为级数，一般测度论情形见@ref(def-prob-measure-cond-exp) 中取 $G = \Omega$）。由 LOTUS、条件密度定义 @ref(eq-prob-cond-dist)与富比尼定理，有

$$
\begin{aligned}
\EE\left[\mathbb{E}\left[X \mid Y\right]\right]
    &= \int_\RR \left(\int_\RR x \frac{f_{X,Y}\left(x, y\right)}{f_Y\left(y\right)} \dif x\right) f_Y\left(y\right) \dif y \\
    &= \iint_{\RR^2} x f_{X,Y}\left(x, y\right) \dif x \dif y = \int_\RR x f_X\left(x\right) \dif x = \mathbb{E}\left[X\right].
\end{aligned}
$$ {numbered=false}
:::

### 全方差公式与均方误差最优性

类似地，定义条件方差为 $\operatorname{Var}\left(X \mid Y\right) = \mathbb{E}\left[\left(X - \mathbb{E}\left[X \mid Y\right]\right)^2 \mid Y\right] = \mathbb{E}\left[X^2 \mid Y\right] - \left(\mathbb{E}\left[X \mid Y\right]\right)^2$，它同样是关于 $Y$ 的随机变量。下面的方差分解公式在层次贝叶斯模型、混合分布、方差分析与随机和问题中具有核心地位。

::: theorem {#thm-prob-total-var title="全方差公式（Law of Total Variance）"}
设 $\operatorname{Var}\left(X\right) < +\infty$，则总方差分解为条件方差的期望与条件期望的方差之和：

$$
\operatorname{Var}\left(X\right) = \mathbb{E}\left[\operatorname{Var}\left(X \mid Y\right)\right] + \operatorname{Var}\left(\mathbb{E}\left[X \mid Y\right]\right).
$$ {#eq-prob-total-var}
:::

::: proof
记 $M = \mathbb{E}\left[X \mid Y\right]$，由全期望公@ref(eq-prob-total-exp)知 $\mathbb{E}\left[M\right] = \mathbb{E}\left[X\right]$。展开@ref(eq-prob-total-var)右端两项：

$$
\begin{aligned}
\mathbb{E}\left[\operatorname{Var}\left(X \mid Y\right)\right] &= \mathbb{E}\left[\mathbb{E}\left[X^2 \mid Y\right] - M^2\right] = \mathbb{E}\left[X^2\right] - \mathbb{E}\left[M^2\right], \\
    \operatorname{Var}\left(M\right) &= \mathbb{E}\left[M^2\right] - \left(\mathbb{E}\left[M\right]\right)^2 = \mathbb{E}\left[M^2\right] - \left(\mathbb{E}\left[X\right]\right)^2.
\end{aligned}
$$ {numbered=false}

  将两式相加，$\mathbb{E}\left[M^2\right]$ 项恰好抵消，立即得到

$$
\mathbb{E}\left[\operatorname{Var}\left(X \mid Y\right)\right] + \operatorname{Var}\left(\mathbb{E}\left[X \mid Y\right]\right) = \mathbb{E}\left[X^2\right] - \left(\mathbb{E}\left[X\right]\right)^2 = \operatorname{Var}\left(X\right).
$$ {numbered=false}
:::

直观而言，全方差公式将总不确定性正交分解为“组内平均方差”（已知 $Y$ 后残留的不可解释波动）与“组间方差”（不同 $Y$ 取值引起的均值漂移）两部分。类似地，定义条件协方差 $\operatorname{Cov}\left(X, Z \mid Y\right) = \mathbb{E}\left[XZ \mid Y\right] - \mathbb{E}\left[X \mid Y\right]\mathbb{E}\left[Z \mid Y\right]$，可完全平行地证明全协方差公式：

$$
\operatorname{Cov}\left(X, Z\right) = \mathbb{E}\left[\operatorname{Cov}\left(X, Z \mid Y\right)\right] + \operatorname{Cov}\left(\mathbb{E}\left[X \mid Y\right], \mathbb{E}\left[Z \mid Y\right]\right).
$$ {#eq-prob-total-cov}

在统计预测与信号估计中，条件期望享有深刻的希尔伯特空间几何意义：它恰好是 $X$ 在由 $Y$ 生成的平方可积函数子空间上的正交投影。

::: theorem {#thm-prob-cond-exp-opt title="条件期望的最小均方误差最优性"}
设 $X \in L^2$。在所有满足 $\mathbb{E}\left[g\left(Y\right)^2\right] < +\infty$ 的可测预测函数 $g\left(Y\right)$ 中，使均方预测误差 $\mathbb{E}\left[\left(X - g\left(Y\right)\right)^2\right]$ 达到最小的最优预测函数在几乎必然意义下唯一地为 $g^*\left(Y\right) = \mathbb{E}\left[X \mid Y\right]$。
:::

::: proof
记 $m\left(Y\right) = \mathbb{E}\left[X \mid Y\right]$，将预测误差改写为 $X - g\left(Y\right) = \left(X - m\left(Y\right)\right) + \left(m\left(Y\right) - g\left(Y\right)\right)$ 并展开平方期望：

$$
\mathbb{E}\left[\left(X - g\left(Y\right)\right)^2\right] = \mathbb{E}\left[\left(X - m\left(Y\right)\right)^2\right] + \mathbb{E}\left[\left(m\left(Y\right) - g\left(Y\right)\right)^2\right] + 2\,\mathbb{E}\left[\left(X - m\left(Y\right)\right)\left(m\left(Y\right) - g\left(Y\right)\right)\right].
$$ {numbered=false}

  考察交叉项。因为 $m\left(Y\right) - g\left(Y\right)$ 是关于 $Y$ 的函数，利用全期望公式与提取已知项性质得

$$
\mathbb{E}\left[\left(X - m\left(Y\right)\right)\left(m\left(Y\right) - g\left(Y\right)\right)\right] = \EE\left[\left(m\left(Y\right) - g\left(Y\right)\right)\,\mathbb{E}\left[X - m\left(Y\right) \mid Y\right]\right] = 0,
$$ {numbered=false}

  其中用到了 $\mathbb{E}\left[X - m\left(Y\right) \mid Y\right] = m\left(Y\right) - m\left(Y\right) = 0$。于是

$$
\begin{aligned}
\mathbb{E}\left[\left(X - g\left(Y\right)\right)^2\right] &= \mathbb{E}\left[\left(X - m\left(Y\right)\right)^2\right] + \mathbb{E}\left[\left(m\left(Y\right) - g\left(Y\right)\right)^2\right] \\
  &\geq \mathbb{E}\left[\left(X - m\left(Y\right)\right)^2\right],
\end{aligned}
$$ {numbered=false}

  且等号成立当且仅当 $\mathbb{E}\left[\left(m\left(Y\right) - g\left(Y\right)\right)^2\right] = 0$，即 $g\left(Y\right) = \mathbb{E}\left[X \mid Y\right]$ 几乎必然成立。
:::

## 高阶矩、生成函数与特征函数 {#sec-prob-moments}

### 原点矩、中心矩、偏度与峰度

均值与方差仅分别利用了一阶与二阶信息。为了更精细地刻画分布的不对称性与极端偏差行为，我们引入高阶矩概念。设 $n \in \NN^+$，当相应绝对矩 $\mathbb{E}\left[\left\lvert X \right\rvert^n\right] < +\infty$ 时，定义：

**·** $n$ 阶原点矩（Raw Moment）：$m_n = \mathbb{E}\left[X^n\right]$（特别地 $m_1 = \mu$）；

**·** $n$ 阶中心矩（Central Moment）：$\mu_n = \mathbb{E}\left[\left(X - \mu\right)^n\right]$（特别地 $\mu_1 = 0$，$\mu_2 = \sigma^2$）；

**·** 偏度（Skewness）：三阶标准化中心矩 $\gamma_1 = \mathbb{E}\left[\left(X - \mu\right)^3\right] / \sigma^3$，用于度量分布的非对称程度（正偏度常对应右长尾，负偏度常对应左长尾；对称分布只要三阶矩存在必有 $\gamma_1 = 0$，但零偏度不保证分布对称）；

**·** 峰度（Kurtosis）与超额峰度（Excess Kurtosis）：

$$
\beta_2 = \frac{\mathbb{E}\left[\left(X - \mu\right)^4\right]}{\sigma^4}, \qquad \gamma_2 = \beta_2 - 3.
$$ {#eq-prob-kurtosis}

  正态分布的峰度恒为 $3$、超额峰度为 $0$。峰度本质上度量标准化偏差 $Z = \left(X - \mu\right)/\sigma$ 的四次方均值，因此对极端尾部离群值极为敏感，不能简单等同于密度曲线在峰值处的尖锐程度。

### 矩生成函数与特征函数

将概率分布编码为复平面或实轴上的解析函数，能够把随机变量求和对应的复杂卷积运算化为简单的代数乘积，是概率论中最具威力的分析工具。

::: definition {#def-prob-mgf title="矩生成函数（MGF）"}
随机变量 $X$ 的矩生成函数（Moment-generating Function）定义为

$$
M_X\left(t\right) = \mathbb{E}\left[\mathrm{e}^{t X}\right], \qquad t \in \RR.
$$ {#eq-prob-mgf}
:::

若存在 $\delta > 0$ 使得 $M_X\left(t\right) < +\infty$ 对所有 $t \in \left(-\delta, \delta\right)$ 成立，则可在期望内逐项展开幂级数 $\displaystyle \mathrm{e}^{t X} = \sum_{n=0}^\infty \frac{t^n}{n!} X^n$ 并任意阶求导，得到 $X$ 的全部各阶原点矩均有限且

$$
\mathbb{E}\left[X^n\right] = M_X^{\left(n\right)}\left(0\right), \qquad n = 1, 2, \dots.
$$ {#eq-prob-mgf-moments}

此外，若 $X \perp Y$，由独立乘积法则立即得 $M_{X+Y}\left(t\right) = M_X\left(t\right) M_Y\left(t\right)$；更重要的是，在原点某开邻域内有限的 MGF 唯一决定 $X$ 的概率分布。然而，对于幂律重尾分布（如柯西分布、学生 $t$ 分布或帕累托分布），指数函数 $\mathrm{e}^{t x}$ 增长过快导致 $M_X\left(t\right) = +\infty$ 对所有 $t \neq 0$ 成立，此时 MGF 失效。将实参数 $t$ 替换为纯虚参数 $\mathrm{i} t$，便得到对一切实值随机变量均普遍存在的特征函数。

::: definition {#def-prob-cf title="特征函数（Characteristic Function）"}
任意实值随机变量 $X$ 的特征函数定义为复值期望

$$
\varphi_X\left(t\right) = \mathbb{E}\left[\mathrm{e}^{\mathrm{i} t X}\right] = \mathbb{E}\left[\cos\left(t X\right)\right] + \mathrm{i}\,\mathbb{E}\left[\sin\left(t X\right)\right], \qquad t \in \RR.
$$ {#eq-prob-cf}
:::

当 $X$ 具有密度函数 $f_X$ 时，$\displaystyle \varphi_X\left(t\right) = \int_{-\infty}^{+\infty} \mathrm{e}^{\mathrm{i} t x} f_X\left(x\right) \dif x$，本质上是概率密度函数的傅里叶变换（正指数约定，参见《分析学》傅里叶变换公式 @ref(math-analysis::eq-calc-fourier)）。

::: proposition {#prop-prob-cf-properties title="特征函数的基本性质"}
设 $X, Y$ 为实值随机变量，其特征函数为 $\varphi_X, \varphi_Y$，则：

1. 恒存在且有界：对任意 $t \in \RR$，$\varphi_X\left(t\right)$ 良定义，且 $\varphi_X\left(0\right) = 1$，$\left\lvert \varphi_X\left(t\right) \right\rvert \leq 1$，$\varphi_X\left(-t\right) = \overline{\varphi_X\left(t\right)}$；

2. 一致连续性：$\varphi_X$ 在整个实轴 $\RR$ 上一致连续；

3. 仿射与独立性：$\varphi_{a X + b}\left(t\right) = \mathrm{e}^{\mathrm{i} b t}\varphi_X\left(a t\right)$；若 $X \perp Y$，则 $\varphi_{X+Y}\left(t\right) = \varphi_X\left(t\right)\varphi_Y\left(t\right)$；

4. 矩与泰勒展开：若 $\mathbb{E}\left[\left\lvert X \right\rvert^n\right] < +\infty$，则 $\varphi_X \in C^n\left(\RR\right)$，且 $\varphi_X^{\left(k\right)}\left(0\right) = \mathrm{i}^k \mathbb{E}\left[X^k\right]$（$1 \leq k \leq n$），同时有泰勒展开

$$
\varphi_X\left(t\right) = \sum_{k=0}^n \frac{\left(\mathrm{i} t\right)^k}{k!} \mathbb{E}\left[X^k\right] + o\left(\left\lvert t \right\rvert^n\right), \qquad t \to 0;
$$ {#eq-prob-cf-taylor}

5. 唯一性定理：两随机变量同分布当且仅当其特征函数处处相等。
:::

::: proof
因 $\left\lvert \mathrm{e}^{\mathrm{i} t X} \right\rvert = 1$ 对一切 $t \in \RR$ 与 $\omega \in \Omega$ 恒成立，故 $\varphi_X\left(t\right)$ 恒有限且 $\left\lvert \varphi_X\left(t\right) \right\rvert \leq \mathbb{E}\left[\left\lvert \mathrm{e}^{\mathrm{i} t X} \right\rvert\right] = 1$，$\varphi_X\left(0\right) = \mathbb{E}\left[1\right] = 1$。对任意 $t, h \in \RR$，有

$$
\begin{aligned}
\left\lvert \varphi_X\left(t + h\right) - \varphi_X\left(t\right) \right\rvert &= \left\lvert \mathbb{E}\left[\mathrm{e}^{\mathrm{i} t X}\left(\mathrm{e}^{\mathrm{i} h X} - 1\right)\right] \right\rvert \\
  &\leq \mathbb{E}\left[\left\lvert \mathrm{e}^{\mathrm{i} h X} - 1 \right\rvert\right].
\end{aligned}
$$ {numbered=false}

  右端不依赖 $t$，且被积函数 $\left\lvert \mathrm{e}^{\mathrm{i} h X} - 1 \right\rvert \leq 2$ 满足 $h \to 0$ 时逐点趋于 $0$。由控制收敛定理（@ref(thm-prob-integral-limits)）得 $\displaystyle \lim_{h \to 0} \mathbb{E}\left[\left\lvert \mathrm{e}^{\mathrm{i} h X} - 1 \right\rvert\right] = 0$，从而 $\varphi_X$ 在 $\RR$ 上一致连续。仿射性质与独立乘积法则直接源于指数恒等式与@ref(thm-prob-exp-linear)。对于高阶导数与展开 @ref(eq-prob-cf-taylor)，当 $\mathbb{E}\left[\left\lvert X \right\rvert^n\right] < +\infty$ 时，由复指数泰勒余项界 $\displaystyle \left\lvert \mathrm{e}^{\mathrm{i} u} - \sum_{k=0}^{n-1} \frac{\left(\mathrm{i} u\right)^k}{k!} \right\rvert \leq \min\left(\frac{\left\lvert u \right\rvert^n}{n!}, \frac{2\left\lvert u \right\rvert^{n-1}}{\left(n - 1\right)!}\right)$ 结合控制收敛定理可严格逐项求导并证得余项为 $o\left(\left\lvert t \right\rvert^n\right)$（唯一性定理的勒维反演证明详见[@durrett-probability]）。
:::

### 概率生成函数、累积量与变换对照

对取值于非负整数集 $\NN$ 的计数型离散随机变量，常采用概率生成函数（Probability-generating Function, PGF）：

$$
G_X\left(z\right) = \mathbb{E}\left[z^X\right] = \sum_{k=0}^\infty \mathbb{P}\left(X = k\right) z^k, \qquad \left\lvert z \right\rvert \leq 1.
$$ {#eq-prob-pgf}

其在原点处的各阶导数直接还原概率质量 $\mathbb{P}\left(X = k\right) = G_X^{\left(k\right)}\left(0\right) / k!$，而在左极限 $z \to 1^-$ 处给出各阶阶乘矩：$G_X'\left(1^-\right) = \mathbb{E}\left[X\right]$，$G_X''\left(1^-\right) = \mathbb{E}\left[X\left(X - 1\right)\right]$。

此外，在 $M_X\left(t\right) < +\infty$ 的区间上定义累积量生成函数（Cumulant-generating Function, CGF）为 $K_X\left(t\right) = \ln M_X\left(t\right)$，其 $n$ 阶导数在零点的值称为第 $n$ 阶累积量（Cumulant）：$\kappa_n = K_X^{\left(n\right)}\left(0\right)$。直接求导可得前四阶累积量与中心矩的对应关系：

$$
\kappa_1 = \mu, \qquad \kappa_2 = \sigma^2, \qquad \kappa_3 = \mu_3, \qquad \kappa_4 = \mu_4 - 3\sigma^4.
$$ {#eq-prob-cumulants}

独立随机变量相加时，MGF 相乘等价于 CGF 相加，因此独立和的任意阶累积量均直接相加（而四阶及以上中心矩不具备可加性）。对于正态分布，由于 $K_X\left(t\right) = \mu t + \frac{1}{2}\sigma^2 t^2$ 是二次多项式，其三阶及以上所有累积量恒为零。各类概率生成函数与积分变换的特征汇总于@ref(tab-prob-generating-funcs)。

::: table {#tab-prob-generating-funcs caption="各类概率生成函数与积分变换对照"}
| **名称** | **数学定义** | **存在域与核心用途** |
| --- | --- | --- |
| 矩生成函数（MGF） | $\mathbb{E}\left[\mathrm{e}^{t X}\right]$ | 零点邻域有限时生成各阶原点矩并唯一确定分布 |
| 特征函数（CF） | $\mathbb{E}\left[\mathrm{e}^{\mathrm{i} t X}\right]$ | 对任意实随机变量恒存在，傅里叶分析与极限定理主力工具 |
| 概率生成函数（PGF） | $\mathbb{E}\left[z^X\right]$ | 适用于 $\NN$ 值计数分布，生成概率质量与阶乘矩 |
| 累积量生成函数（CGF） | $\ln M_X\left(t\right)$ | 生成累积量，独立随机变量求和时各阶累积量直接可加 |
| 拉普拉斯变换 | $\mathbb{E}\left[\mathrm{e}^{-s X}\right]$ | 适用于非负随机变量（$s \geq 0$）与等待时间、更新过程分析 |
:::
