---
id: ch-crypto-advanced
title: "前沿隐私计算与后量子密码学"
---

# 前沿隐私计算与后量子密码学

随着云计算、分布式协作与量子计算技术的演进，密码学的研究疆域已全面延伸至“数据可用不可见”的隐私增强计算以及“面向未来量子敌手”的抗量子迁移（前沿与基础理论可结合参阅[@katz-lindell; @boneh-shoup]）。本章系统剖析秘密分享、门限密码与安全多方计算（MPC），深入探讨零知识证明（ZKP）与同态加密（FHE）的代数机制，最后阐明量子算法对传统公钥体系的冲击、后量子格密码标准以及量子密钥分发（QKD）的基本原理。

## 秘密分享、门限密码与安全多方计算 {#sec-crypto-mpc}

### 秘密分享与门限密码学

为消除单一设备保管核心密钥所带来的单点故障与单点泄露风险，秘密分享（Secret Sharing）将秘密 $s$ 拆分为 $n$ 份子份额分予 $n$ 个参与者，形成 $\left(t, n\right)$-门限方案：任意至少 $t$ 个参与者汇聚份额即可精确恢复 $s$，而任意少于 $t$ 个参与者即便合谋也无法获知关于 $s$ 的任何信息。

最简单的 $\left(n, n\right)$-门限构造是模 $q$ 加法秘密分享（Additive Secret Sharing）：独立均匀随机选取前 $n - 1$ 个份额 $s_1, \dots, s_{n-1} \in \ZZ_q$，并令最后一份为

$$
s_n = \left(s - \sum_{i=1}^{n-1} s_i\right) \bmod q, \qquad \text{从而 } \sum_{i=1}^n s_i \equiv s \pmod{q}.
$$ {#eq-crypto-additive-ss}

加法秘密分享因天然支持本地无交互线性运算，成为现代安全多方计算的核心数据表示。对于一般 $\left(t, n\right)$-门限，沙米尔（Adi Shamir）基于有限域多项式插值给出了经典的信息论安全构造。

::: theorem {#thm-crypto-shamir title="Shamir $\\left(t, n\\right)$-门限秘密分享与信息论安全性"}
设有限域 $\FF_p$ 满足 $p > n$。为分享秘密 $s \in \FF_p$，分发者独立均匀选取系数 $a_1, \dots, a_{t-1} \in \FF_p$，构造至多 $t - 1$ 次随机多项式
  

$$
f\left(x\right) = s + a_1 x + a_2 x^2 + \cdots + a_{t-1} x^{t-1} \in \FF_p\left[x\right], \qquad f\left(0\right) = s,
$$ {#eq-crypto-shamir-poly}

  并向第 $i$ 个参与者分发互异非零横坐标对应的份额 $\left(x_i, y_i\right) = \left(x_i, f\left(x_i\right)\right)$（$i = 1, \dots, n$）。则：
  

**(1)** 任意 $t$ 个不同份额均可通过拉格朗日插值唯一恢复秘密：
    

$$
s = f\left(0\right) = \sum_{i=1}^t y_i \prod_{\substack{j = 1 \\ j \neq i}}^t \frac{-x_j}{x_i - x_j} \pmod{p};
$$ {#eq-crypto-shamir-lagrange}

**(2)** 任意 $k < t$ 个份额与秘密 $s$ 在信息论意义下完全统计独立，不泄露关于 $s$ 的任何比特。
:::

::: proof
第 $1$ 项直接源于有限域上过 $t$ 个不同横坐标点的次数至多为 $t - 1$ 的插值多项式的存在唯一性。对第 $2$ 项，任取 $k < t$ 个不同非零点 $x_1, \dots, x_k$ 及观测值向量 $\mathbf{y} \in \FF_p^k$。对任意固定的候选秘密 $s \in \FF_p$，等式 $f\left(x_i\right) = y_i$ 构成关于 $t - 1$ 个未知随机系数 $\left(a_1, \dots, a_{t-1}\right)^{\mathsf{T}}$ 的 $k$ 个线性方程，其系数矩阵为行满秩（秩为 $k$）的广义范德蒙德矩阵。故满足观测的系数向量恰有 $p^{t - 1 - k}$ 个，条件概率为
  

$$
\mathbb{P}\left(\left(f\left(x_1\right), \dots, f\left(x_k\right)\right) = \mathbf{y} \mid S = s\right) = \frac{p^{t - 1 - k}}{p^{t - 1}} = p^{-k},
$$ {numbered=false}

  该概率与秘密 $s$ 的取值完全无关，证毕。
:::

普通秘密分享在恢复阶段仍需将完整私钥集中还原至某台主机。门限密码学（Threshold Cryptography）则进一步要求：各参与者始终不重构完整私钥，而是利用各自持有的私钥份额分别计算部分结果 $\sigma_i$，再由公开函数组合出标准解密或签名 $\sigma = \operatorname{Combine}\left(\sigma_1, \dots, \sigma_t\right)$。关键分支涵盖门限 RSA、门限 ECDSA、门限 Schnorr（如两轮高效协议 FROST）、门限 BLS、可验证秘密分享（VSS，借助同态承诺检验分发者是否作弊）以及无须可信中心方的分布式密钥生成（DKG）。

### 安全多方计算（MPC）与隐私增强技术

安全多方计算（Secure Multi-Party Computation, MPC）允许 $n$ 个互不信任的参与者分别持有私密输入 $x_1, \dots, x_n$，协同计算公开函数

$$
y = f\left(x_1, x_2, \dots, x_n\right),
$$ {numbered=false}

使得除函数输出 $y$ 及其数学推论之外，任何未超阈值的合谋子集均无法获知诚实方的原始输入。例如，在三方安全求和协议中，各方在模 $q$ 下将自身输入 $x_i$ 加法拆分为 $x_i = s_{i1} + s_{i2} + s_{i3} \pmod{q}$ 并分别发送给对应参与者，各人本地累加收到的份额得 $y_j = \sum_{i=1}^3 s_{ij} \pmod{q}$，最后公开汇总 $\sum_{j=1}^3 y_j \equiv \sum_{i=1}^3 x_i \pmod{q}$ 即可完成隐秘求和。

构建通用 MPC 协议的三大核心密码组件如下：

**(1)** 不经意传输（Oblivious Transfer, OT）：在 $1$-out-of-$2$ OT 中，发送者持有两消息 $\left(m_0, m_1\right)$，接收者持有选择比特 $b \in \left\{0, 1\right\}$；协议结束时接收者仅获知 $m_b$（对 $m_{1-b}$ 一无所知），而发送者完全不知道 $b$ 的取值。OT 是安全两方计算与众多通用 MPC 协议的完备底层原语。

**(2)** Yao 混淆电路（Garbled Circuit）：将目标函数编译为布尔电路，混淆方为每条电路导线分配对应 $0, 1$ 的两个随机对称密钥标签，并对每个逻辑门真值表加密乱序；求值方借助 OT 获取自身输入对应的导线标签，逐门解密求得最终输出而无法窥探中间明文导线值。

**(3)** Beaver 三元组（Beaver Triple）：在基于秘密分享的算术 MPC 中，线性组合可本地零通信完成，而秘密乘法 $[x] \cdot [y]$ 需借助离线预生成的随机乘法三元组 $\left([a], [b], [c]\right)$（满足 $c = ab$）。在线阶段各方仅需公开掩码差值 $d = x - a$ 与 $e = y - b$（因 $a, b$ 均匀随机故不泄露 $x, y$），再利用代数恒等式
  

$$
xy = \left(a + d\right)\left(b + e\right) = c + db + ea + de,
$$ {#eq-crypto-beaver}

  各参与者本地计算 $[z]_i = [c]_i + d [b]_i + e [a]_i$（约定其中一方加上公开常数 $de$），便以极低在线通信完成乘法。同一 Beaver 三元组严禁重复使用，以免掩码复用泄露输入之差。

MPC 安全分析通常按敌手行为（半诚实 Semi-honest 遵循协议但窥探记录，或恶意 Malicious 任意偏离协议）、诚实方比例（诚实多数 Honest Majority 或非诚实多数 Dishonest Majority）以及腐化时机（静态 Static 或自适应 Adaptive）划分模型。与 MPC 并行的广阔隐私增强技术谱系归纳于@ref(tab-crypto-pets)，广泛服务于跨机构医疗联合统计、金融风控与隐私机器学习。

::: table {#tab-crypto-pets caption="现代密码学中的主要隐私增强与功能扩展技术"}
| **技术简称** | **英文全称** | **核心解决的问题** |
| --- | --- | --- |
| PSI | Private Set Intersection | 在不暴露各自集合其余元素的前提下计算集合交集 |
| PIR | Private Information Retrieval | 令服务器在不获知查询索引的前提下返回数据库记录 |
| ORAM | Oblivious RAM | 通过重排加密存储隐藏客户端的内存读写访问模式 |
| FE | Functional Encryption | 持函数密钥 $sk_f$ 者仅能从密文解密出 $f\left(m\right)$ 而非 $m$ |
| ABE | Attribute-Based Encryption | 依据用户属性集合与访问控制策略精细控制解密权限 |
| IBE | Identity-Based Encryption | 直接以用户身份标识（如邮箱）作为公钥，免除传统证书 |
| Searchable Encryption | Searchable Encryption | 支持在加密索引与密文数据上执行受控关键词检索 |
| Anonymous Credentials | Anonymous Credentials | 证明自身具备特定身份属性而不暴露真实身份或可链接轨迹 |
| VDF | Verifiable Delay Function | 计算必须顺序耗时而结果可被极速公开验证的密码延迟函数 |
:::

## 零知识证明与同态加密 {#sec-crypto-zkp-he}

### 零知识证明、承诺与 $\Sigma$-协议

零知识证明（Zero-Knowledge Proof, ZKP）旨在确立一项反直觉却极为深刻的密码学原则：

  

$$
\text{可验证性} \neq \text{必须公开全部数据}.
$$ {numbered=false}

::: definition {#def-crypto-zkp title="零知识证明系统的三大核心性质"}
设 $R\left(x, w\right) \in \left\{0, 1\right\}$ 为多项式时间可判定关系，其中 $x$ 为公开陈述（Statement），$w$ 为秘密见证（Witness）。证明者 $\mathcal{P}$ 欲向验证者 $\mathcal{V}$ 证明存在 $w$ 使 $R\left(x, w\right) = 1$，协议须满足：
  
1. 完备性（Completeness）：若陈述为真且双方诚实执行，$\mathcal{V}$ 必以压倒性概率接受；
2. 可靠性（Soundness）：若陈述为假，任何恶意证明者使 $\mathcal{V}$ 接受的概率均可忽略（进一步地，知识可靠性 Knowledge Soundness 要求可借助提取器从成功证明者处提取出合法见证 $w$）；
3. 零知识性（Zero-Knowledge）：存在不持有见证 $w$ 的 PPT 模拟器，能生成与真实交互记录不可区分的模拟记录，从而保证 $\mathcal{V}$ 除知晓命题为真外一无所获。
:::

构建零知识证明的基础模块之一是承诺方案（Commitment Scheme）$c = \operatorname{Commit}\left(m, r\right)$，它同时要求隐藏性（Hiding：承诺值不泄露 $m$）与绑定性（Binding：提交后无法打开为另一消息 $m' \neq m$）。经典的 Pedersen 承诺在素数阶循环群中取离散对数关系未知的两生成元 $g, h$，定义为

$$
C = g^m h^r,
$$ {#eq-crypto-pedersen}

它兼具无条件的完美隐藏性、基于 DLP 的计算绑定性，以及优美的加法同态性 $C_1 C_2 = g^{m_1 + m_2} h^{r_1 + r_2}$。

交互式零知识证明的典范是 Schnorr 识别协议（经典的三轮 $\Sigma$-协议）：给定公开陈述 $Y = g^x$（阶为 $q$ 的循环群），持有秘密见证 $x$ 的证明者首先随机选取 $r \in \ZZ_q$ 发送承诺 $t = g^r$；验证者回送独立均匀随机挑战 $e \in \ZZ_q$；证明者计算响应 $z = r + ex \bmod q$；验证者最终检查

$$
g^z \stackrel{?}{=} t Y^e.
$$ {#eq-crypto-schnorr-zkp}

该协议显然完备（$g^{r + ex} = g^r \left(g^x\right)^e = t Y^e$），且满足特殊可靠性（若恶意方对同一承诺 $t$ 应对两个不同挑战 $e \neq e'$ 给出合法响应 $z, z'$，则可直接提取见证 $x = \left(z - z'\right)\left(e - e'\right)^{-1} \bmod q$）与诚实验证者零知识性（模拟器只需先随机抽取 $e, z$，再反推 $t = g^z Y^{-e}$ 即得同分布三元组）。借助 Fiat-Shamir 变换，以抗碰撞哈希函数替代验证者的随机挑战 $e = H\left(\mathrm{Context}, x, t\right)$，即可在随机预言机模型下将此类公开掷币交互协议转化为非交互式零知识证明（NIZK），这亦正是 Schnorr 数字签名的来源。

### 算术电路、多项式承诺与现代 zk-SNARK / zk-STARK

为将任意通用计算转化为可零知识验证的代数命题，现代证明系统将程序编译为有限域上的算术电路（Arithmetic Circuit）。例如计算 $y = x^3 + x + 5$ 可展平为乘法与线性约束 $v_1 = x \cdot x$、$v_2 = v_1 \cdot x$、$y = v_2 + x + 5$。主流中间代数表示包括一阶约束系统（R1CS）、二次算术程序（QAP）、代数中间表示（AIR）以及 PLONK 风格的 Plonkish 约束。其中 R1CS 将全部变量（含常数 $1$、公开输入、秘密见证与中间线值）打包为向量 $\mathbf{z}$，将每条门约束统一表为

$$
\bigl(\mathbf{a}_i^{\mathsf{T}} \mathbf{z}\bigr)\bigl(\mathbf{b}_i^{\mathsf{T}} \mathbf{z}\bigr) = \mathbf{c}_i^{\mathsf{T}} \mathbf{z}.
$$ {#eq-crypto-r1cs}

进一步地，现代高效零知识系统依托多项式承诺方案（Polynomial Commitment Scheme, PCS）：证明者先承诺一个编码了全部约束的多项式 $C = \operatorname{Commit}\left(f\right)$，随后在随机求值点 $z$ 处证明 $f\left(z\right) = y$ 而无须公开多项式系数。例如基于双线性配对的 KZG 承诺利用因式定理构造商多项式

$$
q\left(X\right) = \frac{f\left(X\right) - f\left(z\right)}{X - z},
$$ {#eq-crypto-kzg-quotient}

并在配对群中以常数大小承诺与单次配对等式完成求值验证（要求可信设置产生的秘密点 $\tau$ 彻底销毁）。除 KZG 外，主流 PCS 还包括基于内积论证的 IPA（无需可信设置）与基于哈希低度测试的 FRI。

基于上述代数栈，当代非交互式简洁论证主要分化为三大代表家族（系统对比见@ref(tab-crypto-zk-systems)）：zk-SNARK（简洁非交互式知识论证，如 Groth16、PLONK）、zk-STARK（可扩展透明知识论证，基于哈希与 FRI 协议，无需秘密陷门且具后量子抗性潜力）以及 Bulletproofs（广泛用于范围证明与隐私资产审计）。需要澄清，SNARK 是对“简洁性与非交互性”的功能统称，并不必然绑定双线性配对或可信设置。

::: table {#tab-crypto-zk-systems caption="zk-SNARK、zk-STARK 与 Bulletproofs 核心特性对比"}
| **对比维度** | **zk-SNARK** | **zk-STARK** | **Bulletproofs** |
| --- | --- | --- | --- |
| 证明尺寸 | 极小（部分方案仅数百字节） | 相对较大（通常数十 KB 级） | 对数级 $O\left(\log N\right)$ |
| 验证时间 | 极快（常数或对数级） | 很快（多对数级） | 随电路规模线性增长 |
| 可信设置 | 取决于具体方案（部分需要） | 透明，无须秘密陷门设置 | 透明，无须秘密陷门设置 |
| 核心数学基础 | 双线性配对、IPA 等 | 抗碰撞哈希、多项式 FRI | 离散对数与内积论证 |
| 后量子潜力 | 取决于底层假设 | 较强（基于哈希抗性） | 传统群构造不抗量子 |
:::

### 同态加密、噪声管理与全同态方案

同态加密（Homomorphic Encryption, HE）使不可信的计算服务器能够在不掌握解密密钥的情况下直接对密文执行运算，解密结果与明文运算完全一致：

$$
\operatorname{Dec}\Bigl(\operatorname{Eval}\bigl(f, \operatorname{Enc}\left(m\right)\bigr)\Bigr) = f\left(m\right).
$$ {#eq-crypto-he-def}

按照支持的计算电路能力，同态加密演进为四个层级：仅支持单一类型运算的部分同态加密（PHE）、支持有限深度加乘运算的些许同态加密（SHE）、支持预先指定乘法深度的分级全同态加密（Leveled FHE），以及支持任意多项式规模电路的全同态加密（FHE）。

经典的 PHE 实例包括乘法同态的教科书 RSA 与 ElGamal，以及加法同态的 Paillier 加密体制。在 Paillier 体制中，设 $n = pq$、$g \in \ZZ_{n^2}^*$（常取 $g = n + 1$），以随机数 $r \in \ZZ_n^*$ 加密明文 $m \in \ZZ_n$ 为

$$
c = g^m r^n \bmod n^2.
$$ {#eq-crypto-paillier}

两密文在模 $n^2$ 下相乘即对应明文模 $n$ 相加：

$$
c_1 c_2 \equiv g^{m_1 + m_2} \left(r_1 r_2\right)^n \pmod{n^2}.
$$ {numbered=false}

现代 FHE 主要构建于格上的 LWE / Ring-LWE 困难问题之上，密文中天然嵌入小幅度随机噪声以保障机密性。每执行一次密文加法，噪声大致线性累加；每执行一次密文乘法，噪声则近似呈乘性膨胀。一旦累积噪声超过解密容限阈值，明文便会被噪声淹没导致解密失败。为此，现代 FHE 发展出一整套精密的噪声与结构管理技术：

1. 重线性化（Relinearization）：将密文乘法后维度膨胀的二次项密文压缩回标准线性维度；
2. 模数切换（Modulus Switching）与重缩放（Rescaling）：按比例缩减密文模数与噪声（CKKS 中同时将乘法后平方化的编码尺度 $\Delta^2$ 降回 $\Delta$）；
3. 密钥切换（Key Switching）：借助评估密钥将密文安全转换至另一密钥结构下；
4. SIMD 打包（Batching）：利用中国剩余定理将数千个明文槽打包进单个多项式密文实现并行向量化同态运算；
5. 自举（Bootstrapping）：由 Gentry 提出的里程碑技术——利用加密后的私钥在密文态下同态执行自身的解密电路，从而在不泄露明文与私钥的前提下“刷新”出一个噪声重新归于低位的全新等价密文，借此跨越电路深度上限实现真正的 FHE。

主流现代 FHE 方案的数学特点与应用分工如@ref(tab-crypto-fhe-schemes)所示。例如 CKKS 方案支持复数与实数的定点近似算术，极为契合隐私机器学习中的线性层 $\mathbf{y} = \mathbf{W}\mathbf{x} + \mathbf{b}$ 与激活函数的低阶多项式近似 $f\left(x\right) \approx \sum_{i=0}^d a_i x^i$。须牢记的是，同态加密仅保护数据机密性（且因合法密文可变换而与经典 IND-CCA2 存在本质张力），并不自动证明服务器诚实执行了指定计算。

::: table {#tab-crypto-fhe-schemes caption="现代全同态加密（FHE）主流方案对比"}
| **方案名称** | **支持运算类型与特点** | **典型应用场景** |
| --- | --- | --- |
| BFV | 精确模整数加乘（尺度置于高位） | 加密统计聚合、精确整数查询与计数 |
| BGV | 精确模整数加乘（噪声置于低位，配模切换） | 大规模算术电路与批处理整数运算 |
| CKKS | 近似实数与复数算术（内置重缩放） | 隐私机器学习推理、加密信号与数值分析 |
| TFHE | 极速单门可编程自举（布尔门与查表） | 密文比较、分支判断、非线性逻辑与决策树 |
| FHEW | 基于格的布尔电路同态求值 | 特定低延迟布尔逻辑计算 |
:::

## 后量子格密码与量子密钥分发 {#sec-crypto-pqc-qkd}

### 量子算法威胁与格密码核心难题

大规模容错量子计算机的发展对现有公钥密码基础设施构成根本性挑战，核心威胁源于两类著名的量子算法：

1. 肖尔算法（Shor's Algorithm）：利用量子傅里叶变换高效求解周期寻找问题，可在多项式时间内彻底攻破整数分解（IFP）、有限域离散对数（DLP）以及椭圆曲线离散对数（ECDLP）。这意味着 RSA、DH、ECDH、ECDSA、EdDSA 与 BLS 等全部经典数论公钥体系在足够规模的容错量子计算机面前均将彻底失效。
2. 格罗弗算法（Grover's Algorithm）：对规模为 $N$ 的无结构搜索空间提供二次量子查询加速，将查询复杂度从经典穷举的 $O\left(N\right)$ 降至 $O\left(\sqrt{N}\right)$，即 $n$ 位对称密钥的有效查询复杂度从 $O\left(2^n\right)$ 降至 $O\left(2^{n/2}\right)$。因此对称密码与哈希函数仅需适度加长密钥与摘要位数（如采用 AES-256 与 SHA-256/384）即可保持充足的抗量子安全裕度（并且量子查询次数并不能直接等同于现实量子硬件的时间与能耗成本）。

面对 Shor 算法的颠覆性威胁，后量子密码学（Post-Quantum Cryptography, PQC）致力于设计运行在传统经典计算机上、却能够抵御已知经典与量子攻击的新一代公钥算法。其中最具主导地位的数学路线是以 LWE 与 SIS 为核心的格密码学。

::: definition {#def-crypto-lwe-sis title="带误差学习问题（LWE）与短整数解问题（SIS）"}
设模数 $q \in \NN^+$、维度 $n, m \in \NN^+$，误差分布 $\chi$ 集中在模 $q$ 意义下的小整数上。
  

**(1)** LWE 问题：随机均匀选取矩阵 $\mathbf{A} \in \ZZ_q^{m \times n}$、秘密向量 $\mathbf{s} \in \ZZ_q^n$ 及小噪声向量 $\mathbf{e} \leftarrow \chi^m$，计算
    

$$
\mathbf{b} = \mathbf{A}\mathbf{s} + \mathbf{e} \pmod{q}.
$$ {#eq-crypto-lwe}

    若无噪声 $\mathbf{e}$，线性系统 $\mathbf{A}\mathbf{s} \equiv \mathbf{b} \pmod{q}$ 可通过高斯消元瞬间求解；注入小噪声后，给定 $\left(\mathbf{A}, \mathbf{b}\right)$ 恢复秘密 $\mathbf{s}$ 的问题称为 Search-LWE，而区分 $\left(\mathbf{A}, \mathbf{b}\right)$ 与 $\ZZ_q^{m \times n} \times \ZZ_q^m$ 上均匀随机样本的问题称为 Decision-LWE。

**(2)** SIS 问题：给定均匀随机矩阵 $\mathbf{A} \in \ZZ_q^{m \times n}$ 与范数界 $\beta$，要求寻找非零短整数向量 $\mathbf{z} \in \ZZ^n \setminus \left\{\mathbf{0}\right\}$，使得
    

$$
\mathbf{A}\mathbf{z} \equiv \mathbf{0} \pmod{q}, \qquad \left\lVert \mathbf{z} \right\rVert \leq \beta.
$$ {#eq-crypto-sis}
:::

LWE 与 SIS 的突出理论优势在于存在从最坏情形格难题（如 GapSVP 与 SIVP）到其平均情形实例的量子与经典归约。分析格密码安全强度的核心算法工具是格基约化（Lattice Basis Reduction），如多项式时间的 LLL 算法与分块增强的 BKZ 算法：它们通过右乘整数幺模矩阵 $\mathbf{U} \in \mathrm{GL}_n\left(\ZZ\right)$（满足 $\det \mathbf{U} = \pm 1$，故保持格 $\mathcal{L}\left(\mathbf{B}\mathbf{U}\right) = \mathcal{L}\left(\mathbf{B}\right)$ 严格不变）将夹角极小、向量冗长的“劣基”变换为相对短小且近似正交的“良基”，从而估测求解 SVP / LWE 的实际计算成本。

### 后量子技术路线与 NIST 正式标准

为避免安全假设过于单一，后量子密码学并行发展了六大数学路线，归纳于@ref(tab-crypto-pqc-routes)。2024 年 8 月 13 日，美国国家标准与技术研究院（NIST）正式发布了首批三项后量子密码联邦信息处理标准（FIPS），标志着后量子迁移迈入大规模工程部署阶段：

1. FIPS 203（ML-KEM，源自 CRYSTALS-Kyber）：基于 Module-LWE 困难性的通用密钥封装机制；
2. FIPS 204（ML-DSA，源自 CRYSTALS-Dilithium）：基于模格（Module-LWE / Module-SIS）困难性的通用数字签名标准；
3. FIPS 205（SLH-DSA，源自 SPHINCS+）：完全基于密码学哈希函数抗性的无状态哈希数字签名标准，作为不依赖格假设的保守备选路线。

::: table {#tab-crypto-pqc-routes caption="后量子密码学六大技术路线与代表方案"}
| **技术路线** | **核心数学难题** | **代表算法或研究方向** |
| --- | --- | --- |
| 基于格（Lattice） | LWE、SIS、Module-LWE、NTRU | ML-KEM（Kyber）、ML-DSA（Dilithium） |
| 基于编码（Code） | 一般线性纠错码的译码困难性 | Classic McEliece、HQC |
| 基于哈希（Hash） | 哈希函数原像与抗碰撞性 | SLH-DSA（SPHINCS+）、XMSS |
| 基于多变量（Multivariate） | 有限域上多元二次方程组求解（MQ） | 多变量签名体系研究 |
| 基于同源（Isogeny） | 椭圆曲线间同源映射寻找问题 | 后量子同源密码学研究 |
| 基于 MPC-in-the-Head | 零知识证明与对称原语结合 | 部分对称基后量子数字签名构造 |
:::

### 量子密钥分发与 BB84 协议

必须严格区分后量子密码学（PQC）与量子密码学（Quantum Cryptography）：前者运行于经典计算机之上，依赖数学计算难题；后者依托量子力学物理定律与量子通信信道实现密钥分发。量子密钥分发（Quantum Key Distribution, QKD）的理论基石包括量子态叠加 $\left\lvert \psi \right\rangle = \alpha \left\lvert 0 \right\rangle + \beta \left\lvert 1 \right\rangle$（其中 $\left\lvert \alpha \right\rvert^2 + \left\lvert \beta \right\rvert^2 = 1$）、量子测量坍缩、未知量子态不可克隆定理（No-Cloning Theorem）以及量子纠缠。

作为首个 QKD 协议，BB84 协议采用两组共轭正交测量基：计算基（$Z$ 基）$\left\{\left\lvert 0 \right\rangle, \left\lvert 1 \right\rangle\right\}$ 与对角基（$X$ 基）

$$
\left\lvert + \right\rangle = \frac{\left\lvert 0 \right\rangle + \left\lvert 1 \right\rangle}{\sqrt{2}}, \qquad \left\lvert - \right\rangle = \frac{\left\lvert 0 \right\rangle - \left\lvert 1 \right\rangle}{\sqrt{2}}.
$$ {#eq-crypto-bb84-basis}

通信双方 Alice 与 Bob 分别独立随机选择编码基与测量基制备和接收光子态；传输结束后，双方在经身份认证的经典信道上比对各自选用的基，保留测量基一致的位形成筛选密钥（匹配概率为 $1/2$），并抽样估计量子比特误码率（QBER）。若窃听者 Eve 在信道中发动截获–重发攻击，由于不可克隆定理，Eve 有 $1/2$ 概率选错测量基，一旦选错将导致 Bob 在匹配基下以 $1/2$ 概率读出错误比特，从而在筛选密钥中留下高达 $25\%$ 的可检测异常误码率。在确认误码率低于安全阈值后，双方再执行经典信息协调（纠错）与隐私放大（Privacy Amplification），压缩掉窃听者可能掌握的微弱边信息以提炼最终共享密钥。@ref(tab-crypto-pqc-vs-qkd)系统对比了后量子密码学与量子密码学的本质区别。

::: table {#tab-crypto-pqc-vs-qkd caption="后量子密码学（PQC）与量子密码学（QKD）的核心对比"}
| **对比维度** | **后量子密码学（PQC）** | **量子密码学（QKD）** |
| --- | --- | --- |
| 安全性基础 | 数学计算困难性假设（如格、哈希） | 量子力学物理规律（叠加、测量、不可克隆） |
| 运行硬件环境 | 现有通用经典计算机与网络设备 | 需专用量子光源、单光子探测器与量子信道 |
| 核心密码功能 | 公钥加密、KEM、数字签名、协议认证 | 主要用于点对点共享秘密密钥分发 |
| 前置认证依赖 | 结合 PKI 与后量子数字签名实现认证 | 仍必须依赖经预先认证的经典通信信道防中间人 |
| 网络部署成本 | 可通过现有互联网软件与协议平滑升级 | 需建设专用光纤或卫星量子通信基础设施 |
:::

@ref(fig-crypto-lattice)以二维格的“好基”与“坏基”几何结构直观演示了最短向量问题（SVP）与最近向量问题（CVP）在后量子格密码中的核心作用。

![二维欧氏格的良态/病态基表示与 SVP、CVP 几何直观](../assets/figures/crypto_lattice_svp_cvp.png) {#fig-crypto-lattice caption="二维欧氏格的良态/病态基表示与 SVP、CVP 几何直观"}
