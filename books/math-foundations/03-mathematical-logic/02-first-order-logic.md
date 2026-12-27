---
id: ch-logic-first-order
title: 一阶谓词逻辑
---

# 一阶谓词逻辑

如果有一百台设备，逐台写出「第 1 台触发则灯亮」「第 2 台触发则灯亮」会遗漏什么？每当接入一台新设备，原来的命题清单就需要扩充。一阶语言允许我们使用变量谈论一台尚未指定的设备，再用量词表示「每一台」。

## 项与公式 {#sec-logic-terms}

一阶语言的**签名**（signature）列出常量、函数符号和关系符号，并规定每个符号需要几个参数。变量、逻辑联结词、量词和等号另作统一规定。本章的等号解释为对象相同。

::: definition {#def-logic-terms title="项、原子公式与公式"}
- 变量和常量是**项**。若 $f$ 是 $n$ 元函数符号，$t_1,\dots,t_n$ 都是项，则 $f\left(t_1,\dots,t_n\right)$ 也是项。
- 两个项之间写等号，或把 $n$ 元关系符号作用于 $n$ 个项，得到**原子公式**（atomic formula）。
- 从原子公式出发，用联结词组合，或给一个公式加上 $\forall x$、$\exists x$，有限次生成的结果就是公式。
:::

::: example {#ex-logic-sorted title="项与公式的区分"}
设 $a$ 是常量，$s$ 是一元函数符号，$T,L$ 是一元关系符号，$R$ 是二元关系符号。

| 表达式 | 类别 | 理由 |
| --- | --- | --- |
| $s\left(a\right)$ | 项 | 函数作用于对象，结果仍是对象 |
| $T\left(s\left(a\right)\right)$ | 公式 | 判断这个对象是否触发 |
| $R\left(a,s\left(a\right)\right)$ | 公式 | 两个参数都是项 |
| $R\left(a\right)$ | 不合式 | 少了一个参数 |
| $s\left(T\left(a\right)\right)$ | 不合式 | 函数需要一个项，此处给的是公式 |

若要说「有一台设备指向自己」，就写 $\exists x\,R\left(x,x\right)$。一阶量词在论域中的对象上取值。
:::

## 作用域与无捕获替换 {#sec-logic-substitution}

变量是否自由要看它的**每一次出现**。没有自由变量的公式称为句子。记 $A\left[t/x\right]$ 为把公式 $A$ 中自由出现的 $x$ 换成项 $t$，替换前必须避免 $t$ 的变量落入同名量词的约束范围。

::: example {#ex-logic-free-occurrence title="同一个字母，两个位置"}
在 $T\left(x\right)\land\exists x\,L\left(x\right)$ 中，左边的 $x$ 自由，右边的 $x$ 受量词约束。以 $a$ 替换自由的 $x$，结果是 $T\left(a\right)\land\exists x\,L\left(x\right)$。右边仍然在问是否存在某台灯亮的设备。
:::

::: example {#ex-logic-capture title="换入的变量碰到了同名量词"}
设 $A=\exists y\,R\left(x,y\right)$，现在想把自由的 $x$ 换成 $y$。直接改字会得到 $\exists y\,R\left(y,y\right)$，把「指定对象有后继」误写成了「某对象指向自身」。

先将原来的约束变量改成未使用的 $z$，再把自由的 $x$ 换成 $y$。下式的 $\leadsto$ 标记改写步骤，只有第一步保证在所有赋值下都保持真值。

$$
\begin{aligned}
\exists y\,R(x,y)
&\leadsto \exists z\,R(x,z) &&\text{约束变量改名},\\
&\leadsto \exists z\,R(y,z) &&\text{代入自由变量}.
\end{aligned}
$$ {numbered=false}

取论域 $\left\{0,1\right\}$，只画一条箭头 $0\to1$。若指定 $y=0$，正确结果为真，误写的句子为假。这个小模型可以直接检出变量捕获。
:::

## 一阶结构与符号解释 {#sec-logic-structures}

::: definition {#def-logic-structure title="结构与变量赋值"}
一个结构 $\mathcal M$ 给出非空论域 $M$，并为签名中的每个符号指定解释。常量解释为 $M$ 中的元素，$n$ 元函数解释为 $M^n\to M$ 的映射，$n$ 元关系解释为 $M^n$ 的子集。

变量赋值 $g$ 把每个变量送到 $M$ 中的一个对象。记 $g\left[x\mapsto d\right]$ 为只把 $x$ 改指 $d$，其余变量保持不动的赋值。
:::

先按结构和赋值算出各项代表的对象，再检查这些对象是否落在相应关系中。写 $\mathcal M,g\models A$ 表示此时 $A$ 成立。联结词沿用命题真值规则，量词按以下方式计算：

$$
\begin{aligned}
\mathcal M,g\models\forall x\,A
&\iff \text{每个 }d\in M\text{ 都使 }
\mathcal M,g\left[x\mapsto d\right]\models A,\\
\mathcal M,g\models\exists x\,A
&\iff \text{至少一个 }d\in M\text{ 使 }
\mathcal M,g\left[x\mapsto d\right]\models A.
\end{aligned}
$$ {numbered=false}

计算一个公式的真值时，只有自由变量的初始赋值可能影响结果。以 $\exists x\,R(x,y)$ 为例，判断它时会依次考虑论域中可能的 $x$，原先给 $x$ 的值不起作用，而 $y$ 始终沿用给定的值。一般情形可对公式作结构归纳。原子公式只读取所含变量的值，联结词只读取子公式的真值，量词则重新指定受约束变量的值。

因此一个句子的真值不依赖变量赋值，可简写为 $\mathcal M\models A$。使一组句子全部成立的结构称为这组句子的**模型**。

::: example {#ex-logic-finite-model title="一条规则与三台设备"}
取 $M=\left\{0,1,2\right\}$，常量 $a$ 指设备 $0$。让 $s$ 按 $0\mapsto1\mapsto2\mapsto0$ 循环。令 $T$ 表示触发，$L$ 表示亮灯，解释为

$$
\begin{aligned}
T^{\mathcal M}&=\{0,2\},\\
L^{\mathcal M}&=\{0,1,2\}.
\end{aligned}
$$ {numbered=false}

若沿用本章开头的完整签名，还要解释 $R$。例如令 $R^{\mathcal M}=\{(0,1),(1,2),(2,0)\}$，表示一台设备指向循环中的下一台。下面的亮灯规则没有出现 $R$，改变它的解释不会改变该规则的真值。

先算项，$s\left(a\right)$ 指设备 $1$，所以 $T\left(s\left(a\right)\right)$ 为假。再按行检查规则：

| $x$ | $T\left(x\right)$ | $L\left(x\right)$ | $T\left(x\right)\to L\left(x\right)$ |
| --- | --- | --- | --- |
| 0 | 真 | 真 | 真 |
| 1 | 假 | 真 | 真 |
| 2 | 真 | 真 | 真 |

因此 $\forall x\left(T\left(x\right)\to L\left(x\right)\right)$ 在这个结构中为真。换一个结构，只把 $2$ 从亮灯集合中删去，全称句就为假，反例是设备 $2$。
:::

## 从一个模型到所有模型 {#sec-logic-fol-consequence}

若每个满足句子集 $\Gamma$ 的结构都满足句子 $A$，写 $\Gamma\models A$。这比在一张具体表格中核对结论要求更多。

::: proposition {#prop-logic-device title="由通用规则推出具体对象的结果"}
令 $\Gamma$ 恰由下列两个前提组成。

$$
\forall x\left(T\left(x\right)\to L\left(x\right)\right),
\qquad T\left(a\right).
$$ {numbered=false}

则 $\Gamma\models L\left(a\right)$。
:::

::: proof
任取满足前提的结构 $\mathcal M$。由全称句可知 $T^{\mathcal M}\subseteq L^{\mathcal M}$。由第二个前提，$a^{\mathcal M}$ 属于前一个集合，因此它也属于后一个集合。这个论证没有限定设备数量，故覆盖了所有模型。
:::

::: example {#ex-logic-device-reverse title="一个模型就能推翻逆向推理"}
若把第二个前提换成 $L\left(a\right)$，想推出 $T\left(a\right)$，只需把 @ref(ex-logic-finite-model) 中的常量 $a$ 改指设备 $1$。通用规则仍成立，设备 $1$ 的灯亮着，却没有触发。这就是逆向推理的反模型。
:::

::: exercise {#ex-logic-quantifier-pair title="逐行选择与统一选择"}
论域为 $\left\{0,1\right\}$，$R$ 解释为不相等关系。分别判断 $\forall x\exists y\,R\left(x,y\right)$ 和 $\exists y\forall x\,R\left(x,y\right)$。
:::

::: solution {fold="closed"}
第一句为真，给定 $x$ 后选另一个元素即可。第二句为假，无论先选哪个 $y$，总能取 $x=y$。与 @ref(ex-lang-meeting) 中的会议问题一样，关键在于允许谁依赖谁。
:::
