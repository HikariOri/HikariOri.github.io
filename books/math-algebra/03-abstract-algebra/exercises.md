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
