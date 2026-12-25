---
id: ch-mt-lebesgue-measurable
title: "勒贝格测度、可测函数与收敛模式"
---

# 勒贝格测度、可测函数与收敛模式

在上一章确立了抽象测度空间与 Carathéodory 扩张机制之后，本章转向实分析与概率论中最核心的具体测度——欧氏空间上的勒贝格测度，并围绕其上的可测函数与收敛理论展开系统研究[@stein-shakarchi-real; @folland-real]。我们将首先揭示勒贝格测度的几何不变性、零测集与康托尔集的微妙拓扑特性以及 Vitali 不可测集的存在性；随后建立可测函数的公理体系与简单函数逼近定理；最后全面梳理函数列的六种收敛模式，阐明叶戈罗夫定理、Riesz 子列定理及各类经典反例之间的内在逻辑。

## 勒贝格测度、零测集与不可测集 {#sec-mt-lebesgue-measure}

### 欧氏空间上的勒贝格测度及其不变性

对@ref(eq-mt-lebesgue-outer)定义的勒贝格外测度 $\lambda^*$ 应用 Carathéodory @ref(thm-mt-caratheodory)，所得可测集族 $\mathcal{L}\left(\RR\right) \coloneqq \mathcal{M}\left(\lambda^*\right)$ 称为实数轴上的勒贝格可测集族，其上的限制 $\lambda \coloneqq \lambda^*\big|_{\mathcal{L}\left(\RR\right)}$ 称为一维勒贝格测度（Lebesgue Measure）。类似地，在 $n$ 维欧氏空间 $\RR^n$ 中用可数个开长方体 $\displaystyle \prod_{i=1}^{n} \left(a_i, b_i\right)$ 覆盖子集并对其体积之和取下确界，即可构造 $n$ 维勒贝格外测度与 $n$ 维勒贝格测度 $\lambda^n$（此处上标 $n$ 表示空间维数而非测度值的幂次）。

对任意闭长方体，勒贝格测度精确还原初等几何中的长度、面积与体积：

$$
\lambda\left(\left[a, b\right]\right) = b - a, \qquad
  \lambda^n\left(\prod_{i=1}^{n} \left[a_i, b_i\right]\right) = \prod_{i=1}^{n} \left(b_i - a_i\right).
$$ {#eq-mt-lebesgue-box}

不仅如此，勒贝格测度具有良好的欧氏几何对称性。

::: proposition {#prop-mt-lebesgue-invariance title="勒贝格测度的平移不变性与线性变换缩放律"}
设 $A \in \mathcal{L}\left(\RR^n\right)$，$x_0 \in \RR^n$，且 $\mathbf{T} \colon \RR^n \to \RR^n$ 为可逆线性变换（对应非奇异矩阵 $\mathbf{T}$）。则平移集 $A + x_0$ 与线性像集 $\mathbf{T}A$ 均属于 $\mathcal{L}\left(\RR^n\right)$，且满足

$$
\lambda^n\left(A + x_0\right) = \lambda^n\left(A\right), \qquad
    \lambda^n\left(\mathbf{T}A\right) = \left\lvert \det \mathbf{T} \right\rvert \lambda^n\left(A\right).
$$ {#eq-mt-lebesgue-scaling}

  特别地，一维空间中对任意 $c \neq 0$ 与 $b \in \RR$ 有 $\lambda\left(cA + b\right) = \left\lvert c \right\rvert\lambda\left(A\right)$；在 $\RR^n$ 中任何正交变换（旋转或反射，满足 $\left\lvert \det \mathbf{T} \right\rvert = 1$）均保持勒贝格测度不变。
:::

### 零测集、康托尔集与几乎处处

::: definition {#def-mt-null-ae title="零测集与几乎处处"}
设 $\left(X, \mathcal{F}, \mu\right)$ 为测度空间。

1. 若可测集 $N \in \mathcal{F}$ 满足 $\mu\left(N\right) = 0$，则称 $N$ 为 $\mu$-零测集（Null Set）。
2. 若某性质 $P\left(x\right)$ 在某个零测集 $N$ 之外对一切 $x \in X \setminus N$ 均成立（即存在 $N \in \mathcal{F}$ 使 $\mu\left(N\right) = 0$ 且 $\left\{x \in X \mid P\left(x\right)\text{ 不成立}\right\} \subseteq N$），则称性质 $P$ 几乎处处（Almost Everywhere，简记 $\mu$-a.e. 或 a.e.）成立。在概率空间上，相应术语称为几乎必然（Almost Surely，简记 a.s.）。
:::

在实数轴上，任意单点集 $\left\{x\right\}$ 的勒贝格测度为零；由可数可加性，任意可数集（特别是全体有理数集 $\QQ$）均满足 $\lambda\left(\QQ\right) = 0$。尽管 $\QQ$ 在 $\RR$ 中稠密，其在测度意义下却微不足道，这揭示了拓扑意义下的“大小”与测度意义下的“大小”存在本质差异。更为深刻的是，零测集甚至不必是可数的。

::: example {#exa-mt-cantor-set title="标准康托尔集与胖康托尔集"}
从单位闭区间 $C_0 = \left[0, 1\right]$ 出发，每一步从当前剩余的每个闭区间中央删去开三分之一区间：第一步得 $C_1 = \left[0, 1/3\right] \cup \left[2/3, 1\right]$，第 $n$ 步剩余 $2^n$ 个互不相交、长度均为 $3^{-n}$ 的闭区间，其总长度为 $\lambda\left(C_n\right) = \left(2 / 3\right)^n$。标准康托尔集（Cantor Set）定义为嵌套闭集之交

$$
C \coloneqq \bigcap_{n=0}^{\infty} C_n.
$$ {#eq-mt-cantor}

  因 $\lambda\left(C_0\right) = 1 < \infty$，由测度的从上连续性得 $\displaystyle \lambda\left(C\right) = \lim_{n \to \infty} \left(2 / 3\right)^n = 0$。另一方面，$C$ 恰好由 $\left[0, 1\right]$ 中允许仅使用数字 $0$ 与 $2$ 作三进制展开的全部实数构成，与无限二进制序列空间 $\left\{0, 1\right\}^{\NN^+}$ 一一对应，故 $\left\lvert C \right\rvert = \left\lvert \RR \right\rvert$ 为不可数集。

  若改在第 $n$ 步从剩余的 $2^{n-1}$ 个闭区间中各删去长度为 $4^{-n}$ 的中央开区间，则全部被删开区间的总长度为 $\displaystyle \sum_{n=1}^{\infty} 2^{n-1} 4^{-n} = 1 / 2$，所得极限集 $S$（胖康托尔集，Fat Cantor Set）仍是闭集且无处稠密（不含任何非退化区间），但其勒贝格测度却为 $\lambda\left(S\right) = 1 / 2 > 0$。
:::

### 完备测度、包含层级与 Vitali 不可测集

::: definition {#def-mt-complete-measure title="完备测度空间"}
若测度空间 $\left(X, \mathcal{F}, \mu\right)$ 中任意零测集的一切子集仍属于 $\mathcal{F}$（从而测度必为零），即 $N \in \mathcal{F}$、$\mu\left(N\right) = 0$ 且 $A \subseteq N \implies A \in \mathcal{F}$，则称 $\left(X, \mathcal{F}, \mu\right)$ 为完备测度空间（Complete Measure Space）。
:::

对任意非完备测度空间 $\left(X, \mathcal{F}, \mu\right)$，可构造其完备化（Completion）$\left(X, \overline{\mathcal{F}}, \overline{\mu}\right)$：令 $\overline{\mathcal{F}}$ 由一切形如 $A \cup Z$ 的集合构成，其中 $A \in \mathcal{F}$ 且 $Z$ 为某个 $\mu$-零测集 $N$ 的子集，并定义 $\overline{\mu}\left(A \cup Z\right) \coloneqq \mu\left(A\right)$。由 Carathéodory 定理知 $\left(\RR, \mathcal{L}\left(\RR\right), \lambda\right)$ 天然完备，且恰好是 Borel 长度测度空间 $\left(\RR, \mathcal{B}\left(\RR\right), \lambda\big|_{\mathcal{B}\left(\RR\right)}\right)$ 的完备化。

在实数轴上，Borel 集族、勒贝格可测集族与幂集之间构成严格的真包含链：

$$
\mathcal{B}\left(\RR\right) \subsetneq \mathcal{L}\left(\RR\right) \subsetneq \mathcal{P}\left(\RR\right).
$$ {#eq-mt-sigma-chain}

第一个真包含可由基数比较直接见证：标准康托尔集 $C$ 具有连续统基数 $\mathfrak{c}$，故其子集总数为 $2^{\mathfrak{c}}$，且由 $\lambda\left(C\right) = 0$ 与完备性知 $C$ 的一切子集皆属于 $\mathcal{L}\left(\RR\right)$；然而可证明 $\left\lvert \mathcal{B}\left(\RR\right) \right\rvert = \mathfrak{c} < 2^{\mathfrak{c}}$，因此必存在属于 $\mathcal{L}\left(\RR\right) \setminus \mathcal{B}\left(\RR\right)$ 的集合，这也同时证明了 Borel 长度测度并不完备。第二个真包含则由著名的 Vitali 不可测集确立。

::: theorem {#thm-mt-vitali title="Vitali 不可测集的存在性"}
在承认选择公理（Axiom of Choice）的前提下，存在子集 $V \subseteq \left[0, 1\right]$ 不属于 $\mathcal{L}\left(\RR\right)$。因而不存在定义在 $\mathcal{P}\left(\RR\right)$ 上、同时满足可数可加性、平移不变性与 $\mu\left(\left[0, 1\right]\right) = 1$ 的测度。
:::

::: proof
在 $\left[0, 1\right]$ 上定义等价关系：$x \sim y \iff x - y \in \QQ$。依据选择公理，从每个等价类中恰好选取一个代表元，组成 Vitali 集 $V \subseteq \left[0, 1\right]$。考察可数有理平移族 $\left\{V + q \mid q \in \QQ \cap \left[-1, 1\right]\right\}$：

1. 两两不交：若 $z \in \left(V + q_1\right) \cap \left(V + q_2\right)$，则存在 $v_1, v_2 \in V$ 使 $v_1 + q_1 = v_2 + q_2$，于是 $v_1 - v_2 = q_2 - q_1 \in \QQ$，即 $v_1 \sim v_2$；由代表元唯一性得 $v_1 = v_2$，从而 $q_1 = q_2$。

2. 夹逼包含：对任意 $x \in \left[0, 1\right]$，设其所在等价类在 $V$ 中的代表元为 $v \in \left[0, 1\right]$，则 $q \coloneqq x - v \in \QQ \cap \left[-1, 1\right]$ 且 $x \in V + q$；另一方面 $V \subseteq \left[0, 1\right]$ 与 $q \in \left[-1, 1\right]$ 蕴含 $V + q \subseteq \left[-1, 2\right]$。故有

$$
\left[0, 1\right] \subseteq \bigsqcup_{q \in \QQ \cap \left[-1, 1\right]} \left(V + q\right) \subseteq \left[-1, 2\right].
$$ {numbered=false}

  反设 $V \in \mathcal{L}\left(\RR\right)$。由平移不变性、可数可加性与单调性得

$$
1 \leq \sum_{q \in \QQ \cap \left[-1, 1\right]} \lambda\left(V + q\right) = \sum_{q \in \QQ \cap \left[-1, 1\right]} \lambda\left(V\right) \leq 3.
$$ {numbered=false}

  然而可数无穷个相同非负数之和只能为 $0$（当 $\lambda\left(V\right) = 0$ 时）或 $+\infty$（当 $\lambda\left(V\right) > 0$ 时），绝不可能落入区间 $\left[1, 3\right]$，矛盾。故 $V \notin \mathcal{L}\left(\RR\right)$。
:::

## 可测函数与简单函数逼近 {#sec-mt-measurable-functions}

### 可测函数的定义与等价刻画

正如拓扑学研究保持开集原像的连续映射，测度论研究保持可测集原像的可测映射。

::: definition {#def-mt-measurable-fn title="可测函数"}
设 $\left(X, \mathcal{F}\right)$ 与 $\left(Y, \mathcal{G}\right)$ 为两个可测空间。映射 $f \colon X \to Y$ 称为 $\mathcal{F} / \mathcal{G}$-可测函数（Measurable Function），如果对任意 $B \in \mathcal{G}$，其原像均属于 $\mathcal{F}$：

$$
f^{-1}\left(B\right) \coloneqq \left\{x \in X \mid f\left(x\right) \in B\right\} \in \mathcal{F}, \qquad \forall B \in \mathcal{G}.
$$ {#eq-mt-measurable-fn}

  当 $Y = \RR$ 且 $\mathcal{G} = \mathcal{B}\left(\RR\right)$ 时，简称 $f$ 为实值可测函数；当 $Y = \overline{\RR} \coloneqq \left[-\infty, +\infty\right]$ 时，配备由 $\mathcal{B}\left(\RR\right)$ 及单点 $\left\{+\infty\right\}, \left\{-\infty\right\}$ 生成的 Borel $\sigma$-代数 $\mathcal{B}\left(\overline{\RR}\right)$。特别地，从 $\left(\RR, \mathcal{B}\left(\RR\right)\right)$ 到 $\left(\RR, \mathcal{B}\left(\RR\right)\right)$ 的可测函数称为 Borel 可测函数，从 $\left(\RR, \mathcal{L}\left(\RR\right)\right)$ 到 $\left(\RR, \mathcal{B}\left(\RR\right)\right)$ 的可测函数称为 Lebesgue 可测函数。
:::

由于原像运算 $f^{-1}$ 保持任意并、交与补集，因此集合族 $\left\{B \subseteq Y \mid f^{-1}\left(B\right) \in \mathcal{F}\right\}$ 天然构成 $Y$ 上的 $\sigma$-代数。由此立即得出实用判据：若 $\mathcal{G} = \sigma\left(\mathcal{C}\right)$，则 $f$ 是 $\mathcal{F} / \mathcal{G}$-可测的当且仅当对一切 $C \in \mathcal{C}$ 有 $f^{-1}\left(C\right) \in \mathcal{F}$。结合@ref(eq-mt-borel-generators)，广义实值函数 $f \colon X \to \overline{\RR}$ 可测当且仅当以下四个条件之一对一切 $a \in \RR$ 成立：

$$
\left\{f > a\right\} \in \mathcal{F}, \quad
  \left\{f \geq a\right\} \in \mathcal{F}, \quad
  \left\{f < a\right\} \in \mathcal{F}, \quad
  \left\{f \leq a\right\} \in \mathcal{F}.
$$ {#eq-mt-measurable-equiv}

特别地，所有实值连续函数以及单调函数均为 Borel 可测函数（从而也是 Lebesgue 可测函数）；反之，可测函数不必连续，例如有理数指示函数 $\mathbf{1}_{\QQ}$ 处处不连续却为 Borel 可测函数。

### 指示函数、简单函数与逼近定理

对任意子集 $A \subseteq X$，其指示函数（Indicator Function）定义为

$$
\mathbf{1}_{A}\left(x\right) \coloneqq \begin{cases} 1, & x \in A, \\ 0, & x \notin A. \end{cases}
$$ {#eq-mt-indicator}

显然 $\mathbf{1}_{A}$ 可测当且仅当 $A \in \mathcal{F}$。仅取有限个互异实数值的可测函数称为简单函数（Simple Function），它可以写成规范表示

$$
\phi\left(x\right) = \sum_{i=1}^{n} a_i \mathbf{1}_{A_i}\left(x\right),
$$ {#eq-mt-simple-fn}

其中 $a_1, \dots, a_n \in \RR$，$A_1, \dots, A_n \in \mathcal{F}$ 两两互不相交且 $\bigsqcup_{i=1}^{n} A_i = X$。简单函数是连接集合测度与一般函数积分的桥梁，其核心价值由下述逼近定理奠定[@folland-real; @stein-shakarchi-real]。

::: theorem {#thm-mt-simple-approx title="简单函数逼近定理"}
设 $f \colon X \to \left[0, +\infty\right]$ 是非负可测函数，则存在一列非负简单函数 $\left\{\phi_n\right\}_{n=1}^{\infty}$ 满足

$$
0 \leq \phi_1 \leq \phi_2 \leq \dots \leq f, \qquad \lim_{n \to \infty} \phi_n\left(x\right) = f\left(x\right)\quad \forall x \in X.
$$ {#eq-mt-simple-approx}

  此外，若 $f$ 在 $X$ 上有界，则 $\phi_n$ 一致收敛于 $f$。
:::

::: proof
对每个正整数 $n \geq 1$，将值域 $\left[0, n\right)$ 按步长 $2^{-n}$ 均匀剖分为 $n 2^n$ 个二进半开区间，令

$$
\phi_n\left(x\right) \coloneqq \sum_{k=0}^{n 2^n - 1} \frac{k}{2^n} \mathbf{1}_{\left\{k 2^{-n} \leq f < \left(k + 1\right) 2^{-n}\right\}}\left(x\right) + n \mathbf{1}_{\left\{f \geq n\right\}}\left(x\right).
$$ {numbered=false}

  每个系数对应的集合均属于 $\mathcal{F}$ 且两两不交，故 $\phi_n$ 为非负简单函数，且明显满足 $0 \leq \phi_n \leq f$。因第 $n + 1$ 步的二进网格是第 $n$ 步的精细二分且截断阈值从 $n$ 提升至 $n + 1$，直接逐区间检验可得 $\phi_n\left(x\right) \leq \phi_{n+1}\left(x\right)$。当 $f\left(x\right) < \infty$ 时，一旦 $n > f\left(x\right)$ 便有 $0 \leq f\left(x\right) - \phi_n\left(x\right) < 2^{-n} \to 0$；当 $f\left(x\right) = +\infty$ 时，$\phi_n\left(x\right) = n \to +\infty$。若 $0 \leq f\left(x\right) \leq M < \infty$，则对一切 $n > M$ 有 $\sup_{x \in X} \left\lvert f\left(x\right) - \phi_n\left(x\right) \right\rvert \leq 2^{-n} \to 0$，即一致收敛。
:::

### 可测函数的运算与极限封闭性

可测函数类对常见代数运算与可数极限运算均保持封闭，这正是勒贝格理论远胜于连续函数与黎曼可积函数之处。

::: proposition {#prop-mt-measurable-closure title="可测函数的代数与极限封闭性"}
设 $f, g$ 为 $\left(X, \mathcal{F}\right)$ 上的有限实值可测函数，$\left\{f_n\right\}_{n=1}^{\infty}$ 为广义实值可测函数列。则：

1. $f + g$、$f - g$、$fg$、$\left\lvert f \right\rvert$、$\max\left(f, g\right)$、$\min\left(f, g\right)$ 及正负部 $f^+ \coloneqq \max\left(f, 0\right)$、$f^- \coloneqq \max\left(-f, 0\right)$ 均是可测函数；在 $\left\{g \neq 0\right\}$ 上，$f / g$ 亦为可测函数；
2. 若 $h \colon \RR \to \RR$ 为 Borel 可测函数（特别地，连续函数），则复合函数 $h \circ f$ 可测；
3. $\sup_n f_n$、$\inf_n f_n$、$\displaystyle \limsup_{n \to \infty} f_n$ 与 $\displaystyle \liminf_{n \to \infty} f_n$ 均为广义实值可测函数；特别地，若 $f_n \to f$ 逐点成立，则极限函数 $f$ 可测，且收敛域 $\displaystyle \left\{x \in X \mid \lim_{n \to \infty} f_n\left(x\right)\text{ 存在且有限}\right\} \in \mathcal{F}$。
:::

::: proof
对 (1)，利用有理数稠密性有 $\displaystyle \left\{f + g > a\right\} = \bigcup_{q \in \QQ} \left(\left\{f > q\right\} \cap \left\{g > a - q\right\}\right) \in \mathcal{F}$，故 $f + g$ 可测；因 $f^2$ 可测，由极化恒等式 $fg = \left(\left(f + g\right)^2 - \left(f - g\right)^2\right) / 4$ 知 $fg$ 可测。(2) 直接源于 $\left(h \circ f\right)^{-1}\left(B\right) = f^{-1}\left(h^{-1}\left(B\right)\right) \in \mathcal{F}$。(3) 由 $\displaystyle \left\{\sup_n f_n > a\right\} = \bigcup_{n=1}^{\infty} \left\{f_n > a\right\} \in \mathcal{F}$ 与 $\displaystyle \left\{\inf_n f_n < a\right\} = \bigcup_{n=1}^{\infty} \left\{f_n < a\right\} \in \mathcal{F}$ 推得上下确界可测，再依据 $\displaystyle \limsup_n f_n = \inf_{m \geq 1} \sup_{n \geq m} f_n$ 与 $\displaystyle \liminf_n f_n = \sup_{m \geq 1} \inf_{n \geq m} f_n$ 即得上下极限可测。
:::

此外，若 $f \colon X \to \RR$ 为任意函数，由 $f$ 生成的 $\sigma$-代数定义为 $\sigma\left(f\right) \coloneqq \left\{f^{-1}\left(B\right) \mid B \in \mathcal{B}\left(\RR\right)\right\}$。著名的 Doob–Dynkin 引理指出：实值函数 $g \colon X \to \RR$ 关于 $\sigma\left(f\right)$ 可测当且仅当存在 Borel 可测函数 $h \colon \RR \to \RR$ 使得 $g = h \circ f$（证明可先对简单函数成立，再借@ref(thm-mt-simple-approx) 推广）。该引理在概率论中确保条件期望 $\EE\left[Y \mid \sigma\left(X\right)\right]$ 必可表示为随机变量 $X$ 的某个 Borel 函数 $h\left(X\right)$。

## 函数列的收敛模式及其蕴含关系 {#sec-mt-convergence-modes}

### 六种基本收敛模式

在测度空间 $\left(X, \mathcal{F}, \mu\right)$ 上，实值可测函数列 $\left\{f_n\right\}_{n=1}^{\infty}$ 逼近可测函数 $f$ 的方式远不止微积分中的逐点收敛与一致收敛。依据考察误差的角度不同，形成六种基本收敛模式：

1. 逐点收敛（Pointwise Convergence）：对一切 $x \in X$，均有 $\displaystyle \lim_{n \to \infty} f_n\left(x\right) = f\left(x\right)$；

2. 一致收敛（Uniform Convergence）：$\displaystyle \lim_{n \to \infty} \sup_{x \in X} \left\lvert f_n\left(x\right) - f\left(x\right) \right\rvert = 0$；

3. 几乎处处收敛（Almost Everywhere Convergence，记为 $f_n \xrightarrow{\text{a.e.}} f$）：存在零测集 $N \in \mathcal{F}$ 使得对一切 $x \in X \setminus N$ 有 $f_n\left(x\right) \to f\left(x\right)$；

4. 几乎一致收敛（Almost Uniform Convergence，记为 $f_n \xrightarrow{\text{a.u.}} f$）：对任意 $\varepsilon > 0$，存在可测集 $E \in \mathcal{F}$ 满足 $\mu\left(E\right) < \varepsilon$，且 $f_n$ 在 $X \setminus E$ 上一致收敛于 $f$；

5. 依测度收敛（Convergence in Measure，记为 $f_n \xrightarrow{\mu} f$）：对任意 $\varepsilon > 0$，

$$
\lim_{n \to \infty} \mu\bigl(\left\{x \in X \mid \left\lvert f_n\left(x\right) - f\left(x\right) \right\rvert > \varepsilon\right\}\bigr) = 0;
$$ {#eq-mt-conv-measure}

  在概率空间上即依概率收敛（Convergence in Probability，记为 $X_n \xrightarrow{\PP} X$）；

6. $L^p$ 收敛（$1 \leq p < \infty$，记为 $f_n \xrightarrow{L^p} f$）：

$$
\lim_{n \to \infty} \int_X \left\lvert f_n - f \right\rvert^p \dif\mu = 0,
$$ {#eq-mt-conv-lp}

  其中 $p = 1$ 称 $L^1$ 收敛，$p = 2$ 称 $L^2$ 收敛或均方收敛（Mean Square Convergence）。

### 叶戈罗夫定理与 Riesz 子列定理

有限测度空间将几乎处处收敛与几乎一致收敛紧密相连，而依测度收敛虽弱于几乎处处收敛，却总能提取出几乎处处收敛的子列[@folland-real; @billingsley-pm]。

::: theorem {#thm-mt-egorov title="叶戈罗夫定理（Egorov's Theorem）"}
设 $\left(X, \mathcal{F}, \mu\right)$ 为有限测度空间（$\mu\left(X\right) < \infty$），$\left\{f_n\right\}$ 与 $f$ 均为有限实值可测函数。若 $f_n \xrightarrow{\text{a.e.}} f$，则 $f_n$ 几乎一致收敛于 $f$。
:::

::: proof
不失一般性，可先在零测例外集上修改函数使 $f_n \to f$ 处处成立。对任意正整数 $k, m \geq 1$，定义递增误差尾集

$$
E_{m, k} \coloneqq \bigcup_{n=m}^{\infty} \left\{x \in X \mid \left\lvert f_n\left(x\right) - f\left(x\right) \right\rvert \geq \frac{1}{k}\right\}.
$$ {numbered=false}

  固定 $k$，当 $m$ 增大时 $E_{m, k}$ 单调递减，且由逐点收敛知 $\displaystyle \bigcap_{m=1}^{\infty} E_{m, k} = \varnothing$。因 $\mu\left(X\right) < \infty$，由测度的从上连续性（@ref(thm-mt-measure-continuity)）得 $\displaystyle \lim_{m \to \infty} \mu\left(E_{m, k}\right) = 0$。故对给定 $\varepsilon > 0$，对每个 $k \geq 1$ 可选出 $m_k$ 使得 $\mu\left(E_{m_k, k}\right) < \varepsilon 2^{-k}$。令 $\displaystyle E \coloneqq \bigcup_{k=1}^{\infty} E_{m_k, k}$，则由可数次可加性有 $\displaystyle \mu\left(E\right) \leq \sum_{k=1}^{\infty} \varepsilon 2^{-k} = \varepsilon$。而对任意 $k$ 与一切 $x \in X \setminus E \subseteq X \setminus E_{m_k, k}$，只要 $n \geq m_k$ 便有 $\left\lvert f_n\left(x\right) - f\left(x\right) \right\rvert < 1 / k$，证得 $f_n$ 在 $X \setminus E$ 上一致收敛于 $f$。
:::

::: theorem {#thm-mt-riesz-subseq title="Riesz 子列定理与 Markov 蕴含"}
设 $\left\{f_n\right\}$ 与 $f$ 为测度空间 $\left(X, \mathcal{F}, \mu\right)$ 上的实值可测函数。

1. （Markov 蕴含）对任意 $1 \leq p < \infty$ 与 $\varepsilon > 0$，有广义 Markov 不等式

$$
\mu\bigl(\left\{\left\lvert f_n - f \right\rvert > \varepsilon\right\}\bigr) \leq \frac{1}{\varepsilon^p} \int_X \left\lvert f_n - f \right\rvert^p \dif\mu,
$$ {#eq-mt-markov-lp}

因而 $f_n \xrightarrow{L^p} f$ 必然蕴含 $f_n \xrightarrow{\mu} f$。

2. （Riesz 定理）若 $f_n \xrightarrow{\mu} f$，则存在子列 $\left\{f_{n_k}\right\}_{k=1}^{\infty}$ 使得 $f_{n_k} \xrightarrow{\text{a.e.}} f$（且几乎一致收敛于 $f$）。
:::

::: proof
(1) 在集合 $A_\varepsilon = \left\{\left\lvert f_n - f \right\rvert > \varepsilon\right\}$ 上有 $\varepsilon^p \mathbf{1}_{A_\varepsilon} \leq \left\lvert f_n - f \right\rvert^p$，两边积分即得 @ref(eq-mt-markov-lp)(具体积分性质见@ref(ch-mt-integration))。(2) 依测度收敛保证了可严格递增选取指标 $n_k$ 使得 $E_k \coloneqq \left\{\left\lvert f_{n_k} - f \right\rvert > 2^{-k}\right\}$ 满足 $\mu\left(E_k\right) < 2^{-k}$。记 $\displaystyle N \coloneqq \limsup_{k \to \infty} E_k = \bigcap_{m=1}^{\infty} \bigcup_{k=m}^{\infty} E_k$，对任意 $m$ 有 $\displaystyle \mu\left(N\right) \leq \sum_{k=m}^{\infty} \mu\left(E_k\right) < 2^{1-m} \to 0$，故 $\mu\left(N\right) = 0$。对任意 $x \notin N$，存在 $m$ 使一切 $k \geq m$ 满足 $\left\lvert f_{n_k}\left(x\right) - f\left(x\right) \right\rvert \leq 2^{-k} \to 0$，即 $f_{n_k} \xrightarrow{\text{a.e.}} f$；且去掉测度任意小的尾并 $\displaystyle \bigcup_{k=m}^{\infty} E_k$ 后一致收敛，故亦几乎一致收敛。
:::

### 蕴含关系网络与经典反例剖析

@ref(fig-mt-conv-graph) 直观展示了六种收敛模式之间的蕴含关系，其中实线箭头表示在任意测度空间上无条件成立的蕴含，虚线箭头表示需要附加额外条件（如有限测度空间、提取子列或一致可积控制）才能成立的蕴含。

![函数列收敛模式之间的蕴含关系（实线表示一般成立，虚线表示需附加条件）](../assets/figures/fig-mt-conv-graph.svg) {#fig-mt-conv-graph caption="函数列收敛模式之间的蕴含关系（实线表示一般成立，虚线表示需附加条件）"}

理解@ref(fig-mt-conv-graph) 中缺失的反向箭头，最有效的方法是掌握测度论中的四组核心反例（@ref(tab-mt-conv-counterexamples)）：

1. 幂函数列 $f_n\left(x\right) = x^n$（$x \in \left[0, 1\right]$）：逐点收敛于 $\mathbf{1}_{\left\{1\right\}}$，且 a.e.、依测度与 $L^p$（$1 \leq p < \infty$）收敛，但由于在 $x = 1$ 附近存在持续峰值，故既不一致收敛也不在 $L^\infty$ 中收敛；
2. 尖峰函数列 $f_n\left(x\right) = n \mathbf{1}_{\left(0, 1 / n\right)}\left(x\right)$（$x \in \left[0, 1\right]$）：处处收敛于 $0$，从而 a.e.、几乎一致且依测度收敛于 $0$，但 $\displaystyle \int_0^1 f_n \dif\lambda = 1 \not\to 0$，故不在 $L^1$（或任何 $L^p$）中收敛；
3. 平移逃逸函数列 $f_n\left(x\right) = \mathbf{1}_{\left[n, n + 1\right)}\left(x\right)$（$x \in \RR$）：处处收敛于 $0$，但在无限测度空间 $\RR$ 上 $\lambda\left(\left\{\left\lvert f_n \right\rvert > 1 / 2\right\}\right) = 1 \not\to 0$，故既不依测度收敛也不几乎一致收敛，说明 Egorov 定理的有限测度条件不可或缺；
4. 打字机序列（Typewriter Sequence）：在 $\left[0, 1\right)$ 上依次枚举长度为 $2^{-k}$ 的全部二进子区间 $\bigl[(j - 1) 2^{-k}, j 2^{-k}\bigr)$（$1 \leq j \leq 2^k$，$k = 0, 1, 2, \dots$）的指示函数 $f_n$。由于第 $k$ 轮中每个函数的支撑测度为 $2^{-k} \to 0$，故 $f_n$ 同时依测度且对一切 $1 \leq p < \infty$ 在 $L^p$ 中收敛于 $0$；但对 $\left[0, 1\right)$ 中每一点 $x$，每轮扫描都恰好有一次覆盖 $x$ 且其余时刻为 $0$，故 $\displaystyle \limsup_n f_n\left(x\right) = 1$ 而 $\displaystyle \liminf_n f_n\left(x\right) = 0$，该函数列在任何一点皆不逐点收敛。

::: table {#tab-mt-conv-counterexamples caption="四大经典反例函数列的收敛行为对比（极限函数均为 $0$ 或 $\\mathbf{1}_{\\left\\{1\\right\\}}$）"}
| **函数列（定义域）** | **逐点** | **一致** | **几乎处处** | **几乎一致** | **依测度** | **$L^1$ 收敛** |
| --- | --- | --- | --- | --- | --- | --- |
| $x^n$（$\left[0, 1\right]$） | 是 | 否 | 是 | 是 | 是 | 是 |
| $n \mathbf{1}_{\left(0, 1 / n\right)}$（$\left[0, 1\right]$） | 是 | 否 | 是 | 是 | 是 | 否 |
| $\mathbf{1}_{\left[n, n + 1\right)}$（$\RR$） | 是 | 否 | 是 | 否 | 否 | 否 |
| 打字机序列（$\left[0, 1\right)$） | 否 | 否 | 否 | 否 | 是 | 是 |
:::
