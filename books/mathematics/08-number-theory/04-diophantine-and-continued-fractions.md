---
id: ch-nt-diophantine
title: "丢番图方程、连分数与超越数"
---

# 丢番图方程、连分数与超越数

不定方程又称丢番图方程（Diophantine Equations），以古希腊数学家丢番图命名，旨在探求多项式方程的整数解或有理解[@hardy-wright; @ireland-rosen]。相较于实数或复数域上的代数方程，整数限制使看似朴素的方程往往隐藏着极为深邃的结构。本章从线性不定方程、勾股数组、佩尔方程、平方和与局部-整体原理出发，继而引入连分数、丢番图逼近与超越数理论。

## 经典丢番图方程与局部-整体原理 {#sec-nt-diophantine-eq}

### 线性不定方程与本原勾股数组

::: proposition {#prop-nt-linear-diophantine title="二元线性不定方程通解"}
设整数 $a, b$ 不全为零，$d = \gcd\left(a, b\right)$，$c \in \ZZ$。线性不定方程
  

$$
ax + by = c, \qquad x, y \in \ZZ
$$ {#eq-nt-linear-diophantine}

  存在整数解的充要条件为 $d \mid c$。若 $\left(x_0, y_0\right)$ 为其一组特解，则全部整数解由参数 $t \in \ZZ$ 给出为
  

$$
x = x_0 + \frac{b}{d} t, \qquad y = y_0 - \frac{a}{d} t.
$$ {#eq-nt-linear-diophantine-sol}
:::

::: proof
由裴蜀定理，$ax + by$ 的取值集合恰为 $d\ZZ$，故有解当且仅当 $d \mid c$。若 $\left(x, y\right)$ 与 $\left(x_0, y_0\right)$ 均为解，相减并除以 $d$ 得 $\left(a / d\right)\left(x - x_0\right) = -\left(b / d\right)\left(y - y_0\right)$。因 $\gcd\left(a / d, b / d\right) = 1$，由欧几里得引理知存在 $t \in \ZZ$ 使得 $x - x_0 = \left(b / d\right) t$，代回即得 $y - y_0 = -\left(a / d\right) t$。反之易验@ref(eq-nt-linear-diophantine-sol)恒满足原方程。
:::

例如方程 $6x + 9y = 30$ 满足 $\gcd\left(6, 9\right) = 3 \mid 30$，特解 $\left(2, 2\right)$ 给出全部整数解 $x = 2 + 3t$，$y = 2 - 2t$（$t \in \ZZ$）。

转向二次方程，最古老的范例莫过于勾股方程 $x^2 + y^2 = z^2$。若正整数三元组 $\left(x, y, z\right)$ 满足 $\gcd\left(x, y, z\right) = 1$，则称为本原勾股数组（Primitive Pythagorean Triple）。由于平方模 $4$ 仅余 $0$ 或 $1$，$x, y$ 必一奇一偶。

::: theorem {#thm-nt-pythagorean title="本原勾股数组的参数表示"}
在交换两直角边 $x, y$ 的意义下，方程 $x^2 + y^2 = z^2$ 的全体本原正整数解恰好由下式给出：
  

$$
x = m^2 - n^2, \qquad y = 2mn, \qquad z = m^2 + n^2,
$$ {#eq-nt-pythagorean}

  其中整数 $m > n > 0$ 满足 $\gcd\left(m, n\right) = 1$ 且 $m, n$ 奇偶性相异。
:::

::: proof
设 $y$ 为偶数，$x, z$ 为奇数且 $\gcd\left(x, y, z\right) = 1$。改写方程为 $\left(y / 2\right)^2 = \frac{z + x}{2} \cdot \frac{z - x}{2}$。设 $u = \left(z + x\right) / 2$，$v = \left(z - x\right) / 2$，则 $u + v = z$，$u - v = x$，故 $\gcd\left(u, v\right) = 1$。由于互素两正整数之积为完全平方，据算术基本定理必存在互素正整数 $m > n > 0$ 使得 $u = m^2$、$v = n^2$。由 $z = m^2 + n^2$ 为奇数知 $m, n$ 奇偶性相异，回代即得@ref(eq-nt-pythagorean)。反之易验满足条件的 $\left(m, n\right)$ 确生成本原解。
:::

例如取 $\left(m, n\right) = \left(2, 1\right)$ 得 $\left(3, 4, 5\right)$，取 $\left(3, 2\right)$ 得 $\left(5, 12, 13\right)$。而若放宽条件取奇偶性相同的 $\left(5, 3\right)$，虽仍得勾股数 $\left(16, 30, 34\right)$，却不再本原。

### 佩尔方程、二元二次型与高次丢番图方程

::: theorem {#thm-nt-pell title="佩尔方程的解结构"}
设 $D \in \NN^+$ 不是完全平方数，则佩尔方程（Pell's Equation）
  
  

$$
x^2 - D y^2 = 1
$$ {#eq-nt-pell}

  
  恒存在无穷多组正整数解。设 $\left(x_1, y_1\right)$ 为使得 $x_1 + y_1 \sqrt{D}$ 最小的基本正整数解，则全部正整数解 $\left(x_k, y_k\right)$（$k \in \NN^+$）唯一由幂次关系生成：
  

$$
x_k + y_k \sqrt{D} = \left(x_1 + y_1 \sqrt{D}\right)^k.
$$ {#eq-nt-pell-gen}
:::

例如对于 $x^2 - 2y^2 = 1$，基本解为 $\left(x_1, y_1\right) = \left(3, 2\right)$，依次生成 $\left(17, 12\right), \left(99, 70\right), \left(577, 408\right), \dots$，并满足线性递推 $x_{k+1} = 3 x_k + 4 y_k$，$y_{k+1} = 2 x_k + 3 y_k$。从代数数论视角看，@ref(eq-nt-pell)等价于实二次域 $\QQ\left(\sqrt{D}\right)$ 中范数为 $1$ 的单位条件 $N\left(x + y\sqrt{D}\right) = 1$，而@ref(eq-nt-pell-gen)正是狄利克雷单位定理在实二次域中的具体体现。基本解的实际求法依托于 $\sqrt{D}$ 的周期连分数展开（见@ref(sec-nt-continued-fractions)）。

更一般地，整系数二元二次型（Binary Quadratic Form）形如

$$
Q\left(x, y\right) = a x^2 + b xy + c y^2, \qquad a, b, c \in \ZZ,
$$ {numbered=false}

其判别式为 $\Delta = b^2 - 4ac$。高斯建立了二元二次型在 $\operatorname{SL}_2\left(\ZZ\right)$ 作用下的等价类理论与复合律。作为最经典的特例（对应 $Q\left(x, y\right) = x^2 + y^2$，$\Delta = -4$），费马两平方和定理给出精确刻画。

::: theorem {#thm-nt-two-squares title="费马两平方和定理"}
奇素数 $p$ 可表示为两个整数平方之和 $p = x^2 + y^2$，当且仅当 $p \equiv 1 \pmod{4}$。更一般地，正整数 $n$ 可表示为两个整数平方之和，当且仅当在 $n$ 的标准素因数分解中，所有满足 $q \equiv 3 \pmod{4}$ 的素因子均具有偶数次幂。
:::

例如 $13 = 2^2 + 3^2$，$29 = 2^2 + 5^2$，而 $21 = 3 \times 7$ 与 $91 = 7 \times 13$ 均不可表示为两平方之和。利用婆罗摩笈多–斐波那契恒等式 $\left(a^2 + b^2\right)\left(c^2 + d^2\right) = \left(ac - bd\right)^2 + \left(ad + bc\right)^2$（即高斯整数范数的乘法性），可由素数情形递推得出一般正整数的表示法。

当方程次数升至三次及以上时，丢番图问题展现出截然不同的深度：

- 费马大定理（Fermat's Last Theorem）：对任意整数 $n > 2$，方程 $x^n + y^n = z^n$ 不存在正整数解。其中 $n = 4$ 的情形可由费马本人创立的无限递降法（Infinite Descent）证明方程 $x^4 + y^4 = z^2$ 无正整数解而直接推得；而一般情形历时三百五十余年，最终由怀尔斯（Andrew Wiles）借助椭圆曲线的模性定理与伽罗瓦表示理论完成证明（修正稿发表于 1995 年）。
- 莫德尔方程（Mordell Equation）：形如 $y^2 = x^3 + k$（$k \in \ZZ \setminus \left\{0\right\}$），如 $y^2 = x^3 - 2$ 恰有整数解 $\left(3, \pm 5\right)$。它是椭圆曲线整数点理论的原型，西格尔（Siegel）定理保证其至多仅有有限个整数解。

### 局部-整体原理与希尔伯特第十问题

判定丢番图方程是否有解的一类强有力思想是局部-整体原理（Local-Global Principle）：若方程存在有理解，则它必然在实数域 $\RR$ 以及所有 $p$ 进数域 $\QQ_p$（从而模任意素数幂）中均局部可解；反之，局部处处可解能否保证整体有理解？

::: theorem {#thm-nt-hasse-minkowski title="哈塞–闵可夫斯基定理（Hasse–Minkowski Theorem）"}
有理系数二次型 $Q\left(x_1, \dots, x_n\right) = 0$ 存在非平凡有理零点，当且仅当它在实数域 $\RR$ 以及一切素数 $p$ 对应的 $p$ 进数域 $\QQ_p$ 中均存在非平凡零点。
:::

然而对于三次及以上方程，局部-整体原理一般不再成立——例如塞尔默（Selmer）反例 $3x^3 + 4y^3 + 5z^3 = 0$ 在 $\RR$ 与一切 $\QQ_p$ 中均有非零解，却无非平凡有理解。这一障碍的精细度量正是算术几何中的布劳尔–马宁障碍与沙法列维奇–泰特群。

更为根本的局限来自数理逻辑与可计算性理论：希尔伯特在 1900 年提出的第十问题询问，是否存在一种通用算法，能够在有限步内判定任意整系数多元多项式方程 $P\left(x_1, \dots, x_n\right) = 0$ 是否存在整数解。综合戴维斯（Davis）、普特南（Putnam）、罗宾逊（Robinson）与马季亚谢维奇（Matiyasevich）在 1970 年完成的 MRDP 定理给出了否定的最终回答——不存在这样的通用判定算法。这意味着一般丢番图方程的整数可解性在算法意义下是不可判定的。

## 连分数、丢番图逼近与超越数论 {#sec-nt-continued-fractions}

连分数将欧几里得算法延伸至全体实数，为实数的最佳有理逼近提供了统一而优美的机制[@hardy-wright]。

### 简单连分数与渐近分数

::: definition {#def-nt-continued-fraction title="简单连分数与渐近分数"}
形如
  

$$
x = a_0 + \cfrac{1}{a_1 + \cfrac{1}{a_2 + \cfrac{1}{\ddots}}}
$$ {#eq-nt-cf}

  的表达式称为简单连分数（Simple Continued Fraction），简记为 $x = \left[a_0; a_1, a_2, \dots\right]$，其中 $a_0 \in \ZZ$，其余部分商 $a_k \in \NN^+$（$k \geq 1$）。截断至第 $n$ 项得到的有理数 $p_n / q_n \coloneqq \left[a_0; a_1, \dots, a_n\right]$ 称为第 $n$ 个渐近分数（Convergent）。
:::

实数 $x$ 为有理数当且仅当其简单连分数有限（直接对应欧几里得算法的商序列）；$x$ 为无理数当且仅当其简单连分数无限且唯一。拉格朗日定理进一步刻画了周期情形：无理数 $x$ 的连分数最终循环，当且仅当 $x$ 是二次无理数（即某不可约整系数二次多项式的实根）。例如 $\sqrt{2} = \left[1; \overline{2}\right]$，其前五个渐近分数为 $1, 3/2, 7/5, 17/12, 41/29$。

::: proposition {#prop-nt-cf-recurrence title="渐近分数递推与行列式恒等式"}
取初始值 $p_{-2} = 0, p_{-1} = 1, q_{-2} = 1, q_{-1} = 0$。对一切 $n \geq 0$，渐近分数的分子与分母满足线性递推
  

$$
p_n = a_n p_{n-1} + p_{n-2}, \qquad q_n = a_n q_{n-1} + q_{n-2},
$$ {#eq-nt-cf-rec}

  且恒有行列式恒等式
  
  

$$
p_n q_{n-1} - p_{n-1} q_n = \left(-1\right)^{n-1}.
$$ {#eq-nt-cf-det}

  
  由此推知 $\gcd\left(p_n, q_n\right) = 1$，相邻渐近分数之差满足 $\left\lvert \frac{p_n}{q_n} - \frac{p_{n-1}}{q_{n-1}} \right\rvert = \frac{1}{q_n q_{n-1}}$，且对无理数 $x$ 恒有误差界 $\left\lvert x - \frac{p_n}{q_n} \right\rvert < \frac{1}{q_n q_{n+1}} < \frac{1}{q_n^2}$。
:::

::: proof
递推@ref(eq-nt-cf-rec)可写成矩阵乘积形式：
  

$$
\begin{bmatrix} p_n & p_{n-1} \\ q_n & q_{n-1} \end{bmatrix}
    = \begin{bmatrix} p_{n-1} & p_{n-2} \\ q_{n-1} & q_{n-2} \end{bmatrix}
    \begin{bmatrix} a_n & 1 \\ 1 & 0 \end{bmatrix}
    = \prod_{k=0}^{n} \begin{bmatrix} a_k & 1 \\ 1 & 0 \end{bmatrix}.
$$ {numbered=false}

  两边取行列式，因每个因子矩阵的行列式均为 $-1$，立得 $p_n q_{n-1} - p_{n-1} q_n = \left(-1\right)^{n+1} = \left(-1\right)^{n-1}$。由裴蜀定理立推 $\gcd\left(p_n, q_n\right) = 1$；再除以 $q_n q_{n-1}$ 即得相邻差公式。
:::

连分数是求解佩尔方程的标准利器：设非平方正整数 $D$ 的连分数周期长度为 $\ell$，记 $\sqrt{D} = \left[a_0; \overline{a_1, \dots, a_{\ell-1}, 2a_0}\right]$，则当 $\ell$ 为偶数时，$\left(p_{\ell-1}, q_{\ell-1}\right)$ 即为 $x^2 - D y^2 = 1$ 的最小正整数解；当 $\ell$ 为奇数时，$\left(p_{\ell-1}, q_{\ell-1}\right)$ 给负佩尔方程 $x^2 - D y^2 = -1$ 的最小解，而 $\left(p_{2\ell-1}, q_{2\ell-1}\right)$ 为正佩尔方程的最小解。例如 $\sqrt{13} = \left[3; \overline{1, 1, 1, 1, 6}\right]$ 周期为 $5$，$\left(p_4, q_4\right) = \left(18, 5\right)$ 满足 $18^2 - 13 \times 5^2 = -1$，平方后即得最小正整数解 $\left(649, 180\right)$。此外，连分数还被用于维纳（Wiener）对小私钥指数 RSA 的密码分析攻击。

### 丢番图逼近与超越数

丢番图逼近研究如何用有理数 $p / q$ 逼近无理数 $\alpha$ 以及误差 $\left\lvert \alpha - p / q \right\rvert$ 的极限精度。

::: theorem {#thm-nt-dirichlet-approx title="狄利克雷逼近定理"}
对任意实数 $\alpha \in \RR$ 与正整数 $N \in \NN^+$，存在整数 $p, q$ 满足 $1 \leq q \leq N$ 且
  

$$
\left\lvert \alpha - \frac{p}{q} \right\rvert < \frac{1}{qN}.
$$ {#eq-nt-dirichlet-approx}

  特别地，当 $\alpha$ 为无理数时，存在无穷多个既约有理数 $p / q$ 使得 $\left\lvert \alpha - p / q \right\rvert < 1 / q^2$。
:::

::: proof
将区间 $\left[0, 1\right)$ 均分为 $N$ 个半开子区间 $\left[j / N, \left(j + 1\right) / N\right)$（$0 \leq j < N$）。考虑 $N + 1$ 个小数部分 $\left\{0\alpha\right\}, \left\{\alpha\right\}, \dots, \left\{N\alpha\right\} \in \left[0, 1\right)$。由鸽巢原理，必存在 $0 \leq r < s \leq N$ 使得 $\left\{r\alpha\right\}$ 与 $\left\{s\alpha\right\}$ 落入同一子区间。令 $q = s - r \in \left\{1, \dots, N\right\}$，取相应整数 $p = \left\lfloor s\alpha \right\rfloor - \left\lfloor r\alpha \right\rfloor$，即有 $\left\lvert q\alpha - p \right\rvert < 1 / N$，除以 $q$ 得@ref(eq-nt-dirichlet-approx)。若 $\alpha \notin \QQ$，则 $\left\lvert \alpha - p / q \right\rvert > 0$，不断增大 $N$ 使 $1 / N$ 小于已有逼近的最小误差即可生成无穷多个不同的有理逼近。
:::

丢番图逼近的若干里程碑定理汇总于@ref(tab-nt-diophantine-approx)。

::: table {#tab-nt-diophantine-approx caption="丢番图逼近的核心定理"}
| **定理名称** | **核心结论** |
| --- | --- |
| 狄利克雷逼近定理 | 任意无理数 $\alpha$ 存在无穷多个满足 $\left\lvert \alpha - p / q \right\rvert < 1 / q^2$ 的既约有理逼近 |
| 赫尔维茨定理（Hurwitz） | 上述常数可最优改进为 $1 / \left(\sqrt{5} q^2\right)$，且 $\sqrt{5}$ 不可再增大（黄金分割比达到极值） |
| 刘维尔定理（Liouville） | 次数为 $d \geq 2$ 的代数无理数 $\alpha$ 存在常数 $c > 0$，使对一切 $p / q \in \QQ$ 有 $\left\lvert \alpha - p / q \right\rvert \geq c / q^d$ |
| 罗斯定理（Roth） | 对任意代数无理数 $\alpha$ 与 $\varepsilon > 0$，不等式 $\left\lvert \alpha - p / q \right\rvert < 1 / q^{2 + \varepsilon}$ 仅有有限个有理解 |
| 克罗内克定理（Kronecker） | 刻画无理数倍数的分数部分在 $\left[0, 1\right)$ 或高维环面 $\RR^n / \ZZ^n$ 上的稠密性 |
:::

与丢番图逼近紧密相连的是超越数论。若复数 $\alpha \in \CC$ 是某个非零有理系数多项式 $a_n x^n + \dots + a_1 x + a_0 = 0$ 的根，称 $\alpha$ 为代数数（Algebraic Number）；否则称 $\alpha$ 为超越数（Transcendental Number）。全体代数数构成域 $\overline{\QQ}$，它在复数域中满足严格包含链

$$
\QQ \subsetneq \overline{\QQ} \subsetneq \CC.
$$ {numbered=false}

因为 $\overline{\QQ}$ 可数而 $\CC$ 不可数，几乎所有实数与复数均为超越数；但具体判定一个自然出现的常数是否为超越数却极为困难。例如 $\sqrt{2}, \sqrt[3]{5}, \mathrm{i}, \sqrt{2} + \sqrt{3}$ 均为非有理代数数（后者满足 $x^4 - 10x^2 + 1 = 0$），而自然对数底 $\mathrm{e}$（Hermite，1873 年）与圆周率 $\pi$（Lindemann，1882 年）均为超越数。利用刘维尔定理可直接构造显式超越数，如刘维尔常数 $L = \sum_{k=1}^{\infty} 10^{-k!}$，其截断逼近误差小于 $2 / q_n^{n+1}$，突破任意固定次数代数数的逼近下界。超越数论的进一步基石包括林德曼–魏尔斯特拉斯定理（Lindemann–Weierstrass Theorem）、格尔丰德–施奈德定理（Gelfond–Schneider Theorem，据此可断定 $2^{\sqrt{2}}$ 为超越数）、贝克（Baker）关于对数线性型的理论，以及尚未解决的沙努尔猜想（Schanuel's Conjecture）。
