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

**第二章的秩**　原式已写成一个纯张量且 $T_{111}=3\ne0$，故 CP 秩为 $1$。沿第一模式展开时，每一列都形如 $b_j c_k a$，列空间由 $a$ 张成。同理，另两种展开的列空间分别由 $b,c$ 张成。三个因子都非零，所以 Tucker 秩为 $\left(1,1,1\right)$。
:::

::: exercise {#ex-la-122 title="爱因斯坦求和记号"}
设 $\mathbf{A} \in \RR^{3 \times 4},\; \mathbf{B} \in \RR^{4 \times 5},\; T \in \RR^{2 \times 3 \times 4},\; \mathbf{W} \in \RR^{4 \times 6}$，分别说明以下 `einsum` 运算的数学含义及输出形状：

1. `einsum("ik,kj->ij", A, B)`；
2. `einsum("ij,ij->", A, A)`；
3. `einsum("ijk,kl->ijl", T, W)`；
4. `einsum("ijk->j", T)`；
5. `einsum("ijk->kji", T)`。
:::

::: solution {fold="closed"}
依次为：

1. 矩阵乘法，形状 $\left(3, 5\right)$；
2. 弗罗贝尼乌斯范数平方，标量；
3. 第三轴与矩阵缩并，形状 $\left(2, 3, 6\right)$；
4. 对第 1、3 轴求和，形状 $\left(3,\right)$；
5. 轴顺序反转，形状 $\left(4, 3, 2\right)$。
:::

::: exercise {#ex-la-123 title="张量缩并"}
设三阶数组 $T_{ijk} = i + j + k$（$i, j, k \in \left\{1, 2\right\}$），计算 $\displaystyle v_k = \sum_{i=1}^2 T_{iik}$ 与 $\displaystyle s = \sum_{i,j,k=1}^2 T_{ijk}$，并说明两次运算输出的阶数。
:::

::: solution {fold="closed"}
$\mathbf{v} = \left(8, 10\right)^{\mathsf{T}}$（1 阶向量），$s = 36$（0 阶标量）。
:::

::: exercise {#ex-la-124 title="对角三阶张量的秩与 Tucker 分解"}
定义 $\mathcal{T} = \mathbf{e}_1 \otimes \mathbf{e}_1 \otimes \mathbf{e}_1 + \mathbf{e}_2 \otimes \mathbf{e}_2 \otimes \mathbf{e}_2$（$\mathbf{e}_1, \mathbf{e}_2$ 为 $\RR^2$ 标准基）。写出其非零元素、CP 秩与 Tucker 秩，并构造一个精确的 Tucker 分解。
:::

::: solution {fold="closed"}
非零元素仅 $T_{111} = T_{222} = 1$；CP 秩为 $2$，Tucker 秩为 $\left(2, 2, 2\right)$（任一模式展开矩阵均为 $2 \times 4$ 满行秩矩阵，给出下界 $2$）；精确 Tucker 分解可取核心张量 $\mathcal{G} = \mathcal{T}$ 且三个因子矩阵均为 $\mathbf{I}_2$。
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
