---
id: ch-la-pca-tensors
title: "多重线性映射与张量积"
---

# 多重线性映射与张量积

在 @ref(ex-alg-72) 中，我们先把两个向量的坐标两两相乘，排成一张表，再对表中的数做线性组合。能否用同一张表计算不同的双线性映射？若改变坐标，怎样保证算出的值不变？

本章的向量空间都在同一个域 $F$ 上。构造张量积时，两个因子 $V,W$ 都是有限维的。向量的坐标写成列，线性泛函的坐标写成行。转置记为 $\mathsf T$，不取共轭。先修内容见 @ref(def-alg-bilinear-map) 和 @ref(sec-la-dual)。

::: example {#ex-tensor-bilinear title="同一张乘积表的两种用法"}
在 $\RR^2$ 的标准基下，取 $u=\left(1,2\right)^{\mathsf T}$ 和 $v=\left(3,-1\right)^{\mathsf T}$。把 $u$ 的第 $i$ 个坐标乘以 $v$ 的第 $j$ 个坐标，放在第 $i$ 行第 $j$ 列，得到**外积矩阵**（outer product）

$$
M=uv^{\mathsf T}=\begin{bmatrix}3&-1\\6&-2\end{bmatrix}.
$$ {numbered=false}

取主对角线之和得到 $3-2=1$，就是点积 $u^{\mathsf T}v$。取右上角减去左下角得到 $-1-6=-7$，就是以 $u,v$ 为两列的行列式。两种运算对矩阵 $M$ 都是线性的。
:::

## 从双线性映射到张量积 {#sec-la-tensors}

### 为什么要把所有坐标乘积都留下

设 $B\colon V\times W\to U$ 是双线性映射，$U$ 是任意 $F$ 向量空间。选定 $V,W$ 的有序基 $e_1,\ldots,e_m$ 和 $f_1,\ldots,f_n$。若 $u,v$ 的坐标列分别为 $x,y$，对两个位置先后展开，得到

$$
\begin{aligned}
B\left(u,v\right)&=\sum_{i=1}^m x_i B\left(e_i,v\right)\\
&=\sum_{i=1}^m\sum_{j=1}^n x_i y_j B\left(e_i,f_j\right).
\end{aligned}
$$ {#eq-tensor-basis-values}

只要知道 $M_{ij}=x_i y_j$ 和各个 $B\left(e_i,f_j\right)$，就能恢复 $B\left(u,v\right)$。当输出是向量时，这个公式给出向量的线性组合。换一个 $B$ 时，只需改变每个位置对应的输出。反过来，对固定的 $i,j$，映射 $\left(u,v\right)\mapsto x_i y_j$ 本身就是双线性形式。若要从这张表恢复所有双线性映射的值，每个位置都可能用到。

还有一个细节。所有形如 $xy^{\mathsf T}$ 的矩阵未必对加法封闭。要让第二步成为线性映射，必须允许这些矩阵的线性组合。

::: exercise {#ex-tensor-simple title="一个外积够不够"}
在 $F^2$ 中，能否用一个外积 $xy^{\mathsf T}$ 得到二阶单位矩阵？至少需要几个外积相加？

**提示**　固定 $x$ 后，观察乘积矩阵的各列落在哪个子空间里。
:::

::: solution {fold="closed"}
第 $j$ 列为 $y_jx$，所以所有列都落在 $x$ 张成的至多一维的空间里。单位矩阵的两列线性无关，故至少需要两个外积。取标准基向量 $e_1,e_2$，就有

$$
I_2=e_1e_1^{\mathsf T}+e_2e_2^{\mathsf T}.
$$ {numbered=false}

这也给出了两个外积相加后无法写成单个外积的例子。
:::

两个因子分别属于不同空间时，也可以用一个矩形矩阵表示纯张量。矩阵能否写成单个外积，取决于它的秩是否至多为 $1$。事实上，非零秩一矩阵的每一列都是某个固定非零列的倍数，把这些倍数排成一行，就得到外积分解。若矩阵为零，令第一个向量为零即可。

这里的外积矩阵要与外代数中的**楔积**（exterior product）区分开来。例如在实坐标空间中，$u\wedge u=0$，但只要 $u\ne0$，矩阵 $uu^{\mathsf T}$ 就有非零的对角元。

### 先确定张量积应该满足的条件

::: definition {#def-tensor-universal title="张量积的泛性质"}
给定向量空间 $T$ 和双线性映射 $\iota\colon V\times W\to T$。如果对于每个向量空间 $U$ 和每个双线性映射 $B\colon V\times W\to U$，都存在唯一的线性映射 $\widetilde B\colon T\to U$ 使得

$$
B=\widetilde B\circ\iota,
$$ {numbered=false}

就称 $\left(T,\iota\right)$ 为 $V,W$ 的**张量积**（tensor product）。这项要求称为**泛性质**（universal property）。通常把 $T$ 记为 $V\otimes_F W$，基域明确时省略 $F$。把 $\iota\left(u,v\right)$ 记为 $u\otimes v$，称为**纯张量**（pure tensor）。
:::

![从有序对直接计算双线性映射，或先组成纯张量再施行线性映射，两条路径给出同一结果](../assets/figures/fig-tensor-universal.svg) {#fig-tensor-universal caption="先固定张量积映射，再选取双线性映射。给定后者，右侧的线性映射就唯一确定。"}

在 @ref(ex-tensor-bilinear) 中，第一步 $\iota$ 把两个坐标列送到外积矩阵。若 $B$ 是点积，第二步取迹。若 $B$ 是行列式，第二步取两个矩阵元的差。下面用对偶空间构造 $\iota$，这样在选取坐标之前就能说明 $u\otimes v$ 是什么。

### 用对偶基读出张量的分量

记 $\mathcal B\left(V^*,W^*\right)$ 为所有从 $V^*\times W^*$ 到 $F$ 的双线性形式组成的向量空间，加法与数乘按函数值定义。对任意 $u\in V,v\in W$，令

$$
\left(u\otimes v\right)\left(\varphi,\psi\right)=\varphi\left(u\right)\psi\left(v\right),
$$ {#eq-tensor-pure-eval}

其中 $\varphi\in V^*$，$\psi\in W^*$。这里要分两次检查线性。固定 $u,v$，右边对 $\varphi,\psi$ 分别线性，所以它确实给出一个双线性形式。再固定 $\varphi,\psi$，例如把 $u$ 换成 $au_1+bu_2$，则

$$
\begin{aligned}
&\varphi\left(au_1+bu_2\right)\psi\left(v\right)\\
&=a\varphi\left(u_1\right)\psi\left(v\right)+b\varphi\left(u_2\right)\psi\left(v\right).
\end{aligned}
$$ {numbered=false}

由于这个等式对每一对泛函都成立，$u\mapsto u\otimes v$ 线性。对第二个位置同理。因此 $\left(u,v\right)\mapsto u\otimes v$ 本身也是双线性映射 [@axler-ladw]。

::: proposition {#prop-la-tensor-universal title="有限维张量积的构造、基与维数"}
取 $T=\mathcal B\left(V^*,W^*\right)$，取 $\iota$ 为 @ref(eq-tensor-pure-eval) 给出的映射，则 $\left(T,\iota\right)$ 满足张量积的泛性质。

若 $e_1,\ldots,e_m$ 和 $f_1,\ldots,f_n$ 分别为 $V,W$ 的基，则所有 $e_i\otimes f_j$ 构成 $T$ 的一组基，因而

$$
\dim\left(V\otimes W\right)=mn.
$$ {numbered=false}
:::

::: proof
**先证明张成性**　记两组对偶基为 $e^1,\ldots,e^m$ 和 $f^1,\ldots,f^n$。对任意 $S\in T$，令 $s_{ij}=S\left(e^i,f^j\right)$。由于 $e^k\left(e_i\right)=\delta^k_i$ 且 $f^\ell\left(f_j\right)=\delta^\ell_j$，有

$$
\left(e_i\otimes f_j\right)\left(e^k,f^\ell\right)=\delta^k_i\delta^\ell_j.
$$ {numbered=false}

因此下式右边在 $\left(e^k,f^\ell\right)$ 处恰好取值 $s_{k\ell}$，

$$
S=\sum_{i=1}^m\sum_{j=1}^n s_{ij}\,e_i\otimes f_j.
$$ {#eq-tensor-components}

两边都是双线性形式，在所有对偶基向量对上相等，由 @ref(eq-tensor-basis-values) 可知它们在任意输入上都相等。

**再证明线性无关**　若这样的线性组合为零，依次代入 $\left(e^k,f^\ell\right)$，每次只能留下一个系数 $s_{k\ell}$，所以全部系数为零。这样就有了 $mn$ 个基向量。特别地，若其中一个空间为零空间，基向量对的集合为空，张量积也是零空间。

**构造诱导映射**　给定双线性映射 $B$，规定每个基向量的像为

$$
\widetilde B\left(e_i\otimes f_j\right)=B\left(e_i,f_j\right).
$$ {numbered=false}

按 @ref(eq-tensor-components) 给出的唯一展开作线性延拓，就得到定义在整个 $T$ 上的线性映射。对纯张量 $u\otimes v$，代入对偶基得到 $s_{ij}=e^i\left(u\right)f^j\left(v\right)=x_i y_j$。因此

$$
\begin{aligned}
&\widetilde B\left(u\otimes v\right)\\
&=\sum_{i,j}x_i y_j B\left(e_i,f_j\right)\\
&=B\left(u,v\right).
\end{aligned}
$$ {numbered=false}

这里及下文的有限求和若只标指标，就在相应的整组基上求和。

**说明唯一性**　任何满足这个等式的线性映射，都必须把 $e_i\otimes f_j$ 送到 $B\left(e_i,f_j\right)$。它在一组基上的取值已全部确定，因而只能是刚才构造的映射。
:::

泛性质还说明，换一种构造也能得到相同的运算。若 $\left(T,\iota\right)$ 与 $\left(T',\iota'\right)$ 都满足泛性质，把 $\iota'$ 当作给定的双线性映射，就得到唯一的线性映射 $L\colon T\to T'$ 使 $L\circ\iota=\iota'$。交换两者，得到 $R\colon T'\to T$。因为

$$
\left(R\circ L\right)\circ\iota=\iota,
$$ {numbered=false}

而恒等映射也满足这一条件，由唯一性得 $R\circ L=\mathrm{id}_T$。同理 $L\circ R=\mathrm{id}_{T'}$。所以存在唯一一个与两边张量积映射相容的同构。

::: exercise {#ex-tensor-basis-image title="只规定纯张量的像是否足够"}
设 $e_1,e_2$ 是 $\RR^2$ 的标准基。令 $B\left(u,v\right)=u_1v_2-u_2v_1$。求诱导映射在

$$
S=2e_1\otimes e_2-3e_2\otimes e_1
$$ {numbered=false}

上的值。能否把 $B$ 换成 $C\left(u,v\right)=u+v$，也要求有线性映射把每个 $u\otimes v$ 送到 $C\left(u,v\right)$？

**提示**　分别求两个基向量对的像。再看 $0\otimes v$。
:::

::: solution {fold="closed"}
两个像分别为 $1,-1$，故 $\widetilde B\left(S\right)=2+3=5$。对于第二问，双线性给出 $0\otimes v=0$，线性映射必须把它送到零。若 $v\ne0$，则 $C\left(0,v\right)=v\ne0$，所以没有这样的映射。
:::

### 多个因子与切片

若 $k\ge1$，在其余输入任意固定时，映射 $B\colon V_1\times\cdots\times V_k\to U$ 对剩下的每个位置都线性，就称它为**多重线性映射**（multilinear map）。把每个输入按基展开，每一项的系数都从各个位置各取一个坐标相乘。因而 $k$ 组基向量的所有搭配决定整个映射。

以三个空间为例，先对前两个空间使用 @ref(prop-la-tensor-universal)，再与第三个空间作张量积，就得到一组基 $\left(e_i\otimes f_j\right)\otimes g_k$。若先处理后两个空间，基向量为 $e_i\otimes\left(f_j\otimes g_k\right)$。把前一组基逐个送到后一组同指标的基，得到线性同构。逐个位置展开可见，这个同构也把每个 $\left(u\otimes v\right)\otimes w$ 送到 $u\otimes\left(v\otimes w\right)$。因此可以省略括号，因子的次序仍须保留。

若三个向量的坐标列为 $a,b,c$，纯张量的坐标数组满足 $S_{ijk}=a_i b_j c_k$。这里的下标只标数组位置。固定最后一个指标 $k$，得到一张矩阵，叫作一个**切片**（slice），它等于 $c_k ab^{\mathsf T}$。这就是 @ref(ex-la-121) 中计算八个分量的方法。

::: exercise {#ex-tensor-slice-zero title="零切片能说明什么"}
设 $a,b$ 都非零，$c=\left(0,2\right)^{\mathsf T}\in\RR^2$。对实坐标数组 $S_{ijk}=a_i b_j c_k$，第一个切片为零。整个数组是否为零？若某个纯张量为零，其因子必须满足什么条件？

**提示**　分别在每个非零因子里选一个非零坐标。
:::

::: solution {fold="closed"}
第二个切片是 $2ab^{\mathsf T}$。取 $a_i\ne0,b_j\ne0$，则 $2a_ib_j\ne0$，故整个数组非零。一般地，若每个因子都非零，就能从每个因子挑出一个非零坐标，乘积在域中仍非零。因此纯张量为零当且仅当至少有一个因子为零。
:::

### 内积如何延拓到整个空间

::: proposition {#prop-tensor-inner title="张量积上的诱导内积"}
若 $V,W$ 是有限维实或复内积空间，且基域相同，则它们的张量积上存在唯一的内积，使任意纯张量满足

$$
\begin{aligned}
&\left\langle u\otimes v,u'\otimes v'\right\rangle\\
&=\left\langle u,u'\right\rangle_V\left\langle v,v'\right\rangle_W.
\end{aligned}
$$ {#eq-la-tensor-inner}

若分别在两个空间中选取标准正交基，则各对基向量的张量积构成一组标准正交基。
:::

::: proof
分别选标准正交基 $e_i,f_j$。若 $S,T$ 在张量积基下的系数为 $s_{ij},t_{ij}$，按照本卷第一变元线性的约定，令

$$
\left\langle S,T\right\rangle=\sum_{i,j}s_{ij}\overline{t_{ij}}.
$$ {numbered=false}

在实数域上共轭不起作用。这个式子对第一变元线性，且共轭对称。取 $T=S$ 得到全部系数的模平方之和，由坐标唯一性可知，只有零张量的平方范数为零。

在上述基下，若 $u,v,u',v'$ 的坐标依次为 $x,y,x',y'$，纯张量情形的和可以分解为

$$
\begin{aligned}
&\sum_{i,j}x_i y_j\overline{x'_i y'_j}\\
&=\left(\sum_i x_i\overline{x'_i}\right)
  \left(\sum_j y_j\overline{y'_j}\right).
\end{aligned}
$$ {numbered=false}

这就是 @ref(eq-la-tensor-inner)。反过来，该式规定了所有张量积基向量之间的内积，故内积在整个空间上唯一，也就不依赖最初选取的标准正交基。
:::

例如，章首两个向量的平方范数分别为 $5$ 和 $10$。其张量积的平方范数为 $50$，与外积矩阵四个元素的平方和 $9+1+36+4$ 相等。

## 向量、协向量与张量的换基 {#sec-tensor-basis-change}

### 过渡矩阵的列表示什么

回到章首的点积。若换一组基，还能直接把两个新坐标列逐项相乘再求和吗？为回答这个问题，先区分向量、读取坐标的泛函和同一个泛函在不同基下的坐标。

以下固定 $n$ 维空间 $V$。把旧基、新基分别按顺序排成 $E=\left(e_1,\ldots,e_n\right)$ 和 $E'=\left(e'_1,\ldots,e'_n\right)$。约定 $E'=EP$，即**过渡矩阵**（change-of-basis matrix）$P$ 的第 $j$ 列是新基向量 $e'_j$ 的旧坐标。于是

$$
e'_j=\sum_i e_i P_{ij}.
$$ {numbered=false}

新旧两组基都线性无关且张成 $V$，所以 $P$ 可逆。设同一向量 $u$ 的旧坐标为列 $x$，新坐标为列 $x'$。由 $u=Ex=E'x'=EPx'$，可得

$$
x=Px',\qquad x'=P^{-1}x.
$$ {#eq-tensor-vector-change}

现在取一个**协向量**（covector）$\omega\in V^*$，即一个从 $V$ 到 $F$ 的线性泛函。它在旧对偶基下的坐标为行 $w$，其第 $i$ 项为 $\omega\left(e_i\right)$。新坐标行 $w'$ 的第 $j$ 项为

$$
\begin{aligned}
w'_j&=\omega\left(e'_j\right)\\
&=\sum_i\omega\left(e_i\right)P_{ij}.
\end{aligned}
$$ {numbered=false}

因此 $w'=wP$。若习惯把协向量的分量排成列，同一关系写作 $\left(w'\right)^{\mathsf T}=P^{\mathsf T}w^{\mathsf T}$。以后继续使用行记法。

**对偶基本身怎样变**　令 $e'{}^i$ 表示读取第 $i$ 个新坐标的泛函。由 @ref(eq-tensor-vector-change)，它要从旧坐标 $x$ 中读出 $P^{-1}x$ 的第 $i$ 项，所以

$$
e'{}^i=\sum_j \left(P^{-1}\right)_{ij}e^j.
$$ {#eq-tensor-dual-change}

这也可以通过代入 $e'_k$ 核对，结果恰是 $P^{-1}P$ 的第 $i$ 行第 $k$ 列。新对偶基在旧坐标中排成 $P^{-1}$ 的各行，而同一个协向量的坐标行要右乘 $P$。前者换了读取坐标的泛函，后者始终在表示同一个泛函。

**配对为什么不变**　用两套坐标计算同一个数 $\omega\left(u\right)$，得到

$$
w'x'=\left(wP\right)\left(P^{-1}x\right)=wx.
$$ {#eq-tensor-pair-invariant}

这里只用了线性泛函在向量上的取值，没有使用内积。

::: example {#exa-tensor-shear title="在一组斜基中读取同一个数"}
取 $\RR^2$ 的标准基为旧基，令 $e'_1=e_1$，$e'_2=e_1+e_2$。这两个新基向量的点积为 $1$，故它们不正交。过渡矩阵及其逆为

$$
\begin{aligned}
P&=\begin{bmatrix}1&1\\0&1\end{bmatrix},\\
P^{-1}&=\begin{bmatrix}1&-1\\0&1\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

在旧坐标 $\left(s,t\right)^{\mathsf T}$ 上，新对偶基依次给出 $s-t$ 和 $t$。例如对 $e'_2$，读到的是 $1-1=0$ 和 $1$。

取章首的 $u$，旧坐标为 $x=\left(1,2\right)^{\mathsf T}$。再固定章首的 $v$，以点积定义泛函 $\omega\left(z\right)=v^{\mathsf T}z$，这里用标准坐标计算，故 $w=\left(3,-1\right)$。新坐标为

$$
\begin{aligned}
x'&=P^{-1}x=\begin{bmatrix}-1\\2\end{bmatrix},\\
w'&=wP=\begin{bmatrix}3&2\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

于是 $w'x'=3\left(-1\right)+2\cdot2=1$，与章首的结果一致。
:::

![同一向量在标准基和斜基下的分解，先沿斜向基向量前进两倍，再沿水平基向量退回一倍](../assets/figures/fig-tensor-shear.svg) {#fig-tensor-shear caption="虚线表示沿标准基分解，橙色折线表示沿斜基分解。二者终点相同。橙色折线的最后一段向左，因此第一个新坐标为负。"}

::: exercise {#ex-tensor-dual-check title="从一行数认出对偶基"}
沿用 @ref(exa-tensor-shear)。有人把 $P$ 的第一行当成读取第一个新坐标的泛函。只用一个新基向量就能发现错误吗？写出正确的行，并在两个新基向量上验证。

**提示**　第一个对偶基向量在第二个新基向量上的值应该是多少？
:::

::: solution {fold="closed"}
行 $\left(1,1\right)$ 作用在 $e'_2$ 的旧坐标 $\left(1,1\right)^{\mathsf T}$ 上得到 $2$，应得 $0$。正确的是 $P^{-1}$ 的第一行 $\left(1,-1\right)$。它对 $e'_1$ 取值 $1$，对 $e'_2$ 取值 $0$，符合对偶基的定义。
:::

### 从一个上标或下标到多个指标

::: definition {#def-la-pq-tensor title="张量的类型与阶数"}
设 $p,q$ 为非负整数。记 $V^{\otimes p}$ 为 $p$ 个 $V$ 的张量积，零个因子的张量积约定为 $F$。空间

$$
T^p_q\left(V\right)=V^{\otimes p}\otimes\left(V^*\right)^{\otimes q}
$$ {numbered=false}

中的元素称为 **$\left(p,q\right)$ 型张量**（tensor of type $\left(p,q\right)$）。这里 $p$ 是逆变指标的个数，$q$ 是协变指标的个数，$p+q$ 称为张量的**阶数**（order）。若某一侧的因子个数为零，就用标量乘法去掉这一侧。例如 $F\otimes V\cong V$，对应的同构把 $a\otimes u$ 送到 $au$。当 $p=q=0$ 时得到标量域 $F$。
:::

将 $V$ 的基与 $V^*$ 的对偶基分别用在各自的位置上，就得到 $T^p_q\left(V\right)$ 的基。向量因子用上标记录分量，协向量因子用下标记录分量。这里的上标是指标，不表示乘方。例如一个 $\left(1,1\right)$ 型张量可以写成

$$
S=\sum_{i,j}A^i{}_j\,e_i\otimes e^j.
$$ {numbered=false}

让 $e_i\otimes e^j$ 作用于向量 $z$，取值 $e^j\left(z\right)e_i$。这个算子只把第 $j$ 个坐标送到第 $i$ 个位置，其矩阵正是矩阵单位。因此 $V\otimes V^*$ 与 $V$ 上的线性算子空间自然同构。该对应来自双线性映射 $\left(u,\omega\right)\mapsto\left(z\mapsto\omega\left(z\right)u\right)$，与基的选取无关。

当 $p+q>0$ 时，$V$ 中的因子可以接受一个协向量来取值，$V^*$ 中的因子可以接受一个向量来取值。对纯张量把这些值相乘，再作线性延拓，就得到一个多重线性泛函

$$
\left(V^*\right)^p\times V^q\longrightarrow F.
$$ {numbered=false}

反过来，依次代入对偶基和原基的所有搭配，就能逐项读出所需的张量分量。因为任意多重线性泛函都由这些值唯一确定，这两种描述在有限维时等价。

换基时，每个上标对应向量的坐标变换，按 $P^{-1}$ 变换，称为**逆变**（contravariant）。每个下标对应协向量的坐标变换，按 $P$ 变换，称为**协变**（covariant）。对纯张量逐个因子应用这两条规则，就得到一般分量的换基公式，因为纯张量张成全空间。

::: table {#tab-la-tensor-types caption="同一个张量在两组基下的分量"}
| 类型 | 旧分量 | 新分量 |
| --- | --- | --- |
| $\left(0,0\right)$ | 标量 $a$ | $a$ |
| $\left(1,0\right)$ | 向量列 $x$ | $P^{-1}x$ |
| $\left(0,1\right)$ | 协向量行 $w$ | $wP$ |
| $\left(2,0\right)$ | 张量积系数 $M$ | $P^{-1}MP^{-\mathsf T}$ |
| $\left(0,2\right)$ | 形式矩阵 $G$ | $P^{\mathsf T}GP$ |
| $\left(1,1\right)$ | 算子矩阵 $A$ | $P^{-1}AP$ |
:::

表中 $P^{-\mathsf T}=\left(P^{-1}\right)^{\mathsf T}$。对最后三行，可以直接从矩阵的用途推导。

**两个向量的张量积**　设两个向量的旧坐标分别为 $x,y$。换基后，外积矩阵变成

$$
\begin{aligned}
M'&=\left(P^{-1}x\right)\left(P^{-1}y\right)^{\mathsf T}\\
&=P^{-1}MP^{-\mathsf T}.
\end{aligned}
$$ {numbered=false}

任意 $\left(2,0\right)$ 型张量都是这种纯张量的和，所以公式对所有 $M$ 都成立。

**双线性形式**　若 $B\left(u,v\right)=x^{\mathsf T}Gy$，把 $x=Px'$ 与 $y=Py'$ 代入得

$$
B\left(u,v\right)=\left(x'\right)^{\mathsf T}\left(P^{\mathsf T}GP\right)y'.
$$ {numbered=false}

由 @ref(prop-alg-form-matrix) 的唯一性，括号中的矩阵就是 $G'$。

**线性算子**　对坐标列 $x'$，先乘 $P$ 得到旧坐标，再施行 $A$，最后乘 $P^{-1}$ 回到新坐标。故 $A'=P^{-1}AP$。即使 $M,G,A$ 在旧基下恰好是同一张数表，换基后也可能互不相同。

怎样把这套规则用于更高阶的张量？例如对一个 $\left(2,1\right)$ 型张量，令 $Q=P^{-1}$，并用 $S^{ab}{}_c$ 表示旧分量。两个向量因子各给出一个 $Q$，协向量因子给出一个 $P$，故新分量为

$$
\begin{aligned}
&S'{}^{ij}{}_k\\
&=\sum_{a,b,c}Q_{ia}Q_{jb}P_{ck}\,S^{ab}{}_c.
\end{aligned}
$$ {numbered=false}

求某一个新分量时，固定 $i,j,k$，让 $a,b,c$ 独立地从 $1$ 取到 $n$。第二章会用自由指标和求和指标描述这一区别。

### 为什么在斜基下直接取迹会算错

::: example {#exa-tensor-metric title="在两组基下计算同一个点积"}
在 @ref(exa-tensor-shear) 的基下，第二个向量 $v$ 的新坐标是 $y'=P^{-1}y=\left(4,-1\right)^{\mathsf T}$。将章首外积矩阵按 $\left(2,0\right)$ 型张量换基，得到

$$
\begin{aligned}
M'&=\begin{bmatrix}-1\\2\end{bmatrix}
\begin{bmatrix}4&-1\end{bmatrix}\\
&=\begin{bmatrix}-4&1\\8&-2\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

直接取迹会得到 $-6$。这一步把新基的两个向量仍然当作相互垂直的单位向量了。点积在旧基下的矩阵为 $I_2$，在新基下要按双线性形式换基，得到**格拉姆矩阵**（Gram matrix）

$$
G'=P^{\mathsf T}P=\begin{bmatrix}1&1\\1&2\end{bmatrix}.
$$ {numbered=false}

要计算 $\left(x'\right)^{\mathsf T}G'y'$，应把新的坐标乘积与新的基向量内积逐项相乘再相加，得到

$$
\begin{aligned}
\sum_{i,j}G'_{ij}M'_{ij}&=-4+1+8-4\\
&=1.
\end{aligned}
$$ {numbered=false}

也可以先算 $\left(y'\right)^{\mathsf T}G'=\left(3,2\right)$，恰是上一例中泛函的坐标行 $w'$。这解释了为什么向量的新坐标直接转置后，通常得不到对应的点积泛函。
:::

为什么线性算子的迹却不随换基改变？线性算子有一个上标、一个下标，其矩阵按相似变换换基。外积 $u\otimes v$ 有两个向量因子，要先给出点积这样的双线性形式，才能把它们配对。下一章的 @ref(def-la-tensor-intro) 和 @ref(tab-la-einsum) 将区分分量的几何含义与数组的求和规则。

::: exercise {#ex-tensor-identity-types title="同一张单位矩阵的三种含义"}
在 @ref(exa-tensor-shear) 的旧基下，设 $M=G=A=I_2$，依次表示 $\left(2,0\right)$ 型张量、点积和恒等算子。分别求新矩阵，并解释为什么只有一个仍是单位矩阵。

**提示**　按照 @ref(tab-la-tensor-types) 中最后三行，先写出每种矩阵的左右因子。
:::

::: solution {fold="closed"}
两个向量因子都按逆矩阵变换，点积则把两个新基向量代回原来的形式，故

$$
\begin{aligned}
M'&=\begin{bmatrix}2&-1\\-1&1\end{bmatrix},\\
G'&=\begin{bmatrix}1&1\\1&2\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

这两个矩阵互逆。恒等算子的输入与输出使用同一组基，故 $A'=P^{-1}I_2P=I_2$。这组新基不正交，所以 $G'\ne I_2$，它的逆矩阵也不等于 $I_2$。
:::

外积矩阵还用于描述数据的二阶统计量。按方差选择投影方向的讨论见 @ref(math-statistics::sec-la-pca, text="主成分分析")。
