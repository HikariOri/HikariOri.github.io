---
id: part-calc-series
title: 无穷级数与函数项级数
chapters:
  - 01-numerical-series.md
  - lab-04-series.ipynb
  - 02-series-and-transforms.md
---

# 无穷级数与函数项级数

把一段路分成越来越短的许多段，能否由每段的长度判断总路程？在[数项级数与部分和](../chapters/ch-calc-series-transforms.html)中，先把无穷求和化为[数列极限](../chapters/ch-calc-sequences.html#sec-calc-limits)问题。再用[柯西准则](../chapters/ch-calc-series-transforms.html#thm-calc-series-cauchy)检查任意两个足够靠后的分点之间还能走多远。

**计算与证明**　从[等比级数](../chapters/ch-calc-series-transforms.html#thm-calc-geometric-series)和[裂项相消](../chapters/ch-calc-series-transforms.html#prop-calc-telescoping)求出有限和与余项。比较[调和级数](../chapters/ch-calc-series-transforms.html#fig-calc-harmonic-blocks)和[交错调和级数](../chapters/ch-calc-series-transforms.html#eq-calc-alternating-log)，再看[绝对收敛](../chapters/ch-calc-series-transforms.html#thm-calc-rearrange)为什么允许任意重排。

做[第 52 题](../chapters/ch-calc-exercises.html#ex-calc-52)和[第 331 题](../chapters/ch-calc-exercises.html#ex-calc-331)至[第 338 题](../chapters/ch-calc-exercises.html#ex-calc-338)。用[级数实验](../chapters/ch-lab-04-series.html)检验截断误差、成段求和与项的次序。

**从数到函数**　把每一项换成依赖位置的函数，每个位置都有自己的部分和。要使同一个截断项数在整个区间上都够用，需要考察[一致收敛](../chapters/ch-calc-series-topics.html#def-calc-uniform-conv)。后续可查[判别法表](../chapters/ch-calc-series-topics.html#tab-calc-series-tests)、[幂级数与泰勒展开](../chapters/ch-calc-series-topics.html#sec-calc-taylor)及[傅里叶分析与积分变换](../chapters/ch-calc-series-topics.html#sec-calc-fourier)。[分析专题实验](../chapters/ch-lab-03-analysis-topics.html)中有正弦函数的多项式逼近和方波的傅里叶部分和。
