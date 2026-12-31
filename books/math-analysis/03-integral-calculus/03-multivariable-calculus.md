---
id: ch-calc-multi
title: "多元微分学与多元积分学"
---

# 多元微分学与多元积分学

从一元函数推广至多元映射 $f \colon \RR^n \to \RR$ 或 $\mathbf{F} \colon \RR^n \to \RR^m$ 后，微积分与 @ref(math-algebra::part-la, text="《代数学》线性代数") 发生了深刻融合[@rudin-pma; @deisenroth-mml]。自变量不仅能够变化，而且可以沿无穷多个方向变化；相应地，一元导数自然分裂并升华为偏导数、方向导数、梯度向量、雅可比矩阵与海森矩阵，而一元定积分则扩展为多重积分与流形上的坐标换元理论。

## 多元微分学 {#sec-calc-diffn}

### 多元函数的几何表示与极限

对于多元标量场 $f \colon U \subseteq \RR^n \to \RR$，固定常数 $c \in \RR$ 所得点集 $\left\{\mathbf{x} \in U \mid f\left(\mathbf{x}\right) = c\right\}$ 称为等值集合（Level Set）：在二维情形为等值线（或等高线），在三维情形为等值面。在欧氏范数 $\displaystyle \left\lVert \mathbf{x} - \mathbf{a} \right\rVert = \sqrt{\sum_{i=1}^n \left(x_i - a_i\right)^2}$ 下，多元函数极限与连续性的 $\varepsilon$-$\delta$ 定义与一元情形形式完全一致：$\displaystyle \lim_{\mathbf{x} \to \mathbf{a}} f\left(\mathbf{x}\right) = L$ 意指对任意 $\varepsilon > 0$ 存在 $\delta > 0$，当 $0 < \left\lVert \mathbf{x} - \mathbf{a} \right\rVert < \delta$ 时有 $\left\lvert f\left(\mathbf{x}\right) - L \right\rvert < \varepsilon$。

然而，高维空间中趋近目标点的路径不再仅有左右两侧，而是包含无数条直线与曲线路径。只要沿某两条路径趋近所得极限不同，该多元极限即不存在；反之，即使沿所有直线路径的极限一致，也未必保证多元极限存在，证明存在性通常需要借助夹逼不等式或极坐标（球坐标）下关于径向变量 $r$ 的一致估计。

::: example {#ex-calc-multi-limit title="依赖路径的多元极限"}
考虑二元函数 $f\left(x, y\right) = \frac{x y}{x^2 + y^2}$（$\left(x, y\right) \neq \left(0, 0\right)$）。沿直线 $y = k x$ 趋近原点时，$f\left(x, k x\right) = \frac{k}{1 + k^2}$，其极限值随斜率 $k$ 变化（例如 $k = 0$ 得 $0$，$k = 1$ 得 $1 / 2$），故 $\displaystyle \lim_{\left(x, y\right) \to \left(0, 0\right)} f\left(x, y\right)$ 不存在。相反，对 $g\left(x, y\right) = \frac{x^2 y}{x^2 + y^2}$，由不等式 $\left\lvert g\left(x, y\right) \right\rvert \leq \frac{x^2}{x^2 + y^2}\left\lvert y \right\rvert \leq \left\lvert y \right\rvert \to 0$ 立知其在原点极限存在且为 $0$。
:::

### 偏导数与混合偏导数的对称性

::: definition {#def-calc-partial-derivative title="偏导数（Partial Derivative）"}
设 $f \colon U \subseteq \RR^n \to \RR$ 定义在开集 $U$ 上，$\mathbf{e}_i$ 为 $\RR^n$ 的第 $i$ 个标准基向量。若极限

$$
\frac{\partial f}{\partial x_i}\left(\mathbf{x}\right) = \lim_{h \to 0} \frac{f\left(\mathbf{x} + h \mathbf{e}_i\right) - f\left(\mathbf{x}\right)}{h}
$$ {#eq-calc-partial-deriv}

  存在，称其为 $f$ 在 $\mathbf{x}$ 处关于第 $i$ 个自变量 $x_i$ 的偏导数，亦记作 $f_{x_i}\left(\mathbf{x}\right)$ 或 $\partial_i f\left(\mathbf{x}\right)$。
:::

在几何上，二元函数 $z = f\left(x, y\right)$ 的偏导数 $f_x, f_y$ 分别是曲面与平行于坐标平面的竖直截面交线的切线斜率。对一阶偏导数继续求偏导即得高阶偏导数，如二阶偏导数 $f_{xx} = \frac{\partial^{2} f}{\partial x^{2}}$、$f_{yy} = \frac{\partial^{2} f}{\partial y^{2}}$ 以及混合偏导数 $f_{xy} = \frac{\partial}{\partial y}\!\left(\frac{\partial f}{\partial x}\right)$ 与 $f_{yx} = \frac{\partial}{\partial x}\!\left(\frac{\partial f}{\partial y}\right)$。一般而言求导次序未必可交换，但在连续性保障下两者严格相等——这一经典定理是海森矩阵对称性的根本保证。

::: theorem {#thm-calc-schwarz title="克莱罗–施瓦茨定理（Clairaut / Schwarz 混合偏导交换定理）"}
设二元函数 $f$ 在点 $\left(a, b\right)$ 的某开邻域 $U$ 内具有一阶偏导数 $f_x, f_y$ 及二阶混合偏导数 $f_{xy}, f_{yx}$。若 $f_{xy}$ 与 $f_{yx}$ 在 $\left(a, b\right)$ 处连续，则

$$
f_{xy}\left(a, b\right) = f_{yx}\left(a, b\right).
$$ {#eq-calc-schwarz}
:::

::: proof
对充分小的非零实数 $h, k$，使矩形 $\left[a, a + h\right] \times \left[b, b + k\right]$（按符号理解区间端点）含于 $U$，考虑二阶差分

$$
\Delta\left(h, k\right) = f\left(a + h, b + k\right) - f\left(a + h, b\right) - f\left(a, b + k\right) + f\left(a, b\right).
$$ {numbered=false}

  一方面，令 $\varphi\left(x\right) = f\left(x, b + k\right) - f\left(x, b\right)$，则 $\Delta\left(h, k\right) = \varphi\left(a + h\right) - \varphi\left(a\right)$。对 $\varphi$ 应用拉格朗日中值@ref(thm-calc-mvt)，存在介于 $a$ 与 $a + h$ 之间的 $\xi$ 使

$$
\Delta\left(h, k\right) = h \varphi'\left(\xi\right) = h\left(f_x\left(\xi, b + k\right) - f_x\left(\xi, b\right)\right).
$$ {numbered=false}

  再将 $f_x\left(\xi, y\right)$ 视为 $y$ 的一元函数施用中值定理，存在介于 $b$ 与 $b + k$ 之间的 $\eta$ 使

$$
\Delta\left(h, k\right) = h k \, f_{xy}\left(\xi, \eta\right).
$$ {numbered=false}

  另一方面，令 $\psi\left(y\right) = f\left(a + h, y\right) - f\left(a, y\right)$，以对称步骤两次施用中值定理，存在介于 $a, a + h$ 之间的 $\tilde{\xi}$ 与介于 $b, b + k$ 之间的 $\tilde{\eta}$，使

$$
\Delta\left(h, k\right) = h k \, f_{yx}\left(\tilde{\xi}, \tilde{\eta}\right).
$$ {numbered=false}

  两式同除以 $h k \neq 0$，得 $f_{xy}\left(\xi, \eta\right) = f_{yx}\left(\tilde{\xi}, \tilde{\eta}\right)$。令 $\left(h, k\right) \to \left(0, 0\right)$，则 $\left(\xi, \eta\right) \to \left(a, b\right)$ 且 $\left(\tilde{\xi}, \tilde{\eta}\right) \to \left(a, b\right)$，由 $f_{xy}$ 与 $f_{yx}$ 在 $\left(a, b\right)$ 处的连续性即得 $f_{xy}\left(a, b\right) = f_{yx}\left(a, b\right)$。
:::

### 全微分、弗雷歇导数、方向导数与梯度

在多元空间中，仅知道沿坐标轴的偏导数存在甚至连续，仍不足以刻画所有方向上的局部线性行为。真正与一元可微性对应的概念是全微分（Total Differential）或弗雷歇导数（Fréchet Derivative）。

::: definition {#def-calc-total-diff title="全微分与弗雷歇导数"}
设映射 $\mathbf{f} \colon U \subseteq \RR^n \to \RR^m$ 定义在开集 $U$ 上，$\mathbf{x} \in U$。若存在线性映射 $D\mathbf{f}\left(\mathbf{x}\right) \colon \RR^n \to \RR^m$，使得当 $\mathbf{h} \to \mathbf{0}$ 时成立

$$
\mathbf{f}\left(\mathbf{x} + \mathbf{h}\right) - \mathbf{f}\left(\mathbf{x}\right) = D\mathbf{f}\left(\mathbf{x}\right)\mathbf{h} + o\left(\left\lVert \mathbf{h} \right\rVert\right),
$$ {#eq-calc-frechet}

  即 $\displaystyle \lim_{\mathbf{h} \to \mathbf{0}} \frac{\left\lVert \mathbf{f}\left(\mathbf{x} + \mathbf{h}\right) - \mathbf{f}\left(\mathbf{x}\right) - D\mathbf{f}\left(\mathbf{x}\right)\mathbf{h} \right\rVert}{\left\lVert \mathbf{h} \right\rVert} = 0$，则称 $\mathbf{f}$ 在 $\mathbf{x}$ 处可微（Differentiable），并称唯一的线性映射 $D\mathbf{f}\left(\mathbf{x}\right)$ 为 $\mathbf{f}$ 在 $\mathbf{x}$ 处的弗雷歇导数（或全微分）。

  特别地，对标量函数 $f \colon U \subseteq \RR^n \to \RR$，其全微分写作

$$
\mathrm{d}f = \sum_{i=1}^n \frac{\partial f}{\partial x_i}\dif x_i = \left\langle \nabla f\left(\mathbf{x}\right), \mathrm{d}\mathbf{x} \right\rangle,
$$ {#eq-calc-total-diff-nd}

  其中 $\left\langle \cdot, \cdot \right\rangle$ 为 @ref(math-algebra::part-la, text="《代数学》线性代数") @ref(math-algebra::def-la-inner-product) 中的标准欧氏内积，列向量

$$
\nabla f\left(\mathbf{x}\right) = \begin{bmatrix} \frac{\partial f}{\partial x_1}\left(\mathbf{x}\right) & \frac{\partial f}{\partial x_2}\left(\mathbf{x}\right) & \cdots & \frac{\partial f}{\partial x_n}\left(\mathbf{x}\right) \end{bmatrix}^{\mathsf{T}}
$$ {#eq-calc-gradient}

  称为 $f$ 在 $\mathbf{x}$ 处的梯度（Gradient）。
:::

设 $\mathbf{u} \in \RR^n$ 为单位方向向量（$\left\lVert \mathbf{u} \right\rVert = 1$），标量函数 $f$ 在 $\mathbf{x}$ 沿方向 $\mathbf{u}$ 的方向导数（Directional Derivative）定义为

$$
D_{\mathbf{u}} f\left(\mathbf{x}\right) = \lim_{h \to 0} \frac{f\left(\mathbf{x} + h\mathbf{u}\right) - f\left(\mathbf{x}\right)}{h}.
$$ {#eq-calc-dir-deriv-def}

下面的基本定理阐明了 $C^1$ 光滑性、全微分、连续性与方向导数之间的严格逻辑关系。

::: theorem {#thm-calc-c1-diff title="可微性充分条件与方向导数公式"}
设标量函数 $f \colon U \subseteq \RR^n \to \RR$ 定义在开集 $U$ 上，$\mathbf{x} \in U$。

1. 若 $f$ 在 $\mathbf{x}$ 处可微，则 $f$ 在 $\mathbf{x}$ 处连续，且对任意单位向量 $\mathbf{u} \in \RR^n$，方向导数存在并满足

$$
D_{\mathbf{u}} f\left(\mathbf{x}\right) = \left\langle \nabla f\left(\mathbf{x}\right), \mathbf{u} \right\rangle.
$$ {#eq-calc-dir-deriv}

2. 若 $f$ 的全部一阶偏导数 $\frac{\partial f}{\partial x_1}, \dots, \frac{\partial f}{\partial x_n}$ 在 $\mathbf{x}$ 的某邻域内存在且在 $\mathbf{x}$ 处连续（即 $f \in C^1$），则 $f$ 在 $\mathbf{x}$ 处必可微。
:::

::: proof
第一部分：由@ref(eq-calc-frechet)，当 $\mathbf{h} \to \mathbf{0}$ 时 $f\left(\mathbf{x} + \mathbf{h}\right) - f\left(\mathbf{x}\right) = D f\left(\mathbf{x}\right)\mathbf{h} + o\left(\left\lVert \mathbf{h} \right\rVert\right) \to 0$，故连续。取 $\mathbf{h} = t\mathbf{u}$（$t \neq 0$）代入@ref(eq-calc-frechet)并除以 $t$，令 $t \to 0$ 即得 $D_{\mathbf{u}} f\left(\mathbf{x}\right) = D f\left(\mathbf{x}\right)\mathbf{u}$；再取 $\mathbf{u} = \mathbf{e}_i$ 得线性映射 $D f\left(\mathbf{x}\right)$ 在标准基下的分量为 $\frac{\partial f}{\partial x_i}\left(\mathbf{x}\right)$，从而 $\displaystyle D_{\mathbf{u}} f\left(\mathbf{x}\right) = \sum_{i=1}^n \frac{\partial f}{\partial x_i}\left(\mathbf{x}\right) u_i = \left\langle \nabla f\left(\mathbf{x}\right), \mathbf{u} \right\rangle$。

  第二部分：对充分小的增量 $\mathbf{h} = \left(h_1, \dots, h_n\right)^{\mathsf{T}}$，构造逐坐标过渡点列 $\mathbf{p}_0 = \mathbf{x}$、$\displaystyle \mathbf{p}_k = \mathbf{x} + \sum_{j=1}^k h_j \mathbf{e}_j$（$k = 1, \dots, n$），于是 $\displaystyle f\left(\mathbf{x} + \mathbf{h}\right) - f\left(\mathbf{x}\right) = \sum_{k=1}^n \left(f\left(\mathbf{p}_k\right) - f\left(\mathbf{p}_{k-1}\right)\right)$。在每一步中仅第 $k$ 个坐标改变 $h_k$，由拉格朗日中值@ref(thm-calc-mvt)，存在 $\theta_k \in \left(0, 1\right)$ 使

$$
f\left(\mathbf{p}_k\right) - f\left(\mathbf{p}_{k-1}\right) = h_k \frac{\partial f}{\partial x_k}\left(\mathbf{p}_{k-1} + \theta_k h_k \mathbf{e}_k\right).
$$ {numbered=false}

  记 $\mathbf{q}_k = \mathbf{p}_{k-1} + \theta_k h_k \mathbf{e}_k$，则 $\left\lVert \mathbf{q}_k - \mathbf{x} \right\rVert \leq \left\lVert \mathbf{h} \right\rVert$，因此余项满足

$$
\begin{aligned}
\left\lvert f\left(\mathbf{x} + \mathbf{h}\right) - f\left(\mathbf{x}\right) - \left\langle \nabla f\left(\mathbf{x}\right), \mathbf{h} \right\rangle \right\rvert &\leq \sum_{k=1}^n \left\lvert \frac{\partial f}{\partial x_k}\left(\mathbf{q}_k\right) - \frac{\partial f}{\partial x_k}\left(\mathbf{x}\right) \right\rvert \left\lvert h_k \right\rvert \\
  &\leq \left\lVert \mathbf{h} \right\rVert \sum_{k=1}^n \left\lvert \frac{\partial f}{\partial x_k}\left(\mathbf{q}_k\right) - \frac{\partial f}{\partial x_k}\left(\mathbf{x}\right) \right\rvert.
\end{aligned}
$$ {numbered=false}

  当 $\mathbf{h} \to \mathbf{0}$ 时，由各偏导数在 $\mathbf{x}$ 处的连续性知上式右侧求和因子趋于 $0$，从而余项为 $o\left(\left\lVert \mathbf{h} \right\rVert\right)$，证得 $f$ 在 $\mathbf{x}$ 处可微。
:::

::: remark
@ref(thm-calc-c1-diff) 中的逆命题一般不成立：即使多元函数连续且所有偏导数存在，也未必可微（参见@ref(ex-calc-70)）。
:::

将柯西–施瓦茨不等式应用于@ref(eq-calc-dir-deriv)：$\left\lvert D_{\mathbf{u}} f \right\rvert = \left\lvert \left\langle \nabla f, \mathbf{u} \right\rangle \right\rvert \leq \left\lVert \nabla f \right\rVert\left\lVert \mathbf{u} \right\rVert = \left\lVert \nabla f \right\rVert$，立刻揭示出梯度的三条核心几何性质：当 $\nabla f\left(\mathbf{x}\right) \neq \mathbf{0}$ 时，单位方向 $\mathbf{u} = \nabla f / \left\lVert \nabla f \right\rVert$ 是函数局部增长最快的方向，最大方向导数恰好等于 $\left\lVert \nabla f \right\rVert$；且沿光滑等值曲线 $\mathbf{r}\left(t\right)$（满足 $f\left(\mathbf{r}\left(t\right)\right) = c$）求导得 $\left\langle \nabla f\left(\mathbf{r}\left(t\right)\right), \mathbf{r}'\left(t\right) \right\rangle = 0$，表明非零梯度处处正交于等值线或等值面（见@ref(fig-calc-grad-field)）。由此，对隐式曲面 $F\left(x, y, z\right) = 0$，当 $\nabla F \neq \mathbf{0}$ 时其单位法向量直接由

$$
\mathbf{n} = \frac{\nabla F}{\left\lVert \nabla F \right\rVert}
$$ {#eq-calc-implicit-normal}

给出，这同时也是有符号距离场（SDF）表面法线计算与切平面构造的核心原理。

![二元标量场的等值线与处处正交的梯度向量场 ∇ f](../assets/figures/calc_gradient_field.png) {#fig-calc-grad-field caption="二元标量场的等值线与处处正交的梯度向量场 ∇ f"}

### 雅可比矩阵、海森矩阵与多元链式法则

当考虑一般向量映射 $\mathbf{f} \colon U \subseteq \RR^n \to \RR^m$ 时，其弗雷歇导数 $D\mathbf{f}\left(\mathbf{x}\right)$ 在标准基下的矩阵表示即雅可比矩阵（Jacobian Matrix）：

$$
\mathbf{J}_{\mathbf{f}}\left(\mathbf{x}\right) =
  \begin{bmatrix}
    \frac{\partial f_1}{\partial x_1} & \cdots & \frac{\partial f_1}{\partial x_n} \\
    \vdots & \ddots & \vdots \\
    \frac{\partial f_m}{\partial x_1} & \cdots & \frac{\partial f_m}{\partial x_n}
  \end{bmatrix} \in \RR^{m \times n},
$$ {#eq-calc-jacobian}

它刻画了局部线性近似 $\mathbf{f}\left(\mathbf{x} + \Delta\mathbf{x}\right) \approx \mathbf{f}\left(\mathbf{x}\right) + \mathbf{J}_{\mathbf{f}}\left(\mathbf{x}\right)\Delta\mathbf{x}$。当 $m = n$ 时，方阵 $\mathbf{J}_{\mathbf{f}}$ 的行列式 $\det \mathbf{J}_{\mathbf{f}}$（常记作 $\frac{\partial\left(f_1, \dots, f_n\right)}{\partial\left(x_1, \dots, x_n\right)}$）刻画坐标变换造成的局部有向体积缩放比。

::: theorem {#thm-calc-multi-chain-rule title="多元链式法则（Multivariable Chain Rule）"}
设 $\mathbf{g} \colon U \subseteq \RR^n \to \RR^m$ 在 $\mathbf{x}$ 处可微，$\mathbf{f} \colon V \subseteq \RR^m \to \RR^k$ 在 $\mathbf{y} = \mathbf{g}\left(\mathbf{x}\right) \in V$ 处可微，则复合映射 $\mathbf{h} = \mathbf{f} \circ \mathbf{g}$ 在 $\mathbf{x}$ 处可微，且其雅可比矩阵等于矩阵乘积：

$$
\mathbf{J}_{\mathbf{h}}\left(\mathbf{x}\right) = \mathbf{J}_{\mathbf{f}}\left(\mathbf{g}\left(\mathbf{x}\right)\right) \mathbf{J}_{\mathbf{g}}\left(\mathbf{x}\right).
$$ {#eq-calc-multi-chain}
:::

特别地，若标量函数 $z = f\left(x_1, \dots, x_n\right)$ 的各变量均为单参数 $t$ 的可导函数，则@ref(eq-calc-multi-chain)退化为全导数公式 $\displaystyle \frac{\mathrm{d} z}{\mathrm{d} t} = \sum_{i=1}^n \frac{\partial f}{\partial x_i}\frac{\mathrm{d} x_i}{\mathrm{d} t}$。在更深的分析层面，雅可比矩阵的可逆性支配着非线性方程的局部可解性：反函数定理断言，若 $C^1$ 映射 $\mathbf{f} \colon U \subseteq \RR^n \to \RR^n$ 在 $\mathbf{a}$ 处满足 $\det \mathbf{J}_{\mathbf{f}}\left(\mathbf{a}\right) \neq 0$，则 $\mathbf{f}$ 在 $\mathbf{a}$ 的某邻域内存在 $C^1$ 逆映射，且 $\mathbf{J}_{\mathbf{f}^{-1}}\left(\mathbf{f}\left(\mathbf{a}\right)\right) = \mathbf{J}_{\mathbf{f}}\left(\mathbf{a}\right)^{-1}$；由此可进一步推出隐函数定理，它在约束优化（@ref(thm-calc-lagrange)）与微分流形理论中居于核心地位[@rudin-pma]。

为了刻画标量函数 $f \colon U \subseteq \RR^n \to \RR$ 的二阶弯曲结构，定义其海森矩阵（Hessian Matrix）为梯度向量的雅可比矩阵 $\mathbf{H}_f = \mathbf{J}_{\nabla f}$：

$$
\mathbf{H}_f\left(\mathbf{x}\right) =
  \begin{bmatrix}
    \frac{\partial^{2} f}{\partial x_1^{2}} & \cdots & \dfrac{\partial^2 f}{\partial x_1 \partial x_n} \\[6pt]
    \vdots & \ddots & \vdots \\[6pt]
    \dfrac{\partial^2 f}{\partial x_n \partial x_1} & \cdots & \frac{\partial^{2} f}{\partial x_n^{2}}
  \end{bmatrix} \in \RR^{n \times n}.
$$ {#eq-calc-hessian}

各阶微商对象的映射维度与输出类型对照见@ref(tab-calc-grad-jac-hess)。

::: table {#tab-calc-grad-jac-hess caption="导数、梯度、雅可比矩阵与海森矩阵的维度与阶数对照"}
| **微分对象** | **映射类型** | **输出形式** | **阶数** |
| --- | --- | --- | --- |
| 一元导数 $f'\left(x\right)$ | $\RR \to \RR$ | 标量 | 一阶 |
| 偏导数 $\partial_i f\left(\mathbf{x}\right)$ | $\RR^n \to \RR$ | 标量 | 一阶 |
| 梯度 $\nabla f\left(\mathbf{x}\right)$ | $\RR^n \to \RR$ | $n \times 1$ 列向量 | 一阶 |
| 雅可比矩阵 $\mathbf{J}_{\mathbf{f}}\left(\mathbf{x}\right)$ | $\RR^n \to \RR^m$ | $m \times n$ 矩阵（$\mathbf{J}_f = \left(\nabla f\right)^{\mathsf{T}}$） | 一阶 |
| 海森矩阵 $\mathbf{H}_f\left(\mathbf{x}\right)$ | $\RR^n \to \RR$ | $n \times n$ 矩阵（$\mathbf{H}_f = \mathbf{J}_{\nabla f}$） | 二阶 |
:::

当 $f \in C^2\left(U\right)$ 时，由克莱罗–施瓦茨@ref(thm-calc-schwarz) 知 $\mathbf{H}_f\left(\mathbf{x}\right)$ 必为实对称矩阵。结合 @ref(math-algebra::part-la, text="《代数学》线性代数") 的实谱定理（@ref(math-algebra::thm-la-spectral)），$\mathbf{H}_f\left(\mathbf{x}\right)$ 可正交对角化且特征值全为实数，从而结合多元二阶泰勒展开（@ref(thm-calc-taylor-multi)）立得驻点 $\nabla f\left(\mathbf{x}^*\right) = \mathbf{0}$ 处的二阶极值判别法：

- 若 $\mathbf{H}_f\left(\mathbf{x}^*\right)$ 正定（全部特征值严格大于零），则 $\mathbf{x}^*$ 为严格局部极小值点；
- 若 $\mathbf{H}_f\left(\mathbf{x}^*\right)$ 负定（全部特征值严格小于零），则 $\mathbf{x}^*$ 为严格局部极大值点；
- 若 $\mathbf{H}_f\left(\mathbf{x}^*\right)$ 不定（同时具有正特征值与负特征值），则 $\mathbf{x}^*$ 为鞍点（Saddle Point）；
- 若 $\mathbf{H}_f\left(\mathbf{x}^*\right)$ 半正定或半负定且含零特征值，则二阶信息不足，需考察更高阶项或直接局部检验。

## 多元积分学 {#sec-calc-intn}

### 多重积分与富比尼定理

一元黎曼积分自然推广至高维有界区域 $D \subseteq \RR^n$：将区域剖分为微小体元 $\Delta V_k$ 并在其内采样求黎曼和极限，即定义二重积分 $\displaystyle \iint_D f\left(x, y\right)\dif A$、三重积分 $\displaystyle \iiint_\Omega f\left(x, y, z\right)\dif V$ 与一般 $n$ 重积分 $\displaystyle \int_D f\left(\mathbf{x}\right)\dif\mathbf{x}$。它们分别描述曲面下方体积、三维介质总质量或高维联合概率密度累积。

实际计算多重积分的核心工具是将高维积分化归为逐次一元积分，即累次积分（Iterated Integral）。

::: theorem {#thm-calc-fubini title="富比尼定理（Fubini's Theorem）"}
设 $f\left(x, y\right)$ 在矩形 $R = \left[a, b\right] \times \left[c, d\right]$ 上连续（更一般地，在勒贝格积分框架下绝对可积 $\displaystyle \iint_R \left\lvert f \right\rvert\dif A < \infty$），则二重积分等于任意次序的累次积分：

$$
\begin{aligned}
\iint_R f\left(x, y\right)\dif A &= \int_a^b \left(\int_c^d f\left(x, y\right)\dif y\right)\dif x \\
  &= \int_c^d \left(\int_a^b f\left(x, y\right)\dif x\right)\dif y.
\end{aligned}
$$ {#eq-calc-fubini}

  对于 $x$-型简单区域 $D = \left\{\left(x, y\right) \mid a \leq x \leq b,\, g_1\left(x\right) \leq y \leq g_2\left(x\right)\right\}$，相应有 $\displaystyle \iint_D f\left(x, y\right)\dif A = \int_a^b \left[\int_{g_1\left(x\right)}^{g_2\left(x\right)} f\left(x, y\right)\dif y\right]\dif x$。
:::

在测度论框架下，若被积函数非负可测，托内利定理（Tonelli's Theorem）保证无须事先检验积分有限性即可安全交换积分次序（允许取值为 $+\infty$）。

### 多元积分换元定理与高斯积分

当积分区域或被积函数具有旋转或球对称性时，选择合适的曲线坐标系能极大简化计算。设 $\Phi \colon \Omega^* \to \Omega$ 为 $C^1$ 微分同胚（除零测度边界外双射且 $\det \mathbf{J}_\Phi \neq 0$），则多重积分换元公式给出

$$
\int_\Omega f\left(\mathbf{x}\right)\dif\mathbf{x} = \int_{\Omega^*} f\left(\Phi\left(\mathbf{u}\right)\right)\left\lvert \det \mathbf{J}_\Phi\left(\mathbf{u}\right) \right\rvert\dif\mathbf{u}.
$$ {#eq-calc-change-var}

几何上，绝对值因子 $\left\lvert \det \mathbf{J}_\Phi\left(\mathbf{u}\right) \right\rvert$ 正是微小坐标长方体经局部线性映射 $\mathbf{J}_\Phi$ 变换后的体积伸缩倍率。常见坐标系的雅可比因子汇总于@ref(tab-calc-coord-jacobians)。

::: table {#tab-calc-coord-jacobians caption="常用坐标系变换及其雅可比行列式与体积微元"}
| **坐标系** | **坐标变换公式** | **$\left\lvert \det \mathbf{J}_\Phi \right\rvert$** | **积分微元** |
| --- | --- | --- | --- |
| 笛卡尔坐标 | $\left(x, y, z\right)$ | $1$ | $\mathrm{d}x\dif y\dif z$ |
| 平面极坐标 | $x = r\cos\theta,\; y = r\sin\theta$ | $r$ | $r\dif r\dif\theta$ |
| 柱坐标 | $x = r\cos\theta,\; y = r\sin\theta,\; z = z$ | $r$ | $r\dif r\dif\theta\dif z$ |
| 球坐标 | $x = r\sin\theta\cos\phi,\; y = r\sin\theta\sin\phi,\; z = r\cos\theta$ | $r^2\sin\theta$ | $r^2\sin\theta\dif r\dif\theta\dif\phi$ |
:::

::: remark
此处球坐标采用物理学与分析学惯例：$\theta \in \left[0, \pi\right]$ 为与正 $z$ 轴的夹角（极角），$\phi \in \left[0, 2\pi\right)$ 为 $xy$ 平面投影的方位角。
:::

下面展示富比尼定理与极坐标换元联手求解概率论中最著名反常积分的经典论证。

::: proposition {#prop-calc-gaussian-int title="高斯积分（Gaussian Integral）"}
全实轴上的高斯反常积分具有闭式精确值：

$$
\int_{-\infty}^{+\infty} \mathrm{e}^{-x^2}\dif x = \sqrt{\pi}.
$$ {#eq-calc-gaussian-int}
:::

::: proof
令 $\displaystyle I = \int_{-\infty}^{+\infty} \mathrm{e}^{-x^2}\dif x$。当 $\left\lvert x \right\rvert \geq 1$ 时 $\mathrm{e}^{-x^2} \leq \mathrm{e}^{-\left\lvert x \right\rvert}$，故该反常积分收敛且 $I > 0$。对任意半径 $R > 0$，记正方形 $S_R = \left[-R, R\right]^2$ 与圆盘 $D_R = \left\{\left(x, y\right) \mid x^2 + y^2 \leq R^2\right\}$，显然满足包含关系 $D_R \subseteq S_R \subseteq D_{\sqrt{2}R}$。因被积函数 $\mathrm{e}^{-\left(x^2 + y^2\right)} > 0$，由单调性及极坐标换元（@ref(tab-calc-coord-jacobians)）得

$$
\begin{aligned}
\iint_{D_R} \mathrm{e}^{-\left(x^2 + y^2\right)}\dif A &= \int_0^{2\pi}\!\!\int_0^R \mathrm{e}^{-r^2} r\dif r\dif\theta \\
  &= \pi\left(1 - \mathrm{e}^{-R^2}\right).
\end{aligned}
$$ {numbered=false}

  与此同时，在正方形上按富比尼@ref(thm-calc-fubini) 分离变量得 $\displaystyle \iint_{S_R} \mathrm{e}^{-\left(x^2 + y^2\right)}\dif A = \left(\int_{-R}^R \mathrm{e}^{-x^2}\dif x\right)^2$。于是

$$
\pi\left(1 - \mathrm{e}^{-R^2}\right) \leq \left(\int_{-R}^R \mathrm{e}^{-x^2}\dif x\right)^2 \leq \pi\left(1 - \mathrm{e}^{-2R^2}\right).
$$ {numbered=false}

  令 $R \to +\infty$，由夹逼定理得 $I^2 = \pi$，结合 $I > 0$ 即证 $I = \sqrt{\pi}$。该结果直接决定了 @ref(math-probability::part-prob, text="《概率论》") 中正态分布概率密度的归一化常数 $1 / \sqrt{2\pi\sigma^2}$。
:::

### 含参变量积分与莱布尼茨积分法则

在物理建模、概率特征函数推导与参数优化中，常需对积分限和被积函数均依赖外部参数 $t$ 的积分求导。

::: theorem {#thm-calc-leibniz-rule title="莱布尼茨积分法则（Leibniz Integral Rule）"}
设函数 $f\left(x, t\right)$ 及偏导数 $\frac{\partial f}{\partial t}\left(x, t\right)$ 在包含区域 $\left\{\left(x, t\right) \mid t \in \left[t_1, t_2\right],\, x \in \left[a\left(t\right), b\left(t\right)\right]\right\}$ 的开集上连续，且积分限 $a\left(t\right), b\left(t\right)$ 在 $\left[t_1, t_2\right]$ 上连续可导，则含参积分 $\displaystyle F\left(t\right) = \int_{a\left(t\right)}^{b\left(t\right)} f\left(x, t\right)\dif x$ 可导，且

$$
\frac{\mathrm{d} }{\mathrm{d} t}\int_{a\left(t\right)}^{b\left(t\right)} f\left(x, t\right)\dif x = f\left(b\left(t\right), t\right) b'\left(t\right) - f\left(a\left(t\right), t\right) a'\left(t\right) + \int_{a\left(t\right)}^{b\left(t\right)} \frac{\partial f}{\partial t}\left(x, t\right)\dif x.
$$ {#eq-calc-leibniz-rule}

  特别地，当积分限 $a, b$ 为常数时，直接允许在积分号下对参数求导：$\displaystyle F'\left(t\right) = \int_a^b \frac{\partial f}{\partial t}\left(x, t\right)\dif x$。
:::

::: proof
引入三元辅助函数 $\displaystyle G\left(u, v, w\right) = \int_u^v f\left(x, w\right)\dif x$，则 $F\left(t\right) = G\left(a\left(t\right), b\left(t\right), t\right)$。由 @ref(thm-calc-ftc, text="微积分基本定理") 立得 $\frac{\partial G}{\partial u} = -f\left(u, w\right)$ 且 $\frac{\partial G}{\partial v} = f\left(v, w\right)$。对第三个变量 $w$，利用拉格朗日中值定理与偏导数 $\frac{\partial f}{\partial t}$ 在紧矩形上的一致连续性（@ref(thm-calc-heine-cantor)），得

$$
\begin{aligned}
\frac{G\left(u, v, w + h\right) - G\left(u, v, w\right)}{h} - \int_u^v \frac{\partial f}{\partial t}\left(x, w\right)\dif x &= \int_u^v \left(\frac{\partial f}{\partial t}\left(x, w + \theta_x h\right) - \frac{\partial f}{\partial t}\left(x, w\right)\right)\dif x \\
  &\xrightarrow{h \to 0} 0,
\end{aligned}
$$ {numbered=false}

  故 $\displaystyle \frac{\partial G}{\partial w} = \int_u^v \frac{\partial f}{\partial t}\left(x, w\right)\dif x$ 且各偏导连续。最后对 $G\left(a\left(t\right), b\left(t\right), t\right)$ 应用多元链式法则 @ref(thm-calc-multi-chain-rule) 即证@ref(eq-calc-leibniz-rule)。
:::
