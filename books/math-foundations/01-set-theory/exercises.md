---
id: ch-sets-exercises
title: "集合论综合习题与参考答案"
---

# 集合论综合习题与参考答案

## 综合习题 {#sec-sets-exercises}

本章收录 150 道集合论习题，按专题由浅入深编排，涵盖集合运算、数理逻辑、二元关系与序结构、映射与集合族、$\sigma$-代数与滤子、无穷基数与序数、ZFC 公理化体系及跨学科应用。各题参考答案与证明要点默认折叠附于对应习题下方，点击「解答」即可展开核对。除另有说明外，本章约定 $\NN = \left\{0, 1, 2, \dots\right\}$、$\NN^+ = \left\{1, 2, 3, \dots\right\}$，补集均相对于题设全集，无穷集合问题在 ZFC 框架下讨论。

### 集合基础、子集与幂集

::: exercise {#ex-sets-1 title="集合表示"}
使用列举法表示下列集合：

$$
A = \left\{x \in \NN \mid x < 10, 2 \mid x\right\}, \quad B = \left\{x \in \ZZ \mid x^2 \leq 9\right\},
$$ {numbered=false}

$$
C = \left\{x \in \RR \mid x^2 - 5x + 6 = 0\right\}, \quad D = \left\{x \in \ZZ \mid \left\lvert x - 2 \right\rvert < 3\right\}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
$A = \left\{0, 2, 4, 6, 8\right\}$，$B = \left\{-3, -2, -1, 0, 1, 2, 3\right\}$，$C = \left\{2, 3\right\}$，$D = \left\{0, 1, 2, 3, 4\right\}$。
:::

::: exercise {#ex-sets-2 title="描述法"}
使用集合描述法表示下列集合：

$$
A = \left\{1, 3, 5, 7, 9, \dots\right\}, \quad B = \left\{1, 4, 9, 16, 25, \dots\right\},
$$ {numbered=false}

$$
C = \left\{\dots,-6, -3, 0, 3, 6, \dots\right\}, \quad D = \left\{1, 1/2, 1/3, 1/4, \dots\right\}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
$A = \left\{2n + 1 \mid n \in \NN\right\}$，$B = \left\{n^2 \mid n \in \NN^+\right\}$，$C = \left\{3n \mid n \in \ZZ\right\}$，$D = \left\{1/n \mid n \in \NN^+\right\}$。
:::

::: exercise {#ex-sets-3 title="元素与子集辨析"}
本题把数字当作互不相同的标签，均与题中出现的集合对象不同。给定 $A = \left\{1, 2, \left\{3, 4\right\}, \emptyset\right\}$，判断以下命题是否成立并说明理由：

1. $1 \in A$；
2. $3 \in A$；
3. $\left\{3, 4\right\} \in A$；
4. $\left\{3, 4\right\} \subseteq A$；
5. $\emptyset \in A$；
6. $\emptyset \subseteq A$；
7. $\left\{\emptyset\right\} \subseteq A$；
8. $\left\{\emptyset\right\} \in A$；
9. $\left\{1, 2\right\} \subseteq A$；
10. $\left\{1, 2\right\} \in A$。
:::

::: solution {fold="closed"}
逐项检查时，先列出外层集合的四个元素，即 $1$、$2$、$\{3,4\}$ 和 $\emptyset$。

1. 真。$1$ 在列表中。
2. 假。$3$ 在内层集合中，外层没有单列 $3$。
3. 真。$\{3,4\}$ 整体是第三个元素。
4. 假。若为子集，则必须有 $3\in A$，这与第 2 项矛盾。
5. 真。$\emptyset$ 是第四个元素。
6. 真。空集没有元素，因而没有违反包含条件的反例。
7. 真。单元素集 $\{\emptyset\}$ 的唯一元素属于 $A$。
8. 假。列表中有空集，却没有以空集为唯一元素的集合。
9. 真。$1,2$ 都属于 $A$。
10. 假。列表中没有把 $\{1,2\}$ 作为一个整体列出。

第 8 项依赖题设中的标签约定。若改用冯·诺依曼自然数，$0=\emptyset$，$1=\{0\}=\{\emptyset\}$，此时第 8 项为真。
:::

::: exercise {#ex-sets-4 title="集合相等"}
求参数 $a, b$ 的所有可能值，使得 $\left\{a + 1, b - 1\right\} = \left\{2, 5\right\}$。
:::

::: solution {fold="closed"}
$\left(a, b\right) = \left(1, 6\right)$ 或 $\left(4, 3\right)$（集合无序）。
:::

::: exercise {#ex-sets-5 title="幂集计算"}
设 $A = \left\{a, b, c, d\right\}$，求：

1. $\mathcal{P}\left(A\right)$ 的全部元素；
2. 恰好包含两个元素的子集数量；
3. 非空子集数量；
4. 真子集数量；
5. 非空真子集数量。
:::

::: solution {fold="closed"}
幂集为

$$
\begin{aligned}
\mathcal{P}\left(A\right) &= \Bigl\{\emptyset, \left\{a\right\}, \left\{b\right\}, \left\{c\right\}, \left\{d\right\}, \left\{a, b\right\}, \left\{a, c\right\}, \left\{a, d\right\}, \left\{b, c\right\}, \\
  &\quad\ \left\{b, d\right\}, \left\{c, d\right\}, \left\{a, b, c\right\}, \left\{a, b, d\right\}, \left\{a, c, d\right\}, \left\{b, c, d\right\}, A\Bigr\},
\end{aligned}
$$ {numbered=false}

其余各问依次为 $6, 15, 15, 14$。
:::

::: exercise {#ex-sets-6 title="空集与嵌套幂集"}
分别写出 $\mathcal{P}\left(\emptyset\right)$、$\mathcal{P}\left(\mathcal{P}\left(\emptyset\right)\right)$、$\mathcal{P}\left(\mathcal{P}\left(\mathcal{P}\left(\emptyset\right)\right)\right)$，并计算它们的基数。
:::

::: solution {fold="closed"}
$\mathcal{P}\left(\emptyset\right) = \left\{\emptyset\right\}$（基数 $1$）；$\mathcal{P}^2\left(\emptyset\right) = \left\{\emptyset, \left\{\emptyset\right\}\right\}$（基数 $2$）；$\mathcal{P}^3\left(\emptyset\right) = \left\{\emptyset, \left\{\emptyset\right\}, \left\{\left\{\emptyset\right\}\right\}, \left\{\emptyset, \left\{\emptyset\right\}\right\}\right\}$（基数 $4$）。
:::

::: exercise {#ex-sets-7 title="组合计数"}
设有限集合 $A$ 有 $12$ 个元素，固定其中两个不同的元素 $a,b$。求：

1. 全部子集数量；
2. 恰好有 $3$ 个元素的子集数量；
3. 至少有 $10$ 个元素的子集数量；
4. 含有指定元素 $a$ 的子集数量；
5. 含有 $a$ 但不含 $b$（$a \neq b$）的子集数量。
:::

::: solution {fold="closed"}
1. $2^{12} = 4096$；
2. $\binom{12}{3} = 220$；
3. $\binom{12}{10} + \binom{12}{11} + \binom{12}{12} = 79$；
4. $2^{11} = 2048$；
5. $2^{10} = 1024$。
:::

::: exercise {#ex-sets-8 title="子集关系证明"}
证明：

1. 若 $A \subseteq B$ 且 $B \subseteq C$，则 $A \subseteq C$；
2. $A \subseteq B \iff \mathcal{P}\left(A\right) \subseteq \mathcal{P}\left(B\right)$。
:::

::: solution {fold="closed"}
若 $x \in A$，由 $A \subseteq B$ 得 $x \in B$，再由 $B \subseteq C$ 得 $x \in C$。对第二式，若 $A \subseteq B$ 则 $A$ 的任一子集皆为 $B$ 的子集；反之因 $A \in \mathcal{P}\left(A\right) \subseteq \mathcal{P}\left(B\right)$ 故 $A \subseteq B$。
:::

::: exercise {#ex-sets-9 title="幂集恒等式"}
判断下列等式是否对任意集合成立（成立则证明，否则举反例）：

1. $\mathcal{P}\left(A \cap B\right) = \mathcal{P}\left(A\right) \cap \mathcal{P}\left(B\right)$；
2. $\mathcal{P}\left(A \cup B\right) = \mathcal{P}\left(A\right) \cup \mathcal{P}\left(B\right)$；
3. $\mathcal{P}\left(A \setminus B\right) = \mathcal{P}\left(A\right) \setminus \mathcal{P}\left(B\right)$。
:::

::: solution {fold="closed"}
1. 成立，因 $X \subseteq A \cap B \Leftrightarrow X \subseteq A \land X \subseteq B$；
2. 不成立，反例 $A = \left\{1\right\}, B = \left\{2\right\}$，则 $\left\{1, 2\right\} \in \mathcal{P}\left(A \cup B\right)$ 但不在右边；
3. 不成立，因 $\emptyset$ 恒属左边而不属右边。
:::

::: exercise {#ex-sets-10 title="幂集基数证明"}
设 $\left\lvert A \right\rvert = n$，分别使用：(1) 乘法计数原理；(2) 二项式定理；(3) 数学归纳法，证明 $\left\lvert \mathcal{P}\left(A\right) \right\rvert = 2^n$。
:::

::: solution {fold="closed"}
乘法原理：每元素有选与不选 $2$ 种可能，共 $2^n$。二项式定理：$\displaystyle \sum_{k=0}^n \binom{n}{k} = \left(1 + 1\right)^n = 2^n$。归纳法：$n = 0$ 时 $\left\lvert \mathcal{P}\left(\emptyset\right) \right\rvert = 1 = 2^0$；加入一个新元素后每个旧子集分化为含与不含新元素的两个子集，总数变为 $2^n \cdot 2 = 2^{n+1}$。
:::

### 集合运算与容斥原理

::: exercise {#ex-sets-11 title="基础集合运算"}
设 $U = \left\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\right\}$，$A = \left\{1, 2, 3, 4, 5\right\}$，$B = \left\{3, 4, 5, 6, 7\right\}$，$C = \left\{2, 4, 6, 8, 10\right\}$。求：

1. $A \cup B$；
2. $A \cap B$；
3. $A \setminus B$；
4. $B \setminus A$；
5. $A^c$；
6. $A \triangle B$；
7. $A \cap B \cap C$；
8. $A \cup B \cup C$；
9. $\left(A \cup B\right) \cap C$；
10. $\left(A \cap C\right)^c$。
:::

::: solution {fold="closed"}
1. $\left\{1, 2, 3, 4, 5, 6, 7\right\}$；
2. $\left\{3, 4, 5\right\}$；
3. $\left\{1, 2\right\}$；
4. $\left\{6, 7\right\}$；
5. $\left\{6, 7, 8, 9, 10\right\}$；
6. $\left\{1, 2, 6, 7\right\}$；
7. $\left\{4\right\}$；
8. $\left\{1, 2, 3, 4, 5, 6, 7, 8, 10\right\}$；
9. $\left\{2, 4, 6\right\}$；
10. $\left\{1, 3, 5, 6, 7, 8, 9, 10\right\}$。
:::

::: exercise {#ex-sets-12 title="区间运算"}
设 $A = \left(-3, 4\right]$，$B = \left[1, 6\right)$，$C = \left(2, +\infty\right)$，以 $\RR$ 为全集，求：

1. $A \cup B$；
2. $A \cap B$；
3. $A \setminus B$；
4. $A^c$；
5. $A \triangle B$；
6. $\left(A \cup B\right) \cap C$。
:::

::: solution {fold="closed"}
1. $\left(-3, 6\right)$；
2. $\left[1, 4\right]$；
3. $\left(-3, 1\right)$；
4. $\left(-\infty, -3\right] \cup \left(4, +\infty\right)$；
5. $\left(-3, 1\right) \cup \left(4, 6\right)$；
6. $\left(2, 6\right)$。
:::

::: exercise {#ex-sets-13 title="韦恩图区域"}
按元素是否属于 $A,B,C$，可把全集中的元素分为以下 $8$ 类。各类两两不交，允许某些类为空：
区域 1 $= A \setminus \left(B \cup C\right)$，区域 2 $= B \setminus \left(A \cup C\right)$，区域 3 $= C \setminus \left(A \cup B\right)$，区域 4 $= \left(A \cap B\right) \setminus C$，区域 5 $= \left(A \cap C\right) \setminus B$，区域 6 $= \left(B \cap C\right) \setminus A$，区域 7 $= A \cap B \cap C$，区域 8 $= \left(A \cup B \cup C\right)^c$。
用区域编号表示：

1. $A \cup B$；
2. $A \cap B \cap C$；
3. $\left(A \cap B\right) \setminus C$；
4. $\left(A \cup B \cup C\right)^c$；
5. $A \triangle B$；
6. $\left(A \triangle B\right) \cap C$。
:::

::: solution {fold="closed"}
1. 1、2、4、5、6、7；
2. 7；
3. 4；
4. 8；
5. 1、2、5、6；
6. 5、6。
:::

::: exercise {#ex-sets-14 title="集合恒等式证明"}
使用逐元素证明法证明：

$$
A \setminus \left(B \cup C\right) = \left(A \setminus B\right) \cap \left(A \setminus C\right), \quad A \setminus \left(B \cap C\right) = \left(A \setminus B\right) \cup \left(A \setminus C\right).
$$ {numbered=false}
:::

::: solution {fold="closed"}
第一式：$x \in A \setminus \left(B \cup C\right) \Leftrightarrow x \in A \land x \notin B \land x \notin C \Leftrightarrow x \in \left(A \setminus B\right) \cap \left(A \setminus C\right)$。第二式将条件化为 $x \in A \land \left(x \notin B \lor x \notin C\right)$ 后用逻辑分配律即得。
:::

::: exercise {#ex-sets-15 title="德摩根定律"}
证明 $\left(A \cup B\right)^c = A^c \cap B^c$，并推广至任意指标集合族 $\displaystyle \left(\bigcup_{i \in I} A_i\right)^c = \bigcap_{i \in I} A_i^c$。
:::

::: solution {fold="closed"}
固定全集 $U$，令每个 $A_i\subseteq U$。对任意 $x\in U$，有

$$
\begin{aligned}
x\in\left(\bigcup_{i\in I}A_i\right)^c
&\Leftrightarrow \neg(\exists i\in I,\ x\in A_i)\\
&\Leftrightarrow \forall i\in I,\ x\notin A_i\\
&\Leftrightarrow x\in\bigcap_{i\in I}A_i^c.
\end{aligned}
$$ {numbered=false}

取 $I=\{1,2\}$、$A_1=A$、$A_2=B$ 就得到二集合情形。若 $I=\emptyset$，空并为 $\emptyset$，在 $U$ 中取空交得到 $U$，两边仍相等。
:::

::: exercise {#ex-sets-16 title="集合表达式化简"}
化简下列集合表达式：

1. $A \cup \left(A \cap B\right)$；
2. $\left(A \cap B\right) \cup \left(A \cap B^c\right)$；
3. $\left(A \cup B\right) \cap \left(A \cup B^c\right)$；
4. $A \setminus \left(A \setminus B\right)$；
5. $\left(A \triangle B\right) \triangle B$。
:::

::: solution {fold="closed"}
1. $A$。由 $A\cap B\subseteq A$ 得吸收律。
2. $A$。提取公共交因子，得 $A\cap\left(B\cup B^c\right)=A$。
3. $A$。分配律给出 $A\cup\left(B\cap B^c\right)=A$。
4. $A\cap B$。从 $A$ 中删去不属于 $B$ 的元素，剩下的正是交集。
5. $A$。对称差满足结合律，且 $B\triangle B=\emptyset$。
:::

::: exercise {#ex-sets-17 title="对称差的代数性质"}
证明对称差满足交换律 $A \triangle B = B \triangle A$、结合律 $\left(A \triangle B\right) \triangle C = A \triangle \left(B \triangle C\right)$、$A \triangle \emptyset = A$ 及 $A \triangle A = \emptyset$，并进一步说明 $\left(\mathcal{P}\left(U\right), \triangle\right)$ 构成一个阿贝尔群。
:::

::: solution {fold="closed"}
用示性函数得 $\mathbf{1}_{A \triangle B} \equiv \mathbf{1}_{A} + \mathbf{1}_{B} \pmod{2}$，故交换律与结合律继承自模 $2$ 加法；$\emptyset$ 为单位元，每个集合是自身逆元且封闭，因此 $\left(\mathcal{P}\left(U\right), \triangle\right)$ 为阿贝尔群。
:::

::: exercise {#ex-sets-18 title="容斥原理计算"}
某班共有 $100$ 名学生，学习数学、物理、计算机的人数分别为 $\left\lvert A \right\rvert = 60, \left\lvert B \right\rvert = 45, \left\lvert C \right\rvert = 35$，且 $\left\lvert A \cap B \right\rvert = 25, \left\lvert A \cap C \right\rvert = 20, \left\lvert B \cap C \right\rvert = 15, \left\lvert A \cap B \cap C \right\rvert = 10$。求：

1. 至少学习一门的人数；
2. 三门都不学的人数；
3. 恰好学习一门的人数；
4. 恰好学习两门的人数；
5. 至少学习两门的人数。
:::

::: solution {fold="closed"}
至少一门 $\left\lvert A \cup B \cup C \right\rvert = 60 + 45 + 35 - 25 - 20 - 15 + 10 = 90$；三门都不学 $100 - 90 = 10$；恰好两门 $25 + 20 + 15 - 3 \times 10 = 30$；恰好一门 $90 - 30 - 10 = 50$；至少两门 $30 + 10 = 40$。
:::

::: exercise {#ex-sets-19 title="容斥原理应用"}
求整数 $1$ 至 $1000$ 中至少能被 $2, 3, 5$ 之一整除的整数数量，并进一步求：

1. 三者均不能整除的数量；
2. 恰好能被其中两个数整除的数量；
3. 恰好能被其中一个数整除的数量。
:::

::: solution {fold="closed"}
至少被 $2, 3, 5$ 之一整除的有 $500 + 333 + 200 - 166 - 100 - 66 + 33 = 734$ 个；均不能整除 $266$ 个；同时被三者整除 $33$ 个；恰好被两个整除 $166 + 100 + 66 - 3 \times 33 = 233$ 个；恰好被一个整除 $734 - 233 - 33 = 468$ 个。
:::

::: exercise {#ex-sets-20 title="集合方程"}
设 $A, B \subseteq U$，求满足下列方程的所有集合 $X \subseteq U$，并说明何时有解：

1. $A \cup X = B$；
2. $A \cap X = B$；
3. $A \triangle X = B$。
:::

::: solution {fold="closed"}
1. 有解当且仅当 $A\subseteq B$。并集必须包含 $A$。要使并集恰为 $B$，$X$ 需要补齐 $B$ 中不在 $A$ 的元素，又不能引入 $B$ 外的元素。因此全部解为 $B\setminus A\subseteq X\subseteq B$。
2. 有解当且仅当 $B\subseteq A$。交集只能取到 $A$ 的元素。在 $A$ 内，$X$ 必须恰好选取 $B$ 的元素。在 $A$ 外可以任意选取。因此全部解为 $B\subseteq X\subseteq B\cup A^c$。
3. 两边同时与 $A$ 作对称差。由结合律及 $A\triangle A=\emptyset$，得 $X=A\triangle B$。代回有 $A\triangle(A\triangle B)=B$，所以此解存在且唯一。
:::

### 数理逻辑与数学证明

::: exercise {#ex-sets-21 title="逻辑命题判断"}
判断以下命题的真假：

1. $\forall x \in \RR, x^2 \geq 0$；
2. $\exists x \in \RR, x^2 = -1$；
3. $\forall x \in \RR, \exists y \in \RR, y > x$；
4. $\exists y \in \RR, \forall x \in \RR, y > x$；
5. $\exists! x \in \RR, x^2 = 4$；
6. $\forall x \in \emptyset, x > 100$。
:::

::: solution {fold="closed"}
1. 真。实数的平方非负。
2. 假。$-1<0$。
3. 真。给定 $x$，取 $y=x+1$。
4. 假。给定 $y$，取 $x=y$。
5. 假。$2$ 与 $-2$ 是两个不同的解。
6. 真。空集中不存在反例，故全称命题空真。
:::

::: exercise {#ex-sets-22 title="量词否定"}
写出以下命题的否定形式（将否定符号移入量词内部）：

1. $\forall x \in A, P\left(x\right)$；
2. $\exists x \in A, P\left(x\right)$；
3. $\forall x \in A, \exists y \in B, P\left(x, y\right)$；
4. $\exists x \in A, \forall y \in B, P\left(x, y\right)$。
:::

::: solution {fold="closed"}
1. $\exists x \in A, \neg P\left(x\right)$；
2. $\forall x \in A, \neg P\left(x\right)$；
3. $\exists x \in A, \forall y \in B, \neg P\left(x, y\right)$；
4. $\forall x \in A, \exists y \in B, \neg P\left(x, y\right)$。
:::

::: exercise {#ex-sets-23 title="极限定义的逻辑"}
设 $D\subseteq\RR$，$f\colon D\to\RR$，$a$ 为 $D$ 的聚点，$L\in\RR$。称 $f$ 在 $a$ 处的极限为 $L$，是指 $\forall \varepsilon > 0, \exists \delta > 0, \forall x \in D, \left(0 < \left\lvert x - a \right\rvert < \delta \to \left\lvert f\left(x\right) - L \right\rvert < \varepsilon\right)$。写出它的严格否定形式，并思考该练习为何对数学分析至关重要。
:::

::: solution {fold="closed"}
严格否定为 $\exists \varepsilon > 0, \forall \delta > 0, \exists x \in D, \left(0 < \left\lvert x - a \right\rvert < \delta \land \left\lvert f\left(x\right) - L \right\rvert \geq \varepsilon\right)$。这里的 $\varepsilon$ 要先选定。无论邻域取得多小，都能在其中找到一个不同于 $a$ 的点，使函数值到 $L$ 的距离至少为 $\varepsilon$。

对固定的 $L$，这只排除了一个候选值。例如 $f(x)=x$ 在 $a=0$ 处不趋于 $1$，却趋于 $0$。若要证明有限极限不存在，须对每个 $L\in\RR$ 都证明上述否定式，所选的 $\varepsilon$ 可以依赖于 $L$。
:::

::: exercise {#ex-sets-24 title="真值表"}
构造真值表验证以下三个逻辑等价式：

$$
\left(P \to Q\right) \equiv \left(\neg P \lor Q\right), \quad \neg \left(P \land Q\right) \equiv \left(\neg P \lor \neg Q\right), \quad \left(P \to Q\right) \equiv \left(\neg Q \to \neg P\right).
$$ {numbered=false}
:::

::: solution {fold="closed"}
按 $00,01,10,11$ 排列 $\left(P,Q\right)$ 的赋值，逐列计算可得

- $P\to Q$、$\neg P\lor Q$、$\neg Q\to\neg P$ 的真值列均为 $\left(1,1,0,1\right)$。
- $\neg\left(P\land Q\right)$ 与 $\neg P\lor\neg Q$ 的真值列均为 $\left(1,1,1,0\right)$。
:::

::: exercise {#ex-sets-25 title="充分条件与必要条件"}
判断以下各组中第一个条件相对于第二个条件是充分、必要还是充要条件：

1. $A = B$ 与 $A \subseteq B$；
2. $A \cap B = \emptyset$ 与 $A = \emptyset$；
3. $A \subseteq B$ 与 $A \cup B = B$；
4. $A = B$ 与 $\left\lvert A \right\rvert = \left\lvert B \right\rvert$。
:::

::: solution {fold="closed"}
1. 充分不必要。相等蕴含包含，反例为 $A=\emptyset$、$B=\left\{1\right\}$。
2. 必要不充分。空集与任意集合不交，但 $A=\left\{1\right\}$ 与 $B=\left\{2\right\}$ 也不交。
3. 充要。$A\subseteq B$ 时并集不增加元素。反之 $A\subseteq A\cup B=B$。
4. 充分不必要。相等时恒等映射为双射，但两个不同的单元素集也等势。
:::

::: exercise {#ex-sets-26 title="反例构造"}
为以下错误命题分别构造反例：

1. $\left\lvert A \right\rvert = \left\lvert B \right\rvert \Rightarrow A = B$；
2. $A \cap B = A \cap C \Rightarrow B = C$；
3. $A \cup B = A \cup C \Rightarrow B = C$；
4. $A \in B, B \in C \Rightarrow A \in C$。
:::

::: solution {fold="closed"}
反例可取：

1. $A = \left\{1\right\}, B = \left\{2\right\}$；
2. $A = \emptyset, B = \left\{1\right\}, C = \left\{2\right\}$；
3. $A = \left\{1, 2\right\}, B = \left\{1\right\}, C = \left\{2\right\}$；
4. $A = \emptyset, B = \left\{\emptyset\right\}, C = \left\{\left\{\emptyset\right\}\right\}$。
:::

::: exercise {#ex-sets-27 title="双向包含法"}
使用双向包含法证明 $\left(A \cup B\right) \cap C = \left(A \cap C\right) \cup \left(B \cap C\right)$。
:::

::: solution {fold="closed"}
若 $x \in \left(A \cup B\right) \cap C$，则 $x \in C$ 且（$x \in A$ 或 $x \in B$），故 $x \in \left(A \cap C\right) \cup \left(B \cap C\right)$；反之若 $x$ 属右边，则 $x \in C$ 且 $x \in A \cup B$，故属左边。双向包含得证。
:::

::: exercise {#ex-sets-28 title="逆否证明"}
使用逆否命题证明：若 $A \subseteq B$ 且 $x \notin B$，则 $x \notin A$；进一步证明 $A \subseteq B \iff B^c \subseteq A^c$。
:::

::: solution {fold="closed"}
$x \in A \Rightarrow x \in B$ 的逆否命题即 $x \notin B \Rightarrow x \notin A$，即 $x \in B^c \Rightarrow x \in A^c$，从而 $B^c \subseteq A^c$；反方向再取一次补集即可。
:::

::: exercise {#ex-sets-29 title="数学归纳法"}
使用数学归纳法（而非直接用量词）证明对任意正整数 $n$，有

$$
\left(\bigcup_{i=1}^n A_i\right)^c = \bigcap_{i=1}^n A_i^c.
$$ {numbered=false}
:::

::: solution {fold="closed"}
$n = 1$ 显然成立。假设 $n = k$ 成立，则 $\displaystyle \left(\bigcup_{i=1}^{k+1} A_i\right)^c = \left(\bigcup_{i=1}^k A_i\right)^c \cap A_{k+1}^c = \left(\bigcap_{i=1}^k A_i^c\right) \cap A_{k+1}^c = \bigcap_{i=1}^{k+1} A_i^c$，归纳完成。
:::

::: exercise {#ex-sets-30 title="反证法"}
用反证法证明：

1. 不存在最大自然数；
2. 不存在最小正有理数；
3. 不存在实数 $x$ 使得 $\forall y \in \RR, x > y$。
:::

::: solution {fold="closed"}
若最大自然数为 $n$，则 $n + 1 > n$ 矛盾；若最小正有理数为 $q$，则 $q / 2 \in \QQ^+$ 且 $q / 2 < q$ 矛盾；若 $x > y$ 对所有 $y \in \RR$ 成立，取 $y = x + 1$ 矛盾。
:::

### 笛卡尔积、二元关系与等价类

::: exercise {#ex-sets-31 title="笛卡尔积"}
给定 $A = \left\{1, 2, 3\right\}$，$B = \left\{a, b\right\}$，求 $A \times B$、$B \times A$、$A \times A$、$A \times \emptyset$ 及其基数。
:::

::: solution {fold="closed"}
固定第一分量，逐一列出第二分量。每行分别对应一个固定的第一分量。

$$
\begin{aligned}
A\times B=\{&\left(1,a\right),\left(1,b\right),\\
&\left(2,a\right),\left(2,b\right),\\
&\left(3,a\right),\left(3,b\right)\},\\
B\times A=\{&\left(a,1\right),\left(a,2\right),\left(a,3\right),\\
&\left(b,1\right),\left(b,2\right),\left(b,3\right)\}.
\end{aligned}
$$ {numbered=false}

$A\times A=\left\{\left(i,j\right)\mid i,j\in\left\{1,2,3\right\}\right\}$，$A\times\emptyset=\emptyset$。由乘法原理，四个基数依次为 $6,6,9,0$。
:::

::: exercise {#ex-sets-32 title="笛卡尔积的运算性质"}
证明 $A \times \left(B \cup C\right) = \left(A \times B\right) \cup \left(A \times C\right)$ 与 $\left(A \times B\right) \cap \left(C \times D\right) = \left(A \cap C\right) \times \left(B \cap D\right)$，并判断笛卡尔积是否满足交换律。
:::

::: solution {fold="closed"}
$\left(x, y\right) \in A \times \left(B \cup C\right) \Leftrightarrow x \in A \land \left(y \in B \lor y \in C\right)$，由逻辑分配律得第一式；$\left(x, y\right) \in \left(A \times B\right) \cap \left(C \times D\right) \Leftrightarrow x \in A \cap C \land y \in B \cap D$ 得第二式。笛卡尔积一般不满足交换律。
:::

::: exercise {#ex-sets-33 title="二元关系的数量"}
设 $\left\lvert A \right\rvert = 3, \left\lvert B \right\rvert = 4$，求：

1. 从 $A$ 到 $B$ 的所有二元关系数；
2. $A$ 上自反关系数；
3. 对称关系数；
4. 反自反关系数；
5. 反对称关系数。
:::

::: solution {fold="closed"}
1. $2^{3 \cdot 4} = 4096$；
2. $2^{3^2 - 3} = 64$；
3. $2^{3 + \binom{3}{2}} = 64$；
4. $2^{3^2 - 3} = 64$；
5. $2^3 \cdot 3^{\binom{3}{2}} = 216$（每对不同元素有单向两种或均不选共 $3$ 种可能）。
:::

::: exercise {#ex-sets-34 title="关系性质判断"}
在指定集合上定义关系：$R_1: a = b$（$\RR$）；$R_2: a \leq b$（$\RR$）；$R_3: a < b$（$\RR$）；$R_4: a \mid b$（$\NN^+$）；$R_5: \left\lvert a - b \right\rvert \leq 1$（$\ZZ$）。分别判断它们的自反性、反自反性、对称性、反对称性、传递性，以及是否为等价关系或偏序关系。
:::

::: solution {fold="closed"}
这里的偏序指自反、反对称且传递的关系。

| 关系 | 自反 | 反自反 | 对称 | 反对称 | 传递 | 等价关系 | 偏序 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $R_1$ | 是 | 否 | 是 | 是 | 是 | 是 | 是 |
| $R_2$ | 是 | 否 | 否 | 是 | 是 | 否 | 是 |
| $R_3$ | 否 | 是 | 否 | 是 | 是 | 否 | 否 |
| $R_4$ | 是 | 否 | 否 | 是 | 是 | 否 | 是 |
| $R_5$ | 是 | 否 | 是 | 否 | 否 | 否 | 否 |

相等关系同时具有对称性和反对称性。对于 $\leq$ 和 $<$，取 $1,2$ 即可排除对称性。严格小于关系中 $a<b$ 与 $b<a$ 不可能同时成立，故反对称性空真。它是严格全序，不满足自反性。

正整数中 $a\mid a$。由 $b=ak$ 和 $c=b\ell$ 得 $c=a(k\ell)$，故整除关系传递。若又有 $a=bm$，则 $km=1$，正整数 $k,m$ 只能都为 $1$，故 $a=b$。由 $1\mid2$ 而 $2\nmid1$ 可排除对称性。

绝对值距离关于两点对称，且每个点到自身的距离为零。$0$ 与 $1$ 互相关联却不同，排除了反对称性。$0$ 与 $1$、$1$ 与 $2$ 分别关联，$0$ 与 $2$ 却不关联，排除了传递性。
:::

::: exercise {#ex-sets-35 title="关系矩阵与有向图"}
给定 $A = \left\{1, 2, 3, 4\right\}$ 及 $R = \left\{\left(1, 2\right), \left(2, 3\right), \left(3, 4\right), \left(1, 4\right)\right\}$，写出关系矩阵 $\mathbf{M}_R$，描述其有向图，并求 $R^{-1}$ 与 $R \circ R$。
:::

::: solution {fold="closed"}
关系矩阵为

$$
\begin{aligned}
\mathbf{M}_R = \begin{bmatrix}0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0\end{bmatrix},
\end{aligned}
$$ {numbered=false}

有向图有边 $1 \to 2, 2 \to 3, 3 \to 4, 1 \to 4$；$R^{-1} = \left\{\left(2, 1\right), \left(3, 2\right), \left(4, 3\right), \left(4, 1\right)\right\}$；$R \circ R = \left\{\left(1, 3\right), \left(2, 4\right)\right\}$。
:::

::: exercise {#ex-sets-36 title="关系闭包"}
设 $A = \left\{1, 2, 3\right\}$，$R = \left\{\left(1, 2\right), \left(2, 3\right)\right\}$，求 $R$ 的自反闭包、对称闭包、传递闭包以及包含 $R$ 的最小等价关系。
:::

::: solution {fold="closed"}
自反闭包 $R \cup \left\{\left(1, 1\right), \left(2, 2\right), \left(3, 3\right)\right\}$；对称闭包 $R \cup \left\{\left(2, 1\right), \left(3, 2\right)\right\}$；传递闭包 $R \cup \left\{\left(1, 3\right)\right\}$；最小等价关系 $A \times A$。
:::

::: exercise {#ex-sets-37 title="模运算等价关系"}
在 $\ZZ$ 上定义 $a \sim b \iff a - b \equiv 0 \pmod{5}$，证明它是等价关系，求 $\left[0\right], \left[1\right], \left[7\right], \left[-3\right]$，并写出商集 $\ZZ / {\sim}$。
:::

::: solution {fold="closed"}
整除性质保证自反、对称与传递性。$\left[0\right] = 5\ZZ$，$\left[1\right] = 5\ZZ + 1$，$\left[7\right] = \left[-3\right] = \left[2\right] = 5\ZZ + 2$，商集 $\ZZ / {\sim} = \left\{\left[0\right], \left[1\right], \left[2\right], \left[3\right], \left[4\right]\right\}$。
:::

::: exercise {#ex-sets-38 title="实数上的等价类"}
在 $\RR$ 上定义 $x \sim y \iff x^2 = y^2$。证明它是等价关系，求 $\left[0\right], \left[1\right], \left[-3\right]$，并证明商集 $\RR / {\sim}$ 与 $\left[0, +\infty\right)$ 存在双射。
:::

::: solution {fold="closed"}
平方相等显然满足自反、对称与传递性。$\left[0\right] = \left\{0\right\}$，$\left[1\right] = \left\{-1, 1\right\}$，$\left[-3\right] = \left\{-3, 3\right\}$。映射 $\varphi\left(\left[x\right]\right) = \left\lvert x \right\rvert$ 良定义且为 $\RR / {\sim} \to \left[0, +\infty\right)$ 的双射。
:::

::: exercise {#ex-sets-39 title="集合划分计数"}
给定 $A = \left\{1, 2, 3, 4\right\}$，求：

1. 划分成两个非空块的方法数；
2. 划分成三个非空块的方法数；
3. 所有不同划分总数；
4. $A$ 上等价关系总数。

尝试用第二类斯特林数与贝尔数解释结果。
:::

::: solution {fold="closed"}
1. 先选一个非空真子集，另一个块由补集确定。两个块交换顺序得到同一划分，共有 $(2^4-2)/2=7$ 种。
2. 三个块的大小只能为 $2,1,1$。选定唯一的二元块即可，共有 $\binom42=6$ 种。
3. 分成一块或四块各有一种，合计 $1+7+6+1=15$ 种。
4. 划分的每个块就是一个等价类，因此等价关系也有 $15$ 个。
:::

::: exercise {#ex-sets-40 title="等价关系与划分定理"}
证明：任意等价关系都诱导一个集合划分，反之任意集合划分唯一确定一个等价关系，从而建立二者之间的一一对应。
:::

::: solution {fold="closed"}
由等价关系出发，所有等价类覆盖原集，且若 $\left[a\right] \cap \left[b\right] \neq \emptyset$ 则由对称传递性得 $\left[a\right] = \left[b\right]$，故构成划分。反之对给定划分定义 $x \sim y \Leftrightarrow x, y$ 同属一块，易验证为等价关系且其等价类恰好还原原划分。
:::

### 偏序、全序、良序与格论

::: exercise {#ex-sets-41 title="包含偏序"}
设 $A = \left\{a, b, c\right\}$，证明 $\left(\mathcal{P}\left(A\right), \subseteq\right)$ 是偏序集，判断是否为全序集，并描述其完整哈斯图结构。
:::

::: solution {fold="closed"}
包含关系满足自反、反对称、传递性，但 $\left\{a\right\}$ 与 $\left\{b\right\}$ 不可比，故非全序；哈斯图是 $3$ 维立方体（布尔格），按基数 $0, 1, 2, 3$ 分四层连线。
:::

::: exercise {#ex-sets-42 title="整除关系与哈斯图"}
在 $A = \left\{1, 2, 3, 4, 6, 12\right\}$ 上定义 $a \preceq b \iff a \mid b$。确定其哈斯图中的直接覆盖边，并找出最小元、最大元、极小元与极大元。
:::

::: solution {fold="closed"}
直接覆盖边为 $1 \to 2, 1 \to 3, 2 \to 4, 2 \to 6, 3 \to 6, 4 \to 12, 6 \to 12$。最小元与唯一极小元为 $1$，最大元与唯一极大元为 $12$。
:::

::: exercise {#ex-sets-43 title="极大元素与最大元素"}
对偏序集 $\left(P, \subseteq\right)$，其中 $P = \left\{\left\{1\right\}, \left\{2\right\}, \left\{1, 2\right\}, \left\{3\right\}\right\}$，找出所有极大元、极小元，判断最大元与最小元是否存在，并解释最大元与极大元的区别。
:::

::: solution {fold="closed"}
极大元 $\left\{1, 2\right\}, \left\{3\right\}$；极小元 $\left\{1\right\}, \left\{2\right\}, \left\{3\right\}$；最大元与最小元均不存在。最大元须大于等于全部元素，极大元只需无严格更大者。
:::

::: exercise {#ex-sets-44 title="上下界与上下确界"}
在 $\left(\RR, \leq\right)$ 中，分别求以下集合的上确界、下确界、最大值与最小值（若不存在请说明）：

$$
A = \left(0, 1\right), \quad B = \left\{1/n \mid n \in \NN^+\right\}, \quad C = \left\{1 - 1/n \mid n \in \NN^+\right\}, \quad D = \left\{x \in \RR \mid x^2 < 2\right\}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
$A$: $\inf = 0, \sup = 1$，无最值；$B$: $\inf = 0, \sup = 1$，无最小，最大 $1$；$C$: $\inf = 0, \sup = 1$，最小 $0$，无最大；$D$: $\inf = -\sqrt{2}, \sup = \sqrt{2}$，无最值。
:::

::: exercise {#ex-sets-45 title="良序判断"}
判断下列有序集是否为良序集：

1. $\left(\NN, \leq\right)$；
2. $\left(\ZZ, \leq\right)$；
3. $\left(\QQ_{\geq 0}, \leq\right)$；
4. $\left(\left[0, 1\right], \leq\right)$；
5. $\left(\left\{1, 2, 3, 4\right\}, \leq\right)$。

对非良序者构造无最小元的非空子集。
:::

::: solution {fold="closed"}
依次为：是、否、否、否、是。反例非空子集依次可取 $\ZZ$ 本身、$\QQ^+$、$\left(0, 1\right]$。
:::

::: exercise {#ex-sets-46 title="字典序"}
在 $\NN \times \NN$ 上定义字典序 $\left(a, b\right) <_\text{lex} \left(c, d\right) \iff a < c \lor \left(a = c \land b < d\right)$。证明它是严格全序且是良序。
:::

::: solution {fold="closed"}
严格全序性由 $\NN$ 的序直接验证。对任意非空 $S \subseteq \NN^2$，先取第一坐标最小值 $a_0$，再在第一坐标为 $a_0$ 的元素中取第二坐标最小值 $b_0$，则 $\left(a_0, b_0\right)$ 即 $S$ 的最小元，故良序。
:::

::: exercise {#ex-sets-47 title="幂集与完备格"}
证明 $\left(\mathcal{P}\left(X\right), \subseteq\right)$ 是完备格，写出任意集合族 $\mathcal{A} \subseteq \mathcal{P}\left(X\right)$ 的 $\sup \mathcal{A}$ 与 $\inf \mathcal{A}$，并特别讨论 $\mathcal{A} = \emptyset$ 的情形。
:::

::: solution {fold="closed"}
令 $B=\bigcup_{A\in\mathcal A} A$。每个 $A\in\mathcal A$ 都包含于 $B$，所以 $B$ 是上界。若 $C$ 也是上界，则每个 $A$ 都包含于 $C$，因而 $B\subseteq C$。这证明 $B=\sup\mathcal A$。

令 $D=\{x\in X\mid\forall A\in\mathcal A,\ x\in A\}$。它包含于每个 $A\in\mathcal A$。任一下界中的元素都属于每个 $A$，所以该下界包含于 $D$。因此 $D=\inf\mathcal A$，即在 $X$ 中取的交集。

若 $\mathcal A=\emptyset$，没有集合能为并集提供元素，而 $D$ 中的全称条件对每个 $x\in X$ 都空真。故空族的上确界为 $\emptyset$，下确界为 $X$。任意子族都有上、下确界，故幂集是完备格。
:::

::: exercise {#ex-sets-48 title="整除格"}
在 $\left(\NN^+, \mid\right)$ 中证明 $a \land b = \gcd\left(a, b\right)$、$a \lor b = \operatorname{lcm}\left(a, b\right)$，计算 $36 \land 48$ 与 $36 \lor 48$，并判断该偏序集是否为完备格。
:::

::: solution {fold="closed"}
共同下界是公因数，共同上界是公倍数，故 $a \land b = \gcd\left(a, b\right)$、$a \lor b = \operatorname{lcm}\left(a, b\right)$。$36 \land 48 = 12$，$36 \lor 48 = 144$。因 $\NN^+$ 无公共上界，不是完备格。
:::

::: exercise {#ex-sets-49 title="链与反链"}
在 $\left(\mathcal{P}\left(A\right), \subseteq\right)$（$A = \left\{1, 2, 3, 4\right\}$）中，求最长链与最大反链的元素个数，并各构造一个实例（提示：最大反链可用斯珀纳定理）。
:::

::: solution {fold="closed"}
最长链长 $5$，如 $\emptyset \subsetneq \left\{1\right\} \subsetneq \left\{1, 2\right\} \subsetneq \left\{1, 2, 3\right\} \subsetneq A$；由斯珀纳定理，最大反链大小为 $\binom{4}{2} = 6$，即全体二元子集。
:::

::: exercise {#ex-sets-50 title="不动点定理"}
设 $f \colon \mathcal{P}\left(X\right) \to \mathcal{P}\left(X\right)$ 是单调映射（$A \subseteq B \Rightarrow f\left(A\right) \subseteq f\left(B\right)$）。证明至少存在一个 $A \subseteq X$ 使 $f\left(A\right) = A$（提示：考察 $\displaystyle L = \bigcap \left\{A \subseteq X \mid f\left(A\right) \subseteq A\right\}$，即克纳斯特－塔斯基不动点定理的特例）。
:::

::: solution {fold="closed"}
令 $\mathcal{S} = \left\{A \subseteq X \mid f\left(A\right) \subseteq A\right\}$，因 $X \in \mathcal{S}$ 故非空。设 $\displaystyle L = \bigcap \mathcal{S}$。对每个 $A \in \mathcal{S}$，由单调性 $f\left(L\right) \subseteq f\left(A\right) \subseteq A$，故 $f\left(L\right) \subseteq L$。再由单调性 $f\left(f\left(L\right)\right) \subseteq f\left(L\right)$，得 $f\left(L\right) \in \mathcal{S}$，故 $L \subseteq f\left(L\right)$，从而 $f\left(L\right) = L$（实际上是最小不动点）。
:::

### 函数、映射与函数空间

::: exercise {#ex-sets-51 title="单射、满射与双射"}
判断以下函数是否为单射、满射、双射：

1. $f \colon \RR \to \RR, f\left(x\right) = x^2$；
2. $f \colon \RR \to \left[0, +\infty\right), f\left(x\right) = x^2$；
3. $f \colon \left[0, +\infty\right) \to \left[0, +\infty\right), f\left(x\right) = x^2$；
4. $f \colon \RR \to \RR, f\left(x\right) = \mathrm{e}^x$；
5. $f \colon \RR \to \left(0, +\infty\right), f\left(x\right) = \mathrm{e}^x$；
6. $f \colon \ZZ \to \ZZ, f\left(x\right) = 2x + 1$。
:::

::: solution {fold="closed"}
1. $1$ 与 $-1$ 同像，且 $-1$ 没有原像，故既非单射也非满射。
2. 同像的反例仍然成立。每个 $y\geq0$ 都有原像 $\sqrt y$，故满射但非单射。
3. 定义域也限制为非负实数后，每个 $y\geq0$ 恰有一个原像 $\sqrt y$，故为双射。
4. 指数函数严格递增，故为单射。它取不到 $0$，故非满射。
5. 每个 $y>0$ 恰有一个原像 $\ln y$，故为双射。
6. $2m+1=2n+1$ 推出 $m=n$，故为单射。像集只含奇数，故到 $\ZZ$ 的映射不是满射。
:::

::: exercise {#ex-sets-52 title="有限集合上的函数计数"}
设 $\left\lvert A \right\rvert = 3, \left\lvert B \right\rvert = 5$，求：

1. $A \to B$ 的函数数；
2. $A \to B$ 的单射数；
3. $A \to B$ 的满射数；
4. $B \to A$ 的函数数；
5. $B \to A$ 的满射数。
:::

::: solution {fold="closed"}
1. $5^3 = 125$；
2. $5 \times 4 \times 3 = 60$；
3. $0$；
4. $3^5 = 243$；
5. 由容斥原理 $3^5 - 3 \cdot 2^5 + 3 \cdot 1^5 = 150$。
:::

::: exercise {#ex-sets-53 title="函数复合"}
给定实函数 $f\left(x\right) = 2x + 1$ 与 $g\left(x\right) = x^2 - 3$，求 $f \circ g$、$g \circ f$、$f \circ f$、$g \circ g$，并说明函数复合是否满足交换律。
:::

::: solution {fold="closed"}
$\left(f \circ g\right)\left(x\right) = 2x^2 - 5$；$\left(g \circ f\right)\left(x\right) = 4x^2 + 4x - 2$；$\left(f \circ f\right)\left(x\right) = 4x + 3$；$\left(g \circ g\right)\left(x\right) = x^4 - 6x^2 + 6$。一般不交换。
:::

::: exercise {#ex-sets-54 title="逆函数"}
求以下双射（在各自值域作为陪域时）的逆函数并注明定义域：

1. $f\left(x\right) = 3x - 7, x \in \RR$；
2. $f\left(x\right) = \mathrm{e}^{2x}, x \in \RR$；
3. $f\left(x\right) = x / \left(1 + x\right), x \in \left[0, +\infty\right)$。
:::

::: solution {fold="closed"}
1. $f^{-1}\left(y\right) = \left(y + 7\right) / 3$（$y \in \RR$）；
2. $f^{-1}\left(y\right) = \left(\ln y\right) / 2$（$y > 0$）；
3. $f^{-1}\left(y\right) = y / \left(1 - y\right)$（$y \in \left[0, 1\right)$）。
:::

::: exercise {#ex-sets-55 title="像与原像计算"}
设 $f \colon \RR \to \RR, f\left(x\right) = x^2$，求 $f\left(\left[-2, 3\right]\right)$、$f\left(\left(-3, -1\right)\right)$、$f^{-1}\left(\left[1, 4\right]\right)$、$f^{-1}\left(\left(-2, 1\right)\right)$、$f^{-1}\left(\left\{0, 1, 9\right\}\right)$。
:::

::: solution {fold="closed"}
依次为 $\left[0, 9\right]$、$\left(1, 9\right)$、$\left[-2, -1\right] \cup \left[1, 2\right]$、$\left(-1, 1\right)$、$\left\{-3, -1, 0, 1, 3\right\}$。
:::

::: exercise {#ex-sets-56 title="像与原像性质"}
证明 $f\left(A \cup B\right) = f\left(A\right) \cup f\left(B\right)$ 与 $f\left(A \cap B\right) \subseteq f\left(A\right) \cap f\left(B\right)$，构造使后者严格包含的反例，并证明 $f \colon X \to Y$ 是单射当且仅当对任意 $A, B \subseteq X$ 均有 $f\left(A \cap B\right) = f\left(A\right) \cap f\left(B\right)$。
:::

::: solution {fold="closed"}
并集等式由存在量词对析取的分配得出；交集包含关系显然。反例：$f\left(x\right) = x^2, A = \left\{-1\right\}, B = \left\{1\right\}$，则 $f\left(A \cap B\right) = \emptyset \subsetneq \left\{1\right\} = f\left(A\right) \cap f\left(B\right)$。若 $f$ 单射，则 $y \in f\left(A\right) \cap f\left(B\right)$ 对应唯一原像必属 $A \cap B$；反之若 $a \neq b$ 且 $f\left(a\right) = f\left(b\right)$，取 $\left\{a\right\}, \left\{b\right\}$ 即违背等式。
:::

::: exercise {#ex-sets-57 title="复合函数的单满射性质"}
设 $f \colon A \to B, g \colon B \to C$。证明：

1. $g \circ f$ 单射 $\Rightarrow f$ 单射；
2. $g \circ f$ 满射 $\Rightarrow g$ 满射；
3. 单射的复合为单射，满射的复合为满射。

再判断“$g \circ f$ 单射 $\Rightarrow g$ 单射”与“$g \circ f$ 满射 $\Rightarrow f$ 满射”是否成立，并为错误命题构造反例。
:::

::: solution {fold="closed"}
1. 若 $f(a)=f(a')$，则 $g(f(a))=g(f(a'))$。由复合映射的单射性得 $a=a'$。
2. 任取 $c\in C$，由复合映射满射可取 $a\in A$ 使 $g(f(a))=c$。因此 $b=f(a)$ 就是 $c$ 在 $g$ 下的一个原像。
3. 若两者均为单射，从 $g(f(a))=g(f(a'))$ 先由 $g$ 的单射性得 $f(a)=f(a')$，再由 $f$ 的单射性得 $a=a'$。若两者均为满射，任取 $c\in C$，先取 $b$ 使 $g(b)=c$，再取 $a$ 使 $f(a)=b$，则 $g(f(a))=c$。

最后两个断言都不成立。取 $A=C=\{0\}$、$B=\{0,1\}$，令 $f(0)=0$、$g(0)=g(1)=0$。复合映射是单元素集上的恒等映射，但 $g$ 非单射，$f$ 非满射。
:::

::: exercise {#ex-sets-58 title="左逆与右逆"}
设 $A, B$ 非空，$f \colon A \to B$。证明：

1. 存在左逆 $g \colon B \to A$ 使 $g \circ f = \operatorname{id}_A$ 当且仅当 $f$ 单射；
2. 在 ZFC 下存在右逆 $h \colon B \to A$ 使 $f \circ h = \operatorname{id}_B$ 当且仅当 $f$ 满射，并说明与选择公理的联系。
:::

::: solution {fold="closed"}
左逆存在 $\Rightarrow$ 单射显然；反之若 $f$ 单射，在 $f\left(A\right)$ 上令 $g = f^{-1}$、在 $B \setminus f\left(A\right)$ 上取定常元 $a_0 \in A$ 即得左逆。对右逆，若 $f$ 满射则每个纤维 $f^{-1}\left(\left\{b\right\}\right)$ 非空，选择公理保证可从中各选一元 $h\left(b\right)$ 使 $f\left(h\left(b\right)\right) = b$；反之直接得满射。
:::

::: exercise {#ex-sets-59 title="函数诱导的等价关系"}
设 $f \colon A \to B$，定义 $x \sim y \iff f\left(x\right) = f\left(y\right)$。证明这是等价关系，证明 $A / {\sim} \cong f\left(A\right)$，并说明它与抽象代数同态基本定理的联系。
:::

::: solution {fold="closed"}
相等关系自反、对称且传递。将这三条性质分别用于函数值，立即得到 $\sim$ 为等价关系。

定义 $\varphi\colon A/{\sim}\to f(A)$，令 $\varphi([x])=f(x)$。若 $[x]=[y]$，则 $x\sim y$，故 $f(x)=f(y)$，定义与代表元的选取无关。反过来，若两类的像相等，则 $x\sim y$，从而两类相同，故 $\varphi$ 单射。每个 $z\in f(A)$ 都可写成 $f(x)$，于是 $[x]$ 是它的原像，故 $\varphi$ 满射。

若 $f\colon G\to H$ 还是群同态，则 $f(x)=f(y)$ 当且仅当 $y^{-1}x\in\ker f$。此时等价类就是核的陪集。上述双射还保持乘法，因为 $f(xy)=f(x)f(y)$，故得到群同构 $G/\ker f\cong f(G)$。
:::

::: exercise {#ex-sets-60 title="示性函数与幂集"}
证明 $\mathbf{1}_{A \cap B} = \mathbf{1}_{A} \mathbf{1}_{B}$、$\mathbf{1}_{A \cup B} = \mathbf{1}_{A} + \mathbf{1}_{B} - \mathbf{1}_{A} \mathbf{1}_{B}$ 与 $\mathbf{1}_{A \triangle B} = \left\lvert \mathbf{1}_{A} - \mathbf{1}_{B} \right\rvert$，并利用示性函数证明 $\mathcal{P}\left(X\right) \cong \left\{0, 1\right\}^X$。
:::

::: solution {fold="closed"}
逐点检验 $\left(\mathbf{1}_{A}, \mathbf{1}_{B}\right) \in \left\{\left(0, 0\right), \left(0, 1\right), \left(1, 0\right), \left(1, 1\right)\right\}$ 四种取值即证三式。映射 $A \mapsto \mathbf{1}_{A}$ 为 $\mathcal{P}\left(X\right) \to \left\{0, 1\right\}^X$ 的双射，逆映射为 $f \mapsto \left\{x \in X \mid f\left(x\right) = 1\right\}$。
:::

### 集合族、集合序列与集合极限

::: exercise {#ex-sets-61 title="无限并集与交集"}
对 $n \in \NN^+$，求以下集合族的并集与交集：

1. $A_n = \left[-n, n\right]$；
2. $B_n = \left(0, 1/n\right)$；
3. $C_n = \left[-1/n, 1/n\right]$；
4. $D_n = \left[n, +\infty\right)$。
:::

::: solution {fold="closed"}
$A_n$: 并 $\RR$、交 $\left[-1, 1\right]$；$B_n$: 并 $\left(0, 1\right)$、交 $\emptyset$；$C_n$: 并 $\left[-1, 1\right]$、交 $\left\{0\right\}$；$D_n$: 并 $\left[1, +\infty\right)$、交 $\emptyset$。
:::

::: exercise {#ex-sets-62 title="不可数指标集"}
设 $A_t = \left[0, t\right]$（$t \in \left(0, 1\right)$），求 $\displaystyle \bigcup_{t \in \left(0, 1\right)} A_t$ 与 $\displaystyle \bigcap_{t \in \left(0, 1\right)} A_t$；若指标改为 $t \in \left[0, 1\right]$，答案如何变化？
:::

::: solution {fold="closed"}
$t \in \left(0, 1\right)$ 时并 $\left[0, 1\right)$、交 $\left\{0\right\}$；$t \in \left[0, 1\right]$ 时并 $\left[0, 1\right]$、交 $\left\{0\right\}$。
:::

::: exercise {#ex-sets-63 title="无限分配律"}
设 $I \neq \emptyset$，所有集合在固定全集中，证明：

$$
\begin{aligned}
A \cap \left(\bigcup_{i \in I} B_i\right) &= \bigcup_{i \in I} \left(A \cap B_i\right), \\
A \cup \left(\bigcap_{i \in I} B_i\right) &= \bigcap_{i \in I} \left(A \cup B_i\right), \\
A \setminus \left(\bigcup_{i \in I} B_i\right) &= \bigcap_{i \in I} \left(A \setminus B_i\right).
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
任取全集中的 $x$。

1. $x$ 属于左边，恰好要求 $x\in A$ 且存在 $i\in I$ 使 $x\in B_i$。这等价于存在 $i\in I$ 使 $x\in A\cap B_i$，即 $x$ 属于右边。
2. 若 $x\in A$，则两边都含 $x$。若 $x\notin A$，则两边含 $x$ 的条件都是对每个 $i\in I$ 有 $x\in B_i$。
3. 左边要求 $x\in A$ 且对所有 $i\in I$ 都有 $x\notin B_i$。这推出 $x$ 属于每个 $A\setminus B_i$。反过来，若 $x$ 属于每个差集，任取一个 $i_0\in I$ 即得 $x\in A$，再由各差集的定义知 $x$ 不属于任何 $B_i$。

第三式用到了 $I\ne\emptyset$。若 $I$ 为空，左边等于 $A$，右边是在全集中取的空交，等于全集。
:::

::: exercise {#ex-sets-64 title="单调集合序列"}
判断下列集合序列（$n \in \NN^+$）的单调性并求集合极限：

$$
A_n = \left[0, 1 - 1/n\right], \quad B_n = \left(0, 1 + 1/n\right), \quad C_n = \left\{k \in \NN \mid k \leq n\right\}, \quad D_n = \left\{k \in \NN \mid k \geq n\right\}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
$A_n$ 递增，极限 $\left[0, 1\right)$；$B_n$ 递减，极限 $\left(0, 1\right]$（注意 $1$ 恒在每个 $B_n$ 中）；$C_n$ 递增，极限 $\NN$；$D_n$ 递减，极限 $\emptyset$。
:::

::: exercise {#ex-sets-65 title="集合上极限与下极限"}
设 $A_n = \left\{1, 2, 3\right\}$（$n$ 奇）与 $A_n = \left\{2, 3, 4\right\}$（$n$ 偶），求 $\displaystyle \limsup_{n \to \infty} A_n$ 与 $\displaystyle \liminf_{n \to \infty} A_n$，并判断是否存在逐点极限。
:::

::: solution {fold="closed"}
$\displaystyle \limsup A_n = \left\{1, 2, 3, 4\right\}$，$\displaystyle \liminf A_n = \left\{2, 3\right\}$，二者不等，无逐点极限。
:::

::: exercise {#ex-sets-66 title="区间集合极限"}
设 $A_n = \left[-1, 1/n\right]$（$n$ 奇）与 $A_n = \left[-1/n, 1\right]$（$n$ 偶），求 $\displaystyle \limsup A_n$ 与 $\displaystyle \liminf A_n$。
:::

::: solution {fold="closed"}
所有区间都包含于 $[-1,1]$。其中 $[-1,0]$ 的每个点属于全部奇数项，$[0,1]$ 的每个点属于全部偶数项，故 $\limsup A_n=[-1,1]$。

点 $0$ 属于每一项。对任意 $x\ne0$，取 $N>1/|x|$。当 $n\ge N$ 时，若 $x>0$，则每个奇数项都漏掉 $x$；若 $x<0$，则每个偶数项都漏掉 $x$。因此没有非零点从某项起始终属于 $A_n$，故 $\liminf A_n=\{0\}$。
:::

::: exercise {#ex-sets-67 title="倍数集合的极限"}
设 $A_n = \left\{k n \mid k \in \NN^+\right\}$ 为 $n$ 的全体正倍数集，求 $\displaystyle \limsup_{n \to \infty} A_n$ 与 $\displaystyle \liminf_{n \to \infty} A_n$（提示：每个正整数只有有限个正因数）。
:::

::: solution {fold="closed"}
正整数 $m$ 仅当 $n \mid m$ 时属 $A_n$，因数有限，故 $\displaystyle \limsup A_n = \liminf A_n = \emptyset$。
:::

::: exercise {#ex-sets-68 title="集合极限与补集"}
证明 $\displaystyle \left(\limsup A_n\right)^c = \liminf A_n^c$、$\displaystyle \left(\liminf A_n\right)^c = \limsup A_n^c$，并证明 $\displaystyle \liminf A_n \subseteq \limsup A_n$。
:::

::: solution {fold="closed"}
由德摩根定律 $\displaystyle \left(\limsup A_n\right)^c = \left(\bigcap_n \bigcup_{k \geq n} A_k\right)^c = \bigcup_n \bigcap_{k \geq n} A_k^c = \liminf A_n^c$，另一式同理。从某项起恒属于必属于无穷多项，故 $\displaystyle \liminf A_n \subseteq \limsup A_n$。
:::

::: exercise {#ex-sets-69 title="集合极限与示性函数"}
证明 $\displaystyle \mathbf{1}_{\limsup A_n}\left(x\right) = \limsup_{n \to \infty} \mathbf{1}_{A_n}\left(x\right)$ 与 $\displaystyle \mathbf{1}_{\liminf A_n}\left(x\right) = \liminf_{n \to \infty} \mathbf{1}_{A_n}\left(x\right)$，从而证明 $A_n$ 存在逐点极限 $A$ 当且仅当对全集中所有 $x$ 有 $\mathbf{1}_{A_n}\left(x\right) \to \mathbf{1}_{A}\left(x\right)$。
:::

::: solution {fold="closed"}
对固定 $x$，序列 $\mathbf{1}_{A_n}\left(x\right) \in \left\{0, 1\right\}$：上极限为 $1$ 当且仅当 $1$ 出现无穷多次，下极限为 $1$ 当且仅当从某项起恒为 $1$，恰对应 $\displaystyle \limsup A_n$ 与 $\displaystyle \liminf A_n$，从而推出逐点极限等价性。
:::

::: exercise {#ex-sets-70 title="覆盖与有限交性质"}
证明集合族 $A_n = \left[n, +\infty\right)$ 具有有限交性质但 $\displaystyle \bigcap_{n=1}^\infty A_n = \emptyset$；再证明开覆盖 $\mathcal{U} = \left\{\left(1/n, 1\right) \mid n \geq 2\right\}$ 覆盖 $\left(0, 1\right)$ 但无有限子覆盖。
:::

::: solution {fold="closed"}
任取非空有限指标集 $F$，令 $N=\max F$。由于 $A_n$ 递减，$\bigcap_{n\in F}A_n=[N,+\infty)$ 非空。但任取实数 $x$，选正整数 $n>x$ 就有 $x\notin A_n$，故全体的交为空。

对于第二问，给定 $0<x<1$，取整数 $n>1/x$，就有 $x\in(1/n,1)$，故这族开区间确实覆盖 $(0,1)$。若只选非空有限个区间，令 $N$ 为所选指标中的最大值，则它们的并恰为 $(1/N,1)$，漏掉了 $1/N$。空子族也不能覆盖，故无有限子覆盖。
:::

### 集合代数、σ-代数、滤子与理想

::: exercise {#ex-sets-71 title="集合代数判断"}
设 $\Omega = \left\{1, 2, 3, 4\right\}$，判断 $\mathcal{A}_1 = \left\{\emptyset, \Omega\right\}$、$\mathcal{A}_2 = \left\{\emptyset, \left\{1\right\}, \Omega\right\}$、$\mathcal{A}_3 = \left\{\emptyset, \left\{1, 2\right\}, \left\{3, 4\right\}, \Omega\right\}$、$\mathcal{A}_4 = \mathcal{P}\left(\Omega\right)$ 是否为集合代数、是否为 $\sigma$-代数。
:::

::: solution {fold="closed"}
$\mathcal{A}_1, \mathcal{A}_3, \mathcal{A}_4$ 既是集合代数也是 $\sigma$-代数；$\mathcal{A}_2$ 二者皆非（不对补集封闭）。
:::

::: exercise {#ex-sets-72 title="生成 $\\sigma$-代数"}
设 $\Omega = \left\{1, 2, 3, 4, 5, 6\right\}$，$A = \left\{1, 2, 3\right\}$，$B = \left\{3, 4, 5\right\}$。求 $\sigma\left(\left\{A\right\}\right)$ 与 $\sigma\left(\left\{A, B\right\}\right)$，写出全部非空原子并计算生成 $\sigma$-代数的元素个数。
:::

::: solution {fold="closed"}
单独用 $A$ 划分样本空间，得到两个非空原子 $A$ 与 $A^c$。它们的所有可能的并组成 $\sigma(\{A\})=\{\emptyset,A,A^c,\Omega\}$，共 $4$ 个集合。

再用 $B$ 细分，得到

$$
\begin{aligned}
A\cap B&=\{3\}, & A\cap B^c&=\{1,2\},\\
A^c\cap B&=\{4,5\}, & A^c\cap B^c&=\{6\}.
\end{aligned}
$$ {numbered=false}

这四块由补和交得到，故都在生成的 $\sigma$-代数中。反过来，任取若干块作并所得的集合族对补和可数并封闭，且包含 $A,B$，故恰为 $\sigma(\{A,B\})$。四块两两不交且非空，每块可独立选取或舍去，故有 $2^4=16$ 个集合。
:::

::: exercise {#ex-sets-73 title="有限 $\\sigma$-代数计数"}
设 $\left\lvert \Omega \right\rvert = 4$，求 $\Omega$ 上不同 $\sigma$-代数的总数、可能的集合数量以及每种大小对应的 $\sigma$-代数个数（提示：有限集上的 $\sigma$-代数与集合划分一一对应）。
:::

::: solution {fold="closed"}
有限 $\sigma$-代数与集合划分一一对应（原子即划分块），总数 $B_4 = 15$：1 原子（大小 2）有 1 个；2 原子（大小 4）有 7 个；3 原子（大小 8）有 6 个；4 原子（大小 16）有 1 个。
:::

::: exercise {#ex-sets-74 title="集合代数与 $\\sigma$-代数的区别"}
在 $\NN$ 上定义 $\mathcal{A} = \left\{A \subseteq \NN \mid A \text{有限或} A^c \text{有限}\right\}$。证明：

1. $\mathcal{A}$ 是集合代数；
2. $\mathcal{A}$ 不是 $\sigma$-代数；
3. $\sigma\left(\mathcal{A}\right) = \mathcal{P}\left(\NN\right)$。
:::

::: solution {fold="closed"}
有限/余有限族对补与有限并封闭，故为集合代数；但 $\displaystyle \bigcup_{n=0}^\infty \left\{2n\right\}$ 既非有限又非余有限，故非 $\sigma$-代数；因含所有单点集且任意 $\NN$ 子集皆为至多可数个单点之并，故 $\sigma\left(\mathcal{A}\right) = \mathcal{P}\left(\NN\right)$。
:::

::: exercise {#ex-sets-75 title="可数－余可数 $\\sigma$-代数"}
设 $X$ 不可数，定义 $\mathcal{F} = \left\{A \subseteq X \mid A \text{至多可数或} A^c \text{至多可数}\right\}$。证明 $\mathcal{F}$ 是 $\sigma$-代数，并在 $X = \RR$ 时举出一个不属于 $\mathcal{F}$ 的集合。
:::

::: solution {fold="closed"}
$X \in \mathcal{F}$ 且补集封闭显然；对可数族 $\left\{A_n\right\}$，若全至多可数则其并至多可数，若某 $A_k$ 余可数则 $\displaystyle \left(\bigcup_n A_n\right)^c \subseteq A_k^c$ 亦至多可数，故为 $\sigma$-代数。当 $X = \RR$ 时，$\left[0, 1\right] \notin \mathcal{F}$。
:::

::: exercise {#ex-sets-76 title="$\\sigma$-代数的交与并"}
设 $\mathcal{F}_1, \mathcal{F}_2$ 是同一全集上的 $\sigma$-代数。证明 $\mathcal{F}_1 \cap \mathcal{F}_2$ 仍为 $\sigma$-代数，并构造反例说明 $\mathcal{F}_1 \cup \mathcal{F}_2$ 不一定是 $\sigma$-代数。
:::

::: solution {fold="closed"}
公共成员经补与可数并仍同时属两族，故交集为 $\sigma$-代数。反例：$\Omega = \left\{1, 2, 3\right\}$，$\mathcal{F}_1 = \left\{\emptyset, \left\{1\right\}, \left\{2, 3\right\}, \Omega\right\}$，$\mathcal{F}_2 = \left\{\emptyset, \left\{2\right\}, \left\{1, 3\right\}, \Omega\right\}$，并集不含 $\left\{1, 2\right\}$。
:::

::: exercise {#ex-sets-77 title="博雷尔集"}
证明 $\left\{a\right\}, \left[a, b\right), \ZZ, \QQ, \RR \setminus \QQ$ 均为实数上的博雷尔集，并证明 $\mathcal{B}\left(\RR\right) = \sigma\left(\left\{\left(-\infty, a\right] \mid a \in \QQ\right\}\right)$。
:::

::: solution {fold="closed"}
单点集 $\{a\}$ 闭，$[a,b)=[a,+\infty)\cap(-\infty,b)$ 是闭集与开集的交。$\ZZ$ 与 $\QQ$ 都是可数个单点集的并，取补又得到无理数集。它们均为博雷尔集。

令 $\mathcal G=\sigma(\{(-\infty,q]\mid q\in\QQ\})$。生成元都是闭集，所以 $\mathcal G\subseteq\mathcal B(\RR)$。反过来，对任意实数 $t$，由有理数的稠密性，

$$
\begin{aligned}
(-\infty,t)&=\bigcup_{q\in\QQ,\ q<t}(-\infty,q],\\
(-\infty,t]&=\bigcap_{q\in\QQ,\ q>t}(-\infty,q].
\end{aligned}
$$ {numbered=false}

两式都只用可数次运算。因此 $(a,b)=(-\infty,b)\setminus(-\infty,a]$ 属于 $\mathcal G$。每个开集都是包含在其中的所有有理端点开区间的并，这些区间至多可数，故 $\mathcal G$ 包含所有开集。于是 $\mathcal B(\RR)\subseteq\mathcal G$。
:::

::: exercise {#ex-sets-78 title="$\\pi$-系统与 $\\lambda$-系统"}
证明 $\mathcal{C} = \left\{\left(-\infty, a\right] \mid a \in \RR\right\}$ 是 $\pi$-系统。若 $\mathcal{B}\left(\RR\right)$ 上的两个概率测度 $\mu, \nu$ 对所有 $a \in \RR$ 满足 $\mu\left(\left(-\infty, a\right]\right) = \nu\left(\left(-\infty, a\right]\right)$，利用 $\pi$-$\lambda$ 定理证明 $\mu = \nu$。
:::

::: solution {fold="closed"}
两个左射线的交仍是左射线，端点为两端点的较小者，所以 $\mathcal C$ 是 $\pi$-系统。令 $\mathcal D=\{E\in\mathcal B(\RR)\mid\mu(E)=\nu(E)\}$。

1. 两个概率测度在 $\RR$ 上都取值 $1$，故 $\RR\in\mathcal D$。
2. 若 $E\in\mathcal D$，则 $\mu(E^c)=1-\mu(E)=1-\nu(E)=\nu(E^c)$。
3. 若 $E_n\in\mathcal D$ 两两不交，则可数可加性给出 $\mu(\bigcup_n E_n)=\sum_n\mu(E_n)=\sum_n\nu(E_n)=\nu(\bigcup_n E_n)$。

故 $\mathcal D$ 是 $\lambda$-系统。由题设 $\mathcal C\subseteq\mathcal D$，再由 $\pi$-$\lambda$ 定理得 $\sigma(\mathcal C)\subseteq\mathcal D$。由 @ref(ex-sets-77)，仅有理端点的射线就能生成博雷尔集族，而这些射线都是闭集，故 $\sigma(\mathcal C)=\mathcal B(\RR)$。于是两测度在整个博雷尔集族上相等。
:::

::: exercise {#ex-sets-79 title="滤子与超滤子"}
证明余有限族 $\mathcal{F} = \left\{A \subseteq \NN \mid \NN \setminus A \text{有限}\right\}$ 是真滤子但不是超滤子；对固定 $a \in X$，证明 $\mathcal{U}_a = \left\{A \subseteq X \mid a \in A\right\}$ 是超滤子。
:::

::: solution {fold="closed"}
$\NN$ 的补集为空，空集的补集无限，故 $\NN\in\mathcal F$ 且 $\emptyset\notin\mathcal F$。若 $A\in\mathcal F$ 且 $A\subseteq B\subseteq\NN$，则 $B^c\subseteq A^c$ 有限。若 $A,B\in\mathcal F$，则 $(A\cap B)^c=A^c\cup B^c$ 有限。这就验证了真滤子的条件。偶数集和它的补集都无限，两者都不属于 $\mathcal F$，故它不是超滤子。

$\mathcal U_a$ 含 $X$ 而不含空集。含 $a$ 的集合的任意超集仍含 $a$，两个这样的集合的交也含 $a$。因此它是真滤子。对任意 $A\subseteq X$，$A,A^c$ 中恰有一个含 $a$，故 $\mathcal U_a$ 是超滤子。
:::

::: exercise {#ex-sets-80 title="理想与布尔代数"}
对 $\mathcal{I} = \left\{A \subseteq \NN \mid A \text{有限}\right\}$，证明它是集合理想但不是 $\sigma$-理想，且对偶族 $\mathcal{F}_\mathcal{I} = \left\{\NN \setminus A \mid A \in \mathcal{I}\right\}$ 是真滤子；再证对任意 $X$，$\left(\mathcal{P}\left(X\right), \triangle, \cap\right)$ 构成布尔环。
:::

::: solution {fold="closed"}
有限子集族对子集与有限并封闭，但 $\displaystyle \bigcup_{n=0}^\infty \left\{n\right\} = \NN$ 非有限，故非 $\sigma$-理想；对偶族即余有限滤子。通过 $A \mapsto \mathbf{1}_{A}$ 将 $\left(\mathcal{P}\left(X\right), \triangle, \cap\right)$ 同构于 $\FF_2^X$ 上的逐点加法与乘法，且 $A \cap A = A$，故构成布尔环。
:::

### 无穷集合与可数性

::: exercise {#ex-sets-81 title="无限集合之间的双射"}
分别构造以下集合之间的双射：

1. $\NN \cong \left\{2n \mid n \in \NN\right\}$；
2. $\NN \cong \left\{2n + 1 \mid n \in \NN\right\}$；
3. $\NN \cong \ZZ$；
4. $\left(0, 1\right) \cong \RR$。
:::

::: solution {fold="closed"}
$f\left(n\right) = 2n$；$g\left(n\right) = 2n + 1$；$h\left(n\right) = -n / 2$（$n$ 偶），$\left(n + 1\right) / 2$（$n$ 奇）；$\varphi\left(x\right) = \ln\left(x / \left(1 - x\right)\right)$。
:::

::: exercise {#ex-sets-82 title="康托尔配对函数"}
已知 $\pi\left(m, n\right) = \left(\left(m + n\right)\left(m + n + 1\right)\right) / 2 + n$，计算 $\pi\left(2, 3\right)$、$\pi\left(5, 4\right)$、$\pi\left(10, 0\right)$，并求 $\pi^{-1}\left(20\right)$ 与 $\pi^{-1}\left(100\right)$（提示：按 $m + n$ 相同的对角线分组）。
:::

::: solution {fold="closed"}
$\pi\left(2, 3\right) = 18$，$\pi\left(5, 4\right) = 49$，$\pi\left(10, 0\right) = 55$。逆配对公式：$w = \left\lfloor \left(\sqrt{8z + 1} - 1\right) / 2 \right\rfloor$，$n = z - w\left(w + 1\right) / 2$，$m = w - n$，得 $\pi^{-1}\left(20\right) = \left(0, 5\right)$，$\pi^{-1}\left(100\right) = \left(4, 9\right)$。
:::

::: exercise {#ex-sets-83 title="可数性证明"}
证明 $\NN \times \NN$ 是可数无限集，进而证明对任意正整数 $k$，$\NN^k$ 均为可数无限集。
:::

::: solution {fold="closed"}
康托尔配对函数 $\pi$ 将每条对角线 $m + n = k$ 的 $k + 1$ 个点依次无缝编号，为 $\NN \times \NN \to \NN$ 的双射。高维情形递归定义 $\pi_k\left(x_1, \dots, x_k\right) = \pi\left(\pi_{k-1}\left(x_1, \dots, x_{k-1}\right), x_k\right)$，归纳即得 $\NN^k$ 可数无限。
:::

::: exercise {#ex-sets-84 title="有理数的可数性"}
严格证明 $\left\lvert \QQ \right\rvert = \aleph_0$，要求说明：

1. 正有理数为何至多可数；
2. 如何处理重复分数；
3. 如何推广至全部有理数；
4. 为何有理数集不是有限集。
:::

::: solution {fold="closed"}
$\left(m, n\right) \mapsto m / n$ 是 $\NN^+ \times \NN^+ \to \QQ^+$ 的满射（重复分数不影响满射性，亦可仅保留 $\gcd\left(m, n\right) = 1$ 的既约分数），故 $\QQ^+$ 至多可数；并入 $0$ 与 $\QQ^-$ 仍至多可数；又 $\NN \subseteq \QQ$ 故无限，因此 $\left\lvert \QQ \right\rvert = \aleph_0$。
:::

::: exercise {#ex-sets-85 title="可数集合的并"}
证明可数多个至多可数集合的并仍至多可数（$\displaystyle \left\lvert A_n \right\rvert \leq \aleph_0 \Rightarrow \left\lvert \bigcup_{n=1}^\infty A_n \right\rvert \leq \aleph_0$），并说明证明中涉及的选择原则。
:::

::: solution {fold="closed"}
对每个非空 $A_n$ 选取枚举 $k \mapsto a_{n, k}$（有限集允许重复），则 $\left(n, k\right) \mapsto a_{n, k}$ 给出从 $\NN^+ \times \NN$ 子集到并集的满射，故并集至多可数。同时选取无穷多个枚举一般需要可数选择公理 $\operatorname{AC}_\omega$（若已给定枚举则无须选择）。
:::

::: exercise {#ex-sets-86 title="有限字符串与无限序列"}
设 $\displaystyle S = \bigcup_{n=0}^\infty \left\{0, 1\right\}^n$ 与 $T = \left\{0, 1\right\}^\NN$。证明 $S$ 可数、$T$ 不可数，并解释二者为何并不矛盾。
:::

::: solution {fold="closed"}
$\left\lvert \left\{0, 1\right\}^n \right\rvert = 2^n$ 有限，可数个有限集之并至多可数且长度无界，故 $S$ 可数无限；$T$ 不可数由对角线法证。二者并不矛盾，因为“可数个有限集的并”与“可数个有限集的积”本质不同。
:::

::: exercise {#ex-sets-87 title="康托尔对角线法"}
假设所有无限二进制序列可排成列表，前五个序列的开头如下：

$$
s_1 = 10110\dots, \quad s_2 = 01001\dots, \quad s_3 = 11010\dots, \quad s_4 = 00101\dots, \quad s_5 = 10110\dots
$$ {numbered=false}

对任意一种把此列表补全的方式，利用补全后的列表构造一条不在其中的无限序列，写出其前五位，并证明构造有效。
:::

::: solution {fold="closed"}
对任意给定的完整列表，定义 $t_n=1-s_n(n)$。前五个对角元依次为 $1,1,0,0,0$，所以 $t$ 以 $00111$ 开头。对每个 $n$，$t$ 与第 $n$ 行至少在第 $n$ 位不同，故不在列表中。

这里是对每种续写分别构造一个 $t$。只有前五位已经确定，不能预先固定一条完整序列来避开所有可能的续写。
:::

::: exercise {#ex-sets-88 title="代数数与超越数"}
定义代数数为某个非零整系数多项式的根。证明：

1. 全体整系数多项式集合可数；
2. 每个非零多项式只有有限个实根；
3. 实代数数集可数；
4. 实超越数集不可数。
:::

::: solution {fold="closed"}
1. 对每个 $d\in\NN$，次数为 $d$ 的整系数多项式由 $d+1$ 个整数系数唯一确定，故至多可数。对 $d$ 取可数并，再单独加入零多项式，就得到全部整系数多项式。光是整数常数多项式就有无穷多个。
2. 非零常数没有根。若 $d$ 次多项式 $p$ 有实根 $r$，则 $p(x)=(x-r)q(x)$，其中 $q$ 为 $d-1$ 次实系数多项式。其余不同实根都是 $q$ 的根。归纳得 $p$ 至多有 $d$ 个不同实根。
3. 非零整系数多项式的实根集之并是可数个有限集的并，故至多可数。任意有理数 $m/n$ 都是 $nx-m$ 的根，故实代数数集无限。
4. 若实超越数也至多可数，则它与实代数数的并 $\RR$ 至多可数，与实数集不可数矛盾。
:::

::: exercise {#ex-sets-89 title="康托尔定理"}
对任意集合 $A$，利用 $D = \left\{a \in A \mid a \notin f\left(a\right)\right\}$ 严格证明 $\left\lvert A \right\rvert < \left\lvert \mathcal{P}\left(A\right) \right\rvert$，并解释该证明与罗素悖论在逻辑构造上的相似之处。
:::

::: solution {fold="closed"}
$a \mapsto \left\{a\right\}$ 为单射。假设存在满射 $f \colon A \to \mathcal{P}\left(A\right)$，令 $D = \left\{a \in A \mid a \notin f\left(a\right)\right\}$，则存在 $d \in A$ 使 $f\left(d\right) = D$，推出 $d \in D \Leftrightarrow d \notin D$ 矛盾。与罗素悖论共享自指对角否定构造，但此处 $D$ 通过分离公理从既有集合 $A$ 合法构造。
:::

::: exercise {#ex-sets-90 title="康托尔－施罗德－伯恩斯坦定理"}
设存在单射 $f \colon A \to B$ 与 $g \colon B \to A$，证明存在双射 $h \colon A \to B$（提示：令 $A_0 = A \setminus g\left(B\right)$，$A_{n+1} = g\left(f\left(A_n\right)\right)$，$\displaystyle A_* = \bigcup_{n=0}^\infty A_n$，分段构造 $h\left(x\right) = f\left(x\right)$ 当 $x \in A_*$，否则 $h\left(x\right) = g^{-1}\left(x\right)$）。
:::

::: solution {fold="closed"}
由定义 $A_* = A_0 \cup g\left(f\left(A_*\right)\right)$ 且 $A \setminus A_* \subseteq g\left(B\right)$，故补集上 $g^{-1}$ 有定义。分段映射 $h$ 在两块上各自单射；又 $g\left(f\left(A_*\right)\right) = A_* \setminus A_0 \Rightarrow f\left(A_*\right) = g^{-1}\left(A_* \setminus A_0\right)$，故两段像互不相交且覆盖 $B$，从而 $h$ 是双射。
:::

### 基数理论

::: exercise {#ex-sets-91 title="集合基数分类"}
判断以下集合是有限、可数无限还是不可数，并写出各自基数：

$$
\NN, \ZZ, \QQ, \RR, \CC, \RR^5, \NN^{10}, \mathcal{P}\left(\NN\right), \mathcal{P}\left(\RR\right), \left\{0, 1\right\}^\NN.
$$ {numbered=false}
:::

::: solution {fold="closed"}
可数无限（$\aleph_0$）：$\NN, \ZZ, \QQ, \NN^{10}$；不可数（$\mathfrak{c}$）：$\RR, \CC, \RR^5, \mathcal{P}\left(\NN\right), \left\{0, 1\right\}^\NN$；不可数（$2^{\mathfrak{c}}$）：$\mathcal{P}\left(\RR\right)$。
:::

::: exercise {#ex-sets-92 title="无限基数运算"}
记 $\mathfrak{c} = 2^{\aleph_0}$，计算：

$$
\aleph_0 + 100, \quad \aleph_0 + \aleph_0, \quad \aleph_0 \cdot \aleph_0, \quad \aleph_0^2, \quad 2^{\aleph_0}, \quad \aleph_0^{\aleph_0}, \quad \mathfrak{c}^{\aleph_0}, \quad 2^{\mathfrak{c}}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
$\aleph_0 + 100 = \aleph_0 + \aleph_0 = \aleph_0 \cdot \aleph_0 = \aleph_0^2 = \aleph_0$；$2^{\aleph_0} = \aleph_0^{\aleph_0} = \mathfrak{c}^{\aleph_0} = \mathfrak{c}$；$2^{\mathfrak{c}} > \mathfrak{c}$（ZFC 中无法无条件确定其对应的具体阿列夫数）。
:::

::: exercise {#ex-sets-93 title="连续统的基数"}
证明 $\left\lvert \mathcal{P}\left(\NN\right) \right\rvert = \left\lvert \left\{0, 1\right\}^\NN \right\rvert = \left\lvert \RR \right\rvert$（提示：分别用示性函数、三进制展开单射与有理数下截集单射结合 CSB 定理）。
:::

::: solution {fold="closed"}
子集 $A\subseteq\NN$ 与示性函数 $\mathbf1_A$ 一一对应，逆映射把序列送到所有取值为 $1$ 的下标组成的集合。

令 $f(a)=\sum_{n=0}^{\infty}2a_n/3^{n+1}$。若两列首次在第 $k$ 位不同，不妨设 $a_k=1$、$b_k=0$。即使后面每一位都尽量抵消这一差异，仍有

$$
f(a)-f(b)\geq\frac{2}{3^{k+1}}-
\sum_{n=k+1}^{\infty}\frac{2}{3^{n+1}}
=\frac{1}{3^{k+1}}>0.
$$ {numbered=false}

故 $f$ 单射。反方向令 $D_x=\{q\in\QQ\mid q<x\}$。若 $x<y$，则存在 $x<q<y$ 的有理数 $q$，于是 $q\in D_y\setminus D_x$。故 $x\mapsto D_x$ 单射。由 @ref(ex-sets-84)，给有理数编号即可把 $\mathcal P(\QQ)$ 与 $\mathcal P(\NN)$ 一一对应。两方向的单射结合 @ref(ex-sets-90) 即得结论。
:::

::: exercise {#ex-sets-94 title="实数空间的基数"}
证明 $\left\lvert \RR \right\rvert = \left\lvert \RR^2 \right\rvert$ 并推广至任意正整数 $n$（$\left\lvert \RR \right\rvert = \left\lvert \RR^n \right\rvert$），并解释为何这不意味着它们具有相同的拓扑维度。
:::

::: solution {fold="closed"}
$\left\lvert \RR^2 \right\rvert = 2^{\aleph_0} \cdot 2^{\aleph_0} = 2^{\aleph_0 + \aleph_0} = \mathfrak{c}$，归纳得 $\left\lvert \RR^n \right\rvert = \mathfrak{c}^n = \mathfrak{c}$。双射仅保持基数，不必连续或保持拓扑同胚，故不意味维数相同。
:::

::: exercise {#ex-sets-95 title="实数序列与函数空间的基数"}
证明 $\left\lvert \NN^\NN \right\rvert = \mathfrak{c}$ 与 $\left\lvert \RR^\NN \right\rvert = \mathfrak{c}$，但 $\left\lvert \RR^\RR \right\rvert = 2^{\mathfrak{c}}$。
:::

::: solution {fold="closed"}
$2^{\aleph_0} \leq \aleph_0^{\aleph_0} \leq \left(2^{\aleph_0}\right)^{\aleph_0} = 2^{\aleph_0}$ 得 $\left\lvert \NN^\NN \right\rvert = \mathfrak{c}$；$\left\lvert \RR^\NN \right\rvert = \mathfrak{c}^{\aleph_0} = \mathfrak{c}$；$\left\lvert \RR^\RR \right\rvert = \left(2^{\aleph_0}\right)^{\mathfrak{c}} = 2^{\aleph_0 \mathfrak{c}} = 2^{\mathfrak{c}}$。
:::

::: exercise {#ex-sets-96 title="连续函数空间的基数"}
设 $C\left(\left[0, 1\right]\right) = \left\{f \colon \left[0, 1\right] \to \RR \mid f \text{连续}\right\}$，证明 $\left\lvert C\left(\left[0, 1\right]\right) \right\rvert = \mathfrak{c}$（提示：连续函数由其在稠密子集 $\QQ \cap \left[0, 1\right]$ 上的取值唯一决定）。
:::

::: solution {fold="closed"}
令 $D = \QQ \cap \left[0, 1\right]$，限制映射 $f \mapsto f|_D$ 为单射（连续函数由稠密集取值唯一确定），故 $\left\lvert C\left(\left[0, 1\right]\right) \right\rvert \leq \left\lvert \RR^D \right\rvert = \mathfrak{c}$；常数函数给出 $\left\lvert C\left(\left[0, 1\right]\right) \right\rvert \geq \mathfrak{c}$，由 CSB 定理得 $\left\lvert C\left(\left[0, 1\right]\right) \right\rvert = \mathfrak{c}$。
:::

::: exercise {#ex-sets-97 title="不可数集删去可数子集"}
设 $\left\lvert A \right\rvert = \mathfrak{c}$，$B \subseteq A$ 且 $\left\lvert B \right\rvert \leq \aleph_0$。证明 $\left\lvert A \setminus B \right\rvert = \mathfrak{c}$，并据此求无理数集与实超越数集的基数。
:::

::: solution {fold="closed"}
令 $\kappa=|A\setminus B|$。若 $\kappa\leq\aleph_0$，则 $A$ 为两个至多可数集的并，与 $|A|=\mathfrak c$ 矛盾。故 $\kappa>\aleph_0$。在 ZFC 中，无限基数加上不超过它的基数仍为自身，因而

$$
\kappa\leq |A|=\kappa+|B|\leq\kappa+\kappa=\kappa.
$$ {numbered=false}

这就证明了 $\kappa=\mathfrak c$。分别从 $\RR$ 中去掉有理数集和实代数数集，由 @ref(ex-sets-84) 和 @ref(ex-sets-88) 知去掉的集合均可数，故无理数集和实超越数集的基数均为 $\mathfrak c$。
:::

::: exercise {#ex-sets-98 title="Aleph 数与 Beth 数"}
设 $\beth_0 = \aleph_0, \beth_{n+1} = 2^{\beth_n}$。判断以下命题哪些可在 ZFC 中证明，哪些不能无条件确定：

1. $\beth_1 > \beth_0$；
2. $\beth_1 = \aleph_1$；
3. $\beth_1 \geq \aleph_1$；
4. $\beth_2 > \beth_1$；
5. $\beth_2 = \aleph_2$。
:::

::: solution {fold="closed"}
由康托尔定理得第 1、4 项。又 $\aleph_1$ 为最小不可数基数，因此第 3 项也成立。

假设 ZFC 相容。第 2 项是连续统假设，独立于 ZFC。第 5 项在广义连续统假设下成立。若连续统假设不成立，则 $\beth_1\ge\aleph_2$，从而 $\beth_2>\beth_1\ge\aleph_2$。由相对相容性结论，第 5 项也独立于 ZFC。
:::

::: exercise {#ex-sets-99 title="基数指数运算"}
利用函数空间的双射证明 $\left(\kappa^\lambda\right)^\mu = \kappa^{\lambda \mu}$ 与 $\kappa^{\lambda + \mu} = \kappa^\lambda \kappa^\mu$，并推导出 $\left(2^{\aleph_0}\right)^{\aleph_0} = 2^{\aleph_0}$。
:::

::: solution {fold="closed"}
取 $\left\lvert A \right\rvert = \kappa, \left\lvert B \right\rvert = \lambda, \left\lvert C \right\rvert = \mu$。柯里化给出双射 $\left(A^B\right)^C \cong A^{B \times C}$，不交并限制给出双射 $A^{B \sqcup C} \cong A^B \times A^C$，即证两式。特别地 $\left(2^{\aleph_0}\right)^{\aleph_0} = 2^{\aleph_0 \cdot \aleph_0} = 2^{\aleph_0}$。
:::

::: exercise {#ex-sets-100 title="希尔伯特旅馆综合问题"}
已住满的可数无限房间旅馆新来了可数无限辆巴士，每辆巴士载有可数无限多位乘客。利用配对函数或素数幂编码，构造一个明确的房间分配方案使原住客与全部新乘客均无冲突入住。
:::

::: solution {fold="closed"}
将原住客 $n \geq 1$ 移至偶数房 $r\left(n\right) = 2n$；将第 $i$ 辆巴士第 $j$ 位乘客（$i, j \in \NN$）安排至奇数房 $s\left(i, j\right) = 2 \pi\left(i, j\right) + 1$。因 $\pi$ 为双射，所有新旧客人无冲突且恰好填满全部房间。
:::

### 序数与超限数学

::: exercise {#ex-sets-101 title="冯·诺依曼自然数"}
用空集构造冯·诺依曼自然数 $0, 1, 2, 3, 4$，并验证 $m < n \iff m \in n$ 与 $m \leq n \iff m \subseteq n$。
:::

::: solution {fold="closed"}
$0 = \emptyset$，$1 = \left\{\emptyset\right\}$，$2 = \left\{\emptyset, \left\{\emptyset\right\}\right\}$，$3 = \left\{0, 1, 2\right\}$，$4 = \left\{0, 1, 2, 3\right\}$。因 $n = \left\{0, 1, \dots, n - 1\right\}$，故 $m < n \Leftrightarrow m \in n$ 与 $m \leq n \Leftrightarrow m \subseteq n$ 成立。
:::

::: exercise {#ex-sets-102 title="传递集判断"}
根据冯·诺依曼自然数构造，判断以下集合是否为传递集、是否为序数：

1. $\left\{0, 1, 2\right\}$；
2. $\left\{0, 2\right\}$；
3. $\left\{1, 2, 3\right\}$；
4. $\left\{0, 1, \left\{1\right\}\right\}$；
5. $\omega \cup \left\{\omega\right\}$。
:::

::: solution {fold="closed"}
1. 传递、序数；
2. 非传递、非序数；
3. 非传递、非序数；
4. 传递、非序数（$0$ 与 $\left\{1\right\}$ 在 $\in$ 下不可比）；
5. 传递、序数（即 $\omega + 1$）。
:::

::: exercise {#ex-sets-103 title="序型与基数"}
判断下列有序集的序型并比较其基数：

1. 通常顺序的 $\NN$；
2. 通常顺序的偶自然数集；
3. $\NN$ 后附加一个最大元；
4. 两份 $\NN$ 首尾连接；
5. 按 @ref(ex-sets-46) 的字典序排列的 $\NN \times \NN$。
:::

::: solution {fold="closed"}
序型依次为 $\omega, \omega, \omega + 1, \omega \cdot 2, \omega^2$；它们的基数全部为 $\aleph_0$。
:::

::: exercise {#ex-sets-104 title="后继序数与极限序数"}
判断下列序数是零序数、后继序数还是非零极限序数：

$$
0, 1, 10, \omega, \omega + 1, \omega + 10, \omega \cdot 2, \omega^2, \omega^\omega.
$$ {numbered=false}
:::

::: solution {fold="closed"}
零序数：$0$；后继序数：$1, 10, \omega + 1, \omega + 10$；非零极限序数：$\omega, \omega \cdot 2, \omega^2, \omega^\omega$。
:::

::: exercise {#ex-sets-105 title="序数运算"}
计算：$1 + \omega$、$\omega + 1$、$5 + \omega + 3$、$\left(\omega + 2\right) + \omega$、$2 \cdot \omega$、$\omega \cdot 2$、$\left(\omega + 1\right) \cdot 2$、$\left(\omega + 1\right) \cdot \omega$。
:::

::: solution {fold="closed"}
$1 + \omega = \omega$；$\omega + 1 = \omega + 1$；$5 + \omega + 3 = \omega + 3$；$\left(\omega + 2\right) + \omega = \omega \cdot 2$；$2 \cdot \omega = \omega$；$\omega \cdot 2 = \omega + \omega$；$\left(\omega + 1\right) \cdot 2 = \omega \cdot 2 + 1$；$\left(\omega + 1\right) \cdot \omega = \omega^2$。
:::

::: exercise {#ex-sets-106 title="基数与序数比较"}
判断下列命题真假：

1. $\omega + 1 = \omega$；
2. $\left\lvert \omega + 1 \right\rvert = \left\lvert \omega \right\rvert$；
3. $1 + \omega = \omega$；
4. $\omega + \omega = \omega$；
5. $\left\lvert \omega + \omega \right\rvert = \aleph_0$；
6. $\omega^2 = \omega \cdot \omega$。
:::

::: solution {fold="closed"}
1. 假。$\omega+1$ 有最大元，$\omega$ 没有。
2. 真。加入一个元素后仍为可数无限集。
3. 真。$1+\omega=\sup_{n<\omega}\left(1+n\right)=\omega$。
4. 假。第一段 $\omega$ 是 $\omega+\omega$ 的真初始段。
5. 真。两段可分别与偶数集和奇数集一一对应。
6. 真。由序数幂的后继递归定义即得。
:::

::: exercise {#ex-sets-107 title="序数的基本性质"}
证明对任意序数 $\alpha, \beta$，三者 $\alpha \in \beta, \alpha = \beta, \beta \in \alpha$ 恰有一成立，并证明 $\alpha \subseteq \beta \iff \alpha \leq \beta$。
:::

::: solution {fold="closed"}
令 $\delta = \alpha \cap \beta$，它仍是序数且是二者的共同初始段。若 $\delta$ 同时为两者的真初始段，则 $\delta \in \alpha$ 且 $\delta \in \beta \Rightarrow \delta \in \delta$ 矛盾，故 $\delta = \alpha$ 或 $\delta = \beta$，由此推出三歧性与 $\alpha \subseteq \beta \Leftrightarrow \alpha \leq \beta$。
:::

::: exercise {#ex-sets-108 title="超限归纳法"}
用超限归纳法证明序数加法对右参数严格单调（$\beta < \gamma \Rightarrow \alpha + \beta < \alpha + \gamma$），并举反例说明对左参数未必严格单调。
:::

::: solution {fold="closed"}
对 $\gamma$ 做超限归纳：后继情形 $\gamma = \delta + 1$，若 $\beta = \delta$ 则 $\alpha + \gamma = \left(\alpha + \delta\right) + 1 > \alpha + \beta$，若 $\beta < \delta$ 由归纳假设得证；极限情形由 $\beta < \beta + 1 < \gamma$ 得 $\alpha + \beta < \alpha + \left(\beta + 1\right) \leq \sup_{\eta < \gamma} \left(\alpha + \eta\right) = \alpha + \gamma$。左参数反例：$1 < 2$ 但 $1 + \omega = 2 + \omega = \omega$。
:::

::: exercise {#ex-sets-109 title="共尾性"}
计算 $\operatorname{cf}\left(0\right)$、$\operatorname{cf}\left(5\right)$、$\operatorname{cf}\left(\omega\right)$、$\operatorname{cf}\left(\omega + 1\right)$、$\operatorname{cf}\left(\omega^2\right)$、$\operatorname{cf}\left(\omega_1\right)$ 与 $\operatorname{cf}\left(\aleph_\omega\right)$，并判断 $\aleph_\omega$ 是正则基数还是奇异基数。
:::

::: solution {fold="closed"}
以下在 ZFC 中计算。子集 $D\subseteq\alpha$ 共尾，指每个 $\xi<\alpha$ 都有某个 $\eta\in D$ 满足 $\xi\leq\eta$。

- 空集在 $0$ 中共尾，故 $\operatorname{cf}(0)=0$。后继序数有最大元素，该元素单独构成共尾集，故 $5$ 和 $\omega+1$ 的共尾度均为 $1$。
- 非零极限序数中，非空有限集有最大元，不可能共尾。$\omega$ 中的自然数列、$\omega^2$ 中的 $(\omega\cdot n)_{n<\omega}$ 各自共尾，故两者的共尾度均为 $\omega$。
- 任一可数集 $D\subseteq\omega_1$ 都有严格上界 $\bigcup_{\xi\in D}(\xi+1)$。这是可数多个可数序数的并，仍小于 $\omega_1$，故 $\operatorname{cf}(\omega_1)=\omega_1$。
- 由极限指标处的定义，$\aleph_\omega=\sup_{n<\omega}\aleph_n$。这给出可数共尾序列，所以 $\operatorname{cf}(\aleph_\omega)=\aleph_0<\aleph_\omega$，它是奇异基数。
:::

::: exercise {#ex-sets-110 title="康托尔标准形"}
将以下序数化简为康托尔标准形（注意序数乘法一般不可交换）：

1. $\left(\omega^2 + \omega \cdot 3 + 4\right) + \omega$；
2. $\left(\omega^2 + \omega \cdot 2 + 5\right) + \omega^2$；
3. $\left(\omega + 3\right) \cdot \omega$；
4. $\left(\omega^2 + \omega + 1\right) \cdot 2$。
:::

::: solution {fold="closed"}
1. $\omega^2 + \omega \cdot 4$；
2. $\omega^2 \cdot 2$；
3. $\omega^2$；
4. $\omega^2 \cdot 2 + \omega + 1$。

（加上更高次 $\omega$ 幂时，左侧低次项会被吸收。）
:::

### 公理化集合论与选择公理

::: exercise {#ex-sets-111 title="罗素悖论"}
假设存在集合 $R = \left\{x \mid x \notin x\right\}$，证明 $R \in R \iff R \notin R$，并解释为何分离公理模式不会产生同样矛盾。
:::

::: solution {fold="closed"}
由定义立得 $R \in R \Leftrightarrow R \notin R$ 矛盾，故 $R$ 不是集合。分离公理仅允许在已有集合 $A$ 上构造 $R_A = \left\{x \in A \mid x \notin x\right\}$，此时 $R_A \in R_A \Leftrightarrow R_A \in A \land R_A \notin R_A$ 仅推出 $R_A \notin A$，不生矛盾。
:::

::: exercise {#ex-sets-112 title="公理与集合构造"}
说明以下构造分别主要由哪些 ZF 公理保证：$\left\{a, b\right\}$、$\displaystyle \bigcup A$、$\mathcal{P}\left(A\right)$、$\left\{x \in A \mid x \notin x\right\}$、$\left\{F\left(x\right) \mid x \in A\right\}$ 以及 $\NN$。
:::

::: solution {fold="closed"}
$\left\{a, b\right\}$：配对公理；$\displaystyle \bigcup A$：并集公理；$\mathcal{P}\left(A\right)$：幂集公理；$\left\{x \in A \mid x \notin x\right\}$：分离公理模式；$\left\{F\left(x\right) \mid x \in A\right\}$：替换公理模式；$\NN$：无穷公理（结合分离等公理）。
:::

::: exercise {#ex-sets-113 title="外延公理与空集"}
利用外延公理证明：

1. 空集唯一；
2. $\left\{a\right\} = \left\{b\right\} \Rightarrow a = b$；
3. $\left(A \subseteq B \land B \subseteq A\right) \iff A = B$。
:::

::: solution {fold="closed"}
任意两空集皆无元素，由外延公理相等；若 $\left\{a\right\} = \left\{b\right\}$，则 $a \in \left\{b\right\} \Rightarrow a = b$；双向包含即元素完全相同，由外延公理得 $A = B$。
:::

::: exercise {#ex-sets-114 title="有序对的集合论构造"}
采用库拉托夫斯基定义 $\left(a, b\right) = \left\{\left\{a\right\}, \left\{a, b\right\}\right\}$，严格证明 $\left(a, b\right) = \left(c, d\right) \iff a = c \land b = d$（特别注意 $a = b$ 或 $c = d$ 的情形）。
:::

::: solution {fold="closed"}
恒有 $\displaystyle \bigcap \left(a, b\right) = \left\{a\right\}$（即使 $a = b$ 亦成立）且 $\displaystyle \bigcup \left(a, b\right) = \left\{a, b\right\}$。若 $\left(a, b\right) = \left(c, d\right)$，取交得 $\left\{a\right\} = \left\{c\right\} \Rightarrow a = c$，取并得 $\left\{a, b\right\} = \left\{a, d\right\}$：若 $b = a$ 则右边亦为单元素集故 $d = a = b$；若 $b \neq a$ 则必 $b = d$。反方向显然。
:::

::: exercise {#ex-sets-115 title="不存在包含所有集合的集合"}
分别使用：(1) 罗素式分离构造；(2) 康托尔定理，证明不存在包含所有集合的集合 $U$。
:::

::: solution {fold="closed"}
1. 若存在全集 $U$，由分离公理构造 $R = \left\{x \in U \mid x \notin x\right\}$，因 $R \in U$ 重现罗素悖论；
2. 若 $U$ 含一切集合则 $\mathcal{P}\left(U\right) \subseteq U \Rightarrow \left\lvert \mathcal{P}\left(U\right) \right\rvert \leq \left\lvert U \right\rvert$，与康托尔定理矛盾。
:::

::: exercise {#ex-sets-116 title="选择函数"}
对 $A_n = \left\{n, n + 1, n + 2\right\}$（$n \in \NN$），构造至少三种不同的选择函数，解释为何此处无须完整选择公理，并说明一般无限集合族与此例的区别。
:::

::: solution {fold="closed"}
可取 $f_j\left(n\right)=n+j$，其中 $j=0,1,2$。三者均由同一条算术规则给出。一般情形下，选择公理断言任意一族**各自非空**的集合有选择函数。仅假设集合族本身非空并不充分，例如 $\left\{\emptyset\right\}$ 就没有选择函数。
:::

::: exercise {#ex-sets-117 title="选择公理与满射"}
证明在 ZF 中，“选择公理成立”与“每个满射都存在右逆”相互等价。
:::

::: solution {fold="closed"}
AC $\Rightarrow$ 满射有右逆见@ref(ex-sets-58)。反之设 $\left\{A_i\right\}_{i \in I}$ 为一族非空集合，作不交并 $D = \bigsqcup_{i \in I} A_i$ 与满射投影 $p\left(i, a\right) = i$。由题设存在右逆 $h \colon I \to D$ 使 $p \circ h = \operatorname{id}_I$，于是 $h\left(i\right) = \left(i, a_i\right)$（$a_i \in A_i$），令 $f\left(i\right) = a_i$ 即得选择函数。
:::

::: exercise {#ex-sets-118 title="佐恩引理应用"}
利用佐恩引理证明任意向量空间都存在一组哈梅尔基（要求：构造偏序集、证明每条链有上界、由极大性推出张成整个空间）。
:::

::: solution {fold="closed"}
令 $\mathcal{L} = \left\{S \subseteq V \mid S \text{线性无关}\right\}$ 按包含成偏序。任意链 $\mathcal{C} \subseteq \mathcal{L}$ 之并 $\displaystyle S_* = \bigcup \mathcal{C}$ 仍线性无关（任意有限向量皆落于链中某一成员），故有上界。由佐恩引理存在极大元 $B$；若 $\Span\left(B\right) \neq V$，取 $v \notin \Span\left(B\right)$ 得更大线性无关集 $B \cup \left\{v\right\}$，矛盾，故 $B$ 为基。
:::

::: exercise {#ex-sets-119 title="累积层级"}
已知 $V_0 = \emptyset, V_{n+1} = \mathcal{P}\left(V_n\right)$，写出 $V_0, V_1, V_2, V_3$，计算 $\left\lvert V_4 \right\rvert, \left\lvert V_5 \right\rvert, \left\lvert V_6 \right\rvert$ 并说明累积层级的增长速度。
:::

::: solution {fold="closed"}
$V_0 = \emptyset, V_1 = \left\{\emptyset\right\}, V_2 = \left\{\emptyset, \left\{\emptyset\right\}\right\}, V_3 = \mathcal{P}\left(V_2\right)$（见@ref(ex-sets-6)）。基数按 $\left\lvert V_{n+1} \right\rvert = 2^{\left\lvert V_n \right\rvert}$ 超指数（迭代指数塔）增长：$\left\lvert V_0 \right\rvert = 0, \left\lvert V_1 \right\rvert = 1, \left\lvert V_2 \right\rvert = 2, \left\lvert V_3 \right\rvert = 4, \left\lvert V_4 \right\rvert = 16, \left\lvert V_5 \right\rvert = 2^{16} = 65536, \left\lvert V_6 \right\rvert = 2^{65536}$。
:::

::: exercise {#ex-sets-120 title="集合的秩"}
计算 $\operatorname{rank}\left(\emptyset\right)$、$\operatorname{rank}\left(\left\{\emptyset\right\}\right)$、$\operatorname{rank}\left(\left\{\left\{\emptyset\right\}\right\}\right)$、$\operatorname{rank}\left(5\right)$、$\operatorname{rank}\left(\omega\right)$、$\operatorname{rank}\left(\left\{\omega\right\}\right)$，并证明 $\operatorname{rank}\left(\mathcal{P}\left(A\right)\right) = \operatorname{rank}\left(A\right) + 1$。
:::

::: solution {fold="closed"}
依次为 $0, 1, 2, 5, \omega, \omega + 1$。对任意 $B \subseteq A$ 有 $\operatorname{rank}\left(B\right) \leq \operatorname{rank}\left(A\right)$，又 $A \in \mathcal{P}\left(A\right)$，故 $\operatorname{rank}\left(\mathcal{P}\left(A\right)\right) = \sup_{B \subseteq A} \left(\operatorname{rank}\left(B\right) + 1\right) = \operatorname{rank}\left(A\right) + 1$。
:::

### 高等集合论

::: exercise {#ex-sets-121 title="连续统假设"}
从阿列夫数、自然数幂集与实数子集的可能基数三个角度写出连续统假设（CH）的三种等价表述，并解释 CH 不成立意味着什么。
:::

::: solution {fold="closed"}
等价表述：

1. $2^{\aleph_0} = \aleph_1$；
2. $\left\lvert \mathcal{P}\left(\NN\right) \right\rvert = \aleph_1$；
3. 任意不可数实数子集 $A \subseteq \RR$ 均满足 $\left\lvert A \right\rvert = \left\lvert \RR \right\rvert$。

CH 不成立意味着 $\aleph_0 < \aleph_1 < \mathfrak{c}$，即 $\NN$ 与 $\RR$ 之间存在中间势。
:::

::: exercise {#ex-sets-122 title="独立性与一致性"}
判断以下说法正误并解释理由：

1. CH 已被证明错误；
2. CH 独立于 ZFC 意味着 CH 无真值；
3. 若 ZFC 相容则 ZFC+CH 相容；
4. 若 ZFC 相容则 ZFC+$\neg \operatorname{CH}$ 相容；
5. 若 ZFC 相容则 ZFC 可证自身一致；
6. 一阶逻辑完备性定理与哥德尔不完备定理矛盾。
:::

::: solution {fold="closed"}
1. 错。若 ZFC 相容，则在 ZFC 中不能证明 $\neg\mathrm{CH}$，也不能证明 $\mathrm{CH}$。
2. 错。独立性涉及公理能推出什么。在每个固定的 ZFC 模型中，CH 仍有确定的真值。
3. 对。哥德尔的可构造宇宙给出相对相容性结果，甚至可将 CH 加强为广义连续统假设。
4. 对。科恩利用迫使法证明了加入 $\neg\mathrm{CH}$ 的相对相容性。
5. 错。按通常的算术化方式表达相容性时，哥德尔第二不完备定理表明，相容的 ZFC 不能证明自身的相容性。
6. 错。一阶逻辑完备性定理说，若一个句子在某理论的全部模型中成立，就能从该理论形式地推出它。不完备定理说，满足适当条件的相容、可有效公理化且足以表达算术的理论中，存在既不能证明又不能否证的句子。由完备性，这样的句子在该理论的不同模型中可以有不同真值。
:::

::: exercise {#ex-sets-123 title="可构造宇宙"}
比较 $V_{\alpha+1} = \mathcal{P}\left(V_\alpha\right)$ 与 $L_{\alpha+1} = \operatorname{Def}\left(L_\alpha\right)$。证明对所有有限自然数 $n$ 有 $L_n = V_n$，并解释为何不能直接推广到任意无限序数。
:::

::: solution {fold="closed"}
$L_0=V_0=\emptyset$。若 $L_n=V_n$，则因 $V_n$ 有限，每个非空子集 $\{a_1,\dots,a_k\}$ 都可用带参数公式 $x=a_1\lor\cdots\lor x=a_k$ 定义。空集用 $x\ne x$ 定义。因此 $\operatorname{Def}(L_n)=\mathcal P(V_n)$，即 $L_{n+1}=V_{n+1}$。

在第一个极限层取并仍有 $L_\omega=V_\omega$。这一层是可数无限集，因为各有限层均有限，且每个自然数都出现在某一层。有限长公式只有可数多个，从该层选取的有限参数元组也只有可数多个，故 $L_{\omega+1}$ 至多可数。但 $V_{\omega+1}=\mathcal P(V_\omega)$ 不可数。因此两者在 $\omega+1$ 层已经不同。
:::

::: exercise {#ex-sets-124 title="迫使法的初步构造"}
考察偏序集 $\PP = \left\{p \colon F \to \left\{0, 1\right\} \mid F \subseteq \NN \text{有限}\right\}$，序关系定义为 $p \leq q \iff p \supseteq q$。证明：

1. $\left(\PP, \leq\right)$ 是偏序集；
2. $\PP$ 可数；
3. 对每个 $n \in \NN$，$D_n = \left\{p \in \PP \mid n \in \operatorname{dom}\left(p\right)\right\}$ 是稠密集；
4. 若泛型滤子 $G$ 与所有 $D_n$ 相交，则 $\displaystyle \bigcup G \colon \NN \to \left\{0, 1\right\}$ 是完整的无限二进制序列；
5. 对原模型中任意二进制序列 $r$，构造稠密集使泛型序列必不同于 $r$。
:::

::: solution {fold="closed"}
1. 偏序来自函数图像的反向包含；
2. 自然数集的有限子集全体可数，且每个有限定义域上只有有限个二值函数，故 $\PP$ 可数；
3. 若 $n \notin \operatorname{dom}\left(p\right)$，令 $q = p \cup \left\{\left(n, 0\right)\right\} \leq p$ 则 $q \in D_n$，故 $D_n$ 稠密；
4. 滤子相容性保证单值性，与所有 $D_n$ 相交保证定义域为整个 $\NN$；
5. 令 $D_r$ 为所有在至少一个已定义位置与 $r$ 不同的条件组成的集合。给定有限条件 $p$，取 $n\notin\operatorname{dom}\left(p\right)$，将 $p$ 扩张为 $q$，使 $q\left(n\right)=1-r\left(n\right)$。此时 $q\le p$ 且 $q\in D_r$，故 $D_r$ 稠密。若 $G$ 与 $D_r$ 相交，则 $\bigcup G$ 保留该交集中条件与 $r$ 不同的位，因而不等于 $r$。
:::

::: exercise {#ex-sets-125 title="不可达基数"}
写出强不可达基数 $\kappa$ 的定义，证明 $\forall \lambda < \kappa, \lambda^+ < \kappa$，解释为何 $\aleph_1$ 不是强不可达基数，并思考大基数之“大”与普通大小比较的区别。
:::

::: solution {fold="closed"}
强不可达基数要求 $\kappa > \aleph_0$、$\operatorname{cf}\left(\kappa\right) = \kappa$ 且 $\forall \lambda < \kappa, 2^\lambda < \kappa$。由康托尔定理 $\lambda^+ \leq 2^\lambda < \kappa$，故 $\kappa$ 非后继基数。因 $2^{\aleph_0} \geq \aleph_1$，$\aleph_1$ 不满足强极限条件。大基数之“大”在于结构反射与闭合强度，而非单纯序号更大。
:::

::: exercise {#ex-sets-126 title="闭无界集（Club Set）"}
在 $\omega_1$ 上，证明非零极限序数集合 $C = \left\{\alpha < \omega_1 \mid \alpha \text{为非零极限序数}\right\}$ 是闭无界集（闭性指包含其在 $\omega_1$ 以下的全部非零极限点）。
:::

::: solution {fold="closed"}
对任意 $\beta < \omega_1$，取 $\alpha = \beta + \omega < \omega_1$ 为大于 $\beta$ 的非零极限序数，故无界；任何非零极限点皆非后继序数，故 $C$ 包含其在 $\omega_1$ 下的所有非零极限点，从而闭。
:::

::: exercise {#ex-sets-127 title="驻定集（Stationary Set）"}
设 $S \subseteq \omega_1$ 是驻定集。证明：

1. $S$ 无界；
2. $S$ 不可数；
3. 对任意闭无界集 $C \subseteq \omega_1$，$S \cap C$ 仍是驻定集（提示：先证两个闭无界集之交仍为闭无界集）。
:::

::: solution {fold="closed"}
1. 若 $S$ 有上界 $\beta<\omega_1$，则尾区间 $[\beta+1,\omega_1)$ 闭且无界，却与 $S$ 不交，矛盾。
2. 由 @ref(ex-sets-109)，每个可数子集都在 $\omega_1$ 中有界。由第 1 问，$S$ 不可数。
3. 任取闭无界集 $D\subseteq\omega_1$。$C\cap D$ 的每个非零极限点也是两者的极限点，故交集闭。为证无界，给定 $\beta<\omega_1$，利用两者无界交替选取
   $\beta<c_0<d_0<c_1<d_1<\cdots$，其中 $c_n\in C$、$d_n\in D$。两列有共同上确界 $\delta$，由第 2 问所用的共尾度结论，$\delta<\omega_1$。两列均严格递增，故 $\delta$ 是两者的极限点，从而 $\delta\in C\cap D$ 且 $\delta>\beta$。于是 $C\cap D$ 闭无界，驻定性给出 $(S\cap C)\cap D\ne\emptyset$。由 $D$ 的任意性，$S\cap C$ 驻定。
:::

::: exercise {#ex-sets-128 title="无限 Ramsey 定理"}
将 $\NN$ 的所有二元子集染成红、蓝两色，证明存在无限子集 $H \subseteq \NN$ 使 $H$ 的所有二元子集同色（即 $\omega \to \left(\omega\right)_2^2$）。
:::

::: solution {fold="closed"}
令 $M_{-1}=\NN$。第 $k$ 步取 $a_k=\min M_{k-1}$，把 $M_{k-1}\setminus\{a_k\}$ 中的元素 $b$ 按 $\{a_k,b\}$ 的颜色分为两类。至少一类无限，取这样的一类为 $M_k$，记对应颜色为 $c_k$。这样 $a_{k+1}>a_k$，且 $M_k\subseteq M_{k-1}$。

在颜色列中至少有一种颜色 $c$ 出现无穷多次。令 $H=\{a_i\mid c_i=c\}$。任取其中两点 $a_i,a_j$，设 $i<j$。由于 $a_j\in M_{j-1}\subseteq M_i$，这对点的颜色正是 $c_i=c$。故 $H$ 是无限单色集。
:::

::: exercise {#ex-sets-129 title="博雷尔层级"}
证明 $\QQ \in \boldsymbol{\Sigma}_2^0 = F_\sigma$ 与 $\RR \setminus \QQ \in \boldsymbol{\Pi}_2^0 = G_\delta$，并利用贝尔纲定理证明 $\QQ$ 不是 $G_\delta$ 集。
:::

::: solution {fold="closed"}
$\QQ=\bigcup_{q\in\QQ}\{q\}$ 是可数个闭集的并，故为 $F_\sigma$ 集。取补得 $\RR\setminus\QQ=\bigcap_{q\in\QQ}(\RR\setminus\{q\})$，故为 $G_\delta$ 集。

若还有 $\QQ=\bigcap_{n=1}^\infty U_n$，其中每个 $U_n$ 都开，则每个 $U_n$ 因包含稠密集 $\QQ$ 而稠密。每个 $\RR\setminus\{q\}$ 也开且稠密。实数空间完备，贝尔纲定理保证这两列开集合在一起的交集稠密。然而该交集等于 $\QQ\cap(\RR\setminus\QQ)=\emptyset$，矛盾。
:::

::: exercise {#ex-sets-130 title="无限博弈与决定性"}
两名玩家交替选择自然数形成 $x = \left(x_0, x_1, x_2, \dots\right)$（玩家 I 选偶数下标，玩家 II 选奇数下标），$x \in A_i$ 时玩家 I 胜。分别确定下列目标集下哪方有必胜策略：

1. $A_1 = \left\{x \mid x_0 = 0\right\}$；
2. $A_2 = \left\{x \mid x_1 = 0\right\}$；
3. $A_3 = \left\{x \mid x_n = 0 \text{对无穷多个} n \text{成立}\right\}$；
4. $A_4 = \left\{x \mid x_n = 0 \text{从某项起恒成立}\right\}$。
:::

::: solution {fold="closed"}
$A_1$：玩家 I（首步选 $0$）；$A_2$：玩家 II（第二步选非零）；$A_3$：玩家 I（每步选 $0$）；$A_4$：玩家 II（每步选非零）。四者皆有显式策略，无须完整 AD。
:::

### 特殊集合、拓扑、凸集与模糊集合

::: exercise {#ex-sets-131 title="康托尔集构造"}
从 $C_0 = \left[0, 1\right]$ 出发，每次删除各剩余区间中间的开三分之一。写出 $C_1, C_2, C_3$，并求第 $n$ 步后：

1. 剩余区间数；
2. 单个区间长；
3. 剩余总长；
4. 已删除总长。
:::

::: solution {fold="closed"}
$C_1 = \left[0, 1/3\right] \cup \left[2/3, 1\right]$；$C_2 = \left[0, 1/9\right] \cup \left[2/9, 3/9\right] \cup \left[6/9, 7/9\right] \cup \left[8/9, 1\right]$；$C_3$ 为 $8$ 个长为 $1/27$ 的闭区间之并：$\left[0, 1/27\right] \cup \left[2/27, 3/27\right] \cup \left[6/27, 7/27\right] \cup \left[8/27, 9/27\right] \cup \left[18/27, 19/27\right] \cup \left[20/27, 21/27\right] \cup \left[24/27, 25/27\right] \cup \left[26/27, 1\right]$。第 $n$ 步：剩余区间数 $2^n$、单长 $3^{-n}$、总长 $\left(2/3\right)^n$、已删总长 $1 - \left(2/3\right)^n$。
:::

::: exercise {#ex-sets-132 title="康托尔集的基数与测度"}
对康托尔集 $\displaystyle C = \bigcap_{n=0}^\infty C_n$，证明 $\mu\left(C\right) = 0$ 且 $\left\lvert C \right\rvert = \mathfrak{c}$，并利用自相似关系求其豪斯多夫维数。
:::

::: solution {fold="closed"}
**测度。** 记 $\mu$ 为勒贝格测度。由 $C\subseteq C_n$ 得 $0\leq\mu(C)\leq(2/3)^n$，令 $n\to\infty$ 即得 $\mu(C)=0$。

**基数。** 用 $a_n=0,1$ 分别记录第 $n$ 步保留的两个子区间中选左边还是右边。嵌套闭区间的长度 $3^{-n}$ 趋于零，交集恰有一点，其坐标为

$$
x=\sum_{n=1}^{\infty}\frac{2a_n}{3^n}.
$$ {numbered=false}

两个选择序列首次不同时就进入两个不相交的闭区间，故不会得到同一点。反之，每个 $x\in C$ 在每一层恰落入一个保留区间，因而确定唯一的选择序列。这给出双射，故 $|C|=2^{\aleph_0}=\mathfrak c$。

**维数。** 令 $S_0(x)=x/3$，$S_1(x)=(x+2)/3$。由构造有 $C=S_0(C)\cup S_1(C)$。两个相似映射把开集 $(0,1)$ 分别映入互不相交的 $(0,1/3)$ 和 $(2/3,1)$，满足开集条件。由满足开集条件的自相似集维数定理，豪斯多夫维数 $d$ 满足

$$
2\left(\frac13\right)^d=1,\qquad
d=\frac{\ln 2}{\ln 3}\approx0.63093.
$$ {numbered=false}
:::

::: exercise {#ex-sets-133 title="维塔利不可测集"}
在 $\left[0, 1\right]$ 上定义 $x \sim y \iff x - y \in \QQ$，用选择公理每类取一代表得集合 $V$。证明平移族 $\left\{V + q \mid q \in \QQ \cap \left[-1, 1\right]\right\}$ 两两不相交，满足 $\displaystyle \left[0, 1\right] \subseteq \bigcup_{q \in \QQ \cap \left[-1, 1\right]} \left(V + q\right) \subseteq \left[-1, 2\right]$，并据此证明 $V$ 不可测（这里的可测性指勒贝格可测性）。
:::

::: solution {fold="closed"}
有理数加减封闭保证等价关系。若 $v_1 + q_1 = v_2 + q_2$，则 $v_1 - v_2 \in \QQ \Rightarrow v_1 = v_2$ 且 $q_1 = q_2$，故平移族两两不交。每个 $x \in \left[0, 1\right]$ 与其类代表 $v \in \left[0, 1\right]$ 相差某 $q \in \QQ \cap \left[-1, 1\right]$，故 $\displaystyle \left[0, 1\right] \subseteq \bigcup_q \left(V + q\right) \subseteq \left[-1, 2\right]$。若 $V$ 可测且 $\mu\left(V\right) = m$，则 $\displaystyle \mu\left(\bigcup_q \left(V + q\right)\right) = \sum_q m$ 为 $0$（$m = 0$）或 $+\infty$（$m > 0$），均与测度介于 $1$ 和 $3$ 之间矛盾。
:::

::: exercise {#ex-sets-134 title="内部、闭包与边界"}
在 $\RR$ 的通常拓扑中，分别求 $A = \left(0, 1\right]$、$B = \QQ$、$C = \left\{1/n \mid n \in \NN^+\right\}$ 与 $D = \ZZ$ 的内部、闭包、边界和聚点集合。
:::

::: solution {fold="closed"}
$A$: 内部 $\left(0, 1\right)$、闭包 $\left[0, 1\right]$、边界 $\left\{0, 1\right\}$、聚点 $\left[0, 1\right]$；$B$: 内部 $\emptyset$、闭包 $\RR$、边界 $\RR$、聚点 $\RR$；$C$: 内部 $\emptyset$、闭包 $C \cup \left\{0\right\}$、边界 $C \cup \left\{0\right\}$、聚点 $\left\{0\right\}$；$D$: 内部 $\emptyset$、闭包 $\ZZ$、边界 $\ZZ$、聚点 $\emptyset$。
:::

::: exercise {#ex-sets-135 title="拓扑空间判断"}
设 $X = \left\{a, b, c\right\}$，判断 $\mathcal{T}_1 = \left\{\emptyset, X\right\}$、$\mathcal{T}_2 = \mathcal{P}\left(X\right)$、$\mathcal{T}_3 = \left\{\emptyset, \left\{a\right\}, \left\{a, b\right\}, X\right\}$、$\mathcal{T}_4 = \left\{\emptyset, \left\{a\right\}, \left\{b\right\}, X\right\}$ 是否为拓扑，对错误者指出违反的公理。
:::

::: solution {fold="closed"}
$\mathcal{T}_1$（平凡拓扑）、$\mathcal{T}_2$（离散拓扑）、$\mathcal{T}_3$ 均为拓扑；$\mathcal{T}_4$ 不是拓扑，因 $\left\{a\right\} \cup \left\{b\right\} = \left\{a, b\right\} \notin \mathcal{T}_4$。
:::

::: exercise {#ex-sets-136 title="凸集判断"}
判断以下集合是否为凸集并证明或举反例：

$$
C_1 = \left\{\left(x, y\right) \in \RR^2 \mid x + y \leq 1\right\}, \quad C_2 = \left\{\left(x, y\right) \in \RR^2 \mid x^2 + y^2 \leq 1\right\},
$$ {numbered=false}

$$
\begin{aligned}
C_3 &= \left\{\left(x, y\right) \in \RR^2 \mid x^2 + y^2 = 1\right\}, \\
C_4 &= \left\{\left(x, y\right) \in \RR^2 \mid x y \geq 0\right\}, \\
C_5 &= \left\{x \in \RR \mid \left\lvert x \right\rvert \geq 1\right\}.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
$C_1$（线性不等式保持凸组合）与 $C_2$（三角不等式 $\left\lVert \lambda x + \left(1 - \lambda\right) y \right\rVert \leq 1$）是凸集。$C_3, C_4, C_5$ 非凸，反例中点依次为：$\left(1, 0\right)$ 与 $\left(-1, 0\right)$ 的中点 $\left(0, 0\right)$；$\left(2, 1\right)$ 与 $\left(-1, -2\right)$ 的中点 $\left(0.5, -0.5\right)$；$-1$ 与 $1$ 的中点 $0$。
:::

::: exercise {#ex-sets-137 title="凸包与仿射包"}
给定点集 $A = \left\{\left(0, 0\right), \left(2, 0\right), \left(0, 2\right)\right\}$，求 $\operatorname{conv}\left(A\right)$ 与 $\operatorname{aff}\left(A\right)$，并判断 $\left(0.5, 0.5\right)$、$\left(1, 1\right)$、$\left(2, 2\right)$、$\left(-1, 0\right)$ 是否属于 $\operatorname{conv}\left(A\right)$。
:::

::: solution {fold="closed"}
$\operatorname{conv}\left(A\right) = \left\{\left(x, y\right) \mid x \geq 0, y \geq 0, x + y \leq 2\right\}$；因三点不共线，$\operatorname{aff}\left(A\right) = \RR^2$。$\left(0.5, 0.5\right)$ 与 $\left(1, 1\right)$ 属于凸包，$\left(2, 2\right)$ 与 $\left(-1, 0\right)$ 不属于。
:::

::: exercise {#ex-sets-138 title="闵可夫斯基和"}
设 $A = \left[-1, 2\right], B = \left[3, 5\right]$，求 $A + B$、$A + \left(-B\right)$、$2A$、$-3B$；再设 $C = \left[0, 1\right]^2, D = \left[0, 2\right]^2$，求 $C + D$，并证明两个凸集的闵可夫斯基和仍是凸集。
:::

::: solution {fold="closed"}
$A + B = \left[2, 7\right]$，$A + \left(-B\right) = \left[-6, -1\right]$，$2A = \left[-2, 4\right]$，$-3B = \left[-15, -9\right]$，$C + D = \left[0, 3\right]^2$。若 $x = a_1 + b_1, y = a_2 + b_2 \in A + B$，则 $\lambda x + \left(1 - \lambda\right) y = \left(\lambda a_1 + \left(1 - \lambda\right) a_2\right) + \left(\lambda b_1 + \left(1 - \lambda\right) b_2\right) \in A + B$，故两凸集之闵可夫斯基和仍为凸集。
:::

::: exercise {#ex-sets-139 title="模糊集合"}
在 $X = \left\{x_1, x_2, x_3, x_4\right\}$ 上，两个模糊集合的隶属度为：
$\mu_A = \left(0.2, 0.5, 0.8, 1.0\right)$，$\mu_B = \left(0.7, 0.4, 0.6, 0.1\right)$。
采用 min-max 运算求 $A \cap B$、$A \cup B$、$A^c$ 及 $A$ 的 $0.6$-截集 $A_{0.6} = \left\{x \in X \mid \mu_A\left(x\right) \geq 0.6\right\}$。
:::

::: solution {fold="closed"}
$\mu_{A \cap B} = \left(0.2, 0.4, 0.6, 0.1\right)$；$\mu_{A \cup B} = \left(0.7, 0.5, 0.8, 1.0\right)$；$\mu_{A^c} = \left(0.8, 0.5, 0.2, 0.0\right)$；$A_{0.6} = \left\{x_3, x_4\right\}$。
:::

::: exercise {#ex-sets-140 title="粗糙集"}
设 $U = \left\{1, 2, 3, 4, 5, 6, 7, 8\right\}$，划分为 $U / R = \left\{\left\{1, 2\right\}, \left\{3, 4, 5\right\}, \left\{6\right\}, \left\{7, 8\right\}\right\}$，目标集 $A = \left\{1, 2, 3, 4, 6, 7\right\}$。求下近似 $\underline{R}\left(A\right)$、上近似 $\overline{R}\left(A\right)$、边界区域 $\operatorname{BN}_R\left(A\right)$ 与近似精度 $\alpha_R\left(A\right) = \left\lvert \underline{R}\left(A\right) \right\rvert / \left\lvert \overline{R}\left(A\right) \right\rvert$。
:::

::: solution {fold="closed"}
$\underline{R}\left(A\right) = \left\{1, 2, 6\right\}$，$\overline{R}\left(A\right) = U$，$\operatorname{BN}_R\left(A\right) = \left\{3, 4, 5, 7, 8\right\}$，$\alpha_R\left(A\right) = 3 / 8 = 0.375$。
:::

### 跨学科综合应用

::: exercise {#ex-sets-141 title="概率论中的事件运算"}
独立抛掷一枚公平硬币三次，写出样本空间 $\Omega$。设 $A =$“恰两次正面”，$B =$“第一次正面”，$C =$“至少一次反面”，求 $A \cap B$、$A \cup B$、$A \triangle B$、$A^c$、$B \cap C$ 及各自概率。
:::

::: solution {fold="closed"}
以 H 表示正面，T 表示反面。样本空间为 $\Omega=\left\{\mathrm H,\mathrm T\right\}^3$。由独立性，每个三字符序列的概率为 $1/8$。事件 $A$ 包含 HHT、HTH、THH，$B$ 包含所有以 H 开头的序列，$C$ 仅排除 HHH。

| 事件 | 样本点 | 概率 |
| --- | --- | --- |
| $A\cap B$ | HHT、HTH | $1/4$ |
| $A\cup B$ | HHH、HHT、HTH、HTT、THH | $5/8$ |
| $A\triangle B$ | HHH、HTT、THH | $3/8$ |
| $A^c$ | HHH、HTT、THT、TTH、TTT | $5/8$ |
| $B\cap C$ | HHT、HTH、HTT | $3/8$ |
:::

::: exercise {#ex-sets-142 title="测度论中的单调连续性"}
设 $\left(X, \mathcal{F}, \mu\right)$ 为测度空间。证明：

1. 若 $A_n \uparrow A$，则 $\mu\left(A_n\right) \uparrow \mu\left(A\right)$；
2. 若 $B_n \downarrow B$ 且 $\mu\left(B_1\right) < +\infty$，则 $\mu\left(B_n\right) \downarrow \mu\left(B\right)$；并构造反例说明若直接删去有限测度条件，结论可能失败。
:::

::: solution {fold="closed"}
令 $D_1 = A_1, D_n = A_n \setminus A_{n-1}$（$n \geq 2$），则 $D_n$ 两两不交且 $A_n = \bigsqcup_{k=1}^n D_k, A = \bigsqcup_{k=1}^\infty D_k$，由可数可加性得 $\displaystyle \lim_{n \to \infty} \mu\left(A_n\right) = \sum_{k=1}^\infty \mu\left(D_k\right) = \mu\left(A\right)$。对递减列令 $C_n = B_1 \setminus B_n \uparrow B_1 \setminus B$，结合 $\mu\left(B_1\right) < +\infty$ 得 $\mu\left(B_n\right) = \mu\left(B_1\right) - \mu\left(C_n\right) \to \mu\left(B\right)$。反例：勒贝格测度下 $B_n = \left[n, +\infty\right)$ 测度恒为 $+\infty$，但交集为空（测度 $0$）。

更一般地，只要存在某个 $m$ 使 $\mu(B_m)<\infty$，从第 $m$ 项开始应用上述证明即可。即使每项测度都无限，等式有时也成立，例如 $B_n=\RR$ 恒定不变。因此反例说明的是一般结论不能无条件成立。
:::

::: exercise {#ex-sets-143 title="博雷尔－坎泰利引理"}
设 $\left\{A_n\right\}$ 为概率空间中的事件列，且 $\displaystyle \sum_{n=1}^\infty \mathbb{P}\left(A_n\right) < +\infty$。证明 $\displaystyle \mathbb{P}\left(\limsup A_n\right) = 0$，并解释其在随机事件发生次数与随机变量收敛中的意义。
:::

::: solution {fold="closed"}
对每个正整数 $n$，无穷多次发生必然意味着第 $n$ 次以后（含第 $n$ 次）至少发生一次。因此由概率的单调性与可数半可加性，

$$
\begin{aligned}
0\leq\mathbb P(\limsup A_n)
&\leq\mathbb P\left(\bigcup_{k=n}^\infty A_k\right)\\
&\leq\sum_{k=n}^\infty\mathbb P(A_k).
\end{aligned}
$$ {numbered=false}

右端是收敛级数的尾和，趋于零。故 $\mathbb P(\limsup A_n)=0$，即几乎必然只有有限多个事件发生。这里不要求事件独立。

**在随机变量收敛中的应用。** 设实随机变量 $X_n,X$ 定义在同一概率空间上。若对每个正整数 $m$ 都有

$$
\sum_{n=1}^\infty \mathbb P\bigl(|X_n-X|\geq 1/m\bigr)<\infty,
$$ {numbered=false}

则固定 $m$ 后，误差至少为 $1/m$ 的事件无穷多次发生的样本点构成零概率集 $E_m$。可数并 $\bigcup_{m=1}^\infty E_m$ 仍为零概率集。

对于并集外的任意样本点 $\omega$ 和任意 $\varepsilon>0$，先选 $m$ 使 $1/m<\varepsilon$。因为 $\omega\notin E_m$，从某项起恒有 $|X_n(\omega)-X(\omega)|<1/m<\varepsilon$。故 $X_n$ 几乎处处收敛到 $X$。
:::

::: exercise {#ex-sets-144 title="随机变量与可测函数"}
设 $\Omega = \left\{1, 2, 3, 4, 5, 6\right\}$，$\mathcal{F} = \left\{\emptyset, \left\{1, 2, 3\right\}, \left\{4, 5, 6\right\}, \Omega\right\}$。定义 $X\left(\omega\right) = 0$（$\omega \in \left\{1, 2, 3\right\}$），$X\left(\omega\right) = 1$（$\omega \in \left\{4, 5, 6\right\}$），以及 $Y\left(\omega\right) = \omega$。判断 $X, Y$ 是否 $\mathcal{F}$-可测，并说明可测性与信息粒度的关系。
:::

::: solution {fold="closed"}
$X$ 是 $\mathcal{F}$-可测的（任意博雷尔集原像只可能是 $\emptyset, \left\{1, 2, 3\right\}, \left\{4, 5, 6\right\}, \Omega \in \mathcal{F}$）；$Y$ 不可测，因 $Y^{-1}\left(\left\{1\right\}\right) = \left\{1\right\} \notin \mathcal{F}$。$\mathcal{F}$ 的原子划分决定了可分辨的信息粒度。
:::

::: exercise {#ex-sets-145 title="随机过程中的 Filtration"}
连续抛掷两次硬币，$\Omega = \left\{\text{HH}, \text{HT}, \text{TH}, \text{TT}\right\}$，$X_1, X_2$ 分别为第一、二次正面的示性函数。写出 $\mathcal{F}_0 = \left\{\emptyset, \Omega\right\}$、$\mathcal{F}_1 = \sigma\left(X_1\right)$、$\mathcal{F}_2 = \sigma\left(X_1, X_2\right)$，验证 $\mathcal{F}_0 \subseteq \mathcal{F}_1 \subseteq \mathcal{F}_2$，并解释其在金融信息积累中的意义。
:::

::: solution {fold="closed"}
$\mathcal{F}_0 = \left\{\emptyset, \Omega\right\}$（1 原子、2 事件）；$\mathcal{F}_1 = \left\{\emptyset, \left\{\text{HH}, \text{HT}\right\}, \left\{\text{TH}, \text{TT}\right\}, \Omega\right\}$（2 原子、4 事件）；$\mathcal{F}_2 = \mathcal{P}\left(\Omega\right)$（4 原子、16 事件），满足 $\mathcal{F}_0 \subsetneq \mathcal{F}_1 \subsetneq \mathcal{F}_2$。随时间推进原子不断细分，刻画市场信息逐步揭示的过程。
:::

::: exercise {#ex-sets-146 title="抽象代数中的商集"}
在 $\ZZ / 5\ZZ$ 中写出全部等价类，计算 $\left[3\right] + \left[4\right]$、$\left[2\right] \cdot \left[4\right]$、$\left[3\right]^2$ 及乘法逆元 $\left[2\right]^{-1}, \left[3\right]^{-1}$，并说明运算结果不依赖代表元选择。
:::

::: solution {fold="closed"}
$\ZZ / 5\ZZ = \left\{\left[0\right], \left[1\right], \left[2\right], \left[3\right], \left[4\right]\right\}$；$\left[3\right] + \left[4\right] = \left[2\right]$，$\left[2\right] \cdot \left[4\right] = \left[3\right]$，$\left[3\right]^2 = \left[4\right]$，$\left[2\right]^{-1} = \left[3\right]$，$\left[3\right]^{-1} = \left[2\right]$（因 $2 \cdot 3 \equiv 1 \pmod{5}$）。若 $a \equiv a', b \equiv b' \pmod{5}$，则 $a + b \equiv a' + b'$ 且 $a b \equiv a' b' \pmod{5}$，故商运算良定义。
:::

::: exercise {#ex-sets-147 title="线性代数中的子空间"}
设 $U = \bigl\{\left(x, y, z\right) \in \RR^3 \mid x + y + z = 0\bigr\}$，$V = \bigl\{\left(x, y, z\right) \in \RR^3 \mid z = 0\bigr\}$。求 $U\cap V$ 与 $U+V$，分别计算这两个空间及 $U$、$V$ 的维数，并判断 $U\cup V$ 是否为子空间。
:::

::: solution {fold="closed"}
$U \cap V = \left\{\left(t, -t, 0\right) \mid t \in \RR\right\}$，$\dim U = 2, \dim V = 2, \dim\left(U \cap V\right) = 1$，$\dim\left(U + V\right) = 2 + 2 - 1 = 3$，故 $U + V = \RR^3$。$U \cup V$ 不是子空间，如 $\left(1, 0, -1\right) \in U$ 与 $\left(1, 0, 0\right) \in V$ 之和 $\left(2, 0, -1\right) \notin U \cup V$。
:::

::: exercise {#ex-sets-148 title="优化理论中的可行域"}
考察线性规划 $\max_{x, y} \left(3x + 2y\right)$，约束为 $x \geq 0, y \geq 0, x + y \leq 4, x \leq 3, y \leq 2$。用集合交集表示可行域 $C$，证明 $C$ 为凸集，求出全部顶点、最优解及最优值。
:::

::: solution {fold="closed"}
在 $\RR^2$ 中，记 $H(a,b,c)=\{(x,y)\mid ax+by\leq c\}$。则

$$
\begin{aligned}
C={}&H(-1,0,0)\cap H(0,-1,0)\\
&\cap H(1,1,4)\cap H(1,0,3)\cap H(0,1,2).
\end{aligned}
$$ {numbered=false}

每个半空间都对凸组合封闭，所以同时满足这五个约束的点的凸组合仍在 $C$ 中。先取矩形 $[0,3]\times[0,2]$，再用 $x+y\leq4$ 截去右上角。直线 $x+y=4$ 与右边、上边分别交于 $(3,1)$ 和 $(2,2)$。加上保留的三个角，全部顶点依次为 $(0,0),(3,0),(3,1),(2,2),(0,2)$。

对任意可行点，将两个约束相加得到

$$
3x+2y=2(x+y)+x\leq 2\cdot4+3=11.
$$ {numbered=false}

等号要求 $x+y=4$ 与 $x=3$ 同时成立。唯一候选点 $(3,1)$ 满足全部约束，故它是唯一最优解，最优值为 $11$。
:::

::: exercise {#ex-sets-149 title="金融风险事件与集合运算"}
设股票、债券、外汇重大亏损事件 $A, B, C$ 的假设概率为 $\mathbb{P}\left(A\right) = 0.20, \mathbb{P}\left(B\right) = 0.15, \mathbb{P}\left(C\right) = 0.10$，$\mathbb{P}\left(A \cap B\right) = 0.06, \mathbb{P}\left(A \cap C\right) = 0.04, \mathbb{P}\left(B \cap C\right) = 0.03, \mathbb{P}\left(A \cap B \cap C\right) = 0.02$。求：

1. 至少一种风险；
2. 三种都不发生；
3. 恰好一种；
4. 至少两种；
5. 条件概率 $\mathbb{P}\left(B \mid A\right)$；
6. 判断 $A, B$ 是否独立。
:::

::: solution {fold="closed"}
1. 至少一种：$0.20 + 0.15 + 0.10 - 0.06 - 0.04 - 0.03 + 0.02 = 0.34$；
2. 三种都不发生：$1 - 0.34 = 0.66$；
3. 恰好两种为 $0.06 + 0.04 + 0.03 - 3\left(0.02\right) = 0.07$，故恰好一种为 $0.34 - 0.07 - 0.02 = 0.25$；
4. 至少两种：$0.07 + 0.02 = 0.09$；
5. $\mathbb{P}\left(B \mid A\right) = 0.06 / 0.20 = 0.3$；
6. $\mathbb{P}\left(A\right) \mathbb{P}\left(B\right) = 0.03 \neq 0.06 = \mathbb{P}\left(A \cap B\right)$，故 $A, B$ 不独立。
:::

::: exercise {#ex-sets-150 title="计算机科学中的 Jaccard 相似度"}
设两用户兴趣标签集为 $A = \left\{\text{数学}, \text{物理}, \text{编程}, \text{金融}\right\}$、$B = \left\{\text{数学}, \text{编程}, \text{统计}, \text{经济学}\right\}$，定义 $J\left(A, B\right) = \left\lvert A \cap B \right\rvert / \left\lvert A \cup B \right\rvert$ 与 $d_J\left(A, B\right) = 1 - J\left(A, B\right)$。求 $J\left(A, B\right)$ 与 $d_J\left(A, B\right)$；证明当有限集 $A,B$ 的并集非空时有 $d_J\left(A, B\right) = \left\lvert A \triangle B \right\rvert / \left\lvert A \cup B \right\rvert$；并在约定 $d_J\left(\emptyset, \emptyset\right) = 0$ 时证明 $d_J$ 是度量（提示：三角不等式可用随机排列与 MinHash 思想证明）。
:::

::: solution {fold="closed"}
$\left\lvert A \cap B \right\rvert = 2, \left\lvert A \cup B \right\rvert = 6$，故 $J\left(A, B\right) = 1/3, d_J\left(A, B\right) = 2/3$。对非空并集 $1 - \left\lvert A \cap B \right\rvert / \left\lvert A \cup B \right\rvert = \left\lvert A \triangle B \right\rvert / \left\lvert A \cup B \right\rvert$，由此立得非负性、同一性与对称性。三角不等式：令 $U = A \cup B \cup C$，在 $U$ 上均匀随机取一个排列，记 $h\left(S\right)$ 为 $S$ 在该排列中首个出现的元素（空集赋一个不属于全集的固定符号，并约定 $J\left(\emptyset,\emptyset\right)=1$），则 $\mathbb{P}\left(h\left(A\right) = h\left(B\right)\right) = J\left(A, B\right)$，故 $d_J\left(A, B\right) = \mathbb{P}\left(h\left(A\right) \neq h\left(B\right)\right)$。由事件包含 $\left\{h\left(A\right) \neq h\left(C\right)\right\} \subseteq \left\{h\left(A\right) \neq h\left(B\right)\right\} \cup \left\{h\left(B\right) \neq h\left(C\right)\right\}$ 及概率次可加性立得 $d_J\left(A, C\right) \leq d_J\left(A, B\right) + d_J\left(B, C\right)$。
:::
