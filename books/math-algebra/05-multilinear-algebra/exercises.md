---
id: ch-tensor-exercises
title: "张量习题与解答"
---

# 张量习题与解答

## 张量积、缩并与分解

在 @ref(sec-la-tensors) 后先做 @ref(ex-la-121) 的分量与切片，再用 @ref(ex-la-125) 核对换基。读完第二章的 @ref(eq-la-cp-decomp) 和 @ref(eq-la-tucker-decomp) 后，再回到第一题判断两种秩。数组下标按位置编号，从 $1$ 开始。

::: exercise {#ex-la-121 title="三阶张量的分量、切片与秩"}
在 $\RR^2$ 的标准基下，取三个向量的坐标列为

$$
\begin{aligned}
a&=\left(1,2\right)^{\mathsf T},\\
b&=\left(3,4\right)^{\mathsf T},\\
c&=\left(1,-1\right)^{\mathsf T}.
\end{aligned}
$$ {numbered=false}

令 $T=a\otimes b\otimes c$。写出全部八个分量，按第三个指标切成两个矩阵，并给出数组形状和张量阶数。学习第二章后，再求 CP 秩和 Tucker 秩。

**提示**　固定第三个指标 $k$，先算 $ab^{\mathsf T}$，再看第 $k$ 个坐标 $c_k$ 如何作用于整张矩阵。判断秩时，分别考虑纯张量的项数和各模式展开矩阵的秩。
:::

::: solution {fold="closed"}
**分量与切片**　每个分量为 $T_{ijk}=a_i b_j c_k$。固定 $k$，以 $i$ 为行号、$j$ 为列号，记相应切片为 $M_k$。因为 $c_1=1,c_2=-1$，八个分量依次排成

$$
\begin{aligned}
M_1&=\begin{bmatrix}3&4\\6&8\end{bmatrix},\\
M_2&=\begin{bmatrix}-3&-4\\-6&-8\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

例如 $T_{212}=2\cdot3\cdot\left(-1\right)=-6$，在第二张矩阵的第二行第一列。三个指标各取两个值，形状为 $\left(2,2,2\right)$，阶数为 $3$。切片的张数由第三个轴的长度决定。

**第二章的秩**　题目已给出一个纯张量表示，所以 CP 秩至多为 $1$。又有 $T_{111}=3\ne0$，故 CP 秩恰为 $1$。

第一模式展开的每一列都形如 $b_j c_k a$，其中至少有一个系数非零，故列空间恰为 $a$ 张成的直线。另两种展开的列空间分别为 $b,c$ 张成的直线。三个展开矩阵的秩都是 $1$，因此 Tucker 秩为 $\left(1,1,1\right)$。取三个因子矩阵分别为列 $a,b,c$，核心只含一个元素 $1$，就得到精确的 Tucker 分解。
:::

::: exercise {#ex-la-122 title="读出求和轴与输出形状"}
设实矩阵 $A,B,W$ 的形状依次为 $\left(3,4\right)$、$\left(4,5\right)$、$\left(4,6\right)$，实数组 $T$ 的形状为 $\left(2,3,4\right)$。写出下列 `einsum` 运算的分量公式和输出形状，指出哪些运算只改变了轴的次序。

1. `einsum("ik,kj->ij", A, B)`
2. `einsum("ij,ij->", A, A)`
3. `einsum("ijk,kl->ijl", T, W)`
4. `einsum("ijk->j", T)`
5. `einsum("ijk->kji", T)`

**提示**　用 @ref(tab-la-einsum) 的规则先读箭头右边。第四式和第五式左边相同，比较它们留下了哪些指标。
:::

::: solution {fold="closed"}
**第一式**　有 $C_{ij}=\displaystyle\sum_{k=1}^4 A_{ik}B_{kj}$，得到矩阵 $AB$，形状为 $\left(3,5\right)$。

**第二式**　输出没有自由指标，结果是标量 $\displaystyle\sum_{i,j}A_{ij}^2$，即 $A$ 的弗罗贝尼乌斯范数平方，形状为 `()`。

**第三式**　对 $k$ 求和，保留 $i,j,\ell$。对应的分量为

$$
Z_{ij\ell}=\sum_{k=1}^4 T_{ijk}W_{k\ell}.
$$ {numbered=false}

输出形状为 $\left(2,3,6\right)$。若采用 @ref(eq-tensor-mode-product) 的记法，第三模式乘积使用的矩阵是 $W^{\mathsf T}$。

**第四式**　只有 $j$ 留下，故 $v_j=\displaystyle\sum_{i=1}^2\sum_{k=1}^4 T_{ijk}$。结果是一维数组，形状为 $\left(3,\right)$。这里 $i,k$ 都只在输入中出现一次，仍要参与求和。

**第五式**　每个输入指标均保留，故 $Y_{kji}=T_{ijk}$，形状为 $\left(4,3,2\right)$。只有这一式单纯置换了轴。
:::

::: exercise {#ex-la-123 title="逐片取迹与全部元素求和"}
设三阶数组 $T_{ijk}=i+j+k$，其中 $i,j,k$ 都取 $1,2$。分别求

$$
\begin{aligned}
v_k&=\sum_{i=1}^2 T_{iik},\\
s&=\sum_{i,j,k=1}^2 T_{ijk}.
\end{aligned}
$$ {numbered=false}

写出两者的阶数和 `einsum` 指标串。将 $v$ 的两个分量相加能否得到 $s$？

**提示**　固定 $k$ 后先写出两张矩阵，比较对角元的和与全部元素的和。
:::

::: solution {fold="closed"}
按第三个指标切分，得到

$$
\begin{aligned}
M_1&=\begin{bmatrix}3&4\\4&5\end{bmatrix},\\
M_2&=\begin{bmatrix}4&5\\5&6\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

第一式是 `iik->k`。两张切片上的对角元之和分别为 $3+5=8$ 和 $4+6=10$。所以 $v=\left(8,10\right)^{\mathsf T}$，阶数为 $1$。

第二式是 `ijk->`。两张切片全部元素之和分别为 $16,20$，因此 $s=36$，阶数为 $0$。只加 $v$ 的两个分量得 $18$，漏掉了所有 $i\ne j$ 的位置。第二式没有要求两个指标相等。
:::

::: exercise {#ex-la-124 title="对角三阶张量的秩与 Tucker 分解"}
设 $e_1,e_2$ 是 $\RR^2$ 的标准基。令

$$
D=e_1^{\otimes3}+e_2^{\otimes3}.
$$ {numbered=false}

写出所有非零分量，求 CP 秩和 Tucker 秩，并构造一个精确的 Tucker 分解。与 @ref(exa-tensor-rank-gap) 比较，哪些秩相等？

**提示**　先由给出的纯张量项数得到上界，再按正文的列序写出一个模式展开。交换指标会改变 $D$ 吗？
:::

::: solution {fold="closed"}
只有 $D_{111}=D_{222}=1$ 非零。由两项表示可知 CP 秩至多为 $2$。第一模式展开为

$$
D_{\left(1\right)}=\begin{bmatrix}1&0&0&0\\0&0&0&1\end{bmatrix}.
$$ {numbered=false}

两行线性无关，所以 @ref(prop-tensor-rank-bound) 给出下界 $2$，CP 秩恰为 $2$。由于 $D$ 在任意轴置换下不变，三个模式展开的秩都是 $2$，故 Tucker 秩为 $\left(2,2,2\right)$。

取核心 $G=D$，三个因子矩阵都取 $I_2$。每个模式乘积都保持相应的坐标不变，得到精确分解。由 @ref(thm-tensor-tucker-size)，不能再缩短核心的任何一条轴。正文中的 $W$ 具有相同的 Tucker 秩，但 CP 秩为 $3$。
:::

::: exercise {#ex-la-125 title="向量、协向量与算子的两次换基"}
设 $\RR^2$ 的旧基为标准基。向量的旧坐标列 $x$、协向量的旧坐标行 $w$ 与线性算子的旧矩阵 $A$ 为

$$
\begin{aligned}
x&=\left(4,9\right)^{\mathsf T},\\
w&=\left(1,2\right),\\
A&=\begin{bmatrix}1&2\\3&4\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

分别以 $D=\diag\left(2,3\right)$ 和 @ref(exa-tensor-shear) 的 $P$ 为过渡矩阵，各自从标准基出发。求两组新基下的坐标列、坐标行和算子矩阵，验证配对值不变，并用同一个输入核对算子输出。

**提示**　若过渡矩阵为 $S$，则 $S$ 的列是新基向量的旧坐标。先由 $x=Sx'$ 求 $x'$。检验算子时，将 $A'x'$ 送回旧坐标。
:::

::: solution {fold="closed"}
**标准基**　配对值为 $wx=4+18=22$，算子输出为 $Ax=\left(22,48\right)^{\mathsf T}$。这两个结果可作为验算依据。

**伸缩基**　按 @ref(tab-la-tensor-types) 分别计算，得

$$
\begin{aligned}
D^{-1}x&=\left(2,3\right)^{\mathsf T},\\
wD&=\left(2,6\right),\\
D^{-1}AD&=\begin{bmatrix}1&3\\2&4\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

配对值为 $2\cdot2+6\cdot3=22$。新矩阵作用于新坐标列得到 $\left(11,16\right)^{\mathsf T}$，左乘 $D$ 恢复 $\left(22,48\right)^{\mathsf T}$。

**斜基**　改用 $P$，仍从原来的 $x,w,A$ 出发。先算 $AP$，第二列变为原矩阵两列之和。再左乘 $P^{-1}$，从第一行减去第二行，得到

$$
\begin{aligned}
P^{-1}x&=\left(-5,9\right)^{\mathsf T},\\
wP&=\left(1,3\right),\\
P^{-1}AP&=\begin{bmatrix}-2&-4\\3&7\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

配对值为 $-5+3\cdot9=22$。新矩阵作用于 $\left(-5,9\right)^{\mathsf T}$ 得到 $\left(-26,48\right)^{\mathsf T}$，左乘 $P$ 又恢复 $\left(22,48\right)^{\mathsf T}$。两次换基中，向量的坐标都变了，表示的向量没有改变。
:::
