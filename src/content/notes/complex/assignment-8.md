---
title: "复变函数 - 第8次作业"
slug: "complex/assignment-8"
description: "下列函数有些什么奇点?如果是极点，指出它的级数： (1) displaystyle frac{1}{z(z^2+1)^2} ;"
publishDate: "2026-12-19"
createdAt: "2026-12-19T00:00:00Z"
tags: ["complex","homework","math"]
series: ["Complex"]
---

# 第八次作业

## 一. 简答题（共20题，100分）

### 1.
下列函数有些什么奇点?如果是极点，指出它的级数： (1) $\displaystyle \frac{1}{z(z^2+1)^2}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
f(z)=\frac{1}{z(z^{2}+1)^{2}}=\frac{1}{z(z-\mathrm{i})^{2}(z+\mathrm{i})^{2}}
$$

有限奇点为 $z=0$ 与 $z=\pm\mathrm{i}$：

$$
z=0:\ \text{一级极点};\qquad z=\pm\mathrm{i}:\ \text{二级极点}
$$

另外 $z=\infty$ 为可去奇点（五级零点）。

</details>

### 2.
下列函数有些什么奇点?如果是极点，指出它的级数： (2) $\displaystyle \frac{\sin z}{z^3}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\frac{\sin z}{z^{3}}=\frac{z-\dfrac{z^{3}}{3!}+\dfrac{z^{5}}{5!}-\cdots}{z^{3}}=\frac{1}{z^{2}}-\frac{1}{6}+\frac{z^{2}}{120}-\cdots
$$

故 $z=0$ 为二级极点；$z=\infty$ 为本性奇点。

</details>

### 3.
下列函数有些什么奇点?如果是极点，指出它的级数： (3) $\displaystyle \frac{1}{z^3-z^2-z+1}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
z^{3}-z^{2}-z+1=(z-1)^{2}(z+1)
$$

故 $z=1$ 为二级极点，$z=-1$ 为一级极点；$z=\infty$ 为可去奇点（三级零点）。

</details>

### 4.
下列函数有些什么奇点?如果是极点，指出它的级数： (4) $\displaystyle \frac{\ln(z+1)}{z}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\frac{\ln(z+1)}{z}=\frac{z-\dfrac{z^{2}}{2}+\dfrac{z^{3}}{3}-\cdots}{z}=1-\frac{z}{2}+\frac{z^{2}}{3}-\cdots
$$

$z=0$ 为可去奇点；$z=-1$ 为对数分支点（非孤立奇点，不是极点）。

</details>

### 5.
下列函数有些什么奇点?如果是极点，指出它的级数： (5) $\displaystyle \frac{z}{(1+z^2)(1+\mathrm{e}^{\pi z})}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
1+z^{2}=0\Rightarrow z=\pm\mathrm{i};\qquad 1+\mathrm{e}^{\pi z}=0\Rightarrow \mathrm{e}^{\pi z}=-1\Rightarrow z=(2k+1)\mathrm{i}\ (k\in\mathbb{Z})
$$

$z=\pm\mathrm{i}$ 时，两因子各提供一阶零点，合为二阶零点，故 $\pm\mathrm{i}$ 为二级极点；

$z=(2k+1)\mathrm{i}$ 且 $k\neq0,-1$ 时，仅 $1+\mathrm{e}^{\pi z}$ 为零且为一阶零点，故为一阶极点。

$z=\infty$ 为非孤立奇点（极点在无穷远处聚）。

</details>

### 6.
下列函数有些什么奇点?如果是极点，指出它的级数： (6) $\displaystyle \frac{1}{\mathrm{e}^{z-1}}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\frac{1}{\mathrm{e}^{z-1}}=\mathrm{e}^{1-z}
$$

在有限平面上处处解析，无有限奇点；$z=\infty$ 为本性奇点。

</details>

### 7.
下列函数有些什么奇点?如果是极点，指出它的级数： (8) $\displaystyle \frac{z^{2n}}{1+z^n}$ （ $n$ 为正整数）;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
1+z^{n}=0\Rightarrow z^{n}=-1
$$

有 $n$ 个根 $z_k=\mathrm{e}^{\mathrm{i}(2k+1)\pi/n}\ (k=0,1,\dots,n-1)$，均为一阶零点，且分子 $z_k^{2n}=1\neq0$，故 $z_k$ 均为一级极点；$z=\infty$ 为 $n$ 级极点。

</details>

### 8.
下列函数有些什么奇点?如果是极点，指出它的级数： (7) $\displaystyle \frac{1}{z^2(\mathrm{e}^z-1)}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\mathrm{e}^{z}-1=0\Rightarrow z=2k\pi\mathrm{i}\quad(k\in\mathbb{Z})
$$

$z=0$ 时 $\mathrm{e}^{z}-1\sim z$，分母 $z^{2}(\mathrm{e}^{z}-1)\sim z^{3}$，故 $z=0$ 为三级极点；

$z=2k\pi\mathrm{i}\ (k\neq0)$ 时 $\mathrm{e}^{z}-1$ 为一阶零点而 $z^{2}\neq0$，故为一阶极点；$z=\infty$ 为非孤立奇点。

</details>

### 9.
下列函数有些什么奇点?如果是极点，指出它的级数： (9) $\displaystyle \frac{1}{\sin z^2}$ .

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\sin z^{2}=0\Rightarrow z^{2}=k\pi\quad(k\in\mathbb{Z})\Rightarrow z=\pm\sqrt{k\pi}
$$

$k=0$ 即 $z=0$：$\sin z^{2}\sim z^{2}$，故 $z=0$ 为二级极点；

$k\neq0$ 时，$z=\pm\sqrt{k\pi}$（$k>0$ 取实根，$k<0$ 取虚根）处 $\dfrac{\mathrm{d}}{\mathrm{d}z}\sin z^{2}=2z\cos z^{2}\neq0$，为一阶零点，故均为一级极点；$z=\infty$ 为非孤立奇点。

</details>

### 10.
求证:如果 $z_0$ 是 $f(z)$ 的 $m(m>1)$ 级零点,那么 $z_0$ 是 $f'(z)$ 的 $m-1$ 级零点.

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

因 $z_0$ 是 $f$ 的 $m$ 级零点，可写

$$
f(z)=(z-z_0)^{m}g(z),\qquad g(z_0)\neq0,
$$

其中 $g$ 在 $z_0$ 解析。求导得

$$
f'(z)=m(z-z_0)^{m-1}g(z)+(z-z_0)^{m}g'(z)=(z-z_0)^{m-1}\bigl[mg(z)+(z-z_0)g'(z)\bigr].
$$

方括号在 $z_0$ 处等于 $m g(z_0)\neq0$，故 $f'$ 在 $z_0$ 处恰有 $m-1$ 级零点。

</details>

### 11.
如果 $f(z)$ 和 $g(z)$ 是以 $z_0$ 为零点的两个不恒等于零的解析函数,那么 $\lim_{z\to z_0}\frac{f(z)}{g(z)}=\lim_{z\to z_0}\frac{f'(z)}{g'(z)}\quad (\text{或两端均为}\infty).$

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

设 $f,g$ 在 $z_0$ 的零点级数分别为 $m,n\ge1$，则

$$
f(z)=a_m(z-z_0)^{m}+O\bigl((z-z_0)^{m+1}\bigr),\quad
g(z)=b_n(z-z_0)^{n}+O\bigl((z-z_0)^{n+1}\bigr),\quad a_m,b_n\neq0.
$$

于是

$$
\frac{f(z)}{g(z)}\sim\frac{a_m}{b_n}(z-z_0)^{m-n},\qquad
\frac{f'(z)}{g'(z)}\sim\frac{m a_m}{n b_n}(z-z_0)^{m-n}.
$$

若 $m>n$，两端均趋于 $0$；若 $m<n$，两端均趋于 $\infty$；若 $m=n$，两端均趋于 $a_m/b_m$。故结论成立。

</details>

### 12.
设函数 $\varphi(z)$ 与 $\psi(z)$ 分别以 $z=a$ 为 $m$ 级与 $n$ 级极点,试讨论下列三个函数： 1. $\varphi(z)\psi(z)$ ; 2. $\displaystyle \frac{\varphi(z)}{\psi(z)}$ ; 3. $\varphi(z)+\psi(z)$ 在 $z=a$ 处各有什么性质?

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

记 $\varphi(z)=(z-a)^{-m}f(z)$，$\psi(z)=(z-a)^{-n}g(z)$，其中 $f,g$ 在 $a$ 解析且 $f(a),g(a)\neq0$。

(1) $\varphi\psi=(z-a)^{-(m+n)}f g$，故 $a$ 为 $m+n$ 级极点。

(2) $\dfrac{\varphi}{\psi}=(z-a)^{n-m}\dfrac{f}{g}$。当 $m>n$ 时为 $m-n$ 级极点；当 $m=n$ 时为可去奇点（极限为 $f(a)/g(a)\neq0$）；当 $m<n$ 时为 $n-m$ 级零点。

(3) $\varphi+\psi=(z-a)^{-\max(m,n)}[\cdots]$。当 $m\neq n$ 时为 $\max(m,n)$ 级极点；当 $m=n$ 时

$$
\varphi+\psi=(z-a)^{-m}[f(z)+g(z)],
$$

若 $f(a)+g(a)\neq0$ 则为 $m$ 级极点；若 $f(a)+g(a)=0$，设 $f+g$ 在 $a$ 有 $k$ 级零点，则当 $k<m$ 时为 $m-k$ 级极点，当 $k\ge m$ 时为可去奇点或零点。

</details>

### 13.
函数 $f(z)=\displaystyle \frac{1}{z(z-1)^2}$ 在 $z=1$ 处有一个二级极点,这个函数又有下列洛朗展开式： $\frac{1}{z(z-1)^2}=\cdots+\frac{1}{(z-1)^5}-\frac{1}{(z-1)^4}+\frac{1}{(z-1)^3},\ |z-1|>1,$ 所以 $z=1$ 又是 $f(z)$ 的本性奇点；又其中不含 $(z-1)^{-1}$ 幂，因此 $\operatorname{Res}[f(z),1]=0$ . 这些说法对吗?

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

这些说法不对。

首先，$z=1$ 确实是二级极点。所给展开式

$$
\frac{1}{z(z-1)^{2}}=\cdots+\frac{1}{(z-1)^{5}}-\frac{1}{(z-1)^{4}}+\frac{1}{(z-1)^{3}}
$$

是在 $|z-1|>1$ 内成立的，不是在 $z=1$ 的去心邻域 $0<|z-1|<1$ 内成立，因此不能由它判断 $z=1$ 是本性奇点。

令 $w=z-1$，在 $0<|w|<1$ 内

$$
\frac{1}{z(z-1)^{2}}=\frac{1}{(1+w)w^{2}}=\frac{1}{w^{2}}(1-w+w^{2}-\cdots)=\frac{1}{w^{2}}-\frac{1}{w}+1-\cdots
$$

故 $z=1$ 是二级极点，且 $\operatorname{Res}[f(z),1]=-1$（不是 $0$）。

所给外层展开中不含 $(z-1)^{-1}$ 项，只能说明在 $|z-1|>1$ 的圆环域内这一项系数为零，与 $z=1$ 处的留数无关。

</details>

### 14.
求下列各函数 $f(z)$ 在有限奇点处的留数： (1) $\dfrac{z+1}{z^2-2z}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
f(z)=\frac{z+1}{z(z-2)}
$$

有限奇点为 $z=0$、$z=2$，均为一阶极点：

$$
\operatorname{Res}(f,0)=\lim_{z\to0}z f(z)=\frac{1}{-2}=-\frac12,\qquad
\operatorname{Res}(f,2)=\lim_{z\to2}(z-2)f(z)=\frac{3}{2}.
$$

</details>

### 15.
求下列各函数 $f(z)$ 在有限奇点处的留数： (2) $\dfrac{1-\mathrm{e}^{2z}}{z^4}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\frac{1-\mathrm{e}^{2z}}{z^{4}}=-\frac{2}{z^{3}}-\frac{2}{z^{2}}-\frac{4}{3z}-\frac{2}{3}-\cdots
$$

有限奇点只有 $z=0$，为三级极点，且

$$
\operatorname{Res}(f,0)=-\frac{4}{3}.
$$

</details>

### 16.
求下列各函数 $f(z)$ 在有限奇点处的留数： (3) $\dfrac{1+z^4}{(z^2+1)^3}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

有限奇点为 $z=\pm\mathrm{i}$，均为三级极点。由三阶极点留数公式

$$
\operatorname{Res}(f,\mathrm{i})=\frac{1}{2!}\left.\frac{\mathrm{d}^{2}}{\mathrm{d}z^{2}}
\left[\frac{1+z^{4}}{(z+\mathrm{i})^{3}}\right]\right|_{z=\mathrm{i}}=-\frac{3\mathrm{i}}{8},
$$

再由 $f(\bar z)=\overline{f(z)}$ 得

$$
\operatorname{Res}(f,-\mathrm{i})=\frac{3\mathrm{i}}{8}.
$$

</details>

### 17.
求下列各函数 $f(z)$ 在有限奇点处的留数： (4) $\dfrac{z}{\cos z}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

有限奇点为 $\cos z=0$ 的根

$$
z_k=\frac{(2k+1)\pi}{2}\quad(k\in\mathbb{Z}),
$$

均为一阶极点。因为 $\sin z_k=(-1)^{k}$，故

$$
\operatorname{Res}(f,z_k)=\frac{z_k}{(\cos z)'|_{z_k}}=\frac{z_k}{-\sin z_k}=(-1)^{k+1}z_k=(-1)^{k+1}\frac{(2k+1)\pi}{2}.
$$

</details>

### 18.
求下列各函数 $f(z)$ 在有限奇点处的留数： (5) $\cos\dfrac{1}{1-z}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

有限奇点只有 $z=1$。在 $0<|z-1|<\infty$ 内

$$
\cos\frac{1}{1-z}=\cos\frac{1}{z-1}=\sum_{n=0}^{\infty}\frac{(-1)^{n}}{(2n)!}\frac{1}{(z-1)^{2n}}
$$

展开含无穷多个负幂项，故 $z=1$ 为本性奇点；展开中不含 $(z-1)^{-1}$ 项，故

$$
\operatorname{Res}(f,1)=0.
$$

</details>

### 19.
求下列各函数 $f(z)$ 在有限奇点处的留数： (6) $z^2\sin\dfrac{1}{z}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

有限奇点只有 $z=0$。在 $0<|z|<\infty$ 内

$$
z^{2}\sin\frac{1}{z}=z^{2}\sum_{n=0}^{\infty}\frac{(-1)^{n}}{(2n+1)!}z^{-(2n+1)}
=z-\frac{1}{6z}+\frac{1}{120z^{3}}-\cdots
$$

含无穷多个负幂项，故 $z=0$ 为本性奇点；$z^{-1}$ 的系数为 $-1/6$，故

$$
\operatorname{Res}(f,0)=-\frac{1}{6}.
$$

</details>

### 20.
求下列各函数 $f(z)$ 在有限奇点处的留数： (7) $\dfrac{1}{z\sin z}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

有限奇点为 $z=0$ 及 $z=k\pi\ (k=\pm1,\pm2,\dots)$。

$z=0$ 时 $z\sin z\sim z^{2}$，为二级极点；$z=k\pi\ (k\neq0)$ 时 $z\sin z$ 为一阶零点，为一阶极点。

$$
\operatorname{Res}(f,0)=0,\qquad
\operatorname{Res}(f,k\pi)=\frac{1}{\left.(z\sin z)'\right|_{z=k\pi}}
=\frac{1}{\sin(k\pi)+k\pi\cos(k\pi)}=\frac{(-1)^{k}}{k\pi}.
$$

即在 $z=0$ 处留数为 $0$；在 $z=k\pi\ (k=\pm1,\pm2,\dots)$ 处留数为 $\dfrac{(-1)^{k}}{k\pi}$。

</details>

