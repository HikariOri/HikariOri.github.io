---
id: ch-prob-exercises
title: "概率论综合习题与参考答案"
---

# 概率论综合习题与参考答案

## 综合习题 {#sec-prob-exercises}

本章收录 120 道概率论综合习题，按十二个专题由浅入深编排，涵盖基础概率论与排列组合、条件概率与贝叶斯定理、随机变量与分布函数、数学期望与协方差、离散与连续分布族、厚尾与极值分布、多元分布与变量变换、矩与特征函数、极限定理与测度论、随机过程与蒙特卡洛方法以及跨学科综合应用。全部习题的参考答案与推导提示默认折叠附于对应习题下方，点击「解答」即可展开核对。除另有说明外，本章沿用正文约定：$\operatorname{Gamma}\left(\alpha, \beta\right)$ 采用形状–速率参数化，几何分布从 $1$ 开始计数，$\mathcal{N}\left(\mu, \sigma^2\right)$ 的第二个参数为方差，未指明底数时 $\log$ 与 $\ln$ 均表示自然对数。

### 基础概率论与排列组合

::: exercise {#ex-prob-1 title="样本空间"}
连续抛掷三次公平硬币，以 $H$ 表示正面、$T$ 表示反面。求：

1. 完整的样本空间 $\Omega$；
2. 恰好出现两次正面的概率；
3. 至少出现一次正面的概率；
4. 三次结果完全相同的概率。
:::

::: solution {fold="closed"}
$\Omega = \left\{\text{HHH}, \text{HHT}, \text{HTH}, \text{THH}, \text{HTT}, \text{THT}, \text{TTH}, \text{TTT}\right\}$；其余概率依次为 $3/8$、$7/8$、$1/4$。
:::

::: exercise {#ex-prob-2 title="随机事件运算"}
掷一次公平的六面骰子，定义 $A = \left\{2, 4, 6\right\}$，$B = \left\{4, 5, 6\right\}$。求 $\mathbb{P}\left(A \cup B\right)$、$\mathbb{P}\left(A \cap B\right)$、$\mathbb{P}\left(A^c\right)$、$\mathbb{P}\left(A \setminus B\right)$，并判断 $A, B$ 是否互斥、是否独立。
:::

::: solution {fold="closed"}
$\mathbb{P}\left(A \cup B\right) = 2/3$，$\mathbb{P}\left(A \cap B\right) = 1/3$，$\mathbb{P}\left(A^c\right) = 1/2$，$\mathbb{P}\left(A \setminus B\right) = 1/6$。两者不互斥（$A \cap B = \left\{4, 6\right\} \neq \emptyset$），也不独立（$\mathbb{P}\left(A \cap B\right) = 1/3 \neq 1/4 = \mathbb{P}\left(A\right)\mathbb{P}\left(B\right)$）。
:::

::: exercise {#ex-prob-3 title="两个骰子"}
同时掷两个相互独立的公平六面骰子，求：

1. 点数之和等于 $7$ 的概率；
2. 点数之和大于 $9$ 的概率；
3. 点数之和等于 $7$ 或者两个骰子点数相同的概率；
4. 两个骰子的点数乘积为偶数的概率。
:::

::: solution {fold="closed"}
依次为 $1/6$、$1/6$、$1/3$、$3/4$。
:::

::: exercise {#ex-prob-4 title="排列计数"}
由数字 $0$ 至 $9$ 构造一个五位数，要求所有数字互不相同。求：

1. 一共有多少个合法五位数；
2. 其中有多少个偶数；
3. 随机均匀选取一个合法五位数，它是偶数的概率是多少。
:::

::: solution {fold="closed"}
合法五位数总数 $9 \times 9 \times 8 \times 7 \times 6 = 27216$；偶数按末位为 $0$（$9 \times 8 \times 7 \times 6 = 3024$）与末位非零（$4 \times 8 \times 8 \times 7 \times 6 = 10752$）相加共 $13776$ 个，概率为 $13776 / 27216 = 41 / 81$。
:::

::: exercise {#ex-prob-5 title="扑克牌组合"}
从一副标准的 $52$ 张扑克牌中，不放回地随机抽取 $5$ 张。求：

1. 恰好有两张 A 的概率；
2. 五张牌均为红桃的概率；
3. 至少出现一张 A 的概率；
4. 恰好有四张相同点数的牌的概率。
:::

::: solution {fold="closed"}
依次为 $\dfrac{\binom{4}{2}\binom{48}{3}}{\binom{52}{5}}$、$\dfrac{\binom{13}{5}}{\binom{52}{5}}$、$1 - \dfrac{\binom{48}{5}}{\binom{52}{5}}$、$\dfrac{13 \times 48}{\binom{52}{5}}$。
:::

::: exercise {#ex-prob-6 title="有放回与无放回抽样"}
袋子中有 $5$ 个红球、$3$ 个蓝球、$2$ 个白球。随机抽取三次，分别在有放回和无放回的情况下计算：

1. 三次均为红球的概率；
2. 恰好出现两个红球的概率；
3. 三个球颜色均不相同的概率；并比较两种抽样方式。
:::

::: solution {fold="closed"}
有放回：$0.125, 0.375, 0.18$；无放回：$1/12, 5/12, 1/4$。无放回抽样会动态改变剩余球比例，引入负相关效应。
:::

::: exercise {#ex-prob-7 title="容斥原理计算"}
已知 $\mathbb{P}\left(A\right) = 0.5$，$\mathbb{P}\left(B\right) = 0.4$，$\mathbb{P}\left(C\right) = 0.3$，$\mathbb{P}\left(A \cap B\right) = 0.2$，$\mathbb{P}\left(A \cap C\right) = 0.15$，$\mathbb{P}\left(B \cap C\right) = 0.1$，$\mathbb{P}\left(A \cap B \cap C\right) = 0.05$。求至少一个事件发生、恰好一个事件发生、恰好两个事件发生以及三个事件均不发生的概率。
:::

::: solution {fold="closed"}
至少一个发生：$0.5 + 0.4 + 0.3 - 0.2 - 0.15 - 0.1 + 0.05 = 0.8$；恰好两个发生：$0.2 + 0.15 + 0.1 - 3 \times 0.05 = 0.3$；恰好一个发生：$0.8 - 0.3 - 0.05 = 0.45$；均不发生：$1 - 0.8 = 0.2$。
:::

::: exercise {#ex-prob-8 title="生日悖论"}
假设一年有 $365$ 天，每个人的生日独立且均匀分布。一个房间中有 $n$ 个人：

1. 推导至少两个人生日相同的概率公式；
2. 当 $n = 23$ 时计算该概率；
3. 至少需要多少个人，才能使该概率超过 $90\%$。
:::

::: solution {fold="closed"}
$\displaystyle P_n = 1 - \prod_{k=0}^{n-1} \frac{365 - k}{365}$；$n = 23$ 时约 $0.5073$；使概率超过 $90\%$ 至少需要 $n = 41$ 人。
:::

::: exercise {#ex-prob-9 title="错位排列"}
有 $n$ 封不同的信和 $n$ 个对应的信封，将每封信随机放入一个不同的信封。

1. 求没有任何一封信放入正确信封的概率；
2. 使用容斥原理推导错位排列数 $D_n$；
3. 证明 $\displaystyle \lim_{n \to \infty} D_n / n! = 1 / \mathrm{e}$。
:::

::: solution {fold="closed"}
由容斥原理 $\displaystyle D_n = \sum_{k=0}^n \left(-1\right)^k \binom{n}{k}\left(n - k\right)!$，故错排概率 $\displaystyle D_n / n! = \sum_{k=0}^n \frac{\left(-1\right)^k}{k!} \to \mathrm{e}^{-1}$。
:::

::: exercise {#ex-prob-10 title="几何概率"}
在单位正方形 $\left[0, 1\right]^2$ 中均匀随机选取一点 $\left(X, Y\right)$，求：

1. $\mathbb{P}\left(X + Y \leq 1\right)$；
2. $\mathbb{P}\left(\left\lvert X - Y \right\rvert \leq 0.2\right)$；
3. $\mathbb{P}\left(X^2 + Y^2 \leq 1\right)$。
:::

::: solution {fold="closed"}
转化为单位正方形面积比，依次为 $1/2$、$1 - \left(1 - 0.2\right)^2 = 0.36$、$\pi / 4$。
:::

### 条件概率、独立性与贝叶斯定理

::: exercise {#ex-prob-11 title="条件概率基础"}
已知 $\mathbb{P}\left(A\right) = 0.6$，$\mathbb{P}\left(B\right) = 0.5$，$\mathbb{P}\left(A \cap B\right) = 0.3$。求 $\mathbb{P}\left(A \mid B\right)$、$\mathbb{P}\left(B \mid A\right)$、$\mathbb{P}\left(A^c \mid B\right)$、$\mathbb{P}\left(A \mid B^c\right)$，并判断两个事件是否独立。
:::

::: solution {fold="closed"}
依次为 $0.6, 0.5, 0.4, 0.6$；因 $\mathbb{P}\left(A \cap B\right) = 0.3 = \mathbb{P}\left(A\right)\mathbb{P}\left(B\right)$，两事件相互独立。
:::

::: exercise {#ex-prob-12 title="概率乘法公式"}
一条生产流水线包含三个依次进行的工序。第一道工序合格的概率为 $0.98$；在第一道合格的条件下，第二道合格的概率为 $0.95$；在前两道均合格的条件下，第三道合格的概率为 $0.97$。求产品通过全部工序以及至少有一道工序不合格的概率。
:::

::: solution {fold="closed"}
全部合格概率 $0.98 \times 0.95 \times 0.97 = 0.90307$；至少一道不合格概率 $1 - 0.90307 = 0.09693$。
:::

::: exercise {#ex-prob-13 title="全概率与后验归因"}
某工厂的三台机器生产同一种产品，产量占比与次品率如表所示：

| **机器** | **产量占比** | **次品率** |
| --- | --- | --- |
| A | $50\%$ | $1\%$ |
| B | $30\%$ | $2\%$ |
| C | $20\%$ | $5\%$ |

  随机抽取一件产品：(1) 求该产品为次品的概率；(2) 已知该产品是次品，求它来自各台机器的概率。
:::

::: solution {fold="closed"}
总次品率 $0.5\left(0.01\right) + 0.3\left(0.02\right) + 0.2\left(0.05\right) = 0.021$；后验概率 $\mathbb{P}\left(A \mid D\right) = 5/21$、$\mathbb{P}\left(B \mid D\right) = 6/21$、$\mathbb{P}\left(C \mid D\right) = 10/21$。
:::

::: exercise {#ex-prob-14 title="疾病筛查贝叶斯推断"}
某种疾病在人群中的患病率为 $1\%$。一种检测方法具有灵敏度 $99\%$ 与特异度 $95\%$。求：

1. 检测结果为阳性的概率；
2. 检测结果为阳性时实际患病的概率；
3. 检测结果为阴性时实际患病的概率。
:::

::: solution {fold="closed"}
阳性概率 $0.0594$；阳性时患病概率 $\bigl(0.01 \times 0.99\bigr)/0.0594 = 1/6 \approx 16.67\%$；阴性时患病概率 $\bigl(0.01 \times 0.01\bigr)/0.9406 \approx 0.0001063$。
:::

::: exercise {#ex-prob-15 title="连续贝叶斯更新"}
在@ref(ex-prob-14) 的基础上，假设两次检测在给定真实患病状态后条件独立。求：

1. 连续两次检测均为阳性时的患病概率；
2. 第一次为阳性、第二次为阴性时的患病概率；
3. 连续 $n$ 次均为阳性时的患病概率公式。
:::

::: solution {fold="closed"}
两次阳性后验患病概率约 $79.8387\%$；一阳一阴约 $0.2101\%$；连续 $n$ 次阳性为

$$
\mathbb{P}\left(D \mid +^n\right) = \frac{0.01\,\left(0.99\right)^n}{0.01\,\left(0.99\right)^n + 0.99\,\left(0.05\right)^n}.
$$ {numbered=false}
:::

::: exercise {#ex-prob-16 title="独立性与互斥性辨析"}
证明或反驳以下命题：

1. 两个互斥事件一定相互独立；
2. 如果 $A, B$ 独立，则 $A^c, B$ 也独立；
3. 如果 $A, B$ 独立，则 $A^c, B^c$ 也独立；
4. 如果 $A$ 与自身独立，则 $\mathbb{P}\left(A\right)$ 只能等于 $0$ 或 $1$。
:::

::: solution {fold="closed"}
1. 错（正概率互斥事件必不独立）；
2. 对，$\mathbb{P}\left(A^c \cap B\right) = \mathbb{P}\left(B\right) - \mathbb{P}\left(A \cap B\right) = \left(1 - \mathbb{P}\left(A\right)\right)\mathbb{P}\left(B\right)$；
3. 对；
4. 对，由 $\mathbb{P}\left(A\right) = \left(\mathbb{P}\left(A\right)\right)^2$ 得 $\mathbb{P}\left(A\right) \in \left\{0, 1\right\}$。
:::

::: exercise {#ex-prob-17 title="两两独立与相互独立"}
抛掷两次公平硬币，定义：$A$ 为第一次出现正面，$B$ 为第二次出现正面，$C$ 为两次结果相同。证明 $A, B, C$ 两两独立，但不相互独立。
:::

::: solution {fold="closed"}
$\mathbb{P}\left(A\right) = \mathbb{P}\left(B\right) = \mathbb{P}\left(C\right) = 1/2$，任意两事件交集概率均为 $1/4$，但 $\mathbb{P}\left(A \cap B \cap C\right) = 1/4 \neq 1/8$，故两两独立但不相互独立。
:::

::: exercise {#ex-prob-18 title="三门问题"}
有三扇门，其中一扇门后有汽车，另外两扇门后是山羊。你随机选择一扇门。知道答案的主持人一定会打开另一扇有山羊的门，并提供换门机会（若有两扇符合条件的门，主持人等概率随机选一扇打开）。求：

1. 不换门的获胜概率；
2. 换门的获胜概率；
3. 将问题推广至 $n$ 扇门、主持人打开 $n - 2$ 扇有山羊的门时的结果。
:::

::: solution {fold="closed"}
不换门获胜概率 $1/3$，换门获胜概率 $2/3$；推广至 $n$ 扇门时分别为 $1/n$ 与 $\left(n - 1\right)/n$。
:::

::: exercise {#ex-prob-19 title="串并联系统可靠性"}
某系统由三个相互独立的组件组成，其正常工作概率分别为 $p_A = 0.95$，$p_B = 0.9$，$p_C = 0.8$。组件 A 与由 B、C 构成的并联系统串联（即系统正常要求 A 正常且 B、C 中至少一个正常）。求：

1. 系统正常工作的概率；
2. 系统故障概率；
3. 已知系统正常工作，求 B 发生故障的概率。
:::

::: solution {fold="closed"}
系统正常概率 $0.95\left(1 - 0.1 \times 0.2\right) = 0.931$，故障概率 $0.069$；已知正常时 B 故障的概率为 $\bigl(0.95 \times 0.1 \times 0.8\bigr)/0.931 \approx 0.08163$。
:::

::: exercise {#ex-prob-20 title="辛普森悖论"}
两种方法 A、B 在两组不同难度的任务中表现如下：

| **任务类型** | **A 成功数 / 总数** | **B 成功数 / 总数** |
| --- | --- | --- |
| 简单任务 | $9 / 10$ | $80 / 100$ |
| 困难任务 | $30 / 100$ | $2 / 10$ |

  计算 A、B 在简单任务、困难任务以及全部任务中的成功率，并解释为什么分组结果和总体结果会出现相反的结论。
:::

::: solution {fold="closed"}
简单任务 A 为 $90\%$、B 为 $80\%$；困难任务 A 为 $30\%$、B 为 $20\%$；总体 A 为 $39/110 \approx 35.45\%$、B 为 $82/110 \approx 74.55\%$。A 在每组均更优，但承担了更高比例的困难任务，混杂变量（任务难度）导致合并统计结论反转。
:::

### 随机变量与概率分布函数

::: exercise {#ex-prob-21 title="离散随机变量与分布函数"}
设随机变量 $X$ 的概率质量函数为：

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- |
| $\mathbb{P}\left(X = x\right)$ | $0.1$ | $0.2$ | $a$ | $0.3$ | $0.15$ |

  求常数 $a$，计算 $\mathbb{P}\left(X \geq 2\right)$ 与 $\mathbb{P}\left(1 \leq X \leq 3\right)$，并写出完整的 CDF。
:::

::: solution {fold="closed"}
$a = 0.25$，$\mathbb{P}\left(X \geq 2\right) = 0.7$，$\mathbb{P}\left(1 \leq X \leq 3\right) = 0.75$；CDF 为阶梯函数，在 $x < 0$ 时为 $0$，在 $0, 1, 2, 3, 4$ 处分别右连续跳跃至 $0.1, 0.3, 0.55, 0.85, 1$。
:::

::: exercise {#ex-prob-22 title="概率质量函数归一化"}
设 $\mathbb{P}\left(X = k\right) = c k$（$k = 1, 2, 3, 4, 5$）。求归一化常数 $c$、$\mathbb{P}\left(X \geq 3\right)$、$F_X\left(3\right)$ 及数学期望 $\mathbb{E}\left[X\right]$。
:::

::: solution {fold="closed"}
$c = 1/15$，$\mathbb{P}\left(X \geq 3\right) = 4/5$，$F_X\left(3\right) = 2/5$，$\mathbb{E}\left[X\right] = 55/15 = 11/3$。
:::

::: exercise {#ex-prob-23 title="概率密度函数归一化"}
设连续随机变量的 PDF 为

$$
f\left(x\right) = \begin{cases} c x^2, & 0 \leq x \leq 2, \\ 0, & \text{其他}. \end{cases}
$$ {numbered=false}

  求常数 $c$、CDF $F\left(x\right)$、$\mathbb{P}\left(0.5 \leq X \leq 1.5\right)$ 以及中位数。
:::

::: solution {fold="closed"}
$c = 3/8$，$F\left(x\right) = x^3 / 8$（$0 \leq x \leq 2$），区间概率 $\left(1.5^3 - 0.5^3\right)/8 = 13/32$，中位数为 $\sqrt[3]{4}$。
:::

::: exercise {#ex-prob-24 title="由 CDF 求 PDF"}
设累积分布函数为

$$
F\left(x\right) = \begin{cases} 0, & x < 0, \\ x^3, & 0 \leq x < 1, \\ 1, & x \geq 1. \end{cases}
$$ {numbered=false}

  求 PDF、$\mathbb{P}\left(X > 0.8\right)$、期望以及方差。
:::

::: solution {fold="closed"}
$f\left(x\right) = 3 x^2$（$0 < x < 1$），$\mathbb{P}\left(X > 0.8\right) = 1 - 0.8^3 = 0.488$，$\mathbb{E}\left[X\right] = 3/4$，$\operatorname{Var}\left(X\right) = 3/5 - 9/16 = 3/80$。
:::

::: exercise {#ex-prob-25 title="分段三角概率密度"}
设

$$
f\left(x\right) = \begin{cases} a x, & 0 \leq x < 1, \\ a\left(2 - x\right), & 1 \leq x \leq 2, \\ 0, & \text{其他}. \end{cases}
$$ {numbered=false}

  求归一化常数 $a$、CDF、期望、方差及第 $25, 50, 75$ 百分位数。
:::

::: solution {fold="closed"}
$a = 1$；累积分布函数为

$$
F\left(x\right) = \begin{cases} 0, & x < 0, \\ x^2 / 2, & 0 \leq x < 1, \\ 1 - \left(2 - x\right)^2 / 2, & 1 \leq x < 2, \\ 1, & x \geq 2. \end{cases}
$$ {numbered=false}

均值为 $1$，方差为 $1/6$；第 $25, 50, 75$ 百分位数依次为 $1/\sqrt{2}$、$1$、$2 - 1/\sqrt{2}$。
:::

::: exercise {#ex-prob-26 title="生存函数与风险率"}
设设备寿命 $T$ 的生存函数为 $S\left(t\right) = \mathrm{e}^{-0.02 t}$（$t \geq 0$）。求 CDF、PDF、风险率函数 $h\left(t\right)$、设备存活超过 $100$ 小时的概率，以及设备已经使用 $50$ 小时后再使用 $100$ 小时仍不发生故障的概率。
:::

::: solution {fold="closed"}
$F\left(t\right) = 1 - \mathrm{e}^{-0.02 t}$，$f\left(t\right) = 0.02 \mathrm{e}^{-0.02 t}$，$h\left(t\right) = 0.02$；由无记忆性，两个生存概率均为 $\mathrm{e}^{-2} \approx 0.1353$。
:::

::: exercise {#ex-prob-27 title="分位数函数推导"}
设随机变量的 CDF 为 $F\left(x\right) = 1 - \mathrm{e}^{-2 x}$（$x \geq 0$）。推导分位数函数 $Q\left(p\right)$，并计算 $Q\left(0.5\right)$、$Q\left(0.95\right)$ 与 $Q\left(0.99\right)$。
:::

::: solution {fold="closed"}
$Q\left(p\right) = -\frac{1}{2}\ln\left(1 - p\right)$；三个分位数分别约为 $0.3466$、$1.4979$、$2.3026$。
:::

::: exercise {#ex-prob-28 title="混合型随机变量"}
某随机变量 $X$ 以 $0.3$ 的概率取值 $0$，以 $0.7$ 的概率服从 $\mathcal{U}\left(0, 2\right)$。求 CDF、$\mathbb{P}\left(X = 0\right)$、$\mathbb{P}\left(X \leq 1\right)$、期望和方差，并解释为什么不能仅用一个普通 PDF 完整描述这个随机变量。
:::

::: solution {fold="closed"}
累积分布函数为

$$
F\left(x\right) = \begin{cases} 0, & x < 0, \\ 0.3 + 0.35 x, & 0 \leq x < 2, \\ 1, & x \geq 2. \end{cases}
$$ {numbered=false}

$\mathbb{P}\left(X = 0\right) = 0.3$，$\mathbb{P}\left(X \leq 1\right) = 0.65$，均值 $0.7$，二阶矩 $0.7 \times 4/3 = 14/15$，方差 $14/15 - 0.49 = 133/300$。因在零点存在离散概率质量，无法仅由普通勒贝格密度完整描述。
:::

::: exercise {#ex-prob-29 title="非单调变量变换"}
设 $X \sim \mathcal{U}\left(-1, 1\right)$，$Y = X^2$。求 $Y$ 的取值范围、CDF、PDF，以及 $\mathbb{E}\left[Y\right]$ 和 $\operatorname{Var}\left(Y\right)$。
:::

::: solution {fold="closed"}
$Y \in \left[0, 1\right]$，$F_Y\left(y\right) = \mathbb{P}\left(-\sqrt{y} \leq X \leq \sqrt{y}\right) = \sqrt{y}$（$0 \leq y \leq 1$），$f_Y\left(y\right) = \frac{1}{2\sqrt{y}}$（$0 < y < 1$）；均值 $1/3$，方差 $1/5 - 1/9 = 4/45$。
:::

::: exercise {#ex-prob-30 title="概率分布的合法性检验"}
判断以下函数是否可以作为某个随机变量的 PDF 或 CDF，并说明理由（前三个函数在指定区间外为零）：

1. $f_1\left(x\right) = 2 x$，$x \in \left[0, 1\right]$；
2. $f_2\left(x\right) = \sin x$，$x \in \left[0, \pi\right]$；
3. $f_3\left(x\right) = \frac{1}{\pi\left(1 + x^2\right)}$，$x \in \RR$；
4. $F_4\left(x\right) = \frac{1}{1 + \mathrm{e}^{-x}}$；
5. $F_5\left(x\right) = \mathbf{1}_{\left(0, +\infty\right)}\left(x\right)$（即 $x \leq 0$ 时为 $0$，$x > 0$ 时为 $1$）。
:::

::: solution {fold="closed"}
$f_1, f_3$ 是合法 PDF，$f_2$ 不是（$\displaystyle \int_0^\pi \sin x \dif x = 2 \neq 1$）；$F_4$ 是合法 CDF，$F_5$ 不是（在 $x = 0$ 处不右连续）。
:::

### 数学期望、方差、协方差与相关性

::: exercise {#ex-prob-31 title="离散分布数字特征"}
设随机变量 $X$ 的分布列为：

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- | --- |
| $\mathbb{P}\left(X = x\right)$ | $0.1$ | $0.2$ | $0.4$ | $0.2$ | $0.1$ |

  求 $\mathbb{E}\left[X\right]$、$\mathbb{E}\left[\left\lvert X \right\rvert\right]$、$\mathbb{E}\left[X^2\right]$、$\mathbb{E}\left[X^4\right]$ 以及方差和标准差。
:::

::: solution {fold="closed"}
四个期望依次为 $0, 0.8, 1.2, 3.6$；方差 $1.2$，标准差 $\sqrt{1.2}$。
:::

::: exercise {#ex-prob-32 title="线性变换下的期望与方差"}
已知 $\mathbb{E}\left[X\right] = 3$，$\operatorname{Var}\left(X\right) = 4$。令 $Y = 2 X + 5$，$Z = -3 X + 1$。求 $Y, Z$ 的期望、方差及标准差。
:::

::: solution {fold="closed"}
$Y$：均值 $11$，方差 $16$，标准差 $4$；$Z$：均值 $-8$，方差 $36$，标准差 $6$。
:::

::: exercise {#ex-prob-33 title="连续随机变量的期望与方差"}
设 $f\left(x\right) = 3 x^2$（$0 \leq x \leq 1$）。求 $\mathbb{E}\left[X\right]$、$\mathbb{E}\left[X^2\right]$、$\mathbb{E}\left[X^3\right]$、$\mathbb{E}\left[\ln X\right]$ 以及方差、标准差。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[X^k\right] = 3/\left(k + 3\right)$，四个期望依次为 $3/4, 3/5, 1/2, -1/3$；方差 $3/80$，标准差 $\sqrt{3/80}$。
:::

::: exercise {#ex-prob-34 title="无意识统计学家定律应用"}
设 $X \sim \mathcal{U}\left(0, 1\right)$，不求变换后的概率分布，直接计算 $\mathbb{E}\left[\mathrm{e}^X\right]$、$\mathbb{E}\left[\sin\left(\pi X\right)\right]$、$\mathbb{E}\left[\sqrt{X}\right]$ 与 $\mathbb{E}\left[-\ln X\right]$。
:::

::: solution {fold="closed"}
依次为 $\mathrm{e} - 1$、$2/\pi$、$2/3$、$1$。
:::

::: exercise {#ex-prob-35 title="协方差与相关系数计算"}
已知 $\mathbb{E}\left[X\right] = 2$，$\mathbb{E}\left[Y\right] = 4$，$\mathbb{E}\left[X^2\right] = 9$，$\mathbb{E}\left[Y^2\right] = 20$，$\mathbb{E}\left[X Y\right] = 10$。求 $X, Y$ 的方差、协方差、皮尔逊相关系数以及 $\operatorname{Var}\left(2 X - 3 Y\right)$。
:::

::: solution {fold="closed"}
$\operatorname{Var}\left(X\right) = 5$，$\operatorname{Var}\left(Y\right) = 4$，$\operatorname{Cov}\left(X, Y\right) = 2$，$\rho_{X,Y} = 1/\sqrt{5}$，$\operatorname{Var}\left(2 X - 3 Y\right) = 4\left(5\right) + 9\left(4\right) - 12\left(2\right) = 32$。
:::

::: exercise {#ex-prob-36 title="不相关不代表独立"}
设 $X \sim \mathcal{U}\left(-1, 1\right)$，$Y = X^2$。证明 $\operatorname{Cov}\left(X, Y\right) = 0$，但 $X, Y$ 并不相互独立。
:::

::: solution {fold="closed"}
由对称性 $\mathbb{E}\left[X\right] = \mathbb{E}\left[X^3\right] = 0$，故 $\operatorname{Cov}\left(X, X^2\right) = 0$；但 $Y = X^2$ 为 $X$ 的非恒定确定性函数（例如 $\mathbb{P}\left(Y < 1/4, \left\lvert X \right\rvert > 1/2\right) = 0 \neq \mathbb{P}\left(Y < 1/4\right)\mathbb{P}\left(\left\lvert X \right\rvert > 1/2\right)$），不独立。
:::

::: exercise {#ex-prob-37 title="协方差矩阵的仿射变换"}
设随机向量 $\mathbf{X} = \left(X_1, X_2\right)^{\mathsf{T}}$ 的均值和协方差矩阵为

$$
\boldsymbol{\mu} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \qquad \boldsymbol{\Sigma} = \begin{bmatrix} 4 & 2 \\ 2 & 3 \end{bmatrix}.
$$ {numbered=false}

  令 $\mathbf{Y} = \mathbf{A}\mathbf{X} + \mathbf{b}$，其中

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 1 \\ -2 \end{bmatrix}.
$$ {numbered=false}

  求 $\mathbf{Y}$ 的均值向量、协方差矩阵及两个分量的相关系数。
:::

::: solution {fold="closed"}
仿射变换得 $\boldsymbol{\mu}_Y = \left(6, -1\right)^{\mathsf{T}}$，协方差矩阵为

$$
\boldsymbol{\Sigma}_Y = \mathbf{A}\boldsymbol{\Sigma} \mathbf{A}^{\mathsf{T}} = \begin{bmatrix} 24 & 0 \\ 0 & 3 \end{bmatrix},
$$ {numbered=false}

两分量相关系数为 $0$。
:::

::: exercise {#ex-prob-38 title="全期望与全方差公式"}
设 $Y \sim \operatorname{Bernoulli}\left(0.4\right)$，条件分布为 $X \mid \left(Y = 0\right) \sim \mathcal{N}\left(2, 1\right)$ 与 $X \mid \left(Y = 1\right) \sim \mathcal{N}\left(5, 4\right)$。使用全期望与全方差公式计算 $\mathbb{E}\left[X \mid Y\right]$、$\mathbb{E}\left[X\right]$ 与 $\operatorname{Var}\left(X\right)$。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[X \mid Y\right] = 2 + 3 Y$，$\operatorname{Var}\left(X \mid Y\right) = 1 + 3 Y$；故 $\mathbb{E}\left[X\right] = 3.2$，$\operatorname{Var}\left(X\right) = \mathbb{E}\left[1 + 3 Y\right] + \operatorname{Var}\left(2 + 3 Y\right) = 2.2 + 9\left(0.24\right) = 4.36$。
:::

::: exercise {#ex-prob-39 title="方差展开与相关系数界"}
证明 $\operatorname{Var}\left(a X + b Y\right) = a^2 \operatorname{Var}\left(X\right) + b^2 \operatorname{Var}\left(Y\right) + 2 a b\,\operatorname{Cov}\left(X, Y\right)$，并利用柯西–施瓦茨不等式证明 $-1 \leq \rho_{X,Y} \leq 1$，说明等号成立的条件。
:::

::: solution {fold="closed"}
展开 $\mathbb{E}\left[\left(a\left(X - \mu_X\right) + b\left(Y - \mu_Y\right)\right)^2\right]$ 即证方差公式；由柯西–施瓦茨不等式得 $\left\lvert \operatorname{Cov}\left(X, Y\right) \right\rvert \leq \sigma_X \sigma_Y$，标准差为正时等号成立当且仅当中心化变量几乎必然线性相关（详见@ref(prop-prob-corr-bound)）。
:::

::: exercise {#ex-prob-40 title="条件期望的均方最优性"}
设 $X, Y$ 均平方可积。考虑使用函数 $g\left(Y\right)$ 预测 $X$，定义损失函数 $L\left(g\right) = \mathbb{E}\left[\left(X - g\left(Y\right)\right)^2\right]$。证明在所有平方可积的预测函数中，最优解为 $g^*\left(Y\right) = \mathbb{E}\left[X \mid Y\right]$（提示：将误差分解为 $\left(X - \mathbb{E}\left[X \mid Y\right]\right) + \left(\mathbb{E}\left[X \mid Y\right] - g\left(Y\right)\right)$）。
:::

::: solution {fold="closed"}
令 $m\left(Y\right) = \mathbb{E}\left[X \mid Y\right]$，交叉项 $\mathbb{E}\left[\left(X - m\left(Y\right)\right)\left(m\left(Y\right) - g\left(Y\right)\right)\right] = 0$，故 $L\left(g\right) = \mathbb{E}\left[\left(X - m\left(Y\right)\right)^2\right] + \mathbb{E}\left[\left(m\left(Y\right) - g\left(Y\right)\right)^2\right]$，在 $g\left(Y\right) = m\left(Y\right)$ a.s. 时达到最小（详见@ref(thm-prob-cond-exp-opt)）。
:::

### 离散概率分布

::: exercise {#ex-prob-41 title="伯努利分布"}
设 $X \sim \operatorname{Bernoulli}\left(0.7\right)$，求 PMF、CDF、期望、方差、标准差、三阶原点矩以及矩生成函数。
:::

::: solution {fold="closed"}
$\mathbb{P}\left(X = 0\right) = 0.3$，$\mathbb{P}\left(X = 1\right) = 0.7$；CDF 在 $0, 1$ 处分别跳至 $0.3, 1$；均值 $0.7$，方差 $0.21$，标准差 $\sqrt{0.21}$，三阶原点矩 $0.7$，$M_X\left(t\right) = 0.3 + 0.7 \mathrm{e}^t$。
:::

::: exercise {#ex-prob-42 title="二项分布计算"}
设 $X \sim \operatorname{Binomial}\left(10, 0.3\right)$，求 $\mathbb{P}\left(X = 3\right)$、$\mathbb{P}\left(X = 0\right)$、$\mathbb{P}\left(X \geq 1\right)$、$\mathbb{P}\left(X \leq 2\right)$ 以及期望与方差。
:::

::: solution {fold="closed"}
四个概率依次约 $0.2668$、$0.02825$、$0.97175$、$0.3828$；均值 $3$，方差 $2.1$。
:::

::: exercise {#ex-prob-43 title="二项分布参数反推"}
已知 $X \sim \operatorname{Binomial}\left(n, p\right)$，且 $\mathbb{E}\left[X\right] = 12$，$\operatorname{Var}\left(X\right) = 4.8$，求参数 $n, p$。
:::

::: solution {fold="closed"}
由 $n p = 12$ 与 $n p\left(1 - p\right) = 4.8$ 得 $1 - p = 0.4$，解得 $p = 0.6$，$n = 20$。
:::

::: exercise {#ex-prob-44 title="几何分布与无记忆性"}
某个独立重复试验每次成功的概率为 $0.2$，令 $X$ 表示首次成功所需的试验次数。求 $\mathbb{P}\left(X = 5\right)$、$\mathbb{P}\left(X > 5\right)$、$\mathbb{P}\left(X > 10 \mid X > 5\right)$ 以及平均试验次数和方差。
:::

::: solution {fold="closed"}
依次为 $0.8^4\left(0.2\right) = 0.08192$、$0.8^5 = 0.32768$、$0.8^5 = 0.32768$；均值 $5$，方差 $20$。
:::

::: exercise {#ex-prob-45 title="负二项分布"}
每次独立试验成功的概率为 $0.4$，令 $X$ 表示获得第 $3$ 次成功所需的试验总次数。求 $\mathbb{P}\left(X = 7\right)$、$\mathbb{P}\left(X \leq 5\right)$、$\mathbb{E}\left[X\right]$ 与 $\operatorname{Var}\left(X\right)$。
:::

::: solution {fold="closed"}
$\mathbb{P}\left(X = 7\right) = \binom{6}{2}\left(0.4\right)^3\left(0.6\right)^4 = 0.124416$，$\mathbb{P}\left(X \leq 5\right) = \left(0.4\right)^3 + 3\left(0.4\right)^3\left(0.6\right) + 6\left(0.4\right)^3\left(0.6\right)^2 = 0.31744$；均值 $7.5$，方差 $11.25$。
:::

::: exercise {#ex-prob-46 title="超几何分布"}
一个仓库有 $20$ 个零件，其中 $5$ 个次品。不放回地随机抽取 $4$ 个，求：

1. 恰好抽到两个次品的概率；
2. 至少抽到一个次品的概率；
3. 次品数量的期望和方差。
:::

::: solution {fold="closed"}
两概率分别为 $\frac{\binom{5}{2}\binom{15}{2}}{\binom{20}{4}} \approx 0.2167$ 与 $1 - \frac{\binom{15}{4}}{\binom{20}{4}} \approx 0.7183$；均值 $1$，方差 $12/19$。
:::

::: exercise {#ex-prob-47 title="泊松分布"}
某服务器每分钟收到的请求数量服从 $X \sim \operatorname{Poisson}\left(4\right)$。求 $\mathbb{P}\left(X = 0\right)$、$\mathbb{P}\left(X = 3\right)$、$\mathbb{P}\left(X \geq 2\right)$、$\mathbb{P}\left(X \leq 5\right)$。如果请求到达构成齐次泊松过程，求五分钟内收到的总请求数量的分布。
:::

::: solution {fold="closed"}
依次为 $\mathrm{e}^{-4}$、$\frac{4^3 \mathrm{e}^{-4}}{3!}$、$1 - 5 \mathrm{e}^{-4}$、约 $0.7851$；五分钟总请求数服从 $\operatorname{Poisson}\left(20\right)$。
:::

::: exercise {#ex-prob-48 title="多项分布"}
某个分类模型每次独立生成 A、B、C 三类结果的概率分别为 $p_A = 0.5$，$p_B = 0.3$，$p_C = 0.2$。独立生成 $10$ 次，求：

1. A 出现 $5$ 次、B 出现 $3$ 次、C 出现 $2$ 次的概率；
2. 各类别计数的期望与方差；
3. 三维计数随机向量的协方差矩阵。
:::

::: solution {fold="closed"}
概率 $\frac{10!}{5!3!2!}\left(0.5\right)^5\left(0.3\right)^3\left(0.2\right)^2 = 0.08505$；均值向量 $\left(5, 3, 2\right)^{\mathsf{T}}$，方差 $2.5, 2.1, 1.6$；协方差矩阵为

$$
\boldsymbol{\Sigma} = \begin{bmatrix} 2.5 & -1.5 & -1 \\ -1.5 & 2.1 & -0.6 \\ -1 & -0.6 & 1.6 \end{bmatrix}.
$$ {numbered=false}
:::

::: exercise {#ex-prob-49 title="二项分布的泊松近似"}
某个电子元件的独立故障概率为 $p = 0.002$。一批共有 $1000$ 个元件，令 $X$ 表示故障数量。

1. 写出 $X$ 的精确概率分布；
2. 使用泊松分布近似计算 $\mathbb{P}\left(X = 0\right)$ 与 $\mathbb{P}\left(X \geq 3\right)$；
3. 比较精确分布和近似分布的均值与方差。
:::

::: solution {fold="closed"}
精确分布 $\operatorname{Binomial}\left(1000, 0.002\right)$，近似分布 $\operatorname{Poisson}\left(2\right)$；$\mathbb{P}\left(X = 0\right) \approx \mathrm{e}^{-2} \approx 0.1353$，$\mathbb{P}\left(X \geq 3\right) \approx 1 - 5 \mathrm{e}^{-2} \approx 0.3233$；均值均为 $2$，方差分别为 $1.996$ 与 $2$。
:::

::: exercise {#ex-prob-50 title="离散分布的可加性与生成机制"}
完成以下推导：

1. 证明 $n$ 个独立同分布的伯努利随机变量之和服从二项分布；
2. 证明独立的 $\operatorname{Poisson}\left(\lambda_1\right)$ 与 $\operatorname{Poisson}\left(\lambda_2\right)$ 随机变量相加仍服从泊松分布；
3. 证明 $r$ 个独立同分布的几何随机变量之和服从负二项分布；
4. 若 $X_i \sim \operatorname{Bernoulli}\left(p_i\right)$ 相互独立但参数不同，写出其总和的 PGF，并求期望和方差。
:::

::: solution {fold="closed"}
由独立变量 PGF 相乘：伯努利和 $G\left(z\right) = \left(1 - p + p z\right)^n$；泊松和 $G\left(z\right) = \mathrm{e}^{\left(\lambda_1 + \lambda_2\right)\left(z - 1\right)}$；几何和 $G\left(z\right) = \left(\frac{p z}{1 - \left(1 - p\right) z}\right)^r$；不同参数伯努利和 $\displaystyle G\left(z\right) = \prod_i \left(1 - p_i + p_i z\right)$，均值 $\displaystyle \sum_i p_i$，方差 $\displaystyle \sum_i p_i\left(1 - p_i\right)$。
:::

### 连续概率分布

::: exercise {#ex-prob-51 title="均匀分布"}
设 $X \sim \mathcal{U}\left(2, 8\right)$，求 PDF、CDF、数学期望、方差、中位数以及 $\mathbb{P}\left(3 \leq X \leq 5\right)$、$\mathbb{P}\left(X > 6 \mid X > 4\right)$。
:::

::: solution {fold="closed"}
区间 $\left(2, 8\right)$ 内 $f\left(x\right) = 1/6$、$F\left(x\right) = \left(x - 2\right)/6$；均值 $5$，方差 $3$，中位数 $5$；两概率分别为 $1/3$ 与 $1/2$。
:::

::: exercise {#ex-prob-52 title="正态分布标准化计算"}
设 $X \sim \mathcal{N}\left(100, 15^2\right)$，使用标准正态分布 CDF $\Phi\left(z\right)$ 求 $\mathbb{P}\left(X < 85\right)$、$\mathbb{P}\left(85 \leq X \leq 115\right)$、$\mathbb{P}\left(X > 130\right)$ 以及第 $95$ 百分位数。
:::

::: solution {fold="closed"}
依次为 $\Phi\left(-1\right) \approx 0.1587$、$2\Phi\left(1\right) - 1 \approx 0.6827$、$1 - \Phi\left(2\right) \approx 0.02275$；第 $95$ 百分位数 $100 + 15 z_{0.95} \approx 124.6728$。
:::

::: exercise {#ex-prob-53 title="独立正态变量的线性组合"}
设 $X \sim \mathcal{N}\left(3, 4\right)$，$Y \sim \mathcal{N}\left(1, 9\right)$ 且相互独立。求 $U = X + Y$ 与 $V = 2 X - 3 Y + 1$ 的分布，并计算 $\mathbb{P}\left(U > 5\right)$。
:::

::: solution {fold="closed"}
$U \sim \mathcal{N}\left(4, 13\right)$，$V \sim \mathcal{N}\left(4, 97\right)$，$\mathbb{P}\left(U > 5\right) = 1 - \Phi\left(1/\sqrt{13}\right)$。
:::

::: exercise {#ex-prob-54 title="对数正态分布"}
设 $X \sim \operatorname{LogNormal}\left(0.1, 0.04\right)$，求 $\ln X$ 的分布、$X$ 的数学期望与方差、中位数、$\mathbb{P}\left(X > 1.5\right)$ 以及第 $95$ 百分位数。
:::

::: solution {fold="closed"}
$\ln X \sim \mathcal{N}\left(0.1, 0.04\right)$；均值 $\mathrm{e}^{0.12} \approx 1.1275$，方差 $\left(\mathrm{e}^{0.04} - 1\right)\mathrm{e}^{0.24} \approx 0.05188$，中位数 $\mathrm{e}^{0.1} \approx 1.1052$，$\mathbb{P}\left(X > 1.5\right) = 1 - \Phi\left(\left(\ln 1.5 - 0.1\right)/0.2\right) \approx 0.06334$，第 $95$ 百分位数 $\mathrm{e}^{0.1 + 0.2 z_{0.95}} \approx 1.5357$。
:::

::: exercise {#ex-prob-55 title="指数分布与无记忆性"}
设 $T \sim \operatorname{Exponential}\left(0.1\right)$，求 $\mathbb{P}\left(T > 10\right)$、$\mathbb{P}\left(5 < T < 15\right)$、$\mathbb{P}\left(T > 20 \mid T > 10\right)$ 以及期望、方差、中位数，并证明指数分布的无记忆性。
:::

::: solution {fold="closed"}
三概率依次为 $\mathrm{e}^{-1}$、$\mathrm{e}^{-0.5} - \mathrm{e}^{-1.5}$、$\mathrm{e}^{-1}$；均值 $10$，方差 $100$，中位数 $10\ln 2$；无记忆性由 $S\left(s + t\right)/S\left(s\right) = \mathrm{e}^{-\lambda t}$ 直接得证。
:::

::: exercise {#ex-prob-56 title="伽马分布"}
设 $X \sim \operatorname{Gamma}\left(3, 2\right)$，求 PDF、CDF、期望、方差、$\mathbb{P}\left(X > 2\right)$ 及众数。
:::

::: solution {fold="closed"}
$f\left(x\right) = 4 x^2 \mathrm{e}^{-2 x}$（$x > 0$），$F\left(x\right) = 1 - \mathrm{e}^{-2 x}\left(1 + 2 x + 2 x^2\right)$；均值 $1.5$，方差 $0.75$，$\mathbb{P}\left(X > 2\right) = 13 \mathrm{e}^{-4}$，众数 $1$。
:::

::: exercise {#ex-prob-57 title="贝塔分布"}
设 $X \sim \operatorname{Beta}\left(2, 3\right)$，求 PDF 与 CDF、期望与方差、众数及 $\mathbb{P}\left(X > 0.5\right)$。
:::

::: solution {fold="closed"}
$f\left(x\right) = 12 x\left(1 - x\right)^2$，$F\left(x\right) = 6 x^2 - 8 x^3 + 3 x^4$（$0 \leq x \leq 1$）；均值 $0.4$，方差 $0.04$，众数 $1/3$，$\mathbb{P}\left(X > 0.5\right) = 5/16$。
:::

::: exercise {#ex-prob-58 title="威布尔分布与老化分析"}
某设备的使用寿命服从威布尔分布，形状参数 $k = 2$，尺度参数 $\lambda = 1000$。求 PDF 和 CDF、平均寿命、中位寿命、存活超过 $1500$ 小时的概率，以及风险率函数，并分析故障率随时间如何变化。
:::

::: solution {fold="closed"}
$F\left(t\right) = 1 - \mathrm{e}^{-\left(t/1000\right)^2}$，$f\left(t\right) = \frac{2 t}{1000^2} \mathrm{e}^{-\left(t/1000\right)^2}$；平均寿命 $500\sqrt{\pi}$，中位寿命 $1000\sqrt{\ln 2}$，$S\left(1500\right) = \mathrm{e}^{-2.25}$，$h\left(t\right) = \frac{2 t}{1000^2}$（故障率随时间线性递增，体现老化磨损）。
:::

::: exercise {#ex-prob-59 title="瑞利分布与麦克斯韦分布推导"}
设 $X, Y \iid \mathcal{N}\left(0, \sigma^2\right)$，定义 $R = \sqrt{X^2 + Y^2}$。使用极坐标变换推导 $R$ 的概率密度，证明 $R \sim \operatorname{Rayleigh}\left(\sigma\right)$，并计算 $\mathbb{E}\left[R\right]$、$\mathbb{E}\left[R^2\right]$ 与 $\operatorname{Var}\left(R\right)$。进一步讨论三维高斯向量模长对应的麦克斯韦分布。
:::

::: solution {fold="closed"}
极坐标变换雅可比为 $r$，对角度积分得 $f_R\left(r\right) = \frac{r}{\sigma^2} \mathrm{e}^{-r^2/\left(2\sigma^2\right)}$；$\mathbb{E}\left[R\right] = \sigma\sqrt{\pi/2}$，$\mathbb{E}\left[R^2\right] = 2\sigma^2$，$\operatorname{Var}\left(R\right) = \frac{4 - \pi}{2}\sigma^2$；三维球坐标体积元含 $r^2 \sin\theta$，对球面积分得麦克斯韦密度 $\sqrt{\frac{2}{\pi}}\frac{r^2}{\sigma^3}\mathrm{e}^{-r^2/\left(2\sigma^2\right)}$。
:::

::: exercise {#ex-prob-60 title="拉普拉斯分布与逻辑斯蒂分布"}
设 $X \sim \operatorname{Laplace}\left(0, 2\right)$，$Y \sim \operatorname{Logistic}\left(0, 1\right)$。分别求两个分布的 CDF、期望、方差以及 $\mathbb{P}\left(\left\lvert X \right\rvert > 3\right)$、$\mathbb{P}\left(\left\lvert Y \right\rvert > 3\right)$；比较两者的尾部衰减速度，并说明哪个分布与 Sigmoid 函数直接相关。
:::

::: solution {fold="closed"}
$F_X\left(x\right) = \frac{1}{2}\mathrm{e}^{x/2}$（$x < 0$）与 $1 - \frac{1}{2}\mathrm{e}^{-x/2}$（$x \geq 0$），$F_Y\left(y\right) = \left(1 + \mathrm{e}^{-y}\right)^{-1}$（即标准 Sigmoid 函数）；均值均为 $0$，方差分别为 $8$ 与 $\pi^2 / 3$；尾概率分别为 $\mathrm{e}^{-1.5} \approx 0.2231$ 与 $2/\left(1 + \mathrm{e}^3\right) \approx 0.09485$，给定参数下拉普拉斯尾部衰减更慢。
:::

### 抽样分布、厚尾分布与极值分布

::: exercise {#ex-prob-61 title="卡方分布"}
设 $Z_1, \dots, Z_5 \iid \mathcal{N}\left(0, 1\right)$，令 $\displaystyle X = \sum_{i=1}^5 Z_i^2$。求 $X$ 的概率分布、期望、方差、MGF、对应的伽马分布参数以及 $\mathbb{P}\left(X > 11.0705\right)$ 的近似值。
:::

::: solution {fold="closed"}
$X \sim \chi_5^2 = \operatorname{Gamma}\left(2.5, 0.5\right)$；均值 $5$，方差 $10$；$M_X\left(t\right) = \left(1 - 2 t\right)^{-5/2}$（$t < 1/2$）；$\mathbb{P}\left(X > 11.0705\right) \approx 0.05$。
:::

::: exercise {#ex-prob-62 title="学生 $t$ 分布"}
设 $Z \sim \mathcal{N}\left(0, 1\right)$，$V \sim \chi_{10}^2$ 且两者相互独立，定义 $T = Z / \sqrt{V / 10}$。求 $T$ 的分布、期望、方差以及双侧 $95\%$ 中心区间，并解释自由度增大时为什么 $t$ 分布逐渐接近正态分布。
:::

::: solution {fold="closed"}
$T \sim t_{10}$，均值 $0$，方差 $1.25$，双侧 $95\%$ 中心区间约 $\left[-2.2281, 2.2281\right]$。当 $\nu \to \infty$ 时，由大数定律 $V / \nu \xrightarrow{P} 1$，再由斯卢茨基定理得 $T \xrightarrow{d} \mathcal{N}\left(0, 1\right)$。
:::

::: exercise {#ex-prob-63 title="$F$ 分布与 $t$ 分布平方"}
设 $U \sim \chi_5^2$，$V \sim \chi_{10}^2$ 且两者独立，定义 $X = \left(U / 5\right) / \left(V / 10\right)$。求 $X$ 的分布、期望与方差，并进一步证明 $T_\nu^2 \sim F\left(1, \nu\right)$。
:::

::: solution {fold="closed"}
$X \sim F\left(5, 10\right)$，均值 $10/8 = 1.25$，方差 $\frac{2\left(100\right)\left(13\right)}{5\left(64\right)\left(6\right)} = 65/48$；对 $T_\nu = Z/\sqrt{V/\nu}$ 两边平方并利用 $Z^2 \sim \chi_1^2$ 即证 $T_\nu^2 \sim F\left(1, \nu\right)$。
:::

::: exercise {#ex-prob-64 title="正态总体的抽样分布"}
设 $X_1, \dots, X_{16} \iid \mathcal{N}\left(10, 4\right)$，定义样本均值 $\overline{X}$ 和无偏样本方差 $S^2$。求 $\overline{X}$、$15 S^2 / 4$、$\left(\overline{X} - 10\right) / \left(S / \sqrt{16}\right)$ 各自服从什么分布，并说明样本均值与样本方差是否独立。
:::

::: solution {fold="closed"}
$\overline{X} \sim \mathcal{N}\left(10, 0.25\right)$，$15 S^2 / 4 \sim \chi_{15}^2$，$\left(\overline{X} - 10\right)/\left(S / 4\right) \sim t_{15}$；由正态总体抽样定理（@ref(thm-prob-normal-sampling)），样本均值与样本方差相互独立。
:::

::: exercise {#ex-prob-65 title="柯西分布的病态性质"}
设 $X \sim \operatorname{Cauchy}\left(0, 1\right)$：

1. 写出 PDF 与 CDF，并计算中位数；
2. 证明 $\mathbb{E}\left[\left\lvert X \right\rvert\right] = +\infty$，说明为什么不能将其数学期望简单地认为是 $0$；
3. 证明独立同分布的标准柯西变量的平均值仍服从标准柯西分布。
:::

::: solution {fold="closed"}
$f\left(x\right) = \frac{1}{\pi\left(1 + x^2\right)}$，$F\left(x\right) = \frac{1}{2} + \frac{1}{\pi}\arctan x$，中位数 $0$；$\displaystyle \mathbb{E}\left[\left\lvert X \right\rvert\right] = \frac{2}{\pi}\int_0^{+\infty}\frac{x}{1 + x^2} \dif x = +\infty$，正负部期望皆无限故数学期望不存在；标准柯西特征函数为 $\mathrm{e}^{-\left\lvert t \right\rvert}$，样本均值特征函数为 $\left(\mathrm{e}^{-\left\lvert t \right\rvert/n}\right)^n = \mathrm{e}^{-\left\lvert t \right\rvert}$，故仍服从标准柯西分布。
:::

::: exercise {#ex-prob-66 title="帕累托分布"}
设 $X \sim \operatorname{Pareto}\left(100, 3\right)$，求 PDF 与 CDF、期望、方差、$\mathbb{P}\left(X > 1000\right)$、中位数及第 $99$ 百分位数，并推导一般情况下 $\mathbb{E}\left[X^r\right]$ 存在的条件。
:::

::: solution {fold="closed"}
$f\left(x\right) = 3 \times 100^3 x^{-4}$，$F\left(x\right) = 1 - \left(100/x\right)^3$（$x \geq 100$）；均值 $150$，方差 $7500$，$\mathbb{P}\left(X > 1000\right) = 0.001$，中位数 $100\sqrt[3]{2}$，$99\%$ 分位数 $100\sqrt[3]{100}$；一般地 $\mathbb{E}\left[X^r\right]$ 有限当且仅当 $r < \alpha$，此时 $\mathbb{E}\left[X^r\right] = \frac{\alpha x_m^r}{\alpha - r}$。
:::

::: exercise {#ex-prob-67 title="广义极值分布"}
设最大损失变量 $X$ 服从 GEV 分布，参数 $\mu = 10, \sigma = 2, \xi = 0.2$。求：

1. CDF 及支撑范围；
2. $\mathbb{P}\left(X > 20\right)$；
3. 第 $99$ 百分位数以及 $100$ 年重现水平对应的分位数（假设年度最大值 IID）；
4. 若 $\xi$ 改为负值，分布的上界如何变化。
:::

::: solution {fold="closed"}
$F\left(x\right) = \exp\left(-\left(x/10\right)^{-5}\right)$（支撑集 $\left[0, +\infty\right)$）；$\mathbb{P}\left(X > 20\right) = 1 - \mathrm{e}^{-1/32} \approx 0.03077$；$99\%$ 分位数（即 $100$ 年重现水平）为 $10\left(-\ln 0.99\right)^{-1/5} \approx 25.0937$；当 $\xi < 0$ 时分布出现有限上界 $\mu - \sigma/\xi$。
:::

::: exercise {#ex-prob-68 title="耿贝尔分布"}
设 $F\left(x\right) = \exp\left(-\mathrm{e}^{-x}\right)$。求 PDF、中位数、第 $95$ 百分位数、期望和方差，并说明它与 GEV 分布的关系。
:::

::: solution {fold="closed"}
$f\left(x\right) = \mathrm{e}^{-x - \mathrm{e}^{-x}}$，$Q\left(p\right) = -\ln\left(-\ln p\right)$；中位数约 $0.3665$，$95\%$ 分位数约 $2.9702$；均值为欧拉常数 $\gamma \approx 0.5772$，方差 $\pi^2 / 6$；对应 GEV 的 $\xi = 0$ 情形。
:::

::: exercise {#ex-prob-69 title="广义帕累托分布"}
设超阈值损失 $Y$ 服从 GPD，参数为 $\sigma = 5, \xi = 0.25$。求 $\mathbb{P}\left(Y > 10\right)$ 与 $Q_Y\left(0.99\right)$，进一步计算均值和方差，并说明在什么形状参数条件下这些矩不存在或不有限。
:::

::: solution {fold="closed"}
$\mathbb{P}\left(Y > 10\right) = 1.5^{-4} \approx 0.19753$，$Q_Y\left(0.99\right) = 20\left(100^{1/4} - 1\right) \approx 43.2456$；均值 $20/3$，方差 $800/9$；均值有限要求 $\xi < 1$，方差有限要求 $\xi < 1/2$。
:::

::: exercise {#ex-prob-70 title="轻尾与厚尾分布比较"}
设有三个随机变量：$X \sim \mathcal{N}\left(0, 1\right)$，$Y \sim t_3$，$Z \sim \operatorname{Pareto}\left(1, 3\right)$。分析：

1. 哪些变量具有有限的一阶、二阶、三阶绝对矩；
2. 比较三个分布右尾概率的渐近衰减速度；
3. 哪些变量具有零点邻域内有限的 MGF；
4. 为什么仅使用方差不能完整描述极端风险，用正态分布拟合实际幂律厚尾数据会产生什么问题。
:::

::: solution {fold="closed"}
正态分布具有任意阶有限绝对矩，$t_3$ 与 $\operatorname{Pareto}\left(1, 3\right)$ 仅有严格低于 $3$ 阶的有限绝对矩；正态右尾按 $\mathrm{e}^{-x^2/2}/\left(\sqrt{2\pi}\,x\right)$ 超指数衰减，$t_3$ 与帕累托右尾均为 $O\left(x^{-3}\right)$；仅正态分布在零点邻域存在有限 MGF；相同方差下厚尾分布的极端事件概率高出数个量级，正态拟合幂律数据会系统性低估极端亏损。
:::

### 联合分布、多元分布与随机变量变换

::: exercise {#ex-prob-71 title="离散联合分布"}
给定联合概率质量函数：

| $X \backslash Y$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- |
| $0$ | $0.10$ | $0.15$ | $0.05$ |
| $1$ | $0.20$ | $0.10$ | $0.10$ |
| $2$ | $0.10$ | $0.10$ | $0.10$ |

  求 $X, Y$ 的边缘分布、$\mathbb{P}\left(X = 1 \mid Y = 0\right)$、$\mathbb{P}\left(X + Y \geq 3\right)$、$\mathbb{E}\left[X\right]$、$\mathbb{E}\left[Y\right]$、协方差和相关系数，并判断 $X, Y$ 是否独立。
:::

::: solution {fold="closed"}
边缘分布 $p_X = \left(0.3, 0.4, 0.3\right)$，$p_Y = \left(0.4, 0.35, 0.25\right)$；$\mathbb{P}\left(X = 1 \mid Y = 0\right) = 0.5$，$\mathbb{P}\left(X + Y \geq 3\right) = 0.3$；$\mathbb{E}\left[X\right] = 1$，$\mathbb{E}\left[Y\right] = 0.85$，$\operatorname{Cov}\left(X, Y\right) = 0.05$，$\rho = 0.05 / \sqrt{0.6 \times 0.6275}$；不独立。
:::

::: exercise {#ex-prob-72 title="连续联合分布"}
设 $f_{X,Y}\left(x, y\right) = c\left(x + y\right)$（$0 \leq x \leq 1, 0 \leq y \leq 1$，区域外密度为零）。求归一化常数 $c$、两个边缘密度、条件密度 $f_{X \mid Y}\left(x \mid y\right)$，以及 $\mathbb{P}\left(X + Y \leq 1\right)$、$\mathbb{E}\left[X\right]$、$\mathbb{E}\left[X Y\right]$ 与 $\operatorname{Cov}\left(X, Y\right)$。
:::

::: solution {fold="closed"}
$c = 1$；$f_X\left(x\right) = x + 1/2$，$f_Y\left(y\right) = y + 1/2$，$f_{X \mid Y}\left(x \mid y\right) = \frac{x + y}{y + 1/2}$；$\mathbb{P}\left(X + Y \leq 1\right) = 1/3$；$\mathbb{E}\left[X\right] = 7/12$，$\mathbb{E}\left[X Y\right] = 1/3$，$\operatorname{Cov}\left(X, Y\right) = -1/144$。
:::

::: exercise {#ex-prob-73 title="非矩形区域的联合密度"}
设

$$
f_{X,Y}\left(x, y\right) = \begin{cases} 2, & 0 < y < x < 1, \\ 0, & \text{其他}. \end{cases}
$$ {numbered=false}

  求 $X, Y$ 的边缘密度、$f_{Y \mid X}\left(y \mid x\right)$、$\mathbb{E}\left[Y \mid X = x\right]$、$\mathbb{E}\left[Y\right]$ 及 $\mathbb{P}\left(Y < X / 2\right)$。
:::

::: solution {fold="closed"}
$f_X\left(x\right) = 2 x$（$0 < x < 1$），$f_Y\left(y\right) = 2\left(1 - y\right)$（$0 < y < 1$）；$Y \mid \left(X = x\right) \sim \mathcal{U}\left(0, x\right)$；$\mathbb{E}\left[Y \mid X = x\right] = x/2$，$\mathbb{E}\left[Y\right] = 1/3$，$\mathbb{P}\left(Y < X / 2\right) = 1/2$。
:::

::: exercise {#ex-prob-74 title="二元正态分布"}
设

$$
\begin{bmatrix} X \\ Y \end{bmatrix} \sim \mathcal{N}\left(\begin{bmatrix} 1 \\ 2 \end{bmatrix},\; \begin{bmatrix} 4 & 3 \\ 3 & 9 \end{bmatrix}\right).
$$ {numbered=false}

  求联合概率密度函数、两个边缘分布、相关系数、$X + Y$ 的概率分布以及 $Y \mid \left(X = 3\right)$ 的条件分布。
:::

::: solution {fold="closed"}
令 $\mathbf{z} = \left(x - 1, y - 2\right)^{\mathsf{T}}$，则

$$
f\left(x, y\right) = \frac{1}{2\pi\sqrt{27}} \exp\left(-\frac{1}{2}\mathbf{z}^{\mathsf{T}} \boldsymbol{\Sigma}^{-1}\mathbf{z}\right), \qquad
  \boldsymbol{\Sigma}^{-1} = \frac{1}{27}\begin{bmatrix} 9 & -3 \\ -3 & 4 \end{bmatrix}.
$$ {numbered=false}

边缘分布为 $\mathcal{N}\left(1, 4\right)$ 与 $\mathcal{N}\left(2, 9\right)$；相关系数 $0.5$；$X + Y \sim \mathcal{N}\left(3, 19\right)$；$Y \mid \left(X = 3\right) \sim \mathcal{N}\left(3.5, 6.75\right)$。
:::

::: exercise {#ex-prob-75 title="马氏距离与等密度椭圆"}
设 $\boldsymbol{\mu} = \left(1, 2\right)^{\mathsf{T}}$，$\boldsymbol{\Sigma} = \diag\left(4, 9\right)$，$\mathbf{x} = \left(5, 5\right)^{\mathsf{T}}$。求该点与均值之间的欧氏距离和马氏距离，并进一步求二维高斯分布包含 $95\%$ 概率质量的等密度椭圆方程及其面积。
:::

::: solution {fold="closed"}
欧氏距离 $5$，马氏距离 $\sqrt{5}$；$95\%$ 等密度椭圆为 $\frac{\left(x - 1\right)^2}{4} + \frac{\left(y - 2\right)^2}{9} = 5.9915$（其中 $\chi_{2, 0.95}^2 \approx 5.9915$），椭圆面积为 $6\pi \times 5.9915 \approx 112.94$。
:::

::: exercise {#ex-prob-76 title="高斯混合模型"}
设随机变量 $X$ 的概率密度为 $p\left(x\right) = 0.3\,\mathcal{N}\left(x \mid -2, 1\right) + 0.7\,\mathcal{N}\left(x \mid 3, 4\right)$。求混合分布的期望、方差、$\mathbb{P}\left(X > 0\right)$，以及已知观测值 $X = 0$ 时该样本来自第一个高斯分量的后验概率。
:::

::: solution {fold="closed"}
均值 $1.5$，方差 $0.3\left(1\right) + 0.7\left(4\right) + 0.3\left(-3.5\right)^2 + 0.7\left(1.5\right)^2 = 8.35$；$\mathbb{P}\left(X > 0\right) = 0.3\Phi\left(-2\right) + 0.7\Phi\left(1.5\right) \approx 0.66006$；$X = 0$ 来自第一分量的后验概率约为 $0.26325$。
:::

::: exercise {#ex-prob-77 title="雅可比变量变换"}
设 $X, Y \iid \mathcal{U}\left(0, 1\right)$，定义 $U = X + Y$，$V = X - Y$。求逆变换、逆变换的雅可比行列式、$\left(U, V\right)$ 的联合 PDF（注意正方形 $\left[0, 1\right]^2$ 经线性变换映射为顶点在 $\left(0, 0\right), \left(1, 1\right), \left(2, 0\right), \left(1, -1\right)$ 的菱形支撑区域）、$U$ 的边缘 PDF，并判断 $U, V$ 是否独立。
:::

::: solution {fold="closed"}
逆变换 $x = \left(u + v\right)/2, y = \left(u - v\right)/2$，雅可比行列式绝对值为 $1/2$；联合密度在菱形区域 $0 \leq u + v \leq 2, 0 \leq u - v \leq 2$ 内为 $1/2$，外部为 $0$；$U$ 的边缘密度为三角分布 $f_U\left(u\right) = u$（$0 \leq u \leq 1$）、$2 - u$（$1 < u \leq 2$）；因支撑非矩形，$U, V$ 不独立。
:::

::: exercise {#ex-prob-78 title="独立和与卷积计算"}
使用卷积积分或生成函数分别完成以下计算：

1. 两个独立 $\mathcal{U}\left(0, 1\right)$ 随机变量之和的概率密度；
2. 两个独立 $\operatorname{Exponential}\left(\lambda\right)$ 随机变量之和的概率密度；
3. 证明独立且速率参数相同的两个伽马随机变量之和仍服从伽马分布。
:::

::: solution {fold="closed"}
1. 密度为对称三角分布（同@ref(ex-prob-77) 中的 $f_U$）；
2. $f\left(z\right) = \lambda^2 z \mathrm{e}^{-\lambda z}$（$z \geq 0$）；
3. 同速率独立伽马变量 MGF 相乘得 $\left(\frac{\beta}{\beta - t}\right)^{\alpha_1 + \alpha_2}$，故服从 $\operatorname{Gamma}\left(\alpha_1 + \alpha_2, \beta\right)$。
:::

::: exercise {#ex-prob-79 title="次序统计量"}
设 $X_1, \dots, X_{10} \iid \mathcal{U}\left(0, 1\right)$，令 $M = \max_i X_i$，$m = \min_i X_i$。求 $M, m$ 的 CDF、PDF 与数学期望，并进一步求第 $4$ 小的次序统计量 $X_{\left(4\right)}$ 的概率分布、期望和方差。
:::

::: solution {fold="closed"}
$F_M\left(x\right) = x^{10}, f_M\left(x\right) = 10 x^9$，$F_m\left(x\right) = 1 - \left(1 - x\right)^{10}, f_m\left(x\right) = 10\left(1 - x\right)^9$，均值分别为 $10/11$ 与 $1/11$；$X_{\left(4\right)} \sim \operatorname{Beta}\left(4, 7\right)$，均值 $4/11$，方差 $28 / \left(121 \times 12\right) = 7/363$。
:::

::: exercise {#ex-prob-80 title="狄利克雷、威沙特与 Copula"}
完成以下三个多元分布问题：

1. 若 $\mathbf{P} \sim \operatorname{Dirichlet}\left(2, 3, 5\right)$，求均值向量、各分量方差以及 $\operatorname{Cov}\left(P_1, P_2\right)$；
2. 若 $\mathbf{X}_i \iid \mathcal{N}\left(\mathbf{0}, \boldsymbol{\Sigma}\right)$ 且 $\displaystyle \mathbf{W} = \sum_{i=1}^{10} \mathbf{X}_i \mathbf{X}_i^{\mathsf{T}}$，求 $\mathbf{W}$ 的分布及期望矩阵；
3. 证明独立 Copula 为 $C\left(u, v\right) = u v$，并说明为什么只知道两个随机变量的边缘分布无法唯一确定它们的联合分布。
:::

::: solution {fold="closed"}
1. 均值向量 $\left(0.2, 0.3, 0.5\right)^{\mathsf{T}}$，方差依次为 $0.16/11, 0.21/11, 0.25/11$，$\operatorname{Cov}\left(P_1, P_2\right) = -0.06/11$；
2. $\mathbf{W} \sim \mathcal{W}_p\left(10, \boldsymbol{\Sigma}\right)$，$\mathbb{E}\left[\mathbf{W}\right] = 10\boldsymbol{\Sigma}$；
3. 独立时联合 CDF 分解为边缘之积故 $C\left(u, v\right) = u v$，而 $\left(U, U\right)$ 与 $\left(U, 1 - U\right)$ 具有相同边缘 $\mathcal{U}\left(0, 1\right)$ 却有完全不同的联合分布。
:::

### 矩、矩生成函数与特征函数

::: exercise {#ex-prob-81 title="原点矩与中心矩"}
设 $X \sim \mathcal{U}\left(0, 2\right)$，推导任意正整数阶的原点矩 $m_n = \mathbb{E}\left[X^n\right]$，并求前四阶原点矩和前四阶中心矩。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[X^n\right] = \frac{2^n}{n + 1}$；前四阶原点矩 $1, 4/3, 2, 16/5$；前四阶中心矩 $0, 1/3, 0, 1/5$。
:::

::: exercise {#ex-prob-82 title="指数分布的偏度与峰度"}
设 $X \sim \operatorname{Exponential}\left(\lambda\right)$，推导任意阶原点矩，计算三阶与四阶中心矩，求偏度、峰度及超额峰度，并说明这些标准化数字特征是否依赖参数 $\lambda$。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[X^n\right] = n! / \lambda^n$；$\mu_3 = 2/\lambda^3$，$\mu_4 = 9/\lambda^4$；偏度 $2$，峰度 $9$，超额峰度 $6$，均与尺度/速率参数 $\lambda$ 无关。
:::

::: exercise {#ex-prob-83 title="矩生成函数推导"}
分别从 MGF 的定义出发，推导 $X \sim \operatorname{Bernoulli}\left(p\right)$、$Y \sim \operatorname{Poisson}\left(\lambda\right)$、$Z \sim \mathcal{N}\left(\mu, \sigma^2\right)$ 的矩生成函数，并利用一阶、二阶导数验证它们的期望与方差。
:::

::: solution {fold="closed"}
伯努利：$M_X\left(t\right) = 1 - p + p \mathrm{e}^t$；泊松：$M_Y\left(t\right) = \mathrm{e}^{\lambda\left(\mathrm{e}^t - 1\right)}$；正态：$M_Z\left(t\right) = \mathrm{e}^{\mu t + \sigma^2 t^2 / 2}$；由 $M'\left(0\right)$ 与 $M''\left(0\right) - \left(M'\left(0\right)\right)^2$ 即验均值与方差。
:::

::: exercise {#ex-prob-84 title="根据 MGF 识别分布"}
已知四个随机变量的 MGF 分别为

$$
\begin{aligned}
M_1\left(t\right) &= \left(0.3 + 0.7 \mathrm{e}^t\right)^8, \\
M_2\left(t\right) &= \mathrm{e}^{3\left(\mathrm{e}^t - 1\right)}, \\
M_3\left(t\right) &= \mathrm{e}^{2 t + 8 t^2}, \\
M_4\left(t\right) &= \left(1 - 2 t\right)^{-5}.
\end{aligned}
$$ {numbered=false}

  识别每个随机变量的概率分布及参数，并求期望与方差。
:::

::: solution {fold="closed"}
各 MGF 对应的分布与数字特征如下表：

| **MGF** | **识别分布** | **均值** | **方差** |
| --- | --- | --- | --- |
| $M_1\left(t\right)$ | $\operatorname{Binomial}\left(8, 0.7\right)$ | $5.6$ | $1.68$ |
| $M_2\left(t\right)$ | $\operatorname{Poisson}\left(3\right)$ | $3$ | $3$ |
| $M_3\left(t\right)$ | $\mathcal{N}\left(2, 16\right)$ | $2$ | $16$ |
| $M_4\left(t\right)$ | $\operatorname{Gamma}\left(5, 0.5\right)$ | $10$ | $20$ |
:::

::: exercise {#ex-prob-85 title="均匀分布的特征函数"}
设 $X \sim \mathcal{U}\left(-a, a\right)$，从定义出发推导 $\varphi_X\left(t\right) = \mathbb{E}\left[\mathrm{e}^{\mathrm{i} t X}\right]$，并利用泰勒级数展开验证 $X$ 的期望与方差。
:::

::: solution {fold="closed"}
$\varphi_X\left(t\right) = \frac{\sin\left(a t\right)}{a t}$（$t = 0$ 处取极限值 $1$）；展开 $\varphi_X\left(t\right) = 1 - \frac{a^2 t^2}{6} + O\left(t^4\right)$，对比系数得均值 $0$、方差 $a^2 / 3$。
:::

::: exercise {#ex-prob-86 title="MGF 与特征函数的存在性"}
设 $X \sim \operatorname{Exponential}\left(\lambda\right)$，推导 MGF 与 CF 并说明 MGF 的有效定义域。进一步解释：为什么特征函数对任意实值随机变量都存在？为什么柯西分布的 MGF 在零点邻域内不存在？MGF 与 CF 之间有何联系？
:::

::: solution {fold="closed"}
$M_X\left(t\right) = \frac{\lambda}{\lambda - t}$（$t < \lambda$），$\varphi_X\left(t\right) = \frac{\lambda}{\lambda - \mathrm{i} t}$。因 $\left\lvert \mathrm{e}^{\mathrm{i} t X} \right\rvert = 1$ 恒有界故 CF 恒存在；柯西分布的 $x^{-2}$ 尾部无法抵消 $\mathrm{e}^{t x}$ 的指数增长故 MGF 不存在；在解析延拓域内 $\varphi_X\left(t\right) = M_X\left(\mathrm{i} t\right)$。
:::

::: exercise {#ex-prob-87 title="概率生成函数"}
设 $X \sim \operatorname{Poisson}\left(\lambda\right)$，推导其 PGF，并利用 PGF 求 $\mathbb{E}\left[X\right]$、$\mathbb{E}\left[X\left(X - 1\right)\right]$ 及 $\operatorname{Var}\left(X\right)$。
:::

::: solution {fold="closed"}
$G_X\left(z\right) = \mathrm{e}^{\lambda\left(z - 1\right)}$；$G'\left(1\right) = \lambda$，$G''\left(1\right) = \lambda^2$，$\operatorname{Var}\left(X\right) = G''\left(1\right) + G'\left(1\right) - \left(G'\left(1\right)\right)^2 = \lambda$。
:::

::: exercise {#ex-prob-88 title="累积量生成函数"}
设 $X \sim \mathcal{N}\left(\mu, \sigma^2\right)$，求 CGF 与前六阶累积量；再对 $Y \sim \operatorname{Poisson}\left(\lambda\right)$ 完成相同计算，并解释为什么累积量在独立随机变量求和时特别方便。
:::

::: solution {fold="closed"}
正态分布 $K_X\left(t\right) = \mu t + \frac{1}{2}\sigma^2 t^2$，前六阶累积量为 $\mu, \sigma^2, 0, 0, 0, 0$；泊松分布 $K_Y\left(t\right) = \lambda\left(\mathrm{e}^t - 1\right)$，所有正整数阶累积量均为 $\lambda$。独立和的 MGF 相乘取对数后化为 CGF 相加，故各阶累积量直接可加。
:::

::: exercise {#ex-prob-89 title="伽马分布的拉普拉斯变换"}
设 $X \sim \operatorname{Gamma}\left(\alpha, \beta\right)$，推导其拉普拉斯变换 $\mathcal{L}_X\left(s\right) = \mathbb{E}\left[\mathrm{e}^{-s X}\right]$，进一步推导 MGF 与 CF，并验证指数分布是伽马分布的特殊情况。
:::

::: solution {fold="closed"}
$\mathcal{L}_X\left(s\right) = \left(\frac{\beta}{\beta + s}\right)^\alpha$（$s > -\beta$），$M_X\left(t\right) = \left(\frac{\beta}{\beta - t}\right)^\alpha$（$t < \beta$），$\varphi_X\left(t\right) = \left(\frac{\beta}{\beta - \mathrm{i} t}\right)^\alpha$；令 $\alpha = 1$ 即退化为指数分布。
:::

::: exercise {#ex-prob-90 title="特征函数证明中心极限定理"}
设 $X_1, X_2, \dots \iid F$，且 $\mathbb{E}\left[X_i\right] = 0$，$\operatorname{Var}\left(X_i\right) = 1$，令 $S_n = \left(X_1 + \cdots + X_n\right)/\sqrt{n}$。

1. 写出 $S_n$ 的特征函数；
2. 证明 $\varphi_X\left(t\right) = 1 - t^2 / 2 + o\left(t^2\right)$；
3. 证明 $\displaystyle \lim_{n \to \infty} \varphi_{S_n}\left(t\right) = \mathrm{e}^{-t^2 / 2}$；
4. 使用勒维连续性定理完成中心极限定理的证明。
:::

::: solution {fold="closed"}
$\varphi_{S_n}\left(t\right) = \left(\varphi_X\left(t/\sqrt{n}\right)\right)^n = \left(1 - \frac{t^2}{2 n} + o\left(1/n\right)\right)^n \to \mathrm{e}^{-t^2/2}$，由勒维连续性定理即证 $S_n \xrightarrow{d} \mathcal{N}\left(0, 1\right)$（完整推导见@ref(thm-prob-clt)）。
:::

### 极限定理、概率不等式与测度论

::: exercise {#ex-prob-91 title="弱大数定律与样本量估计"}
设 $X_i \iid \operatorname{Bernoulli}\left(0.6\right)$，定义 $\displaystyle \overline{X}_n = \frac{1}{n}\sum_{i=1}^n X_i$。求 $\mathbb{E}\left[\overline{X}_n\right]$ 与 $\operatorname{Var}\left(\overline{X}_n\right)$，利用切比雪夫不等式证明 $\overline{X}_n \xrightarrow{P} 0.6$，并求至少需要多少样本才能通过该不等式保证 $\mathbb{P}\left(\left\lvert \overline{X}_n - 0.6 \right\rvert \geq 0.05\right) \leq 0.01$。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[\overline{X}_n\right] = 0.6$，$\operatorname{Var}\left(\overline{X}_n\right) = 0.24 / n$；由切比雪夫不等式 $\mathbb{P}\left(\left\lvert \overline{X}_n - 0.6 \right\rvert \geq \varepsilon\right) \leq \frac{0.24}{n\varepsilon^2} \to 0$；令 $\frac{0.24}{n\left(0.05\right)^2} \leq 0.01$ 得 $n \geq 9600$。
:::

::: exercise {#ex-prob-92 title="中心极限定理近似"}
设每件产品重量独立同分布，均值为 $500\,\mathrm{g}$，标准差为 $20\,\mathrm{g}$。随机抽取 $100$ 件产品，使用中心极限定理近似计算：

1. 样本平均重量位于 $496\,\mathrm{g}$ 至 $504\,\mathrm{g}$ 的概率；
2. 总重量超过 $50.5\,\mathrm{kg}$ 的概率；
3. 若希望样本平均值的标准误差不超过 $1\,\mathrm{g}$，需要多少个样本。
:::

::: solution {fold="closed"}
样本均值近似服从 $\mathcal{N}\left(500, 4\right)$；两概率分别约为 $2\Phi\left(2\right) - 1 \approx 0.9545$ 与 $1 - \Phi\left(2.5\right) \approx 0.00621$；令 $20/\sqrt{n} \leq 1$ 得 $n \geq 400$。
:::

::: exercise {#ex-prob-93 title="马尔可夫与切比雪夫不等式"}
设非负随机变量 $X$ 满足 $\mathbb{E}\left[X\right] = 10$，$\operatorname{Var}\left(X\right) = 4$。分别利用马尔可夫与切比雪夫不等式求 $\mathbb{P}\left(X \geq 20\right)$ 的上界，再求 $\mathbb{P}\left(6 < X < 14\right)$ 的下界。
:::

::: solution {fold="closed"}
马尔可夫上界 $10/20 = 0.5$，切比雪夫上界 $4/10^2 = 0.04$；$\mathbb{P}\left(6 < X < 14\right) \geq 1 - 4/4^2 = 0.75$。
:::

::: exercise {#ex-prob-94 title="霍夫丁不等式与样本量"}
设 $X_i \iid \operatorname{Bernoulli}\left(p\right)$，利用霍夫丁不等式证明 $\mathbb{P}\left(\left\lvert \overline{X}_n - p \right\rvert \geq \varepsilon\right) \leq 2 \mathrm{e}^{-2 n \varepsilon^2}$。若希望绝对误差不超过 $0.01$ 的概率至少达到 $99\%$，求该不等式给出的样本数量下界。
:::

::: solution {fold="closed"}
对 $\left[0, 1\right]$ 值独立变量之和施加霍夫丁不等式即得上界 $2 \mathrm{e}^{-2 n \varepsilon^2}$；由 $2 \mathrm{e}^{-2 n \left(0.01\right)^2} \leq 0.01$ 得 $n \geq \frac{\ln 200}{2 \times 10^{-4}} \approx 26491.59$，至少需 $26492$ 个样本。
:::

::: exercise {#ex-prob-95 title="随机变量序列收敛判别"}
判断以下随机变量序列的收敛性质（依概率、依分布、均方收敛及几乎必然收敛）：

1. 情形 A：$X_n = Z / n$，$Z \sim \mathcal{N}\left(0, 1\right)$；
2. 情形 B：$X_n$ 以概率 $1/n$ 取值 $n$、以概率 $1 - 1/n$ 取值 $0$（分别考虑各 $X_n$ 相互独立与由同一均匀变量构造的情形）；
3. 情形 C：$X_n = \left(-1\right)^n Z$，$Z \sim \mathcal{N}\left(0, 1\right)$。
:::

::: solution {fold="closed"}
情形 A：四种收敛均成立且极限为 $0$；情形 B：依概率、依分布收敛于 $0$，因 $\mathbb{E}\left[X_n^2\right] = n$ 不均方收敛，各 $X_n$ 独立时由第二波莱尔–坎泰利引理不几乎必然收敛，若取 $X_n = n\mathbf{1}_{\left\{U < 1/n\right\}}$ 则几乎必然收敛于 $0$；情形 C：仅依分布收敛于 $\mathcal{N}\left(0, 1\right)$，其余三种收敛均不成立。
:::

::: exercise {#ex-prob-96 title="波莱尔–坎泰利引理应用"}
设事件序列 $\left\{A_n\right\}$ 满足 $\mathbb{P}\left(A_n\right) = 1 / n^2$，证明 $\mathbb{P}\left(A_n \text{ i.o.}\right) = 0$。如果改为 $\mathbb{P}\left(A_n\right) = 1 / n$ 且所有事件相互独立，讨论结果如何变化。
:::

::: solution {fold="closed"}
因 $\displaystyle \sum_{n=1}^\infty n^{-2} < +\infty$，由第一波莱尔–坎泰利引理得 $\mathbb{P}\left(A_n \text{ i.o.}\right) = 0$；当 $\mathbb{P}\left(A_n\right) = 1/n$ 且独立时，因调和级数发散，由第二波莱尔–坎泰利引理得 $\mathbb{P}\left(A_n \text{ i.o.}\right) = 1$。
:::

::: exercise {#ex-prob-97 title="$\\sigma$-代数与可测性检验"}
设 $\Omega = \left\{1, 2, 3, 4\right\}$，集合族 $\mathcal{F} = \left\{\emptyset, \left\{1, 2\right\}, \left\{3, 4\right\}, \Omega\right\}$：

1. 证明 $\mathcal{F}$ 是 $\sigma$-代数；
2. 若 $\PP\left(\left\{1, 2\right\}\right) = 0.3$，求其他可测事件的概率；
3. 判断 $X\left(\omega\right) = \omega$ 是否相对于 $\mathcal{F}$ 可测；
4. 构造一个非恒定的、相对于 $\mathcal{F}$ 可测的随机变量。
:::

::: solution {fold="closed"}
$\mathcal{F}$ 含 $\emptyset, \Omega$ 且对补与可列并封闭故为 $\sigma$-代数；$\PP\left(\left\{3, 4\right\}\right) = 0.7$，$\mathbb{P}\left(\emptyset\right) = 0$，$\mathbb{P}\left(\Omega\right) = 1$；$X\left(\omega\right) = \omega$ 不可测（$X^{-1}\left(\left\{1\right\}\right) = \left\{1\right\} \notin \mathcal{F}$）；非恒定可测变量如 $Y = \mathbf{1}_{\left\{1, 2\right\}}$。
:::

::: exercise {#ex-prob-98 title="条件期望与拉东–尼科迪姆测度变换"}
设 $\Omega = \left[0, 1\right]$，$\PP$ 为均匀概率测度，$X\left(\omega\right) = \omega^2$，令 $\mathcal{G} = \sigma\left(\left[0, 1/2\right]\right)$。

1. 求 $\mathbb{E}\left[X \mid \mathcal{G}\right]$；
2. 定义新测度 $\displaystyle \QQ\left(A\right) = \int_A 2\omega \dif \PP\left(\omega\right)$，证明 $\QQ$ 是概率测度，并求 $\frac{\mathrm{d} \QQ}{\mathrm{d} \PP}$ 与 $\EE_{\QQ}\left[X\right]$。
:::

::: solution {fold="closed"}
条件期望在原子 $\left[0, 1/2\right]$ 与 $\left(1/2, 1\right]$ 上分别取平均：

$$
\mathbb{E}\left[X \mid \mathcal{G}\right]\left(\omega\right) = \begin{cases} 1/12, & 0 \leq \omega \leq 1/2, \\ 7/12, & 1/2 < \omega \leq 1. \end{cases}
$$ {numbered=false}

因 $2\omega \geq 0$ 且 $\displaystyle \int_0^1 2\omega \dif \omega = 1$，$\QQ$ 为概率测度，$\frac{\mathrm{d} \QQ}{\mathrm{d} \PP} = 2\omega$，$\displaystyle \EE_{\QQ}\left[X\right] = \int_0^1 2\omega^3 \dif \omega = 1/2$。
:::

::: exercise {#ex-prob-99 title="积分与极限交换反例"}
设 $X_n\left(\omega\right) = n\mathbf{1}_{\left(0, 1/n\right)}\left(\omega\right)$，其中 $\omega \sim \mathcal{U}\left(0, 1\right)$。

1. 证明 $X_n \xrightarrow{\mathrm{a.s.}} 0$；
2. 计算 $\mathbb{E}\left[X_n\right]$，判断 $\displaystyle \lim_{n \to \infty} \mathbb{E}\left[X_n\right]$ 是否等于 $\displaystyle \mathbb{E}\left[\lim_{n \to \infty} X_n\right]$；
3. 为什么不能直接使用控制收敛定理（DCT）？说明此例中法图引理给出的结论。
:::

::: solution {fold="closed"}
对任意 $\omega \in \left(0, 1\right)$，取 $n > 1/\omega$ 即有 $X_n\left(\omega\right) = 0$，故 $X_n \xrightarrow{\mathrm{a.s.}} 0$；但 $\mathbb{E}\left[X_n\right] = 1$，故极限与期望不可交换；因 $\sup_n X_n\left(\omega\right) \geq 1/\omega$ 不可积，不存在可积控制函数，DCT 不适用；法图引理仅保证 $\displaystyle 0 = \mathbb{E}\left[\liminf X_n\right] \leq \liminf \mathbb{E}\left[X_n\right] = 1$。
:::

::: exercise {#ex-prob-100 title="指数样本最大值的极值极限"}
设 $X_i \iid \operatorname{Exponential}\left(\lambda\right)$，定义 $M_n = \max\left(X_1, \dots, X_n\right)$：

1. 求 $M_n$ 的精确 CDF；
2. 定义归一化变量 $Y_n = \lambda M_n - \ln n$，推导 $Y_n$ 的 CDF 并证明 $Y_n \xrightarrow{d} \operatorname{Gumbel}\left(0, 1\right)$；
3. 求 $\mathbb{E}\left[M_n\right]$，并说明最大值的典型增长速度与样本均值收敛规律的不同。
:::

::: solution {fold="closed"}
$F_{M_n}\left(x\right) = \left(1 - \mathrm{e}^{-\lambda x}\right)^n$（$x \geq 0$）；对 $y \geq -\ln n$ 有 $F_{Y_n}\left(y\right) = \left(1 - \mathrm{e}^{-y}/n\right)^n \to \exp\left(-\mathrm{e}^{-y}\right)$（即 $\operatorname{Gumbel}\left(0, 1\right)$）；由无记忆性分解相邻次序间距得 $\displaystyle \mathbb{E}\left[M_n\right] = \frac{1}{\lambda}\sum_{k=1}^n \frac{1}{k} \sim \frac{\ln n}{\lambda}$，最大值按对数速率发散增长，而样本均值收敛于常数 $1/\lambda$。
:::

### 随机过程、随机采样与蒙特卡洛方法

::: exercise {#ex-prob-101 title="一维对称随机游走"}
设 $\displaystyle S_n = \sum_{i=1}^n X_i$，其中 $X_i$ 独立同分布且 $\mathbb{P}\left(X_i = 1\right) = \mathbb{P}\left(X_i = -1\right) = 0.5$。求 $\mathbb{E}\left[S_n\right]$、$\operatorname{Var}\left(S_n\right)$、$\mathbb{P}\left(S_{10} = 0\right)$、$\mathbb{P}\left(S_{10} = 4\right)$ 及 $\operatorname{Cov}\left(S_m, S_n\right)$。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[S_n\right] = 0$，$\operatorname{Var}\left(S_n\right) = n$；$\mathbb{P}\left(S_{10} = 0\right) = \binom{10}{5}/2^{10}$，$\mathbb{P}\left(S_{10} = 4\right) = \binom{10}{7}/2^{10}$；$\operatorname{Cov}\left(S_m, S_n\right) = \min\left(m, n\right)$。
:::

::: exercise {#ex-prob-102 title="两状态马尔可夫链"}
某随机系统有两个状态 A、B，转移矩阵为

$$
\mathbf{P} = \begin{bmatrix} 0.8 & 0.2 \\ 0.3 & 0.7 \end{bmatrix}.
$$ {numbered=false}

  假设初始状态为 A，求一步后处于 B 的概率、两步后的状态概率分布、$\mathbf{P}^2$、平稳分布 $\boldsymbol{\pi}$ 以及 $n \to \infty$ 时的状态概率。
:::

::: solution {fold="closed"}
一步后在 B 的概率 $0.2$；两步后分布 $\left(0.7, 0.3\right)$；

$$
\mathbf{P}^2 = \begin{bmatrix} 0.7 & 0.3 \\ 0.45 & 0.55 \end{bmatrix},
$$ {numbered=false}

解 $\boldsymbol{\pi} \mathbf{P} = \boldsymbol{\pi}$ 得唯一平稳分布与极限分布 $\boldsymbol{\pi} = \left(0.6, 0.4\right)$。
:::

::: exercise {#ex-prob-103 title="齐次泊松过程"}
顾客到达某商店的过程是速率为每小时 $6$ 人的齐次泊松过程。求：

1. 半小时内恰好到达 $2$ 人的概率；
2. 一小时内没有顾客到达的概率；
3. 下一位顾客在 $10$ 分钟内到达的概率；
4. 第 $3$ 位顾客到达的时间分布及平均等待时间。
:::

::: solution {fold="closed"}
$\mathbb{P}\left(N\left(0.5\right) = 2\right) = \frac{9}{2} \mathrm{e}^{-3}$；一小时无人到达概率 $\mathrm{e}^{-6}$；$10$ 分钟内下一位到达概率 $1 - \mathrm{e}^{-1}$；第 $3$ 位顾客到达时间服从 $\operatorname{Gamma}\left(3, 6\right)$，平均等待 $0.5$ 小时。
:::

::: exercise {#ex-prob-104 title="标准布朗运动"}
设 $W_t$ 为标准布朗运动。求 $W_2$、$W_5 - W_2$、$W_2 + W_5$、$2 W_3 - W_1$ 各自的概率分布，计算 $\operatorname{Cov}\left(W_2, W_5\right)$、$\operatorname{Corr}\left(W_2, W_5\right)$ 以及条件分布 $W_5 \mid \left(W_2 = 1\right)$。
:::

::: solution {fold="closed"}
四个分布依次为 $\mathcal{N}\left(0, 2\right)$、$\mathcal{N}\left(0, 3\right)$、$\mathcal{N}\left(0, 11\right)$、$\mathcal{N}\left(0, 9\right)$；$\operatorname{Cov}\left(W_2, W_5\right) = 2$，$\operatorname{Corr}\left(W_2, W_5\right) = \sqrt{2/5}$；$W_5 \mid \left(W_2 = 1\right) \sim \mathcal{N}\left(1, 3\right)$。
:::

::: exercise {#ex-prob-105 title="随机游走与鞅"}
设 $\displaystyle S_n = \sum_{i=1}^n X_i$，其中 $X_i$ 独立同分布、均值为 $0$、方差为 $\sigma^2$，令 $\mathcal{F}_n = \sigma\left(X_1, \dots, X_n\right)$。证明 $M_n = S_n$ 与 $N_n = S_n^2 - n\sigma^2$ 均为鞅，并说明为什么随机游走的平方本身通常不是鞅。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[S_{n+1} \mid \mathcal{F}_n\right] = S_n$；展开平方得 $\mathbb{E}\left[S_{n+1}^2 \mid \mathcal{F}_n\right] = S_n^2 + \sigma^2$，故 $\mathbb{E}\left[N_{n+1} \mid \mathcal{F}_n\right] = N_n$。当 $\sigma^2 > 0$ 时，$S_n^2$ 具有严格正向漂移，是严格下鞅而非鞅（详见@ref(ex-prob-rw-martingale)）。
:::

::: exercise {#ex-prob-106 title="逆变换采样推导"}
设 $U \sim \mathcal{U}\left(0, 1\right)$，利用逆变换法分别推导生成 $\operatorname{Exponential}\left(\lambda\right)$、$\operatorname{Pareto}\left(x_m, \alpha\right)$、$\operatorname{Weibull}\left(k, \lambda\right)$ 与 $\operatorname{Logistic}\left(\mu, s\right)$ 随机变量的闭式公式，并写出相应算法步骤。
:::

::: solution {fold="closed"}
四种逆变换采样公式（数值实现时取 $1 - U$ 或截断以避免对 $0$ 取对数）分别为：

$$
\begin{aligned}
X_{\mathrm{Exp}} &= -\frac{\ln\left(1 - U\right)}{\lambda}, \\
X_{\mathrm{Pareto}} &= x_m \left(1 - U\right)^{-1/\alpha}, \\
X_{\mathrm{Weibull}} &= \lambda\left(-\ln\left(1 - U\right)\right)^{1/k}, \\
X_{\mathrm{Logistic}} &= \mu + s\ln\frac{U}{1 - U}.
\end{aligned}
$$ {numbered=false}
:::

::: exercise {#ex-prob-107 title="Box–Muller 变换证明"}
设 $U_1, U_2 \iid \mathcal{U}\left(0, 1\right)$，定义 $Z_1 = \sqrt{-2\ln U_1}\cos\left(2\pi U_2\right)$，$Z_2 = \sqrt{-2\ln U_1}\sin\left(2\pi U_2\right)$。证明 $Z_1, Z_2$ 是两个相互独立的标准正态随机变量，并说明如何通过数值模拟验证其均值、方差与相关性。
:::

::: solution {fold="closed"}
令 $R = \sqrt{-2\ln U_1}, \Theta = 2\pi U_2$，联合密度 $f_{R,\Theta}\left(r, \theta\right) = \frac{r}{2\pi}\mathrm{e}^{-r^2/2}$；转直角坐标除以雅可比 $r$ 得 $f\left(z_1, z_2\right) = \frac{1}{2\pi}\mathrm{e}^{-\left(z_1^2 + z_2^2\right)/2}$，证毕（详见@ref(prop-prob-box-muller)）。数值模拟可生成 $10^5$ 对样本检验样本均值近 $0$、方差近 $1$ 且样本相关系数近 $0$。
:::

::: exercise {#ex-prob-108 title="蒙特卡洛估计圆周率"}
在单位正方形中均匀采样 $\left(X_i, Y_i\right) \sim \mathcal{U}\left(\left[0, 1\right]^2\right)$，定义 $I_i = \mathbf{1}_{\left\{X_i^2 + Y_i^2 \leq 1\right\}}$，构造蒙特卡洛估计量 $\displaystyle \hat{\pi}_N = \frac{4}{N}\sum_{i=1}^N I_i$。证明其无偏性，推导方差与标准误差，使用 CLT 构造近似 $95\%$ 置信区间，并求使标准误差不超过 $0.001$ 所需的样本数量。
:::

::: solution {fold="closed"}
因 $I_i \sim \operatorname{Bernoulli}\left(\pi / 4\right)$，故 $\mathbb{E}\left[\hat{\pi}_N\right] = \pi$，$\operatorname{Var}\left(\hat{\pi}_N\right) = \frac{4\pi - \pi^2}{N}$；近似 $95\%$ 置信区间为 $\hat{\pi}_N \pm 1.96\sqrt{\left(4\hat{\pi}_N - \hat{\pi}_N^2\right)/N}$；令 $\sqrt{\left(4\pi - \pi^2\right)/N} \leq 0.001$ 得最少需 $N \geq 2696767$ 个样本。
:::

::: exercise {#ex-prob-109 title="重要性采样方差对比"}
考虑积分 $\displaystyle I = \int_0^1 x^2 \dif x$，分别使用三种提议密度进行重要性采样：$p_1\left(x\right) = 1$，$p_2\left(x\right) = 2 x$，$p_3\left(x\right) = 3 x^2$（均定义于 $\left[0, 1\right]$）。写出三种蒙特卡洛估计量，证明其无偏性，计算各自方差并比较采样效率，解释为何其中一种理论上可实现零方差。
:::

::: solution {fold="closed"}
三种单次估计依次为 $X_1^2$、$X_2 / 2$ 与 $1/3$，期望均为 $1/3$；$N$ 次独立采样估计量方差分别为 $\frac{4}{45 N}$、$\frac{1}{72 N}$ 与 $0$。第三种提议密度 $p_3\left(x\right) = 3 x^2$ 严格正比于被积函数 $x^2$，每次比值恒为常数 $1/3$，从而实现零方差。
:::

::: exercise {#ex-prob-110 title="Metropolis–Hastings 采样"}
考虑双峰目标概率密度 $p\left(x\right) \propto \mathrm{e}^{-x^4 / 4 + x^2}$，使用对称高斯提议分布 $q\left(y \mid x\right) = \mathcal{N}\left(y \mid x, s^2\right)$。推导 MH 接受概率，解释为何无需目标密度归一化常数，证明算法满足细致平衡，并分析不同步长 $s$ 对接受率、自相关性与有效样本量的影响。
:::

::: solution {fold="closed"}
接受概率 $a\left(x, y\right) = \min\left(1, \exp\left(-\left(y^4 - x^4\right)/4 + y^2 - x^2\right)\right)$，未知归一化常数在比值中自动消去；由对称性 $p\left(x\right) q\left(y \mid x\right) a\left(x, y\right) = q\left(y \mid x\right)\min\left(p\left(x\right), p\left(y\right)\right)$ 严格满足细致平衡（@ref(thm-prob-mh)）。理论均值为 $0$，数值积分方差约 $1.6655$；步长过小导致链混合缓慢、自相关极高，步长过大则接受率过低，需综合有效样本量（ESS）调节步长。
:::

### 数理统计、信息论及跨学科综合应用

::: exercise {#ex-prob-111 title="Beta–二项贝叶斯推断"}
设伯努利事件成功概率 $p$ 未知，先验为 $p \sim \operatorname{Beta}\left(2, 2\right)$。进行 $20$ 次条件独立试验并观察到 $15$ 次成功。求后验分布、MLE、MAP、后验均值与方差、下一次试验成功的后验预测概率，以及未来 $5$ 次试验恰好成功 $3$ 次的后验预测概率。
:::

::: solution {fold="closed"}
后验分布 $p \mid D \sim \operatorname{Beta}\left(17, 7\right)$；$\hat{p}_{\mathrm{MLE}} = 15/20 = 0.75$，$\hat{p}_{\mathrm{MAP}} = 16/22 = 8/11$；后验均值 $17/24$，后验方差 $119/14400$；下一次成功预测概率 $17/24$；未来 $5$ 次恰成功 $3$ 次的 Beta–二项预测概率为 $\binom{5}{3}\frac{B\left(20, 9\right)}{B\left(17, 7\right)} \approx 0.27607$。
:::

::: exercise {#ex-prob-112 title="正态总体极大似然估计"}
设 IID 正态样本 $D = \left\{2, 4, 5, 7, 8, 10\right\}$ 来自 $\mathcal{N}\left(\mu, \sigma^2\right)$。从似然函数出发推导 $\mu$ 与 $\sigma^2$ 的最大似然估计并计算具体数值，比较 MLE 方差估计与无偏样本方差，说明两种方差估计量的偏差性质。
:::

::: solution {fold="closed"}
对数似然 $\displaystyle \ell\left(\mu, \sigma^2\right) = -\frac{n}{2}\ln\left(2\pi\sigma^2\right) - \frac{1}{2\sigma^2}\sum_{i=1}^n \left(x_i - \mu\right)^2$，求偏导令零得 $\hat{\mu} = \overline{x} = 6$，$\displaystyle \hat{\sigma}_{\mathrm{MLE}}^2 = \frac{1}{6}\sum_{i=1}^6 \left(x_i - 6\right)^2 = 7$；无偏样本方差 $S^2 = 42/5 = 8.4$；MLE 方差估计期望为 $\frac{n - 1}{n}\sigma^2$，存在向下偏差。
:::

::: exercise {#ex-prob-113 title="熵、交叉熵与 KL 散度计算"}
给定离散分布 $P = \left(0.5, 0.3, 0.2\right)$ 与 $Q = \left(0.4, 0.4, 0.2\right)$。以 $2$ 为底的对数计算 $H\left(P\right)$、$H\left(Q\right)$、$H\left(P, Q\right)$、$D_{\mathrm{KL}}\left(P \| Q\right)$ 与 $D_{\mathrm{KL}}\left(Q \| P\right)$，并验证 $H\left(P, Q\right) = H\left(P\right) + D_{\mathrm{KL}}\left(P \| Q\right)$。
:::

::: solution {fold="closed"}
以 $2$ 为底（单位 bit）：$H\left(P\right) \approx 1.48548$，$H\left(Q\right) \approx 1.52193$，$H\left(P, Q\right) \approx 1.52193$，$D_{\mathrm{KL}}\left(P \| Q\right) \approx 0.03645$，$D_{\mathrm{KL}}\left(Q \| P\right) \approx 0.03724$；严格满足 $H\left(P, Q\right) = H\left(P\right) + D_{\mathrm{KL}}\left(P \| Q\right)$，且体现 KL 散度的非对称性。
:::

::: exercise {#ex-prob-114 title="高斯–高斯共轭贝叶斯推断"}
设未知参数先验 $\mu \sim \mathcal{N}\left(0, 4\right)$，观测模型 $X_i \mid \mu \sim \mathcal{N}\left(\mu, 1\right)$（给定 $\mu$ 后条件独立），观测数据 $D = \left\{2, 3, 4\right\}$。求 $\mu$ 的后验分布、MAP、后验均值以及下一次观测的后验预测分布。
:::

::: solution {fold="closed"}
后验精度 $\sigma_{\mathrm{post}}^{-2} = 1/4 + 3 = 13/4$，故 $\mu \mid D \sim \mathcal{N}\left(36/13, 4/13\right)$；MAP 与后验均值均为 $36/13$；后验预测分布 $X_{\mathrm{new}} \mid D \sim \mathcal{N}\left(36/13, 17/13\right)$。
:::

::: exercise {#ex-prob-115 title="计算机图形学——半球重要性采样"}
在单位半球 $\Omega^+$ 上考虑积分 $\displaystyle I = \int_{\Omega^+} \cos\theta \dif \omega$（$\mathrm{d}\omega = \sin\theta \dif \theta \dif \phi$）。比较均匀半球采样 $p_1\left(\omega\right) = 1/\left(2\pi\right)$ 与余弦加权半球采样 $p_2\left(\omega\right) = \left(\cos\theta\right)/\pi$：求 $I$ 的解析解、两种蒙特卡洛估计量及其方差，证明余弦加权采样在该积分中具有零方差，并推导其逆变换采样公式。
:::

::: solution {fold="closed"}
解析解 $\displaystyle I = 2\pi\int_0^{\pi/2}\cos\theta\sin\theta \dif \theta = \pi$；均匀半球估计量 $\displaystyle \hat{I}_1 = \frac{2\pi}{N}\sum_{i=1}^N \cos\theta_i$ 方差为 $\frac{\pi^2}{3 N}$；余弦加权估计量 $\displaystyle \hat{I}_2 = \frac{1}{N}\sum_{i=1}^N \pi \equiv \pi$ 方差为 $0$；逆变换采样公式（$u, v \iid \mathcal{U}\left(0, 1\right)$）：$\phi = 2\pi v$、$\cos\theta = \sqrt{u}$，方向向量 $\omega = \left(\sqrt{1 - u}\cos\phi, \sqrt{1 - u}\sin\phi, \sqrt{u}\right)$。
:::

::: exercise {#ex-prob-116 title="计算机图形学——三维高斯泼溅"}
设三维高斯分布均值为原点，尺度矩阵为 $\mathbf{S} = \diag\left(2, 1, 0.5\right)$，绕 $z$ 轴旋转 $45^\circ$ 得旋转矩阵 $\mathbf{R}$，定义协方差矩阵 $\boldsymbol{\Sigma} = \mathbf{R} \mathbf{S} \mathbf{S}^{\mathsf{T}} \mathbf{R}^{\mathsf{T}}$。求：

1. $\mathbf{R}$ 和 $\boldsymbol{\Sigma}$ 的具体表达式；
2. $\boldsymbol{\Sigma}$ 的特征值与特征向量；
3. $\det\boldsymbol{\Sigma}$ 与三维高斯分布的归一化系数；
4. 正交投影到 $x y$ 平面后的二维协方差矩阵；
5. 透视投影下的一阶近似协方差变换公式，并解释 $\boldsymbol{\Sigma}$ 如何控制高斯椭球的形状、方向和空间尺度。
:::

::: solution {fold="closed"}
旋转矩阵与协方差矩阵为

$$
\mathbf{R} = \begin{bmatrix} \frac{\sqrt{2}}{2} & -\frac{\sqrt{2}}{2} & 0 \\ \frac{\sqrt{2}}{2} & \frac{\sqrt{2}}{2} & 0 \\ 0 & 0 & 1 \end{bmatrix}, \qquad
  \boldsymbol{\Sigma} = \begin{bmatrix} 2.5 & 1.5 & 0 \\ 1.5 & 2.5 & 0 \\ 0 & 0 & 0.25 \end{bmatrix}.
$$ {numbered=false}

特征值为 $4, 1, 0.25$（特征向量为 $\mathbf{R}$ 的三列）；$\det\boldsymbol{\Sigma} = 1$，归一化系数 $\left(2\pi\right)^{-3/2}$；正交投影至 $x y$ 平面的二维协方差为左上 $2 \times 2$ 子块；透视投影在非零深度 $z \neq 0$ 处的一阶近似为 $\boldsymbol{\Sigma}_{\mathrm{2D}} \approx \mathbf{J}\boldsymbol{\Sigma} \mathbf{J}^{\mathsf{T}}$，其中相机投影雅可比矩阵为

$$
\mathbf{J} = \begin{bmatrix} f_x / z & 0 & -f_x x / z^2 \\ 0 & f_y / z & -f_y y / z^2 \end{bmatrix}.
$$ {numbered=false}

$\boldsymbol{\Sigma}$ 的特征值平方根与特征向量分别决定高斯椭球沿三条主轴的拉伸尺度与空间朝向。
:::

::: exercise {#ex-prob-117 title="金融数学——均值方差投资组合"}
假设两资产单期收益率 $R_A, R_B$ 的参数为 $\mu_A = 0.1, \mu_B = 0.06, \sigma_A = 0.2, \sigma_B = 0.1, \rho_{AB} = 0.3$，组合收益率 $R_p = w R_A + \left(1 - w\right) R_B$。求组合期望收益率与方差函数、$w = 0.5$ 时的期望与标准差、$0 \leq w \leq 1$ 下的最小方差权重，以及当 $\rho = -1$ 时是否存在理论零方差组合。
:::

::: solution {fold="closed"}
$\mathbb{E}\left[R_p\right] = 0.06 + 0.04 w$，$\operatorname{Var}\left(R_p\right) = 0.038 w^2 - 0.008 w + 0.01$；$w = 0.5$ 时均值 $8\%$、标准差约 $12.45\%$；最小方差权重 $w^* = 0.004/0.038 = 2/19$；当 $\rho = -1$ 时令 $0.2 w = 0.1\left(1 - w\right)$ 得 $w = 1/3$ 的理论零方差对冲组合。
:::

::: exercise {#ex-prob-118 title="金融数学——正态风险与厚尾风险"}
设连续损失变量 $L \sim \mathcal{N}\left(0, 0.02^2\right)$，定义置信水平 $\alpha$ 下的 $\operatorname{VaR}_\alpha\left(L\right) = Q_L\left(\alpha\right)$ 与 $\operatorname{ES}_\alpha\left(L\right) = \mathbb{E}\left[L \mid L > Q_L\left(\alpha\right)\right]$。求 $95\%$ 与 $99\%$ 的 VaR 与 ES；若改为具有相同均值与方差的 $t_3$ 分布，求 $99\%$ VaR 并比较两者的极端风险。
:::

::: solution {fold="closed"}
正态分布 $\operatorname{VaR}_{0.95} \approx 3.2897\%$，$\operatorname{VaR}_{0.99} \approx 4.6527\%$；由 $\operatorname{ES}_\alpha = \frac{\sigma\phi\left(\Phi^{-1}\left(\alpha\right)\right)}{1 - \alpha}$ 得 $95\%$ 与 $99\%$ ES 分别约 $4.1254\%$ 与 $5.3304\%$；同方差 $t_3$ 模型 $L = \frac{0.02}{\sqrt{3}} T_3$ 的 $99\%$ VaR 约为 $5.2432\%$，厚尾分布显著放大了极端亏损。
:::

::: exercise {#ex-prob-119 title="统计物理——玻尔兹曼分布"}
设物理系统有三个非简并能级 $E_0 = 0, E_1 = \varepsilon, E_2 = 2\varepsilon$，温度 $T$ 下状态概率 $\mathbb{P}\left(E_i\right) = \mathrm{e}^{-\beta E_i}/Z$（$\beta = 1/\left(k_{\mathrm{B}} T\right)$）。求配分函数 $Z$、各状态概率、平均能量与能量方差，证明 $\mathbb{E}\left[E\right] = -\frac{\partial \ln Z}{\partial \beta}$ 与 $\operatorname{Var}\left(E\right) = \frac{\partial^{2} \ln Z}{\partial \beta^{2}}$，并分析 $T \to 0^+$ 与 $T \to +\infty$ 时的概率分布。
:::

::: solution {fold="closed"}
令 $q = \mathrm{e}^{-\beta\varepsilon}$，则 $Z = 1 + q + q^2$，各态概率为 $1/Z, q/Z, q^2/Z$；$\mathbb{E}\left[E\right] = \frac{\varepsilon\left(q + 2 q^2\right)}{Z}$，$\mathbb{E}\left[E^2\right] = \frac{\varepsilon^2\left(q + 4 q^2\right)}{Z}$，$\operatorname{Var}\left(E\right) = \mathbb{E}\left[E^2\right] - \left(\mathbb{E}\left[E\right]\right)^2$；直接对 $\ln Z$ 关于 $\beta$ 求一、二阶导数即证两恒等式；当 $\varepsilon > 0$ 且 $T \to 0^+$（$\beta \to +\infty$）时概率完全集中于基态 $E_0$，当 $T \to +\infty$（$\beta \to 0^+$）时三态趋于等概率 $1/3$。
:::

::: exercise {#ex-prob-120 title="概率分布综合仿真实验"}
设计并实现一个涵盖伯努利、二项、几何、泊松、均匀、正态、对数正态、指数、伽马、贝塔、学生 $t$、卡方、$F$、帕累托与广义极值（GEV）共 $15$ 种分布的数值仿真实验：对每种分布生成至少 $10^5$ 个独立样本，比较经验 PMF/PDF、经验 CDF 与样本一至四阶矩同理论值的吻合程度，并进一步数值验证大数定律、中心极限定理、极大似然估计、蒙特卡洛积分、区块最大值 GEV 拟合与 Beta–二项贝叶斯更新。最后从理论上解释：为什么对厚尾或无限方差分布，有限样本计算出的样本矩与经验分布可能与理论矩（或经典 CLT 预期）存在显著偏差？
:::

::: solution {fold="closed"}
对有限方差分布，大样本模拟可验证样本均值误差按 $N^{-1/2}$ 衰减且经验 CDF 一致逼近理论 CDF；而对帕累托（如 $\alpha \leq 4$）、低自由度 $t$ 分布或高 $\xi$ 极值分布，高阶总体矩发散导致有限样本算出的经验偏度与峰度剧烈震荡且缺乏极限；若方差无限，则经典有限方差 CLT 失效，规范化部分和转而趋向重尾 $\alpha$-稳定分布。
:::
