---
id: ch-calc-higher-derivatives
title: 高阶导数与其他求导方法
---

# 高阶导数与其他求导方法

在半径为 $5$ 的圆上，从点 $P=\left(3,4\right)$ 沿上半圆向右走，切线逐渐变陡。已知起点的斜率为 $-3/4$，在起点处，斜率对横坐标的瞬时变化率是多少？

可以把上半圆写成 $y=\sqrt{25-x^2}$，也可以保留方程 $x^2+y^2=25$，还可以用转角同时表示两个坐标。三种写法描述同一段圆弧。下面先研究怎样对斜率再求一次导数，再用这三种写法互相检验。

## 从导函数到高阶导数 {#sec-calc-higher-derivatives}

### 导数在哪些点有定义

若把函数 $f$ 换成导函数 $f'$，@ref(eq-calc-derivative) 就给出了斜率的变化率。为了计算这个差商，除了 $f'\left(a\right)$，还要知道 $a$ 附近的导数。

::: definition {#def-calc-higher-derivative title="高阶导数（higher derivatives）"}
若 $f$ 在 $a$ 的一个开邻域内可导，且 $f'$ 在 $a$ 处可导，就称 $f$ 在 $a$ 处**二阶可导**，称

$$
\begin{gathered}
f''\left(a\right)\\
=\lim_{h\to0}
\frac{f'\left(a+h\right)-f'\left(a\right)}{h}
\end{gathered}
$$ {#eq-calc-second-derivative}

为它在 $a$ 处的**二阶导数**。约定 $f^{(0)}=f$。对正整数 $n$，若 $f^{(n-1)}$ 在 $a$ 的某个开邻域有定义且在 $a$ 处可导，则称 $f$ 在 $a$ 处 **$n$ 阶可导**，记

$$
f^{(n)}\left(a\right)
=\left(f^{(n-1)}\right)'\left(a\right).
$$ {numbered=false}
:::

二阶、三阶导函数也记作 $f''$、$f'''$。若 $y=f\left(x\right)$，常用的莱布尼茨记号是

$$
y''=\frac{\dif^2 y}{\dif x^2},\qquad
y^{(n)}=\frac{\dif^n y}{\dif x^n}.
$$ {numbered=false}

这里上标括号中的数表示求导次数。$f^{(2)}$ 是二阶导函数，$f^2$ 通常表示函数值的平方。$\dif^2 y/\dif x^2$ 表示对 $\dif y/\dif x$ 再按 $x$ 求导。

若直线上运动物体的位置为 $s\left(t\right)$，则 $s'$ 是速度，$s''$ 是加速度，$s'''$ 是加速度的变化率，称为加加速度（jerk）。位移以米计、时间以秒计，这三个量的单位依次为 $\mathrm m/\mathrm s$、$\mathrm m/\mathrm s^2$、$\mathrm m/\mathrm s^3$。运动学中偶尔也用 snap、crackle、pop 分别称四至六阶时间导数。

::: example {#exa-calc-power-four title="多项式的导数何时消失"}
设 $f\left(x\right)=x^4$。逐次用幂函数求导公式，

$$
\begin{aligned}
f'\left(x\right)&=4x^3,\\
f''\left(x\right)&=12x^2,\\
f'''\left(x\right)&=24x,\\
f^{(4)}\left(x\right)&=24,\\
f^{(5)}\left(x\right)&=0.
\end{aligned}
$$ {numbered=false}

在零处，前三阶导数的值都为零，第四阶却非零。只有到了第五阶，导函数才在全实线上恒为零。此后每次都对零函数求导，结果仍为零。
:::

### 可导的次数与连续性

若 $f$ 在 $a$ 处二阶可导，由 @ref(prop-calc-diff-cont)，$f'$ 必在 $a$ 处连续。反过来，$f'$ 连续只保证斜率的增量趋于零，还要检查这个增量除以步长后的极限。

::: exercise {#ex-calc-slope-corner title="切线连续转动，斜率却有折点"}
设 $f\left(x\right)=x\left\lvert x\right\rvert$。求出 $f'$，证明它在零处连续，并判断 $f''\left(0\right)$ 是否存在。

**提示**　左右两段分别求导，零处的两次求导都回到定义。
:::

::: solution {fold="closed"}
在 $x>0$ 和 $x<0$ 时，原函数分别为 $x^2$ 和 $-x^2$，导数分别为 $2x$ 和 $-2x$。在零处差商为 $\left\lvert h\right\rvert\to0$。所以在全实线上 $f'\left(x\right)=2\left\lvert x\right\rvert$，它在零处连续。

由 @ref(eq-calc-second-derivative)，要考察 $2\left\lvert h\right\rvert/h$。左极限是 $-2$，右极限是 $2$，故二阶导数不存在。
:::

在开区间 $I$ 上，若 $f$ 处处 $n$ 阶可导且 $f^{(n)}$ 连续，就说 $f$ 属于 $C^n\left(I\right)$。较低阶的导函数因可导而自动连续。最高阶导数本身的连续性是额外要求，见 @ref(ex-calc-203)。

## 乘积的高阶导数 {#sec-calc-leibniz-derivative}

### 重复求导为什么会出现二项式系数

对两个在开区间上三阶可导的函数 $u,v$，从 @ref(eq-calc-algebra-rules) 出发，

$$
\begin{aligned}
\left(uv\right)'&=u'v+uv',\\
\left(uv\right)''&=\left(u'v\right)'+\left(uv'\right)'\\
&=u''v+2u'v'+uv''.
\end{aligned}
$$ {numbered=false}

中间项出现两次，因为可以先对 $u$ 求导再对 $v$ 求导，也可以把顺序颠倒。再求一次导数，$u''v'$ 一项会从 $u''v$ 得到一份，从 $2u'v'$ 得到两份。

![乘积求导零到三次的系数依次为一，一和一，一二一，一三三一。两个箭头汇到最下一行的三，表示一与二相加](../assets/figures/calc-leibniz.svg) {#fig-calc-leibniz caption="每一步向左下方走表示对第一个因子求导，向右下方走表示对第二个因子求导。第三次求导后，恰有三条路径让第二个因子只求导一次。"}

::: theorem {#thm-calc-leibniz-derivative title="莱布尼茨公式（Leibniz formula）"}
设 $n$ 为正整数，$u,v$ 在 $a$ 处均 $n$ 阶可导，则 $uv$ 在 $a$ 处也 $n$ 阶可导，且在该点有

$$
\begin{gathered}
\left(uv\right)^{(n)}\\
=\sum_{k=0}^n\binom nk u^{(n-k)}v^{(k)}.
\end{gathered}
$$ {#eq-calc-leibniz-deriv}

右边各因子都在 $a$ 处取值。零阶表示保留原函数。
:::

::: proof
$n=1$ 时，式中两项就是乘积法则。假定结论对 $n$ 成立，设 $u,v$ 在 $a$ 处都 $n+1$ 阶可导。按定义，它们在 $a$ 的某个共同邻域内都 $n$ 阶可导，所以归纳假设给出的是这个邻域内的函数等式，能在 $a$ 处对两边求导。

右边为有限和，对第 $k$ 项求导时保留系数 $\binom nk$，其余部分产生两项，

$$
\begin{gathered}
u^{(n+1-k)}v^{(k)},\\
u^{(n-k)}v^{(k+1)}.
\end{gathered}
$$ {numbered=false}

这也证明了乘积的 $n+1$ 阶导数存在。按第二个因子的求导次数 $j$ 收集各项。对 $1\leq j\leq n$，第一行取 $k=j$，第二行取 $k=j-1$。二者的函数部分同为 $u^{(n+1-j)}v^{(j)}$，系数之和为

$$
\binom nj+\binom n{j-1}=\binom{n+1}j.
$$ {numbered=false}

这个恒等式可以从 $n+1$ 个位置中选 $j$ 个来理解。若不选最后一个位置，便从前 $n$ 个中选 $j$ 个。若选最后一个位置，还需从前 $n$ 个中选 $j-1$ 个。

$j=0$ 只来自第一行的 $k=0$，$j=n+1$ 只来自第二行的 $k=n$。两端的系数都是 $1$。合起来就是把公式中的 $n$ 换成 $n+1$，归纳完成。
:::

::: example {#exa-calc-short-leibniz title="提前找出不会消失的项"}
求 $f\left(x\right)=x^2\mathrm e^x$ 的 $n$ 阶导数。指数因子每次求导都不变，因而按多项式的求导次数编号较方便。在 @ref(eq-calc-leibniz-deriv) 中取 $u=\mathrm e^x$、$v=x^2$。

当 $n\geq2$ 时，只有 $k=0,1,2$ 可能有贡献。从三项中提出 $\mathrm e^x$，剩下

$$
\begin{aligned}
&x^2+\binom n1 2x+\binom n2 2\\
&\quad=x^2+2nx+n\left(n-1\right).
\end{aligned}
$$ {numbered=false}

因此

$$
\begin{gathered}
f^{(n)}\left(x\right)\\
=\mathrm e^x\left[x^2+2nx+n\left(n-1\right)\right].
\end{gathered}
$$ {numbered=false}

直接算 $f'=\mathrm e^x\left(x^2+2x\right)$，可见结果对 $n=1$ 也成立。若只求原点的值，便得到 $f^{(n)}\left(0\right)=n\left(n-1\right)$。
:::

::: exercise {#ex-calc-leibniz-reciprocal title="从一个常数乘积找递推式"}
对 $x\ne0$，令 $g\left(x\right)=1/x$。对恒等式 $xg\left(x\right)=1$ 求 $n$ 阶导数，推导 $g^{(n)}$ 的通项。这里 $n\geq1$。

**提示**　把 $x$ 当作第二个因子。它的二阶及以上导数全为零。
:::

::: solution {fold="closed"}
负整数幂可反复求导。用莱布尼茨公式，常数右边求导后为零，左边只剩

$$
xg^{(n)}+ng^{(n-1)}=0.
$$ {numbered=false}

解出最高阶导数，先把低一阶的导数乘以 $-n/x$，下一步的乘数变成 $-\left(n-1\right)/x$。直到零阶得到

$$
g^{(n)}\left(x\right)
=\frac{\left(-1\right)^n n!}{x^{n+1}}.
$$ {numbered=false}
:::

## 沿方程确定的分支求导 {#sec-calc-implicit-derivative}

### 同一条圆周的上下两支

回到章首的圆。固定横坐标 $x=3$，方程给出 $y=4$ 和 $y=-4$ 两个值。要讨论 $y$ 对 $x$ 的导数，先指定我们沿哪一段曲线移动。

![圆的上半支经过三逗号四，下半支经过三逗号负四，同一竖线上的两条切线斜率异号。最右点处的切线竖直](../assets/figures/calc-circle-branches.svg) {#fig-calc-circle-branches caption="同一横坐标对应 P 和 Q。向右移动时，上半支下降，下半支上升。到最右点 R，不能沿整段圆弧把纵坐标写成横坐标的单值函数。"}

在 $-5<x<5$ 上，上半支 $y=\sqrt{25-x^2}$ 与下半支 $y=-\sqrt{25-x^2}$ 都有定义且可导，因为根号内严格为正。上半支直接用链式法则得

$$
y'=\frac{-2x}{2\sqrt{25-x^2}}
=-\frac{x}{\sqrt{25-x^2}}.
$$ {numbered=false}

在 $P$ 处代入 $x=3$ 即得 $-3/4$。下半支多一个负号，在 $Q=\left(3,-4\right)$ 处斜率为 $3/4$。

### 不解出因变量，怎样求第二次导数

一旦知道在所取区间内有可导函数 $y=y\left(x\right)$ 满足方程，就可以把方程看作关于 $x$ 的恒等式。对圆方程的两边求导，$y^2$ 的导数是 $2yy'$，故

$$
2x+2yy'=0.
$$ {numbered=false}

在 $y\ne0$ 时可解得 $y'=-x/y$。这一式同时适用于上下两支，须把对应点的纵坐标连同横坐标一起代入。

::: example {#exa-calc-circle-second title="斜率在起点处的变化率"}
在两条开半圆上，$y'=-x/y$ 的右边是可导函数的商，分母不为零，所以 $y$ 还可再求一次导数。对 $x+yy'=0$ 应用乘积法则，

$$
1+\left(y'\right)^2+yy''=0.
$$ {numbered=false}

其中平方项来自乘积中第一个 $y$ 的变化。代入一阶导数，再用原方程消去 $x^2+y^2$，

$$
\begin{aligned}
y''&=-\frac{1+\left(y'\right)^2}{y}\\
&=-\frac{x^2+y^2}{y^3}=-\frac{25}{y^3}.
\end{aligned}
$$ {#eq-calc-circle-second}

在 $P$ 处，所求变化率为 $-25/64$。由 @ref(eq-calc-second-derivative)，若从 $3$ 向右移动充分小的距离 $h$，上半支的斜率增量为

$$
\begin{gathered}
y'\left(3+h\right)-y'\left(3\right)\\
=-\frac{25}{64}h+o\left(h\right).
\end{gathered}
$$ {numbered=false}

也可以直接对上半支的显式导数 $-x\left(25-x^2\right)^{-1/2}$ 再求导，得到

$$
\begin{aligned}
y''&=-\frac1{\sqrt{25-x^2}}-\frac{x^2}{\left(25-x^2\right)^{3/2}}\\
&=-\frac{25}{\left(25-x^2\right)^{3/2}}.
\end{aligned}
$$ {numbered=false}

这正是把 $y=\sqrt{25-x^2}$ 代入 @ref(eq-calc-circle-second) 的结果。在 $Q$ 处则有 $y''=25/64$。同一圆的两支，二阶导数也异号。
:::

在 $R=\left(5,0\right)$ 处不能除以 $y$。改取 $y$ 为自变量，右半支写成 $x=\sqrt{25-y^2}$，此时 $\dif x/\dif y=-y/x$，在 $R$ 处为零，切线为 $x=5$。

### 方程本身能保证什么

对一般关系 $F\left(x,y\right)=0$，**隐函数求导**从已经存在的可导分支出发。在当前阶段，可将方程中每个 $y$ 都看成 $y\left(x\right)$，逐项使用四则法则和链式法则。若整理出

$$
A\left(x,y\right)+B\left(x,y\right)y'=0,
$$ {numbered=false}

只有在 $B\ne0$ 时才能直接解出 $y'=-A/B$。若 $B=0$ 而 $A\ne0$，可导分支的假设与方程矛盾。若二者同时为零，这个等式对斜率没有提供信息。

例如 $x^2+y^2=0$ 的唯一实点是原点，在包含零的任何开区间上都不存在满足方程的实函数。形式求导在原点只给出 $0=0$。反过来，一个方程也可能经过同一点给出多个可导分支，见下面的练习。一般的局部存在条件留到 @ref(part-calc-multi, text="多元微分学") 讨论。

::: exercise {#ex-calc-crossing-branches title="同一点的两条切线"}
考察方程 $y^2=x^2$ 在原点附近的解。找出两个导数不同的可导分支，再给出一个连续但在原点不可导的解。为什么直接对方程求导不能区分前两者？

**提示**　分解平方差。过原点时可以沿同一条直线走，也可以换到另一条。
:::

::: solution {fold="closed"}
由 $\left(y-x\right)\left(y+x\right)=0$，$y=x$ 和 $y=-x$ 都满足方程，在原点导数分别为 $1,-1$，两条直线各自就是切线。另取 $y=\left\lvert x\right\rvert$，它连续且满足方程，但左右导数不同。

若已知分支可导，则 $2yy'=2x$。代入原点得到 $0=0$，无论 $y'$ 取什么值都成立。此时约去 $y$ 会丢掉恰好要讨论的点。
:::

## 对数求导法 {#sec-calc-log-derivative}

### 两个量都在变的幂

求 $x^3$ 的导数时，指数固定。求 $3^x$ 的导数时，底数固定。若要求 $x^x$ 的导数，把上述任一条公式中的 $3$ 换成 $x$，就会漏掉另一部分变化。

::: proposition {#prop-calc-variable-power title="底数和指数都是函数时的求导公式"}
设 $u,v$ 在 $a$ 处可导，且 $u\left(a\right)>0$。则 $y=u^v$ 在 $a$ 处可导。在该点省略自变量，有

$$
y'=u^v\left(v'\ln u+v\frac{u'}u\right).
$$ {#eq-calc-variable-power}
:::

::: proof
由连续性，$u$ 在 $a$ 的某个邻域内为正。在这个邻域内，实数幂的定义给出

$$
y=\mathrm e^{v\ln u}.
$$ {numbered=false}

由 @ref(thm-calc-chain-rule) 和乘积法则，这个函数在 $a$ 处可导。现已知道 $y>0$ 且可导，可以对恒等式 $\ln y=v\ln u$ 求导，得

$$
\frac{y'}y=v'\ln u+v\frac{u'}u.
$$ {numbered=false}

两边乘以 $y$ 即得结论。
:::

第一项计入指数的变化，第二项计入底数的变化。固定指数时第一项消失，固定底数时第二项消失。这正好还原 @ref(tab-calc-basic-derivs) 中幂函数与指数函数的两条公式。对 $x^x$，两项分别为 $\ln x$ 与 $1$，完整计算见 @ref(ex-calc-18)。

### 因子有零点怎么办

若 $y$ 在某点可导且不为零，由 @ref(exa-calc-log-square) 与链式法则，

$$
\frac{\dif}{\dif x}\ln\left\lvert y\right\rvert
=\frac{y'}y.
$$ {numbered=false}

右边称为**对数导数**，它把变化率与函数值相比，给出相对变化率。绝对值使同一公式也适用于负值。对若干个非零因子的乘积，取绝对值再取对数，就能把乘积化为和。对商则得到差。

::: example {#exa-calc-log-zero title="取对数时暂时排除的点"}
求下列函数在全实线上的导数，

$$
y=\frac{\left(x-1\right)\mathrm e^x}{1+x^2}.
$$ {numbered=false}

在 $x\ne1$ 时，取绝对值的对数，

$$
\begin{gathered}
\ln\left\lvert y\right\rvert\\
=\ln\left\lvert x-1\right\rvert+x-\ln\left(1+x^2\right).
\end{gathered}
$$ {numbered=false}

求导并乘回 $y$，得

$$
y'=y\left(\frac1{x-1}+1-\frac{2x}{1+x^2}\right).
$$ {numbered=false}

在 $x=1$ 时，原函数为零，不能把 $1$ 代进括号。回到原式，由 $y\left(1\right)=0$ 得

$$
\frac{y\left(1+h\right)}h
=\frac{\mathrm e^{1+h}}{1+\left(1+h\right)^2}
\longrightarrow\frac{\mathrm e}2.
$$ {numbered=false}

函数值为零只妨碍这一步取对数，原函数在该点仍然可导。
:::

::: exercise {#ex-calc-power-both title="底数等于一时"}
设 $y=\left(1+x\right)^{\sin x}$。求定义在 $x>-1$ 上的导函数，并用原点处的差商检验 $y'\left(0\right)$。

**提示**　写成 $\mathrm e^{w\left(x\right)}$，其中 $w\left(x\right)=\sin x\ln\left(1+x\right)$。先判断 $w$ 在零附近的量级。
:::

::: solution {fold="closed"}
由 @ref(eq-calc-variable-power)，

$$
\begin{gathered}
y'=\left(1+x\right)^{\sin x}\\
{}\cdot\left(\cos x\ln\left(1+x\right)
+\frac{\sin x}{1+x}\right).
\end{gathered}
$$ {numbered=false}

两项在原点都为零。直接核对时，由 @ref(eq-calc-important-limits)，$w\left(h\right)\sim h^2$，故充分小的非零 $h$ 使 $w\left(h\right)\ne0$。此时

$$
\frac{y\left(h\right)-1}{h}
=\frac{\mathrm e^{w\left(h\right)}-1}{w\left(h\right)}
\,\frac{w\left(h\right)}{h}.
$$ {numbered=false}

第一因子趋于 $1$，第二因子趋于零，故 $y'\left(0\right)=0$。
:::

## 参数方程求导 {#sec-calc-parametric-derivative}

### 沿曲线行进与沿横轴移动

设一个点的位置由两个函数给出，

$$
x=X\left(t\right),\qquad y=Y\left(t\right).
$$ {numbered=false}

若 $t$ 表示时间，$Y'$ 是纵坐标对时间的变化率。曲线斜率要把纵坐标的增量与**横坐标**的增量相比。为此先要知道，能否在所选的一段上用横坐标反求参数。

::: theorem {#thm-calc-parametric title="参数曲线的一阶和二阶导数"}
设 $X,Y$ 在开区间 $I$ 上可导，$X$ 在 $I$ 上严格单调，且对每个 $t\in I$ 都有 $X'\left(t\right)\ne0$。则这段曲线可写成 $y$ 关于 $x$ 的可导函数，并有

$$
\frac{\dif y}{\dif x}
=\frac{Y'\left(t\right)}{X'\left(t\right)}.
$$ {#eq-calc-parametric-first}

若 $X,Y$ 在 $t$ 处还二阶可导，则在 $x=X\left(t\right)$ 处有

$$
\frac{\dif^2 y}{\dif x^2}
=\frac{Y''X'-Y'X''}{\left(X'\right)^3}.
$$ {#eq-calc-parametric-second}

右边各导数均对 $t$ 求取，在同一参数值处计算。
:::

::: proof
由 @ref(thm-calc-inverse-derivative)，$T=X^{-1}$ 在像区间上可导，$T'\left(x\right)=1/X'\left(t\right)$。因此对任意在 $t$ 处可导的函数 $W$，由链式法则，

$$
\begin{gathered}
\frac{\dif}{\dif x}W\left(T\left(x\right)\right)\\
=W'\left(t\right)T'\left(x\right)
=\frac{W'\left(t\right)}{X'\left(t\right)}.
\end{gathered}
$$ {#eq-calc-change-parameter}

取 $W=Y$ 即得一阶公式。再取 $W=Y'/X'$，它在所考察的参数处可导。由商法则，

$$
W'=\frac{Y''X'-Y'X''}{\left(X'\right)^2}.
$$ {numbered=false}

这一步得到的是斜率随参数的变化率。按 @ref(eq-calc-change-parameter) 还要除一次 $X'$，所以最后分母是三次方。
:::

::: example {#exa-calc-circle-parametric title="用转角复算圆弧的斜率变化"}
在 $0<t<\pi$ 上，取 $X=5\cos t$、$Y=5\sin t$。余弦在这段上严格递减，且 $X'=-5\sin t\ne0$。它描出开上半圆，随 $t$ 增大，点从右向左移动。

先用 @ref(eq-calc-parametric-first)，

$$
\frac{\dif y}{\dif x}=-\frac{\cos t}{\sin t}=-\frac{x}{y}.
$$ {numbered=false}

对参数求导，得

$$
\begin{gathered}
\frac{\dif}{\dif t}\left(-\frac{\cos t}{\sin t}\right)\\
=\frac{\sin^2 t+\cos^2 t}{\sin^2 t}
=\frac1{\sin^2 t}.
\end{gathered}
$$ {numbered=false}

这个数为正。换成对 $x$ 求导，还要除以负数 $-5\sin t$，得到

$$
\frac{\dif^2 y}{\dif x^2}
=-\frac1{5\sin^3 t}=-\frac{25}{y^3}.
$$ {numbered=false}

在 $P$ 处，$\sin t=4/5$。斜率对角度的变化率是 $25/16$，对横坐标的变化率则是 $-25/64$，与 @ref(eq-calc-circle-second) 相同。符号的改变反映了行进方向。
:::

::: exercise {#ex-calc-param-speed title="同一条抛物线的两种走法"}
分别取 $X=t$、$Y=t^2$ 与 $X=2t$、$Y=4t^2$。到达 $\left(2,4\right)$ 时，分别求斜率、斜率对参数的导数和斜率对横坐标的导数。

**提示**　先找到两次到达指定点的参数值。第二次的横向速度是多少？
:::

::: solution {fold="closed"}
第一次在 $t=2$ 到达，斜率为 $2t$，在指定点为 $4$。它对 $t$ 的导数为 $2$，再除以 $X'=1$ 仍为 $2$。

第二次在 $t=1$ 到达，斜率为 $8t/2=4t$，在指定点也为 $4$。它对 $t$ 的导数为 $4$，除以 $X'=2$ 后才得到 $2$。两种走法都满足 $y=x^2$，因而在同一点的两阶导数相同。
:::

### 横向速度为零时

若 $X'\left(t_0\right)=0$ 而 $Y'\left(t_0\right)\ne0$，两坐标在该处不可能满足可导关系 $Y=y\circ X$。否则链式法则会给出 $Y'\left(t_0\right)=0$。例如 $X=t^2$、$Y=t$ 在原点满足 $x=y^2$，切线竖直。

若两坐标的导数都为零，速度向量不再提供方向。先检查轨迹本身。

::: exercise {#ex-calc-param-stop title="停下来的点还有切线吗"}
比较两条轨迹在原点附近的形状，

$$
\begin{aligned}
X_1&=t^3,&Y_1&=t^6,\\
X_2&=t^3,&Y_2&=\left\lvert t\right\rvert^3.
\end{aligned}
$$ {numbered=false}

它们在 $t=0$ 处的速度都为零。各自能否写成 $y$ 关于 $x$ 的可导函数？

**提示**　两种参数化的横坐标都严格递增。直接在纵坐标中找出 $t^3$。
:::

::: solution {fold="closed"}
两组坐标在原点的差商都趋于零，不能套用参数求导的比值公式。第一组有 $y=x^2$，原点斜率为零，存在水平切线。第二组有 $y=\left\lvert x\right\rvert$，原点的左右导数不相等，不能在那里求导。零速度并不能判定图像是否有折点。
:::

遇到自交曲线时，还要说明所考察的参数值。@ref(ex-calc-20) 中两个参数值给出同一个点，却给出不同的切线。空间曲线的切向和曲率见 @ref(sec-va-curves-frenet, text="矢量分析中的空间曲线")。

初学时可按高阶导数、隐式关系、对数求导、参数方程的顺序做 @ref(ex-calc-16) 至 @ref(ex-calc-18) 和 @ref(ex-calc-20)，再做 @ref(ex-calc-203) 至 @ref(ex-calc-210)。配套的 @ref(ch-lab-01-mathematical-analysis, text="导数与微分实验") 第 7–9 组比较重复求导、圆弧的两种变化率和自交点处的两支割线。下一章从 @ref(lem-calc-fermat, text="费马引理") 出发，用 @ref(thm-calc-mvt, text="中值定理") 联系区间上的总增量与某一点的导数。
