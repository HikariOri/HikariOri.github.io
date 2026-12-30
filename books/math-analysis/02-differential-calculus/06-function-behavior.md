---
id: ch-calc-function-behavior
title: 函数性态与导数应用
---

# 函数性态与导数应用

## 单调性、极值与曲线的弯曲 {#sec-calc-function-behavior}

借助拉格朗日中值@ref(thm-calc-mvt)，可系统判定函数的单调性、极值与凹凸性：在区间 $I$ 内，若 $f' \geq 0$（$f' > 0$）则 $f$ 单调递增（严格递增）；若 $f' \leq 0$（$f' < 0$）则单调递减（严格递减）。定义域内导数为零（驻点，Stationary Point）或导数不存在的点统称为临界点（Critical Point）。在二阶可导函数的驻点 $f'\left(x_0\right) = 0$ 处，若 $f''\left(x_0\right) > 0$ 则 $x_0$ 为严格局部极小值点，若 $f''\left(x_0\right) < 0$ 则为严格局部极大值点，若 $f''\left(x_0\right) = 0$ 则需借助高阶导数进一步判别。

当 $f''\left(x\right) \geq 0$ 时曲线向上弯曲，称为凸函数（Convex Function）；当 $f''\left(x\right) \leq 0$ 时称为凹函数（Concave Function）；凹凸性发生改变的分界点称为拐点（Inflection Point）。刻画平面曲线 $y = f\left(x\right)$ 弯曲剧烈程度的几何不变量是曲率（Curvature）：

$$
\kappa\left(x\right) = \frac{\left\lvert f''\left(x\right) \right\rvert}{\left(1 + f'\left(x\right)^2\right)^{3/2}}.
$$ {#eq-calc-curvature}

此外，在数值求根问题中，利用切线线性化 $f\left(x_k\right) + f'\left(x_k\right)\left(x - x_k\right) = 0$ 导出牛顿迭代法 $x_{k+1} = x_k - f\left(x_k\right) / f'\left(x_k\right)$，在单根附近具有局部二次收敛速度。
