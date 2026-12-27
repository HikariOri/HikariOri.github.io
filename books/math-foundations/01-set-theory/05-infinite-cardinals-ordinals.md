---
id: ch-sets-infinite
title: "无穷集合与基数"
---

# 无穷集合与基数

只保留自然数里的偶数，删掉了一半的数。现在给每个自然数 $n$ 分配一个偶数 $2n$，两边居然都没有剩余。那我们还能说偶数比较少吗？

本章用双射比较集合的大小。遇到无限集合时，先尝试给元素逐个编号。如果怀疑编号不可能覆盖全部元素，就要证明**无论给出哪一份名单，都能找到遗漏** [@enderton-set-theory; @jech-set-theory]。

## 无穷集合与可数性 {#sec-sets-infinite}

### 有限、无限与可数集合

::: definition {#def-sets-countable title="等势、有限集与可数集"}
若集合 $A$ 与 $B$ 之间存在双射，称 $A$ 与 $B$ 等势（Equipotent），记作 $A \cong B$ 或 $\left\lvert A \right\rvert = \left\lvert B \right\rvert$。
1. 若 $A$ 与 $\left\{k\in\NN\mid k<n\right\}$ 等势，其中 $n\in\NN$，称 $A$ 为有限集。取 $n=0$ 得到空集，其余情形从 $0$ 数到 $n-1$。不满足这个条件的集合称为无限集。
2. 若 $A \cong \NN$，称 $A$ 为可数无限集（Countably Infinite Set）；若 $A$ 为有限集或可数无限集，称 $A$ 至多可数（本书简称可数）；否则称 $A$ 为不可数集（Uncountable Set）。
:::

::: example {#ex-sets-even-bijection title="偶数集与自然数集的等势性"}
设 $E=\left\{2n\mid n\in\NN\right\}$。从 $\NN$ 到 $E$ 的映射 $n\mapsto2n$ 是单射，因为 $2m=2n$ 推出 $m=n$。它也是满射，因为每个 $e\in E$ 都有原像 $e/2\in\NN$。

在前 $2k$ 个自然数里确实只有 $k$ 个偶数。这个比例描述初始片段中的分布。等势问的是两个完整集合能否一一配对，配对时允许把 $n$ 送到原来那段范围之外。
:::

一个集合若与自己的某个真子集等势，就称为**戴德金无限集**（Dedekind-infinite set）。在 ZFC 中，每个无限集都能选出一个可数无限子集。将这个子集的元素逐个后移一位，其余不动，便得到与真子集的双射。在不假设选择公理的 ZF 中，不能一般地将两种无限性等同。

## 自然数对的枚举 {#sec-sets-enumeration}

::: proposition {#prop-sets-z-q-countable title="整数集、网格与有理数集的可数性"}
整数集 $\ZZ$、自然数网格 $\NN \times \NN$ 与有理数集 $\QQ$ 均为可数无限集，即

$$
\left\lvert \NN \right\rvert = \left\lvert \ZZ \right\rvert = \left\lvert \NN \times \NN \right\rvert = \left\lvert \QQ \right\rvert.
$$ {#eq-sets-countable-z-q}
:::

::: proof
**整数**　从 $0$ 出发，负数与正数交替出现。用 $f\left(2k\right)=k$ 和 $f\left(2k+1\right)=-k-1$（$k\geq0$），得到 $0,-1,1,-2,2,\dots$。偶数编号恰好覆盖非负整数，奇数编号恰好覆盖负整数。

**网格**　若先走完第零行再换行，永远轮不到第一行。改按 $s=m+n$ 分组。第 $s$ 组只有 $s+1$ 个点，前面各组共占用 $s\left(s+1\right)/2$ 个编号。组内按第二个坐标 $n$ 从小到大排列，就得到康托尔配对函数：

$$
\pi\left(m, n\right) = \frac{\left(m + n\right)\left(m + n + 1\right)}{2} + n.
$$ {#eq-sets-pairing}

第 $s$ 组的编号从 $s\left(s+1\right)/2$ 起，最后一个编号恰比下一组的起点小一。每个点只在一组中出现，所以这些编号既不重复也无遗漏。

**有理数**　在网格中只保留 $p,q>0$ 且 $\gcd\left(p,q\right)=1$ 的点，依次写下 $p/q$。每个正有理数都有唯一的正分母既约表示，所以恰出现一次。在最前面写 $0$，再把每个正分数的相反数紧接着写在它后面，就列出了所有有理数。
:::

![按横纵坐标之和分组，组内从右下向左上编号，编号 13 对应横坐标 1 和纵坐标 3](../assets/figures/sets-pairing.svg) {#fig-sets-cantor caption="每组从横轴出发，沿箭头向左上方走到纵轴。着色的第 4 组依次经过编号 10 至 14，双圈标出下一例要反查的点。"}

::: example {#ex-sets-decode-pair title="由编号 13 反查网格坐标"}
在 @ref(fig-sets-cantor) 中，编号从零开始。第 $4$ 组从 $4\cdot5/2=10$ 开始，第 $5$ 组从 $15$ 开始，所以编号 $13$ 落在第 $4$ 组。组内偏移为 $13-10=3$，故 $n=3$，$m=4-3=1$。代回 @ref(eq-sets-pairing)，确有 $\pi\left(1,3\right)=13$。
:::

### 可数次合并与无限长序列

可数集合的子集仍可数，只需在原名单中跳过不合要求的项。重复使用网格编号，有限个可数集的笛卡尔积也至多可数。

在 ZFC 中，可数个可数集的并集仍至多可数。对每个非空集合选一份枚举，将各份名单排成行，沿对角线访问，跳过空位和已经出现的元素即可。若每行的枚举早已给定，就无须另作选择。

::: example {#ex-sets-finite-bits title="没有长度上限的有限串"}
按长度列出二进制串，先写空串，再写 $0,1$，接着写 $00,01,10,11$。长度为 $k$ 的一组有 $2^k$ 个成员。每个有限串都能在有限步后被访问，所以所有有限串组成可数无限集。

若允许一个串本身有无限多位，按长度分组的办法就不再适用。下一节证明，换任何其他办法也无法把这些串全部列出。
:::

## 两种对角线方法 {#sec-sets-diagonal}

网格编号沿一条条有限对角线**访问**已有元素。下面把无限串排成一张表，沿主对角线**改写**数字，造出不在表中的串。

::: theorem {#thm-sets-diagonal title="实数集的不可数性（Cantor's Diagonal Argument）"}
无限二进制序列空间 $\left\{0, 1\right\}^\NN$ 不可数，进而区间 $\left(0, 1\right)$ 与实数集 $\RR$ 均不可数，即 $\left\lvert \NN \right\rvert < \left\lvert \RR \right\rvert$。
:::

::: proof
假设存在满射 $n \mapsto s_n$ 将 $\NN$ 映至 $\left\{0, 1\right\}^\NN$，其中每个 $s_n = \left(s_n\left(0\right), s_n\left(1\right), \dots\right)$ 为二进制序列。构造新序列 $t \in \left\{0, 1\right\}^\NN$ 如下：

$$
t\left(n\right) \coloneqq 1 - s_n\left(n\right), \qquad \forall n \in \NN.
$$ {numbered=false}
对任意 $n$，第 $n$ 位都有 $t\left(n\right)\ne s_n\left(n\right)$，故 $t$ 不等于第 $n$ 行。这与名单覆盖全部序列矛盾。

再把每个二进制序列的 $0,1$ 分别替换为十进制数字 $3,7$，作为小数点后的各位。所得实数落在 $\left(0,1\right)$ 内。若两串在小数点后第 $k$ 位首次不同，该位造成的差为 $4\cdot10^{-k}$。以后各位合计最多抵消

$$
\sum_{j=k+1}^{\infty}4\cdot10^{-j}
=\frac49\cdot10^{-k}<4\cdot10^{-k}.
$$ {numbered=false}

所以不同的序列一定得到不同的实数。区间中已有不可数多个实数，$\RR$ 当然也不可数。
:::

::: example {#ex-sets-flip-bits title="对角线构造的逐项验证"}
假设名单前四行的开头如下，粗体标出各行要改的那一位。

| 行号 | 第 0 位 | 第 1 位 | 第 2 位 | 第 3 位 |
| --- | --- | --- | --- | --- |
| 0 | **0** | 1 | 1 | 0 |
| 1 | 0 | **1** | 0 | 1 |
| 2 | 1 | 0 | **1** | 0 |
| 3 | 1 | 0 | 0 | **0** |

对角线开头是 $0110$，新串以 $1001$ 开头。它和第 $3$ 行前三位完全相同，直到第 $3$ 位才不同。只需有一位不同就足够。表格只演示前四步，证明能排除整张名单靠的是对每个 $n$ 都做同样的操作。
:::

### 任意集合都比自己的幂集小

::: theorem {#thm-sets-cantor title="康托尔定理（Cantor's Theorem）"}
对任意集合 $A$，不存在从 $A$ 到其幂集 $\mathcal{P}\left(A\right)$ 的满射；从而恒有严格不等式

$$
\left\lvert A \right\rvert < \left\lvert \mathcal{P}\left(A\right) \right\rvert = 2^{\left\lvert A \right\rvert}.
$$ {#eq-sets-cantor-thm}
:::

::: proof
首先，映射 $a \mapsto \left\{a\right\}$ 是从 $A$ 到 $\mathcal{P}\left(A\right)$ 的单射，故 $\left\lvert A \right\rvert \leq \left\lvert \mathcal{P}\left(A\right) \right\rvert$。假设存在满射 $f \colon A \to \mathcal{P}\left(A\right)$，构造对角子集

$$
D \coloneqq \left\{a \in A \mid a \notin f\left(a\right)\right\} \in \mathcal{P}\left(A\right).
$$ {numbered=false}

由 $f$ 的满射性，必存在 $d \in A$ 使 $f\left(d\right) = D$。考察 $d$ 是否属于 $D$，立得

$$
d \in D \iff d \notin f\left(d\right) \iff d \notin D,
$$ {numbered=false}

导出逻辑矛盾。因此不存在满射，从而 $\left\lvert A \right\rvert < \left\lvert \mathcal{P}\left(A\right) \right\rvert$。
:::

::: example {#ex-sets-diagonal-set title="从三项名单找出一个漏掉的子集"}
令 $A=\left\{1,2,3\right\}$，给出 $f\left(1\right)=\left\{1,3\right\}$、$f\left(2\right)=\left\{1\right\}$、$f\left(3\right)=\emptyset$。

逐个检查 $a\notin f\left(a\right)$。第一项未通过，后两项通过，所以对角集为 $D=\left\{2,3\right\}$。它确实不同于名单中的每一项。对无限集也能这样找出遗漏，无须预先知道幂集有多大。
:::

康托尔定理直接排除了“最大基数”的存在：从任意集合出发，迭代取幂集必产生严格递增的无限基数链 $\left\lvert A \right\rvert < \left\lvert \mathcal{P}\left(A\right) \right\rvert < \left\lvert \mathcal{P}\left(\mathcal{P}\left(A\right)\right) \right\rvert < \dots$。在具体比较两个无穷集合的基数时，直接构造双射往往困难重重，而构造双向单射则容易得多；保证双向单射必能拼合成双射的核心工具是 CSB 定理。

## 双向单射与等势 {#sec-sets-csb}

用 $\left\lvert A\right\rvert\leq\left\lvert B\right\rvert$ 表示存在单射 $A\to B$。直接写出双射往往很难，下面的定理允许我们把问题拆成两个方向。

::: theorem {#thm-sets-csb title="康托尔–施罗德–伯恩斯坦定理（CSB 定理）"}
若存在单射 $f \colon A \to B$ 与单射 $g \colon B \to A$，则必存在双射 $h \colon A \to B$；即

$$
\left\lvert A \right\rvert \leq \left\lvert B \right\rvert \land \left\lvert B \right\rvert \leq \left\lvert A \right\rvert \implies \left\lvert A \right\rvert = \left\lvert B \right\rvert.
$$ {#eq-sets-csb}
:::

**证明思路**　尝试沿 $g$ 的箭头反向走。$g$ 没有覆盖的点只能改用 $f$。改用 $f$ 后，为避免两点占用同一个输出，还得继续处理受影响的点。

::: proof
**找出需要改道的点**　从 $C_0=A\setminus g\left(B\right)$ 出发，递归定义

$$
\begin{aligned}
C_{n+1} &\coloneqq g\left(f\left(C_n\right)\right),\\
C &\coloneqq \bigcup_{n=0}^\infty C_n.
\end{aligned}
$$ {numbered=false}

因为所有 $C_{n+1}$ 都落在 $g\left(B\right)$ 中，所以它们的并为 $C\setminus C_0$，即 $g\left(f\left(C\right)\right)=C\setminus C_0$。

**分段配对**　每个 $x\in A\setminus C$ 都属于 $g\left(B\right)$，由单射性可沿 $g$ 唯一地走回去。定义

$$
h\left(x\right) \coloneqq \begin{cases}
      f\left(x\right), & x \in C, \\
      g^{-1}\left(x\right), & x \in A \setminus C.
    \end{cases}
$$ {numbered=false}

**核对交界处**　对每个 $b\in B$，$g\left(b\right)$ 不可能属于 $C_0$，故

$$
\begin{aligned}
g\left(b\right)\in C
&\iff g\left(b\right)\in g\left(f\left(C\right)\right)\\
&\iff b\in f\left(C\right).
\end{aligned}
$$ {numbered=false}

最后一步用了 $g$ 的单射性。于是第一段双射到 $f\left(C\right)$，第二段双射到 $B\setminus f\left(C\right)$。两段既不重叠又覆盖 $B$，所以 $h$ 是双射。整个构造不需要选择公理。
:::

::: example {#ex-sets-csb-intervals title="开区间与闭区间的等势性"}
验证 $\left\lvert \left(0, 1\right) \right\rvert = \left\lvert \left[0, 1\right] \right\rvert$。包含映射 $f\left(x\right) = x$ 是 $\left(0, 1\right) \to \left[0, 1\right]$ 的单射，而线性压缩 $g\left(x\right) = x / 2 + 1 / 4$ 是 $\left[0, 1\right] \to \left(0, 1\right)$ 的单射。由 CSB 定理（@ref(thm-sets-csb)），立即得出 $\left(0, 1\right) \cong \left[0, 1\right]$，无须繁琐地显式构造逐点双射。
:::

## 基数理论 {#sec-sets-cardinals}

### 阿列夫数、连续统与贝特数

以下基数运算采用 ZFC。由良序定理，可将任意两个集合各自良序化，再比较其序型。因此任意两个基数都可比较。符号 $\omega$ 和极限序数的含义将在 @ref(sec-sets-ordinals) 中说明。

::: definition {#def-sets-aleph title="阿列夫数、连续统基数与贝特数"}
1. 最小的无限基数记作阿列夫零 $\aleph_0 \coloneqq \left\lvert \NN \right\rvert$。按序数递增排列全体无限基数，得到阿列夫层级

$$
\aleph_0 < \aleph_1 < \aleph_2 < \dots < \aleph_\omega < \dots,
$$ {#eq-sets-aleph-chain}

其中 $\aleph_{\alpha+1}$ 是严格大于 $\aleph_\alpha$ 的最小基数，而对极限序数 $\lambda$ 有 $\aleph_\lambda = \sup_{\alpha < \lambda} \aleph_\alpha$。

2. 实数集的基数称为连续统基数，记作 $\mathfrak{c} \coloneqq \left\lvert \RR \right\rvert$，满足

$$
\begin{aligned}
\mathfrak c&=\left\lvert\RR\right\rvert=\left\lvert\left(0,1\right)\right\rvert\\
&=\left\lvert\mathcal P\left(\NN\right)\right\rvert
=\left\lvert\left\{0,1\right\}^{\NN}\right\rvert=2^{\aleph_0}.
\end{aligned}
$$ {#eq-sets-continuum}

3. 反复取幂集产生的基数层级称为贝特数（Beth Numbers），按超限递归定义为 $\beth_0 = \aleph_0$、$\beth_{\alpha+1} = 2^{\beth_\alpha}$，以及对非零极限序数 $\lambda$ 有 $\beth_\lambda = \sup_{\alpha < \lambda} \beth_\alpha$。
:::

::: example {#ex-sets-real-coding title="补上从实数到二进制序列的单射"}
前面已经把二进制序列单射到开区间。反方向可枚举全部有理数 $q_0,q_1,\dots$，给实数 $x$ 编码，第 $n$ 位在 $q_n<x$ 时写 $1$，否则写 $0$。

若 $x<y$，两者之间有一个有理数，它所在的那一位就能区分两串。由 @ref(thm-sets-csb) 得到 @ref(eq-sets-continuum)。把两个实数的编码交替放在偶数位和奇数位，还能编码平面上的点。反向用 $x\mapsto\left(x,0\right)$，便知平面与直线等势。同法适用于每个正整数维度。
:::

$\beth_1=\mathfrak c\geq\aleph_1$。等号是否成立就是 @ref(thm-sets-ch-independence) 讨论的连续统假设。

### 基数算术

设基数 $\kappa = \left\lvert A \right\rvert$、$\lambda = \left\lvert B \right\rvert$，定义基数加法、乘法与乘方分别为

$$
\begin{aligned}
\kappa + \lambda &\coloneqq \left\lvert A \sqcup B \right\rvert,\\
\kappa \cdot \lambda &\coloneqq \left\lvert A \times B \right\rvert,\\
\kappa^\lambda &\coloneqq \left\lvert A^B \right\rvert.
\end{aligned}
$$ {#eq-sets-cardinal-ops}

与有限算术不同，在 ZFC 下只要非零基数 $\kappa, \lambda$ 中至少有一个为无限基数，加法与乘法即遵循吸收律：

$$
\begin{aligned}
\kappa + \lambda &= \max\left(\kappa, \lambda\right),\\
\kappa \cdot \lambda &= \max\left(\kappa, \lambda\right).
\end{aligned}
$$ {#eq-sets-cardinal-absorb}

::: example {#ex-sets-hilbert-hotel title="希尔伯特旅馆与可数并"}
房间按正整数编号。只来一位新客时，原住客从 $n$ 搬到 $n+1$，腾出 $1$ 号房。若来的是一列可数无限的新客，原住客从 $n$ 搬到 $2n$，第 $k$ 位新客住进 $2k-1$。奇偶两组覆盖所有房间且互不冲突。这分别说明 $\aleph_0+1=\aleph_0$ 和 $\aleph_0+\aleph_0=\aleph_0$。
:::

::: example {#ex-sets-continuous-size title="连续函数集的基数"}
每个实数都给出一个不同的常值函数，故 $\left[0,1\right]$ 上的连续实函数至少有 $\mathfrak c$ 个。

另一方面，记录每个有理点上的函数值就足够了。对任意实点，取趋向它的有理点列，连续性保证函数值的极限就是该点的值。因此只需一个实数序列来编码每个函数。由 @ref(eq-sets-pairing)，

$$
\mathfrak c^{\aleph_0}
=\left(2^{\aleph_0}\right)^{\aleph_0}
=2^{\aleph_0\cdot\aleph_0}=\mathfrak c.
$$ {numbered=false}

上下界相等，得到所求基数。同理，所有自然数序列夹在二进制序列与实数序列之间，也有连续统多个。
:::

::: table {#tab-sets-cardinals-summary caption="数学分析与代数中常见集合的基数"}
| **集合** | **基数** | **集合** | **基数** |
| --- | --- | --- | --- |
| 自然数 $\NN$、整数 $\ZZ$、有理数 $\QQ$ | $\aleph_0$ | 实数 $\RR$、复数 $\CC$、无理数 $\RR \setminus \QQ$ | $\mathfrak{c}$ |
| 代数数集 $\overline{\QQ}$ | $\aleph_0$ | 超越数集 $\RR \setminus \overline{\QQ}$ | $\mathfrak{c}$ |
| 有限字符串集 $\Sigma^*$（$\Sigma$ 非空有限） | $\aleph_0$ | 序列空间 $\left\{0, 1\right\}^\NN, \NN^\NN, \RR^\NN$ | $\mathfrak{c}$ |
| 自然数幂集 $\mathcal{P}\left(\NN\right)$ | $2^{\aleph_0} = \mathfrak{c}$ | 连续函数空间 $C\left(\left[0, 1\right]\right)$ 与博雷尔集 $\mathcal{B}\left(\RR\right)$ | $\mathfrak{c}$ |
| 多项式环 $\QQ\left[x\right]$ | $\aleph_0$ | 实数幂集 $\mathcal{P}\left(\RR\right)$ 与全体函数 $\RR^\RR$ | $2^{\mathfrak{c}}$ |
:::

## 随堂练习 {#sec-sets-cardinal-review}

::: exercise {#ex-sets-finite-support title="无限串中只有有限多个 1"}
所有只有有限多个 $1$ 的无限二进制序列组成的集合是可数的吗？序列中 $1$ 的个数没有统一上限。
:::

::: solution {fold="closed"}
对每个 $n$，从第 $n$ 位起全部为零的序列有 $2^n$ 个，位号从零算起。对所有 $n$ 取并，恰好得到题设集合，因此至多可数。把唯一的 $1$ 放到不同位置又能得到无限多个序列，故它可数无限。
:::
