---
id: ch-la-elimination
title: 线性方程组与消元
---

# 线性方程组与消元

两台仪器测量同一对未知量 $x,y$。第一台显示 $x+2y=3$，第二台显示 $2x+3y=5$。如果第二台改成显示 $2x+4y=6$，读数仍然有两个，能确定的量还一样多吗？

## 消去一个未知量 {#sec-la-first-elimination}

把两个方程的系数和右端按列排好，最后一列记录读数。这样的表叫**增广矩阵**（augmented matrix）。前两列构成**系数矩阵**（coefficient matrix）。每次改写一行，都要把右端一起改写。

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
\begin{bmatrix}0&2&4\\1&1&3\end{bmatrix}
\longrightarrow
\begin{bmatrix}1&1&3\\0&2&4\end{bmatrix}
\longrightarrow
\begin{bmatrix}1&1&3\\0&1&2\end{bmatrix}.
$$ {numbered=false}

于是 $y=2$，$x=1$。若一行乘以零，原来的约束可能丢失，所以缩放时必须排除零。
:::

## 阶梯形与解的个数 {#sec-la-pivots}

从左向右扫描各列。每次在尚未处理的行里找一个非零数，换到最上方作为**主元**，用它消去同列下方的数。若这一列没有可用的非零数，就跳到下一列。在剩下的行中重复，直到无法继续。

::: definition {#def-la-echelon title="行阶梯形与行最简形"}
在**行阶梯形**（row echelon form）中，零行位于底部，每个非零行的第一个非零数是主元，下一行的主元严格位于上一行主元的右侧。若每个主元都是 $1$，且其所在列的其余元素全为零，就得到**行最简形**（reduced row echelon form）。
:::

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

读阶梯形时，先检查有没有左端全零、右端非零的行。排除矛盾后，系数部分每个非主元列都对应一个自由变量。若没有自由变量，逐行回代就得到唯一解。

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

因此可能的输出全部落在同一条直线上。读数 $\left(3,6\right)$ 在这条线上，$\left(1,7\right)$ 却不在。上一节通过消元找到的条件 $b_2=2b_1$ 正好描述这条线。

::: example {#ex-la-shift-solution title="齐次方程的解方向"}
从特解 $\left(3,0\right)$ 出发，第二个分量增加 $1$，第一个分量就要减少 $2$。把改动量换成任意实数 $t$，得到全部解

$$
\begin{bmatrix}x\\y\end{bmatrix}
=\begin{bmatrix}3\\0\end{bmatrix}
+t\begin{bmatrix}-2\\1\end{bmatrix}.
$$ {numbered=false}

方向向量乘上 $\mathbf A$ 得零。后面会把所有这样的方向收集成 @ref(sec-la-four-worked, text="零空间")。若观测落在输出直线外，还可以找 @ref(ex-la-running-ls, text="离它最近的可实现读数")。
:::

::: exercise {#ex-la-eliminate-check title="非主元列与自由变量"}
对方程组 $x+2y+z=4$、$2x+4y+3z=9$ 做消元。找出自由变量并写出全部解。再将第二式中的 $3z$ 改成 $2z$，判断解集怎样变化。
:::

::: solution {fold="closed"}
第二行减去第一行的两倍后得到 $z=1$。主元在第一、三列，令 $y=t$，得 $x=3-2t$。代回两式，左端分别为 $4,9$。改动后同样消元得到 $0=1$，无解。
:::
