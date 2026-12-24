---
title: "排序算法"
date: 2023-07-16
author: "Lemon"
categories: "算法"
tags: ["排序"]
description: "系统介绍 7 种经典比较类排序算法（冒泡、选择、插入、希尔、归并、快速、堆排序）的原理、实现与复杂度分析"
---

# 排序算法

> [!NOTE]
> 本文梳理 7 种经典比较类排序算法的手写实现与复杂度分析。在 C++ 工程实践中，通常可直接使用标准库提供的 `std::sort`、`std::stable_sort`、`std::partial_sort` 等算法，详见 @ref(cpp-stl::sec-texel-post, text="C++ STL")。

## 排序算法概述

对排序严格的定义是：假设含有 $n$ 个记录的序列为 $\left\{r_1, r_2, \cdots, r_n\right\}$，其相对应的关键字分别为 $\left\{k_1, k_2, \cdots, k_n\right\}$，需确定 $1, 2, 3, \cdots, n$ 的一种排列 $p_1, p_2, \cdots, p_n$，使其相应的关键字满足 $k_{p_1} \leqslant k_{p_2} \leqslant \cdots \leqslant k_{p_n}$ 非递减（或非递增）关系，即使得序列成为一个按关键字有序的序列 $\left\{r_{p_1}, r_{p_2}, \cdots, r_{p_n}\right\}$，这样的操作就称为排序。

排序算法的稳定性：对于一个排序算法，假设 $k_i = k_j$（$1 \leqslant i \leqslant n, 1 \leqslant j \leqslant n, i \neq j$），且在排序前的序列中 $r_i$ 领先于 $r_j$（即 $i < j$）。如果排序后 $r_i$ 仍领先于 $r_j$，则称所用的排序算法是稳定的，否则是不稳定的。

排序可分为**内排序**与**外排序**：内排序在排序过程中数据全部放置在内存中；外排序由于数据太多，不能将数据一次性加载在内存中，在排序过程中需要多次在内外存之间交换数据。

十种常见排序算法可以分为两大类：

- **比较类排序**：通过比较来决定元素间的相对次序，由于其时间复杂度下界不能突破 $\mathcal{O}\left(n \log n\right)$，因此也称为非线性时间比较类排序。
- **非比较类排序**：不通过比较来决定元素间的相对次序，它可以突破基于比较排序的时间下界，以线性时间运行，因此也称为线性时间非比较类排序。

对于排序算法的评价也是从时间和空间的角度出发，即排序的时间和所用的额外空间。排序算法的时间开销主要由比较和移动产生，额外空间的产生是因为有些算法需要借助辅助空间才能完成。

本文重点介绍 7 种经典的比较类排序算法：冒泡排序、选择排序、插入排序、希尔排序、归并排序、快速排序和堆排序（暂不涵盖桶排序、计数排序和基数排序等非比较类排序）。其中冒泡排序、选择排序和插入排序是简单排序算法，希尔排序、归并排序、快速排序和堆排序是改进算法。

排序算法性能总结表：

![排序算法性能](assets/img-001.png)

## 冒泡排序

冒泡排序是一种简单的排序算法。它重复地遍历要排序的数组，一次比较两个相邻元素，如果它们逆序就把它们交换过来。遍历数组的工作重复进行直到没有再需要交换的相邻元素，也就是说该数组已经排序完成。这个算法的名字由来是因为越大的元素会经由交换慢慢「浮」到数组的后面。

![v2-33a947c71ad62b254cab62e5364d2813_b](assets/img-002.gif)

代码如下：

```cpp
void bubble_sort(int *arr, int n) {
    for (int i = n - 1; i > 0; --i) {
        for (int j = 0; j < i; ++j) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}
```

实际上如果在某一轮中没有进行交换操作，则说明数组已经有序，所以此时可结束排序，可利用这一点进行代码优化，优化后的代码如下：

```cpp
void bubble_sort(int *arr, int n) {
    for (int i = n - 1; i > 0; --i) {
        bool flag = false;
        for (int j = 0; j < i; ++j) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                flag = true;
            }
        }
        if (!flag) {
            break;
        }
    }
}
```

复杂度分析：对于改进后的算法，最好的情况是数组本来就是有序的，只进行了 $n - 1$ 次比较，所以时间复杂度为 $\mathcal{O}\left(n\right)$；最坏的情况是数组完全逆序，此时比较次数为：

$$
\sum_{i = 2}^{n}\left(i - 1\right) = \frac{n\left(n - 1\right)}{2}
$$

交换次数也是相同数量级的，所以时间复杂度为 $\mathcal{O}\left(n^2\right)$。

在相邻元素相等时，不交换它们的位置可保证算法是稳定的排序算法。

## 选择排序

选择排序是一种简单直观的排序算法，它也是一种交换排序算法，和冒泡排序有一定的相似度，可以认为选择排序是冒泡排序的一种改进。

选择排序进行 $n - 1$ 次遍历，每次遍历从 $\left[i + 1, n - 1\right]$ 这个区间中选出最小值与第 $i$ 个元素交换（如果第 $i$ 个元素已经是当前最小则无需交换）。

![v2-1c7e20f306ddc02eb4e3a50fa7817ff4_b](assets/img-003.gif)

代码如下：

```cpp
void selection_sort(int *arr, int n) {
    if (arr == nullptr || n <= 1) {
        return;
    }
    for (int i = 0; i < n - 1; ++i) {
        int idx = i;
        for (int j = i + 1; j < n; ++j) {
            if (arr[j] < arr[idx]) {
                idx = j;
            }
        }
        if (idx != i) {
            int t = arr[idx];
            arr[idx] = arr[i];
            arr[i] = t;
        }
    }
}
```

复杂度分析：无论什么情况，比较次数都是一样多的，第 $i$ 趟排序需要比较 $n - i$ 次，总比较次数为：

$$
\sum_{i = 1}^{n - 1}\left(n - i\right) = \frac{n\left(n - 1\right)}{2}
$$

最好情况下交换次数为 $0$，最坏情况下交换次数为 $n - 1$，所以时间复杂度为 $\mathcal{O}\left(n^2\right)$。由于交换次数远少于冒泡排序，选择排序在实际表现中略优于冒泡排序（但不稳定）。

## 插入排序

插入排序的代码实现虽然没有冒泡排序和选择排序那么简单粗暴，但它的原理应该是最容易理解的，因为只要打过扑克牌的人都应该能够秒懂。插入排序是一种简单直观的排序算法，它的工作原理是通过构建有序序列，对于未排序数据，在已排序序列中从后向前扫描，找到相应位置并插入。

插入排序也有一种优化算法，叫做折半插入排序（使用二分查找定位插入位置以减少比较次数）。

![insertionSort](assets/img-004.gif)

将待排序序列的第一个元素看作一个有序序列，把第二个元素到最后一个元素当成未排序序列。

从头到尾依次扫描未排序序列，将扫描到的每个元素插入有序序列的适当位置（如果待插入的元素与有序序列中的某个元素相等，则将待插入元素插入到相等元素的后面，以保持稳定性）。

代码如下：

```cpp
void insertion_sort(int *arr, int n) {
    if (arr == nullptr || n <= 1) {
        return;
    }
    for (int i = 1; i < n; ++i) {
        int tmp = arr[i];
        int j = i;
        while (j > 0 && tmp < arr[j - 1]) {
            arr[j] = arr[j - 1];
            --j;
        }
        if (j != i) {
            arr[j] = tmp;
        }
    }
}
```

复杂度分析：最好情况下（序列已经有序）仅做了 $n - 1$ 次比较，没有移动操作，时间复杂度为 $\mathcal{O}\left(n\right)$。最坏的情况下，即数组完全逆序，比较次数为：

$$
\sum_{i = 2}^{n} i = \frac{\left(n + 2\right)\left(n - 1\right)}{2}
$$

移动次数也达到最大值：

$$
\sum_{i = 2}^{n}\left(i + 1\right) = \frac{\left(n + 4\right)\left(n - 1\right)}{2}
$$

平均比较和移动次数约为 $\frac{n^2}{4}$。所以，插入排序的平均与最坏时间复杂度为 $\mathcal{O}\left(n^2\right)$。

插入排序在大多数情况下优于冒泡排序和选择排序。

## 希尔排序

希尔排序，也称递减增量排序算法，是插入排序的一种更高效的改进版本。但希尔排序是非稳定排序算法。

希尔排序是基于插入排序的以下两点性质而提出改进方法的：

- 插入排序在对几乎已经排好序的数据操作时效率很高，可以达到近似线性的效率；
- 但插入排序在一般数据上是低效的，因为插入排序每次只能将数据移动一位。

希尔排序的基本思想是：先将整个待排序的记录序列分割成为若干子序列分别进行直接插入排序，待整个序列中的记录「基本有序」时，再对全体记录进行一次直接插入排序。

![687474703a2f2f75706c6f61642d696d616765732e6a69616e7368752e696f2f75706c6f61645f696d616765732f31393430](assets/img-005.gif)

选择一个递减增量序列 $t_1, t_2, \cdots, t_k$，其中对于 $i > j$，有 $t_i < t_j$，且 $t_k = 1$。按增量序列个数 $k$，对序列进行 $k$ 趟排序；每趟排序根据对应的增量 $t_i$，将待排序列分割成若干子序列，分别对各子序列进行直接插入排序。当增量因子为 $1$ 时，整个序列作为一个表来处理，表长度即为整个序列的长度。

代码如下：

```cpp
void shell_sort(int *arr, int n) {
    int h = 1;
    while (h < n / 3) {
        h = 3 * h + 1;
    }
    while (h >= 1) {
        for (int i = h; i < n; ++i) {
            for (int j = i; j >= h && arr[j] < arr[j - h]; j -= h) {
                int tmp = arr[j];
                arr[j] = arr[j - h];
                arr[j - h] = tmp;
            }
        }
        h /= 3;
    }
}
```

复杂度分析：增量的选取对性能影响很大，这里采用 Knuth 增量序列（通过 `h = 3 * h + 1` 生成）。研究表明，当使用 Hibbard 增量序列 $\text{delta}\left[k\right] = 2^{t - k + 1} - 1$（$1 \leqslant k \leqslant \lfloor\log_2\left(n + 1\right)\rfloor$）或 Knuth 序列时，最坏时间复杂度可达 $\mathcal{O}\left(n^{\frac{3}{2}}\right)$，明显优于直接插入排序的 $\mathcal{O}\left(n^2\right)$。需要注意的是，希尔排序的最后一个增量值必须等于 $1$。由于数据是跳跃式移动的，希尔排序不是稳定的排序算法。

> 希尔排序是历史上最早突破 $\mathcal{O}\left(n^2\right)$ 屏障的排序算法之一。

## 归并排序

归并排序是建立在归并操作上的一种有效的排序算法，是采用分治法的一个非常典型的应用。

作为一种典型的分而治之思想的算法应用，归并排序的实现有两种方法：

- 自上而下的递归（所有递归的方法都可以用迭代重写，所以就有了第 2 种方法）；
- 自下而上的迭代。

**算法步骤：**

1. 申请空间，使其大小为两个已经排序序列之和，该空间用来存放合并后的序列；
2. 设定两个指针，最初位置分别为两个已经排序序列的起始位置；
3. 比较两个指针所指向的元素，选择相对小的元素放入到合并空间，并移动指针到下一位置（相等时优先取左半部分元素以保证稳定性）；
4. 重复步骤 3 直到某一指针达到序列尾；
5. 将另一序列剩下的所有元素直接复制到合并序列尾。

![mergeSort](assets/img-006.gif)

代码如下：

```cpp
void merge_sort(int arr[], int tmp[], int l, int r) {
    if (l >= r) {
        return;
    }
    int mid = (l + r) >> 1;
    merge_sort(arr, tmp, l, mid);
    merge_sort(arr, tmp, mid + 1, r);
    int i = l;
    int j = mid + 1;
    int k = 0;
    while (i <= mid && j <= r) {
        if (arr[i] <= arr[j]) {
            tmp[k++] = arr[i++];
        } else {
            tmp[k++] = arr[j++];
        }
    }
    while (i <= mid) {
        tmp[k++] = arr[i++];
    }
    while (j <= r) {
        tmp[k++] = arr[j++];
    }
    for (int i = l, j = 0; i <= r; ++i, ++j) {
        arr[i] = tmp[j];
    }
}
```

> 注意，这里给出的代码采用的区间均为闭区间 `[l, r]`，边界值都是可以取到的。

复杂度分析：递归树的每层合并时间为 $\mathcal{O}\left(n\right)$，树的高度为 $\lceil\log_2 n\rceil$，所以时间复杂度为 $\mathcal{O}\left(n \log n\right)$。这是归并排序最好、最坏和平均时间复杂度。由于递归实现需要借助辅助数组与调用栈，所以空间复杂度为 $\mathcal{O}\left(n + \log n\right) = \mathcal{O}\left(n\right)$。归并排序是一个稳定且效率较高的排序算法，缺点是需要额外空间。

当然也有非递归（自底向上迭代）的归并排序：

```cpp
void merge_sort(int arr[], int n) {
    int *a = arr;
    int *b = new int[n];
    for (int i = 1; i < n; i += i) {
        for (int j = 0; j < n; j += i + i) {
            int mid = min(i + j, n) - 1;
            int k = j;

            int l1 = j, r1 = mid;
            int l2 = mid + 1, r2 = min(j + i + i, n) - 1;

            while (l1 <= r1 && l2 <= r2) {
                b[k++] = a[l1] <= a[l2] ? a[l1++] : a[l2++];
            }
            while (l1 <= r1) {
                b[k++] = a[l1++];
            }
            while (l2 <= r2) {
                b[k++] = a[l2++];
            }
        }
        int *temp = a;
        a = b;
        b = temp;
    }
    if (a != arr) {
        for (int i = 0; i < n; ++i) {
            b[i] = a[i];
        }
        b = a;
    }
    delete[] b;
}
```

非递归的归并排序的空间复杂度为 $\mathcal{O}\left(n\right)$。

## 快速排序

快速排序是由东尼·霍尔（Tony Hoare）所发展的一种排序算法。在平均状况下，排序 $n$ 个项目要 $\mathcal{O}\left(n \log n\right)$ 次比较。在最坏状况下则需要 $\mathcal{O}\left(n^2\right)$ 次比较，但这种状况并不常见。事实上，快速排序通常明显比其他 $\mathcal{O}\left(n \log n\right)$ 算法更快，因为它的内部循环可以在大部分架构上很有效率地实现，且局部性极佳。

快速排序的基本思想是：通过一趟排序将待排序记录分隔成独立的两部分，其中一部分记录的关键字均比另外一部分记录关键字小，则可对这两部分记录继续进行排序，以达到整个序列有序的目的。

快速排序使用分治法策略来把一个序列分为两个子序列。

快速排序又是一种分而治之思想在排序算法上的典型应用。本质上来看，快速排序可以看作在交换排序基础上的递归分治法。

快速排序是处理大数据最快的排序算法之一。虽然 Worst Case 的时间复杂度达到了 $\mathcal{O}\left(n^2\right)$，但在大多数情况下都比平均时间复杂度同样为 $\mathcal{O}\left(n \log n\right)$ 的其他排序算法表现更好，《算法艺术与信息学竞赛》上对此解释道：

> 快速排序的最坏运行情况是 $\mathcal{O}\left(n^2\right)$，比如说顺序数列的快排。但它的平摊期望时间是 $\mathcal{O}\left(n \log n\right)$，且 $\mathcal{O}\left(n \log n\right)$ 记号中隐含的常数因子很小，比复杂度稳定等于 $\mathcal{O}\left(n \log n\right)$ 的归并排序要小很多。所以，对绝大多数顺序性较弱的随机数列而言，快速排序总是优于归并排序。

**算法步骤：**

1. 从数列中挑出一个元素，称为「基准」（pivot）；
2. 重新排序数列，所有元素比基准值小的摆放在基准前面，所有元素比基准值大的摆在基准的后面（相同的数可以到任一边）。在这个分区退出之后，数列被划分为左右两段，这个过程称为分区（partition）操作；
3. 递归地（recursive）把小于基准值元素的子数列和大于基准值元素的子数列排序。

![quickSort](assets/img-007.gif)

代码如下：

```cpp
void quick_sort(int arr[], int l, int r) {
    if (l >= r) {
        return;
    }
    int x = arr[(l + r) / 2];
    int i = l - 1;
    int j = r + 1;
    while (i < j) {
        while (arr[++i] < x)
            ;
        while (arr[--j] > x)
            ;
        if (i < j) {
            swap(arr[i], arr[j]);
        } else {
            break;
        }
    }
    quick_sort(arr, l, j);
    quick_sort(arr, j + 1, r);
}
```

> 注意，这里给出的代码采用的区间同样为闭区间 `[l, r]`，边界值都是可以取到的。

复杂度分析：在最好的情况下，基准值每次划分都很均匀，如果排序 $n$ 个关键字，其递归树的深度为 $\lfloor\log_2 n\rfloor + 1$，需递归约 $\log_2 n$ 层。设排序规模为 $n$ 所需时间为 $T\left(n\right)$，第一次划分需要将整个数组扫描一遍、做 $\mathcal{O}\left(n\right)$ 次比较，基准值将数组一分为二，左右两段各自还需要 $T\left(\frac{n}{2}\right)$ 的时间。于是我们可以得到如下递推关系（取上界简写常数系数为 $1$）：

$$
\begin{aligned}
T\left(n\right) &\leqslant 2T\left(\frac{n}{2}\right) + n, \quad T\left(1\right) = 0 \\
T\left(n\right) &\leqslant 2\left(2T\left(\frac{n}{4}\right) + \frac{n}{2}\right) + n = 4T\left(\frac{n}{4}\right) + 2n \\
T\left(n\right) &\leqslant 4\left(2T\left(\frac{n}{8}\right) + \frac{n}{4}\right) + 2n = 8T\left(\frac{n}{8}\right) + 3n \\
&\;\;\vdots \\
T\left(n\right) &\leqslant nT\left(1\right) + \left(\log_2 n\right) \times n = \mathcal{O}\left(n \log n\right)
\end{aligned}
$$

也就是说，在最优的情况下，快速排序算法的时间复杂度是 $\mathcal{O}\left(n \log n\right)$。

在最坏的情况下（如每次取端点作为基准且待排序序列本身有序或逆序），每次划分只得到一个比上一次划分少一个记录的子序列，另外一个为空。把递归树画出来，它就是一棵斜树。此时需要执行 $n - 1$ 次递归调用，且第 $i$ 次划分需要经过 $n - i$ 次关键字的比较，因此总比较次数为：

$$
\sum_{i = 1}^{n - 1}\left(n - i\right) = \left(n - 1\right) + \left(n - 2\right) + \cdots + 1 = \frac{n\left(n - 1\right)}{2}
$$

其最终时间复杂度为 $\mathcal{O}\left(n^2\right)$。

平均情况下，时间复杂度也为 $\mathcal{O}\left(n \log n\right)$。

基准值的选取对快速排序的效率影响较大，我们可以使用随机化算法（随机选取基准值或三数取中）来避免最坏情况。同时，在数据量较小时，可切换为直接插入排序（如 `std::sort` 中的 Introsort 策略）。

## 堆排序

如果有一个关键码的集合 $K = \left\{k_0, k_1, k_2, \cdots, k_{n - 1}\right\}$，把它的所有元素按完全二叉树的顺序存储在一个一维数组中，并满足 $k_i \leqslant k_{2i + 1}$ 且 $k_i \leqslant k_{2i + 2}$，则称为小根堆（若均满足 $\geqslant$ 则称为大根堆）。

> 下面只讨论小根堆。

小根堆有如下性质：

1. 小根堆中任意非根节点的值都不小于其父节点的值。
2. 堆总是一棵完全二叉树（这也是我们能将其紧凑存入一维数组的前提）。
3. 堆以层序遍历的顺序存在数组中；有些文章不使用数组的第 $0$ 个元素、从下标 $1$ 开始存，这里从第 $0$ 个元素开始存。
4. 对于第 $i$ 个元素（$i > 0$），其父节点的索引为 $\left\lfloor\frac{i - 1}{2}\right\rfloor$，左孩子的索引为 $2i + 1$，右孩子的索引为 $2i + 2$。

![20210125144956737](assets/img-008.png)

堆的两个重要操作是向上调整算法和向下调整算法。

向下调整算法：

1. 先设定根节点为当前节点（通过下标获取，标记为 `cur`），比较左右子树的值，找出更小的值，用 `child` 来标记。
2. 比较 `child` 和 `cur` 的值，如果 `child` 比 `cur` 小，则不满足小根堆的规则，需要进行交换。
3. 如果 `child` 不小于 `cur`，满足小根堆的规则，不需要交换，调整结束。
4. 处理完一个节点之后，从当前的 `child` 出发，循环之前的过程。

![20210125150116725](assets/img-009.png)

向下调整的代码：

```cpp
void down(int *arr, int n, int cur) {
    // 左子树
    int child = 2 * cur + 1;
    while (child < n) {
        // 比较左右子树，找到较小值
        if (child + 1 < n && arr[child + 1] < arr[child]) {
            ++child;
            // child 时刻保存较小值的下标
        }
        if (arr[child] < arr[cur]) {
            int tmp = arr[child];
            arr[child] = arr[cur];
            arr[cur] = tmp;

            cur = child;
            child = 2 * cur + 1;
        } else {
            break;
        }
    }
}
```

向上调整算法：

1. 先设定新插入的节点（最后一个叶子节点）为当前节点（标记为 `cur`），找出它的父节点，用 `parent` 来标记。
2. 比较 `parent` 和 `cur` 的值，如果 `cur` 比 `parent` 小，则不满足小根堆的规则，需要进行交换。
3. 如果 `cur` 不小于 `parent`，满足小根堆的规则，不需要交换，调整结束。
4. 处理完一个节点之后，从当前的 `parent` 出发，循环之前的过程。

![20210125151546127](assets/img-010.png)

向上调整的代码：

```cpp
void up(int *arr, int n, int cur) {
    int parent = (cur - 1) / 2;
    while (cur > 0) {
        if (arr[cur] < arr[parent]) {
            int tmp = arr[cur];
            arr[cur] = arr[parent];
            arr[parent] = tmp;

            cur = parent;
            parent = (cur - 1) / 2;
        } else {
            break;
        }
    }
}
```

堆的插入是将数据插入到数组最后，做一次 `up()` 操作；删除堆顶数据时，先将堆顶元素与最后一个元素交换，将有效堆大小减 1，然后对堆顶元素做一次 `down()` 操作。

堆排序就是将数据建堆，然后一一取出堆顶元素，就可以完成排序。

完整代码如下：

```cpp
#include <iostream>

using namespace std;

void down(int *arr, int n, int cur) {
    // 左子树
    int child = 2 * cur + 1;
    while (child < n) {
        // 比较左右子树，找到较小值
        if (child + 1 < n && arr[child + 1] < arr[child]) {
            ++child;
            // child 时刻保存较小值的下标
        }
        if (arr[child] < arr[cur]) {
            int tmp = arr[child];
            arr[child] = arr[cur];
            arr[cur] = tmp;

            cur = child;
            child = 2 * cur + 1;
        } else {
            break;
        }
    }
}

void up(int *arr, int n, int cur) {
    int parent = (cur - 1) / 2;
    while (cur > 0) {
        if (arr[cur] < arr[parent]) {
            int tmp = arr[cur];
            arr[cur] = arr[parent];
            arr[parent] = tmp;

            cur = parent;
            parent = (cur - 1) / 2;
        } else {
            break;
        }
    }
}

void heapify(int arr[], int n) {
    for (int i = n / 2; i >= 0; --i) {
        down(arr, n, i);
    }
}

void heap_sort(int arr[], int n) {
    int end = n - 1;
    while (end > 0) {
        int tmp = arr[0];
        arr[0] = arr[end];
        arr[end] = tmp;

        down(arr, end, 0);
        end--;
    }
}

int main() {
    int arr[] = {3, 5, 3, 0, 8, 6, 1, 5, 8, 6, 2, 4, 9, 4, 7,
                 0, 1, 8, 9, 7, 3, 1, 2, 5, 9, 7, 4, 0, 2, 6};
    int len = (int)(sizeof(arr) / sizeof(*arr));
    heapify(arr, len);
    heap_sort(arr, len);
    for (int i = 0; i < len; i++)
        cout << arr[i] << ' ';
    cout << endl;
    return 0;
}
```

注意：这里使用的是小根堆进行原地排序，所以排序结果是降序的；如果想要升序结果，请使用大根堆、辅助空间或者在排序后反转数组。

显然，堆排序的时间复杂度为 $\mathcal{O}\left(n \log n\right)$。

## 参考

- [Wikipedia | Sorting algorithm](https://en.wikipedia.org/wiki/Sorting_algorithm)
- [维基百科 | 排序算法](https://zh.wikipedia.org/wiki/%E6%8E%92%E5%BA%8F%E7%AE%97%E6%B3%95)
- [[算法总结] 十大排序算法 | vivia](https://zhuanlan.zhihu.com/p/42586566)
- [十大经典排序算法（动图演示）| 一像素 | 博客园](https://www.cnblogs.com/onepixel/articles/7674659.html)
- [十大经典排序算法 | 菜鸟教程](https://www.runoob.com/w3cnote/ten-sorting-algorithm.html)
- [十大经典排序算法动画与解析，看我就够了！（配代码完全版）| GitHub | MisterBooo](https://github.com/MisterBooo/Article)
- [十大经典排序算法整理汇总 | X-lab](http://www.x-lab.info/post/sort-algorithm/)
- [十大经典排序算法详解 | 卢明冬 | 卢明冬的博客](https://lumingdong.cn/detailed-explanation-of-ten-classic-sorting-algorithms.html)
- [C++ 实现计数排序 | 赵延超 | CSDN](https://blog.csdn.net/SoftpaseFar/article/details/103129395)
- 《算法导论》
- 《大话数据结构》
