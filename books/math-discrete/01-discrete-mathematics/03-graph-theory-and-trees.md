---
id: ch-dm-graphs-trees
title: "图论、平面图与树算法"
---

# 图论、平面图与树算法

图论（Graph Theory）以顶点与边抽象离散对象间的二元关联，是计算机网络、编译器寄存器分配、社交图谱、网格拓扑与组合最优化的共同语言[@rosen-dm; @diestel-graph]（图关联矩阵与拉普拉斯谱理论的线性代数视角亦见 @ref(math-algebra::exa-la-graph-incidence, text="《代数学》有向图关联矩阵与欧拉公式")）。本章系统展开图的基本不变量与二分图匹配、欧拉与哈密顿路径、最短路径与平面图欧拉公式，以及树、霍夫曼编码与最小生成树算法。

## 图的基本概念、握手定理与二分图匹配 {#sec-dm-graphs-basics}

### 图模型、度数与握手定理

无向图（Undirected Graph）$G = \left(V, E\right)$ 由非空顶点集 $V$ 与边集 $E$ 构成；若无重边与自环则称简单图（Simple Graph）。有向图（Directed Graph）的每条边为有序对 $\left(u, v\right)$。顶点 $v$ 关联的边数称为其度数 $\deg\left(v\right)$（自环贡献 $2$）；有向图则区分入度 $\deg^-\left(v\right)$ 与出度 $\deg^+\left(v\right)$。

::: theorem {#thm-dm-handshaking title="握手定理（Handshaking Theorem）"}
对任意含 $e = \left\lvert E \right\rvert$ 条边的无向图 $G = \left(V, E\right)$，全部顶点的度数之和恒等于边数的两倍：

$$
\sum_{v \in V} \deg\left(v\right) = 2e.
$$ {#eq-dm-handshaking}

由此立得推论：任意无向图中，**奇度顶点的个数必为偶数**。在有向图中相应成立 $\displaystyle \sum_{v \in V} \deg^-\left(v\right) = \sum_{v \in V} \deg^+\left(v\right) = \left\lvert E \right\rvert$。
:::

图在计算机中常以**邻接矩阵** $\mathbf{A}$（$A_{ij}$ 记 $v_i$ 到 $v_j$ 的边数，无向简单图的 $\mathbf{A}$ 为实对称 $0$-$1$ 阵，矩阵幂 $\left(\mathbf{A}^r\right)_{ij}$ 恰好等于从 $v_i$ 到 $v_j$ 长度为 $r$ 的路径条数）或**邻接表**存储。

### 二分图与霍尔婚姻定理

若简单图 $G$ 的顶点集可划分为两个互不相交的非空子集 $V = V_1 \cup V_2$，使得每条边都连接 $V_1$ 与 $V_2$ 中的各一个顶点，则称 $G$ 为**二分图（Bipartite Graph）**。经典判定准则指出：简单图是二分图，当且仅当它**不含任何奇数长度的环**（等价于可用 $2$ 种颜色对其顶点正常染色）。

在任务指派与资源匹配问题中，二分图的一组两两不共享顶点的边集称为匹配（Matching）；覆盖 $V_1$ 全部顶点的完全匹配存在性由霍尔定理精确刻画[@rosen-dm]。

::: theorem {#thm-dm-hall title="霍尔婚姻定理（Hall's Marriage Theorem）"}
设 $G = \left(V_1 \cup V_2, E\right)$ 为二分图，对任意子集 $A \subseteq V_1$ 记其邻域为 $N\left(A\right) = \left\{y \in V_2 \mid \exists x \in A,\; \left\{x, y\right\} \in E\right\}$。则 $G$ 存在覆盖 $V_1$ 全部顶点的完全匹配，当且仅当对一切子集 $A \subseteq V_1$ 满足霍尔条件：

$$
\left\lvert N\left(A\right) \right\rvert \geq \left\lvert A \right\rvert.
$$ {#eq-dm-hall}
:::

## 欧拉回路、哈密顿回路与最短路径 {#sec-dm-paths}

### 欧拉路径与哈密顿路径的本质差异

历史上图论起源于欧拉在 1736 年解决哥尼斯堡七桥问题。对比两类看似相似的遍历问题，可以清晰体会离散结构中「可判定性复杂度」的巨大鸿沟：

1. **欧拉回路 / 欧拉路径（经过每条边恰好一次）**：拥有简洁且多项式时间可判定的充要条件。至少含两个顶点的连通多重图存在**欧拉回路**，当且仅当每个顶点的度数皆为偶数；存在非闭**欧拉路径**，当且仅当图中恰有 $2$ 个奇度顶点（分别作为起点与终点）。
2. **哈密顿回路 / 哈密顿路径（经过每个顶点恰好一次）**：目前不存在已知的多项式时间充要判据（判定一般图是否含哈密顿回路是经典 NP-完全问题），仅有若干充分条件，其中最著名的是：
   - **Dirac 定理**：若 $n \geq 3$ 个顶点的简单图满足每个顶点度数 $\deg\left(v\right) \geq n / 2$，则必含哈密顿回路；
   - **Ore 定理**：若 $n \geq 3$ 个顶点的简单图对任意不相邻顶点对 $u, v$ 均满足 $\deg\left(u\right) + \deg\left(v\right) \geq n$，则必含哈密顿回路。

### 带权图最短路径与 Dijkstra 算法

在所有边权非负（$w\left(u, v\right) \geq 0$）的连通加权图中，求单源顶点 $s$ 到其余各顶点的最短路径由 **Dijkstra 贪心算法**解决：维护已确定最短距离的集合 $S$ 与各顶点当前距离上界 $L\left(v\right)$（初值 $L\left(s\right) = 0$，其余为 $+\infty$）；每轮从 $V \setminus S$ 中挑选 $L\left(u\right)$ 最小的顶点 $u$ 加入 $S$，并对其所有邻接点 $v \notin S$ 执行松弛更新 $L\left(v\right) \leftarrow \min\left(L\left(v\right),\, L\left(u\right) + w\left(u, v\right)\right)$。因边权非负，每次出队的最小标签必为全局最短距离；使用二叉堆优先队列时时间复杂度为 $O\left(\left(\left\lvert V \right\rvert + \left\lvert E \right\rvert\right)\log \left\lvert V \right\rvert\right)$（若存在负权边则须改用 Bellman–Ford 算法）。

## 平面图、欧拉公式与图染色 {#sec-dm-planar}

若图可以画在平面上且任意两条边除公共端点外均不相交，称其为**平面图（Planar Graph）**。平面图的平面嵌入将整个平面分割为若干连通区域（面，含唯一的无界外部面）。

::: theorem {#thm-dm-euler-planar title="平面图欧拉公式与边数上界"}
设 $G$ 为含 $v$ 个顶点、$e$ 条边的连通平面简单图，其平面表示将平面划分为 $r$ 个区域（面）。则恒有**欧拉公式**：

$$
v - e + r = 2.
$$ {#eq-dm-euler-planar}

由此立即推出三条必要不等式：

1. 若 $v \geq 3$，因每个面至少由 $3$ 条边围成且每条边至多属于 $2$ 个面（$2e \geq 3r$），故 $e \leq 3v - 6$；
2. 任意平面简单图必存在度数不超过 $5$ 的顶点（$\min_u \deg\left(u\right) \leq 5$）；
3. 若 $v \geq 3$ 且图不含长度为 $3$ 的环（如二分图），则每个面至少由 $4$ 条边围成（$2e \geq 4r$），故 $e \leq 2v - 4$。
:::

由上述推论立即可证两类最小非平面图：五顶点完全图 $K_5$ 有 $v = 5, e = 10 > 3 \times 5 - 6 = 9$，故非平面；完全二分图 $K_{3, 3}$ 不含三角形且 $v = 6, e = 9 > 2 \times 6 - 4 = 8$，故亦非平面。事实上，**库拉托夫斯基定理（Kuratowski's Theorem）**指出：一个图是平面图，当且仅当它不包含同胚于 $K_5$ 或 $K_{3, 3}$ 的子图。

将平面图对偶转化（每个区域对应一个顶点，相邻区域连边）即得地图染色问题。使简单图任意相邻顶点异色所需的最少颜色数称为**色数（Chromatic Number）**$\chi\left(G\right)$。例如 $\chi\left(K_n\right) = n$，非空二分图 $\chi\left(G\right) = 2$，奇圈 $\chi\left(C_{2k+1}\right) = 3$；而针对全体平面图，Appel 与 Haken 在 1976 年借助计算机完成了著名的**四色定理（Four-Color Theorem）**证明：任意平面图的色数不超过 $4$（即 $\chi\left(G\right) \leq 4$）。

## 树、霍夫曼编码与最小生成树 {#sec-dm-trees}

### 树的等价刻画与 $m$ 叉树性质

不含简单回路的连通无向图称为**树（Tree）**；每个连通分支均为树的无环图称为森林（Forest）。对含 $n$ 个顶点的图 $T$，以下四条等价：

1. $T$ 是树（连通且无环）；
2. $T$ 中任意两顶点之间存在唯一简单路径；
3. $T$ 连通且恰有 $n - 1$ 条边；
4. $T$ 无环且恰有 $n - 1$ 条边。

在有根树中，若每个内部节点恰有 $m$ 个子节点，称为**满 $m$ 叉树（Full $m$-ary Tree）**；设内部节点数为 $i$、叶节点数为 $\ell$、总节点数为 $n = i + \ell$，因除根外每个节点恰有一条父边，立得 $n = m i + 1$ 与 $\ell = \left(m - 1\right)i + 1$。对高度为 $h$ 的 $m$ 叉树，叶节点数满足 $\ell \leq m^h$，故 $h \geq \left\lceil \log_m \ell \right\rceil$——这直接给出了基于比较的排序算法 $\Omega\left(n \log n\right)$ 的信息论下界（$n!$ 种排列对应至少 $n!$ 个决策树叶子，由斯特林公式 $\log_2\left(n!\right) = \Theta\left(n \log n\right)$）。

按访问根节点与子树的先后次序，有序有根树遍历分为**前序（Preorder）**、**中序（Inorder）**与**后序（Postorder）**，分别对应表达式树的前缀（波兰）、中缀与后缀（逆波兰）记法；将出现频率较低的字符对迭代合并为二叉树子树，便得到最优无前缀变长编码——**霍夫曼编码（Huffman Coding）**，其平均码长逼近香农熵下界（详述见 @ref(math-information-theory::part-it, text="《信息论》")）。

### 最小生成树：Prim 算法与 Kruskal 算法

连通图 $G$ 中包含全部顶点的生成子图若是树，则称其为生成树（Spanning Tree，可通过深度优先搜索 DFS 或广度优先搜索 BFS 在 $O\left(\left\lvert V \right\rvert + \left\lvert E \right\rvert\right)$ 时间内求得）。在连通加权无向图中，总边权最小的生成树称为**最小生成树（Minimum Spanning Tree, MST）**。其贪心正确性由**割性质（Cut Property）**保证：对顶点集的任意非平凡划分 $\left(S, V \setminus S\right)$，横跨该割的最小权边必属于某棵最小生成树[@rosen-dm]。

基于割性质衍生出两类经典多项式时间算法：

1. **Prim 算法**：从任意单顶点出发，每步选取连接当前树顶点集 $S$ 与外部顶点集 $V \setminus S$ 的最小权边加入树中，重复 $n - 1$ 次（配合二叉堆复杂度 $O\left(\left\lvert E \right\rvert \log \left\lvert V \right\rvert\right)$，适合稠密图）；
2. **Kruskal 算法**：将全部边按权值从小到大排序，依次考察每条边，若加入该边不与已选边构成回路（利用并查集 Union–Find 在近乎 $O\left(1\right)$ 均摊时间内判定）则收录，直至选满 $n - 1$ 条边（总复杂度 $O\left(\left\lvert E \right\rvert \log \left\lvert E \right\rvert\right)$，适合稀疏图）。
