---
title: "复变函数 - 第4次作业"
slug: "complex/assignment-4"
description: "沿指定曲线的正向计算下列各积分：（1） oint_C dfrac{ mathrm{e}^{z}}{z 2} , mathrm{d}z, C: z 2 1 ；"
publishDate: "2026-11-21"
createdAt: "2026-11-21T00:00:00Z"
tags: ["complex","homework","math"]
series: ["Complex"]
---

# 第四次作业

## 一. 计算题（共11题，68.5分）

### 1.
沿指定曲线的正向计算下列各积分：（1）$\oint_C \dfrac{\mathrm{e}^{z}}{z-2}\,\mathrm{d}z,\ C:|z-2|=1$；

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

一级极点 $z=2$ 在圆内

$$
\oint_C \frac{\mathrm{e}^{z}}{z-2}\,\mathrm{d}z=2\pi\mathrm{i}\,\mathrm{e}^{2}
$$

</details>

### 2.
沿指定曲线的正向计算下列各积分：（3）$\oint_C \dfrac{\mathrm{e}^{\mathrm{i}z}\,\mathrm{d}z}{z^{2}+1},\ C:|z-2\mathrm{i}|=\dfrac{3}{2}$；

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

圆内仅含 $z=\mathrm{i}$，$\mathrm{Res}=\dfrac{\mathrm{e}^{-1}}{2\mathrm{i}}$

$$
\oint_C=\frac{2\pi\mathrm{i}\,\mathrm{e}^{-1}}{2\mathrm{i}}=\frac{\pi}{\mathrm{e}}
$$

</details>

### 3.
沿指定曲线的正向计算下列各积分：（6）$\oint_C z^{3}\cos z\,\mathrm{d}z$，$C$ 为包围 $z=0$ 的闭曲线；

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

被积函数为整函数

$$
\oint_C z^{3}\cos z\,\mathrm{d}z=0
$$

</details>

### 4.
沿指定曲线的正向计算下列各积分：（7）$\oint_C \dfrac{\mathrm{d}z}{\left(z^{2}+1\right)\left(z^{2}+4\right)},\ C:|z|=\dfrac{3}{2}$；

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

圆内仅含 $z=\pm\mathrm{i}$

$$
\mathrm{Res}_{z=\mathrm{i}}=\frac{1}{6\mathrm{i}},\qquad \mathrm{Res}_{z=-\mathrm{i}}=-\frac{1}{6\mathrm{i}}
$$

$$
\oint_C=2\pi\mathrm{i}\left(\frac{1}{6\mathrm{i}}-\frac{1}{6\mathrm{i}}\right)=0
$$

</details>

### 5.
计算下列各积分：（1）$\displaystyle\int_{-\pi\mathrm{i}}^{3\pi\mathrm{i}} \mathrm{e}^{2z}\,\mathrm{d}z$；

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\int_{-\pi\mathrm{i}}^{3\pi\mathrm{i}}\mathrm{e}^{2z}\,\mathrm{d}z=\frac{1}{2}\left(\mathrm{e}^{6\pi\mathrm{i}}-\mathrm{e}^{-2\pi\mathrm{i}}\right)=0
$$

</details>

### 6.
计算下列各积分：（5）$\displaystyle\int_{0}^{\mathrm{i}} (z-1)\,\mathrm{e}^{-z}\,\mathrm{d}z$；

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\int (z-1)\mathrm{e}^{-z}\,\mathrm{d}z=-z\mathrm{e}^{-z}
$$

$$
\int_{0}^{\mathrm{i}}=-z\mathrm{e}^{-z}\Big|_{0}^{\mathrm{i}}=-\mathrm{i}\,\mathrm{e}^{-\mathrm{i}}=-\sin 1-\mathrm{i}\cos 1
$$

</details>

### 7.
计算下列各积分：（2）$\displaystyle\int_{\frac{\pi}{6}\mathrm{i}}^{0} \mathrm{ch}\,3z\,\mathrm{d}z$；

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\int_{\frac{\pi}{6}\mathrm{i}}^{0}\mathrm{ch}\,3z\,\mathrm{d}z=\frac{1}{3}\left[\mathrm{sh}\,3z\right]_{\frac{\pi}{6}\mathrm{i}}^{0}=-\frac{1}{3}\mathrm{sh}\,\frac{\pi\mathrm{i}}{2}=-\frac{\mathrm{i}}{3}
$$

</details>

### 8.
计算下列各积分：（6）$\displaystyle\int_{1}^{\mathrm{i}} \frac{1+\tan z}{\cos^{2}z}\,\mathrm{d}z$（沿 $1$ 到 $\mathrm{i}$ 的直线段）。

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\int\frac{1+\tan z}{\cos^{2}z}\,\mathrm{d}z=\tan z+\frac{1}{2}\tan^{2}z
$$

$$
\int_{1}^{\mathrm{i}}=\left[\tan z+\frac{1}{2}\tan^{2}z\right]_{1}^{\mathrm{i}}=\tan \mathrm{i}+\frac{1}{2}\tan^{2}\mathrm{i}-\tan 1-\frac{1}{2}\tan^{2}1\approx-3.06+0.762\mathrm{i}
$$

</details>

### 9.
计算下列积分：（1）$\oint_C \left( \dfrac{4}{z+1} + \dfrac{3}{z+2\mathrm{i}} \right)\mathrm{d}z$，其中 $C:|z|=4$ 为正向；

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

两极点均在圆内，留数 $4$、$3$

$$
\oint_C=2\pi\mathrm{i}(4+3)=14\pi\mathrm{i}
$$

</details>

### 10.
计算下列积分：（2）$\oint_C \dfrac{2\mathrm{i}}{z^{2}+1}\,\mathrm{d}z$，其中 $C:|z-1|=6$ 为正向；

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

两极点均在圆内，留数 $1$、$-1$

$$
\oint_C=2\pi\mathrm{i}(1-1)=0
$$

</details>

### 11.
设 $C$ 为不经过 $a$ 与 $-a$ 的正向简单闭曲线，$a$ 为不等于零的任何复数。试就 $a$ 与 $-a$ 跟 $C$ 的各种不同位置，计算积分 $\oint_C \dfrac{z}{z^{2}-a^{2}}\,\mathrm{d}z$ 的值。

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

两个一级极点留数都是 $\dfrac{1}{2}$

$$
\oint_C=\begin{cases}0, & a,-a\ \text{均在}\ C\ \text{外}\\[4pt] 2\pi\mathrm{i}, & a,-a\ \text{均在}\ C\ \text{内}\\[4pt] \pi\mathrm{i}, & \text{仅一个在}\ C\ \text{内}\end{cases}
$$

</details>

## 二. 证明题（共4题，25.2分）

### 12.
证明：若 $C$ 为任何不通过点 $z=a$（$a$ 为复常数）的简单闭曲线，则 $\oint_C \dfrac{\mathrm{d}z}{(z-a)^{2}}=0$。

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$a$ 在 $C$ 外时被积函数解析，积分为零。$a$ 在 $C$ 内时变形为圆周 $|z-a|=\rho$

$$
\oint_C\frac{\mathrm{d}z}{(z-a)^{2}}=\int_{0}^{2\pi}\frac{\rho\,\mathrm{i}\,\mathrm{e}^{\mathrm{i}\theta}}{\rho^{2}\mathrm{e}^{2\mathrm{i}\theta}}\,\mathrm{d}\theta=\frac{\mathrm{i}}{\rho}\int_{0}^{2\pi}\mathrm{e}^{-\mathrm{i}\theta}\,\mathrm{d}\theta=0
$$

</details>

### 13.
设 $C_1$ 与 $C_2$ 为相交于 $M,N$ 两点的正向简单闭曲线，它们所围的区域分别为 $B_1$ 与 $B_2$。$B_1$ 与 $B_2$ 的公共部分为 $B$。若 $f(z)$ 在 $B_1\setminus B$ 与 $B_2\setminus B$ 内解析，在 $C_1$ 与 $C_2$ 上也解析，证明：$\oint_{C_1} f(z)\,\mathrm{d}z = \oint_{C_2} f(z)\,\mathrm{d}z$。

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$M,N$ 把两条曲线各分成两段，位于对方内部的两段合成公共边界 $\partial B$

$$
\oint_{C_1} f\,\mathrm{d}z=\oint_{\partial B} f\,\mathrm{d}z=\oint_{C_2} f\,\mathrm{d}z
$$

</details>

### 14.
设 $f(z)$ 与 $g(z)$ 在区域 $D$ 内处处解析，$C$ 为 $D$ 内的任何一条简单闭曲线，它的内部全含于 $D$。如果 $f(z)=g(z)$ 在 $C$ 上所有的点处成立，试证在 $C$ 内所有的点处 $f(z)=g(z)$ 也成立。

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
(f-g)(z_0)=\frac{1}{2\pi\mathrm{i}}\oint_C\frac{f(\zeta)-g(\zeta)}{\zeta-z_0}\,\mathrm{d}\zeta=0
$$

</details>

### 15.
设 $f(z)$ 在区域 $D$ 内解析，$C$ 为 $D$ 内的任意一条正向简单闭曲线，并且其内部全部含于 $D$ 内。证明：对在 $D$ 内但不在 $C$ 上的任意一点 $z_0$，等式 $\oint_C \dfrac{f'(z)}{z-z_0}\mathrm{d}z = \oint_C \dfrac{f(z)}{(z-z_0)^{2}}\mathrm{d}z$ 都成立。

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

两端分别是导函数与高阶导数的柯西公式

$$
\oint_C\frac{f'(z)}{z-z_0}\,\mathrm{d}z=2\pi\mathrm{i}\,f'(z_0)=\oint_C\frac{f(z)}{(z-z_0)^{2}}\,\mathrm{d}z
$$

</details>

## 三. 简答题（共1题，6.3分）

### 16.
设函数 $f(z)$ 在 $0<|z|<1$ 内解析，且沿任何圆周 $C:|z|=r\ (0<r<1)$ 的积分等于零，问 $f(z)$ 是否必须在 $z=0$ 处解析？试举例说明之。

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

不必须。反例 $f(z)=\dfrac{1}{z^{2}}$：在 $0<|z|<1$ 内解析，且

$$
\oint_{|z|=r}\frac{\mathrm{d}z}{z^{2}}=0,\qquad 0<r<1
$$

但 $z=0$ 是二阶极点，不解析。

</details>

