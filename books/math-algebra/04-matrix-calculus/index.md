---
id: part-mc
title: "矩阵微积分"
chapters:
  - 01-vector-derivatives.md
  - 02-matrix-gradients.md
  - 03-structured-derivatives.md
  - exercises.md
  - lab-04-matrix-calculus.ipynb
---

# 矩阵微积分

矩阵可以表示一个线性映射，也可以是需要调整的未知量。把一个矩阵元素改动一点，预测误差会怎样变化？先在向量上看方向导数，再把内积换成矩阵的逐项乘积之和。

先修内容是 [线性代数](part-la.html) 和 [多元微分学](../../math-analysis/chapters/ch-calc-multi.html#sec-calc-diffn)。先看 [直线检验的反例](../chapters/ch-la-calculus-opt.html#exa-mc-lines)，判断沿各条直线求得的导数能否来自同一个线性映射。再把 [最小二乘梯度](../chapters/ch-la-calculus-opt.html#ex-la-gradient-ols) 与 [正规方程](../chapters/ch-la-projection.html#thm-la-ols) 对照，用 [误差等值线](../chapters/ch-la-calculus-opt.html#fig-mc-levels) 和 [驻点与残差](../chapters/ch-la-calculus-opt.html#ex-la-gradient-check) 解释最优输入为何可能不唯一。

读完 [反向传播公式](../chapters/ch-la-calculus-opt.html#eq-la-backprop)，先做 [伴随映射练习](../chapters/ch-la-calculus-opt.html#ex-mc-adjoint)，再用实验 1 核对 [雅可比矩阵习题](../chapters/ch-mc-exercises.html#ex-la-98) 的输出速度，用实验 2 检查 [反向传播习题](../chapters/ch-mc-exercises.html#ex-la-99) 中的四个梯度。

第二章将输入换成矩阵。先用 [多列数据的拟合](../chapters/ch-mc-gradients.html#ex-la-trace-trick) 处理多列残差，再对照 [梯度的方向检验](../chapters/ch-mc-gradients.html#exa-mc-asymmetric-test) 和实验 3，找出能区分梯度与转置的方向。读完 [逆与行列式的微分](../chapters/ch-mc-gradients.html#prop-ma-inv-det-diff)，用 [非对角元的例子](../chapters/ch-mc-gradients.html#ex-mc-offdiag) 和实验 4 核对对数行列式的梯度。实验 5 配合 [自动微分习题](../chapters/ch-mc-exercises.html#ex-la-136)，比较自动微分与中心差分。

第三章可选读。先比较 [共享参数的例子](../chapters/ch-mc-structured.html#exa-mc-tied) 中的参数偏导与矩阵梯度，用实验 6 检验共享参数和复变量的变化率。读完 [特征值与特征向量的微分](../chapters/ch-mc-structured.html#prop-ma-eig-diff)，对照实验 7 和 [特征向量微分习题](../chapters/ch-mc-exercises.html#ex-ma-87)，检查特征向量的符号与谱间隔。最后用实验 8 复算 [矩阵指数习题](../chapters/ch-mc-exercises.html#ex-ma-88) 的分块指数和差分误差。

若要用梯度选择步长，请继续读 [正定二次函数上的梯度下降](../../math-optimization/chapters/ch-opt-numerical.html#sec-la-optimization)。
