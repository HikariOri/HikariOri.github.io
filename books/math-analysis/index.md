---
id: math-analysis
title: 分析学
subtitle: Analysis
author: Yao Jie
date: 2026-12-23
updated: 2026-12-30
tags:
  - 数学
  - 分析学
  - 数学分析
  - 微积分
  - 矢量分析
  - 实分析
  - 测度论
  - 复分析
summary: 从实数与极限出发，研究一元和多元微积分、无穷级数、矢量分析、实分析与测度论、复分析及积分变换。
bibliography: references.bib
parts:
  - 01-mathematical-analysis
  - 02-differential-calculus
  - 03-integral-calculus
  - 04-series
  - 05-multivariable-differentiation
  - 02-vector-analysis
  - 03-real-analysis
  - 04-complex-analysis
---

# 分析学

把一条线段分成两段，怎样才能让第一段与全长的差小于指定的误差？从 [实数的完备性与确界原理](chapters/ch-calc-limits.html) 开始，我们先看怎样按误差选取一个合适的数，再研究怎样让数列从某一项以后都满足误差要求。这个要求给出了 [数列极限](chapters/ch-calc-sequences.html#def-calc-seq-limit) 的定义。若还不知道极限值，可用 [柯西收敛准则](chapters/ch-calc-subsequences.html#thm-calc-cauchy) 比较尾列中任意两项的距离。

从数列转到 [函数极限](chapters/ch-calc-function-limits.html#sec-calc-function-limits) 时，给定输出误差后，要找出一个范围，使其中所有允许的输入都满足误差要求。怎样从面积误差反求正方形边长的允许偏差，见 [平方函数的例子](chapters/ch-calc-function-limits.html#ex-calc-limit-square)。当两个量都趋于零时，可以用 [等价无穷小](chapters/ch-calc-important-limits.html#def-calc-infinitesimal) 比较它们的大小。若要作差，先看 [正切与正弦的例子](chapters/ch-calc-important-limits.html#exa-calc-tan-gap)。

回到分线段的问题。以两段为邻边作矩形，哪些面积能取到？[连续性](chapters/ch-calc-continuity.html#sec-calc-continuity) 把逐点的误差估计和 [整个区间上的取值](chapters/ch-calc-continuity.html#sec-calc-interval-values) 联系起来。再看 [一致连续性](chapters/ch-calc-continuity.html#sec-calc-uniform-continuity)，就能解释为何可以事先选定刻度的精细程度。

读完 [实数、数列与函数极限](parts/part-calc.html)，可以在 [一元微分学](parts/part-calc-diff.html) 中用 [导数与微分](chapters/ch-calc-single.html) 估计局部变化，用 [求导法则](chapters/ch-calc-diff-rules.html) 计算复合函数的变化率，再看 [圆弧的斜率怎样变化](chapters/ch-calc-higher-derivatives.html#exa-calc-circle-second)。

若要从各点的导数估计整个区间上的增量，可读 [微分中值定理](chapters/ch-calc-mean-value.html#prop-calc-mvt-bounds)。比较两个增量的比值，就能用 [洛必达法则](chapters/ch-calc-lhopital.html#thm-calc-lhopital) 求出 [对数近似的误差系数](chapters/ch-calc-lhopital.html#eq-calc-log-quadratic)。若关心函数在哪里取得最大值或最小值，先看 [怎样找全候选点](chapters/ch-calc-function-behavior.html#prop-calc-extrema-candidates)。

同一个圆上，切线斜率的变化率随位置而变，为什么 [曲率](chapters/ch-calc-convexity.html#exa-calc-circle-curvature) 却处处相同？先看 [切线转角与弧长](chapters/ch-calc-convexity.html#eq-calc-turn-rate) 的关系。若沿切线走到横轴，[下一步](chapters/ch-calc-rates-newton.html#fig-calc-newton-crossing) 离真正的零点有多远？用 [切线误差](chapters/ch-calc-rates-newton.html#eq-calc-newton-defect) 解释牛顿法的收敛速度。把切线换成 [泰勒多项式](chapters/ch-calc-taylor.html#def-calc-taylor-poly)，就能用 [导数的界](chapters/ch-calc-taylor.html#eq-calc-taylor-bound) 选择满足精度要求的阶数。

在 [一元积分与分析专题](parts/part-calc-integrals.html) 中，从速度恢复位置时，先用 [原函数](chapters/ch-calc-integrals.html#def-calc-antiderivative) 表示所有可能的运动，再用 [初始位置](chapters/ch-calc-integrals.html#eq-calc-primitive-initial) 选定其中一个。若只关心位移，可以从 [黎曼和](chapters/ch-calc-riemann.html#eq-calc-riemann-sum) 研究累积量。能否任意取样，取决于[上下和的差](chapters/ch-calc-riemann.html#thm-calc-darboux)能否任意小。借助[微积分基本定理](chapters/ch-calc-integral-methods.html#thm-calc-ftc)，可以从累积量求出连续的变化率，也可以用原函数的端点差计算定积分。再看[变量折返时的换元](chapters/ch-calc-integral-techniques.html#sec-calc-sub-direction)，比较按位移和按路程累积的结果。若用初速度估计位移，[分部积分](chapters/ch-calc-integration-by-parts.html#eq-calc-ibp)能把误差写成加速度的加权积分，这就引出了[泰勒积分余项](chapters/ch-calc-integration-by-parts.html#eq-calc-integral-rem)。

为什么同一个[半角正切代换](chapters/ch-calc-rational-trig.html#eq-calc-trig-half)，在半圈内能简化分式，走完[一整圈](chapters/ch-calc-rational-trig.html#exa-calc-trig-period)却要分段计算？关键在于圆上有一点不能用有限的斜率表示。若只求定积分，可以先试着把区间上的点[两两配对](chapters/ch-calc-integral-identities.html#eq-calc-reflect)，或用[华里士公式](chapters/ch-calc-integral-identities.html#eq-calc-wallis)直接求出正弦幂的积分。

若积分区间无限延伸，函数趋于零是否足够？看[尾部的积分](chapters/ch-calc-improper.html#thm-calc-integral-cauchy)怎样回答这个问题。遇到区间内部的奇点时，还要分清[普通收敛与柯西主值](chapters/ch-calc-improper.html#def-calc-pv)。

计算体积时，先画出[截面](chapters/ch-calc-integral-applications.html#fig-calc-washers)，检查转轴是否穿过区域。计算[旋转曲面的侧面积](chapters/ch-calc-integral-applications.html#eq-calc-surface)时，则要看一小段曲线实际有多长。

[无穷级数与函数项级数](parts/part-calc-series.html) 从一个问题开始。每次添上的量越来越小，累积量就一定有极限吗？比较[调和级数的成段增量](chapters/ch-calc-series-transforms.html#fig-calc-harmonic-blocks)与[等比级数的余项](chapters/ch-calc-series-transforms.html#eq-calc-geometric-tail)，可以看清两种不同的收敛要求。再用[积分判别法](chapters/ch-calc-series-topics.html#thm-calc-series-integral)估计求和的截断误差。遇到正负抵消时，可用[分部求和](chapters/ch-calc-series-signs.html#thm-calc-summation-parts)估计一整段的和。

[函数列与一致收敛](chapters/ch-calc-series-functions.html)从幂函数和移动尖峰出发，讨论什么时候能对整个区间保证同样的近似精度。若要把无穷多项分别积分或求导，可先看[反正切级数](chapters/ch-calc-function-series.html#exa-calc-term-atan)在端点的误差，再比较[逐项求导的条件](chapters/ch-calc-function-series.html#thm-calc-term-derivative)。

[幂级数与收敛区间](chapters/ch-calc-power-series.html)讨论展开中心离取值点多远时仍能求和。先从系数求出[收敛半径](chapters/ch-calc-power-series.html#eq-calc-cauchy-hadamard)，再比较[同一半径下的四种区间](chapters/ch-calc-power-series.html#fig-calc-power-ends)。

知道函数在一点的所有阶导数，能否恢复它在附近的取值？读[泰勒级数与解析性](chapters/ch-calc-taylor-series.html)，对照[正弦的多项式近似](chapters/ch-calc-taylor-series.html#fig-calc-taylor)与[各阶导数都在原点为零的曲线](chapters/ch-calc-taylor-series.html#fig-calc-taylor-flat)。

在[多元微分学](parts/part-calc-multi.html)中，沿每条直线都得到同一个极限，为什么还要试一条[抛物线](chapters/ch-calc-multi.html#fig-calc-parabolic-path)？用[圆周上的误差](chapters/ch-calc-multi.html#thm-calc-radial-limit)看清只检验固定方向会漏掉什么。

[矢量分析](parts/part-va.html) 把这些问题带到曲线、曲面和空间区域上。进一步研究积分与极限何时能交换，可读 [实分析与测度论](parts/part-mt.html)。沿复平面上的路径积分，以及用变换研究函数的频率成分，见 [复分析与积分变换](parts/part-ca.html)。
