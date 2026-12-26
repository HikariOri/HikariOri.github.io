---
id: math-foundations
title: 数学基础
subtitle: Foundations of Mathematics
author: Yao Jie
date: 2026-12-23
updated: 2026-12-26
tags:
  - 数学
  - 数学基础
  - 集合论
  - 数理逻辑
  - 范畴论
summary: 从符号、量词和证明方法出发，研究集合、关系、映射与无穷，逐层构造从自然数到复数的数系，讨论形式证明的能力与限制，最后用范畴、函子和泛性质比较不同数学结构。
bibliography: references.bib
parts:
  - 00-mathematical-language
  - 01-set-theory
  - 02-number-systems
  - 03-mathematical-logic
  - 04-structures-and-categories
appendices:
  - appendix-set-structures.md
---

# 数学基础

同一条数学规律，算出几个例子、说清它对谁成立、给出完整证明，是三件不同的事。本卷从前几个正奇数的和开始，逐步练习这三件事。

**初读**可先学「数学语言与证明方法」，再进入「集合论」，学习集合运算、关系、映射和无穷。第三篇「数系及其构造」用这些工具解释怎样从自然数一步步得到复数。

**想了解证明的能力与限制**，可读第四篇「数理逻辑与证明论」。先比较 [语法树](chapters/ch-logic-syntax.html#fig-logic-syntax) 和 [证明树](chapters/ch-logic-proofs.html#fig-logic-derivation)，再看看 [两种完备性](chapters/ch-logic-incompleteness.html#sec-logic-two-completenesses) 分别回答什么问题。

**想比较不同数学结构**，可从第五篇的 [保持结构的映射](chapters/ch-cat-maps.html) 入手。沿着出勤名单的例子读到 [自然变换](chapters/ch-cat-functors.html#sec-cat-natural)，再用 [积的泛性质](chapters/ch-cat-universal.html#sec-cat-product) 解释怎样把两张表合在一起。

**衔接分析学与概率论**时，可在附录比较不同 [集合族的封闭性](chapters/ch-sets-algebras.html#sec-sets-closure-guide)，再读 [《分析学》中的可测空间](../math-analysis/chapters/ch-mt-foundations.html#sec-mt-measurable-spaces)。

**按需查阅**时，若卡在极限定义中的量词顺序，可从 [读懂数列极限中的三个量词](chapters/ch-lang-quantifiers.html#sec-lang-epsilon) 读起。若需要区分逆函数与原像，可直接看 [像与原像](chapters/ch-sets-functions-families.html#sec-sets-images)。
