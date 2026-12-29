---
id: ch-alg-exercises
title: "抽象代数综合习题与参考答案"
---

# 抽象代数综合习题与参考答案

## 综合习题 {#sec-alg-exercises}

本页有 60 道综合题，分为六组，从集合运算到多项式与商环。每题下方可展开解答。除另有说明外，$\NN$ 包含 $0$，环有乘法单位元 $1$，域满足 $0\ne1$，置换从右向左复合。

### 集合、二元运算与模运算

::: exercise {#ex-alg-1 title="集合运算"}
设 $A=\left\{1,2,3,4,5\right\}$，$B=\left\{2,4,6,8\right\}$。求并集、交集、两个方向的差集以及 $A\times B$ 的元素个数。

**提示**　先圈出共同元素。数有序对时，固定第一项，看看第二项有多少种选法。
:::

::: solution {fold="closed"}
两集合共有 $2,4$。各取一次得到并集，只取共有的元素得到交集。从各自的集合中删去这两个元素就得到差集。

$$
\begin{aligned}
A\cup B&=\left\{1,2,3,4,5,6,8\right\},\\
A\cap B&=\left\{2,4\right\},\\
A\setminus B&=\left\{1,3,5\right\},\\
B\setminus A&=\left\{6,8\right\}.
\end{aligned}
$$ {numbered=false}

第一项有 $5$ 种选法，每次都有 $4$ 种第二项可选，故 $\left\lvert A\times B\right\rvert=5\cdot4=20$。
:::

::: exercise {#ex-alg-2 title="封闭性判定"}
下列运算能否在给定集合上定义二元运算？说明理由。

1. 正整数的减法。
2. 整数的加法。
3. 整数的除法。
4. 有理数的乘法。
5. 无理数的加法。
6. 正实数的乘法。
7. 奇数的加法。
8. 偶数的乘法。

**提示**　分别检查运算是否处处有定义，结果是否留在指定集合中。否定一条全称命题只需一个反例。
:::

::: solution {fold="closed"}
1. 不能。$1-1=0$ 不是正整数。
2. 能。任意两个整数相加仍为整数。
3. 不能。$1/0$ 无定义，且 $1/2$ 也不属于整数集。
4. 能。两个分数相乘仍是分数，因为两个非零整数分母的乘积非零。
5. 不能。$\sqrt2$ 和 $-\sqrt2$ 都是无理数，和却为 $0$。
6. 能。两个正实数的乘积仍为正实数。
7. 不能。例如 $1+3=4$ 是偶数。
8. 能。对整数 $m,n$，$\left(2m\right)\left(2n\right)=2\left(2mn\right)$ 仍是偶数。
:::

::: exercise {#ex-alg-3 title="二元运算的性质"}
在 $\RR$ 上规定 $a*b=a+b+ab$。计算 $2*3$，判断交换律、结合律是否成立，求单位元，并确定哪些元素有逆元，写出逆元的表达式。

**提示**　把 $1+\left(a*b\right)$ 分解成两个因子的乘积。
:::

::: solution {fold="closed"}
$2*3=2+3+6=11$。右端关于两个输入对称，故交换律成立。令 $f\left(a\right)=1+a$，则 $f\left(a*b\right)=f\left(a\right)f\left(b\right)$，于是

$$
\begin{aligned}
f\left(\left(a*b\right)*c\right)&=f\left(a\right)f\left(b\right)f\left(c\right)\\
&=f\left(a*\left(b*c\right)\right).
\end{aligned}
$$ {numbered=false}

$f$ 是单射，所以两个括号给出的结果相同。又 $a*0=0*a=a$，单位元为 $0$。解 $a*b=0$ 等价于解 $\left(1+a\right)b=-a$。当 $a\ne-1$ 时逆元为 $-a/\left(1+a\right)$。当 $a=-1$ 时，对所有 $b$ 都有 $\left(-1\right)*b=-1$，因而没有逆元。
:::

::: exercise {#ex-alg-4 title="代数结构层级判定"}
按 @ref(tab-alg-group-hierarchy) 的顺序，判断下列结构满足的最高层级并说明理由。

1. 整数加法。
2. 整数乘法。
3. 自然数加法。
4. 非零实数乘法。
5. 实数减法。
6. 全体二阶实方阵的乘法。
7. 全体可逆二阶实方阵的乘法。

**提示**　每次停在某一层时，指出下一层的哪条要求失效。最后一问可交换两坐标，再把第一坐标加倍。
:::

::: solution {fold="closed"}
1. 阿贝尔群。加法结合且交换，单位元为 $0$，$a$ 的逆元为 $-a$。
2. 幺半群。乘法结合且单位元为 $1$，但 $2$ 没有整数乘法逆元。
3. 幺半群。加法结合且 $0\in\NN$，但 $1$ 的相反数不在 $\NN$ 中。
4. 阿贝尔群。乘法结合且交换，单位元为 $1$，每个元素的倒数仍为非零实数。
5. 原群。减法封闭，但 $\left(3-2\right)-1=0$，$3-\left(2-1\right)=2$。
6. 幺半群。矩阵乘法封闭、结合，有单位矩阵，但零矩阵不可逆。
7. 群。可逆矩阵的乘积可逆，单位矩阵及各逆矩阵均在集合中。取

$$
\mathbf{P}=\begin{bmatrix}0&1\\1&0\end{bmatrix},\qquad
\mathbf{D}=\begin{bmatrix}2&0\\0&1\end{bmatrix}.
$$ {numbered=false}

两者都可逆，但 $\mathbf{P}\mathbf{D}\mathbf{e}_1=2\mathbf{e}_2$，$\mathbf{D}\mathbf{P}\mathbf{e}_1=\mathbf{e}_2$，故该群不交换。
:::

::: exercise {#ex-alg-5 title="模运算计算"}
求下列各式的最小非负余数。

1. $37\bmod7$。
2. $\left(-17\right)\bmod5$。
3. $\left(29+38\right)\bmod11$。
4. $\left(23\cdot17\right)\bmod13$。
5. $2^{20}\bmod7$。
6. $3^{100}\bmod13$。
7. $7^{2026}\bmod10$。

**提示**　对最后三项，先找一个同余于 $1$ 或 $-1$ 的小次幂。
:::

::: solution {fold="closed"}
1. $37=5\cdot7+2$，余 $2$。
2. $-17=\left(-4\right)\cdot5+3$，余 $3$。
3. $29+38=67=6\cdot11+1$，余 $1$。
4. 模 $13$ 时，$23\cdot17\equiv10\cdot4=40$，余 $1$。
5. 模 $7$ 时，$2^3\equiv1$。因 $20=3\cdot6+2$，余数是 $2^2=4$。
6. 模 $13$ 时，$3^3=27\equiv1$。因 $100=3\cdot33+1$，余数是 $3$。
7. 模 $10$ 时，$7^2\equiv-1$。因 $2026=2\cdot1013$，原数同余于 $\left(-1\right)^{1013}=-1$，余数是 $9$。
:::

::: exercise {#ex-alg-6 title="欧几里得算法与贝祖等式"}
用欧几里得算法求 $\gcd\left(252,198\right)$，再求一组整数 $x,y$，使 $252x+198y$ 等于这个最大公约数。

**提示**　从最后一个非零余数开始，逐步消去中间余数。
:::

::: solution {fold="closed"}
连续作带余除法，

$$
\begin{aligned}
252&=198+54,\\
198&=3\cdot54+36,\\
54&=36+18,\\
36&=2\cdot18.
\end{aligned}
$$ {numbered=false}

最大公约数为 $18$。回代得

$$
\begin{aligned}
18&=54-\left(198-3\cdot54\right)\\
&=4\left(252-198\right)-198\\
&=4\cdot252-5\cdot198.
\end{aligned}
$$ {numbered=false}

故可取 $x=4,y=-5$。
:::

::: exercise {#ex-alg-7 title="模逆元计算"}
对下列各对 $\left(a,n\right)$，求 $a$ 模 $n$ 的乘法逆元。若不存在，说明原因。

$$
\begin{gathered}
\left(3,11\right),\quad \left(7,19\right),\quad \left(17,43\right),\\
\left(6,15\right),\quad \left(23,100\right).
\end{gathered}
$$ {numbered=false}

**提示**　先用 @ref(thm-alg-bezout) 判断是否可逆，再把贝祖等式中 $a$ 的系数化为最小非负余数。
:::

::: solution {fold="closed"}
以最后一对为例，$100=4\cdot23+8$，$23=2\cdot8+7$，所以

$$
\begin{aligned}
1&=8-7=3\cdot8-23\\
&=3\cdot100-13\cdot23.
\end{aligned}
$$ {numbered=false}

$-13$ 模 $100$ 余 $87$。其余各对同样可由下表的等式或公因子直接检验。

| $\left(a,n\right)$ | 判定依据 | 逆元 |
| --- | --- | --- |
| $\left(3,11\right)$ | $4\cdot3-11=1$ | $4$ |
| $\left(7,19\right)$ | $11\cdot7-4\cdot19=1$ | $11$ |
| $\left(17,43\right)$ | $2\cdot43-5\cdot17=1$ | $38$ |
| $\left(6,15\right)$ | $\gcd\left(6,15\right)=3$ | 不存在 |
| $\left(23,100\right)$ | $3\cdot100-13\cdot23=1$ | $87$ |
:::

::: exercise {#ex-alg-8 title="线性同余方程"}
在原模数下分别列出以下各式的全部不同解类。

1. $3x\equiv7\pmod{11}$。
2. $5x\equiv2\pmod{13}$。
3. $6x\equiv8\pmod{14}$。
4. $6x\equiv5\pmod{15}$。

**提示**　若系数与模数有公因子，先检查它是否整除右端。约分时记得同时缩小模数。
:::

::: solution {fold="closed"}
1. $3\cdot4\equiv1\pmod{11}$，故 $x\equiv28\equiv6\pmod{11}$。
2. $5\cdot8\equiv1\pmod{13}$，故 $x\equiv16\equiv3\pmod{13}$。前两问乘以逆元都是可逆的步骤，解各自唯一。
3. $\gcd\left(6,14\right)=2$。同除以 $2$ 得 $3x\equiv4\pmod7$。乘以 $5$ 得 $x\equiv6\pmod7$。写成 $x=6+7t$，按 $t$ 的奇偶性可知模 $14$ 下恰有 $6,13$ 两个解类。
4. 无解。若有解，$6x-5$ 就是 $15$ 的倍数。但 $6x-5$ 模 $3$ 余 $1$。
:::

::: exercise {#ex-alg-9 title="中国剩余定理"}
求下列方程组的最小非负整数解，再写出全部整数解。

$$
\begin{cases}
x\equiv2\pmod3,\\
x\equiv3\pmod5,\\
x\equiv2\pmod7.
\end{cases}
$$ {numbered=false}

**提示**　构造三个数，使每个数对一个模数余 $1$，对其余模数余 $0$。
:::

::: solution {fold="closed"}
三个模数两两互素，乘积是 $105$。逐一除去一个模数，得到 $35,21,15$。它们分别模 $3,5,7$ 的余数为 $2,1,1$，相应逆元为 $2,1,1$。故 @ref(eq-alg-crt-sol) 给出

$$
\begin{aligned}
x&\equiv 2\cdot70+3\cdot21+2\cdot15\\
 &\equiv233\equiv23\pmod{105}.
\end{aligned}
$$ {numbered=false}

$23$ 除以 $3,5,7$ 的余数确为 $2,3,2$。由 @ref(thm-alg-crt) 的唯一性，全部解为 $23+105t$，其中 $t\in\ZZ$，最小非负解是 $23$。
:::

::: exercise {#ex-alg-10 title="模同余的运算相容性证明"}
设 $n\ge2$，$a\equiv b\pmod n$ 且 $c\equiv d\pmod n$。证明 $a+c$ 与 $b+d$、$ac$ 与 $bd$ 分别模 $n$ 同余，并证明任意正整数 $k$ 都有 $a^k\equiv b^k\pmod n$。说明为什么剩余类上的加法与乘法良定义。

**提示**　把两个差写成 $n$ 的倍数。乘积可先代入 $a=b+nu$ 和 $c=d+nv$ 再展开。
:::

::: solution {fold="closed"}
取整数 $u,v$ 使 $a=b+nu$，$c=d+nv$。于是

$$
\begin{gathered}
\left(a+c\right)-\left(b+d\right)=n\left(u+v\right),\\
ac-bd=n\left(bv+du+nuv\right).
\end{gathered}
$$ {numbered=false}

两差都被 $n$ 整除。幂的结论在 $k=1$ 时由已知条件成立。若对 $k$ 成立，将 $a^k\equiv b^k$ 与 $a\equiv b$ 按已证的乘法相容性相乘，即得 $a^{k+1}\equiv b^{k+1}\pmod n$，归纳完成。

$\left[a\right]=\left[b\right]$ 和 $\left[c\right]=\left[d\right]$ 表示两次选择的输入类相同。以上计算给出 $\left[a+c\right]=\left[b+d\right]$ 和 $\left[ac\right]=\left[bd\right]$，所以任意替换代表元都不会改变输出类。
:::

### 群、子群、循环群与阿贝尔群

::: exercise {#ex-alg-11 title="群的基本概念辨析"}
独立回答下列问题：

1. 群必须满足哪四条公理？
2. 群是否必须满足交换律？
3. 群的单位元是否一定是 $0$ 或 $1$？
4. 有限群中的每个元素是否都具有有限阶？
5. 群的元素是否必须是数字？
:::

::: solution {fold="closed"}
1. 封闭性、结合律、单位元存在性与逆元存在性；
2. 不必须（满足交换律的称为阿贝尔群，一般群可以非交换）；
3. 不一定，例如矩阵群的单位元为单位矩阵，置换群的单位元为恒等置换；
4. 是，设 $\left\lvert G \right\rvert = n$，对任意 $a \in G$，序列 $a, a^2, \dots, a^{n+1}$ 必由鸽巢原理出现重复 $a^i = a^j$（$i < j$），从而 $a^{j-i} = e$，故 $\ord\left(a\right) \leq n < \infty$；
5. 不必是数字，群元素可以是矩阵、置换、几何对称变换或函数等任意数学对象。
:::

::: exercise {#ex-alg-12 title="验证有理数乘法群"}
逐一验证封闭性、结合律、单位元、逆元与交换律，证明 $\left(\QQ \setminus \left\{0\right\}, \times\right)$ 构成一个阿贝尔群。
:::

::: solution {fold="closed"}
封闭性：任意两个非零有理数之积仍为非零有理数；结合律与交换律：直接继承自实数乘法的结合律与交换律；单位元：$1 \in \QQ \setminus \left\{0\right\}$ 满足 $1 \cdot a = a \cdot 1 = a$；逆元：对任意 $a = p / q \in \QQ \setminus \left\{0\right\}$（$p, q \in \ZZ \setminus \left\{0\right\}$），有 $a^{-1} = q / p \in \QQ \setminus \left\{0\right\}$ 且 $a \cdot a^{-1} = 1$。综上，$\left(\QQ \setminus \left\{0\right\}, \times\right)$ 为阿贝尔群。
:::

::: exercise {#ex-alg-13 title="凯莱表与元素阶"}
写出模 $4$ 加法群 $G = \left(\ZZ_4, +\right)$ 的完整凯莱表（运算表），并进一步求出每个元素的加法逆元与阶。
:::

::: solution {fold="closed"}
模 $4$ 加法群 $G = \left(\ZZ_4, +\right)$ 的凯莱表为

$$
\begin{array}{c|cccc}
    + & 0 & 1 & 2 & 3 \\ \hline
    0 & 0 & 1 & 2 & 3 \\
    1 & 1 & 2 & 3 & 0 \\
    2 & 2 & 3 & 0 & 1 \\
    3 & 3 & 0 & 1 & 2
  \end{array}
$$ {numbered=false}

各元素的加法逆元与阶依次为：$-0 = 0$（$\ord\left(0\right) = 1$），$-1 = 3$（$\ord\left(1\right) = 4$），$-2 = 2$（$\ord\left(2\right) = 2$），$-3 = 1$（$\ord\left(3\right) = 4$）。
:::

::: exercise {#ex-alg-14 title="子群判定"}
判断下列候选集合是否为指定群的子群并说明理由：

1. $\left(\ZZ, +\right)$ 中的 $3\ZZ$；
2. $\left(\ZZ, +\right)$ 中的全体奇数；
3. $\left(\RR, +\right)$ 中的 $\QQ$；
4. $\left(\RR^\times, \times\right)$ 中的 $\RR_{>0}$；
5. $\left(\ZZ_8, +\right)$ 中的 $\left\{0, 2, 4, 6\right\}$；
6. $\left(\ZZ_8, +\right)$ 中的 $\left\{0, 2, 4\right\}$。
:::

::: solution {fold="closed"}
依次为：是、否、是、是、是、否。理由：

1. $3\ZZ$ 非空且对减法封闭；
2. 奇数集不含单位元 $0$ 且对加法不封闭（如 $1 + 1 = 2$）；
3. $\QQ$ 非空且对减法封闭；
4. $\RR_{>0}$ 非空且对商运算 $ab^{-1}$ 封闭；
5. $\left\{0, 2, 4, 6\right\} = \langle 2 \rangle \leq \ZZ_8$；
6. 不满足封闭性，例如 $2 + 4 = 6 \notin \left\{0, 2, 4\right\}$。
:::

::: exercise {#ex-alg-15 title="循环群生成元计算"}
在循环群 $G = \left(\ZZ_{12}, +\right)$ 中，分别求出子群 $\langle 1 \rangle$、$\langle 2 \rangle$、$\langle 3 \rangle$、$\langle 4 \rangle$、$\langle 6 \rangle$ 与 $\langle 7 \rangle$，并找出整个群的全部生成元。
:::

::: solution {fold="closed"}
在 $\left(\ZZ_{12}, +\right)$ 中，

$$
\begin{aligned}
\langle 1 \rangle &= \ZZ_{12}, \\
\langle 2 \rangle &= \left\{0, 2, 4, 6, 8, 10\right\}, \\
\langle 3 \rangle &= \left\{0, 3, 6, 9\right\}, \\
\langle 4 \rangle &= \left\{0, 4, 8\right\}, \\
\langle 6 \rangle &= \left\{0, 6\right\}, \\
\langle 7 \rangle &= \ZZ_{12}.
\end{aligned}
$$ {numbered=false}

全部生成元为与 $12$ 互素的元素集合 $\left\{1, 5, 7, 11\right\}$。
:::

::: exercise {#ex-alg-16 title="加法群元素的阶"}
在加法群 $\ZZ_{18}$ 中，直接利用公式 $\ord\left(a\right) = n / \gcd\left(a, n\right)$ 求元素 $0, 2, 3, 4, 6, 9, 12, 17$ 的阶。
:::

::: solution {fold="closed"}
由 $\ord\left(a\right) = 18 / \gcd\left(a, 18\right)$（约定 $\gcd\left(0, 18\right) = 18$），元素 $0, 2, 3, 4, 6, 9, 12, 17$ 的阶依次为 $1, 9, 6, 9, 3, 2, 3, 18$。
:::

::: exercise {#ex-alg-17 title="乘法循环群"}
考虑乘法群 $G = \ZZ_{11}^\times$：

1. 求群的阶；
2. 计算 $2^k \bmod 11$（$k = 0, 1, \dots, 10$）；
3. 判断 $2$ 是否为生成元；
4. 求元素 $3, 5, 10$ 的阶；
5. 找出 $G$ 的全部生成元。
:::

::: solution {fold="closed"}
1. $\left\lvert \ZZ_{11}^\times \right\rvert = \varphi\left(11\right) = 10$。
2. 当 $k = 0, 1, \dots, 10$ 时，$2^k \bmod 11$ 依次为 $1, 2, 4, 8, 5, 10, 9, 7, 3, 6, 1$。
3. 幂序列遍历全部 $10$ 个元素，$\ord\left(2\right) = 10$，故 $2$ 是生成元。
4. 因 $3 \equiv 2^8$、$5 \equiv 2^4$、$10 \equiv 2^5 \pmod{11}$，故 $\ord\left(3\right) = 10 / \gcd\left(8, 10\right) = 5$，$\ord\left(5\right) = 10 / \gcd\left(4, 10\right) = 5$，$\ord\left(10\right) = 10 / \gcd\left(5, 10\right) = 2$。
5. 生成元为满足 $\gcd\left(k, 10\right) = 1$ 的 $2^k \bmod 11$（$k \in \left\{1, 3, 7, 9\right\}$），即 $\left\{2, 6, 7, 8\right\}$。
:::

::: exercise {#ex-alg-18 title="阿贝尔群与循环群的区分"}
考虑群 $G = \ZZ_2 \times \ZZ_4$（按对应分量模加法运算）：

1. 列出所有群元素；
2. 求每个元素的阶；
3. 证明 $G$ 是阿贝尔群；
4. 判断 $G$ 是否为循环群。
:::

::: solution {fold="closed"}
(1) 与 (2) 全部 $8$ 个元素及其阶（由 $\ord\left(\left(a, b\right)\right) = \lcm\left(\ord\left(a\right), \ord\left(b\right)\right)$）为：$\left(0, 0\right)$ 的阶为 $1$；$\left(0, 2\right), \left(1, 0\right), \left(1, 2\right)$ 的阶均为 $2$；$\left(0, 1\right), \left(0, 3\right), \left(1, 1\right), \left(1, 3\right)$ 的阶均为 $4$。(3) 分量模加法满足交换律，故 $G$ 是阿贝尔群。(4) 群阶为 $8$ 但不存在 $8$ 阶元素，因此 $G$ 不是循环群。
:::

::: exercise {#ex-alg-19 title="群的基本性质证明"}
对任意群 $G$，证明：

1. 单位元唯一；
2. 每个元素的逆元唯一；
3. $\left(a^{-1}\right)^{-1} = a$；
4. $\left(ab\right)^{-1} = b^{-1}a^{-1}$；
5. 若 $ab = ac$，则 $b = c$。
:::

::: solution {fold="closed"}
1. 若 $e_1, e_2$ 均为单位元，则 $e_1 = e_1 e_2 = e_2$。
2. 若 $b, c$ 均为 $a$ 的逆元，则 $b = be = b\left(ac\right) = \left(ba\right)c = ec = c$。
3. 由 $a \cdot a^{-1} = a^{-1} \cdot a = e$ 及逆元唯一性知 $\left(a^{-1}\right)^{-1} = a$。
4. 验证 $\left(ab\right)\left(b^{-1}a^{-1}\right) = a\left(bb^{-1}\right)a^{-1} = e$ 且 $\left(b^{-1}a^{-1}\right)\left(ab\right) = e$，由逆元唯一性得 $\left(ab\right)^{-1} = b^{-1}a^{-1}$。
5. 对 $ab = ac$ 两边左乘 $a^{-1}$ 并用结合律即得 $b = c$。
:::

::: exercise {#ex-alg-20 title="循环群性质证明"}
证明：

1. 所有循环群都是阿贝尔群；
2. 循环群的任意子群也是循环群；
3. 有限循环群 $\ZZ_n$ 的生成元数量为欧拉函数 $\varphi\left(n\right)$；
4. 若有限群的阶为素数，则该群必为循环群。
:::

::: solution {fold="closed"}
1. 设 $G = \langle g \rangle$，则 $g^m g^n = g^{m+n} = g^{n+m} = g^n g^m$，故为阿贝尔群。
2. 设 $H \leq G = \langle g \rangle$。若 $H = \left\{e\right\}$ 则 $H = \langle e \rangle$；否则取最小正整数 $d$ 使 $g^d \in H$。对任一 $g^k \in H$ 作带余除法 $k = qd + r$（$0 \leq r < d$），得 $g^r = g^k\left(g^d\right)^{-q} \in H$，由 $d$ 的最小性必有 $r = 0$，故 $H = \langle g^d \rangle$。
3. 在 $\ZZ_n$ 中 $a$ 为生成元当且仅当 $\ord\left(a\right) = n / \gcd\left(a, n\right) = n$，即 $\gcd\left(a, n\right) = 1$，共 $\varphi\left(n\right)$ 个。
4. 设 $\left\lvert G \right\rvert = p$ 为素数，任取 $a \in G \setminus \left\{e\right\}$，由拉格朗日定理 $\ord\left(a\right) \mid p$ 且 $\ord\left(a\right) > 1$，故 $\ord\left(a\right) = p$，从而 $G = \langle a \rangle$ 为循环群。
:::

### 群同态、同构、陪集与商群

::: exercise {#ex-alg-21 title="群同态判定"}
判断以下映射是否为群同态：

$$
\begin{aligned}
&\text{(1) } f \colon \left(\ZZ, +\right) \to \left(\ZZ, +\right),\, f\left(x\right) = 3x; &&
    \text{(2) } f \colon \left(\ZZ, +\right) \to \left(\ZZ, +\right),\, f\left(x\right) = x + 1; \\
    &\text{(3) } f \colon \left(\RR, +\right) \to \left(\RR_{>0}, \times\right),\, f\left(x\right) = 2^x; &&
    \text{(4) } f \colon \left(\RR^\times, \times\right) \to \left(\RR^\times, \times\right),\, f\left(x\right) = x^2.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
依次为：是、否、是、是。

1. $3\left(x + y\right) = 3x + 3y$；
2. $f\left(0\right) = 1 \neq 0$，不保持单位元，故非群同态；
3. $2^{x+y} = 2^x \cdot 2^y$；
4. $\left(xy\right)^2 = x^2 y^2$。
:::

::: exercise {#ex-alg-22 title="同态的核与像"}
设映射 $f \colon \ZZ_{12} \to \ZZ_8$ 定义为 $f\left(\left[x\right]_{12}\right) \coloneqq \left[2x\right]_8$。

1. 验证该映射良定义；
2. 验证它是群同态；
3. 求 $\ker f$；
4. 求 $\im f$；
5. 判断它是否为单射、满射或同构。
:::

::: solution {fold="closed"}
1. 若 $\left[x\right]_{12} = \left[y\right]_{12}$，则 $12 \mid \left(x - y\right)$，从而 $24 \mid 2\left(x - y\right)$，特别地 $8 \mid \left(2x - 2y\right)$，故 $\left[2x\right]_8 = \left[2y\right]_8$，映射良定义。
2. $f\left(\left[x\right]_{12} + \left[y\right]_{12}\right) = \left[2x + 2y\right]_8 = \left[2x\right]_8 + \left[2y\right]_8 = f\left(\left[x\right]_{12}\right) + f\left(\left[y\right]_{12}\right)$，为群同态。
3. $\ker f = \left\{\left[x\right]_{12} \mid 8 \mid 2x\right\} = \left\{\left[0\right]_{12}, \left[4\right]_{12}, \left[8\right]_{12}\right\}$。
4. $\im f = \left\{\left[0\right]_8, \left[2\right]_8, \left[4\right]_8, \left[6\right]_8\right\}$。
5. 核非平凡故非单射，像非全群故非满射，因此不是同构。
:::

::: exercise {#ex-alg-23 title="群同构判断"}
判断以下各对群是否同构并解释原因：

1. $\ZZ_4$ 与 $\ZZ_2 \times \ZZ_2$；
2. $\ZZ_6$ 与 $\ZZ_2 \times \ZZ_3$；
3. $\ZZ_8$ 与 $\ZZ_2 \times \ZZ_4$；
4. $\left(\RR, +\right)$ 与 $\left(\RR_{>0}, \times\right)$。
:::

::: solution {fold="closed"}
1. 不同构：$\ZZ_4$ 含 $4$ 阶元素，而 $\ZZ_2 \times \ZZ_2$ 的非单位元阶均为 $2$。
2. 同构：因 $\gcd\left(2, 3\right) = 1$，$\left(1, 1\right)$ 在 $\ZZ_2 \times \ZZ_3$ 中阶为 $6$（亦由中国剩余定理），故 $\ZZ_6 \cong \ZZ_2 \times \ZZ_3$。
3. 不同构：$\ZZ_8$ 含 $8$ 阶元素，而 $\ZZ_2 \times \ZZ_4$ 中元素最大阶为 $4$。
4. 同构：指数映射 $f\left(x\right) = \mathrm{e}^x$（逆映射为 $\ln x$）建立双射群同态。
:::

::: exercise {#ex-alg-24 title="陪集计算"}
设 $G = \ZZ_{12}$，$H = \left\{0, 4, 8\right\}$。

1. 列出 $H$ 的全部不同陪集；
2. 求子群指数 $\left[G : H\right]$；
3. 任意两个不同陪集是否可能有公共元素？
4. 每个陪集是否一定是子群？
:::

::: solution {fold="closed"}
1. 全部 $4$ 个不同陪集为 $0 + H = \left\{0, 4, 8\right\}$、$1 + H = \left\{1, 5, 9\right\}$、$2 + H = \left\{2, 6, 10\right\}$、$3 + H = \left\{3, 7, 11\right\}$。
2. 指数 $\left[G : H\right] = \left\lvert G \right\rvert / \left\lvert H \right\rvert = 12 / 3 = 4$。
3. 不可能，陪集构成群的划分，不同陪集两两互不相交。
4. 不是，仅有包含单位元的陪集 $0 + H = H$ 是子群，其余陪集不含单位元故非子群。
:::

::: exercise {#ex-alg-25 title="商群运算"}
延续@ref(ex-alg-24) 中的 $G, H$：

1. 列出商群 $G / H$ 的全部元素；
2. 计算 $\left(1 + H\right) + \left(2 + H\right)$ 与 $\left(3 + H\right) + \left(3 + H\right)$；
3. 写出商群 $G / H$ 的凯莱表；
4. 判断该商群与哪个常见循环群同构。
:::

::: solution {fold="closed"}
1. $G / H = \left\{0 + H, 1 + H, 2 + H, 3 + H\right\}$。
2. $\left(1 + H\right) + \left(2 + H\right) = 3 + H$，$\left(3 + H\right) + \left(3 + H\right) = 6 + H = 2 + H$。
3. 记 $\bar{i} \coloneqq i + H$（$i = 0, 1, 2, 3$），商群凯莱表为

$$
\begin{array}{c|cccc}
    + & \bar{0} & \bar{1} & \bar{2} & \bar{3} \\ \hline
    \bar{0} & \bar{0} & \bar{1} & \bar{2} & \bar{3} \\
    \bar{1} & \bar{1} & \bar{2} & \bar{3} & \bar{0} \\
    \bar{2} & \bar{2} & \bar{3} & \bar{0} & \bar{1} \\
    \bar{3} & \bar{3} & \bar{0} & \bar{1} & \bar{2}
  \end{array}
$$ {numbered=false}

(4) 该商群与循环群 $\ZZ_4$ 同构。
:::

::: exercise {#ex-alg-26 title="正规子群证明"}
证明：

1. 阿贝尔群的任意子群都是正规子群；
2. 任意群同态的核都是正规子群；
3. 若子群 $H \leq G$ 的指数 $\left[G : H\right] = 2$，则 $H \trianglelefteq G$。
:::

::: solution {fold="closed"}
1. 阿贝尔群中对任意 $g \in G, h \in H$ 有 $ghg^{-1} = gg^{-1}h = h \in H$，故 $H \trianglelefteq G$。
2. 设 $f \colon G \to K$ 为群同态，易验 $\ker f \leq G$；对任意 $g \in G, h \in \ker f$ 有 $f\left(ghg^{-1}\right) = f\left(g\right) e_K f\left(g\right)^{-1} = e_K$，故 $ghg^{-1} \in \ker f$，从而 $\ker f \trianglelefteq G$。
3. 若 $\left[G : H\right] = 2$，则 $G$ 仅有左右陪集 $H$ 与补集 $G \setminus H$：当 $g \in H$ 时 $gH = H = Hg$；当 $g \notin H$ 时 $gH = G \setminus H = Hg$，故 $H \trianglelefteq G$。
:::

::: exercise {#ex-alg-27 title="第一同构定理应用"}
定义群同态 $f \colon \ZZ \to \ZZ_{15},\, f\left(x\right) = 3x \bmod 15$。求 $\ker f$ 与 $\im f$，利用群的第一同构定理证明 $\ZZ / \ker f \cong \im f$，并确定它们分别与哪个有限循环群同构。
:::

::: solution {fold="closed"}
$\ker f = \left\{x \in \ZZ \mid 15 \mid 3x\right\} = 5\ZZ$，$\im f = \left\{0, 3, 6, 9, 12\right\}$。由群的第一同构定理得 $\ZZ / 5\ZZ = \ZZ / \ker f \cong \im f$，二者均同构于 $5$ 阶循环群 $\ZZ_5$。
:::

::: exercise {#ex-alg-28 title="群同态的基本性质证明"}
证明：若 $f \colon G \to H$ 为群同态，则 $f\left(e_G\right) = e_H$、$f\left(a^{-1}\right) = f\left(a\right)^{-1}$，且对一切 $n \in \ZZ$ 有 $f\left(a^n\right) = f\left(a\right)^n$；进一步证明若 $\ord\left(a\right) = m < \infty$，则 $\ord\left(f\left(a\right)\right) \mid m$。
:::

::: solution {fold="closed"}
由 $f\left(e_G\right) = f\left(e_G^2\right) = f\left(e_G\right)^2$ 消去得 $f\left(e_G\right) = e_H$；由 $f\left(a\right) f\left(a^{-1}\right) = f\left(e_G\right) = e_H$ 及逆元唯一性得 $f\left(a^{-1}\right) = f\left(a\right)^{-1}$；对正整数 $n$ 施数学归纳法得 $f\left(a^n\right) = f\left(a\right)^n$，结合 $n = 0$ 及 $f\left(a^{-n}\right) = f\left(a^n\right)^{-1} = f\left(a\right)^{-n}$ 推广至全体 $n \in \ZZ$。若 $\ord\left(a\right) = m < \infty$，则 $f\left(a\right)^m = f\left(a^m\right) = f\left(e_G\right) = e_H$；令 $d = \ord\left(f\left(a\right)\right)$，作 $m = qd + r$（$0 \leq r < d$）得 $f\left(a\right)^r = e_H$，必有 $r = 0$，即 $d \mid m$。
:::

::: exercise {#ex-alg-29 title="计算群同态数量"}
求从加法群 $\ZZ_6$ 到 $\ZZ_9$ 的全部群同态，写出每个同态的表达式、核与像（提示：循环群上的同态由生成元 $1$ 的像唯一决定）。
:::

::: solution {fold="closed"}
同态 $f \colon \ZZ_6 \to \ZZ_9$ 由 $a \coloneqq f\left(1\right) \in \ZZ_9$ 唯一决定为 $f\left(x\right) = ax \bmod 9$，其良定义充要条件为 $6a \equiv 0 \pmod{9}$，即 $a \in \left\{0, 3, 6\right\}$，共 $3$ 个群同态：

- $f_0\left(x\right) = 0$：$\ker f_0 = \ZZ_6$，$\im f_0 = \left\{0\right\}$；
- $f_1\left(x\right) = 3x \bmod 9$：$\ker f_1 = \left\{0, 3\right\}$，$\im f_1 = \left\{0, 3, 6\right\}$；
- $f_2\left(x\right) = 6x \bmod 9$：$\ker f_2 = \left\{0, 3\right\}$，$\im f_2 = \left\{0, 3, 6\right\}$。
:::

::: exercise {#ex-alg-30 title="显式构造群同构"}
构造一个显式同构 $\ZZ_{35} \cong \ZZ_5 \times \ZZ_7$，证明所构造映射满足良定义性、同态性、单射性与满射性，并说明它与中国剩余定理的内在联系。
:::

::: solution {fold="closed"}
定义映射 $f \colon \ZZ_{35} \to \ZZ_5 \times \ZZ_7,\, f\left(\left[x\right]_{35}\right) \coloneqq \left(\left[x\right]_5, \left[x\right]_7\right)$。良定义性：若 $35 \mid \left(x - y\right)$，则 $5 \mid \left(x - y\right)$ 且 $7 \mid \left(x - y\right)$，故像一致；同态性：$f\left(\left[x + y\right]_{35}\right) = \left(\left[x + y\right]_5, \left[x + y\right]_7\right) = f\left(\left[x\right]_{35}\right) + f\left(\left[y\right]_{35}\right)$；单射性：若 $f\left(\left[x\right]_{35}\right) = \left(\left[0\right]_5, \left[0\right]_7\right)$，则 $5 \mid x$ 且 $7 \mid x$，由 $\gcd\left(5, 7\right) = 1$ 得 $35 \mid x$，即 $\ker f = \left\{\left[0\right]_{35}\right\}$；满射性：$\left\lvert \ZZ_{35} \right\rvert = 35 = \left\lvert \ZZ_5 \times \ZZ_7 \right\rvert$，有限同阶集间的单射必为满射。该同构的逆映射对应于由同余方程组 $x \equiv a \pmod{5}, x \equiv b \pmod{7}$ 唯一确定模 $35$ 的解，正是中国剩余定理的群论表述。
:::

### 置换群、群作用与群论定理

::: exercise {#ex-alg-31 title="拉格朗日定理辨析"}
设有限群 $G$ 满足 $\left\lvert G \right\rvert = 24$。

1. 其子群可能有哪些阶？
2. 其元素可能有哪些阶？
3. 是否一定存在一个 $6$ 阶子群？
4. 证明不存在 $5$ 阶元素。
:::

::: solution {fold="closed"}
(1) 与 (2) 由拉格朗日定理，子群阶与元素阶均须整除 $24$，可能值为 $1, 2, 3, 4, 6, 8, 12, 24$。(3) 一定存在 $6$ 阶子群，但这不能仅由拉格朗日定理得出，而需用西罗定理：设 $P$ 为西罗 $3$-子群，则 $n_3 \mid 8$ 且 $n_3 \equiv 1 \pmod{3}$，故 $n_3 \in \left\{1, 4\right\}$。若 $n_3 = 4$，则正规化子 $N_G\left(P\right)$ 的指数为 $4$，即 $\left\lvert N_G\left(P\right) \right\rvert = 24 / 4 = 6$；若 $n_3 = 1$，则 $P \trianglelefteq G$，取任一 $2$ 阶子群 $Q$（可由西罗 $2$-子群或柯西定理保证存在），则 $PQ$ 是 $6$ 阶子群。(4) 若存在 $5$ 阶元素 $a$，则 $\left\lvert \langle a \rangle \right\rvert = 5$ 必整除 $24$，矛盾，故不存在 $5$ 阶元素。
:::

::: exercise {#ex-alg-32 title="有限循环群的全部子群"}
求循环群 $\ZZ_{24}$ 的全部不同子群，写出每个子群的一个生成元及其阶。
:::

::: solution {fold="closed"}
有限循环群 $\ZZ_{24}$ 对 $24$ 的每个正因子 $d$ 恰好存在唯一一个 $d$ 阶子群 $\langle 24 / d \rangle$，共 $8$ 个不同子群：$\langle 0 \rangle$（阶 $1$）、$\langle 12 \rangle$（阶 $2$）、$\langle 8 \rangle$（阶 $3$）、$\langle 6 \rangle$（阶 $4$）、$\langle 4 \rangle$（阶 $6$）、$\langle 3 \rangle$（阶 $8$）、$\langle 2 \rangle$（阶 $12$）与 $\langle 1 \rangle = \ZZ_{24}$（阶 $24$）。
:::

::: exercise {#ex-alg-33 title="置换运算与阶"}
在对称群 $S_5$ 中，设 $\sigma = \left(1\ 2\ 3\right)\left(4\ 5\right)$，$\tau = \left(1\ 4\right)\left(2\ 3\right)$。求 $\sigma^{-1}$、$\sigma^2$、$\sigma\tau$ 与 $\tau\sigma$（从右向左复合），并求 $\sigma, \tau$ 的阶。
:::

::: solution {fold="closed"}
按从右向左复合直接计算得

$$
\sigma^{-1} = \left(1\ 3\ 2\right)\left(4\ 5\right), \quad \sigma^2 = \left(1\ 3\ 2\right), \quad \sigma\tau = \left(1\ 5\ 4\ 2\right), \quad \tau\sigma = \left(1\ 3\ 4\ 5\right).
$$ {numbered=false}

不相交轮换乘积的阶等于各轮换长度的最小公倍数，故 $\ord\left(\sigma\right) = \lcm\left(3, 2\right) = 6$，$\ord\left(\tau\right) = \lcm\left(2, 2\right) = 2$。
:::

::: exercise {#ex-alg-34 title="对称群 $S_3$ 的结构"}
列出 $S_3$ 的全部元素：

1. 求每个元素的阶；
2. 判断 $S_3$ 是否为循环群；
3. 判断 $S_3$ 是否为阿贝尔群；
4. 找出它的所有子群。
:::

::: solution {fold="closed"}
$S_3 = \left\{e, \left(1\ 2\right), \left(1\ 3\right), \left(2\ 3\right), \left(1\ 2\ 3\right), \left(1\ 3\ 2\right)\right\}$。

1. 各元素阶依次为 $1, 2, 2, 2, 3, 3$。
2. 非循环群（不存在 $6$ 阶元素）。
3. 非阿贝尔群，如 $\left(1\ 2\right)\left(1\ 3\right) = \left(1\ 3\ 2\right) \neq \left(1\ 2\ 3\right) = \left(1\ 3\right)\left(1\ 2\right)$。
4. 全部 $6$ 个子群为 $\left\{e\right\}$、$\langle \left(1\ 2\right) \rangle$、$\langle \left(1\ 3\right) \rangle$、$\langle \left(2\ 3\right) \rangle$、$A_3 = \left\{e, \left(1\ 2\ 3\right), \left(1\ 3\ 2\right)\right\}$ 与 $S_3$。
:::

::: exercise {#ex-alg-35 title="交错群 $A_4$"}
对于对称群 $S_4$：

1. 求 $\left\lvert S_4 \right\rvert$；
2. 求交错群 $A_4$ 的阶；
3. 判断置换 $\left(1\ 2\ 3\right)$、$\left(1\ 2\ 3\ 4\right)$ 与 $\left(1\ 2\right)\left(3\ 4\right)$ 的奇偶性；
4. 证明 $A_4 \trianglelefteq S_4$。
:::

::: solution {fold="closed"}
1. $\left\lvert S_4 \right\rvert = 4! = 24$。
2. $\left\lvert A_4 \right\rvert = 24 / 2 = 12$。
3. $\left(1\ 2\ 3\right) = \left(1\ 3\right)\left(1\ 2\right)$ 为偶置换；$\left(1\ 2\ 3\ 4\right) = \left(1\ 4\right)\left(1\ 3\right)\left(1\ 2\right)$ 为奇置换；$\left(1\ 2\right)\left(3\ 4\right)$ 为偶置换。
4. $A_4 = \ker\left(\sgn\right)$ 是符号同态 $\sgn \colon S_4 \to \left\{\pm 1\right\}$ 的核（亦因指数 $\left[S_4 : A_4\right] = 2$），故 $A_4 \trianglelefteq S_4$。
:::

::: exercise {#ex-alg-36 title="二面体群 $D_4$"}
考虑正方形全部刚体对称变换构成的 $8$ 阶二面体群 $D_4$，令 $r$ 表示顺时针旋转 $90^\circ$，$s$ 表示关于竖直中轴线反射。

1. 列出群的全部 $8$ 个元素；
2. 证明 $r^4 = s^2 = e$；
3. 证明 $srs = r^{-1}$；
4. 判断 $D_4$ 是否为阿贝尔群；
5. 求每个元素的阶。
:::

::: solution {fold="closed"}
1. $D_4 = \left\{e, r, r^2, r^3, s, rs, r^2 s, r^3 s\right\}$。
2. 顺时针旋转 $4$ 次为 $360^\circ$ 复原故 $r^4 = e$，反射 $2$ 次复原故 $s^2 = e$。
3. 将顶点顺时针编号为 $1, 2, 3, 4$，则 $r = \left(1\ 2\ 3\ 4\right)$、$s = \left(1\ 2\right)\left(3\ 4\right)$，验证得 $srs = \left(1\ 4\ 3\ 2\right) = r^{-1}$（几何上反射反转旋转方向）。
4. 非阿贝尔群，因 $rs = sr^{-1} = sr^3 \neq sr$。
5. 元素阶依次为：$e$ 为 $1$ 阶，$r, r^3$ 为 $4$ 阶，$r^2, s, rs, r^2 s, r^3 s$ 均为 $2$ 阶（因 $\left(r^k s\right)^2 = r^k \left(s r^k s\right) = r^k r^{-k} = e$）。
:::

::: exercise {#ex-alg-37 title="群作用与轨道－稳定子定理"}
将正方形四个顶点顺时针依次编号为 $1$（左上）、$2$（右上）、$3$（右下）、$4$（左下），考虑@ref(ex-alg-36) 中的 $D_4$ 对顶点集合的作用。对顶点 $1$：

1. 求其轨道 $\operatorname{Orb}\left(1\right)$；
2. 求其稳定子群 $\operatorname{Stab}\left(1\right)$；
3. 验证轨道－稳定子定理 $\left\lvert D_4 \right\rvert = \left\lvert \operatorname{Orb}\left(1\right) \right\rvert \cdot \left\lvert \operatorname{Stab}\left(1\right) \right\rvert$。
:::

::: solution {fold="closed"}
1. 经旋转 $e, r, r^2, r^3$ 即可将顶点 $1$ 映至全部顶点，故 $\operatorname{Orb}\left(1\right) = \left\{1, 2, 3, 4\right\}$。
2. 在 $r = \left(1\ 2\ 3\ 4\right)$、$s = \left(1\ 2\right)\left(3\ 4\right)$ 且从右向左复合约定下，仅 $e\left(1\right) = 1$ 与 $\left(r^3 s\right)\left(1\right) = r^3\left(2\right) = 1$，故 $\operatorname{Stab}\left(1\right) = \left\{e, r^3 s\right\}$（恒等变换与沿对角线 $1\text{--}3$ 的反射）。
3. $\left\lvert \operatorname{Orb}\left(1\right) \right\rvert \cdot \left\lvert \operatorname{Stab}\left(1\right) \right\rvert = 4 \times 2 = 8 = \left\lvert D_4 \right\rvert$，验证成立。
:::

::: exercise {#ex-alg-38 title="中心与中心化子"}
回顾群的中心 $Z\left(G\right) = \left\{a \in G \mid \forall g \in G,\, ag = ga\right\}$ 与元素中心化子 $C_G\left(a\right) = \left\{g \in G \mid ga = ag\right\}$，求：

1. $Z\left(\ZZ_{12}\right)$；
2. $Z\left(S_3\right)$；
3. $Z\left(D_4\right)$；
4. $C_{S_3}\left(\left(1\ 2\right)\right)$。
:::

::: solution {fold="closed"}
1. $Z\left(\ZZ_{12}\right) = \ZZ_{12}$（阿贝尔群中心为其自身）；
2. $Z\left(S_3\right) = \left\{e\right\}$；
3. $Z\left(D_4\right) = \left\{e, r^2\right\}$（旋转 $180^\circ$ 与所有对称变换均交换，其余非平凡元素皆否）；
4. $C_{S_3}\left(\left(1\ 2\right)\right) = \left\{e, \left(1\ 2\right)\right\}$（$\left(1\ 2\right)$ 共轭类含 $3$ 个对换，故中心化子阶为 $6 / 3 = 2$）。
:::

::: exercise {#ex-alg-39 title="西罗定理应用"}
设有限群 $G$ 满足 $\left\lvert G \right\rvert = 21 = 3 \times 7$。利用西罗定理求：

1. 西罗 $3$-子群数量 $n_3$ 的所有可能值；
2. 西罗 $7$-子群数量 $n_7$ 的所有可能值；
3. 证明西罗 $7$-子群必为 $G$ 的正规子群。
:::

::: solution {fold="closed"}
1. 由西罗定理，$n_3 \mid 7$ 且 $n_3 \equiv 1 \pmod{3}$，故 $n_3 \in \left\{1, 7\right\}$。
2. $n_7 \mid 3$ 且 $n_7 \equiv 1 \pmod{7}$，故 $n_7 = 1$。
3. 由于所有西罗 $7$-子群彼此共轭，$n_7 = 1$ 表明唯一的西罗 $7$-子群 $P_7$ 对一切 $g \in G$ 满足 $g P_7 g^{-1} = P_7$，因此 $P_7 \trianglelefteq G$。
:::

::: exercise {#ex-alg-40 title="$15$ 阶群必为循环群"}
利用西罗定理证明：任意 $15$ 阶有限群必为循环群，即 $\left\lvert G \right\rvert = 15 \Rightarrow G \cong \ZZ_{15}$。
:::

::: solution {fold="closed"}
因 $\left\lvert G \right\rvert = 15 = 3 \times 5$，由西罗定理得 $n_3 \mid 5, n_3 \equiv 1 \pmod{3} \implies n_3 = 1$，且 $n_5 \mid 3, n_5 \equiv 1 \pmod{5} \implies n_5 = 1$。设唯一的西罗 $3$-子群与西罗 $5$-子群分别为 $P$ 与 $Q$，则 $P \trianglelefteq G$、$Q \trianglelefteq G$，且由 $\gcd\left(3, 5\right) = 1$ 有 $P \cap Q = \left\{e\right\}$ 及 $\left\lvert PQ \right\rvert = 15 = \left\lvert G \right\rvert$，即 $G = PQ$。对任意 $a \in P, b \in Q$，换位子 $aba^{-1}b^{-1} = \left(aba^{-1}\right)b^{-1} = a\left(ba^{-1}b^{-1}\right) \in P \cap Q = \left\{e\right\}$，故 $ab = ba$，从而 $G \cong P \times Q \cong \ZZ_3 \times \ZZ_5 \cong \ZZ_{15}$ 为循环群。
:::

### 环、整环、理想与环同态

::: exercise {#ex-alg-41 title="环与域的综合判定"}
分别判断以下代数结构是否为含幺环、交换环、整环与域：$\ZZ$、$\QQ$、$\RR$、$\ZZ_8$、$\ZZ_{13}$、$M_2\left(\RR\right)$、$\RR\left[x\right]$ 与 $\RR \times \RR$（按分量加法与乘法）。
:::

::: solution {fold="closed"}
按“含幺环、交换环、整环、域”四项依次判定：$\ZZ$ 与 $\RR\left[x\right]$ 为是、是、是、否；$\QQ$、$\RR$ 与 $\ZZ_{13}$ 均为是、是、是、是；$\ZZ_8$ 与 $\RR \times \RR$ 为是、是、否、否（均含零因子，如 $\ZZ_8$ 中 $2 \times 4 = 0$，$\RR \times \RR$ 中 $\left(1, 0\right)\left(0, 1\right) = \left(0, 0\right)$）；$M_2\left(\RR\right)$ 为是、否、否、否。
:::

::: exercise {#ex-alg-42 title="零因子与可逆元"}
对于剩余类环 $R = \ZZ_{12}$，求：

1. 所有非零零因子；
2. 所有乘法可逆元；
3. 可逆元乘法群 $R^\times$ 的阶；
4. 判断 $R^\times$ 是否为循环群。
:::

::: solution {fold="closed"}
1. 非零零因子为与 $12$ 不互素的非零元 $\left\{2, 3, 4, 6, 8, 9, 10\right\}$；
2. 乘法可逆元为与 $12$ 互素的元素 $R^\times = \left\{1, 5, 7, 11\right\}$；
3. $\left\lvert R^\times \right\rvert = \varphi\left(12\right) = 4$；
4. 验证 $5^2 \equiv 7^2 \equiv 11^2 \equiv 1 \pmod{12}$，所有非单位元阶均为 $2$，故 $R^\times \cong \ZZ_2 \times \ZZ_2$，不是循环群。
:::

::: exercise {#ex-alg-43 title="非交换矩阵环与零因子"}
设实矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}, \qquad \mathbf{B} = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}.
$$ {numbered=false}

  计算 $\mathbf{A}\mathbf{B}$ 与 $\mathbf{B}\mathbf{A}$，据此说明 $M_2\left(\RR\right)$ 不是交换环；再构造两个非零矩阵 $\mathbf{C}, \mathbf{D} \in M_2\left(\RR\right)$ 使 $\mathbf{C}\mathbf{D} = \mathbf{0}$。
:::

::: solution {fold="closed"}
直接计算得

$$
\mathbf{A}\mathbf{B} = \begin{bmatrix} 7 & 2 \\ 3 & 1 \end{bmatrix}, \qquad \mathbf{B}\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 3 & 7 \end{bmatrix}.
$$ {numbered=false}

因 $\mathbf{A}\mathbf{B} \neq \mathbf{B}\mathbf{A}$，故 $M_2\left(\RR\right)$ 不是交换环。零因子可取非零矩阵

$$
\mathbf{C} = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \qquad \mathbf{D} = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix},
$$ {numbered=false}

满足 $\mathbf{C}\mathbf{D} = \mathbf{0}$。
:::

::: exercise {#ex-alg-44 title="理想判定"}
判断下列候选集合是否为指定环的理想：

1. $\ZZ$ 中的 $4\ZZ$；
2. $\ZZ$ 中的全体奇数；
3. $\RR$ 中的 $\ZZ$；
4. $\RR\left[x\right]$ 中所有常数项为 $0$ 的多项式；
5. $\RR\left[x\right]$ 中所有次数不超过 $2$ 的多项式；
6. $\ZZ_{12}$ 中的 $\left\{0, 4, 8\right\}$。
:::

::: solution {fold="closed"}
依次为：是、否、否、是、否、是。理由：

1. $4\ZZ$ 为 $\ZZ$ 的主理想 $\left(4\right)$；
2. 奇数集不含 $0$ 且非加法子群；
3. $\ZZ$ 对 $\RR$ 乘法不封闭（如 $\left(1 / 2\right) \cdot 1 \notin \ZZ$）；
4. 即主理想 $\left(x\right) = x\RR\left[x\right]$；
5. 不满足乘法吸收性（如 $x \cdot x^2 = x^3$ 次数超过 $2$）；
6. 即 $\ZZ_{12}$ 的主理想 $\left(4\right)$。
:::

::: exercise {#ex-alg-45 title="主理想运算"}
在整数环 $\ZZ$ 中，设 $I = \left(12\right)$、$J = \left(18\right)$，求理想的和 $I + J$、交 $I \cap J$ 与积 $IJ$，并用最大公约数与最小公倍数加以解释。
:::

::: solution {fold="closed"}
$I + J = \left(\gcd\left(12, 18\right)\right) = \left(6\right)$，$I \cap J = \left(\lcm\left(12, 18\right)\right) = \left(36\right)$，$IJ = \left(12 \times 18\right) = \left(216\right)$。解释：由贝祖等式，所有线性组合 $12x + 18y$ 恰为 $\gcd\left(12, 18\right) = 6$ 的倍数；同时属于 $\left(12\right)$ 与 $\left(18\right)$ 的整数恰为 $\lcm\left(12, 18\right) = 36$ 的倍数；两主理想之积则由其生成元乘积 $216$ 生成。
:::

::: exercise {#ex-alg-46 title="素理想与极大理想判定"}
判断下列理想是否为素理想与极大理想：

1. $\left(2\right) \subseteq \ZZ$；
2. $\left(6\right) \subseteq \ZZ$；
3. $\left(0\right) \subseteq \ZZ$；
4. $\left(x\right) \subseteq \RR\left[x\right]$；
5. $\left(x^2 + 1\right) \subseteq \RR\left[x\right]$；
6. $\left(x^2 - 1\right) \subseteq \RR\left[x\right]$。
:::

::: solution {fold="closed"}
按“素理想、极大理想”两项依次判定：

1. $\left(2\right) \subseteq \ZZ$：是、是（商环为域 $\FF_2$）；
2. $\left(6\right) \subseteq \ZZ$：否、否（$2 \cdot 3 \in \left(6\right)$ 但 $2, 3 \notin \left(6\right)$）；
3. $\left(0\right) \subseteq \ZZ$：是、否（$\ZZ$ 为整环但非域，$\left(0\right) \subsetneq \left(2\right) \subsetneq \ZZ$）；
4. $\left(x\right) \subseteq \RR\left[x\right]$：是、是（商环同构于域 $\RR$）；
5. $\left(x^2 + 1\right) \subseteq \RR\left[x\right]$：是、是（商环同构于域 $\CC$）；
6. $\left(x^2 - 1\right) \subseteq \RR\left[x\right]$：否、否（$\left(x - 1\right)\left(x + 1\right) \in \left(x^2 - 1\right)$ 但两因子均不在其中）。
:::

::: exercise {#ex-alg-47 title="环同态与第一同构定理"}
定义映射 $f \colon \ZZ \to \ZZ_{12},\, f\left(x\right) = x \bmod 12$。证明 $f$ 是含幺环同态，求 $\ker f$ 与 $\im f$，并利用环的第一同构定理证明 $\ZZ / 12\ZZ \cong \ZZ_{12}$。
:::

::: solution {fold="closed"}
由@ref(ex-alg-10) 的模同余相容性知，$f\left(x + y\right) = f\left(x\right) + f\left(y\right)$、$f\left(xy\right) = f\left(x\right) f\left(y\right)$ 且 $f\left(1\right) = \left[1\right]_{12}$，故 $f$ 是含幺环同态。进一步有 $\ker f = 12\ZZ$ 与 $\im f = \ZZ_{12}$，由环的第一同构定理即得 $\ZZ / 12\ZZ = \ZZ / \ker f \cong \im f = \ZZ_{12}$。
:::

::: exercise {#ex-alg-48 title="整环的消去律"}
设 $R$ 为整环，证明：若 $ab = ac$ 且 $a \neq 0$，则 $b = c$；再说明该消去律为何在 $\ZZ_6$ 中不普遍成立。
:::

::: solution {fold="closed"}
由 $ab = ac$ 得 $a\left(b - c\right) = 0$；因整环无非零零因子且 $a \neq 0$，必有 $b - c = 0$，即 $b = c$。在 $\ZZ_6$ 中存在非零零因子，消去律不普遍成立，反例如 $2 \times 1 \equiv 2 \times 4 \equiv 2 \pmod{6}$，但 $2 \not\equiv 0 \pmod{6}$ 且 $1 \not\equiv 4 \pmod{6}$。
:::

::: exercise {#ex-alg-49 title="有限整环必为域"}
证明任何有限整环必然是域（提示：对任意非零元 $a \in R$，考察左乘映射 $f_a \colon R \to R,\, f_a\left(x\right) = ax$，证明其为单射并利用有限集性质）。
:::

::: solution {fold="closed"}
任取非零元 $a \in R$，考察 $f_a \colon R \to R,\, f_a\left(x\right) = ax$。若 $f_a\left(x\right) = f_a\left(y\right)$，即 $ax = ay$，由整环消去律得 $x = y$，故 $f_a$ 为单射。因 $R$ 有限，从有限集到自身的单射必为满射，于是存在 $x \in R$ 使 $ax = f_a\left(x\right) = 1$（由交换律亦有 $xa = 1$）。故每个非零元皆可逆，$R$ 必为域。
:::

::: exercise {#ex-alg-50 title="域的理想刻画"}
证明任意域 $F$ 仅有两个理想 $\left(0\right)$ 与 $F$；进一步证明若非零含幺交换环 $R$ 仅有 $\left(0\right)$ 与 $R$ 这两个理想，则 $R$ 必为域。
:::

::: solution {fold="closed"}
设 $F$ 为域，$I$ 为 $F$ 的非零理想，取 $a \in I \setminus \left\{0\right\}$，则 $1 = a^{-1} a \in I$，进而对一切 $r \in F$ 有 $r = r \cdot 1 \in I$，故 $I = F$，从而 $F$ 仅有 $\left(0\right)$ 与 $F$ 两个理想。反之，若非零含幺交换环 $R$ 仅有这两个理想，则对任意 $a \in R \setminus \left\{0\right\}$，主理想 $\left(a\right) \neq \left(0\right)$ 必满足 $\left(a\right) = R$，故 $1 \in \left(a\right)$，即存在 $b \in R$ 使 $ab = 1$，因此 $R$ 为域。
:::

### 多项式环、不可约多项式与商环

::: exercise {#ex-alg-51 title="有限域上的多项式运算"}
在 $\FF_7\left[x\right]$ 中，设 $f\left(x\right) = 3x^2 + 5x + 6$，$g\left(x\right) = 2x^2 + 4x + 3$，计算 $f\left(x\right) + g\left(x\right)$、$f\left(x\right) - g\left(x\right)$ 与 $f\left(x\right) g\left(x\right)$（所有系数化简至 $\left\{0, 1, \dots, 6\right\}$）。
:::

::: solution {fold="closed"}
在 $\FF_7\left[x\right]$ 中系数按模 $7$ 化简得

$$
f\left(x\right) + g\left(x\right) = 5x^2 + 2x + 2, \quad f\left(x\right) - g\left(x\right) = x^2 + x + 3, \quad f\left(x\right) g\left(x\right) = 6x^4 + x^3 + 6x^2 + 4x + 4.
$$ {numbered=false}
:::

::: exercise {#ex-alg-52 title="有限域多项式带余除法"}
在 $\FF_5\left[x\right]$ 中，对 $f\left(x\right) = x^4 + 2x^3 + 3x + 1$ 除以 $g\left(x\right) = x^2 + 1$，求商多项式 $q\left(x\right)$ 与余式 $r\left(x\right)$，满足 $f\left(x\right) = q\left(x\right) g\left(x\right) + r\left(x\right)$ 且 $\deg r < \deg g$。
:::

::: solution {fold="closed"}
在 $\FF_5\left[x\right]$ 中施行多项式长除法得商式 $q\left(x\right) = x^2 + 2x + 4$，余式 $r\left(x\right) = x + 2$。验算：$\left(x^2 + 2x + 4\right)\left(x^2 + 1\right) + \left(x + 2\right) = x^4 + 2x^3 + 5x^2 + 3x + 6 = x^4 + 2x^3 + 3x + 1$。
:::

::: exercise {#ex-alg-53 title="多项式最大公因式"}
在 $\QQ\left[x\right]$ 中利用多项式欧几里得算法求 $\gcd\left(x^3 - 1, x^2 - 1\right)$，并求多项式 $a\left(x\right), b\left(x\right) \in \QQ\left[x\right]$ 满足 $a\left(x\right)\left(x^3 - 1\right) + b\left(x\right)\left(x^2 - 1\right) = \gcd\left(x^3 - 1, x^2 - 1\right)$。
:::

::: solution {fold="closed"}
由多项式带余除法得 $x^3 - 1 = x\left(x^2 - 1\right) + \left(x - 1\right)$ 及 $x^2 - 1 = \left(x + 1\right)\left(x - 1\right)$，故首一最大公因式为 $\gcd\left(x^3 - 1, x^2 - 1\right) = x - 1$。由第一步移项得 $1 \cdot \left(x^3 - 1\right) + \left(-x\right)\left(x^2 - 1\right) = x - 1$，可取 $a\left(x\right) = 1$、$b\left(x\right) = -x$。
:::

::: exercise {#ex-alg-54 title="不可约多项式判定"}
判断以下多项式在指定域上是否不可约：

1. $x^2 + 1$（$\RR$）；
2. $x^2 + 1$（$\CC$）；
3. $x^2 + 1$（$\FF_5$）；
4. $x^2 + x + 1$（$\FF_2$）；
5. $x^3 + x + 1$（$\FF_2$）；
6. $x^2 + x + 2$（$\FF_3$）；
7. $x^3 - 2$（$\QQ$）。
:::

::: solution {fold="closed"}
对二次和三次多项式，在域上不可约等价于在该域中无根，故依次为：

1. 不可约（无实根）；
2. 可约，$\left(x - \mathrm{i}\right)\left(x + \mathrm{i}\right)$；
3. 可约，$2^2 + 1 \equiv 0 \pmod{5}$；
4. 不可约（代入 $0, 1$ 均为 $1$）；
5. 不可约（代入 $0, 1$ 均为 $1$）；
6. 不可约（代入 $0, 1, 2$ 依次得 $2, 1, 2$）；
7. 不可约（无有理根，亦由艾森斯坦判别法取 $p = 2$ 可得）。
:::

::: exercise {#ex-alg-55 title="有限域上的多项式因式分解"}
在 $\FF_5\left[x\right]$ 中分解 $x^2 - 1$、$x^2 + 1$ 与 $x^4 - 1$；在 $\FF_2\left[x\right]$ 中分解 $x^4 + 1$ 与 $x^3 + 1$（均分解为不可约因子的乘积）。
:::

::: solution {fold="closed"}
在 $\FF_5\left[x\right]$ 中：

$$
x^2 - 1 = \left(x - 1\right)\left(x + 1\right), \quad x^2 + 1 = \left(x - 2\right)\left(x + 2\right), \quad x^4 - 1 = \left(x - 1\right)\left(x + 1\right)\left(x - 2\right)\left(x + 2\right).
$$ {numbered=false}

在 $\FF_2\left[x\right]$ 中（特征为 $2$）：$x^4 + 1 = \left(x + 1\right)^4$，$x^3 + 1 = \left(x + 1\right)\left(x^2 + x + 1\right)$。
:::

::: exercise {#ex-alg-56 title="多项式商环中的幂化简"}
设 $R = \FF_3\left[x\right] / \left(x^2 + 1\right)$，令 $\alpha = \left[x\right]$。计算 $\alpha^2, \alpha^3, \alpha^4, \alpha^{10}$，并化简 $2\alpha^5 + 2\alpha^3 + \alpha^2 + \alpha + 1$。
:::

::: solution {fold="closed"}
在 $\FF_3\left[x\right] / \left(x^2 + 1\right)$ 中有 $\alpha^2 = -1 = 2$，故 $\alpha^3 = 2\alpha$、$\alpha^4 = 4 = 1$、$\alpha^{10} = \left(\alpha^4\right)^2 \alpha^2 = 2$。代入原式化简：

$$
2\alpha^5 + 2\alpha^3 + \alpha^2 + \alpha + 1 = 2\alpha + 4\alpha + 2 + \alpha + 1 = 7\alpha + 3 = \alpha.
$$ {numbered=false}
:::

::: exercise {#ex-alg-57 title="多项式商环中的零因子"}
考虑商环 $R = \FF_5\left[x\right] / \left(x^2 - 1\right)$：

1. 证明 $\left[x - 1\right] \neq 0$ 且 $\left[x + 1\right] \neq 0$；
2. 计算 $\left[x - 1\right]\left[x + 1\right]$；
3. 判断 $R$ 是否为域；
4. 求 $R$ 的元素数量。
:::

::: solution {fold="closed"}
1. 一次多项式 $x - 1$ 与 $x + 1$ 次数均小于 $\deg\left(x^2 - 1\right) = 2$ 且非零，不能被 $x^2 - 1$ 整除，故 $\left[x - 1\right] \neq 0$ 且 $\left[x + 1\right] \neq 0$。
2. $\left[x - 1\right]\left[x + 1\right] = \left[x^2 - 1\right] = 0$。
3. 不是域，因为存在非零零因子。
4. 任意剩余类可唯一表为 $\left[ax + b\right]$（$a, b \in \FF_5$），故 $\left\lvert R \right\rvert = 5^2 = 25$。
:::

::: exercise {#ex-alg-58 title="商环构造复数域"}
令 $R = \RR\left[x\right] / \left(x^2 + 1\right)$，定义映射 $\varphi \colon R \to \CC,\, \varphi\left(\left[f\left(x\right)\right]\right) = f\left(\mathrm{i}\right)$。通过验证良定义性、环同态性质与双射性，证明 $R \cong \CC$。
:::

::: solution {fold="closed"}
良定义性：若 $\left[f\right] = \left[g\right]$，则 $f\left(x\right) - g\left(x\right) = q\left(x\right)\left(x^2 + 1\right)$，代入 $x = \mathrm{i}$ 因 $\mathrm{i}^2 + 1 = 0$ 得 $f\left(\mathrm{i}\right) = g\left(\mathrm{i}\right)$。同态性：$\varphi\left(\left[f\right] + \left[g\right]\right) = f\left(\mathrm{i}\right) + g\left(\mathrm{i}\right)$、$\varphi\left(\left[f\right]\left[g\right]\right) = f\left(\mathrm{i}\right) g\left(\mathrm{i}\right)$ 且 $\varphi\left(\left[1\right]\right) = 1$。双射性：对任意 $a + b\mathrm{i} \in \CC$ 有 $\varphi\left(\left[a + bx\right]\right) = a + b\mathrm{i}$，故满射；又任一剩余类经带余除法可表为 $\left[a + bx\right]$，若 $a + b\mathrm{i} = 0$ 则 $a = b = 0$，故单射（亦可直接对求值同态 $\psi\left(f\right) = f\left(\mathrm{i}\right)$ 应用环的第一同构定理）。因此 $R \cong \CC$。
:::

::: exercise {#ex-alg-59 title="商环构造八元有限域"}
证明 $K = \FF_2\left[x\right] / \left(x^3 + x + 1\right)$ 是一个域：

1. 说明模多项式不可约；
2. 列出该域的全部元素；
3. 求 $\left[x\right]$ 的乘法逆元；
4. 求该域的特征。
:::

::: solution {fold="closed"}
1. 令 $p\left(x\right) = x^3 + x + 1 \in \FF_2\left[x\right]$，有 $p\left(0\right) = 1 \neq 0$ 与 $p\left(1\right) = 1 \neq 0$，三次多项式在 $\FF_2$ 中无根，故不可约，从而 $K$ 是域。
2. 记 $\alpha = \left[x\right]$，全部 $8$ 个元素为 $0, 1, \alpha, \alpha + 1, \alpha^2, \alpha^2 + 1, \alpha^2 + \alpha, \alpha^2 + \alpha + 1$。
3. 在特征 $2$ 下由 $\alpha^3 + \alpha + 1 = 0$ 得 $\alpha\left(\alpha^2 + 1\right) = \alpha^3 + \alpha = 1$，故 $\left[x\right]^{-1} = \alpha^2 + 1 = \left[x^2 + 1\right]$。
4. 域的特征为 $\Char\left(K\right) = 2$。
:::

::: exercise {#ex-alg-60 title="不可约多项式与商域定理"}
设 $F$ 为域，$f\left(x\right) \in F\left[x\right]$ 为非常数多项式。证明 $F\left[x\right] / \left(f\left(x\right)\right)$ 是域当且仅当 $f\left(x\right)$ 在 $F\left[x\right]$ 中不可约（提示：利用多项式贝祖等式构造非零剩余类的乘法逆元）。
:::

::: solution {fold="closed"}
充分性：设 $f\left(x\right)$ 在 $F\left[x\right]$ 中不可约，因 $\deg f \geq 1$，商环为非零含幺交换环。对任意非零剩余类 $\left[g\right]$，有 $f \nmid g$，结合 $f$ 不可约得 $\gcd\left(f, g\right) = 1$；由多项式贝祖等式存在 $a, b \in F\left[x\right]$ 使 $af + bg = 1$，模 $\left(f\right)$ 即得 $\left[b\right]\left[g\right] = \left[1\right]$，故任意非零剩余类均可逆，商环为域。必要性：若 $f = gh$ 为非平凡分解（$1 \leq \deg g, \deg h < \deg f$），则 $\left[g\right] \neq 0$、$\left[h\right] \neq 0$，而 $\left[g\right]\left[h\right] = \left[f\right] = 0$，存在非零零因子，故商环不是域。
:::
