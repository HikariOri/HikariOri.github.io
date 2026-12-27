---
id: ch-logic-proofs
title: 形式证明系统
---

# 形式证明系统

上一章任取一个模型，用集合包含证明了 @ref(prop-logic-device)。这次不打开任何设备记录，只把前提写在纸上，按规则推出同一个结论。读者可以逐行核对每一步用了哪条规则、哪些假设仍在使用。

## 推导与证明树 {#sec-logic-natural}

::: definition {#def-logic-derivation title="形式推导"}
在指定的证明系统中，一份推导是有限的证明对象。每一步或者引入允许使用的前提、假设或公理，或者由已有步骤按推理规则得到。

若存在一份推导，其结论为 $A$，所有尚未解除的假设都来自 $\Gamma$，记作 $\Gamma\vdash A$。若没有未解除的假设，记作 $\vdash A$。
:::

**自然演绎**（natural deduction）将规则按联结词组织。引入规则说明怎样得到含有这个联结词的结论，消去规则说明已知这样的公式后可以怎样使用它 [@olp-slc]。

::: example {#ex-logic-device-proof title="只用两条规则推出灯亮"}
先将全称句应用到常量 $a$，再把得到的蕴含式与触发记录配对。

| 行 | 公式 | 依据 |
| --- | --- | --- |
| 1 | $\forall x\left(T\left(x\right)\to L\left(x\right)\right)$ | 前提 |
| 2 | $T\left(a\right)$ | 前提 |
| 3 | $T\left(a\right)\to L\left(a\right)$ | 第 1 行，全称消去 |
| 4 | $L\left(a\right)$ | 第 3、2 行，蕴含消去 |

同一份推导也能画成树。横线以上是这一步实际依赖的公式，下方是推出的公式。
:::

![全称前提先代入 a，再与 T(a) 合用推出 L(a)](../assets/figures/logic-device-proof.svg) {#fig-logic-derivation caption="证明树的分支记录前提依赖。与语法树不同，这里的每个节点都是一条完整公式。"}

比较 @ref(fig-logic-syntax) 与 @ref(fig-logic-derivation)。计算真值时，从语法树底部的叶子走向根。核对这张证明树时，从顶部的前提出发，逐行向下读到结论。

## 临时假设的解除 {#sec-logic-discharge}

要证明 $A\to B$，可以暂时假设 $A$，在这个范围内推出 $B$，然后解除这次假设。方括号右上角的编号指明解除的是哪一次假设。

$$
\frac{\begin{array}{c}
\left[A\right]^1\\
\vdots\\
B
\end{array}}
{A\to B}\ \left(\to I,1\right).
$$ {numbered=false}

::: example {#ex-logic-conjunction-proof title="证明传感器推理式本身"}
令 $H=\left(P\to Q\right)\land P$。为证明 $\vdash H\to Q$，先做一个局部推导。

| 行 | 公式 | 依据 | 未解除假设 |
| --- | --- | --- | --- |
| 1 | $H$ | 暂时假设 | $H$ |
| 2 | $P\to Q$ | 从 1 消去合取，取左支 | $H$ |
| 3 | $P$ | 从 1 消去合取，取右支 | $H$ |
| 4 | $Q$ | 从 2、3 消去蕴含 | $H$ |
| 5 | $H\to Q$ | 蕴含引入，解除 1 | 无 |

第 4 行的 $Q$ 依赖假设。第 5 行证明的是一个条件句，不能在假设范围外直接引用第 4 行断言 $Q$。
:::

### 三类常用规则

| 公式形式 | 怎样引入 | 怎样消去 |
| --- | --- | --- |
| $A\land B$ | 分别证明 $A$ 和 $B$ | 任选一个分量 |
| $A\lor B$ | 给出其中一个分量 | 两个分支都推出同一结论，再解除分支假设 |
| $A\to B$ | 假设 $A$ 推出 $B$，解除该假设 | 与 $A$ 合用得到 $B$ |

这里把第一章的语言扩充一个恒假的逻辑常量 $\bot$，表示矛盾。在这一写法中，把 $\neg A$ 看作 $A\to\bot$ 的缩写。若在扩充后的语法树上使用 @ref(prop-logic-leaves)，也要把 $\bot$ 的每次出现计作一个叶子。从 $\bot$ 可推出任意公式。本篇采用经典演绎，另外允许从 $\neg\neg A$ 推出 $A$。表格只列部分规则。

::: example {#ex-logic-or title="分类讨论的两个出口必须一致"}
已知 $P\lor Q$、$P\to R$ 和 $Q\to R$。在第一支暂时假设 $P$，得到 $R$。在第二支暂时假设 $Q$，也得到 $R$。现在解除两个分支假设，用析取消去得到 $R$。

如果删去 $Q\to R$，第二支就缺少依据。取 $P$ 假、$Q$ 真、$R$ 假，剩余前提都真而结论为假，说明无法补出一份可靠的证明。
:::

## 量词规则的变量限制 {#sec-logic-eigenvariable}

全称消去允许把 $\forall x\,A$ 实例化为 $A\left[t/x\right]$，替换须遵守 @ref(sec-logic-substitution) 的无捕获要求。存在引入沿相反方向使用一个见证，由 $A\left[t/x\right]$ 得到 $\exists x\,A$。

全称引入则要求对象确实任意。若由未解除的前提 $\Gamma$ 推出了 $A\left(x\right)$，只有在 $x$ 不自由出现于 $\Gamma$ 中时，才可据此断言 $\forall x\,A\left(x\right)$。

::: example {#ex-logic-illegal-generalization title="用两台设备找出违规步骤"}
从假设 $L\left(x\right)$ 重复写出 $L\left(x\right)$，再推广成 $\forall x\,L\left(x\right)$，错在 $x$ 仍自由出现于未解除假设。

让论域为 $\left\{0,1\right\}$，只有 $0$ 亮灯，赋值令 $x$ 指向 $0$。前提为真，结论却为假。反例说明限制保护了推导的可靠性。
:::

存在消去也要求使用新名字。由 $\exists x\,A\left(x\right)$ 出发，在局部假设 $A\left(c\right)$ 下推出 $B$，解除该假设后可得 $B$。这里 $c$ 是新的临时常量，不能出现在存在前提、其余未解除假设或结论 $B$ 中。

::: example {#ex-logic-exists-elim title="存在量词消去中的见证限制"}
已知 $\exists x\,T\left(x\right)$ 和 $\forall x\left(T\left(x\right)\to L\left(x\right)\right)$。

1. 取新名字 $c$，局部假设 $T\left(c\right)$。
2. 全称消去得到 $T\left(c\right)\to L\left(c\right)$，继而得到 $L\left(c\right)$。
3. 用存在引入得到 $\exists x\,L\left(x\right)$。
4. 结论里已经没有 $c$，可以解除局部假设并完成存在消去。

若跳过第三步，直接把 $L\left(c\right)$ 带出局部推导，就把未知见证误当成了外部已经指定的对象。
:::

### 等号的引入与消去 {#sec-logic-equality-rules}

等号引入允许对任意项 $t$ 写下 $t=t$。等号消去允许从 $s=t$ 和 $A[s/x]$ 得到 $A[t/x]$。两个代入都须避免变量捕获。

例如由 $a=b$ 和 $L(a)$ 可以推出 $L(b)$。若令 $A(x)$ 表示 $x=a$，就能从 $a=b$ 与 $a=a$ 推出 $b=a$，得到对称性。再令 $A(x)$ 表示 $a=x$，由 $b=c$ 与 $a=b$ 得到 $a=c$，得到传递性。

等号还可以在函数内部替换。由 $a=b$ 和 $f(a)=f(a)$，在公式 $f(a)=f(x)$ 中替换右侧参数，便得到 $f(a)=f(b)$。下一章将用这个性质说明为什么可以把相等的闭项归入同一类。

## 同一推理的三种写法 {#sec-logic-calculi}

**希尔伯特系统**（Hilbert system）把大量推理写成公理模式，保留少量推理规则。以下两条常见公理模式和分离规则就足够推出 $P\to P$：

$$
\begin{aligned}
\mathrm{H1}:\quad &A\to\left(B\to A\right),\\
\mathrm{H2}:\quad &
\left(A\to\left(B\to C\right)\right)
\to\left(\left(A\to B\right)\to\left(A\to C\right)\right).
\end{aligned}
$$ {numbered=false}

::: example {#ex-logic-hilbert title="逐步推出 P 蕴含自身"}
令 $D=P\to P$。下表中的 $D$ 只是缩写。

| 行 | 公式 | 依据 |
| --- | --- | --- |
| 1 | $P\to\left(D\to P\right)$ | H1 |
| 2 | $P\to D$ | H1 |
| 3 | $\left(P\to\left(D\to P\right)\right)\to\left(\left(P\to D\right)\to D\right)$ | H2 取 $A=C=P,\ B=D$ |
| 4 | $\left(P\to D\right)\to D$ | 3、1 分离 |
| 5 | $D$ | 4、2 分离 |

在自然演绎中，只需暂时假设 $P$，重述 $P$，再解除假设。这说明证明的长度与选用的规则有关。
:::

**相继式演算**（sequent calculus）把整组假设和结论放在同一个节点中。单结论相继式 $\Gamma\Rightarrow A$ 把左侧的假设和右侧待证的结论写在一起。写出相继式只提出了证明目标，能否从初始式按规则推到它还需另行证明。这里的箭头分隔左右两侧，公式内部仍用 $\to$。例如从恒等初始式出发，在右侧引入蕴含：

$$
\frac{P\Rightarrow P}{\Rightarrow P\to P}.
$$ {numbered=false}

经典相继式演算也允许右侧有多个公式，右侧按析取理解。上例只用了其中一个单结论片段。

## 推理规则的可靠性 {#sec-logic-sound-rule}

::: proposition {#prop-logic-mp-sound title="分离规则保持真值"}
没有赋值能让 $A\to B$ 与 $A$ 同时为真而使 $B$ 为假。
:::

::: proof
若 $A$ 真且 $B$ 假，按蕴含的真值定义，$A\to B$ 必假，与前提矛盾。
:::

::: exercise {#ex-logic-rule-check title="试验一条新规则"}
有人建议从 $A\to B$ 和 $\neg A$ 推出 $\neg B$。给出反例赋值，并解释它为什么能否定这条规则。
:::

::: solution {fold="closed"}
令 $A$ 假、$B$ 真。蕴含式和 $\neg A$ 都真，$\neg B$ 为假。规则必须在每个赋值下保持真值，故一个反例就足够。
:::
