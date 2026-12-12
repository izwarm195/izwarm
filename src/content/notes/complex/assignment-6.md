---
title: "复变函数 - 第6次作业"
slug: "complex/assignment-6"
description: "求下列幂级数的收敛半径: (1) sum limits_{n 1}^{ infty} dfrac{z^{n}}{n^{p}}(p in mathbf{N}_{+}) ;"
publishDate: "2026-12-07"
createdAt: "2026-12-07T00:00:00Z"
tags: ["complex","homework","math"]
series: ["Complex"]
---

# 第六次作业

## 一. 计算题（共7题，49.7分）

### 1.
求下列幂级数的收敛半径: (1) $\sum\limits_{n=1}^{\infty} \dfrac{z^{n}}{n^{p}}(p \in \mathbf{N}_{+})$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

记 $a_n=\dfrac{1}{n^{p}}$，则

$$
R=\lim_{n\to\infty}\left|\frac{a_n}{a_{n+1}}\right|=\lim_{n\to\infty}\left(\frac{n+1}{n}\right)^{p}=1
$$

故收敛半径 $R=1$。

</details>

### 2.
求下列幂级数的收敛半径: (2) $\sum\limits_{n=1}^{\infty} \dfrac{(n!)^{2}}{n^{n}} z^{n}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
R=\lim_{n\to\infty}\frac{(n!)^{2}}{n^{n}}\cdot\frac{(n+1)^{n+1}}{\left[(n+1)!\right]^{2}}
=\lim_{n\to\infty}\frac{(n+1)^{n-1}}{n^{n}}
$$

$$
=\lim_{n\to\infty}\frac{1}{n}\left(1+\frac{1}{n}\right)^{n-1}=0
$$

故 $R=0$，级数仅在 $z=0$ 处收敛。

</details>

### 3.
求下列幂级数的收敛半径: (3) $\sum\limits_{n=0}^{\infty} (1+\mathrm{i})^{n} z^{n}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\lim_{n\to\infty}\sqrt[n]{\left|(1+\mathrm{i})^{n}\right|}=\left|1+\mathrm{i}\right|=\sqrt{2}
$$

故

$$
R=\frac{1}{\sqrt{2}}=\frac{\sqrt{2}}{2}
$$

</details>

### 4.
求下列幂级数的收敛半径: (4) $\sum\limits_{n=1}^{\infty} \mathrm{e}^{\mathrm{i} \frac{\pi}{n}} z^{n}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\left|a_n\right|=\left|\mathrm{e}^{\mathrm{i}\pi/n}\right|=1
$$

故

$$
\lim_{n\to\infty}\sqrt[n]{\left|a_n\right|}=1\ \Rightarrow\ R=1
$$

</details>

### 5.
求下列幂级数的收敛半径: (5) $\sum\limits_{n=1}^{\infty} \operatorname{ch}\left(\dfrac{\mathrm{i}}{n}\right)(z-1)^{n}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\operatorname{ch}\left(\frac{\mathrm{i}}{n}\right)=\cos\frac{1}{n}\ \longrightarrow\ 1
$$

故

$$
\lim_{n\to\infty}\sqrt[n]{\left|a_n\right|}=\lim_{n\to\infty}\left(\cos\frac{1}{n}\right)^{1/n}=1\ \Rightarrow\ R=1
$$

收敛圆为 $\left|z-1\right|<1$。

</details>

### 6.
求下列幂级数的收敛半径: (6) $\sum\limits_{n=1}^{\infty}\left(\dfrac{z}{\ln \mathrm{i} n}\right)^{n}$ .

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
a_n=\frac{1}{\left(\ln \mathrm{i}n\right)^{n}},\qquad
\left|a_n\right|^{1/n}=\frac{1}{\left|\ln \mathrm{i}n\right|}=\frac{1}{\sqrt{\left(\ln n\right)^{2}+\left(\frac{\pi}{2}\right)^{2}}}\ \longrightarrow\ 0
$$

故 $R=+\infty$，级数在全平面绝对收敛。

</details>

### 7.
求下列各函数在指定点 $z_0$ 处的泰勒展开式,并确定它们的收敛半径: $\text{(1) } \frac{z-1}{z+1}, z_0=1;$

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\frac{z-1}{z+1}=\frac{z-1}{2+(z-1)}=\frac{1}{2}(z-1)\cdot\frac{1}{1+\frac{z-1}{2}}
$$

$$
=\sum_{n=1}^{\infty}(-1)^{n-1}\frac{(z-1)^{n}}{2^{n}},\qquad \left|z-1\right|<2
$$

奇点 $z=-1$ 到 $z_0=1$ 的距离为 $2$，故 $R=2$。

</details>

## 二. 简答题（共6题，43.1分）

### 8.
求下列各函数在指定点 $z_0$ 处的泰勒展开式,并确定它们的收敛半径: $\text{(2) } \frac{z}{(z+1)(z+2)}, z_0=2;$

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

先作分项分式

$$
\frac{z}{(z+1)(z+2)}=-\frac{1}{z+1}+\frac{2}{z+2}
$$

令 $z-2=w$，则 $z+1=3+w,\ z+2=4+w$

$$
=-\frac{1}{3}\cdot\frac{1}{1+\frac{w}{3}}+\frac{1}{2}\cdot\frac{1}{1+\frac{w}{4}}
$$

$$
=\sum_{n=0}^{\infty}(-1)^{n}\left(\frac{2}{4^{n+1}}-\frac{1}{3^{n+1}}\right)(z-2)^{n},\qquad \left|z-2\right|<3
$$

奇点 $z=-1$ 到 $z_0=2$ 的距离为 $3$，故 $R=3$。

</details>

### 9.
求下列各函数在指定点 $z_0$ 处的泰勒展开式,并确定它们的收敛半径: $\text{(3) } \frac{1}{z^2}, z_0=-1;$

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

令 $z+1=w$，则 $z=w-1$

$$
\frac{1}{z^{2}}=\frac{1}{\left(w-1\right)^{2}}=\frac{1}{\left(1-w\right)^{2}}=\sum_{n=0}^{\infty}(n+1)w^{n}
$$

$$
=\sum_{n=0}^{\infty}(n+1)(z+1)^{n},\qquad \left|z+1\right|<1
$$

奇点 $z=0$ 到 $z_0=-1$ 的距离为 $1$，故 $R=1$。

</details>

### 10.
求下列各函数在指定点 $z_0$ 处的泰勒展开式,并确定它们的收敛半径: $\text{(4) } \frac{1}{4-3z}, z_0=1+\mathrm{i};$

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

令 $w=z-1-\mathrm{i}$，则 $z=w+1+\mathrm{i}$

$$
4-3z=1-3\mathrm{i}-3w=(1-3\mathrm{i})\left(1-\frac{3w}{1-3\mathrm{i}}\right)
$$

$$
\frac{1}{4-3z}=\frac{1}{1-3\mathrm{i}}\sum_{n=0}^{\infty}\left(\frac{3}{1-3\mathrm{i}}\right)^{n}w^{n}
=\sum_{n=0}^{\infty}\frac{3^{n}}{\left(1-3\mathrm{i}\right)^{n+1}}\left(z-1-\mathrm{i}\right)^{n}
$$

奇点 $z=\dfrac{4}{3}$ 到 $z_0=1+\mathrm{i}$ 的距离为

$$
\left|\frac{4}{3}-1-\mathrm{i}\right|=\left|\frac{1}{3}-\mathrm{i}\right|=\frac{\sqrt{10}}{3}
$$

故 $R=\dfrac{\sqrt{10}}{3}$。

</details>

### 11.
求下列各函数在指定点 $z_0$ 处的泰勒展开式,并确定它们的收敛半径: $\text{(5) } \tan z, z_0=\frac{\pi}{4};$

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

令 $w=z-\dfrac{\pi}{4}$，$f(w)=\tan\left(\dfrac{\pi}{4}+w\right)$，则

$$
f(0)=1,\quad f'(0)=\sec^{2}\frac{\pi}{4}=2,\quad f''(0)=2\sec^{2}\frac{\pi}{4}\tan\frac{\pi}{4}=4,\quad f'''(0)=16
$$

$$
\tan z=1+2\left(z-\frac{\pi}{4}\right)+2\left(z-\frac{\pi}{4}\right)^{2}+\frac{8}{3}\left(z-\frac{\pi}{4}\right)^{3}+\cdots
$$

最近的奇点 $z=\dfrac{\pi}{2}$ 到 $z_0=\dfrac{\pi}{4}$ 的距离为 $\dfrac{\pi}{4}$，故 $R=\dfrac{\pi}{4}$。

</details>

### 12.
求下列各函数在指定点 $z_0$ 处的泰勒展开式,并确定它们的收敛半径: $\text{(6) } \arctan z, z_0=0.$

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
(\arctan z)'=\frac{1}{1+z^{2}}=\sum_{n=0}^{\infty}(-1)^{n}z^{2n},\qquad \left|z\right|<1
$$

逐项积分得

$$
\arctan z=\sum_{n=0}^{\infty}(-1)^{n}\frac{z^{2n+1}}{2n+1}
=z-\frac{z^{3}}{3}+\frac{z^{5}}{5}-\cdots
$$

奇点 $z=\pm\mathrm{i}$ 到 $z_0=0$ 的距离为 $1$，故 $R=1$。

</details>

### 13.
下列推理是否正确? 并说明理由. 用长除法得 $\frac{z}{1-z} = z+z^2+z^3+z^4+\cdots,$ $\frac{z}{z-1} = 1+\frac{1}{z}+\frac{1}{z^2}+\frac{1}{z^3}+\cdots.$ 因为 $\frac{z}{1-z} + \frac{z}{z-1} = 0,$ 所以 $\cdots + \frac{1}{z^3} + \frac{1}{z^2} + \frac{1}{z} + 1 + z + z^2 + z^3 + z^4 + \cdots = 0.$

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

不正确。两个展开式的收敛域没有公共部分，不能相加。

$$
\frac{z}{1-z}=\sum_{n=1}^{\infty}z^{n},\qquad \left|z\right|<1
$$

$$
\frac{z}{z-1}=\frac{1}{1-\frac{1}{z}}=\sum_{n=0}^{\infty}\frac{1}{z^{n}},\qquad \left|z\right|>1
$$

前者要求 $\left|z\right|<1$，后者要求 $\left|z\right|>1$，二者不能同时成立，故不存在使两级数都收敛的点，逐项相加运算无效。

</details>

## 三. 证明题（共1题，7.2分）

### 14.
证明不等式: $|\mathrm{e}^z - 1| \leqslant \mathrm{e}^{|z|} - 1 \leqslant |z|\, \mathrm{e}^{|z|}, z \in \mathbf{C}$ . (提示:利用 $\mathrm{e}^z$ 在 $z=0$ 处的泰勒展开式.)

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

由 $\mathrm{e}^{z}$ 在 $z=0$ 处的展开式

$$
\mathrm{e}^{z}-1=\sum_{n=1}^{\infty}\frac{z^{n}}{n!}
$$

取模并用三角不等式

$$
\left|\mathrm{e}^{z}-1\right|\leqslant\sum_{n=1}^{\infty}\frac{\left|z\right|^{n}}{n!}=\mathrm{e}^{\left|z\right|}-1
$$

又因 $\dfrac{1}{n!}\leqslant\dfrac{1}{(n-1)!}$，故

$$
\mathrm{e}^{\left|z\right|}-1=\sum_{n=1}^{\infty}\frac{\left|z\right|^{n}}{n!}\leqslant\sum_{n=1}^{\infty}\frac{\left|z\right|^{n}}{(n-1)!}=\left|z\right|\sum_{n=1}^{\infty}\frac{\left|z\right|^{n-1}}{(n-1)!}=\left|z\right|\mathrm{e}^{\left|z\right|}
$$

综上

$$
\left|\mathrm{e}^{z}-1\right|\leqslant\mathrm{e}^{\left|z\right|}-1\leqslant\left|z\right|\mathrm{e}^{\left|z\right|}
$$

证毕。

</details>

