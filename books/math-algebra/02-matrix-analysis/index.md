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

学完 @ref(part-la, text="线性代数") 后，可以从两个问题入手。输入有误差时，解会变化多少？矩阵无法对角化时，如何计算高次幂和指数？前者从 @ref(ex-la-cond-diagonal) 入手，后者从 @ref(sec-ma-spectral-jordan) 入手。

[配套实验](../chapters/ch-lab-02-matrix-analysis.html) 的前两组计算可在读完条件数与低秩更新后运行。先用相同大小的扰动检验误差放大倍数，再观察秩一更新何时使方程无解。第三、四组分别检验盖尔圆盘与矩阵指数。第五组用灰度测试图比较不同截断秩下的重建误差与存储量，见 @ref(ex-ma-48)。第六组检验主方向旋转的角度，第七组比较同谱矩阵的伪谱，分别对应 @ref(ex-ma-94) 与 @ref(ex-ma-96)。第八组比较计算指数差商的两种方法，见 @ref(exa-ma-exp-cancellation)。

需要动手求解大型方程组时，请转到 @ref(math-numerical-analysis::ch-na-nla, text="数值线性代数")。涉及梯度与反向传播时，请转到 @ref(part-mc, text="矩阵微积分")。
