---
id: part-calc-integrals
title: 一元积分与分析专题
chapters:
  - 01-integrals.md
  - 01a-riemann-integrals.md
  - 01b-integral-methods.md
  - 01c-integral-techniques.md
  - 01d-integration-by-parts.md
  - 01da-rational-trigonometric-integrals.md
  - 01e-integral-identities.md
  - 01f-improper-integrals.md
  - 01g-integral-applications.md
  - lab-03-integrals.ipynb
  - 03-multivariable-calculus.md
  - 04-vector-calculus.md
  - 05-series-and-transforms.md
  - 06-optimization-and-ode-pde.md
  - 07-numerical-and-advanced.md
  - lab-03-analysis-topics.ipynb
---

# 一元积分与分析专题

**原函数与不定积分**　[两辆小车](../chapters/ch-calc-integrals.html#fig-calc-primitive-cart) 有相同的速度记录，为什么位移相同，位置却未必相同？用 [中值定理](../chapters/ch-calc-integrals.html#thm-calc-primitive-family) 说明积分常数的来历。对照 [两段互不约束的曲线](../chapters/ch-calc-integrals.html#fig-calc-primitive-branches)，再查 [基本积分表](../chapters/ch-calc-integrals.html#tab-calc-basic-integrals) 和 [根式公式](../chapters/ch-calc-integrals.html#tab-calc-radical-integrals)。最后比较 [跳跃与振荡](../chapters/ch-calc-integrals.html#sec-calc-primitive-existence) 对原函数存在性的影响。

**练习与实验**　做 [第 31 题](../chapters/ch-calc-exercises.html#ex-calc-31) 和 [第 259 题](../chapters/ch-calc-exercises.html#ex-calc-259) 至 [第 266 题](../chapters/ch-calc-exercises.html#ex-calc-266)。[一元积分实验](../chapters/ch-lab-03-integrals.html) 检查位移、分段常数和负半轴上根式的数值误差。

**黎曼和与黎曼可积性**　比较[同一段路上的三组读数](../chapters/ch-calc-riemann.html#exa-calc-riemann-cart)。用[上下和之差](../chapters/ch-calc-riemann.html#fig-calc-riemann-bands)估计取样误差，再看[公共加细](../chapters/ch-calc-riemann.html#fig-calc-riemann-crossings)怎样把一个划分上的估计推广到所有足够细的划分。由[达布判据](../chapters/ch-calc-riemann.html#thm-calc-darboux)证明[连续函数与单调函数可积](../chapters/ch-calc-riemann.html#thm-calc-riemann-classes)。

做[第 40 题](../chapters/ch-calc-exercises.html#ex-calc-40)和[第 267 题](../chapters/ch-calc-exercises.html#ex-calc-267)至[第 274 题](../chapters/ch-calc-exercises.html#ex-calc-274)，用[实验 4–6](../chapters/ch-lab-03-integrals.html)检查不等宽取样、局部加细和跳跃点。再从[区间可加性](../chapters/ch-calc-riemann.html#thm-calc-riemann-add)过渡到[微积分基本定理](../chapters/ch-calc-integral-methods.html#thm-calc-ftc)，用原函数计算定积分。

**微积分基本定理**　从[水表读数](../chapters/ch-calc-integral-methods.html#fig-calc-ftc-averages)估计瞬时速率。把[连续点处的求导法则](../chapters/ch-calc-integral-methods.html#thm-calc-ftc-point)与[折角处的对称差商](../chapters/ch-calc-integral-methods.html#fig-calc-ftc-corner)对照，再看[可积导数的积分](../chapters/ch-calc-integral-methods.html#thm-calc-ftc-integrable)为什么仍等于端点差。

用[变限积分求导公式](../chapters/ch-calc-integral-methods.html#eq-calc-ftc-moving)做[第 39 题](../chapters/ch-calc-exercises.html#ex-calc-39)和[第 275 题](../chapters/ch-calc-exercises.html#ex-calc-275)至[第 282 题](../chapters/ch-calc-exercises.html#ex-calc-282)，配合[实验 7–9](../chapters/ch-lab-03-integrals.html)检查单侧平均值和移动端点。

**换元积分法**　从[链式法则与换元公式](../chapters/ch-calc-integral-techniques.html#eq-calc-sub)出发，沿[探头的往返路线](../chapters/ch-calc-integral-techniques.html#fig-calc-sub-turn)比较位移与路程。反解变量时先选[单调分支](../chapters/ch-calc-integral-techniques.html#prop-calc-sub-back)，再用[圆的上下两支](../chapters/ch-calc-integral-techniques.html#fig-calc-sub-semicircle)检查根式符号。

做[第 32 题](../chapters/ch-calc-exercises.html#ex-calc-32)、[第 36 题](../chapters/ch-calc-exercises.html#ex-calc-36)和[第 283 题](../chapters/ch-calc-exercises.html#ex-calc-283)至[第 290 题](../chapters/ch-calc-exercises.html#ex-calc-290)，配合[实验 10–12](../chapters/ch-lab-03-integrals.html)检查换限与选支。

**分部积分法与泰勒积分余项**　沿[抛物线](../chapters/ch-calc-integration-by-parts.html#fig-calc-ibp-area)把正方形分为两块，用[分部积分公式](../chapters/ch-calc-integration-by-parts.html#eq-calc-ibp)交换求导的因子。比较[两次加速](../chapters/ch-calc-integration-by-parts.html#fig-calc-ibp-motion)怎样影响位移，再用[积分余项](../chapters/ch-calc-integration-by-parts.html#eq-calc-integral-rem)估计近似误差。

做[第 33 题](../chapters/ch-calc-exercises.html#ex-calc-33)、[第 37 题](../chapters/ch-calc-exercises.html#ex-calc-37)和[第 291 题](../chapters/ch-calc-exercises.html#ex-calc-291)至[第 298 题](../chapters/ch-calc-exercises.html#ex-calc-298)。配合[实验 13–15](../chapters/ch-lab-03-integrals.html)检查边界项、加速时机和展开中心两侧的误差。分部积分也可以用来推导[华里士公式](../chapters/ch-calc-integral-identities.html#eq-calc-wallis)。

**有理函数与三角函数的积分**　从[二次分母的实根](../chapters/ch-calc-rational-trig.html#fig-calc-rat-roots)判断分式的形状。读过[部分分式分解](../chapters/ch-calc-rational-trig.html#thm-calc-rat-parts)后，练习[重复二次因子的降次](../chapters/ch-calc-rational-trig.html#eq-calc-rat-recur)和[三角幂的换元](../chapters/ch-calc-rational-trig.html#sec-calc-trig-powers)。沿[单位圆上的直线](../chapters/ch-calc-rational-trig.html#fig-calc-rat-half)看半角正切代换为什么会漏掉一点。

做[第 34 题](../chapters/ch-calc-exercises.html#ex-calc-34)、[第 35 题](../chapters/ch-calc-exercises.html#ex-calc-35)和[第 299 题](../chapters/ch-calc-exercises.html#ex-calc-299)至[第 306 题](../chapters/ch-calc-exercises.html#ex-calc-306)。用[实验 16–18](../chapters/ch-lab-03-integrals.html)检查代根法、等分取样和整周期积分。

**定积分的对称性、积分中值定理与华里士公式**　从[成对的函数值](../chapters/ch-calc-integral-identities.html#fig-calc-reflect)看区间反射怎样简化积分。用[积分第一中值定理](../chapters/ch-calc-integral-identities.html#thm-calc-weighted-mean)解释加权平均，再把[相邻的正弦幂](../chapters/ch-calc-integral-identities.html#fig-calc-wallis)与[分部积分递推](../chapters/ch-calc-integral-identities.html#eq-calc-wallis-step)结合起来，给圆周率求出上下界。

做[第 38 题](../chapters/ch-calc-exercises.html#ex-calc-38)和[第 307 题](../chapters/ch-calc-exercises.html#ex-calc-307)至[第 314 题](../chapters/ch-calc-exercises.html#ex-calc-314)，用[实验 19–21](../chapters/ch-lab-03-integrals.html)检查对称取样、变号权重和华里士乘积。遇到无界函数时，先查[反常积分的定义](../chapters/ch-calc-improper.html#def-calc-improper-integral)。

**反常积分与柯西主值**　从[倍增区间](../chapters/ch-calc-improper.html#fig-calc-dyadic)观察尾部的面积，再用[两类幂积分](../chapters/ch-calc-improper.html#thm-calc-p-integrals)和[比较判别法](../chapters/ch-calc-improper.html#thm-calc-integral-comparison)判断收敛性。对照[狄利克雷积分](../chapters/ch-calc-improper.html#thm-calc-sinc)与[对称截断](../chapters/ch-calc-improper.html#fig-calc-pv)，辨别条件收敛和主值存在的区别。

做[第 41 题](../chapters/ch-calc-exercises.html#ex-calc-41)至[第 44 题](../chapters/ch-calc-exercises.html#ex-calc-44)和[第 315 题](../chapters/ch-calc-exercises.html#ex-calc-315)至[第 322 题](../chapters/ch-calc-exercises.html#ex-calc-322)。用[实验 22–24](../chapters/ch-lab-03-integrals.html)比较截断误差和截断方式，再读[定积分的应用](../chapters/ch-calc-integral-applications.html#tab-calc-int-apps)。

**定积分的几何与物理应用**　把[同一块区域](../chapters/ch-calc-integral-applications.html#fig-calc-strips)横切和竖切，分别用[圆环法与圆柱壳法](../chapters/ch-calc-integral-applications.html#exa-calc-shell-both)复核体积。把折线绕轴旋转，观察[圆台母线](../chapters/ch-calc-integral-applications.html#fig-calc-frustum)怎样影响侧面积。再从[变力做功](../chapters/ch-calc-integral-applications.html#eq-calc-work)与[概率密度](../chapters/ch-calc-integral-applications.html#sec-calc-integral-density)辨认不同的加权方式。

做[第 45 题](../chapters/ch-calc-exercises.html#ex-calc-45)至[第 50 题](../chapters/ch-calc-exercises.html#ex-calc-50)和[第 323 题](../chapters/ch-calc-exercises.html#ex-calc-323)至[第 330 题](../chapters/ch-calc-exercises.html#ex-calc-330)。配合[实验 25–27](../chapters/ch-lab-03-integrals.html)检验两种体积近似、球带面积与分段概率。

进入 [多元微分学](../chapters/ch-calc-multi.html#sec-calc-diffn) 前可回顾 [线性代数](../../math-algebra/parts/part-la.html) 中的线性映射和内积。再从 [多元积分](../chapters/ch-calc-multi.html#sec-calc-intn) 读到 [向量分析](../chapters/ch-calc-vector.html)，研究曲线、曲面与空间区域上的积分。

[无穷级数](../chapters/ch-calc-series-transforms.html#sec-calc-series) 用部分和逼近函数。[傅里叶分析](../chapters/ch-calc-series-transforms.html#sec-calc-fourier) 和 [微分方程](../chapters/ch-calc-opt-de.html#sec-calc-ode) 中的例子可配合 [专题实验](../chapters/ch-lab-03-analysis-topics.html) 阅读。计算练习见 [微积分综合习题](../chapters/ch-calc-exercises.html)。
