---
id: ch-logic-practice
title: 数理逻辑综合习题
---

# 数理逻辑综合习题

先决定题目需要哪一种证据。要求推翻后承时，给出一个反模型就够了。要求证明后承时，需要覆盖所有模型，或写出一份可靠系统中的推导。

## 公式与解释 {#sec-logic-practice-syntax}

::: exercise {#ex-logic-practice-count title="语法树叶子数的必要条件"}
字符串 $\left(P\land\lor Q\right)R$ 有几个命题字母出现位置和几个二元联结词？它通过 @ref(prop-logic-leaves) 的计数检验吗？能否据此断言它是公式？
:::

::: solution {fold="closed"}
有三个字母位置、两个二元联结词，满足 $3=2+1$。但 $\land$ 后需要一个公式，$\lor$ 不能作为公式的首符号。计数给出的是必要条件。
:::

::: exercise {#ex-logic-practice-association title="两种括号的差异"}
找出使 $P\to\left(Q\to R\right)$ 与 $\left(P\to Q\right)\to R$ 真值不同的全部赋值。
:::

::: solution {fold="closed"}
若 $R$ 真，两式都真。若 $R$ 假，第一式化为 $\neg P\lor\neg Q$，第二式化为 $P\land\neg Q$。当 $P$ 真时两者相同，当 $P$ 假时前真后假。所以按 $P,Q,R$ 的顺序，答案为 $\left(0,0,0\right)$ 与 $\left(0,1,0\right)$。
:::

::: exercise {#ex-logic-practice-capture title="两次出现的 y"}
在 $R\left(x,y\right)\land\exists y\,S\left(x,y\right)$ 中把自由出现的 $x$ 换成 $y$。哪些位置需要先改名？结果中还有哪些自由变量？
:::

::: solution {fold="closed"}
先把存在量词和它约束的那个 $y$ 一起改成新变量 $z$。第一个关系里的 $y$ 自由出现，保持原样。替换后为

$$
R\left(y,y\right)\land\exists z\,S\left(y,z\right).
$$ {numbered=false}

唯一的自由变量是 $y$。若直接替换，第二个关系的第一个参数就会被量词捕获。
:::

::: exercise {#ex-logic-practice-witness title="存在量词与合取"}
$\exists x\,P\left(x\right)$ 和 $\exists x\,Q\left(x\right)$ 能否推出 $\exists x\left(P\left(x\right)\land Q\left(x\right)\right)$？若不能，找出论域最小的反模型。
:::

::: solution {fold="closed"}
取论域 $\left\{0,1\right\}$，令 $P$ 只对 $0$ 真，$Q$ 只对 $1$ 真。两前提分别有见证，却没有共同见证。单元素论域中两前提若真就只能使用同一对象，所以两个元素已经最少。
:::

## 推导与模型 {#sec-logic-practice-models}

::: exercise {#ex-logic-practice-chain title="两次解除假设"}
从前提 $P\to\left(Q\to R\right)$ 推出 $Q\to\left(P\to R\right)$。逐行写出当前推导范围内尚未解除的临时假设。
:::

::: solution {fold="closed"}
令 $H$ 表示给定前提。它全程可用，不列入临时假设栏。该栏记录当前仍可用的假设。例如第 3 行只需用到 $H$ 与 $P$，此时 $Q$ 仍未解除。

| 行 | 公式 | 依据 | 临时假设 |
| --- | --- | --- | --- |
| 1 | $Q$ | 假设 | $Q$ |
| 2 | $P$ | 假设 | $Q,P$ |
| 3 | $Q\to R$ | $H$ 和第 2 行 | $Q,P$ |
| 4 | $R$ | 第 3、1 行 | $Q,P$ |
| 5 | $P\to R$ | 解除第 2 行 | $Q$ |
| 6 | $Q\to\left(P\to R\right)$ | 解除第 1 行 | 无 |
:::

::: exercise {#ex-logic-practice-exists title="沿两条规则传递见证"}
由「每台触发的设备都亮灯」「每台亮灯的设备都有供电」「至少一台设备触发」，证明至少一台设备有供电。能否进一步断言指定设备 $a$ 有供电？
:::

::: solution {fold="closed"}
用 $E$ 表示有供电。取新名字 $c$，暂时假设 $T\left(c\right)$。两次全称消去得到 $T\left(c\right)\to L\left(c\right)$ 和 $L\left(c\right)\to E\left(c\right)$。两次分离得到 $E\left(c\right)$，存在引入得到 $\exists x\,E\left(x\right)$，再用存在消去解除临时假设。

不能指定为 $a$。让 $a$ 指向设备 $0$，三个谓词都只对设备 $1$ 为真即可。
:::

::: exercise {#ex-logic-practice-finite title="有限前提与紧致性"}
设 $\Gamma$ 为一阶句子集，$A$ 为同一语言中的句子。若 $\Gamma\models A$，证明存在有限子集 $\Gamma_0\subseteq\Gamma$ 使得 $\Gamma_0\models A$。分别用紧致性和有限证明作答。
:::

::: solution {fold="closed"}
**利用紧致性**　$\Gamma\cup\left\{\neg A\right\}$ 无模型，由紧致性有一个有限子集无模型。取其中来自 $\Gamma$ 的句子组成 $\Gamma_0$，再加上 $\neg A$ 仍无模型，故 $\Gamma_0\models A$。

**利用有限证明**　由完备性取一份 $A$ 的证明。令 $\Gamma_0$ 只包含这份证明实际使用的前提，由可靠性即得结论。
:::

::: exercise {#ex-logic-practice-finite-only title="有限模型与紧致性"}
对每个正整数 $n$，令 $\sigma_n$ 表示「论域至少有 $n$ 个元素」。若把紧致性定理中的「有模型」统一改成「有有限模型」，定理是否成立？
:::

::: solution {fold="closed"}
取所有 $\sigma_n$ 组成的集合。它的每个非空有限子集只要取最大下标那么多个元素即可满足，空集也有单元素模型。全部句子却没有有限模型，因此修改后的定理不成立。
:::

## 算法与理论 {#sec-logic-practice-computability}

::: exercise {#ex-logic-practice-recursion title="从递归式构造三角数"}
用原始递归定义前 $n$ 个正整数的和 $s\left(n\right)$。从定义算出 $s\left(4\right)$，并指出递归步骤用到了哪些已有函数。
:::

::: solution {fold="closed"}
取 $s\left(0\right)=0$，$s\left(n+1\right)=s\left(n\right)+S\left(n\right)$。步函数 $h\left(n,z\right)=z+S\left(n\right)$ 由投影、后继和加法复合得到。依次算得 $0,1,3,6,10$。
:::

::: exercise {#ex-logic-practice-timeout title="运行一万步后仍未停机"}
能否判定一台指定机器在给定输入上是否会在一万步内停机？若能，这是否与停机问题不可判定冲突？
:::

::: solution {fold="closed"}
检查初始状态，然后至多模拟一万步，期间停机就回答是，否则回答否。这个算法总会结束。它的否定答案还允许机器在第一万零一步停机，因此没有解决无时间限制的问题。
:::

::: exercise {#ex-logic-practice-two-searches title="同时搜索正反两种证明"}
对相容且有效公理化的理论，轮流搜索 $A$ 和 $\neg A$ 的证明。若理论完备，为什么算法一定停机？若输入是 @ref(thm-logic-first-incomplete) 中的 $R$ 呢？
:::

::: solution {fold="closed"}
完备性保证至少一边有证明，相容性保证至多一边有证明。按 @ref(ex-logic-proof-enumeration) 公平地搜索，有限证明迟早出现。若在产生 $R$ 的原理论中搜索，两边都没有证明，过程一直运行。
:::

::: exercise {#ex-logic-practice-independent title="从未决句得到两个模型"}
设 $T$ 为经典一阶理论，$A$ 为其语言中的句子。已知 $T\nvdash A$ 且 $T\nvdash\neg A$。证明存在两个 $T$ 的模型，一个使 $A$ 为真，另一个使 $A$ 为假。这是否说明 $A$ 在同一结构中既真又假？
:::

::: solution {fold="closed"}
由完备性的逆否命题，$T\nvdash A$ 给出满足 $T$ 却使 $A$ 为假的模型。同理，$T\nvdash\neg A$ 给出满足 $T$ 却使 $\neg A$ 为假的模型。两个真值属于不同的结构，每个结构中 $A$ 都有确定的真值。
:::
