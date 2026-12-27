---
id: ch-la-elimination
title: 线性方程组与消元
---

# 线性方程组与消元

两台仪器测量同一对未知量 $x,y$。第一台测量 $x+2y$，读数为 $3$。第二台测量 $2x+3y$，读数为 $5$。若改用一台测量 $2x+4y$ 的仪器替换第二台，得到读数 $6$，还能唯一确定 $x,y$ 吗？

本章只用实数的四则运算。先假定读数精确，讨论怎样求出所有可能的输入。

## 消去一个未知量 {#sec-la-first-elimination}

::: definition {#def-la-system title="线性方程组与解"}
设 $m,n$ 为正整数，$a_{ij},b_i$ 为已知实数。关于未知量 $x_1,\ldots,x_n$ 的**线性方程组**（system of linear equations）写作

$$
\sum_{j=1}^n a_{ij}x_j=b_i,\qquad i=1,\ldots,m.
$$ {numbered=false}

同时满足全部方程的一组有序实数称为一个**解**（solution）。若所有 $b_i$ 均为零，称方程组为**齐次**（homogeneous）的，此时令所有未知量为零总能得到一个解。
:::

把每个方程写成一行，按相同的未知量顺序排列系数，缺项补零，就得到**系数矩阵**（coefficient matrix）。在右侧添一列对应的右端项，就得到**增广矩阵**（augmented matrix）。行变换必须连同最后一列一起做。

::: example {#ex-la-first-elimination title="第二个方程的独立性"}
用第二个方程减去第一个方程的两倍，$x$ 正好消掉。记第 $i$ 行为 $R_i$，这一步写成 $R_2\gets R_2-2R_1$。

$$
\begin{bmatrix}1&2&3\\2&3&5\end{bmatrix}
\longrightarrow
\begin{bmatrix}1&2&3\\0&-1&-1\end{bmatrix}.
$$ {numbered=false}

第二行是 $-y=-1$，所以 $y=1$。代回第一行得到 $x=1$。从最后一个非零方程往上逐个求解，叫作**回代**（back substitution）。代回两条原始读数，分别得到 $3$ 和 $5$。
:::

::: proposition {#prop-la-row-equivalence title="三种初等行变换保持解集"}
交换两行、把一行乘以非零常数、把另一行的倍数加到某一行，都不改变方程组的解集。
:::

::: proof
原方程组的每个解都满足换行、缩放或相加后的等式。反过来，交换两行可以再交换一次，乘以非零数可以再乘以其倒数，加上另一行的倍数可以再减去同一倍数。故新方程组的每个解也满足原方程组。
:::

::: example {#ex-la-zero-pivot title="行交换与非零主元"}
若第一行是 $2y=4$，第二行是 $x+y=3$，直接用第一行消去第二行的 $x$ 行不通。先交换两行，再把新的第二行除以 $2$。

$$
\begin{aligned}
&\begin{bmatrix}0&2&4\\1&1&3\end{bmatrix}
\xrightarrow{R_1\leftrightarrow R_2}
\begin{bmatrix}1&1&3\\0&2&4\end{bmatrix}\\
&\xrightarrow{R_2\gets R_2/2}
\begin{bmatrix}1&1&3\\0&1&2\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

于是 $y=2$，$x=1$。若一行乘以零，原来的约束可能丢失，所以缩放时必须排除零。
:::

## 阶梯形与解的个数 {#sec-la-pivots}

**高斯消元法**（Gaussian elimination）从左向右扫描增广矩阵。在当前列尚未处理的行中选一个非零元素，换到这些行的首行，称它为**主元**（pivot）。若整段为零，就跳过这一列。设主元为 $a\ne 0$，所在行为 $R_k$。要把下方第 $i$ 行同列的元素 $c$ 消成零，只需做

$$
R_i\gets R_i-\frac{c}{a} R_k.
$$ {numbered=false}

这两行在先前处理过的列上都是零，故消元不会破坏已有的零。保留主元行，在它下方继续。每步至少处理完一列，因此有限步后必定结束。

::: definition {#def-la-echelon title="行阶梯形与行最简形"}
在**行阶梯形**（row echelon form）中，零行位于底部，每个非零行的第一个非零数是主元，下一行的主元严格位于上一行主元的右侧。若每个主元都是 $1$，且其所在列的其余元素全为零，就得到**行最简形**（reduced row echelon form）。
:::

从最下方的主元开始，依次把主元行除以主元，再把主元上方同列的元素消成零，就能由阶梯形得到行最简形。求解时通常做到阶梯形即可。

::: example {#ex-la-dependent-readings title="一条重复的测量和一条矛盾的测量"}
现在固定系数矩阵，把右端写成两个可变的读数。

$$
\mathbf A=\begin{bmatrix}1&2\\2&4\end{bmatrix},
\qquad
\mathbf b=\begin{bmatrix}b_1\\b_2\end{bmatrix}.
$$ {#eq-la-running-matrix}

仍做 $R_2\gets R_2-2R_1$。第二行变成 $0=b_2-2b_1$，它在检查两个读数能否同时成立。

| 读数 | 最后一行 | 结论 |
| --- | --- | --- |
| $3,6$ | $0=0$ | 第二行没有提供新约束 |
| $1,7$ | $0=5$ | 两条约束互相矛盾 |

第一种情况只有第一列有主元。可以自由指定 $y=t$，再由第一行求出 $x=3-2t$。例如 $t=0$ 给出 $\left(3,0\right)$，$t=1$ 给出 $\left(1,1\right)$。第二种情况中，任何 $x,y$ 都不能满足最后一行。
:::

![三组直线分别相交、重合、平行，对应唯一解、无穷多解和无解](../assets/figures/la-solutions.svg) {#fig-la-solutions caption="每条直线代表一个方程。中图的虚线和实线完全重合，线上每一点都满足两个方程。"}

::: proposition {#prop-la-pivot-solutions title="由主元判定解的个数"}
若增广矩阵的阶梯形在最后一列有主元，则方程组无解。否则，设系数部分有 $r$ 个主元，则对应的 $r$ 个未知量称为**主元变量**，其余 $n-r$ 个称为**自由变量**（free variables）。任给自由变量一组实数值，恰有一个解与之对应。于是 $r=n$ 时解唯一，$r<n$ 时有无穷多解。
:::

::: proof
由 @ref(prop-la-row-equivalence)，只需解阶梯形方程组。最后一列若有主元，该行就是 $0=c$，其中 $c\ne 0$。

若没有这样的行，零行只表示 $0=0$。先给自由变量赋值。最下方非零行的主元右边只有自由变量的系数，因而能唯一解出该行的主元变量。逐行向上时，主元右边的变量都已经确定，每次除以非零主元就唯一确定另一个变量。若全为零行，全部变量均可自由指定。

这样得到的解满足每一行。反过来，任何解在取出其自由变量的值后，回代都只能得到它本身。只要还有一个自由变量，就可以改变它的取值，得到无穷多个不同的实数解。
:::

::: example {#ex-la-parameter-pivot title="含参数的主元能否直接相除"}
把第二条测量写成 $2x+\lambda y=b$，保留 $x+2y=3$。消元得到

$$
\left(\lambda-4\right)y=b-6.
$$ {numbered=false}

当 $\lambda\ne4$ 时，$y=\left(b-6\right)/\left(\lambda-4\right)$，$x=3-2y$。当 $\lambda=4$ 时，若 $b=6$，则 $y$ 任意，否则无解。若一开始就除以 $\lambda-4$，后两种情形都会漏掉。
:::

## 方程组的列向量表示 {#sec-la-column-view}

把同一个未知量在各方程中的系数竖排，就得到一个列向量。矩阵乘列向量可以读成按系数相加 [@strang-la]。

$$
\begin{aligned}
\mathbf A\begin{bmatrix}x\\y\end{bmatrix}
&=x\begin{bmatrix}1\\2\end{bmatrix}
+y\begin{bmatrix}2\\4\end{bmatrix}\\
&=\left(x+2y\right)\begin{bmatrix}1\\2\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

因此每个输出都满足 $b_2=2b_1$。反过来，只要这个条件成立，取 $x=b_1,y=0$ 就能实现该输出。可实现的读数恰好构成输出平面中的一条直线。读数 $\left(3,6\right)$ 在这条线上，$\left(1,7\right)$ 却不在。

::: example {#ex-la-shift-solution title="齐次方程的解方向"}
从特解 $\left(3,0\right)$ 出发，第二个分量增加 $1$，第一个分量就要减少 $2$。把改动量换成任意实数 $t$，得到全部解

$$
\begin{bmatrix}x\\y\end{bmatrix}
=\begin{bmatrix}3\\0\end{bmatrix}
+t\begin{bmatrix}-2\\1\end{bmatrix}.
$$ {numbered=false}

用 $\mathbf A$ 左乘方向向量得到零向量。后面会把所有这样的方向收集成 @ref(sec-la-four-worked, text="零空间")。若观测落在输出直线外，还可以找 @ref(ex-la-running-ls, text="离它最近的可实现读数")。
:::

::: exercise {#ex-la-eliminate-check title="非主元列与自由变量"}
对方程组 $x+2y+z=4$、$2x+4y+3z=9$ 做消元。找出自由变量并写出全部解。再将第二式中的 $3z$ 改成 $2z$，判断解集怎样变化。
:::

::: solution {fold="closed"}
第二行减去第一行的两倍后得到 $z=1$。主元在第一、三列，令 $y=t\in\RR$，得 $x=3-2t$。代回两式，左端分别为 $4,9$。改动后同样消元得到 $0=1$，无解。
:::
