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

先修内容是 @ref(part-la, text="线性代数") 和 @ref(math-analysis::sec-calc-diffn, text="多元微分学")。先看 @ref(exa-mc-lines)，判断沿各条直线求得的导数能否来自同一个线性映射。再把 @ref(ex-la-gradient-ols) 与 @ref(thm-la-ols) 对照，用 @ref(fig-mc-levels) 和 @ref(ex-la-gradient-check) 解释最优输入为何可能不唯一。

读完 @ref(eq-la-backprop)，先做 @ref(ex-mc-adjoint)，再用实验 1 核对 @ref(ex-la-98) 的输出速度，用实验 2 检查 @ref(ex-la-99) 中的四个梯度。第二章将输入换成矩阵。读完 @ref(ex-la-trace-trick) 和 @ref(prop-ma-inv-det-diff) 后，可继续实验中的迹与逆转置检验。第三章涉及复数、谱与矩阵函数，可选读。

若要用梯度选择步长，请继续读 @ref(math-optimization::sec-la-optimization, text="正定二次函数上的梯度下降")。
