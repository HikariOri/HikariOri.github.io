---
id: ch-tensor-contractions
title: "缩并与张量分解"
---

# 缩并与张量分解

把一张方阵的对角元相加，得到的数在换基后会变吗？若方阵表示线性算子，这个数就是算子的迹。若它记录两个向量的坐标乘积，@ref(exa-tensor-metric) 已经算出，同一个张量在两组基下的对角元之和分别是 $1$ 和 $-6$。

要解释这个差别，先要看每个指标表示什么。再把这些指标写成数组的轴，就能读懂 `einsum` 的求和规则。最后把同一个三阶数组沿不同的轴展开，研究每种展开的矩阵秩能告诉我们多少关于张量分解的信息。

## 从对偶配对到缩并 {#sec-tensor-contraction}

### 指标的个数与取值范围

::: definition {#def-la-tensor-intro title="张量的阶数与数组形状"}
沿用 @ref(def-la-pq-tensor) 的约定。一个 $\left(p,q\right)$ 型张量的**阶数**（order）为 $p+q$。选定基与对偶基后，表示一个分量需要 $p$ 个上标和 $q$ 个下标。每个指标对应数组的一条**轴**（axis），把各轴的长度按次序列出，就得到数组的**形状**（shape）。

更一般地，若各因子来自不同的有限维空间，轴长也可以不同。张量积中每个因子贡献一条轴，其长度等于该因子的维数。
:::

::: table {#tab-la-tensor-orders caption="确定一个分量需要几个指标"}
| 对象 | 阶数 | 坐标数组的形状 |
| --- | --- | --- |
| 标量 $a$ | $0$ | 没有轴，记作 `()` |
| 向量 $x^i$ | $1$ | $\left(n,\right)$ |
| 线性映射 $A^i{}_j$ | $2$ | $\left(m,n\right)$ |
| 三阶张量 $S^{ij}{}_k$ | $3$ | $\left(m,n,p\right)$ |
| 有 $d$ 个因子的张量积中的元素 | $d$ | $\left(n_1,\ldots,n_d\right)$ |
:::

例如，$5\times5$ 单位矩阵有两条轴，作为线性算子是二阶张量。它有 $25$ 个矩阵元，所在的矩阵空间维数为 $25$，而矩阵本身的秩为 $5$。阶数、各轴长度、空间维数和秩分别回答不同的问题。

### 一个上标和一个下标为何可以消去

先回到 @ref(eq-tensor-pair-invariant)。在有限维空间 $V$ 中取向量 $u$ 和协向量 $\omega\in V^*$。映射 $\left(u,\omega\right)\mapsto\omega\left(u\right)$ 对两个位置分别线性。由 @ref(prop-la-tensor-universal)，它唯一地确定一个线性映射

$$
\begin{aligned}
C\colon V\otimes V^*&\to F,\\
u\otimes\omega&\mapsto\omega\left(u\right).
\end{aligned}
$$ {#eq-tensor-evaluation}

设 $e_i,e^j$ 为基向量与对偶基向量。因为 $C\left(e_i\otimes e^j\right)=\delta^j_i$，把 $C$ 作用于一个 $\left(1,1\right)$ 型张量时，只有两个指标相同的项留下来。若其矩阵为 $A$，便得到

$$
C\left(A\right)=\sum_i A^i{}_i=\tr\left(A\right).
$$ {numbered=false}

因此迹在换基后不变。它来自求值映射，而求值映射的定义没有选取任何基。

::: definition {#def-tensor-contraction title="张量缩并"}
在一个张量积里选出一对因子 $V$ 和 $V^*$。对纯张量，将这两个位置上的向量与协向量配对，把所得标量乘到其余因子的张量积上，并保持其余因子的顺序。把这个规则线性延拓到整个张量积，所得运算称为这两个位置上的**缩并**（contraction）。
:::

上述规则对各输入分别线性，依次使用张量积的泛性质便能保证延拓存在且唯一。每缩并一对指标，阶数降低 $2$。例如，对 $\left(2,1\right)$ 型张量 $S$，缩并第二个向量位置与协向量位置得到向量 $z$，其坐标为

$$
z^i=\sum_j S^{ij}{}_j.
$$ {#eq-tensor-free-index}

固定 $i$ 后对 $j$ 求和。结果仍需要 $i$ 来标记分量，故称 $i$ 为**自由指标**（free index）。求和完毕后 $j$ 不再出现，称为**哑指标**（dummy index）。把同一项中两处 $j$ 同时改成一个未使用的字母，结果不变。

**爱因斯坦求和约定**（Einstein summation convention）把一个单项式中恰好出现两次、一次在上一次在下的配对指标的求和号省去。例如，$A^i{}_j x^j$ 表示 $\displaystyle\sum_j A^i{}_j x^j$。它先把算子与向量组成三阶张量，再缩并一个下标和一个上标，留下向量指标 $i$。相加的各项必须有相同的自由指标及对应的位置。

::: exercise {#ex-tensor-two-pairs title="缩并哪一对指标"}
取 $S=u\otimes v\otimes\omega$，其中 $u,v\in V$，$\omega\in V^*$。分别把 $\omega$ 与 $u$、$v$ 配对，结果一定相同吗？

**提示**　取 $u=e_1,v=e_2,\omega=e^1$，用对偶基的定义检验。
:::

::: solution {fold="closed"}
第一种结果是 $\omega\left(u\right)v$，第二种是 $\omega\left(v\right)u$。在提示的例子中，它们分别为 $e_2$ 和零向量。两个结果属于同一空间，具体取值取决于缩并的位置。
:::

### 两个向量怎样配对

仅凭两个位置的轴长相同，无法指定一个把两个向量送到标量的双线性形式。若给实向量空间配备内积，就可以先把一个向量变成协向量，再按 @ref(eq-tensor-evaluation) 配对。在一组基下，设内积的格拉姆矩阵为 $G$，两向量的坐标列为 $x,y$。则

$$
\left\langle u,v\right\rangle=x^{\mathsf T}Gy.
$$ {numbered=false}

在标准正交基下 $G=I$，此时才可以对任意两个向量直接按对应坐标相乘求和。对 @ref(exa-tensor-shear) 的斜基，坐标和格拉姆矩阵分别为

$$
\begin{aligned}
x'&=\left(-1,2\right)^{\mathsf T},\\
y'&=\left(4,-1\right)^{\mathsf T},\\
G'&=\begin{bmatrix}1&1\\1&2\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

直接把两列对应相乘求和得到 $-4-2=-6$。先把 $y'$ 转成协向量行 $\left(y'\right)^{\mathsf T}G'=\left(3,2\right)$，再作用于 $x'$，就得到 $-3+4=1$。在程序里，数组的形状不会告诉我们需不需要乘 $G'$。

## 用数组计算求和与轴置换 {#sec-tensor-einsum}

### 先读输出，再读输入

下文用下标表示数组位置，不用下标的高低区分向量与协向量。除非另有说明，数组取实数值，数学下标从 $1$ 开始，NumPy 下标从 $0$ 开始。

本章采用 NumPy 的显式输出写法，例如 `np.einsum("ik,kj->ij", A, B)`。对于不含省略号、同名轴等长的情形，可按下面三步理解 [NumPy 的 einsum 文档](https://numpy.org/doc/stable/reference/generated/numpy.einsum.html)。

1. **读输出**　箭头右边的字母依次指定输出轴。右边为空时，结果为标量。
2. **对齐输入**　给每个字母指定一个取值。同一字母在所有位置上取同一个值。若一个数组内部有重复字母，就只取这些轴上对应的对角位置。
3. **乘积求和**　把各输入指定位置的元素相乘，再对所有没有出现在输出中的字母求和。保留在输出中的字母即使出现多次也不求和。

例如，`ii->i` 选出对角线，`ii->` 还要把对角元相加。反过来，`ij->i` 中的 $j$ 只出现一次，仍须对它求和。由此可见，只数输入中字母出现的次数会漏掉一些情形。

::: table {#tab-la-einsum caption="显式输出写法中的保留轴与求和轴"}
| 指标串 | 运算 |
| --- | --- |
| `i,i->` | 对应相乘后求和 |
| `i,j->ij` | 外积矩阵 |
| `ik,kj->ij` | 矩阵乘法 |
| `bik,bkj->bij` | 分批做矩阵乘法 |
| `ii->i` | 取对角线 |
| `ii->` | 矩阵的迹 |
| `ijk,k->ij` | 切片加权求和 |
| `ijk,kl->ijl` | 沿第三轴线性组合 |
| `ijk->kji` | 反转轴的次序 |
:::

对复数组，`i,i->` 仍按给定元素直接相乘。要计算本卷约定的复内积，需对第二个输入取共轭。

### 用同一组切片核对结果

::: example {#ex-la-contract title="两个切片按权重合成一个矩阵"}
设 $T$ 的形状为 $\left(2,2,2\right)$。固定第三个指标 $k$，得到第 $k$ 张切片 $M_k$，即 $\left(M_k\right)_{ij}=T_{ijk}$。取

$$
\begin{aligned}
M_1&=\begin{bmatrix}1&2\\3&4\end{bmatrix},\\
M_2&=\begin{bmatrix}0&1\\1&0\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

给两张切片的权重分别为 $2,-1$。写成 `ijk,k->ij`，每个输出元素只使用两张切片中同一位置的两个数，

$$
Y_{ij}=\sum_{k=1}^2 T_{ijk}w_k.
$$ {#eq-tensor-slice-sum}

例如右上角为 $Y_{12}=2\cdot2-1=3$。对所有位置做相同运算，就得到

$$
Y=2M_1-M_2=\begin{bmatrix}2&3\\5&8\end{bmatrix}.
$$ {numbered=false}
:::

![两张切片的右上角分别取值 2 和 1，按权重 2 和负 1 相加后得到 3，交换输出轴后这个数位于左下角](../assets/figures/fig-tensor-slices.svg) {#fig-tensor-slices caption="框出同一项从输入到输出的位置。权重决定求和的结果，输出轴的次序决定这个数放在哪里。"}

把输出改成 `ijk,k->ji`，$k$ 仍是求和指标。原来的 $Y_{12}$ 现在放在第 $2$ 行第 $1$ 列。两次输出的形状都是 $\left(2,2\right)$，但右上角和左下角的值不同。实验中应核对分量，单看形状无法发现这个差别。

若用 `np.stack([M1, M2], axis=2)` 组装数组，切片编号在最后一轴。若省去 `axis=2`，它在第一轴，相应的指标串应改为 `kij,k->ij`。这一轴的长度仍为 $2$，也容易被忽略。

::: exercise {#ex-tensor-index title="交换输出指标"}
若 $A$ 为 $2\times3$ 矩阵，$B$ 为 $3\times4$ 矩阵，求和 $\displaystyle\sum_j A_{ij}B_{jk}$ 按 $k,i$ 排列后得到什么矩阵？写出指标串和输出形状。

**提示**　先固定 $k,i$，看这个和对应于 $AB$ 的哪个位置。
:::

::: solution {fold="closed"}
指标串为 `ij,jk->ki`。输出第 $k$ 行第 $i$ 列是 $\left(AB\right)_{ik}$，所以得到 $\left(AB\right)^{\mathsf T}$，形状为 $\left(4,2\right)$。交换输出轴没有改变两矩阵相乘的次序。这里 $BA$ 甚至没有定义。
:::

::: exercise {#ex-tensor-batch title="重复出现的批次指标"}
设 $A,B$ 的形状分别为 $\left(5,2,3\right)$ 和 $\left(5,3,4\right)$。比较 `bik,bkj->bij` 与 `bik,bkj->ij` 的结果，写出两者的关系。

**提示**　对照两条输出中是否保留 $b$。
:::

::: solution {fold="closed"}
第一条保留 $b$，对 $k$ 求和，得到形状为 $\left(5,2,4\right)$ 的数组 $C$。第二条对 $b,k$ 都求和，得到形状为 $\left(2,4\right)$ 的矩阵 $D$，其中 $D_{ij}=\displaystyle\sum_{b=1}^5 C_{bij}$。
:::

### 展开矩阵和模式乘积

把某一条轴称为一个**模式**（mode）。对 $I\times J\times K$ 的数组 $T$，把第一个指标作为行号，把其余两个指标按顺序合并成列号，就得到**第一模式展开**（mode-1 unfolding）$T_{\left(1\right)}$。本章约定，剩下的轴保持原先的次序，靠右的指标变化较快。例如 $\left(j,k\right)$ 的列号为 $\left(j-1\right)K+k$。按这个约定，三种展开的形状分别为

$$
I\times JK,\qquad J\times IK,\qquad K\times IJ.
$$ {numbered=false}

在 @ref(ex-la-contract) 中，第三模式展开把每张切片按行读出，放到对应的一行，

$$
T_{\left(3\right)}=\begin{bmatrix}1&2&3&4\\0&1&1&0\end{bmatrix}.
$$ {numbered=false}

左乘权重行 $\left(2,-1\right)$ 得到 $\left(2,3,5,8\right)$，按相同顺序排回去就得到 $Y$。其他教材也可能采用不同列序。只要排列规则一致，改变列序相当于右乘置换矩阵，不改变秩。

若把一行权重换成 $L$ 行，排成矩阵 $U\in\RR^{L\times K}$，每行产生一个新切片。这个运算称为**第三模式乘积**（mode-3 product），记为 $Z=T\times_3 U$。它的形状为 $\left(I,J,L\right)$，并且

$$
\begin{aligned}
Z_{ij\ell}&=\sum_{k=1}^K T_{ijk}U_{\ell k},\\
Z_{\left(3\right)}&=UT_{\left(3\right)}.
\end{aligned}
$$ {#eq-tensor-mode-product}

第二式只需比较第 $\ell$ 行中对应于 $\left(i,j\right)$ 的分量。对于任意阶的数组，第 $n$ 模式乘积同样满足 $Z_{\left(n\right)}=UT_{\left(n\right)}$，其他轴的长度保持不变。注意 @ref(tab-la-einsum) 的 `ijk,kl->ijl` 把权重排成了列。若第二个输入为 $W$，对应的模式乘积矩阵就是 $W^{\mathsf T}$。

轴置换只调整各个指标的次序。重塑（reshape）按既定的读写顺序重新分组，广播（broadcasting）让相容形状的数组可以逐项运算。这些操作都需要另行说明各条轴的数学含义，才能判断其结果在换基时怎样变化。

## 张量秩与张量分解 {#sec-tensor-decomp}

### 需要多少个纯张量

以下讨论实数域上的三阶张量。在各个因子中选定基后，用数组 $T\in\RR^{I\times J\times K}$ 表示张量。给定三个坐标列 $a,b,c$，纯张量的每个分量都是 $a_i b_j c_k$。若三个向量都非零，称这个纯张量为秩一张量。

::: definition {#def-tensor-cp title="CP 分解与 CP 秩"}
把 $T$ 写成若干个秩一张量之和，称为 **CP 分解**（CANDECOMP/PARAFAC decomposition），

$$
T=\sum_{s=1}^R a_s\otimes b_s\otimes c_s.
$$ {#eq-la-cp-decomp}

精确表示 $T$ 所需的最小项数称为 **CP 秩**（CP rank），记为 $r_{\mathrm{CP}}\left(T\right)$。零张量允许用空和表示，秩为 $0$。
:::

把每个非零分量乘以对应的张量积基向量并相加，就得到一种有限表示，所以最小项数存在。写出 $R$ 项分解只能说明秩至多是 $R$。要证明这些项不能再少，可以借助展开矩阵。

::: proposition {#prop-tensor-rank-bound title="展开矩阵给出 CP 秩的下界"}
设 $r_n=\rank T_{\left(n\right)}$，其中 $n=1,2,3$。则

$$
\max\left\{r_1,r_2,r_3\right\}\le r_{\mathrm{CP}}\left(T\right).
$$ {numbered=false}
:::

::: proof
取一个 $R$ 项的 CP 分解。第一模式展开中，由 $\left(j,k\right)$ 指定的列为

$$
\sum_{s=1}^R \left(b_s\right)_j\left(c_s\right)_k a_s.
$$ {numbered=false}

该列属于 $a_1,\ldots,a_R$ 张成的空间，因此 $r_1\le R$。另两种展开的列分别落在第二组、第三组因子张成的空间中，同理 $r_2,r_3\le R$。取项数最少的分解就得到结论。
:::

::: example {#exa-tensor-three-slices title="三张切片只需两行独立数据"}
在 @ref(ex-la-contract) 的两张切片之后添上第三张 $M_3=2M_1-M_2$，组成形状为 $\left(2,2,3\right)$ 的数组 $X$。第三模式展开为

$$
X_{\left(3\right)}=
\begin{bmatrix}
1&2&3&4\\
0&1&1&0\\
2&3&5&8
\end{bmatrix}.
$$ {numbered=false}

前两行线性无关，第三行是它们的线性组合，因此 $r_3=2$。又因为 $M_1$ 的行列式是 $-2$，在前两种展开中，只取 $k=1$ 对应的列就分别得到 $M_1$ 和 $M_1^{\mathsf T}$。两种展开都只有两行，所以 $r_1=r_2=2$。由此可以断定 $X$ 至少需要两项，能否用两项还须另证，下面从两张切片的线性组合入手。
:::

::: exercise {#ex-tensor-rank-two title="怎样把上下界合起来"}
设 $a_1,a_2$ 是 $\RR^2$ 中两个线性无关的向量，$e_1,e_2$ 是标准基。求下列张量的 CP 秩，

$$
\begin{aligned}
T={}&a_1\otimes e_1\otimes e_1\\
&+a_2\otimes e_2\otimes e_2.
\end{aligned}
$$ {numbered=false}

**提示**　将第一个指标排为行号，找出两列线性无关的列向量。
:::

::: solution {fold="closed"}
给定表示说明 CP 秩至多为 $2$。第一模式展开的四列依次为 $a_1,0,0,a_2$，矩阵秩为 $2$。由 @ref(prop-tensor-rank-bound) 可得相反方向的不等式，所以 CP 秩恰为 $2$。
:::

这个例子还可以求出 CP 秩的确切值。要让两项够用，可以在 $M_1,M_2$ 张成的空间里找两个线性无关的秩一矩阵。考察

$$
\begin{aligned}
&\det\left(M_1+tM_2\right)\\
&=4-\left(2+t\right)\left(3+t\right)\\
&=-t^2-5t-2.
\end{aligned}
$$ {numbered=false}

判别式为 $17$，所以有两个不同的实根 $t_1,t_2$。对应的矩阵 $R_i=M_1+t_i M_2$ 行列式都为零，左上角都为 $1$，故秩均为一。它们的右上角不同，不可能成比例。于是 $R_1,R_2$ 是原切片空间的一组基。

把三张切片分别写成 $M_k=c_kR_1+d_kR_2$。若 $R_i=a_ib_i^{\mathsf T}$，将两列系数分别记为 $c,d$，就得到

$$
X=a_1\otimes b_1\otimes c+a_2\otimes b_2\otimes d.
$$ {numbered=false}

上下界相等，所以 $X$ 的 CP 秩为 $2$。后面还会用同样的方法说明，有些切片空间找不到两张线性无关的秩一矩阵。

### 每个模式需要多少个基向量

CP 分解给每项配一个三元组 $\left(a_s,b_s,c_s\right)$。若分别在三个模式中选取若干向量，并允许任意组合这三组向量，就得到另一种表示 [@kolda-bader-tensors]。

::: definition {#def-tensor-tucker title="Tucker 分解与多线性秩"}
设矩阵 $A,B,C$ 分别有 $I,J,K$ 行，列数分别为 $s_1,s_2,s_3$。取形状为 $\left(s_1,s_2,s_3\right)$ 的核心数组 $G$。等式

$$
T=G\times_1 A\times_2 B\times_3 C
$$ {#eq-la-tucker-decomp}

称为一个 **Tucker 分解**（Tucker decomposition）。三个模式展开矩阵的秩组成的有序三元组 $\left(r_1,r_2,r_3\right)$ 称为 **Tucker 秩**，也称**多线性秩**（multilinear rank）。
:::

依次使用 @ref(eq-tensor-mode-product)，就能把上式写成分量的形式，

$$
T_{ijk}=\sum_{a,b,c}G_{abc}A_{ia}B_{jb}C_{kc}.
$$ {#eq-tensor-tucker-entry}

因子矩阵的列数由分解的写法决定，可能大于对应的展开秩。例如直接取三个单位矩阵和 $G=T$，总能得到精确分解。下面说明在什么意义下，展开秩给出了最小尺寸。

::: theorem {#thm-tensor-tucker-size title="精确 Tucker 分解的最小核心尺寸"}
设 $T\ne0$。任一精确 Tucker 分解都有 $s_n\ge r_n$，且存在一个分解能在三个模式上同时取得等号。
:::

::: proof
**下界**　固定 $j,k$。由 @ref(eq-tensor-tucker-entry)，第一模式展开的相应列是 $A$ 的各列的线性组合。因此 $r_1\le\rank A\le s_1$。对另外两个模式作同样的论证。

**构造**　分别取三个展开矩阵列空间的标准正交基，把基向量排成 $A,B,C$ 的各列。这样 $A$ 恰有 $r_1$ 列，$B,C$ 分别有 $r_2,r_3$ 列。用转置矩阵取坐标，令

$$
G=T\times_1 A^{\mathsf T}
\times_2 B^{\mathsf T}\times_3 C^{\mathsf T}.
$$ {numbered=false}

再按 @ref(eq-la-tucker-decomp) 还原。不同模式上的乘积可以交换次序，因为它们对不同的指标作有限求和。同一模式上的两次乘积则按矩阵乘法合并。因此在第一个模式上，还原的作用是左乘 $AA^{\mathsf T}$。这是到 $T_{\left(1\right)}$ 列空间上的正交投影，保留该矩阵的每一列。另两次投影也各自保留原张量，故三次投影的复合仍得到 $T$。
:::

零张量的三个展开秩都是零。若采用只允许正轴长的数组表示，取一个全零核心也能表示它，核心的实际形状不必等于秩三元组。

回到 @ref(exa-tensor-three-slices)，保留前两张切片作核心 $G$，第一、第二模式取单位矩阵，第三模式取

$$
C=\begin{bmatrix}1&0\\0&1\\2&-1\end{bmatrix}.
$$ {numbered=false}

第一、二行分别选出 $M_1,M_2$，第三行生成 $2M_1-M_2$。所以 $X=G\times_3 C$。核心形状为 $\left(2,2,2\right)$，三条轴的长度都已达到下界。这里仅说明精确表示所需的核心尺寸。计算存储量时还要计入因子矩阵。

::: exercise {#ex-tensor-core-size title="能否只留一张核心切片"}
在上例中，若允许任意改变前两个因子矩阵，能否用形状为 $\left(2,2,1\right)$ 的核心精确还原 $X$？若只要输出 $M_3$ 这一张切片，能否用一行权重从 $M_1,M_2$ 得到？

**提示**　区分同时生成三张切片和只计算一种线性组合。
:::

::: solution {fold="closed"}
不能用第三轴长度为 $1$ 的核心还原整个 $X$，因为第三模式展开的秩为 $2$。这样的核心只能让所有输出切片都是同一张矩阵的倍数。但只生成一张 $M_3$ 时，直接取权重行 $\left(2,-1\right)$ 即可。
:::

### 三种展开秩能否确定 CP 秩

::: example {#exa-tensor-rank-gap title="每种展开的秩都是二，CP 秩却是三"}
取 $\RR^2$ 的标准基 $e_1,e_2$，考察

$$
\begin{aligned}
W={}&e_2\otimes e_1\otimes e_1\\
&+e_1\otimes e_2\otimes e_1\\
&+e_1\otimes e_1\otimes e_2.
\end{aligned}
$$ {numbered=false}

非零分量是 $W_{211}=W_{121}=W_{112}=1$。沿第三轴切分，得到

$$
\begin{aligned}
N_1&=\begin{bmatrix}0&1\\1&0\end{bmatrix},\\
N_2&=\begin{bmatrix}1&0\\0&0\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

两张切片线性无关，所以第三模式展开的秩为 $2$。交换任意两个指标都不改变 $W$，另外两个展开的秩也都是 $2$。

**为什么两项不够**　若有两项 CP 分解，每一项在不同切片上都是同一个秩一矩阵的倍数。因此 $N_1,N_2$ 都在这两个秩一矩阵张成的空间里。由于 $N_1,N_2$ 线性无关，这两个秩一矩阵必须线性无关，而且它们张成的空间恰好等于两张切片张成的空间。

但是任一切片的线性组合都形如

$$
aN_1+bN_2=\begin{bmatrix}b&a\\a&0\end{bmatrix}.
$$ {numbered=false}

行列式为 $-a^2$。要使秩为一，只能取 $a=0$ 且 $b\ne0$。于是这个空间中所有秩一矩阵都是 $N_2$ 的倍数，不可能找到两个线性无关的秩一矩阵。两项分解因此不成立。最初的三项分解给出上界，故 $W$ 的 CP 秩为 $3$。
:::

把这个例子与 @ref(ex-la-124) 的对角张量比较。两者形状相同，多线性秩都是 $\left(2,2,2\right)$，但对角张量只需两项。展开秩给出的下界有时不能达到。更一般地，给定有理数分量的三阶张量，求它在实数域上的 CP 秩是 NP 难问题，证明见 Hillar 与 Lim 的定理 8.2 [@hillar-lim-tensor]。

## 精确分解与低秩近似 {#sec-tensor-approximation}

### 误差能趋于零却无法达到零

衡量实数组之间的误差时，用弗罗贝尼乌斯范数，即全部分量的平方和再开平方。对于实矩阵，截断奇异值分解给出指定秩上界下的最佳近似。对三阶张量，即使只要求 CP 秩不超过 $2$，最小误差也可能取不到 [@desilva-lim-tensor]。

仍取 @ref(exa-tensor-rank-gap) 的 $W$。对实数 $t\ne0$，令 $u_t=e_1+te_2$，并记

$$
W_t=\frac{u_t^{\otimes3}-e_1^{\otimes3}}{t}.
$$ {numbered=false}

每个 $W_t$ 至多需要两项。展开分子，常数项相消，恰含一个 $e_2$ 的三项除以 $t$ 后正好是 $W$。余下三项的系数为 $t$，最后一项的系数为 $t^2$。这四项的非零位置各不相同，所以

$$
\left\lVert W_t-W\right\rVert_F^2=3t^2+t^4.
$$ {#eq-tensor-rank-limit}

当 $t$ 趋于零时，误差也趋于零。若存在最佳近似，其误差只能为零，于是它必须等于 $W$。这与 $W$ 的 CP 秩为 $3$ 矛盾。这里出现了两个不同的问题，一是能否任意逼近，二是能否用指定项数精确表示。

### 截断各模式的奇异向量

对每个模式展开做奇异值分解，用左奇异向量作为该模式的正交基，再把张量投影到这些基下得到核心，这种构造称为**高阶奇异值分解**（HOSVD）。若每个模式保留所有非零奇异值对应的左奇异向量，就回到 @ref(thm-tensor-tucker-size) 的精确构造。若分别只保留前 $s_1,s_2,s_3$ 个左奇异向量，则称为截断 HOSVD [@delathauwer-hosvd]。

逐个模式选出的子空间未必合起来给出最小误差。以 $W$ 为例，每种模式展开的两行都正交，行的平方范数依次为 $2$ 和 $1$。所以每个模式只保留第一左奇异向量时，保留的都是 $e_1$ 张成的直线。由于 $W_{111}=0$，投影得到零张量，误差平方为 $3$。若改用 $e_2,e_1,e_1$ 分别张成三条直线，至少能保留 $W_{211}$，误差平方降到 $2$。

**高阶正交迭代**（HOOI）每次固定其余模式的子空间，将张量投影到这些子空间，再更新当前模式的主左奇异子空间。这样每次更新都考虑了其他模式已经作出的选择。迭代停止时仍需报告重构误差，不能由停止条件推断已得到全局最优解 [@delathauwer-approx]。

### 更多轴时怎样组织计算

**张量列分解**（tensor train，TT）把多个核心排成一条链。以四阶数组为例，对每个外部指标固定一张矩阵切片，可以写成

$$
T_{ijkl}=G_1\left(i\right)G_2\left(j\right)G_3\left(k\right)G_4\left(l\right).
$$ {numbered=false}

四个因子的尺寸依次是 $1\times r_1$、$r_1\times r_2$、$r_2\times r_3$、$r_3\times1$。乘积是一个 $1\times1$ 矩阵，取其唯一元素即可。矩阵乘法对三条相邻的内部指标求和，外部指标 $i,j,k,l$ 保留。内部轴长是这种表示的连接维数，逐处达到最小值时给出 TT 秩 [@oseledets-tt]。

若每条外部轴的长度均为 $n$，三条内部轴长度均为 $r$，则四个核心共存储 $2nr+2nr^2$ 个数。原数组有 $n^4$ 个分量。是否节省空间要看所需的 $r$ 有多大。把链换成更一般的连接方式就得到其他张量网络（tensor network）。

::: exercise {#ex-tensor-tt-storage title="连接维数对存储量的影响"}
取 $n=10$。分别计算 $r=3$ 和 $r=30$ 时四个核心的存储量。仅从表示的形状能否判断重构是否精确？

**提示**　两端的核心各有一条内部轴，中间的核心各有两条。
:::

::: solution {fold="closed"}
当 $r=3$ 时，共有 $60+180=240$ 个数。当 $r=30$ 时，共有 $600+18000=18600$ 个数，已超过原来的 $10000$ 个数。后一种表示允许冗余的内部维数。要判断是否精确，仍需比较重构分量和原数组，或证明重构等式。
:::

在力学中，线性弹性关系给出一个四阶张量的例子。在三维欧氏空间的正交单位基下，若 $\varepsilon$ 为小应变张量，$\sigma$ 为应力张量，分量关系写成

$$
\sigma_{ij}=\sum_{k,l=1}^3 C_{ijkl}\varepsilon_{kl}.
$$ {numbered=false}

固定 $i,j$ 就选定要计算的应力分量，$k,l$ 遍历输入的应变分量。读这条公式时，先由选定的基和配对解释为何可以这样求和，再由自由指标确定输出的两条轴。这也正是本章从对偶配对走到数组计算的顺序。
