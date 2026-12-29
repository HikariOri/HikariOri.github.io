---
id: ch-alg-group-structure
title: "子群、群同态、商群与群作用"
---

# 子群、群同态、商群与群作用

沿用 @ref(fig-alg-steps) 的正六边形。每次走两格，从顶点 $0$ 出发会依次走到 $2,4,0$，从顶点 $1$ 出发则会走到 $3,5,1$。换个起点，能到达的顶点变了，但每次都恰好走过三个顶点。这两组顶点为什么一样多？又能不能把每一组当作一个新元素来做加法？

把顶点编号看成模 $6$ 的剩余类，第一组是子群，第二组是把它平移一格得到的陪集。陪集的大小解释了子群的阶为什么整除群的阶。把陪集作为元素，还能构造商群。最后我们把问题倒过来，固定一个顶点，数一数哪些变换把它送到同一位置。这就是群作用的计数方法 [@dummit-foote; @artin-algebra]。

## 子群、陪集与拉格朗日定理 {#sec-alg-subgroups-lagrange}

### 在一个群中找出另一个群

::: definition {#def-alg-subgroup title="子群"}
设 $G$ 是群。非空子集 $H\subseteq G$ 若在 $G$ 原有的运算下也构成群，就称为 $G$ 的**子群**（subgroup），记作 $H\le G$。若另有 $H\ne G$，则称为**真子群**，记作 $H\lt G$。
:::

$\left\{e\right\}$ 和 $G$ 总是子群。两者重合当且仅当 $G$ 是平凡群。子群的单位元不能另选。若 $u$ 是 $H$ 的单位元，则在 $G$ 中有 $u^2=u=ue$，消去 $u$ 得 $u=e$。同理，子群中的逆元也就是原群中的逆元。

::: proposition {#prop-alg-subgroup-test title="子群的一步判定法"}
设 $H$ 是群 $G$ 的非空子集。$H\le G$ 当且仅当任取 $a,b\in H$ 都有

$$
ab^{-1}\in H.
$$ {#eq-alg-subgroup-test}
:::

::: proof
子群对取逆和乘法封闭，所以条件必要。反过来，假设条件成立，连续三次使用 @ref(eq-alg-subgroup-test)。

1. 取 $x\in H$，令两个输入都是 $x$，得到 $e=xx^{-1}\in H$。这一步用到了非空性。
2. 以 $e,b$ 为输入，得到 $b^{-1}\in H$。
3. 以 $a,b^{-1}$ 为输入，得到 $a\left(b^{-1}\right)^{-1}=ab\in H$。

结合律由 $G$ 继承，所以 $H$ 成群。
:::

在加法记号下，只需检查非空集合是否对作差封闭。例如两个偶数的差仍是偶数，故 $2\ZZ\le\ZZ$。开头的 $H=\left\{0,2,4\right\}$ 在模 $6$ 下对作差封闭，而 $\left\{1,3,5\right\}$ 连 $0$ 都不包含。

::: exercise {#ex-alg-finite-closure title="只检查乘法够吗"}
设 $H$ 是群 $G$ 的有限非空子集，且对乘法封闭。证明 $H$ 是子群。删去有限性还能得到同样的结论吗？

**提示**　固定 $a\in H$。在 $H$ 中，左乘 $a$ 把不同元素送到不同元素。
:::

::: solution {fold="closed"}
由消去律，$x\mapsto ax$ 是从 $H$ 到自身的单射。有限性使它也是满射。先取 $x\in H$ 使 $ax=a$，在 $G$ 中消去 $a$ 得 $x=e$。接着对每个 $a\in H$，取 $y\in H$ 使 $ay=e$，得 $a^{-1}=y\in H$。结合乘法封闭性即可应用 @ref(prop-alg-subgroup-test)。

在整数加法群中，非负整数集对加法封闭，也含 $0$，却不含 $1$ 的加法逆元。此时加 $1$ 的映射不会取到 $0$。
:::

### 循环群中最小的正步长

::: proposition {#prop-alg-cyclic-subgroup title="循环群的子群仍为循环群"}
设 $G=\left\langle g\right\rangle$。每个子群 $H\le G$ 都是循环群。若 $G$ 的阶为 $n$，则每个正因子 $d\mid n$ 恰好对应一个 $d$ 阶子群 $\left\langle g^{n/d}\right\rangle$。
:::

::: proof
若 $G$ 是无限群且 $H=\left\{e\right\}$，则 $H=\left\langle e\right\rangle$。其余情形都能找到正整数 $m$ 使 $g^m\in H$。有限群可取 $m=\ord\left(g\right)$，而无限群中的非平凡子群含有某个非零次幂，必要时取逆即可。

取满足条件的最小正整数 $m$。若 $g^k\in H$，作带余除法 $k=qm+r$，其中 $0\le r\lt m$。即使 $k$ 为负数，也有

$$
g^r=g^k\left(g^m\right)^{-q}\in H.
$$ {numbered=false}

若 $r\gt 0$ 就与最小性矛盾。所以 $m\mid k$，从而 $H\subseteq\left\langle g^m\right\rangle$。反向包含由 $g^m\in H$ 得到。

若 $\left\lvert G\right\rvert=n$，对 $g^n=e\in H$ 应用同一论证，得到 $m\mid n$。由 @ref(eq-alg-cyclic-order)，$H$ 的阶为 $n/m$。于是阶为 $d$ 时只可能有 $m=n/d$，而这个指数给出的元素确有阶 $d$。存在性与唯一性都已证明。
:::

例如在 $\ZZ_{12}$ 中，$\left\langle8\right\rangle$ 的元素依次是 $0,8,4$，最小正代表元是 $4$，所以它也是 $\left\langle4\right\rangle$。唯一的是三阶子群，生成它的元素却有两个。

### 陪集为什么给出划分

::: definition {#def-alg-coset title="左陪集、右陪集与指数"}
设 $H\le G$，$g\in G$。分别称下列集合为**左陪集**（left coset）和**右陪集**（right coset），$g$ 是它们的一个代表元。

$$
\begin{aligned}
gH&=\left\{gh\mid h\in H\right\},\\
Hg&=\left\{hg\mid h\in H\right\}.
\end{aligned}
$$ {#eq-alg-coset}

不同左陪集的个数称为 $H$ 在 $G$ 中的**指数**（index），记作 $\left[G:H\right]$。加法记号下，两个集合写作 $g+H$ 和 $H+g$。
:::

要判断 $a,b$ 能否代表同一个左陪集，先问 $b$ 是否落在 $aH$ 中。若 $b=ah$ 且 $h\in H$，则 $bH=a\left(hH\right)=aH$，因为左乘 $h$ 把 $H$ 双射到自身。反过来，若 $aH=bH$，当然有 $b=be\in aH$。所以

$$
\begin{aligned}
aH=bH&\Leftrightarrow a^{-1}b\in H,\\
Ha=Hb&\Leftrightarrow ba^{-1}\in H.
\end{aligned}
$$ {#eq-alg-coset-test}

第二行来自 $b=ha$。在非交换群中，逆元应乘在哪一侧取决于要消去的代表元在哪一侧。

每个 $a$ 都属于 $aH$。若两个左陪集都含 $x$，它们就都等于 $xH$。因此所有不同的左陪集两两不交，合起来恰为 $G$。换句话说，$a^{-1}b\in H$ 定义了一个等价关系，等价类就是左陪集。

右陪集也给出划分。把左陪集中的每个元素取逆，得到 $\left(gH\right)^{-1}=Hg^{-1}$。再取逆就回到原集合，所以左右陪集的个数相同。这个对应并没有说 $gH$ 必须等于 $Hg$。

例如 $3\ZZ$ 在 $\ZZ$ 中恰有三个陪集，分别由 $0,1,2$ 代表。每个陪集都有无穷多个整数，指数 $\left[\ZZ:3\ZZ\right]$ 却只有 $3$。

::: theorem {#thm-alg-lagrange title="拉格朗日定理（Lagrange’s theorem）"}
若 $G$ 为有限群，$H\le G$，则

$$
\left\lvert G\right\rvert=\left[G:H\right]\cdot\left\lvert H\right\rvert.
$$ {#eq-alg-lagrange}

特别地，$\left\lvert H\right\rvert$ 整除 $\left\lvert G\right\rvert$。
:::

::: proof
对每个左陪集 $gH$，映射 $h\mapsto gh$ 给出从 $H$ 到 $gH$ 的双射，逆映射为 $x\mapsto g^{-1}x$。每个陪集因此都有 $\left\lvert H\right\rvert$ 个元素。把划分中的 $\left[G:H\right]$ 个陪集的大小相加，每个群元素恰被计数一次，即得公式。
:::

::: corollary {#cor-alg-lagrange-cor title="元素阶的整除性与素数阶群"}
在有限群 $G$ 中，$\ord\left(g\right)\mid\left\lvert G\right\rvert$，所以 $g^{\left\lvert G\right\rvert}=e$。若群的阶为素数，则任一非单位元都生成全群。
:::

::: proof
取 $H=\left\langle g\right\rangle$。由 @ref(prop-alg-cyclic-properties)，$H$ 的大小就是 $g$ 的阶，故第一条由 @ref(thm-alg-lagrange) 得到。若 $\left\lvert G\right\rvert=p$ 是素数，$g\ne e$ 的阶是 $p$ 的大于 $1$ 的因子，只能等于 $p$。于是 $H=G$。
:::

::: exercise {#ex-alg-index-chain title="分两次计数"}
设 $K\le H\le G$ 且 $G$ 有限。证明 $\left[G:K\right]=\left[G:H\right]\left[H:K\right]$。在 $\ZZ_{12}$ 中取 $H=\left\langle2\right\rangle$，$K=\left\langle4\right\rangle$，列出 $K$ 在 $H$ 中的各个陪集，再写出它们在 $1+H$ 中的对应集合。

**提示**　先把 $H$ 划分，再平移整个划分。
:::

::: solution {fold="closed"}
设 $H$ 是 $t$ 个互不相交的 $h_iK$ 的并。左乘 $g$ 后，$gH$ 就是 $t$ 个互不相交的 $\left(gh_i\right)K$ 的并。每个 $H$ 的左陪集都贡献 $t=\left[H:K\right]$ 个小陪集，得到所求等式。

本例中，$H$ 分为 $\left\{0,4,8\right\}$ 和 $\left\{2,6,10\right\}$。各加 $1$，得到 $\left\{1,5,9\right\}$ 和 $\left\{3,7,11\right\}$。因此 $\left[G:K\right]=2\cdot2=4$。
:::

拉格朗日定理限制了子群可能的阶，但不能单凭整除性断定子群存在。循环群由 @ref(prop-alg-cyclic-subgroup) 得到更强的结论。稍后我们会看到，一个十二阶群完全可能没有六阶子群。

## 群同态、正规子群与商群 {#sec-alg-homomorphisms-quotients}

### 一个映射把哪些元素送到同一处

开头的两组顶点可以只用奇偶性区分。把模 $6$ 的编号送到模 $2$ 的余数，编号相差 $6$ 的倍数不会改变结果。而且先加再取奇偶性，与先取奇偶性再按模 $2$ 相加的结果相同。这是 @ref(math-foundations::sec-cat-hom, text="保结构映射") 在群上的例子。

::: definition {#def-alg-homomorphism title="群同态"}
设 $\left(G,*\right)$ 与 $\left(H,\circ\right)$ 为群。若映射 $f\colon G\to H$ 对所有 $a,b\in G$ 都满足

$$
f\left(a*b\right)=f\left(a\right)\circ f\left(b\right),
$$ {#eq-alg-hom}

则称 $f$ 为**群同态**（group homomorphism）。
:::

例如 $x\mapsto\left[x\right]_5$ 把整数加法送到模 $5$ 加法。两个群也可以使用不同运算。指数映射 $x\mapsto\mathrm e^x$ 把实数加法送到正实数乘法，且有逆映射 $\log$。

::: table {#tab-alg-hom-types caption="群同态的常用术语"}
| 名称 | 英文 | 需要检查什么 |
| --- | --- | --- |
| 同态 | homomorphism | 保持群运算 |
| 单同态 | monomorphism | 同态是单射 |
| 满同态 | epimorphism | 同态是满射 |
| 同构 | isomorphism | 同态是双射 |
| 自同态 | endomorphism | 从群到自身的同态 |
| 自同构 | automorphism | 从群到自身的同构 |
| 核 | kernel | 哪些元素映到单位元 |
| 像 | image | 哪些元素被取到 |
:::

若 $f$ 是同构，写 $G\cong H$。令 $u=f\left(a\right),v=f\left(b\right)$，则 $f^{-1}\left(uv\right)=ab=f^{-1}\left(u\right)f^{-1}\left(v\right)$，所以逆映射也是同态。特别地，$G$ 的全体自同构在复合下构成群 $\Aut\left(G\right)$。

::: definition {#def-alg-ker-im title="核与像"}
设 $f\colon G\to H$ 是群同态，$e_H$ 是目标群的单位元。定义它的**核**与**像**如下。核是所有映到 $e_H$ 的元素组成的集合，像是被映射取到的所有值组成的集合。

$$
\begin{aligned}
\ker f&=f^{-1}\left(\left\{e_H\right\}\right),\\
\im f&=f\left(G\right).
\end{aligned}
$$ {#eq-alg-ker-im}

这里 $f^{-1}$ 表示取集合的原像，不要求 $f$ 可逆。
:::

::: proposition {#prop-alg-hom-basic title="群同态的基本性质"}
群同态 $f\colon G\to H$ 保持单位元、逆元和所有整数次幂。若 $a$ 有有限阶，则 $\ord\left(f\left(a\right)\right)$ 整除 $\ord\left(a\right)$。核是 $G$ 的子群，像是 $H$ 的子群。$f$ 是单射当且仅当 $\ker f=\left\{e_G\right\}$。
:::

::: proof
由 $f\left(e_G\right)=f\left(e_G\right)f\left(e_G\right)$，消去一个因子得 $f\left(e_G\right)=e_H$。再由 $f\left(a\right)f\left(a^{-1}\right)=e_H$ 得 $f\left(a^{-1}\right)=f\left(a\right)^{-1}$。正整数次幂的结论由反复使用 @ref(eq-alg-hom) 得到，零次幂和负整数次幂由前两步得到。若 $a$ 的阶为 $m$，则 $f\left(a\right)^m=e_H$，由 @ref(prop-alg-cyclic-properties) 得到整除性。

核与像各含相应的单位元。恒等式

$$
f\left(ab^{-1}\right)=f\left(a\right)f\left(b\right)^{-1}
$$ {numbered=false}

同时解决两次子群判定。若 $a,b$ 在核中，右端等于 $e_H$，故 $ab^{-1}$ 在核中。若任取像中的两个元素 $f\left(a\right),f\left(b\right)$，左端说明它们按右端的方式组合后仍在像中。

令 $K=\ker f$。对 $a,b\in G$，由 $f\left(a^{-1}b\right)=f\left(a\right)^{-1}f\left(b\right)$ 和 @ref(eq-alg-coset-test) 得

$$
\begin{aligned}
f\left(a\right)=f\left(b\right)&\Leftrightarrow a^{-1}b\in K\\
&\Leftrightarrow aK=bK.
\end{aligned}
$$ {#eq-alg-fiber}

若 $K=\left\{e_G\right\}$，每个陪集都只有一个元素，故 $f$ 单射。反之，若 $f$ 单射，则映到 $e_H$ 的元素只有 $e_G$。
:::

@ref(eq-alg-fiber) 还告诉我们，$f\left(a\right)$ 的全部原像恰为 $aK$。例如模 $6$ 到模 $2$ 的映射把 $0,2,4$ 送到 $0$，把 $1,3,5$ 送到 $1$。这两组恰是开头的两个陪集。若 $f$ 为同构，把元素阶的整除性用于 $f$ 和 $f^{-1}$，就知道有限阶保持不变，无限阶也不会变成有限阶。

### 陪集相乘什么时候有意义

给定 $N\le G$，试着把 $aN$ 和 $bN$ 的乘积定为 $\left(ab\right)N$。把第二个代表元换成 $bn$ 不成问题，因为 $abn$ 已在 $\left(ab\right)N$ 中。若把第一个代表元换成 $an$，多出的 $n$ 却夹在 $a$ 和 $b$ 之间。要把它移到最右端，须用

$$
\left(an\right)b=\left(ab\right)\left(b^{-1}nb\right).
$$ {numbered=false}

因此关键在于，$n\in N$ 时 $b^{-1}nb$ 能否仍落在 $N$ 中。

::: definition {#def-alg-normal title="正规子群"}
若 $N\le G$ 且对每个 $g\in G$ 都有

$$
gN=Ng,
$$ {#eq-alg-normal}

就称 $N$ 为 $G$ 的**正规子群**（normal subgroup），记作 $N\trianglelefteq G$。
:::

把 @ref(eq-alg-normal) 两边右乘 $g^{-1}$，等价地得到 $gNg^{-1}=N$。其中 $gng^{-1}$ 称为 $n$ 经 $g$ 的**共轭**（conjugate）。验证时只需证对所有 $g$ 有 $gNg^{-1}\subseteq N$。把 $g$ 换成 $g^{-1}$，再将所得包含关系左乘 $g$、右乘 $g^{-1}$，就得到反向包含。

阿贝尔群中的所有子群都正规。任一同态的核也正规，因为 $k\in\ker f$ 时

$$
f\left(gkg^{-1}\right)=f\left(g\right)e_H f\left(g\right)^{-1}=e_H.
$$ {numbered=false}

指数为 $2$ 的子群 $N$ 也正规。左右陪集都只有两个，除去 $N$ 本身，剩下的都只能是 $G\setminus N$。

::: proposition {#prop-alg-quotient-well-defined title="代表元无关的充要条件"}
对 $N\le G$，用代表元的乘积确定左陪集的乘积，结果与代表元的选择无关，当且仅当 $N\trianglelefteq G$。
:::

::: proof
若 $N$ 正规，任取 $n_1,n_2\in N$，则

$$
\left(an_1\right)\left(bn_2\right)=\left(ab\right)\left(b^{-1}n_1b\right)n_2.
$$ {numbered=false}

右边最后两个因子都在 $N$ 中，故乘积仍代表 $\left(ab\right)N$。

反之，若结果与代表元无关，用 $e$ 和 $n\in N$ 分别代表 $N$，右边同乘 $bN$，必须有 $bN=\left(nb\right)N$。由 @ref(eq-alg-coset-test) 得 $b^{-1}nb\in N$。由于 $b$ 任意，上面的包含判据给出正规性。
:::

::: exercise {#ex-alg-triangle-cosets title="同一个陪集，两种乘积"}
在正三角形的对称群中，记逆时针转一格为 $r$，固定顶点 $0$ 的反射为 $s$。顶点按逆时针编号 $0,1,2$。令 $H=\left\{e,s\right\}$，比较 $rH$ 与 $Hr$。以 $e$ 和 $s$ 分别代表 $H$，按代表元相乘计算 $H$ 与 $rH$ 的乘积，结果一致吗？

**提示**　比较 $r,rs,sr$ 各自把顶点 $0$ 送到哪里。最右边的变换先做。
:::

::: solution {fold="closed"}
$s^2=e$，所以 $H$ 是子群。$rH=\left\{r,rs\right\}$ 中两个变换都把 $0$ 送到 $1$，而 $Hr=\left\{r,sr\right\}$ 中的 $sr$ 把 $0$ 送到 $2$，因此左右陪集不同。

以 $e$ 代表 $H$ 得到 $rH$，以 $s$ 代表 $H$ 却得到 $\left(sr\right)H$。由于 $sr\notin rH$，这两个左陪集不同。故不能按这条规则定义乘法。
:::

::: definition {#def-alg-quotient-group title="商群"}
设 $N\trianglelefteq G$。在陪集集合 $G/N=\left\{gN\mid g\in G\right\}$ 上规定

$$
\left(aN\right)\left(bN\right)=\left(ab\right)N.
$$ {#eq-alg-quotient-op}

所得的群称为**商群**（quotient group）。
:::

上面的命题保证乘法良定义。三个陪集按两种方式加括号，结果分别是 $\left(\left(ab\right)c\right)N$ 与 $\left(a\left(bc\right)\right)N$，由原群的结合律相等。单位元是 $N$，$aN$ 的逆元是 $a^{-1}N$。把每个 $g$ 送到 $gN$ 的映射 $\pi$ 称为**自然投射**（canonical projection）。由乘法定义，它是满同态，核恰为 $N$。因此每个正规子群都是某个同态的核。

例如 $\ZZ/3\ZZ$ 的三个元素就是先前按余数分出的三个陪集。用代表元相加给出熟悉的模 $3$ 加法。在开头的模 $6$ 例子中，两个奇数相加落回偶数那一组，所以 $\left(1+H\right)+\left(1+H\right)=H$。

### 为什么商群同构于像

::: theorem {#thm-alg-first-iso title="群的第一同构定理"}
设 $f\colon G\to H$ 是群同态，$K=\ker f$。则 $K\trianglelefteq G$ 且

$$
G/\ker f\cong\im f.
$$ {#eq-alg-first-iso}

同构由 $\bar f\left(gK\right)=f\left(g\right)$ 给出。
:::

::: proof
核的正规性已证。@ref(eq-alg-fiber) 给出两个方向。若陪集相同，则像相同，这保证 $\bar f$ 良定义。若像相同，则陪集相同，这保证 $\bar f$ 单射。每个 $y\in\im f$ 都等于某个 $f\left(g\right)$，因而是 $gK$ 在 $\bar f$ 下的像，所以 $\bar f$ 满射。最后，

$$
\begin{aligned}
\bar f\left(\left(aK\right)\left(bK\right)\right)&=f\left(ab\right)\\
&=f\left(a\right)f\left(b\right)\\
&=\bar f\left(aK\right)\bar f\left(bK\right).
\end{aligned}
$$ {numbered=false}

因此 $\bar f$ 是双射同态。
:::

读 @ref(fig-alg-first-iso) 时，从 $g$ 出发。沿上边直接算得 $f\left(g\right)$。沿另一路，先取陪集 $gK$，再由 $\bar f$ 送到像中的 $f\left(g\right)$，最后经包含映射 $\iota$ 把它看成 $H$ 的元素。两条路径结果相同，即 $f=\iota\circ\bar f\circ\pi$。第一同构定理（first isomorphism theorem）不要求 $f$ 满射。

![从 G 到 H 的同态等于自然投射、商群到像的同构与包含映射依次复合](../assets/figures/fig-alg-first-iso.svg) {#fig-alg-first-iso caption="第一同构定理。下边的同构以像为目标，右边的包含映射把像嵌入目标群。"}

::: exercise {#ex-alg-image-target title="像与目标群"}
在模 $6$ 加法群上定义 $f\left(\left[x\right]\right)=\left[2x\right]$。求核与像，写出每个像元素对应的陪集。商群是否同构于整个目标群？

**提示**　比较 $x$ 与 $x+3$ 的像。
:::

::: solution {fold="closed"}
改变代表元只使 $2x$ 改变 $6$ 的倍数，且乘 $2$ 保持加法。$6\mid 2x$ 等价于 $3\mid x$，故核为 $K=\left\{0,3\right\}$。对应关系是

$$
\begin{aligned}
K&=\left\{0,3\right\}\longmapsto0,\\
1+K&=\left\{1,4\right\}\longmapsto2,\\
2+K&=\left\{2,5\right\}\longmapsto4.
\end{aligned}
$$ {numbered=false}

像为 $\left\{0,2,4\right\}$，与商群同为三阶，目标群却有六个元素，故不可能与商群同构。
:::

## 置换群、群作用与西罗定理 {#sec-alg-permutations-actions}

### 同时做两种运算

两个群 $G,H$ 的**直积**（direct product）以 $G\times H$ 为集合，按分量相乘，

$$
\left(a,b\right)\left(c,d\right)=\left(ac,bd\right).
$$ {numbered=false}

结合律在两个分量上分别成立，单位元是 $\left(e_G,e_H\right)$，逆元是 $\left(a^{-1},b^{-1}\right)$。若 $a,b$ 的阶分别为 $m,n$，则 $\left(a,b\right)^t$ 回到单位元要求 $m,n$ 同时整除 $t$，所以

$$
\ord\left(\left(a,b\right)\right)=\lcm\left(m,n\right).
$$ {#eq-alg-product-order}

对正整数 $m,n$，若 $\gcd\left(m,n\right)=1$，按 @ref(thm-alg-crt)，映射 $\left[x\right]_{mn}\mapsto\left(\left[x\right]_m,\left[x\right]_n\right)$ 是双射，且逐分量保持加法，故 $\ZZ_{mn}\cong\ZZ_m\times\ZZ_n$。其中模数为 $1$ 的分量只有零元，结论仍成立。若 $m,n$ 不互素，直积中各元素的阶都整除 $\lcm\left(m,n\right)\lt mn$，所以没有生成元。

### 从轮换读出置换的阶

::: definition {#def-alg-sym-dihedral title="对称群、交错群与二面体群"}
集合 $\left\{1,\ldots,n\right\}$ 上的双射称为**置换**（permutation），全体置换按复合构成**对称群**（symmetric group）$S_n$。它的子群称为置换群。偶置换构成的子群称为**交错群**（alternating group）$A_n$。正 $n$ 边形（$n\ge3$）的全部平面对称变换构成**二面体群**（dihedral group）$D_n$。本篇的 $D_n$ 有 $2n$ 个元素。
:::

依次选取 $1,2,\ldots,n$ 的像，各有 $n,n-1,\ldots,1$ 种选择，故 $\left\lvert S_n\right\rvert=n!$。约定 $\sigma\tau$ 先做 $\tau$，再做 $\sigma$。轮换（cycle）$\left(1\ 3\ 2\right)$ 表示 $1$ 去 $3$，$3$ 去 $2$，$2$ 回到 $1$，其余点固定。例如

$$
\left(1\ 2\right)\left(2\ 3\right)=\left(1\ 2\ 3\right).
$$ {numbered=false}

从任意一点开始反复施行同一置换，有限性保证出现重复，单射性保证首次重复的位置就是起点。选一个尚未出现的点重新开始，得到一个与已有轮换不相交的轮换。这样分解得到的各圈由置换唯一决定，可以改变每圈的书写起点和各圈的排列次序，固定点通常省略。所有点同时回到原处，恰好要求步数是每圈长度的公倍数，所以置换的阶为这些长度的最小公倍数。

### 偶置换的定义为什么与分解无关

只交换两个点的轮换称为**对换**（transposition）。一个 $k$ 轮换可以写成 $k-1$ 个对换的乘积，

$$
\begin{aligned}
&\left(a_1\ a_2\ \ldots\ a_k\right)\\
&\quad=\left(a_1\ a_k\right)\cdots\left(a_1\ a_2\right).
\end{aligned}
$$ {numbered=false}

从右往左跟踪 $a_i$ 就能验证等式。把置换 $\sigma$ 对应到置换矩阵 $\mathbf{P}_\sigma$，规定 $\mathbf{P}_\sigma\mathbf{e}_i=\mathbf{e}_{\sigma\left(i\right)}$。于是 $\mathbf{P}_{\sigma\tau}=\mathbf{P}_\sigma\mathbf{P}_\tau$，而一个对换只交换单位矩阵的两列，行列式为 $-1$。如果 $\sigma$ 写成 $t$ 个对换的乘积，就有

$$
\sgn\left(\sigma\right)=\det \mathbf{P}_\sigma=\left(-1\right)^t.
$$ {numbered=false}

左边只取决于 $\sigma$，因此 $t$ 的奇偶性与分解无关。$t$ 为偶数时称 $\sigma$ 为偶置换。行列式的乘法性说明符号映射 $\sgn$ 是到乘法群 $\left\{1,-1\right\}$ 的同态。核 $A_n$ 因此正规，$n\ge2$ 时存在对换，像有两个元素，故 $\left\lvert A_n\right\rvert=n!/2$。

现在可以补上拉格朗日定理逆命题的反例。若 $A_4$ 有六阶子群 $N$，它的指数为 $2$，故正规，商群的阶为 $2$。任一三轮换在自然投射下的像，其阶既整除 $3$ 又整除 $2$，只能是单位元。于是 $N$ 含有全部三轮换。选出固定点有四种方法，其余三点有两个轮换方向，给出八个不同的三轮换，超过了 $N$ 的大小。

### 正多边形有多少个对称变换

按逆时针方向给顶点编号 $0,\ldots,n-1$。记 $r$ 为逆时针转一格，$s$ 为关于通过顶点 $0$ 与中心的直线的反射。它们在编号上分别给出 $k\mapsto k+1$ 与 $k\mapsto-k$（模 $n$）。因此 $r^n=s^2=e$，且 $srs$ 把 $k$ 送到 $k-1$，即 $srs=r^{-1}$。

顶点 $0$ 的像有 $n$ 种选择。相邻顶点 $1$ 只能送到该像的两个邻点之一。确定这两点的像后，其余顶点沿边依次确定。指定 $0$ 的像为 $i$ 时，$r^i$ 与 $r^i s$ 正好给出这两种选择。故

$$
D_n=\left\{r^i,r^i s\mid 0\le i\lt n\right\}.
$$ {#eq-alg-dihedral}

例如 $D_3$ 的六个变换给出三顶点的六个不同置换，复合次序也一致，所以 $D_3\cong S_3$。因此存在六阶非阿贝尔群。小于六阶的群中，平凡群和素数阶群都是循环群。四阶群若没有四阶元素，则每个元素都是自己的逆元，由 $ab=\left(ab\right)^{-1}=ba$ 得交换律。

### 用左陪集数出轨道的大小

::: definition {#def-alg-group-action title="群作用、轨道与稳定子群"}
群 $G$ 在非空集合 $X$ 上的**左作用**（left group action）是一个映射 $G\times X\to X$，记作 $\left(g,x\right)\mapsto g\cdot x$，满足

$$
\begin{aligned}
e\cdot x&=x,\\
\left(gh\right)\cdot x&=g\cdot\left(h\cdot x\right).
\end{aligned}
$$ {numbered=false}

对 $x\in X$，它的**轨道**（orbit）与**稳定子群**（stabilizer）分别记为 $\operatorname{Orb}\left(x\right)=Gx$ 和 $\operatorname{Stab}\left(x\right)=G_x$，定义为

$$
\begin{aligned}
Gx&=\left\{g\cdot x\mid g\in G\right\},\\
G_x&=\left\{g\in G\mid g\cdot x=x\right\}.
\end{aligned}
$$ {#eq-alg-orb-stab}
:::

固定 $g$ 时，作用给出 $X$ 上的双射，因为 $g^{-1}$ 的作用恰好撤销它。能从一个点走到另一个点是等价关系，单位元、逆元和乘积分别给出自反性、对称性和传递性。因此不同轨道把 $X$ 划分成不相交的部分。固定 $x$ 的变换含单位元，对取逆和复合封闭，的确构成子群。

::: theorem {#thm-alg-orbit-stabilizer title="轨道与稳定子定理"}
设有限群 $G$ 作用在集合 $X$ 上。对 $x\in X$，记 $H=\operatorname{Stab}\left(x\right)$。则

$$
\begin{aligned}
\left\lvert\operatorname{Orb}\left(x\right)\right\rvert&=\left[G:H\right],\\
\left\lvert G\right\rvert&=\left\lvert\operatorname{Orb}\left(x\right)\right\rvert\,\left\lvert H\right\rvert.
\end{aligned}
$$ {#eq-alg-orbit-stabilizer}
:::

::: proof
把左陪集 $aH$ 送到 $a\cdot x$。两个变换有相同的作用结果，恰好说明先做其中一个，再撤销另一个，就会固定 $x$。具体地，

$$
\begin{aligned}
a\cdot x=b\cdot x
&\Leftrightarrow \left(a^{-1}b\right)\cdot x=x\\
&\Leftrightarrow a^{-1}b\in H\\
&\Leftrightarrow aH=bH.
\end{aligned}
$$ {numbered=false}

所以映射良定义且单射。轨道中的每个点又都形如 $a\cdot x$，故映射为双射。再用 @ref(thm-alg-lagrange) 得第二个等式。这里只数左陪集，不需要 $H$ 正规。
:::

这就是轨道与稳定子定理（orbit–stabilizer theorem）。在 @ref(ex-alg-triangle-cosets) 中，$H$ 恰好是顶点 $0$ 的稳定子群。每个左陪集中的两个变换把 $0$ 送到同一个顶点，三个陪集对应三个顶点。

::: exercise {#ex-alg-square-pairs title="正方形上选两个顶点"}
$D_4$ 作用于正方形的无序顶点对。把六个顶点对分成轨道，再求每类顶点对的稳定子群的阶。

**提示**　先看两点之间的距离。固定一个无序对时允许交换两个端点。
:::

::: solution {fold="closed"}
相邻点对对应四条边，另两对对应两条对角线。对称变换保距离，不能把边变成对角线。旋转已能把一条边送到任意一条边，也能交换两条对角线。因此轨道大小为 $4$ 和 $2$。由 @ref(eq-alg-orbit-stabilizer)，边的稳定子群有 $8/4=2$ 个元素，对角线的稳定子群有 $8/2=4$ 个元素。
:::

### 共轭作用能数什么

令 $G$ 作用于自身，规定 $g\cdot a=gag^{-1}$。单位元固定所有元素，又有 $g\left(hah^{-1}\right)g^{-1}=\left(gh\right)a\left(gh\right)^{-1}$，这确实是群作用。此时轨道叫作**共轭类**（conjugacy class），稳定子群叫作**中心化子**（centralizer），因为

$$
C_G\left(a\right)=\left\{g\in G\mid ga=ag\right\}.
$$ {numbered=false}

轨道只有一个元素的那些 $a$ 与所有群元素交换，它们组成群的**中心**（center）$Z\left(G\right)$。中心是各中心化子的交，含单位元且对乘法、取逆封闭，又在共轭下逐点不变，故为正规子群。例如 $D_4$ 中与反射 $s$ 交换的旋转只有 $e,r^2$，而任何反射都把 $r$ 共轭到 $r^{-1}\ne r$，故 $Z\left(D_4\right)=\left\{e,r^2\right\}$。

共轭也能作用于子群集合，把 $P$ 送到 $gPg^{-1}$。此时 $P$ 的稳定子群叫作**正规化子**（normalizer），

$$
N_G\left(P\right)=\left\{g\in G\mid gPg^{-1}=P\right\}.
$$ {numbered=false}

这里要求保持整个集合，允许其中的元素互换。总有 $P\le N_G\left(P\right)$，且 $P\trianglelefteq G$ 当且仅当 $N_G\left(P\right)=G$。

### 西罗定理的三个计数问题

称阶为素数 $p$ 的非负整数次幂的群为 $p$-群。若一个有限 $p$-群 $P$ 作用于有限集 $X$，则轨道大小都是 $p$ 的幂，因为每个轨道大小都整除 $\left\lvert P\right\rvert$。单点轨道对应被整个 $P$ 固定的点，其余轨道大小都是 $p$ 的倍数。记全体公共不动点为 $X^P$，把轨道大小相加得到

$$
\left\lvert X\right\rvert\equiv\left\lvert X^P\right\rvert\pmod p.
$$ {#eq-alg-fixed-count}

这是下面证明的关键。我们会依次让群作用在子集、陪集和子群上。

::: theorem {#thm-alg-sylow title="西罗定理（Sylow theorems）"}
设 $\left\lvert G\right\rvert=p^a m$，其中 $p$ 为素数，$a\ge1$，$p\nmid m$。称阶为 $p^a$ 的子群为**西罗 $p$-子群**（Sylow $p$-subgroup），记其个数为 $n_p$。

1. 西罗 $p$-子群存在。
2. 每个 $p$-子群都包含于某个西罗 $p$-子群，任意两个西罗 $p$-子群互相共轭。
3. 西罗 $p$-子群的个数满足

$$
n_p\mid m,\quad n_p\equiv1\pmod p.
$$ {#eq-alg-sylow-count}

特别地，一个西罗 $p$-子群正规当且仅当 $n_p=1$。
:::

::: proof
**第一步，在子集上找稳定子群。** 令 $q=p^a$，$X$ 为 $G$ 中所有含 $q$ 个元素的子集组成的集合。先证 $p$ 不整除 $\left\lvert X\right\rvert$。对素数 $p$，二项式展开中 $\binom p j$ 在 $0\lt j\lt p$ 时都含因子 $p$，因为分子含 $p$ 而分母不含。把系数逐个模 $p$ 化简，反复使用 $\left(1+t\right)^p\equiv1+t^p$ 得

$$
\left(1+t\right)^{qm}\equiv\left(1+t^q\right)^m\pmod p.
$$ {numbered=false}

比较 $t^q$ 的系数，得 $\left\lvert X\right\rvert=\binom{qm}{q}\equiv m\pmod p$，所以 $p\nmid\left\lvert X\right\rvert$。

让 $G$ 以左乘作用在 $X$ 上，即 $g\cdot A=gA$。所有轨道大小之和不被 $p$ 整除，故至少有一个轨道大小不被 $p$ 整除。取其中的点 $A$，记稳定子群为 $P$。由 @ref(eq-alg-orbit-stabilizer)，$\left[G:P\right]$ 不被 $p$ 整除，故 $q\mid\left\lvert P\right\rvert$。另一方面，固定 $x\in A$，映射 $u\mapsto ux$ 把 $P$ 单射到 $A$，因为 $uA=A$ 且右消去律成立。于是 $\left\lvert P\right\rvert\le q$，只能等于 $q$。

**第二步，在陪集上找不动点。** 固定刚找到的 $P$。任取 $p$-子群 $Q$，让它左乘 $P$ 的所有左陪集。陪集数为 $m$，不被 $p$ 整除。由 @ref(eq-alg-fixed-count)，至少有一个陪集 $gP$ 被整个 $Q$ 固定。因此对每个 $u\in Q$ 都有

$$
ugP=gP\Leftrightarrow g^{-1}ug\in P.
$$ {numbered=false}

这说明 $Q\le gPg^{-1}$。共轭是双射且保持乘法，所以右边也是西罗 $p$-子群。若 $Q$ 本身有 $q$ 个元素，包含就变成相等，证明了共轭性。

**第三步，在子群上数共轭轨道。** 令 $\mathcal S$ 为全部西罗 $p$-子群的集合。由第二步，$G$ 的共轭作用在 $\mathcal S$ 上只有一个轨道，所以

$$
n_p=\left[G:N_G\left(P\right)\right].
$$ {numbered=false}

由于 $P\le N_G\left(P\right)$，@ref(ex-alg-index-chain) 给出 $m=n_p\left[N_G\left(P\right):P\right]$，即 $n_p\mid m$。此外，$P$ 正规恰好表示它的轨道只有一个点，也就是 $n_p=1$。

最后把作用群从 $G$ 缩小到 $P$，仍让它在 $\mathcal S$ 上作共轭。$P$ 固定自身。若它还固定 $R\in\mathcal S$，则 $P\le N_G\left(R\right)$。由于 $R$ 在其正规化子中正规，可以取自然投射

$$
N_G\left(R\right)\longrightarrow N_G\left(R\right)/R.
$$ {numbered=false}

目标群的阶整除 $m$，因为 $\left[G:R\right]=m$。另一方面，$P$ 的像由第一同构定理知其阶整除 $\left\lvert P\right\rvert=p^a$。这两个数互素，所以像只能是平凡群，即 $P\le R$。两者等阶，故 $R=P$。唯一不动点就是 $P$，再用 @ref(eq-alg-fixed-count) 得 $n_p\equiv1\pmod p$。
:::

::: exercise {#ex-alg-sylow-four title="在交错群中数三阶子群"}
求 $A_4$ 的西罗 $3$-子群个数。西罗定理的两个数值条件能单独确定答案吗？

**提示**　每个三阶子群有几个非单位元？两个不同的三阶子群能否共享一个非单位元？
:::

::: solution {fold="closed"}
$n_3\mid4$ 且 $n_3\equiv1\pmod3$，所以 $1,4$ 都符合数值条件。$A_4$ 中的三阶元素正是八个三轮换，每个三阶子群含其中两个。任一非单位元都生成所在的三阶子群，不能重复计数。因此 $n_3=8/2=4$。
:::

::: example {#exa-alg-order-15 title="为什么十五阶群一定是循环群"}
设 $\left\lvert G\right\rvert=15$。$n_3$ 只能为 $1$ 或 $5$，而 $5$ 模 $3$ 余 $2$，故 $n_3=1$。同样 $n_5$ 整除 $3$ 且模 $5$ 余 $1$，故 $n_5=1$。记这两个正规子群分别为 $P,Q$。交集是两者的子群，阶同时整除 $3$ 和 $5$，故 $P\cap Q=\left\{e\right\}$。

取 $x\in P,y\in Q$。把同一个乘积分两种方式加括号，

$$
\begin{aligned}
xyx^{-1}y^{-1}&=\left(xyx^{-1}\right)y^{-1}\in Q,\\
&=x\left(yx^{-1}y^{-1}\right)\in P.
\end{aligned}
$$ {numbered=false}

两行分别用到 $Q$ 和 $P$ 的正规性。交集中只有单位元，故 $xy=yx$。因此 $\left(x,y\right)\mapsto xy$ 把 $P\times Q$ 的逐分量乘法送到 $G$ 的乘法。若 $xy=e$，则 $x=y^{-1}\in P\cap Q$，所以核平凡。两边各有十五个元素，这个单同态必为同构。两个子群都是素数阶循环群，再用中国剩余定理得

$$
G\cong\ZZ_3\times\ZZ_5\cong\ZZ_{15}.
$$ {numbered=false}
:::

本章用陪集做了两件事。计数时，只要有子群，就能把群分成等大的部分。要让这些部分也能相乘，还得检查更换代表元是否影响结果。下一章给加法群添上乘法后，同一个问题将引出理想和商环。
