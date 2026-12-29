---
id: ch-ma-exercises
title: "矩阵分析综合习题与参考答案"
---

# 矩阵分析综合习题与参考答案

## 综合习题 {#sec-ma-exercises}

前面的基础题按矩阵结构和分析方法编排，最后一组练习讨论条件数、广义特征值和跨学科应用。矩阵求导见 @ref(ch-mc-exercises)，数值算法见 @ref(math-numerical-analysis::ex-ma-121)。

### 矩阵运算与分块消元（复习）

先用 @ref(sec-la-matrix-ops, text="矩阵乘法") 和 @ref(sec-la-determinants, text="行列式与可逆性") 解前四题。做 @ref(ex-ma-4) 时，注意右上块两侧的乘法次序，@ref(ex-ma-19) 还要用到这个公式。

::: exercise {#ex-ma-1 title="矩阵基本运算"}
设

$$
 A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}, \qquad
     B = \begin{bmatrix} 2 & -1 \\ 0 & 3 \end{bmatrix}.
$$ {numbered=false}

完成下列计算。

1. $A + B$ 与 $2 A - 3 B$；
2. $A B$ 与 $B A$；
3. $A^2$ 与 $B^2$；
4. $\left( A + B\right)^2$ 与 $A^2 + 2 A B + B^2$；
5. 交换子 $\left[ A, B\right] = A B - B A$，并解释矩阵乘法为何通常不满足交换律。
:::

::: solution {fold="closed"}
加减和数乘逐项计算。乘法则取左矩阵的行与右矩阵的列配对。例如 $\left(AB\right)_{12}=-1+6=5$，而 $\left(BA\right)_{12}=4-4=0$。各项结果为

$$
\begin{aligned}
A+B&=\begin{bmatrix}3&1\\3&7\end{bmatrix},\\
2A-3B&=\begin{bmatrix}-4&7\\6&-1\end{bmatrix},\\
AB&=\begin{bmatrix}2&5\\6&9\end{bmatrix},\\
BA&=\begin{bmatrix}-1&0\\9&12\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

$$
\begin{aligned}
A^2&=\begin{bmatrix}7&10\\15&22\end{bmatrix},\\
B^2&=\begin{bmatrix}4&-5\\0&9\end{bmatrix},\\
\left(A+B\right)^2&=\begin{bmatrix}12&10\\30&52\end{bmatrix},\\
A^2+2AB+B^2&=\begin{bmatrix}15&15\\27&49\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

最后一式减去上一式，差恰为交换子 $AB-BA=\begin{bmatrix}3&5\\-3&-3\end{bmatrix}$。例如对 $e_2$，先做 $B$ 再做 $A$ 得 $\left(5,9\right)^{\mathsf T}$，交换次序得 $\left(0,12\right)^{\mathsf T}$。这说明线性映射的复合一般不可交换。
:::

::: exercise {#ex-ma-2 title="迹与行列式"}
设

$$
 A = \begin{bmatrix}
      2 & 1 & 0 \\
      1 & 3 & 2 \\
      0 & 2 & 4
    \end{bmatrix}.
$$ {numbered=false}

求下列各项。

1. $\tr\left( A\right)$；
2. $\det\left( A\right)$；
3. $A^{-1}$；
4. $\tr\left( A^2\right)$；
5. $\det\left( A^3\right)$ 与 $\det\left(2 A\right)$。
:::

::: solution {fold="closed"}
主对角元之和为 $9$。沿首行展开，$\det A=2\left(12-4\right)-4=12$。因为 $A$ 对称，$\tr\left(A^2\right)$ 就是全部元素的平方和，等于 $4+9+16+2\left(1+4\right)=39$。再由乘积律与齐次性，$\det\left(A^3\right)=12^3=1728$，$\det\left(2A\right)=2^3\cdot12=96$。首行的代数余子式为 $8,-4,2$，给出伴随矩阵的第一列。其余两列同理，得

$$
 A^{-1} = \frac{1}{12}\begin{bmatrix} 8 & -4 & 2 \\ -4 & 8 & -4 \\ 2 & -4 & 5 \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-ma-3 title="矩阵秩与参数"}
设 $t\in\CC$（包括实参数情形），令

$$
 A\left(t\right) = \begin{bmatrix}
      1 & 1 & 1 \\
      1 & t & 1 \\
      1 & 1 & t
    \end{bmatrix}.
$$ {numbered=false}

1. 求 $\det\left( A\left(t\right)\right)$；
2. 讨论不同 $t$ 下矩阵的秩；
3. 确定矩阵可逆的条件；
4. 当矩阵不可逆时，求其零空间的一组基底。
:::

::: solution {fold="closed"}
第二、三行分别减去第一行，得到对角元为 $1,t-1,t-1$ 的上三角阵，故 $\det A\left(t\right)=\left(t-1\right)^2$。当 $t\ne1$ 时秩为 $3$，矩阵可逆。当 $t=1$ 时原矩阵三行相同，消元后只有第一行非零，秩为 $1$，齐次方程只要求 $x_1=-x_2-x_3$。令 $\left(x_2,x_3\right)$ 依次取 $\left(1,0\right)$ 和 $\left(0,1\right)$，得到零空间的基 $\left(-1,1,0\right)^{\mathsf T}$ 和 $\left(-1,0,1\right)^{\mathsf T}$。
:::

::: exercise {#ex-ma-4 title="分块矩阵运算"}
设

$$
 M = \begin{bmatrix}  A &  B \\  0 &  D \end{bmatrix},
$$ {numbered=false}

其中 $A, D$ 为可逆方阵。

1. 推导 $M^{-1}$ 的分块表达式；
2. 证明 $\det\left( M\right) = \det\left( A\right)\det\left( D\right)$；
3. 求 $M^2$；
4. 推导 $M^k$（$k \in \NN^+$）的一般表达式。
:::

::: solution {fold="closed"}
解分块方程 $M\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}u\\v\end{bmatrix}$。先得 $y=D^{-1}v$，再由 $Ax=u-By$ 求 $x$，故

$$
M^{-1}=\begin{bmatrix}
A^{-1}&-A^{-1}BD^{-1}\\0&D^{-1}
\end{bmatrix}.
$$ {numbered=false}

设 $A,D$ 分别为 $m,n$ 阶方阵。在行列式的置换展开中，非零项的后 $n$ 行只能从 $D$ 中选元，恰好用完最后 $n$ 列。前 $m$ 行便只能从 $A$ 中选元。两组指标之间没有逆序，置换的符号等于两个块内置换的符号之积。因此 $\det M=\det A\det D$，这一步无需可逆性。直接相乘得

$$
M^2=\begin{bmatrix}A^2&AB+BD\\0&D^2\end{bmatrix}.
$$ {numbered=false}

一般地，记 $M^k$ 的右上块为 $X_k$。右乘 $M$ 得 $X_{k+1}=A^kB+X_kD$。由 $X_1=B$ 出发，每次将已有各项右乘 $D$，再加上新项 $A^kB$，归纳得

$$
\begin{aligned}
M^k&=\begin{bmatrix}A^k&X_k\\0&D^k\end{bmatrix},\\
X_k&=\sum_{j=0}^{k-1}A^jBD^{k-1-j}.
\end{aligned}
$$ {numbered=false}
:::

### 迹的循环性、秩不等式与换基

从 @ref(prop-ma-trace) 和 @ref(thm-ma-sylvester-rank) 出发，区分换序后保持的量与可能改变的量。@ref(ex-ma-8) 用 @ref(tab-ma-equiv-transforms) 比较三种变换。

::: exercise {#ex-ma-5 title="矩阵迹恒等式"}
对乘积有定义且结果为方阵的实或复矩阵，证明下列恒等式。第三式中 $P$ 可逆。

$$
\begin{aligned}
\tr\left(AB\right)&=\tr\left(BA\right),\\
\tr\left(ABC\right)&=\tr\left(BCA\right),\\
\tr\left(P^{-1}AP\right)&=\tr A.
\end{aligned}
$$ {numbered=false}

若第二式中的 $A,B,C$ 依次为 $2\times3$、$3\times4$、$4\times2$ 矩阵，写出三个循环乘积的阶数，并判断 $ACB$ 是否有定义。再举例说明 $\tr\left(ABC\right)$ 与 $\tr\left(ACB\right)$ 可以不同，并证明不存在正阶实或复方阵 $A,B$ 满足 $AB-BA=I$。
:::

::: solution {fold="closed"}
第一式两端分别按行、按列对 $a_{ij}b_{ji}$ 求和，总和相同。对第二式把 $BC$ 合为一个因子，应用第一式。对第三式循环移动 $P^{-1}$ 并约去 $PP^{-1}$。

指定尺寸下，$BC$ 是 $3\times2$ 矩阵，故 $ABC$ 和 $BCA$ 分别为二阶、三阶方阵。同理 $CAB$ 是四阶方阵。$A$ 的列数为 $3$，$C$ 的行数为 $4$，所以 $ACB$ 无定义。

要让两种次序都能相乘而迹不同，可选 @ref(ex-ma-1) 中的 $A,B$，再取 $C=\diag\left(1,0\right)$。$ABC$ 的迹是 $AB$ 的左上元 $2$，而 $ACB$ 的迹等于 $BAC$ 的迹，即 $BA$ 的左上元 $-1$。

若 $AB-BA=I_n$，两端取迹得 $0=n$，与 $n\ge1$ 矛盾。
:::

::: exercise {#ex-ma-6 title="秩不等式"}
记 $r_X=\rank X$。对可相乘的矩阵证明第一式，对同型矩阵证明第二式。

$$
\begin{aligned}
r_{AB}&\le\min\left(r_A,r_B\right),\\
\left\lvert r_A-r_B\right\rvert&\le r_{A+B}\le r_A+r_B.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
乘积的像 $A\left(\im B\right)$ 包含于 $\im A$，维数也不超过 $\dim\im B$。又 $\im\left(A+B\right)\subseteq\im A+\im B$，故 $r_{A+B}\le r_A+r_B$。把 $A=\left(A+B\right)-B$ 代回这一上界，得 $r_A-r_B\le r_{A+B}$。交换 $A,B$ 即得另一方向。
:::

::: exercise {#ex-ma-7 title="Sylvester 秩不等式"}
设 $A\in\RR^{m\times n}$，$B\in\RR^{n\times p}$，记 $r_X=\rank X$。利用线性映射、零空间及秩–零度定理证明

$$
r_{AB}\ge r_A+r_B-n,
$$ {numbered=false}

并分别构造达到乘积秩上界与下界的具体矩阵实例。
:::

::: solution {fold="closed"}
把 $A$ 限制在 $\im B$ 上，限制映射的核为 $\im B\cap\ker A$。其维数不超过 $n-r_A$，故 $r_{AB}\ge r_B-\left(n-r_A\right)$。

固定 $A=\diag\left(1,0\right)$，比较两个秩一的 $B$。取 $B=A$ 时 $AB=A$，秩达到上界 $1$。取 $B=\diag\left(0,1\right)$ 时 $\im B=\ker A$，乘积为零，秩达到下界 $0$。
:::

::: exercise {#ex-ma-8 title="矩阵等价、相似与合同"}
在实数域上，设

$$
\begin{aligned}
A&=\diag\left(1,-2\right),\\
B&=\diag\left(2,-3\right),\\
C&=\diag\left(-2,1\right).
\end{aligned}
$$ {numbered=false}

1. 判断 $A, B$ 是否等价；
2. 判断 $A, B$ 是否相似；
3. 判断 $A, B$ 是否合同，并构造相应的可逆矩阵；
4. 判断 $A, C$ 是否正交相似；
5. 总结等价、相似与合同三种变换分别保持哪些矩阵性质。
:::

::: solution {fold="closed"}
取 $L=\diag\left(2,3/2\right)$，则 $LA=B$，故二者等价。两者的特征值不同，故不相似。要使 $P^{\mathsf T}AP=B$，只需把两个坐标分别放大 $\sqrt{2}$ 和 $\sqrt{3/2}$ 倍，即取

$$
P=\diag\left(\sqrt{2},\sqrt{3/2}\right).
$$ {numbered=false}

因此 $A,B$ 合同。交换两条坐标轴的矩阵 $Q=\begin{bmatrix}0&1\\1&0\end{bmatrix}$ 满足 $Q^{\mathsf T}Q=I$ 和 $Q^{\mathsf T}AQ=C$，故 $A,C$ 正交相似。

等价保持秩。相似还保持特征值、迹、行列式与若尔当结构。合同保持秩，对实对称矩阵还保持正、负、零特征值的个数，见 @ref(ex-la-70)。本题中 $A,B$ 的这三个数依次为 $1,1,0$。
:::

### 特殊矩阵的判别与分解

用 @ref(tab-ma-special-matrices) 检验矩阵等式。正定性可直接考察非零向量上二次型的符号，见 @ref(tab-ma-definiteness)。

::: exercise {#ex-ma-9 title="特殊矩阵分类"}
逐一判断下列矩阵是否对称、反对称、埃尔米特、反埃尔米特、正交（限实矩阵）、酉、正规、幂等或幂零。对埃尔米特矩阵，再判断正定性。

$$
\begin{aligned}
A&=\begin{bmatrix}1&2\\2&3\end{bmatrix},\quad
B=\begin{bmatrix}0&-1\\1&0\end{bmatrix},\\
C&=\begin{bmatrix}1&0\\0&0\end{bmatrix},\quad
D=\begin{bmatrix}0&1\\0&0\end{bmatrix},\\
E&=\begin{bmatrix}1&\mathrm i\\-\mathrm i&2\end{bmatrix}.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
- $A$ 实对称，故也为埃尔米特矩阵和正规矩阵。因 $\det A=-1$，两个特征值异号，故不定。
- $B^{\mathsf T}=-B$ 且 $B^2=-I$，故反对称、反埃尔米特、正交、酉且正规。
- $C$ 为实对称的正交投影，故埃尔米特、正规、幂等且半正定。它有零特征值。
- $D^2=0$，故幂零。$DD^{\mathsf T}$ 和 $D^{\mathsf T}D$ 的对角元次序相反，故不正规。
- $E$ 为埃尔米特矩阵，因而正规。对 $x\in\CC^2$ 配方得

$$
x^{\mathrm H}Ex
=\left\lvert x_1+\mathrm i x_2\right\rvert^2
+\left\lvert x_2\right\rvert^2.
$$ {numbered=false}

两项同时为零要求 $x_2=x_1=0$，故 $E$ 正定。$A,E$ 的第一列都不是单位向量，故都不酉。它们均可逆且不等于单位阵，故既不幂等也不幂零。
:::

::: exercise {#ex-ma-10 title="对称与反对称分解"}
设

$$
 A = \begin{bmatrix}
      1 & 2 & 3 \\
      4 & 5 & 6 \\
      7 & 8 & 9
    \end{bmatrix}.
$$ {numbered=false}

1. 将其分解为 $A = S + K$，其中 $S$ 为对称矩阵，$K$ 为反对称矩阵；
2. 证明该分解唯一；
3. 证明任意实向量 $x$ 满足 $x^{\mathsf{T}} K x = 0$；
4. 证明 $x^{\mathsf{T}} A x = x^{\mathsf{T}} S x$。
:::

::: solution {fold="closed"}
$S = \frac{1}{2}\left( A + A^{\mathsf{T}}\right)$ 与 $K = \frac{1}{2}\left( A - A^{\mathsf{T}}\right)$ 分别为

$$
\begin{aligned}
S&=\begin{bmatrix}1&3&5\\3&5&7\\5&7&9\end{bmatrix},\\
K&=\begin{bmatrix}0&-1&-2\\1&0&-1\\2&1&0\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

若有两种分解，则 $D=S_1-S_2=K_2-K_1$ 同时对称且反对称。因此 $D$ 同时满足 $D^{\mathsf T}=D$ 与 $D^{\mathsf T}=-D$，故 $D=0$，分解唯一。又因标量转置不变，

$$
\begin{aligned}
x^{\mathsf T}Kx
&=x^{\mathsf T}K^{\mathsf T}x\\
&=-x^{\mathsf T}Kx.
\end{aligned}
$$ {numbered=false}

因此 $x^{\mathsf T}Kx=0$，代入分解便得 $x^{\mathsf T}Ax=x^{\mathsf T}Sx$。
:::

### 四个基本子空间与实正交投影（复习）

按 @ref(sec-la-four-worked, text="四个基本子空间的算例") 求基，再用 @ref(thm-la-projection) 和 @ref(thm-la-ols) 检验投影与残差。复数情形可对照 @ref(ex-ma-complex-projection)。

::: exercise {#ex-ma-11 title="四个基本子空间"}
设

$$
 A = \begin{bmatrix}
      1 & 2 & 3 \\
      2 & 4 & 6 \\
      1 & 1 & 1
    \end{bmatrix}.
$$ {numbered=false}

求下列各项。

1. 矩阵的秩；
2. 列空间 $\im\left( A\right)$；
3. 行空间 $\im\left( A^{\mathsf{T}}\right)$；
4. 零空间 $\ker\left( A\right)$；
5. 左零空间 $\ker\left( A^{\mathsf{T}}\right)$；
6. 验证四个基本子空间之间的正交关系。
:::

::: solution {fold="closed"}
第二行是首行的两倍，第一、三行独立，故秩为 $2$。第三列等于第二列的两倍减去第一列，前两列独立。由此可直接写出四组基。下表把列向量简记为有序三元组。

| 子空间 | 一组基中的向量 |
| --- | --- |
| 列空间 | $\left(1,2,1\right)$ 与 $\left(2,4,1\right)$ |
| 行空间 | $\left(1,2,3\right)$ 与 $\left(1,1,1\right)$ |
| 零空间 | $\left(1,-2,1\right)$ |
| 左零空间 | $\left(-2,1,0\right)$ |

零空间的基向量与两行的点积为 $1-4+3=0$、$1-2+1=0$。左零空间的基向量与两列的点积为 $-2+2=0$、$-4+4=0$。每对空间的维数之和为 $3$，故互为正交补。
:::

::: exercise {#ex-ma-12 title="正交投影矩阵"}
设 $v = \left(1, 2, 2\right)^{\mathsf{T}}$。

1. 求投影到 $\Span\left\{ v\right\}$ 的正交投影矩阵 $P$；
2. 求向量 $x = \left(3, 1, 2\right)^{\mathsf{T}}$ 的投影；
3. 求投影残差；
4. 验证 $P^2 = P$ 与 $P^{\mathsf{T}} = P$；
5. 求 $P$ 的特征值与秩。
:::

::: solution {fold="closed"}
由于 $v^{\mathsf T}v=v^{\mathsf T}x=9$，有

$$
P=\frac{vv^{\mathsf T}}9
=\frac19\begin{bmatrix}1&2&2\\2&4&4\\2&4&4\end{bmatrix}.
$$ {numbered=false}

因此 $Px=v$，残差为 $\left(2,-1,0\right)^{\mathsf T}$，与 $v$ 正交。外积是对称的，且 $\left(vv^{\mathsf T}\right)^2=9vv^{\mathsf T}$，故 $P^{\mathsf T}=P$、$P^2=P$。投影固定 $v$ 并消去其正交补，故特征值为 $1,0,0$，秩为 $1$。
:::

::: exercise {#ex-ma-13 title="子空间投影"}
设

$$
 A = \begin{bmatrix}
      1 & 0 \\
      1 & 1 \\
      0 & 1
    \end{bmatrix}.
$$ {numbered=false}

求投影到 $\im\left( A\right)$ 的正交投影矩阵 $P = A\left( A^{\mathsf{T}} A\right)^{-1} A^{\mathsf{T}}$，并进一步将 $b = \left(1, 2, 3\right)^{\mathsf{T}}$ 分解为 $b = b_{\parallel} + b_{\perp}$，其中 $b_{\parallel} \in \im\left( A\right)$，$b_{\perp} \in \ker\left( A^{\mathsf{T}}\right)$。
:::

::: solution {fold="closed"}
两列的长度平方都是 $2$，内积为 $1$。所以 $A^{\mathsf T}A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$，其逆为 $\frac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix}$。先求 $A\left(A^{\mathsf T}A\right)^{-1}$ 再乘 $A^{\mathsf T}$，得到

$$
 P = \frac{1}{3}\begin{bmatrix} 2 & 1 & -1 \\ 1 & 2 & 1 \\ -1 & 1 & 2 \end{bmatrix},
$$ {numbered=false}

由此 $b_\parallel=Pb=\frac13\left(1,8,7\right)^{\mathsf T}$，$b_\perp=b-Pb=\frac13\left(2,-2,2\right)^{\mathsf T}$。后者与 $A$ 的两列点积都为零，验证了 $A^{\mathsf T}b_\perp=0$。
:::

### 幂等性、正规性与同时对角化

用 @ref(prop-ma-orth-proj) 区分直和与正交直和。后两题用 @ref(thm-ma-normal-spectral) 选取特征基，最后一问还需考虑基不正交的情形。

::: exercise {#ex-ma-14 title="幂等矩阵理论"}
设实方阵 $P \in \RR^{n \times n}$ 满足 $P^2 = P$。证明下列结论。

1. $P$ 的特征值只能为 $0$ 或 $1$；
2. $P$ 一定可以对角化；
3. $\rank\left( P\right) = \tr\left( P\right)$；
4. $\RR^n = \im\left( P\right) \oplus \ker\left( P\right)$；
5. 当且仅当 $P = P^{\mathsf{T}}$ 时，上述直和为正交直和。
:::

::: solution {fold="closed"}
若 $Pv=\lambda v$ 且 $v\ne0$，则 $\lambda^2=\lambda$。任意 $x=Px+\left(I-P\right)x$，第二项属于核。像中的向量被 $P$ 固定，因此像与核的交只有零向量。将像与核的基拼接，得到特征基，矩阵形如 $\diag\left(I_r,0\right)$，所以秩与迹都等于 $r$。

正交性等价于对一切 $x,y$ 有 $\left(Px\right)^{\mathsf T}\left(I-P\right)y=0$，即 $P^{\mathsf T}=P^{\mathsf T}P$。右端对称，取转置即得 $P=P^{\mathsf T}$。反过来，若 $P=P^{\mathsf T}$，由幂等性便有 $P^{\mathsf T}\left(I-P\right)=0$。
:::

::: exercise {#ex-ma-15 title="正规矩阵理论"}
设 $A \in \CC^{n \times n}$ 为正规矩阵（$A^{\mathrm{H}} A = A A^{\mathrm{H}}$）。证明对任意 $x \in \CC^n$ 有 $\left\lVert A x \right\rVert_2 = \left\lVert A^{\mathrm{H}} x \right\rVert_2$，进而证明 $\ker\left( A\right) = \ker\left( A^{\mathrm{H}}\right)$；若 $A v = \lambda v$，证明 $A^{\mathrm{H}} v = \overline{\lambda} v$；最后说明正规矩阵的奇异值（适当排序后）为何等于其特征值的绝对值。
:::

::: solution {fold="closed"}
由正规性，

$$
\begin{aligned}
\left\lVert Ax\right\rVert_2^2
&=x^{\mathrm H}A^{\mathrm H}Ax\\
&=x^{\mathrm H}AA^{\mathrm H}x\\
&=\left\lVert A^{\mathrm H}x\right\rVert_2^2.
\end{aligned}
$$ {numbered=false}

两边取非负平方根即得等式。两个向量同时为零或同时非零，故两核相同。令 $T=A-\lambda I$。展开 $T^{\mathrm H}T$ 与 $TT^{\mathrm H}$，交叉项相同，两式之差为 $A^{\mathrm H}A-AA^{\mathrm H}=0$。所以 $T$ 也正规。若 $Tv=0$，则 $T^{\mathrm H}v=0$，即 $A^{\mathrm H}v=\overline{\lambda}v$。

由 @ref(thm-ma-normal-spectral) 写 $A=U\Lambda U^{\mathrm H}$。于是 $A^{\mathrm H}A=U\Lambda^{\mathrm H}\Lambda U^{\mathrm H}$。中间对角阵的对角元为 $\left\lvert\lambda_i\right\rvert^2$，取非负平方根再降序排列即得全部奇异值。
:::

::: exercise {#ex-ma-16 title="同时对角化"}
设 $A, B \in \CC^{n \times n}$ 均为埃尔米特矩阵。证明 $A B = B A$ 当且仅当存在酉矩阵 $U$，使得 $U^{\mathrm{H}} A U$ 与 $U^{\mathrm{H}} B U$ 同时为对角矩阵。若只假设 $A,B$ 在复数域上各自可对角化，交换性是否仍足以保证同时相似对角化？
:::

::: solution {fold="closed"}
**由交换性构造公共特征基**　若 $AB=BA$ 且 $Ax=\lambda x$，则 $A\left(Bx\right)=\lambda Bx$，所以 $B$ 保持 $A$ 的每个特征空间不变。在埃尔米特情形，每个限制算子仍满足内积中的自伴关系，在这些彼此正交的空间中分别取 $B$ 的标准正交特征基，拼成公共标准正交特征基。

**反向验证**　同一组基下两矩阵都为对角阵，故可交换。变回原基仍有 $AB=BA$。

**只假设可对角化**　仍能同时相似对角化。设 $W$ 为 $A$ 的一个特征空间，由于 $B$ 可对角化，存在分裂且无重根的多项式能消去 $B$，例如对各个不同特征值 $\mu$ 取因子 $t-\mu$ 的乘积。因为 $B$ 保持 $W$ 不变，该多项式也消去 $B$ 在 $W$ 上的限制。限制算子的极小多项式整除它，故也分裂且无重根。由 @ref(thm-la-minimal-poly)，限制算子仍可对角化。在各 $W$ 内取特征基，再用特征空间的直和分解拼接即可。此时公共特征基未必能取为标准正交基。例如取 @ref(exa-ma-oblique) 中的斜投影 $P$ 与单位阵。它们可交换且各自可对角化，但 $P$ 的像与核不正交。
:::

### 特征值与谱理论

先用 @ref(ex-ma-19) 和 @ref(ex-ma-24) 对照离散递推与连续系统。若只要判定稳定性，试像 @ref(ex-ma-21) 那样用圆盘定位。若要求出中间特征值，再看 @ref(thm-ma-courant-fischer) 对矩阵的要求。

::: exercise {#ex-ma-17 title="特征值与特征向量"}
设

$$
A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}.
$$ {numbered=false}

1. 求特征多项式；
2. 求所有特征值；
3. 求对应的特征向量；
4. 判断能否对角化；
5. 求 $A^{10}$。
:::

::: solution {fold="closed"}
由迹为 $7$、行列式为 $10$，得 $p_A\left(t\right)=t^2-7t+10=\left(t-5\right)\left(t-2\right)$。分别解 $\left(A-\lambda I\right)v=0$，首行给出 $v_2=\left(\lambda-4\right)v_1$。因此两组特征向量可分别取 $\left(1,1\right)^{\mathsf T}$ 和 $\left(1,-2\right)^{\mathsf T}$。特征值互异，故可对角化。令

$$
\begin{aligned}
P&=\begin{bmatrix}1&1\\1&-2\end{bmatrix},\\
P^{-1}&=\frac13\begin{bmatrix}2&1\\1&-1\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

记 $a=5^{10}$、$b=2^{10}$，则

$$
\begin{aligned}
A^{10}&=P\diag\left(a,b\right)P^{-1}\\
&=\frac13\begin{bmatrix}2a+b&a-b\\2a-2b&a+2b\end{bmatrix}.
\end{aligned}
$$ {numbered=false}
:::

::: exercise {#ex-ma-18 title="对称矩阵谱分解"}
设

$$
A = \begin{bmatrix}
2 & 1 & 0 \\
1 & 2 & 1 \\
0 & 1 & 2
\end{bmatrix}.
$$ {numbered=false}

求：

1. 所有特征值；
2. 标准正交特征向量；
3. 正交谱分解 $A = Q\Lambda Q^{\mathsf{T}}$；
4. $A^{-1}$；
5. $A^{100}$ 的谱分解表达式。
:::

::: solution {fold="closed"}
记 $s=t-2$，按首行展开得 $p_A\left(t\right)=s\left(s^2-2\right)$，所以特征值依次为 $2+\sqrt2,2,2-\sqrt2$。解特征方程时取首分量为 $1$，首行给出第二分量为 $s$，第二行给出第三分量为 $s^2-1$。代入三个根并单位化，得

$$
\begin{aligned}
q_1&=\tfrac12\left(1,\sqrt2,1\right)^{\mathsf T},\\
q_2&=\tfrac1{\sqrt2}\left(1,0,-1\right)^{\mathsf T},\\
q_3&=\tfrac12\left(1,-\sqrt2,1\right)^{\mathsf T}.
\end{aligned}
$$ {numbered=false}

令 $Q=\begin{bmatrix}q_1&q_2&q_3\end{bmatrix}$，$\Lambda$ 按上述次序排列特征值。三列两两正交，故 $A=Q\Lambda Q^{\mathsf T}$，$A^{100}=Q\Lambda^{100}Q^{\mathsf T}$。将特征值改取倒数得

$$
A^{-1}=\frac14\begin{bmatrix}3&-2&1\\-2&4&-2\\1&-2&3\end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-ma-19 title="矩阵谱半径"}
设

$$
A = \begin{bmatrix} 0.8 & 4 \\ 0 & 0.5 \end{bmatrix}.
$$ {numbered=false}

1. 求谱半径 $\rho\left(A\right)$；
2. 求 $A^k$ 的一般表达式；
3. 证明 $A^k \to 0$；
4. 计算 $\left\lVert A \right\rVert_\infty$；
5. 解释为什么即使矩阵范数大于 $1$，矩阵幂仍然可能收敛到零。
:::

::: solution {fold="closed"}
矩阵上三角，谱半径为 $0.8$。记 $a=0.8,b=0.5$。由 @ref(ex-ma-4)，对 $k\ge1$，右上角为

$$
4\sum_{j=0}^{k-1}a^jb^{k-1-j}
=4\frac{a^k-b^k}{a-b}.
$$ {numbered=false}

因此 $A^k$ 的对角元为 $a^k,b^k$，右上角为 $\frac{40}3\left(a^k-b^k\right)$，左下角为零，逐项都趋于零。最大绝对行和为 $4.8$，说明有输入能在一步内被放大。后续方向会变化，不能把每步的最大放大倍数当作同一输入的实际增长率。
:::

::: exercise {#ex-ma-20 title="瑞利商的极值"}
设

$$
\begin{aligned}
A&=\begin{bmatrix}5&2\\2&2\end{bmatrix},\\
R_A\left(x\right)&=\frac{x^{\mathsf T}Ax}{x^{\mathsf T}x},\quad 0\ne x\in\RR^2.
\end{aligned}
$$ {numbered=false}

1. 求瑞利商的最大值与最小值；
2. 求取得极值时的单位向量；
3. 令 $x = \left(\cos\theta, \sin\theta\right)^{\mathsf{T}}$，写出 $R_{ A}\left(\theta\right)$；
4. 利用拉格朗日乘子法重新推导结果。
:::

::: solution {fold="closed"}
对单位向量 $x=\left(\cos\theta,\sin\theta\right)^{\mathsf T}$，展开得

$$
R_A\left(x\right)=\frac72+\frac32\cos 2\theta+2\sin 2\theta.
$$ {numbered=false}

后两项的振幅为 $\sqrt{\left(3/2\right)^2+2^2}=5/2$，故最大值为 $6$，最小值为 $1$。

另取 $L=x^{\mathsf T}Ax-\lambda\left(x^{\mathsf T}x-1\right)$，对 $x$ 求梯度得 $2\left(Ax-\lambda x\right)=0$。特征方程 $\left(5-\lambda\right)\left(2-\lambda\right)-4=0$ 的两根是 $6,1$。沿相应的单位特征向量，瑞利商等于特征值。由第一行方程，取最大值的向量为 $\pm\left(2,1\right)^{\mathsf T}/\sqrt5$，取最小值的向量为 $\pm\left(1,-2\right)^{\mathsf T}/\sqrt5$。
:::

::: exercise {#ex-ma-21 title="Gershgorin 圆盘定理"}
设

$$
A = \begin{bmatrix}
5 & 1 & 0 \\
2 & 6 & 1 \\
0 & 1 & 4
\end{bmatrix}.
$$ {numbered=false}

1. 求三个 Gershgorin 圆盘的中心和半径；
2. 描述圆盘在复平面上的分布；
3. 不直接求特征值，判断 $A$ 是否可逆；
4. 判断系统 $\dot{ x} = - A x$ 是否渐近稳定。
:::

::: solution {fold="closed"}
三个行圆盘的圆心为 $5,6,4$，半径分别为 $1,3,1$。第一盘和第三盘都包含在第二盘内，因为相应的圆心距加半径分别为 $2,3$。三盘的并集就是以 $6$ 为圆心、半径为 $3$ 的闭圆盘，不能按每盘一个特征值来计数。

故每个特征值都满足 $\operatorname{Re}\lambda\ge3$。零不在谱中，因此 $A$ 可逆。$-A$ 的特征值实部至多为 $-3$，即 $\alpha\left(-A\right)\le-3$。即使出现非平凡的若尔当块，指数衰减也快于任何固定次幂的增长，故系统渐近稳定。
:::

::: exercise {#ex-ma-22 title="Courant–Fischer 定理"}
设 $A$ 为 $n$ 阶实对称矩阵，其特征值降序排列为 $\lambda_1 \geq \cdots \geq \lambda_n$。证明

$$
\lambda_k = \max_{\dim S = k} \min_{\substack{ x \in S \\ \left\lVert x \right\rVert_2 = 1}} x^{\mathsf{T}} A x,
$$ {numbered=false}

再设 $B$ 是同阶实对称矩阵。记 $A\succeq B$ 表示 $A-B$ 半正定，即每个实向量 $x$ 都满足 $x^{\mathsf T}\left(A-B\right)x\ge0$。利用上式证明 $A \succeq B \implies \lambda_k\left(A\right) \geq \lambda_k\left(B\right)$（$k = 1, \dots, n$）。
:::

::: solution {fold="closed"}
由 @ref(thm-la-spectral) 取按特征值降序排列的标准正交特征基 $q_i$。任意 $k$ 维空间 $S$ 与 $T=\Span\{q_k,\ldots,q_n\}$ 的维数之和为 $n+1$，故交中有单位向量。该向量只用 $T$ 的基向量展开，其二次型值是 $\lambda_k,\ldots,\lambda_n$ 的加权平均，至多为 $\lambda_k$。因此 $S$ 上的最小值不超过 $\lambda_k$。

取 $S=\Span\{q_1,\ldots,q_k\}$，所有单位向量的二次型值至少为 $\lambda_k$，且 $q_k$ 取等，故外层最大值恰为 $\lambda_k$。

若实对称矩阵满足 $A\succeq B$，则每个单位向量都有 $x^{\mathsf T}Ax\ge x^{\mathsf T}Bx$。固定同一个 $S$ 取最小值，再对同一族 $S$ 取最大值，两次都保序，得到 $\lambda_k\left(A\right)\ge\lambda_k\left(B\right)$。
:::

::: exercise {#ex-ma-23 title="广义特征值问题"}
设

$$
A = \begin{bmatrix} 4 & 2 \\ 2 & 3 \end{bmatrix}, \qquad
B = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix},
$$ {numbered=false}

求解广义特征值问题 $A x = \lambda B x$：

1. 求广义特征值；
2. 求矩阵对 $\left(A,B\right)$ 的相应特征向量；
3. 将特征向量按 $x_i^{\mathsf{T}} B x_j = \delta_{ij}$ 归一化；
4. 利用 Cholesky 分解将其转化为标准对称特征值问题。
:::

::: solution {fold="closed"}
展开 $\det\left(A-\lambda B\right)$ 得 $2\left(\lambda-4\right)\left(\lambda-1\right)$。设特征向量为 $\left(s,t\right)^{\mathsf T}$，首行方程给出 $t=\left(\lambda-2\right)s$。取 $v_1=\left(1,2\right)^{\mathsf T}$、$v_2=\left(1,-1\right)^{\mathsf T}$，对应 $4,1$。计算得 $v_1^{\mathsf T}Bv_2=0$，两向量的 $B$-范数平方分别为 $6,3$，故 $x_1=v_1/\sqrt6$、$x_2=v_2/\sqrt3$。

写 $B=LL^{\mathsf T}$，其中 $L=\diag\left(\sqrt2,1\right)$。代入 $x=L^{-\mathsf T}y$ 并左乘 $L^{-1}$，得到

$$
\begin{bmatrix}2&\sqrt2\\\sqrt2&3\end{bmatrix}y=\lambda y.
$$ {numbered=false}

对应的单位特征向量为 $L^{\mathsf T}x_1,L^{\mathsf T}x_2$。
:::

::: exercise {#ex-ma-24 title="非正规矩阵的谱与瞬态增长"}
设

$$
A = \begin{bmatrix} -1 & 100 \\ 0 & -2 \end{bmatrix}.
$$ {numbered=false}

1. 求特征值；
2. 求 $\mathrm{e}^{ At}$；
3. 对初始状态 $x_0 = \left(0, 1\right)^{\mathsf{T}}$，求 $x\left(t\right) = \mathrm{e}^{ At} x_0$；
4. 在 $t\ge0$ 时求第一分量达到最大值的时间与最大值；
5. 分析为何所有特征值的实部均为负，系统仍可发生显著的瞬态增长；
6. 解释谱半径、谱范数和非正规性之间的区别。
:::

::: solution {fold="closed"}
对角元给出特征值 $-1,-2$。令 $a=\mathrm e^{-t}$，$b=\mathrm e^{-2t}$。初值为 $e_1$ 时解为 $ae_1$。初值为 $e_2$ 时先得 $x_2=b$，再对 $x_1'+x_1=100b$ 用积分因子 $\mathrm e^t$，得 $x_1=100\left(a-b\right)$。把两组解按列排列，得到

$$
\mathrm e^{At}=\begin{bmatrix}a&100\left(a-b\right)\\0&b\end{bmatrix}.
$$ {numbered=false}

因为 $b=a^2$，第二列的第一分量 $100a\left(1-a\right)$ 在 $a=1/2$ 即 $t=\ln2$ 时达到最大值 $25$。它来自两个初始相消、衰减速度不同的模态。

**连续与离散**　这里 $\rho\left(A\right)=2$，但连续系统的长期指数增长率由最大特征值实部 $-1$ 决定。当 $t\ge0$ 时，传播矩阵 $\mathrm e^{At}$ 的谱半径为 $\mathrm e^{-t}$，谱范数则给出时刻 $t$ 对单位初值的最大放大倍数，在 $t=\ln2$ 时至少为 $25$。矩阵 $A$ 与其转置不交换，故不正规，这使两种量可能相差很大。若改成离散递推 $x_{k+1}=Ax_k$，则由 $\rho\left(A\right)>1$ 可知存在指数增长的初值。
:::

### 若尔当标准形与矩阵多项式

先对照 @ref(fig-ma-jordan-chains) 确定链中向量的排列次序。再比较 @ref(ex-ma-29) 与 @ref(ex-ma-30) 给出的信息，分清最大块的阶数、总块数与各阶块数。

::: exercise {#ex-ma-25 title="代数重数与几何重数"}
设

$$
A = \begin{bmatrix}
2 & 1 & 0 \\
0 & 2 & 0 \\
0 & 0 & 3
\end{bmatrix}.
$$ {numbered=false}

求各特征值的代数重数与几何重数，并判断矩阵是否可对角化。
:::

::: solution {fold="closed"}
由对角元得 $p_A\left(t\right)=\left(t-2\right)^2\left(t-3\right)$。解 $\left(A-2I\right)x=0$ 得 $x_2=x_3=0$，所以 $2$ 的几何重数只有 $1$，小于代数重数 $2$。解 $\left(A-3I\right)x=0$ 得 $x_1=x_2=0$，所以 $3$ 的两种重数均为 $1$。两个特征空间一共只提供两个独立方向，故不可对角化。
:::

::: exercise {#ex-ma-26 title="若尔当标准形"}
设

$$
A = \begin{bmatrix}
3 & 2 & 0 \\
0 & 3 & 1 \\
0 & 0 & 3
\end{bmatrix}.
$$ {numbered=false}

求：

1. 特征多项式；
2. 极小多项式；
3. 若尔当标准形 $J$；
4. 广义特征向量链；
5. 构造可逆矩阵 $P$，使 $A = P J P^{-1}$。
:::

::: solution {fold="closed"}
由对角元得 $p_A\left(t\right)=\left(t-3\right)^3$。记 $N=A-3I$，从最后一个标准基向量出发，有

$$
e_3\xrightarrow{N}e_2\xrightarrow{N}2e_1\xrightarrow{N}0.
$$ {numbered=false}

所以 $N^2\ne0$，而 $N^3$ 在三个标准基向量上均为零，故极小多项式也是 $\left(t-3\right)^3$。要把链写成上三角块，应从先被消去的方向开始排。令 $P=\begin{bmatrix}2e_1&e_2&e_3\end{bmatrix}=\diag\left(2,1,1\right)$，则 $AP=PJ_3\left(3\right)$，故若尔当标准形为一个三阶块。
:::

::: exercise {#ex-ma-27 title="若尔当块的矩阵幂"}
设

$$
J = \begin{bmatrix}
2 & 1 & 0 \\
0 & 2 & 1 \\
0 & 0 & 2
\end{bmatrix}.
$$ {numbered=false}

1. 写成 $J = 2 I + N$；
2. 求 $N^2$ 与 $N^3$；
3. 推导 $J^k$ 的一般公式；
4. 求 $J^{10}$；
5. 求 $J^{-1}$。
:::

::: solution {fold="closed"}
令 $N=J-2I$。$N$ 把 $e_3$ 送到 $e_2$，再到 $e_1$，最后到零。故 $N^2$ 只有第 $\left(1,3\right)$ 元为 $1$，$N^3=0$。对非负整数 $k$，二项式展开给出

$$
J^k=2^k\left(I+\frac{k}{2}N+\binom{k}{2}\frac{N^2}{4}\right).
$$ {numbered=false}

取 $k=10$，三个系数分别为 $1024,5120,11520$。所以

$$
J^{10}=\begin{bmatrix}
1024&5120&11520\\0&1024&5120\\0&0&1024
\end{bmatrix}.
$$ {numbered=false}

利用 $\left(I+N/2\right)^{-1}=I-N/2+N^2/4$，再乘以 $1/2$，得

$$
J^{-1}=\begin{bmatrix}
1/2&-1/4&1/8\\0&1/2&-1/4\\0&0&1/2
\end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-ma-28 title="Cayley–Hamilton 定理"}
设

$$
A = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}.
$$ {numbered=false}

1. 求特征多项式；
2. 验证 Cayley–Hamilton 定理；
3. 不直接求逆，利用该定理求 $A^{-1}$；
4. 将 $A^5$ 写成 $\alpha A + \beta I$；
5. 推导计算任意 $A^k$ 的递推关系。
:::

::: solution {fold="closed"}
迹为 $3$、行列式为 $1$，故 $p_A\left(t\right)=t^2-3t+1$。直接计算得 $A^2=\begin{bmatrix}5&3\\3&2\end{bmatrix}=3A-I$。于是 $A\left(3I-A\right)=I$，故 $A^{-1}=3I-A=\begin{bmatrix}1&-1\\-1&2\end{bmatrix}$。

设 $A^k=\alpha_k A+\beta_k I$，从 $\left(\alpha_0,\beta_0\right)=\left(0,1\right)$ 出发，每乘一次 $A$ 就用 $A^2=3A-I$ 降次，得到

$$
\begin{aligned}
\alpha_{k+1}&=3\alpha_k+\beta_k,\\
\beta_{k+1}&=-\alpha_k.
\end{aligned}
$$ {numbered=false}

从 $k=1$ 到 $5$ 的系数对依次为 $\left(1,0\right)$、$\left(3,-1\right)$、$\left(8,-3\right)$、$\left(21,-8\right)$、$\left(55,-21\right)$，故 $A^5=55A-21I$。
:::

::: exercise {#ex-ma-29 title="极小多项式与若尔当结构"}
设六阶矩阵 $A$ 的特征多项式为 $p_{ A}\left(t\right) = \left(t - 1\right)^4\left(t - 2\right)^2$，极小多项式为 $m_{ A}\left(t\right) = \left(t - 1\right)^2\left(t - 2\right)$。

1. 列举所有可能的若尔当标准形；
2. 列举特征值 $1$ 的所有可能几何重数；
3. 判断矩阵是否可逆；
4. 判断矩阵是否可以对角化。
:::

::: solution {fold="closed"}
特征多项式给出各组块的总阶数，极小多项式给出各组最大块的阶数。特征值 $2$ 的总阶数为 $2$，最大块为一阶，因此有两个一阶块。特征值 $1$ 的总阶数为 $4$，最大块为二阶，分拆只能是 $\left(2,2\right)$ 或 $\left(2,1,1\right)$。分别与前述两个一阶块作直和即得所有可能的标准形。特征值 $1$ 的几何重数分别为 $2,3$。零不是特征值，故矩阵可逆。两种情形均有二阶块，故均不可对角化。
:::

::: exercise {#ex-ma-30 title="利用零空间维数恢复若尔当结构"}
设 $A\in\CC^{6\times6}$ 只有特征值 $2$。记 $d_j=\dim\ker\left(A-2I\right)^j$，且

$$
d_1=3,\quad d_2=5,\quad d_3=6.
$$ {numbered=false}

求：

1. 若尔当块数量；
2. 各个若尔当块的大小；
3. 极小多项式；
4. 若尔当标准形。
:::

::: solution {fold="closed"}
取 $d_0=0$，又因 $d_3=6$ 已占满全空间，故 $d_4=6$。一次差分为 $3,2,1,0$，给出至少为一、二、三、四阶的块数。再作相邻两数之差，得到一、二、三阶块各一个。最高阶为 $3$，所以极小多项式为 $\left(t-2\right)^3$，标准形为 $J_3\left(2\right)\oplus J_2\left(2\right)\oplus J_1\left(2\right)$。
:::

::: exercise {#ex-ma-31 title="矩阵多项式的谱映射"}
对任意多项式 $p\left(t\right)$ 与方阵 $A \in \CC^{n \times n}$，证明谱映射定理 $\sigma\left(p\left(A\right)\right) = p\left(\sigma\left(A\right)\right)$：

1. 使用若尔当标准形证明；
2. 使用 Schur 分解证明；
3. 推导 $p\left(A\right)$ 可逆的充要条件；
4. 证明若 $p\left(A\right) = 0$，则 $A$ 的所有特征值均为 $p\left(t\right)$ 的根。
:::

::: solution {fold="closed"}
**若尔当法**　相似变换与多项式运算可交换。在每个块上，$p\left(J_m\left(\lambda\right)\right)$ 是主对角元全为 $p\left(\lambda\right)$ 的上三角阵。合并所有块即得 $\sigma\left(p\left(A\right)\right)=p\left(\sigma\left(A\right)\right)$。

**舒尔法**　写 $A=UTU^{\mathrm H}$，则 $p\left(A\right)=Up\left(T\right)U^{\mathrm H}$。两个上三角阵的乘积仍为上三角阵，对角元逐项相乘，所以 $p\left(T\right)$ 的对角元为 $p\left(t_{ii}\right)$。由 @ref(eq-la-schur) 即得同一结论。

因此 $p\left(A\right)$ 可逆当且仅当每个特征值 $\lambda$ 都满足 $p\left(\lambda\right)\ne0$。若 $p\left(A\right)=0$，则所有 $p\left(\lambda\right)$ 都是零。反过来只检查特征值还不够，例如 $p\left(t\right)=t$ 与非零幂零矩阵。
:::

::: exercise {#ex-ma-32 title="有理标准形"}
设 $A$ 为定义在有理数域 $\QQ$ 上的四阶矩阵，特征多项式与极小多项式分别为 $p_{ A}\left(t\right) = \left(t^2 + 1\right)^2$ 与 $m_{ A}\left(t\right) = t^2 + 1$。

1. 求其不变因子；
2. 构造相应的相伴矩阵（companion matrix）。
3. 写出有理标准形；
4. 讨论 $A$ 在 $\QQ, \RR, \CC$ 上能否对角化；
5. 解释有理标准形与若尔当标准形的区别。
:::

::: solution {fold="closed"}
先构造由两对向量组成的基。因为 $A^2=-I$，所以对任一非零有理向量 $v$，$v,Av$ 线性无关，否则 $A$ 有有理特征值。它们张成的不变平面记为 $W$。在商空间上，诱导算子同样满足平方为负恒等，所以任取 $w\notin W$，$w,Aw$ 的陪集也线性无关。以 $v,Av,w,Aw$ 为基，矩阵就是 $C\oplus C$，其中

$$
C=\begin{bmatrix}0&-1\\1&0\end{bmatrix}.
$$ {numbered=false}

两组向量分别满足 $A^2v=-v$ 和 $A^2w=-w$，其相伴矩阵 $C$ 对应首一多项式 $f=t^2+1$。在有理标准形中，各相伴块对应的非常数首一多项式须按前一个整除后一个的次序排列，这些多项式就是不变因子。这里 $f\mid f$，故已得到有理标准形，不变因子为 $f,f$。它们的乘积是特征多项式，末项是极小多项式。

$\QQ,\RR$ 都不含 $\pm\mathrm i$，故不能在这两个域上对角化。在 $\CC$ 上极小多项式分裂且无重根，故可对角化。有理标准形可直接用基域中的多项式描述，若尔当标准形则要求特征多项式在基域上分裂。
:::

### 矩阵分解

消元时记录每次交换的行，作正交变换时检验内积是否保持。解完 @ref(ex-ma-35) 后，回到 @ref(exa-ma-deficient-qr)，比较两题中 $R$ 的秩和最小残差。

::: exercise {#ex-ma-33 title="LU 分解"}
设

$$
A = \begin{bmatrix}
2 & 1 & 1 \\
4 & 3 & 3 \\
8 & 7 & 9
\end{bmatrix}.
$$ {numbered=false}

1. 求 $A = L U$，要求 $L$ 主对角元素均为 $1$；
2. 利用 LU 分解求解 $A x = \left(4, 10, 24\right)^{\mathsf{T}}$；
3. 利用 LU 分解求 $\det\left(A\right)$。
:::

::: solution {fold="closed"}
首列用乘子 $2,4$ 消元后，第二、三行的后两项分别为 $\left(1,1\right)$ 和 $\left(3,5\right)$。再用乘子 $3$ 消去第三行第二项。把三个乘子填到 $L$ 的下三角，得

$$
\begin{aligned}
L&=\begin{bmatrix}1&0&0\\2&1&0\\4&3&1\end{bmatrix},\\
U&=\begin{bmatrix}2&1&1\\0&1&1\\0&0&2\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

前代 $Ly=b$ 得 $y=\left(4,2,2\right)^{\mathsf T}$，回代 $Ux=y$ 得 $x=\left(1,1,1\right)^{\mathsf T}$。由于 $L$ 的行列式为 $1$，有 $\det A=2\cdot1\cdot2=4$。
:::

::: exercise {#ex-ma-34 title="带主元的 LU 分解"}
设

$$
A = \begin{bmatrix}
0 & 2 & 1 \\
1 & 1 & 0 \\
2 & 3 & 4
\end{bmatrix}.
$$ {numbered=false}

1. 解释为何普通无主元 LU 分解不能直接进行；
2. 使用部分主元选取法计算 $P A = L U$；
3. 求解 $A x = \left(1, 2, 3\right)^{\mathsf{T}}$；
4. 说明主元交换对数值稳定性的作用。
:::

::: solution {fold="closed"}
首项为零，不能直接用作除数。先换第一、三行，取主元 $2$。消元后，第二行变为 $\left(0,-1/2,-2\right)$，第三行为 $\left(0,2,1\right)$。再换第二、三行时，已记录的首列乘子也须跟着交换。第二步乘子为 $\left(-1/2\right)/2=-1/4$，最后的主元为 $-2+1/4=-7/4$。因此

$$
\begin{aligned}
P&=\begin{bmatrix}0&0&1\\1&0&0\\0&1&0\end{bmatrix},\\
L&=\begin{bmatrix}1&0&0\\0&1&0\\1/2&-1/4&1\end{bmatrix},\\
U&=\begin{bmatrix}2&3&4\\0&2&1\\0&0&-7/4\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

先置换右端，得 $Pb=\left(3,1,2\right)^{\mathsf T}$。前代得 $y=\left(3,1,3/4\right)^{\mathsf T}$，回代得 $x=\left(9,5,-3\right)^{\mathsf T}/7$。部分选主元使各消元乘子的模不超过 $1$，但不能保证所有中间元素都不增长。
:::

::: exercise {#ex-ma-35 title="QR 分解"}
设

$$
A = \begin{bmatrix}
1 & 1 \\
1 & 0 \\
0 & 1
\end{bmatrix}.
$$ {numbered=false}

1. 使用 Gram–Schmidt 方法求约化 QR 分解；
2. 验证 $Q^{\mathsf{T}} Q = I$；
3. 利用 QR 分解求解 $\min_{ x} \left\lVert A x - \left(1, 2, 3\right)^{\mathsf{T}} \right\rVert_2^2$；
4. 求最小二乘残差，并验证残差与列空间正交。
:::

::: solution {fold="closed"}
将第一列单位化得 $q_1=\left(1,1,0\right)^{\mathsf T}/\sqrt2$。第二列减去在 $q_1$ 上的投影，余量为 $\left(1,-1,2\right)^{\mathsf T}/2$，长度为 $\sqrt6/2$。因此

$$
\begin{aligned}
Q&=\begin{bmatrix}1/\sqrt2&1/\sqrt6\\1/\sqrt2&-1/\sqrt6\\0&2/\sqrt6\end{bmatrix},\\
R&=\begin{bmatrix}\sqrt2&1/\sqrt2\\0&\sqrt6/2\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

两列均为单位向量，内积为 $\left(1-1+0\right)/\sqrt{12}=0$，故 $Q^{\mathsf T}Q=I_2$。将 $Q^{\mathsf T}b=\left(3/\sqrt2,5/\sqrt6\right)^{\mathsf T}$ 代入 $R\hat x=Q^{\mathsf T}b$，先解得 $\hat x_2=5/3$，再得 $\hat x_1=2/3$。残差 $r=b-A\hat x=\left(-4,4,4\right)^{\mathsf T}/3$，与两列的点积都为 $0$。最小目标值是 $\left\lVert r\right\rVert_2^2=16/3$。
:::

::: exercise {#ex-ma-36 title="Householder 反射"}
设 $x = \left(3, 4\right)^{\mathsf{T}}$。构造 Householder 矩阵

$$
H = I - 2\frac{ v v^{\mathsf{T}}}{ v^{\mathsf{T}} v},
$$ {numbered=false}

使得 $H x = \left(5, 0\right)^{\mathsf{T}}$。进一步证明 $H^{\mathsf{T}} = H$ 与 $H^2 = I$，并说明为何 Householder 变换适合用于 QR 分解。
:::

::: solution {fold="closed"}
若实向量 $x,y$ 等长且不同，令 $v=x-y$，则 $v^{\mathsf T}v=2v^{\mathsf T}x$。代入反射公式就有 $Hx=x-v=y$。取 $v=x-5e_1=\left(-2,4\right)^{\mathsf T}$，有 $v^{\mathsf T}v=20$、$v^{\mathsf T}x=10$。因此 $Hx=x-v=5e_1$，且

$$
H=\frac15\begin{bmatrix}3&4\\4&-3\end{bmatrix}.
$$ {numbered=false}

记 $P=vv^{\mathsf T}/20$，则 $P^{\mathsf T}=P^2=P$，所以 $H=I-2P$ 对称，且 $H^2=I-4P+4P^2=I$。一次反射即可将当前列主元以下的分量同时置零，且精确变换不放大二范数误差。
:::

::: exercise {#ex-ma-37 title="Cholesky 分解"}
设

$$
A = \begin{bmatrix}
4 & 2 & 2 \\
2 & 5 & 3 \\
2 & 3 & 6
\end{bmatrix}.
$$ {numbered=false}

1. 判断 $A$ 是否正定；
2. 求下三角矩阵 $L$ 使 $A = L L^{\mathsf{T}}$；
3. 求 $\det\left(A\right)$；
4. 利用 Cholesky 分解求解 $A x = \left(1, 2, 3\right)^{\mathsf{T}}$。
:::

::: solution {fold="closed"}
三个顺序主子式为 $4,16,64$，故 $A$ 正定。由 $LL^{\mathsf T}=A$ 的第一列得 $l_{11}=2$、$l_{21}=l_{31}=1$。第二个对角元给出 $l_{22}=\sqrt{5-1}=2$，再由 $1+2l_{32}=3$ 得 $l_{32}=1$。最后 $l_{33}=\sqrt{6-1-1}=2$。于是

$$
L=\begin{bmatrix}2&0&0\\1&2&0\\1&1&2\end{bmatrix}.
$$ {numbered=false}

$\det A=\left(2\cdot2\cdot2\right)^2=64$。前代 $Ly=b$ 得 $y=\left(1/2,3/4,7/8\right)^{\mathsf T}$，回代 $L^{\mathsf T}x=y$ 得 $x=\left(-3,10,28\right)^{\mathsf T}/64$。
:::

::: exercise {#ex-ma-38 title="对称消元与惯性指数"}
设

$$
A = \begin{bmatrix}
2 & 1 & 0 \\
1 & -1 & 1 \\
0 & 1 & 3
\end{bmatrix}.
$$ {numbered=false}

1. 求 $A = L D L^{\mathsf{T}}$（$L$ 为单位下三角矩阵）；
2. 根据 $D$ 的对角元素确定矩阵的惯性指数；
3. 判断矩阵的正定性；
4. 解释为何不定矩阵不能进行实数 Cholesky 分解。
:::

::: solution {fold="closed"}
首个主元 $d_1=2$，乘子 $l_{21}=1/2$、$l_{31}=0$。第二个主元为 $d_2=-1-1/2=-3/2$，故 $l_{32}=1/d_2=-2/3$。最后 $d_3=3-l_{32}^2d_2=11/3$。因此

$$
\begin{aligned}
L&=\begin{bmatrix}1&0&0\\1/2&1&0\\0&-2/3&1\end{bmatrix},\\
D&=\diag\left(2,-3/2,11/3\right).
\end{aligned}
$$ {numbered=false}

$A$ 与 $D$ 合同，按正、负、零的次序，惯性指数为 $\left(2,1,0\right)$，所以 $A$ 不定。对任意实矩阵 $C$，$x^{\mathsf T}CC^{\mathsf T}x=\left\lVert C^{\mathsf T}x\right\rVert_2^2\ge0$，故不定矩阵不能分解为实矩阵与其转置的乘积。
:::

::: exercise {#ex-ma-39 title="Schur 分解"}
设

$$
A = \begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix}.
$$ {numbered=false}

1. 求复特征值；
2. 构造复数域上的酉 Schur 分解；
3. 写出一种实 Schur 形式；
4. 解释实 Schur 形式为何允许出现 $2 \times 2$ 对角块；
5. 证明任意正规矩阵的复 Schur 形式必为对角矩阵。
:::

::: solution {fold="closed"}
解 $\left(t-1\right)^2+4=0$ 得 $1\pm2\mathrm i$。将相应特征向量 $\left(1,\mp\mathrm i\right)^{\mathsf T}$ 单位化，得到

$$
U=\frac1{\sqrt2}\begin{bmatrix}1&1\\-\mathrm i&\mathrm i\end{bmatrix}.
$$ {numbered=false}

两列的复内积为零，故 $U$ 酉，且 $U^{\mathrm H}AU=\diag\left(1+2\mathrm i,1-2\mathrm i\right)$。取 $Q=I_2$，原矩阵本身就是实舒尔形式。若它能实上三角化，则特征值必为实数，所以此处需要一个二阶实块。

对任一正规矩阵，酉相似得到的上三角阵 $T$ 仍正规。比较 $TT^{\mathrm H}$ 和 $T^{\mathrm H}T$ 的首个对角元，得首行模平方和等于 $\left\lvert t_{11}\right\rvert^2$。所以首行除对角元外全为零。对余下的正规上三角块重复，即知 $T$ 为对角阵。
:::

::: exercise {#ex-ma-40 title="极分解"}
设

$$
A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}.
$$ {numbered=false}

求：

1. $A^{\mathsf{T}} A$；
2. $H = \left(A^{\mathsf{T}} A\right)^{1/2}$；
3. $U = A H^{-1}$；
4. 验证 $U^{\mathsf{T}} U = I$；
5. 验证 $A = U H$；
6. 从几何角度解释剪切变换如何分解为正定伸缩与旋转。
:::

::: solution {fold="closed"}
记 $G=A^{\mathsf T}A=\begin{bmatrix}1&1\\1&2\end{bmatrix}$。由 $\tr G=3$、$\det G=1$ 和 @ref(thm-ma-cayley-hamilton) 得 $G^2-3G+I=0$。所以 $\left(G+I\right)^2=5G$，且 $G+I$ 正定。由正定平方根的唯一性，$H=\left(G+I\right)/\sqrt5$。再用 $U=AH^{-1}$，得

$$
\begin{aligned}
H&=\frac1{\sqrt5}\begin{bmatrix}2&1\\1&3\end{bmatrix},\\
U&=\frac1{\sqrt5}\begin{bmatrix}2&1\\-1&2\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

$U$ 两列的长度均为 $1$，内积为零。分子矩阵相乘得 $\begin{bmatrix}5&5\\0&5\end{bmatrix}$，除以 $5$ 恢复 $A$。由 $H$ 的迹 $\sqrt5$ 与行列式 $1$，得到伸缩因子 $\left(\sqrt5\pm1\right)/2$。先沿两个正交主轴伸缩，再顺时针旋转 $\arctan\left(1/2\right)$，便得到水平剪切。
:::

### 奇异值分解、伪逆与低秩近似

完整分解保留哪些方向，伪逆会把哪些方向消去？先在 @ref(ex-ma-41) 到 @ref(ex-ma-44) 中跟踪左右奇异向量，再用 @ref(fig-ma-low-rank-errors) 比较两种近似误差。

::: exercise {#ex-ma-41 title="奇异值分解计算"}
设

$$
A = \begin{bmatrix} 3 & 0 \\ 4 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 求 $A^{\mathsf{T}} A$ 与 $A A^{\mathsf{T}}$；
2. 求全部奇异值；
3. 求左右奇异向量；
4. 写出完整 SVD；
5. 求矩阵的秩。
:::

::: solution {fold="closed"}
$A^{\mathsf T}A=\diag\left(25,0\right)$，$AA^{\mathsf T}=\begin{bmatrix}9&12\\12&16\end{bmatrix}$。故奇异值为 $5,0$，可取 $V=I_2$。由 $u_1=Ae_1/5=\left(3,4\right)^{\mathsf T}/5$，再取与它正交的单位向量 $u_2=\left(-4,3\right)^{\mathsf T}/5$，得到

$$
U=\frac15\begin{bmatrix}3&-4\\4&3\end{bmatrix}.
$$ {numbered=false}

取 $\Sigma=\diag\left(5,0\right)$，则 $U\Sigma V^{\mathsf T}=5u_1e_1^{\mathsf T}=A$，故 $A$ 的秩为一。
:::

::: exercise {#ex-ma-42 title="矩形矩阵 SVD"}
设

$$
A = \begin{bmatrix}
1 & 1 \\
1 & -1 \\
0 & 0
\end{bmatrix}.
$$ {numbered=false}

求其：

1. 完整 SVD；
2. 薄奇异值分解（Thin SVD）；
3. 列空间与零空间；
4. 谱范数、Frobenius 范数与核范数。
:::

::: solution {fold="closed"}
两列正交，长度均为 $\sqrt2$。故 $A^{\mathsf T}A=2I_2$，可取 $V=I_2$。将两列分别除以 $\sqrt2$ 组成 $Q$，再补上 $e_3$，得到完整分解中的

$$
U=[Q,e_3],\quad
\Sigma=\begin{bmatrix}\sqrt2&0\\0&\sqrt2\\0&0\end{bmatrix}.
$$ {numbered=false}

薄分解为 $A=Q\left(\sqrt2 I_2\right)V^{\mathsf T}$，本题满列秩，故薄分解也是紧分解。列空间为 $xy$ 平面，零空间为 $\{0\}$。补入的 $e_3$ 张成左零空间 $\ker A^{\mathsf T}$，没有给 $A$ 多添一个奇异值。对两个奇异值分别求最大值、平方和的平方根及总和，得谱范数 $\sqrt2$、Frobenius 范数 $2$、核范数 $2\sqrt2$。
:::

::: exercise {#ex-ma-43 title="Moore–Penrose 伪逆"}
设

$$
A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}.
$$ {numbered=false}

1. 判断矩阵的秩；
2. 利用 SVD 求 $A^+$；
3. 验证四个 Penrose 条件；
4. 求 $A A^+$ 与 $A^+ A$；
5. 解释这两个矩阵的几何意义。
:::

::: solution {fold="closed"}
令 $u=\left(1,2\right)^{\mathsf T}/\sqrt5$。则 $A=5uu^{\mathsf T}$ 为紧奇异值分解，只有一个正奇异值 $5$。故 $A^+=uu^{\mathsf T}/5=A/25$。

由 $u^{\mathsf T}u=1$ 得 $AA^+=A^+A=uu^{\mathsf T}$。两乘积均对称，这验证了后两条条件。又因 $uu^{\mathsf T}u=u$，左乘这个投影不会改变 $A$ 或 $A^+$，故 $AA^+A=A$、$A^+AA^+=A^+$。两个投影分别投到列空间和行空间，这里它们恰好同为 $\Span\{u\}$。
:::

::: exercise {#ex-ma-44 title="欠定方程组的最小范数解"}
设

$$
A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}, \qquad
b = \begin{bmatrix} 1 \\ 2 \end{bmatrix}.
$$ {numbered=false}

1. 求 $A x = b$ 的全部解；
2. 求其中欧氏范数最小的解；
3. 使用伪逆公式重新求解；
4. 证明最小范数解与零空间正交。
:::

::: solution {fold="closed"}
令 $x_2=t$，由两行分别得 $x_1=1-t$、$x_3=2-t$。故全部解为 $\left(1-t,t,2-t\right)^{\mathsf T}$，长度平方为 $3\left(t-1\right)^2+2$。取 $t=1$ 得唯一最小范数解 $x_*=\left(0,1,1\right)^{\mathsf T}$。

再用满行秩公式，先解

$$
\begin{bmatrix}2&1\\1&2\end{bmatrix}y=\begin{bmatrix}1\\2\end{bmatrix},
$$ {numbered=false}

得 $y=\left(0,1\right)^{\mathsf T}$。因此 $A^+b=A^{\mathsf T}y=x_*$。核由 $\left(-1,1,-1\right)^{\mathsf T}$ 张成，它与 $x_*$ 的点积为零。
:::

::: exercise {#ex-ma-45 title="截断 SVD 与误差分析"}
设某矩阵的全部非零奇异值为 $\left(20, 12, 8, 4, 2, 1, 0.5, 0.1\right)$。

1. 求矩阵的秩；
2. 求谱范数、Frobenius 范数与核范数；
3. 求秩 $3$ 最佳近似的谱范数误差；
4. 求秩 $3$ 最佳近似的 Frobenius 误差；
5. 若要求保留至少 $95\%$ 的 Frobenius 能量，最少需保留多少个奇异值？并说明奇异值占比与奇异值平方占比的区别。
:::

::: solution {fold="closed"}
正奇异值有 $8$ 个，故秩为 $8$。它们的最大值是 $20$，总和是 $47.6$，平方和是 $629.26$，所以谱范数为 $20$，核范数为 $47.6$，Frobenius 范数约为 $25.085$。

保留前三项后，舍去的最大奇异值为 $4$，故最佳谱范数误差为 $4$。舍去项的平方和为 $21.26$，故最佳 Frobenius 误差约为 $4.611$。

保留两项的能量占比为 $544/629.26\approx86.45\%$，保留三项则为 $608/629.26\approx96.62\%$，所以至少要三项。若改为比较奇异值之和，前三项只占 $40/47.6\approx84.03\%$。只有在样本已按列中心化等相应的数据约定下，平方和占比才可直接解释为方差占比。
:::

::: exercise {#ex-ma-46 title="Eckart–Young–Mirsky 定理"}
设实矩阵 $A=U\Sigma V^{\mathsf T}$ 的秩为 $r$，$1\le k<r$，奇异值按降序排列。证明截断奇异值分解 $\displaystyle A_k=\sum_{i=1}^k\sigma_i u_i v_i^{\mathsf T}$ 满足

$$
\begin{aligned}
\min_{\rank B\le k}\left\lVert A-B\right\rVert_2&=\sigma_{k+1},\\
\min_{\rank B\le k}\left\lVert A-B\right\rVert_{\mathrm F}^2&=\sum_{i>k}\sigma_i^2,
\end{aligned}
$$ {numbered=false}

并分别讨论这两个极小值的最优矩阵是否唯一。
:::

::: solution {fold="closed"}
$A-A_k$ 保留了从第 $k+1$ 项起的奇异值，故题中两式的右端都能达到。对任意秩至多为 $k$ 的 $B$，令 $V_j=\Span\{v_1,\ldots,v_j\}$。由维数公式，$\ker B\cap V_{i+k}$ 至少为 $i$ 维，其中 $1\le i\le r-k$。对交中每个单位向量 $x$，有

$$
\left\lVert \left(A-B\right)x\right\rVert_2=\left\lVert Ax\right\rVert_2\ge\sigma_{i+k}.
$$ {numbered=false}

对 $\left(A-B\right)^{\mathsf T}\left(A-B\right)$ 使用 @ref(thm-ma-courant-fischer)，在上述交中任选一个 $i$ 维子空间，即得 $\sigma_i\left(A-B\right)\ge\sigma_{i+k}$。取 $i=1$ 得谱范数下界，将各式平方求和得 Frobenius 范数平方的下界。

**谱范数**　最优解总不唯一。取 $B=A_k+t u_1v_1^{\mathsf T}$，其中 $0<t<\sigma_{k+1}$，则秩仍为 $k$，残差的最大奇异值仍是 $\sigma_{k+1}$。

**Frobenius 范数**　若 $\sigma_k=\sigma_{k+1}$，交换这两项即可得到另一个最优解。若严格大于，则由 @ref(thm-ma-eckart-young) 证明中的取等条件，最优解的列空间只能是前 $k$ 个左奇异向量张成的空间。把 $A$ 各列正交投影到该空间给出唯一解 $A_k$。
:::

::: exercise {#ex-ma-47 title="正交 Procrustes 问题"}
设 $A, B \in \RR^{m \times n}$，考察优化问题 $\min_{ Q^{\mathsf{T}} Q = I} \left\lVert A Q - B \right\rVert_{\mathrm{F}}^2$。

1. 利用迹技巧展开目标函数；
2. 将其转化为迹最大化问题；
3. 对 $A^{\mathsf{T}} B$ 进行 SVD，推导最优 $Q$；
4. 若进一步要求 $\det\left(Q\right) = 1$，应如何修改解？
5. 解释其在三维点云配准中的应用。
:::

::: solution {fold="closed"}
记 $C=A^{\mathsf T}B$。利用 $QQ^{\mathsf T}=I$ 以及迹的循环不变性，得

$$
\begin{aligned}
&\left\lVert AQ-B\right\rVert_{\mathrm F}^2\\
&=\left\lVert A\right\rVert_{\mathrm F}^2+\left\lVert B\right\rVert_{\mathrm F}^2\\
&\quad-2\tr\left(Q^{\mathsf T}C\right).
\end{aligned}
$$ {numbered=false}

写 $C=U\Sigma V^{\mathsf T}$，奇异值按 $\sigma_1\ge\cdots\ge\sigma_n\ge0$ 排列。令 $R=U^{\mathsf T}QV$。要最大化的迹等于 $\displaystyle\sum_i\sigma_i r_{ii}$。因为 $R$ 正交，$r_{ii}\le1$，取 $R=I$ 达到上界，故可取 $Q=UV^{\mathsf T}$。

若要求 $\det Q=1$，令 $d=\det\left(UV^{\mathsf T}\right)$，则 $\det R=d$。当 $d=1$ 时原解可用。当 $d=-1$ 时，实正交矩阵 $R$ 至少有一个特征值为 $-1$，因为非实特征值成共轭对且乘积为 $1$。其余特征值的实部都不超过 $1$，故 $\tr R\le n-2$。与无约束最大值相比，损失满足

$$
\begin{aligned}
\sum_i\sigma_i\left(1-r_{ii}\right)
&\ge\sigma_n\left(n-\tr R\right)\\
&\ge2\sigma_n.
\end{aligned}
$$ {numbered=false}

让最后一个方向取负号恰好达到下界。因此两种情形统一为 $Q=U\diag\left(1,\ldots,1,d\right)V^{\mathsf T}$。若 $\sigma_n=0$，修正定向无需牺牲目标值。

对已经配对的三维点云，将各点按行排列，分别减去两组点的质心。用上式求不含镜像反射的旋转，最后加回目标质心即可恢复平移。
:::

::: exercise {#ex-ma-48 title="SVD 与图像压缩实验"}
使用 Python 读取一张 $m \times n$ 非零灰度图像矩阵 $A$，分别取 $k = 5, 10, 20, 50, 100$（忽略 $k>\min\left(m,n\right)$ 的情形）构造截断 SVD 近似：

1. 展示不同秩的重建图像；
2. 绘制奇异值衰减曲线；
3. 计算不同 $k$ 下的相对 Frobenius 误差；
4. 计算低秩表示的存储量 $k\left(m + n + 1\right)$；
5. 比较存储量、压缩率与重建质量。
6. 若要求相对误差不超过 $3\%$，存储量不超过原图的 $25\%$，求所有可行的截断秩，不限于以上五个取值。
:::

::: solution {fold="closed"}
见[配套实验的第 5 组计算](../chapters/ch-lab-02-matrix-analysis.html)。实验生成一张 $144\times192$ 的灰度测试图，写入内存中的 PNG 后读回。设 $s_i$ 为按降序排列的奇异值。对非零图像，由 @ref(eq-ma-eym-frob) 得

$$
\frac{\left\lVert A-A_k\right\rVert_{\mathrm F}}{\left\lVert A\right\rVert_{\mathrm F}}
=\sqrt{\frac{\sum_{i>k}s_i^2}{\sum_i s_i^2}}.
$$ {numbered=false}

程序同时直接计算像素残差，逐项核对两种结果。下表按同等精度的实数个数比较。原图有 $27648$ 个数，存储左右奇异向量和奇异值共需 $k\left(144+192+1\right)=337k$ 个数。

| $k$ | 相对误差 | 存储数 | 占原图 |
| --- | --- | --- | --- |
| 5 | 7.28% | 1,685 | 6.09% |
| 10 | 5.27% | 3,370 | 12.19% |
| 20 | 2.89% | 6,740 | 24.38% |
| 50 | 1.21% | 16,850 | 60.94% |
| 100 | 0.07% | 33,700 | 121.89% |

![原图与五种截断秩下的灰度重建，圆周和山脊逐步清晰](../assets/figures/ma_svd_reconstructions.png) {#fig-ma-svd-reconstructions caption="同一灰度范围内的原图与五种低秩重建。误差按显示前的浮点矩阵计算。"}

![奇异值随序号下降的半对数曲线，标出五个截断位置](../assets/figures/ma_svd_decay.png) {#fig-ma-svd-decay caption="测试图的奇异值。每个标记点右侧的奇异值决定该次截断的误差。"}

当 $k=5$ 时，能分辨亮区和暗区，圆周却变得近似方形。增至 $20$ 后，圆周和山脊明显改善，原图与低秩表示的存储数之比约为 $4.10:1$。要节省存储，必须有 $337k<27648$，即整数 $k\le82$。所以 $k=100$ 虽使误差更小，却用掉更多数。实际文件的字节数还取决于像素位深、因子精度和编码方式。

**同时限制误差和存储量**　从最小的奇异值起累加平方，便能一次算出各个截断位置的误差。误差随 $k$ 增大而不增。在这张图上，$k=19$ 和 $k=20$ 时分别为 $3.0148\%$ 和 $2.8852\%$，故至少要保留 $20$ 项。又因 $337k\le27648/4=6912$，至多能保留 $20$ 项。因此只有 $k=20$ 可行。换图后这两个界可能不同，若下界超过上界就没有可行解。
:::

### 矩阵范数与条件数

计算前先辨认范数作用于矩阵元素、输入向量还是奇异值。取等方向见 @ref(tab-ma-induced-norms)，相对误差界见 @ref(eq-ma-cond-rhs)。比较 @ref(ex-ma-53) 和 @ref(ex-la-90) 时，留意原右端与扰动方向的区别。

::: exercise {#ex-ma-49 title="计算矩阵范数"}
设

$$
 A = \begin{bmatrix} 1 & -2 \\ 3 & 4 \end{bmatrix},
$$ {numbered=false}

计算 $\left\lVert A \right\rVert_1$、$\left\lVert A \right\rVert_\infty$、$\left\lVert A \right\rVert_{\mathrm{F}}$、$\left\lVert A \right\rVert_2$ 与核范数 $\left\lVert A \right\rVert_*$。
:::

::: solution {fold="closed"}
列绝对值和是 $4,6$，行绝对值和是 $3,7$，所以 $\left\lVert A\right\rVert_1=6$、$\left\lVert A\right\rVert_\infty=7$。平方和为 $30$，故 $\left\lVert A\right\rVert_{\mathrm F}=\sqrt{30}$。与 @ref(exa-ma-norms-calc) 相比，只改动了一个符号，前三个结果不变。

但 $A^{\mathsf T}A=\begin{bmatrix}10&10\\10&20\end{bmatrix}$ 的行列式变为 $100$。解 $\lambda^2-30\lambda+100=0$ 得 $\lambda_\pm=15\pm5\sqrt5$。奇异值为 $\left(5\pm\sqrt5\right)/\sqrt2$，较大的一个约为 $5.117$，即谱范数。两者相加得核范数 $5\sqrt2$。
:::

::: exercise {#ex-ma-50 title="诱导范数的性质"}
在复向量空间上选取向量范数，并在矩阵空间上使用相应的诱导范数。对维数相容的矩阵证明以下不等式，第三式中 $A$ 为方阵。

$$
\begin{aligned}
\left\lVert Ax\right\rVert&\le\left\lVert A\right\rVert\left\lVert x\right\rVert,\\
\left\lVert AB\right\rVert&\le\left\lVert A\right\rVert\left\lVert B\right\rVert,\\
\rho\left(A\right)&\le\left\lVert A\right\rVert.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
当 $x=0$ 时第一式两边为零。否则将单位向量 $x/\left\lVert x\right\rVert$ 代入 @ref(eq-ma-induced-norm) 的最大值表达式，再乘以 $\left\lVert x\right\rVert$ 即得第一式。取任意单位向量 $x$，连续使用两次第一式，

$$
\begin{aligned}
\left\lVert ABx\right\rVert
&\le\left\lVert A\right\rVert\left\lVert Bx\right\rVert\\
&\le\left\lVert A\right\rVert\left\lVert B\right\rVert.
\end{aligned}
$$ {numbered=false}

对 $x$ 取最大值得第二式。最后，取模最大的特征值 $\lambda$ 及其单位特征向量 $v$，则 $\rho\left(A\right)=\left\lVert Av\right\rVert\le\left\lVert A\right\rVert$。
:::

::: exercise {#ex-ma-51 title="Frobenius 范数"}
证明 $\displaystyle \left\lVert A \right\rVert_{\mathrm{F}}^2 = \tr\left( A^{\mathrm{H}} A\right) = \sum_i \sigma_i^2$，进一步证明

$$
\left\lVert A\right\rVert_2\le\left\lVert A\right\rVert_{\mathrm F}\le\sqrt r\,\left\lVert A\right\rVert_2,
$$ {numbered=false}

其中 $r=\rank A$。讨论两个不等式分别在何种条件下取等号。
:::

::: solution {fold="closed"}
$A^{\mathrm H}A$ 的迹等于各列长度平方之和，也等于全部特征值之和，故 $\displaystyle\left\lVert A\right\rVert_{\mathrm F}^2=\sum_{i=1}^r\sigma_i^2$。零矩阵同时取得两个等号。若 $r>0$，该平方和至少为 $\sigma_1^2$，至多为 $r\sigma_1^2$，开平方即得结论。左等号要求除了第一项外再无正项，即 $r=1$。右等号要求每项都等于 $\sigma_1^2$，即所有非零奇异值相等。
:::

::: exercise {#ex-ma-52 title="条件数计算"}
设 $A_\varepsilon = \diag\left(1, \varepsilon\right)$（$0 < \varepsilon \leq 1$）。

1. 求 $\left\lVert A_\varepsilon \right\rVert_2$；
2. 求 $\left\lVert A_\varepsilon^{-1} \right\rVert_2$；
3. 求 $\kappa_2\left( A_\varepsilon\right)$；
4. 分别计算 $\varepsilon = 0.1, 10^{-3}, 10^{-6}$ 时的条件数；
5. 解释其几何意义。
:::

::: solution {fold="closed"}
$A_\varepsilon$ 的奇异值为 $1,\varepsilon$，逆矩阵的奇异值按降序为 $1/\varepsilon,1$。因此二者的谱范数依次为 $1$ 和 $1/\varepsilon$，乘积为 $\kappa_2\left(A_\varepsilon\right)=1/\varepsilon$。三个指定参数依次给出 $10,10^3,10^6$。条件数是 @ref(fig-ma-conditioning) 中椭圆的长短半轴之比。$\varepsilon=1$ 时图形仍为单位圆，条件数为 $1$。
:::

::: exercise {#ex-ma-53 title="病态线性系统"}
设

$$
\begin{aligned}
A&=\begin{bmatrix}1&1\\1&1.0001\end{bmatrix},\\
b&=\left(2,2.0001\right)^{\mathsf T}.
\end{aligned}
$$ {numbered=false}

1. 求精确解；
2. 将右端项改为 $\widetilde{ b} = \left(2, 2.0002\right)^{\mathsf{T}}$，求新解；
3. 用欧氏范数计算右端的相对误差。
4. 计算解的相对误差。
5. 估计矩阵条件数，并解释误差放大现象。
:::

::: solution {fold="closed"}
第二式减第一式，得 $0.0001x_2=b_2-b_1$。所以原解为 $\left(1,1\right)^{\mathsf T}$，扰动后为 $\left(0,2\right)^{\mathsf T}$。右端相对误差为 $10^{-4}/\sqrt{4+2.0001^2}\approx3.54\times10^{-5}$，解的相对误差为 $\sqrt2/\sqrt2=1$，放大约 $2.83\times10^4$ 倍。

矩阵实对称，两个顺序主子式 $1$ 和 $10^{-4}$ 都为正，故正定。特征值之积是 $10^{-4}$，和为 $2.0001$。解二次方程得较大根 $\lambda_+\approx2.00005$。用乘积求较小根可避开两个接近数相减。于是 $\kappa_2\left(A\right)=\lambda_+^2/10^{-4}\approx40002$，大于这次实际放大倍数。
:::

::: exercise {#ex-ma-54 title="谱半径与谱范数可以相差多大"}
设 $M\in\CC$，令

$$
 A_M = \begin{bmatrix} 0 & M \\ 0 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 求 $\rho\left( A_M\right)$；
2. 求 $\left\lVert A_M \right\rVert_2$；
3. 求 $A_M^2$；
4. 说明谱范数可以任意大而谱半径仍为零；
5. 解释该例对非正规矩阵分析的意义。
:::

::: solution {fold="closed"}
$A_M$ 上三角且对角元为零，故 $\rho\left(A_M\right)=0$。它将 $e_2$ 送到 $Me_1$ 并消去 $e_1$，所以 $\left\lVert A_M\right\rVert_2=\left\lvert M\right\rvert$，$A_M^2=0$。当 $M=0$ 时它是正规矩阵。当 $M\ne0$ 时，$A_M^{\mathrm H}A_M$ 与 $A_MA_M^{\mathrm H}$ 的对角元顺序相反，故不正规。增大 $\left\lvert M\right\rvert$ 可以使第一步放大任意多倍，第二步却一定归零。谱半径控制长期增长率，无法单独给出这种短时放大的上界。
:::

::: exercise {#ex-ma-55 title="Schatten 范数与对偶范数"}
设矩阵的非零奇异值为 $\left(4, 3, 1\right)$。

1. 求 Schatten 范数 $\left\lVert A \right\rVert_{S_1}$、$\left\lVert A \right\rVert_{S_2}$、$\left\lVert A \right\rVert_{S_3}$ 与 $\left\lVert A \right\rVert_{S_\infty}$；
2. 证明 Schatten 范数具有酉不变性；
3. 使用 von Neumann 迹不等式证明核范数与谱范数互为对偶范数；
4. 构造使对偶公式达到等号的矩阵。
:::

::: solution {fold="closed"}
把三个奇异值分别取一次、二次和三次幂求和，得 $8,26,92$，故答案依次为 $8,\sqrt{26},\sqrt[3]{92},4$。若 $U,V$ 酉，则 $\left(UAV\right)^{\mathrm H}\left(UAV\right)=V^{\mathrm H}A^{\mathrm H}AV$，奇异值不变，所有 Schatten 范数也不变。

以 $\left\lvert \tr\left(B^{\mathrm H}A\right)\right\rvert$ 作配对的绝对值，由 @ref(thm-ma-von-neumann) 可得

$$
\begin{aligned}
\left\lvert \tr\left(B^{\mathrm H}A\right)\right\rvert&\le\sum_i\sigma_i\left(A\right)\sigma_i\left(B\right)\\
&\le\left\lVert A\right\rVert_*\left\lVert B\right\rVert_2.
\end{aligned}
$$ {numbered=false}

交换两个矩阵又得上界 $\left\lVert A\right\rVert_2\left\lVert B\right\rVert_*$。设 $A=U_r\Sigma_rV_r^{\mathrm H}$ 为紧奇异值分解。取 $B=U_rV_r^{\mathrm H}$，则 $\left\lVert B\right\rVert_2=1$，配对值为 $8$。取 $B=u_1v_1^{\mathrm H}$，则 $\left\lVert B\right\rVert_*=1$，配对值为 $4$。这两个构造适用于任意非零矩阵，分别达到核范数与谱范数。零矩阵的两个对偶上确界都是零。
:::

::: exercise {#ex-ma-56 title="到奇异矩阵集合的距离"}
设实方阵 $A$ 可逆，记 $\displaystyle d=\min_{\det\left(A+E\right)=0}\left\lVert E\right\rVert_2$，证明

$$
d=\sigma_{\min}\left(A\right),\quad
\frac{d}{\left\lVert A\right\rVert_2}=\frac1{\kappa_2\left(A\right)},
$$ {numbered=false}

并解释条件数为何可以理解为矩阵距离奇异状态的相对距离的倒数。
:::

::: solution {fold="closed"}
**下界**　若 $A+E$ 奇异，取单位向量 $x$ 使 $\left(A+E\right)x=0$。由奇异值分解，$A$ 对单位向量的最小伸缩倍数是 $\sigma_n=\sigma_{\min}\left(A\right)$，所以

$$
\begin{aligned}
\left\lVert E\right\rVert_2
&\ge\left\lVert Ex\right\rVert_2\\
&=\left\lVert Ax\right\rVert_2\ge\sigma_n.
\end{aligned}
$$ {numbered=false}

**取等**　设 $Av_n=\sigma_nu_n$，其中 $v_n,u_n$ 是单位奇异向量。取 $E=-\sigma_n u_nv_n^{\mathsf T}$，则 $\left(A+E\right)v_n=0$。这个秩一矩阵只保留输入沿 $v_n$ 的分量，再把它映到 $u_n$ 方向，故 $\left\lVert E\right\rVert_2=\sigma_n$。下界能够达到，且 $d/\left\lVert A\right\rVert_2=\sigma_n/\sigma_1=1/\kappa_2\left(A\right)$。整体缩放不影响这个比值。
:::

### 正定矩阵、二次型与舒尔补

判断严格正定时可以用 @ref(thm-ma-pd-criteria)。允许零特征值时，对照 @ref(prop-ma-psd-minors) 检查是否漏掉了主子式。做 @ref(ex-ma-62) 时保留使行列式为零的参数，看看正定与可逆的分界有何不同。

::: exercise {#ex-ma-57 title="二次型分类"}
分别用特征值和主子式判定下列实对称矩阵分别属于 @ref(tab-ma-definiteness) 中的哪些类型。若半定，说明是否为严格正定或严格负定。

$$
\begin{aligned}
A&=\begin{bmatrix}3&1\\1&2\end{bmatrix},
&B&=\begin{bmatrix}1&2\\2&4\end{bmatrix},\\
C&=\begin{bmatrix}-2&1\\1&-3\end{bmatrix},
&D&=\begin{bmatrix}1&2\\2&1\end{bmatrix},\\
E&=\begin{bmatrix}0&0\\0&-2\end{bmatrix}.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
对二阶矩阵 $H$，特征方程为 $\lambda^2-\left(\tr H\right)\lambda+\det H=0$。例如 $A$ 的方程为 $\lambda^2-5\lambda+5=0$，两根都为正。依次计算得

| 矩阵 | 特征值 | 定性 |
| --- | --- | --- |
| $A$ | $\left(5\pm\sqrt5\right)/2$ | 正定 |
| $B$ | $5,0$ | 奇异半正定 |
| $C$ | $\left(-5\pm\sqrt5\right)/2$ | 负定 |
| $D$ | $3,-1$ | 不定 |
| $E$ | $0,-2$ | 奇异半负定 |

再查主子式。$A$ 和 $-C$ 的顺序主子式分别为 $3,5$ 和 $2,5$，两者均正定。$B$ 的全部主子式为 $1,4,0$，$-E$ 的为 $0,2,0$，都非负且行列式为零。$D$ 的行列式为 $-3$，所以两根异号。
:::

::: exercise {#ex-ma-58 title="含参数矩阵的正定性"}
设 $t\in\RR$，

$$
A\left(t\right) = \begin{bmatrix} 2 & t \\ t & 3 \end{bmatrix}.
$$ {numbered=false}

1. 求 $A\left(t\right) \succ 0$ 的条件。
2. 求 $A\left(t\right) \succeq 0$ 的条件。
3. 求矩阵不定的条件。
4. 求矩阵奇异时对应的零空间。
:::

::: solution {fold="closed"}
首个顺序主子式为 $2$，另一个对角元为 $3$，所以只需检查行列式 $6-t^2$。当 $\left\lvert t\right\rvert<\sqrt6$ 时矩阵正定，当 $\left\lvert t\right\rvert\le\sqrt6$ 时半正定。当 $\left\lvert t\right\rvert>\sqrt6$ 时行列式为负，两特征值异号，矩阵不定。

当 $t=\pm\sqrt6$ 时，第一行给出 $2x_1+tx_2=0$，第二行是第一行的 $t/2$ 倍。取 $x_2=2$ 得非零解 $\left(-t,2\right)^{\mathsf T}$，故核为它张成的一维空间。
:::

::: exercise {#ex-ma-59 title="三阶参数矩阵"}
设 $t\in\RR$，

$$
A\left(t\right) = \begin{bmatrix}
1 & t & t \\
t & 1 & t \\
t & t & 1
\end{bmatrix}.
$$ {numbered=false}

1. 求全部特征值。
2. 求正定参数范围。
3. 求半正定参数范围。
4. 求不同参数下的秩。
5. 解释为何相关系数不能任意指定，即使每个元素均位于 $\left[-1, 1\right]$ 内。
:::

::: solution {fold="closed"}
记 $u=\left(1,1,1\right)^{\mathsf T}$。分解 $A\left(t\right)=\left(1-t\right)I+tuu^{\mathsf T}$。由于 $u^{\mathsf T}u=3$，在 $u$ 方向的特征值为 $1+2t$。在 $u^\perp$ 上第二项为零，得到另两个特征值 $1-t,1-t$。

要求这三个数全正，得到 $-1/2<t<1$。允许零则得到半正定范围 $-1/2\le t\le1$。在左端点只有 $u$ 方向的特征值为零，秩为 $2$。在右端点只有 $u$ 方向的特征值非零，秩为 $1$。其余参数下秩为 $3$，包括矩阵不定的情形。

若 $A\left(t\right)$ 是相关矩阵，则 $u^{\mathsf T}A\left(t\right)u=3\left(1+2t\right)$ 是三个标准化变量之和的方差。取 $t=-0.8$ 会得到负数。仅有两两相关系数落在 $[-1,1]$ 内还不够。也可以在 @ref(exa-ma-correlation-range) 中令 $a=b=t$，得到 $\left\lvert t-t^2\right\rvert\le1-t^2$。对 $t<1$ 约去 $1-t$ 得 $\left\lvert t\right\rvert\le1+t$，即 $t\ge-1/2$。另验 $t=1$ 也满足原式。
:::

::: exercise {#ex-ma-60 title="Gram 矩阵理论"}
证明任意复矩阵 $X$ 满足 $X^{\mathrm{H}} X \succeq 0$，并进一步证明：

$$
\begin{aligned}
\ker\left(X^{\mathrm H}X\right)&=\ker X,\\
\rank\left(X^{\mathrm H}X\right)&=\rank X.
\end{aligned}
$$ {numbered=false}

最后证明任意埃尔米特半正定矩阵均可表示为某个矩阵的 Gram 矩阵。
:::

::: solution {fold="closed"}
令 $G=X^{\mathrm H}X$。由 $G^{\mathrm H}=G$ 及 $z^{\mathrm H}Gz=\left\lVert Xz\right\rVert_2^2\ge0$ 知 $G\succeq0$。若 $Gz=0$，上式给出 $Xz=0$。反之 $Xz=0$ 直接推出 $Gz=0$。由于 $G,X$ 列数相同，秩–零度定理给出秩相等。

若 $M=U\Lambda U^{\mathrm H}\succeq0$，令 $X=\Lambda^{1/2}U^{\mathrm H}$，则 $X^{\mathrm H}X=U\Lambda U^{\mathrm H}=M$。若 $M$ 的秩为 $r>0$，还可删除 $X$ 中对应零特征值的零行，只用 $r$ 行就能实现同一格拉姆矩阵。若再少一行，$X$ 的秩便小于 $r$，与刚证的秩等式矛盾。
:::

::: exercise {#ex-ma-61 title="Loewner 偏序"}
设 $A, B$ 为埃尔米特矩阵且满足 $A \succeq B \succ 0$。证明对任意维数相容矩阵 $C$ 有 $C^{\mathrm{H}} A C \succeq C^{\mathrm{H}} B C$，并证明 $A^{-1} \preceq B^{-1}$。最后构造两个不能按 Loewner 偏序比较大小的正定矩阵。
:::

::: solution {fold="closed"}
对任意 $x$，令 $y=Cx$，则 $x^{\mathrm H}C^{\mathrm H}\left(A-B\right)Cx=y^{\mathrm H}\left(A-B\right)y\ge0$。取 $C=B^{-1/2}$ 得 $M=B^{-1/2}AB^{-1/2}\succeq I$。对角化 $M$，特征值均至少为 $1$，逐一取倒数得

$$
M^{-1}=B^{1/2}A^{-1}B^{1/2}\preceq I.
$$ {numbered=false}

再用 $B^{-1/2}$ 作合同变换即得 $A^{-1}\preceq B^{-1}$。

例如 $\diag\left(2,1\right)$ 和 $\diag\left(1,2\right)$ 都正定，但它们的差在 $e_1,e_2$ 方向的二次型值分别为 $1,-1$，故不可比较。
:::

::: exercise {#ex-ma-62 title="舒尔补计算"}
设 $t\in\RR$，

$$
M\left(t\right) = \begin{bmatrix}
4 & 2 & 1 \\
2 & 3 & 2 \\
1 & 2 & t
\end{bmatrix},
$$ {numbered=false}

记 $A$ 为左上二阶子块，$b=\left(1,2\right)^{\mathsf T}$ 为末列的前两项。

1. 求舒尔补。
2. 求 $M\left(t\right) \succ 0$ 的参数范围。
3. 求 $M\left(t\right) \succeq 0$ 的参数范围。
4. 求 $\det\left(M\left(t\right)\right)$。
5. 在可逆时用舒尔补推导 $M\left(t\right)^{-1}$ 的分块表达式。
:::

::: solution {fold="closed"}
$A$ 的顺序主子式为 $4,8$，故 $A\succ0$。先算

$$
\begin{aligned}
A^{-1}&=\frac18\begin{bmatrix}3&-2\\-2&4\end{bmatrix},\\
u=A^{-1}b&=\frac18\begin{bmatrix}-1\\6\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

于是 $b^{\mathsf T}u=\left(-1+12\right)/8=11/8$。舒尔补 $s=t-11/8$ 的符号决定正定性。正定要求 $t>11/8$，半正定要求 $t\ge11/8$，行列式为 $8s=8t-11$。

若 $s\ne0$，把 @ref(eq-ma-block-inv) 的修正项合成一个外积，记 $w=\left(u^{\mathsf T},-1\right)^{\mathsf T}$，则

$$
M\left(t\right)^{-1}=\begin{bmatrix}A^{-1}&0\\0&0\end{bmatrix}
+\frac{ww^{\mathsf T}}s.
$$ {numbered=false}

若 $s=0$，直接相乘得 $M\left(t\right)w=0$，此时逆不存在。由 @ref(thm-ma-inertia-schur)，此时有两个正特征值和一个零特征值。若 $s<0$，则变成两个正特征值和一个负特征值，矩阵虽不定却可逆。
:::

::: exercise {#ex-ma-63 title="舒尔补定理证明"}
设埃尔米特分块矩阵

$$
M = \begin{bmatrix} A & B \\ B^{\mathrm{H}} & D \end{bmatrix}, \qquad A \succ 0.
$$ {numbered=false}

令 $S=D-B^{\mathrm H}A^{-1}B$。用分块合同变换或配方法证明 $M\succeq0\iff S\succeq0$，并证明惯性指数逐分量相加，即

$$
\operatorname{In}\left(M\right)=\operatorname{In}\left(A\right)+\operatorname{In}\left(S\right).
$$ {numbered=false}
:::

::: solution {fold="closed"}
对列向量 $z=\left(x^{\mathrm H},y^{\mathrm H}\right)^{\mathrm H}$，令 $u=x+A^{-1}By$。将 $x=u-A^{-1}By$ 代回，两个交叉项相消，得到

$$
z^{\mathrm H}Mz=u^{\mathrm H}Au+y^{\mathrm H}Sy.
$$ {numbered=false}

若 $S\succeq0$，右端非负。反之给定任意 $y$，取 $x=-A^{-1}By$，便从 $M\succeq0$ 推得 $y^{\mathrm H}Sy\ge0$。变量变换 $\left(x,y\right)\mapsto\left(u,y\right)$ 可逆，故由惯性定律，$M$ 与 $\diag\left(A,S\right)$ 有相同的惯性指数。后者的特征值由两块的特征值合并而成。
:::

::: exercise {#ex-ma-64 title="最近半正定矩阵问题"}
设

$$
A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix},
$$ {numbered=false}

在实对称矩阵中考虑优化问题 $\min_{ X \succeq 0} \left\lVert X - A \right\rVert_{\mathrm{F}}^2$。

1. 求 $A$ 的谱分解。
2. 将负特征值截断为 $0$，构造候选解。
3. 证明该候选解是唯一全局最优解。
4. 将结论推广到任意实对称矩阵。
5. 若额外要求 $X_{ii} = 1$，分析为何不能仅靠截断负特征值完成求解。
:::

::: solution {fold="closed"}
取 $q_1=\left(1,1\right)^{\mathsf T}/\sqrt2$、$q_2=\left(1,-1\right)^{\mathsf T}/\sqrt2$。直接相乘可得 $A=3q_1q_1^{\mathsf T}-q_2q_2^{\mathsf T}$。截断得到 $X_*=3q_1q_1^{\mathsf T}$，每个元素均为 $3/2$，误差平方为 $1$。

对一般实对称矩阵 $A=Q\Lambda Q^{\mathsf T}$，置 $Y=Q^{\mathsf T}XQ$。正交变换保持半正定性和 Frobenius 范数，故

$$
\begin{aligned}
\left\lVert X-A\right\rVert_{\mathrm F}^2
&=\sum_i\left(y_{ii}-\lambda_i\right)^2\\
&\quad+\sum_{i\ne j}\left\lvert y_{ij}\right\rvert^2.
\end{aligned}
$$ {numbered=false}

由 $Y\succeq0$ 得 $y_{ii}\ge0$，第一项逐项最小要求 $y_{ii}=\max\left(\lambda_i,0\right)$。第二项最小要求所有非对角元为零。如此得到的对角阵确实半正定，故下界可达，且取等条件唯一确定 $Y$ 及 $X$。

再加单位对角约束后，本题的 $X_*$ 已不可行。实对称可行矩阵的两个非对角元同为 $t$，由行列式非负得 $\left\lvert t\right\rvert\le1$。目标变成 $2\left(t-2\right)^2$，在 $t=1$ 处唯一最小。此时解为全一矩阵，误差平方为 $2$。
:::

### 矩阵不等式与主序理论

@ref(ex-ma-66) 和 @ref(ex-ma-67) 都比较有序特征值，前者改变矩阵元素，后者改变允许的子空间。读到 @ref(ex-ma-69) 时，比较对象转为降序排列后的部分和。

::: exercise {#ex-ma-65 title="矩阵 Cauchy–Schwarz 不等式"}
证明对同尺寸复矩阵 $A, B$ 有 $\left\lvert \tr\left(A^{\mathrm{H}} B\right) \right\rvert\leq \left\lVert A \right\rVert_{\mathrm{F}}\left\lVert B \right\rVert_{\mathrm{F}}$，并讨论等号成立的充要条件。进一步证明：对任意 $M \succeq 0$ 与向量 $x, y$，有 $\left\lvert x^{\mathrm{H}} M y \right\rvert^2 \leq \left(x^{\mathrm{H}} M x\right)\left(y^{\mathrm{H}} M y\right)$。
:::

::: solution {fold="closed"}
把两矩阵按相同次序排成向量 $a,b$，则 $\tr\left(A^{\mathrm H}B\right)=a^{\mathrm H}b$，二范数分别等于原矩阵的 Frobenius 范数。应用向量的柯西–施瓦茨不等式即可。等号成立当且仅当两矩阵线性相关，包括任一矩阵为零的情况。

令 $u=M^{1/2}x$、$v=M^{1/2}y$，则 $u^{\mathrm H}v=x^{\mathrm H}My$，而 $\left\lVert u\right\rVert_2^2=x^{\mathrm H}Mx$，对 $v$ 同理。代入 $\left\lvert u^{\mathrm H}v\right\rvert^2\le\left\lVert u\right\rVert_2^2\left\lVert v\right\rVert_2^2$ 即得第二式。取等当且仅当 $u,v$ 线性相关，也就是存在不全为零的标量 $\alpha,\beta$ 使 $\alpha x+\beta y\in\ker M$，因为 $\ker M^{1/2}=\ker M$。若 $M=\diag\left(1,0\right)$，取 $x=e_1,y=e_2$，两边都为零，尽管 $x,y$ 线性无关。
:::

::: exercise {#ex-ma-66 title="Weyl 特征值不等式"}
设

$$
A = \begin{bmatrix} 5 & 0 \\ 0 & 2 \end{bmatrix}, \qquad
E = \begin{bmatrix} 0 & 0.3 \\ 0.3 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 求 $A + E$ 的特征值。
2. 求 $\left\lVert E \right\rVert_2$。
3. 利用 Weyl 不等式估计扰动后的特征值范围。
4. 比较实际变化与理论上界。
:::

::: solution {fold="closed"}
特征方程为 $\left(\lambda-5\right)\left(\lambda-2\right)-0.09=0$，故两根为 $\left(7\pm\sqrt{9.36}\right)/2$，约为 $5.0297,1.9703$。$E$ 的特征值为 $\pm0.3$，故 $\left\lVert E\right\rVert_2=0.3$。由 @ref(eq-ma-weyl-pert)，两个区间分别为 $[4.7,5.3]$ 和 $[1.7,2.3]$。

两根分别向外移动约 $0.0297$。将 $0.3$ 换成变量 $t$，把位移有理化可得

$$
\frac{\sqrt{9+4t^2}-3}{2}
=\frac{2t^2}{\sqrt{9+4t^2}+3}.
$$ {numbered=false}

所以本例中位移与 $t^2/3$ 在 $t\to0$ 时等价。Weyl 界还要覆盖对角方向的扰动，例如 $E=tI$ 的位移绝对值就等于 $\left\lvert t\right\rvert$。
:::

::: exercise {#ex-ma-67 title="特征值交错定理"}
设

$$
A = \begin{bmatrix}
2 & 1 & 0 \\
1 & 2 & 1 \\
0 & 1 & 2
\end{bmatrix}.
$$ {numbered=false}

分别删除第一行第一列、第二行第二列，得到两个主子矩阵。

1. 求原矩阵与两个主子矩阵的全部特征值。
2. 验证特征值交错定理。
3. 使用 Courant–Fischer 定理证明一般的特征值交错定理。
:::

::: solution {fold="closed"}
令 $s=\lambda-2$，按首行展开得特征多项式 $s\left(s^2-1\right)-s=s\left(s^2-2\right)$，故原谱为 $2+\sqrt2,2,2-\sqrt2$。删去第一行列后，特征方程为 $s^2=1$，两根为 $3,1$。删去第二行列后得到 $2I_2$，两根均为 $2$。所以两组都满足

$$
2+\sqrt2\ge\mu_1\ge2\ge\mu_2\ge2-\sqrt2.
$$ {numbered=false}

第二组的两个内侧不等号均取等，见 @ref(fig-ma-interlacing)。

一般地，设 $A$ 是 $n$ 阶埃尔米特矩阵，$B$ 是删去第 $j$ 行和第 $j$ 列的主子矩阵，$H$ 为满足 $x_j=0$ 的坐标超平面。$B$ 的单位向量补零后恰为 $H$ 的单位向量，瑞利商保持不变。对 $\mu_i$ 使用极大极小公式，测试 $H$ 内的 $i$ 维子空间，解除限制后极大值只能增加或不变，得 $\mu_i\le\lambda_i$。对同一 $\mu_i$ 使用极小极大公式，测试 $H$ 内的 $n-i$ 维子空间，解除限制后极小值只能减小或不变，得 $\mu_i\ge\lambda_{i+1}$。
:::

::: exercise {#ex-ma-68 title="Hadamard 不等式"}
设

$$
A = \begin{bmatrix}
2 & 1 & 1 \\
1 & 3 & 0 \\
1 & 0 & 4
\end{bmatrix}.
$$ {numbered=false}

1. 验证 $A \succ 0$。
2. 计算 $\det\left(A\right)$。
3. 计算对角元素乘积。
4. 验证 Hadamard 不等式。
5. 利用 Gram–Schmidt 正交化证明 Hadamard 不等式。
6. 讨论等号成立条件。
:::

::: solution {fold="closed"}
按第一行展开得 $\det A=2\cdot12-4-3=17$，顺序主子式为 $2,5,17$，故 $A\succ0$。对角元之积为 $2\cdot3\cdot4=24$，确有 $17<24$。

对一般半正定矩阵 $A$，取方阵 $B$ 使 $A=B^{\mathrm H}B$。应当正交化的是 $B$ 的列 $b_j$，因为 $a_{jj}=\left\lVert b_j\right\rVert_2^2$。若 $B$ 可逆，记 $r_j$ 为从 $b_j$ 减去它在前面各列张成空间上的正交投影后所得的向量。减去前列的线性组合不改变行列式，故

$$
\begin{aligned}
\det A&=\left\lvert \det B\right\rvert^2=\prod_j\left\lVert r_j\right\rVert_2^2\\
&\le\prod_j\left\lVert b_j\right\rVert_2^2=\prod_j a_{jj}.
\end{aligned}
$$ {numbered=false}

在可逆情形下，取等要求所有投影为零，即 $B$ 的列两两正交，等价于 $A$ 为对角矩阵。若 $B$ 奇异，左端为零，取等当且仅当某个 $a_{jj}=0$，即 $B$ 有零列，此时 $A$ 对应的行与列也为零。
:::

::: exercise {#ex-ma-69 title="主序关系"}
判断下列向量之间是否存在主序（Majorization）关系：

$$
\begin{aligned}
x&=\left(3,3,3,3\right)^{\mathsf T},\\
y&=\left(6,3,2,1\right)^{\mathsf T},\\
z&=\left(5,5,1,1\right)^{\mathsf T},\\
w&=\left(8,2,1,1\right)^{\mathsf T}.
\end{aligned}
$$ {numbered=false}

1. 判断 $x \prec y$。
2. 判断 $y \prec z$ 或 $z \prec y$。
3. 判断 $y \prec w$。
4. 利用 Karamata 不等式比较存在主序关系的向量的平方和。
5. 解释主序关系与信息熵之间的联系。
:::

::: solution {fold="closed"}
四个向量已按降序排列。逐项累加得

| 向量 | 前三项部分和 | 总和 | 平方和 |
| --- | --- | --- | --- |
| $x$ | $3,6,9$ | 12 | 36 |
| $y$ | $6,9,11$ | 12 | 50 |
| $z$ | $5,10,11$ | 12 | 52 |
| $w$ | $8,10,11$ | 12 | 70 |

从表中读出 $x\prec y\prec w$ 和 $x\prec z\prec w$。$y$ 的首项大于 $z$ 的首项，前两项之和却较小，故两者不可比较。

由 @ref(thm-ma-schur-horn) 后的 Karamata 不等式，取凸函数 $t^2$ 得 $36\le50\le70$ 和 $36\le52\le70$。单独知道 $50<52$ 并不能推出 $y\prec z$。

除以共同总和 $12$ 得到概率向量。记 $\displaystyle H\left(v\right)=-\sum_i p_i\log p_i$，其中 $p_i=v_i/12$。由 $-t\log t$ 的凹性，得 $H\left(x\right)\ge H\left(y\right)\ge H\left(w\right)$ 和 $H\left(x\right)\ge H\left(z\right)\ge H\left(w\right)$。
:::

::: exercise {#ex-ma-70 title="von Neumann 迹不等式"}
设

$$
A = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}, \qquad
B = \begin{bmatrix} 0 & 2 \\ 2 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 求两者的奇异值。
2. 验证 $\displaystyle \left\lvert \tr\left(A^{\mathsf{T}} B\right) \right\rvert\leq \sum_i \sigma_i\left(A\right)\sigma_i\left(B\right)$。
3. 求 $\max_{ Q^{\mathsf{T}} Q = I} \tr\left(A Q B\right)$。
4. 解释奇异向量对齐与迹最大化的关系。
:::

::: solution {fold="closed"}
因为 $A^{\mathsf T}A=\diag\left(9,1\right)$、$B^{\mathsf T}B=4I$，奇异值分别为 $3,1$ 与 $2,2$。$A^{\mathsf T}B$ 对角元均为零，故迹的绝对值为 $0$，小于上界 $3\cdot2+1\cdot2=8$。

对正交 $Q$，$QB$ 的奇异值不变，且 $A=A^{\mathsf T}$，故 $\tr\left(AQB\right)\le8$。取 $Q=\begin{bmatrix}0&1\\1&0\end{bmatrix}$，则 $QB=2I$，此时迹恰为 $8$。在本例中 $QB$ 和 $A$ 能以相同的左右奇异向量基写成非负对角形式，因而各项同序相乘达到上界。这里允许反射，所取 $Q$ 的行列式为 $-1$。若只允许旋转，则 $\tr\left(AQB\right)=6q_{12}+2q_{21}$ 中有 $q_{21}=-q_{12}$，最大值降为 $4$。可与 @ref(ex-ma-47) 对照。
:::

::: exercise {#ex-ma-71 title="算子单调性反例"}
设

$$
A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}, \qquad
B = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}.
$$ {numbered=false}

1. 证明 $A \succeq B \succ 0$。
2. 计算 $A^2 - B^2$。
3. 判断 $A^2 - B^2$ 是否半正定。
4. 解释为何标量函数 $f\left(x\right) = x^2$ 在正数域上单调递增，却不是算子单调函数。
:::

::: solution {fold="closed"}
$B$ 的两个顺序主子式均为 $1$，且 $A-B=\diag\left(1,0\right)\succeq0$。分别平方得

$$
\begin{aligned}
A^2&=\begin{bmatrix}5&4\\4&5\end{bmatrix},\\
B^2&=\begin{bmatrix}2&3\\3&5\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

差矩阵为 $\begin{bmatrix}3&1\\1&0\end{bmatrix}$，行列式为 $-1$，故不定。具体地，在 $\left(1,-2\right)^{\mathsf T}$ 上二次型值为 $3-4=-1$。

若两矩阵可交换，同时酉对角化后便可逐项平方保序。这里 $AB$ 与 $BA$ 的右上角分别为 $4$ 和 $3$，不能同时对角化，这个反例已经否定了算子单调性。
:::

::: exercise {#ex-ma-72 title="对数行列式的凸性与 Golden–Thompson 不等式"}
取 $A=\diag\left(1,-1\right)$、$B=\begin{bmatrix}0&1\\1&0\end{bmatrix}$。

1. 证明 $X\mapsto-\log\det X$ 在正定矩阵锥上是凸函数。
2. 利用 Löwner–Heinz 不等式说明平方根函数的算子单调性。
3. 直接计算并验证 $\tr\left(\mathrm e^{A+B}\right)\le\tr\left(\mathrm e^A\mathrm e^B\right)$。
4. 说明 Lie–Trotter 乘积公式在 Golden–Thompson 不等式证明中的作用。
:::

::: solution {fold="closed"}
**凸性**　固定 $X\succ0$ 和埃尔米特方向 $H$。令 $\mu_i$ 为 $X^{-1/2}HX^{-1/2}$ 的特征值，记 $f\left(t\right)=-\log\det\left(X+tH\right)$。从 $X+tH$ 两侧提出 $X^{1/2}$，在保持正定的区间上得到

$$
\begin{aligned}
f\left(t\right)&=f\left(0\right)\\
&\quad-\sum_i\log\left(1+t\mu_i\right),\\
f''\left(t\right)&=\sum_i\frac{\mu_i^2}{\left(1+t\mu_i\right)^2}\ge0.
\end{aligned}
$$ {numbered=false}

若 $H\ne0$，则至少一个 $\mu_i$ 非零，故二阶导数严格为正。任一非退化线段上的限制都严格凸，故原函数严格凸。再在 Löwner–Heinz 不等式中取 $p=1/2$，就有 $0\preceq X\preceq Y$ 蕴含 $X^{1/2}\preceq Y^{1/2}$。

**两个迹**　$A^2=B^2=I$，$AB+BA=0$，故 $\left(A+B\right)^2=2I$。矩阵 $A+B$ 的迹为零，特征值为 $\pm\sqrt2$。另一方面，将指数级数按奇偶次分组，有 $\mathrm e^B=I\cosh 1+B\sinh 1$。因为 $\mathrm e^A$ 对角而 $B$ 对角元全零，得

$$
\begin{aligned}
\tr\left(\mathrm e^{A+B}\right)&=2\cosh\sqrt2\approx4.3564,\\
\tr\left(\mathrm e^A\mathrm e^B\right)&=2\cosh^2 1\approx4.7622.
\end{aligned}
$$ {numbered=false}

**极限**　按 @ref(thm-ma-golden-trace) 的证明，令 $F_m=\tr\left(\left(\mathrm e^{A/m}\mathrm e^{B/m}\right)^m\right)$。乘积公式给出 $F_m$ 的极限是第一个迹，$F_1$ 是第二个迹。还需要证明 $F_{2m}\le F_m$ 才能沿二的幂次取极限得到大小关系。
:::

### 矩阵函数

先用 @ref(ex-ma-73) 和 @ref(ex-ma-74) 比较对角矩阵与幂零矩阵，再把两种计算合在 @ref(ex-ma-75) 的若尔当块上。@ref(ex-ma-76) 从级数构造旋转，@ref(ex-la-95) 从运动方程恢复旋转矩阵。对数和平方根见 @ref(ex-ma-77) 与 @ref(ex-ma-78)，非交换乘积见 @ref(ex-ma-79)。读过 @ref(sec-ma-contour) 后再做 @ref(ex-ma-80)。

::: exercise {#ex-ma-73 title="对角矩阵的指数与三角函数"}
设 $A=\diag\left(2,-1\right)$，$t\in\RR$。求 $\mathrm e^A$、$\mathrm e^{tA}$、$\sin A$、$\cos A$ 与 $A^{-1}$，并验证 $\det\left(\mathrm e^A\right)=\mathrm e^{\tr A}$。

**提示**　先用 @ref(eq-ma-func-diag) 判断每个结果的非对角元。逐元素求余弦时，这些位置会得到什么数？
:::

::: solution {fold="closed"}
$A^k=\diag\left(2^k,\left(-1\right)^k\right)$。代入 @ref(eq-ma-expm) 的级数，得到两个标量指数级数，非对角元保持为零。对正弦、余弦同理，注意正弦为奇函数而余弦为偶函数。若逐元素求余弦，非对角元会变成 $\cos 0=1$，与矩阵余弦的结果不同。因此

$$
\begin{aligned}
\mathrm e^{tA}&=\diag\left(\mathrm e^{2t},\mathrm e^{-t}\right),\\
\mathrm e^A&=\diag\left(\mathrm e^2,\mathrm e^{-1}\right),\\
\sin A&=\diag\left(\sin 2,-\sin 1\right),\\
\cos A&=\diag\left(\cos 2,\cos 1\right).
\end{aligned}
$$ {numbered=false}

原矩阵的两个对角元非零，取倒数得 $A^{-1}=\diag\left(1/2,-1\right)$。又 $\det\left(\mathrm e^A\right)=\mathrm e^2\mathrm e^{-1}=\mathrm e$，而 $\tr A=2-1=1$，两边相等。
:::

::: exercise {#ex-ma-74 title="幂零矩阵的指数"}
设

$$
N = \begin{bmatrix}
0 & 2 & 0 \\
0 & 0 & 3 \\
0 & 0 & 0
\end{bmatrix}.
$$ {numbered=false}

1. 求 $N^2$ 与 $N^3$。
2. 计算 $\mathrm e^{N}$。
3. 计算 $\mathrm e^{tN}$。
4. 计算 $\mathrm e^{-N}$。
5. 验证 $\mathrm e^{N}\mathrm e^{-N} = I$。

**提示**　先沿 $e_3$ 的方向追踪 $N$ 的连续作用，再判断指数级数从哪一项起恒为零。
:::

::: solution {fold="closed"}
$N$ 把 $e_3$ 送到 $3e_2$，再送到 $6e_1$，最后送到零。因此 $N^2$ 只有第 $\left(1,3\right)$ 元为 $6$，$N^3=0$。指数级数中从三次项开始的每一项都为零，故

$$
\begin{aligned}
\mathrm e^{tN}&=I+tN+\tfrac12t^2N^2\\
&=\begin{bmatrix}
1&2t&3t^2\\0&1&3t\\0&0&1
\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

分别取 $t=1$ 和 $t=-1$，得到

$$
\begin{aligned}
\mathrm e^N&=\begin{bmatrix}1&2&3\\0&1&3\\0&0&1\end{bmatrix},\\
\mathrm e^{-N}&=\begin{bmatrix}1&-2&3\\0&1&-3\\0&0&1\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

相乘时一次项抵消，二次项的系数为 $1/2-1+1/2=0$，更高次幂都为零。故乘积为 $I_3$。特别要注意，改变 $t$ 的符号不改变右上角的二次项。
:::

::: exercise {#ex-ma-75 title="若尔当块的指数与初值问题"}
设

$$
A = \begin{bmatrix}
-2 & 1 & 0 \\
0 & -2 & 1 \\
0 & 0 & -2
\end{bmatrix}.
$$ {numbered=false}

1. 求 $\mathrm e^{tA}$。
2. 求解初值问题 $\dot x = A x$，$x\left(0\right) = \left(0, 0, 1\right)^{\mathsf{T}}$。
3. 分析 $t\to+\infty$ 时解的长期行为。
4. 解释若尔当块为何会产生多项式与指数函数的乘积。

**提示**　先分离标量矩阵与幂零部分。求出矩阵指数后，初值选中了其中哪一列？
:::

::: solution {fold="closed"}
写 $A=-2I+N$。$N$ 的第一条上对角线为 $1$，$N^2=e_1e_3^{\mathsf T}$，$N^3=0$。由于 $-2I$ 与 $N$ 可交换，故

$$
\begin{aligned}
\mathrm e^{tA}&=\mathrm e^{-2t}\left(I+tN+t^2N^2/2\right)\\
&=\mathrm e^{-2t}\begin{bmatrix}
1&t&t^2/2\\0&1&t\\0&0&1
\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

初值为 $e_3$，取第三列即得 $x\left(t\right)=\mathrm e^{-2t}\left(t^2/2,t,1\right)^{\mathsf T}$。代入 $t=0$ 得 $e_3$。为核对微分方程，令 $y\left(t\right)=\mathrm e^{2t}x\left(t\right)$，则 $y'\left(t\right)=\left(t,1,0\right)^{\mathsf T}=Ny\left(t\right)$，故 $x'=\left(-2I+N\right)x$。

对 $j=0,1,2$，都有 $t^j\mathrm e^{-2t}\to0$，故解趋于零。一般 $m$ 阶块的幂零部分满足 $N^m=0$，所以指数中的多项式最高次数为 $m-1$。具体解的次数还取决于初值，例如取 $e_1$ 时只剩常数项。
:::

::: exercise {#ex-ma-76 title="旋转矩阵与矩阵指数"}
设 $\omega,t\in\RR$，考察系统 $\dot x=Ax$，其中

$$
A = \begin{bmatrix} 0 & -\omega \\ \omega & 0 \end{bmatrix}.
$$ {numbered=false}

1. 计算 $A^2, A^3, A^4$。
2. 从泰勒级数推导 $\mathrm e^{tA}$。
3. 证明 $\mathrm e^{tA}$ 为正交矩阵。
4. 证明其行列式为 $1$。
5. 求解 $\omega = 2$、初始状态 $x_0 = \left(1, 0\right)^{\mathsf{T}}$ 时的动力系统轨迹。

**提示**　把 $\omega$ 作为因子提出，避免在 $\omega=0$ 时除以它。
:::

::: solution {fold="closed"}
直接相乘得 $A^2=-\omega^2I$、$A^3=-\omega^2A$、$A^4=\omega^4I$。写 $A=\omega K$，其中 $K=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$，令 $\theta=\omega t$。由 $K^2=-I$，偶次项与奇次项的系数之和分别为

$$
\begin{aligned}
c&=\sum_{j=0}^\infty\frac{\left(-1\right)^j\theta^{2j}}{\left(2j\right)!}=\cos\theta,\\
s&=\sum_{j=0}^\infty\frac{\left(-1\right)^j\theta^{2j+1}}{\left(2j+1\right)!}=\sin\theta.
\end{aligned}
$$ {numbered=false}

因此 $R=\mathrm e^{tA}=cI+sK=\begin{bmatrix}c&-s\\s&c\end{bmatrix}$。两列内积为 $-cs+sc=0$，各自长度的平方为 $c^2+s^2=1$，故 $R^{\mathsf T}R=I$。直接计算也得 $\det R=c^2+s^2=1$。当 $\omega=0$ 时 $R=I$，上述计算仍成立。

取 $\omega=2$、$x_0=e_1$，解为 $x\left(t\right)=\left(\cos\left(2t\right),\sin\left(2t\right)\right)^{\mathsf T}$，从 $\left(1,0\right)^{\mathsf T}$ 出发沿单位圆逆时针运动，最小正周期为 $\pi$。
:::

::: exercise {#ex-ma-77 title="矩阵平方根与对数"}
设

$$
A = \begin{bmatrix} 5 & 4 \\ 4 & 5 \end{bmatrix}.
$$ {numbered=false}

用正定平方根、正定立方根和主对数的约定，求 $A^{1/2}$、$A^{-1/2}$、$\log A$ 与 $A^{1/3}$，并验证 $\left(A^{1/2}\right)^2=A$ 与 $\mathrm e^{\log A}=A$。

**提示**　分别考察两坐标相等和互为相反数的向量。四个函数共用同一组特征向量。
:::

::: solution {fold="closed"}
每一行的元素之和均为 $9$，而第一列减去第二列为 $\left(1,-1\right)^{\mathsf T}$。故 $q_\pm=\left(1,\pm1\right)^{\mathsf T}/\sqrt2$ 分别对应特征值 $9,1$。令 $P=q_+q_+^{\mathsf T}$，则 $I-P=q_-q_-^{\mathsf T}$。对题中四个函数都可用

$$
f\left(A\right)=f\left(9\right)P+f\left(1\right)\left(I-P\right).
$$ {numbered=false}

例如 $A^{1/2}=3P+\left(I-P\right)=I+2P$。记 $c=\sqrt[3]9$，代入其余标量值并展开得

$$
\begin{aligned}
A^{1/2}&=\begin{bmatrix}2&1\\1&2\end{bmatrix},\\
A^{-1/2}&=\tfrac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix},\\
\log A&=\left(\log 3\right)\begin{bmatrix}1&1\\1&1\end{bmatrix},\\
A^{1/3}&=\tfrac12\begin{bmatrix}c+1&c-1\\c-1&c+1\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

利用 $P^2=P$，有 $\left(I+2P\right)^2=I+8P=A$。又 $\log A=\left(\log 9\right)P$，故由 @ref(eq-ma-func-special)，$\mathrm e^{\log A}=I-P+9P=A$。
:::

::: exercise {#ex-ma-78 title="Neumann 级数与矩阵对数"}
设

$$
A = \begin{bmatrix} 0.2 & 0.1 \\ 0 & 0.3 \end{bmatrix}.
$$ {numbered=false}

1. 求谱半径。
2. 判断 Neumann 级数是否收敛。
3. 求 $\left(I - A\right)^{-1}$。
4. 取 Neumann 级数的前 $5$ 项近似 $\left(I-A\right)^{-1}$，用诱导无穷范数计算误差。
5. 用矩阵对数级数前 $5$ 个非零项近似 $\log\left(I+A\right)$，仍用诱导无穷范数估计截断误差。

**提示**　两个级数的起始指标不同。对非负矩阵，用行和求诱导无穷范数时，可以先看全一向量在矩阵作用下如何变化。
:::

::: solution {fold="closed"}
$A$ 上三角，故 $\rho\left(A\right)=0.3$。又 $\left\lVert A\right\rVert_\infty=0.3$，因此两个级数都绝对收敛。直接求逆得

$$
\left(I-A\right)^{-1}=\begin{bmatrix}5/4&5/28\\0&10/7\end{bmatrix}.
$$ {numbered=false}

令 $a=0.2,b=0.3$。因为 $A$ 的右上角为 $b-a$，故 $A^k$ 的右上角为 $b^k-a^k$。确实，初始 $k=0$ 时该式为零。将 $A^k$ 右乘 $A$ 后，右上角为 $a^k\left(b-a\right)+b\left(b^k-a^k\right)=b^{k+1}-a^{k+1}$。逐项求和得

$$
\sum_{k=0}^4 A^k=\begin{bmatrix}1.2496&0.1755\\0&1.4251\end{bmatrix}.
$$ {numbered=false}

每个 $A^k$ 都非负且各行和均为 $0.3^k$，所以余项的无穷范数恰为 $0.3^5/0.7\approx0.00347143$。

取 $\displaystyle L_5=\sum_{k=1}^5\left(-1\right)^{k-1}A^k/k$，得到

$$
L_5\approx\begin{bmatrix}0.182331&0.080130\\0&0.262461\end{bmatrix}.
$$ {numbered=false}

将尾项中 $1/k$ 放大至 $1/6$ 后求几何级数，得

$$
\begin{aligned}
&\left\lVert\log\left(I+A\right)-L_5\right\rVert_\infty\\
&\le\frac{0.3^6}{6\left(1-0.3\right)}<0.000174.
\end{aligned}
$$ {numbered=false}

还可沿用 $A^k$ 的右上角公式，对数的两个对角元分别为 $\log 1.2,\log 1.3$，右上角为后者减前者。用未舍入的 $L_5$ 计算，实际误差约为 $0.0000967$。这里也可以只算两个标量余项。令 $r\left(x\right)$ 表示 $\log\left(1+x\right)$ 减去其五次泰勒多项式。因 $r'\left(x\right)=-x^5/\left(1+x\right)$，有 $r\left(b\right)<r\left(a\right)<0$。误差矩阵的第一行是 $r\left(a\right),r\left(b\right)-r\left(a\right)$，第二行是 $0,r\left(b\right)$。每行元素的绝对值之和都等于 $\left\lvert r\left(b\right)\right\rvert$。
:::

::: exercise {#ex-ma-79 title="矩阵指数的非交换性"}
设

$$
A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \qquad
B = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 求 $\mathrm e^{A}$ 与 $\mathrm e^{B}$。
2. 求 $\mathrm e^{A + B}$。
3. 计算 $\mathrm e^{A}\mathrm e^{B}$。
4. 验证二者不相等。
5. 求交换子 $\left[A, B\right]$。
6. 使用 Baker–Campbell–Hausdorff（BCH）公式分析 $\mathrm e^{tA}\mathrm e^{tB}$ 与 $\mathrm e^{t\left(A + B\right)}$ 在小 $t$ 下的差异阶数。

**提示**　在 $t=0$ 附近用 @ref(sec-ma-log-sqrt) 中的对数级数展开乘积的主对数，保留到二次项。
:::

::: solution {fold="closed"}
$A^2=B^2=0$，所以 $\mathrm e^A=I+A$、$\mathrm e^B=I+B$。而 $C=A+B$ 满足 $C^2=I$，把指数级数按奇偶项分组得到

$$
\begin{aligned}
\mathrm e^A\mathrm e^B&=\begin{bmatrix}2&1\\1&1\end{bmatrix},\\
\mathrm e^C&=I\cosh 1+C\sinh 1\\
&=\begin{bmatrix}\cosh 1&\sinh 1\\\sinh 1&\cosh 1\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

第一个矩阵的两个对角元不同，第二个相同。又 $AB=\diag\left(1,0\right)$、$BA=\diag\left(0,1\right)$，交换子 $[A,B]=AB-BA=\diag\left(1,-1\right)$。

令 $P\left(t\right)=\mathrm e^{tA}\mathrm e^{tB}$。当 $t$ 充分接近零时，$P\left(t\right)$ 接近单位矩阵，主对数可按级数展开。本例中 $P\left(t\right)=I+tC+t^2AB$，代入得

$$
\begin{aligned}
\log P\left(t\right)&=tC+t^2\left(AB-C^2/2\right)\\
&\quad+O\left(t^3\right)\\
&=tC+\tfrac12 t^2\left[A,B\right]\\
&\quad+O\left(t^3\right).
\end{aligned}
$$ {numbered=false}

这正是 BCH 公式的前两阶。再取指数，二次项中来自 $\left(tC\right)^2/2$ 的部分与 $\mathrm e^{tC}$ 的二次项抵消。于是

$$
\begin{aligned}
P\left(t\right)-\mathrm e^{tC}
&=\tfrac12t^2\left[A,B\right]\\
&\quad+O\left(t^3\right).
\end{aligned}
$$ {numbered=false}

由于交换子的谱范数为 $1$，差的谱范数除以 $t^2$ 后趋于 $1/2$，故差异恰为二阶。
:::

::: exercise {#ex-ma-80 title="预解式与解析函数演算"}
设

$$
A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}.
$$ {numbered=false}

1. 求预解式 $R\left(z;A\right)=\left(zI-A\right)^{-1}$。
2. 确定预解式的极点及阶数。
3. 设 $\Gamma$ 为以 $1$ 为圆心、沿逆时针方向的圆周，$f$ 在包含该闭圆盘的开集上解析。利用 @ref(eq-ma-cauchy-func) 和柯西积分公式求 $f\left(A\right)$，解释为何右上角为 $f'\left(1\right)$。
4. 推广到任意阶若尔当块 $J_m\left(\lambda\right)$，此时把圆心改为 $\lambda$ 并对新圆盘作同样的解析性假设。

**提示**　先把 $zI-A$ 写成标量矩阵减去幂零矩阵。一般块的右上角最先在哪个幂次中出现？
:::

::: solution {fold="closed"}
记 $N=A-I$，则 $N^2=0$。对 $z\ne1$，记 $w=1/\left(z-1\right)$，由 $\left(I-wN\right)\left(I+wN\right)=I$ 可得

$$
\begin{aligned}
R\left(z;A\right)&=wI+w^2N\\
&=\begin{bmatrix}w&w^2\\0&w\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

对角元在 $1$ 处有一阶极点，右上角有二阶极点，故预解式的极点阶数为二。对积分逐项应用柯西公式和一阶导数公式，得到

$$
\begin{aligned}
f\left(A\right)&=f\left(1\right)I+f'\left(1\right)N\\
&=\begin{bmatrix}f\left(1\right)&f'\left(1\right)\\0&f\left(1\right)\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

一般地，记 $J_m\left(\lambda\right)=\lambda I+N$，则 $N^m=0$，$N^{m-1}\ne0$。有限几何级数中 $N^j$ 的系数为 $\left(z-\lambda\right)^{-j-1}$，最高一项不为零，故极点阶数为 $m$。由柯西导数公式，

$$
\frac1{2\pi\mathrm i}\oint_\Gamma
\frac{f\left(z\right)}{\left(z-\lambda\right)^{j+1}}\dif z
=\frac{f^{\left(j\right)}\left(\lambda\right)}{j!}.
$$ {numbered=false}

于是第 $j$ 条上对角线的各元素都等于右端，其中 $0\le j<m$，第零条指主对角线。
:::

### 矩阵扰动理论

先用 @ref(eq-ma-neumann) 估计逆的变化，再用 @ref(prop-la-matrix-identities) 处理可精确求解的低秩更新。@ref(ex-ma-92) 同时允许系数矩阵和右端变化。

::: exercise {#ex-ma-89 title="逆矩阵的一阶扰动"}
设

$$
\begin{aligned}
A&=\begin{bmatrix}3&1\\1&2\end{bmatrix},\\
E&=\diag\left(0.01,-0.02\right).
\end{aligned}
$$ {numbered=false}

1. 求 $A^{-1}$；
2. 求精确的 $\left( A + E\right)^{-1}$；
3. 使用一阶近似 $\left( A + E\right)^{-1} \approx A^{-1} - A^{-1} E A^{-1}$ 计算近似逆；
4. 用 Frobenius 范数计算近似误差。
5. 将扰动缩小至原来的十分之一，比较误差变化。
:::

::: solution {fold="closed"}
记 $H=A+E$，则 $\det A=5$，$\det H=3.01\cdot1.98-1=4.9598$。二阶求逆公式给出

$$
\begin{aligned}
A^{-1}&=\frac15\begin{bmatrix}2&-1\\-1&3\end{bmatrix},\\
H^{-1}&=\frac1{4.9598}\begin{bmatrix}1.98&-1\\-1&3.01\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

令 $X=A^{-1}E$，则 $H^{-1}=\left(I+X\right)^{-1}A^{-1}$。因 $\left\lVert X\right\rVert_\infty=0.014<1$，可取几何级数的前两项作近似。记 $G=\left(I-X\right)A^{-1}$，则

$$
G=\begin{bmatrix}0.3992&-0.2016\\-0.2016&0.6068\end{bmatrix}.
$$ {numbered=false}

精确余项为 $X^2\left(I+X\right)^{-1}A^{-1}$，故误差关于扰动是二阶的。具体地，$E$ 改成 $tE$ 后，余项为 $t^2X^2\left(I+tX\right)^{-1}A^{-1}$。当 $\left\lvert t\right\rvert\le1$ 时，逆因子的无穷范数至多为 $1/\left(1-0.014\right)$，与 $t$ 无关。对原余项逐项平方求和再开方，$E$ 与 $E/10$ 的误差分别约为 $8.52516\times10^{-5}$、$8.43809\times10^{-7}$，后者约为前者的百分之一。
:::

::: exercise {#ex-ma-90 title="Sherman–Morrison 公式"}
设

$$
\begin{aligned}
A&=\diag\left(2,3\right),\\
u&=\left(1,2\right)^{\mathsf T},\quad v=\left(2,1\right)^{\mathsf T}.
\end{aligned}
$$ {numbered=false}

1. 计算 $A + u v^{\mathsf{T}}$；
2. 使用 Sherman–Morrison 公式求其逆矩阵；
3. 使用普通求逆验证结果；
4. 使用矩阵行列式引理计算其行列式。
:::

::: solution {fold="closed"}
$A+uv^{\mathsf T}=\begin{bmatrix}4&1\\4&5\end{bmatrix}$。由 $A^{-1}u=\left(1/2,2/3\right)^{\mathsf T}$、$v^{\mathsf T}A^{-1}=\left(1,1/3\right)$，得 $d=1+1+2/3=8/3$。因此

$$
\begin{aligned}
&\left(A+uv^{\mathsf T}\right)^{-1}\\
&=A^{-1}-\frac38\begin{bmatrix}1/2&1/6\\2/3&2/9\end{bmatrix}\\
&=\frac1{16}\begin{bmatrix}5&-1\\-4&4\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

行列式引理给出 $\det A\cdot d=6\cdot8/3=16$，与直接计算 $4\cdot5-4\cdot1$ 一致。交换对角元、将非对角元变号再除以 $16$，也得到上述逆矩阵。
:::

::: exercise {#ex-ma-91 title="Woodbury 矩阵恒等式"}
设 $A,C$ 可逆，令 $Y=A^{-1}U$、$S=C^{-1}+VY$，假设 $S$ 可逆。通过直接乘法或分块矩阵求逆证明

$$
\begin{aligned}
&\left(A+UCV\right)^{-1}\\
&=A^{-1}-YS^{-1}VA^{-1}.
\end{aligned}
$$ {numbered=false}

当 $A$ 为 $n$ 阶矩阵、$C$ 为 $k$ 阶矩阵且 $k \ll n$ 时，在已有高效 $A$ 求解器的前提下，该方法能够显著减少哪些计算量？
:::

::: solution {fold="closed"}
令 $Z=VA^{-1}$。左乘 $A+UCV$ 后，右端化为

$$
\begin{aligned}
&I+UCZ-U\left(I+CVY\right)S^{-1}Z\\
&=I+UCZ-UCS S^{-1}Z=I,
\end{aligned}
$$ {numbered=false}

其中用了 $I+CVY=CS$。给定右端 $b$，先解 $AY=U$ 与 $Az=b$，再解 $St=Vz$，所求解为 $z-Yt$。除已有求解器处理的 $k+1$ 个右端外，稠密乘积 $VY$ 需 $O\left(nk^2\right)$ 运算，小系统的分解需 $O\left(k^3\right)$。因此避免了重新分解更新后的大矩阵，额外开销仍依赖 $n$。
:::

::: exercise {#ex-ma-92 title="线性方程组误差传播"}
设 $A$ 可逆，$Ax=b\ne0$，且 $\left(A+\Delta A\right)\left(x+\Delta x\right)=b+\Delta b$。使用同一向量范数和相应的诱导矩阵范数，记 $q=\left\lVert A^{-1}\Delta A\right\rVert<1$。证明

$$
\begin{aligned}
\left\lVert \Delta x\right\rVert&\le\frac{\left\lVert A^{-1}\right\rVert}{1-q}\\
&\quad{}\cdot\left(\left\lVert \Delta b\right\rVert+\left\lVert \Delta A\right\rVert\left\lVert x\right\rVert\right).
\end{aligned}
$$ {numbered=false}

将其改写为相对误差界。如果把分母中的 $q$ 换成 $\kappa\left(A\right)\left\lVert \Delta A\right\rVert/\left\lVert A\right\rVert$，还需什么条件？
:::

::: solution {fold="closed"}
由 $q<1$ 与 @ref(eq-ma-neumann) 可知 $I+A^{-1}\Delta A$ 可逆，所以扰动后的方程存在唯一解。两式相减并左乘 $A^{-1}$，有

$$
\begin{aligned}
&\left(I+A^{-1}\Delta A\right)\Delta x\\
&=A^{-1}\left(\Delta b-\Delta A\,x\right).
\end{aligned}
$$ {numbered=false}

令 $F=A^{-1}\Delta A$。对 $-F$ 用 @ref(eq-ma-neumann)，由 $\left\lVert I\right\rVert=1$ 和次乘性得到 $\left\lVert \left(I+F\right)^{-1}\right\rVert\le1/\left(1-q\right)$。代回上式，取范数并用三角不等式即得绝对误差界。

记 $\eta_A=\left\lVert \Delta A\right\rVert/\left\lVert A\right\rVert$、$\eta_b=\left\lVert \Delta b\right\rVert/\left\lVert b\right\rVert$。两端除以 $\left\lVert x\right\rVert$，再用 $\left\lVert b\right\rVert\le\left\lVert A\right\rVert\left\lVert x\right\rVert$，可得

$$
\frac{\left\lVert \Delta x\right\rVert}{\left\lVert x\right\rVert}
\le\frac{\kappa\left(A\right)}{1-q}\left(\eta_b+\eta_A\right).
$$ {numbered=false}

虽然 $q\le\kappa\left(A\right)\eta_A$，但只有再假设 $\kappa\left(A\right)\eta_A<1$，才能把分母换成较小的正数 $1-\kappa\left(A\right)\eta_A$。

例如取谱范数，令 $A=\diag\left(1,0.01\right)$、$\Delta A=\diag\left(0.02,0\right)$。此时 $q=0.02$，而 $\kappa_2\left(A\right)\eta_A=100\cdot0.02=2$。若直接替换，右端会变成负数。
:::

### 特征值、主方向与伪谱

先在 @ref(ex-ma-93) 中观察特征基的条件数，再在 @ref(ex-ma-94) 中只改变谱间隔。若不存在特征基，改用 @ref(eq-ma-pseudospectrum) 中的最小奇异值刻画扰动。

::: exercise {#ex-ma-93 title="Bauer–Fike 定理"}
设

$$
\begin{aligned}
A&=\begin{bmatrix}1&100\\0&2\end{bmatrix},\\
E&=\begin{bmatrix}0&0\\0.001&0\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

1. 求原矩阵特征值。
2. 求扰动后的特征值。
3. 构造列归一化的特征向量矩阵 $V$。
4. 计算 $\kappa_2\left(V\right)$。
5. 利用 Bauer–Fike 定理估计谱扰动范围。
6. 将 $A$ 换为特征值相同的对角矩阵，比较两者的扰动敏感性。
:::

::: solution {fold="closed"}
$A$ 是上三角矩阵，特征值为 $1,2$。扰动后特征方程为 $\left(\lambda-1\right)\left(\lambda-2\right)-0.1=0$，故两根为 $\left(3\pm\sqrt{1.4}\right)/2$，约为 $2.0916,0.9084$。两者到原谱的距离均约为 $0.0916$。

解特征方程组，可取两列为 $e_1$ 和 $\left(100,1\right)^{\mathsf T}/\sqrt{10001}$。令 $c=100/\sqrt{10001}$，则

$$
V^{\mathsf T}V=\begin{bmatrix}1&c\\c&1\end{bmatrix}.
$$ {numbered=false}

它的特征值为 $1\pm c$，所以

$$
\begin{aligned}
\kappa_2\left(V\right)&=\sqrt{\frac{1+c}{1-c}}\\
&=\sqrt{10001}+100\\
&\approx200.005.
\end{aligned}
$$ {numbered=false}

$\left\lVert E\right\rVert_2=0.001$。由 @ref(thm-ma-bauer-fike)，新谱位于以 $1,2$ 为圆心、半径约为 $0.200005$ 的两闭圆盘之并。两圆心相距 $1$，超过半径之和。沿 $A+tE$ 令 $t$ 从 $0$ 增到 $1$，两个根始终在这两个分离的圆盘内，故每盘各有一根。两列越接近平行，$1-c$ 越小，界越大。

若换成 $\diag\left(1,2\right)$，可取 $V=I$，圆盘半径只有 $0.001$。施加题中同一个 $E$ 后矩阵仍为三角阵，实际位移为零。
:::

::: exercise {#ex-ma-94 title="Davis–Kahan 特征向量扰动"}
考察

$$
\begin{aligned}
A&=\diag\left(1+\delta,1\right),\\
E&=\begin{bmatrix}0&\varepsilon\\\varepsilon&0\end{bmatrix},
\end{aligned}
$$ {numbered=false}

其中 $\delta > 0,\; \varepsilon \geq 0$。

1. 求 $A + E$ 的最大特征值。
2. 求主特征向量相对于第一坐标轴的旋转角 $\theta$。
3. 证明 $\tan\left(2\theta\right) = 2\varepsilon / \delta$。
4. 固定 $\varepsilon = 0.01$，分别令 $\delta = 1, 0.1, 0.01, 0.001$ 比较旋转角度。
5. 解释谱间隔为何对 PCA 主方向稳定性至关重要。
6. 用原最大特征值和受扰后的较小特征值计算 @ref(thm-ma-davis-kahan) 中可用的间隔，比较实际角度的正弦和上界。
:::

::: solution {fold="closed"}
记 $r=\sqrt{\delta^2+4\varepsilon^2}$。由特征方程 $\left(\lambda-1-\delta\right)\left(\lambda-1\right)=\varepsilon^2$，最大特征值为 $1+\left(\delta+r\right)/2$。

取单位向量 $v=\left(\cos\theta,\sin\theta\right)^{\mathsf T}$，瑞利商为

$$
\begin{aligned}
v^{\mathsf T}\left(A+E\right)v
&=1+\frac{\delta}{2}\\
&\quad+\frac{\delta}{2}\cos\left(2\theta\right)\\
&\quad+\varepsilon\sin\left(2\theta\right).
\end{aligned}
$$ {numbered=false}

最后两项之和是 $\left(\delta/2,\varepsilon\right)$ 与单位向量的内积，方向一致时最大。故 $\cos\left(2\theta\right)=\delta/r$，$\sin\left(2\theta\right)=2\varepsilon/r$。选第一分量为正的主特征向量，则 $0\le\theta<\pi/4$，相除得 $\tan\left(2\theta\right)=2\varepsilon/\delta$。取 $\varepsilon=0.01$，由反正切函数计算得到

| $\delta$ | $\theta$ | 首特征值增量 |
| --- | --- | --- |
| 1 | 0.57° | 0.000100 |
| 0.1 | 5.65° | 0.000990 |
| 0.01 | 31.72° | 0.006180 |
| 0.001 | 43.57° | 0.009512 |

增量为 $\left(r-\delta\right)/2$，始终不超过 $0.01$。但当间隔远小于扰动时，角度接近 $45^\circ$。因此 PCA 中相近的前两个特征值会使第一主方向难以稳定估计。四个方向见 @ref(fig-ma-gap-rotation)。

**定理中的间隔**　本题的 $\delta$ 是原矩阵的两个特征值之差。若把原首特征值视为单点区间，受扰后的次特征值为 $1+\left(\delta-r\right)/2$，到该区间的距离为 $h=\left(\delta+r\right)/2$。取这个距离作定理中的间隔，得到 $\sin\theta\le\varepsilon/h$。由特征方程第二行还可得到 $\tan\theta=\varepsilon/h$，从而直接核对这个界。

例如 $\delta=0.01$ 时，$h\approx0.016180$，$\sin\theta\approx0.525731$，上界约为 $0.618034$。此时不满足 @ref(ex-ma-gap-rotation) 中扰动小于原间隔一半的条件，但这里已求出 $h$，仍可直接应用定理。数值核对见[配套实验第 6 组](../chapters/ch-lab-02-matrix-analysis.html)。
:::

::: exercise {#ex-ma-95 title="若尔当块的谱敏感性"}
设

$$
J = \begin{bmatrix}
0 & 1 & 0 \\
0 & 0 & 1 \\
0 & 0 & 0
\end{bmatrix},\quad E=\varepsilon e_3e_1^{\mathsf T},
$$ {numbered=false}
其中 $\varepsilon>0$，即 $E$ 仅在左下角有一个非零元。

1. 求 $J$ 的特征值。
2. 求 $J + E$ 的特征多项式。
3. 求扰动后的全部复特征值。
4. 证明特征值变化量为 $\varepsilon^{1/3}$ 量级。
5. 将结论推广到 $n$ 阶幂零若尔当块。
:::

::: solution {fold="closed"}
$J$ 严格上三角，三个特征值全为零。将 $zI-J-E$ 按最后一行展开，主对角线贡献 $z^3$，左下角项贡献 $-\varepsilon$。因此三根为

$$
z_k=\varepsilon^{1/3}\mathrm e^{2\pi\mathrm i k/3},
\quad k=0,1,2.
$$ {numbered=false}

对 $n\ge2$，左下角项的代数余子式等于 $\left(-1\right)^{n+1}\left(-1\right)^{n-1}=1$，因为删去末行首列后是对角元为 $-1$ 的下三角阵。故特征多项式为 $z^n-\varepsilon$，将上式的 $3$ 换成 $n$ 并取 $0\le k<n$ 即得各根。

扰动 $E=\varepsilon e_ne_1^{\mathsf T}$ 的谱范数为 $\varepsilon$，而每个新特征值到零的距离都恰为 $\varepsilon^{1/n}$。两者之比在 $\varepsilon$ 降至零时趋于无穷。这一构造只考察一个扰动方向。若把 $\varepsilon$ 当作开伪谱的阈值，该扰动恰在允许范围之外。二阶时完整的开伪谱见 @ref(ex-ma-jordan-radius)。
:::

::: exercise {#ex-ma-96 title="伪谱数值实验"}
设

$$
\begin{aligned}
A&=\begin{bmatrix}-1&20\\0&-2\end{bmatrix},\\
D&=\diag\left(-1,-2\right).
\end{aligned}
$$ {numbered=false}

在复平面网格上计算 $g\left(z\right) = \sigma_{\min}\left(z I - A\right)$，绘制 $g\left(z\right) = \varepsilon$（$\varepsilon = 0.01, 0.1, 0.5$）的等值线并与 $D$ 对比：

1. 比较两个矩阵的伪谱形状。
2. 判断伪谱是否可能进入右半复平面。
3. 分析非正规系统的鲁棒稳定性。
4. 求使 $A$ 的某个特征值到达虚轴所需的最小复矩阵扰动谱范数。
:::

::: solution {fold="closed"}
**等值线**　[配套实验第 7 组](../chapters/ch-lab-02-matrix-analysis.html) 在每个网格点对 $zI-M$ 作奇异值分解，取最后一个奇异值，结果见 @ref(fig-ma-pseudo-levels)。对 $D$，此值为 $\min\left(\left\lvert z+1\right\rvert,\left\lvert z+2\right\rvert\right)$，开伪谱是两个开圆盘之并。三个阈值下都在左半平面。对 $A$，取 $0.01$ 时仍有两个分离的区域，取 $0.1$ 和 $0.5$ 时区域已连通并越过虚轴。

**两片区域何时连通**　用 $M$ 同时表示两个矩阵之一，右上角为 $c=20$ 或 $c=0$。对 $zI-M$，记 $p=\left\lvert z+1\right\rvert$、$q=\left\lvert z+2\right\rvert$。其两个奇异值 $s_1\ge s_2$ 满足 $s_1s_2=pq$、$s_1^2+s_2^2=p^2+q^2+c^2$。故

$$
\begin{aligned}
s_1+s_2&=\sqrt{\left(p+q\right)^2+c^2},\\
s_1-s_2&=\sqrt{\left(p-q\right)^2+c^2}.
\end{aligned}
$$ {numbered=false}

在实线段 $[-2,-1]$ 上，$p+q=1$，故 $s_2$ 在中点最大。在垂直平分线上，$p=q$，故 $s_2$ 在中点最小。两值同为

$$
\frac{\sqrt{1+c^2}-c}{2}
=\frac{1}{2\left(\sqrt{1+c^2}+c\right)}.
$$ {numbered=false}

阈值不大于此值时，开伪谱与垂直平分线无交，两个谱点无法连通。严格大于时，整条实线段都在开伪谱内。对 $A$ 分界约为 $0.01249220$，对 $D$ 恰为 $0.5$。所以 $D$ 的两个开圆盘即使在最后一个实验阈值下仍不相交。

也可排除其他孤立区域。固定实部，沿竖线靠近实轴时，$p,q$ 都不增大，$\left\lvert p-q\right\rvert=\left\lvert p^2-q^2\right\rvert/\left(p+q\right)$ 不减小，故 $s_2$ 不增大。实轴上从线段外走向最近的谱点时，$\left\lvert p-q\right\rvert=1$，$p+q$ 逐渐减小。在线段内走向最近的谱点时，$p+q$ 不变，$\left\lvert p-q\right\rvert$ 逐渐增大。这样，开伪谱中的每个点都可沿区域内的折线走到一个谱点。

**为什么只需检查原点**　由 @ref(eq-ma-pseudospectrum)，让 $z$ 成为特征值所需的最小扰动范数为 $g\left(z\right)$。记 $a=z+1$、$b=z+2$。当 $\operatorname{Re}z\ge0$ 时，$\left\lvert a\right\rvert\ge1$、$\left\lvert b\right\rvert\ge2$，且

$$
\left(zI-A\right)^{-1}=\begin{bmatrix}
1/a&20/\left(ab\right)\\0&1/b
\end{bmatrix}.
$$ {numbered=false}

它的每个元素的模均不超过 $\left(-A\right)^{-1}$ 的对应元素。对任意向量 $x$，令 $y$ 的分量为 $\left\lvert x_i\right\rvert$。逐行用三角不等式，得到

$$
\left\lVert \left(zI-A\right)^{-1}x\right\rVert_2
\le\left\lVert \left(-A\right)^{-1}y\right\rVert_2.
$$ {numbered=false}

因 $\left\lVert y\right\rVert_2=\left\lVert x\right\rVert_2$，左侧矩阵的谱范数在 $z=0$ 达到最大。取倒数得 $g\left(z\right)\ge g\left(0\right)$。这同时证明了原点是虚轴及整个闭右半平面上的最小点。

**临界扰动**　$A^{\mathsf T}A$ 的迹为 $405$，行列式为 $4$，故其两特征值之积为 $4$。用较大根计算较小根可避免相近两数相减。令 $L=\left(405+\sqrt{405^2-16}\right)/2$，则

$$
g\left(0\right)=\frac{2}{\sqrt L}\approx0.09938201.
$$ {numbered=false}

取最小奇异值对应的单位右奇异向量 $v$，令 $E=-Avv^{\mathrm H}$，则 $\left(A+E\right)v=0$ 且 $\left\lVert E\right\rVert_2=g\left(0\right)$。在开伪谱定义下，阈值等于临界值时仍不含原点。阈值严格大于临界值时，由 $g$ 连续可知原点右侧也有点落入伪谱。实验中取 $z=0.001$，只需范数约 $0.09953040$ 的秩一扰动。若只检查步长为 $0.01$ 的原网格，便可能错过这段越过虚轴的区域。

对连续系统 $\dot x=Mx$，两矩阵的谱横坐标都是 $-1$，但到失稳边界的复扰动距离分别约为 $0.0994$ 和 $1$。仅靠谱横坐标无法判断非正规系统的鲁棒稳定性。
:::

### 克罗内克积与矩阵向量化

::: exercise {#ex-ma-97 title="逐项乘积与克罗内克积"}
设 $\mathbf{A}=\begin{bmatrix}1&2\\3&4\end{bmatrix}$，$\mathbf{B}=\begin{bmatrix}2&0\\1&3\end{bmatrix}$。求 $\mathbf{A}\mathbf{B},\mathbf{B}\mathbf{A},\mathbf{A}\circ \mathbf{B},\mathbf{A}\otimes \mathbf{B}$，比较三种乘法。

**提示**　先确定各个结果的行数和列数。
:::

::: solution {fold="closed"}
普通乘法将行与列配对后求和，次序影响结果。逐项乘积在相同位置相乘，可以交换次序。

$$
\begin{aligned}
\mathbf{A}\mathbf{B}&=\begin{bmatrix}4&6\\10&12\end{bmatrix},\\
\mathbf{B}\mathbf{A}&=\begin{bmatrix}2&4\\10&14\end{bmatrix},\\
\mathbf{A}\circ \mathbf{B}&=\begin{bmatrix}2&0\\3&12\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

克罗内克积将每个元素换为一个块，行数和列数分别相乘。

$$
\mathbf{A}\otimes \mathbf{B}=\begin{bmatrix}
2&0&4&0\\1&3&2&6\\
6&0&8&0\\3&9&4&12
\end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-ma-98 title="克罗内克积的谱"}
设 $\mathbf{A}=\begin{bmatrix}2&1\\1&2\end{bmatrix}$，$\mathbf{B}=\diag\left(1,4\right)$。写出 $\mathbf{M}=\mathbf{A}\otimes \mathbf{B}$。不展开四阶行列式，求全部特征值、秩、迹、行列式、谱范数、弗罗贝尼乌斯范数与逆矩阵。

**提示**　用 @ref(prop-ma-kron-spectrum)，再判断奇异值能否直接从特征值得到。
:::

::: solution {fold="closed"}
按块展开得

$$
\mathbf{M}=\begin{bmatrix}
2&0&1&0\\0&8&0&4\\
1&0&2&0\\0&4&0&8
\end{bmatrix}.
$$ {numbered=false}

$\mathbf{A}$ 在和、差两个方向上的特征值分别为 $3,1$，与 $\mathbf{B}$ 的 $1,4$ 两两相乘得 $1,3,4,12$。所以秩为 $4$，迹为 $20$，行列式为 $144$。$\mathbf{M}$ 实对称正定，奇异值等于特征值，故谱范数为 $12$，弗罗贝尼乌斯范数为 $\sqrt{1+9+16+144}=\sqrt{170}$。逐因子求逆得

$$
\small \mathbf{M}^{-1}=\frac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix}
\otimes\diag\left(1,1/4\right).
$$ {numbered=false}
:::

::: exercise {#ex-ma-99 title="克罗内克积恒等式"}
对尺寸相容的复矩阵证明

$$
\small
\begin{gathered}
\left(\mathbf{A}\otimes \mathbf{B}\right)\left(\mathbf{C}\otimes \mathbf{D}\right)=\mathbf{A}\mathbf{C}\otimes \mathbf{B}\mathbf{D},\\
\left(\mathbf{A}\otimes \mathbf{B}\right)^{\mathrm{H}}=\mathbf{A}^{\mathrm{H}}\otimes \mathbf{B}^{\mathrm{H}},\\
\rank\left(\mathbf{A}\otimes \mathbf{B}\right)=\rank\left(\mathbf{A}\right)\rank\left(\mathbf{B}\right),\\
\left\|\mathbf{A}\otimes \mathbf{B}\right\|_2=\left\|\mathbf{A}\right\|_2\left\|\mathbf{B}\right\|_2.
\end{gathered}
$$ {numbered=false}

**提示**　考察乘积的格拉姆矩阵。注意长方形矩阵的零奇异值个数。
:::

::: solution {fold="closed"}
左端乘积的第 $\left(i,j\right)$ 块为 $\displaystyle\sum_k a_{ik}c_{kj}\mathbf{B}\mathbf{D}=\left(\mathbf{A}\mathbf{C}\right)_{ij}\mathbf{B}\mathbf{D}$。共轭转置后的第 $\left(i,j\right)$ 块为 $\overline{a_{ji}}\mathbf{B}^{\mathrm{H}}$。由前两式，记 $\mathbf{M}=\mathbf{A}\otimes \mathbf{B}$，则

$$
\mathbf{M}^{\mathrm{H}}\mathbf{M}=\left(\mathbf{A}^{\mathrm{H}}\mathbf{A}\right)\otimes\left(\mathbf{B}^{\mathrm{H}}\mathbf{B}\right).
$$ {numbered=false}

右端的正特征值正好是两个格拉姆矩阵正特征值的两两乘积。计数得到秩公式，对最大特征值开方得到谱范数公式。若有一个因子为零，两式也成立。这里只需计数正特征值。例如非零的两行一列矩阵与一行两列矩阵作克罗内克积，结果为二阶秩一矩阵，还多出一个零奇异值。
:::

::: exercise {#ex-ma-100 title="矩阵向量化"}
取

$$
\begin{aligned}
\mathbf{A}&=\begin{bmatrix}1&2\\0&1\end{bmatrix},\quad
\mathbf{X}=\begin{bmatrix}1&2\\3&4\end{bmatrix},\\
\mathbf{B}&=\begin{bmatrix}2&0\\1&1\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

求 $\mathbf{A}\mathbf{X}\mathbf{B}$ 及其列向量化，写出 $\mathbf{B}^{\mathsf{T}}\otimes \mathbf{A}$，用矩阵乘法验证 @ref(eq-ma-vec-id)。

**提示**　先写出 $\vecop\left(\mathbf{X}\right)$。本题的输出矩阵恰好对称，只看输出无法检验堆叠方向。
:::

::: solution {fold="closed"}
先算 $\mathbf{A}\mathbf{X}=\begin{bmatrix}7&10\\3&4\end{bmatrix}$。右乘时第一列加倍再加第二列，第二列不变，得 $\mathbf{A}\mathbf{X}\mathbf{B}=\begin{bmatrix}24&10\\10&4\end{bmatrix}$。另一种算法为

$$
\begin{bmatrix}
2&4&1&2\\0&2&0&1\\
0&0&1&2\\0&0&0&1
\end{bmatrix}
\begin{bmatrix}1\\3\\2\\4\end{bmatrix}
=\begin{bmatrix}24\\10\\10\\4\end{bmatrix}.
$$ {numbered=false}

左端系数矩阵的两行块分别为 $\begin{bmatrix}2\mathbf{A}&\mathbf{A}\end{bmatrix}$ 和 $\begin{bmatrix}0&\mathbf{A}\end{bmatrix}$，即 $\mathbf{B}^{\mathsf{T}}\otimes \mathbf{A}$。右端正是 $\mathbf{A}\mathbf{X}\mathbf{B}$ 的两列依次堆叠的结果。
:::

::: exercise {#ex-ma-101 title="克罗内克和"}
设 $\mathbf{A}=\begin{bmatrix}-1&1\\0&-2\end{bmatrix}$，$\mathbf{B}=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$。写出 $\mathbf{M}=\mathbf{A}\oplus \mathbf{B}$，求全部复特征值，证明 $\mathrm e^{\mathbf{M}}=\mathrm e^{\mathbf{A}}\otimes\mathrm e^{\mathbf{B}}$，判断连续系统 $\dot{\mathbf{x}}=\mathbf{M}\mathbf{x}$ 的稳定性。

**提示**　分块读出谱。证明指数公式时应先检查两个加项能否交换。
:::

::: solution {fold="closed"}
对角块分别为 $\mathbf{B}-\mathbf{I}_2$ 和 $\mathbf{B}-2\mathbf{I}_2$，故

$$
\mathbf{M}=\begin{bmatrix}
-1&-1&1&0\\1&-1&0&1\\
0&0&-2&-1\\0&0&1&-2
\end{bmatrix}.
$$ {numbered=false}

$\mathbf{B}$ 的特征值为 $\pm\mathrm i$，由块上三角结构得 $\mathbf{M}$ 的特征值为 $-1\pm\mathrm i,-2\pm\mathrm i$。实部均为负，原点渐近稳定。令 $\mathbf{S}=\mathbf{A}\otimes \mathbf{I}_2$、$\mathbf{T}=\mathbf{I}_2\otimes \mathbf{B}$，则 $\mathbf{S}\mathbf{T}=\mathbf{T}\mathbf{S}=\mathbf{A}\otimes \mathbf{B}$。由二项式公式和指数级数，

$$
\begin{aligned}
\mathrm e^{\mathbf{M}}&=\mathrm e^{\mathbf{S}}\mathrm e^{\mathbf{T}}\\
&=\left(\mathrm e^{\mathbf{A}}\otimes \mathbf{I}_2\right)\left(\mathbf{I}_2\otimes\mathrm e^{\mathbf{B}}\right)\\
&=\mathrm e^{\mathbf{A}}\otimes\mathrm e^{\mathbf{B}}.
\end{aligned}
$$ {numbered=false}
:::

::: exercise {#ex-ma-102 title="舒尔乘积定理的两种证明"}
设 $\mathbf{A},\mathbf{B}$ 为同阶埃尔米特半正定矩阵。分别用格拉姆矩阵和主子矩阵证明 $\mathbf{A}\circ \mathbf{B}\succeq0$。再证明正整数次逐项幂保持半正定性。

**提示**　比较两个列向量的克罗内克积的内积与两个内积的乘积。
:::

::: solution {fold="closed"}
**格拉姆矩阵**　取 $\mathbf{A}=\mathbf{X}^{\mathrm{H}}\mathbf{X}$、$\mathbf{B}=\mathbf{Y}^{\mathrm{H}}\mathbf{Y}$，记 $\mathbf{z}_i=\mathbf{x}_i\otimes \mathbf{y}_i$，其中 $\mathbf{x}_i,\mathbf{y}_i$ 为相应的第 $i$ 列。由 @ref(ex-ma-99)，

$$
\mathbf{z}_i^{\mathrm{H}}\mathbf{z}_j=\left(\mathbf{x}_i^{\mathrm{H}}\mathbf{x}_j\right)\left(\mathbf{y}_i^{\mathrm{H}}\mathbf{y}_j\right)=a_{ij}b_{ij}.
$$ {numbered=false}

因此 $\mathbf{A}\circ \mathbf{B}$ 是这些列向量的格拉姆矩阵。

**主子矩阵**　$\mathbf{A}\otimes \mathbf{B}$ 是 $\mathbf{X}\otimes \mathbf{Y}$ 的格拉姆矩阵。令 $n$ 为 $\mathbf{A}$ 的阶数，同时选取编号 $\left(i-1\right)n+i$ 的行和列，$1\le i\le n$，交点元素正好组成 $\mathbf{A}\circ \mathbf{B}$。主子矩阵仍半正定。

一次逐项幂就是原矩阵。若第 $k$ 次逐项幂半正定，再与原矩阵逐项相乘即可得到第 $k+1$ 次的结论。
:::

::: exercise {#ex-ma-103 title="按列配对的克罗内克积"}
取 $\mathbf{A}=\begin{bmatrix}1&2\\3&4\end{bmatrix}$，$\mathbf{B}=\begin{bmatrix}2&1\\0&3\\1&2\end{bmatrix}$。求 $\mathbf{Z}=\mathbf{A}\odot \mathbf{B}$ 及其尺寸，验证并推广到任意列数相同的实矩阵

$$
\mathbf{Z}^{\mathsf{T}}\mathbf{Z}=\left(\mathbf{A}^{\mathsf{T}}\mathbf{A}\right)\circ\left(\mathbf{B}^{\mathsf{T}}\mathbf{B}\right).
$$ {numbered=false}

**提示**　只配对列号相同的两列。内积计算可用 @ref(ex-ma-102)。
:::

::: solution {fold="closed"}
两列各有 $2\cdot3=6$ 个元素。直接相乘得

$$
\begin{aligned}
\mathbf{Z}&=\begin{bmatrix}
2&2\\0&6\\1&4\\6&4\\0&12\\3&8
\end{bmatrix},\\
\mathbf{Z}^{\mathsf{T}}\mathbf{Z}&=\begin{bmatrix}50&56\\56&280\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

另一方面，$\mathbf{A}^{\mathsf{T}}\mathbf{A}=\begin{bmatrix}10&14\\14&20\end{bmatrix}$，$\mathbf{B}^{\mathsf{T}}\mathbf{B}=\begin{bmatrix}5&4\\4&14\end{bmatrix}$。逐项相乘与上式一致。一般地，取任意列号 $i,j$，左端对应元素为 $\left(\mathbf{a}_i^{\mathsf{T}}\mathbf{a}_j\right)\left(\mathbf{b}_i^{\mathsf{T}}\mathbf{b}_j\right)$，恰为右端对应元素，证明与行数无关。
:::

::: exercise {#ex-ma-104 title="二维泊松方程的网格矩阵"}
在 $3\times3$ 个内点上取齐次狄利克雷边界条件，省略网格步长带来的公因子。令

$$
\mathbf{T}=\begin{bmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{bmatrix}.
$$ {numbered=false}

按列编号，写出离散负拉普拉斯算子 $\mathbf{L}=\mathbf{I}_3\otimes \mathbf{T}+\mathbf{T}\otimes \mathbf{I}_3$ 的完整九阶矩阵。由一维谱求全部特征值并判断正定性，求 $\kappa_2\left(\mathbf{L}\right)$。推广到 $m\times m$ 个内点，比较稠密存储、稀疏存储与利用克罗内克结构做矩阵向量乘法的空间开销。

**提示**　对照 @ref(fig-ma-grid-order)，先确定第 $3,5$ 行的非零元。
:::

::: solution {fold="closed"}
点 $\left(i,j\right)$ 对应 $i+3\left(j-1\right)$。对角块为 $\mathbf{T}+2\mathbf{I}_3$，相邻块为 $-\mathbf{I}_3$。按此顺序写出 $\mathbf{L}$ 的全部元素，得到

$$
\scriptsize
\begin{bmatrix}
4&-\!1&0&-\!1&0&0&0&0&0\\
-\!1&4&-\!1&0&-\!1&0&0&0&0\\
0&-\!1&4&0&0&-\!1&0&0&0\\
-\!1&0&0&4&-\!1&0&-\!1&0&0\\
0&-\!1&0&-\!1&4&-\!1&0&-\!1&0\\
0&0&-\!1&0&-\!1&4&0&0&-\!1\\
0&0&0&-\!1&0&0&4&-\!1&0\\
0&0&0&0&-\!1&0&-\!1&4&-\!1\\
0&0&0&0&0&-\!1&0&-\!1&4
\end{bmatrix}.
$$ {numbered=false}

第 $3$ 行只有两个邻点，第 $5$ 行有四个。令 $d=2-\lambda$，按首行展开得 $\det\left(\mathbf{T}-\lambda \mathbf{I}\right)=d\left(d^2-2\right)$，故一维特征值为 $2-\sqrt2,2,2+\sqrt2$。两两相加得

$$
\begin{aligned}
4-2\sqrt2,\ 4+2\sqrt2&\quad\text{各一次},\\
4-\sqrt2,\ 4+\sqrt2&\quad\text{各两次},\\
4&\quad\text{三次}.
\end{aligned}
$$ {numbered=false}

$\mathbf{L}$ 实对称，最小特征值严格为正，故正定。于是

$$
\kappa_2\left(\mathbf{L}\right)=\frac{4+2\sqrt2}{4-2\sqrt2}=3+2\sqrt2.
$$ {numbered=false}

稠密矩阵存 $m^4$ 个数。稀疏矩阵有 $m^2$ 个对角元，横竖各 $m\left(m-1\right)$ 条边每条贡献两个非零元，共 $5m^2-4m$ 个非零元。利用 @ref(exa-ma-grid-sum) 计算 $\mathbf{T}\mathbf{X}+\mathbf{X}\mathbf{T}$，只需保存一维三对角矩阵的 $3m-2$ 个非零元。若直接按固定系数访问邻点，系数存储还可降到常数级。输入和输出各需 $m^2$ 个数。
:::

### 矩阵方程与控制理论

::: exercise {#ex-ma-105 title="对角系数的西尔维斯特方程"}
设 $\mathbf{A}=\diag\left(1,2\right)$，$\mathbf{B}=\diag\left(3,4\right)$，$\mathbf{C}=\begin{bmatrix}1&2\\3&4\end{bmatrix}$。求解 $\mathbf{A}\mathbf{X}+\mathbf{X}\mathbf{B}=\mathbf{C}$。

**提示**　对照 @ref(ex-ma-sylvester-entries)，这次右端各元素不同。
:::

::: solution {fold="closed"}
第 $\left(i,j\right)$ 个方程为 $\left(a_{ii}+b_{jj}\right)x_{ij}=c_{ij}$。四个系数按行依次为 $4,5,5,6$，都非零，故唯一解为

$$
\mathbf{X}=\begin{bmatrix}1/4&2/5\\3/5&2/3\end{bmatrix}.
$$ {numbered=false}

例如左下角代回得到 $\left(2+3\right)\cdot3/5=3$。
:::

::: exercise {#ex-ma-106 title="西尔维斯特方程的存在性与唯一性"}
设 $\mathbf{A},\mathbf{B}$ 分别为 $m,n$ 阶复方阵。证明 $\mathbf{A}\mathbf{X}+\mathbf{X}\mathbf{B}=\mathbf{C}$ 对每个 $m\times n$ 的右端都存在唯一解，当且仅当 $\sigma\left(\mathbf{A}\right)\cap\sigma\left(-\mathbf{B}\right)=\varnothing$。分别构造有无穷多解、无解和有唯一解的例子。

**提示**　若向量化后的方阵奇异，分别考察零右端和不在像空间中的右端。
:::

::: solution {fold="closed"}
由 @ref(eq-ma-vec-id)，按列向量化后的系数矩阵为 $\mathbf{K}=\mathbf{I}_n\otimes \mathbf{A}+\mathbf{B}^{\mathsf{T}}\otimes \mathbf{I}_m$。它可逆当且仅当全部特征值 $\lambda_i\left(\mathbf{A}\right)+\lambda_j\left(\mathbf{B}\right)$ 都非零，恰好等价于两谱不交。若它奇异，零右端已有非零齐次解，故不可能对每个右端都唯一可解。

取一阶方阵，令 $a=1,b=-1$，方程为 $0x=c$。当 $c=0$ 时任意 $x$ 都是解，当 $c=1$ 时无解。改取 $a=b=1$，唯一解为 $x=c/2$。
:::

::: exercise {#ex-ma-107 title="连续时间李雅普诺夫方程"}
设 $\mathbf{A}=\diag\left(-1,-2\right)$。求 $\mathbf{A}^{\mathsf{T}}\mathbf{P}+\mathbf{P}\mathbf{A}=-\mathbf{I}$ 的对称解并判断正定性。写出 $\mathcal{V}\left(\mathbf{x}\right)=\mathbf{x}^{\mathsf{T}}\mathbf{P}\mathbf{x}$，求沿 $\dot{\mathbf{x}}=\mathbf{A}\mathbf{x}$ 的导数并证明原点渐近稳定。

**提示**　将能量的导数与能量本身比较。
:::

::: solution {fold="closed"}
两个对角方程为 $-2p_{11}=-1$、$-4p_{22}=-1$，非对角方程为 $-3p_{12}=0$。因此 $\mathbf{P}=\diag\left(1/2,1/4\right)\succ0$，且

$$
\begin{aligned}
\mathcal{V}\left(\mathbf{x}\right)&=x_1^2/2+x_2^2/4,\\
\dot{\mathcal{V}}&=-x_1^2-x_2^2\le-2\mathcal{V}.
\end{aligned}
$$ {numbered=false}

故 $\mathcal{V}\left(\mathbf{x}\left(t\right)\right)\le\mathrm e^{-2t}\mathcal{V}\left(\mathbf{x}\left(0\right)\right)$。结合 $\left\|\mathbf{x}\right\|_2^2/4\le\mathcal{V}\left(\mathbf{x}\right)\le\left\|\mathbf{x}\right\|_2^2/2$，可知小初值的轨迹保持在原点附近，且所有轨迹都趋于原点。
:::

::: exercise {#ex-ma-108 title="非对角矩阵的李雅普诺夫方程"}
设 $\mathbf{A}=\begin{bmatrix}-1&2\\0&-3\end{bmatrix}$。先直接求解 $\mathbf{A}^{\mathsf{T}}\mathbf{P}+\mathbf{P}\mathbf{A}=-\mathbf{I}$，再按 @ref(thm-ma-lyapunov) 的积分表示独立计算。

**提示**　先求 $\mathrm e^{\mathbf{A}t}$ 的第二列，再用两列的内积计算非对角元。
:::

::: solution {fold="closed"}
**直接求解**　设 $\mathbf{P}=\begin{bmatrix}p&s\\s&r\end{bmatrix}$。比较左上、右上和右下三项得

$$
\begin{aligned}
-2p&=-1,\\
2p-4s&=0,\\
4s-6r&=-1.
\end{aligned}
$$ {numbered=false}

依次得 $p=1/2,s=1/4,r=1/3$。首个顺序主子式为正，行列式为 $5/48>0$，故 $\mathbf{P}\succ0$。

**积分验证**　记 $a=\mathrm e^{-t}$、$b=\mathrm e^{-3t}$。第二列的上分量满足 $y'+y=2b$、$y\left(0\right)=0$，故 $y=a-b$。于是

$$
\mathrm e^{\mathbf{A}t}=\begin{bmatrix}a&a-b\\0&b\end{bmatrix}.
$$ {numbered=false}

从零到无穷，$a^2,ab,b^2$ 的积分分别为 $1/2,1/4,1/6$。对两列的格拉姆矩阵逐项积分，左上元为 $1/2$，右上元为 $1/2-1/4=1/4$。右下元的被积函数为 $a^2-2ab+2b^2$，故积分为 $1/2-2/4+2/6=1/3$，与直接求解一致。
:::

::: exercise {#ex-ma-109 title="离散李雅普诺夫方程"}
取 $\mathbf{A}=\diag\left(0.5,0.8\right)$、$\mathbf{Q}=\mathbf{I}$。求解 @ref(eq-ma-lyap-disc)，验证级数表示，并用 $\mathbf{P}$ 证明 $\mathbf{x}_{k+1}=\mathbf{A}\mathbf{x}_k$ 的原点渐近稳定。

**提示**　离散方程的系数含两个特征值的积。比较一步前后的能量。
:::

::: solution {fold="closed"}
记对角元为 $a_1,a_2$。非对角元满足 $\left(1-a_1a_2\right)p_{12}=0$，故 $p_{12}=0$，同理 $p_{21}=0$。对角元为

$$
p_{ii}=\frac{1}{1-a_i^2}=\sum_{k=0}^\infty a_i^{2k}.
$$ {numbered=false}

这正是矩阵级数的两个对角元，故 $\mathbf{P}=\diag\left(4/3,25/9\right)$。记 $v_k=\mathbf{x}_k^{\mathsf{T}}\mathbf{P}\mathbf{x}_k$，则

$$
v_{k+1}=v_k-\left\|\mathbf{x}_k\right\|_2^2\le\frac{16}{25}v_k.
$$ {numbered=false}

由 $4\left\|\mathbf{x}_k\right\|_2^2/3\le v_k\le\left(16/25\right)^k v_0$ 得原点渐近稳定。
:::

::: exercise {#ex-ma-110 title="标量黎卡提方程的两个根"}
对 $\dot x=ax+bu$ 和 $\displaystyle J=\int_0^\infty\left(qx^2+ru^2\right)\dif t$，取 $a=b=q=r=1$。写出代数黎卡提方程，求全部实根，确定稳定化正定解、最优反馈和闭环特征值。

**提示**　将每个根都代入闭环系数 $a-b^2p/r$。
:::

::: solution {fold="closed"}
由 @ref(eq-ma-are) 得 $2ap-b^2p^2/r+q=0$，即 $p^2-2p-1=0$，故 $p=1\pm\sqrt2$。较小根为负，闭环系数为 $\sqrt2>0$。较大根为正，给出最优反馈 $u=-\left(1+\sqrt2\right)x$，闭环特征值为 $-\sqrt2$。此处输入与状态代价的系数都非零，系统可控且状态可直接观测，满足正文的条件。
:::

::: exercise {#ex-ma-111 title="可控性与可观性"}
设 $\dot{\mathbf{x}}=\mathbf{A}\mathbf{x}+\mathbf{B}u$、$y=\mathbf{C}\mathbf{x}$，其中

$$
\begin{aligned}
\mathbf{A}&=\begin{bmatrix}0&1\\-2&-3\end{bmatrix},\quad
\mathbf{B}=\begin{bmatrix}0\\1\end{bmatrix},\\
\mathbf{C}&=\begin{bmatrix}1&0\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

构造可控性矩阵和可观性矩阵，利用秩判断可控性与可观性。设计反馈 $u=-\mathbf{K}\mathbf{x}$ 使闭环特征值为 $-4,-5$。

**提示**　按 @ref(sec-ma-control-lmi) 写出两个矩阵。反馈仅改变系统矩阵的第二行。
:::

::: solution {fold="closed"}
由 $\mathbf{A}\mathbf{B}=\begin{bmatrix}1&-3\end{bmatrix}^{\mathsf{T}}$ 和 $\mathbf{C}\mathbf{A}=\begin{bmatrix}0&1\end{bmatrix}$ 得

$$
\mathcal{C}=\begin{bmatrix}0&1\\1&-3\end{bmatrix},
\qquad\mathcal{O}=\mathbf{I}_2.
$$ {numbered=false}

两者均满秩，故系统可控且可观。设 $\mathbf{K}=\begin{bmatrix}k_1&k_2\end{bmatrix}$。闭环矩阵的第二行为 $\begin{bmatrix}-2-k_1&-3-k_2\end{bmatrix}$，故特征多项式为

$$
s^2+\left(3+k_2\right)s+2+k_1.
$$ {numbered=false}

与 $\left(s+4\right)\left(s+5\right)=s^2+9s+20$ 比较，得 $\mathbf{K}=\begin{bmatrix}18&6\end{bmatrix}$。
:::

::: exercise {#ex-ma-112 title="线性矩阵不等式与半正定规划"}
取 $\mathbf{A}=\begin{bmatrix}-1&3\\0&-2\end{bmatrix}$。求迹最小的实对称矩阵 $\mathbf{P}$，使

$$
\mathbf{A}^{\mathsf{T}}\mathbf{P}+\mathbf{P}\mathbf{A}\preceq-\mathbf{I},\quad \mathbf{P}\succeq0.1\mathbf{I}.
$$ {numbered=false}

用三个实参数写出半正定规划，证明最优值。用 CVXPY 求解，检查两条约束并讨论数值容差。

**提示**　先令第一条约束取等，再用连续时间积分公式比较其他可行解。数值验证时分别检查两个松弛矩阵。
:::

::: solution {fold="closed"}
**建模**　令 $\mathbf{P}=\begin{bmatrix}p&s\\s&r\end{bmatrix}$，最小化 $p+r$，要求以下两个矩阵均半正定。

$$
\begin{aligned}
\mathbf{W}&=-\mathbf{I}-\mathbf{A}^{\mathsf{T}}\mathbf{P}-\mathbf{P}\mathbf{A}\\
&=\begin{bmatrix}
2p-1&3s-3p\\
3s-3p&4r-6s-1
\end{bmatrix},\\
\mathbf{Z}&=\mathbf{P}-0.1\mathbf{I}.
\end{aligned}
$$ {numbered=false}

**解析最优性**　解 $\mathbf{W}=0$ 得

$$
\mathbf{P}_*=\begin{bmatrix}1/2&1/2\\1/2&1\end{bmatrix}.
$$ {numbered=false}

其最小特征值为 $\left(3-\sqrt5\right)/4>0.1$，所以可行。对任意可行 $\mathbf{P}$，令 $\mathbf{D}=\mathbf{P}-\mathbf{P}_*$，相减得 $\mathbf{A}^{\mathsf{T}}\mathbf{D}+\mathbf{D}\mathbf{A}=-\mathbf{W}$。$\mathbf{A}$ 的特征值为 $-1,-2$，故 @ref(thm-ma-lyapunov) 中的积分收敛。即使 $\mathbf{W}$ 仅为半正定，积分求导与唯一性论证仍适用，得到

$$
\mathbf{D}=\int_0^\infty\mathrm e^{\mathbf{A}^{\mathsf{T}}t}\mathbf{W}\mathrm e^{\mathbf{A}t}\dif t\succeq0.
$$ {numbered=false}

所以 $\tr\left(\mathbf{P}\right)\ge\tr\left(\mathbf{P}_*\right)=3/2$。若取等，$\mathbf{D}$ 的非负特征值之和为零，故 $\mathbf{D}=0$，最优解唯一。

**数值验证**　在装有 CVXPY 和 Clarabel 的环境中运行以下代码。对每个松弛矩阵，最小特征值的负部衡量违反半正定约束的程度。代码另算目标值与精确最优值的绝对差。

```python
import cvxpy as cp
import numpy as np

A = np.array([[-1., 3.], [0., -2.]])
I = np.eye(2)
P = cp.Variable((2, 2), symmetric=True)
W = -I - A.T @ P - P @ A
Z = P - 0.1 * I
problem = cp.Problem(cp.Minimize(cp.trace(P)),
                     [W >> 0, Z >> 0])
problem.solve(solver="CLARABEL", tol_feas=1e-9,
              tol_gap_abs=1e-9, tol_gap_rel=1e-9)
print(problem.status, problem.value)
if P.value is not None:
    print(P.value)
    mins = [np.linalg.eigvalsh(S.value).min()
            for S in (W, Z)]
    violation = max(0., -min(mins))
    error = abs(problem.value - 1.5)
    print(mins, violation, error)
    print(violation <= 1e-7 and error <= 1e-7)
```

一次运行返回状态 `optimal`，目标值约为 $1.499999999931$。$\mathbf{W},\mathbf{Z}$ 的最小特征值分别约为 $-5.50\times10^{-11}$ 和 $0.090983$，最大约束违反量约为 $5.50\times10^{-11}$，目标值绝对误差约为 $6.90\times10^{-11}$。

求解器的 $10^{-9}$ 用于内部可行性与对偶间隙的停止检验。最后一行的 $10^{-7}$ 是本例在原始尺度上另选的验算阈值。近似解通过验算，但第一条约束仍有微小的负特征值，不能据此断言精确可行。不同版本的末位数值可能变化。
:::

### 非负矩阵与马尔可夫链

::: exercise {#ex-ma-113 title="非负矩阵的主特征值"}
设 $\mathbf{A}=\begin{bmatrix}2&1\\1&2\end{bmatrix}$。求全部特征值、谱半径和分量和为一的佩龙向量，逐项核对 @ref(thm-ma-pf) 的结论。

**提示**　分别考察两分量相等和互为相反数的向量。
:::

::: solution {fold="closed"}
两个坐标的和方向与差方向分别满足

$$
\begin{aligned}
\mathbf{A}\begin{bmatrix}1\\1\end{bmatrix}&=3\begin{bmatrix}1\\1\end{bmatrix},\\
\mathbf{A}\begin{bmatrix}1\\-1\end{bmatrix}&=\begin{bmatrix}1\\-1\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

两个向量线性无关，故谱为 $3,1$，谱半径为 $3$。$\mathbf{A}>0$，一步即严格为正。特征值 $3$ 是单根，严格大于另一特征值的模。非负特征向量都是全一向量的正倍数，归一化后两分量均为 $1/2$。矩阵对称，转置该向量就得到左特征向量。两个行和也都是 $3$。
:::

::: exercise {#ex-ma-114 title="两状态转移矩阵的幂"}
设 $\mathbf{P}=\begin{bmatrix}0.8&0.2\\0.3&0.7\end{bmatrix}$。判断它是否行随机，求特征值、平稳分布、$\mathbf{P}^k$ 的通式与极限。

**提示**　从 @ref(sec-ma-stochastic) 的投影 $\mathbf{E}_0=\mathbf{1}\boldsymbol\pi$ 出发，比较 $\mathbf{P}-\mathbf{E}_0$ 与 $\mathbf{I}_2-\mathbf{E}_0$。
:::

::: solution {fold="closed"}
各元素非负且两行和均为一，故 $\mathbf{P}$ 行随机，特征值之一为 $1$。由迹为 $1.5$ 知另一特征值为 $0.5$。平稳条件为 $0.2\pi_1=0.3\pi_2$，再用分量和为一得 $\boldsymbol\pi=\begin{bmatrix}0.6&0.4\end{bmatrix}$。于是

$$
\begin{aligned}
\mathbf{E}_0&=\begin{bmatrix}0.6&0.4\\0.6&0.4\end{bmatrix},\\
\mathbf{P}&=\mathbf{E}_0+0.5\left(\mathbf{I}_2-\mathbf{E}_0\right).
\end{aligned}
$$ {numbered=false}

两个投影都幂等，且相乘为零，故 $\mathbf{P}^k=\mathbf{E}_0+0.5^k\left(\mathbf{I}_2-\mathbf{E}_0\right)$，对 $k=0$ 也成立。极限为 $\mathbf{E}_0$，每一行均为平稳分布。
:::

::: exercise {#ex-ma-115 title="三状态链的两个衰减因子"}
从行概率向量 $\mathbf{p}_0=\begin{bmatrix}1&0&0\end{bmatrix}$ 出发，按下列矩阵转移。

$$
\mathbf{P}=\begin{bmatrix}
0.5&0.3&0.2\\0.2&0.6&0.2\\0.1&0.3&0.6
\end{bmatrix}.
$$ {numbered=false}

求前三步分布、平稳分布和全部特征值。求绝对谱间隔，说明哪个方向决定给定初值的长期收敛速度。

**提示**　将第一分量写成一减去另两分量，观察第二列与第三列的重复元素。
:::

::: solution {fold="closed"}
设第二、三分量为 $b_k,c_k$。由分量和为一，

$$
\begin{aligned}
b_{k+1}&=0.3+0.3b_k,\\
c_{k+1}&=0.2+0.4c_k.
\end{aligned}
$$ {numbered=false}

依次代入得

$$
\begin{aligned}
\mathbf{p}_1&=\begin{bmatrix}0.5&0.3&0.2\end{bmatrix},\\
\mathbf{p}_2&=\begin{bmatrix}0.33&0.39&0.28\end{bmatrix},\\
\mathbf{p}_3&=\begin{bmatrix}0.271&0.417&0.312\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

两个递推的不动点分别为 $3/7,1/3$，故平稳分布为 $\begin{bmatrix}5&9&7\end{bmatrix}/21$。若把任意行向量改用分量和、第二分量和第三分量作坐标，则分量和保持不变，递推中的常数分别改为分量和的 $0.3,0.2$ 倍，变换呈三角形。由此读出特征值 $1,0.3,0.4$，绝对谱间隔为 $0.6$。

由 $c_0=0$ 得 $c_k-1/3=-0.4^k/3$，而 $b_k-3/7=-3\cdot0.3^k/7$。给定初值确实含有较慢的 $0.4$ 模式。若改取 $c_0=1/3$，这一项就会消失。
:::

::: exercise {#ex-ma-116 title="周期链的幂与切萨罗平均"}
对 $\mathbf{P}=\begin{bmatrix}0&1\\1&0\end{bmatrix}$，求全部特征值、平稳分布和 $\mathbf{P}^n$，判断幂是否收敛。再求切萨罗平均（Cesàro mean）$\displaystyle n^{-1}\sum_{k=0}^{n-1}\mathbf{P}^k$ 的极限，说明不可约性与非周期性各自的作用。

**提示**　分别数出前 $n$ 个非负整数中的奇数与偶数。
:::

::: solution {fold="closed"}
全一向量对应 $1$，差方向对应 $-1$。平稳分布的两个分量相等，均为 $1/2$。由于 $\mathbf{P}^{2j}=\mathbf{I}_2$、$\mathbf{P}^{2j+1}=\mathbf{P}$，两条子列的极限不同。令 $\mathbf{E}_0=\left(\mathbf{I}_2+\mathbf{P}\right)/2$，则

$$
\begin{aligned}
\frac1{2m}\sum_{k=0}^{2m-1}\mathbf{P}^k&=\mathbf{E}_0,\\
\frac1{2m+1}\sum_{k=0}^{2m}\mathbf{P}^k&=\frac{2m\mathbf{E}_0+\mathbf{I}_2}{2m+1}.
\end{aligned}
$$ {numbered=false}

两式在 $m\to\infty$ 时都趋于 $\mathbf{E}_0$。这条有限链不可约，保证平稳分布唯一。但返回时间全为偶数，仍有特征值 $-1$。再加上非周期性，才可由本原性推出从每个起点都收敛到该分布。
:::

::: exercise {#ex-ma-117 title="谱半径上下界何时取等"}
设 $\mathbf{A}\ge0$，$\mathbf{x}>0$。证明 @ref(eq-ma-pf-bounds) 及其行和特例。不可约时，任一端取等能否推出 $\mathbf{x}$ 是特征向量？可约时呢？

**提示**　用非负左特征向量构造加权平均，检查哪些权重可能为零。
:::

::: solution {fold="closed"}
令 $\mathbf{w}\ge0$ 为谱半径对应的非零左特征向量（写成列），$q_i=\left(\mathbf{A}\mathbf{x}\right)_i/x_i$。则

$$
\rho\left(\mathbf{A}\right)=\frac{\mathbf{w}^{\mathsf{T}}\mathbf{A}\mathbf{x}}{\mathbf{w}^{\mathsf{T}}\mathbf{x}}
=\frac{\sum_i w_i x_i q_i}{\sum_i w_i x_i}.
$$ {numbered=false}

非负加权平均介于全部 $q_i$ 的最小值与最大值之间。取 $\mathbf{x}=\mathbf{1}$ 即得行和界。某一端取等，当且仅当所有 $w_i>0$ 的位置上 $q_i$ 都等于该端点。

不可约且非零时，所有权重为正，因此任一端取等就有 $\mathbf{A}\mathbf{x}=\rho\left(\mathbf{A}\right)\mathbf{x}$，两端同时取等。一阶零矩阵也直接满足结论。可约时取 $\mathbf{x}=\mathbf{1}$，$\mathbf{A}=\diag\left(2,1\right)$ 只在上端取等，@ref(ex-ma-pf-reducible) 的矩阵只在下端取等。两例中 $\mathbf{x}$ 均非特征向量。
:::

::: exercise {#ex-ma-118 title="非奇异 M 矩阵的参数范围"}
设 $\mathbf{B}=\begin{bmatrix}1&1\\2&1\end{bmatrix}$、$\mathbf{A}=s\mathbf{I}_2-\mathbf{B}$，$s$ 为实数。求 $\rho\left(\mathbf{B}\right)$ 和 $\mathbf{A}$ 为非奇异 M 矩阵的条件。求逆，并分别用逆矩阵公式与诺伊曼级数说明各元素的符号。

**提示**　注意临界值处矩阵是否可逆。
:::

::: solution {fold="closed"}
由 $\left(\lambda-1\right)^2=2$ 得两根 $1\pm\sqrt2$，故 $\rho\left(\mathbf{B}\right)=1+\sqrt2$。要求 $s>1+\sqrt2$。等号处 $\mathbf{A}$ 奇异，更小的 $s$ 使 $\mathbf{A}$ 有负特征值，而非奇异 M 矩阵的特征值实部均为正。令 $d=s-1$，则

$$
\mathbf{A}^{-1}=\frac1{d^2-2}\begin{bmatrix}d&1\\2&d\end{bmatrix}>0.
$$ {numbered=false}

此时 $d>\sqrt2$，分母和各分子均为正。另一方面，$\rho\left(\mathbf{B}/s\right)<1$，所以 $\displaystyle \mathbf{A}^{-1}=s^{-1}\sum_{k=0}^\infty\left(\mathbf{B}/s\right)^k$。各项逐项非负，且一次项已严格为正。
:::

::: exercise {#ex-ma-119 title="PageRank 的列随机约定与幂迭代"}
网页 $1$ 链到 $2,3$，网页 $2$ 链到 $3$，网页 $3$ 链到 $1$，网页 $4$ 链到 $1,3$。每页等概率选择出链。令 $p_{ij}$ 表示从 $j$ 到 $i$ 的概率，构造列随机矩阵 $\mathbf{P}$ 和阻尼系数 $\alpha=0.85$ 的 Google 矩阵。求归一化平稳向量。用幂迭代比较 $\alpha=0.5,0.85,0.99$ 时的排名和速度。

**提示**　从均匀分布出发，用同一停止条件。再用线性方程独立核对迭代结果。
:::

::: solution {fold="closed"}
第 $j$ 列列出从网页 $j$ 出发的概率。每个元素乘以 $0.85$ 再加 $0.15/4$，得到第二个矩阵。

$$
\begin{aligned}
\mathbf{P}&=\begin{bmatrix}
0&0&1&1/2\\1/2&0&0&0\\
1/2&1&0&1/2\\0&0&0&0
\end{bmatrix},\\
\mathbf{G}&=\frac1{80}\begin{bmatrix}
3&3&71&37\\37&3&3&3\\
37&71&3&37\\3&3&3&3
\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

一般地，将 $\mathbf{G}\mathbf{v}=\mathbf{v}$ 中的 $\mathbf{1}^{\mathsf{T}}\mathbf{v}$ 换为一，得到

$$
\left(\mathbf{I}_4-\alpha \mathbf{P}\right)\mathbf{v}=\frac{1-\alpha}{4}\mathbf{1}.
$$ {numbered=false}

由于 $\rho\left(\alpha \mathbf{P}\right)=\alpha<1$，左侧系数可逆，解逐项非负。左乘 $\mathbf{1}^{\mathsf{T}}$ 即可核对分量和为一。以下代码在相邻迭代的差的 $1$ 范数不超过 $10^{-10}$ 时停止，并输出与直接解的距离。

```python
import numpy as np
P = np.array([[0, 0, 1, .5], [.5, 0, 0, 0],
              [.5, 1, 0, .5], [0, 0, 0, 0]])
for a in (.5, .85, .99):
    G = a*P + (1-a)/4
    v = np.full(4, .25)
    for k in range(1, 501):
        w = G @ v
        step = np.linalg.norm(w-v, 1)
        v = w
        if step <= 1e-10:
            break
    exact = np.linalg.solve(np.eye(4)-a*P, np.full(4, (1-a)/4))
    print(a, k, v, np.linalg.norm(v-exact, 1))
```

下表按网页编号逐行列出保留四位小数的平稳概率，末行为迭代次数。

| 网页 | 0.50 | 0.85 | 0.99 |
| --- | ---: | ---: | ---: |
| 1 | 0.3269 | 0.3797 | 0.3987 |
| 2 | 0.2067 | 0.1989 | 0.1999 |
| 3 | 0.3413 | 0.3839 | 0.3989 |
| 4 | 0.1250 | 0.0375 | 0.0025 |
| 步数 | 22 | 45 | 65 |

三次排名均为 $3,1,2,4$，最终与直接解的距离都小于 $4\times10^{-11}$。网页 $4$ 没有入链，只能靠重新选择获得概率，故第四分量恰为 $\left(1-\alpha\right)/4$。

将 $\det\left(\lambda \mathbf{I}-\mathbf{P}\right)$ 沿最后一行展开得 $\lambda\left(\lambda-1\right)\left(\lambda^2+\lambda+1/2\right)$。在分量和为零的子空间上，$\mathbf{G}$ 与 $\alpha \mathbf{P}$ 作用相同，特征值为 $0$ 和 $\alpha\left(-1\pm\mathrm i\right)/2$。因此该子空间上的谱半径为 $\alpha/\sqrt2$。本例的衰减因子随阻尼系数增大，但即使 $\alpha$ 趋于一，它也只趋于 $1/\sqrt2$。
:::

::: exercise {#ex-ma-120 title="列昂惕夫投入产出模型"}
总产出满足 $\mathbf{x}=\mathbf{A}\mathbf{x}+\mathbf{d}$，其中

$$
\begin{aligned}
\mathbf{A}&=\begin{bmatrix}
0.2&0.1&0.1\\0.3&0.2&0.1\\0.1&0.2&0.3
\end{bmatrix},
\\
\mathbf{d}&=\begin{bmatrix}100\\150\\200\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

判断 $\rho\left(\mathbf{A}\right)<1$ 是否成立，求总产出并验证非负性。若最终需求的第二分量增加 $10\%$，各部门产出怎样变化？证明一般非负模型中谱半径小于一足以保证非负解。

**提示**　原问题与增量问题共用同一个系数矩阵。
:::

::: solution {fold="closed"}
最大行和为 $0.6$，故 $\rho\left(\mathbf{A}\right)\le0.6<1$。第二项需求增加 $15$。将两个右端并排，乘以十去掉系数中的小数，得到 $\mathbf{H}\mathbf{Z}=\mathbf{Y}$，其中 $\mathbf{Z}=\begin{bmatrix}\mathbf{x}&\Delta \mathbf{x}\end{bmatrix}$，且

$$
\begin{aligned}
\mathbf{H}&=\begin{bmatrix}8&-1&-1\\-3&8&-1\\-1&-2&7\end{bmatrix},\\
\mathbf{Y}&=\begin{bmatrix}1000&0\\1500&150\\2000&0\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

消元得

$$
\begin{bmatrix}\mathbf{x}&\Delta \mathbf{x}\end{bmatrix}
=\begin{bmatrix}
2375/11&75/22\\2875/9&125/6\\40375/99&425/66
\end{bmatrix}.
$$ {numbered=false}

原产出约为 $215.91,319.44,407.83$，均严格为正。三个部门产出分别增加约 $3.41,20.83,6.44$。一般地，若 $\mathbf{A}\ge0$ 且 $\rho\left(\mathbf{A}\right)<1$，则 $\displaystyle\left(\mathbf{I}-\mathbf{A}\right)^{-1}=\sum_{k=0}^\infty \mathbf{A}^k\ge0$，乘以任意非负需求向量都得到非负解。
:::

### 结构化矩阵与谱图理论

::: exercise {#ex-ma-129 title="托普利兹协方差矩阵的逆"}
设平稳实时间序列的自协方差函数为 $\gamma\left(k\right)=0.5^{\left|k\right|}$。写出连续四次观测的协方差矩阵，说明其托普利兹结构，判断正定性并求逆。将逆矩阵的稀疏结构推广到一般阶数。

**提示**　以 $r$ 表示相邻两项的相关系数，从第二行起，将每一行减去原矩阵中上一行的 $r$ 倍。
:::

::: solution {fold="closed"}
一般地，令 $\left(\mathbf{T}_n\right)_{ij}=r^{\left|i-j\right|}$，$\left|r\right|<1$。同一条对角线上 $i-j$ 固定，故矩阵具有托普利兹结构。令 $\mathbf{B}$ 为单位下双对角矩阵，紧邻主对角线下方的元素均为 $-r$。$\mathbf{B}\mathbf{T}_n$ 中第 $i\ge2$ 行的前 $i-1$ 项为零，余下各项为 $\left(1-r^2\right)r^{j-i}$。再作对应列变换，得

$$
\begin{gathered}
\mathbf{B}\mathbf{T}_n\mathbf{B}^{\mathsf{T}}=\mathbf{D},\\
\mathbf{D}=\diag\left(1,1-r^2,\ldots,1-r^2\right).
\end{gathered}
$$ {numbered=false}

$\mathbf{B}$ 可逆且 $\mathbf{D}\succ0$，故 $\mathbf{T}_n\succ0$，$\mathbf{T}_n^{-1}=\mathbf{B}^{\mathsf{T}}\mathbf{D}^{-1}\mathbf{B}$。代入 $r=1/2$ 得

$$
\begin{aligned}
\mathbf{T}_4&=\frac18\begin{bmatrix}
8&4&2&1\\4&8&4&2\\2&4&8&4\\1&2&4&8
\end{bmatrix},\\
\mathbf{T}_4^{-1}&=\frac13\begin{bmatrix}
4&-2&0&0\\-2&5&-2&0\\0&-2&5&-2\\0&0&-2&4
\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

对 $n\ge2$，$\left(1-r^2\right)\mathbf{T}_n^{-1}$ 的首尾对角元为 $1$，内部对角元为 $1+r^2$，上下副对角元为 $-r$，其余为零。$n=1$ 时逆矩阵为 $\begin{bmatrix}1\end{bmatrix}$。一般分布下不能仅凭逆协方差矩阵的零元断言条件独立，联合高斯分布下才有相应判据。
:::

::: exercise {#ex-ma-130 title="循环矩阵与傅里叶分解"}
设 $\mathbf{C}=\begin{bmatrix}1&2&3\\3&1&2\\2&3&1\end{bmatrix}$。按 @ref(eq-ma-circulant-fft) 写出三阶单位化傅里叶矩阵，求各频率的特征值并验证酉对角化。说明同阶循环矩阵为何交换，以及矩阵乘法与循环卷积的关系。

**提示**　先写出第一列，注意指数的符号和特征向量取自哪个矩阵。
:::

::: solution {fold="closed"}
令 $\omega=\mathrm e^{-2\pi\mathrm i/3}$，则

$$
\mathbf{F}=\frac1{\sqrt3}\begin{bmatrix}
1&1&1\\1&\omega&\omega^2\\1&\omega^2&\omega
\end{bmatrix}.
$$ {numbered=false}

由 $1+\omega+\omega^2=0$ 和 $\overline\omega=\omega^2$ 知 $\mathbf{F}\mathbf{F}^{\mathrm{H}}=\mathbf{I}_3$。第一列依次为 $1,3,2$，故

$$
\begin{aligned}
\lambda_0&=6,\\
\lambda_1&=1+3\omega+2\omega^2\\
&=-3/2-\mathrm i\sqrt3/2,\\
\lambda_2&=\overline{\lambda_1}.
\end{aligned}
$$ {numbered=false}

令 $\mathbf{u}_k$ 为 $\mathbf{F}^{\mathrm{H}}$ 的第 $k$ 列（从零编号）。第一行相乘给出 $\left(1+2\omega^{-k}+3\omega^{-2k}\right)/\sqrt3=\lambda_k/\sqrt3$。随后每一行右移一次，结果多乘一个 $\omega^{-k}$，故 $\mathbf{C}\mathbf{u}_k=\lambda_k\mathbf{u}_k$。左乘 $\mathbf{F}$ 得 $\mathbf{F}\mathbf{C}\mathbf{F}^{\mathrm{H}}=\diag\left(\lambda_0,\lambda_1,\lambda_2\right)$。

任意同阶循环矩阵在这个基下都化为对角阵，故彼此交换。若两矩阵第一列为 $\mathbf{c},\mathbf{d}$，乘积第一列为 $\mathbf{C}\mathbf{d}$，即 $\mathbf{c}$ 与 $\mathbf{d}$ 的循环卷积。其余各列为相应的循环移位。
:::

::: exercise {#ex-ma-131 title="范德蒙德矩阵与二次插值"}
对节点 $0,1,2$ 构造范德蒙德矩阵，求行列式与经过 $\left(0,1\right),\left(1,3\right),\left(2,9\right)$ 的二次插值多项式。证明一般的范德蒙德行列式公式。

**提示**　把最后一个节点看作变量，确定行列式的根和最高次项系数。
:::

::: solution {fold="closed"}
按升幂写出方程

$$
\begin{bmatrix}1&0&0\\1&1&1\\1&2&4\end{bmatrix}
\begin{bmatrix}a\\b\\c\end{bmatrix}
=\begin{bmatrix}1\\3\\9\end{bmatrix}.
$$ {numbered=false}

沿首行展开得行列式 $4-2=2$。由 $a=1$、$b+c=2$、$2b+4c=8$ 得 $p\left(x\right)=1+2x^2$。

一般地，记 $n$ 阶行列式为 $d_n$，$d_1=1$。若前 $n-1$ 个节点有重复，行列式与乘积公式两边都为零。否则将 $x_n$ 换为变量 $t$，最后一行依次为 $1,t,\ldots,t^{n-1}$。当 $t=x_i$（$i<n$）时两行相同，行列式为零。最高次项系数为右下角元素的代数余子式 $d_{n-1}$。由归纳假设它非零，故

$$
\begin{aligned}
d_n&=d_{n-1}\prod_{i=1}^{n-1}\left(x_n-x_i\right)\\
&=\prod_{1\le i<j\le n}\left(x_j-x_i\right).
\end{aligned}
$$ {numbered=false}
:::

::: exercise {#ex-ma-132 title="差分矩阵的谱与条件数"}
设 $\mathbf{T}_n$ 的主对角元为 $2$、上下副对角元为 $-1$，其余为零。证明其特征值为 $2-2\cos\left(k\pi/\left(n+1\right)\right)$，$1\le k\le n$。求对应的特征向量，并证明条件数按 $n^2$ 增长。网格加密对有限差分法与迭代求解有何影响？

**提示**　用零边界确定允许的频率。把最大和最小特征值之比写成半角函数。
:::

::: solution {fold="closed"}
记 $\theta_k=k\pi/\left(n+1\right)$，取 $v_j=\sin\left(j\theta_k\right)$，$1\le j\le n$。补上 $v_0=v_{n+1}=0$，则每个内点都满足

$$
\begin{aligned}
v_{j-1}+v_{j+1}&=2\cos\left(\theta_k\right)v_j,\\
\left(\mathbf{T}_n\mathbf{v}\right)_j&=\left(2-2\cos\theta_k\right)v_j.
\end{aligned}
$$ {numbered=false}

首分量非零，且 $n$ 个特征值严格递增，故这些向量构成特征基。由 $\theta_n=\pi-\theta_1$ 得

$$
\begin{aligned}
\kappa_2\left(\mathbf{T}_n\right)&=\frac{1+\cos\theta_1}{1-\cos\theta_1}\\
&=\cot^2\frac{\pi}{2\left(n+1\right)}
\sim\frac{4n^2}{\pi^2}.
\end{aligned}
$$ {numbered=false}

差分算子整体乘以步长平方的倒数不会改变条件数。加密网格虽然能减小光滑解的离散误差，却可能放大线性求解误差。例如雅可比迭代的误差矩阵是 $\mathbf{I}-\mathbf{T}_n/2$，特征值为 $\cos\theta_k$，谱半径 $\cos\theta_1$ 趋于一，所以最慢方向的误差消除得越来越慢。不同求解器的步数须分别分析。
:::

::: exercise {#ex-ma-133 title="四点路径的费德勒向量"}
无向路径 $1$、$2$、$3$、$4$ 依次相连，边权均为一。写出邻接矩阵、度矩阵和图拉普拉斯矩阵，求全部特征值和一个费德勒向量，按分量符号将节点分为两组。

**提示**　将向量按路径反向后保持不变或变号分成两类。
:::

::: solution {fold="closed"}
由端点的度为一、中间两点的度为二，得 $\mathbf{D}=\diag\left(1,2,2,1\right)$，以及

$$
\begin{aligned}
\mathbf{W}&=\begin{bmatrix}
0&1&0&0\\1&0&1&0\\0&1&0&1\\0&0&1&0
\end{bmatrix},\\
\mathbf{L}&=\begin{bmatrix}
1&-1&0&0\\-1&2&-1&0\\0&-1&2&-1\\0&0&-1&1
\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

对分量为 $a,b,b,a$ 的向量，前两分量变为 $a-b,b-a$，对应特征值 $0,2$。对分量为 $a,b,-b,-a$ 的向量，前两分量变为 $a-b,3b-a$，特征方程为 $\left(1-\lambda\right)\left(3-\lambda\right)-1=0$。两子空间互补，故完整的谱按升序为 $0,2-\sqrt2,2,2+\sqrt2$。

取第二小特征值并令 $a=1$，由 $a-b=\lambda a$ 得 $b=\sqrt2-1$。费德勒向量可取 $\begin{bmatrix}1&b&-b&-1\end{bmatrix}^{\mathsf{T}}$，按符号分为 $\left\{1,2\right\}$ 和 $\left\{3,4\right\}$。向量整体变号只交换两组的标签。
:::

::: exercise {#ex-ma-134 title="连通分量与零特征值"}
六个顶点中，$1,2,3$ 两两相连，$4,5,6$ 依次相连，没有其他边，边权均为一。构造图拉普拉斯矩阵，求秩、核的一组基与零特征值的重数。证明一般无向非负权图的相应结论。

**提示**　按连通分量分块。权重为零的边不贡献能量。
:::

::: solution {fold="closed"}
按题中顶点顺序，有 $\mathbf{L}=\diag\left(\mathbf{L}_1,\mathbf{L}_2\right)$，其中

$$
\begin{aligned}
\mathbf{L}_1&=\begin{bmatrix}2&-1&-1\\-1&2&-1\\-1&-1&2\end{bmatrix},\\
\mathbf{L}_2&=\begin{bmatrix}1&-1&0\\-1&2&-1\\0&-1&1\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

每块行和为零，且左上二阶主子式分别为 $3,1$，故各块秩为二，总秩为四。核的一组基为

$$
\begin{aligned}
\mathbf{u}&=\begin{bmatrix}1&1&1&0&0&0\end{bmatrix}^{\mathsf{T}},\\
\mathbf{v}&=\begin{bmatrix}0&0&0&1&1&1\end{bmatrix}^{\mathsf{T}}.
\end{aligned}
$$ {numbered=false}

实对称矩阵可对角化，故零特征值的代数重数也为二。一般地，由 @ref(eq-ma-edge-energy)，核向量在每条正权边两端取值相同，故在每个分量内恒定。反过来，每个分量的指示向量都在核中。它们的支集非空且互不相交，因而线性无关，又能张成核。故零特征值的重数等于分量数。
:::

::: exercise {#ex-ma-135 title="桥边权重对谱聚类的影响"}
两个三角形的内部边权均为一，顶点分别为 $1,2,3$ 和 $4,5,6$，只在 $1,4$ 间加一条权重 $\varepsilon>0$ 的桥边。构造邻接矩阵和图拉普拉斯矩阵。计算 $\varepsilon=1,0.1,0.01,0.001$ 时的第二小特征值并画出变化曲线。用费德勒向量分组，讨论桥边消失时的谱间隔。

**提示**　比较交换两组三角形后保持不变与变号的方向。用 @ref(exa-ma-bridge-energy) 核对数量级。
:::

::: solution {fold="closed"}
记 $\mathbf{B}=\mathbf{1}_3\mathbf{1}_3^{\mathsf{T}}-\mathbf{I}_3$，$\mathbf{e}_i$ 为六维标准基向量。令 $\mathbf{u}=\mathbf{e}_1-\mathbf{e}_4$，则

$$
\begin{aligned}
\mathbf{W}&=\diag\left(\mathbf{B},\mathbf{B}\right)\\
&\quad+\varepsilon\left(\mathbf{e}_1\mathbf{e}_4^{\mathsf{T}}+\mathbf{e}_4\mathbf{e}_1^{\mathsf{T}}\right),\\
\mathbf{L}&=\diag\left(\mathbf{T},\mathbf{T}\right)+\varepsilon \mathbf{u}\mathbf{u}^{\mathsf{T}},\\
\mathbf{T}&=2\mathbf{I}_3-\mathbf{B}.
\end{aligned}
$$ {numbered=false}

在两组三角形取值相同的三维子空间上，桥边项为零，得到 $\mathbf{T}$ 的三个特征值 $0,3,3$。在交换两组后变号的子空间中，$\mathbf{e}_2-\mathbf{e}_3-\mathbf{e}_5+\mathbf{e}_6$ 对应 $3$。其余两个方向可在分量为 $a,b,b,-a,-b,-b$ 的子空间中求得。特征方程为

$$
\begin{aligned}
\left(2+2\varepsilon\right)a-2b&=\lambda a,\\
b-a&=\lambda b.
\end{aligned}
$$ {numbered=false}

记 $s=3+2\varepsilon$，消元得 $f\left(\lambda\right)=\lambda^2-s\lambda+2\varepsilon=0$。由 $f\left(0\right)>0$、$f\left(1\right)=-2$ 和 $f\left(3\right)=-4\varepsilon<0$，小根位于零与一之间，大根超过三，故小根正是 $\lambda_2$。有理化可避免弱桥时两个相近数相减。

$$
\lambda_2=\frac{4\varepsilon}{s+\sqrt{s^2-8\varepsilon}}.
$$ {numbered=false}

![两组三角形由顶点一和四之间的桥相连，桥边权重从千分之一增至一，第二小特征值随之上升](../assets/figures/ma-bridge-spectrum.svg) {#fig-ma-bridge-spectrum caption="横轴采用对数刻度，四个点从左到右对应桥边权重 0.001、0.01、0.1 和 1。左端两个点接近零，图仍然连通。"}

按图从左到右，$\lambda_2$ 约为 $0.000666$、$0.006637$、$0.063771$ 和 $0.438447$。取 $b=1$，则 $a=1-\lambda_2>0$。按符号分组正好恢复两个三角形。由有理化公式，$\lambda_2/\varepsilon\to2/3$，与正文上界吻合。桥边趋于零时，$\lambda_2-\lambda_1$ 趋于零，但 $\lambda_3-\lambda_2$ 趋于三。桥边真正消失时，零特征值才变成二重根。
:::

::: exercise {#ex-ma-136 title="稀疏矩阵计算项目"}
沿用 @ref(ex-ma-104) 的齐次零边界、按列编号和五点差分矩阵，取每个方向的内点数 $m=20,50,100$。计算矩阵阶数、非零元数和谱条件数。比较稠密、CSR、CSC 三种存储量。用同一右端比较稀疏直接法、共轭梯度法（CG）和预条件共轭梯度法（PCG）的时间与迭代次数，核对相对残差并解释差异。

**提示**　矩阵的对角元全为四，对角预条件只会整体缩放。可用下三角部分构造对称正定的预条件器。稠密存储量直接计算，无需分配稠密数组。
:::

::: solution {fold="closed"}
**规模与条件数**　令 $N=m^2$。由 @ref(ex-ma-104)，非零元数恰为 $z=5m^2-4m$。由克罗内克和的谱，最大和最小特征值分别是 $\mathbf{T}_m$ 对应特征值的两倍。故由 @ref(ex-ma-132)，

$$
\kappa_2\left(\mathbf{L}\right)=\cot^2\frac{\pi}{2\left(m+1\right)}.
$$ {numbered=false}

| $m$ | 阶数 | 非零元数 | 条件数 |
| ---: | ---: | ---: | ---: |
| 20 | 400 | 1 920 | 178.06 |
| 50 | 2 500 | 12 300 | 1 053.48 |
| 100 | 10 000 | 49 600 | 4 133.64 |

**存储量**　以字节为单位，双精度稠密数组占 $8N^2$。非零值用八字节、索引和指针用四字节时，CSR 和 CSC 各占 $12z+4\left(N+1\right)$。这里只统计输入矩阵的数组，不含对象开销和求解时的分解因子。

| $m$ | 稠密 | CSR 或 CSC |
| ---: | ---: | ---: |
| 20 | 1 280 000 | 24 644 |
| 50 | 50 000 000 | 157 604 |
| 100 | 800 000 000 | 635 204 |

**预条件的选择**　令 $\mathbf{R}$ 为 $\mathbf{L}$ 的严格下三角部分，取 $\mathbf{H}=\left(4/1.5\right)\mathbf{I}+\mathbf{R}$。使用 $\mathbf{H}\mathbf{H}^{\mathsf{T}}$ 作预条件矩阵。$\mathbf{H}$ 的对角元非零，故该矩阵对称正定。每步先解 $\mathbf{H}\mathbf{y}=\mathbf{r}$，再解 $\mathbf{H}^{\mathsf{T}}\mathbf{z}=\mathbf{y}$，就能得到逆作用。程序只分解一次 $\mathbf{H}$，并重复使用。迭代方法的背景见 @ref(math-numerical-analysis::ch-na-nla, text="数值线性代数")。

**复现实验**　每种规模固定随机种子，三种方法使用同一右端。CG 和 PCG 从零向量出发，相对容差为 $10^{-8}$，绝对容差为零。另用原矩阵检验 $\left\|\mathbf{L}\mathbf{x}-\mathbf{b}\right\|_2/\left\|\mathbf{b}\right\|_2$。每组预热一次，取五次计时的中位数。时间包括稀疏 LU 的格式转换与分解、PCG 的预条件器构造及各自的求解，不含网格生成和最后的残差复算。

```python
import numpy as np
import scipy.sparse as sp
from scipy.sparse.linalg import cg, splu, LinearOperator
from time import perf_counter

def solve(A, b, method):
    steps = []
    t = perf_counter()
    if method == "LU":
        x = splu(A.tocsc()).solve(b)
    else:
        M = None
        if method == "PCG":
            H = sp.tril(A, -1) + sp.eye(len(b)) * (4 / 1.5)
            lu = splu(H.tocsc(), permc_spec="NATURAL")
            def apply(r):
                return lu.solve(lu.solve(r), trans="T")
            M = LinearOperator(A.shape, apply, dtype=float)
        x, info = cg(A, b, M=M, rtol=1e-8, atol=0.,
                     callback=lambda x: steps.append(1))
        assert info == 0
    ms = 1000 * (perf_counter() - t)
    res = np.linalg.norm(A @ x - b) / np.linalg.norm(b)
    assert res < 1.01e-8
    return ms, len(steps), res

def size(A):
    return A.data.nbytes + A.indices.nbytes + A.indptr.nbytes

for m in (20, 50, 100):
    T = sp.diags([-1., 2., -1.], [-1, 0, 1], shape=(m, m))
    A = sp.kronsum(T, T, format="csr")
    b = np.random.default_rng(7).standard_normal(m*m)
    print(m, A.nnz, 8*m**4, size(A), size(A.tocsc()))
    for method in ("LU", "CG", "PCG"):
        solve(A, b, method)
        runs = [solve(A, b, method) for _ in range(5)]
        ms, steps, res = np.median(runs, axis=0)
        print(method, ms, int(steps), res)
```

一次本机运行使用 NumPy 2.6.0、SciPy 1.18.1，限制 BLAS 为单线程。下表给出步数和耗时，时间单位为毫秒。直接法没有迭代步数。

| $m$ | CG 步数 | PCG 步数 |
| ---: | ---: | ---: |
| 20 | 64 | 19 |
| 50 | 155 | 38 |
| 100 | 306 | 70 |

| $m$ | LU | CG | PCG |
| ---: | ---: | ---: | ---: |
| 20 | 0.58 | 1.19 | 1.08 |
| 50 | 3.47 | 3.96 | 3.52 |
| 100 | 15.30 | 15.21 | 18.61 |

这次运行中，LU 的相对残差均小于 $4\times10^{-15}$，两种迭代法的相对残差均小于 $10^{-8}$。最大网格上，预条件将步数从 $306$ 降至 $70$，但每步多了两次三角求解，还要支付初始分解的开销，耗时反而增加。稀疏 LU 的填充依赖消元顺序。若多个右端共用一次分解，比较时应把准备时间与每次求解时间分开。三组计时只描述这台机器和这组输入，不能据此推出渐近复杂度。
:::

### 随机矩阵理论

::: exercise {#ex-ma-137 title="随机矩阵的基本统计性质"}
设随机矩阵 $\mathbf{X} \in \RR^{m \times n}$ 的元素独立同分布，且 $\EE\left[X_{ij}\right] = 0$、$\operatorname{Var}\left(X_{ij}\right) = \sigma^2$。计算 $\EE\left[\mathbf{X}\right]$、$\EE\left[\mathbf{X}^{\mathsf{T}}\mathbf{X}\right]$、$\EE\left[\mathbf{X}\mathbf{X}^{\mathsf{T}}\right]$ 与 $\EE\left[\left\lVert \mathbf{X} \right\rVert_{\mathrm{F}}^2\right]$。
:::

::: solution {fold="closed"}
由独立性与零均值、同方差假设逐项计算得 $\EE\left[\mathbf{X}\right] = \mathbf{0}$，$\EE\left[\mathbf{X}^{\mathsf{T}}\mathbf{X}\right] = m\sigma^2\mathbf{I}_n$，$\EE\left[\mathbf{X}\mathbf{X}^{\mathsf{T}}\right] = n\sigma^2\mathbf{I}_m$，$\EE\left[\left\lVert \mathbf{X} \right\rVert_{\mathrm{F}}^2\right] = mn\sigma^2$。
:::

::: exercise {#ex-ma-138 title="Wishart 矩阵"}
设 $\mathbf{x}_1, \dots, \mathbf{x}_n \in \RR^p$ 独立服从 $\mathcal{N}\left(\mathbf{0}, \boldsymbol{\Sigma}\right)$，定义 $\displaystyle \mathbf{W} = \sum_{i=1}^{n} \mathbf{x}_i\mathbf{x}_i^{\mathsf{T}}$ 与 $\mathbf{S} = \frac{1}{n}\mathbf{W}$。

1. 求 $\EE\left[\mathbf{W}\right]$；
2. 求 $\EE\left[\mathbf{S}\right]$；
3. 证明 $\mathbf{S} \succeq \mathbf{0}$；
4. 当 $n < p$ 时证明 $\mathbf{S}$ 必然奇异；
5. 若 $\boldsymbol{\Sigma} \succ \mathbf{0}$，证明当 $n \geq p$ 时 $\mathbf{S}$ 几乎必然正定。
:::

::: solution {fold="closed"}
$\EE\left[\mathbf{W}\right] = n\boldsymbol{\Sigma}$，$\EE\left[\mathbf{S}\right] = \boldsymbol{\Sigma}$；因 $\displaystyle \mathbf{v}^{\mathsf{T}}\mathbf{S}\mathbf{v} = \frac{1}{n}\sum_i \left(\mathbf{v}^{\mathsf{T}}\mathbf{x}_i\right)^2 \geq 0$ 故 $\mathbf{S} \succeq \mathbf{0}$；当 $n < p$ 时 $\rank\left(\mathbf{S}\right) \leq n < p$ 故必奇异；当 $\boldsymbol{\Sigma} \succ \mathbf{0}$ 且 $n \geq p$ 时，样本矩阵满行秩的概率为 $1$（奇异集在 $\RR^{p \times n}$ 中勒贝格测度为零），故 $\mathbf{S}$ 几乎必然正定。
:::

::: exercise {#ex-ma-139 title="Wigner 半圆律"}
生成实对称随机矩阵 $\mathbf{W}_n$，其上三角元素相互独立，非对角元服从 $\mathcal{N}\left(0, 1 / n\right)$，对角元服从 $\mathcal{N}\left(0, 2 / n\right)$，下三角由对称性确定。分别取 $n = 100, 500, 1000$：

1. 计算特征值；
2. 绘制经验谱直方图；
3. 与半圆律理论密度 $f\left(x\right) = \frac{1}{2\pi}\sqrt{4 - x^2}$（$\left\lvert x \right\rvert \leq 2$）对比；
4. 分析最大、最小特征值随 $n$ 的变化；
5. 通过重复模拟研究极端特征值的波动。
:::

::: solution {fold="closed"}
随 $n$ 增大，经验谱直方图迅速贴合半圆密度 $f\left(x\right) = \frac{1}{2\pi}\sqrt{4 - x^2}$，极端特征值 $\lambda_{\max} \to 2,\; \lambda_{\min} \to -2$，且中心化并按 $n^{2/3}$ 放大后的最大特征值涨落服从 Tracy–Widom $\mathrm{TW}_1$ 分布。
:::

::: exercise {#ex-ma-140 title="Marchenko–Pastur 律"}
设 $\mathbf{X} \in \RR^{p \times n}$，$X_{ij} \iid \mathcal{N}\left(0, 1\right)$，$\mathbf{S} = \frac{1}{n}\mathbf{X}\mathbf{X}^{\mathsf{T}}$。令 $p = 500$，分别取 $n = 2000, 1000, 500, 250$：

1. 计算维数比 $c = p / n$；
2. 求理论谱区间 $\lambda_{\pm} = \left(1 \pm \sqrt{c}\right)^2$；
3. 计算样本协方差的特征值；
4. 绘制经验谱分布并叠加 Marchenko–Pastur 连续谱密度；
5. 当 $c > 1$ 时验证零特征值的比例；
6. 分析高维协方差估计的病态性。
:::

::: solution {fold="closed"}
维数比 $c = p / n$ 依次为 $0.25, 0.50, 1.00, 2.00$；对应理论谱区间 $\left[\lambda_-, \lambda_+\right]$ 依次为 $\left[0.2500, 2.2500\right]$、$\left[0.0858, 2.9142\right]$、$\left[0, 4.0000\right]$ 与 $\left[0.1716, 5.8284\right]$；当 $c = 2$ 时在零点处存在质量为 $1 - 1 / c = 50\%$ 的点质量原子。高维情形下即便真实协方差为 $\mathbf{I}_p$，样本特征值仍剧烈扩散，导致估计严重病态。
:::

::: exercise {#ex-ma-141 title="高维协方差矩阵的收缩估计"}
生成 $p = 100$ 个相互独立的标准正态变量，样本数 $n = 120$，构造样本协方差 $\mathbf{S}$ 并定义收缩估计 $\mathbf{S}_\alpha = \left(1 - \alpha\right)\mathbf{S} + \alpha\mathbf{I}$。

1. 计算原样本协方差的条件数；
2. 分别取 $\alpha = 0.01, 0.05, 0.1, 0.3, 0.5, 1$ 计算收缩后的条件数；
3. 计算估计误差 $\left\lVert \mathbf{S}_\alpha - \mathbf{I} \right\rVert_{\mathrm{F}}$；
4. 证明 $\lambda_i\left(\mathbf{S}_\alpha\right) = \left(1 - \alpha\right)\lambda_i\left(\mathbf{S}\right) + \alpha$；
5. 重复实验并分析收缩估计的偏差与方差权衡。
:::

::: solution {fold="closed"}
由特征方程立证 $\lambda_i\left(\mathbf{S}_\alpha\right) = \left(1 - \alpha\right)\lambda_i\left(\mathbf{S}\right) + \alpha$。对 $p = 100,\; n = 120$，$c = 5 / 6$ 使得原样本协方差条件数可达数百以上；引入适当 $\alpha$ 将极端特征值拉向 $1$，显著降低条件数与均方误差 $\EE\left[\left\lVert \mathbf{S}_\alpha - \mathbf{I} \right\rVert_{\mathrm{F}}^2\right]$，实现方差减小与偏差引入的最优折中。
:::

::: exercise {#ex-ma-142 title="尖峰协方差模型"}
设真实协方差矩阵为 $\boldsymbol{\Sigma} = \mathbf{I} + \beta\mathbf{v}\mathbf{v}^{\mathsf{T}}$（$\left\lVert \mathbf{v} \right\rVert_2 = 1$），取 $p = 200,\; n = 400$。

1. 求真实协方差的特征值；
2. 分别取 $\beta = 0.1, 0.5, 1, 2, 5$ 生成高斯样本；
3. 计算样本协方差的最大特征值；
4. 计算样本主特征向量 $\hat{\mathbf{v}}$ 与真实方向 $\mathbf{v}$ 的夹角；
5. 绘制 $\beta$ 与 $\left\lvert \mathbf{v}^{\mathsf{T}}\hat{\mathbf{v}} \right\rvert^2$ 的关系曲线；
6. 在标准单尖峰高维模型假设下，结合 BBP 相变分析信号何时能从噪声谱中分离。
:::

::: solution {fold="closed"}
真实特征值为 $1 + \beta$（单重）与 $1$（$p - 1$ 重）。以下结论均指维数与样本数同时增长且比值趋于常数的极限，有限样本存在波动。此处 $c = p / n = 0.5$，BBP 相变临界阈值为 $\beta_c = \sqrt{c} \approx 0.7071$：当 $\beta \leq \sqrt{c}$ 时主样本特征值被淹没在噪声谱上界 $\left(1 + \sqrt{c}\right)^2$ 处且 $\left\lvert \mathbf{v}^{\mathsf{T}}\hat{\mathbf{v}} \right\rvert^2 \to 0$；当 $\beta > \sqrt{c}$ 时主特征值跃出至 $\left(1 + \beta\right)\left(1 + c / \beta\right)$，且 $\left\lvert \mathbf{v}^{\mathsf{T}}\hat{\mathbf{v}} \right\rvert^2 \to \left(1 - c / \beta^2\right) / \left(1 + c / \beta\right)$。
:::

::: exercise {#ex-ma-143 title="矩阵集中不等式"}
设 $\mathbf{X}_1, \dots, \mathbf{X}_n \in \CC^{d \times d}$ 为独立的零均值 Hermitian 随机矩阵，几乎必然满足 $\left\lVert \mathbf{X}_i \right\rVert_2 \leq R$。定义 $\displaystyle \mathbf{S}_n = \sum_{i=1}^{n} \mathbf{X}_i$ 与 $\displaystyle v = \left\lVert \sum_{i=1}^{n} \EE\left[\mathbf{X}_i^2\right] \right\rVert_2$。

1. 求 $\EE\left[\mathbf{S}_n\right]$；
2. 推导 $\EE\left[\left\lVert \mathbf{S}_n \right\rVert_{\mathrm{F}}^2\right]$；
3. 用 Markov 不等式构造谱范数的概率上界；
4. 应用矩阵 Bernstein 不等式

$$
\PP\left(\left\lVert \mathbf{S}_n \right\rVert_2 \geq t\right) \leq 2d \exp\left(-\frac{t^2 / 2}{v + Rt / 3}\right);
$$ {numbered=false}

  (5) 比较普通矩方法与矩阵集中不等式的界。
:::

::: solution {fold="closed"}
$\EE\left[\mathbf{S}_n\right] = \mathbf{0}$；利用独立零均值性消去交叉项得 $\displaystyle \EE\left[\left\lVert \mathbf{S}_n \right\rVert_{\mathrm{F}}^2\right] = \sum_{i=1}^{n} \tr\left(\EE\left[\mathbf{X}_i^2\right]\right)$；Markov 不等式仅给出多项式衰减界 $\PP\left(\left\lVert \mathbf{S}_n \right\rVert_2 \geq t\right) \leq \EE\left[\left\lVert \mathbf{S}_n \right\rVert_{\mathrm{F}}^2\right] / t^2$，而矩阵 Bernstein 不等式给出指数尾部衰减且维数依赖仅为对数因子 $\ln\left(2d\right)$。
:::

::: exercise {#ex-ma-144 title="随机矩阵普适性数值研究"}
分别生成具有相同归一化方差的实对称 Wigner 型随机矩阵，其上三角独立元素分别取自高斯分布、Rademacher 分布、均匀分布与方差有限的重尾 Student $t$ 分布。比较：

1. 经验谱分布；
2. 最大特征值；
3. 谱范数；
4. 极端特征值波动；
5. 不同分布下有限维收敛速度；
6. 进一步讨论当元素不满足有限四阶矩等条件时，极端特征值统计可能发生的变化。
:::

::: solution {fold="closed"}
高斯、Rademacher 与均匀分布（有限四阶矩）的经验谱分布均普适收敛于半圆律且边缘特征值趋于 $\pm 2$；当元素取重尾分布且四阶矩发散时，谱主干仍可趋近半圆律，但最大特征值将不再受限于 $2$ 而出现由极端元素主导的离群值。
:::

### 矩阵几何、李群与高级矩阵理论

::: exercise {#ex-ma-145 title="SPD 矩阵流形"}
设 $\mathbf{A} = \diag\left(4, 1\right)$，$\mathbf{B} = \diag\left(1, 9\right)$。

1. 计算 Frobenius 距离 $d_{\mathrm{F}}\left(\mathbf{A}, \mathbf{B}\right) = \left\lVert \mathbf{A} - \mathbf{B} \right\rVert_{\mathrm{F}}$；
2. 计算仿射不变黎曼距离 $d_{\mathrm{R}}\left(\mathbf{A}, \mathbf{B}\right) = \left\lVert \log\left(\mathbf{A}^{-1/2}\mathbf{B}\mathbf{A}^{-1/2}\right) \right\rVert_{\mathrm{F}}$；
3. 求算术平均矩阵；
4. 求调和平均矩阵 $\mathbf{A} ! \mathbf{B} = 2\left(\mathbf{A}^{-1} + \mathbf{B}^{-1}\right)^{-1}$；
5. 求矩阵几何平均 $\mathbf{A} \# \mathbf{B} = \mathbf{A}^{1/2}\left(\mathbf{A}^{-1/2}\mathbf{B}\mathbf{A}^{-1/2}\right)^{1/2}\mathbf{A}^{1/2}$；
6. 验证调和、几何与算术平均之间的 Loewner 序关系。
:::

::: solution {fold="closed"}
$d_{\mathrm{F}}\left(\mathbf{A}, \mathbf{B}\right) = \sqrt{73} \approx 8.544$；$d_{\mathrm{R}}\left(\mathbf{A}, \mathbf{B}\right) = 2\sqrt{\left(\ln 2\right)^2 + \left(\ln 3\right)^2} \approx 2.598$；算术平均 $\frac{1}{2}\left(\mathbf{A} + \mathbf{B}\right) = \diag\left(\frac{5}{2}, 5\right)$，调和平均 $\mathbf{A} ! \mathbf{B} = \diag\left(\frac{8}{5}, \frac{9}{5}\right)$，几何平均 $\mathbf{A} \# \mathbf{B} = \diag\left(2, 3\right)$，严格满足 $\mathbf{A} ! \mathbf{B} \preceq \mathbf{A} \# \mathbf{B} \preceq \frac{1}{2}\left(\mathbf{A} + \mathbf{B}\right)$。
:::

::: exercise {#ex-ma-146 title="SPD 流形测地线"}
设

$$
\mathbf{A} = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix} 4 & 0 \\ 0 & 1 \end{bmatrix},
$$ {numbered=false}

  考虑测地线 $\gamma\left(t\right) = \mathbf{A}^{1/2}\left(\mathbf{A}^{-1/2}\mathbf{B}\mathbf{A}^{-1/2}\right)^t\mathbf{A}^{1/2}$。

1. 验证 $\gamma\left(0\right) = \mathbf{A}$ 与 $\gamma\left(1\right) = \mathbf{B}$；
2. 证明对所有 $t \in \left[0, 1\right]$ 有 $\gamma\left(t\right) \succ \mathbf{0}$；
3. 计算 $t = 0.25, 0.5, 0.75$ 时的测地线插值；
4. 与线性插值 $\left(1 - t\right)\mathbf{A} + t\mathbf{B}$ 比较；
5. 分析两种插值方式的特征值与行列式演化规律。
:::

::: solution {fold="closed"}
直接代入得 $\gamma\left(0\right) = \mathbf{A}$ 与 $\gamma\left(1\right) = \mathbf{B}$；因 $\mathbf{A}^{-1/2}\mathbf{B}\mathbf{A}^{-1/2} \succ \mathbf{0}$，其任意实幂仍正定，合同变换后 $\gamma\left(t\right) \succ \mathbf{0}$。测地线插值满足对数行列式线性变化 $\det\left(\gamma\left(t\right)\right) = \left(\det\mathbf{A}\right)^{1 - t}\left(\det\mathbf{B}\right)^t$，而线性插值会出现行列式上凸膨胀（swelling 效应）。
:::

::: exercise {#ex-ma-147 title="Stiefel 流形"}
设 Stiefel 流形 $\operatorname{St}\left(n, k\right) = \left\{\mathbf{X} \in \RR^{n \times k} \mid \mathbf{X}^{\mathsf{T}}\mathbf{X} = \mathbf{I}_k\right\}$。

1. 对约束微分推导切空间 $T_{\mathbf{X}}\operatorname{St}\left(n, k\right) = \left\{\mathbf{Z} \in \RR^{n \times k} \mid \mathbf{X}^{\mathsf{T}}\mathbf{Z} + \mathbf{Z}^{\mathsf{T}}\mathbf{X} = \mathbf{0}\right\}$；
2. 求 Stiefel 流形的维数；
3. 在嵌入欧氏度量下，证明任意矩阵 $\mathbf{G}$ 到切空间的正交投影为 $\Pi_{\mathbf{X}}\left(\mathbf{G}\right) = \mathbf{G} - \mathbf{X}\operatorname{sym}\left(\mathbf{X}^{\mathsf{T}}\mathbf{G}\right)$；
4. 说明该投影在带正交约束的黎曼梯度优化中的应用。
:::

::: solution {fold="closed"}
对曲线 $\mathbf{X}\left(t\right)^{\mathsf{T}}\mathbf{X}\left(t\right) = \mathbf{I}_k$ 求导即得切空间条件 $\mathbf{X}^{\mathsf{T}}\mathbf{Z} + \mathbf{Z}^{\mathsf{T}}\mathbf{X} = \mathbf{0}$；该对称矩阵约束提供 $k\left(k + 1\right) / 2$ 个独立方程，故 $\dim\operatorname{St}\left(n, k\right) = nk - k\left(k + 1\right) / 2$。法空间为 $\left\{\mathbf{X}\mathbf{S} \mid \mathbf{S} = \mathbf{S}^{\mathsf{T}}\right\}$，将 $\mathbf{G}$ 分解为切部与法部立得正交投影 $\Pi_{\mathbf{X}}\left(\mathbf{G}\right) = \mathbf{G} - \mathbf{X}\operatorname{sym}\left(\mathbf{X}^{\mathsf{T}}\mathbf{G}\right)$，它是黎曼梯度下降的梯度投影步。
:::

::: exercise {#ex-ma-148 title="Grassmann 流形与主角"}
设两个二维子空间分别由下列矩阵的列张成：

$$
\mathbf{U} = \begin{bmatrix}
      1 & 0 \\
      0 & 1 \\
      0 & 0 \\
      0 & 0
    \end{bmatrix}, \qquad
    \mathbf{V} = \begin{bmatrix}
      \cos\alpha & 0 \\
      0 & \cos\beta \\
      \sin\alpha & 0 \\
      0 & \sin\beta
    \end{bmatrix}, \qquad
    \alpha = \frac{\pi}{6}, \quad \beta = \frac{\pi}{3}.
$$ {numbered=false}

1. 验证 $\mathbf{U}, \mathbf{V}$ 均具有标准正交列；
2. 求 $\mathbf{U}^{\mathsf{T}}\mathbf{V}$ 的奇异值；
3. 求两子空间的主角（Principal Angles）；
4. 求正交投影矩阵 $\mathbf{P}_{\mathbf{U}}, \mathbf{P}_{\mathbf{V}}$；
5. 计算 $\left\lVert \mathbf{P}_{\mathbf{U}} - \mathbf{P}_{\mathbf{V}} \right\rVert_{\mathrm{F}}$；
6. 讨论 Grassmann 测地距离与子空间投影距离之间的联系。
:::

::: solution {fold="closed"}
直接验证 $\mathbf{U}^{\mathsf{T}}\mathbf{U} = \mathbf{V}^{\mathsf{T}}\mathbf{V} = \mathbf{I}_2$；$\mathbf{U}^{\mathsf{T}}\mathbf{V} = \diag\left(\cos\frac{\pi}{6}, \cos\frac{\pi}{3}\right) = \diag\left(\frac{\sqrt{3}}{2}, \frac{1}{2}\right)$，奇异值为 $\frac{\sqrt{3}}{2}, \frac{1}{2}$，故主角为 $\theta_1 = \frac{\pi}{6},\; \theta_2 = \frac{\pi}{3}$；投影矩阵 Frobenius 距离 $\left\lVert \mathbf{P}_{\mathbf{U}} - \mathbf{P}_{\mathbf{V}} \right\rVert_{\mathrm{F}} = \sqrt{2\left(\sin^2\theta_1 + \sin^2\theta_2\right)} = \sqrt{2}$，而 Grassmann 测地距离为 $\sqrt{\theta_1^2 + \theta_2^2} = \frac{\sqrt{5}\pi}{6}$。
:::

::: exercise {#ex-ma-149 title="矩阵李群 SO(3)"}
设反对称矩阵

$$
\boldsymbol{\Omega} = \begin{bmatrix}
      0 & -\omega_3 & \omega_2 \\
      \omega_3 & 0 & -\omega_1 \\
      -\omega_2 & \omega_1 & 0
    \end{bmatrix}, \qquad
    \boldsymbol{\omega} = \left(\omega_1, \omega_2, \omega_3\right)^{\mathsf{T}}.
$$ {numbered=false}

1. 证明 $\mathrm{e}^{t\boldsymbol{\Omega}} \in \mathrm{SO}\left(3\right)$；
2. 证明 $\boldsymbol{\Omega}^3 = -\left\lVert \boldsymbol{\omega} \right\rVert_2^2\boldsymbol{\Omega}$；
3. 由矩阵指数级数推导 Rodrigues 旋转公式

$$
\mathrm{e}^{t\boldsymbol{\Omega}} = \mathbf{I} + \frac{\sin\left(t\left\lVert \boldsymbol{\omega} \right\rVert_2\right)}{\left\lVert \boldsymbol{\omega} \right\rVert_2}\boldsymbol{\Omega} + \frac{1 - \cos\left(t\left\lVert \boldsymbol{\omega} \right\rVert_2\right)}{\left\lVert \boldsymbol{\omega} \right\rVert_2^2}\boldsymbol{\Omega}^2
$$ {numbered=false}

  （零角速度按连续极限处理）；(4) 对 $\boldsymbol{\omega} = \left(1, 2, 3\right)^{\mathsf{T}}$，求 $t = 1$ 时的旋转矩阵。
:::

::: solution {fold="closed"}
因 $\boldsymbol{\Omega}^{\mathsf{T}} = -\boldsymbol{\Omega}$，有 $\left(\mathrm{e}^{t\boldsymbol{\Omega}}\right)^{\mathsf{T}}\mathrm{e}^{t\boldsymbol{\Omega}} = \mathrm{e}^{-t\boldsymbol{\Omega}}\mathrm{e}^{t\boldsymbol{\Omega}} = \mathbf{I}$ 且 $\det\left(\mathrm{e}^{t\boldsymbol{\Omega}}\right) = \mathrm{e}^{t\tr\left(\boldsymbol{\Omega}\right)} = 1$，故 $\mathrm{e}^{t\boldsymbol{\Omega}} \in \mathrm{SO}\left(3\right)$；由 Cayley–Hamilton 定理得特征方程 $\lambda^3 + \left\lVert \boldsymbol{\omega} \right\rVert_2^2\lambda = 0$，即 $\boldsymbol{\Omega}^3 = -\left\lVert \boldsymbol{\omega} \right\rVert_2^2\boldsymbol{\Omega}$，代入指数级数按奇偶次幂合并即证 Rodrigues 公式；对 $\boldsymbol{\omega} = \left(1, 2, 3\right)^{\mathsf{T}}$（$\left\lVert \boldsymbol{\omega} \right\rVert_2 = \sqrt{14}$）与 $t = 1$ 代入公式即得对应三维旋转矩阵。
:::

::: exercise {#ex-ma-150 title="李代数与交换子"}
设

$$
\mathbf{A} = \begin{bmatrix}
      0 & -1 & 0 \\
      1 & 0 & 0 \\
      0 & 0 & 0
    \end{bmatrix}, \qquad
    \mathbf{B} = \begin{bmatrix}
      0 & 0 & 0 \\
      0 & 0 & -1 \\
      0 & 1 & 0
    \end{bmatrix}.
$$ {numbered=false}

1. 求交换子 $\left[\mathbf{A}, \mathbf{B}\right]$；
2. 验证 $\left[\mathbf{A}, \mathbf{B}\right] \in \mathfrak{so}\left(3\right)$；
3. 求 $\left[\mathbf{A}, \left[\mathbf{A}, \mathbf{B}\right]\right]$；
4. 证明矩阵交换子满足 Jacobi 恒等式 $\left[\mathbf{A}, \left[\mathbf{B}, \mathbf{C}\right]\right] + \left[\mathbf{B}, \left[\mathbf{C}, \mathbf{A}\right]\right] + \left[\mathbf{C}, \left[\mathbf{A}, \mathbf{B}\right]\right] = \mathbf{0}$；
5. 用 BCH 公式分析两次微小三维旋转的非交换性。
:::

::: solution {fold="closed"}
计算得 $\left[\mathbf{A}, \mathbf{B}\right] = \left[\begin{smallmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ -1 & 0 & 0 \end{smallmatrix}\right] \in \mathfrak{so}\left(3\right)$，$\left[\mathbf{A}, \left[\mathbf{A}, \mathbf{B}\right]\right] = -\mathbf{B}$；将 Jacobi 恒等式左端全部 $12$ 项展开逐对抵消即证。由 BCH 公式，两次微小旋转的先后次序差异在二阶项由 $\left[\mathbf{A}, \mathbf{B}\right]$ 控制，对应绕第三正交轴的微小旋转。
:::

::: exercise {#ex-ma-151 title="数值域与数值半径"}
定义矩阵数值域 $W\left(\mathbf{A}\right) = \left\{\mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} \mid \left\lVert \mathbf{x} \right\rVert_2 = 1\right\}$ 与数值半径 $w\left(\mathbf{A}\right) = \max_{\left\lVert \mathbf{x} \right\rVert_2 = 1} \left\lvert \mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} \right\rvert$。设

$$
\mathbf{A} = \begin{bmatrix} 0 & 2 \\ 0 & 0 \end{bmatrix}.
$$ {numbered=false}

1. 求 $\sigma\left(\mathbf{A}\right)$；
2. 求 $W\left(\mathbf{A}\right)$；
3. 求 $w\left(\mathbf{A}\right)$；
4. 验证 $\rho\left(\mathbf{A}\right) \leq w\left(\mathbf{A}\right) \leq \left\lVert \mathbf{A} \right\rVert_2$；
5. 证明一般复方阵满足 $\frac{1}{2}\left\lVert \mathbf{A} \right\rVert_2 \leq w\left(\mathbf{A}\right)$；
6. 结合 Toeplitz–Hausdorff 定理，证明二阶矩阵数值域的凸性。
:::

::: solution {fold="closed"}
$\sigma\left(\mathbf{A}\right) = \left\{0\right\}$；对 $\mathbf{x} = \left(x_1, x_2\right)^{\mathsf{T}}$（$\left\lvert x_1 \right\rvert^2 + \left\lvert x_2 \right\rvert^2 = 1$），$\mathbf{x}^{\mathrm{H}}\mathbf{A}\mathbf{x} = 2\overline{x}_1 x_2$ 扫遍复平面闭单位圆盘 $\left\{z \in \CC \mid \left\lvert z \right\rvert \leq 1\right\}$，故 $w\left(\mathbf{A}\right) = 1$，满足 $0 = \rho\left(\mathbf{A}\right) \leq w\left(\mathbf{A}\right) = 1 \leq \left\lVert \mathbf{A} \right\rVert_2 = 2$。一般地，对任意单位向量 $\mathbf{x}, \mathbf{y}$ 用极化恒等式展开 $\mathbf{y}^{\mathrm{H}}\mathbf{A}\mathbf{x}$ 即证 $\left\lVert \mathbf{A} \right\rVert_2 \leq 2w\left(\mathbf{A}\right)$；二阶矩阵经酉 Schur 三角化后数值域为以两特征值为焦点的实心椭圆（含退化圆盘与线段），故必凸。
:::

::: exercise {#ex-ma-152 title="矩阵交换与非交换函数演算"}
设 $\mathbf{A}, \mathbf{B}$ 为 Hermitian 矩阵。

1. 证明若 $\mathbf{A}\mathbf{B} = \mathbf{B}\mathbf{A}$，则可同时利用标量函数演算计算 $f\left(\mathbf{A}\right), g\left(\mathbf{B}\right)$；
2. 证明在可交换条件下，$\mathbf{A} \succeq \mathbf{B} \succeq \mathbf{0}$ 可推出对任意 $p > 0$ 有 $\mathbf{A}^p \succeq \mathbf{B}^p$；
3. 说明为何非交换时该结论不能对任意 $p > 0$ 成立；
4. 利用积分表示

$$
\log\mathbf{A} = \int_0^\infty \left(\frac{1}{1 + t}\mathbf{I} - \left(\mathbf{A} + t\mathbf{I}\right)^{-1}\right)\dif t
$$ {numbered=false}

  证明正定矩阵上的对数函数为算子单调函数；(5) 进一步利用该积分表示证明对数函数的算子凹性。
:::

::: solution {fold="closed"}
可交换 Hermitian 矩阵可同时酉对角化，函数演算退化为对角特征值的独立标量运算，从而 $\mathbf{A} \succeq \mathbf{B} \succeq \mathbf{0} \implies \lambda_i\left(\mathbf{A}\right) \geq \lambda_i\left(\mathbf{B}\right) \geq 0 \implies \mathbf{A}^p \succeq \mathbf{B}^p$；非交换时反例见@ref(ex-ma-71)。由求逆反序性 $\mathbf{A} \succeq \mathbf{B} \succ \mathbf{0} \implies \left(\mathbf{A} + t\mathbf{I}\right)^{-1} \preceq \left(\mathbf{B} + t\mathbf{I}\right)^{-1}$ 代入积分表示立得 $\log$ 算子单调；结合求逆的算子凸性 $\left(\left(1 - \theta\right)\mathbf{X} + \theta\mathbf{Y}\right)^{-1} \preceq \left(1 - \theta\right)\mathbf{X}^{-1} + \theta\mathbf{Y}^{-1}$ 即证 $\log$ 算子凹性。
:::

### 综合应用与数值建模

::: exercise {#ex-ma-153 title="PCA 与 SVD 降维"}
给定四个二维样本点构成的数据矩阵

$$
\mathbf{X} = \begin{bmatrix}
      2 & 1 \\
      1 & 2 \\
      -2 & -1 \\
      -1 & -2
    \end{bmatrix}.
$$ {numbered=false}

1. 计算样本均值；
2. 构造中心化数据矩阵；
3. 求样本协方差矩阵 $\mathbf{S} = \frac{1}{n - 1}\mathbf{X}^{\mathsf{T}}\mathbf{X}$；
4. 求第一、第二主成分方向；
5. 计算解释方差比；
6. 将数据降至一维；
7. 用第一主成分重建原数据；
8. 求重建误差；
9. 使用 SVD 重新完成 PCA 并证明两种方法等价。
:::

::: solution {fold="closed"}
样本均值为 $\mathbf{0}$，无需额外中心化；样本协方差矩阵 $\mathbf{S} = \frac{1}{3}\left[\begin{smallmatrix} 10 & 8 \\ 8 & 10 \end{smallmatrix}\right]$，特征值 $\lambda_1 = 6,\; \lambda_2 = \frac{2}{3}$；主成分方向为 $\mathbf{v}_1 = \frac{1}{\sqrt{2}}\left(1, 1\right)^{\mathsf{T}}$ 与 $\mathbf{v}_2 = \frac{1}{\sqrt{2}}\left(1, -1\right)^{\mathsf{T}}$；第一主成分解释方差比为 $6 / \left(6 + \frac{2}{3}\right) = 90\%$；一维投影得分 $\left(\frac{3}{\sqrt{2}}, \frac{3}{\sqrt{2}}, -\frac{3}{\sqrt{2}}, -\frac{3}{\sqrt{2}}\right)^{\mathsf{T}}$；秩 $1$ 重建 Frobenius 误差为 $\sqrt{3\lambda_2} = \sqrt{2}$。对 $\mathbf{X} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$ 有 $\mathbf{S} = \frac{1}{n - 1}\mathbf{V}\boldsymbol{\Sigma}^2\mathbf{V}^{\mathsf{T}}$，与 SVD 等价。
:::

::: exercise {#ex-ma-154 title="金融数学与投资组合矩阵分析"}
设三种资产的年化期望收益向量与协方差矩阵分别为

$$
\boldsymbol{\mu} = \begin{bmatrix} 0.08 \\ 0.12 \\ 0.15 \end{bmatrix}, \qquad
    \boldsymbol{\Sigma} = \begin{bmatrix}
      0.04 & 0.006 & 0.008 \\
      0.006 & 0.09 & 0.01 \\
      0.008 & 0.01 & 0.16
    \end{bmatrix}.
$$ {numbered=false}

1. 判断 $\boldsymbol{\Sigma}$ 是否正定；
2. 求其特征值与条件数；
3. 求相关系数矩阵；
4. 计算等权重组合的期望收益与方差；
5. 在允许负权重条件下求全局最小方差组合（$\min_{\mathbf{w}} \mathbf{w}^{\mathsf{T}}\boldsymbol{\Sigma}\mathbf{w}$，$\mathbf{1}^{\mathsf{T}}\mathbf{w} = 1$）；
6. 加入目标收益约束 $\mathbf{w}^{\mathsf{T}}\boldsymbol{\mu} = 0.11$，推导并求解 KKT 方程；
7. 对多组目标收益率求解并绘制有效前沿；
8. 加入非卖空约束 $w_i \geq 0$ 并比较结果；
9. 对协方差矩阵施以小扰动并分析权重敏感性；
10. 使用协方差收缩或岭正则化改善稳定性。
:::

::: solution {fold="closed"}
协方差矩阵对称，严格对角占优且对角元为正，故正定。其特征值约为 $0.038904,0.089065,0.162030$，谱条件数约为 $4.1648$。将各协方差除以对应的标准差之积，即 $R_{ij}=\Sigma_{ij}/\sqrt{\Sigma_{ii}\Sigma_{jj}}$，得

$$
R=\begin{bmatrix}1&0.1&0.1\\0.1&1&1/12\\0.1&1/12&1\end{bmatrix}.
$$ {numbered=false}

等权组合的期望为 $0.35/3$，方差为 $0.338/9$。仅有预算约束时，驻点方程为 $2\Sigma w=\gamma\mathbf1$，故

$$
w_*=\frac{\Sigma^{-1}\mathbf1}{\mathbf1^{\mathsf T}\Sigma^{-1}\mathbf1}
=\left(0.625,0.25,0.125\right)^{\mathsf T}.
$$ {numbered=false}

固定目标收益 $r$，令 $C=\begin{bmatrix}\mathbf1&\mu\end{bmatrix}$、$b=\left(1,r\right)^{\mathsf T}$。由拉格朗日函数 $w^{\mathsf T}\Sigma w-\lambda^{\mathsf T}\left(C^{\mathsf T}w-b\right)$ 得

$$
2\Sigma w=C\lambda,\qquad C^{\mathsf T}w=b.
$$ {numbered=false}

消去乘子，记 $D=\left(C^{\mathsf T}\Sigma^{-1}C\right)^{-1}$，则 $w=\Sigma^{-1}CDb$。取 $r=0.11$ 时，权重约为 $\left(0.429508,0.331148,0.239344\right)^{\mathsf T}$，已满足非负约束。目标收益变化时，以 $\left(\sqrt{b^{\mathsf T}Db},r\right)$ 作图，取 $r\ge\mu^{\mathsf T}w_*=0.09875$ 的分支为有效前沿。禁止卖空时可行收益限于 $[0.08,0.15]$。若无约束权重含负值，依次令一个权重为零，在剩下两项上解预算与收益方程，在可行解中取方差最小者。

将 $\Sigma_{11}$ 增加 $0.001$，仅有预算约束的最优权重变为约 $\left(0.61804,0.25448,0.12748\right)^{\mathsf T}$。对原矩阵加 $0.01I$ 后，条件数降至约 $3.518$，同时改变了优化目标，不能据此断言样本外风险必然降低。
:::

::: exercise {#ex-ma-155 title="多元高斯分布与协方差估计"}
设随机向量 $\mathbf{X} \sim \mathcal{N}\left(\boldsymbol{\mu}, \boldsymbol{\Sigma}\right)$，其中

$$
\boldsymbol{\mu} = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}, \qquad
    \boldsymbol{\Sigma} = \begin{bmatrix}
      4 & 2 & 1 \\
      2 & 3 & 1 \\
      1 & 1 & 2
    \end{bmatrix}.
$$ {numbered=false}

1. 判断 $\boldsymbol{\Sigma}$ 的正定性；
2. 求其 Cholesky 分解；
3. 求密度函数的归一化常数；
4. 求 $\mathbf{x} = \left(2, 3, 1\right)^{\mathsf{T}}$ 到均值的马氏距离；
5. 计算给定 $X_1 = 2,\; X_2 = 3$ 时 $X_3$ 的条件分布；
6. 证明条件协方差可表示为 Schur 补；
7. 构造白化变换；
8. 利用 Cholesky 分解生成 $10000$ 个随机样本；
9. 推导高斯协方差矩阵的最大似然估计；
10. 比较真实协方差与样本估计矩阵的谱结构。
:::

::: solution {fold="closed"}
$\det\left(\boldsymbol{\Sigma}\right) = 13 > 0$，顺序主子式为 $4, 8, 13$，故正定；Cholesky 因子为 $\mathbf{L} = \left[\begin{smallmatrix} 2 & 0 & 0 \\ 1 & \sqrt{2} & 0 \\ \frac{1}{2} & \frac{1}{2\sqrt{2}} & \frac{\sqrt{13}}{2\sqrt{2}} \end{smallmatrix}\right]$；归一化常数为 $\left(2\pi\right)^{-3/2} 13^{-1/2}$；给定 $X_1 = 2,\; X_2 = 3$ 时 $X_3$ 的条件分布为 $\mathcal{N}\left(\frac{27}{8}, \frac{13}{8}\right)$，其中条件方差 $\frac{13}{8}$ 恰为 $\boldsymbol{\Sigma}$ 关于左上 $2 \times 2$ 块的 Schur 补；白化变换可取 $\mathbf{L}^{-1}\left(\mathbf{X} - \boldsymbol{\mu}\right)$；高斯极大似然估计为 $\displaystyle \hat{\boldsymbol{\Sigma}}_{\mathrm{MLE}} = \frac{1}{n}\sum_{i=1}^{n} \left(\mathbf{x}_i - \bar{\mathbf{x}}\right)\left(\mathbf{x}_i - \bar{\mathbf{x}}\right)^{\mathsf{T}}$。

令 $d=x-\mu$，解 $\Sigma z=d$ 得 $z=\left(4,8,-19\right)^{\mathsf T}/13$。故马氏距离为 $\sqrt{d^{\mathsf T}z}=\sqrt{50/13}$。记前两维为 $Y$、其协方差为 $B$，令 $c=\operatorname{Cov}\left(Y,X_3\right)$。残差 $X_3-c^{\mathsf T}B^{-1}Y$ 与 $Y$ 不相关，由联合正态性得独立。残差方差为 $2-c^{\mathsf T}B^{-1}c=13/8$，即所求条件方差。

均值未知时，对均值求导得样本均值。记离差外积之和为 $S$，精度矩阵为 $K=\Sigma^{-1}$。对数似然中与 $K$ 有关的部分为 $\left(n\log\det K-\tr\left(KS\right)\right)/2$。当 $S$ 正定时，令导数为零得 $nK^{-1}=S$，由严格凹性得唯一极大值。模拟时令 $Z$ 的每行独立服从标准三维正态分布，取 $X=\mathbf1\mu^{\mathsf T}+ZL^{\mathsf T}$。比较总体与估计矩阵的有序特征值，特征向量应允许整体变号。
:::

::: exercise {#ex-ma-156 title="耦合振动系统与广义特征值"}
考察三自由度机械振动系统 $\mathbf{M}\ddot{\mathbf{x}} + \mathbf{K}\mathbf{x} = \mathbf{0}$，其中

$$
\mathbf{M} = \begin{bmatrix}
      2 & 0 & 0 \\
      0 & 1 & 0 \\
      0 & 0 & 3
    \end{bmatrix}, \qquad
    \mathbf{K} = \begin{bmatrix}
      4 & -1 & 0 \\
      -1 & 3 & -1 \\
      0 & -1 & 2
    \end{bmatrix}.
$$ {numbered=false}

1. 证明质量矩阵与刚度矩阵均正定；
2. 建立广义特征值问题 $\mathbf{K}\mathbf{v} = \omega^2\mathbf{M}\mathbf{v}$；
3. 求系统全部固有频率；
4. 求质量归一化振型；
5. 构造模态变换矩阵 $\boldsymbol{\Phi}$ 使 $\boldsymbol{\Phi}^{\mathsf{T}}\mathbf{M}\boldsymbol{\Phi} = \mathbf{I}$ 且 $\boldsymbol{\Phi}^{\mathsf{T}}\mathbf{K}\boldsymbol{\Phi} = \boldsymbol{\Lambda}$；
6. 利用模态分解解耦微分方程；
7. 对初值 $\mathbf{x}\left(0\right) = \left(1, 0, 0\right)^{\mathsf{T}},\; \dot{\mathbf{x}}\left(0\right) = \mathbf{0}$ 求时间响应；
8. 加入比例阻尼矩阵 $\mathbf{C} = 0.1\mathbf{M} + 0.05\mathbf{K}$，分析模态阻尼与稳定性。
:::

::: solution {fold="closed"}
$M$ 为正对角矩阵，$K$ 是对角元为正的严格对角占优实对称矩阵，故均正定。代入 $x\left(t\right)=v\cos\left(\omega t\right)$ 并令 $\lambda=\omega^2$，得 $Kv=\lambda Mv$。按第一行展开，

$$
\begin{aligned}
\det\left(\lambda M-K\right)
&=\left(2\lambda-4\right)\left[\left(\lambda-3\right)\left(3\lambda-2\right)-1\right]-\left(3\lambda-2\right)\\
&=6\lambda^3-34\lambda^2+51\lambda-18.
\end{aligned}
$$ {numbered=false}

三个根约为 $0.511789,1.693470,3.461408$，故固有角频率约为 $0.715394,1.301334,1.860486$。取 $M^{-1/2}KM^{-1/2}$ 的标准正交特征向量组成矩阵 $U$，令

$$
\Phi=M^{-1/2}U\approx
\begin{bmatrix}
0.086397&-0.633131&-0.302788\\
0.257154&-0.388147&0.884993\\
0.553457&0.126005&-0.105555
\end{bmatrix}.
$$ {numbered=false}

由 $U^{\mathsf T}U=I$ 得 $\Phi^{\mathsf T}M\Phi=I$，由特征方程得 $\Phi^{\mathsf T}K\Phi=\diag\left(\lambda_1,\lambda_2,\lambda_3\right)$。令 $x=\Phi q$，左乘 $\Phi^{\mathsf T}$ 得 $\ddot q_i+\lambda_i q_i=0$。因 $q_i\left(0\right)=2\Phi_{1i}$ 且初速度为零，记第 $i$ 列为 $\phi_i$，则

$$
x\left(t\right)=\sum_{i=1}^{3}2\Phi_{1i}\phi_i\cos\left(\sqrt{\lambda_i}\,t\right).
$$ {numbered=false}

加阻尼后，第 $i$ 个模态方程多出 $\left(0.1+0.05\lambda_i\right)\dot q_i$。阻尼系数与刚度均为正，故各模态的特征根实部均为负，系统渐近稳定。
:::

::: exercise {#ex-ma-157 title="Kalman 滤波与矩阵递推"}
考察二维线性高斯状态空间模型 $\mathbf{x}_{k+1} = \mathbf{A}\mathbf{x}_k + \mathbf{w}_k$，$y_k = \mathbf{H}\mathbf{x}_k + v_k$，其中过程噪声与观测噪声独立零均值高斯分布，且

$$
\mathbf{A} = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}, \quad
    \mathbf{H} = \begin{bmatrix} 1 & 0 \end{bmatrix}, \quad
    \mathbf{Q} = \begin{bmatrix} 0.1 & 0 \\ 0 & 0.1 \end{bmatrix}, \quad
    R = 0.5.
$$ {numbered=false}

  初始估计 $\hat{\mathbf{x}}_0 = \left(0, 1\right)^{\mathsf{T}}$，$\mathbf{P}_0 = \mathbf{I}_2$，连续观测值为 $y_1 = 1.2,\; y_2 = 2.1,\; y_3 = 2.9$。

1. 完成第一次状态预测；
2. 计算预测协方差；
3. 计算 Kalman 增益；
4. 完成状态更新；
5. 用 Joseph 形式更新协方差；
6. 完成其余两次滤波；
7. 验证协方差矩阵始终半正定；
8. 模拟 $100$ 步状态估计；
9. 调整 $\mathbf{Q}, R$ 研究滤波器对过程与观测噪声的敏感性。
:::

::: solution {fold="closed"}
首次预测 $\hat{\mathbf{x}}_{1 \mid 0} = \left(1, 1\right)^{\mathsf{T}}$，$\mathbf{P}_{1 \mid 0} = \left[\begin{smallmatrix} 2.1 & 1 \\ 1 & 1.1 \end{smallmatrix}\right]$；新息方差 $S_1 = 2.6$，Kalman 增益 $\mathbf{K}_1 = \left(\frac{21}{26}, \frac{10}{26}\right)^{\mathsf{T}}$；状态更新 $\hat{\mathbf{x}}_{1 \mid 1} \approx \left(1.1615, 1.0769\right)^{\mathsf{T}}$；Joseph 形式 $\mathbf{P}_{k \mid k} = \left(\mathbf{I} - \mathbf{K}_k\mathbf{H}\right)\mathbf{P}_{k \mid k-1}\left(\mathbf{I} - \mathbf{K}_k\mathbf{H}\right)^{\mathsf{T}} + \mathbf{K}_k R \mathbf{K}_k^{\mathsf{T}}$  是两个半正定矩阵之和。浮点计算仍有舍入误差，宜对称化后检查最小特征值。

每步先取 $P^-=AP A^{\mathsf T}+Q$，再取 $K=P^-H^{\mathsf T}/\left(HP^-H^{\mathsf T}+R\right)$，以 $Ax+K\left(y-HAx\right)$ 更新状态。用未舍入的中间值递推得到

| 步数 | 增益的两个分量 | 后验状态的两个分量 | 后验协方差的上三角元（按行） |
| --- | --- | --- | --- |
| 1 | $0.80769,0.38462$ | $1.16154,1.07692$ | $0.40385,0.19231,0.71538$ |
| 2 | $0.76234,0.43144$ | $2.13291,1.01718$ | $0.38117,0.21572,0.42377$ |
| 3 | $0.72773,0.34823$ | $2.96809,0.93009$ | $0.36386,0.17412,0.30108$ |

三步的第一顺序主子式与行列式均为正。模拟时固定同一条 100 步状态与观测序列，分别改变滤波器使用的 $Q,R$ 并比较均方误差。固定先验时，增大 $R$ 会减小增益的模，增大位置预测方差会提高位置更新对观测的权重。
:::

::: exercise {#ex-ma-158 title="半正定规划与最近相关矩阵"}
给定对称矩阵

$$
\mathbf{A} = \begin{bmatrix}
      1 & 0.9 & 0.9 \\
      0.9 & 1 & -0.9 \\
      0.9 & -0.9 & 1
    \end{bmatrix}.
$$ {numbered=false}

1. 判断 $\mathbf{A}$ 是否为合法相关系数矩阵；
2. 求全部特征值；
3. 用特征值截断构造最近半正定矩阵；
4. 检查截断后矩阵的对角元素是否仍为 $1$；
5. 建立最近相关矩阵优化问题 $\min_{\mathbf{X}} \left\lVert \mathbf{X} - \mathbf{A} \right\rVert_{\mathrm{F}}^2$（约束 $\mathbf{X} \succeq \mathbf{0},\; X_{ii} = 1$）；
6. 使用 CVXPY 求解；
7. 使用带 Dykstra 修正的交替投影法（在半正定锥与单位对角线集合间交替投影）求解；
8. 比较两种方法的目标值、运行时间与收敛误差；
9. 将问题推广到 $100$ 阶矩阵。
:::

::: solution {fold="closed"}
取 $D=\diag\left(1,-1,-1\right)$。矩阵 $DAD$ 对角元为 $1$，其余元均为 $-0.9$，故在全一向量方向的特征值为 $-0.8$，在正交补上为 $1.9$。原矩阵不半正定。将负特征值截为零所得投影为 $A+\frac{0.8}{3}D\mathbf1\mathbf1^{\mathsf T}D$，对角元均为 $19/15$，不满足单位对角约束。

正交共轭保持 Frobenius 距离与半正定性，符号矩阵 $D$ 还保持对角元。变换后的问题在坐标置换下不变，严格凸性保证最优解唯一，所以最优矩阵的非对角元必须为同一数 $r$。由 $1-r\ge0$ 与 $1+2r\ge0$ 得 $-1/2\le r\le1$。极小化 $6\left(r+0.9\right)^2$ 得 $r=-1/2$。变换回原坐标，

$$
X_*=\begin{bmatrix}1&0.5&0.5\\0.5&1&-0.5\\0.5&-0.5&1\end{bmatrix},
\qquad \left\lVert X_*-A\right\rVert_F^2=0.96.
$$ {numbered=false}

数值对照时，半正定规划以对称矩阵 $X$ 为变量，约束 $X\succeq0$、$\diag\left(X\right)=\mathbf1$。Dykstra 法从 $Y=A$、$\Delta=0$ 开始，依次令 $R=Y-\Delta$、$Z$ 为 $R$ 的半正定投影、$\Delta=Z-R$，再将 $Z$ 的对角元置为 $1$ 得新 $Y$。同时检查相对迭代差、单位对角残差与最小特征值。推广到 $100$ 阶时可先用非对角元均为 $-0.9$ 的矩阵验证代码，此时最优非对角元为 $-1/99$。运行时间须在相同容差和硬件下实测。
:::

::: exercise {#ex-ma-159 title="深度学习中的矩阵谱分析"}
考察深度线性神经网络 $\mathbf{y} = \mathbf{W}_L\mathbf{W}_{L-1}\cdots\mathbf{W}_1\mathbf{x}$。

1. 推导输出关于输入的雅可比矩阵；
2. 证明 $\displaystyle \left\lVert \frac{\partial \mathbf{y}}{\partial \mathbf{x}} \right\rVert_2 \leq \prod_{i=1}^{L} \left\lVert \mathbf{W}_i \right\rVert_2$；
3. 当各 $\mathbf{W}_i$ 为方阵时，推导最小奇异值的乘积下界；
4. 分别采用高斯初始化、正交初始化与谱归一化，对深度 $L = 5, 10, 20, 50$、宽度 $100$ 的网络计算总雅可比矩阵的奇异值分布并分析梯度消失与爆炸现象；
5. 对某权重矩阵作截断 SVD，并构造低秩更新 $\mathbf{W}' = \mathbf{W} + \mathbf{B}\mathbf{A}$ 研究秩与表达能力的关系；
6. 将实验推广到带 ReLU 激活函数的网络。
:::

::: solution {fold="closed"}
雅可比矩阵为 $\frac{\partial \mathbf{y}}{\partial \mathbf{x}} = \mathbf{W}_L\cdots\mathbf{W}_1$，由谱范数次乘性立得上界，由 $\sigma_{\min}\left(\mathbf{A}\mathbf{B}\right) \geq \sigma_{\min}\left(\mathbf{A}\right)\sigma_{\min}\left(\mathbf{B}\right)$ 得方阵情形下界 $\displaystyle \prod_{i=1}^{L} \sigma_{\min}\left(\mathbf{W}_i\right)$。普通高斯初始化易导致奇异值随深度 $L$ 指数级坍塌或爆炸；正交初始化保持全部奇异值为 $1$，谱归一化控制最大奇异值不超过 $1$；低秩更新 $\mathbf{W}' = \mathbf{W} + \mathbf{B}\mathbf{A}$ 将增量限制在至多 $r$ 维子空间内。
:::

::: exercise {#ex-ma-160 title="矩阵分析综合计算研究项目"}
生成 $n = 200$ 阶对称正定病态矩阵 $\mathbf{A} = \mathbf{Q}\boldsymbol{\Lambda}\mathbf{Q}^{\mathsf{T}}$，其中 $\mathbf{Q}$ 为随机正交矩阵，$\boldsymbol{\Lambda} = \diag\left(10^{-8i / 199}\right)_{i=0}^{199}$；令 $\mathbf{x}_{\mathrm{true}} = \mathbf{1}$，构造带噪右端项 $\mathbf{b} = \mathbf{A}\mathbf{x}_{\mathrm{true}} + \boldsymbol{\varepsilon}$（$\boldsymbol{\varepsilon}$ 为小幅高斯噪声）。依次完成以下六部分综合数值研究：

1. 谱与结构分析：计算特征值、奇异值、各类矩阵范数、条件数、数值秩与基于奇异值归一化熵的有效秩，绘制特征值衰减曲线；
2. 矩阵分解：分别计算 LU、QR、Cholesky、SVD 与极分解，比较重建误差与运行时间；
3. 线性系统求解：分别用显式求逆、LU、Cholesky、CG 与 PCG 求解，比较前向与后向误差并分析病态性影响；
4. 正则化：使用截断 SVD 与 Tikhonov 正则化求解，分析误差随截断秩与正则化参数的变化；
5. 扰动理论：构造谱范数为 $10^{-10}, 10^{-8}, 10^{-6}, 10^{-4}$ 的对称扰动 $\mathbf{E}$，对比实际特征值变化与 Weyl 上界、考察正定性保持条件并用 Davis–Kahan 定理分析主特征子空间扰动；
6. 综合总结：归纳各方法的适用条件，分析数值误差、观测噪声与计算成本的权衡规律。
:::

::: solution {fold="closed"}
综合研究要点：$\kappa_2\left(\mathbf{A}\right) = 10^8$，基于奇异值归一化分布 $\displaystyle p_i = \sigma_i / \sum_j \sigma_j$ 的熵有效秩为 $\displaystyle \exp\left(-\sum_i p_i \ln p_i\right)$；双精度下直接求逆受病态与观测噪声双重放大，截断 SVD 与 Tikhonov 正则化通过抑制小奇异值方向的噪声放大可显著改善前向误差；对称扰动 $\left\lVert \mathbf{E} \right\rVert_2 \geq \lambda_{\min}\left(\mathbf{A}\right) = 10^{-8}$ 时即可能破坏正定性，且主子空间稳定性由 Davis–Kahan 谱间隔控制。
:::

### 条件数与矩阵指数

::: exercise {#ex-la-89 title="矩阵范数计算"}
给定矩阵

$$
 A = \begin{bmatrix} 1 & -2 \\ 3 & 0 \end{bmatrix},
$$ {numbered=false}

计算 $\left\lVert A \right\rVert_1$、$\left\lVert A \right\rVert_\infty$、$\left\lVert A \right\rVert_{\mathrm{F}}$、$\left\lVert A \right\rVert_2$，并给出使一范数和无穷范数达到上界的单位输入。注意区分矩阵元素的最大绝对值与诱导矩阵范数。
:::

::: solution {fold="closed"}
绝对列和为 $4,2$，绝对行和均为 $3$，故 $\left\lVert A\right\rVert_1=4$，$\left\lVert A\right\rVert_\infty=3$。最大元素模也是 $3$，这里只是巧合。一范数可取 $x=e_1$，输出为 $\begin{bmatrix}1\\3\end{bmatrix}$。无穷范数可取 $x=\begin{bmatrix}1\\-1\end{bmatrix}$，输出的两个分量均为 $3$。平方和为 $14$，故 $\left\lVert A\right\rVert_{\mathrm F}=\sqrt{14}$。由 $A^{\mathsf T}A=\begin{bmatrix}10&-2\\-2&4\end{bmatrix}$ 得特征方程 $\lambda^2-14\lambda+36=0$，所以 $\left\lVert A\right\rVert_2=\sqrt{7+\sqrt{13}}$。
:::

::: exercise {#ex-la-90 title="条件数与扰动放大"}
给定 $A = \diag\left(1, 0.001\right)$，$b = \left(1, 0.001\right)^{\mathsf{T}}$，求 $\kappa_2\left( A\right)$ 与 $A x = b$ 的解。将右端项扰动为 $b' = b + \left(0, 0.001\right)^{\mathsf{T}}$，求新解并比较输入与输出的相对误差。保持原右端 $b$ 不变，仅改变扰动方向，能否使相对误差放大 $1000$ 倍？
:::

::: solution {fold="closed"}
$A^{-1}=\diag\left(1,1000\right)$，故 $\kappa_2\left(A\right)=1000$。两次求解分别得 $x=\left(1,1\right)^{\mathsf T}$ 和 $x'=\left(1,2\right)^{\mathsf T}$。在二范数下，右端相对误差为 $0.001/\sqrt{1+10^{-6}}\approx0.1\%$，解的相对误差为 $1/\sqrt2\approx70.71\%$。实际放大约 $707$ 倍。由 @ref(eq-la-pert-bound)，这个右端的相对条件数是

$$
\begin{aligned}
\kappa_b\left(A,b\right)
&=1000\frac{\sqrt{1+10^{-6}}}{\sqrt2}\\
&=\sqrt{\frac{1000001}{2}}.
\end{aligned}
$$ {numbered=false}

给定扰动沿最小奇异值对应的左奇异向量，已经达到此上界。要放大 $1000$ 倍，还须改变原右端，例如取 @ref(ex-la-cond-diagonal) 中的 $e_1$。
:::

::: exercise {#ex-la-95 title="由两条运动轨迹恢复矩阵指数"}
设 $A=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$。求矩阵指数 $\mathrm e^{tA}$，并求解初值问题 $\dot x=Ax$、$x\left(0\right)=e_1$，解释轨迹、运动方向和速率。试从微分方程出发，与 @ref(ex-ma-76) 的级数解法互相验证。

**提示**　由 $\dot x_1=-x_2$ 消去第二个分量。矩阵指数的两列各自对应哪个初值？
:::

::: solution {fold="closed"}
因为 $\dot x_2=x_1$，所以 $\ddot x_1=-x_1$。取初值 $e_1$ 时，$x_1\left(0\right)=1$，$\dot x_1\left(0\right)=0$。因此 $x_1=\cos t$，$x_2=-\dot x_1=\sin t$。取初值 $e_2$ 时，对应的初始位置和初始导数为 $0,-1$，故 $x_1=-\sin t$，$x_2=\cos t$。

由 @ref(prop-ma-expm)，这两条解依次为矩阵指数的第一、第二列。于是

$$
\mathrm e^{tA}=\begin{bmatrix}
\cos t&-\sin t\\
\sin t&\cos t
\end{bmatrix}.
$$ {numbered=false}

在 $t=0$ 时得到单位阵，对各列求导等于左乘 $A$。又因 $A^2=-I$，上式也等于级数按奇偶次幂分组得到的 $I\cos t+A\sin t$。第一列给出所求解，位置与速度的长度均为 $1$，初速度为 $e_2$，故质点从 $e_1$ 出发沿单位圆逆时针匀速运动。
:::

::: exercise {#ex-la-96 title="正规方程的条件数平方与数值稳定性"}
证明对实满列秩矩阵 $A$ 有 $\kappa_2\left(A^{\mathsf T}A\right)=\kappa_2\left(A\right)^2$。若 $\kappa_2\left(A\right)=10^8$，求正规方程系数矩阵的谱条件数，并比较二进制双精度下用正规方程、QR 分解和 SVD 求解最小二乘问题的风险。
:::

::: solution {fold="closed"}
若 $A$ 的奇异值为 $\sigma_1\ge\cdots\ge\sigma_n>0$，则 $A^{\mathsf T}A$ 正定，最大和最小特征值分别为 $\sigma_1^2,\sigma_n^2$。二者之比为 $\kappa_2\left(A\right)^2=10^{16}$。

取单位舍入误差 $u=2^{-53}$，则 $u\kappa_2\left(A^{\mathsf T}A\right)\approx1.11$。最坏情况下，形成正规方程就可能淹没最小特征值。例如取 $\delta=2\times10^{-8}$，

$$
\begin{aligned}
A&=\begin{bmatrix}1&1\\0&\delta\end{bmatrix},\\
A^{\mathsf T}A&=
\begin{bmatrix}1&1\\1&1+\delta^2\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

由 @ref(exa-ma-close-condition)，$\kappa_2\left(A\right)$ 约为 $10^8$。在 $1$ 附近，$\delta^2=4\times10^{-16}$ 只相当于约两个双精度浮点间距。若再把 $\delta$ 减半，则 $\delta^2=10^{-16}<2^{-53}$，按最近舍入得到的右下元会变成 $1$，存下的 Gram 矩阵就奇异了。

以 $A=\diag\left(1,10^{-8}\right)$ 为例，形成对角阵的平方并不发生大数相消，不能据此断言解必然失去全部有效数字。QR 和 SVD 避免了构造 Gram 矩阵，仍需考虑小奇异值和残差对解的影响。
:::

### 结构与应用（选读）

::: exercise {#ex-la-126 title="外代数楔积与霍奇对偶"}
给定 $\mathbf{a} = \left(1, 2, 0\right)^{\mathsf{T}}$，$\mathbf{b} = \left(2, 1, 3\right)^{\mathsf{T}}$，求 $\mathbf{a} \wedge \mathbf{b}$ 在基 $\mathbf{e}_1 \wedge \mathbf{e}_2,\; \mathbf{e}_1 \wedge \mathbf{e}_3,\; \mathbf{e}_2 \wedge \mathbf{e}_3$ 下的分量；再计算 $\mathbf{a} \times \mathbf{b}$，解释它与楔积霍奇对偶的关系。
:::

::: solution {fold="closed"}
$\mathbf{a} \wedge \mathbf{b} = -3\,\mathbf{e}_1 \wedge \mathbf{e}_2 + 3\,\mathbf{e}_1 \wedge \mathbf{e}_3 + 6\,\mathbf{e}_2 \wedge \mathbf{e}_3$，$\mathbf{a} \times \mathbf{b} = \left(6, -3, -3\right)^{\mathsf{T}}$；在三维标准欧氏度量与右手定向下，叉积恰为该双向量的霍奇对偶（满足 $\star\left(\mathbf{e}_2 \wedge \mathbf{e}_3\right) = \mathbf{e}_1$、$\star\left(\mathbf{e}_3 \wedge \mathbf{e}_1\right) = \mathbf{e}_2$、$\star\left(\mathbf{e}_1 \wedge \mathbf{e}_2\right) = \mathbf{e}_3$）。
:::

::: exercise {#ex-la-127 title="广义特征值问题"}
给定 $\mathbf{A} = \diag\left(6, 2\right)$，$\mathbf{B} = \diag\left(2, 1\right)$，求广义特征值问题 $\mathbf{A}\mathbf{v} = \lambda \mathbf{B}\mathbf{v}$ 的全部特征值与特征向量，并将特征向量按 $\mathbf{v}_i^{\mathsf{T}} \mathbf{B} \mathbf{v}_j = \delta_{ij}$ 归一化。
:::

::: solution {fold="closed"}
广义特征值 $\lambda_1 = 3,\; \lambda_2 = 2$；$\mathbf{B}$-标准正交特征向量为 $\mathbf{v}_1 = \left(\frac{1}{\sqrt{2}}, 0\right)^{\mathsf{T}}$，$\mathbf{v}_2 = \left(0, 1\right)^{\mathsf{T}}$。
:::

::: exercise {#ex-la-128 title="李群、四元数与函数空间正交基"}
完成以下三个独立小题：

1. 给定反对称李代数元素 $\mathbf{J} = \left[\begin{smallmatrix} 0 & -1 \\ 1 & 0 \end{smallmatrix}\right]$，证明 $\mathrm{e}^{\theta \mathbf{J}} \in \mathrm{SO}\left(2\right)$ 并求其具体表达式；
2. 用单位四元数表示绕 $Z$ 轴逆时针旋转 $90^\circ$ 的变换，计算旋转后的向量 $\left(1, 0, 0\right)^{\mathsf{T}}$；
3. 在函数空间 $L^2\left(\left[-1, 1\right]\right)$ 中定义实内积 $\displaystyle \left\langle f, g \right\rangle = \int_{-1}^1 f\left(x\right)g\left(x\right)\dif x$，判断函数 $1, x$ 是否正交并单位化构造二维标准正交函数基。
:::

::: solution {fold="closed"}
1. 幂级数展开得 $\mathrm{e}^{\theta \mathbf{J}} = \left[\begin{smallmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{smallmatrix}\right]$，正交且行列式为 $1$，故属于 $\mathrm{SO}\left(2\right)$；
2. 单位四元数 $q = \frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2}k$，共轭作用得 $\left(0, 1, 0\right)^{\mathsf{T}}$；
3. $\displaystyle \left\langle 1, x \right\rangle = \int_{-1}^1 x\dif x = 0$，两函数正交；标准正交基为 $\left\{\frac{1}{\sqrt{2}},\; \sqrt{\frac{3}{2}}\,x\right\}$。
:::

::: exercise {#ex-la-130 title="计算机视觉：透视投影与协方差传播"}
设相机投影函数 $\boldsymbol{\pi}\left(X, Y, Z\right) = \left(fX / Z,\; fY / Z\right)^{\mathsf{T}}$，焦距 $f = 2$，三维点 $\mathbf{p} = \left(2, 1, 4\right)^{\mathsf{T}}$，三维协方差矩阵 $\boldsymbol{\Sigma}_{\mathrm{3D}} = \diag\left(4, 1, 1\right)$。求二维投影位置、投影函数雅可比矩阵及局部线性化后的二维协方差矩阵 $\boldsymbol{\Sigma}_{\mathrm{2D}} \approx \mathbf{J} \boldsymbol{\Sigma}_{\mathrm{3D}} \mathbf{J}^{\mathsf{T}}$，判断其是否正定。
:::

::: solution {fold="closed"}
二维投影点 $\boldsymbol{\pi}\left(\mathbf{p}\right) = \left(1, \frac{1}{2}\right)^{\mathsf{T}}$，雅可比矩阵与二维近似协方差矩阵为

$$
\mathbf{J} = \begin{bmatrix} \frac{1}{2} & 0 & -\frac{1}{4} \\ 0 & \frac{1}{2} & -\frac{1}{8} \end{bmatrix}, \qquad
  \boldsymbol{\Sigma}_{\mathrm{2D}} \approx \mathbf{J} \boldsymbol{\Sigma}_{\mathrm{3D}} \mathbf{J}^{\mathsf{T}} = \begin{bmatrix} \frac{17}{16} & \frac{1}{32} \\ \frac{1}{32} & \frac{17}{64} \end{bmatrix},
$$ {numbered=false}

两顺序主子式均严格为正，故正定。
:::

::: exercise {#ex-la-131 title="机器学习：Attention 与 LoRA"}
1. 给定 $\mathbf{Q} = \mathbf{K} = \mathbf{I}_2$ 及

$$
\mathbf{V} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix},
$$ {numbered=false}

计算 $\operatorname{Softmax}\!\left(\left(\mathbf{Q} \mathbf{K}^{\mathsf{T}}\right) / \sqrt{2}\right)\,\mathbf{V}$（$\operatorname{Softmax}$ 按行执行）。

2. 设权重矩阵 $\mathbf{W} \in \RR^{1024 \times 1024}$ 采用秩 $r = 8$ 的 LoRA 更新 $\Delta \mathbf{W} = \mathbf{B}\mathbf{A}$。求两因子矩阵形状、可训练参数量、相对全量训练的参数减少比例，并证明 $\rank\left(\Delta \mathbf{W}\right) \leq 8$。
:::

::: solution {fold="closed"}
（1）令 $p = \mathrm{e}^{1/\sqrt{2}} / \left(1 + \mathrm{e}^{1/\sqrt{2}}\right)$，注意力输出为

$$
\operatorname{Softmax}\!\left(\frac{\mathbf{I}_2}{\sqrt{2}}\right) \mathbf{V} = \begin{bmatrix} 3 - 2p & 4 - 2p \\ 1 + 2p & 2 + 2p \end{bmatrix}.
$$ {numbered=false}

（2）LoRA 因子形状 $\mathbf{B} : 1024 \times 8,\; \mathbf{A} : 8 \times 1024$，可训练参数 $16{,}384$，相比全量 $1{,}048{,}576$ 减少约 $98.44\%$；由秩不等式 $\rank\left(\mathbf{B}\mathbf{A}\right) \leq \min\left\{\rank\left(\mathbf{B}\right), \rank\left(\mathbf{A}\right)\right\} \leq 8$。
:::

::: exercise {#ex-la-132 title="物理学：无阻尼简谐振动"}
考察简谐振子 $\ddot{x} + 4x = 0$，令 $\mathbf{y} = \left(x, \dot{x}\right)^{\mathsf{T}}$ 将方程改写为 $\dot{\mathbf{y}} = \mathbf{A}\mathbf{y}$。求 $\mathbf{A}$ 的特征值、矩阵指数以及初值 $x\left(0\right) = 1,\; \dot{x}\left(0\right) = 0$ 对应的解，并讨论原点的稳定性与渐近稳定性。
:::

::: solution {fold="closed"}
系数矩阵与矩阵指数分别为

$$
\mathbf{A} = \begin{bmatrix} 0 & 1 \\ -4 & 0 \end{bmatrix}, \qquad
  \mathrm{e}^{t\mathbf{A}} = \begin{bmatrix} \cos 2t & \frac{1}{2}\sin 2t \\ -2\sin 2t & \cos 2t \end{bmatrix},
$$ {numbered=false}

特征值为 $\pm 2\mathrm{i}$，解为 $x\left(t\right) = \cos 2t,\; \dot{x}\left(t\right) = -2\sin 2t$。原点具有李雅普诺夫稳定性，但不具渐近稳定性（轨迹停留在封闭椭圆上永不衰减）。
:::

::: exercise {#ex-la-133 title="图论：图拉普拉斯矩阵"}
给定 3 个顶点的无向路径图 $G = \left(V, E\right)$，其中顶点集 $V = \left\{1, 2, 3\right\}$，边集 $E = \left\{\left\{1, 2\right\}, \left\{2, 3\right\}\right\}$（即链状图 $1 - 2 - 3$）。求邻接矩阵 $\mathbf{A}$、度矩阵 $\mathbf{D}$ 与图拉普拉斯矩阵 $\mathbf{L} = \mathbf{D} - \mathbf{A}$，计算其特征值，证明 $\mathbf{L} \succeq \mathbf{0}$，并解释零特征值重数与图连通性的关系。
:::

::: solution {fold="closed"}
邻接矩阵、度矩阵与拉普拉斯矩阵为

$$
\mathbf{A} = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}, \qquad
  \mathbf{D} = \diag\left(1, 2, 1\right), \qquad
  \mathbf{L} = \begin{bmatrix} 1 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 1 \end{bmatrix},
$$ {numbered=false}

特征值为 $0, 1, 3$；由 $\mathbf{x}^{\mathsf{T}} \mathbf{L} \mathbf{x} = \left(x_1 - x_2\right)^2 + \left(x_2 - x_3\right)^2 \geq 0$ 立证 $\mathbf{L} \succeq \mathbf{0}$；零特征值重数为 $1$，恰等于无向图的连通分量个数。
:::

::: exercise {#ex-la-134 title="金融数学：最小方差投资组合"}
设两种资产收益率的协方差矩阵为

$$
\boldsymbol{\Sigma} = \begin{bmatrix} 4 & 1 \\ 1 & 2 \end{bmatrix},
$$ {numbered=false}

  求解 $\min_{\mathbf{w}} \mathbf{w}^{\mathsf{T}} \boldsymbol{\Sigma} \mathbf{w}$（约束 $\mathbf{1}^{\mathsf{T}} \mathbf{w} = 1$），求最优权重与最小组合方差；进一步推导一般正定协方差矩阵下的闭式解：

$$
\mathbf{w}^* = \frac{\boldsymbol{\Sigma}^{-1}\mathbf{1}}{\mathbf{1}^{\mathsf{T}} \boldsymbol{\Sigma}^{-1}\mathbf{1}}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
最优权重 $\mathbf{w}^* = \left(\frac{1}{4}, \frac{3}{4}\right)^{\mathsf{T}}$，最小组合方差 $\frac{7}{4}$。一般推导：构造拉格朗日函数 $\mathbf{w}^{\mathsf{T}} \boldsymbol{\Sigma} \mathbf{w} + \lambda\left(\mathbf{1}^{\mathsf{T}} \mathbf{w} - 1\right)$，由驻点条件 $2\boldsymbol{\Sigma} \mathbf{w} + \lambda \mathbf{1} = \mathbf{0}$ 得 $\mathbf{w} = -\frac{\lambda}{2}\boldsymbol{\Sigma}^{-1}\mathbf{1}$，代入约束 $\mathbf{1}^{\mathsf{T}} \mathbf{w} = 1$ 消去 $\lambda$ 即得闭式解。
:::
