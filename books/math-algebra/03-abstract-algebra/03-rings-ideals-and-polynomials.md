---
id: ch-alg-rings
title: "环、理想、商环与多项式环"
---

# 环、理想、商环与多项式环

在模 $12$ 的算术里，若只关心除以 $4$ 的余数，就可以把 $1$ 和 $5$ 看成同一类。用 $2$ 去乘，得到 $2$ 和 $10$，仍在同一类里。但若想从结果倒推出原来的类，就会遇到困难。$2$ 乘 $11$ 在模 $12$ 下也等于 $10$，而 $11$ 和 $5$ 除以 $4$ 的余数不同。

这里有两个问题。换代表元后乘积是否仍在同一类，决定了能否在类之间定义乘法。知道乘积和一个因子能否恢复另一个因子，则要看乘法能否消去。本章从 @ref(prop-alg-quotient-well-defined) 中的代表元检验出发，把这两个问题从整数推广到多项式，最后用余式构造新的域 [@dummit-foote; @artin-algebra]。

## 环的定义与基本分类 {#sec-alg-ring-basics}

### 同一个集合上的加法与乘法

::: definition {#def-alg-ring title="环与含幺环"}
设集合 $R$ 上给定加法与乘法两种二元运算，乘积简写为 $ab$。若加法使 $R$ 成为阿贝尔群，乘法满足结合律，且对任意 $a,b,c\in R$ 都有左右分配律

$$
\begin{aligned}
a\left(b+c\right)&=ab+ac,\\
\left(a+b\right)c&=ac+bc,
\end{aligned}
$$ {#eq-alg-distributive}

则称 $R$ 为**环**（ring）。若存在 $1\in R$ 使得对每个 $a\in R$ 都有 $1a=a1=a$，称为**含幺环**（unital ring）。若对任意 $a,b$ 有 $ab=ba$，称为**交换环**（commutative ring）。
:::

**本篇约定**　除非特别说明，环都有乘法单位元，环同态保持单位元，子环与原环共用单位元。允许 $1=0$。这时环只有一个元素，称为**零环**（zero ring）。

为什么 $1=0$ 会有这个后果？在加法群中，从 $a0=a\left(0+0\right)=a0+a0$ 两边减去 $a0$，得到 $a0=0$。另一条分配律给出 $0a=0$。若 $1=0$，就有 $a=a1=a0=0$。同样，从 $a\left(-b\right)+ab=a0=0$ 可推出 $a\left(-b\right)=-\left(ab\right)$，左边因子带负号时也成立。

::: table {#tab-alg-ring-examples caption="按通常的加法和乘法判断环结构"}
| 对象 | 判断依据 |
| --- | --- |
| $\NN$ | $1$ 没有加法逆元 |
| $\ZZ,\QQ,\RR,\CC$ | 都是含幺交换环 |
| $\ZZ_n$，$n\ge1$ | 剩余类的加法与乘法相容 |
| $M_n\left(\RR\right)$，$n\ge2$ | 单位矩阵为幺元，乘法一般不可交换 |
| $\RR\left[x\right]$ | 常数多项式 $1$ 为幺元，乘法可交换 |
:::

这里 $\ZZ_n$ 表示模 $n$ 剩余类环。由 @ref(ex-alg-10)，先取剩余类再做加法或乘法，与先计算再取类的结果相同。结合律和分配律因此从整数运算继承下来。$\ZZ_1$ 是零环。模数明确时，常用 $a$ 简记剩余类 $\left[a\right]_n$。

若 $S\subseteq R$ 含 $1_R$，对减法和乘法封闭，就称为 $R$ 的**子环**（subring）。这个条件已经给出加法子群，因为 $1-1=0$、$0-a=-a$，而 $a+b=a-\left(-b\right)$。例如 $\ZZ$ 是 $\QQ$ 的子环。偶数集 $2\ZZ$ 对减法和乘法也封闭，但不含 $1$，按本篇约定不能称为 $\ZZ$ 的子环。

### 乘法何时可以消去

若存在 $b$ 使 $ab=ba=1$，称 $a$ 是**可逆元**（unit），$b$ 是它的逆元。所有可逆元组成乘法群 $R^\times$。事实上，$1$ 可逆，可逆元的逆仍可逆，若 $u,v$ 可逆，则 $uv$ 的逆是 $v^{-1}u^{-1}$。

若 $a\ne0$ 且存在 $b\ne0$ 使 $ab=0$ 或 $ba=0$，称 $a$ 为**零因子**（zero divisor）。可逆元不能是零因子。例如 $ab=0$ 时若 $a$ 可逆，左乘 $a^{-1}$ 就有 $b=0$。在 $\ZZ$ 中，$2$ 既不可逆也不是零因子。

在交换环中，固定 $a\ne0$。若 $ab=ac$，则 $a\left(b-c\right)=0$。所以只要 $a$ 不是零因子，就可以消去 $a$。反过来，若 $ab=0$ 且 $b\ne0$，等式 $ab=a0$ 已经给出消去失败的反例。例如在 $\ZZ_6$ 中，$2\cdot3=0$，因而 $2\cdot1=2\cdot4$。

::: definition {#def-alg-domain-field title="整环、除环与域"}
以下三种环都要求 $1\ne0$。无零因子的交换环称为**整环**（integral domain）。每个非零元都可逆的环称为**除环**（division ring），如四元数除环。乘法可交换的除环称为**域**（field）。
:::

::: table {#tab-alg-ring-taxonomy caption="非零含幺环中，消去与求逆的区别"}
| 环 | 非零元能否消去 | 哪些元可逆 |
| --- | --- | --- |
| $\ZZ$ | 都能 | $1,-1$ |
| $\ZZ_6$ | 有些不能 | $1,5$ |
| $\QQ$ | 都能 | 所有非零元 |
| $M_2\left(\RR\right)$ | 有些不能 | 行列式非零的矩阵 |
:::

::: example {#exa-alg-zn-unit title="用最大公约数区分可逆元与零因子"}
设 $n\ge2$，$0<a<n$，记 $d=\gcd\left(a,n\right)$。若 $d=1$，由 @ref(thm-alg-bezout) 有 $ua+vn=1$，所以 $\left[u\right]_n$ 是 $\left[a\right]_n$ 的逆。若 $d>1$，则 $0<n/d<n$，且

$$
a\cdot\left(n/d\right)=\left(a/d\right)n.
$$ {numbered=false}

这就找到了被 $\left[a\right]_n$ 乘成零的非零元。特别地，素数 $p$ 给出域 $\FF_p=\ZZ_p$。合数 $n$ 则有非平凡因子，$\ZZ_n$ 有零因子。
:::

::: proposition {#prop-alg-finite-domain-field title="有限整环必为域"}
若 $R$ 是有限整环，则每个非零元都可逆。
:::

::: proof
取 $a\ne0$。由消去律，映射 $x\mapsto ax$ 是从 $R$ 到自身的单射。像有与 $R$ 同样多的元素，有限性迫使像等于 $R$。特别地，$1$ 有原像 $b$，即 $ab=1$。交换律给出 $ba=1$。
:::

有限性恰好用在单射推出满射的那一步。在 $\ZZ$ 上，$x\mapsto2x$ 是单射，但像中没有 $1$。

::: exercise {#ex-alg-finite-cancel title="有限交换环中还有第三种非零元吗"}
设 $R$ 是有限非零交换环。证明每个非零元恰好属于可逆元和零因子中的一类。与 @ref(prop-alg-finite-domain-field) 相比，这里没有假设整个环满足消去律。
:::

::: solution {fold="closed"}
固定 $a\ne0$。若乘 $a$ 的映射不是单射，就有 $ax=ay$ 且 $x\ne y$，所以 $a\left(x-y\right)=0$，$a$ 为零因子。若是单射，有限性使其为满射，$1$ 的原像就是 $a$ 的逆。可逆元不可能将非零元乘成零，故两类互斥。
:::

## 理想、环同态与商环 {#sec-alg-ideals-quotients}

### 加法子群还缺什么条件

环的加法群是阿贝尔群，所以任意加法子群 $I$ 都是正规子群。照 @ref(def-alg-quotient-group) 取陪集，已经能做加法。要在这些陪集之间做乘法，还得保证对每个 $i\in I$，把 $a$ 换成 $a+i$ 后，乘积仍在原来的陪集里。

::: definition {#def-alg-ideal title="双边理想与主理想"}
设 $I$ 是 $R$ 的加法子群。若对任意 $i\in I$、$r\in R$ 都有 $ri\in I$ 且 $ir\in I$，称 $I$ 是 $R$ 的**双边理想**（two-sided ideal），记作 $I\trianglelefteq R$。下文的理想均指双边理想。在交换环中只需检验一侧的吸收性。

在交换环中，由 $a$ 生成的**主理想**（principal ideal）为

$$
\left(a\right)=Ra=\left\{ra\mid r\in R\right\}.
$$ {#eq-alg-principal-ideal}
:::

两个倍数之差仍是倍数，任意环元素乘上一个倍数也仍是倍数。又有 $a=1a$，而含 $a$ 的理想必须含 $a$ 的所有倍数。因此 $\left(a\right)$ 恰是含 $a$ 的最小理想。

若理想含可逆元 $u$，便含 $u^{-1}u=1$，进而含每个 $r=r1$。所以真理想（proper ideal）不可能含 $1$。例如 $2\ZZ$ 是 $\ZZ$ 的真理想。相反，$\ZZ$ 虽是 $\QQ$ 的子环，却不是其理想，因为 $1\in\ZZ$，而 $\left(1/2\right)\cdot1\notin\ZZ$。

### 代表元的选择与商环的乘法

::: proposition {#prop-alg-ideal-test title="陪集乘法与代表元无关的充要条件"}
设 $I$ 是环 $R$ 的加法子群，记 $\left[a\right]=a+I$。规定 $\left[a\right]\left[b\right]=\left[ab\right]$。这种乘法与代表元无关，当且仅当 $I$ 是双边理想。
:::

::: proof
**必要性**　若乘法良定义，对任意 $i\in I$ 有 $\left[i\right]=\left[0\right]$。把等式从左、右分别乘 $\left[r\right]$，就得到 $\left[ri\right]=\left[0\right]$ 和 $\left[ir\right]=\left[0\right]$，这正是两侧的吸收性。

**充分性**　若 $a'=a+i$、$b'=b+j$，其中 $i,j\in I$，则

$$
a'b'-ab=aj+ib+ij.
$$ {numbered=false}

理想的吸收性使右端三项都在 $I$ 中，加法封闭性使它们的和也在 $I$ 中。因此 $\left[a'b'\right]=\left[ab\right]$。整个推导没有交换任何两个因子的次序。
:::

::: definition {#def-alg-quotient-ring title="商环"}
对双边理想 $I$，在加法陪集全体 $R/I$ 上定义

$$
\begin{aligned}
\left[a\right]+\left[b\right]&=\left[a+b\right],\\
\left[a\right]\left[b\right]&=\left[ab\right].
\end{aligned}
$$ {#eq-alg-quotient-ring-ops}

所得的环称为**商环**（quotient ring）。其中 $\left[a\right]=\left[b\right]$ 当且仅当 $a-b\in I$，也写作 $a\equiv b\pmod I$。
:::

加法来自商群，乘法由 @ref(prop-alg-ideal-test) 保证良定义。结合律和分配律可直接在代表元上计算，例如 $\left(\left[a\right]\left[b\right]\right)\left[c\right]=\left[\left(ab\right)c\right]=\left[a\left(bc\right)\right]$。零元为 $\left[0\right]$，幺元为 $\left[1\right]$。当 $I=R$ 时，这两个类相等，所得 $R/R$ 就是零环。

::: example {#exa-alg-quotient-four title="四个陪集的乘法能否消去"}
在 $R=\ZZ_{12}$ 中取 $I=\left(4\right)=\left\{0,4,8\right\}$。用 $C_j=j+I$ 表示陪集，其中 $j=0,1,2,3$。各类里的三个数相差 $4$ 的倍数。固定乘数 $2$，观察每一行的三个乘积。

![模十二的四个陪集分别乘二，第一、三行落在零类，第二、四行落在二类](../assets/figures/fig-alg-quotient-product.svg) {#fig-alg-quotient-product caption="先在模 12 下计算，再按模 4 的余数分组。同一行的三个乘积落在同一类，来自不同行的乘积也可能落在同一类。"}

例如 $C_1$ 中的 $1,5,9$ 分别变成 $2,10,6$，都在 $C_2$ 中。这解释了开篇的第一件事。再看 $C_3$，它也被送到 $C_2$。所以 $C_2C_1=C_2C_3$，却有 $C_1\ne C_3$。原因是 $C_2\ne C_0$ 而 $C_2^2=C_0$。
:::

::: exercise {#ex-alg-one-sided title="只检查一侧的吸收性够吗"}
在 $R=M_2\left(\RR\right)$ 中，令 $I$ 为第二列为零的矩阵全体。证明它是加法子群且满足 $RI\subseteq I$，再找出两个代表同一陪集的矩阵，右乘同一矩阵后落在不同陪集中。
:::

::: solution {fold="closed"}
相减不改变第二列为零的条件，零矩阵也在其中。左乘把每列分别作线性变换，故零列仍是零列。记 $E_{ij}$ 为第 $\left(i,j\right)$ 元是 $1$、其余元素为零的矩阵。$E_{11}$ 与零矩阵同类，但右乘 $E_{12}$ 后分别得到 $E_{12}$ 和零矩阵。二者之差的第二列不为零，故不再同类。
:::

### 环同态的核与像

设 $R,S$ 是含幺环。映射 $\varphi\colon R\to S$ 称为**环同态**（ring homomorphism），若它保持加法、乘法和单位元，即

$$
\begin{aligned}
\varphi\left(a+b\right)&=\varphi\left(a\right)+\varphi\left(b\right),\\
\varphi\left(ab\right)&=\varphi\left(a\right)\varphi\left(b\right),\\
\varphi\left(1_R\right)&=1_S.
\end{aligned}
$$ {numbered=false}

由加法群同态的性质，$\varphi\left(0_R\right)=0_S$，核 $K=\ker\varphi$ 是加法子群。若 $i\in K$，则 $\varphi\left(ri\right)=\varphi\left(r\right)0_S=0_S$，同理 $\varphi\left(ir\right)=0_S$。所以核是理想。反过来，每个理想 $I$ 都是自然投射 $r\mapsto\left[r\right]$ 的核。投射到零环也保持单位元，因为此时 $\left[1\right]=\left[0\right]$。

::: theorem {#thm-alg-ring-first-iso title="环的第一同构定理"}
若 $\varphi\colon R\to S$ 为环同态，$K=\ker\varphi$，则下列映射是环同构。

$$
\begin{aligned}
\bar\varphi\colon R/K&\to\im\varphi,\\
\left[a\right]&\mapsto\varphi\left(a\right).
\end{aligned}
$$ {numbered=false}
:::

::: proof
对加法群应用 @ref(thm-alg-first-iso)，得到从商群到像的加法群同构。具体地，$\left[a\right]=\left[b\right]$ 等价于 $a-b\in K$，也就等价于 $\varphi\left(a\right)=\varphi\left(b\right)$。这同时保证了良定义与单射。像中的元素都有原像，故满射。

还要验证乘法和单位元。由定义，$\bar\varphi\left(\left[ab\right]\right)=\varphi\left(a\right)\varphi\left(b\right)$，并且 $\bar\varphi\left(\left[1\right]\right)=1_S$。因此像是 $S$ 的子环，上述双射是环同构。
:::

回到 @ref(exa-alg-quotient-four)。将模 $12$ 的类送到模 $4$ 的类，因 $4\mid12$，换代表元不影响结果。这是满同态，核为 $I$，所以 $\ZZ_{12}/I\cong\ZZ_4$。同理，整数到模 $5$ 剩余类的投射给出 $\ZZ/5\ZZ\cong\FF_5$。

::: exercise {#ex-alg-keep-one title="保持加法和乘法就够了吗"}
在按分量运算的环 $\ZZ\times\ZZ$ 中，映射 $n\mapsto\left(n,0\right)$ 是否满足本篇的环同态定义？换成 $n\mapsto\left(n,n\right)$ 呢？
:::

::: solution {fold="closed"}
两者都保持加法和乘法。目标环的幺元是 $\left(1,1\right)$，第一种映射却把 $1$ 送到 $\left(1,0\right)$。第二种映射保持幺元，是环同态。其核为零，像是对角子环，不能把第一同构定理中的像直接换成整个目标环。
:::

### 从理想判断商环能否消去和求逆

以下设 $R$ 为交换环。理想 $I,J$ 的和 $I+J$ 由所有 $i+j$ 组成，交 $I\cap J$ 由两者的公共元素组成。积 $IJ$ 由乘积 $ij$ 的所有有限和组成，其中 $i\in I$、$j\in J$。三者都对相减与乘任意环元素封闭。例如 $r\left(ij\right)=\left(ri\right)j$，故有限和乘 $r$ 后仍在 $IJ$ 中。又因每个 $ij$ 同时属于 $I,J$，有 $IJ\subseteq I\cap J$。等号何时会失败，见 @ref(ex-alg-45)。

若真理想 $P$ 满足 $ab\in P$ 必有 $a\in P$ 或 $b\in P$，称为**素理想**（prime ideal）。若真理想 $M$ 与 $R$ 之间没有严格居中的理想，称为**极大理想**（maximal ideal）。

::: table {#tab-alg-ideal-types caption="交换环中的五种理想名称可以重叠"}
| 名称 | 判定条件 |
| --- | --- |
| 零理想 | 只含 $0$ |
| 单位理想 | 含 $1$，因而等于 $R$ |
| 主理想 | 可由一个元素生成 |
| 素理想 | 真理想，包含乘积就包含至少一个因子 |
| 极大理想 | 在所有真理想中按包含关系极大 |
:::

::: theorem {#thm-alg-prime-maximal title="素理想与极大理想的商环刻画"}
设 $I$ 为含幺交换环 $R$ 的真理想。则 $R/I$ 是整环当且仅当 $I$ 是素理想，$R/I$ 是域当且仅当 $I$ 是极大理想。特别地，每个极大理想都是素理想。
:::

::: proof
**消去**　真理想不含 $1$，所以 $\left[1\right]\ne\left[0\right]$。乘积 $\left[a\right]\left[b\right]$ 为零等价于 $ab\in I$。要求此时至少有一个因子为零，恰好是要求 $a\in I$ 或 $b\in I$。这就证明了第一条。

**从域推出极大性**　若 $R/I$ 是域，设理想 $J$ 严格包含 $I$。取 $a\in J\setminus I$，则 $\left[a\right]$ 可逆。设其逆为 $\left[b\right]$，故 $ab-1\in I\subseteq J$。又 $ab\in J$，相减得 $1\in J$，所以 $J=R$。

**从极大性构造逆元**　若 $I$ 极大，取 $a\notin I$。理想 $I+\left(a\right)$ 含 $a$，严格包含 $I$，只能等于 $R$。于是存在 $u\in I,b\in R$ 使 $u+ba=1$。取类得到 $\left[b\right]\left[a\right]=\left[1\right]$。这就给出了任意非零类的逆。最后，由域必为整环得到极大理想必为素理想。
:::

例如在 $\ZZ$ 中，$\left(0\right)$ 是素理想，因为商环同构于 $\ZZ$。它不是极大理想，因为 $\left(0\right)\subsetneq\left(2\right)\subsetneq\ZZ$。而 $\left(2\right)$ 既是主理想，也是极大理想和素理想。

## 多项式环与不可约多项式 {#sec-alg-polynomials}

### 形式相等与取值相同

::: definition {#def-alg-poly-ring title="一元多项式环"}
设 $R$ 是含幺交换环。用不定元（indeterminate）$x$ 记录系数的位置，把只有有限个非零项的系数序列写成

$$
f\left(x\right)=\sum_{i=0}^n a_ix^i.
$$ {#eq-alg-polynomial}

其中 $a_i\in R$，$n\ge0$。高次项可以补零。两个多项式相等，指每个位置的系数相等。若 $g$ 的系数为 $b_i$，则 $f+g$ 与 $fg$ 的第 $k$ 次项系数分别为

$$
a_k+b_k,\qquad\sum_{i+j=k}a_i b_j.
$$ {numbered=false}

按这两种运算得到的环称为**一元多项式环**（polynomial ring），记作 $R\left[x\right]$。
:::

加法群的性质逐项继承自 $R$。乘法的结合律可以固定 $k$ 检查。若 $h$ 的系数是 $c_\ell$，则 $\left(fg\right)h$ 和 $f\left(gh\right)$ 的第 $k$ 次项系数都是 $\displaystyle\sum_{i+j+\ell=k}a_i b_j c_\ell$。交换律和分配律也由有限求和得到，乘法单位元为常数多项式 $1$。

::: table {#tab-alg-poly-terms caption="从系数读出多项式的基本数据"}
| 术语 | 含义 |
| --- | --- |
| 系数（coefficient） | 第 $i$ 次项对应的 $a_i$ |
| 次数（degree） | 非零系数的最高下标，约定 $\deg 0=-\infty$ |
| 首项系数（leading coefficient） | 非零多项式最高次项的系数 |
| 首一（monic） | 非零且首项系数为 $1$ |
| 根（root） | 使 $f\left(\alpha\right)=0$ 的元素 $\alpha$ |
:::

求值是把 $x$ 换成指定的环元素。由于求和和乘法都与代入相容，固定 $\alpha\in R$ 得到环同态 $f\mapsto f\left(\alpha\right)$，常数多项式 $1$ 也被送到 $1$。即使两个多项式在每一点取值相同，也不一定形式相等。例如在 $\FF_2\left[x\right]$ 中，$x^2-x$ 的二次项系数为 $1$，但在 $0,1$ 处取值都为零。

::: example {#exa-alg-f5-poly title="有限域上的多项式运算"}
在 $\FF_5\left[x\right]$ 中取 $f=3x+4$、$g=2x+3$。相加得到 $5x+7=2$。相乘时，含 $x$ 的两项分别贡献 $3\cdot3$ 和 $4\cdot2$。于是

$$
\begin{aligned}
fg&=6x^2+17x+12\\
&=x^2+2x+2.
\end{aligned}
$$ {numbered=false}
:::

若 $R$ 是整环，非零多项式 $f,g$ 的首项系数相乘不为零，最高次项不会消失。于是 $\deg\left(fg\right)=\deg f+\deg g$，且 $R\left[x\right]$ 仍是整环。若系数环有零因子，这个论证就会失效。例如在 $\ZZ_6\left[x\right]$ 中，

$$
\left(2x+1\right)\left(3x+1\right)=5x+1.
$$ {numbered=false}

### 带余除法与贝祖等式

::: theorem {#thm-alg-poly-division title="域上多项式的带余除法"}
设 $F$ 为域，$f,g\in F\left[x\right]$ 且 $g\ne0$。存在唯一一对 $q,r\in F\left[x\right]$ 使得

$$
f=qg+r,\quad\deg r<\deg g.
$$ {#eq-alg-poly-div}
:::

::: proof
**存在性**　从 $q=0,r=f$ 开始，始终保持 $f=qg+r$。若 $r=0$ 或 $\deg r<\deg g$，计算结束。否则设 $r,g$ 的首项分别为 $ax^m,bx^n$，$m\ge n$。取 $t=ab^{-1}x^{m-n}$，同时更新

$$
q\gets q+t,\qquad r\gets r-tg.
$$ {numbered=false}

由于 $tg$ 与旧余式的首项相同，新的余式为零或次数严格下降。非负整数不可能无限下降，故过程必定终止。

**唯一性**　若还有 $f=q'g+r'$，则 $\left(q-q'\right)g=r'-r$。若 $q\ne q'$，左端次数至少为 $\deg g$，右端次数却小于 $\deg g$。故 $q=q'$，随之 $r=r'$。
:::

::: example {#exa-alg-f5-division title="首项系数为二时怎样消元"}
在 $\FF_5\left[x\right]$ 中用 $g=2x+1$ 除 $f=x^2+1$。因 $2\cdot3=1$，先取商的首项 $3x$，再消去一次项。

$$
\begin{aligned}
f-3xg&=2x+1,\\
\left(2x+1\right)-g&=0.
\end{aligned}
$$ {numbered=false}

所以 $q=3x+1$，乘回得 $6x^2+5x+1=x^2+1$。在 $\ZZ\left[x\right]$ 中，若用 $2x+1$ 除 $x$ 并要求余式为常数，就必须找整数 $c$ 使 $2c=1$，这是做不到的。
:::

::: exercise {#ex-alg-monic-division title="系数环不是域时，首一除式够不够"}
设 $R$ 是非零交换环，$g\in R\left[x\right]$ 首一。说明 @ref(thm-alg-poly-division) 的两部分证明为何依然成立。在 $\ZZ_6\left[x\right]$ 中用 $x+2$ 除 $2x^2+1$ 验算。
:::

::: solution {fold="closed"}
首项系数为 $1$，所以每步消元只需乘以 $ax^{m-n}$。即使 $R$ 有零因子，非零多项式与首一多项式相乘也保留前者的首项系数，唯一性证明中的次数等式仍成立。例中先减 $2x\left(x+2\right)$ 得 $2x+1$，再减 $2\left(x+2\right)$ 得 $3$，所以商为 $2x+2$，余式为 $3$。
:::

::: proposition {#prop-alg-poly-bezout title="首一最大公因式与多项式贝祖等式"}
设 $f,g\in F\left[x\right]$ 不同时为零。存在唯一首一多项式 $d$，它整除 $f,g$，且每个公因式都整除 $d$。称 $d$ 为首一最大公因式，记为 $\gcd\left(f,g\right)$。存在 $u,v\in F\left[x\right]$ 使

$$
uf+vg=d.
$$ {#eq-alg-poly-bezout}
:::

::: proof
若 $g\ne0$，做一次带余除法 $f=qg+r$。每个公因式都整除 $r=f-qg$。反过来，$g,r$ 的公因式也整除 $f$。用 $\left(g,r\right)$ 替换 $\left(f,g\right)$ 不改变公因式的集合。重复这一步，非零余式的次数严格下降，最后得到 $\left(h,0\right)$，其中 $h\ne0$。若一开始 $g=0$，直接取 $h=f$。

此时公因式恰是 $h$ 的因式。把 $h$ 除以首项系数得到 $d$。任何两个满足条件的首一多项式互相整除，故只相差一个非零常数因子，比较首项可知它们相等。每次求余都是用前两项作多项式线性组合，逐步回代就把 $h$ 写成 $f,g$ 的线性组合。再作同样的首一化就得到 @ref(eq-alg-poly-bezout)。
:::

例如在 $\QQ\left[x\right]$ 中取 $f=x^2+1$、$g=x+1$。由 $f=\left(x-1\right)g+2$，下一步余式为零。最后的非零余式为 $2$，首一化后得到 $1$。把上式两边同除以 $2$，就有

$$
\tfrac12 f-\tfrac12\left(x-1\right)g=1.
$$ {numbered=false}

### 不可约性与系数域

域 $F$ 上的非常数多项式若能写成两个正次数多项式的乘积，就称为**可约**（reducible），否则称为**不可约**（irreducible）。两因子的次数都严格小于原次数，因为乘积次数等于两者之和。非零常数可逆，不计作这种分解的因子。

用 $x-a$ 除 $f$，所得余式是常数。在 $f=\left(x-a\right)q+r$ 中代入 $a$，得 $r=f\left(a\right)$。因此 $a$ 是根当且仅当 $x-a$ 整除 $f$。二次或三次多项式的非平凡分解必含一次因子，所以在这两种次数下，无根等价于不可约。四次多项式可能分成两个二次因子，例如 $\left(x^2+1\right)^2$ 在实数域上无根却可约。

::: example {#exa-alg-split-change title="同一个式子在三个域上"}
实数的平方非负，所以 $x^2+1$ 在 $\RR$ 上无根，因而不可约。在 $\CC$ 上，它等于 $\left(x-\mathrm i\right)\left(x+\mathrm i\right)$。在 $\FF_5$ 上，$2^2=-1$，它等于 $\left(x-2\right)\left(x+2\right)$。判定不可约性时必须给出系数域。
:::

### 余式如何表示商环中的元素 {#sec-alg-poly-residues}

取 $f\in F\left[x\right]$，$\deg f=n\ge1$。在 $F\left[x\right]/\left(f\right)$ 中，两个多项式同类恰好表示它们的差是 $f$ 的倍数。对任意 $g$，由 @ref(eq-alg-poly-div) 写 $g=qf+r$，就有 $\left[g\right]=\left[r\right]$。若两个次数小于 $n$ 的余式同类，它们的差是 $f$ 的倍数，次数却小于 $n$，所以差为零。

因此令 $\alpha=\left[x\right]$，每个类恰有一种表示

$$
a_0+a_1\alpha+\cdots+a_{n-1}\alpha^{n-1}.
$$ {numbered=false}

常数类可以直接写成常数，因为不同常数的差不可能是 $f$ 的倍数。计算乘积时先乘再除以 $f$ 取余，等价于用 $f\left(\alpha\right)=0$ 逐步降低次数。若 $F$ 有 $q$ 个元素，$n$ 个系数各有 $q$ 种选择，商环共有 $q^n$ 个元素。这个计数不要求 $f$ 不可约。

::: example {#exa-alg-construct-c title="由实多项式商环构造复数域"}
在 $\RR\left[x\right]/\left(x^2+1\right)$ 中，$\alpha=\left[x\right]$ 满足 $\alpha^2=-1$。例如 $\left(1+\alpha\right)\left(2-\alpha\right)=3+\alpha$。怎样证明整个商环都按复数的规则运算？

取复数域中已有的虚数单位 $\mathrm i$，考虑求值同态 $\psi\colon\RR\left[x\right]\to\CC$，$g\mapsto g\left(\mathrm i\right)$。每个 $a+b\mathrm i$ 都有原像 $a+bx$，故满射。若 $g$ 除以 $x^2+1$ 的余式为 $a+bx$，则 $g\left(\mathrm i\right)=a+b\mathrm i$。因 $a,b$ 都是实数，这个值为零恰好表示 $a=b=0$。所以核是 $\left(x^2+1\right)$，由 @ref(thm-alg-ring-first-iso) 得

$$
\RR\left[x\right]/\left(x^2+1\right)\cong\CC.
$$ {#eq-alg-r-mod-c}

这个同构把商环中的 $\alpha$ 送到复数域中的 $\mathrm i$。
:::

::: theorem {#thm-alg-irred-field title="不可约多项式与商环成域的条件"}
设 $F$ 是域，$f\in F\left[x\right]$ 为非常数多项式。则

$$
\begin{aligned}
&F\left[x\right]/\left(f\right)\text{ 是域}\\
&\iff f\text{ 在 }F\left[x\right]\text{ 中不可约}.
\end{aligned}
$$ {#eq-alg-irred-field}
:::

::: proof
**必要性**　若 $f=gh$ 且两个因子次数都为正，则 $g,h$ 的次数都小于 $\deg f$。所以 $\left[g\right],\left[h\right]$ 均非零，乘积却为 $\left[f\right]=0$，这与域中没有零因子矛盾。

**充分性**　若 $f$ 不可约，取任意非零类 $\left[g\right]$。因为 $f\nmid g$，两者没有正次数公因式。否则这个因式与 $f$ 只差非零常数倍，会推出 $f\mid g$。因此 $\gcd\left(f,g\right)=1$。由 @ref(prop-alg-poly-bezout)，存在 $u,v$ 使 $uf+vg=1$。取类得到 $\left[v\right]\left[g\right]=\left[1\right]$。由于 $\deg f\ge1$，$\left[1\right]\ne\left[0\right]$，故所得商环是域。
:::

::: exercise {#ex-alg-four-elements title="同样四个元素，乘法有何不同"}
在 $\FF_2\left[x\right]$ 中分别用 $x^2+x+1$ 与 $x^2+1$ 作模多项式。两次都记 $\alpha=\left[x\right]$。分别计算 $\alpha\left(\alpha+1\right)$ 与 $\left(\alpha+1\right)^2$，判断哪个商环是域。
:::

::: solution {fold="closed"}
两边的元素都是 $0,1,\alpha,\alpha+1$。在第一个商环中，$\alpha^2=\alpha+1$，故 $\alpha\left(\alpha+1\right)=1$，$\left(\alpha+1\right)^2=\alpha$。每个非零元都有逆。这也与 $x^2+x+1$ 在 $0,1$ 处都取 $1$ 相符。

在第二个商环中，$\alpha^2=1$，所以 $\alpha\left(\alpha+1\right)=1+\alpha$，而 $\left(\alpha+1\right)^2=0$。非零元 $\alpha+1$ 的平方为零，故商环不是域。
:::

设 $K$ 是包含 $F$ 的域，称 $K$ 为 $F$ 的扩域，$F$ 为基域。若 $K$ 中的元素 $\beta$ 是某个非零基域多项式的根，称它为代数元。以 $\beta$ 为根的最低次首一多项式称为**最小多项式**（minimal polynomial）。若有两个这样的多项式，相减就会得到次数更低且在 $\beta$ 处取零的多项式，故差只能为零。若它可约，在 $\beta$ 处求值后至少一个低次因子为零，仍与最低次数矛盾。@ref(sec-alg-extensions) 将由此求出 $F$ 与 $\beta$ 生成的域在 $F$ 上的维数。

### 整环的分解性质与分式域（选读）

带余除法还说明了 $F\left[x\right]$ 的理想为什么都是主理想。在非零理想中选一个次数最低的非零多项式 $g$。对理想中任意 $f$ 做除法，余式 $f-qg$ 仍在理想中。若余式非零，就与所选次数最低矛盾。因此理想恰为 $\left(g\right)$。零理想本身由 $0$ 生成。

允许用非负整数度量非零元素，且带余除法总能使非零余数的度量严格小于除数的度量，这样的整环称为欧几里得整环（ED）。整数取绝对值，域上的非零多项式取次数。上面的最小值论证表明，每个这样的环都是主理想整环（PID），即每个理想都是主理想的整环。

一个非零非可逆元若每次分解为两个因子时都至少有一个因子可逆，就称为**不可约元**。唯一分解整环（UFD）要求每个非零非可逆元能分解为不可约元的乘积，且除去次序和可逆因子后分解唯一。常见的包含关系为

$$
\begin{aligned}
\text{域}&\subsetneq\mathrm{ED}\subsetneq\mathrm{PID},\\
\mathrm{PID}&\subsetneq\mathrm{UFD}\subsetneq\text{整环}.
\end{aligned}
$$ {#eq-alg-domain-chain}

域中除以非零元可以取余数为零。整数环允许带余除法，但 $2$ 没有乘法逆元，所以欧几里得整环未必是域。其余严格包含的例子及一般的分解理论见文献中关于整环的讨论 [@dummit-foote]。

**主理想整环为什么有唯一分解**　首先，递增理想链的并仍为理想，因为任意两个元素都在链中的某个共同理想里。并理想由一个元素生成，而这个元素已经落在某一项中，因此从这一项起链就稳定。若某个非零非可逆元不能分解为不可约元的乘积，它必可写成两个非可逆元之积，其中至少一个仍不能分解。选这个因子继续，得到严格递增的主理想链。这是因为 $a=bc\ne0$ 且 $c$ 不可逆时，若 $\left(a\right)=\left(b\right)$，就有 $b=ar=bcr$，消去 $b$ 得 $cr=1$，矛盾。于是分解必存在。

再取不可约元 $p$。若 $\left(p\right)\subseteq\left(a\right)$，则 $p=ab$，故 $a$ 或 $b$ 可逆。这使 $\left(a\right)$ 只能是全环或 $\left(p\right)$。所以 $\left(p\right)$ 极大，由 @ref(thm-alg-prime-maximal) 也是素理想。比较两种分解，第一种的一个不可约因子必整除第二种的某个不可约因子，两者只差可逆因子。消去配对的因子并重复，就得到唯一性。

**分式域**　任意整环 $R$ 都可构造分式域（fraction field）$\operatorname{Frac}\left(R\right)$。对 $b,d\ne0$，规定 $a/b=c/d$ 当且仅当 $ad=bc$。传递性用到消去律。若再有 $cf=de$ 且 $f\ne0$，就有 $adf=bcf=bde$，消去 $d$ 即得 $af=be$。

定义

$$
\begin{aligned}
\frac ab+\frac cd&=\frac{ad+bc}{bd},\\
\frac ab\cdot\frac cd&=\frac{ac}{bd}.
\end{aligned}
$$ {numbered=false}

把任一输入的分子和分母同乘一个非零元，两个结果的分子和分母也会同乘该元，因而结果的类不变。任意两个等值分数都可以这样扩分到同一分母，此时分子也相同，故两种运算良定义。整环保证分母的积非零。各运算律通分后归结为 $R$ 中的运算律，零元和幺元是 $0/1,1/1$，非零元 $a/b$ 的逆为 $b/a$。映射 $a\mapsto a/1$ 把 $R$ 嵌入这个域。例如 $\operatorname{Frac}\left(\ZZ\right)=\QQ$。取分式使非零元可逆，取商环则使指定理想中的元素都变为零。
