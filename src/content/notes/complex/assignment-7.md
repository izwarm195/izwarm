---
title: "复变函数 - 第7次作业"
slug: "complex/assignment-7"
description: "把下列各函数在指定的圆环域内展开成洛朗级数: (1) dfrac{1}{(z^2+1)(z 2)}, 1< z <2 ;"
publishDate: "2026-12-12"
createdAt: "2026-12-12T00:00:00Z"
tags: ["complex","homework","math"]
series: ["Complex"]
---

# 第七次作业

## 一. 计算题（共9题，90分）

### 1.
把下列各函数在指定的圆环域内展开成洛朗级数: (1) $\dfrac{1}{(z^2+1)(z-2)},\ 1<|z|<2$;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

先作部分分式分解

$$
\frac{1}{(z^{2}+1)(z-2)}=\frac{1}{5}\cdot\frac{1}{z-2}-\frac{1}{5}\cdot\frac{z+2}{z^{2}+1}
$$

在 $1<|z|<2$ 内：$\dfrac{1}{z-2}$ 按 $|z|<2$ 展开，$\dfrac{1}{z^{2}+1}$ 按 $|z|>1$ 展开

$$
\frac{1}{z-2}=-\frac{1}{2}\cdot\frac{1}{1-\frac{z}{2}}=-\sum_{n=0}^{\infty}\frac{z^{n}}{2^{n+1}}
$$

$$
\frac{1}{z^{2}+1}=\frac{1}{z^{2}}\cdot\frac{1}{1+\frac{1}{z^{2}}}=\sum_{n=0}^{\infty}(-1)^{n}z^{-2n-2}
$$

于是

$$
f(z)=-\sum_{n=0}^{\infty}\frac{z^{n}}{5\cdot 2^{n+1}}-\frac{1}{5}\sum_{n=0}^{\infty}(-1)^{n}\left(z^{-2n-1}+2z^{-2n-2}\right)
$$

</details>

### 2.
把下列各函数在指定的圆环域内展开成洛朗级数: (2) $\dfrac{1}{z(1-z)^2},\ 0<|z|<1,\ 0<|z-1|<1$;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

（i）$0<|z|<1$ 时

$$
\frac{1}{(1-z)^{2}}=\sum_{n=0}^{\infty}(n+1)z^{n}
$$

$$
f(z)=\frac{1}{z}\sum_{n=0}^{\infty}(n+1)z^{n}=\sum_{n=-1}^{\infty}(n+2)z^{n}
=\frac{1}{z}+2+3z+4z^{2}+\cdots
$$

（ii）$0<|z-1|<1$，令 $u=z-1$

$$
f(z)=\frac{1}{u^{2}}\cdot\frac{1}{(1+u)}=\frac{1}{u^{2}}\sum_{n=0}^{\infty}(-1)^{n}u^{n}=\sum_{n=-2}^{\infty}(-1)^{n}(z-1)^{n}
$$

$$
=\frac{1}{(z-1)^{2}}-\frac{1}{z-1}+1-(z-1)+(z-1)^{2}-\cdots
$$

</details>

### 3.
把下列各函数在指定的圆环域内展开成洛朗级数: (3) $\dfrac{1}{(z-1)(z-2)},\ 0<|z-1|<1,\ 1<|z-2|<+\infty$;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

先分解

$$
\frac{1}{(z-1)(z-2)}=-\frac{1}{z-1}+\frac{1}{z-2}
$$

（i）$0<|z-1|<1$：此时 $\left|z-1\right|<1$，而 $z-2=(z-1)-1$

$$
\frac{1}{z-2}=-\frac{1}{1-(z-1)}=-\sum_{n=0}^{\infty}(z-1)^{n}
$$

$$
f(z)=-\frac{1}{z-1}-\sum_{n=0}^{\infty}(z-1)^{n}
$$

（ii）$1<|z-2|<+\infty$：按 $\dfrac{1}{z-2}$ 展开，此时 $\left|\dfrac{1}{z-2}\right|<1$，而 $z-1=(z-2)+1$

$$
\frac{1}{z-1}=\frac{1}{z-2}\cdot\frac{1}{1+\frac{1}{z-2}}=\sum_{n=0}^{\infty}(-1)^{n}(z-2)^{-n-1}
$$

$$
f(z)=\frac{1}{z-2}-\sum_{n=0}^{\infty}(-1)^{n}(z-2)^{-n-1}=\sum_{n=1}^{\infty}(-1)^{n+1}(z-2)^{-n-1}
$$

$$
=\frac{1}{(z-2)^{2}}-\frac{1}{(z-2)^{3}}+\frac{1}{(z-2)^{4}}-\cdots
$$

</details>

### 4.
把下列各函数在指定的圆环域内展开成洛朗级数: (4) $\mathrm{e}^{\frac{1}{1-z}},\ 1<|z|<+\infty$;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

在 $|z|>1$ 内

$$
\frac{1}{1-z}=-\frac{1}{z-1}=-\frac{1}{z}\cdot\frac{1}{1-\frac{1}{z}}=-\sum_{n=1}^{\infty}\frac{1}{z^{n}}
$$

代入指数函数的幂级数（记 $t=\dfrac{1}{z}$，$|t|<1$）

$$
\mathrm{e}^{\frac{1}{1-z}}=\exp\left(-\sum_{n=1}^{\infty}t^{n}\right)=\sum_{k=0}^{\infty}\frac{(-1)^{k}}{k!}\left(\sum_{n=1}^{\infty}t^{n}\right)^{k}
$$

记 $\mathrm{e}^{\frac{1}{1-z}}=\sum_{n=0}^{\infty}a_n z^{-n}$。由 $g(t)=\mathrm{e}^{-\frac{t}{1-t}}$ 满足 $\left(1-t\right)^{2}g'(t)=-g(t)$，比较 $t^{n}$ 的系数得递推

$$
(n+1)a_{n+1}=(2n-1)a_{n}-(n-1)a_{n-1},\qquad a_0=1,\ a_1=-1
$$

故在 $1<|z|<+\infty$ 内

$$
\mathrm{e}^{\frac{1}{1-z}}=1-\frac{1}{z}-\frac{1}{2z^{2}}-\frac{1}{6z^{3}}+\frac{1}{24z^{4}}+\frac{19}{120z^{5}}+\frac{151}{720z^{6}}+\cdots
$$

</details>

### 5.
把下列各函数在指定的圆环域内展开成洛朗级数: (5) $\dfrac{1}{z^2(z-\mathrm{i})},\ \text{在以}\ \mathrm{i}\ \text{为中心的圆环域内}$;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

奇点为 $z=0$ 与 $z=\mathrm{i}$，以 $\mathrm{i}$ 为中心可展开的圆环域为 $0<|z-\mathrm{i}|<1$ 与 $1<|z-\mathrm{i}|<+\infty$。令 $u=z-\mathrm{i}$，则 $z=u+\mathrm{i}$。

（i）$0<|u|<1$ 时，由 $\dfrac{1}{(u+\mathrm{i})^{2}}=-\left(1+\dfrac{u}{\mathrm{i}}\right)^{-2}$

$$
\frac{1}{z^{2}}=-\sum_{n=0}^{\infty}(n+1)\mathrm{i}^{n}u^{n}
$$

$$
f(z)=\frac{1}{u}\cdot\frac{1}{z^{2}}=-\sum_{n=0}^{\infty}(n+1)\mathrm{i}^{n}u^{n-1}
=-\frac{1}{z-\mathrm{i}}-2\mathrm{i}+3(z-\mathrm{i})+4\mathrm{i}(z-\mathrm{i})^{2}+\cdots
$$

（ii）$1<|u|<+\infty$ 时，按 $\dfrac{1}{u}$ 展开

$$
\frac{1}{z^{2}}=\frac{1}{u^{2}}\left(1+\frac{\mathrm{i}}{u}\right)^{-2}=\sum_{n=0}^{\infty}(-1)^{n}(n+1)\mathrm{i}^{n}u^{-n-2}
$$

$$
f(z)=\sum_{n=0}^{\infty}(-1)^{n}(n+1)\mathrm{i}^{n}u^{-n-3}
=\frac{1}{(z-\mathrm{i})^{3}}-\frac{2\mathrm{i}}{(z-\mathrm{i})^{4}}-\frac{3}{(z-\mathrm{i})^{5}}+\cdots
$$

</details>

### 6.
把下列各函数在指定的圆环域内展开成洛朗级数: (6) $\sin\dfrac{1}{1-z},\ \text{在}\ z=1\ \text{的去心邻域内}$;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

令 $u=z-1$，则 $\dfrac{1}{1-z}=-\dfrac{1}{u}$，在 $0<|u|<+\infty$ 内

$$
\sin\frac{1}{1-z}=\sin\left(-\frac{1}{u}\right)=-\sin\frac{1}{u}=-\sum_{n=0}^{\infty}\frac{(-1)^{n}}{(2n+1)!}u^{-2n-1}
$$

$$
=-\frac{1}{z-1}+\frac{1}{3!\,(z-1)^{3}}-\frac{1}{5!\,(z-1)^{5}}+\cdots
$$

该展开含无穷多个负幂项，故 $z=1$ 是本性奇点。

</details>

### 7.
把下列各函数在指定的圆环域内展开成洛朗级数: (7) $\dfrac{(z-1)(z-2)}{(z-3)(z-4)},\ 3<|z|<4,\ 4<|z|<+\infty$;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

先化为真分式

$$
\frac{(z-1)(z-2)}{(z-3)(z-4)}=1-\frac{2}{z-3}+\frac{6}{z-4}
$$

（i）$3<|z|<4$：$\dfrac{1}{z-3}$ 按 $|z|>3$ 展开，$\dfrac{1}{z-4}$ 按 $|z|<4$ 展开

$$
\frac{1}{z-3}=\frac{1}{z}\cdot\frac{1}{1-\frac{3}{z}}=\sum_{n=0}^{\infty}\frac{3^{n}}{z^{n+1}},\qquad \frac{1}{z-4}=-\frac{1}{4}\cdot\frac{1}{1-\frac{z}{4}}=-\sum_{n=0}^{\infty}\frac{z^{n}}{4^{n+1}}
$$

$$
f(z)=1-2\sum_{n=0}^{\infty}\frac{3^{n}}{z^{n+1}}-6\sum_{n=0}^{\infty}\frac{z^{n}}{4^{n+1}}
$$

（ii）$4<|z|<+\infty$：两项都按 $\dfrac{1}{z}$ 展开

$$
\frac{1}{z-4}=\frac{1}{z}\cdot\frac{1}{1-\frac{4}{z}}=\sum_{n=0}^{\infty}\frac{4^{n}}{z^{n+1}}
$$

$$
f(z)=1+\sum_{n=0}^{\infty}\frac{6\cdot 4^{n}-2\cdot 3^{n}}{z^{n+1}}
=1+\frac{4}{z}+\frac{78}{z^{2}}+\frac{330}{z^{3}}+\cdots
$$

</details>

### 8.
如果 $C$ 为正向圆周 $|z|=3$，求积分 $\oint_C f(z)\,\mathrm{d}z$ 的值。设 $f(z)$ 为 (1) $\dfrac{1}{z(z+2)}$; (2) $\dfrac{z+2}{(z+1)z}$; (3) $\dfrac{1}{z(z+1)^2}$; (4) $\dfrac{z}{(z+1)(z+2)}$。

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

各函数的奇点都在 $|z|<3$ 内，由留数定理 $\oint_C f(z)\,\mathrm{d}z=2\pi\mathrm{i}\sum\operatorname{Res}$。

(1) 极点 $z=0$、$z=-2$

$$
\operatorname{Res}\left(f,0\right)=\frac{1}{0+2}=\frac{1}{2},\qquad \operatorname{Res}\left(f,-2\right)=\frac{1}{-2}=-\frac{1}{2}
$$

$$
\oint_C f\,\mathrm{d}z=2\pi\mathrm{i}\left(\frac{1}{2}-\frac{1}{2}\right)=0
$$

(2) 极点 $z=0$、$z=-1$

$$
\operatorname{Res}\left(f,0\right)=\frac{0+2}{0+1}=2,\qquad \operatorname{Res}\left(f,-1\right)=\frac{-1+2}{-1}=-1
$$

$$
\oint_C f\,\mathrm{d}z=2\pi\mathrm{i}\left(2-1\right)=2\pi\mathrm{i}
$$

(3) $z=0$ 为一阶极点，$z=-1$ 为二阶极点

$$
\operatorname{Res}\left(f,0\right)=\frac{1}{(0+1)^{2}}=1,\qquad \operatorname{Res}\left(f,-1\right)=\left.\frac{\mathrm{d}}{\mathrm{d}z}\frac{1}{z}\right|_{z=-1}=-1
$$

$$
\oint_C f\,\mathrm{d}z=2\pi\mathrm{i}\left(1-1\right)=0
$$

(4) 极点 $z=-1$、$z=-2$

$$
\operatorname{Res}\left(f,-1\right)=\frac{-1}{-1+2}=-1,\qquad \operatorname{Res}\left(f,-2\right)=\frac{-2}{-2+1}=2
$$

$$
\oint_C f\,\mathrm{d}z=2\pi\mathrm{i}\left(-1+2\right)=2\pi\mathrm{i}
$$

</details>

### 9.
试求积分 $\oint_C \left(\sum_{n=-2}^{\infty} z^n\right)\mathrm{d}z$ 的值，其中 $C$ 为单位圆 $|z|=1$ 内部任何一条不经过原点的简单闭曲线。

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

该洛朗级数在 $0<|z|<1$ 内收敛，和为

$$
\sum_{n=-2}^{\infty}z^{n}=z^{-2}+z^{-1}+1+z+z^{2}+\cdots
$$

它在 $0<|z|<1$ 内除 $z=0$ 外解析，$z=0$ 是二阶极点，其留数就是 $z^{-1}$ 的系数

$$
\operatorname{Res}\left(f,0\right)=a_{-1}=1
$$

若 $C$ 内部含原点（绕原点一周），由留数定理

$$
\oint_C\left(\sum_{n=-2}^{\infty}z^{n}\right)\mathrm{d}z=2\pi\mathrm{i}\cdot 1=2\pi\mathrm{i}
$$

若 $C$ 不围住原点，则被积函数在 $C$ 及其内部解析，积分为 $0$。通常本题约定 $C$ 围住原点，答案为 $2\pi\mathrm{i}$。

</details>

## 二. 简答题（共1题，10分）

### 10.
下列推理是否正确? 并说明理由. 用长除法得 $\dfrac{z}{1-z} = z+z^2+z^3+z^4+\cdots,\ \dfrac{z}{z-1} = 1+\dfrac{1}{z}+\dfrac{1}{z^2}+\dfrac{1}{z^3}+\cdots$ 因为 $\dfrac{z}{1-z} + \dfrac{z}{z-1} = 0$，所以 $\cdots + \dfrac{1}{z^3} + \dfrac{1}{z^2} + \dfrac{1}{z} + 1 + z + z^2 + z^3 + z^4 + \cdots = 0$。

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

推理不正确。

两个展开式的收敛域互不相交：前者只在 $|z|<1$ 内成立，后者只在 $|z|>1$ 内成立

$$
\frac{z}{1-z}=\sum_{n=1}^{\infty}z^{n}\quad\left(|z|<1\right),\qquad \frac{z}{z-1}=\frac{1}{1-\frac{1}{z}}=\sum_{n=0}^{\infty}z^{-n}\quad\left(|z|>1\right)
$$

洛朗级数只能在其收敛的圆环域内逐项运算；两个级数没有公共的收敛圆环域，因此不能相加，更不能把正幂项与负幂项拼成一个「和为 0」的级数。

作为函数，$\dfrac{z}{1-z}+\dfrac{z}{z-1}=0$ 在 $z\neq 0,1$ 上确实成立，但它并不给出任何一个在某个圆环域内成立的、系数全为零的洛朗展开；把不同圆环域上的展开式强行拼接，所得级数处处发散，没有意义。

</details>

