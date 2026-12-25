---
id: ch-dm-combinatorics
title: "组合计数、递推关系与生成函数"
---

# 组合计数、递推关系与生成函数

组合数学（Combinatorics）研究离散对象的存在性、构造与精确计数，是算法复杂度分析、离散概率论与统计物理配分函数计算的核心工具[@rosen-dm; @graham-knuth-patashnik]。本章依次建立基本计数法则与鸽巢原理、可重复排列组合与二项恒等式、线性递推方程与主定理，以及生成函数、错位排列与卡特兰数。

## 基本计数法则、鸽巢原理与广义排列组合 {#sec-dm-counting}

### 鸽巢原理与拉姆齐数

在加法原理、乘法原理与除法原理之上，最简洁却威力惊人的存在性工具是狄利克雷提出的鸽巢原理。

::: theorem {#thm-dm-pigeonhole title="广义鸽巢原理（Generalized Pigeonhole Principle）"}
若将 $N$ 个物体放入 $k$ 个盒子中，则至少存在一个盒子包含不少于 $\left\lceil N / k \right\rceil$ 个物体。特别地，当 $N > k$ 时，至少有一个盒子包含至少 $2$ 个物体。
:::

::: example {#exa-dm-ramsey-r33 title="鸽巢原理与拉姆齐定理 $R\\left(3, 3\\right) = 6$"}
在任意 $6$ 人的聚会中，必存在 $3$ 人两两相互认识，或存在 $3$ 人两两互不认识（等价于对完全图 $K_6$ 的每条边红蓝二染色必出现同色三角形）[@rosen-dm]。任取一顶点 $v$，其关联的 $5$ 条边涂红或蓝；由@ref(thm-dm-pigeonhole)，至少有 $\left\lceil 5 / 2 \right\rceil = 3$ 条边同色，不妨设为红色，连接顶点 $u_1, u_2, u_3$。若 $u_1, u_2, u_3$ 之间任意一对有红边相连，则与 $v$ 构成红色三角形；否则 $u_1, u_2, u_3$ 之间全为蓝边，构成蓝色三角形。反之 $K_5$ 可用五边形红边与五角星蓝边避免同色三角形，故拉姆齐数 $R\left(3, 3\right) = 6$。
:::

### 排列、组合、隔板法与二项式恒等式

按是否允许重复、是否区分次序，从 $n$ 类元素中选取 $r$ 个对象的四种基本计数模型汇总于@ref(tab-dm-counting-models)。

::: table {#tab-dm-counting-models caption="四类基本排列与组合计数模型对比"}
| **是否允许重复** | **有序（排列）** | **无序（组合）** |
| --- | --- | --- |
| 不允许重复 | $\displaystyle P\left(n, r\right) = \frac{n!}{\left(n - r\right)!}$ | $\displaystyle C\left(n, r\right) = \binom{n}{r} = \frac{n!}{r!\left(n - r\right)!}$ |
| 允许重复 | $n^r$ | $\displaystyle \binom{n + r - 1}{r} = \binom{n + r - 1}{n - 1}$ |
:::

其中「允许重复的无序组合」等价于经典**隔板法（Stars and Bars）**：不定方程 $x_1 + x_2 + \dots + x_n = r$ 的非负整数解个数恰为将 $r$ 个无区别球与 $n - 1$ 块隔板排成一列的方法数 $\binom{n + r - 1}{r}$（若要求正整数解，则先各分 $1$ 个，方法数为 $\binom{r - 1}{n - 1}$）。若共有 $n$ 个物体，其中包含 $k$ 种互异类型，第 $i$ 类有 $n_i$ 个不可区分的物体（$\displaystyle \sum_{i=1}^k n_i = n$），则其不同全排列数为多项式系数 $\dfrac{n!}{n_1! n_2! \cdots n_k!}$。

二项式系数满足三条高频恒等式：

1. **帕斯卡恒等式**：$\binom{n + 1}{k} = \binom{n}{k - 1} + \binom{n}{k}$；
2. **范德蒙德恒等式**：$\displaystyle \binom{m + n}{r} = \sum_{k=0}^{r} \binom{m}{r - k}\binom{n}{k}$；
3. **朱世杰恒等式（曲棍球棒恒等式）**：$\displaystyle \sum_{j=r}^{n} \binom{j}{r} = \binom{n + 1}{r + 1}$。

## 递推关系与分治算法主定理 {#sec-dm-recurrences}

### 常系数线性递推方程的特征根法

设数列 $\left\{a_n\right\}$ 满足 $k$ 阶常系数线性齐次递推关系：

$$
a_n = c_1 a_{n-1} + c_2 a_{n-2} + \dots + c_k a_{n-k}, \qquad c_k \neq 0.
$$ {#eq-dm-linear-rec}

令特征多项式方程为 $r^k - c_1 r^{k-1} - \dots - c_k = 0$。与常系数线性常微分方程（@ref(math-differential-equations::eq-de-char-eq)）完全平行：若特征方程有 $t$ 个互异复根 $r_1, \dots, r_t$，对应重数分别为 $m_1, \dots, m_t$（$\displaystyle \sum_{i=1}^t m_i = k$），则@ref(eq-dm-linear-rec)的全部通解唯一表为

$$
a_n = \sum_{i=1}^{t} \left(\alpha_{i, 0} + \alpha_{i, 1} n + \dots + \alpha_{i, m_i - 1} n^{m_i - 1}\right) r_i^n,
$$ {#eq-dm-rec-sol}

其中 $k$ 个常数由初始条件 $a_0, \dots, a_{k-1}$ 唯一确定。对非齐次递推 $a_n = c_1 a_{n-1} + \dots + c_k a_{n-k} + F\left(n\right)$，通解同样满足叠加结构 $a_n = a_n^{\left(h\right)} + a_n^{\left(p\right)}$；当自由项形如 $F\left(n\right) = P_d\left(n\right) s^n$ 时，若 $s$ 是特征方程的 $m$ 重根（非根取 $m = 0$），则可设待定特解 $a_n^{\left(p\right)} = n^m Q_d\left(n\right) s^n$。

### 分治递推与主定理

许多经典分治算法（如归并排序、二分查找、Strassen 矩阵乘法与 Cooley–Tukey FFT）的时间复杂度满足分治递推关系 $f\left(n\right) = a f\left(n / b\right) + c n^d$，其渐近增长阶由主定理一次性给出[@rosen-dm]。

::: theorem {#thm-dm-master title="主定理（Master Theorem）"}
设递增函数 $f$ 对形如 $n = b^k$ 的输入满足递推式 $f\left(n\right) = a f\left(n / b\right) + c n^d$（其中 $a \geq 1$，$b > 1$ 为整数，$c > 0$，$d \geq 0$）。比较分支扩张指数 $\log_b a$ 与合并代价指数 $d$，有

$$
f\left(n\right) =
\begin{cases}
  O\left(n^d\right), & \text{若 } a < b^d \text{（根节点合并主导）}, \\[6pt]
  O\left(n^d \log n\right), & \text{若 } a = b^d \text{（各层代价均衡）}, \\[6pt]
  O\left(n^{\log_b a}\right), & \text{若 } a > b^d \text{（叶节点子问题主导）}.
\end{cases}
$$ {#eq-dm-master}
:::

例如，二分查找（$a = 1, b = 2, d = 0$）得 $O\left(\log n\right)$；归并排序与 FFT（$a = 2, b = 2, d = 1$）得 $O\left(n \log n\right)$；Strassen 矩阵乘法（$a = 7, b = 2, d = 2$）得 $O\left(n^{\log_2 7}\right) \approx O\left(n^{2.807}\right)$。

## 生成函数、容斥错位排列与卡特兰数 {#sec-dm-genfunc}

### 普通生成函数（OGF）

将离散数列 $\left\{a_n\right\}_{n=0}^{\infty}$ 编码为形式幂级数

$$
G\left(x\right) = \sum_{n=0}^{\infty} a_n x^n,
$$ {#eq-dm-ogf}

称为该数列的**普通生成函数（Ordinary Generating Function）**。生成函数的神奇之处在于，将离散卷积 $\displaystyle c_n = \sum_{k=0}^n a_k b_{n-k}$ 转化为简单的多项式/幂级数乘法 $G_c\left(x\right) = G_a\left(x\right) G_b\left(x\right)$，并可利用广义二项式定理（其中广义二项系数 $\binom{u}{k} = \frac{u\left(u - 1\right)\cdots\left(u - k + 1\right)}{k!}$）直接展开分数幂与负整数幂：

$$
\frac{1}{\left(1 - x\right)^n} = \sum_{k=0}^{\infty} \binom{n + k - 1}{k} x^k, \qquad \left(1 + x\right)^u = \sum_{k=0}^{\infty} \binom{u}{k} x^k.
$$ {numbered=false}

### 错位排列与卡特兰数

结合 @ref(math-foundations::sec-sets-operations, text="容斥原理") 与生成函数，可得离散数学中两个最著名的经典数列：

1. **错位排列数（Derangements）**：$n$ 个元素的排列中没有任何元素停留在原位置上的排列数记为 $D_n$。令 $A_i$ 为元素 $i$ 留在原位的排列集，由容斥原理立得

$$
D_n = n! \sum_{k=0}^{n} \frac{\left(-1\right)^k}{k!} \sim \frac{n!}{\mathrm{e}},
$$ {#eq-dm-derangement}

由此推出随机排列恰好不含任何不动点的概率随 $n$ 增大极快收敛于 $1 / \mathrm{e} \approx 36.79\%$。

2. **卡特兰数（Catalan Numbers）**：计数 $n$ 对合法括号序列、$n$ 节点不同形态二叉树、凸 $\left(n + 2\right)$ 边形三角剖分及不越过对角线的格路方案数，满足非线性卷积递推 $\displaystyle C_n = \sum_{k=0}^{n-1} C_k C_{n-1-k}$（$C_0 = 1$）。其生成函数满足二次方程 $x G\left(x\right)^2 - G\left(x\right) + 1 = 0$，解得 $G\left(x\right) = \frac{1 - \sqrt{1 - 4x}}{2x}$ 并按广义二项式展开即得闭式公式：

$$
C_n = \frac{1}{n + 1}\binom{2n}{n} = \binom{2n}{n} - \binom{2n}{n + 1}.
$$ {#eq-dm-catalan}
