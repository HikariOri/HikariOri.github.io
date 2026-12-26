---
id: ch-la-pca-tensors
title: "多重线性映射与张量积"
---

# 多重线性映射与张量积

给定 $u,v\in\RR^2$，外积 $uv^{\mathsf T}$ 是一个二阶矩阵。固定其中一个向量，对另一个向量做线性组合，结果仍按同样方式组合。若把两个向量同时乘以 $2$，结果却乘以 $4$。这里的线性要对每个位置分别检查。

::: example {#ex-tensor-bilinear title="把两组坐标排成四个数"}
取 $u=(1,2)^{\mathsf T}$ 和 $v=(3,-1)^{\mathsf T}$。在标准基下，$u\otimes v$ 的系数可以排成

$$
uv^{\mathsf T}=\begin{bmatrix}3&-1\\6&-2\end{bmatrix}.
$$ {numbered=false}

取迹得到 $3-2=1$，恰好是 $u^{\mathsf T}v$。这样，两个向量的双线性点积就变成了对张量的线性读数。这里用的是实坐标空间的标准基。
:::

## 从双线性映射到张量积 {#sec-la-tensors}

### 多线性映射、张量积与协变/逆变变换

若映射 $T \colon V_1 \times V_2 \times \dots \times V_k \to W$ 对每一个变元在其余变元固定时均满足线性性，则称 $T$ 为 $k$-重多线性映射（Multilinear Map；$k = 2$ 时称双线性映射）。两有限维向量空间 $V, W$ 的张量积空间 $V \otimes W$ 是编码所有双线性映射的泛代数构造，满足维数乘积律 $\dim\left(V \otimes W\right) = \dim\left(V\right)\dim\left(W\right)$；对坐标向量 $\mathbf{a} \in \RR^m$ 与 $\mathbf{b} \in \RR^n$，其张量积对应外积矩阵 $\left(\mathbf{a} \otimes \mathbf{b}\right)_{ij} = a_i b_j$。

::: proposition {#prop-la-tensor-universal title="有限维张量积的泛性质与诱导内积"}
对有限维向量空间 $V, W$，可将张量积严格定义为对偶空间上的双线性泛函空间 $V \otimes W \coloneqq \mathcal{B}\left(V^*, W^*\right)$，其中纯张量 $\mathbf{v} \otimes \mathbf{w}$ 定义为 $\left(\mathbf{v} \otimes \mathbf{w}\right)\left(\varphi, \tau\right) = \varphi\left(\mathbf{v}\right)\tau\left(\mathbf{w}\right)$[@axler-ladw]。则：

1. **基与维数**：若 $\left\{\mathbf{e}_1, \dots, \mathbf{e}_m\right\}$ 与 $\left\{\mathbf{f}_1, \dots, \mathbf{f}_n\right\}$ 分别为 $V, W$ 的基，则 $\left\{\mathbf{e}_j \otimes \mathbf{f}_k\right\}$ 构成 $V \otimes W$ 的一组基，故 $\dim\left(V \otimes W\right) = mn$（一般张量并非单个纯张量 $\mathbf{v} \otimes \mathbf{w}$，而是纯张量的线性组合——这正是量子力学中「纠缠态」无法写成直积态的代数根源）；
2. **泛性质（双线性映射线性化）**：对任意向量空间 $U$ 与任意双线性映射 $\Gamma \colon V \times W \to U$，存在唯一的线性映射 $\hat{\Gamma} \colon V \otimes W \to U$，使得对一切 $\left(\mathbf{v}, \mathbf{w}\right) \in V \times W$ 满足 $\hat{\Gamma}\left(\mathbf{v} \otimes \mathbf{w}\right) = \Gamma\left(\mathbf{v}, \mathbf{w}\right)$；
3. **内积空间的张量积**：若 $V, W$ 为内积空间，则 $V \otimes W$ 上存在唯一的内积满足

$$
\left\langle \mathbf{v} \otimes \mathbf{w}, \mathbf{u} \otimes \mathbf{x} \right\rangle = \left\langle \mathbf{v}, \mathbf{u} \right\rangle_V \left\langle \mathbf{w}, \mathbf{x} \right\rangle_W,
$$ {#eq-la-tensor-inner}

且 $V, W$ 的标准正交基之张量积 $\left\{\mathbf{e}_j \otimes \mathbf{f}_k\right\}$ 自动构成 $V \otimes W$ 的标准正交基。
:::

::: proof
设 $e^i,f^j$ 为两组对偶基。双线性泛函 $B$ 由全部 $B\left(e^i,f^j\right)$ 唯一确定，而 $e_i\otimes f_j$ 在这组坐标中恰对应一个标准基向量。因此这些纯张量构成基，维数为 $mn$。令诱导映射在这些基向量上取值 $\Gamma\left(e_i,f_j\right)$，再作线性延拓。双线性保证该映射对任意纯张量满足所需等式，基上的取值保证唯一性。

若原空间有内积，选取标准正交基并规定其张量积基标准正交。将纯张量按基展开，即得 @ref(eq-la-tensor-inner)。由于纯张量张成全空间，该等式唯一确定内积。
:::

在微分几何与理论物理中，张量的严格定义必须区分向量空间 $V$ 与其对偶空间 $V^*$。

::: definition {#def-la-pq-tensor title="$\\left(p, q\\right)$ 型张量"}
设 $V$ 为有限维实向量空间，$V^*$ 为其对偶空间。空间

$$
T^p_q\left(V\right) = \underbrace{V \otimes \cdots \otimes V}_{p \text{ 个}} \otimes \underbrace{V^* \otimes \cdots \otimes V^*}_{q \text{ 个}}
$$ {numbered=false}

中的元素称为 $\left(p, q\right)$ 型张量（Type $\left(p, q\right)$ Tensor），其逆变阶数为 $p$、协变阶数为 $q$，总阶数为 $p + q$。等价地，$\left(p, q\right)$ 型张量可视为多线性泛函 $\left(V^*\right)^p \times V^q \to \RR$。
:::

在基变换 $\displaystyle \tilde{\mathbf{e}}_j = \sum_i P^i{}_j \mathbf{e}_i$ 下，逆变分量（上标）按逆矩阵 $\mathbf{P}^{-1}$ 变换（与基向量变换方向相反，如坐标向量 $\tilde{v}^i = \left(\mathbf{P}^{-1}\right)^i{}_k v^k$），而协变分量（下标）按原矩阵 $\mathbf{P}$ 变换（与基向量变换方向一致，如对偶协向量 $\tilde{\omega}_j = \omega_l P^l{}_j$）。这种配对设计保证了自然缩并 $\tilde{\omega}_i \tilde{v}^i = \omega_j v^j$ 是与坐标系选取完全无关的几何不变量。常见低阶张量类型列于 @ref(tab-la-tensor-types)。

::: table {#tab-la-tensor-types caption="常见 $\\left(p, q\\right)$ 型张量的分量记号与几何含义"}
| **张量类型** | **分量记号** | **几何与代数含义** |
| --- | --- | --- |
| $\left(0, 0\right)$ 型标量 | $a$ | 坐标无关的零阶不变量 |
| $\left(1, 0\right)$ 型逆变向量 | $v^i$ | 切向量，分量按 $\mathbf{P}^{-1}$ 变换 |
| $\left(0, 1\right)$ 型协变向量 | $\omega_i$ | 协向量 / 线性泛函，分量按 $\mathbf{P}$ 变换 |
| $\left(2, 0\right)$ 型张量 | $T^{ij}$ | 二阶逆变张量 |
| $\left(0, 2\right)$ 型张量 | $T_{ij}$ | 二阶协变张量（如度量张量与双线性型） |
| $\left(1, 1\right)$ 型混合张量 | $T^i{}_j$ | 线性算子 $V \to V$，按相似变换 $\mathbf{P}^{-1} \mathbf{T} \mathbf{P}$ 变换 |
| $\left(p, q\right)$ 型一般张量 | $T^{i_1 \cdots i_p}{}_{j_1 \cdots j_q}$ | $p$ 次逆变、$q$ 次协变的多线性对象 |
:::

::: exercise {#ex-tensor-simple title="单个外积与矩阵秩"}
能否用一个 $uv^{\mathsf T}$ 得到二阶单位矩阵？
:::

::: solution {fold="closed"}
不能。外积的每一列都是 $u$ 的倍数，秩至多为一。用两个外积 $e_1e_1^{\mathsf T}+e_2e_2^{\mathsf T}$ 即可。
:::

矩阵数据按方差选择投影方向的讨论见 @ref(math-statistics::sec-la-pca, text="主成分分析")。
