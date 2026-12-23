---
id: ch-opt-convex
title: "凸分析与凸优化理论"
---

# 凸分析与凸优化理论

凸优化（Convex Optimization）是现代优化理论最坚实的理论基石[@boyd-vandenberghe-convex]。在一般非凸优化中，局部极小点与全局极小点之间横亘着难以逾越的鸿沟；而在凸优化的框架下，不仅局部最优必然等价于全局最优，而且在温和的正则性条件下可以通过对偶理论与 KKT 条件对最优解进行完备刻画，并设计出具有严格多项式复杂度或线性收敛保证的高效算法。本章系统阐述凸集、凸函数、次微分、梯度光滑性、近端算子以及标准凸优化问题的核心性质。

## 凸集、凸包与凸函数 {#sec-opt-convex-sets-funcs}

### 凸集与凸包

::: definition {#def-opt-convex-set title="凸集"}
设集合 $C \subseteq \RR^n$。若对任意两点 $\mathbf{x}, \mathbf{y} \in C$ 与任意标量 $\theta \in \left[0, 1\right]$，连接二者的闭线段均完全包含于 $C$ 中，即
  

$$
\theta \mathbf{x} + \left(1 - \theta\right)\mathbf{y} \in C,
$$ {#eq-opt-convex-set}

  则称 $C$ 为凸集（Convex Set）。
:::

欧氏空间中最常见的凸集包括超平面 $\left\{\mathbf{x} \mid \mathbf{a}^{\mathsf{T}}\mathbf{x} = b\right\}$、闭半空间 $\left\{\mathbf{x} \mid \mathbf{a}^{\mathsf{T}}\mathbf{x} \leq b\right\}$、欧氏球与椭球、多面体 $\left\{\mathbf{x} \mid \mathbf{A}\mathbf{x} \leq \mathbf{b}\right\}$、二阶锥以及对称半正定矩阵锥 $\mathbb{S}_+^n = \left\{\mathbf{X} \in \RR^{n \times n} \mid \mathbf{X} = \mathbf{X}^{\mathsf{T}},\; \mathbf{X} \succeq \mathbf{0}\right\}$。此外，凸性在若干基本集合运算下保持封闭：任意族凸集的交集仍为凸集（但两个凸集的并集一般不再是凸集）；凸集在仿射变换 $\mathbf{x} \mapsto \mathbf{A}\mathbf{x} + \mathbf{b}$ 下的像与原像均为凸集；两个凸集的闵可夫斯基和 $C_1 + C_2 = \left\{\mathbf{x}_1 + \mathbf{x}_2 \mid \mathbf{x}_1 \in C_1,\; \mathbf{x}_2 \in C_2\right\}$ 仍为凸集。

::: definition {#def-opt-convex-hull title="凸包"}
给定集合 $S \subseteq \RR^n$，包含 $S$ 的最小凸集（即所有包含 $S$ 的凸集之交）称为 $S$ 的凸包（Convex Hull），等价地可表示为 $S$ 中有限个点的全部凸组合所构成的集合：
  

$$
\conv\left(S\right) = \left\{\sum_{i=1}^k \theta_i \mathbf{x}_i \mid k \in \NN_+,\; \mathbf{x}_i \in S,\; \theta_i \geq 0,\; \sum_{i=1}^k \theta_i = 1\right\}.
$$ {#eq-opt-convex-hull}
:::

几何上，二维平面中有限点集的凸包恰如用一根拉紧的橡皮筋套住所有点后所围成的最小凸多边形。凸包概念在计算几何、碰撞检测、点云处理以及组合优化的凸松弛理论中均扮演着核心角色。

### 凸函数、严格凸与强凸

::: definition {#def-opt-convex-func title="凸函数与凹函数"}
设函数 $f \colon \dom\left(f\right) \to \RR$ 的定义域 $\dom\left(f\right) \subseteq \RR^n$ 为凸集。若对任意 $\mathbf{x}, \mathbf{y} \in \dom\left(f\right)$ 与任意 $\theta \in \left[0, 1\right]$ 均有
  

$$
f\left(\theta \mathbf{x} + \left(1 - \theta\right)\mathbf{y}\right) \leq \theta f\left(\mathbf{x}\right) + \left(1 - \theta\right)f\left(\mathbf{y}\right),
$$ {#eq-opt-convex-func}

  则称 $f$ 为凸函数（Convex Function）。若 $-f$ 为凸函数，则称 $f$ 为凹函数（Concave Function）。
:::

@ref(eq-opt-convex-func)的几何意义非常直观：凸函数图像上任意两点之间的割线段始终位于函数图像的上方或与之重合；等价地，凸函数的上方图（Epigraph）$\operatorname{epi}\left(f\right) = \left\{\left(\mathbf{x}, t\right) \in \dom\left(f\right) \times \RR \mid f\left(\mathbf{x}\right) \leq t\right\}$ 是 $\RR^{n+1}$ 中的凸集。通过数学归纳法可将@ref(eq-opt-convex-func)推广为詹森不等式（Jensen's Inequality）：对任意非负权重 $\theta_i \geq 0$（$\sum_{i=1}^k \theta_i = 1$），恒有 $f\bigl(\sum_{i=1}^k \theta_i \mathbf{x}_i\bigr) \leq \sum_{i=1}^k \theta_i f\left(\mathbf{x}_i\right)$；在概率论中其期望形式写为 $f\left(\mathbb{E}\left[\mathbf{X}\right]\right) \leq \mathbb{E}\left[f\left(\mathbf{X}\right)\right]$。@ref(fig-opt-convex-vs-nonconvex) 直观对比了凸集与非凸集以及凸函数与非凸函数的几何形态。

![凸集与非凸集的线段判别，以及凸函数与非凸函数极值结构的几何对比](../assets/figures/fig-opt-convex-vs-nonconvex.svg) {#fig-opt-convex-vs-nonconvex caption="凸集与非凸集的线段判别，以及凸函数与非凸函数极值结构的几何对比"}

当函数具有可微性时，凸性可通过一阶切平面下界与二阶海森矩阵半正定性加以等价判定。

::: proposition {#prop-opt-convex-1st-2nd title="凸函数的一阶与二阶刻画"}
设 $\dom\left(f\right) \subseteq \RR^n$ 为非空开凸集。
  

**(1)** （一阶条件）若 $f$ 在 $\dom\left(f\right)$ 上可微，则 $f$ 是凸函数当且仅当对任意 $\mathbf{x}, \mathbf{y} \in \dom\left(f\right)$ 满足
    

$$
f\left(\mathbf{y}\right) \geq f\left(\mathbf{x}\right) + \nabla f\left(\mathbf{x}\right)^{\mathsf{T}} \left(\mathbf{y} - \mathbf{x}\right),
$$ {#eq-opt-convex-1st}

    即函数图像绝不低于任意一点处的一阶切超平面。

**(2)** （二阶条件）若 $f$ 在 $\dom\left(f\right)$ 上二阶连续可微，则 $f$ 是凸函数当且仅当对任意 $\mathbf{x} \in \dom\left(f\right)$ 满足
    

$$
\nabla^2 f\left(\mathbf{x}\right) \succeq \mathbf{0}.
$$ {#eq-opt-convex-2nd}

    对一元函数而言，@ref(eq-opt-convex-2nd)即退化为 $f''\left(x\right) \geq 0$。
:::

为了刻画最优解的唯一性与迭代算法的线性收敛速率，还需要进一步细化凸性的强弱层次。

::: definition {#def-opt-strict-strong-convex title="严格凸与强凸函数"}
设 $f \colon \dom\left(f\right) \to \RR$ 定义在凸集 $\dom\left(f\right)$ 上：
  

**(1)** 若对任意不同两点 $\mathbf{x} \neq \mathbf{y} \in \dom\left(f\right)$ 与任意 $\theta \in \left(0, 1\right)$ 均有严格不等式
    

$$
f\left(\theta \mathbf{x} + \left(1 - \theta\right)\mathbf{y}\right) < \theta f\left(\mathbf{x}\right) + \left(1 - \theta\right)f\left(\mathbf{y}\right),
$$ {numbered=false}

    则称 $f$ 为严格凸函数（Strictly Convex Function）。

**(2)** 若存在常数 $\mu > 0$，使得函数 $\mathbf{x} \mapsto f\left(\mathbf{x}\right) - \frac{\mu}{2}\left\lVert \mathbf{x} \right\rVert_2^2$ 为凸函数，则称 $f$ 为 $\mu$-强凸函数（$\mu$-Strongly Convex Function），常数 $\mu$ 称为强凸常数。当 $f$ 可微时，这等价于对任意 $\mathbf{x}, \mathbf{y} \in \dom\left(f\right)$ 满足二次下界条件：
    

$$
f\left(\mathbf{y}\right) \geq f\left(\mathbf{x}\right) + \nabla f\left(\mathbf{x}\right)^{\mathsf{T}} \left(\mathbf{y} - \mathbf{x}\right) + \frac{\mu}{2}\left\lVert \mathbf{y} - \mathbf{x} \right\rVert_2^2;
$$ {#eq-opt-strong-convex}

    当 $f$ 二阶连续可微时，等价于 $\nabla^2 f\left(\mathbf{x}\right) \succeq \mu \mathbf{I}$。
:::

强凸函数要求函数在所有方向上都具备不小于 $\mu$ 的最小正曲率。三类凸性之间存在严格的蕴含链：

$$
\text{强凸（Strongly Convex）} \implies \text{严格凸（Strictly Convex）} \implies \text{凸（Convex）},
$$ {numbered=false}

而反向蕴含一般不成立，典型代表函数对照见@ref(tab-opt-convex-hierarchy)。

::: table {#tab-opt-convex-hierarchy caption="一般凸、严格凸与强凸函数的典型代表比较"}
| **凸性层次** | **典型示例（定义域 $\RR$）** | **曲率与极值性质** |
| --- | --- | --- |
| 凸（Convex） | $f\left(x\right) = \left\lvert x \right\rvert$ | 非光滑，两侧线性段曲率为 $0$，不严格凸 |
| 严格凸（Strictly Convex） | $f\left(x\right) = x^4$ | 在原点处 $f''\left(0\right) = 0$，故不存在 $\mu > 0$ 使之强凸 |
| 强凸（Strongly Convex） | $f\left(x\right) = x^2$ | 曲率恒为 $f''\left(x\right) = 2 > 0$，属于 $2$-强凸函数 |
:::

## 次梯度、光滑性与近端算子 {#sec-opt-subgrad-smooth}

### 次梯度与次微分

在稀疏回归、支持向量机合页损失与多面体约束优化中，经常遇到不可微的凸函数（如 $f\left(\mathbf{x}\right) = \left\lVert \mathbf{x} \right\rVert_1$）。利用凸函数一阶切超平面下界 @ref(eq-opt-convex-1st)的几何思想，可以将梯度自然推广至非光滑情形。

::: definition {#def-opt-subgradient title="次梯度与次微分"}
设 $f \colon \RR^n \to \RR \cup \left\{+\infty\right\}$ 为凸函数，且 $\mathbf{x} \in \dom\left(f\right)$。若向量 $\mathbf{g} \in \RR^n$ 满足对所有 $\mathbf{y} \in \RR^n$ 均有全局线性下界不等式
  

$$
f\left(\mathbf{y}\right) \geq f\left(\mathbf{x}\right) + \mathbf{g}^{\mathsf{T}} \left(\mathbf{y} - \mathbf{x}\right),
$$ {#eq-opt-subgradient}

  则称 $\mathbf{g}$ 为 $f$ 在点 $\mathbf{x}$ 处的一个次梯度（Subgradient）。$f$ 在 $\mathbf{x}$ 处全部次梯度组成的集合称为次微分（Subdifferential），记作 $\partial f\left(\mathbf{x}\right)$。
:::

当凸函数 $f$ 在 $\mathbf{x}$ 处可微时，次微分退化为单元素集合 $\partial f\left(\mathbf{x}\right) = \left\{\nabla f\left(\mathbf{x}\right)\right\}$；而在不可微的尖点处，次微分构成一个非空紧凸集。例如，绝对值函数 $f\left(x\right) = \left\lvert x \right\rvert$ 在 $x = 0$ 处不可微，任意斜率 $g \in \left[-1, 1\right]$ 的过原点直线均位于 $\left\lvert x \right\rvert$ 下方，故其凸次微分为 $\partial f\left(0\right) = \left[-1, 1\right]$。直接由@ref(eq-opt-subgradient)立即可得非光滑凸优化的一阶全局最优性充要条件：

$$
\mathbf{x}^* \in \argmin_{\mathbf{x} \in \RR^n} f\left(\mathbf{x}\right)
  \quad\Longleftrightarrow\quad
  \mathbf{0} \in \partial f\left(\mathbf{x}^*\right).
$$ {#eq-opt-subgrad-opt}

次微分理论构成了次梯度法、近端梯度法与一般非光滑优化的理论基础。

### 利普希茨连续性、梯度光滑性与下降引理

分析梯度类迭代算法的步长选取与收敛速度，离不开对函数或梯度变化速率的定量控制。

::: definition {#def-opt-lipschitz-smooth title="利普希茨连续与 $L$-光滑性"}
设常数 $L > 0$。
  

**(1)** 若对定义域内任意 $\mathbf{x}, \mathbf{y}$ 均有 $\left\lvert f\left(\mathbf{x}\right) - f\left(\mathbf{y}\right) \right\rvert \leq L\left\lVert \mathbf{x} - \mathbf{y} \right\rVert_2$，则称 $f$ 是 $L$-利普希茨连续（$L$-Lipschitz Continuous）的。

**(2)** 若可微函数 $f$ 的梯度满足利普希茨连续条件：
    

$$
\left\lVert \nabla f\left(\mathbf{x}\right) - \nabla f\left(\mathbf{y}\right) \right\rVert_2 \leq L\left\lVert \mathbf{x} - \mathbf{y} \right\rVert_2,
      \qquad \forall \mathbf{x}, \mathbf{y} \in \RR^n,
$$ {#eq-opt-l-smooth}

    则称 $f$ 是 $L$-光滑（$L$-Smooth）的，常数 $L$ 称为光滑常数（亦称梯度利普希茨常数）。
:::

需要注意，优化理论中的“光滑性（Smoothness）”专指梯度满足利普希茨连续条件 @ref(eq-opt-l-smooth)，而非数学分析中的无穷次可微 $C^\infty$。对二阶连续可微凸函数而言，$L$-光滑等价于海森矩阵的最大特征值一致有界，即 $\nabla^2 f\left(\mathbf{x}\right) \preceq L\mathbf{I}$。$L$-光滑性蕴含着优化收敛分析中最常用的二次上界定理——下降引理。

::: lemma {#lem-opt-descent title="下降引理（Descent Lemma）"}
若 $f \colon \RR^n \to \RR$ 为 $L$-光滑函数，则对任意 $\mathbf{x}, \mathbf{y} \in \RR^n$ 恒有
  

$$
f\left(\mathbf{y}\right) \leq f\left(\mathbf{x}\right) + \nabla f\left(\mathbf{x}\right)^{\mathsf{T}} \left(\mathbf{y} - \mathbf{x}\right) + \frac{L}{2}\left\lVert \mathbf{y} - \mathbf{x} \right\rVert_2^2.
$$ {#eq-opt-descent-lemma}
:::

::: proof
定义辅助函数 $\varphi\left(t\right) \coloneqq f\left(\mathbf{x} + t\left(\mathbf{y} - \mathbf{x}\right)\right)$（$t \in \left[0, 1\right]$）。由微积分基本定理与链式法则，
  

$$
\begin{aligned}
f\left(\mathbf{y}\right) - f\left(\mathbf{x}\right) - \nabla f\left(\mathbf{x}\right)^{\mathsf{T}} \left(\mathbf{y} - \mathbf{x}\right)
    &= \int_0^1 \left[\nabla f\left(\mathbf{x} + t\left(\mathbf{y} - \mathbf{x}\right)\right) - \nabla f\left(\mathbf{x}\right)\right]^{\mathsf{T}} \left(\mathbf{y} - \mathbf{x}\right) \dif t \\
    &\leq \int_0^1 \left\lVert \nabla f\left(\mathbf{x} + t\left(\mathbf{y} - \mathbf{x}\right)\right) - \nabla f\left(\mathbf{x}\right) \right\rVert_2 \left\lVert \mathbf{y} - \mathbf{x} \right\rVert_2 \dif t \\
    &\leq \int_0^1 L t \left\lVert \mathbf{y} - \mathbf{x} \right\rVert_2^2 \dif t
    = \frac{L}{2}\left\lVert \mathbf{y} - \mathbf{x} \right\rVert_2^2,
\end{aligned}
$$ {numbered=false}

  其中第一步不等号使用了柯西–施瓦茨不等式，第二步不等号使用了@ref(eq-opt-l-smooth)。移项即证@ref(eq-opt-descent-lemma)。
:::

对比@ref(eq-opt-strong-convex)与@ref(eq-opt-descent-lemma)可见，$\mu$-强凸给出了函数的全局二次下界，而 $L$-光滑给出了函数的全局二次上界。当函数同时具备 $\mu$-强凸性与 $L$-光滑性时，二者之比 $\kappa \coloneqq L / \mu \geq 1$ 称为问题的条件数（Condition Number），它直接刻画了目标函数等值面在各方向上的拉伸扁平程度，并主宰一阶算法的收敛速度。

### 近端算子

对于形如 $\min_{\mathbf{x}} f\left(\mathbf{x}\right) + g\left(\mathbf{x}\right)$ 的复合非光滑凸优化问题（其中 $f$ 光滑而 $g$ 闭凸但可能非光滑，如 $L_1$ 正则项或凸集指示函数），直接采用次梯度法收敛较慢，而借助近端算子则可保留与光滑梯度下降相当的收敛速率。

::: definition {#def-opt-prox title="近端算子（Proximal Operator）"}
设 $g \colon \RR^n \to \RR \cup \left\{+\infty\right\}$ 为正常闭凸函数，参数 $\lambda > 0$。定义 $g$ 的近端算子为
  

$$
\prox_{\lambda g}\left(\mathbf{v}\right) \coloneqq \argmin_{\mathbf{x} \in \RR^n} \left(g\left(\mathbf{x}\right) + \frac{1}{2\lambda}\left\lVert \mathbf{x} - \mathbf{v} \right\rVert_2^2\right).
$$ {#eq-opt-prox}
:::

由于@ref(eq-opt-prox)中的目标函数是 $\left(1/\lambda\right)$-强凸且强制的，其全局最小点存在且唯一，因此 $\prox_{\lambda g}\left(\mathbf{v}\right)$ 是良定义的单值映射，直观上表示在尽量降低 $g\left(\mathbf{x}\right)$ 与保持靠近参考点 $\mathbf{v}$ 之间寻求平衡。近端算子将诸多经典算子纳入统一框架：

**(1)** 当 $g\left(\mathbf{x}\right) = \left\lVert \mathbf{x} \right\rVert_1$ 时，由最优性条件 $\mathbf{0} \in \partial g\left(\mathbf{x}\right) + \frac{1}{\lambda}\left(\mathbf{x} - \mathbf{v}\right)$ 可解得逐分量软阈值算子（Soft Thresholding Operator）：
  

$$
\left(\prox_{\lambda\left\lVert \cdot \right\rVert_1}\left(\mathbf{v}\right)\right)_i = \mathcal{S}_\lambda\left(v_i\right) \coloneqq \sgn\left(v_i\right)\max\left(\left\lvert v_i \right\rvert - \lambda, 0\right);
$$ {#eq-opt-soft-thresh}

**(2)** 当 $g\left(\mathbf{x}\right) = \frac{1}{2}\left\lVert \mathbf{x} \right\rVert_2^2$ 时，直接求导得线性收缩算子 $\prox_{\lambda g}\left(\mathbf{v}\right) = \frac{1}{1 + \lambda}\mathbf{v}$；

**(3)** 当 $g\left(\mathbf{x}\right) = I_C\left(\mathbf{x}\right)$ 为非空闭凸集 $C$ 的指示函数（在 $C$ 内取 $0$、在 $C$ 外取 $+\infty$）时，近端算子退化为欧氏投影算子 $\prox_{\lambda I_C}\left(\mathbf{v}\right) = \Pi_C\left(\mathbf{v}\right) \coloneqq \argmin_{\mathbf{x} \in C} \left\lVert \mathbf{x} - \mathbf{v} \right\rVert_2^2$。

## 标准凸优化问题与全局最优性 {#sec-opt-convex-opt}

::: definition {#def-opt-convex-problem title="标准凸优化问题"}
称优化问题
  

$$
\begin{aligned}
      \min_{\mathbf{x} \in \RR^n} \quad & f\left(\mathbf{x}\right) \\
      \text{s.t.} \quad & g_i\left(\mathbf{x}\right) \leq 0, \qquad i = 1, \dots, m, \\
      & \mathbf{A}\mathbf{x} = \mathbf{b}
    \end{aligned}
$$ {#eq-opt-convex-problem}

  为标准凸优化问题（Convex Optimization Problem），若其满足三项条件：目标函数 $f$ 为凸函数；全部不等式约束函数 $g_1, \dots, g_m$ 均为凸函数；全部等式约束均为仿射函数（即形如 $\mathbf{A}\mathbf{x} = \mathbf{b}$）。
:::

由于凸函数的下水平集 $\left\{\mathbf{x} \mid g_i\left(\mathbf{x}\right) \leq 0\right\}$ 为凸集，仿射等式解集 $\left\{\mathbf{x} \mid \mathbf{A}\mathbf{x} = \mathbf{b}\right\}$ 亦为凸集，而任意多个凸集的交集仍为凸集，故标准凸优化问题的可行域 $\mathcal{F}$ 必然是凸集。由此可以立即建立凸优化最根本的结构定理。

::: theorem {#thm-opt-convex-global title="凸优化的全局最优性定理"}
设 $f$ 为凸函数，可行域 $\mathcal{F}$ 为非空凸集，考虑问题 $\min_{\mathbf{x} \in \mathcal{F}} f\left(\mathbf{x}\right)$。则：
  
1. 任意局部最优解 $\mathbf{x}^* \in \mathcal{F}$ 必然也是全局最优解；
2. 全部全局最优解构成的集合 $\mathcal{X}^* = \argmin_{\mathbf{x} \in \mathcal{F}} f\left(\mathbf{x}\right)$ 是凸集；
3. 若 $f$ 进一步为严格凸函数，则该问题至多存在一个全局最优解。
:::

::: proof
（1）用反证法。设 $\mathbf{x}^* \in \mathcal{F}$ 为局部极小点（在半径 $\delta > 0$ 的邻域内最优），若存在 $\mathbf{y} \in \mathcal{F}$ 使得 $f\left(\mathbf{y}\right) < f\left(\mathbf{x}^*\right)$，构造凸组合 $\mathbf{x}_\theta \coloneqq \left(1 - \theta\right)\mathbf{x}^* + \theta \mathbf{y}$（$\theta \in \left(0, 1\right)$）。因 $\mathcal{F}$ 为凸集，故 $\mathbf{x}_\theta \in \mathcal{F}$。选取足够小的 $\theta \in \left(0, 1\right)$ 使 $\left\lVert \mathbf{x}_\theta - \mathbf{x}^* \right\rVert_2 = \theta \left\lVert \mathbf{y} - \mathbf{x}^* \right\rVert_2 < \delta$，由 $f$ 的凸性可得
  

$$
f\left(\mathbf{x}_\theta\right) \leq \left(1 - \theta\right) f\left(\mathbf{x}^*\right) + \theta f\left(\mathbf{y}\right)
    < \left(1 - \theta\right) f\left(\mathbf{x}^*\right) + \theta f\left(\mathbf{x}^*\right) = f\left(\mathbf{x}^*\right),
$$ {numbered=false}

  这与 $\mathbf{x}^*$ 在 $\delta$-邻域内的局部最优性矛盾，故 $\mathbf{x}^*$ 必为全局最优解。

  （2）记最优值为 $f^*$。对任意 $\mathbf{x}_1, \mathbf{x}_2 \in \mathcal{X}^*$ 与 $\theta \in \left[0, 1\right]$，凸组合 $\mathbf{x}_\theta = \theta \mathbf{x}_1 + \left(1 - \theta\right)\mathbf{x}_2 \in \mathcal{F}$ 满足 $f^* \leq f\left(\mathbf{x}_\theta\right) \leq \theta f\left(\mathbf{x}_1\right) + \left(1 - \theta\right) f\left(\mathbf{x}_2\right) = f^*$，故 $\mathbf{x}_\theta \in \mathcal{X}^*$，即 $\mathcal{X}^*$ 为凸集。

  （3）若 $f$ 严格凸且存在两个不同全局最优解 $\mathbf{x}_1 \neq \mathbf{x}_2 \in \mathcal{X}^*$，则中点 $\bar{\mathbf{x}} = \frac{1}{2}\left(\mathbf{x}_1 + \mathbf{x}_2\right) \in \mathcal{F}$ 满足 $f\left(\bar{\mathbf{x}}\right) < \frac{1}{2} f\left(\mathbf{x}_1\right) + \frac{1}{2} f\left(\mathbf{x}_2\right) = f^*$，与 $f^*$ 为全局最小值矛盾，故最优解至多唯一。
:::

从包含关系上看，第一章介绍的多类主流数学规划模型均落在凸优化的统一谱系之中，构成逐级泛化的嵌套层级：

$$
\text{LP} \;\subset\; \text{凸 QP} \;\subset\; \text{凸 QCQP} \;\subset\; \text{SOCP} \;\subset\; \text{SDP} \;\subset\; \text{一般凸优化}.
$$ {numbered=false}

识别一个实际工程问题是否属于上述凸子类（或能否通过变量替换与松弛转化为凸问题），往往意味着能够直接调用成熟的内点法或算子分裂求解器获得具有全局最优性证明的可靠解[@boyd-vandenberghe-convex]。
