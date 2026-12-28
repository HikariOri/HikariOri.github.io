---
id: ch-ma-psd-perturbation
title: "正定矩阵、矩阵不等式与扰动理论"
---

# 正定矩阵、矩阵不等式与扰动理论

三台仪器的读数各有方差 $1$，每两台的相关系数都是 $-0.8$，这样的数据可能出现吗？只看任意两台，相关系数都在允许范围内。但三个读数之和的方差应为 $3+6\left(-0.8\right)=-1.8$，这不可能。要检验一组数据能否来自同一个协方差矩阵，必须同时考察所有线性组合。

先把相关矩阵写成单位向量的格拉姆矩阵，再用舒尔补求出第三个相关系数的允许范围。接着考察相加或删去坐标时特征值怎样变化。最后回到 @ref(exa-ma-nonnormal-transient) 中的现象，比较同谱系统能承受多大的扰动 [@horn-johnson-matrix; @golub-vanloan]。

## 正定性、舒尔补与低秩更新 {#sec-ma-psd-schur}

### 二次型与正定性判据

设 $A\in\CC^{n\times n}$ 为埃尔米特矩阵。因 $x^{\mathrm H}Ax$ 等于自身的共轭，二次型 $q\left(x\right)=x^{\mathrm H}Ax$ 取实值。实对称情形见 @ref(sec-la-quadratic) 和 @ref(def-la-definiteness)。一般实方阵 $B$ 可唯一分成对称部分 $\left(B+B^{\mathsf T}\right)/2$ 与反对称部分 $K=\left(B-B^{\mathsf T}\right)/2$。对实向量 $x$，转置标量 $x^{\mathsf T}Kx$ 得到其相反数，故这一项为零。

由 @ref(thm-ma-normal-spectral) 写 $A=U\Lambda U^{\mathrm H}$，令 $y=U^{\mathrm H}x$，则 $\displaystyle q\left(x\right)=\sum_i\lambda_i\left\lvert y_i\right\rvert^2$。各项同号时立即得到相应的不等式。反过来，取 $x$ 为第 $i$ 个单位特征向量便能单独读出 $\lambda_i$。@ref(tab-ma-definiteness) 中，前四行的不等式均要求对所有非零 $x$ 成立。

::: table {#tab-ma-definiteness caption="埃尔米特矩阵的正定性分类与谱刻画"}
| 性质 | $q\left(x\right)$ | 特征值 |
| --- | --- | --- |
| 正定 $A\succ0$ | $>0$ | 全正 |
| 半正定 $A\succeq0$ | $\ge0$ | 非负 |
| 负定 $A\prec0$ | $<0$ | 全负 |
| 半负定 $A\preceq0$ | $\le0$ | 非正 |
| 不定 | 有正有负 | 有正有负 |
:::

这些性质有包含关系。正定（positive definite）蕴含半正定（positive semidefinite），零矩阵同时半正定和半负定。不定则要求能找到两个向量，使二次型分别取正值和负值。

::: theorem {#thm-ma-pd-criteria title="埃尔米特正定矩阵的等价刻画与 Sylvester 判据"}
设 $A \in \CC^{n \times n}$ 为埃尔米特矩阵，则以下五个命题等价：

1. $A$ 正定，即对任意非零向量 $x \in \CC^n$ 有 $x^{\mathrm{H}} A x > 0$；
2. $A$ 的所有特征值均严格大于零，等价地 $\lambda_{\min}\left(A\right) > 0$；
3. Sylvester 判据（实对称情形见 @ref(thm-la-sylvester)）：$A$ 的所有 $n$ 个顺序主子式（Leading Principal Minors）$\Delta_1, \Delta_2, \dots, \Delta_n$ 均严格大于零；
4. 存在可逆矩阵 $B \in \CC^{n \times n}$ 使得 $A = B^{\mathrm{H}} B$；
5. $A$ 存在唯一的对角元严格为正的下三角 Cholesky 分解（@ref(thm-la-cholesky)）$A = L L^{\mathrm{H}}$。
:::

::: proof
上面的谱分解给出第 1、2 条的等价性。若 $A$ 正定，把向量末尾补零就知道每个左上角主子矩阵也正定，故其行列式为正。

反过来，假设所有顺序主子式均为正。写 $A=\begin{bmatrix}a&b^{\mathrm H}\\b&D\end{bmatrix}$，其中 $a=\Delta_1>0$。从下方各行消去首列，剩下 $S=D-bb^{\mathrm H}/a$。对每个左上角子块做同样的消元，得 $S$ 的第 $j$ 个顺序主子式为 $\Delta_{j+1}/a>0$。从一阶情形的正平方根出发，归纳可写 $S=RR^{\mathrm H}$。于是

$$
L=\begin{bmatrix}\sqrt a&0\\b/\sqrt a&R\end{bmatrix}
$$ {numbered=false}

满足 $LL^{\mathrm H}=A$。正对角条件唯一确定首列，归纳假设唯一确定 $R$，这就证明了第 5 条。取 $B=L^{\mathrm H}$ 即得第 4 条。最后，$B$ 可逆时非零 $x$ 满足 $q\left(x\right)=\left\lVert Bx\right\rVert_2^2>0$，回到第 1 条。
:::

::: proposition {#prop-ma-psd-minors title="半正定的主子式判据"}
埃尔米特矩阵 $A$ 半正定当且仅当全部主子式非负。主子式的行、列使用同一组下标，不限于前几个下标。
:::

::: proof
必要性仍由补零得到。反过来，取任一 $k$ 阶左上角子块 $H$。按列展开 $\det\left(H+tI\right)$，选择来自 $H$ 的列集 $J$，其余列各取 $t$ 倍的坐标向量。记相应主子式为 $h_J$。沿这些坐标列展开得到

$$
\det\left(H+tI\right)=\sum_{J}t^{k-\left\lvert J\right\rvert}h_J.
$$ {numbered=false}

空主子式约定为 $1$。当 $t>0$ 时各项非负，空集贡献 $t^k>0$。故 $A+tI$ 的全部顺序主子式为正。由正定判据，$x^{\mathrm H}\left(A+tI\right)x>0$ 对非零 $x$ 成立。令 $t$ 降至零便得 $q\left(x\right)\ge0$。
:::

::: example {#ex-ma-minor-zero title="顺序主子式全为零"}
二阶实对称矩阵 $\begin{bmatrix}a&b\\b&c\end{bmatrix}$ 正定只需 $a>0$、$ac-b^2>0$。半正定则要 $a,c\ge0$ 且 $ac-b^2\ge0$。若漏掉 $c$，就无法排除 $\diag\left(0,-1\right)$。它的两个顺序主子式都为零，而 $q\left(e_2\right)=-1$。
:::

### 从格拉姆矩阵看相关系数

设 $X=\begin{bmatrix}x_1&\cdots&x_n\end{bmatrix}\in\CC^{m\times n}$。其格拉姆矩阵（Gram matrix）$G=X^{\mathrm H}X$ 满足 $G_{ij}=x_i^{\mathrm H}x_j$，且 $z^{\mathrm H}Gz=\left\lVert Xz\right\rVert_2^2$。故 $G\succeq0$，$\ker G=\ker X$，列向量线性无关恰好对应 $G\succ0$。反过来，若 $A=U\Lambda U^{\mathrm H}\succeq0$，取 $X=\Lambda^{1/2}U^{\mathrm H}$ 即得 $A=X^{\mathrm H}X$。下文记 $A^{1/2}=U\Lambda^{1/2}U^{\mathrm H}$。

实相关矩阵正是对角元全为 $1$ 的实对称半正定矩阵。必要性来自任一线性组合的方差非负。反过来，若 $G=X^{\mathsf T}X$ 的对角元全为 $1$，则每一列都是单位向量。取一组相互独立、均值为零且方差为 $1$ 的实随机变量组成向量 $Z$，其维数等于 $X$ 的行数。于是 $X^{\mathsf T}Z$ 的协方差矩阵就是 $G$，每个分量的方差都是 $1$。

开篇的三台仪器若两两相关系数同为 $t$，沿全一向量的特征值为 $1+2t$，在其正交补上则为 $1-t$。故三个相关系数相等时，只有 $-1/2\le t\le1$ 才能实现。两个端点对应的秩见 @ref(ex-ma-59)。若只知道其中两个相关系数，稍后可用舒尔补求第三个的范围。

### Loewner 偏序与求逆

对同阶埃尔米特矩阵，定义 Loewner 偏序（Loewner order）

$$
\begin{aligned}
A\succeq B&\iff A-B\succeq0,\\
A\succ B&\iff A-B\succ0.
\end{aligned}
$$ {numbered=false}

比较的是每个方向的二次型值。自反性和传递性来自实数的大小关系。若两个方向的不等式都成立，$A-B$ 同时半正定与半负定，全部特征值为零，故 $A=B$。这证明反对称性。两个正定矩阵也可能无法比较，见 @ref(ex-ma-61)。由 @ref(thm-ma-courant-fischer)，若 $A\succeq B$，则按降序排列的特征值满足 $\lambda_k\left(A\right)\ge\lambda_k\left(B\right)$。

::: proposition {#prop-ma-loewner title="Loewner 偏序的合同保持性与求逆逆序律"}
设 $A, B \in \CC^{n \times n}$ 为埃尔米特矩阵，则：

1. 合同保序性：若 $A \succeq B$，则对任意矩阵 $C \in \CC^{n \times m}$ 成立 $C^{\mathrm{H}} A C \succeq C^{\mathrm{H}} B C$；

2. 求逆逆序律：若 $A \succeq B \succ 0$，则

$$
A^{-1} \preceq B^{-1}.
$$ {#eq-ma-loewner-inv}
:::

::: proof
第一条由 $y^{\mathrm{H}} C^{\mathrm{H}}\left(A - B\right) C y = \left(C y\right)^{\mathrm{H}}\left(A - B\right)\left(C y\right) \geq 0$ 直接得证。对第二条，用 $C = B^{-1/2}$ 对 $A \succeq B$ 作合同变换得 $M \coloneqq B^{-1/2} A B^{-1/2} \succeq I$。因 $M$ 为埃尔米特矩阵且全部特征值不小于 $1$，其逆矩阵 $M^{-1} = B^{1/2} A^{-1} B^{1/2}$ 的全部特征值均不超过 $1$，即 $B^{1/2} A^{-1} B^{1/2} \preceq I$。再以 $B^{-1/2}$ 合同变换回原空间，即得 $A^{-1} \preceq B^{-1}$。
:::

若 $A\succ B$，要使 $C^{\mathrm H}AC\succ C^{\mathrm H}BC$，还须且只须 $C$ 列满秩，因为此时每个非零 $y$ 都有 $Cy\ne0$。平方运算一般不保序，具体反例见 @ref(ex-ma-71)。

### 惯性指数与分块消元

相似变换保持特征值。合同变换来自二次型的变量代换，一般会改变特征值的大小。例如把第一坐标放大两倍，单位阵变成首个对角元为 $4$ 的对角阵。哪些信息仍然保留？

记 $\operatorname{In}\left(A\right)=\left(n_+,n_-,n_0\right)$ 为埃尔米特矩阵的惯性指数（inertia），依次计数正、负、零特征值，均计重数。分块消元时，这三个数可以分别计算 [@horn-johnson-matrix]。

::: theorem {#thm-ma-inertia-schur title="Sylvester 惯性定律与舒尔补半正定判据"}
1. （Sylvester 惯性定律）设 $A \in \CC^{n \times n}$ 为埃尔米特矩阵，$P \in \CC^{n \times n}$ 非奇异，则合同变换保持惯性指数不变：

$$
\operatorname{In}\left(P^{\mathrm{H}} A P\right) = \operatorname{In}\left(A\right).
$$ {#eq-ma-inertia}

2. 设 $M=\begin{bmatrix}A&B\\C&D\end{bmatrix}$，其中 $A,D$ 为方阵，$A$ 可逆。令 $X=A^{-1}B$、$Y=CA^{-1}$，称 $S=D-CX$ 为 $A$ 在 $M$ 中的舒尔补（Schur complement）。则 $\det M=\det A\det S$。当 $S$ 可逆时，记 $T=S^{-1}$、$Z=A^{-1}+XTY$，有

$$
M^{-1}=\begin{bmatrix}
Z&-XT\\
-TY&T
\end{bmatrix}.
$$ {#eq-ma-block-inv}

若 $M$ 为埃尔米特矩阵，则 $C=B^{\mathrm H}$，且 $\operatorname{In}\left(M\right)=\operatorname{In}\left(A\right)+\operatorname{In}\left(S\right)$，右端逐分量相加。特别地，当 $A\succ0$ 时，

$$
\begin{aligned}
M\succeq0&\iff S\succeq0,\\
M\succ0&\iff S\succ0.
\end{aligned}
$$ {#eq-ma-schur-psd}
:::

::: proof
正特征值对应的特征向量张成的空间是二次型正定的子空间，维数为 $n_+$。任何维数更大的子空间都与非正谱子空间有非零交，故 $n_+$ 正是正定子空间的最大维数。可逆映射 $x\mapsto Px$ 在两种二次型的正定子空间之间给出保维双射。对 $-A$ 同理得到 $n_-$ 不变，再由总维数得到 $n_0$ 不变。

令 $L=\begin{bmatrix}I&0\\-Y&I\end{bmatrix}$、$R=\begin{bmatrix}I&-X\\0&I\end{bmatrix}$。先从第二块行消去 $C$，再从第二块列消去 $B$，得到

$$
LMR=\begin{bmatrix}A&0\\0&S\end{bmatrix}.
$$ {numbered=false}

两侧消元矩阵的行列式均为 $1$，故得行列式公式。若 $S$ 可逆，取逆后有 $M^{-1}=R\diag\left(A^{-1},T\right)L$，乘开即得 @ref(eq-ma-block-inv)。在埃尔米特情形，$Y=X^{\mathrm H}$，故 $L=R^{\mathrm H}$。此时消元恰为合同变换，块对角矩阵的惯性指数逐块相加。
:::

::: example {#ex-ma-schur-min title="消去变量后还剩多少余量"}
设 $A\succ0$ 为实对称矩阵，$x$ 为实列向量。对变量 $u$ 完成平方，得到

$$
\begin{aligned}
&u^{\mathsf T}Au+2x^{\mathsf T}u+t\\
&=\left\lVert A^{1/2}u+A^{-1/2}x\right\rVert_2^2\\
&\quad+t-x^{\mathsf T}A^{-1}x.
\end{aligned}
$$ {numbered=false}

在 $u=-A^{-1}x$ 处，最小值恰为舒尔补。因此约束 $t\ge x^{\mathsf T}A^{-1}x$ 等价于线性矩阵不等式 $\begin{bmatrix}A&x\\x^{\mathsf T}&t\end{bmatrix}\succeq0$，可用于半正定规划。取 $A=\diag\left(1,4\right)$、$x=\left(1,2\right)^{\mathsf T}$，得阈值 $t=2$。在阈值处，分块矩阵半正定且有非零核向量 $\left(-1,-1/2,1\right)^{\mathsf T}$。
:::

::: example {#exa-ma-correlation-range title="已知两对读数的相关系数"}
设三个标准化读数的相关矩阵为

$$
G=\begin{bmatrix}
1&a&b\\a&1&t\\b&t&1
\end{bmatrix},
$$ {numbered=false}

其中 $\left\lvert a\right\rvert,\left\lvert b\right\rvert\le1$。消去首坐标，得到舒尔补

$$
S=\begin{bmatrix}
1-a^2&t-ab\\t-ab&1-b^2
\end{bmatrix}.
$$ {numbered=false}

由 @ref(eq-ma-schur-psd)，只需检验 $S\succeq0$。其对角元已经非负，故条件恰为

$$
\left\lvert t-ab\right\rvert
\le\sqrt{\left(1-a^2\right)\left(1-b^2\right)}.
$$ {numbered=false}

代入 $a=b=-0.8$，得到 $0.28\le t\le1$。两台仪器的读数各自都与第一台强负相关，它们彼此之间反而必须正相关。

从向量看，设三列单位向量为 $x_1,x_2,x_3$。从后两列分别减去 $ax_1,bx_1$，余下两向量的格拉姆矩阵就是 $S$。上式也就是这两个余量的柯西–施瓦茨不等式。
:::

在联合高斯模型中，若 $\Sigma_{11}$ 可逆，给定第一组变量后，第二组变量的条件协方差为 $\Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}$，也是舒尔补。

### 左上块奇异时还需检查什么

若 $A\succeq0$ 但不可逆，消去 $B$ 需要先解 $AX=B$。由 @ref(def-ma-pinv)，$AA^+$ 是到 $\im A$ 的正交投影。只有 $B$ 的各列都在这个空间中，取 $X=A^+B$ 才能消去整个非对角块。

::: proposition {#prop-ma-singular-schur title="半正定分块矩阵的广义舒尔补"}
设 $M=\begin{bmatrix}A&B\\B^{\mathrm H}&D\end{bmatrix}$ 为埃尔米特矩阵，$A\succeq0$。则 $M\succeq0$ 当且仅当下列两条同时成立。

$$
\begin{aligned}
\im B&\subseteq\im A,\\
D-B^{\mathrm H}A^+B&\succeq0.
\end{aligned}
$$ {numbered=false}
:::

::: proof
设 $M\succeq0$。任取 $u\in\ker A$，将它补零为 $z=\begin{bmatrix}u\\0\end{bmatrix}$，则 $z^{\mathrm H}Mz=0$。写 $M=Y^{\mathrm H}Y$，可知 $Yz=0$，从而 $Mz=0$。读出下半部分得 $B^{\mathrm H}u=0$。故 $B$ 的列都正交于 $\ker A$，即属于 $\im A$。

一旦像空间条件成立，就有 $AX=B$，其中 $X=A^+B$。取 $R=\begin{bmatrix}I&-X\\0&I\end{bmatrix}$，直接相乘得

$$
R^{\mathrm H}MR=
\begin{bmatrix}A&0\\0&D-B^{\mathrm H}X\end{bmatrix}.
$$ {numbered=false}

因 $R$ 可逆，合同变换前后同时半正定，故第二条既必要又与第一条合起来充分。
:::

::: exercise {#ex-ma-singular-correlation title="两列重合时能否任填第三列"}
把 @ref(exa-ma-correlation-range) 中的 $a$ 固定为 $1$，这次消去左上二阶块。求 $G\succeq0$ 的充要条件，并说明仅检查广义舒尔补会漏掉什么。
:::

::: solution {fold="closed"}
左上块 $A$ 是二阶全一矩阵，像空间由 $\left(1,1\right)^{\mathsf T}$ 张成，故末列的前两项必须满足 $b=t$。唯一非零特征值为 $2$，所以 $A^+=A/4$，广义舒尔补为 $1-\left(b+t\right)^2/4$。代入 $b=t$，得条件 $b=t$ 且 $\left\lvert b\right\rvert\le1$。

若 $b=1,t=-1$，广义舒尔补为 $1$，但像空间条件失败。几何上，内积为 $1$ 的两个实单位向量必然相同，它们与第三个向量的内积也必须相同。
:::

### 从舒尔补看低秩更新

@ref(prop-la-matrix-identities) 已用消元推导低秩更新。下面换用舒尔补，同时处理更新矩阵奇异、权重矩阵不可逆的情形。

::: theorem {#thm-ma-woodbury title="Sherman–Morrison 公式、Woodbury 恒等式与矩阵行列式引理"}
设 $A\in\CC^{n\times n}$ 可逆，$P=A^{-1}$。令 $U\in\CC^{n\times k}$、$C\in\CC^{k\times k}$、$V\in\CC^{k\times n}$。记 $M=A+UCV$，$K=I_k+CVPU$。不要求 $C$ 可逆。

1. 对 $u,v\in\CC^n$，记 $N=A+uv^{\mathrm H}$、$d=1+v^{\mathrm H}Pu$。若 $d\ne0$，则

$$
N^{-1}=P-\frac{Puv^{\mathrm H}P}{d}.
$$ {#eq-ma-sherman-morrison}

2. $M$ 可逆当且仅当 $K$ 可逆。此时

$$
M^{-1}=P-PUK^{-1}CVP.
$$ {#eq-ma-woodbury}

3. 无论 $M$ 是否可逆，都有

$$
\begin{aligned}
\det M&=\det A\det K,\\
\det N&=d\det A.
\end{aligned}
$$ {#eq-ma-det-lemma}
:::

::: proof
对 $\begin{bmatrix}A&-U\\CV&I_k\end{bmatrix}$ 分别关于 $A$ 与 $I_k$ 取舒尔补，得到 $K$ 和 $M$。由两种行列式表达式得 @ref(eq-ma-det-lemma) 的第一式及可逆性判据。可逆时，关于 $I_k$ 消元，逆矩阵左上块为 $M^{-1}$。关于 $A$ 消元，由 @ref(eq-ma-block-inv) 得到同一块为 $P-PUK^{-1}CVP$。取 $U=u$、$C=\begin{bmatrix}1\end{bmatrix}$、$V=v^{\mathrm H}$，便得到两条秩一公式。
:::

若 $C$ 可逆，记 $S=C^{-1}+VPU$，则 $K=CS$。因此 $\det K=\det C\det S$，且 $K$ 可逆时 $K^{-1}C=S^{-1}$，即得到 @ref(eq-la-woodbury) 的常用形式。实际计算可复用 $A$ 的分解来求 $PU$ 和 $Pb$，再解 $k$ 阶方程组，无需显式形成 $P$。

::: example {#exa-ma-singular-weight title="权重矩阵奇异时怎样解更新后的方程"}
取 $A=I_3$，$U=\begin{bmatrix}e_1&e_2\end{bmatrix}$，$V=U^{\mathsf T}$，$C=\diag\left(t,0\right)$。虽然 $C^{-1}$ 不存在，仍可用 $K=I_2+C=\diag\left(1+t,1\right)$。

对一般的 $Mx=b$，先解 $Az=b$，再解 $Ky=CVz$，最后取 $x=z-PUy$。代回可得 $CVx=CVz-CVPUy=y$，故 $Mx=b$。本例取 $b=\left(2,3,4\right)^{\mathsf T}$，只需解 $\left(1+t\right)y_1=2t$、$y_2=0$。当 $t\ne-1$ 时得到

$$
x=\begin{bmatrix}2/\left(1+t\right)\\3\\4\end{bmatrix}.
$$ {numbered=false}

当 $t=-1$ 时小方程组无解。原方程的首行也成为 $0=2$。若把右端首项改成零，首个未知量便可任取，与 @ref(ex-ma-update-compatible) 的两种情形一致。
:::

### 交换乘积顺序与两种舒尔补

::: proposition {#prop-ma-searle-block-inv title="Searle 求逆恒等式族与分块矩阵显式求逆"}
1. 对矩形矩阵 $A,B$，设 $L=I+AB$、$R=I+BA$ 都有定义。若 $L$ 可逆，则 $R$ 也可逆，且有下列第一式（推拉恒等式）。第二式另设 $A,B$ 为同阶可逆方阵且 $A+B$ 可逆，记 $T=\left(A+B\right)^{-1}$、$W=A^{-1}+B^{-1}$。

$$
\begin{aligned}
L^{-1}A&=AR^{-1},\\
W^{-1}&=ATB=BTA.
\end{aligned}
$$ {#eq-ma-searle-push}

其中 $ATB$ 也等于 $A-ATA$ 和 $B-BTB$。

2. 设 $P,R$ 为实对称正定矩阵，$B$ 为相容实矩阵。记 $G=P^{-1}+B^{\mathsf T}R^{-1}B$、$H=BPB^{\mathsf T}+R$。卡尔曼增益的两种写法满足

$$
G^{-1}B^{\mathsf T}R^{-1}=PB^{\mathsf T}H^{-1}.
$$ {#eq-ma-kalman-inv}

3. 设 $M=\begin{bmatrix}A&B\\C&D\end{bmatrix}$ 及两个方形对角块均可逆。令 $X=A^{-1}B$、$Y=CA^{-1}$，记两个舒尔补为 $S_1=A-BD^{-1}C$、$S_2=D-CX$。令 $T_i=S_i^{-1}$，则

$$
M^{-1}=\begin{bmatrix}
T_1&-XT_2\\
-T_2Y&T_2
\end{bmatrix}.
$$ {#eq-ma-dual-schur-inv}
:::

::: proof
由 @ref(eq-ma-det-lemma) 取单位矩阵作基矩阵及权重矩阵，得 $\det\left(I+AB\right)=\det\left(I+BA\right)$。在 $\left(I+AB\right)A=A\left(I+BA\right)$ 两端分别左、右乘逆即得推拉恒等式。又

$$
\begin{aligned}
A^{-1}+B^{-1}&=B^{-1}\left(A+B\right)A^{-1}\\
&=A^{-1}\left(A+B\right)B^{-1}.
\end{aligned}
$$ {numbered=false}

取逆得 @ref(eq-ma-searle-push) 的第二式。代入 $B=\left(A+B\right)-A$ 就有 $ATB=A-ATA$，交换 $A,B$ 同理。

第二部分的 $G,H$ 都正定。将 $GPB^{\mathsf T}$ 展开得 $B^{\mathsf T}+B^{\mathsf T}R^{-1}BPB^{\mathsf T}=B^{\mathsf T}R^{-1}H$。左乘 $G^{-1}$，再右乘 $H^{-1}$ 即证。

第三部分中两舒尔补由行列式公式知均可逆。先用 @ref(eq-ma-block-inv) 得左上块 $A^{-1}+XT_2Y$ 及其余三块。交换两组块行与块列，再用同一公式，原左上块为 $T_1$。比较即得 @ref(eq-ma-dual-schur-inv)。
:::

::: exercise {#ex-ma-add-column title="追加一列后何时还能更新逆矩阵"}
设实矩阵 $X\in\RR^{m\times p}$ 列满秩，给它追加一列 $v$。用舒尔补说明新格拉姆矩阵何时可逆。若原格拉姆矩阵的逆已知，计算量如何？
:::

::: solution {fold="closed"}
记 $A=X^{\mathsf T}X$、$b=X^{\mathsf T}v$，则新格拉姆矩阵的末列为 $b$ 下接 $v^{\mathsf T}v$。令 $P=XA^{-1}X^{\mathsf T}$。它对称、幂等，且列空间为 $\im X$，故为正交投影。舒尔补满足

$$
\begin{aligned}
s&=v^{\mathsf T}v-b^{\mathsf T}A^{-1}b\\
&=v^{\mathsf T}\left(I-P\right)v=\left\lVert \left(I-P\right)v\right\rVert_2^2.
\end{aligned}
$$ {numbered=false}

故新矩阵可逆当且仅当 $v\notin\im X$。若 $b$ 与 $v^{\mathsf T}v$ 已知，用 @ref(eq-ma-block-inv) 只需算 $A^{-1}b$ 并作外积更新，耗费 $O\left(p^2\right)$ 次运算。从原始数据开始还须 $O\left(mp\right)$ 次运算求内积 [@petersen-matrix-cookbook]。
:::

## 经典矩阵不等式、主序与算子函数 {#sec-ma-inequalities}

### 从向量内积到矩阵内积

在 Frobenius 内积 $\left\langle A, B \right\rangle_{\mathrm{F}} = \tr\left(A^{\mathrm{H}} B\right)$ 下，立即得到矩阵 Cauchy–Schwarz 不等式

$$
\left\lvert \tr\left(A^{\mathrm{H}} B\right) \right\rvert\leq \left\lVert A \right\rVert_{\mathrm{F}}\left\lVert B \right\rVert_{\mathrm{F}},
$$ {numbered=false}

把同尺寸矩阵的元素按同一顺序排成向量即可证明。取等当且仅当 $A,B$ 线性相关，含一个为零的情形。对 $M\succeq0$，把普通柯西–施瓦茨不等式用于 $M^{1/2}x,M^{1/2}y$，得到 $\left\lvert x^{\mathrm H}My\right\rvert^2\le\left(x^{\mathrm H}Mx\right)\left(y^{\mathrm H}My\right)$。若 $M$ 奇异，取等时原向量未必线性相关。

### 相加和删除坐标时的特征值

下面两条不等式都用 @ref(thm-ma-courant-fischer) 证明。相加时要找两个子空间的公共方向，删去一行一列则相当于限制一个坐标为零。

::: theorem {#thm-ma-weyl-interlacing title="Weyl 特征值不等式与 Cauchy 特征值交错定理"}
以下设埃尔米特矩阵的特征值均按降序排列 $\lambda_1 \geq \lambda_2 \geq \dots \geq \lambda_n$。

1. （Weyl 不等式）对同阶埃尔米特矩阵 $A,B$，记 $a_i,b_i,c_i$ 分别为 $A,B,A+B$ 的第 $i$ 个特征值。若 $i,j\ge1$ 且 $i+j-1\le n$，则

$$
c_{i+j-1}\le a_i+b_j.
$$ {#eq-ma-weyl-gen}

特别地，对埃尔米特扰动 $E$，记 $d_k=\lambda_k\left(A+E\right)-\lambda_k\left(A\right)$。当 $1\le k\le n$ 时，

$$
\begin{aligned}
\lambda_n\left(E\right)&\le d_k\le\lambda_1\left(E\right),\\
\left\lvert d_k\right\rvert&\le\left\lVert E\right\rVert_2.
\end{aligned}
$$ {#eq-ma-weyl-pert}

2. （Cauchy 交错定理）从 $n$ 阶埃尔米特矩阵 $A$ 中删去第 $j$ 行和第 $j$ 列得到 $B$。对每个 $1\le i<n$ 有

$$
\lambda_i\left(A\right)\ge\lambda_i\left(B\right)\ge\lambda_{i+1}\left(A\right).
$$ {#eq-ma-interlacing}
:::

::: proof
**相加**　各取一组按特征值降序排列的标准正交特征基。取 $A$ 的第 $i$ 至第 $n$ 个基向量张成的空间 $U$，以及 $B$ 的第 $j$ 至第 $n$ 个基向量张成的空间 $V$。令 $k=i+j-1$，则

$$
\dim\left(U\cap V\right)\ge n-k+1.
$$ {numbered=false}

对交空间中的每个单位向量 $x$，有 $x^{\mathrm H}Ax\le\lambda_i\left(A\right)$ 和 $x^{\mathrm H}Bx\le\lambda_j\left(B\right)$。在交中任选一个 $n-k+1$ 维子空间，其上 $A+B$ 的最大瑞利商不超过这两个上界之和。对所有同维子空间取极小，即得 @ref(eq-ma-weyl-gen)。

令 $B=E$、$j=1$ 得 $d_i\le\lambda_1\left(E\right)$。将 $A$ 写成 $\left(A+E\right)+\left(-E\right)$，同理有 $-d_i\le\lambda_1\left(-E\right)=-\lambda_n\left(E\right)$。两端的绝对值均不超过 $\left\lVert E\right\rVert_2$。

**删去一个坐标**　将 $\CC^{n-1}$ 中的向量在第 $j$ 个位置补零，得到超平面 $H$。此嵌入保持长度，并把 $B$ 的瑞利商变成 $A$ 在 $H$ 上的瑞利商。在极大极小公式中，把 $i$ 维子空间限制在 $H$ 内，最大值不会增加，故 $\lambda_i\left(B\right)\le\lambda_i\left(A\right)$。

在极小极大公式中，$B$ 的测试空间维数为 $\left(n-1\right)-i+1=n-i$。解除 $H$ 的限制后，最小值不会增加，得到的是 $A$ 的第 $i+1$ 个特征值，故 $\lambda_i\left(B\right)\ge\lambda_{i+1}\left(A\right)$。
:::

::: example {#ex-ma-interlace-endpoint title="交错允许落在端点"}
取 @ref(ex-ma-67) 中主对角元为 $2$、相邻两条对角线元素为 $1$ 的三阶实对称三对角矩阵。特征值为 $2+\sqrt2,2,2-\sqrt2$。删去第一行和第一列，子矩阵特征值为 $3,1$，各在一个开区间内。删去第二行和第二列，子矩阵变为 $2I_2$，两个特征值都落在公共端点 $2$。

![原矩阵的相邻特征值给出两个闭区间。删去首坐标时两个点在区间内部，删去中间坐标时两个点重合于 2](../assets/figures/fig-ma-interlacing.svg) {#fig-ma-interlacing caption="数轴向右递增，特征值按降序编号。下排的两个特征值重合，按重数计两次。"}
:::

同一证明也适用于任意 $m$ 维子空间上的压缩。设 $Q\in\CC^{n\times m}$ 且 $Q^{\mathrm H}Q=I_m$。用 $\im Q$ 代替坐标超平面，两个极值公式的测试维数分别为 $i$ 和 $m-i+1$，故 $1\le i\le m$ 时有

$$
\begin{aligned}
\lambda_i\left(A\right)
&\ge\lambda_i\left(Q^{\mathrm H}AQ\right)\\
&\ge\lambda_{i+n-m}\left(A\right).
\end{aligned}
$$ {numbered=false}

### 固定列长时的行列式

::: proposition {#prop-ma-hadamard title="Hadamard 行列式不等式"}
设 $A = \begin{bmatrix}a_1&\cdots&a_n\end{bmatrix} \in \CC^{n \times n}$，则

$$
\left\lvert \det\left(A\right) \right\rvert\leq \prod_{j=1}^{n} \left\lVert a_j \right\rVert_2.
$$ {#eq-ma-hadamard-gen}

特别地，若 $H = \left(h_{ij}\right) \in \CC^{n \times n}$ 为埃尔米特半正定矩阵，则

$$
\det\left(H\right) \leq \prod_{i=1}^{n} h_{ii}.
$$ {#eq-ma-hadamard-psd}
:::

::: proof
若 $A$ 奇异，行列式为零，此时乘积为零恰好要求有零列。若 $A$ 可逆，作 QR 分解 $A=QR$，其中 $Q$ 酉，$R$ 上三角。于是

$$
\begin{aligned}
\left\lvert \det A\right\rvert&=\prod_j\left\lvert r_{jj}\right\rvert,\\
\left\lVert a_j\right\rVert_2^2&=\sum_{i=1}^j\left\lvert r_{ij}\right\rvert^2\ge\left\lvert r_{jj}\right\rvert^2.
\end{aligned}
$$ {numbered=false}

连乘得到 @ref(eq-ma-hadamard-gen)。在可逆情形，取等要求 $R$ 为对角矩阵，等价于各列两两正交。对 $H\succeq0$ 取方阵 $B=H^{1/2}$。此时 $h_{ii}=\left\lVert b_i\right\rVert_2^2$，$\det H=\left\lvert \det B\right\rvert^2$，对 $B$ 应用第一式并平方即得 @ref(eq-ma-hadamard-psd)。
:::

对实矩阵，第一式说明平行多面体的体积不超过棱长之积。第二式说明固定各变量的方差后，协方差矩阵的行列式在不同变量间的协方差全为零时达到最大值。若某个方差为零，则行列式恒为零。

### 奇异向量对齐时的迹

对 Frobenius 内积，若已知两组奇异值，可以先让左右奇异向量分别对齐，再把对应的奇异值相乘求和。下面证明任何其他相对位置都不会给出更大的内积绝对值。对所得上界再用一次向量的柯西–施瓦茨不等式，便回到两个 Frobenius 范数之积。

::: theorem {#thm-ma-von-neumann title="von Neumann 迹不等式"}
设 $A,B\in\CC^{m\times n}$，记两者的奇异值分别为 $a_i,b_i$，均按降序排列，$q=\min\left(m,n\right)$。则

$$
\left\lvert\tr\left(A^{\mathrm H}B\right)\right\rvert\le\sum_{i=1}^q a_i b_i.
$$ {#eq-ma-von-neumann}

由此立得核范数与谱范数互为对偶范数：

$$
\left\lVert A \right\rVert_* = \max_{\left\lVert B \right\rVert_2 \leq 1} \operatorname{Re}\tr\left(B^{\mathrm{H}} A\right).
$$ {numbered=false}
:::

::: proof
写出两矩阵的奇异值分解 $\displaystyle A=\sum_i a_i u_i v_i^{\mathrm H}$、$\displaystyle B=\sum_j b_j x_j y_j^{\mathrm H}$。展开迹并用三角不等式，左端不超过 $\displaystyle \sum_{i,j}a_i b_j c_{ij}$，其中 $c_{ij}=\left\lvert u_i^{\mathrm H}x_j\right\rvert\left\lvert v_i^{\mathrm H}y_j\right\rvert$。由柯西–施瓦茨不等式和向量组的正交归一性，$C$ 每行、每列之和均不超过 $1$，故左上角 $k\times l$ 子块的元素和至多为 $\min\left(k,l\right)$。

令 $a_{q+1}=b_{q+1}=0$，写 $\displaystyle a_i=\sum_{k=i}^q\left(a_k-a_{k+1}\right)$，对 $b_j$ 同理。交换有限求和次序。记 $\alpha_k=a_k-a_{k+1}$、$\beta_l=b_l-b_{l+1}$，令 $\displaystyle S_{kl}=\sum_{i\le k,\,j\le l}c_{ij}$，则

$$
\begin{aligned}
\sum_{i,j}a_i b_j c_{ij}
&=\sum_{k,l}\alpha_k\beta_l S_{kl}\\
&\le\sum_{k,l}\alpha_k\beta_l\min\left(k,l\right).
\end{aligned}
$$ {numbered=false}

最后一步用到各子块元素和的系数均非负。将 $C$ 换成单位矩阵时每个子块都达到上述上界，故原式不超过 $\displaystyle \sum_i a_i b_i$。若 $\left\lVert B\right\rVert_2\le1$，则 $b_i\le1$，取 $\displaystyle B=\sum_i u_i v_i^{\mathrm H}$ 即达核范数上界。
:::

反过来，若 $\left\lVert B\right\rVert_*\le1$，则上界不超过 $\displaystyle \sigma_1\left(A\right)\sum_i b_i\le\sigma_1\left(A\right)$。取 $B=u_1v_1^{\mathrm H}$ 即达此界，从而谱范数也是核范数的对偶范数。

### 主序与对角元

将实向量 $x$ 的分量按降序重排为 $x^\downarrow$，记 $\displaystyle s_k\left(x\right)=\sum_{i=1}^k x_i^\downarrow$。若对所有 $k<n$ 有 $s_k\left(x\right)\le s_k\left(y\right)$，且 $s_n\left(x\right)=s_n\left(y\right)$，称 $x$ 被 $y$ 主序控制（majorization），记作 $x\prec y$。例如 $\left(2,2,2\right)\prec\left(4,1,1\right)$。这里比较的是向量的部分和，允许全部取等。矩阵之间的 $A\prec B$ 则表示 $B-A$ 正定。

::: theorem {#thm-ma-schur-horn title="Schur–Horn 定理"}
同维实向量 $d,\lambda$ 分别是某个埃尔米特矩阵的对角元向量和特征值向量，当且仅当 $d\prec\lambda$。
:::

::: proof
**必要性**　将特征值降序排列，并通过同时置换行列使对角元降序。由 $A=U\Lambda U^{\mathrm H}$ 有 $\displaystyle d_i=\sum_j\left\lvert u_{ij}\right\rvert^2\lambda_j$。令 $\displaystyle c_j=\sum_{i=1}^k\left\lvert u_{ij}\right\rvert^2$。因 $U$ 酉，$0\le c_j\le1$ 且 $\displaystyle \sum_j c_j=k$。故

$$
\begin{aligned}
s_k\left(d\right)-k\lambda_k
&=\sum_j c_j\left(\lambda_j-\lambda_k\right)\\
&\le\sum_{j=1}^k\left(\lambda_j-\lambda_k\right).
\end{aligned}
$$ {numbered=false}

取 $k=n$ 时总和相等，因为两者都等于迹。

**充分性**　将两个向量降序排列，对维数归纳。一维时结论显然。设 $n\ge2$，由主序及平均值关系有 $\lambda_1\ge d_1\ge\lambda_n$。选 $j$ 使 $\lambda_j\ge d_1\ge\lambda_{j+1}$。在对角矩阵 $\Lambda$ 的这两个坐标间作平面旋转，第一个新对角元为

$$
\lambda_j\cos^2\theta+\lambda_{j+1}\sin^2\theta.
$$ {numbered=false}

它可以取到 $d_1$。另一个为 $h=\lambda_j+\lambda_{j+1}-d_1$，仍在两者之间。把取得 $d_1$ 的坐标移到首位，余下主子矩阵为对角阵，其降序谱 $\mu$ 由 $\lambda$ 中这两项合并为 $h$ 得到。

对 $k<j$，$d_2,\ldots,d_{k+1}$ 各项均不超过 $d_1\le\lambda_j$，故其和不超过 $s_k\left(\mu\right)$。对 $k\ge j$，有 $s_k\left(\mu\right)=s_{k+1}\left(\lambda\right)-d_1$，由原主序条件仍得所需不等式，且总和相等。于是 $\left(d_2,\ldots,d_n\right)\prec\mu$。按归纳假设只在余下坐标上作酉变换，就能得到所需对角元。整个过程保持全矩阵的谱，最后可恢复原来的坐标次序。
:::

::: example {#exa-ma-schur-horn-rotation title="给定谱能否让三个对角元相等"}
要把 $\diag\left(4,1,1\right)$ 的三个对角元都变成 $2$，先取 $u=\left(1,\sqrt2,0\right)^{\mathsf T}/\sqrt3$。它的瑞利商为 $2$。在前两维内取垂直于它的单位向量 $v=\left(-\sqrt2,1,0\right)^{\mathsf T}/\sqrt3$，瑞利商为 $3$。

在 $v,e_3$ 张成的平面上，压缩矩阵为 $\diag\left(3,1\right)$。改用 $\left(v+e_3\right)/\sqrt2$ 和 $\left(v-e_3\right)/\sqrt2$，两个方向的瑞利商就都等于 $2$。把这两列接在 $u$ 后面，便得所需正交基。此时三个对角元相同，非对角元却不能全为零，否则原谱就会变为 $2,2,2$。
:::

若 $f$ 在包含所有分量的区间上凸，由上述 $d_i$ 的加权平均表示和 Jensen 不等式可得 $\displaystyle \sum_i f\left(d_i\right)\le\sum_i f\left(\lambda_i\right)$。由于充分性已证，这对任意主序向量对都成立，称为 Karamata 不等式。凹函数的不等号反向，见 @ref(ex-ma-69)。

### 算子单调性与算子凸性

对谱在区间 $J$ 内的埃尔米特矩阵，定义 $f\left(A\right)=U\diag\left(f\left(\lambda_i\right)\right)U^{\mathrm H}$。若对任意阶、谱在 $J$ 内的 $A\preceq B$ 均有 $f\left(A\right)\preceq f\left(B\right)$，就称 $f$ 在 $J$ 上算子单调递增（operator monotone）。若对任意这样的同阶矩阵（无须可比）及 $0\le t\le1$，记 $M=tA+\left(1-t\right)B$，均有

$$
f\left(M\right)\preceq t f\left(A\right)+\left(1-t\right)f\left(B\right),
$$ {numbered=false}

则称 $f$ 算子凸（operator convex）。不等号反向定义算子凹。这里 $f$ 是实值函数。由瑞利商的极值公式，$M$ 的谱也在 $J$ 内。重特征值的特征空间上，$f\left(A\right)$ 只乘同一个标量，所以定义与正交基的选择无关。

::: table {#tab-ma-op-monotone caption="正定矩阵上的算子单调性与凹凸性"}
| 函数 | 单调性 | 凹凸性 |
| --- | --- | --- |
| $A^p$，$0<p<1$ | 递增 | 凹 |
| $\log A$ | 递增 | 凹 |
| $A^{-1}$ | 递减 | 凸 |
| $A^2$ | 不保序 | 凸 |
:::

**平方与求逆**　展开得到 $tA^2+\left(1-t\right)B^2-M^2=t\left(1-t\right)\left(A-B\right)^2\succeq0$。平方的算子凸性由此得证，单调性反例见 @ref(ex-ma-71)。求逆逆序律见 @ref(prop-ma-loewner)。对 $A\succ0$，分块矩阵 $\begin{bmatrix}A&I\\I&A^{-1}\end{bmatrix}$ 的舒尔补为零，故它半正定。将它与 $B$ 对应的分块矩阵按 $t,1-t$ 加权平均，再对左上块 $M$ 取舒尔补，就得到求逆的算子凸性。

**分数幂与对数**　固定 $0<p<1$，令 $c_p$ 为积分 $\displaystyle \int_0^\infty u^{p-1}/\left(1+u\right)\,\mathrm du$ 的倒数。积分在零和无穷处均收敛。对 $x>0$，第一式用 $s=xu$ 换元，第二式直接积分，得到

$$
\begin{aligned}
x^p&=c_p\int_0^\infty\frac{x s^{p-1}}{x+s}\,\mathrm ds,\\
\log x&=\int_0^\infty\left(\frac1{1+s}-\frac1{x+s}\right)\mathrm ds.
\end{aligned}
$$ {numbered=false}

在特征基下逐项积分即可代入正定矩阵。对每个 $s>0$，$A\left(A+sI\right)^{-1}=I-s\left(A+sI\right)^{-1}$ 与 $\left(1+s\right)^{-1}I-\left(A+sI\right)^{-1}$ 都算子递增且算子凹。对每个方向的二次型积分，不等号保持。故表中前两行成立。给半正定矩阵同时加 $\eta I$，再令 $\eta$ 降至零，结合 $p=1$ 的情形即得 Löwner–Heinz 不等式

$$
0\preceq A\preceq B\implies A^p\preceq B^p
$$ {numbered=false}

其中 $0<p\le1$。

### 指数乘积的迹

当两矩阵可交换时，指数的乘法公式给出等式。若它们不交换，乘积甚至未必是埃尔米特矩阵，下面比较的是两个实数值的迹。

::: theorem {#thm-ma-golden-trace title="Golden–Thompson 不等式"}
对同阶埃尔米特矩阵 $A,B$ 有

$$
\tr\left(\mathrm e^{A+B}\right)\le\tr\left(\mathrm e^A\mathrm e^B\right).
$$ {#eq-ma-golden-thompson}

取等当且仅当 $AB=BA$。
:::

::: proof
对正整数 $m$，记 $F_m=\tr\left(\left(\mathrm e^{A/m}\mathrm e^{B/m}\right)^m\right)$。先证 $F_{2m}\le F_m$。令 $X=\mathrm e^{A/\left(2m\right)}$、$Y=\mathrm e^{B/\left(2m\right)}$、$T=XY$。因 $T$ 相似于正定矩阵 $Y^{1/2}XY^{1/2}$，其特征值 $\nu_i$ 全正。

取 $T$ 的酉舒尔基 $q_i$，则 $q_i^{\mathrm H}Tq_i=\nu_i$。令 $H=T^{\mathrm H}T$，由柯西–施瓦茨不等式及凸函数 $s\mapsto s^m$ 在 $H$ 的谱上的 Jensen 不等式，

$$
\nu_i^{2m}\le\left(q_i^{\mathrm H}Hq_i\right)^m
\le q_i^{\mathrm H}H^m q_i.
$$ {numbered=false}

求和后用迹的循环性，得到

$$
\begin{aligned}
F_{2m}&\le\tr\left(\left(YX^2Y\right)^m\right)\\
&=\tr\left(\left(X^2Y^2\right)^m\right)=F_m.
\end{aligned}
$$ {numbered=false}

最后说明极限。令 $P=\mathrm e^{A/m}\mathrm e^{B/m}$、$Q=\mathrm e^{\left(A+B\right)/m}$。指数级数的常数项与一次项相同，故 $\left\lVert P-Q\right\rVert_2=O\left(m^{-2}\right)$。令 $c=\left\lVert A\right\rVert_2+\left\lVert B\right\rVert_2$，则两矩阵的谱范数均至多为 $\mathrm e^{c/m}$。把 $P^m-Q^m$ 写成 $m$ 项 $P^j\left(P-Q\right)Q^{m-1-j}$ 之和，范数至多为 $m\mathrm e^c\left\lVert P-Q\right\rVert_2$，趋于零。这就证明了此处的 Lie–Trotter 乘积公式。沿 $m=2^k$ 取极限，便得 @ref(eq-ma-golden-thompson)。

若取等，必有 $F_2=F_1$。在 $m=1$ 的第一步，每个 $Tq_i$ 都须与 $q_i$ 共线。故 $T$ 可酉对角化且谱为正，从而 $XY=T=T^{\mathrm H}=YX$。正定矩阵 $X,Y$ 可同时酉对角化，取对数得 $A,B$ 可交换。反向由同时对角化直接得到。
:::

## 从方程解的扰动到特征子空间与伪谱 {#sec-ma-perturbation}

设矩阵从 $A$ 变成 $A+E$。先回顾方程解的误差界，再依次问三个问题。特征值能移多远？特征向量能转多大角度？多小的扰动能把一个特征值移到指定位置？下文除特别说明外，矩阵扰动可取复数 [@horn-johnson-matrix; @golub-vanloan; @trefethen-bau]。

### 系数矩阵与右端同时变化

设 $A$ 可逆，使用同一向量范数及其诱导矩阵范数。记 $F=A^{-1}E$。用 @ref(eq-ma-neumann) 可以估计求逆的一次修正 $-A^{-1}EA^{-1}$ 和余项，微分形式见 @ref(prop-ma-inv-det-diff)。现在用同一个级数处理两处误差。

设 $Ax=b\ne0$，且 $\left(A+E\right)\left(x+\Delta x\right)=b+\Delta b$。记 $\alpha=\left\lVert E\right\rVert/\left\lVert A\right\rVert$、$\beta=\left\lVert \Delta b\right\rVert/\left\lVert b\right\rVert$、$\kappa=\left\lVert A\right\rVert\left\lVert A^{-1}\right\rVert$。当 $\kappa\alpha<1$ 时，

$$
\frac{\left\lVert \Delta x\right\rVert}{\left\lVert x\right\rVert}
\le\frac{\kappa\left(\alpha+\beta\right)}{1-\kappa\alpha}.
$$ {#eq-ma-lin-pert}

事实上，$\left\lVert F\right\rVert\le\kappa\alpha$，两方程相减得到 $\left(I+F\right)\Delta x=A^{-1}\left(\Delta b-Ex\right)$。由 $\left\lVert \left(I+F\right)^{-1}\right\rVert\le1/\left(1-\kappa\alpha\right)$ 和 $\left\lVert b\right\rVert\le\left\lVert A\right\rVert\left\lVert x\right\rVert$，取范数并除以 $\left\lVert x\right\rVert$ 即得上式。若 $b=0$，相对误差无定义，应直接估计绝对误差。

若 $\left\lVert F\right\rVert<1$ 但 $\kappa\alpha\ge1$，可保留分母 $1-\left\lVert F\right\rVert$，见 @ref(ex-ma-92)。若已知扰动方向，可在取范数前先计算 $\Delta b-Ex$。例如取 $E=tA$、$\Delta b=tb$，其中 $0<t<1/\kappa$。两项恰好抵消，解完全不变，@ref(eq-ma-lin-pert) 的右端却为正。若只改右端，还可以用 @ref(eq-la-pert-bound) 中依赖于 $b$ 的条件数收紧上界。

### 特征值能移多远

对可对角化矩阵，先把扰动写到特征基中。从原坐标换到特征基再换回，可能把误差界放大 $\kappa\left(V\right)$ 倍。

::: theorem {#thm-ma-bauer-fike title="Bauer–Fike 特征值扰动定理"}
设 $A \in \CC^{n \times n}$ 可对角化，即 $A = V\Lambda V^{-1}$，其中 $\Lambda = \diag\left(\lambda_1, \dots, \lambda_n\right)$。则对任意扰动矩阵 $E \in \CC^{n \times n}$ 及 $A + E$ 的任一特征值 $\mu$，必存在 $A$ 的某个特征值 $\lambda_i$，使得在诱导 $p$-范数下成立

$$
\left\lvert \mu - \lambda_i \right\rvert\leq \kappa_p\left(V\right)\left\lVert E \right\rVert_p.
$$ {#eq-ma-bauer-fike}

特别地，当 $A$ 为正规矩阵时可选取酉矩阵 $V$ 使 $\kappa_2\left(V\right) = 1$，此时 $\min_i\left\lvert \mu - \lambda_i \right\rvert\leq \left\lVert E \right\rVert_2$。
:::

::: proof
取 $\left(A+E\right)x=\mu x$，$x\ne0$，令 $y=V^{-1}x$、$F=V^{-1}EV$、$d=\min_i\left\lvert \mu-\lambda_i\right\rvert$。由 $\left(\mu I-\Lambda\right)y=Fy$，对任意 $1\le p\le\infty$ 有

$$
\begin{aligned}
d\left\lVert y\right\rVert_p&\le\left\lVert \left(\mu I-\Lambda\right)y\right\rVert_p\\
&\le\left\lVert V^{-1}\right\rVert_p\left\lVert E\right\rVert_p\left\lVert V\right\rVert_p\left\lVert y\right\rVert_p.
\end{aligned}
$$ {numbered=false}

第一步是逐坐标取绝对值再比较。约去 $\left\lVert y\right\rVert_p>0$ 即得结论。
:::

@ref(eq-ma-bauer-fike) 给出圆盘之并。圆盘重叠时，单凭此式不能把新旧特征值逐个配对。即使圆盘互不相交，逐盘计数还要用连续性。沿 $A+tE$（$0\le t\le1$）应用同一上界，再用 @ref(thm-ma-gershgorin) 证明中的根数不变论证，就能在每个分离的圆盘中按原重数计数。见 @ref(ex-ma-93)。

### 特征子空间能转过多大角度

特征向量乘以模为 $1$ 的标量仍是特征向量。若特征值重复，连特征空间内的正交基都可以更换。因此应比较两个子空间。对单位向量 $u,\widetilde u$，两条直线的夹角取在 $[0,\pi/2]$ 内，其余弦是 $\left\lvert\widetilde u^{\mathrm H}u\right\rvert$。高维时用奇异值一次给出所有主角。两侧更换标准正交基只会在矩阵两边乘酉矩阵，奇异值保持不变。

::: theorem {#thm-ma-davis-kahan title="Davis–Kahan 正弦定理的区间形式"}
设 $A$ 与 $\widetilde A=A+E$ 都是 $n$ 阶埃尔米特矩阵。各选 $r$ 个标准正交特征向量作为列，得到 $U,\widetilde U$，其中 $1\le r<n$。设 $A$ 所选的特征值均在 $[c-a,c+a]$ 内，$a\ge0$，而 $\widetilde A$ 未选的每个特征值 $\mu$ 都满足 $\left\lvert \mu-c\right\rvert\ge a+\delta$，其中 $\delta>0$。

两子空间的主角 $\theta_i\in[0,\pi/2]$ 由 $\cos\theta_i=\sigma_i\left(\widetilde U^{\mathrm H}U\right)$ 定义。令 $\Theta=\diag\left(\theta_i\right)$，则

$$
\begin{aligned}
\left\lVert \sin\Theta\right\rVert_2&\le\left\lVert E\right\rVert_2/\delta,\\
\left\lVert \sin\Theta\right\rVert_{\mathrm F}&\le\left\lVert E\right\rVert_{\mathrm F}/\delta.
\end{aligned}
$$ {#eq-ma-davis-kahan}
:::

::: proof
用 $\widetilde A$ 未选的标准正交特征向量组成 $W$，使 $\begin{bmatrix}\widetilde U&W\end{bmatrix}$ 酉。令 $Z=W^{\mathrm H}U$，则

$$
Z^{\mathrm H}Z=I-U^{\mathrm H}\widetilde U\widetilde U^{\mathrm H}U.
$$ {numbered=false}

其特征值为 $\sin^2\theta_i$，故上述两种范数下都有 $\left\lVert Z\right\rVert=\left\lVert \sin\Theta\right\rVert$。记 $\left(A-cI\right)U=UD$，$\left(\widetilde A-cI\right)W=WH$，其中 $D,H$ 为实对角阵。相减得到

$$
HZ-ZD=W^{\mathrm H}EU.
$$ {numbered=false}

$H$ 使每行至少放大 $a+\delta$ 倍，$D$ 对列的放大倍数至多为 $a$。确切地说，由 $\left\lVert H^{-1}\right\rVert_2\le1/\left(a+\delta\right)$、$\left\lVert D\right\rVert_2\le a$，对谱范数和 Frobenius 范数都有

$$
\begin{aligned}
\left(a+\delta\right)\left\lVert Z\right\rVert&\le\left\lVert HZ\right\rVert\\
&\le a\left\lVert Z\right\rVert+\left\lVert E\right\rVert.
\end{aligned}
$$ {numbered=false}

这里左右乘列正交矩阵或其共轭转置均不增大这两种范数。移项即证。
:::

::: example {#ex-ma-gap-rotation title="原谱间隔怎样换成定理中的间隔"}
若只关心首特征向量，设 $g=\lambda_1\left(A\right)-\lambda_2\left(A\right)>0$，$\eta=\left\lVert E\right\rVert_2<g/2$。由 @ref(eq-ma-weyl-pert)，新矩阵首特征值仍为单根，其余特征值至多为 $\lambda_2\left(A\right)+\eta$。取 $c=\lambda_1\left(A\right)$、$a=0$，可用 $\delta=g-\eta$，得到 $\sin\theta\le\eta/\left(g-\eta\right)$。这里用的是原矩阵与受扰矩阵之间的间隔。若 $g$ 很小，即使特征值变化不大，主方向仍可能明显旋转，见 @ref(ex-ma-94)。
:::

把 @ref(ex-ma-94) 中的扰动固定为 $\varepsilon=0.01$，仅缩小原谱间隔。@ref(fig-ma-gap-rotation) 中四个箭头的长度都为 $1$。主方向从几乎水平转到接近两坐标轴的角平分线，首特征值的变化却始终不超过 $0.01$。

![固定非对角扰动为 0.01，原谱间隔从 1 缩小到 0.001，主方向与水平轴的夹角从 0.57 度增至 43.57 度](../assets/figures/ma-gap-rotation.svg) {#fig-ma-gap-rotation caption="水平虚线标出原主方向，实线箭头表示扰动后的方向。间隔与旋转角由实验 6 逐一核对。"}

### 矩形矩阵的奇异值与正规矩阵的谱配对

@ref(eq-ma-weyl-pert) 按实特征值的大小比较。矩形矩阵可以借助埃尔米特增广矩阵，按奇异值的大小比较。一般正规矩阵的谱在复平面上，还要决定两个谱中哪些点相配。

::: proposition {#prop-ma-sv-pert title="奇异值 Weyl 扰动与 Hoffman–Wielandt 定理"}
1. 对 $A,E\in\CC^{m\times n}$，记 $A$ 与 $A+E$ 的第 $i$ 个降序奇异值分别为 $\sigma_i$ 和 $\widetilde\sigma_i$，则

$$
\left\lvert\widetilde\sigma_i-\sigma_i\right\rvert\le\left\lVert E\right\rVert_2.
$$ {#eq-ma-sv-weyl}

更一般地，对任意满足 $i + j - 1 \leq \min\left(m, n\right)$ 的下标，有 $\sigma_{i+j-1}\left(A + E\right) \leq \sigma_i\left(A\right) + \sigma_j\left(E\right)$。

2. （Hoffman–Wielandt 定理）若 $A,B\in\CC^{n\times n}$ 均为正规矩阵，特征值分别为 $\lambda_i,\mu_i$，则存在排列 $\pi$ 使

$$
\begin{aligned}
&\sum_{i=1}^n\left\lvert\lambda_i-\mu_{\pi\left(i\right)}\right\rvert^2\\
&\le\left\lVert A-B\right\rVert_{\mathrm F}^2.
\end{aligned}
$$ {#eq-ma-hoffman-wielandt}
:::

::: proof
**奇异值**　构造埃尔米特增广矩阵 $\mathcal H\left(A\right)=\begin{bmatrix}0&A\\A^{\mathrm H}&0\end{bmatrix}$。用 $A$ 的左右奇异向量基分别变换两个坐标块，再重排坐标，得到 $q=\min\left(m,n\right)$ 个块 $\begin{bmatrix}0&\sigma_i\\\sigma_i&0\end{bmatrix}$ 和 $\left\lvert m-n\right\rvert$ 个额外的零。故前 $q$ 个降序特征值恰为 $\sigma_i\left(A\right)$，包括可能的零。由线性性及 $\left\lVert \mathcal H\left(E\right)\right\rVert_2=\left\lVert E\right\rVert_2$，对增广矩阵应用 @ref(thm-ma-weyl-interlacing) 即得两式。

**正规矩阵的特征值配对**　取酉特征基 $U=[u_i]$、$V=[v_j]$，分别记对应特征值为 $\lambda_i,\mu_j$。观察 $U^{\mathrm H}\left(A-B\right)V$ 的各元素，得到

$$
\left\lVert A-B\right\rVert_{\mathrm F}^2
=\sum_{i,j}c_{ij}\left\lvert \lambda_i-\mu_j\right\rvert^2,
$$ {numbered=false}

其中 $c_{ij}=\left\lvert u_i^{\mathrm H}v_j\right\rvert^2$。矩阵 $C$ 非负且每行每列之和均为 $1$，称为双随机矩阵。

下面把 $C$ 变成置换矩阵，同时不增加上式右端。若还有严格介于 $0,1$ 之间的元素，把行和列看成两组顶点，每个这样的元素连接对应的行与列。每个有边的顶点至少连两条边，否则该行或列之和不可能为整数。沿边前行且不立即折返，有限步内必遇到重复顶点，从而找到一个偶环。

沿环交替加减同一个量，各行列和不变。目标关于这个量是线性的，选使其不增加的方向，直到某个元素达到 $0$ 或 $1$。每步至少减少一个非整数元素。最后每行每列恰有一个 $1$，其列标给出排列 $\pi$，即得 @ref(eq-ma-hoffman-wielandt)。
:::

### 非正规矩阵的伪谱与稳定边界

给定 $\varepsilon>0$，对复方阵 $A$ 记 $g\left(z\right)=\sigma_{\min}\left(zI-A\right)$。定义开 $\varepsilon$-伪谱（pseudospectrum）为

$$
\begin{aligned}
\sigma_\varepsilon\left(A\right)&=\{z\in\CC\mid g\left(z\right)<\varepsilon\}\\
&=\bigcup_{\left\lVert E\right\rVert_2<\varepsilon}\sigma\left(A+E\right).
\end{aligned}
$$ {#eq-ma-pseudospectrum}

为什么两种描述等价？若 $\left(A+E\right)v=zv$ 且 $\left\lVert v\right\rVert_2=1$，则 $g\left(z\right)\le\left\lVert \left(zI-A\right)v\right\rVert_2=\left\lVert Ev\right\rVert_2\le\left\lVert E\right\rVert_2$。反过来，选取最小奇异值对应的单位右奇异向量 $v$，令 $w=\left(zI-A\right)v$、$E=wv^{\mathrm H}$。此时 $Ev=w$ 且 $\left\lVert E\right\rVert_2=\left\lVert w\right\rVert_2=g\left(z\right)$。所以 $g\left(z\right)$ 正是将 $z$ 变成特征值所需的最小复扰动谱范数。

若 $z\notin\sigma\left(A\right)$，则 $g\left(z\right)=1/\left\lVert \left(zI-A\right)^{-1}\right\rVert_2$。谱点本身满足 $g\left(z\right)=0$。对正规矩阵，酉对角化给出 $g\left(z\right)=\min_i\left\lvert z-\lambda_i\right\rvert$，故伪谱是半径为 $\varepsilon$ 的开圆盘之并。

::: example {#ex-ma-jordan-open title="开伪谱与扰动的等号边界"}
取 $J=\begin{bmatrix}0&1\\0&0\end{bmatrix}$，给左下角加 $t>0$，特征值变为 $\pm\sqrt t$。若取 $t=\varepsilon$，这个扰动本身不满足定义中的严格不等式。取 $t=\varepsilon/2$ 就能断言 $\pm\sqrt{\varepsilon/2}$ 属于开伪谱。对 $n$ 阶幂零若尔当块，在左下角作同样的扰动使谱点的模达到 $t^{1/n}$，见 @ref(ex-ma-95)。
:::

这个例子中，取 $t=\varepsilon$ 得到的两个点本身是否在开伪谱内？给定一种扰动只给出了所需范数的上界，还要找最小值。

::: exercise {#ex-ma-jordan-radius title="算出二阶若尔当块的开伪谱"}
仍取 @ref(ex-ma-jordan-open) 中的 $J$。令 $r=\left\lvert z\right\rvert$，求 $zI-J$ 的两个奇异值之差与乘积，进而求开 $\varepsilon$-伪谱的半径。
:::

::: solution {fold="closed"}
记奇异值为 $s_1\ge s_2$。行列式的模给出 $s_1s_2=r^2$，Frobenius 范数的平方给出 $s_1^2+s_2^2=2r^2+1$。相减得到 $\left(s_1-s_2\right)^2=1$，故 $s_1=s_2+1$。

于是 $r^2=s_2\left(1+s_2\right)$，它随 $s_2\ge0$ 严格递增。条件 $s_2<\varepsilon$ 等价于

$$
\left\lvert z\right\rvert<\sqrt{\varepsilon\left(1+\varepsilon\right)}.
$$ {numbered=false}

开圆盘的半径严格大于 $\sqrt\varepsilon$。因此 $\pm\sqrt\varepsilon$ 这两个点都在开伪谱内，只是所需的最小扰动比改动左下角的那一个更小。
:::

@ref(ex-ma-96) 中的两个矩阵都有特征值 $-1,-2$。让某个特征值到达虚轴，正规矩阵至少需要范数为 $1$ 的扰动，另一个矩阵只需约 $0.0994$。下图以相同坐标尺度比较 $g\left(z\right)$ 的等值线。细看虚轴附近的轮廓时，应以最小奇异值的计算判定是否越界。

![同谱的对角矩阵与非正规矩阵的最小奇异值等值线，后者在扰动阈值为 0.1 和 0.5 时越过虚轴](../assets/figures/ma_pseudospectra.png) {#fig-ma-pseudo-levels caption="叉号标出特征值，竖虚线为虚轴。每条等值线朝向谱点的一侧满足严格不等式，等值线本身不计入相应的开伪谱。"}
