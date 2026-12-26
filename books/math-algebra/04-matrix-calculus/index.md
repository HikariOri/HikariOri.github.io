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

先修内容是 @ref(part-la, text="线性代数") 和 @ref(math-analysis::sec-calc-diffn, text="多元微分学")。学过正交投影的读者可从 @ref(ex-la-gradient-ols) 开始，与 @ref(thm-la-ols) 对照。只需要实矩阵求导时，读完 @ref(ex-la-trace-trick) 和 @ref(prop-ma-inv-det-diff) 即可动手做实验。第三章涉及复数、谱与矩阵函数，可选读。

若要用梯度选择步长，请继续读 @ref(math-optimization::sec-la-optimization, text="正定二次函数上的梯度下降")。
