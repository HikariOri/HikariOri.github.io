---
id: ch-alg-exercises
title: "抽象代数综合习题与参考答案"
---

# 抽象代数综合习题与参考答案

## 综合习题 {#sec-alg-exercises}

本页有 74 道综合题，分为八组，从集合运算到双线性映射及其应用。每题下方可展开解答。除另有说明外，$\NN$ 包含 $0$，环有乘法单位元 $1$，域满足 $0\ne1$，置换从右向左复合。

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
说出群对运算的基本要求。群必须交换吗？单位元一定写作 $0$ 或 $1$ 吗？有限群中每个元素的阶都有限吗？群元素必须是数吗？

**提示**　把一个由几何变换组成的群与整数加法群作比较。
:::

::: solution {fold="closed"}
运算要对每一对输入给出唯一的群内元素，满足结合律，有双侧单位元，每个元素都有双侧逆元。交换律是额外条件。正六边形的旋转与反射可以不交换。这个例子也说明群元素可以是变换，单位元可以是恒等变换。

若群有 $n$ 个元素，则 $e,a,\ldots,a^n$ 中必有 $a^i=a^j$，其中 $i\lt j$。消去后得 $a^{j-i}=e$，所以每个元素都具有有限阶。
:::

::: exercise {#ex-alg-12 title="验证有理数乘法群"}
逐条核对群公理和交换律，证明非零有理数在乘法下构成阿贝尔群。

**提示**　把非零有理数写成分数，检查取倒数后分母是否可能为零。
:::

::: solution {fold="closed"}
设 $a=p/q$ 和 $b=r/s$，四个整数都非零。则 $ab=pr/\left(qs\right)$ 的分子和分母均非零，故运算封闭。结合律与交换律由有理数乘法继承。$1$ 是双侧单位元。$q/p$ 仍是非零有理数，与 $a$ 相乘得 $1$，所以每个元素都有逆元。
:::

::: exercise {#ex-alg-13 title="凯莱表与元素阶"}
写出 $\left(\ZZ_4,+\right)$ 的凯莱表，求各元素的逆元与阶。

**提示**　每行中 $0$ 所在的列给出该行元素的逆元。元素的阶则要数首次回到 $0$ 所需的正步数。
:::

::: solution {fold="closed"}
把行标和列标相加，再取模 $4$，得到

| $+$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- |
| $0$ | $0$ | $1$ | $2$ | $3$ |
| $1$ | $1$ | $2$ | $3$ | $0$ |
| $2$ | $2$ | $3$ | $0$ | $1$ |
| $3$ | $3$ | $0$ | $1$ | $2$ |

按 $0,1,2,3$ 的顺序，逆元依次为 $0,3,2,1$。$0$ 加一次就回到 $0$，$2$ 要加两次，$1$ 和 $3$ 都要加四次。各阶依次为 $1,4,2,4$。
:::

::: exercise {#ex-alg-14 title="子群判定"}
判断下列集合是否为所给群的子群，并说明理由。

1. 整数加法群中的 $3\ZZ$。
2. 整数加法群中的全体奇数。
3. 实数加法群中的 $\QQ$。
4. 非零实数乘法群中的全体正实数。
5. 模 $8$ 加法群中的 $\left\{0,2,4,6\right\}$。
6. 模 $8$ 加法群中的 $\left\{0,2,4\right\}$。

**提示**　用 @ref(prop-alg-subgroup-test)。加法群中取差，乘法群中取商。
:::

::: solution {fold="closed"}
1. 是。$3\ZZ$ 含 $0$，且 $3a-3b=3\left(a-b\right)$。
2. 否。奇数集不含单位元 $0$。
3. 是。$\QQ$ 含 $0$，两个有理数的差仍为有理数。
4. 是。正实数集含 $1$，两个正实数之商仍为正实数。
5. 是。这是模 $8$ 加法中由 $2$ 生成的子群。
6. 否。$0-2$ 模 $8$ 余 $6$，不在给定集合中。
:::

::: exercise {#ex-alg-15 title="循环群生成元计算"}
在模 $12$ 加法群中，求 $1,2,3,4,6,7$ 分别生成的子群，并列出全群的所有生成元。

**提示**　先用 @ref(eq-alg-cyclic-order) 预测每一组应列出多少个元素。
:::

::: solution {fold="closed"}
$1$ 和 $7$ 都与 $12$ 互素，故各自生成全群。其余步长从 $0$ 出发，重复相加直到再遇到 $0$，得到

$$
\begin{aligned}
\left\langle2\right\rangle&=\left\{0,2,4,6,8,10\right\},\\
\left\langle3\right\rangle&=\left\{0,3,6,9\right\},\\
\left\langle4\right\rangle&=\left\{0,4,8\right\},\\
\left\langle6\right\rangle&=\left\{0,6\right\}.
\end{aligned}
$$ {numbered=false}

在 $0$ 至 $11$ 中去掉 $2$ 或 $3$ 的倍数，剩下的 $1,5,7,11$ 就是全部生成元。
:::

::: exercise {#ex-alg-16 title="加法群元素的阶"}
用加法阶公式求 $\ZZ_{18}$ 中 $0,2,3,4,6,9,12,17$ 的阶。

**提示**　先列出每个代表元与 $18$ 的最大公约数，注意 $0$ 的情形。
:::

::: solution {fold="closed"}
按题目顺序，$\gcd\left(a,18\right)$ 依次为 $18,2,3,2,6,9,6,1$。用 $18$ 除以这些数，得到各自的阶为 $1,9,6,9,3,2,3,18$。例如 $12$ 加三次得 $36$，而 $12$ 和 $24$ 都不是 $18$ 的倍数。
:::

::: exercise {#ex-alg-17 title="乘法循环群"}
设 $G=\ZZ_{11}^\times$。求群的阶，依次计算 $k=0,\ldots,10$ 时 $2^k$ 的余数。判断 $2$ 是否生成全群，求 $3,5,10$ 的阶，并列出所有生成元。

**提示**　把所求元素写成同一个生成元的幂。阶公式里用的是群的阶，先确定它的值。
:::

::: solution {fold="closed"}
$11$ 为素数，十个非零类均可逆。由 $1$ 开始，每次乘 $2$ 并取余，依次得到

$$
1,2,4,8,5,10,9,7,3,6,1.
$$ {numbered=false}

第一次回到 $1$ 的指数为 $10$，因此 $2$ 是生成元。由表读出 $3,5,10$ 分别是 $2$ 的第 $8,4,5$ 次幂。用 @ref(eq-alg-cyclic-order) 得阶分别为 $10/2=5$、$10/2=5$ 和 $10/5=2$。

指数与 $10$ 互素时才能生成全群。指数 $1,3,7,9$ 对应的生成元依次为 $2,8,7,6$。
:::

::: exercise {#ex-alg-18 title="阿贝尔群与循环群的区分"}
按分量作模加法，列出 $\ZZ_2\times\ZZ_4$ 的所有元素及各自的阶。判断它是否交换、是否循环。

**提示**　一个有序对回到零元时，两个分量必须同时回到零元。
:::

::: solution {fold="closed"}
按阶分组列出八个元素。

| 阶 | 元素 |
| --- | --- |
| $1$ | $\left(0,0\right)$ |
| $2$ | $\left(0,2\right)$，$\left(1,0\right)$，$\left(1,2\right)$ |
| $4$ | $\left(0,1\right)$，$\left(0,3\right)$，$\left(1,1\right)$，$\left(1,3\right)$ |

第一分量加两次一定归零。第二分量为奇数时要加四次才归零，为偶数时加两次就能归零。逐分量加法交换，故全群交换。群有八个元素，却没有八阶元素，所以不循环。
:::

::: exercise {#ex-alg-19 title="群的基本性质证明"}
在任意群中证明单位元和每个元素的逆元唯一，$\left(a^{-1}\right)^{-1}=a$，$\left(ab\right)^{-1}=b^{-1}a^{-1}$，以及 $ab=ac$ 推出 $b=c$。

**提示**　若有两个候选逆元 $x,y$，从两个方向计算 $xay$。
:::

::: solution {fold="closed"}
若 $e,f$ 均为单位元，$e=ef=f$。若 $x,y$ 都是 $a$ 的逆元，则 $x=x\left(ay\right)=\left(xa\right)y=y$。又 $a$ 是 $a^{-1}$ 的双侧逆元，故 $\left(a^{-1}\right)^{-1}=a$。

乘积的逆元要从相邻的因子开始消去，

$$
\begin{aligned}
\left(ab\right)\left(b^{-1}a^{-1}\right)&=a\left(bb^{-1}\right)a^{-1}=e,\\
\left(b^{-1}a^{-1}\right)\left(ab\right)&=b^{-1}\left(a^{-1}a\right)b=e.
\end{aligned}
$$ {numbered=false}

由唯一性得乘积的逆元公式。最后在 $ab=ac$ 两边左乘 $a^{-1}$，结合律给出 $eb=ec$，故 $b=c$。
:::

::: exercise {#ex-alg-20 title="循环群性质证明"}
证明循环群交换、循环群的子群仍循环、$\ZZ_n$ 有 $\varphi\left(n\right)$ 个生成元，以及素数阶群必为循环群。

**提示**　对子群找最小正指数，对素数阶群考察任一非单位元生成的子群。
:::

::: solution {fold="closed"}
1. 设 $G=\left\langle g\right\rangle$。因 $g^ig^j=g^{i+j}=g^{j+i}$，任意两个元素交换。
2. 平凡子群由单位元生成。其余子群 $H$ 含某个正次幂，必要时先取逆。取最小的正整数 $d$ 使 $g^d\in H$。对 $g^k\in H$，写 $k=qd+r$，其中 $0\le r\lt d$。由 $g^r=g^k\left(g^d\right)^{-q}\in H$ 得 $r=0$，故 $H=\left\langle g^d\right\rangle$。
3. $\left[a\right]$ 的加法阶为 $n/\gcd\left(a,n\right)$，等于 $n$ 恰好要求 $\gcd\left(a,n\right)=1$，这样的类有 $\varphi\left(n\right)$ 个。
4. 设群阶为素数 $p$。取非单位元 $a$，其阶大于 $1$ 且由拉格朗日定理整除 $p$，只能等于 $p$。于是它生成整个群。
:::

### 群同态、同构、陪集与商群

::: exercise {#ex-alg-21 title="群同态判定"}
判断下列映射是否为群同态。

1. 整数加法群到自身，$x\mapsto3x$。
2. 整数加法群到自身，$x\mapsto x+1$。
3. 实数加法群到正实数乘法群，$x\mapsto2^x$。
4. 非零实数乘法群到自身，$x\mapsto x^2$。

**提示**　先检查单位元，再按两端各自的运算写出同态条件。
:::

::: solution {fold="closed"}
1. 是。$3\left(x+y\right)=3x+3y$。
2. 否。$0$ 被送到 $1$，没有保持加法单位元。
3. 是。$2^x$ 始终为正，且 $2^{x+y}=2^x2^y$。
4. 是。非零实数相乘可交换，故 $\left(xy\right)^2=xyxy=x^2y^2$。这一步对一般非交换群未必成立。
:::

::: exercise {#ex-alg-22 title="同态的核与像"}
在加法群之间规定 $f\colon\ZZ_{12}\to\ZZ_8$，$f\left(\left[x\right]_{12}\right)=\left[2x\right]_8$。证明映射良定义且保持加法，求核与像，判断它是否单射、满射、同构。

**提示**　把代表元换成 $x+12t$，观察输出改变了多少。求核时在原群里列出全部解。
:::

::: solution {fold="closed"}
代表元增加 $12t$，输出代表元增加 $24t$，是 $8$ 的倍数。故映射良定义。又 $2\left(x+y\right)=2x+2y$，两端取模 $8$ 即得同态条件。

$8\mid2x$ 等价于 $4\mid x$，所以核由模 $12$ 的 $0,4,8$ 三个类组成。输出只能是偶数类，依次取 $x=0,1,2,3$ 就得到模 $8$ 的 $0,2,4,6$，这就是像。核非平凡，像缺少奇数类，故既非单射也非满射，当然不构成同构。
:::

::: exercise {#ex-alg-23 title="群同构判断"}
判断以下四对群是否同构，说明理由。

1. $\ZZ_4$ 与 $\ZZ_2\times\ZZ_2$。
2. $\ZZ_6$ 与 $\ZZ_2\times\ZZ_3$。
3. $\ZZ_8$ 与 $\ZZ_2\times\ZZ_4$。
4. 实数加法群与正实数乘法群。

**提示**　有限群可先比较元素阶。若要证明同构，试着给出一个双射同态。
:::

::: solution {fold="closed"}
1. 不同构。前者有四阶元素，后者每个非零元素的阶均为 $2$。
2. 同构。把 $\left[x\right]_6$ 送到 $\left(\left[x\right]_2,\left[x\right]_3\right)$ 保持加法，由中国剩余定理这是双射。
3. 不同构。前者有八阶元素，后者由 @ref(ex-alg-18) 知元素的阶最多为 $4$。
4. 同构。$x\mapsto\mathrm e^x$ 把和送到积，且以自然对数为逆映射。
:::

::: exercise {#ex-alg-24 title="陪集计算"}
设 $G=\ZZ_{12}$，$H=\left\{0,4,8\right\}$。列出全部不同的陪集并求指数。不同陪集能相交吗？哪些陪集是子群？

**提示**　两个代表元的差属于 $H$，恰好说明它们模 $4$ 同余。
:::

::: solution {fold="closed"}
按模 $4$ 的余数分类，得到

$$
\begin{aligned}
H&=\left\{0,4,8\right\},\\
1+H&=\left\{1,5,9\right\},\\
2+H&=\left\{2,6,10\right\},\\
3+H&=\left\{3,7,11\right\}.
\end{aligned}
$$ {numbered=false}

每个元素恰好出现一次，指数为 $4$。若两个陪集共享元素 $x$，它们都等于 $x+H$，所以不同陪集不相交。只有 $H$ 含单位元 $0$，且 $H=\left\langle4\right\rangle$，所以只有它是子群。
:::

::: exercise {#ex-alg-25 title="商群运算"}
沿用 @ref(ex-alg-24) 的 $G,H$。列出商群元素，计算 $\left(1+H\right)+\left(2+H\right)$ 与 $\left(3+H\right)+\left(3+H\right)$，写出凯莱表并指出它同构于哪个循环群。

**提示**　用 $C_i=i+H$ 缩短表头。比较 $C_6$ 和 $C_2$。
:::

::: solution {fold="closed"}
群 $G$ 交换，故 $H$ 正规。商群有 $C_0,C_1,C_2,C_3$ 四个元素。代表元相加给出 $C_1+C_2=C_3$ 与 $C_3+C_3=C_6=C_2$，最后一步用到 $6-2\in H$。

| $+$ | $C_0$ | $C_1$ | $C_2$ | $C_3$ |
| --- | --- | --- | --- | --- |
| $C_0$ | $C_0$ | $C_1$ | $C_2$ | $C_3$ |
| $C_1$ | $C_1$ | $C_2$ | $C_3$ | $C_0$ |
| $C_2$ | $C_2$ | $C_3$ | $C_0$ | $C_1$ |
| $C_3$ | $C_3$ | $C_0$ | $C_1$ | $C_2$ |

$C_i=C_j$ 当且仅当 $4\mid\left(i-j\right)$，故 $C_i\mapsto\left[i\right]_4$ 良定义且为双射。它把陪集的和送到模 $4$ 的和，因而给出 $G/H\cong\ZZ_4$。可与 @ref(ex-alg-13) 的表逐项对照。
:::

::: exercise {#ex-alg-26 title="正规子群证明"}
证明三类子群一定正规，即阿贝尔群的任一子群、群同态的核，以及任意群中指数为 $2$ 的子群。

**提示**　前两类检查共轭，第三类比较左右陪集的划分。
:::

::: solution {fold="closed"}
1. 若 $G$ 交换，则对每个 $h\in H$ 都有 $ghg^{-1}=h$，故 $gHg^{-1}=H$。
2. 设 $f\colon G\to K$ 是同态。由 @ref(prop-alg-hom-basic)，核是子群。若 $h\in\ker f$，则 $f\left(ghg^{-1}\right)=f\left(g\right)e_K f\left(g\right)^{-1}=e_K$。因此共轭后仍在核中，把 $g$ 换成 $g^{-1}$ 即得反向包含。
3. 取逆把左陪集与右陪集一一对应，所以两类陪集各有两个。若 $g\in H$，则 $gH=H=Hg$。若 $g\notin H$，则两边都是 $G\setminus H$。故 $H$ 正规。
:::

::: exercise {#ex-alg-27 title="第一同构定理应用"}
考虑加法群同态 $f\colon\ZZ\to\ZZ_{15}$，$f\left(x\right)=\left[3x\right]_{15}$。求核与像，利用第一同构定理写出商群到像的同构，并确定它们同构于哪个有限循环群。

**提示**　先确定两个整数的像相等当且仅当它们的差是几的倍数。
:::

::: solution {fold="closed"}
$f\left(x\right)=f\left(y\right)$ 等价于 $15\mid3\left(x-y\right)$，即 $5\mid\left(x-y\right)$。令 $y=0$ 得 $\ker f=5\ZZ$。取代表元 $0,1,2,3,4$ 就得到整个像 $\left\{0,3,6,9,12\right\}$。

由 @ref(thm-alg-first-iso)，同构把 $x+5\ZZ$ 送到 $\left[3x\right]_{15}$。商群由 $1+5\ZZ$ 生成，像由 $\left[3\right]_{15}$ 生成，两者的阶均为 $5$，都同构于 $\ZZ_5$。
:::

::: exercise {#ex-alg-28 title="群同态的基本性质证明"}
设 $f\colon G\to H$ 为群同态。证明它保持单位元、逆元和所有整数次幂。若 $a$ 的阶为正整数 $m$，证明 $\ord\left(f\left(a\right)\right)\mid m$。

**提示**　先处理 $f\left(e_G\right)^2$。证明整除性时，可把 $m$ 除以像的阶。
:::

::: solution {fold="closed"}
由 $f\left(e_G\right)^2=f\left(e_G\right)$，消去得 $f\left(e_G\right)=e_H$。由 $f\left(a\right)f\left(a^{-1}\right)=f\left(e_G\right)$ 得 $f\left(a^{-1}\right)=f\left(a\right)^{-1}$。对正整数 $n$，反复用同态条件得 $f\left(a^n\right)=f\left(a\right)^n$。取逆即得负指数的情形，零指数则是单位元的结论。

由 $a^m=e_G$ 得 $f\left(a\right)^m=e_H$，所以像的阶 $d$ 有限。写 $m=qd+r$，其中 $0\le r\lt d$，得 $f\left(a\right)^r=e_H$。由 $d$ 的最小性只能有 $r=0$，故 $d\mid m$。
:::

::: exercise {#ex-alg-29 title="计算群同态数量"}
列出从加法群 $\ZZ_6$ 到 $\ZZ_9$ 的所有同态，写出各自的表达式、核与像。

**提示**　设 $f\left(\left[1\right]_6\right)=\left[t\right]_9$。输入端六次相加为零，输出端必须满足什么条件？
:::

::: solution {fold="closed"}
同态必有 $f_t\left(\left[x\right]_6\right)=\left[tx\right]_9$，且 $9\mid6t$，等价于 $3\mid t$。反之，此时把 $x$ 换成 $x+6k$ 不影响输出，且乘 $t$ 保持加法。模 $9$ 下只有 $0,3,6$ 三种选择。

| $t$ | 核（模 $6$） | 像（模 $9$） |
| --- | --- | --- |
| $0$ | $\ZZ_6$ | $\left\{0\right\}$ |
| $3$ | $\left\{0,3\right\}$ | $\left\{0,3,6\right\}$ |
| $6$ | $\left\{0,3\right\}$ | $\left\{0,3,6\right\}$ |

后两个同态的核与像相同，但它们在 $\left[1\right]_6$ 处取值不同。两种情况下 $9\mid tx$ 都等价于 $3\mid x$。
:::

::: exercise {#ex-alg-30 title="显式构造群同构"}
构造同构 $\ZZ_{35}\cong\ZZ_5\times\ZZ_7$。逐项验证良定义性、同态性、单射性与满射性，并说明与中国剩余定理的联系。

**提示**　在模 $5$、模 $7$ 下分别构造余数对 $\left(1,0\right)$ 和 $\left(0,1\right)$。
:::

::: solution {fold="closed"}
令 $f\left(\left[x\right]_{35}\right)=\left(\left[x\right]_5,\left[x\right]_7\right)$。改变代表元只增加 $35$ 的倍数，因此两个分量都不变。分别取余保持加法，故 $f$ 是同态。

若 $f\left(\left[x\right]\right)=f\left(\left[y\right]\right)$，则 $5$ 和 $7$ 都整除 $x-y$。两者互素，故 $35\mid\left(x-y\right)$，这给出单射性。

$21$ 的余数对是 $\left(1,0\right)$，$15$ 的余数对是 $\left(0,1\right)$。所以 $\left[21a+15b\right]_{35}$ 的像恰为 $\left(\left[a\right]_5,\left[b\right]_7\right)$。这证明满射性，也给出了 @ref(thm-alg-crt) 所构造的逆映射。
:::

### 置换群、群作用与群论定理

::: exercise {#ex-alg-31 title="拉格朗日定理辨析"}
设 $\left\lvert G\right\rvert=24$。按拉格朗日定理，子群阶与元素阶各有哪些候选值？这些值能否在某个二十四阶群中全部实现？任意这样的群是否一定有六阶子群？证明它没有五阶元素。

**提示**　对于六阶子群，按西罗 $3$-子群的个数分类。若只有一个，考虑商群。若有四个，考虑共轭作用。
:::

::: solution {fold="closed"}
子群阶和元素阶都必须整除 $24$，候选值同为 $1,2,3,4,6,8,12,24$。在 $\ZZ_{24}$ 中，每个正因子 $d$ 都是元素 $\left[24/d\right]$ 的阶，也是它所生成的子群的阶。但在指定的群中，单靠整除性无法保证这些阶全部出现。特别地，$5\nmid24$ 已排除了五阶元素。

六阶子群一定存在。取西罗 $3$-子群 $P$。由 $n_3\mid8$ 和 $n_3\equiv1\pmod3$，只有两种情形。

- 若 $n_3=4$，共轭作用下 $P$ 的轨道有四个元素，稳定子群 $N_G\left(P\right)$ 的阶为 $24/4=6$。
- 若 $n_3=1$，则 $P$ 正规。商群 $G/P$ 的阶为 $8$。除单位元外有七个元素，逆元配对后至少有一个非单位元等于自己的逆元。它生成二阶子群。取这个子群在自然投射下的原像，原像含单位元且对 $ab^{-1}$ 封闭，故为子群。它恰好包含 $P$ 的两个不同陪集，且是它们的并集，阶为 $2\cdot3=6$。
:::

::: exercise {#ex-alg-32 title="有限循环群的全部子群"}
列出 $\ZZ_{24}$ 的全部不同子群，给出每个子群的阶和一个生成元。

**提示**　对每个正因子 $d\mid24$，考虑步长 $24/d$。
:::

::: solution {fold="closed"}
由 @ref(prop-alg-cyclic-subgroup)，每种阶都只对应一个子群。下表中 $\left\langle a\right\rangle$ 包含 $a$ 的全部整数倍，按模 $24$ 计算。

| 阶 | 子群 | 一个生成元 |
| --- | --- | --- |
| $1$ | $\left\langle0\right\rangle$ | $0$ |
| $2$ | $\left\langle12\right\rangle$ | $12$ |
| $3$ | $\left\langle8\right\rangle$ | $8$ |
| $4$ | $\left\langle6\right\rangle$ | $6$ |
| $6$ | $\left\langle4\right\rangle$ | $4$ |
| $8$ | $\left\langle3\right\rangle$ | $3$ |
| $12$ | $\left\langle2\right\rangle$ | $2$ |
| $24$ | $\ZZ_{24}$ | $1$ |

这八个阶穷尽 $24$ 的全部正因子，拉格朗日定理排除了其他阶。
:::

::: exercise {#ex-alg-33 title="置换运算与阶"}
在 $S_5$ 中取 $\sigma=\left(1\ 2\ 3\right)\left(4\ 5\right)$ 和 $\tau=\left(1\ 4\right)\left(2\ 3\right)$。求 $\sigma^{-1},\sigma^2,\sigma\tau,\tau\sigma$，再求 $\sigma,\tau$ 的阶。

**提示**　复合从右向左进行。先列出每个点的像，再把结果串成轮换。
:::

::: solution {fold="closed"}
逆置换反转各轮换的方向。平方时二轮换消失，三轮换前进两步，故

$$
\begin{aligned}
\sigma^{-1}&=\left(1\ 3\ 2\right)\left(4\ 5\right),\\
\sigma^2&=\left(1\ 3\ 2\right).
\end{aligned}
$$ {numbered=false}

例如 $\sigma\tau$ 把 $1$ 先送到 $4$ 再送到 $5$，而 $\tau\sigma$ 把 $1$ 先送到 $2$ 再送到 $3$。逐点计算得

| 输入 | $1$ | $2$ | $3$ | $4$ | $5$ |
| --- | --- | --- | --- | --- | --- |
| $\sigma\tau$ | $5$ | $1$ | $3$ | $2$ | $4$ |
| $\tau\sigma$ | $3$ | $2$ | $4$ | $5$ | $1$ |

所以 $\sigma\tau=\left(1\ 5\ 4\ 2\right)$，$\tau\sigma=\left(1\ 3\ 4\ 5\right)$。由题设中 $\sigma,\tau$ 各自的不相交轮换得到 $\ord\left(\sigma\right)=\lcm\left(3,2\right)=6$，$\ord\left(\tau\right)=2$。
:::

::: exercise {#ex-alg-34 title="三次对称群的结构"}
列出 $S_3$ 的全部元素和它们的阶，判断它是否循环、是否交换，并找出全部子群。

**提示**　按轮换类型分类。除平凡子群与全群外，子群的阶还有哪些可能？
:::

::: solution {fold="closed"}
恒等置换 $e$ 的阶为 $1$。三个对换 $\left(1\ 2\right),\left(1\ 3\right),\left(2\ 3\right)$ 的阶均为 $2$。两个三轮换 $\left(1\ 2\ 3\right),\left(1\ 3\ 2\right)$ 的阶均为 $3$。

没有六阶元素，故不循环。$\left(1\ 2\right)\left(2\ 3\right)$ 把 $1$ 送到 $2$，倒过来复合却把 $1$ 送到 $3$，故不交换。

子群阶只能是 $1,2,3,6$。二阶和三阶群都是素数阶循环群。三个对换各生成一个不同的二阶子群，两个三轮换互逆，共同给出唯一的三阶子群 $A_3$。再计入 $\left\{e\right\}$ 和 $S_3$，共六个子群。
:::

::: exercise {#ex-alg-35 title="四次交错群"}
求 $S_4$ 和 $A_4$ 的阶。判断 $\left(1\ 2\ 3\right)$、$\left(1\ 2\ 3\ 4\right)$ 和 $\left(1\ 2\right)\left(3\ 4\right)$ 的奇偶性，并证明 $A_4\trianglelefteq S_4$。

**提示**　一个 $k$ 轮换可拆成 $k-1$ 个对换。用符号映射解释偶置换为何恰占一半。
:::

::: solution {fold="closed"}
四个像依次有 $4,3,2,1$ 种选择，所以 $\left\lvert S_4\right\rvert=24$。符号同态在恒等置换与一个对换上分别取 $1,-1$，是满射。它的核 $A_4$ 正规，指数为 $2$，故 $\left\lvert A_4\right\rvert=12$。

三轮换是两个对换的积，四轮换是三个对换的积，最后一个置换已经写成两个对换的积，所以依次为偶、奇、偶。
:::

::: exercise {#ex-alg-36 title="正方形的二面体群"}
在正方形的对称群 $D_4$ 中，$r$ 表示顺时针旋转 $90^\circ$，$s$ 表示关于竖直中轴线反射。列出全部元素，证明 $r^4=s^2=e$ 和 $srs=r^{-1}$，判断交换性并求每个元素的阶。

**提示**　从左上角起顺时针编号 $1,2,3,4$。先把 $r,s$ 写成置换。
:::

::: solution {fold="closed"}
$r=\left(1\ 2\ 3\ 4\right)$，$s=\left(1\ 2\right)\left(3\ 4\right)$，故 $r^4=s^2=e$。共轭 $srs^{-1}$ 把轮换中的每个编号换成它在 $s$ 下的像，因而

$$
srs=\left(2\ 1\ 4\ 3\right)=\left(1\ 4\ 3\ 2\right)=r^{-1}.
$$ {numbered=false}

由于 $r^{-1}\ne r$，$r$ 与 $s$ 不交换。由 @ref(eq-alg-dihedral) 得八个元素，按阶列为

| 阶 | 元素 |
| --- | --- |
| $1$ | $e$ |
| $2$ | $r^2,s,rs,r^2s,r^3s$ |
| $4$ | $r,r^3$ |

四个反射都不等于 $e$，且 $\left(r^is\right)^2=r^i\left(sr^is\right)=r^ir^{-i}=e$。
:::

::: exercise {#ex-alg-37 title="顶点的轨道与稳定子群"}
沿用 @ref(ex-alg-36) 的 $r,s$，由左上角起顺时针给顶点编号 $1,2,3,4$。求顶点 $1$ 的轨道和稳定子群，并验证轨道与稳定子定理。

**提示**　先看四个旋转，再问 $s$ 把 $1$ 送到哪里，以及需要再旋转几次才能回到 $1$。
:::

::: solution {fold="closed"}
$e,r,r^2,r^3$ 把 $1$ 依次送到 $1,2,3,4$，故轨道为全部四个顶点。旋转中只有 $e$ 固定 $1$。因 $s\left(1\right)=2$，$r^is$ 固定 $1$ 恰好要求 $r^i\left(2\right)=1$，即 $i\equiv3\pmod4$。

所以稳定子群是 $\left\{e,r^3s\right\}$。第二个元素是关于连接顶点 $1,3$ 的对角线的反射。轨道大小与稳定子群阶的乘积为 $4\cdot2=8$，正是 $D_4$ 的阶。
:::

::: exercise {#ex-alg-38 title="中心与中心化子"}
求 $\ZZ_{12}$、$S_3$ 和 $D_4$ 的中心，再求 $S_3$ 中 $\left(1\ 2\right)$ 的中心化子。

**提示**　中心要求与全部元素交换，中心化子只要求与指定元素交换。先考察置换共轭如何改变对换中的两个编号。
:::

::: solution {fold="closed"}
1. 模加法交换，所以 $Z\left(\ZZ_{12}\right)=\ZZ_{12}$。
2. 在 $S_3$ 中，共轭把 $\left(1\ 2\right)$ 变成 $\left(g\left(1\right)\ g\left(2\right)\right)$。与 $\left(1\ 2\right)$ 交换要求保持集合 $\left\{1,2\right\}$，即固定 $3$。同理，与 $\left(2\ 3\right)$ 交换要求固定 $1$。同时满足两者的只有 $e$，所以 $Z\left(S_3\right)=\left\{e\right\}$。
3. 在 $D_4$ 中，$r^i$ 与 $s$ 交换当且仅当 $r^i=r^{-i}$，即 $i$ 为偶数。每个反射 $r^is$ 都把 $r$ 共轭为 $r^{-1}\ne r$。由于 $r,s$ 生成全群，得到 $Z\left(D_4\right)=\left\{e,r^2\right\}$。
4. 只要求固定 $3$ 时，前两个编号可以同时固定，也可以交换，故中心化子为 $\left\{e,\left(1\ 2\right)\right\}$。
:::

::: exercise {#ex-alg-39 title="西罗定理应用"}
设 $\left\lvert G\right\rvert=21$。用西罗定理求 $n_3,n_7$ 的所有可能值，证明西罗 $7$-子群必正规，并说明每一种可能值都能实现。

**提示**　先看循环群。再考虑模 $7$ 下的置换 $x\mapsto ax+b$，其中 $a$ 取 $1,2,4$，$b$ 任取。考察固定某一点的变换。
:::

::: solution {fold="closed"}
$n_3\mid7$ 且 $n_3\equiv1\pmod3$，故 $n_3$ 只可能是 $1$ 或 $7$。又 $n_7\mid3$ 且 $n_7\equiv1\pmod7$，故 $n_7=1$。共轭后仍是西罗 $7$-子群，唯一性说明它正规。

循环群 $\ZZ_{21}$ 的三阶子群唯一，实现了 $n_3=1$。再按提示取全部仿射置换。因为 $2^3\equiv1\pmod7$，系数集 $\left\{1,2,4\right\}$ 对乘法和取逆封闭。复合的系数相乘，常数项仍在 $\ZZ_7$ 中，逆映射为 $x\mapsto a^{-1}\left(x-b\right)$，恒等置换也在其中。不同的参数给出不同的置换，因为 $0,1$ 的像能确定 $b,a$。因此得到一个二十一阶群。

固定 $t$ 的条件为 $b=\left(1-a\right)t$，每个 $a$ 唯一确定一个 $b$，故稳定子群有三个元素。不同点的稳定子群不同，因为其中 $a=2$ 的变换 $x\mapsto2x-t$ 只固定 $t$。于是得到七个不同的三阶子群，实现了 $n_3=7$。
:::

::: exercise {#ex-alg-40 title="十五阶群必为循环群"}
用西罗定理证明任意十五阶群都是循环群。具体找出一种由三阶元素和五阶元素构成生成元的办法。

**提示**　先利用两个子群的正规性证明所选元素交换，再考察它们的乘积何时回到单位元。
:::

::: solution {fold="closed"}
$n_3\mid5$ 且 $n_3\equiv1\pmod3$，故 $n_3=1$。$n_5\mid3$ 且 $n_5\equiv1\pmod5$，故 $n_5=1$。唯一的三阶子群 $P$ 和五阶子群 $Q$ 都正规，交集的阶同时整除 $3,5$，故交集平凡。

分别取非单位元 $x\in P,y\in Q$。由 $Q$ 正规，$\left(xyx^{-1}\right)y^{-1}\in Q$。由 $P$ 正规，$x\left(yx^{-1}y^{-1}\right)\in P$。两式相同，只能等于 $e$，所以 $xy=yx$。

若 $\left(xy\right)^k=e$，则 $x^k=y^{-k}$ 属于交集，故 $x^k=y^k=e$。于是 $3\mid k$ 且 $5\mid k$，即 $15\mid k$。反过来，取 $k=15$ 就能回到单位元，故 $xy$ 的阶为 $15$，生成全群。
:::

### 环、整环、理想与环同态

读完 @ref(exa-alg-zn-unit) 可以先做第 42、43、48、49 题。第 41 题涉及多项式环，第 44、46 题中的多项式例子可在读过 @ref(sec-alg-polynomials) 后回头完成。

::: exercise {#ex-alg-41 title="环与域的综合判定"}
分别判断 $\ZZ$、$\QQ$、$\RR$、$\ZZ_8$、$\ZZ_{13}$、$M_2\left(\RR\right)$、$\RR\left[x\right]$ 与 $\RR\times\RR$ 是否为含幺环、交换环、整环与域。最后一项按分量加法与乘法。

**提示**　先找乘法单位元，再检查交换律、零因子与可逆性。
:::

::: solution {fold="closed"}
八个环都有幺元。矩阵环取单位矩阵，多项式环取常数 $1$，直积环取 $\left(1,1\right)$，其余取 $1$ 或 $\left[1\right]$。

| 环 | 交换环 | 整环 | 域 |
| --- | --- | --- | --- |
| $\ZZ,\RR\left[x\right]$ | 是 | 是 | 否 |
| $\QQ,\RR,\ZZ_{13}$ | 是 | 是 | 是 |
| $\ZZ_8,\RR\times\RR$ | 是 | 否 | 否 |
| $M_2\left(\RR\right)$ | 否 | 否 | 否 |

整数环中的 $2$ 不可逆。实多项式环中两个非零多项式的乘积次数相加，所以既没有零因子，$x$ 也没有逆。因为 $13$ 为素数，模 $13$ 的非零类都可逆。模 $8$ 时 $2\cdot4=0$，直积环中 $\left(1,0\right)\left(0,1\right)=\left(0,0\right)$。矩阵乘法不交换的例子见 @ref(ex-alg-43)。
:::

::: exercise {#ex-alg-42 title="零因子与可逆元"}
列出 $R=\ZZ_{12}$ 的全部零因子和可逆元。求 $R^\times$ 的阶并判断它是否为循环群。

**提示**　用与 $12$ 的最大公约数分类，再算可逆元的平方。
:::

::: solution {fold="closed"}
由 @ref(exa-alg-zn-unit)，在 $1$ 至 $11$ 中，与 $12$ 不互素的 $2,3,4,6,8,9,10$ 恰为零因子。余下的 $1,5,7,11$ 组成四阶乘法群。

三个非恒等元的平方分别为 $25,49,121$，模 $12$ 均为 $1$，故它们的阶都是 $2$。没有四阶元素，群不循环。又 $5\cdot7=11$，故 $\left(i,j\right)\mapsto5^i7^j$ 给出 $\ZZ_2\times\ZZ_2$ 到该群的同构。
:::

::: exercise {#ex-alg-43 title="非交换矩阵环与零因子"}
设实矩阵

$$
A=\begin{bmatrix}1&2\\0&1\end{bmatrix},
\quad B=\begin{bmatrix}1&0\\3&1\end{bmatrix}.
$$ {numbered=false}

计算 $AB$ 与 $BA$，据此说明 $M_2\left(\RR\right)$ 不是交换环。再构造两个非零矩阵 $C,D$ 使 $CD=0$。

**提示**　若 $D$ 的像包含在 $C$ 的核中，复合后会得到什么？
:::

::: solution {fold="closed"}
取左矩阵的行与右矩阵的列作内积，得

$$
\begin{aligned}
AB&=\begin{bmatrix}7&2\\3&1\end{bmatrix},\\
BA&=\begin{bmatrix}1&2\\3&7\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

左上角分别为 $1+2\cdot3$ 和 $1$，故乘法不交换。取 $C=\diag\left(1,0\right)$ 与 $D=\diag\left(0,1\right)$，它们分别投影到两条坐标轴。$D$ 的像是第二条坐标轴，恰被 $C$ 送到零，故 $CD=0$。
:::

::: exercise {#ex-alg-44 title="理想判定"}
判断下列子集是否为相应环的理想。

1. $\ZZ$ 中的 $4\ZZ$。
2. $\ZZ$ 中的全体奇数。
3. $\RR$ 中的 $\ZZ$。
4. $\RR\left[x\right]$ 中常数项为零的多项式全体。
5. $\RR\left[x\right]$ 中次数不超过 $2$ 的多项式全体。
6. $\ZZ_{12}$ 中的 $\left\{0,4,8\right\}$。

**提示**　先看是否含零，再看对相减和乘以环中任意元素是否封闭。
:::

::: solution {fold="closed"}
1. 是。它是由 $4$ 生成的主理想。
2. 否。奇数集不含 $0$。
3. 否。$1$ 在子集中，乘以实数 $1/2$ 后不在其中。
4. 是。常数项为零等价于能提出因子 $x$，故该集合就是 $\left(x\right)$。
5. 否。它含 $x^2$，但不含 $x\cdot x^2=x^3$。
6. 是。$4$ 的整数倍在模 $12$ 下恰取 $0,4,8$，这就是主理想 $\left(4\right)$。
:::

::: exercise {#ex-alg-45 title="主理想运算"}
在 $\ZZ$ 中，设 $I=\left(12\right)$、$J=\left(18\right)$。求 $I+J$、$I\cap J$ 和 $IJ$，并说明它们与最大公约数、最小公倍数的关系。

**提示**　分别写出一个元素属于和、交、积的条件。比较后两者是否相等。
:::

::: solution {fold="closed"}
**和**　$12a+18b$ 总是 $6$ 的倍数。反过来，$6=18-12$ 属于和理想。因此 $I+J=\left(6\right)$，其正生成元是最大公约数。

**交**　同时被 $12$ 和 $18$ 整除的整数恰是最小公倍数 $36$ 的倍数，故 $I\cap J=\left(36\right)$。

**积**　每个 $\left(12a\right)\left(18b\right)$ 都是 $216$ 的倍数，有限和仍如此。反过来，$216k=12\left(18k\right)$ 属于积理想，故 $IJ=\left(216\right)$。因为 $216=6\cdot36$，有 $IJ\subsetneq I\cap J$。例如 $36$ 在交中，却不在积中。
:::

::: exercise {#ex-alg-46 title="素理想与极大理想判定"}
分别判断下列理想是否为素理想、是否为极大理想。

1. $\ZZ$ 中的 $\left(2\right)$。
2. $\ZZ$ 中的 $\left(6\right)$。
3. $\ZZ$ 中的 $\left(0\right)$。
4. $\RR\left[x\right]$ 中的 $\left(x\right)$。
5. $\RR\left[x\right]$ 中的 $\left(x^2+1\right)$。
6. $\RR\left[x\right]$ 中的 $\left(x^2-1\right)$。

**提示**　用 @ref(thm-alg-prime-maximal) 将问题转为判断商环的结构。
:::

::: solution {fold="closed"}
1. $\left(2\right)$ 的商环为域 $\FF_2$，故既素又极大。
2. $\left(6\right)$ 含 $2\cdot3$，却不含这两个因子，故既不素也不极大。
3. $\left(0\right)$ 的商环同构于 $\ZZ$，是整环但不是域，故素而不极大。
4. $\left(x\right)$ 是在零点求值的核，所有实数都是常数多项式的像，故商环同构于 $\RR$，理想既素又极大。
5. $\left(x^2+1\right)$ 的商环由 @ref(eq-alg-r-mod-c) 同构于 $\CC$，故既素又极大。
6. $\left(x^2-1\right)$ 含 $\left(x-1\right)\left(x+1\right)$，但两个一次因子次数太低，都不属于这个理想。故既不素也不极大。
:::

::: exercise {#ex-alg-47 title="环同态与第一同构定理"}
取 $f\colon\ZZ\to\ZZ_{12}$，$f\left(a\right)=\left[a\right]_{12}$。证明 $f$ 为含幺环同态，求核与像，再用第一同构定理证明 $\ZZ/12\ZZ\cong\ZZ_{12}$。

**提示**　除加法和乘法外，还要检查 $1$ 的像。
:::

::: solution {fold="closed"}
由 @ref(ex-alg-10)，取类与加法、乘法相容，且 $f\left(1\right)=\left[1\right]_{12}$。所以 $f$ 是含幺环同态。$f\left(a\right)=0$ 当且仅当 $12\mid a$，故核为 $12\ZZ$。所有类都有整数代表元，故像为整个 $\ZZ_{12}$。由 @ref(thm-alg-ring-first-iso)，同构把 $a+12\ZZ$ 送到 $\left[a\right]_{12}$。
:::

::: exercise {#ex-alg-48 title="整环的消去律"}
设 $R$ 为整环。证明若 $ab=ac$ 且 $a\ne0$，则 $b=c$。举例说明在 $\ZZ_6$ 中该结论可能失效。

**提示**　把等式移到同一侧。不能预先假设 $a$ 可逆。
:::

::: solution {fold="closed"}
分配律给出 $a\left(b-c\right)=0$。因 $a\ne0$ 且整环没有零因子，只能有 $b-c=0$。在 $\ZZ_6$ 中，$2\cdot3=0$，故 $2\cdot1=2\cdot4$，但 $1\ne4$。
:::

::: exercise {#ex-alg-49 title="有限整环必为域"}
证明任何有限整环必为域，并指出哪一步用到有限性。

**提示**　固定 $a\ne0$，考察 $x\mapsto ax$ 的像有多少个元素。
:::

::: solution {fold="closed"}
由 @ref(ex-alg-48)，不同的 $x$ 给出不同的 $ax$。把 $R$ 的元素各列一次，逐个乘以 $a$，得到的元素互异，数目仍等于 $R$ 的元素个数。因为 $R$ 有限，这些乘积已经列出整个 $R$，其中必有 $1$。故存在 $x$ 使 $ax=xa=1$，每个非零元都有逆。
:::

::: exercise {#ex-alg-50 title="域的理想刻画"}
证明域 $F$ 恰有两个理想 $\left(0\right)$ 与 $F$。反过来，若非零含幺交换环 $R$ 恰有两个理想，证明 $R$ 是域。

**提示**　正向取理想中的非零元，反向取非零元生成的主理想。
:::

::: solution {fold="closed"}
**正向**　非零理想含某个 $a\ne0$，由吸收性也含 $a^{-1}a=1$，从而含全域。因为 $0\ne1$，零理想与全域确实不同。

**反向**　零理想和全环总是理想。任取 $a\ne0$，主理想 $\left(a\right)$ 含 $a$，只能等于全环。故 $1=ba$ 对某个 $b\in R$ 成立，交换律给出 $ab=1$。所以 $R$ 为域。
:::

### 多项式环、不可约多项式与商环

第 51–53 题依次练习系数运算、带余除法和回代。第 54、55 题先确定系数域，再找因子。第 56–60 题把这些运算用于商环。第 59、60 题也为下一章的域扩张作准备。

::: exercise {#ex-alg-51 title="有限域上的多项式运算"}
在 $\FF_7\left[x\right]$ 中，设 $f=3x^2+5x+6$，$g=2x^2+4x+3$。求和、差 $f-g$ 与积，系数均用 $0$ 至 $6$ 的整数表示。

**提示**　乘积中 $x^2$ 的系数有三项贡献。
:::

::: solution {fold="closed"}
同次项分别相加和相减。例如一次项的和是 $5+4=2$，常数项的差是 $6-3=3$。乘积从四次到零次的系数在约化前为 $6,22,41,39,18$，其中 $41=3\cdot3+5\cdot4+6\cdot2$。模 $7$ 化简得

$$
\begin{aligned}
f+g&=5x^2+2x+2,\\
f-g&=x^2+x+3,\\
fg&=6x^4+x^3+6x^2+4x+4.
\end{aligned}
$$ {numbered=false}
:::

::: exercise {#ex-alg-52 title="有限域多项式带余除法"}
在 $\FF_5\left[x\right]$ 中用 $g=x^2+1$ 除 $f=x^4+2x^3+3x+1$，求商 $q$ 和余式 $r$，并检验 $f=qg+r$ 与 $\deg r<\deg g$。

**提示**　补上缺少的二次项。每减一次就把负系数换成模 $5$ 的代表元。
:::

::: solution {fold="closed"}
依次消掉四次、三次和二次项，记每步的余式为 $r_i$。

$$
\begin{aligned}
r_1&=f-x^2g\\
&=2x^3+4x^2+3x+1,\\
r_2&=r_1-2xg=4x^2+x+1,\\
r_3&=r_2-4g=x+2.
\end{aligned}
$$ {numbered=false}

故 $q=x^2+2x+4$，$r=x+2$ 的次数为 $1<2$。乘回再加余式得到 $x^4+2x^3+5x^2+3x+6$，模 $5$ 后正是 $f$。
:::

::: exercise {#ex-alg-53 title="多项式最大公因式"}
在 $\QQ\left[x\right]$ 中取 $f=x^3-1$，$g=x^2-1$。用欧几里得算法求首一最大公因式 $d$，再求 $a,b$ 使 $af+bg=d$。

**提示**　记录每一步的商，最后从非零余式回代。
:::

::: solution {fold="closed"}
第一次相除得到 $f=xg+\left(x-1\right)$。第二次因 $g=\left(x+1\right)\left(x-1\right)$，余式为零。最后的非零余式 $x-1$ 已经首一，所以 $d=x-1$。由第一步得 $d=f-xg$，可取 $a=1$、$b=-x$。
:::

::: exercise {#ex-alg-54 title="不可约多项式判定"}
判断以下七种情形中，多项式在指定域上是否不可约。

1. $x^2+1$ 在 $\RR$ 上。
2. $x^2+1$ 在 $\CC$ 上。
3. $x^2+1$ 在 $\FF_5$ 上。
4. $x^2+x+1$ 在 $\FF_2$ 上。
5. $x^3+x+1$ 在 $\FF_2$ 上。
6. $x^2+x+2$ 在 $\FF_3$ 上。
7. $x^3-2$ 在 $\QQ$ 上。

**提示**　先说明为什么在这些次数下只需检查根。最后一问把假设的有理根写成既约分数。
:::

::: solution {fold="closed"}
二次或三次多项式若可约，必有一次因子，反过来有根就能提出一次因子。

1. 不可约。实数的平方加一恒正。
2. 可约。两个一次因子为 $x-\mathrm i$ 与 $x+\mathrm i$。
3. 可约。$2^2+1=0$，故 $2$ 是根。
4. 不可约。在 $0,1$ 处都取 $1$。
5. 不可约。在 $0,1$ 处也都取 $1$。
6. 不可约。依次代入 $0,1,2$，得到 $2,1,2$。
7. 不可约。若既约分数 $a/b$ 是根，则 $a^3=2b^3$，故 $a$ 为偶数。写 $a=2c$，得 $b^3=4c^3$，所以 $b$ 也为偶数，与既约矛盾。
:::

::: exercise {#ex-alg-55 title="有限域上的多项式因式分解"}
在 $\FF_5\left[x\right]$ 中分解 $x^2-1$、$x^2+1$ 与 $x^4-1$。在 $\FF_2\left[x\right]$ 中分解 $x^4+1$ 与 $x^3+1$。均分解到不可约因子。

**提示**　前一组用平方差。后一组注意 $1+1=0$，要保留重复因子。
:::

::: solution {fold="closed"}
在 $\FF_5$ 中，$-1=4=2^2$。所以

$$
\begin{aligned}
x^2-1&=\left(x-1\right)\left(x+1\right),\\
x^2+1&=\left(x-2\right)\left(x+2\right).
\end{aligned}
$$ {numbered=false}

而 $x^4-1=\left(x^2-1\right)\left(x^2+1\right)$，所以四个一次因子各出现一次。

在 $\FF_2$ 中，平方后交叉项为零。连续平方两次得到第一式，立方和公式给出第二式。

$$
\begin{aligned}
x^4+1&=\left(x+1\right)^4,\\
x^3+1&=\left(x+1\right)\left(x^2+x+1\right).
\end{aligned}
$$ {numbered=false}

由 @ref(ex-alg-54)，最后的二次因子不可约。
:::

::: exercise {#ex-alg-56 title="多项式商环中的幂化简"}
设 $R=\FF_3\left[x\right]/\left(x^2+1\right)$，记 $\alpha=\left[x\right]$。求 $\alpha^2,\alpha^3,\alpha^4,\alpha^{10}$，并化简 $2\alpha^5+2\alpha^3+\alpha^2+\alpha+1$。

**提示**　由模多项式得到一个二次关系，再找等于 $1$ 的幂。
:::

::: solution {fold="closed"}
在商环中 $\alpha^2=-1=2$。所以 $\alpha^3=2\alpha$，$\alpha^4=4=1$，$\alpha^{10}=\left(\alpha^4\right)^2\alpha^2=2$。再取 $\alpha^5=\alpha$，原式化为

$$
\begin{aligned}
&2\alpha+4\alpha+2+\alpha+1\\
&=7\alpha+3=\alpha.
\end{aligned}
$$ {numbered=false}
:::

::: exercise {#ex-alg-57 title="多项式商环中的零因子"}
在 $R=\FF_5\left[x\right]/\left(x^2-1\right)$ 中，证明 $\left[x-1\right]$ 与 $\left[x+1\right]$ 都非零，求它们的乘积，判断 $R$ 是否为域并求其元素个数。

**提示**　对照 @ref(sec-alg-poly-residues)，分开考虑余式是否唯一和非零类是否可逆。
:::

::: solution {fold="closed"}
两个一次多项式自身就是非零余式，所以它们的类都不为零。两者的积是 $\left[x^2-1\right]=0$，故 $R$ 有零因子，不是域。每个类仍能唯一写为 $\left[a+bx\right]$，其中 $a,b\in\FF_5$ 独立取值，故有 $5^2=25$ 个元素。
:::

::: exercise {#ex-alg-58 title="商环构造复数域"}
设 $R=\RR\left[x\right]/\left(x^2+1\right)$，令 $\varphi\left(\left[f\right]\right)=f\left(\mathrm i\right)$。逐项检验良定义性、环同态性质与双射性，证明 $\varphi\colon R\to\CC$ 是同构。

**提示**　先检验更换代表元，再写出从复数到剩余类的逆映射。
:::

::: solution {fold="closed"}
**良定义性**　若 $\left[f\right]=\left[g\right]$，则 $f-g$ 是 $x^2+1$ 的倍数。代入 $\mathrm i$，这项差为零，所以两代表元给出同一复数。

**保持运算**　求值与相加、相乘相容，故

$$
\begin{aligned}
\varphi\left(\left[f\right]+\left[g\right]\right)&=f\left(\mathrm i\right)+g\left(\mathrm i\right),\\
\varphi\left(\left[f\right]\left[g\right]\right)&=f\left(\mathrm i\right)g\left(\mathrm i\right).
\end{aligned}
$$ {numbered=false}

另外 $\varphi\left(\left[1\right]\right)=1$，故它保持单位元。

**双射性**　令 $\psi\left(a+b\mathrm i\right)=\left[a+bx\right]$，其中 $a,b\in\RR$。复数的实部、虚部唯一，所以 $\psi$ 良定义。先作 $\psi$ 再求值显然回到原复数。反过来，若 $f$ 的余式为 $a+bx$，则 $\psi\left(f\left(\mathrm i\right)\right)=\left[a+bx\right]=\left[f\right]$。故两映射互逆。
:::

::: exercise {#ex-alg-59 title="商环构造八元有限域"}
设 $p=x^3+x+1$，$K=\FF_2\left[x\right]/\left(p\right)$。证明 $p$ 不可约，进而说明 $K$ 是域。列出全部元素，求 $\left[x\right]$ 的乘法逆元与这个域的特征。

**提示**　先看 @ref(ex-alg-54) 的第五问。特征指使 $n$ 个 $1$ 相加为零的最小正整数 $n$，若不存在则记为 $0$。
:::

::: solution {fold="closed"}
$p\left(0\right)=p\left(1\right)=1$，所以三次多项式 $p$ 在 $\FF_2$ 上无根，因而不可约。由 @ref(thm-alg-irred-field)，$K$ 是域。

记 $\alpha=\left[x\right]$。次数小于三的余式有三个系数，每个都是 $0$ 或 $1$。按二次项是否出现，可以把全部元素分成两组。

$$
\begin{gathered}
0,\quad1,\quad\alpha,\quad1+\alpha,\\
\alpha^2,\;1+\alpha^2,\;\alpha+\alpha^2,\;1+\alpha+\alpha^2.
\end{gathered}
$$ {numbered=false}

常数类满足 $1+1=0$ 且 $1\ne0$，故特征为 $2$。由 $\alpha^3+\alpha+1=0$ 得 $\alpha\left(\alpha^2+1\right)=1$，所以 $\left[x\right]^{-1}=\left[x^2+1\right]$。
:::

::: exercise {#ex-alg-60 title="不可约多项式与商环成域的条件"}
设 $F$ 为域，$f\in F\left[x\right]$ 为非常数多项式。证明 $F\left[x\right]/\left(f\right)$ 是域当且仅当 $f$ 在 $F\left[x\right]$ 中不可约。

**提示**　用贝祖等式先判定单个类 $\left[g\right]$ 何时可逆。再考虑 $f$ 的一个正次数真因子。
:::

::: solution {fold="closed"}
**单个类**　若 $\left[g\right]$ 可逆，取逆元 $\left[v\right]$，则 $1-vg$ 是 $f$ 的倍数，故存在 $u$ 使 $uf+vg=1$。于是任何公因式都整除 $1$。反过来，若 $\gcd\left(f,g\right)=1$，则 @ref(eq-alg-poly-bezout) 给出同一等式。模 $\left(f\right)$ 便得到 $\left[v\right]\left[g\right]=\left[1\right]$。所以可逆等价于互素。

**充分性**　若 $f$ 不可约，非零类的代表元 $g$ 不被 $f$ 整除，因而与 $f$ 互素。每个非零类都可逆，且 $\deg f>0$ 保证商环中 $1\ne0$，故商环为域。

**必要性**　若 $f$ 可约，取一个次数在 $1$ 与 $\deg f-1$ 之间的因子 $g$。由次数知 $\left[g\right]\ne0$，但 $g$ 本身是非常数公因式，故这个非零类不可逆，商环不可能是域。
:::

### 域扩张与伽罗瓦群

::: exercise {#ex-alg-61 title="换一个生成元"}
设 $b=1+\sqrt{2}$。求 $b$ 在 $\QQ$ 上的最小多项式，证明 $\QQ\left(b\right)=\QQ\left(\sqrt{2}\right)$，并在基 $1,b$ 下写出 $b^{-1}$ 的坐标。

**提示**　先对 $b-1$ 平方，再把所得等式中的常数项移到一边。
:::

::: solution {fold="closed"}
由 $\left(b-1\right)^2=2$ 得 $b^2-2b-1=0$。这个二次多项式的两个根 $1\pm\sqrt{2}$ 都不在 $\QQ$ 中，所以 $x^2-2x-1$ 不可约，正是最小多项式。

由 $b=1+\sqrt{2}$ 和 $\sqrt{2}=b-1$ 分别得到两个方向的包含关系。由 @ref(prop-alg-simple-basis)，$1,b$ 是一组基。把原式写成 $b\left(b-2\right)=1$，读出逆元坐标为 $\left(-2,1\right)$。
:::

::: exercise {#ex-alg-62 title="两级扩张中的四个坐标"}
取正实数 $r=2^{1/4}$，令 $E=\QQ\left(\sqrt{2}\right)$，$K=\QQ\left(r\right)$。不用四次多项式的不可约判据，求 $\left[K:\QQ\right]$，并把 $\left(1+r\right)^{-1}$ 写成 $1,r,r^2,r^3$ 的线性组合。

**提示**　若 $r=a+b\sqrt{2}$，比较平方后等式两边的有理部分。求逆时消去中间幂次。
:::

::: solution {fold="closed"}
因 $r^2=\sqrt{2}$，故 $E\subseteq K$。假设 $r=a+b\sqrt{2}$，其中 $a,b\in\QQ$。平方比较有理部分得 $a^2+2b^2=0$，这迫使 $a=b=0$，矛盾。于是 $x^2-\sqrt{2}$ 在 $E$ 中没有根，$\left[K:E\right]=2$。

由 @ref(thm-alg-tower-law)，$\left[K:\QQ\right]=2\cdot2=4$。两层基相乘得到 $1,r,r^2,r^3$，只需调整次序。又

$$
\begin{aligned}
&\left(1+r\right)\left(1-r+r^2-r^3\right)\\
&\quad=1-r^4=-1,
\end{aligned}
$$

所以 $\left(1+r\right)^{-1}=-1+r-r^2+r^3$。
:::

::: exercise {#ex-alg-63 title="九元域中的本原元"}
在 $K=\FF_3\left[x\right]/\left(x^2+1\right)$ 中记 $u=\left[x\right]$。证明 $K$ 是域。求 $u$ 和 $b=1+u$ 的乘法阶。生成扩张的元素一定生成乘法群吗？

**提示**　先列出模 $3$ 的平方，再比较 $u^2,b^2,b^4$。
:::

::: solution {fold="closed"}
模 $3$ 的平方只有 $0,1$，不可能等于 $-1=2$。故二次多项式 $x^2+1$ 不可约，商环是九元域。因为 $u^2=-1\ne1$ 且 $u^4=1$，$u$ 的阶为 $4$。

另一方面，$b^2=2u$，故 $b^4=4u^2=-1$，$b^8=1$。由于 $8$ 的每个真因数都整除 $4$，所以 $b$ 的阶是 $8$。虽然 $\FF_3\left(u\right)=K$，但 $u$ 的幂只有四个不同的值。生成域扩张并不保证生成乘法群。
:::

::: exercise {#ex-alg-64 title="两个有限子域的交与合成"}
在 $\FF_{2^{12}}$ 内取 $A=\FF_{2^4}$ 与 $B=\FF_{2^6}$。求 $A\cap B$ 以及同时包含它们的最小子域，分别算出这两个域在 $\FF_2$ 上的次数。

**提示**　把包含关系写成整除关系，分别寻找最大公因数和最小公倍数。
:::

::: solution {fold="closed"}
由 @ref(prop-alg-ff-subfields)，交域的次数必须同时整除 $4$ 和 $6$，故至多为 $2$。又 $\FF_{2^2}$ 同时包含在两域内，所以交域就是 $\FF_4$，次数为 $2$。

同时包含两域的子域次数必须是 $4$ 和 $6$ 的公倍数，且整除 $12$。唯一可能是 $12$，故最小的这样的子域是整个 $\FF_{2^{12}}$。
:::

::: exercise {#ex-alg-65 title="从平方轨道找出全部根"}
设 $a$ 是 $\FF_2$ 上多项式 $x^3+x+1$ 的一个根。在 $\FF_2\left(a\right)$ 中反复平方，列出 $a$ 的轨道，并证明轨道恰好由该多项式的全部根组成。

**提示**　先检查不可约性，再用 $a^3=a+1$ 把所有幂写成三项基的坐标。
:::

::: solution {fold="closed"}
代入 $0$ 和 $1$ 都得 $1$，三次多项式没有一次因子，故不可约。于是 $1,a,a^2$ 是一组基，所在的单扩张有八个元素。

前两次平方给出 $a^2$ 和 $a^4=a^2+a$，再平方得到 $a^8=a^4+a^2=a$。三个元素 $a,a^2,a^2+a$ 的坐标不同，故彼此不同。平方是固定系数的自同构，所以它们都是根。三次多项式至多有三个不同的根，故已经找全。
:::

::: exercise {#ex-alg-66 title="双二次扩张中一个元素的不动子群"}
沿用 @ref(exa-alg-galois-examples) 的 $K,\sigma,\tau$。求固定 $c=2+\sqrt{6}$ 的全部自同构及其公共不动域。再求 $c$ 在 $\QQ$ 上的最小多项式。

**提示**　两个平方根同时变号时，它们的乘积如何变化？
:::

::: solution {fold="closed"}
单独施行 $\sigma$ 或 $\tau$ 都把 $c$ 送到 $2-\sqrt{6}$。恒等映射与 $\sigma\tau$ 保持 $c$，故所求子群为 $\langle\sigma\tau\rangle$。

把任意元素写成 $a+b\sqrt{2}+d\sqrt{3}+e\sqrt{6}$，系数均为有理数。施行 $\sigma\tau$ 只改变中间两项的符号。由坐标唯一性，不动条件为 $b=d=0$，所以公共不动域为 $\QQ\left(\sqrt{6}\right)$。由 $\left(c-2\right)^2=6$ 且 $c$ 非有理数，最小多项式为 $x^2-4x-2$。
:::

::: exercise {#ex-alg-67 title="自同构的幂固定多大的域"}
设 $K=\FF_{3^{12}}$，$\phi\left(a\right)=a^3$。求 $\phi^8$ 生成的子群的阶和不动域。再说明这个不动域为什么等于 $\phi^4$ 的不动域。

**提示**　先在模 $12$ 的加法群中比较 $8$ 和 $4$ 生成的子群。
:::

::: solution {fold="closed"}
由 @ref(thm-alg-frobenius)，$\phi$ 的阶为 $12$。因为 $8+8\equiv4\pmod{12}$，$4+4=8$，两者生成相同的子群，包含恒等映射、$\phi^4$ 和 $\phi^8$，阶为 $3$。固定生成元就固定它的所有幂，故两个不动域相同。

由 @ref(thm-alg-galois-correspondence)，不动域在 $\FF_3$ 上的次数为 $12/3=4$。由子域唯一性，它是 $\FF_{3^4}$，也正是 $a^{3^4}=a$ 的解集。
:::

::: exercise {#ex-alg-68 title="用迹与范数恢复二次多项式"}
沿用 @ref(ex-alg-63) 的九元域和 $u$。对 $z=s+tu$，其中 $s,t\in\FF_3$，求 $z$ 相对于 $\FF_3$ 的迹和范数。当 $t\ne0$ 时，用这两个量写出 $z$ 的最小多项式。若 $t=0$，所得多项式会怎样？

**提示**　先算 $u^3$，再展开 $\left(x-z\right)\left(x-z^3\right)$。
:::

::: solution {fold="closed"}
由 $u^2=-1$ 得 $u^3=-u$。因为 $s^3=s$ 且 $t^3=t$，所以 $z^3=s-tu$。由 @ref(eq-alg-trace-norm) 得

$$
\begin{aligned}
\operatorname{Tr}\left(z\right)&=z+z^3=2s,\\
\operatorname{N}\left(z\right)&=zz^3=s^2+t^2.
\end{aligned}
$$

展开两根对应的一次因子的乘积得到 $x^2-2sx+s^2+t^2$。若 $t\ne0$，由坐标唯一性知 $z\notin\FF_3$，所以最小多项式不可能是一次的，这个首一二次多项式就是所求。若 $t=0$，两根重合，乘积变成 $\left(x-s\right)^2$，最小多项式只有 $x-s$。
:::

### 标量域、双线性形式与点加法

::: exercise {#ex-alg-69 title="九元域中的立方映射"}
沿用 @ref(ex-alg-63) 的 $K=\FF_3\left(u\right)$ 和 $u^2=-1$。对 $T\left(z\right)=z^3$，求它在 $\FF_3$ 上关于有序基 $1,u$ 的矩阵及不动点集。若改用 $K$ 作标量域，$T$ 是否线性？

**提示**　先把 $z$ 写成 $s+tu$。注意 $u$ 在两种标量域下的角色。
:::

::: solution {fold="closed"}
由 @ref(thm-alg-frobenius)，$T$ 保持加法和 $\FF_3$ 的数乘。又 $u^3=-u$，故 $T\left(s+tu\right)=s-tu$。基向量的像依次为 $1,-u$，所求矩阵是

$$
\begin{bmatrix}1&0\\0&-1\end{bmatrix}.
$$

不动条件是 $2t=0$。因为 $2$ 在 $\FF_3$ 中可逆，所以 $t=0$，不动点集为 $\FF_3$。改用 $K$ 作标量域后，$T\left(u\cdot1\right)=-u$ 却有 $uT\left(1\right)=u$，因此不线性。
:::

::: exercise {#ex-alg-70 title="同一个整数公式在两个域上的表现"}
在 $F^2$ 上定义

$$
\begin{aligned}
B\left(x,y\right)&=\left(x_1+2x_2\right)y_1\\
&\quad+\left(2x_1-x_2\right)y_2.
\end{aligned}
$$

写出它在标准基下的矩阵，分别取 $F=\QQ$ 和 $F=\FF_5$ 判断非退化性。若退化，给出一个非零 $y$ 使所有 $x$ 都满足 $B\left(x,y\right)=0$。

**提示**　先按 $x_1,x_2$ 收集系数，再看行列式在两个域中是否为零。
:::

::: solution {fold="closed"}
由 @ref(prop-alg-form-matrix)，两列依次是 $y_1$ 和 $y_2$ 对应的系数列，因此

$$
A=\begin{bmatrix}1&2\\2&-1\end{bmatrix}.
$$

行列式为 $-1-4=-5$。在 $\QQ$ 中行列式非零，所以形式非退化。在 $\FF_5$ 中行列式为零，第二列等于第一列的两倍。于是 $y=\left(-2,1\right)^{\mathsf T}$ 满足 $Ay=0$，从而 $x^{\mathsf T}Ay=0$ 对所有 $x$ 成立。
:::

::: exercise {#ex-alg-71 title="只检查缩放够不够"}
在 $\FF_2^2$ 上取 $x$，在 $\FF_2$ 中取 $y$，令 $C\left(x,y\right)=x_1x_2y$。证明它满足 @ref(eq-alg-bilin-scale)，但并非双线性映射。

**提示**　二元域里每个标量都满足 $a^2=a$。再固定 $y=1$，把两个标准基向量相加。
:::

::: solution {fold="closed"}
对任意 $a,b\in\FF_2$，有 $C\left(ax,by\right)=a^2bC\left(x,y\right)=abC\left(x,y\right)$。然而 $C\left(e_1,1\right)$ 和 $C\left(e_2,1\right)$ 都是零，而 $C\left(e_1+e_2,1\right)=1$。第一个位置的加法公式不成立。由双线性推出的缩放法则不能单独用作判据。
:::

::: exercise {#ex-alg-72 title="由四个数恢复一个线性映射"}
在 $\FF_5^2$ 上令 $B\left(u,v\right)=2u_1v_2+3u_2v_1$。构造一个从二阶方阵空间到 $\FF_5$ 的线性映射 $L$，使 $L\left(uv^{\mathsf T}\right)=B\left(u,v\right)$ 对所有 $u,v$ 成立。证明这样的 $L$ 唯一，并求 $L\left(I_2\right)$。

**提示**　矩阵单位 $E_{ij}$ 也能写成外积。它们在二阶方阵空间里有什么作用？
:::

::: solution {fold="closed"}
取 $L\left(M\right)=2M_{12}+3M_{21}$。它是两个坐标函数的线性组合，故线性。代入 $M=uv^{\mathsf T}$ 就得到所需等式。

由于 $E_{ij}=e_ie_j^{\mathsf T}$，题设指定了 $L\left(E_{ij}\right)=B\left(e_i,e_j\right)$。四个矩阵单位是基，所以这些值唯一决定 $L$。单位矩阵的两个非对角元都是零，故 $L\left(I_2\right)=0$。求这个值时无须把 $I_2$ 写成单个外积。
:::

::: exercise {#ex-alg-73 title="在十七元域中用一条弦验算"}
在 @ref(eq-alg-ec-f17) 的曲线上，取 $P=\left(5,1\right)$ 和 $Q=\left(6,3\right)$。求 $P+Q$，写出弦与曲线的第三个交点，并代回方程验算。若把 $Q$ 换成 $\left(5,16\right)$，结果又是什么？

**提示**　先判断两点是否互逆。和点与第三个交点的纵坐标互为相反数。
:::

::: solution {fold="closed"}
两个横坐标不同，弦的斜率为 $\left(3-1\right)/\left(6-5\right)=2$。在 $\FF_{17}$ 中计算得

$$
\begin{aligned}
x_3&=2^2-5-6=10,\\
y_3&=2\left(5-10\right)-1=6.
\end{aligned}
$$

所以 $P+Q=\left(10,6\right)$，第三个交点为 $\left(10,11\right)$。直线在 $x=10$ 处给出 $1+2\left(10-5\right)=11$。两个纵坐标的平方模 $17$ 都余 $2$，而 $10^3+2\cdot10+2$ 模 $17$ 也余 $2$。若改取 $\left(5,16\right)$，则 $Q=-P$，直接得到 $\mathcal O$。
:::

::: exercise {#ex-alg-74 title="用两条路径计算同一配对值"}
在 @ref(exa-alg-toy-pairing) 中取 $x=2,y=3$。先算 $e\left(2x,3y\right)$，再算 $e\left(x,y\right)^6$。说明两个计算中何时模 $5$，何时模 $11$。

**提示**　先区分源群中元素的加法和目标群中元素的乘法。
:::

::: solution {fold="closed"}
源群中 $2x=4$，$3y=9$ 的类为 $4$。所以第一条路径算 $e\left(4,4\right)$，指数 $16$ 模 $5$ 余 $1$，结果是 $3$。

第二条路径先算 $e\left(2,3\right)$。指数 $6$ 模 $5$ 余 $1$，配对值为 $3$。再取六次幂，因为 $3^5$ 模 $11$ 余 $1$，结果仍为 $3$。指数按目标群的阶 $5$ 化简，目标群元素的乘积则在模 $11$ 的算术中计算。
:::
