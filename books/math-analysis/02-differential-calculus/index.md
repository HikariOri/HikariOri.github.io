---
id: part-calc-diff
title: 一元微分学
chapters:
  - 01-derivatives-and-differentials.md
  - 02-differentiation-rules.md
  - 03-higher-derivatives.md
  - 04-mean-value-theorems.md
  - 05-lhopital.md
  - 06-function-behavior.md
  - 07-convexity-and-curvature.md
  - 08-rates-and-newton.md
  - 09-taylor.md
  - lab-01-mathematical-analysis.ipynb
---

# 一元微分学

分点移动一小步，矩形的面积随之改变。在 [连续性与一致连续性](../chapters/ch-calc-continuity.html#sec-calc-uniform-continuity) 中，我们估计了面积误差的上界。现在把面积增量除以分点的位移，看这个比值能否趋于一个确定的数。

**导数与微分**　先用 [差商](../chapters/ch-calc-single.html#def-calc-derivative) 求瞬时变化率，再看 [割线怎样趋近切线](../chapters/ch-calc-single.html#fig-calc-secants)。比较 [左右导数](../chapters/ch-calc-single.html#sec-calc-one-sided-derivatives) 可以判断折点处能否求导。把函数增量分为 [线性主部与余项](../chapters/ch-calc-single.html#eq-calc-diff-expansion)，就能用简单的计算估计附近的函数值。

**计算与验证**　对照 [平方函数的增量图](../chapters/ch-calc-single.html#fig-calc-derivative) 和 [导数实验](../chapters/ch-lab-01-mathematical-analysis.html)，观察步长减半时的近似误差。配套习题见 [第 12 题](../chapters/ch-calc-exercises.html#ex-calc-12)、[第 19 题](../chapters/ch-calc-exercises.html#ex-calc-19) 与 [第 187 题](../chapters/ch-calc-exercises.html#ex-calc-187) 至 [第 194 题](../chapters/ch-calc-exercises.html#ex-calc-194)。

**基本求导公式与求导法则**　从 [矩形面积的变化](../chapters/ch-calc-diff-rules.html#fig-calc-product) 推导四则法则，再看 [重要极限怎样给出导数](../chapters/ch-calc-diff-rules.html#sec-calc-elementary-derivatives)。[链式法则](../chapters/ch-calc-diff-rules.html#thm-calc-chain-rule) 解释两次变化怎样合成，[反函数求导法则](../chapters/ch-calc-diff-rules.html#thm-calc-inverse-derivative) 解释交换输入和输出时斜率怎样改变。计算时可查 [基本求导表](../chapters/ch-calc-diff-rules.html#tab-calc-basic-derivs)。

**练习与实验**　做 [第 11 题](../chapters/ch-calc-exercises.html#ex-calc-11)、[第 13 题](../chapters/ch-calc-exercises.html#ex-calc-13) 至 [第 15 题](../chapters/ch-calc-exercises.html#ex-calc-15) 和 [第 195 题](../chapters/ch-calc-exercises.html#ex-calc-195) 至 [第 202 题](../chapters/ch-calc-exercises.html#ex-calc-202)。[实验 4–6](../chapters/ch-lab-01-mathematical-analysis.html) 检验乘积增量、内层重复取值与互逆函数的割线斜率。

**高阶导数与其他求导方法**　从 [斜率的变化率](../chapters/ch-calc-higher-derivatives.html#sec-calc-higher-derivatives) 出发，读 [莱布尼茨公式](../chapters/ch-calc-higher-derivatives.html#eq-calc-leibniz-deriv) 时留意二项式系数的来源。对照 [圆的上下两支](../chapters/ch-calc-higher-derivatives.html#fig-calc-circle-branches) 和 [转角参数](../chapters/ch-calc-higher-derivatives.html#exa-calc-circle-parametric)，看看为什么两次求导都要辨清自变量。遇到底数和指数都在变化的幂，可用 [对数求导法](../chapters/ch-calc-higher-derivatives.html#sec-calc-log-derivative)。

**练习与实验**　做 [第 16 题](../chapters/ch-calc-exercises.html#ex-calc-16) 至 [第 18 题](../chapters/ch-calc-exercises.html#ex-calc-18)、[第 20 题](../chapters/ch-calc-exercises.html#ex-calc-20) 和 [第 203 题](../chapters/ch-calc-exercises.html#ex-calc-203) 至 [第 210 题](../chapters/ch-calc-exercises.html#ex-calc-210)。[实验 7–9](../chapters/ch-lab-01-mathematical-analysis.html) 复核乘积的高阶导数、圆弧斜率的变化和自交点的两条切线。

**微分中值定理**　从 [费马引理](../chapters/ch-calc-mean-value.html#lem-calc-fermat) 和 [罗尔定理](../chapters/ch-calc-mean-value.html#thm-calc-rolle) 出发，看 [减去割线](../chapters/ch-calc-mean-value.html#fig-calc-mvt-gap) 怎样把 [拉格朗日中值定理](../chapters/ch-calc-mean-value.html#thm-calc-mvt) 化为寻找水平切线的问题。估计误差时可用 [导数的上下界](../chapters/ch-calc-mean-value.html#prop-calc-mvt-bounds)。读 [柯西中值定理](../chapters/ch-calc-mean-value.html#thm-calc-cauchy-mvt) 时，对照 [三个时刻](../chapters/ch-calc-mean-value.html#fig-calc-mvt-times)，看两个导数为什么要在同一点计算。

**练习与实验**　做 [第 23 题](../chapters/ch-calc-exercises.html#ex-calc-23)、[第 24 题](../chapters/ch-calc-exercises.html#ex-calc-24) 和 [第 211 题](../chapters/ch-calc-exercises.html#ex-calc-211) 至 [第 218 题](../chapters/ch-calc-exercises.html#ex-calc-218)。[实验 10–12](../chapters/ch-lab-01-mathematical-analysis.html) 核对割线斜率、方程近似根的误差和两个速度的比值。

**洛必达法则**　先求 [对数近似的误差系数](../chapters/ch-calc-lhopital.html#eq-calc-log-quadratic)。读 [法则的两种情形](../chapters/ch-calc-lhopital.html#thm-calc-lhopital) 时，对照 [从不同起点出发的直线](../chapters/ch-calc-lhopital.html#fig-calc-lhopital-secants)，看增量比怎样还原为函数比。再比较 [平均速度与瞬时速度](../chapters/ch-calc-lhopital.html#fig-calc-lhopital-waves)，判断能否反过来从函数比推断导数比。

**练习与实验**　做 [第 6 题](../chapters/ch-calc-exercises.html#ex-calc-6) 和 [第 219 题](../chapters/ch-calc-exercises.html#ex-calc-219) 至 [第 226 题](../chapters/ch-calc-exercises.html#ex-calc-226)。[实验 13–15](../chapters/ch-lab-01-mathematical-analysis.html#sec-ch-lab-01-mathematical-analysis-13) 检查相减时的精度损失、中值点的位置和两种速度的变化。

**函数的单调性与极值**　从 [两次静止](../chapters/ch-calc-function-behavior.html#fig-calc-two-stops) 看一次折返，判断导数有零点时函数能否 [严格递增](../chapters/ch-calc-function-behavior.html#prop-calc-strict-monotone)。比较 [一阶](../chapters/ch-calc-function-behavior.html#thm-calc-first-test) 和 [二阶导数判别法](../chapters/ch-calc-function-behavior.html#thm-calc-second-test)，再看 [折点、驻点与端点](../chapters/ch-calc-function-behavior.html#fig-calc-absolute-corners) 如何一起决定最值。

**练习与实验**　做 [第 21 题](../chapters/ch-calc-exercises.html#ex-calc-21)、[第 25 题](../chapters/ch-calc-exercises.html#ex-calc-25)、[第 29 题](../chapters/ch-calc-exercises.html#ex-calc-29)、[第 30 题](../chapters/ch-calc-exercises.html#ex-calc-30) 和 [第 227 题](../chapters/ch-calc-exercises.html#ex-calc-227) 至 [第 234 题](../chapters/ch-calc-exercises.html#ex-calc-234)。[实验 16–18](../chapters/ch-lab-01-mathematical-analysis.html#sec-ch-lab-01-mathematical-analysis-16) 核对运动方向、取到最小值的点和纸盒裁剪尺寸。

**凹凸性、拐点与曲率**　先看 [弦和切线](../chapters/ch-calc-convexity.html#fig-calc-convex-chord) 怎样从两侧估计函数值，再用 [割线斜率的次序](../chapters/ch-calc-convexity.html#eq-calc-secant-order) 证明 [凸性的导数判据](../chapters/ch-calc-convexity.html#thm-calc-convex-slope)。比较 [两条水平切线](../chapters/ch-calc-convexity.html#fig-calc-inflection-powers)，判断原点是不是拐点。最后从 [短弧的长度](../chapters/ch-calc-convexity.html#lem-calc-local-length) 推导 [曲率公式](../chapters/ch-calc-convexity.html#eq-calc-curvature)，解释 [圆上两点](../chapters/ch-calc-convexity.html#fig-calc-circle-turn) 的二阶导数不同，曲率却相同。

**练习与实验**　做 [第 22 题](../chapters/ch-calc-exercises.html#ex-calc-22)、[第 26 题](../chapters/ch-calc-exercises.html#ex-calc-26) 和 [第 235 题](../chapters/ch-calc-exercises.html#ex-calc-235) 至 [第 242 题](../chapters/ch-calc-exercises.html#ex-calc-242)。[实验 19–21](../chapters/ch-lab-01-mathematical-analysis.html#sec-ch-lab-01-mathematical-analysis-19) 检查弦的误差、驻点与拐点以及用弦长估计曲率的结果。

**相关变化率与牛顿法**　比较 [梯子的两个位置](../chapters/ch-calc-rates-newton.html#fig-calc-ladder-rates)，再从 [注水流量](../chapters/ch-calc-rates-newton.html#exa-calc-cone-flow) 求水面速度。反过来，用 [切线近似方程的根](../chapters/ch-calc-rates-newton.html#sec-calc-newton)。先看 [怎样选起点](../chapters/ch-calc-rates-newton.html#prop-calc-newton-convex)，再证明 [局部误差估计](../chapters/ch-calc-rates-newton.html#thm-calc-newton-local)，比较 [两点循环](../chapters/ch-calc-rates-newton.html#exa-calc-newton-cycle) 和重根处的慢收敛。

**练习与实验**　做 [第 27 题](../chapters/ch-calc-exercises.html#ex-calc-27)、[第 28 题](../chapters/ch-calc-exercises.html#ex-calc-28) 和 [第 243 题](../chapters/ch-calc-exercises.html#ex-calc-243) 至 [第 250 题](../chapters/ch-calc-exercises.html#ex-calc-250)。[实验 22–24](../chapters/ch-lab-01-mathematical-analysis.html#sec-ch-lab-01-mathematical-analysis-22) 核对梯顶速度、残差与迭代轨道。

**有限阶泰勒公式**　从 [平方根的两种近似](../chapters/ch-calc-taylor.html#fig-calc-taylor-root) 出发，用 [移动展开中心的证明](../chapters/ch-calc-taylor.html#eq-calc-taylor-moving) 推导 [拉格朗日余项](../chapters/ch-calc-taylor.html#eq-calc-lagrange-rem)。要求保证精度时看 [允许的步长](../chapters/ch-calc-taylor.html#fig-calc-taylor-window)，计算极限时用 [佩亚诺余项](../chapters/ch-calc-taylor.html#thm-calc-taylor-peano) 判断 [抵消后还剩哪一项](../chapters/ch-calc-taylor.html#exa-calc-taylor-cancel)。

**练习与实验**　做 [第 57 题](../chapters/ch-calc-exercises.html#ex-calc-57) 至 [第 59 题](../chapters/ch-calc-exercises.html#ex-calc-59) 和 [第 251 题](../chapters/ch-calc-exercises.html#ex-calc-251) 至 [第 258 题](../chapters/ch-calc-exercises.html#ex-calc-258)。[实验 25–27](../chapters/ch-lab-01-mathematical-analysis.html#sec-ch-lab-01-mathematical-analysis-25) 检验二次修正、误差界与换中心的效果。

**进一步阅读**　从变化率恢复函数，见 [原函数与不定积分](../chapters/ch-calc-integrals.html#sec-calc-int1)。把流量按时间累积起来求总量，见 [黎曼积分](../chapters/ch-calc-riemann.html#sec-calc-riemann)。
