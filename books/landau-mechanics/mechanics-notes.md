---
id: ch-landau-mechanics-notes
title: "朗道力学第一卷核心笔记"
tags: ["分析力学", "朗道", "物理"]
---

# 朗道力学第一卷核心笔记

> 本笔记整理自朗道《理论物理学教程·第一卷：力学》（第 1–3 章）。相关变分法与微分方程基础可参阅 @ref(math-analysis::sec-calc-advanced, text="分析学：变分法与现代分析") 与 @ref(math-differential-equations::sec-de-first-order, text="微分方程：一阶常微分方程")；本书配套习题的符号计算工具见 @ref(sympy-intro::sec-texel-post, text="SymPy 的简单使用")。

## E-L 方程 {#sec-landau-el}

由最小作用量原理（哈密顿原理，变分推导见 @ref(math-analysis::sec-calc-advanced, text="变分法")）导出欧拉–拉格朗日（Euler–Lagrange）方程：

$$
\frac{\mathrm{d}}{\mathrm{d}t}\frac{\partial L}{\partial \dot{q}_i} - \frac{\partial L}{\partial q_i} = 0
$$ {#eq-landau-el}

## 能量 {#sec-landau-energy}

系统的广义能量定义为

$$
E = \sum_i \dot{q}_i \frac{\partial L}{\partial \dot{q}_i} - L
$$ {#eq-landau-energy}

如果 $L$ 中不显含 $t$，且动能只含有 $\dot{q}$ 的二次齐次项，则

$$
E = T + U
$$

如果 $L$ 中不显含 $t$，且动能含有 $\dot{q}$ 的零次齐次项 $T_0$、一次齐次项 $T_1$ 与二次齐次项 $T_2$（即 $T = T_2 + T_1 + T_0$），则由欧拉齐次函数定理可得

$$
E = T_2 - T_0 + U
$$

> [!NOTE]
>
> 如果拉格朗日函数 $L$ 不显式含有时间 $t$，则该系统的广义能量 $E$ 守恒；当约束不显含时间且势能仅依赖坐标时，即为机械能守恒。

## 动量 {#sec-landau-momentum}

$$
\boldsymbol{P} = \sum_a \frac{\partial L}{\partial \boldsymbol{v}_a}
$$

对于标准力学系统，总动量为

$$
\boldsymbol{P} = \sum_a m_a \boldsymbol{v}_a
$$

广义动量：

$$
p_i = \frac{\partial L}{\partial \dot{q}_i}
$$ {#eq-landau-gen-momentum}

> [!NOTE]
>
> 广义动量统一涵盖了通常的线动量和角动量。

广义力：

$$
F_i = \frac{\partial L}{\partial q_i}
$$

由 @ref(eq-landau-el) 显然有：

$$
\dot{p}_i = F_i
$$

## 质心 {#sec-landau-com}

质心参考系相对于惯性参考系的速度为

$$
\boldsymbol{V} = \frac{\boldsymbol{P}}{\sum_a m_a} = \frac{\sum_a m_a \boldsymbol{v}_a}{\sum_a m_a}
$$

$\boldsymbol{v}_a$ 为系统中各质点相对于同一惯性参考系的速度，$\boldsymbol{V}$ 是系统相对于这一惯性参考系整体运动的速度。定义质心位矢：

$$
\boldsymbol{R} = \frac{\sum_a m_a \boldsymbol{r}_a}{\sum_a m_a}
$$ {#eq-landau-com}

满足 $\boldsymbol{V} = \dot{\boldsymbol{R}}$，由 @ref(eq-landau-com) 确定的点即为系统的质心。

质点系在质心参考系中的能量称为内能 $E_{\mathrm{int}}$，它包括系统内质点的相对运动动能和相互作用势能。以速度 $\boldsymbol{V}$ 做整体运动的系统的总能量为

$$
E = \frac{1}{2}\mu V^2 + E_{\mathrm{int}}
$$

其中 $\mu = \sum_a m_a$ 为系统的总质量。

### 柯尼希定理 {#sec-landau-konig}

柯尼希（König）定理说明系统的动能等于质心的动能 $\frac{1}{2}\mu V^2$（系统整体运动的动能）与相对于质心运动的动能 $T' = \frac{1}{2}\sum_a m_a v_a^{\prime 2}$ 之和，即

$$
T = \frac{1}{2}\mu V^2 + \frac{1}{2}\sum_a m_a v_a^{\prime 2}
$$ {#eq-landau-konig}

其中 $\boldsymbol{V} = \dot{\boldsymbol{R}}$ 为系统质心的速度，$\boldsymbol{v}_a'$ 为系统中各质点相对于质心参考系的速度。

@ref(eq-landau-konig) 说明：柯尼希定理可以将系统整体运动的动能与其他相对运动的动能分离开来。对于角动量，同样可分解为整体移动的轨道角动量和相对于质心的内禀角动量（见 @ref(sec-landau-angmom)）。

将 $\frac{1}{2}\sum_a m_a v_a^{\prime 2}$ 与质点的相互作用势能 $U$ 相加就是内能，即

$$
E_{\mathrm{int}} = \frac{1}{2}\sum_a m_a v_a^{\prime 2} + U
$$

> [!NOTE]
>
> 这里假定系统的相互作用势能与参考系无关，也就是说一般它仅与质点之间的相对位置 $\boldsymbol{r}_a - \boldsymbol{r}_b$ 有关，也可能依赖于时间 $t$，即 $U = U\left(\boldsymbol{r}_a - \boldsymbol{r}_b, t\right)$。

如果系统是孤立的，则上面给出的能量公式就是该系统的总能量。

### 质心参考系 {#sec-landau-com-frame}

质心参考系定义为系统总动量为 $0$ 的参考系。

质心参考系有如下特点：

1. 描述系统力学的一些物理量（如角动量、动能等）均可分解为与质心有关的部分和相对于质心参考系的部分，即与质心有关的部分可以与其他部分完全分离。如此一来，质心参考系中，与系统整体运动情况有关的部分完全不出现，只有涉及相对运动的部分。通常与相对运动有关的性质称为内禀性质，如内禀角动量、内能等，这些都是与参考系无关的，是系统固有的。在热力学与统计物理中，主要关注这样的相对运动。
2. 质心相对于惯性参考系可以有加速度，质心参考系一般不是惯性参考系。但相对于质心参考系，角动量定理和功能原理等具有与惯性参考系中完全相同的形式，其中不出现与惯性力有关的部分。在质心参考系中，每个质点均受到惯性力 $-m_a \ddot{\boldsymbol{R}}$ 的作用，其对质心的总力矩为

$$
\sum_a \boldsymbol{r}_a' \times \left(-m_a \ddot{\boldsymbol{R}}\right) = -\left(\sum_a m_a \boldsymbol{r}_a'\right) \times \ddot{\boldsymbol{R}} = \boldsymbol{0}
$$

惯性力对系统所作总元功为

$$
\mathrm{d}W = \sum_a \left(-m_a \ddot{\boldsymbol{R}}\right) \cdot \mathrm{d}\boldsymbol{r}_a' = -\ddot{\boldsymbol{R}} \cdot \mathrm{d}\left(\sum_a m_a \boldsymbol{r}_a'\right) = 0
$$

3. 由于相对于质心参考系系统的总动量总等于 $0$，这对于在该参考系中处理碰撞、散射等问题将带来非常大的方便。

## 角动量 {#sec-landau-angmom}

对于封闭的力学系统，若它具有由空间各向同性带来的转动不变性，即系统的拉格朗日函数相对于转动变换是不变的，则系统的角动量守恒，即它是运动积分。

系统的角动量定义为（三维叉积性质见 @ref(math-analysis::sec-va-vector-algebra, text="矢量代数")）

$$
\boldsymbol{M} = \sum_a \boldsymbol{r}_a \times \boldsymbol{p}_a
$$ {#eq-landau-angmom}

角动量的值与坐标原点的选取有关（即与参考系的选取有关）。设 $\boldsymbol{a}$ 为原点 $O'$ 相对于原点 $O$ 的位矢，则相对于这两个原点的角动量之间有如下关系：

$$
\boldsymbol{M} = \boldsymbol{M}' + \boldsymbol{a} \times \boldsymbol{P}
$$

如果 $O'$ 位于系统的质心，则 $\boldsymbol{a} = \boldsymbol{R}$，有

$$
\boldsymbol{M} = \boldsymbol{M}' + \boldsymbol{R} \times \boldsymbol{P}
$$

> [!NOTE]
>
> $\boldsymbol{M}'$ 是系统相对于质心的角动量，称为「内禀角动量」；$\boldsymbol{R} \times \boldsymbol{P}$ 为将系统的总质量集中于质心并以系统整体速度 $\boldsymbol{V}$ 运动时相对于 $O$ 点的角动量，称为「轨道角动量」。

## 动量与角动量守恒律的统一处理 {#sec-landau-conservation}

考察 $L = L\left(q, \dot{q}, t\right)$，利用 @ref(eq-landau-el) 有

$$
\begin{aligned}
\delta L &= \sum_i \left(\frac{\partial L}{\partial q_i}\delta q_i + \frac{\partial L}{\partial \dot{q}_i}\delta \dot{q}_i\right) \\
&= \sum_i \left(\frac{\mathrm{d}}{\mathrm{d}t}\frac{\partial L}{\partial \dot{q}_i}\,\delta q_i + \frac{\partial L}{\partial \dot{q}_i}\delta \dot{q}_i\right) \\
&= \frac{\mathrm{d}}{\mathrm{d}t} \left(\sum_i \frac{\partial L}{\partial \dot{q}_i}\delta q_i\right)
\end{aligned}
$$

设坐标变换关系为

$$
\boldsymbol{r}_a = \boldsymbol{r}_a\left(q_1, q_2, \cdots, q_s, t\right)
$$

则在等时变分下有

$$
\delta \boldsymbol{r}_a = \sum_i \frac{\partial \boldsymbol{r}_a}{\partial q_i}\delta q_i, \qquad \frac{\partial \boldsymbol{r}_a}{\partial q_i} = \frac{\partial \dot{\boldsymbol{r}}_a}{\partial \dot{q}_i}
$$

如果系统的势能 $U$ 与广义速度无关，即 $U = U\left(q, t\right)$，而 $L = T - U$，则有

$$
\begin{aligned}
\frac{\partial L}{\partial \dot{q}_i} &= \frac{\partial T}{\partial \dot{q}_i} \\
&= \frac{\partial}{\partial \dot{q}_i}\left(\sum_a \frac{1}{2}m_a \dot{\boldsymbol{r}}_a \cdot \dot{\boldsymbol{r}}_a\right) \\
&= \sum_a m_a \frac{\partial \dot{\boldsymbol{r}}_a}{\partial \dot{q}_i} \cdot \dot{\boldsymbol{r}}_a \\
&= \sum_a m_a \frac{\partial \boldsymbol{r}_a}{\partial q_i} \cdot \dot{\boldsymbol{r}}_a
\end{aligned}
$$

于是

$$
\begin{aligned}
\delta L &= \frac{\mathrm{d}}{\mathrm{d}t}\left(\sum_i \frac{\partial L}{\partial \dot{q}_i}\delta q_i\right) \\
&= \frac{\mathrm{d}}{\mathrm{d}t}\left(\sum_i \sum_a m_a \frac{\partial \boldsymbol{r}_a}{\partial q_i} \cdot \dot{\boldsymbol{r}}_a\,\delta q_i\right) \\
&= \frac{\mathrm{d}}{\mathrm{d}t}\left(\sum_a m_a \dot{\boldsymbol{r}}_a \cdot \delta \boldsymbol{r}_a\right)
\end{aligned}
$$

当对称变换使得拉格朗日函数不变（$\delta L = 0$）时，即可由上式直接得到相应的运动积分（诺特定理的力学特例）：

1. 做平移变换时，有 $\delta \boldsymbol{r}_a = \boldsymbol{\varepsilon}$，其中 $\boldsymbol{\varepsilon}$ 为任意无穷小常矢量，则有

$$
\frac{\mathrm{d}}{\mathrm{d}t}\left(\sum_a m_a \dot{\boldsymbol{r}}_a \cdot \delta \boldsymbol{r}_a\right) = \frac{\mathrm{d}}{\mathrm{d}t}\left(\sum_a m_a \dot{\boldsymbol{r}}_a\right) \cdot \boldsymbol{\varepsilon} = 0
$$

由于 $\boldsymbol{\varepsilon}$ 任意，即

$$
\frac{\mathrm{d}}{\mathrm{d}t}\left(\sum_a m_a \dot{\boldsymbol{r}}_a\right) = \boldsymbol{0}
$$

故有

$$
\sum_a m_a \dot{\boldsymbol{r}}_a = \boldsymbol{P} = \mathrm{const}
$$

即此系统动量守恒。

2. 做转动变换时，有 $\delta \boldsymbol{r}_a = \delta \boldsymbol{\varphi} \times \boldsymbol{r}_a$，其中 $\delta \boldsymbol{\varphi}$ 为任意无穷小角位移矢量，则有

$$
\begin{aligned}
\frac{\mathrm{d}}{\mathrm{d}t}\left(\sum_a m_a \dot{\boldsymbol{r}}_a \cdot \delta \boldsymbol{r}_a\right) &= \frac{\mathrm{d}}{\mathrm{d}t}\left[\sum_a m_a \dot{\boldsymbol{r}}_a \cdot \left(\delta \boldsymbol{\varphi} \times \boldsymbol{r}_a\right)\right] \\
&= \frac{\mathrm{d}}{\mathrm{d}t}\left[\sum_a m_a \delta \boldsymbol{\varphi} \cdot \left(\boldsymbol{r}_a \times \dot{\boldsymbol{r}}_a\right)\right] \\
&= \delta \boldsymbol{\varphi} \cdot \frac{\mathrm{d}}{\mathrm{d}t}\left[\sum_a m_a \left(\boldsymbol{r}_a \times \dot{\boldsymbol{r}}_a\right)\right] \\
&= \delta \boldsymbol{\varphi} \cdot \frac{\mathrm{d}\boldsymbol{M}}{\mathrm{d}t} \\
&= 0
\end{aligned}
$$

由于 $\delta \boldsymbol{\varphi}$ 任意，即

$$
\frac{\mathrm{d}\boldsymbol{M}}{\mathrm{d}t} = \boldsymbol{0}
$$

故有

$$
\sum_a m_a \left(\boldsymbol{r}_a \times \dot{\boldsymbol{r}}_a\right) = \boldsymbol{M} = \mathrm{const}
$$

即此系统角动量守恒。

## 力学相似性 {#sec-landau-similarity}

如果势函数是坐标的 $k$ 次齐次函数，即对坐标做缩放变换 $\boldsymbol{r}_a \to \alpha \boldsymbol{r}_a$ 时，有

$$
U\left(\alpha \boldsymbol{r}_1, \alpha \boldsymbol{r}_2, \cdots, \alpha \boldsymbol{r}_n\right) = \alpha^k U\left(\boldsymbol{r}_1, \boldsymbol{r}_2, \cdots, \boldsymbol{r}_n\right)
$$

再对时间做缩放变换 $t \to \beta t$，则在满足条件 $\beta = \alpha^{1 - k/2}$ 时，变换后的拉格朗日函数 $L'$ 与原拉格朗日函数 $L$ 满足

$$
L' = \alpha^k L
$$

$L'$ 与 $L$ 仅差一个常数因子，因此具有相同的运动方程，变换前后的运动轨迹在几何上相似。

如果力学系统在有限空间区域中运动，且速度与坐标始终有界，则动能的时间平均值满足**位力定理（Virial Theorem）**：

$$
2 \overline{T} = \sum_a \overline{\boldsymbol{r}_a \cdot \frac{\partial U}{\partial \boldsymbol{r}_a}}
$$ {#eq-landau-virial}

::: callout {type="note"}
其中物理量 $f(t)$ 对时间的平均定义为

$$
\overline{f} = \lim_{\tau \to \infty} \frac{1}{\tau}\int_0^\tau f\left(t\right)\,\mathrm{d}t
$$
:::

特别地，如果势能是所有位矢 $\boldsymbol{r}_a$ 的 $k$ 次齐次函数，由欧拉齐次函数定理代入 @ref(eq-landau-virial) 即得

$$
2 \overline{T} = k \overline{U}
$$

对于力学相似性，设 $t' = \beta t$、$l' = \alpha l$，有如下标度结论：

$$
\begin{aligned}
\frac{t'}{t} &= \left(\frac{l'}{l}\right)^{1 - k/2} \\
\frac{v'}{v} &= \left(\frac{l'}{l}\right)^{k/2} \\
\frac{E'}{E} &= \left(\frac{l'}{l}\right)^{k} \\
\frac{M'}{M} &= \left(\frac{l'}{l}\right)^{1 + k/2}
\end{aligned}
$$

## 运动方程的积分 {#sec-landau-integration}

### 一维运动 {#sec-landau-1d}

一维运动指的是自由度为 $1$ 的系统的运动。由能量守恒（@ref(eq-landau-energy)）有

$$
\frac{1}{2}m \dot{x}^2 + U\left(x\right) = E
$$

分离变量积分（参见 @ref(math-differential-equations::sec-de-first-order, text="一阶常微分方程分离变量法")）可得

$$
t = \sqrt{\frac{m}{2}}\int \frac{\mathrm{d}x}{\sqrt{E - U\left(x\right)}} + \mathrm{const}
$$

运动的转折点满足条件

$$
E = U\left(x\right)
$$

转折点处能量全部为势能，即速度为 $0$。

如果运动限制在两个转折点之间，运动是有界的；否则是无界的。

有界的一维运动总是周期运动，其周期为

$$
T\left(E\right) = \sqrt{2m}\int_{x_1\left(E\right)}^{x_2\left(E\right)}\frac{\mathrm{d}x}{\sqrt{E - U\left(x\right)}}
$$

其中 $x_1\left(E\right)$ 和 $x_2\left(E\right)$ 为给定能量 $E$ 对应的两个转折点。

### 根据振动确定势能 {#sec-landau-inverse-potential}

对于做有界运动的质点，设 $x_1, x_2$ 是运动的转折点，且在所考虑的区域中势函数 $U$ 仅有一个极小值点（不妨设位于 $x = 0$ 且 $U(0) = 0$），则由质点的运动周期函数 $T(E)$ 可经阿贝尔积分变换确定势能 $U(x)$，它满足

$$
x_2\left(U\right) - x_1\left(U\right) = \frac{1}{\pi \sqrt{2m}}\int_0^U \frac{T\left(E\right)\,\mathrm{d}E}{\sqrt{U - E}}
$$

::: callout {type="note"}
上述方程不能唯一地确定一般势能。若假定 $U$ 关于原点对称，即 $x_2\left(U\right) = -x_1\left(U\right) = x\left(U\right)$，则势能唯一确定：

$$
x\left(U\right) = \frac{1}{2}\left[x_2\left(U\right) - x_1\left(U\right)\right] = \frac{1}{2\pi\sqrt{2m}}\int_0^U \frac{T\left(E\right)\,\mathrm{d}E}{\sqrt{U - E}}
$$
:::

### 约化质量 {#sec-landau-reduced-mass}

考察相互作用的两个质点组成的孤立系统的运动问题，称为二体问题。

将二体问题分解为系统的质心运动和两质点相对运动两个部分。相对运动部分等价于质量为 $m = \frac{m_1 m_2}{m_1 + m_2}$ 的单个质点在固定有心势场 $U\left(\boldsymbol{r}\right)$ 中的单体问题，相应的拉格朗日函数为

$$
L = \frac{1}{2}m \dot{\boldsymbol{r}}^2 - U\left(\boldsymbol{r}\right)
$$

这里的 $m$ 称为约化质量，$\boldsymbol{r} = \boldsymbol{r}_1 - \boldsymbol{r}_2$ 是两质点的相对位矢。

### 有心力场内的运动 {#sec-landau-central}

有心力指的是作用在质点上的力的方向总是沿着质点到固定力心的矢径。

如果有心力的大小仅与质点到力心的距离 $r$ 有关，则该场为保守力场（参见 @ref(math-analysis::sec-va-conservative-topology, text="保守场与势函数")），有

$$
\boldsymbol{F} = -\frac{\partial U\left(r\right)}{\partial \boldsymbol{r}} = -\frac{\mathrm{d}U}{\mathrm{d}r} \cdot \frac{\boldsymbol{r}}{r}
$$

在有心力场中，质点的运动位于一个固定平面内，该平面垂直于守恒的角动量矢量 $\boldsymbol{M}$。采用平面极坐标 $\left(r, \varphi\right)$，拉格朗日函数为

$$
L = \frac{m}{2}\left(\dot{r}^2 + r^2 \dot{\varphi}^2\right) - U\left(r\right)
$$

$\varphi$ 是循环坐标且 $L$ 不显含时间，因此有两个运动积分——角动量守恒和机械能守恒：

$$
\begin{aligned}
p_{\varphi} &= M = m r^2 \dot{\varphi} = \mathrm{const} \\
E &= \frac{1}{2}m\left(\dot{r}^2 + r^2 \dot{\varphi}^2\right) + U\left(r\right) = \frac{1}{2}m \dot{r}^2 + \frac{M^2}{2m r^2} + U\left(r\right)
\end{aligned}
$$

由此可积分得到径向坐标与时间的关系以及轨道方程：

$$
\begin{aligned}
t &= \int \frac{\mathrm{d}r}{\sqrt{\frac{2}{m}\left[E - U\left(r\right)\right] - \frac{M^2}{m^2 r^2}}} + \mathrm{const} \\
\varphi &= \int \frac{\left(M / r^2\right)\,\mathrm{d}r}{\sqrt{2m\left[E - U\left(r\right)\right] - M^2 / r^2}} + \mathrm{const} \\
&= \int \frac{\left(M / r^2\right)\,\mathrm{d}r}{\sqrt{2m\left[E - U_{\mathrm{eff}}\left(r\right)\right]}} + \mathrm{const}
\end{aligned}
$$ {#eq-landau-central-orbit}

其中

$$
U_{\mathrm{eff}}\left(r\right) = U\left(r\right) + \frac{M^2}{2mr^2}
$$

称为有效势能，而 $\frac{M^2}{2mr^2}$ 称为离心势能。

$\dot{r} = 0$（即满足条件 $U_{\mathrm{eff}}\left(r\right) = E$）的点是径向运动的转折点，转折点方程为

$$
U\left(r\right) + \frac{M^2}{2mr^2} = E
$$

根据转折点及质点的运动范围，运动分为有界运动和无界运动。有界运动通常在两个转折点 $r_{\min} \le r \le r_{\max}$ 之间往复。

对于 $r_{\min} \le r \le r_{\max}$，轨道可以是封闭的或开放的。质点从 $r_{\min}$ 运动到 $r_{\max}$ 再回到 $r_{\min}$ 时，极角的变化量为

$$
\Delta\varphi = 2\int_{r_{\min}}^{r_{\max}}\frac{\left(M / r^2\right)\,\mathrm{d}r}{\sqrt{2m\left[E - U\left(r\right)\right] - \frac{M^2}{r^2}}}
$$

轨道封闭的条件是 $\Delta\varphi$ 等于 $2\pi$ 的有理数倍，即 $\Delta\varphi = \frac{2\pi p}{q}$（$p, q \in \mathbb{Z}$）。仅对势能与 $\frac{1}{r}$ 或 $r^2$ 成正比的两种有心力场，所有有界运动的轨道都是封闭的，这称为 **Bertrand 定理**。

质点能够坠落至场中心（即 $r \to 0$ 可达）的充分条件是

$$
\lim_{r \to 0} \left[r^2 U\left(r\right)\right] < -\frac{M^2}{2m}
$$

### 开普勒问题 {#sec-landau-kepler}

对于平方反比的**引力场**（吸引势），势能为

$$
U\left(r\right) = -\frac{\alpha}{r} \qquad \left(\alpha > 0\right)
$$

相应的轨道方程（由 @ref(eq-landau-central-orbit) 积分得到）是圆锥曲线方程：

$$
r = \frac{p}{1 + e \cos \varphi}
$$ {#eq-landau-kepler-orbit}

这里选取极轴通过轨道的近心点，其中半正焦弦 $p$ 和离心率 $e$ 分别为

$$
\begin{aligned}
p &= \frac{M^2}{m \alpha} \\
e &= \sqrt{1 + \frac{2E M^2}{m \alpha^2}}
\end{aligned}
$$

1. 当 $E < 0$ 时，$e < 1$，轨道为椭圆，运动有界。椭圆的长半轴 $a$ 和短半轴 $b$ 分别为

$$
\begin{aligned}
a &= \frac{p}{1 - e^2} = \frac{\alpha}{2\left|E\right|} \\
b &= \frac{p}{\sqrt{1 - e^2}} = \frac{M}{\sqrt{2m\left|E\right|}}
\end{aligned}
$$

运动周期 $T$ 与轨道参数和能量的关系为（开普勒第三定律）

$$
T = 2\pi a^{3/2}\sqrt{\frac{m}{\alpha}} = \pi\alpha\sqrt{\frac{m}{2\left|E\right|^3}}
$$

2. 当 $E > 0$ 时，离心率 $e > 1$，轨道是绕过场中心（内焦点）的双曲线，属于无界运动。近心点到场中心的距离为

$$
r_{\min} = \frac{p}{1 + e} = a\left(e - 1\right)
$$

其中

$$
a = \frac{p}{e^2 - 1} = \frac{\alpha}{2E}
$$

是双曲线的「实半轴」。

3. 当 $E = 0$ 时，$e = 1$，轨道是抛物线，运动同样无界。近心点到场中心的距离为

$$
r_{\min} = \frac{p}{2}
$$

质点从无穷远处静止开始运动，对应的就是这种情形。

对于平方反比的**斥力场**（排斥势），有

$$
U\left(r\right) = \frac{\alpha}{r} \qquad \left(\alpha > 0\right)
$$

此时能量恒正，运动总是无界的，轨道为双曲线的一支：

$$
r = \frac{p}{-1 + e \cos \varphi}
$$

其中 $p$ 与 $e$ 的表达式同上，近心点距离为

$$
r_{\min} = \frac{p}{e - 1} = a\left(e + 1\right)
$$

一般地，对于平方反比势场

$$
U\left(r\right) = \frac{\alpha}{r} \qquad \left(\alpha \text{ 的符号任意，}\alpha < 0 \text{ 为引力，}\alpha > 0 \text{ 为斥力}\right)
$$

系统存在一个特有的附加守恒矢量，称为 **Runge–Lenz 矢量**（或 Laplace–Runge–Lenz 矢量）：

$$
\boldsymbol{A} = \boldsymbol{v} \times \boldsymbol{M} + \frac{\alpha \boldsymbol{r}}{r} = \mathrm{const}
$$ {#eq-landau-runge-lenz}

在引力情形（$\alpha < 0$）下，$\boldsymbol{A}$ 的方向沿着长半轴从焦点指向近心点，大小为 $\left|\alpha\right| e$（若写作 $U = -\alpha / r,\;\alpha > 0$，则 $\boldsymbol{A} = \boldsymbol{v} \times \boldsymbol{M} - \frac{\alpha \boldsymbol{r}}{r}$，大小为 $\alpha e$）。
