---
id: part-la
title: "线性代数"
chapters:
  - 00-elimination.md
  - 01-objects-and-operations.md
  - 02-spaces-and-maps.md
  - 02a-subspaces.md
  - 02b-bases.md
  - 02c-linear-maps.md
  - 03-matrix-theory.md
  - 03b-projection.md
  - 03c-spectrum.md
  - 04-quadratic-and-decompositions.md
  - 08-advanced-topics.md
  - 02d-dual-quotient.md
  - exercises.md
  - lab-01-linear-algebra.ipynb
---

# 线性代数

两台仪器能区分哪些输入？从消元开始，用同一组读数检验线性空间、坐标、投影与谱分解。初读不需要微积分。

| 想回答的问题 | 阅读入口 |
| --- | --- |
| 方程有几组解？ | [消元](../chapters/ch-la-elimination.html) 与 [向量和矩阵](../chapters/ch-la-objects.html) |
| 为什么函数也可以是向量？ | [线性空间（向量空间）](../chapters/ch-la-spaces.html) |
| 为什么要区分过原点的线和平移后的线？ | [线性子空间与仿射平移](../chapters/ch-la-subspaces.html) |
| 向量与坐标有什么区别？ | [基、维数与坐标](../chapters/ch-la-bases.html) |
| 同一测量规则为什么有两张矩阵表？ | [线性映射](../chapters/ch-la-maps.html) 与 [换基](../chapters/ch-la-maps.html#sec-la-change-basis) |
| 哪些输入无法区分？ | [秩与四大基本子空间](../chapters/ch-la-matrix-theory.html#sec-la-four-worked) |
| 读数有误差怎么办？ | [投影与最小二乘](../chapters/ch-la-projection.html) |
| 每个方向被拉长多少？ | [特征值](../chapters/ch-la-spectrum.html) 与 [奇异值分解](../chapters/ch-la-decompositions.html#sec-la-svd) |
| 变换能否还原？ | [可逆性与几何应用](../chapters/ch-la-advanced.html) |

**选读**　学过线性映射就可以读 [对偶空间与商空间](../chapters/ch-la-dual.html)。想检查计算，可从 [综合习题](../chapters/ch-la-exercises.html) 选题，在 [配套实验](../chapters/ch-lab-01-linear-algebra.html) 中复算。

**下一步**　研究解对误差的敏感性，可继续读 [矩阵分析](part-ma.html)。学过多元微分后再读 [矩阵微积分](part-mc.html)。想把双线性运算推广到多个输入，可读 [多重线性代数与张量](part-tensor.html)。
