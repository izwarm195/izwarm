---
title: "第四章 复变函数项级数 核心题型"
slug: "complex/core-problems/ch4"
description: "题 1 讨论 displaystyle sum_{n 0}^{ infty} Big( frac{1+ mathrm{i}}{2} Big)^n 。"
publishDate: "2026-11-05"
createdAt: "2026-11-05T00:00:00Z"
tags: ["complex","complex-problem"]
series: ["Complex","复变函数核心题型汇总"]
---

# 第四章 复变函数项级数 核心题型

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**说明**
> - 每型 2 题，仿教材例 4.1 – 例 4.9
> - 解答先交代所用结论成立的条件，再列式计算
> - 常用：$\dfrac{1}{1-w}=\sum w^n\ (|w|<1)$，$\dfrac{1}{(1+w)^2}=\sum(-1)^n(n+1)w^n$

## 题型 1 ｜等比级数 $\sum\alpha^n$（例 4.1）

**题 1** 讨论 $\displaystyle\sum_{n=0}^{\infty}\Big(\frac{1+\mathrm{i}}{2}\Big)^n$。

解：这是公比 $\alpha=\dfrac{1+\mathrm{i}}{2}$ 的等比级数，$\left|\alpha\right|=\dfrac{\sqrt2}{2}<1$，故绝对收敛，且
$$
\sum_{n=0}^{\infty}\alpha^n=\frac{1}{1-\alpha}=\frac{2}{1-\mathrm{i}}=1+\mathrm{i}.
$$

**题 2** 讨论 $\displaystyle\sum_{n=0}^{\infty}(1+\mathrm{i})^n$。

解：$\left|\alpha\right|=\sqrt2>1$，故 $\left|\alpha\right|^n\to+\infty$，通项不趋于零。由收敛的必要条件知级数发散。

## 题型 2 ｜判敛散、绝对、条件收敛（例 4.2）

**题 1** $\displaystyle\sum_{n=1}^{\infty}\Big(\frac1n+\frac{\mathrm{i}}{n^2}\Big)$

解：复数级数收敛当且仅当实部、虚部级数同时收敛。实部 $\sum\dfrac1n$ 发散，故原级数发散。

**题 2** $\displaystyle\sum_{n=1}^{\infty}\Big[\frac{(-1)^n}{n}+\frac{\mathrm{i}}{2^n}\Big]$

解：实部 $\sum\dfrac{(-1)^n}{n}$ 收敛，虚部 $\sum\dfrac{1}{2^n}$ 收敛，故级数收敛。又
$$
\left|\frac{(-1)^n}{n}+\frac{\mathrm{i}}{2^n}\right|\geqslant\frac1n,\qquad \sum_{n=1}^{\infty}\frac1n\ \text{发散},
$$
故级数不绝对收敛，为条件收敛。

## 题型 3 ｜收敛半径与收敛圆（例 4.4）

**题 1** 求 $\displaystyle\sum_{n=0}^{\infty}\frac{z^{2n}}{2^n}$ 的收敛半径。

解：级数缺 $z$ 的奇次项，比值法不适用，须换元。令 $w=z^2$，则 $\sum\dfrac{w^n}{2^n}$ 的收敛半径为 $2$，即 $\left|z\right|^2<2$，故
$$
R=\sqrt2.
$$

**题 2** 求 $\displaystyle\sum_{n=1}^{\infty}\frac{(z-1)^n}{n^2}$ 的收敛半径，并讨论收敛圆上敛散性。

解：系数 $c_n=\dfrac{1}{n^2}$，由比值法
$$
\lambda=\lim_{n\to\infty}\left|\frac{c_{n+1}}{c_n}\right|=\lim_{n\to\infty}\frac{n^2}{(n+1)^2}=1,\qquad R=\frac{1}{\lambda}=1,
$$
收敛圆为 $\left|z-1\right|=1$。在圆上 $\sum\dfrac{\left|z-1\right|^n}{n^2}=\sum\dfrac{1}{n^2}$ 收敛，故级数在收敛圆上处处绝对收敛。

## 题型 4 ｜$\dfrac{1}{z-b}$ 展成 $z-a$ 的幂级数（例 4.5）

**题 1** 将 $\dfrac{1}{z-3}$ 展成 $z-1$ 的幂级数。

解：把分母化为 $1-w$ 的形式，$w=\dfrac{z-1}{2}$，由 $|w|<1$ 得
$$
\frac{1}{z-3}=\frac{1}{(z-1)-2}=-\frac12\cdot\frac{1}{1-\frac{z-1}{2}}=-\sum_{n=0}^{\infty}\frac{(z-1)^n}{2^{n+1}},\qquad \left|z-1\right|<2.
$$

**题 2** 将 $\dfrac{1}{z+2}$ 展成 $z-1$ 的幂级数。

解：取 $w=-\dfrac{z-1}{3}$，$|w|<1$，则
$$
\frac{1}{z+2}=\frac{1}{(z-1)+3}=\frac13\cdot\frac{1}{1+\frac{z-1}{3}}=\sum_{n=0}^{\infty}\frac{(-1)^n}{3^{n+1}}(z-1)^n,\qquad \left|z-1\right|<3.
$$

## 题型 5 ｜泰勒展开（例 4.6）

**题 1** $f(z)=\dfrac{1}{2-3z+z^2}$ 在 $z_0=0$ 展开，指收敛半径。

解：奇点为 $z=1,2$，到 $0$ 的最近距离为 $1$，故 $R=1$。由部分分式
$$
f=\frac{1}{(1-z)(2-z)}=\frac{1}{1-z}-\frac{1}{2-z},
$$
得
$$
f=\sum_{n=0}^{\infty}z^n-\frac12\sum_{n=0}^{\infty}\left(\frac z2\right)^n=\sum_{n=0}^{\infty}\left(1-\frac{1}{2^{n+1}}\right)z^n,\qquad \left|z\right|<1.
$$

**题 2** $f(z)=\dfrac{1}{z^2}$ 在 $z_0=2$ 展开，指收敛半径。

解：唯一奇点为 $z=0$，到 $2$ 的距离为 $2$，故 $R=2$。由
$$
\frac1z=\frac12\cdot\frac{1}{1+\frac{z-2}{2}}=\sum_{n=0}^{\infty}\frac{(-1)^n(z-2)^n}{2^{n+1}},\qquad \left|z-2\right|<2,
$$
逐项求导并取负，得
$$
\frac{1}{z^2}=\sum_{n=0}^{\infty}\frac{(-1)^n(n+1)}{2^{n+2}}(z-2)^n.
$$

## 题型 6 ｜在 $0<|z|<+\infty$ 内洛朗展开（例 4.7）

**题 1** $f(z)=\dfrac{\sin z}{z^3}$

解：$z=0$ 为可去奇点，展开域为 $0<\left|z\right|<\infty$。由 $\sin z$ 的展开式
$$
f=\frac{1}{z^2}\left(z-\frac{z^3}{3!}+\frac{z^5}{5!}-\cdots\right)=\frac{1}{z^2}-\frac16+\frac{z^2}{120}-\cdots.
$$

**题 2** $f(z)=\dfrac{\mathrm{e}^z-1-z}{z^4}$

解：分子在 $0$ 处为二级零点，故 $z=0$ 为二级极点。由 $\mathrm{e}^z$ 的展开式
$$
f=\frac{1}{z^4}\left(\frac{z^2}{2!}+\frac{z^3}{3!}+\frac{z^4}{4!}+\cdots\right)=\frac{1}{2z^2}+\frac{1}{6z}+\frac{1}{24}+\frac{z}{120}+\cdots.
$$

## 题型 7 ｜同一函数在不同圆环域展开（例 4.8）

**题 1** $f(z)=\dfrac{1}{(z-1)(z-3)}$ 在 $0<|z|<1$、$1<|z|<3$、$3<|z|<\infty$ 内展开。

解：奇点 $z=1,3$ 把平面分成三个以 $0$ 为心的环域，$f$ 在各环域内解析。由部分分式
$$
f=\frac12\left(\frac{1}{z-3}-\frac{1}{z-1}\right).
$$

在 $0<\left|z\right|<1$ 内，$\dfrac{1}{z-3}=-\sum\dfrac{z^n}{3^{n+1}}$，$\dfrac{1}{z-1}=-\sum z^n$，故
$$
f=\frac12\sum_{n=0}^{\infty}\left(1-\frac{1}{3^{n+1}}\right)z^n.
$$

在 $1<\left|z\right|<3$ 内，$\dfrac{1}{z-3}=-\sum\dfrac{z^n}{3^{n+1}}$，而 $\dfrac{1}{z-1}=\sum\dfrac{1}{z^{n+1}}$，故
$$
f=-\frac12\sum_{n=0}^{\infty}\frac{z^n}{3^{n+1}}-\frac12\sum_{n=0}^{\infty}\frac{1}{z^{n+1}}.
$$

在 $3<\left|z\right|<\infty$ 内，$\dfrac{1}{z-3}=\sum\dfrac{3^n}{z^{n+1}}$，$\dfrac{1}{z-1}=\sum\dfrac{1}{z^{n+1}}$，故
$$
f=\frac12\sum_{n=0}^{\infty}\frac{3^n-1}{z^{n+1}}.
$$

**题 2** $f(z)=\dfrac{1}{z(z-2)}$ 在 $0<|z|<2$、$2<|z|<\infty$ 内展开。

解：奇点为 $z=0,2$，由
$$
f=\frac12\left(\frac{1}{z-2}-\frac1z\right).
$$

在 $0<\left|z\right|<2$ 内，$\dfrac{1}{z-2}=-\sum\dfrac{z^n}{2^{n+1}}$，故
$$
f=-\frac{1}{2z}-\sum_{n=0}^{\infty}\frac{z^n}{2^{n+2}}.
$$

在 $2<\left|z\right|<\infty$ 内，$\dfrac{1}{z-2}=\sum\dfrac{2^n}{z^{n+1}}$，故
$$
f=-\frac{1}{2z}+\sum_{n=0}^{\infty}\frac{2^{n-1}}{z^{n+1}}.
$$

## 题型 8 ｜以奇点为中心的洛朗展开（例 4.9）

**题 1** $f(z)=\dfrac{1}{z(z-1)^2}$ 在 $0<|z-1|<1$ 内展开。

解：令 $w=z-1$，展开域化为 $0<\left|w\right|<1$。由
$$
f=\frac{1}{w^2}\cdot\frac{1}{1+w}=\frac{1}{w^2}\sum_{n=0}^{\infty}(-1)^nw^n,
$$
得
$$
f=\frac{1}{(z-1)^2}-\frac{1}{z-1}+1-(z-1)+(z-1)^2-\cdots.
$$

**题 2** 同上函数在 $1<|z-1|<\infty$ 内展开。

解：仍令 $w=z-1$，此时 $1<\left|w\right|<\infty$，须按 $\dfrac1w$ 展开：
$$
\frac{1}{1+w}=\frac1w\cdot\frac{1}{1+\frac1w}=\sum_{n=0}^{\infty}\frac{(-1)^n}{w^{n+1}}.
$$
故
$$
f=\sum_{n=0}^{\infty}\frac{(-1)^n}{(z-1)^{n+3}}=-\frac{1}{(z-1)^3}+\frac{1}{(z-1)^4}-\cdots.
$$

