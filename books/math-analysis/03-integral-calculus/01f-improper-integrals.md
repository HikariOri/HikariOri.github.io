---
id: ch-calc-improper
title: 反常积分与定积分的应用
---

# 反常积分与定积分的应用

## 积分的范围与应用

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
