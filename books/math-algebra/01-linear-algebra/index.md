---
id: part-la
title: "线性代数"
chapters:
  - 00-elimination.md
  - 01-objects-and-operations.md
  - 02-spaces-and-maps.md
  - 03-matrix-theory.md
  - 03b-projection.md
  - 03c-spectrum.md
  - 04-quadratic-and-decompositions.md
  - 05-numerical-linear-algebra.md
  - 06-matrix-calculus-optimization.md
  - 07-pca-and-tensors.md
  - 08-advanced-topics.md
  - exercises.md
  - lab-01-linear-algebra.ipynb
---

# 线性代数

两条读数能不能确定两个未知量？从消元开始，逐步看清哪些输入会产生相同的输出，哪些输出根本无法由给定的矩阵产生。再换一组坐标，把这两种方向分开。

**初读**可按下面的顺序走完前七章。每一段都能用开篇的两台仪器复算。

| 想回答的问题 | 阅读入口 | 动手检查 |
| --- | --- | --- |
| 方程有几组解？ | [消元](../chapters/ch-la-elimination.html) 与 [向量和矩阵](../chapters/ch-la-objects.html) | 改变第二条读数，观察最后一行 |
| 哪些输入无法区分？ | [基与线性映射](../chapters/ch-la-spaces.html) 和 [四大基本子空间](../chapters/ch-la-matrix-theory.html#sec-la-four-worked) | 换基后把结果换回原坐标 |
| 读数有误差怎么办？ | [投影与最小二乘](../chapters/ch-la-projection.html) | 检查残差是否垂直于每一列 |
| 每个方向被拉长多少？ | [特征值](../chapters/ch-la-spectrum.html) 与 [奇异值分解](../chapters/ch-la-decompositions.html#sec-la-svd) | 比较单位圆变成椭圆和线段的两种情形 |

**选读**可按用途进入后四章。求解不稳定时看条件数，求梯度时看矩阵微积分，处理数据时看主成分分析与张量，处理几何变换时看法向量的例子。

**练习**可从 [综合习题](../chapters/ch-la-exercises.html) 的专题索引选题。配套实验先核对同一矩阵的核、像、换基和最小二乘解，再绘制几何图形。
