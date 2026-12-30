---
id: ch-calc-convexity
title: 凹凸性、曲率与切线求根
---

# 凹凸性、曲率与切线求根

## 从斜率的变化到曲线的弯曲 {#sec-calc-convexity}

当 $f''\left(x\right) \geq 0$ 时曲线向上弯曲，称为凸函数（Convex Function）；当 $f''\left(x\right) \leq 0$ 时称为凹函数（Concave Function）；凹凸性发生改变的分界点称为拐点（Inflection Point）。刻画平面曲线 $y = f\left(x\right)$ 弯曲剧烈程度的几何不变量是曲率（Curvature）：

$$
\kappa\left(x\right) = \frac{\left\lvert f''\left(x\right) \right\rvert}{\left(1 + f'\left(x\right)^2\right)^{3/2}}.
$$ {#eq-calc-curvature}

此外，在数值求根问题中，利用切线线性化 $f\left(x_k\right) + f'\left(x_k\right)\left(x - x_k\right) = 0$ 导出牛顿迭代法 $x_{k+1} = x_k - f\left(x_k\right) / f'\left(x_k\right)$，在单根附近具有局部二次收敛速度。
