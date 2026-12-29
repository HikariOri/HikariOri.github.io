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

综合题中，@ref(ex-alg-1) 至 @ref(ex-alg-4) 练习判断运算和结构，@ref(ex-alg-5) 至 @ref(ex-alg-10) 练习处理剩余类和同余方程。读完第一章，还可以先做第 11–13 题和第 15–19 题。第 18 题按两个分量分别计算即可。

第二章从模 6 加法中的两组顶点出发。读完 @ref(thm-alg-lagrange)，用 @ref(ex-alg-14) 和 @ref(ex-alg-20) 核对子群判定与元素阶的整除性。再做 @ref(ex-alg-triangle-cosets)，看清正规性为什么关系到商群的乘法。第 21–30 题中，可把 @ref(ex-alg-22) 求得的核代入 @ref(ex-alg-24) 和 @ref(ex-alg-25)，沿着 @ref(fig-alg-first-iso) 找到商群与像之间的同构。

学习群作用时，先做第 32–38 题，比较固定顶点、固定边与固定群元素这三种条件。读完 @ref(thm-alg-sylow)，回到 @ref(ex-alg-31) 判断六阶子群是否一定存在，再用 @ref(ex-alg-39) 与 @ref(ex-alg-40) 比较二十一阶群和十五阶群。

第三章先用 @ref(exa-alg-zn-unit) 判断哪些元素可以消去，再看 @ref(fig-alg-quotient-product) 中两行的乘积为什么会落在同一类。用 @ref(ex-alg-one-sided) 检验代表元的选择。读完 @ref(thm-alg-prime-maximal)，做第 44–47 题中的整数环问题。

学习多项式环时，先在 @ref(ex-alg-monic-division) 中找出长除法真正用到的条件，再用第 51–55 题练习除法、回代和因式分解。读完 @ref(thm-alg-irred-field)，比较 @ref(ex-alg-four-elements) 中的两个四元商环。第 59、60 题接到下一章的有限域和域扩张。

第四章从 @ref(prop-alg-simple-basis) 看余式的系数怎样成为坐标。对照 @ref(exa-alg-f4-construct) 和实验 1，沿四元域乘法表的对角线读出平方映射。用第 61–64 题练习扩张次数、本原元和子域。读完 @ref(thm-alg-galois-correspondence)，先遮住 @ref(tab-alg-fixed-fields) 的右列，逐行求出不动域，再用第 65–68 题练习自同构的作用、迹与范数。

第五章先读 @ref(exa-alg-f4-linear)，再用 @ref(exa-alg-f5-area) 检验两个位置的线性。第 69–72 题分别练习标量域、非退化性、反例和外积矩阵。接着学习张量积时，可直接从 @ref(ex-alg-72) 转到 @ref(sec-la-tensors)。两节应用选读可配合实验 2 和第 73、74 题，逐项核对点加法与配对公式。
