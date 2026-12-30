---
id: ch-calc-rates-newton
title: 相关变化率与牛顿法
---

# 相关变化率与牛顿法

## 切线与方程求根 {#sec-calc-newton}

此外，在数值求根问题中，利用切线线性化 $f\left(x_k\right) + f'\left(x_k\right)\left(x - x_k\right) = 0$ 导出牛顿迭代法 $x_{k+1} = x_k - f\left(x_k\right) / f'\left(x_k\right)$，在单根附近具有局部二次收敛速度。
