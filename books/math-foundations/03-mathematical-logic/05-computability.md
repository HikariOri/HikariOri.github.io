---
id: ch-logic-computation
title: 可计算性与递归理论
---

# 可计算性与递归理论

检查手上的四行证明，只要逐行核对规则。若手上只有结论，能否按自然数编号逐个检查候选证明？如果没有证明，搜索到哪一步才能停下来回答「没有」？

## 原始递归与计算 {#sec-logic-recursion}

先从在自然数上处处有定义的函数开始。约定 $0\in\NN$。

::: definition {#def-logic-primitive title="原始递归函数"}
从零函数、后继函数 $S$ 和投影函数 $\pi_i^k\left(x_1,\ldots,x_k\right)=x_i$ 出发，有限次使用复合和下列原始递归规则得到的函数称为**原始递归函数**（primitive recursive function）。

$$
\begin{aligned}
f\left(\vec x,0\right)&=g\left(\vec x\right),\\
f\left(\vec x,n+1\right)&=h\left(\vec x,n,f\left(\vec x,n\right)\right).
\end{aligned}
$$ {numbered=false}

其中 $g,h$ 已经构造好，$\vec x$ 表示保持不动的参数。
:::

::: example {#ex-logic-recursive-mul title="乘法的原始递归定义"}
先用 $a+0=a$、$a+\left(n+1\right)=S\left(a+n\right)$ 得到加法。定义乘法时，取 $g\left(a\right)=0$，取 $h\left(a,n,z\right)=z+a$。固定 $a=3$，各步如下。

| $n$ | 上一步的值 | 本步的值 |
| --- | --- | --- |
| 0 | 无 | 0 |
| 1 | 0 | $0+3=3$ |
| 2 | 3 | $3+3=6$ |
| 3 | 6 | $6+3=9$ |

给定第二个参数 $n$，从初值出发恰好更新 $n$ 次。由构造归纳可知，原始递归函数在每个输入上都能算完。
:::

## 无界搜索与部分函数 {#sec-logic-minimization}

若不预先限定搜索次数，可以从 $y=0$ 起依次计算 $g\left(x,y\right)$，在首次得到零时返回对应的 $y$。记为

$$
f\left(x\right)=\mu y\,\left[g\left(x,y\right)=0\right].
$$ {numbered=false}

如果始终没有零，或者在找到零以前某一步的计算就不终止，$f\left(x\right)$ 没有定义。允许在上面的生成规则中再使用这种最小化运算，得到**部分递归函数**（partial recursive function）。其中处处有定义的称为**全递归函数**（total recursive function）。

::: example {#ex-logic-square-search title="搜索平方根的两种停法"}
令 $g\left(x,y\right)=\left|y^2-x\right|$。输入 $9$ 时依次得到 $9,8,5,0$，返回 $3$。输入 $10$ 时，搜索越过 $3$ 仍会一直继续。

若问题是判定「$x$ 是否为完全平方数」，可在 $y^2>x$ 时回答否。这个停法有数学依据，因为此后平方只会更大。仅仅试过一千个候选值，并不能给任意输入作否定判断。
:::

## 算法的编码 {#sec-logic-machines}

图灵机由有限的状态、符号和转移规则描述。每一步读取当前符号，根据状态改写符号、移动读写头并改变状态。机器的描述本身是有限串，可以编码成自然数 $e$。通用机读入 $e$ 和输入 $x$，逐步模拟第 $e$ 台机器。具体转移见 @ref(math-discrete::sec-dm-turing, text="《离散数学》中的图灵机")。

记第 $e$ 台机器计算的部分函数为 $\varphi_e$，用 $\varphi_e\left(x\right)\downarrow$ 表示停机，$\uparrow$ 表示不停机。无效编码统一解释为一台永不停机的机器。

图灵可计算函数与部分递归函数恰好相同，这是两个形式定义之间可以证明的等价性。丘奇–图灵论题进一步主张，直观上能用有效步骤计算的函数都在这个范围内。「有效步骤」在这里是非形式概念，因此这个论题和前面的等价定理有不同的地位 [@olp-slc]。

## 判定、识别与枚举 {#sec-logic-decision}

::: definition {#def-logic-decidable title="可判定与可识别"}
对集合 $A\subseteq\NN$，若有算法在每个输入上都停机并正确回答是否属于 $A$，称 $A$ **可判定**。

若有算法恰好在 $x\in A$ 时停机接受，其他输入可以一直运行，称 $A$ **可识别**（recognizable），也称半可判定或可计算可枚举。
:::

后一名称来自两种过程的互换。给定枚举器，等待 $x$ 被列出即可识别。反过来，第 $s$ 轮将输入 $0,\ldots,s$ 上的识别过程各模拟 $s$ 步，输出其中已接受的输入，允许重复。只要某个输入最终会被接受，总有一轮能看到它。

![从第零轮到第四轮，各输入分到的模拟步数上限逐轮增加](../assets/figures/logic-simulation.svg) {#fig-logic-simulation caption="每格写本轮最多模拟的步数，横线表示尚未纳入这一输入。若输入 2 需要三步才被接受，框出的第 3 轮就能发现它，不必等输入 0 停机。"}

::: proposition {#prop-logic-dovetail title="两侧都能识别就能判定"}
$A$ 可判定当且仅当 $A$ 和补集 $\NN\setminus A$ 都可识别。
:::

::: proof
有判定算法时，分别在答案为是、为否时接受即可。反过来，在同一输入上让两个识别过程轮流各走一步。恰有一边最终接受，依据是哪一边就可给出答案。若先等第一个过程结束再启动第二个，可能永远轮不到第二个。
:::

## 停机问题 {#sec-logic-halting}

::: theorem {#thm-logic-halting title="停机集合可识别但不可判定"}
将有序对编码成自然数，定义

$$
K=\left\{\langle e,x\rangle:\varphi_e\left(x\right)\downarrow\right\}.
$$ {numbered=false}

则 $K$ 可识别，但不存在对所有机器和输入都正确的停机判定算法。
:::

::: proof
逐步模拟机器，它停机时接受，就能识别 $K$。

假设有判定算法 $H\left(e,x\right)$。构造机器 $D$，在输入 $e$ 上先求 $H\left(e,e\right)$。若回答会停机，$D$ 就一直运行。若回答不会停机，$D$ 就立刻停机。

$D$ 也有编码，记为 $d$。考察 $D$ 在 $d$ 上的行为。

| $H\left(d,d\right)$ 的预测 | $D$ 按定义采取的动作 |
| --- | --- |
| 停机 | 一直运行 |
| 不停机 | 立刻停机 |

两种预测都错，矛盾。
:::

::: example {#ex-logic-proof-enumeration title="可证性的半判定"}
固定一个公理可有效枚举的一阶理论。约定语言的符号有有效编码，公式的构造和逻辑规则的应用都能机械核查。若公理只保证可枚举，遇到一个尚未出现的候选公理时，不能无限期等待它出现，否则会妨碍其他证明的检查。

第 $s$ 轮运行公理枚举器 $s$ 步，用已经出现的公理检查编码不超过 $s$ 的候选证明。某一轮未通过检查的候选证明，在后续轮次仍会接受检查。

设一份正确证明的编号为 $p$，其中用到的非逻辑公理最迟在第 $t$ 步全部出现（若未使用公理，取 $t=0$）。当 $s\geq\max\{p,t\}$ 时，这份证明既在检查范围内，又有全部所需公理可用，因而一定能被发现。

因此可证句集可识别。若理论还相容并且对每个句子都能证明它或它的否定，就能同时搜索两边的证明，得到判定算法。下一章研究算术理论能否满足这些条件。
:::

::: exercise {#ex-logic-nonhalt title="停机集补集的不可识别性"}
是否存在一个枚举器，允许重复，恰好列出 $K$ 的补集？
:::

::: solution {fold="closed"}
不存在。若有，补集就可识别。结合 $K$ 的可识别性和 @ref(prop-logic-dovetail)，得到 $K$ 可判定，与 @ref(thm-logic-halting) 矛盾。
:::
