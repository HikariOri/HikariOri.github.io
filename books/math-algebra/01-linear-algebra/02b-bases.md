---
id: ch-la-bases
title: "基、维数与坐标"
---

# 基、维数与坐标

设 $u\ne0$。用 $u,2u$ 表示直线上的向量，$3u$ 既可以写成 $3u+0\left(2u\right)$，也可以写成 $u+1\left(2u\right)$。怎样选取一组向量，使每个向量都有唯一的一组系数？

## 表示存在且唯一 {#sec-la-bases}

若有一个向量能由其余向量表示，移项就得到系数不全为零的线性关系。反过来，在这样的关系中选一个非零系数，除以它就能把对应向量用其余向量表示。这给出了判断线性无关的另一种方法。

::: definition {#def-la-basis-dim title="基与维数"}
若一组向量线性无关且张成 $V$，就称它为 $V$ 的一组**基**（basis）。有有限生成组的空间称为**有限维**（finite-dimensional）空间。由下文的 @ref(thm-la-extend-basis)，这样的空间有有限基，且各组基的向量个数相同。这个数称为**维数**（dimension），记作 $\dim V$。零子空间以空向量组为基，维数为 $0$。
:::

::: example {#ex-la-basis-choice title="基向量的替换"}
记 $\mathbf u=\left(1,2\right)^{\mathsf T}$，$\mathbf v=\left(-2,1\right)^{\mathsf T}$。向量 $\mathbf u,2\mathbf u$ 只能张成一条直线。改用 $\mathbf u,\mathbf v$，要把任意 $\left(a,b\right)^{\mathsf T}$ 写成 $s\mathbf u+t\mathbf v$，就要解

$$
\begin{aligned}
s-2t&=a,\\
2s+t&=b.
\end{aligned}
$$ {numbered=false}

消元得 $s=\left(a+2b\right)/5$、$t=\left(b-2a\right)/5$。每个目标都有解，说明能张成平面。零向量只有 $s=t=0$ 这一组解，说明线性无关。以后记这组有序基为 $\mathcal B=\left(\mathbf u,\mathbf v\right)$。
:::

固定基向量的**次序**以后，若 $\displaystyle v=\sum_j c_j b_j$，就把系数列 $\left[v\right]_{\mathcal B}=\left(c_1,\ldots,c_n\right)^{\mathsf T}$ 称为坐标。张成性保证表示存在。两种表示相减得到零，线性无关保证它们逐项相同。

::: example {#ex-la-poly-coordinates title="同一个多项式有两套坐标"}
在 $P_1\left(\RR\right)$ 中，对任意 $a+bt$，比较系数得到

$$
\begin{aligned}
a+bt&=\frac{a+b}{2}\left(1+t\right)\\
&\quad+\frac{a-b}{2}\left(1-t\right).
\end{aligned}
$$ {numbered=false}

两个系数唯一确定，所以 $\left(1+t,1-t\right)$ 也是一组基。取 $p\left(t\right)=3+t$。它在 $\left(1,t\right)$ 下的坐标为 $\left(3,1\right)^{\mathsf T}$，在新基下为 $\left(2,1\right)^{\mathsf T}$，与 @ref(ex-la-function-pointwise) 一致。
:::

取 @ref(ex-la-basis-choice) 中的 $u=\left(1,2\right)$ 和 $v=\left(-2,1\right)$。向量 $w=u+v$ 在标准基下的坐标是 $\left(-1,3\right)^{\mathsf T}$，在 $\left(u,v\right)$ 下的坐标是 $\left(1,1\right)^{\mathsf T}$。

![同一个向量在标准基下沿横轴负一步、纵轴三步，在新基下沿两个方向各一步](../assets/figures/la-coordinates.svg) {#fig-la-coordinates caption="两图中绿色箭头的起点和终点相同。左图用水平与竖直方向分解，右图沿平行四边形的两条边分解。"}

若在同一空间 $V$ 上切换坐标系，设新基向量在旧基下的坐标依次排成过渡矩阵（change-of-basis matrix） $\mathbf{P} = \left[[b_1]_{\mathrm{old}},\ldots,[b_n]_{\mathrm{old}}\right]$，则同一向量的旧坐标与新坐标满足

$$
\begin{aligned}
\left[v\right]_{\mathrm{old}}&=P\left[v\right]_{\mathrm{new}},\\
\left[v\right]_{\mathrm{new}}&=P^{-1}\left[v\right]_{\mathrm{old}}.
\end{aligned}
$$ {numbered=false}

新坐标就是各列的权重。反过来，把旧基向量的新坐标也按列排成矩阵 $Q$，同样的推理给出 $\left[v\right]_{\mathrm{new}}=Q\left[v\right]_{\mathrm{old}}$。往返一次，每个坐标列都不变，特别是每个标准基向量都不变，故 $PQ=QP=I$。这就证明了 $P$ 可逆且 $Q=P^{-1}$。

## 基的扩充 {#sec-la-extension}

::: theorem {#thm-la-extend-basis title="有限维空间的基扩充与维数"}
若 $V$ 由有限个向量张成，则任意线性无关组都能扩充成一组基，且任意两组基的长度相同。
:::

::: proof
从一组含 $m$ 个向量的生成组出发，依次插入已知无关组的向量。把下一个待插入的向量写成当前生成组的线性组合，其中至少一个尚未替换的旧向量系数非零，否则新向量会被已插入的向量表示。解出这个旧向量，再用新向量替换它，张成空间保持不变。这就是施泰尼茨交换法。

每次都消耗一个旧位置，无关组最多有 $m$ 项。替换完毕后，依次检查剩下的旧向量，只保留不能由已保留向量表示的项。最后一组向量既无关又张成 $V$。把两组基轮流作为无关组和生成组，得到长度彼此不超过对方，故相等。
:::

::: corollary {#cor-la-subspace-basis title="有限维空间的子空间也有限维"}
若 $W$ 是 $n$ 维空间 $V$ 的子空间，则 $\dim W\le n$，等号成立当且仅当 $W=V$。
:::

::: proof
从空向量组开始。若当前向量组还不能张成 $W$，就在 $W$ 中选一个不属于当前张成空间的向量加入。新组仍然线性无关，否则可由其余向量表示新加入的向量。由上面的长度界，至多加入 $n$ 次就得到 $W$ 的一组基。若恰有 $n$ 个向量，扩充成 $V$ 的基时已不能再加任何向量，故 $W=V$。反方向显然。
:::

::: example {#ex-la-extend-polynomials title="把两个多项式扩充为一组基"}
在 $P_2\left(\RR\right)$ 中，从 $1+t,1-t$ 出发。它们已经能表示 $1$ 和 $t$，却不能产生非零二次项。添入 $t^2$ 就得到一组基。若添入 $2+t$，它可以由前两项表示，张成空间没有变大。
:::

对于有限维子空间 $U,W$，先取交空间的基，分别扩充为两边的基。把公共部分只写一次，合起来就能张成 $U+W$。若这些向量的线性组合为零，移项后，$U$ 一侧新增向量的组合也在 $W$ 中，因此属于交空间。由 $U$ 的基线性无关，这部分系数全为零。剩余系数再由 $W$ 的基确定为零。数一数就得到

$$
\begin{aligned}
\dim\left(U+W\right)
&=\dim U+\dim W\\
&\quad-\dim\left(U\cap W\right).
\end{aligned}
$$ {#eq-la-dimension-sum}

::: example {#exa-la-matrix-spaces title="矩阵子空间和的维数"}

设 $M=\RR^{3\times3}$，记对称矩阵空间为 $\mathbb S^3$，上三角矩阵空间为 $U$。两者各由主对角线及其上方的六个元素确定。它们的交由所有对角矩阵构成，维数为 $3$，所以

$$
\begin{aligned}
\dim\left(\mathbb S^3+U\right)&=6+6-3\\
&=9=\dim M.
\end{aligned}
$$ {numbered=false}

由 @ref(cor-la-subspace-basis)，它们的和就是 $M$。也能直接构造分解。给定 $A$，取对称矩阵 $S$，使其严格下三角部分与 $A$ 相同，则 $A-S\in U$。任选 $S$ 的对角元都可以，所以分解不唯一。

它们的并却不对加法封闭。记 $E_{ij}$ 为仅第 $\left(i,j\right)$ 元为 $1$、其余为零的矩阵。$E_{12}+E_{21}$ 对称，$E_{12}$ 上三角，两者相加得到的 $2E_{12}+E_{21}$ 不属于其中任一空间。
:::

## 有限维与无限维 {#sec-la-finite-dimensions}

例如，$\RR^3$ 的标准基为 $\mathbf{e}_1 = \left(1, 0, 0\right)^{\mathsf{T}}$、$\mathbf{e}_2 = \left(0, 1, 0\right)^{\mathsf{T}}$、$\mathbf{e}_3 = \left(0, 0, 1\right)^{\mathsf{T}}$。常见向量空间的维数归纳于 @ref(tab-la-space-dims)。

::: table {#tab-la-space-dims caption="常见实向量空间及其维数"}
| **向量空间** | **维数** |
| --- | --- |
| 坐标空间 $\RR^n$ | $n$ |
| 实矩阵空间 $\RR^{m \times n}$ | $mn$ |
| 次数不超过 $n$ 的实多项式空间 $P_n$ | $n + 1$ |
| $n \times n$ 实对称矩阵空间 $\mathbb{S}^n$ | $n\left(n + 1\right) / 2$ |
| 闭区间连续函数空间 $C\left(\left[0, 1\right]\right)$ | 无限维 |
:::

若不存在有限生成组，就称空间为无限维。对每个 $n$，连续函数空间都含有 $1,t,\ldots,t^n$ 这 $n+1$ 个线性无关的函数。若它们的组合在 $[0,1]$ 恒为零，对应多项式有无穷多个根，只能是零多项式。由 @ref(thm-la-extend-basis) 证明中的长度界，连续函数空间不可能由有限个向量张成。一般空间的哈梅尔基与选择公理的关系见 @ref(math-foundations::ex-sets-hamel-basis)。

::: remark
学过微分方程后，可以再看一个有限维的例子。实方程 $y''+y=0$ 的全体实解由 $\cos t,\sin t$ 张成，两者的初值 $\left(y\left(0\right),y'\left(0\right)\right)$ 分别为 $\left(1,0\right)$ 和 $\left(0,1\right)$，所以解空间是二维的。若允许复值解和复系数，也可选 $\mathrm e^{\mathrm i t},\mathrm e^{-\mathrm i t}$ 为复基。
:::

::: exercise {#ex-la-coordinate-order title="基向量次序与坐标"}
在有序基 $\left(1-t,1+t,t^2\right)$ 下写出 $3+t-2t^2$ 的坐标。
:::

::: solution {fold="closed"}
$3+t=\left(1-t\right)+2\left(1+t\right)$，所以坐标为 $\left(1,2,-2\right)^{\mathsf T}$。交换基向量次序时，对应的系数也要交换。
:::
