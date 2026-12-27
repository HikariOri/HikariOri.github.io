---
id: ch-num-reals
title: 实数与完备性
---

# 实数与完备性

上一章得到一串越来越窄的有理区间。现在暂时不使用实数，也不把 $\sqrt{2}$ 当作已经存在的点。只给一个有理数 $q$，能否判断它应当落在这个正平方根的左边？

若 $q<0$，答案是肯定的。若 $q\geq0$，只要检查 $q^2<2$。整个判断只用了有理数的次序和乘法。这提示我们，**可以用左侧全部有理数来表示一个位置**。

## 戴德金分割 {#sec-num-cuts}

::: definition {#def-num-cut title="下分割"}
有理数的子集 $A$ 称为一个戴德金下分割，若满足：

1. $A$ 非空且 $A\ne\QQ$。
2. 向下封闭。若 $q\in A$ 且 $p<q$，则 $p\in A$。
3. $A$ 没有最大元。对每个 $q\in A$，都存在 $r\in A$ 使 $q<r$。

用所有这样的分割组成的集合构造 $\RR$，按包含关系比较，即 $A\leq B$ 当且仅当 $A\subseteq B$。
:::

::: example {#ex-num-rational-cut title="有理数对应的戴德金分割"}
对有理数 $r$，记 $L_r=\left\{q\in\QQ\mid q<r\right\}$。它包含 $r-1$ 而不含 $r$。若 $q<r$，则中点 $\left(q+r\right)/2$ 更大且仍在集合里，所以没有最大元。

若允许集合含有最大元，$q<r$ 和 $q\leq r$ 会给同一位置两种左侧记录。第三条固定了端点约定。
:::

映射 $r\mapsto L_r$ 保序且单射。若 $r<s$，则 $L_r\subsetneq L_s$，因为 $r$ 只属于后者。任意两个分割也可比较。若 $a\in A\setminus B$，则每个 $b\in B$ 都小于 $a$，否则由向下封闭性可得 $a\in B$。于是 $B\subseteq A$。

## 在有理数中描述一个无理位置 {#sec-num-irrational-cut}

::: example {#ex-num-root-cut title="构造正平方根对应的分割"}
定义

$$
D=\left\{q\in\QQ\mid q<0\ \lor\ q^2<2\right\}.
$$ {#eq-num-root-cut}

**范围与封闭性**　$1\in D$ 而 $2\notin D$。若 $p<q\in D$，当 $p<0$ 时直接入选。当 $p\geq0$ 时有 $p^2<q^2<2$，也能入选。

**没有最大元**　对负数取更大的 $0$。若 $q\geq0$ 且 $q^2<2$，构造有理数 $r=2\left(q+1\right)/\left(q+2\right)$。直接计算，

$$
\begin{aligned}
r-q&=\frac{2-q^2}{q+2}>0,\\
2-r^2&=\frac{2\left(2-q^2\right)}{\left(q+2\right)^2}>0.
\end{aligned}
$$ {numbered=false}

所以 $r$ 更大，却仍在 $D$ 中。例如从 $q=1$ 出发得到 $4/3$，再做一次得到 $7/5$。
:::

![在 1.40 到 1.43 附近比较平方，前两个有理数属于分割左侧，后两个不属于](../assets/figures/num-cut.svg) {#fig-num-cut caption="上排是候选的正有理数，下排是各自的平方。只要把平方与 2 比较，就能判断候选数落在虚线的哪一侧。"}

这个分割无法写成任何 $L_s$。若 $D=L_s$，由 $1\in D$ 得 $s>1$。若 $s^2<2$，则 $s\in D$，与 $s\notin L_s$ 矛盾。若 $s^2>2$，将上例的公式用于 $s$，两个差式都变为负数，得到一个比 $s$ 小但平方大于 $2$ 的正有理数。它属于 $L_s$ 却不属于 $D$。最后，$s^2=2$ 已由 @ref(ex-lang-root-two) 排除。

## 戴德金分割的运算 {#sec-num-cut-ops}

对分割 $A,B$，定义加法与相反数：

$$
\begin{aligned}
A+B&=\left\{a+b\mid a\in A,\ b\in B\right\},\\
-A&=\left\{q\in\QQ\mid\exists r\in\QQ\setminus A,\ q<-r\right\}.
\end{aligned}
$$ {numbered=false}

相反数公式里的严格不等号保证即使右侧有最小元，反射后也不会留下最大元。零元是 $L_0$。对 $A,B>L_0$，定义正数乘法为所有负有理数、零和全部正乘积组成的集合：

$$
AB=L_0\cup\left\{0\right\}
\cup\left\{ab\mid a\in A,\ b\in B,\ a>0,\ b>0\right\}.
$$ {numbered=false}

任一因子为零时积为零，负数情形用相反数与符号规则处理。

### 运算结果仍是分割

若 $u\in\QQ\setminus A$，则每个 $a\in A$ 都满足 $a<u$，否则向下封闭性会迫使 $u\in A$。同理，取 $v\in\QQ\setminus B$，则每个 $b\in B$ 都小于 $v$。

**加法**　$A+B$ 非空，且不含 $u+v$。若 $p<a+b$，则 $p-b<a$，故 $p-b\in A$，于是 $p=(p-b)+b\in A+B$。把 $a$ 换成 $A$ 中更大的元素，就得到更大的和。

**相反数**　$-u-1$ 属于 $-A$。固定 $a\in A$，每个 $r\in\QQ\setminus A$ 都满足 $-r<-a$，故 $-a$ 不属于 $-A$。若 $q<-r$，则任何更小的数都满足同一不等式，且 $q$ 与 $-r$ 的中点也满足它。因此 $-A$ 向下封闭且无最大元。

**正数乘法**　$A,B$ 严格包含 $L_0$，因而各自含有非负数，再由无最大元可知各自含有正数。于是 $u,v>0$。积集含 $0$ 而不含 $uv$。若 $0<p<ab$ 且 $a,b$ 为定义中的正因子，则 $0<p/b<a$，从而 $p/b\in A$，故 $p=(p/b)b\in AB$。非正有理数按定义全在积集中。任一正乘积都能通过增大第一个因子而增大，因此积集没有最大元。

这验证了三种运算的封闭性。下面再检验有理数嵌入后的运算和正平方根的构造。完整的域公理验证可参阅 [@enderton-set-theory]。

::: example {#ex-num-cut-add title="分割加法保留有理数加法"}
证明 $L_r+L_s=L_{r+s}$。若 $a<r$ 且 $b<s$，则 $a+b<r+s$，得到一个方向。

反过来，若 $q<r+s$，把差额均分，令 $h=\left(r+s-q\right)/2>0$。取 $a=r-h$、$b=s-h$，则 $a<r$、$b<s$ 且 $a+b=q$，故反向包含也成立。
:::

::: proposition {#prop-num-cut-product title="有理数嵌入保持相反数与乘法"}
对任意 $r,s\in\QQ$，有 $-L_r=L_{-r}$ 和 $L_rL_s=L_{rs}$。
:::

::: proof
**相反数**　若 $q\in-L_r$，则存在 $u\geq r$ 使 $q<-u$，因此 $q<-r$。反之，若 $q<-r$，取 $u=r\notin L_r$ 即可，故 $-L_r=L_{-r}$。

**正数的乘积**　设 $r,s>0$。任意 $0<a<r$、$0<b<s$ 都满足 $ab<rs$，非正有理数也小于 $rs$，故 $L_rL_s\subseteq L_{rs}$。

反过来，非正有理数已按定义包含在乘积中。对任意 $0<q<rs$，要把 $q$ 写成 $ab$，可以先选 $a$，再取 $b=q/a$。为使 $b<s$，只要 $a>q/s$。由于 $q/s<r$，可取

$$
a=\frac{q/s+r}{2},\qquad b=\frac qa.
$$ {numbered=false}

于是 $0<a<r$、$0<b<s$ 且 $ab=q$，反向包含成立。

若有一个因子为零，等式两边都是 $L_0$。含负因子的情形由已证的相反数公式与乘法符号规则化归到正数情形。
:::

::: example {#ex-num-cut-square title="验证新构造的数确实平方等于二"}
要证 $D^2=L_2$。任取 $a,b\in D$ 且二者为正，则 $ab\leq\max\left(a,b\right)^2<2$。非正数也都小于 $2$，所以 $D^2\subseteq L_2$。

反向只需处理 $0<q<2$。要找一个正有理数 $a$ 满足 $q<a^2<2$。用 @ref(ex-num-gap) 的二分法得到 $1\leq a<b\leq2$，其中 $a^2<2<b^2$。要让 $b-a<(2-q)/4$，并不需要预先知道二分区间收敛到哪个实数。

把 $(2-q)/4$ 写成 $m/n$，其中 $m,n$ 是正整数。由归纳法有 $2^n\geq n+1$，所以从 $[1,2]$ 出发折半 $n$ 次后，

$$
b-a=\frac1{2^n}\leq\frac1{n+1}<\frac mn.
$$ {numbered=false}

这里仅比较了有理数。利用 $a+b\leq4$，得到

$$
2-a^2<b^2-a^2=\left(b-a\right)\left(b+a\right)<2-q.
$$ {numbered=false}

所以 $q<a^2$。取 $c=q/a$，就有 $0<c<a$，于是 $a,c$ 都在 $D$ 中且 $ac=q$。这说明 $L_2\subseteq D^2$。至此可把正分割 $D$ 记作 $\sqrt{2}$。
:::

## 确界原理与实数的完备性 {#sec-num-completeness}

::: theorem {#thm-num-cut-complete title="分割的确界原理"}
设 $\mathcal S$ 是由戴德金下分割组成的非空集合族。若它有上界，则

$$
\sup\mathcal S=\bigcup_{A\in\mathcal S}A.
$$ {#eq-num-cut-sup}
:::

::: proof
记右端为 $U$，取一个上界分割 $B$。由于 $\mathcal S$ 至少含一个分割，$U$ 非空。又因每个成员都包含于 $B$，有 $U\subseteq B\ne\QQ$。

若 $q\in U$，就有某个 $A\in\mathcal S$ 含 $q$。所有更小的有理数都在这个 $A$ 中，且其中还有一个更大的元素。因此 $U$ 向下封闭且无最大元，确实是一个分割。

每个成员都包含于 $U$，故 $U$ 是上界。任何上界都包含全部成员，也就包含它们的并集 $U$。所以 $U$ 是最小上界。
:::

::: example {#ex-num-cut-sup title="一族有理位置的上确界可以是无理位置"}
取 $\mathcal S=\left\{L_r\mid r\in D\right\}$。每个 $L_r$ 都包含于 $D$。对任意 $q\in D$，因为 $D$ 无最大元，可找 $r\in D$ 使 $q<r$，于是 $q\in L_r$。所以这族分割的并恰为 $D$。由 @ref(thm-num-cut-complete)，它的上确界就是 $\sqrt{2}$。
:::

## 另一种构造与唯一性 {#sec-num-cauchy}

也可以把实数表示成一串逐渐稳定的有理近似值。对有理数列 $\left(a_n\right)$，若对每个正有理数 $\varepsilon$，都有 $N$ 使所有 $m,n\geq N$ 满足 $\left\lvert a_m-a_n\right\rvert<\varepsilon$，就称它为**柯西列**（Cauchy sequence）。条件只比较有理数，不用提前指定实数极限。

将差趋于零的两列视为等价，即对每个正有理数 $\varepsilon$，从某项起都有 $|a_n-a'_n|<\varepsilon$。自反性和对称性由绝对值的性质得到。若要从两组等价关系推出第三组，分别把误差控制在 $\varepsilon/2$ 以内，再用三角不等式即可。

**有界性**　取 $\varepsilon=1$。从某个 $N$ 起有 $|a_n-a_N|<1$，所以 $|a_n|<|a_N|+1$。把前 $N-1$ 项也考虑在内，$1+\max_{1\leq k\leq N}|a_k|$ 就是整列绝对值的上界。

**逐项运算**　和列的柯西性质可用同样的误差平分法证明。对乘积列，取有理数 $M\geq1$ 同时控制两列的绝对值，则

$$
\begin{aligned}
|a_nb_n-a_mb_m|
&\leq |a_n||b_n-b_m|+|b_m||a_n-a_m|\\
&\leq M\bigl(|b_n-b_m|+|a_n-a_m|\bigr).
\end{aligned}
$$ {numbered=false}

当 $m,n$ 足够大时，括号内两项都小于 $\varepsilon/(2M)$，所以乘积列也是柯西列。

**代表元的选择**　将两列分别换成与之等价的 $a'_n,b'_n$。和列之差是两个趋零列之和。对乘积列，先加减 $a_nb'_n$，得到

$$
a_nb_n-a'_nb'_n
=a_n\left(b_n-b'_n\right)+b'_n\left(a_n-a'_n\right).
$$ {numbered=false}

若两组代表元分别等价，右边两项都是有界列乘以趋零列，所以差仍趋零。

::: example {#ex-num-cauchy-two-sides title="左右端点代表同一个数"}
二分法第 $n$ 次折半后的左右端点记为 $a_n,b_n$。后面的端点全落在当前区间里，彼此距离至多 $2^{-n}$，所以两列都是柯西列。又有 $b_n-a_n=2^{-n}$，它们属于同一个等价类。
:::

![二分法从一到二出发，依次保留左半、右半、右半](../assets/figures/num-nested.svg) {#fig-num-nested caption="对照上一章的中点表。每一行都在上一行的区间内，两个端点之间的距离每次减半。"}

从柯西列回到分割时，取所有最终与近似值保持正间隔的有理数 $q$，即存在正有理数 $\delta$，使充分大的 $n$ 都满足 $q+\delta<a_n$。这个条件与代表元无关。若 $a'_n-a_n$ 趋于零，则充分大的 $n$ 满足 $|a'_n-a_n|<\delta/2$，从而 $a'_n>a_n-\delta/2>q+\delta/2$。交换两列即可得到反向包含。

保留这个间隔可以排除端点，例如 $a_n=1/n$ 时不会误收 $q=0$。

完备有序域在保持单位元与次序的域同构意义下唯一。理解这一结论的关键是，有理数在这样的域中稠密，每个位置都由它左侧的有理数确定。完整的构造等价与唯一性证明留作进阶阅读。

::: exercise {#ex-num-check-real-numbers title="确界原理的有界性条件"}
若在确界定理中删去「有上界」，取所有 $r\in\QQ$ 对应的 $L_r$，它们的并集是哪一个集合？违反了分割的哪条要求？
:::

::: solution {fold="closed"}
对每个有理数 $q$ 都可取 $r=q+1$，于是 $q\in L_r$。因此并集为整个 $\QQ$，违反分割必须是真子集的条件。
:::
