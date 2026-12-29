---
id: ch-alg-fields
title: "域、有限域、域扩张与伽罗瓦基础"
---

# 域、有限域、域扩张与伽罗瓦基础

把 $1$ 连加四次，在模 $4$ 的算术里恰好第一次得到零。在四元域里，第二次就已经得到零了。两个集合都有四个元素，为什么连加的结果不同？又为什么只有后者允许除以任意非零元素？

从 @ref(ex-alg-four-elements) 的多项式余式出发，我们将算出四元域的两张运算表。把余式的系数看成坐标，就能解释有限域的元素个数。再追踪平方映射如何交换两个根，就能看出域中的运算怎样限制自同构 [@dummit-foote; @artin-algebra]。

## 域的结构与有限域基础 {#sec-alg-fields-finite}

### 哪些元素可以作除数

::: definition {#def-alg-field title="域"}
若交换含幺环 $F$ 满足 $0\ne1$，且每个非零元素都有乘法逆元，就称 $F$ 为**域**（field）。等价地，去掉零后，$F^\times=F\setminus\left\{0\right\}$ 在乘法下构成阿贝尔群。元素个数有限的域称为**有限域**。
:::

例如，求解 $ax=b$ 时，若 $a\ne0$，两边左乘 $a^{-1}$ 就得到唯一解 $x=a^{-1}b$。取 $b=0$ 可知域没有非零零因子。因此域一定是整环。反过来，在整数环里，方程 $2x=1$ 没有解。

::: table {#tab-alg-group-ring-field caption="从加法和乘法分别看各项条件"}
| 结构 | 运算满足的条件 |
| --- | --- |
| 群 | 一种运算结合，有单位元，每个元素都有逆元 |
| 阿贝尔群 | 群的运算还满足交换律 |
| 含幺环 | 加法成阿贝尔群，乘法结合、有单位元，满足左右分配律 |
| 整环 | 交换含幺环，$0\ne1$，无非零零因子 |
| 域 | 整环中每个非零元素都可逆 |
:::

![从一种运算逐步引入乘法及其限制](../assets/figures/fig-alg-structure-hierarchy.svg) {#fig-alg-structure-hierarchy caption="先把原运算记成加法，再给同一集合配备乘法。两种运算由分配律联系起来。"}

::: table {#tab-alg-common-fields caption="用逆元或零因子判断一个环是否为域"}
| 环 | 判定依据 |
| --- | --- |
| $\QQ,\RR,\CC$ | 都是域，非零数的倒数仍在原集合中 |
| $\ZZ/5\ZZ,\ZZ/7\ZZ$ | 都是域，非零类的代表元与模数互素 |
| $\ZZ/6\ZZ$ | $2$ 和 $3$ 的类非零，乘积为零 |
| $\ZZ$ | $2$ 没有乘法逆元 |
| $\RR\left[x\right]$ | $x$ 乘任何非零多项式，次数都至少为 $1$ |
:::

### 连加多少个单位元才会回到零

::: definition {#def-alg-characteristic title="特征"}
在含幺环 $R$ 中，记 $n\cdot1_R$ 为 $n$ 个 $1_R$ 的和。记所有使这个和为零的正整数构成的集合为 $T$。若 $T$ 非空，定义 $R$ 的**特征**（characteristic）为

$$
\Char\left(R\right)=\min T.
$$ {#eq-alg-characteristic}

若 $T$ 为空，规定 $\Char\left(R\right)=0$。
:::

零环的特征是 $1$。模 $4$ 的剩余类环特征是 $4$，而 $\QQ,\RR,\CC$ 的特征都是 $0$。

::: proposition {#prop-alg-char-prime title="域的特征只能是零或素数"}
整环的正特征必为素数。特别地，每个有限域的特征都是素数。
:::

::: proof
整环中 $1\ne0$，故正特征 $n$ 至少为 $2$。若 $n=rs$ 且 $1<r,s<n$，则由最小性，$r\cdot1$ 和 $s\cdot1$ 都非零。分配律却给出

$$
\left(r\cdot1\right)\left(s\cdot1\right)=n\cdot1=0,
$$

与整环的条件矛盾。在有限域里，序列 $0,1,2\cdot1,\ldots$ 必有两项相同。相减就得到正整数个 $1$ 的和为零，故特征为正。
:::

把整数 $n$ 送到 $n\cdot1_F$，负整数用加法逆元解释，就得到环同态 $\ZZ\to F$。若特征为素数 $p$，带余除法说明核恰是 $p\ZZ$。由 @ref(thm-alg-ring-first-iso)，像是一个与 $\FF_p=\ZZ/p\ZZ$ 同构的子域。若特征为零，整数嵌入 $F$，再取分母非零的比值，就得到一个与 $\QQ$ 同构的子域。交叉相乘可验证比值与分数的写法无关。

任何子域都含 $1_F$，也就包含上述构造中的所有元素。这样得到的最小子域称为**素域**。特征为 $p$ 时，每个元素 $a$ 都满足 $p\cdot a=\left(p\cdot1_F\right)a=0$。

::: exercise {#ex-alg-additive-order title="能否沿用模四加法"}
能否给模 $4$ 的加法群配一种新的乘法，使它成为域？

**提示**　比较非零元素在加法群中的阶。
:::

::: solution {fold="closed"}
不能。在特征为 $p$ 的域中，非零元素的加法阶整除素数 $p$，只能是 $p$。模 $4$ 加法群中，$1$ 的类的阶为 $4$，$2$ 的类的阶为 $2$。改变乘法无法改变这两个阶。
:::

### 在五元域里查找逆元

用 $0$ 到 $4$ 代表模 $5$ 的五个类。加法表中找 $0$，乘法表中找 $1$，就能分别读出相反数和乘法逆元。

::: table {#tab-alg-f5-tables caption="五元域的加法表"}
| $+$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $0$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| $1$ | $1$ | $2$ | $3$ | $4$ | $0$ |
| $2$ | $2$ | $3$ | $4$ | $0$ | $1$ |
| $3$ | $3$ | $4$ | $0$ | $1$ | $2$ |
| $4$ | $4$ | $0$ | $1$ | $2$ | $3$ |
:::

::: table {#tab-alg-f5-product caption="五元域的乘法表"}
| $\times$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $0$ | $0$ | $0$ | $0$ | $0$ | $0$ |
| $1$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| $2$ | $0$ | $2$ | $4$ | $1$ | $3$ |
| $3$ | $0$ | $3$ | $1$ | $4$ | $2$ |
| $4$ | $0$ | $4$ | $3$ | $2$ | $1$ |
:::

例如 $2+3=0$，而 $2\cdot3=1$，这次两种逆元碰巧相同。换成 $4$，相反数是 $1$，乘法逆元却是 $4$。对于较大的素数 $p$，可用贝祖等式求逆，也可由 @ref(thm-alg-lagrange) 得到非零元满足 $a^{p-1}=1$，从而 $a^{-1}=a^{p-2}$。

## 域扩张与有限扩张域的构造 {#sec-alg-extensions}

### 把余式读成坐标

::: definition {#def-alg-field-ext title="域扩张与扩张次数"}
若 $F$ 是 $K$ 的子域，称 $K$ 是 $F$ 的**扩张域**，记作 $K/F$。用 $F$ 中的数乘 $K$ 中的元素，就把 $K$ 看成了 $F$ 上的向量空间。它的维数称为**扩张次数**，记作

$$
\left[K:F\right]=\dim_F K.
$$ {#eq-alg-ext-degree}

维数有限时，称 $K/F$ 为**有限扩张**。
:::

例如 $\CC$ 中每个数唯一地写成 $a+b\mathrm{i}$，其中 $a,b\in\RR$。所以 $\CC/\RR$ 是二次扩张，尽管两个域都有无穷多个元素。谈论有限扩张时，必须说清楚在哪个域上取坐标。

设 $\alpha\in K$。把所有多项式值 $g\left(\alpha\right)$ 组成的环记作 $F\left[\alpha\right]$，其中 $g\in F\left[x\right]$。包含 $F$ 和 $\alpha$ 的最小子域记作 $F\left(\alpha\right)$，它由上述多项式值的比组成，分母不能为零。

若某个非零 $F$ 上的多项式在 $\alpha$ 处为零，称 $\alpha$ 在 $F$ 上**代数**，否则称为**超越元**。例如把不定元 $t$ 看成有理函数域 $F\left(t\right)$ 的元素，它在 $F$ 上超越。此时 $1/t$ 属于 $F\left(t\right)$，却不属于 $F\left[t\right]$。

::: proposition {#prop-alg-simple-basis title="代数元生成的单扩张"}
设 $\alpha$ 在 $F$ 上代数。以 $\alpha$ 为根的首一多项式中，次数最低者唯一，称为**最小多项式** $m_\alpha$。它不可约。若 $d=\deg m_\alpha$，则

$$
F\left[x\right]/\left(m_\alpha\right)\cong F\left(\alpha\right),
$$

且 $F\left[\alpha\right]=F\left(\alpha\right)$，其中 $1,\alpha,\ldots,\alpha^{d-1}$ 是一组基。因此 $\left[F\left(\alpha\right):F\right]=d$。
:::

::: proof
取一个次数最低的首一多项式 $m$，使得 $m\left(\alpha\right)=0$。若它能分成两个正次数因子，代入 $\alpha$ 后必有一个因子为零。把该因子除以首项系数就与最低次数矛盾。

对任意 $g\in F\left[x\right]$ 作除法 $g=qm+r$，其中 $r=0$ 或 $\deg r<\deg m$。代入得到 $g\left(\alpha\right)=r\left(\alpha\right)$。若左边为零，最低次数条件迫使 $r=0$。因此代入同态的核正好是 $\left(m\right)$。任何另一个同次数的首一候选都被 $m$ 整除，只能等于 $m$。

由 @ref(thm-alg-ring-first-iso)，商环同构于像 $F\left[\alpha\right]$。由 @ref(thm-alg-irred-field)，商环是域，像也就等于 $F\left(\alpha\right)$。最后，每个值都能用余式表示，故所列幂张成整个域。若它们有非平凡的线性关系，就得到次数小于 $d$ 的非零多项式以 $\alpha$ 为根，矛盾。
:::

若 $K$ 中每个元素都在 $F$ 上代数，就称 $K/F$ 为**代数扩张**。每个 $n$ 次有限扩张都是代数扩张。事实上，对任意 $\alpha\in K$，向量 $1,\alpha,\ldots,\alpha^n$ 有 $n+1$ 个，必线性相关。把关系中的系数写成多项式，就得到一个次数至多为 $n$ 的非零多项式以 $\alpha$ 为根。

::: example {#exa-alg-f4-construct title="用两个二元坐标构造四元域"}
在 $\FF_2$ 中，$x^2+x+1$ 代入 $0$ 或 $1$ 都得 $1$。二次多项式若可约就有一次因子，所以它不可约。在商环

$$
K=\FF_2\left[x\right]/\left(x^2+x+1\right)
$$

中记 $\alpha=\left[x\right]$。余式恰好是 $u+vx$，其中 $u,v\in\FF_2$。因此 $K$ 的四个元素为 $0,1,\alpha,\alpha+1$，且 $\left[K:\FF_2\right]=2$。先把这个域记作 $\FF_4$，稍后将证明所有四元域彼此同构。

加法按两个坐标分别模 $2$ 计算。乘法中用 $\alpha^2=\alpha+1$ 消去二次项。若把 $\left(u+v\alpha\right)\left(s+t\alpha\right)$ 写成 $c+d\alpha$，则两个坐标分别为

$$
\begin{aligned}
c&=us+vt,\\
d&=ut+vs+vt.
\end{aligned}
$$

例如 $\alpha\left(\alpha+1\right)=\alpha^2+\alpha=1$。于是 $\alpha$ 和 $\alpha+1$ 互逆。
:::

::: table {#tab-alg-f4-tables caption="四元域的加法表"}
| $+$ | $0$ | $1$ | $\alpha$ | $\alpha+1$ |
| :---: | :---: | :---: | :---: | :---: |
| $0$ | $0$ | $1$ | $\alpha$ | $\alpha+1$ |
| $1$ | $1$ | $0$ | $\alpha+1$ | $\alpha$ |
| $\alpha$ | $\alpha$ | $\alpha+1$ | $0$ | $1$ |
| $\alpha+1$ | $\alpha+1$ | $\alpha$ | $1$ | $0$ |
:::

::: table {#tab-alg-f4-product caption="四元域的乘法表"}
| $\times$ | $0$ | $1$ | $\alpha$ | $\alpha+1$ |
| :---: | :---: | :---: | :---: | :---: |
| $0$ | $0$ | $0$ | $0$ | $0$ |
| $1$ | $0$ | $1$ | $\alpha$ | $\alpha+1$ |
| $\alpha$ | $0$ | $\alpha$ | $\alpha+1$ | $1$ |
| $\alpha+1$ | $0$ | $\alpha+1$ | $1$ | $\alpha$ |
:::

![模六和四元域的乘法表，左边有四处非零因子的乘积为零](../assets/figures/alg_cayley_table_z6_f4.png) {#fig-alg-cayley-f4 caption="实验 1 的两张乘法表。左表框出非零因子的零乘积，右表删去零行、零列后，每行都恰好出现一次单位元。"}

在左表中，$2$ 和 $4$ 分别乘 $3$ 都得到零，交换次序又有两处。右表中，乘以任一非零元都有逆操作，所以每一条非零行都把全域的元素重新排列了一次。

::: exercise {#ex-alg-f4-coordinate title="只看常数项够不够"}
在四元域中令 $\pi\left(u+v\alpha\right)=u$。它保持加法吗？保持乘法吗？

**提示**　比较 $\pi\left(\alpha^2\right)$ 和 $\pi\left(\alpha\right)^2$。
:::

::: solution {fold="closed"}
加法逐坐标计算，所以 $\pi$ 保持加法。但 $\pi\left(\alpha^2\right)=\pi\left(\alpha+1\right)=1$，而 $\pi\left(\alpha\right)^2=0$。乘法化简时，两个一次项相乘也能对常数项有贡献。
:::

### 沿着两个扩张选基

::: theorem {#thm-alg-tower-law title="塔式定理"}
若 $F\subseteq E\subseteq K$ 且 $E/F$ 与 $K/E$ 都是有限扩张，则

$$
\left[K:F\right]=\left[K:E\right]\,\left[E:F\right].
$$ {#eq-alg-tower-law}
:::

::: proof
设 $u_1,\ldots,u_m$ 是 $E$ 在 $F$ 上的基，$v_1,\ldots,v_n$ 是 $K$ 在 $E$ 上的基。任取 $z\in K$，先按 $v_j$ 展开，再把每个系数按 $u_i$ 展开，得到

$$
\begin{aligned}
z&=\sum_{j=1}^n b_jv_j,\\
b_j&=\sum_{i=1}^m a_{ij}u_i.
\end{aligned}
$$

这里 $b_j\in E$，$a_{ij}\in F$。把第二式代回第一式，得到 $z=\displaystyle\sum_{j=1}^n\sum_{i=1}^m a_{ij}u_iv_j$。这说明 $mn$ 个乘积 $u_iv_j$ 张成 $K$。若 $z=0$，先由 $v_j$ 在 $E$ 上线性无关知每个 $b_j=0$，再由 $u_i$ 在 $F$ 上线性无关知所有 $a_{ij}=0$。所以这些乘积是一组基。
:::

若一开始只知道 $\left[K:F\right]$ 有限，仍可应用定理。因为 $E$ 是 $K$ 的 $F$ 子空间，而 $K$ 的一组 $F$ 基用作 $E$ 上的生成集仍然够用。于是每个中间域 $E$ 的次数 $\left[E:F\right]$ 都整除 $\left[K:F\right]$。

::: exercise {#ex-alg-prime-tower title="素数次扩张里的生成元"}
设 $\left[K:F\right]$ 是素数。证明每个 $\alpha\in K\setminus F$ 都满足 $K=F\left(\alpha\right)$。

**提示**　把 $F\left(\alpha\right)$ 放在塔的中间。次数为 $1$ 意味着什么？
:::

::: solution {fold="closed"}
若扩张次数为 $1$，单个元素 $1$ 就是一组基，两域相等。因为 $\alpha\notin F$，所以 $\left[F\left(\alpha\right):F\right]>1$。这个次数又整除素数 $\left[K:F\right]$，只能等于它。剩下的因子 $\left[K:F\left(\alpha\right)\right]$ 就是 $1$。
:::

### 添入一个根与添入全部根

若非常数多项式 $f\in F\left[x\right]$ 在 $L$ 上分解成一次因子的乘积（允许有常数因子），且 $L$ 由 $F$ 和这些根生成，就称 $L$ 为 $f$ 在 $F$ 上的**分裂域**。生成条件排除了与这些根无关的额外元素。

::: proposition {#prop-alg-splitting title="分裂域的存在与唯一性"}
每个非常数多项式都有有限次的分裂域。任意两个分裂域之间存在逐点固定基域的同构。
:::

::: proof
**存在性**　取 $f$ 的一个首一不可约因子 $g$。在 $F\left[x\right]/\left(g\right)$ 中，常数类给出 $F$ 的一个副本，$x$ 的类给出 $f$ 的一个根 $\alpha$。在这个扩张上除去 $x-\alpha$，对剩下的多项式重复上述步骤。每次剩余次数都减一，每次只添入一个代数元。由塔式定理，最后得到的扩张次数有限，且由全部根生成。

**唯一性**　稍作推广，设两基域已有同构，第二个多项式由第一个逐系数取像得到。要把这个同构延拓到两边的分裂域。对多项式次数归纳，常数情形无需添根。

在第一个分裂域中取不可约因子 $g$ 的一个根 $\alpha$，在第二个分裂域中取对应因子的一个根 $\beta$。对应因子也不可约，否则把分解映回就会分解 $g$。由 @ref(prop-alg-simple-basis)，把余式逐系数取像并把 $\alpha$ 换成 $\beta$，就得到两个单扩张之间的同构。

两边分别除去 $x-\alpha$ 和 $x-\beta$，所得多项式仍然对应。原来的两个分裂域恰是这两个较低次多项式在新基域上的分裂域。归纳假设给出所需延拓。取最初的同构为恒等映射即可。
:::

同构的存在不保证同构只有一个。例如 $x^2-2$ 在 $\QQ$ 上的分裂域是 $\QQ\left(\sqrt{2}\right)$。它的两个根互为相反数，任选一个便得到另一个。多项式没有有理根，故扩张次数为 $2$。把 $\sqrt{2}$ 送到自身或送到 $-\sqrt{2}$ 都给出同构。

换成 $x^3-2$，有理根只可能是 $\pm1,\pm2$，逐一代入都不行，故这个三次多项式不可约。添入实根 $r=2^{1/3}$ 得到三次扩张 $\QQ\left(r\right)$，它仍在实数域内。另两个根为 $r\omega,r\omega^2$，其中 $\omega$ 是 $x^2+x+1$ 的一个非实根。这个二次多项式的两个根都不是实数，在 $\QQ\left(r\right)$ 上没有根，所以再添入 $\omega$ 需要二次扩张。反过来，从 $r\omega$ 与 $r$ 的比就能得到 $\omega$。故分裂域是 $\QQ\left(r,\omega\right)$，次数为 $2\cdot3=6$。

以后比较几个多项式的根时，可以把它们放在乘积的分裂域中。若要同时容纳所有代数元，通常固定一个**代数闭包** $\overline F$，即一个在 $F$ 上代数且其中每个非常数多项式都有根的域。例如 $\CC$ 是 $\RR$ 的代数闭包。一般的存在定理可参见 [@dummit-foote]。

## 有限域的分类与子域 {#sec-alg-finite-classification}

### 从元素个数写出多项式

以下论证反复用到根数上界。域上次数为 $d$ 的非零多项式至多有 $d$ 个不同的根。因为每找到一个根 $a$，就可以除去一个因子 $x-a$，别的根仍是商的根，而次数已经少了 $1$。

特征为素数 $p$ 时，二项式系数 $\binom{p}{j}$ 在 $0<j<p$ 时都被 $p$ 整除。因此 $\left(a+b\right)^p=a^p+b^p$。重复 $n$ 次，令 $q=p^n$，就有 $\left(a+b\right)^q=a^q+b^q$。这一点使我们可以从一个方程的解集构造出域。

::: theorem {#thm-alg-finite-field-class title="有限域的存在性、唯一性与乘法群结构"}
每个有限域 $K$ 的元素个数都形如

$$
q=\lvert K\rvert=p^n,
$$ {#eq-alg-ff-order}

其中 $p$ 是 $K$ 的特征，$n=\left[K:\FF_p\right]\ge1$。反过来，对每个素数幂 $q=p^n$，存在恰好一个同构意义下的 $q$ 元域，记作 $\FF_q$。它的元素恰是下列方程在分裂域中的全部根。

$$
x^q-x=0.
$$ {#eq-alg-ff-poly}

加法群同构于 $n$ 个模 $p$ 加法群的直积，乘法群 $\FF_q^\times$ 是 $q-1$ 阶循环群。
:::

::: proof
**计数**　由 @ref(prop-alg-char-prime)，$K$ 含素域 $\FF_p$。全体元素构成有限生成集，因而可以取有限基。每个坐标有 $p$ 种选择，$n$ 个坐标给出 $p^n$ 个元素。坐标逐项相加，也给出了加法群的直积分解。

**唯一性**　对任意 $a\ne0$，在 $q-1$ 阶乘法群中用 @ref(thm-alg-lagrange) 得 $a^{q-1}=1$。乘以 $a$ 得 $a^q=a$，这个等式对零也成立。于是 $K$ 已经给出了 $x^q-x$ 的 $q$ 个不同的根，所有根又生成整个 $K$。由 @ref(prop-alg-splitting)，任何两个这样的域都在 $\FF_p$ 上同构。

**存在性**　给定 $q=p^n$，取 $f=x^q-x$ 在 $\FF_p$ 上的分裂域 $L$。形式求导得 $f'=qx^{q-1}-1=-1$。若有重根 $a$，对含因子 $\left(x-a\right)^2$ 的分解求导会得到 $f'\left(a\right)=0$，矛盾。故 $L$ 中有 $q$ 个不同的根。

设根集为 $S$。它含 $0,1$。对 $a,b\in S$ 有

$$
\begin{aligned}
\left(a-b\right)^q&=a^q-b^q=a-b,\\
\left(ab\right)^q&=a^qb^q=ab.
\end{aligned}
$$

若 $a\ne0$，还有 $\left(a^{-1}\right)^q=\left(a^q\right)^{-1}=a^{-1}$。所以 $S$ 是子域。由于 $L$ 由根生成，$S=L$。

**循环性**　令 $G=L^\times$，$m$ 为所有元素的阶的最小公倍数。每个阶都整除 $\lvert G\rvert$，故 $m$ 也整除它。另一方面，$G$ 中每个元素都是 $x^m-1$ 的根，根数上界给出 $\lvert G\rvert\le m$。于是 $m=\lvert G\rvert$。

还要找到阶正好为 $m$ 的元素。若 $m=1$，取单位元即可。否则对 $m$ 分解中的每个最高素数幂 $\ell^e$，选一个阶为 $\ell^e s$ 的元素，其中 $\ell\nmid s$。这样的元素由最小公倍数的定义保证。把它取 $s$ 次幂便得到阶为 $\ell^e$ 的元素。

将这些元素相乘。它们两两交换，阶两两互素，故乘积的阶等于各阶之积 $m$。具体地，若乘积的 $k$ 次幂为 $1$，对每个 $\ell^e$ 再取 $m/\ell^e$ 次幂，其余因子都被消去。这迫使 $\ell^e$ 整除 $k\left(m/\ell^e\right)$，因而整除 $k$。所以 $m$ 整除 $k$，乘积确实生成 $G$。
:::

乘法群的生成元称为有限域的**本原元**。例如在 $\FF_7$ 中，从 $3^0$ 起不断乘 $3$，依次得到 $1,3,2,6,4,5,1$，所以 $3$ 是本原元。注意证明中先用的是群的阶。仅凭每个非零元满足 $a^{q-1}=1$，还不能断言其中某个元素的阶达到 $q-1$。

::: table {#tab-alg-ff-existence caption="哪些整数能作有限域的元素个数"}
| 元素个数 | 判定 |
| --- | --- |
| $2,3,5,7$ | 素数，直接用模素数算术 |
| $4,8,9,256$ | 分别是 $2^2,2^3,3^2,2^8$ |
| $6,10$ | 各有两个不同素因子，不存在这样的域 |
:::

### 怎样选一个便于计算的模型

若 $f\in\FF_p\left[x\right]$ 是 $n$ 次不可约多项式，由 @ref(thm-alg-irred-field) 和余式计数立即得到

$$
\FF_{p^n}\cong\FF_p\left[x\right]/\left(f\right).
$$ {#eq-alg-ff-construction}

这样的 $f$ 对每个 $n\ge1$ 都存在。取 $\FF_{p^n}$ 的一个本原元 $b$，它的幂已经包含所有非零元素，所以 $\FF_p\left(b\right)=\FF_{p^n}$。由 @ref(prop-alg-simple-basis)，$b$ 的最小多项式恰为 $n$ 次。

::: table {#tab-alg-ff-constructions caption="在素域上取商时可用的不可约多项式"}
| 扩张 | 模多项式 |
| --- | --- |
| $\FF_4/\FF_2$ | $x^2+x+1$ |
| $\FF_8/\FF_2$ | $x^3+x+1$ |
| $\FF_9/\FF_3$ | $x^2+1$ |
| $\FF_{256}/\FF_2$ | $x^8+x^4+x^3+x+1$ |
:::

前三行只需试遍基域元素，排除一次因子。最后一行是 AES 采用的字节表示 [@katz-lindell]。对八次多项式，若可约，必有次数不超过四的不可约因子。可以逐一试除这些因子，不能只检查根。

### 哪些域能嵌在一起

::: proposition {#prop-alg-ff-subfields title="子域与次数的整除性"}
在同一个 $\FF_p$ 的代数闭包里，取 $\FF_{p^m}$ 和 $\FF_{p^n}$ 分别为相应方程的根集。则

$$
\FF_{p^m}\subseteq\FF_{p^n}\iff m\mid n.
$$

对每个 $m\mid n$，这样的 $p^m$ 元子域只有一个。
:::

::: proof
若有包含关系，对这两个域和素域用塔式定理，得到 $n=\left[\FF_{p^n}:\FF_{p^m}\right]m$。反过来，若 $n=km$，对满足 $a^{p^m}=a$ 的元素连续施行 $k$ 次取 $p^m$ 次幂的运算，得到 $a^{p^n}=a$。这给出包含关系。任何 $p^m$ 元子域的元素都满足同一个方程，而该方程至多有 $p^m$ 个根，故子域唯一。
:::

::: exercise {#ex-alg-small-subfields title="较小的域一定能放进去吗"}
四元域能否嵌入八元域？能否嵌入十六元域？

**提示**　把三个域的元素个数都写成 $2$ 的幂，比较指数。
:::

::: solution {fold="closed"}
因为 $2\nmid3$，八元域没有四元子域。因为 $2\mid4$，十六元域有唯一的四元子域，恰由满足 $a^4=a$ 的元素组成。这里的唯一性指像子域唯一，嵌入映射仍可有多种选法。
:::

## 弗罗贝尼乌斯自同构与伽罗瓦理论导引 {#sec-alg-galois}

### 平方映射交换了哪两个根

回到 @ref(exa-alg-f4-construct)。平方映射固定 $0,1$，把 $\alpha$ 送到 $\alpha+1$，又把 $\alpha+1$ 送到 $\alpha^2+1=\alpha$。它交换了 $x^2+x+1$ 的两个根。连续平方两次，每个元素都回到原处。

::: theorem {#thm-alg-frobenius title="弗罗贝尼乌斯自同构"}
设 $K=\FF_{p^n}$。映射

$$
\phi\colon K\to K,\qquad a\mapsto a^p
$$ {#eq-alg-frobenius}

是域自同构，称为**弗罗贝尼乌斯自同构**（Frobenius automorphism）。它的阶为 $n$，逐点固定的元素恰好组成 $\FF_p$。
:::

::: proof
由特征为 $p$ 时的二项展开，$\phi$ 保持加法。它也保持乘法和单位元。由 $a^p=0$ 推出 $a=0$，故核为零。有限集到自身的单射必为满射。

固定点满足 $a^p=a$。素域中的 $p$ 个元素都是解，根数上界排除了其他解。反复复合得到 $\phi^k\left(a\right)=a^{p^k}$。由 @ref(eq-alg-ff-poly)，$\phi^n$ 是恒等映射。若 $1\le k<n$，多项式 $x^{p^k}-x$ 的次数小于 $p^n$，不可能以整个 $K$ 为根集，所以 $\phi^k$ 还不是恒等映射。
:::

有限性用在了从单射推出满射这一步。例如在 $\FF_p\left(t\right)$ 中，取 $p$ 次幂的映射仍然单射，却取不到 $t$。否则会有非零多项式 $u,v$ 满足 $u^p=tv^p$。左边次数是 $p$ 的倍数，右边次数除以 $p$ 余 $1$。

### 自同构的选择受到哪些限制

::: definition {#def-alg-galois-group title="伽罗瓦扩张与伽罗瓦群"}
固定代数闭包，称一个多项式**可分**，如果它在其中没有重根。有限扩张 $K/F$ 称为**可分扩张**，如果其中每个元素的最小多项式都可分。若 $F$ 上每个在 $K$ 中有根的不可约多项式都在 $K$ 中完全分裂，就称扩张**正规**。

既正规又可分的有限扩张称为**有限伽罗瓦扩张**。逐点固定 $F$ 的 $K$ 的自同构在复合下组成它的**伽罗瓦群**，记作

$$
\Gal\left(K/F\right)=\Aut\left(K/F\right).
$$ {#eq-alg-galois-group}
:::

若 $g\in F\left[x\right]$，则 $\sigma\left(g\left(a\right)\right)=g\left(\sigma\left(a\right)\right)$。所以自同构必须把 $a$ 送到其最小多项式的某个根。以 $r=2^{1/3}$ 为例，$\QQ\left(r\right)$ 中只有一个根可选，故固定 $\QQ$ 的自同构只有恒等映射。这个三次扩张不正规。若添入所有根，情况就会改变。

::: proposition {#prop-alg-embedding-count title="嵌入的数目与扩张次数"}
设 $K/F$ 为 $d$ 次扩张。将 $K$ 嵌入 $\overline F$ 并逐点固定 $F$ 的映射至多有 $d$ 个。若 $K$ 由有限个在 $F$ 上可分的代数元生成，则恰有 $d$ 个。
:::

::: proof
取一组有限生成元，可以逐个添入，得到从 $F$ 到 $K$ 的域塔。若只知道次数有限，取一组基作为生成元即可。

考虑其中一步 $E\subseteq E\left(a\right)$。已给定嵌入 $\tau\colon E\to\overline F$，把 $a$ 在 $E$ 上的最小多项式逐系数取像。每一个不同的根都给出一种延拓，方法与 @ref(prop-alg-splitting) 的余式代入相同。反过来，延拓由 $a$ 的像决定，故选择数恰为这个多项式的不同根数，至少为一，至多为 $\left[E\left(a\right):E\right]$。

若 $a$ 在 $F$ 上可分，它在 $E$ 上的最小多项式整除它在 $F$ 上的最小多项式。取像后这个整除关系仍成立，而后者的系数不变，故没有重根。此时每步选择数都达到上界。各步选择数的上界相乘，由塔式定理恰得 $d$。
:::

这也说明有限伽罗瓦扩张恰好是可分多项式的分裂域。一个方向是取有限生成元各自的最小多项式，去掉重复的多项式后相乘。正规性保证所有根都在 $K$ 中，可分性和不同不可约因子的互素性保证没有重根。

反过来，若 $K$ 是可分多项式的分裂域，则它由可分的根生成，上述 $d$ 个嵌入都把根集置换到自身，所以都是自同构。对任意 $a\in K$，先从 $F\left(a\right)$ 开始延拓。若它的最小多项式有重根，第一步的选择数便达不到上界，最终不足 $d$ 个，矛盾。而它的每个根都能给出第一步的嵌入，且都可以继续延拓到 $K$，因此全部根都在 $K$ 内。这分别证明了可分性和正规性，并给出 $\lvert\Gal\left(K/F\right)\rvert=\left[K:F\right]$。

### 从子群找回中间域

对自同构群的子群 $H$，取 $K$ 中所有被 $H$ 的每个元素固定的元素，组成 $H$ 的**不动域**。用符号写成

$$
K^H=\left\{a\mid \sigma\left(a\right)=a,\ \forall\sigma\in H\right\}.
$$

这些元素对减法、乘法和非零元取逆封闭，且含 $0,1$。要求固定的元素越多，可供选择的自同构就越少。以下证明说明怎样从这些自同构恢复原来的域。

::: theorem {#thm-alg-galois-correspondence title="有限伽罗瓦对应"}
设 $K/F$ 是有限伽罗瓦扩张，$G=\Gal\left(K/F\right)$。中间域与 $G$ 的子群通过下列两种取法互相对应，包含关系反向。

$$
\begin{aligned}
E&\longmapsto\Gal\left(K/E\right),\\
H&\longmapsto K^H.
\end{aligned}
$$

对应时 $\left[K:E\right]=\lvert H\rvert$，$\left[E:F\right]=\left[G:H\right]$。而且 $E/F$ 正规当且仅当 $H$ 在 $G$ 中正规。
:::

::: proof
**先从子群出发**　设 $H$ 有 $h$ 个元素，令 $D=K^H$。因为 $H$ 中每个元素都固定 $D$，由 @ref(prop-alg-embedding-count) 知 $h\le\left[K:D\right]$。为证反向不等式，任取 $h+1$ 个元素 $x_1,\ldots,x_{h+1}\in K$，考虑以 $c_j\in K$ 为未知数的方程组

$$
\sum_{j=1}^{h+1}\sigma\left(x_j\right)c_j=0,\quad \sigma\in H.
$$

未知数比方程多，存在非零解。取非零分量最少的解 $c$，将所有分量同除以其中一个非零分量，使这个分量变为 $1$。

对任意 $\tau\in H$，把 $\tau$ 作用到所有等式上。由于 $\tau\sigma$ 仍遍历 $H$，方程只是换了顺序，所以 $\tau\left(c\right)$ 仍是解。两解相减，原来的零分量依然为零，归一化为 $1$ 的分量也变成零。由最少性，差只能为零。于是每个 $c_j$ 都属于 $D$。

取恒等映射对应的方程，得到这 $h+1$ 个元素在 $D$ 上线性相关。故 $\left[K:D\right]\le h$，结合前面的下界便得等号。又 $K$ 在 $D$ 上仍是同一个可分多项式的分裂域，故 $\Gal\left(K/D\right)$ 的阶为 $h$，它包含 $H$，只能等于 $H$。

**再从中间域出发**　给定 $E$，同理 $K/E$ 是伽罗瓦扩张。取 $H=\Gal\left(K/E\right)$，则 $E\subseteq K^H$，且

$$
\left[K:E\right]=\lvert H\rvert=\left[K:K^H\right].
$$

由塔式定理，$E=K^H$。再用 $\left[K:F\right]=\lvert G\rvert$ 相除，得到 $\left[E:F\right]=\left[G:H\right]$。两种取法显然都反转包含关系。

**最后检查正规性**　对 $\sigma\in G$，子群 $\sigma H\sigma^{-1}$ 的不动域为 $\sigma\left(E\right)$，因为 $\sigma h\sigma^{-1}$ 固定 $\sigma\left(a\right)$ 当且仅当 $h$ 固定 $a$。所以 $H$ 正规恰好等价于所有 $\sigma$ 都使 $\sigma\left(E\right)=E$。若 $E/F$ 正规，每个元素的像仍在 $E$ 中，逆映射也一样。反过来，任取 $a\in E$，它的最小多项式的每个根都是某个 $\sigma\left(a\right)$，这由上面的嵌入延拓得到。若 $E$ 在所有 $\sigma$ 下保持不变，所有这些根就都属于 $E$，故 $E/F$ 正规。
:::

::: example {#exa-alg-galois-examples title="两次独立的符号变化"}
取 $K=\QQ\left(\sqrt{2},\sqrt{3}\right)$。若 $\sqrt{3}=a+b\sqrt{2}$，其中 $a,b\in\QQ$，平方比较系数得 $2ab=0$ 和 $a^2+2b^2=3$。这要求 $3$ 或 $3/2$ 是有理数的平方，但它们的素因子 $3$ 的指数都是奇数。因此第二次添根仍需二次扩张。

由塔式定理，$\left[K:\QQ\right]=4$，一组基为 $1,\sqrt{2},\sqrt{3},\sqrt{6}$。域 $K$ 是可分多项式 $\left(x^2-2\right)\left(x^2-3\right)$ 的分裂域，故恰有四个自同构。两个平方根各有两种符号可选，总共至多四种选择，所以每种选择都能实现。

令 $\sigma$ 只改变 $\sqrt{2}$ 的符号，$\tau$ 只改变 $\sqrt{3}$ 的符号。二者交换且阶都为 $2$，群同构于 $\ZZ_2\times\ZZ_2$。例如 $\sigma$ 同时改变 $\sqrt{6}$ 的符号，所以它固定的元素只能是 $a+c\sqrt{3}$，其中 $a,c\in\QQ$。
:::

::: table {#tab-alg-fixed-fields caption="从基向量的符号读出全部不动域"}
| 子群 | 不动域 |
| --- | --- |
| $\left\{\mathrm{id}\right\}$ | $K$ |
| $\langle\sigma\rangle$ | $\QQ\left(\sqrt{3}\right)$ |
| $\langle\tau\rangle$ | $\QQ\left(\sqrt{2}\right)$ |
| $\langle\sigma\tau\rangle$ | $\QQ\left(\sqrt{6}\right)$ |
| $\Gal\left(K/\QQ\right)$ | $\QQ$ |
:::

### 有限域的迹与范数

由 @ref(thm-alg-finite-field-class)，$\FF_{p^n}$ 是可分多项式 $x^{p^n}-x$ 在 $\FF_p$ 上的分裂域。故伽罗瓦群有 $n$ 个元素。由 @ref(thm-alg-frobenius)，单是 $\phi$ 的幂就给出了 $n$ 个不同的自同构，因此

$$
\Gal\left(\FF_{p^n}/\FF_p\right)=\langle\phi\rangle\cong\ZZ_n.
$$ {#eq-alg-ff-galois}

把 $a$ 在群中每个自同构下的像各取一次。求和得到**迹**，求积得到**范数**。这里的基域为 $\FF_p$，

$$
\begin{aligned}
\operatorname{Tr}\left(a\right)&=\sum_{i=0}^{n-1}a^{p^i},\\
\operatorname{N}\left(a\right)&=\prod_{i=0}^{n-1}a^{p^i}
=a^{\left(p^n-1\right)/\left(p-1\right)}.
\end{aligned}
$$ {#eq-alg-trace-norm}

最后一个等号用了等比数列求和。施行 $\phi$ 只会把各项循环移动一位，故两个结果都被 $\phi$ 固定，属于 $\FF_p$。即使有些像相同，仍须按自同构的个数计算。

在四元域里，$\alpha$ 的两个像为 $\alpha$ 和 $\alpha+1$。查加法表和乘法表可知，$\operatorname{Tr}\left(\alpha\right)=1$，$\operatorname{N}\left(\alpha\right)=1$。实验 1 用同样的两张表逐个计算四个元素的像、迹和范数。

::: exercise {#ex-alg-f4-trace title="相同的像要算几次"}
在 $\FF_4/\FF_2$ 中，分别求 $0$ 和 $1$ 的迹与范数。若只保留不同的像，哪个结果会算错？

**提示**　对每个元素都列出恒等映射和平方映射给出的两项。
:::

::: solution {fold="closed"}
零的两项都是零，所以迹与范数都是零。单位元的两项都是 $1$，故迹为 $1+1=0$，范数为 $1\cdot1=1$。若只保留一个 $1$，就会把单位元的迹误算成 $1$。
:::
