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

第二章从向量与协向量的配对引出缩并，再比较不同张量分解中的秩。读完后可回到 @ref(ex-la-121)，解释同一个三阶数组为什么只需一个纯张量。数组的求和与轴顺序可查 @ref(tab-la-einsum)。
