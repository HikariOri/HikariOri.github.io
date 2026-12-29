---
id: part-ma
title: "矩阵分析"
chapters:
  - 01-algebra-norms-series.md
  - 01b-conditioning.md
  - 02-spectral-jordan-decompositions.md
  - 03-psd-inequalities-perturbation.md
  - 04-functions-calculus.md
  - 05-products-equations-numerical.md
  - 06-nonnegative-structured-frontiers.md
  - 07-structures-and-applications.md
  - exercises.md
  - lab-02-matrix-analysis.ipynb
---

# 矩阵分析

**复内积约定**　本篇采用 $\langle x,y\rangle=x^{\mathrm H}y$，对第二变元线性。线性代数篇的里斯表示定理采用第一变元线性的约定。两者交换内积的参数次序即可互换，范数与正交性不变。例如单位向量 $u$ 上的投影均为 $uu^{\mathrm H}x$，在本篇写作 $u\langle u,x\rangle$，在线性代数篇写作 $u\langle x,u\rangle$。

学完 @ref(part-la, text="线性代数") 后，先读 @ref(sec-ma-algebra-special, text="矩阵运算、子空间与特殊矩阵")。比较 @ref(exa-ma-rect-trace) 中两个乘积的迹与秩，再用 @ref(ex-ma-complex-projection) 检验复内积的用法。若不熟悉消元与投影，可先复习 @ref(sec-la-four-worked, text="四个基本子空间") 和 @ref(thm-la-projection, text="正交投影定理")。

接下来可以沿两条路线阅读。研究读数误差怎样影响方程的解，可从 @ref(ex-ma-close-columns) 读到 @ref(ex-la-cond-diagonal)。研究矩阵无法对角化时如何计算高次幂和指数，可从 @ref(sec-ma-spectral-jordan) 读到 @ref(sec-ma-matrix-functions)。

[配套实验](../chapters/ch-lab-02-matrix-analysis.html) 的前两组计算可在读完条件数与低秩更新后运行。实验 1 先固定右端、改变扰动方向，再更换原右端，用 @ref(eq-la-pert-bound) 核对两组最大放大倍数。实验 2 对照 @ref(ex-ma-update-compatible)，检验秩一更新后方程无解或有无穷多解的条件。

读 @ref(sec-ma-spectral-jordan) 时，用 @ref(ex-ma-chain-ambiguity) 检查能否从极小多项式恢复全部链长。读 @ref(sec-ma-gershgorin-variational) 时，先做 @ref(ex-ma-scaled-disks)，再用实验 3 检查换基前后圆盘与特征值的变化。读 @ref(sec-ma-decompositions) 时，从 @ref(exa-ma-deficient-qr) 中的最小二乘解出发，用伪逆选出最短的解。实验 5 对应 @ref(ex-ma-48)，从重建误差和存储量两方面限制截断秩。

从 @ref(exa-ma-correlation-range) 看三对相关系数如何相互制约。若要继续研究方程组，比较 @ref(prop-la-matrix-identities) 和 @ref(exa-ma-singular-weight) 对权重矩阵的要求。若要判断测量误差会怎样改变主方向，先用 @ref(eq-ma-weyl-pert) 估计特征值的位移，再对照 @ref(fig-ma-gap-rotation) 和实验 6 算出旋转角。实验 7 配合 @ref(ex-ma-96)，检查两个伪谱区域相连和越过虚轴所需的扰动大小。

从 @ref(exa-ma-hermite-exp) 看极小多项式如何简化矩阵指数，再用 @ref(ex-ma-offdiag-derivative) 区分标量导数和矩阵的微分。实验 4 对照 @ref(exa-ma-transient-peak)，比较单个元素和谱范数各自达到最大值的时刻。实验 8 配合 @ref(exa-ma-exp-cancellation)，检验特征值合并时差商的精度。要复习分支选择和白化，分别看 @ref(exa-ma-log-negative) 和 @ref(ex-ma-whiten-rank)。

从 @ref(fig-ma-grid-order) 的九个网格点出发，用 @ref(eq-ma-vec-id) 将两个方向的差分写成一个方程组，再做 @ref(ex-ma-104)。研究稳定性时，先用 @ref(exa-ma-time-contrast) 比较连续与离散模型，再用 @ref(ex-ma-112) 检查数值解是否满足矩阵不等式。

用 @ref(exa-ma-alternating) 和 @ref(ex-ma-lazy-two) 区分平稳分布的唯一性与矩阵幂的收敛，再对照 @ref(ex-ma-119) 的列随机约定。沿着网格差分这条线，可以先用 @ref(ex-ma-free-end) 比较两种端点条件，再看 @ref(ex-ma-135) 的桥边权重曲线和 @ref(ex-ma-136) 的稀疏求解实验。

先看 @ref(exa-ma-mp-edge) 和 @ref(ex-ma-mp-zero)，再用实验 9、10 比较总体为单位阵和只有一个优势方向时的样本谱。读 @ref(sec-ma-applications) 时，用 @ref(ex-ma-center-cost) 核对协方差的分母，再做 @ref(ex-ma-153) 的一维重建。

选读 @ref(sec-la-adv-topics) 时，先用 @ref(ex-ma-mass-coordinate) 找出振型坐标，再用 @ref(ex-ma-156) 解耦振动方程。实验 11 把 @ref(ex-ma-one-sensor) 的标量更新推广到位置与速度，并复算最小方差与高斯采样。实验 12–14 分别对照 @ref(ex-ma-158)、@ref(ex-ma-159)、@ref(ex-ma-160)，比较相关矩阵投影、深层网络的奇异值和噪声对病态方程的影响。

需要动手求解大型方程组时，请转到 @ref(math-numerical-analysis::ch-na-nla, text="数值线性代数")。涉及梯度与反向传播时，请转到 @ref(part-mc, text="矩阵微积分")。
