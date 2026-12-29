---
id: part-tensor
title: "多重线性代数与张量"
chapters:
  - 01-tensor-products.md
  - 02-contractions.md
  - exercises.md
  - lab-05-tensors.ipynb
---

# 多重线性代数与张量

两个向量的外积、一个双线性形式和一个线性算子都可以写成矩阵。换一组基后，三张矩阵为什么要用三种不同的公式更新？

第一章从 @ref(def-alg-bilinear-map) 与 @ref(ex-alg-72) 的外积矩阵出发，证明 @ref(prop-la-tensor-universal)。先读 @ref(ch-la-maps, text="线性映射") 和 @ref(sec-la-dual, text="对偶空间")，再用 @ref(exa-tensor-shear) 的斜基对照 @ref(tab-la-tensor-types)。实验先复算章首的点积与行列式，再检验换基前后的配对值。用 @ref(ex-la-125) 练习把新坐标下的结果送回旧基。

第二章先用 @ref(eq-tensor-evaluation) 解释迹的换基不变性，再沿着 @ref(fig-tensor-slices) 比较切片求和与轴置换。用 @ref(tab-la-einsum) 核对 @ref(ex-la-122) 和 @ref(ex-la-123) 的输出形状。

学习张量分解时，先看 @ref(prop-tensor-rank-bound)，再比较 @ref(ex-la-121)、@ref(ex-la-124) 与 @ref(exa-tensor-rank-gap)。三者的数组形状相同，CP 秩依次为 1、2、3。实验后半部分可以核对展开矩阵与重构误差。
