---
id: ch-ma-products-equations-num
title: "矩阵乘积与矩阵方程"
---

# 矩阵乘积与矩阵方程

矩阵乘法、逐项相乘和克罗内克积各自保留哪些结构？先区分三种乘法，再把矩阵方程改写成向量方程 [@horn-johnson-matrix; @golub-vanloan]。求解误差与算法选择见 @ref(math-numerical-analysis::sec-ma-numerical-la, text="数值分析")。

## 矩阵乘积、向量化与矩阵方程 {#sec-ma-products-equations}

### Hadamard 积、Kronecker 积与矩阵向量化

除代表线性映射复合的普通矩阵乘法 $\mathbf{A}\mathbf{B}$ 外，矩阵分析广泛使用另外三种结构化乘积：逐元素相乘的 Hadamard 积 $\left(\mathbf{A} \circ \mathbf{B}\right)_{ij} \coloneqq a_{ij} b_{ij}$、按分块张量扩张的 Kronecker 积 $\mathbf{A} \otimes \mathbf{B}$，以及对具有相同列数的矩阵按对应列逐一作 Kronecker 积的 Khatri–Rao 积 $\mathbf{A} \odot \mathbf{B} \coloneqq \left[\mathbf{a}_1 \otimes \mathbf{b}_1, \dots, \mathbf{a}_k \otimes \mathbf{b}_k\right]$。

对于 Hadamard 积，半正定性在逐元素乘法下奇迹般地保持封闭，这就是在核函数构造、协方差建模与相关矩阵分析中极为重要的 Schur 乘积定理。

::: theorem {#thm-ma-schur-prod title="Schur 乘积定理"}
若 $\mathbf{A}, \mathbf{B} \in \CC^{n \times n}$ 均为埃尔米特半正定矩阵（$\mathbf{A} \succeq \mathbf{0},\; \mathbf{B} \succeq \mathbf{0}$），则其 Hadamard 积亦半正定：

$$
\mathbf{A} \circ \mathbf{B} \succeq \mathbf{0}.
$$ {#eq-ma-schur-prod}

  若进一步 $\mathbf{A} \succ \mathbf{0}$ 且 $\mathbf{B}$ 的所有对角元严格为正，则 $\mathbf{A} \circ \mathbf{B} \succ \mathbf{0}$。
:::

::: proof
由半正定矩阵的谱分解，可写出 $\displaystyle \mathbf{A} = \sum_{p=1}^{r} \mathbf{u}_p\mathbf{u}_p^{\mathrm{H}}$ 与 $\displaystyle \mathbf{B} = \sum_{q=1}^{s} \mathbf{v}_q\mathbf{v}_q^{\mathrm{H}}$。对任意向量 $\mathbf{x} \in \CC^n$，直接展开二次型得

$$
\begin{aligned}
\mathbf{x}^{\mathrm{H}}\left(\mathbf{A} \circ \mathbf{B}\right)\mathbf{x} &= \sum_{p=1}^{r}\sum_{q=1}^{s} \sum_{i,j=1}^{n} \overline{x_i} \left(u_{pi}\overline{u_{pj}}\right)\left(v_{qi}\overline{v_{qj}}\right) x_j \\
  &= \sum_{p=1}^{r}\sum_{q=1}^{s} \left\lvert \sum_{i=1}^{n} \overline{x_i} u_{pi} v_{qi} \right\rvert^2 \\
  &\geq 0,
\end{aligned}
$$ {numbered=false}

  故 $\mathbf{A} \circ \mathbf{B} \succeq \mathbf{0}$。另一种视角是注意到 $\mathbf{A} \circ \mathbf{B}$ 恰为半正定矩阵 $\mathbf{A} \otimes \mathbf{B}$ 的一个主子矩阵。
:::

对于 $\mathbf{A} \in \CC^{m \times n}$ 与 $\mathbf{B} \in \CC^{p \times q}$，Kronecker 积定义为 $mp \times nq$ 分块矩阵

$$
\mathbf{A} \otimes \mathbf{B} \coloneqq \begin{bmatrix}
    a_{11}\mathbf{B} & \cdots & a_{1n}\mathbf{B} \\
    \vdots & \ddots & \vdots \\
    a_{m1}\mathbf{B} & \cdots & a_{mn}\mathbf{B}
  \end{bmatrix}.
$$ {numbered=false}

记列优先向量化算子 $\vecop\left(\mathbf{X}\right)$ 为将矩阵 $\mathbf{X}$ 的各列从左至右依次堆叠所得的长列向量。Kronecker 积、Kronecker 和与向量化满足如下核心代数恒等式[@horn-johnson-matrix]。

::: proposition {#prop-ma-kronecker title="Kronecker 积、Kronecker 和与向量化恒等式"}
在各矩阵维数相容的前提下，成立：

1. 混合乘积律与共轭转置、求逆律：

$$
\left(\mathbf{A} \otimes \mathbf{B}\right)\left(\mathbf{C} \otimes \mathbf{D}\right) = \left(\mathbf{A}\mathbf{C}\right) \otimes \left(\mathbf{B}\mathbf{D}\right), \qquad
      \left(\mathbf{A} \otimes \mathbf{B}\right)^{\mathrm{H}} = \mathbf{A}^{\mathrm{H}} \otimes \mathbf{B}^{\mathrm{H}}, \qquad
      \left(\mathbf{A} \otimes \mathbf{B}\right)^{-1} = \mathbf{A}^{-1} \otimes \mathbf{B}^{-1}.
$$ {numbered=false}

2. 秩、行列式与谱：$\rank\left(\mathbf{A} \otimes \mathbf{B}\right) = \rank\left(\mathbf{A}\right)\rank\left(\mathbf{B}\right)$；若 $\mathbf{A} \in \CC^{n \times n}$、$\mathbf{B} \in \CC^{m \times m}$，则 $\det\left(\mathbf{A} \otimes \mathbf{B}\right) = \det\left(\mathbf{A}\right)^m \det\left(\mathbf{B}\right)^n$，且 $\mathbf{A} \otimes \mathbf{B}$ 的全部 $mn$ 个特征值为 $\lambda_i\left(\mathbf{A}\right)\lambda_j\left(\mathbf{B}\right)$（$1 \leq i \leq n,\; 1 \leq j \leq m$）。

3. 向量化基本恒等式与二次型表示：

$$
\vecop\left(\mathbf{A}\mathbf{X}\mathbf{B}\right) = \left(\mathbf{B}^{\mathsf{T}} \otimes \mathbf{A}\right)\vecop\left(\mathbf{X}\right), \qquad
      \tr\left(\mathbf{A}^{\mathsf{T}}\mathbf{B}\right) = \vecop\left(\mathbf{A}\right)^{\mathsf{T}}\vecop\left(\mathbf{B}\right),
$$ {#eq-ma-vec-id}

$$
\begin{aligned}
\mathbf{a}^{\mathsf{T}}\mathbf{X}\mathbf{B}\mathbf{X}^{\mathsf{T}}\mathbf{c} &= \vecop\left(\mathbf{X}\right)^{\mathsf{T}}\left(\mathbf{B}^{\mathsf{T}} \otimes \mathbf{c}\mathbf{a}^{\mathsf{T}}\right)\vecop\left(\mathbf{X}\right) \\
  &= \vecop\left(\mathbf{X}\right)^{\mathsf{T}}\left(\mathbf{B} \otimes \mathbf{a}\mathbf{c}^{\mathsf{T}}\right)\vecop\left(\mathbf{X}\right).
\end{aligned}
$$ {#eq-ma-vec-quad}

4. Kronecker 和：对 $n$ 阶方阵 $\mathbf{A}$ 与 $m$ 阶方阵 $\mathbf{B}$，定义 $\mathbf{A} \oplus \mathbf{B} \coloneqq \mathbf{A} \otimes \mathbf{I}_m + \mathbf{I}_n \otimes \mathbf{B}$。其全部特征值为 $\lambda_i\left(\mathbf{A}\right) + \lambda_j\left(\mathbf{B}\right)$，且矩阵指数满足可分离律 $\mathrm{e}^{\mathbf{A} \oplus \mathbf{B}} = \mathrm{e}^{\mathbf{A}} \otimes \mathrm{e}^{\mathbf{B}}$。
:::

::: proof
混合乘积律直接由分块乘法验证，由此立得求逆律。对谱性质，对 $\mathbf{A}, \mathbf{B}$ 分别作 Schur 分解 $\mathbf{A} = \mathbf{U}\mathbf{T}_1\mathbf{U}^{\mathrm{H}}$ 与 $\mathbf{B} = \mathbf{V}\mathbf{T}_2\mathbf{V}^{\mathrm{H}}$，则 $\left(\mathbf{U} \otimes \mathbf{V}\right)^{\mathrm{H}}\left(\mathbf{A} \otimes \mathbf{B}\right)\left(\mathbf{U} \otimes \mathbf{V}\right) = \mathbf{T}_1 \otimes \mathbf{T}_2$ 仍为上三角矩阵，读出其对角元即得特征值与行列式公式。同理，因 $\mathbf{A} \otimes \mathbf{I}_m$ 与 $\mathbf{I}_n \otimes \mathbf{B}$ 彼此交换，故 $\mathrm{e}^{\mathbf{A} \oplus \mathbf{B}} = \mathrm{e}^{\mathbf{A} \otimes \mathbf{I}_m}\mathrm{e}^{\mathbf{I}_n \otimes \mathbf{B}} = \left(\mathrm{e}^{\mathbf{A}} \otimes \mathbf{I}_m\right)\left(\mathbf{I}_n \otimes \mathrm{e}^{\mathbf{B}}\right) = \mathrm{e}^{\mathbf{A}} \otimes \mathrm{e}^{\mathbf{B}}$。向量化恒等@ref(eq-ma-vec-id)只需对 $\mathbf{X}$ 按列分块验证即可；对于@ref(eq-ma-vec-quad)，将标量改写为迹并连续运用@ref(eq-ma-vec-id)即得 $\mathbf{a}^{\mathsf{T}}\mathbf{X}\mathbf{B}\mathbf{X}^{\mathsf{T}}\mathbf{c} = \tr\left(\mathbf{X}^{\mathsf{T}}\left(\mathbf{c}\mathbf{a}^{\mathsf{T}}\right)\mathbf{X}\mathbf{B}\right) = \vecop\left(\mathbf{X}\right)^{\mathsf{T}}\vecop\left(\mathbf{c}\mathbf{a}^{\mathsf{T}}\mathbf{X}\mathbf{B}\right) = \vecop\left(\mathbf{X}\right)^{\mathsf{T}}\left(\mathbf{B}^{\mathsf{T}} \otimes \mathbf{c}\mathbf{a}^{\mathsf{T}}\right)\vecop\left(\mathbf{X}\right)$，对标量整体取转置即得第二等式。
:::

### Sylvester、Lyapunov、Riccati 方程与线性矩阵不等式

线性矩阵方程的标准形式是 Sylvester 方程：

$$
\mathbf{A}\mathbf{X} + \mathbf{X}\mathbf{B} = \mathbf{C},
$$ {#eq-ma-sylvester}

其中 $\mathbf{A} \in \CC^{m \times m}$、$\mathbf{B} \in \CC^{n \times n}$、$\mathbf{C} \in \CC^{m \times n}$ 已知，$\mathbf{X} \in \CC^{m \times n}$ 为未知矩阵。应用向量化恒等@ref(eq-ma-vec-id)，@ref(eq-ma-sylvester)等价于 $mn$ 阶普通线性方程组

$$
\left(\mathbf{I}_n \otimes \mathbf{A} + \mathbf{B}^{\mathsf{T}} \otimes \mathbf{I}_m\right)\vecop\left(\mathbf{X}\right) = \vecop\left(\mathbf{C}\right).
$$ {numbered=false}

系数矩阵恰为 Kronecker 和 $\mathbf{B}^{\mathsf{T}} \oplus \mathbf{A}$，其特征值为 $\lambda_i\left(\mathbf{A}\right) + \lambda_j\left(\mathbf{B}\right)$。由此立得著名的 Sylvester 唯一解判据：对任意右端矩阵 $\mathbf{C}$，方程 @ref(eq-ma-sylvester)存在唯一解，当且仅当 $\mathbf{A}$ 与 $-\mathbf{B}$ 没有公共特征值，即

$$
\sigma\left(\mathbf{A}\right) \cap \sigma\left(-\mathbf{B}\right) = \varnothing \iff \forall\,i, j,\quad \lambda_i\left(\mathbf{A}\right) + \lambda_j\left(\mathbf{B}\right) \neq 0.
$$ {#eq-ma-sylvester-cond}

更一般地，任意多项线性矩阵方程（Encapsulating Sum）$\displaystyle \sum_{k=1}^{L} \mathbf{A}_k \mathbf{X} \mathbf{B}_k = \mathbf{C}$ 经向量化后均化归为线性系统 $\displaystyle \left(\sum_{k=1}^{L} \mathbf{B}_k^{\mathsf{T}} \otimes \mathbf{A}_k\right)\vecop\left(\mathbf{X}\right) = \vecop\left(\mathbf{C}\right)$[@petersen-matrix-cookbook]。在实际数值求解中，直接求解 $mn$ 阶向量化方程组需 $O\left(m^3 n^3\right)$ 代价；标准 Bartels–Stewart 算法改用 Schur 分解将 $\mathbf{A}, \mathbf{B}$ 化为上三角（或实 Schur）形式后逐列回代，复杂度骤降至 $O\left(m^3 + n^3\right)$[@golub-vanloan]。

在控制理论与动力系统稳定性分析中，最重要的特例是 Lyapunov 方程。若实方阵 $\mathbf{A}$ 的所有特征值实部均严格小于零，称 $\mathbf{A}$ 为 Hurwitz 稳定矩阵。

::: example {#ex-ma-sylvester-entries title="两个对角矩阵如何决定每个未知量？"}
在 @ref(eq-ma-sylvester) 中取 $A=\operatorname{diag}(1,2)$、$B=\operatorname{diag}(3,4)$，令 $C$ 的四个元素均为 $1$。左乘按行缩放，右乘按列缩放，所以 $(a_{ii}+b_{jj})x_{ij}=1$。解为

$$
X=\begin{bmatrix}1/4&1/5\\1/5&1/6\end{bmatrix}.
$$ {numbered=false}

若改成 $b_{11}=-1$，左上角就要求 $0x_{11}=1$，方程无解。若再把 $c_{11}$ 改成零，该分量又可以任取，解不唯一。
:::

::: theorem {#thm-ma-lyapunov title="连续与离散时间 Lyapunov 稳定性定理"}
1. （连续时间）方阵 $\mathbf{A} \in \RR^{n \times n}$ 为 Hurwitz 稳定矩阵（即系统 $\dot{\mathbf{x}} = \mathbf{A}\mathbf{x}$ 渐近稳定），当且仅当对任意对称正定矩阵 $\mathbf{Q} \succ \mathbf{0}$，连续时间 Lyapunov 方程

$$
\mathbf{A}^{\mathsf{T}}\mathbf{P} + \mathbf{P}\mathbf{A} = -\mathbf{Q}
$$ {#eq-ma-lyap-cont}

存在唯一的对称正定解 $\mathbf{P} \succ \mathbf{0}$。此时该解具有显式积分表示 $\displaystyle \mathbf{P} = \int_{0}^{\infty} \mathrm{e}^{\mathbf{A}^{\mathsf{T}} t}\mathbf{Q}\mathrm{e}^{\mathbf{A}t}\dif t$。

2. （离散时间）方阵 $\mathbf{A} \in \RR^{n \times n}$ 满足 $\rho\left(\mathbf{A}\right) < 1$（即离散系统 $\mathbf{x}_{k+1} = \mathbf{A}\mathbf{x}_k$ 渐近稳定），当且仅当对任意 $\mathbf{Q} \succ \mathbf{0}$，离散时间 Lyapunov 方程（Stein 方程）

$$
\mathbf{A}^{\mathsf{T}}\mathbf{P}\mathbf{A} - \mathbf{P} = -\mathbf{Q}
$$ {#eq-ma-lyap-disc}

存在唯一的对称正定解 $\displaystyle \mathbf{P} = \sum_{k=0}^{\infty}\left(\mathbf{A}^{\mathsf{T}}\right)^k \mathbf{Q}\mathbf{A}^k \succ \mathbf{0}$。
:::

::: proof
以连续时间情形为例。若 $\mathbf{A}$ 为 Hurwitz 矩阵，则对一切 $i, j$ 有 $\operatorname{Re}\left(\lambda_i + \lambda_j\right) < 0$，故解唯一且积分 $\displaystyle \mathbf{P} = \int_{0}^{\infty}\mathrm{e}^{\mathbf{A}^{\mathsf{T}} t}\mathbf{Q}\mathrm{e}^{\mathbf{A}t}\dif t$ 绝对收敛；显然 $\mathbf{P} = \mathbf{P}^{\mathsf{T}} \succ \mathbf{0}$，且直接求导积分得

$$
\begin{aligned}
\mathbf{A}^{\mathsf{T}}\mathbf{P} + \mathbf{P}\mathbf{A} &= \int_{0}^{\infty} \frac{\mathrm{d} }{\mathrm{d} t}\left(\mathrm{e}^{\mathbf{A}^{\mathsf{T}} t}\mathbf{Q}\mathrm{e}^{\mathbf{A}t}\right)\dif t \\
  &= \left.\mathrm{e}^{\mathbf{A}^{\mathsf{T}} t}\mathbf{Q}\mathrm{e}^{\mathbf{A}t}\right\rvert_{0}^{\infty} \\
  &= -\mathbf{Q}.
\end{aligned}
$$ {numbered=false}

  反之，若存在 $\mathbf{P} \succ \mathbf{0}$ 满足@ref(eq-ma-lyap-cont)，则对 $\mathbf{A}$ 的任一复特征对 $\mathbf{A}\mathbf{v} = \lambda\mathbf{v}$（$\mathbf{v} \neq \mathbf{0}$），计算 $\mathbf{v}^{\mathrm{H}}\left(\mathbf{A}^{\mathsf{T}}\mathbf{P} + \mathbf{P}\mathbf{A}\right)\mathbf{v} = 2\operatorname{Re}\left(\lambda\right)\mathbf{v}^{\mathrm{H}}\mathbf{P}\mathbf{v} = -\mathbf{v}^{\mathrm{H}}\mathbf{Q}\mathbf{v} < 0$，由 $\mathbf{v}^{\mathrm{H}}\mathbf{P}\mathbf{v} > 0$ 立得 $\operatorname{Re}\left(\lambda\right) < 0$。从能量视角看，二次型 Lyapunov 函数 $V\left(\mathbf{x}\right) = \mathbf{x}^{\mathsf{T}}\mathbf{P}\mathbf{x}$ 沿轨迹的导数 $\dot{V}\left(\mathbf{x}\right) = -\mathbf{x}^{\mathsf{T}}\mathbf{Q}\mathbf{x} < 0$ 严格递减，保证状态渐近趋于原点。
:::

对于受控线性系统 $\dot{\mathbf{x}} = \mathbf{A}\mathbf{x} + \mathbf{B}\mathbf{u}$，最小化无限时域二次代价泛函 $\displaystyle J = \int_{0}^{\infty}\left(\mathbf{x}^{\mathsf{T}}\mathbf{Q}\mathbf{x} + \mathbf{u}^{\mathsf{T}}\mathbf{R}\mathbf{u}\right)\dif t$（$\mathbf{Q} \succeq \mathbf{0},\; \mathbf{R} \succ \mathbf{0}$）的线性二次型调节器（LQR）问题，归结为非线性矩阵二次方程——连续时间代数 Riccati 方程（Algebraic Riccati Equation，ARE）：

$$
\mathbf{A}^{\mathsf{T}}\mathbf{P} + \mathbf{P}\mathbf{A} - \mathbf{P}\mathbf{B}\mathbf{R}^{-1}\mathbf{B}^{\mathsf{T}}\mathbf{P} + \mathbf{Q} = \mathbf{0}.
$$ {#eq-ma-are}

在系统可稳定、可检测条件下，@ref(eq-ma-are)存在唯一的稳定化半正定解 $\mathbf{P}$，给出最优线性状态反馈律 $\mathbf{u}^* = -\mathbf{R}^{-1}\mathbf{B}^{\mathsf{T}}\mathbf{P}\mathbf{x}$。代数 Riccati 方程同时也是卡尔曼滤波稳态增益、HJB 方程与金融随机最优控制的核心方程。

进一步将矩阵等式放松为 Loewner 偏序约束，便得到线性矩阵不等式（Linear Matrix Inequality，LMI）：

$$
\mathbf{F}\left(\mathbf{x}\right) = \mathbf{F}_0 + \sum_{i=1}^{m} x_i \mathbf{F}_i \succeq \mathbf{0},
$$ {numbered=false}

其中 $\mathbf{F}_i$ 为给定埃尔米特矩阵。由于半正定锥是闭凸锥，LMI 可行集自动为凸集，使诸如鲁棒控制中的 Lyapunov 不等式 $\mathbf{A}^{\mathsf{T}}\mathbf{P} + \mathbf{P}\mathbf{A} \prec \mathbf{0},\; \mathbf{P} \succ \mathbf{0}$ 能通过半正定规划（SDP）内点法在多项式时间内高效求解。
