---
id: ch-logic-models
title: 完备性与模型论基础
---

# 完备性与模型论基础

在 @ref(prop-logic-device) 中，我们任取一个满足前提的结构，证明灯一定亮。在 @ref(ex-logic-device-proof) 中，我们用四行公式推出灯亮。这两种方法总能得到相同的结论吗？

## 从证明到模型，再从模型回到证明 {#sec-logic-completeness}

固定带等号的经典一阶逻辑，采用标准的经典自然演绎系统，包括反证法和等号规则。以下 $\Gamma$ 为一组句子，$A$ 为句子，$\bot$ 表示矛盾。

::: definition {#def-logic-consistency title="相容与可满足"}
若 $\Gamma\nvdash\bot$，称 $\Gamma$ **相容**（consistent）。若存在结构 $\mathcal M$ 使 $\mathcal M\models\Gamma$，称 $\Gamma$ **可满足**（satisfiable）。前者问能否导出矛盾，后者要求找到一个使所有前提同时为真的解释。
:::

::: theorem {#thm-logic-sound-complete title="一阶逻辑的可靠性与完备性"}
对任意这样的 $\Gamma$ 和 $A$，有

$$
\begin{aligned}
\Gamma\vdash A&\implies\Gamma\models A &&\text{可靠性},\\
\Gamma\models A&\implies\Gamma\vdash A &&\text{完备性}.
\end{aligned}
$$ {numbered=false}
:::

**可靠性的证明思路**　对证明树归纳。中途可能有自由变量，因此要证明更强的命题。对任意结构和赋值，只要所有未解除的假设都真，该节点的结论就真。

- 假设节点直接成立。蕴含消去用 @ref(prop-logic-mp-sound)。
- 引入 $B\to C$ 时，若 $B$ 假，蕴含式为真。若 $B$ 真，子推导的假设全部成立，由归纳假设可知 $C$ 真。
- 引入 $\forall x\,B$ 时，任意改变 $x$ 的取值。因为 $x$ 不自由出现于未解除假设，假设仍真，故 $B$ 对每个取值都真。
- 消去 $\exists x\,B(x)$ 时，在当前结构中选一个使 $B$ 成立的对象，把临时常量 $c$ 解释为这个对象。其余未解除假设不含 $c$，故仍为真。由子推导得到结论，结论也不含 $c$，所以忘掉这个临时解释仍不影响它的真值。
- 消去等号时，两个相等的项指向同一对象，替换前后的公式在相应赋值下真值相同。

其余规则也要逐一核对。读到 @ref(ex-logic-illegal-generalization) 的反例时，可以直接指出上面哪句话会失效。

::: example {#ex-logic-refutation title="把证明问题改写成找模型的问题"}
若想检验 $\Gamma\models L\left(a\right)$，给前提再加一句 $\neg L\left(a\right)$。对于原来的触发记录，这组句子没有模型。由完备性，它能推出矛盾。

若只知道通用规则和 $L\left(a\right)$，增加 $\neg T\left(a\right)$ 后仍有 @ref(ex-logic-device-reverse) 的模型。由可靠性，原来两个前提推不出 $T\left(a\right)$。
:::

## 亨金模型的构造 {#sec-logic-henkin}

假设 $\Gamma\nvdash A$。由经典反证法，$\Gamma\cup\left\{\neg A\right\}$ 相容，否则就能解除 $\neg A$ 推出 $A$。只要给这组相容的句子造出模型，就有了 $\Gamma\not\models A$ 的反例。这正是完备性的逆否命题。

下面给出可数语言中亨金构造的证明提纲 [@olp-slc]。

**第一步，为存在句预留名字**　至少添一个常量。对每个存在句 $\exists x\,B\left(x\right)$，用一个全新的常量 $c$ 加入见证公理

$$
\exists x\,B\left(x\right)\to B\left(c\right).
$$ {numbered=false}

为什么可以加入这条公理？记加入前的相容理论为 $S$。若加入后可推出矛盾，解除这一假设，就会在扩充语言中得到

$$
S\vdash\neg\bigl((\exists x\,B(x))\to B(c)\bigr).
$$ {numbered=false}

在经典逻辑中，否定一个蕴含式可推出它的前件和后件的否定。于是 $S\vdash\exists x\,B(x)$ 且 $S\vdash\neg B(c)$。由于 $c$ 未出现在 $S$ 和原来的存在句中，可将证明中的 $c$ 一致换为未用过的变量 $z$，必要时先改名以避免捕获。由全称引入得 $S\vdash\forall z\,\neg B(z)$，与前者矛盾。这里单纯添加新常量不破坏相容性，理由相同，矛盾证明中的新常量也可换成新变量。

按轮次扩充语言。每轮为当前语言的所有存在句分别选取不同的新常量，加入相应公理。若这批公理导致矛盾，有限证明只会用到其中有限条，逐条应用上面的论证即可排除。每个句子只含有限多个符号，因而最终语言中的每个存在句都会在某一轮得到见证公理。

**第二步，逐句作决定**　把扩充语言的句子排成一列。这里只用可数性，不要求有算法能判定每一步的选择。轮到 $D$ 时，若加入它仍相容就加入它，否则加入 $\neg D$。两种选择若都导致矛盾，当前理论已经不相容。各阶段的并集 $\Delta$ 仍相容，因为任何矛盾证明都只用有限多个前提。$\Delta$ 对每个句子恰好包含它和它的否定之一，因而也包含自己的所有可证句。事实上，若 $\Delta\vdash D$ 却有 $D\notin\Delta$，就会有 $\neg D\in\Delta$，与相容性矛盾。

**第三步，用闭项作为对象**　闭项是不含变量的项。若 $\Delta\vdash s=t$，便将 $s,t$ 视为同一个对象。以等价类为论域，令函数符号把 $[t]$ 送到 $[f\left(t\right)]$，令 $R\left([t]\right)$ 成立当且仅当 $R\left(t\right)\in\Delta$。多元情形逐个参数处理。等号的替换规则保证换代表元不影响结果。

**第四步，核对真值**　对代入闭项后的公式作结构归纳，证明句子在上述结构中为真当且仅当它属于 $\Delta$。原子公式由闭项等价类和关系的定义处理。否定步骤用到 $\Delta$ 恰好包含一句话与其否定中的一个。合取步骤用到 $\Delta$ 对推导封闭。

存在量词的两个方向值得分开看。设构造出的结构为 $\mathcal M$，其余自由变量均已代入闭项。

- 若 $\mathcal M\models\exists x\,B(x)$，则有某个对象 $[t]$ 满足 $B$，其中 $t$ 是闭项。由归纳假设 $B(t)\in\Delta$。应用存在引入及推导封闭性，得 $\exists x\,B(x)\in\Delta$。
- 若 $\exists x\,B(x)\in\Delta$，由相应的见证公理和蕴含消去得 $B(c)\in\Delta$。由归纳假设 $\mathcal M\models B(c)$，故 $[c]$ 就是所需见证。

全称量词可借助 $\forall x\,B(x)$ 与 $\neg\exists x\,\neg B(x)$ 的经典等价性处理。最后忘掉新增的常量解释，原语言的句子真值不变，因此得到满足 $\Gamma$ 和 $\neg A$ 的反模型。

::: example {#ex-logic-term-model title="两个名字可以指同一个对象"}
若 $\Delta$ 包含 $a=b$ 和 $L\left(a\right)$，它也包含 $L\left(b\right)$。若直接把不同字符串当成不同对象，等式 $a=b$ 就会变假。取商后 $[a]=[b]$，两条亮灯记录也给出相同判断。
:::

第二步只说明存在相容的选择，尚未给出判定相容性的算法。这一点到下一章会变得重要。

## 有限证明与紧致性 {#sec-logic-compactness}

::: theorem {#thm-logic-compactness title="一阶紧致性定理"}
一组一阶句子有模型，当且仅当它的每个有限子集都有模型。
:::

::: proof
整个理论的模型自然满足每个有限子集。反过来，若整个理论没有模型，由完备性它能推出 $\bot$。取一份这样的证明，其中只用了有限多个前提。由可靠性，这些前提没有模型，与假设矛盾。
:::

::: example {#ex-logic-infinite-model title="从任意大的有限模型得到无穷模型"}
对每个正整数 $n$，令 $\sigma_n$ 表示「至少有 $n$ 个不同对象」。例如

$$
\sigma_3=\exists x\exists y\exists z
\left(x\ne y\land x\ne z\land y\ne z\right).
$$ {numbered=false}

若理论 $T$ 有任意大的有限模型，向它加入所有 $\sigma_n$。任何有限部分至多要求一个有限的规模下界，挑一个足够大的 $T$ 的模型即可。由紧致性，全部句子有共同模型。它满足每个下界，必为无穷模型。

所以没有一组一阶句子能恰好刻画所有有限结构。否则它既应有上述无穷模型，又只允许有限模型。
:::

## 模型的基数 {#sec-logic-skolem}

在可数语言中，有限长闭项至多可数，取商也不会增加基数。将亨金构造用于任意有模型的理论，即得勒文海姆–斯科伦定理的一个特例。

::: corollary {#cor-logic-countable title="可数语言中的小模型"}
可数语言中每个可满足的一阶理论都有一个论域至多可数的模型。若它有无穷模型，加入所有 $\sigma_n$ 再作构造，就能得到可数无穷模型。
:::

::: example {#ex-logic-nonstandard title="比每个标准数码都大的元素"}
取在标准自然数结构中为真的全部一阶算术句子，另加常量 $c$ 和条件

$$
c>0,\quad c>1,\quad c>2,\quad\ldots
$$ {numbered=false}

这里每个数都用有限次后继写出。任取有限多个条件，都能在标准自然数中选一个足够大的数解释 $c$。紧致性给出同时满足全部条件的模型，还能把它取得可数。

忘掉 $c$ 的名字，那个元素仍在论域中。它大于每个标准数码的解释，故模型与标准自然数不同构，尽管二者满足完全相同的一阶算术句子。
:::

::: exercise {#ex-logic-model-bound title="模型基数的有限上界"}
若某一阶理论的所有模型都有限，证明存在自然数 $N$，使每个模型至多有 $N$ 个元素。
:::

::: solution {fold="closed"}
若没有统一上界，就有任意大的有限模型。由 @ref(ex-logic-infinite-model) 得到一个无穷模型，与假设矛盾。
:::
