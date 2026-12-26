---
id: ch-la-bases
title: "基、维数与坐标"
---

# 基、维数与坐标

要用一组数表示向量，只有“都能表示”还不够。例如 $3u$ 可以写成 $3u+0(2u)$，也可以写成 $u+1(2u)$。同一个向量有两套数字，接收者就不能从向量唯一恢复原来的数字。

## 表示存在且唯一 {#sec-la-bases}

线性无关意味着向量组中没有任何向量是冗余的（即无法被其余向量线性表出），而张成整个空间意味着向量组足以覆盖全部元素。同时具备“无冗余”与“全覆盖”双重品质的向量组便构成空间的坐标系。

::: definition {#def-la-basis-dim title="基与维数"}
若向量组 $\mathcal{B} = \left\{\mathbf{v}_1, \dots, \mathbf{v}_n\right\} \subseteq V$ 既线性无关又满足 $\Span\left(\mathcal{B}\right) = V$，则称 $\mathcal{B}$ 为 $V$ 的一组基（Basis）。有限维向量空间中任意一组基所含向量的个数是唯一不变的，称为 $V$ 的维数（Dimension），记作 $\dim\left(V\right) = n$（约定零空间 $\left\{\mathbf{0}\right\}$ 的维数为 $0$）。
:::

::: example {#ex-la-basis-choice title="替换第二列，能否得到一组基？"}
记 $\mathbf u=\left(1,2\right)^{\mathsf T}$，$\mathbf v=\left(-2,1\right)^{\mathsf T}$。向量 $\mathbf u,2\mathbf u$ 只能张成一条直线。改用 $\mathbf u,\mathbf v$，要把任意 $\left(a,b\right)^{\mathsf T}$ 写成 $s\mathbf u+t\mathbf v$，就要解

$$
\begin{aligned}
s-2t&=a,\\
2s+t&=b.
\end{aligned}
$$ {numbered=false}

消元得 $s=\left(a+2b\right)/5$、$t=\left(b-2a\right)/5$。每个目标都有解，说明能张成平面。零向量只有 $s=t=0$ 这一组解，说明线性无关。以后记这组有序基为 $\mathcal B=\left(\mathbf u,\mathbf v\right)$。
:::

固定基向量的**次序**以后，若 $v=\sum_j c_j b_j$，就把系数列 $[v]_{\mathcal B}=(c_1,\ldots,c_n)^{\mathsf T}$ 称为坐标。张成性保证表示存在。两种表示相减得到零，线性无关保证它们逐项相同。

::: example {#ex-la-poly-coordinates title="同一个多项式有两套坐标"}
取 $p(t)=3+t$。在有序基 $(1,t)$ 下坐标为 $(3,1)^{\mathsf T}$。由 @ref(ex-la-function-pointwise) 的计算，在 $(1+t,1-t)$ 下坐标是 $(2,1)^{\mathsf T}$。两个系数列不同，代入 $t=2$ 都得到 $5$。
:::

取 @ref(ex-la-basis-choice) 中的 $u=(1,2)$ 和 $v=(-2,1)$。向量 $w=u+v$ 在标准基下的坐标是 $(-1,3)^{\mathsf T}$，在 $(u,v)$ 下的坐标是 $(1,1)^{\mathsf T}$。

![同一个向量在标准基下沿横轴负一步、纵轴三步，在新基下沿两个方向各一步](../assets/figures/la-coordinates.svg) {#fig-la-coordinates caption="两图中绿色箭头的起点和终点相同。左图用水平与竖直方向分解，右图沿平行四边形的两条边分解。"}

若在同一空间 $V$ 上切换坐标系，设新基向量在旧基下的坐标依次排成可逆过渡矩阵 $\mathbf{P} = \left[[b_1]_{\mathrm{old}},\ldots,[b_n]_{\mathrm{old}}\right]$，则同一向量的旧坐标与新坐标满足

$$
\left[\mathbf{v}\right]_{\mathrm{old}} = \mathbf{P} \left[\mathbf{v}\right]_{\mathrm{new}}, \qquad \left[\mathbf{v}\right]_{\mathrm{new}} = \mathbf{P}^{-1} \left[\mathbf{v}\right]_{\mathrm{old}}.
$$ {numbered=false}

读这个等式时从右往左看。新坐标是各列的权重，乘以 $\mathbf P$ 就把这些列按权重加起来。反过来，把旧坐标换成新坐标要解方程，等价于左乘 $\mathbf P^{-1}$。

## 怎样从一部分方向补成基 {#sec-la-extension}

::: theorem {#thm-la-extend-basis title="有限维空间的基扩充与维数"}
若 $V$ 由有限个向量张成，则任意线性无关组都能扩充成一组基，且任意两组基的长度相同。
:::

::: proof
从一组含 $m$ 个向量的生成组出发，依次插入已知无关组的向量。把下一个待插入的向量写成当前生成组的线性组合，其中至少一个尚未替换的旧向量系数非零，否则新向量会被已插入的向量表示。解出这个旧向量，再用新向量替换它，张成空间保持不变。这就是施泰尼茨交换法。

每次都消耗一个旧位置，无关组最多有 $m$ 项。替换完毕后，依次检查剩下的旧向量，只保留不能由已保留向量表示的项。最后一组向量既无关又张成 $V$。把两组基轮流作为无关组和生成组，得到长度彼此不超过对方，故相等。
:::

::: example {#ex-la-extend-polynomials title="把两个多项式扩充为一组基"}
在 $P_2(\RR)$ 中，从 $1+t,1-t$ 出发。它们已经能表示 $1$ 和 $t$，却不能产生非零二次项。添入 $t^2$ 就得到一组基。若添入 $2+t$，它可以由前两项表示，张成空间没有变大。
:::

对于有限维子空间 $U,W$，先取交空间的基，分别扩充为两边的基。把公共部分只写一次，合起来就能张成 $U+W$。若这些向量的线性组合为零，移项后，$U$ 一侧新增向量的组合也在 $W$ 中，因此属于交空间。由 $U$ 的基线性无关，这部分系数全为零。剩余系数再由 $W$ 的基确定为零。数一数就得到

$$
\dim(U+W)=\dim U+\dim W-\dim(U\cap W).
$$ {#eq-la-dimension-sum}

::: example {#exa-la-matrix-spaces title="两个六维矩阵空间的和为什么只有九维？"}

考虑 $3 \times 3$ 实矩阵空间 $M = \RR^{3 \times 3}$（$\dim\left(M\right) = 9$）及其两个子空间——对称矩阵空间 $\mathbb{S}^3$（由主对角线 $3$ 个自由度与上三角 $3$ 个自由度决定，$\dim\left(\mathbb{S}^3\right) = 6$）与上三角矩阵空间 $U$（$\dim\left(U\right) = 6$）。二者的交 $\mathbb{S}^3 \cap U$ 是对角矩阵空间 $D$（$\dim\left(D\right) = 3$）；而任意矩阵 $\mathbf{A} \in M$ 均可拆为对称矩阵与上三角矩阵之和（令对称阵下三角与 $\mathbf{A}$ 匹配、由对称性补齐上三角，剩余差值必为上三角阵），故 $\mathbb{S}^3 + U = M$（$\dim = 9$）。恰好验证了格拉斯曼维数公式：$\dim\left(\mathbb{S}^3\right) + \dim\left(U\right) = 6 + 6 = 3 + 9 = \dim\left(\mathbb{S}^3 \cap U\right) + \dim\left(\mathbb{S}^3 + U\right)$。须注意两个子空间的并 $\mathbb{S}^3 \cup U$ 对加法不封闭，并非子空间。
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
学过微分方程后，可以再看一个有限维的例子。实方程 $y''+y=0$ 的全体实解由 $\cos t,\sin t$ 张成，两者的初值 $(y(0),y'(0))$ 分别为 $(1,0)$ 和 $(0,1)$，所以解空间是二维的。若允许复值解和复系数，也可选 $\mathrm e^{\mathrm i t},\mathrm e^{-\mathrm i t}$ 为复基。
:::

::: exercise {#ex-la-coordinate-order title="交换次序会怎样？"}
在有序基 $(1-t,1+t,t^2)$ 下写出 $3+t-2t^2$ 的坐标。
:::

::: solution {fold="closed"}
$3+t=(1-t)+2(1+t)$，所以坐标为 $(1,2,-2)^{\mathsf T}$。交换基向量次序时，对应的系数也要交换。
:::
