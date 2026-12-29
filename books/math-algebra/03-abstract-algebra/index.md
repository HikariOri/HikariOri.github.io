---
id: part-alg
title: "抽象代数"
chapters:
  - 01-sets-operations-and-groups.md
  - 02-subgroups-homomorphisms-and-actions.md
  - 03-rings-ideals-and-polynomials.md
  - 04-fields-extensions-and-galois.md
  - 05-linear-bilinear-and-pairings.md
  - exercises.md
  - lab-03-abstract-algebra.ipynb
---

# 抽象代数


同一个正六边形，重复旋转可以回到原位。若再允许反射，先后次序也会影响结果。第一章从这两个现象出发，讨论运算满足哪些规律。先修内容是 @ref(math-foundations::part-sets, text="集合与映射")。对结构和同态还不熟悉时，可以先读 @ref(math-foundations::sec-cat-monoid, text="幺半群") 和 @ref(math-foundations::sec-cat-hom, text="保结构映射")。

读完 @ref(def-alg-group)，先做 @ref(ex-alg-undo)，再比较 @ref(tab-alg-z5-add) 和 @ref(ex-alg-table-test) 的两张表。用实验 1 检查结合律，然后对照 @ref(fig-alg-steps) 预测改变步长后能到达哪些顶点。用 @ref(eq-alg-cyclic-order) 检验预测。

综合题中，@ref(ex-alg-1) 至 @ref(ex-alg-4) 练习判断运算和结构，@ref(ex-alg-5) 至 @ref(ex-alg-10) 练习处理剩余类和同余方程。进入第二章时，可以带着一个问题读 @ref(thm-alg-lagrange)——为什么有限群中元素的阶一定整除群的阶？
