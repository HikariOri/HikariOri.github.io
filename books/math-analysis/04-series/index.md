---
id: part-calc-series
title: 无穷级数与函数项级数
chapters:
  - 01-numerical-series.md
  - 02-positive-series.md
  - 03-alternating-series.md
  - 04-uniform-convergence.md
  - 05-function-series.md
  - 06-power-series.md
  - 07-taylor-series.md
  - lab-04-series.ipynb
  - 08-expansions-and-transforms.md
---

# 无穷级数与函数项级数

把一段路分成越来越短的许多段，能否由每段的长度判断总路程？在[数项级数与部分和](../chapters/ch-calc-series-transforms.html)中，先把无穷求和化为[数列极限](../chapters/ch-calc-sequences.html#sec-calc-limits)问题。再用[柯西准则](../chapters/ch-calc-series-transforms.html#thm-calc-series-cauchy)检查任意两个足够靠后的分点之间还能走多远。

**计算与证明**　从[等比级数](../chapters/ch-calc-series-transforms.html#thm-calc-geometric-series)和[裂项相消](../chapters/ch-calc-series-transforms.html#prop-calc-telescoping)求出有限和与余项。比较[调和级数](../chapters/ch-calc-series-transforms.html#fig-calc-harmonic-blocks)和[交错调和级数](../chapters/ch-calc-series-transforms.html#eq-calc-alternating-log)，再看[绝对收敛](../chapters/ch-calc-series-transforms.html#thm-calc-rearrange)为什么允许任意重排。

做[第 52 题](../chapters/ch-calc-exercises.html#ex-calc-52)和[第 331 题](../chapters/ch-calc-exercises.html#ex-calc-331)至[第 338 题](../chapters/ch-calc-exercises.html#ex-calc-338)。用[级数实验](../chapters/ch-lab-04-series.html)检验截断误差、成段求和与项的次序。

**选择判别法**　[正项级数的收敛判别法](../chapters/ch-calc-series-topics.html) 从调和级数除以对数因子的问题出发。用[比值与根值](../chapters/ch-calc-series-topics.html#fig-calc-series-roots)辨认几何衰减，用[矩形与曲线](../chapters/ch-calc-series-topics.html#fig-calc-series-rectangles)夹住余项。对照[判别法表](../chapters/ch-calc-series-topics.html#tab-calc-series-tests)做[第 53 题](../chapters/ch-calc-exercises.html#ex-calc-53)和[第 339 题](../chapters/ch-calc-exercises.html#ex-calc-339)至[第 346 题](../chapters/ch-calc-exercises.html#ex-calc-346)，用实验 4–6 检查估计。

**正负抵消**　[交错级数与分部求和](../chapters/ch-calc-series-signs.html)先用[奇偶部分和](../chapters/ch-calc-series-signs.html#prop-calc-leibniz-series)夹住级数的和，再用[分部求和](../chapters/ch-calc-series-signs.html#thm-calc-summation-parts)比较[狄利克雷判别法](../chapters/ch-calc-series-signs.html#thm-calc-dirichlet-series)与[阿贝尔判别法](../chapters/ch-calc-series-signs.html#thm-calc-abel-series)。做[第 54 题](../chapters/ch-calc-exercises.html#ex-calc-54)和[第 347 题](../chapters/ch-calc-exercises.html#ex-calc-347)至[第 354 题](../chapters/ch-calc-exercises.html#ex-calc-354)，用实验 7–9 比较固定点与随下标移动的取样点。

**从数到函数**　[函数列与一致收敛](../chapters/ch-calc-series-functions.html)讨论能否为所有点选定同一个起始下标。已知逐点极限时，可用[上确界判据](../chapters/ch-calc-series-functions.html#thm-calc-uniform-sup)估计误差。未知极限时，可用[一致柯西准则](../chapters/ch-calc-series-functions.html#thm-calc-uniform-cauchy)比较两次近似。阅读[连续性保持定理](../chapters/ch-calc-series-functions.html#thm-calc-uniform-continuous)，做[第 60 题](../chapters/ch-calc-exercises.html#ex-calc-60)的函数列部分及[第 355 题](../chapters/ch-calc-exercises.html#ex-calc-355)至[第 362 题](../chapters/ch-calc-exercises.html#ex-calc-362)。用实验 10–12 检查固定取样点会漏掉哪些误差。

**交换运算次序**　[函数项级数与逐项运算](../chapters/ch-calc-function-series.html)从[优级数判别法](../chapters/ch-calc-function-series.html#thm-calc-weierstrass-m)估计尾和。先看[逐项积分](../chapters/ch-calc-function-series.html#thm-calc-term-integral)怎样控制面积误差，再看[逐项求导](../chapters/ch-calc-function-series.html#thm-calc-term-derivative)为什么还需要一点的函数值。做[第 363 题](../chapters/ch-calc-exercises.html#ex-calc-363)至[第 370 题](../chapters/ch-calc-exercises.html#ex-calc-370)，用实验 13–15 比较面积、高度与斜率的误差。

**半径与端点**　从[反正切级数](../chapters/ch-calc-function-series.html#eq-calc-atan-series)进入[幂级数与收敛区间](../chapters/ch-calc-power-series.html#sec-calc-taylor)。用[柯西–阿达马公式](../chapters/ch-calc-power-series.html#eq-calc-cauchy-hadamard)求半径，在[左右端点](../chapters/ch-calc-power-series.html#fig-calc-power-ends)分别检验。比较[逐项运算](../chapters/ch-calc-power-series.html#thm-calc-power-calculus)前后的收敛区间，做[第 55 题](../chapters/ch-calc-exercises.html#ex-calc-55)和[第 371 题](../chapters/ch-calc-exercises.html#ex-calc-371)至[第 378 题](../chapters/ch-calc-exercises.html#ex-calc-378)。用实验 16–18 检查通项大小、端点部分和及截断精度。

**从导数恢复函数**　[泰勒级数与解析性](../chapters/ch-calc-taylor-series.html#sec-calc-taylor-series)从[余项趋零](../chapters/ch-calc-taylor-series.html#prop-calc-taylor-recovery)讲到[更换展开中心](../chapters/ch-calc-taylor-series.html#fig-calc-taylor-centers)。比较[光滑而不解析的例子](../chapters/ch-calc-taylor-series.html#exa-calc-flat-function)和[六个麦克劳林展开](../chapters/ch-calc-taylor-series.html#tab-calc-maclaurin)，做[第 56 题](../chapters/ch-calc-exercises.html#ex-calc-56)、[第 60 题](../chapters/ch-calc-exercises.html#ex-calc-60)及[第 379 题](../chapters/ch-calc-exercises.html#ex-calc-379)至[第 386 题](../chapters/ch-calc-exercises.html#ex-calc-386)。用实验 19–21 比较正弦的近似误差、指数衰减与对数求和速度。

**后续专题**　学过多元微分后，可继续读[多元泰勒展开](../chapters/ch-calc-expansions-transforms.html#thm-calc-taylor-multi)。阅读[傅里叶分析与积分变换](../chapters/ch-calc-expansions-transforms.html#sec-calc-fourier)时，可对照[分析专题实验](../chapters/ch-lab-03-analysis-topics.html)中正弦函数的多项式逼近和方波的傅里叶部分和。
