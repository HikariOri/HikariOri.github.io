---
id: part-calc
title: "数学分析"
chapters:
  - 01-limits-and-continuity.md
  - 01a-sequences-and-limits.md
  - 01b-subsequences-and-function-limits.md
  - 01c-function-limits-and-continuity.md
  - 01d-important-limits-and-continuity.md
  - 01e-continuity.md
  - 02-single-variable-calculus.md
  - 03-multivariable-calculus.md
  - 04-vector-calculus.md
  - 05-series-and-transforms.md
  - 06-optimization-and-ode-pde.md
  - 07-numerical-and-advanced.md
  - exercises.md
  - lab-01-real-limits.ipynb
  - lab-01-mathematical-analysis.ipynb
---

# 数学分析

把一条线段按比例分成两段。让第一段所占的比例越来越大，它的长度能达到全长吗？从[分段长度的值域](../chapters/ch-calc-limits.html#exa-calc-length-range)出发，对照[端点与上界集](../chapters/ch-calc-limits.html#fig-calc-sup-endpoints)，再用[确界的逼近刻画](../chapters/ch-calc-limits.html#thm-calc-sup-approx)说明长度能离全长多近。

**计算与估计**　先按[允许的误差反求比例](../chapters/ch-calc-limits.html#exa-calc-length-epsilon)，再估算[二分需要的步数](../chapters/ch-calc-limits.html#exa-calc-root-width)。在[确界与逼近实验](../chapters/ch-lab-01-real-limits.html)中改变允许的误差，观察第一次满足要求的输入或折半次数。

**证明与反例**　从[上确界原理](../chapters/ch-calc-limits.html#ax-calc-completeness)推出[阿基米德性质](../chapters/ch-calc-limits.html#thm-calc-archimedean)和[有理数的稠密性](../chapters/ch-calc-limits.html#thm-calc-rational-density)。再看同一个集合为什么[在实数中有上确界](../chapters/ch-calc-limits.html#prop-calc-square-sup)，却[没有最小的有理上界](../chapters/ch-calc-limits.html#exa-calc-no-rational-sup)。配套习题见[第 141 题](../chapters/ch-calc-exercises.html#ex-calc-141)至[第 146 题](../chapters/ch-calc-exercises.html#ex-calc-146)。

**数列极限**　从[误差带](../chapters/ch-calc-sequences.html#sec-calc-limits)读出临界下标，比较[平方下标上的例外项](../chapters/ch-calc-sequences.html#exa-calc-seq-squares)。计算时可先看[四则运算与夹逼](../chapters/ch-calc-sequences.html#sec-calc-seq-arithmetic)，再用[矩形边长迭代](../chapters/ch-calc-sequences.html#exa-calc-seq-newton)检验[单调有界收敛定理](../chapters/ch-calc-sequences.html#thm-calc-mct)的条件。实验 4–6 和[第 147 题](../chapters/ch-calc-exercises.html#ex-calc-147)至[第 153 题](../chapters/ch-calc-exercises.html#ex-calc-153)配合本章使用。

**收敛判据**　把 [交替数列](../chapters/ch-calc-subsequences.html#fig-calc-subsequence-branches) 按奇偶下标拆开，再看 [二分抽取](../chapters/ch-calc-subsequences.html#fig-calc-bw-halves) 怎样找出收敛子列。无需预知极限时，可以用 [柯西准则](../chapters/ch-calc-subsequences.html#thm-calc-cauchy) 或比较 [上极限与下极限](../chapters/ch-calc-subsequences.html#sec-calc-limsup)。实验 7–9 和 [第 154 题](../chapters/ch-calc-exercises.html#ex-calc-154) 至 [第 161 题](../chapters/ch-calc-exercises.html#ex-calc-161) 配合本章使用。

**函数极限**　从 [平方函数的误差图](../chapters/ch-calc-function-limits.html#fig-calc-square-window) 看怎样选取输入半径，用 [海涅定理](../chapters/ch-calc-function-limits.html#thm-calc-heine-bridge) 检验振荡函数。计算时可查 [极限运算](../chapters/ch-calc-function-limits.html#sec-calc-function-arithmetic)、[复合条件](../chapters/ch-calc-function-limits.html#thm-calc-limit-composition) 与 [无穷远处的换元](../chapters/ch-calc-function-limits.html#prop-calc-reciprocal-input)。配套实验为第 10–12 组。习题从 [约分](../chapters/ch-calc-exercises.html#ex-calc-1) 和 [有理化](../chapters/ch-calc-exercises.html#ex-calc-2) 开始，再做 [第 162 题](../chapters/ch-calc-exercises.html#ex-calc-162) 至 [第 169 题](../chapters/ch-calc-exercises.html#ex-calc-169)。

**无穷小与重要极限**　从 [相对误差](../chapters/ch-calc-important-limits.html#eq-calc-relative-remainder) 看哪些因子可以替换，再用 [单位圆](../chapters/ch-calc-important-limits.html#fig-calc-sector-bounds) 和 [二项展开](../chapters/ch-calc-important-limits.html#eq-calc-binomial-weight) 证明 [四个基本极限](../chapters/ch-calc-important-limits.html#prop-calc-important-limits)。查 [等价式表](../chapters/ch-calc-important-limits.html#tab-calc-equiv-infinitesimals) 时，注意 [作差时的抵消](../chapters/ch-calc-important-limits.html#fig-calc-cubic-gap)。配套实验为第 13–15 组，习题见 [第 3 题](../chapters/ch-calc-exercises.html#ex-calc-3)、[第 4 题](../chapters/ch-calc-exercises.html#ex-calc-4)、[第 51 题](../chapters/ch-calc-exercises.html#ex-calc-51) 和 [第 170 题](../chapters/ch-calc-exercises.html#ex-calc-170) 至 [第 177 题](../chapters/ch-calc-exercises.html#ex-calc-177)。

**连续性与一致连续性**　把开篇的两段线段作为矩形的邻边。面积能否取到指定值，见 [介值定理](../chapters/ch-calc-continuity.html#thm-calc-ivt) 和 [面积图](../chapters/ch-calc-continuity.html#fig-calc-area-range)。要说明有一种分法能使面积最大，可用 [最值定理](../chapters/ch-calc-continuity.html#thm-calc-evt)。若要给所有分点规定同一个允许偏差，可比较 [平方函数的两种误差](../chapters/ch-calc-continuity.html#fig-calc-uniform-step)，再读 [一致连续性](../chapters/ch-calc-continuity.html#sec-calc-uniform-continuity) 与 [海涅–康托尔定理](../chapters/ch-calc-continuity.html#thm-calc-heine-cantor)。配套实验为第 16–18 组，习题见 [第 8 题](../chapters/ch-calc-exercises.html#ex-calc-8) 至 [第 10 题](../chapters/ch-calc-exercises.html#ex-calc-10) 和 [第 178 题](../chapters/ch-calc-exercises.html#ex-calc-178) 至 [第 186 题](../chapters/ch-calc-exercises.html#ex-calc-186)。

[导数](../chapters/ch-calc-single.html#sec-calc-diff1)描述瞬时变化率，[定积分](../chapters/ch-calc-single.html#sec-calc-int1)从分段求和得到总量，微分方程则从变化规律反求函数。进入[多元微分学](../chapters/ch-calc-multi.html#sec-calc-diffn)前可回顾[线性代数](../../math-algebra/parts/part-la.html)中的线性映射和内积。
