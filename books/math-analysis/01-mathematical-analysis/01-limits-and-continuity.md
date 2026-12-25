---
id: ch-calc-limits
title: "函数、极限与连续性"
---

# 函数、极限与连续性

微积分（Calculus）与数学分析（Mathematical Analysis）研究变化率、累积量、连续性以及局部性质与整体结构之间的内在联系[@apostol-calculus; @rudin-pma]。从理论脉络上看，整个学科围绕四类核心问题展开：极限（刻画变量趋近过程与实数完备性）、微分（以局部线性映射近似非线性变化）、积分（由无穷小局部增量累积整体量）以及微分方程（由局部变化规律反推全局演化函数）。在 @ref(math-foundations::part-sets, text="《数学基础》集合论") 确立映射与数系基础、@ref(math-algebra::part-la, text="《代数学》线性代数") 建立向量空间与内积结构之后，本部分从实数完备性与一元分析出发，系统推进至多元微分与多重积分、向量分析三大积分定理、无穷级数与傅里叶分析、约束优化、常微分与偏微分方程，以及数值分析与变分法导引。

## 函数映射与实数完备性 {#sec-calc-functions}

### 函数的维度分类与表示方式

在 @ref(math-foundations::part-sets, text="《数学基础》集合论") 的映射框架下，函数 $f \colon X \to Y$ 将定义域（Domain）$X$ 中的每个元素唯一对应至陪域（Codomain）$Y$ 中的某个元素；实际取到的输出集合 $f\left(X\right) = \left\{f\left(x\right) \mid x \in X\right\}$ 称为值域（Range）或像（Image）。在微积分中，依据输入空间与输出空间的欧氏维数，函数通常分为四类，汇总于@ref(tab-calc-func-types)。

::: table {#tab-calc-func-types caption="微积分中按维度划分的四类基本函数"}
| **函数类型** | **映射记号** | **典型示例与几何解释** |
| --- | --- | --- |
| 一元标量函数 | $f \colon \RR \to \RR$ | $f\left(x\right) = x^2$，平面曲线图像 |
| 多元标量函数（标量场） | $f \colon \RR^n \to \RR$ | $f\left(x, y\right) = x^2 + y^2$，温度或高度场 |
| 向量值函数（参数曲线） | $\mathbf{r} \colon \RR \to \RR^m$ | $\mathbf{r}\left(t\right) = \left(\cos t, \sin t, t\right)^{\mathsf{T}}$，三维运动轨迹 |
| 多元向量值函数（向量场） | $\mathbf{F} \colon \RR^n \to \RR^m$ | 坐标变换、速度场与力场 |
:::

除按维度分类外，分析学中常依据解析表达形式区分显函数（如 $y = f\left(x\right)$）、隐函数（由方程 $F\left(x, y\right) = 0$ 局部确定）、参数函数（借助辅助参数描述曲线或曲面）与分段函数（在不同子区间采用不同解析式）。借助复合运算 $\left(f \circ g\right)\left(x\right) = f\left(g\left(x\right)\right)$ 与双射下的反函数 $f^{-1}$，可由幂函数、指数函数、对数函数、三角函数与反三角函数等基本初等函数构造出绝大多数工程与物理模型。

### 实数的完备性与确界原理

有理数集 $\QQ$ 虽构成有序域，却存在“空隙”（例如集合 $\left\{q \in \QQ \mid q^2 < 2\right\}$ 有上界但在 $\QQ$ 中无上确界），因而无法支撑微积分中极限存在性与连续函数介值性等根本定理。实数集 $\RR$ 的本质特征在于它是一个完备有序域，其核心公理即上确界原理[@rudin-pma]。

::: axiom {#ax-calc-completeness title="实数的完备性（上确界原理）"}
实数集 $\RR$ 中任意非空且上有界的子集 $S \subseteq \RR$ 必在 $\RR$ 中存在最小上界，即上确界 $\sup S \in \RR$。等价地，任意非空且下有界的子集必存在下确界 $\inf S \in \RR$。
:::

上确界原理直接蕴含阿基米德性质（对任意 $x \in \RR$ 存在 $n \in \NN^+$ 使 $n > x$）以及有理数在 $\RR$ 中的稠密性（任意两不等实数之间必存在有理数）。下文中的单调有界收敛定理、波尔查诺–魏尔斯特拉斯定理与介值定理，皆以此公理为最终逻辑根基。

## 数列极限与函数极限 {#sec-calc-limits}

### 数列极限与实数完备性的等价刻画

::: definition {#def-calc-seq-limit title="数列极限"}
设 $\left\{a_n\right\}_{n=1}^\infty$ 为实数列，$L \in \RR$。若对任意 $\varepsilon > 0$，存在正整数 $N \in \NN^+$，使得当 $n > N$ 时恒有 $\left\lvert a_n - L \right\rvert < \varepsilon$，则称数列 $\left\{a_n\right\}$ 收敛（Convergent）于 $L$，记作 $\displaystyle \lim_{n \to \infty} a_n = L$ 或 $a_n \to L$。若不存在这样的实数 $L$，则称该数列发散（Divergent）。
:::

收敛数列必然唯一且有界。更重要的是，基于上确界原理 @ref(ax-calc-completeness)，我们可以建立三条无需事先猜测极限值即可判定收敛性的基本定理。

::: theorem {#thm-calc-mct title="单调有界收敛定理（Monotone Convergence Theorem）"}
若实数列 $\left\{a_n\right\}$ 单调递增且上有界，则 $\left\{a_n\right\}$ 必收敛，且其极限为 $\sup\left\{a_n \mid n \in \NN^+\right\}$；若 $\left\{a_n\right\}$ 单调递减且下有界，则必收敛于 $\inf\left\{a_n \mid n \in \NN^+\right\}$。
:::

::: proof
仅证单调递增且上有界情形（递减情形考察 $\left\{-a_n\right\}$ 即得）。令 $S = \left\{a_n \mid n \in \NN^+\right\}$，因 $S$ 非空且上有界，由@ref(ax-calc-completeness) 知存在 $L = \sup S \in \RR$。任给 $\varepsilon > 0$，由于 $L - \varepsilon$ 严格小于最小上界 $L$，故必存在某项 $a_N \in S$ 满足 $L - \varepsilon < a_N \leq L$。由单调递增性，对一切 $n > N$ 均有

$$
L - \varepsilon < a_N \leq a_n \leq L < L + \varepsilon,
$$ {numbered=false}

  即 $\left\lvert a_n - L \right\rvert < \varepsilon$。由此证得 $\displaystyle \lim_{n \to \infty} a_n = L$。
:::

::: theorem {#thm-calc-bw title="波尔查诺–魏尔斯特拉斯定理（Bolzano–Weierstrass Theorem）"}
实数集 $\RR$ 中的任意有界数列 $\left\{a_n\right\}$ 必存在收敛子列 $\left\{a_{n_k}\right\}$。
:::

::: proof
采用闭区间套构造法。因 $\left\{a_n\right\}$ 有界，存在闭区间 $I_1 = \left[\alpha_1, \beta_1\right]$ 包含数列的全部项。将 $I_1$ 二等分为左半 $\left[\alpha_1, \left(\alpha_1 + \beta_1\right)/2\right]$ 与右半 $\left[\left(\alpha_1 + \beta_1\right)/2, \beta_1\right]$，两者中至少有一个包含 $\left\{a_n\right\}$ 的无穷多项，选取其中之一记为 $I_2 = \left[\alpha_2, \beta_2\right]$。依此递归构造闭区间套 $I_1 \supseteq I_2 \supseteq \cdots \supseteq I_k \supseteq \cdots$，满足：每个 $I_k = \left[\alpha_k, \beta_k\right]$ 均含 $\left\{a_n\right\}$ 的无穷多项，且区间长度 $\beta_k - \alpha_k = \left(\beta_1 - \alpha_1\right) 2^{-\left(k-1\right)} \to 0$。

  序列 $\left\{\alpha_k\right\}$ 单调递增且以 $\beta_1$ 为上界，序列 $\left\{\beta_k\right\}$ 单调递减且以 $\alpha_1$ 为下界。由@ref(thm-calc-mct)，二者分别收敛于 $L_1, L_2 \in \RR$；又因 $\beta_k - \alpha_k \to 0$，必有 $L_1 = L_2 \eqqcolon L$。最后归纳选取子列指标：取 $n_1 = 1$ 使 $a_{n_1} \in I_1$；给定 $n_{k-1}$，由于 $I_k$ 包含无穷多项，总可取 $n_k > n_{k-1}$ 使 $a_{n_k} \in I_k$。于是 $\alpha_k \leq a_{n_k} \leq \beta_k$，由夹逼性立得 $\displaystyle \lim_{k \to \infty} a_{n_k} = L$。
:::

若数列 $\left\{a_n\right\}$ 满足对任意 $\varepsilon > 0$ 存在 $N$ 使对一切 $m, n > N$ 均有 $\left\lvert a_m - a_n \right\rvert < \varepsilon$，称其为柯西列（Cauchy Sequence）。柯西收敛准则断言：在 $\RR$ 中，数列收敛当且仅当它是柯西列（必要性由三角不等式直接导出；充分性可先证柯西列必有界，再由@ref(thm-calc-bw) 抽出收敛子列，并利用柯西条件推出整个数列收敛于同一极限）。

### 函数极限的 epsilon-delta 定义与基本性质

函数极限刻画自变量 $x$ 无限趋近于目标点 $a$（但不必等于 $a$）时函数值 $f\left(x\right)$ 的变化趋势。即使函数在 $x = a$ 处无定义，极限仍可存在。

::: definition {#def-calc-limit title="函数极限的 $\\varepsilon$-$\\delta$ 定义"}
设函数 $f$ 在点 $a$ 的某个去心邻域 $U^\circ\left(a, r\right) = \left\{x \in \RR \mid 0 < \left\lvert x - a \right\rvert < r\right\}$ 内有定义，$L \in \RR$。若对任意 $\varepsilon > 0$，存在 $\delta \in \left(0, r\right)$，使得当 $0 < \left\lvert x - a \right\rvert < \delta$ 时恒有 $\left\lvert f\left(x\right) - L \right\rvert < \varepsilon$，即

$$
\forall \varepsilon > 0,\quad \exists \delta > 0,\quad \forall x \in \dom\left(f\right) \colon \left(0 < \left\lvert x - a \right\rvert < \delta \implies \left\lvert f\left(x\right) - L \right\rvert < \varepsilon\right),
$$ {#eq-calc-epsilon-delta}

  则称 $L$ 为函数 $f\left(x\right)$ 当 $x \to a$ 时的极限，记作 $\displaystyle \lim_{x \to a} f\left(x\right) = L$。
:::

在@ref(eq-calc-epsilon-delta)中，若将去心邻域限制为 $a - \delta < x < a$ 或 $a < x < a + \delta$，则分别定义左极限 $\displaystyle \lim_{x \to a^-} f\left(x\right)$ 与右极限 $\displaystyle \lim_{x \to a^+} f\left(x\right)$。双侧极限存在且等于 $L$ 的充要条件是左、右极限均存在且同等于 $L$。类似地，将 $0 < \left\lvert x - a \right\rvert < \delta$ 替换为 $x > M$ 或 $\left\lvert x \right\rvert > M$ 即得无穷远处的极限；将 $\left\lvert f\left(x\right) - L \right\rvert < \varepsilon$ 替换为 $f\left(x\right) > G$（或 $\left\lvert f\left(x\right) \right\rvert > G$）则定义无穷极限。

::: theorem {#thm-calc-limit-unique title="函数极限的唯一性与局部有界性"}
设 $\displaystyle \lim_{x \to a} f\left(x\right) = L$ 存在，则：

1. 唯一性：极限值 $L$ 唯一确定；
2. 局部有界性：存在 $\delta > 0$ 与 $M > 0$，使得当 $0 < \left\lvert x - a \right\rvert < \delta$ 时有 $\left\lvert f\left(x\right) \right\rvert \leq M$；
3. 局部保号性：若 $L > 0$，则存在 $\delta > 0$ 使当 $0 < \left\lvert x - a \right\rvert < \delta$ 时恒有 $f\left(x\right) > L / 2 > 0$。
:::

::: proof
唯一性：反证法。假设同时有 $\displaystyle \lim_{x \to a} f\left(x\right) = L_1$ 与 $\displaystyle \lim_{x \to a} f\left(x\right) = L_2$ 且 $L_1 \neq L_2$。取 $\varepsilon = \left\lvert L_1 - L_2 \right\rvert / 2 > 0$，由@ref(def-calc-limit) 分别存在 $\delta_1, \delta_2 > 0$，使 $0 < \left\lvert x - a \right\rvert < \delta_1 \Rightarrow \left\lvert f\left(x\right) - L_1 \right\rvert < \varepsilon$ 且 $0 < \left\lvert x - a \right\rvert < \delta_2 \Rightarrow \left\lvert f\left(x\right) - L_2 \right\rvert < \varepsilon$。令 $\delta = \min\left(\delta_1, \delta_2\right)$，任取满足 $0 < \left\lvert x - a \right\rvert < \delta$ 的 $x$，由三角不等式得

$$
\left\lvert L_1 - L_2 \right\rvert \leq \left\lvert L_1 - f\left(x\right) \right\rvert + \left\lvert f\left(x\right) - L_2 \right\rvert < \varepsilon + \varepsilon = \left\lvert L_1 - L_2 \right\rvert,
$$ {numbered=false}

  产生矛盾，故 $L_1 = L_2$。

  局部有界性：取 $\varepsilon = 1$，存在 $\delta > 0$ 使当 $0 < \left\lvert x - a \right\rvert < \delta$ 时 $\left\lvert f\left(x\right) - L \right\rvert < 1$，于是 $\left\lvert f\left(x\right) \right\rvert \leq \left\lvert f\left(x\right) - L \right\rvert + \left\lvert L \right\rvert < \left\lvert L \right\rvert + 1 \eqqcolon M$。

  局部保号性：取 $\varepsilon = L / 2 > 0$，存在 $\delta > 0$ 使当 $0 < \left\lvert x - a \right\rvert < \delta$ 时 $\left\lvert f\left(x\right) - L \right\rvert < L / 2$，从而 $f\left(x\right) > L - L / 2 = L / 2 > 0$。
:::

::: theorem {#thm-calc-squeeze title="夹逼定理（Squeeze Theorem）"}
设函数 $g, f, h$ 在点 $a$ 的某去心邻域 $U^\circ\left(a, r\right)$ 内满足 $g\left(x\right) \leq f\left(x\right) \leq h\left(x\right)$，且 $\displaystyle \lim_{x \to a} g\left(x\right) = \lim_{x \to a} h\left(x\right) = L$，则 $\displaystyle \lim_{x \to a} f\left(x\right) = L$。
:::

::: proof
任给 $\varepsilon > 0$，由 $g$ 与 $h$ 的极限定义分别存在 $\delta_1, \delta_2 \in \left(0, r\right)$，使得 $0 < \left\lvert x - a \right\rvert < \delta_1 \Rightarrow L - \varepsilon < g\left(x\right) < L + \varepsilon$，且 $0 < \left\lvert x - a \right\rvert < \delta_2 \Rightarrow L - \varepsilon < h\left(x\right) < L + \varepsilon$。令 $\delta = \min\left(\delta_1, \delta_2\right)$，则对任意满足 $0 < \left\lvert x - a \right\rvert < \delta$ 的 $x$，有

$$
L - \varepsilon < g\left(x\right) \leq f\left(x\right) \leq h\left(x\right) < L + \varepsilon,
$$ {numbered=false}

  即 $\left\lvert f\left(x\right) - L \right\rvert < \varepsilon$，从而 $\displaystyle \lim_{x \to a} f\left(x\right) = L$。
:::

::: theorem {#thm-calc-heine-bridge title="海涅定理（归结原则，Heine's Theorem）"}
设函数 $f$ 在点 $a$ 的某去心邻域 $U^\circ\left(a, r\right)$ 内有定义。则函数极限 $\displaystyle \lim_{x \to a} f\left(x\right) = L$ 存在，当且仅当对**任意**满足 $x_n \in U^\circ\left(a, r\right)$ 且 $\displaystyle \lim_{n \to \infty} x_n = a$ 的数列 $\left\{x_n\right\}$，恒有 $\displaystyle \lim_{n \to \infty} f\left(x_n\right) = L$。
:::

海涅定理架起了函数极限与数列极限之间的桥梁，尤其常用于**证明函数极限不存在**：只需找到两条趋近于 $a$ 的不同数列 $\left\{x_n\right\}, \left\{y_n\right\}$ 使 $\displaystyle \lim_{n \to \infty} f\left(x_n\right) \neq \lim_{n \to \infty} f\left(y_n\right)$（例如对 $f\left(x\right) = \sin\left(1/x\right)$ 取 $x_n = \frac{1}{2n\pi}$ 与 $y_n = \frac{1}{2n\pi + \pi/2}$，函数值分别恒为 $0$ 与 $1$，故 $x \to 0$ 时极限不存在）。

在极限运算中，若 $\displaystyle \lim_{x \to a} f\left(x\right) = 0$，称 $f\left(x\right)$ 为当 $x \to a$ 时的无穷小量（Infinitesimal）；若两无穷小量满足 $\displaystyle \lim_{x \to a} f\left(x\right) / g\left(x\right) = 1$，称它们为等价无穷小（记作 $f\left(x\right) \sim g\left(x\right)$），在乘除因子中可安全互换。需要特别警惕**加减法中的等价替换陷阱**：当 $\alpha \sim \alpha_1$、$\beta \sim \beta_1$ 时，若 $\displaystyle \lim \frac{\alpha}{\beta} \neq -1$（减法对应 $\displaystyle \lim \frac{\alpha}{\beta} \neq 1$），则 $\alpha + \beta \sim \alpha_1 + \beta_1$ 仍成立；但一旦首项相互抵消（如 $\tan x - \sin x$ 中两项皆等价于 $x$），则不可直接作一阶替换，必须借助高阶等价无穷小或泰勒展开保留至首个非零阶项。常用等价无穷小汇总于@ref(tab-calc-equiv-infinitesimals)。

::: table {#tab-calc-equiv-infinitesimals caption="常用等价无穷小速查表（当 $x \\to 0$ 时）"}
| **一阶等价无穷小** | **二阶与三阶常用差式等价无穷小** |
| --- | --- |
| $\sin x \sim \tan x \sim \arcsin x \sim \arctan x \sim x$ | $1 - \cos x \sim \dfrac{1}{2}x^2$ |
| $\mathrm{e}^x - 1 \sim x$，$a^x - 1 \sim x\ln a$（$a > 0$） | $x - \sin x \sim \dfrac{1}{6}x^3$，$\arcsin x - x \sim \dfrac{1}{6}x^3$ |
| $\ln\left(1 + x\right) \sim x$ | $\tan x - x \sim \dfrac{1}{3}x^3$，$x - \arctan x \sim \dfrac{1}{3}x^3$ |
| $\left(1 + x\right)^\alpha - 1 \sim \alpha x$（$\alpha \in \RR \setminus \left\{0\right\}$） | $\tan x - \sin x \sim \dfrac{1}{2}x^3$ |
| $\sinh x \sim \tanh x \sim x$ | $x - \ln\left(1 + x\right) \sim \dfrac{1}{2}x^2$，$\mathrm{e}^x - 1 - x \sim \dfrac{1}{2}x^2$ |
:::

当分式或幂指式直接代入出现 $0/0$、$\infty/\infty$、$0 \cdot \infty$、$\infty - \infty$、$1^\infty$、$0^0$、$\infty^0$ 等情形时称为未定式（Indeterminate Form），通常需借助恒等变形、等价无穷小、洛必达法则（@ref(thm-calc-lhopital)）或泰勒展开（@ref(thm-calc-taylor)）求解。

::: proposition {#prop-calc-important-limits title="四个基本重要极限"}
以下四个极限构成初等函数微分与级数展开的计算基石：

$$
\begin{aligned}
\lim_{x \to 0} \frac{\sin x}{x} &= 1, \\
\lim_{x \to 0} \frac{\mathrm{e}^x - 1}{x} &= 1, \\
\lim_{x \to 0} \frac{\ln\left(1 + x\right)}{x} &= 1, \\
\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n &= \mathrm{e}.
\end{aligned}
$$ {#eq-calc-important-limits}
:::

::: proof
仅证第一式与第四式（第二、三式互为反函数变形，且可由第四式与连续性导出）。对于第一式，考虑 $x \in \left(0, \pi / 2\right)$，在单位圆上比较圆心角为 $x$ 的内接三角形、扇形与外切直角三角形的面积，得 $\frac{1}{2}\sin x < \frac{1}{2} x < \frac{1}{2}\tan x$。同除以 $\frac{1}{2}\sin x > 0$ 并取倒数，有 $\cos x < \frac{\sin x}{x} < 1$。由偶函数对称性，该不等式对 $x \in \left(-\pi / 2, 0\right)$ 亦成立；又 $\displaystyle \lim_{x \to 0} \cos x = 1$，由@ref(thm-calc-squeeze) 即得 $\displaystyle \lim_{x \to 0} \frac{\sin x}{x} = 1$。

  对于第四式，记 $a_n = \left(1 + 1 / n\right)^n$。由二项式定理展开得

$$
a_n = 1 + 1 + \sum_{k=2}^n \frac{1}{k!} \left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right)\cdots\left(1 - \frac{k-1}{n}\right).
$$ {numbered=false}

  当 $n$ 增大至 $n + 1$ 时，和式中每个括号因子严格增大且新增一项正项，故 $\left\{a_n\right\}$ 严格单调递增；同时每项满足 $\frac{1}{k!} \leq \frac{1}{2^{k-1}}$（$k \geq 2$），从而 $\displaystyle a_n < 2 + \sum_{k=2}^n 2^{-\left(k-1\right)} < 3$。由@ref(thm-calc-mct) 知 $\displaystyle \lim_{n \to \infty} a_n$ 存在，该极限即定义为自然常数 $\mathrm{e} \approx 2.718281828$。
:::

::: example {#ex-calc-limit-square title="利用 $\\varepsilon$-$\\delta$ 定义验证极限"}
证明 $\displaystyle \lim_{x \to 2} x^2 = 4$。因 $\left\lvert x^2 - 4 \right\rvert = \left\lvert x - 2 \right\rvert\left\lvert x + 2 \right\rvert$，先限制 $\left\lvert x - 2 \right\rvert < 1$，则 $1 < x < 3$，于是 $\left\lvert x + 2 \right\rvert < 5$。对任意给定 $\varepsilon > 0$，取 $\delta = \min\left(1, \varepsilon / 5\right) > 0$。只要 $0 < \left\lvert x - 2 \right\rvert < \delta$，便有 $\left\lvert x^2 - 4 \right\rvert = \left\lvert x - 2 \right\rvert\left\lvert x + 2 \right\rvert < \left(\varepsilon / 5\right) \cdot 5 = \varepsilon$，按@ref(def-calc-limit) 证毕。
:::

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
