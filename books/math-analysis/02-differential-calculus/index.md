---
id: part-calc-diff
title: 一元微分学
chapters:
  - 01-derivatives-and-differentials.md
  - 02-differentiation-rules.md
  - 03-higher-derivatives.md
  - lab-01-mathematical-analysis.ipynb
---

# 一元微分学

分点移动一小步，矩形的面积随之改变。在 [连续性与一致连续性](../chapters/ch-calc-continuity.html#sec-calc-uniform-continuity) 中，我们估计了面积误差的上界。现在把面积增量除以分点的位移，看这个比值能否趋于一个确定的数。

**导数与微分**　先用 [差商](../chapters/ch-calc-single.html#def-calc-derivative) 求瞬时变化率，再看 [割线怎样趋近切线](../chapters/ch-calc-single.html#fig-calc-secants)。比较 [左右导数](../chapters/ch-calc-single.html#sec-calc-one-sided-derivatives) 可以判断折点处能否求导。把函数增量分为 [线性主部与余项](../chapters/ch-calc-single.html#eq-calc-diff-expansion)，就能用简单的计算估计附近的函数值。

**计算与验证**　对照 [平方函数的增量图](../chapters/ch-calc-single.html#fig-calc-derivative) 和 [导数实验](../chapters/ch-lab-01-mathematical-analysis.html)，观察步长减半时的近似误差。配套习题见 [第 12 题](../chapters/ch-calc-exercises.html#ex-calc-12)、[第 19 题](../chapters/ch-calc-exercises.html#ex-calc-19) 与 [第 187 题](../chapters/ch-calc-exercises.html#ex-calc-187) 至 [第 194 题](../chapters/ch-calc-exercises.html#ex-calc-194)。

**基本求导公式与求导法则**　从 [矩形面积的变化](../chapters/ch-calc-diff-rules.html#fig-calc-product) 推导四则法则，再看 [重要极限怎样给出导数](../chapters/ch-calc-diff-rules.html#sec-calc-elementary-derivatives)。[链式法则](../chapters/ch-calc-diff-rules.html#thm-calc-chain-rule) 解释两次变化怎样合成，[反函数求导法则](../chapters/ch-calc-diff-rules.html#thm-calc-inverse-derivative) 解释交换输入和输出时斜率怎样改变。计算时可查 [基本求导表](../chapters/ch-calc-diff-rules.html#tab-calc-basic-derivs)。

**练习与实验**　做 [第 11 题](../chapters/ch-calc-exercises.html#ex-calc-11)、[第 13 题](../chapters/ch-calc-exercises.html#ex-calc-13) 至 [第 15 题](../chapters/ch-calc-exercises.html#ex-calc-15) 和 [第 195 题](../chapters/ch-calc-exercises.html#ex-calc-195) 至 [第 202 题](../chapters/ch-calc-exercises.html#ex-calc-202)。[实验 4–6](../chapters/ch-lab-01-mathematical-analysis.html) 检验乘积增量、内层重复取值与互逆函数的割线斜率。

**进一步阅读**　从 [高阶导数](../chapters/ch-calc-higher-derivatives.html#sec-calc-higher-derivatives) 读到 [中值定理](../chapters/ch-calc-higher-derivatives.html#thm-calc-mvt)，研究导数怎样决定区间上的函数变化，再读 [一元积分学](../chapters/ch-calc-integrals.html#sec-calc-int1)。
