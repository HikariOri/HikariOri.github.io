---
id: ch-la-advanced
title: "可逆性与几何应用"
---

# 可逆性与几何应用

回到开篇的两台仪器。先看改变一个系数会同时改变哪些结论，再用图形变换检查对偶空间中的计算。

## 线性代数核心定理体系与可逆矩阵定理 {#sec-la-core-theorems}

::: theorem {#thm-la-invertible-equiv title="可逆矩阵等价定理（Invertible Matrix Theorem）"}
对任意实方阵 $\mathbf{A} \in \RR^{n \times n}$，以下八条命题两两等价：

$$
\begin{aligned}
\mathbf A\text{ 可逆}
&\iff \det\left(\mathbf A\right)\ne0\\
&\iff \rank\left(\mathbf A\right)=n\\
&\iff \ker\left(\mathbf A\right)=\left\{\mathbf0\right\}\\
&\iff \operatorname{Col}\left(\mathbf A\right)=\RR^n\\
&\iff 0\notin\sigma\left(\mathbf A\right)\\
&\iff \sigma_{\min}\left(\mathbf A\right)>0\\
&\iff \mathbf A^{\mathsf T}\mathbf A\succ\mathbf0.
\end{aligned}
$$ {#eq-la-invertible-equiv}
:::

::: proof
消元时每列都有主元，等价于方阵满秩、核为零、每个右端都有唯一解。此时化简到单位阵的初等行变换给出逆。由行列式在三类行变换下的性质，方阵满秩也等价于行列式非零。

核中有非零向量恰好意味着 $0$ 为特征值。由奇异值分解，核为零等价于最小奇异值为正。最后，$\mathbf x^{\mathsf T}\mathbf A^{\mathsf T}\mathbf A\mathbf x=\left\|\mathbf A\mathbf x\right\|_2^2$，它对所有非零向量都为正恰好要求核为零。
:::

::: example {#ex-la-check-invertibility title="同一处改动怎样影响八种判断？"}
把 @ref(ex-la-first-elimination) 中系数矩阵右下角的 $3$ 改成 $4$。第二个主元从 $-1$ 变成 $0$，行列式也从 $-1$ 变成 $0$。新矩阵把 $\left(-2,1\right)^{\mathsf T}$ 送到零，故零是特征值，最小奇异值也为零。要判定不可逆，找到这个非零输入就已经足够。
:::

@ref(tab-la-core-theorems) 按问题列出前面用过的判断方法。

::: table {#tab-la-core-theorems caption="线性代数核心定理体系总览"}
| **定理名称** | **核心数学内容** |
| --- | --- |
| 基扩张定理 | 任意线性无关向量组皆可扩充为向量空间的一组基 |
| 施泰尼茨交换引理 | 线性无关向量个数不超过张成集大小，奠定维数唯一性 |
| 秩–零度定理（@ref(thm-la-rank-nullity-map)） | $\dim\left(\im T\right) + \dim\left(\ker T\right) = \dim\left(V\right)$ |
| 线性代数基本定理（@ref(thm-la-four-subspaces)） | 四大基本子空间的维数与正交直和关系 |
| 可逆矩阵定理（@ref(thm-la-invertible-equiv)） | 方阵可逆的代数、几何与谱等价判据链 |
| 柯西–施瓦茨不等式（@ref(thm-la-cauchy-schwarz)） | $\left\lvert \left\langle \mathbf{u}, \mathbf{v} \right\rangle \right\rvert \leq \left\lVert \mathbf{u} \right\rVert\left\lVert \mathbf{v} \right\rVert$ |
| 正交投影定理（@ref(thm-la-projection)） | 正交投影给出有限维子空间中距离最近且唯一的逼近点 |
| Gram–Schmidt 定理（@ref(thm-la-gram-schmidt)） | 由任意线性无关向量组递推构造标准正交基 |
| 谱定理（@ref(thm-la-spectral)） | 实对称矩阵可正交对角化；复正规矩阵可酉对角化 |
| 凯莱–哈密顿定理（@ref(thm-la-cayley-hamilton)） | 任意方阵满足自身特征多项式 $p_{\mathbf{A}}\left(\mathbf{A}\right) = \mathbf{0}$ |
| 西尔维斯特判据（@ref(thm-la-sylvester)） | 实对称矩阵正定当且仅当全部顺序主子式严格大于零 |
| 西尔维斯特惯性定律 | 实对称矩阵合同变换保持正、负、零惯性指数不变 |
| 奇异值分解定理（@ref(thm-la-svd)） | 任意实矩阵均存在 $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$ |
| Eckart–Young–Mirsky 定理（@ref(thm-la-eckart-young)） | 截断 SVD 在谱范数与 Frobenius 范数下均为最优低秩近似 |
| 库朗–菲舍尔极小极大定理（@ref(thm-la-courant-fischer)） | 用子空间上的瑞利商极值刻画实对称矩阵各阶特征值 |
:::

若从集合包含关系俯瞰整个矩阵家族及其对应的分解工具，Kenji Hiranabe 绘制的「矩阵世界」全景图（@ref(fig-la-matrix-world)）清晰地呈现了从一般矩形矩阵（$\mathbf{A} = \mathbf{C}\mathbf{R}$ 与 SVD $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$）逐层收窄至方阵（$\mathbf{A} = \mathbf{L}\mathbf{U}$ 与 $\mathbf{A} = \mathbf{Q}\mathbf{R}$）、可对角化矩阵（$\mathbf{A} = \mathbf{X}\boldsymbol{\Lambda}\mathbf{X}^{-1}$；不可对角化则归于若尔当标准形）、正规矩阵（$\mathbf{A}^{\mathsf{T}}\mathbf{A} = \mathbf{A}\mathbf{A}^{\mathsf{T}}$）、对称/正交/半正定/正定/投影/置换与对角矩阵的层级谱系[@hiranabe-art-la]。阅读该图时须附注一处复数域细节：图中正规矩阵（如实旋转矩阵与反对称矩阵）一般须在**复数域上借助酉矩阵对角化**（$\mathbf{A} = \mathbf{U}\boldsymbol{\Lambda}\mathbf{U}^{\mathrm{H}}$），而实正交对角化 $\mathbf{S} = \mathbf{Q}\boldsymbol{\Lambda}\mathbf{Q}^{\mathsf{T}}$ 恰刻画实对称矩阵。

![线性代数中的矩阵世界全景图：各类矩阵家族的包含层级与对应分解（引自 Kenji Hiranabe《The Art of Linear Algebra》，中译 Kefang Liu，CC BY-NC 4.0）](../assets/figures/la_matrix_world.png) {#fig-la-matrix-world caption="线性代数中的矩阵世界全景图：各类矩阵家族的包含层级与对应分解（图源：Kenji Hiranabe《The Art of Linear Algebra》，中译 Kefang Liu）"}

## 跨学科典型应用 {#sec-la-applications}

::: example {#ex-la-transform-normal title="非均匀缩放后法向量还垂直吗？"}
取切向量 $\mathbf t=\left(1,1\right)^{\mathsf T}$ 和法向量 $\mathbf n=\left(1,-1\right)^{\mathsf T}$。沿横向放大两倍，令 $\mathbf D=\diag\left(2,1\right)$。若都乘 $\mathbf D$，两者的点积变成 $4-1=3$。

改用 $\mathbf D^{-\mathsf T}\mathbf n=\left(1/2,-1\right)^{\mathsf T}$，它与 $\mathbf D\mathbf t$ 的点积为 $1-1=0$。一般地，对任意可逆矩阵 $\mathbf M$，

$$
\begin{aligned}
\left(\mathbf M^{-\mathsf T}\mathbf n\right)^{\mathsf T}
\left(\mathbf M\mathbf t\right)
&=\mathbf n^{\mathsf T}\mathbf M^{-1}\mathbf M\mathbf t\\
&=\mathbf n^{\mathsf T}\mathbf t.
\end{aligned}
$$ {numbered=false}

若还需要单位法向量，可在变换后归一化。
:::

::: exercise {#ex-la-normal-check title="何时两个方向可以直接用同一矩阵？"}
证明对正交矩阵 $\mathbf Q$，切向量和法向量都可以直接乘 $\mathbf Q$，并且原来的单位法向量仍为单位向量。
:::

::: solution {fold="closed"}
正交矩阵满足 $\mathbf Q^{-1}=\mathbf Q^{\mathsf T}$，故 $\mathbf Q^{-\mathsf T}=\mathbf Q$。它保持内积，因而同时保持正交性和长度。
:::

接下来可以选读 @ref(ch-la-dual, text="对偶空间与商空间")，或进入 @ref(part-ma, text="矩阵分析")。如果想看长度、角度和面积在三维变换下的关系，可从 @ref(sec-la-adv-topics, text="外代数与广义特征值") 读起。
