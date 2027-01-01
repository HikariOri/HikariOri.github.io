---
id: ch-calc-integral-applications
title: 定积分的几何与物理应用
---

# 定积分的几何与物理应用

## 从局部量到总量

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
