---
id: ch-tensor-exercises
title: "张量习题与解答"
---

# 张量习题与解答

## 张量积、缩并与分解

::: exercise {#ex-la-121 title="三阶张量积与张量秩"}
给定 $\mathbf{a} = \left(1, 2\right)^{\mathsf{T}}$，$\mathbf{b} = \left(3, 4\right)^{\mathsf{T}}$，$\mathbf{c} = \left(1, -1\right)^{\mathsf{T}}$，构造三阶张量 $\mathcal{T} = \mathbf{a} \otimes \mathbf{b} \otimes \mathbf{c}$。写出全部 8 个分量及沿第三轴切分的两个矩阵，并求张量的形状、阶数、CP 秩与 Tucker 秩。
:::

::: solution {fold="closed"}
沿第三轴切分的两个矩阵为

$$
T_{::1} = \begin{bmatrix} 3 & 4 \\ 6 & 8 \end{bmatrix}, \qquad
  T_{::2} = \begin{bmatrix} -3 & -4 \\ -6 & -8 \end{bmatrix};
$$ {numbered=false}

形状 $\left(2, 2, 2\right)$，阶数 $3$，CP 秩为 $1$，Tucker 秩为 $\left(1, 1, 1\right)$。
:::

::: exercise {#ex-la-122 title="爱因斯坦求和记号"}
设 $\mathbf{A} \in \RR^{3 \times 4},\; \mathbf{B} \in \RR^{4 \times 5},\; T \in \RR^{2 \times 3 \times 4},\; \mathbf{W} \in \RR^{4 \times 6}$，分别说明以下 `einsum` 运算的数学含义及输出形状：

1. `einsum("ik,kj->ij", A, B)`；
2. `einsum("ij,ij->", A, A)`；
3. `einsum("ijk,kl->ijl", T, W)`；
4. `einsum("ijk->j", T)`；
5. `einsum("ijk->kji", T)`。
:::

::: solution {fold="closed"}
依次为：

1. 矩阵乘法，形状 $\left(3, 5\right)$；
2. 弗罗贝尼乌斯范数平方，标量；
3. 第三轴与矩阵缩并，形状 $\left(2, 3, 6\right)$；
4. 对第 1、3 轴求和，形状 $\left(3,\right)$；
5. 轴顺序反转，形状 $\left(4, 3, 2\right)$。
:::

::: exercise {#ex-la-123 title="张量缩并"}
设三阶数组 $T_{ijk} = i + j + k$（$i, j, k \in \left\{1, 2\right\}$），计算 $\displaystyle v_k = \sum_{i=1}^2 T_{iik}$ 与 $\displaystyle s = \sum_{i,j,k=1}^2 T_{ijk}$，并说明两次运算输出的阶数。
:::

::: solution {fold="closed"}
$\mathbf{v} = \left(8, 10\right)^{\mathsf{T}}$（1 阶向量），$s = 36$（0 阶标量）。
:::

::: exercise {#ex-la-124 title="对角三阶张量的秩与 Tucker 分解"}
定义 $\mathcal{T} = \mathbf{e}_1 \otimes \mathbf{e}_1 \otimes \mathbf{e}_1 + \mathbf{e}_2 \otimes \mathbf{e}_2 \otimes \mathbf{e}_2$（$\mathbf{e}_1, \mathbf{e}_2$ 为 $\RR^2$ 标准基）。写出其非零元素、CP 秩与 Tucker 秩，并构造一个精确的 Tucker 分解。
:::

::: solution {fold="closed"}
非零元素仅 $T_{111} = T_{222} = 1$；CP 秩为 $2$，Tucker 秩为 $\left(2, 2, 2\right)$（任一模式展开矩阵均为 $2 \times 4$ 满行秩矩阵，给出下界 $2$）；精确 Tucker 分解可取核心张量 $\mathcal{G} = \mathcal{T}$ 且三个因子矩阵均为 $\mathbf{I}_2$。
:::

::: exercise {#ex-la-125 title="协变与逆变基变换"}
设新基到旧基的变换矩阵 $\mathbf{P} = \diag\left(2, 3\right)$，旧基下向量与协向量分别为 $\mathbf{v} = \left(4, 9\right)^{\mathsf{T}}$，$\boldsymbol{\omega} = \left(1, 2\right)$。求二者在新基下的坐标，验证配对 $\boldsymbol{\omega}\left(\mathbf{v}\right)$ 在基变换下不变，再求矩阵

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}
$$ {numbered=false}

  作为 $\left(1, 1\right)$ 型张量在新基下的矩阵表示。
:::

::: solution {fold="closed"}
$\mathbf{v}' = \mathbf{P}^{-1}\mathbf{v} = \left(2, 3\right)^{\mathsf{T}}$，$\boldsymbol{\omega}' = \boldsymbol{\omega} \mathbf{P} = \left(2, 6\right)$，配对不变：$\boldsymbol{\omega}'\mathbf{v}' = \boldsymbol{\omega}\mathbf{v} = 22$；混合张量按相似变换得

$$
\mathbf{A}' = \mathbf{P}^{-1} \mathbf{A} \mathbf{P} = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix}.
$$ {numbered=false}
:::
