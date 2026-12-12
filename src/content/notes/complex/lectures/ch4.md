---
title: "第四章 复变函数项级数"
slug: "complex/lectures/ch4"
description: "与实变函数项级数类似，复变函数项级数也是表示解析函数、研究解析函数性质的有力工具。本章首先将实数项与实变函数项级数的概念与性质推广到复数项与复变函数项级数中，然后着重讲解复变函数项级数中两类重要级数，即幂级数和由正、负整数次幂项所构成的洛朗（Laurent）级数，围绕如何将解析函…"
publishDate: "2026-11-27"
createdAt: "2026-11-27T00:00:00Z"
updatedDate: "2026-11-30T11:28:09"
tags: ["math","complex-analysis","textbook","complex"]
series: ["Complex","复变函数"]
---

# 第四章 复变函数项级数

与实变函数项级数类似，复变函数项级数也是表示解析函数、研究解析函数性质的有力工具。本章首先将实数项与实变函数项级数的概念与性质推广到复数项与复变函数项级数中，然后着重讲解复变函数项级数中两类重要级数，即幂级数和由正、负整数次幂项所构成的洛朗（Laurent）级数，围绕如何将解析函数展开为幂级数或洛朗级数这一中心内容来讨论，为进一步研究解析函数及其在奇点附近的性态、学习留数打下基础。

## 第一节 复数项级数

### 1.1 复数列的极限

在高等数学中学习级数的时候，已经知道级数与数列有着密切的联系，在复数范围内也有类似的情况。因此，我们从复数列的极限开始讲起。

**定义 4.1**　设 $\{\alpha_n\} (n=1,2,\cdots)$ 为一复数列， $\alpha$ 为一确定的复数。若对任意给定的 $\varepsilon > 0$，存在一个 $N \in \mathbb{N}_+$，使得当 $n > N$ 时，恒有 $|\alpha_n - \alpha| < \varepsilon$，则称复数列 $\{\alpha_n\}$ 收敛于 $\alpha$，并称 $\alpha$ 为当 $n \to \infty$ 时复数列 $\{\alpha_n\}$ 的极限，记作

$$
\lim_{n\to\infty}\alpha_{n}=\alpha,\quad \text{或} \quad\alpha_{n}\to\alpha(n\to\infty).
$$

下面给出判断复数列收敛性的一个简便方法.

**定理 4.1**　复数列 $\{\alpha_{n}\} = \{a_{n} + i b_{n}\}$ 收敛于复数 $\alpha = a + i b$ 的充要条件是 $\lim_{n \to \infty} a_{n} = a, \lim_{n \to \infty} b_{n} = b$.

证 必要性 设 $\{\alpha_n\}$ 收敛于 $\alpha$，则由定义 4.1，对任意给定的 $\varepsilon > 0$，必存在 $N \in \mathbb{N}_+$，当 $n > N$ 时，恒有

$$
\left|\alpha_{n}-\alpha\right|=\left|\left(a_{n}+\mathrm{i}b_{n}\right)-\left(a+\mathrm{i}b\right)\right|<\varepsilon,
$$

从而有

$$
|a_{n}-a|\leqslant|\alpha_{n}-\alpha|<\varepsilon,
$$

所以 $\lim_{n\to\infty}a_n=a$. 同理 $\lim_{n\to\infty}b_n=b$.

充分性 设 $\lim_{n \to \infty} a_n = a$, $\lim_{n \to \infty} b_n = b$, 则对任给的 $\varepsilon > 0$, 存在 $N \in \mathbb{N}_+$, 当 $n > N$ 时恒有

$$
\mid a_{n}-a\mid<\frac{\varepsilon}{2},\quad\mid b_{n}-b\mid<\frac{\varepsilon}{2}.
$$

从而有

$$
\left|\alpha_{n}-\alpha\right|\leqslant\left|a_{n}-a\right|+\left|b_{n}-b\right|<\varepsilon,
$$

所以 $\lim_{n\to\infty}\alpha_n=\alpha$

### 1.2 复数项级数

**定义 4.2**　将复数列 $\{\alpha_n\}$ ( $n=1,2,\cdots$) 各项依次用加号“ $\tau$”连接起来所得到的表达式

$$
\sum_{n=1}\alpha_{n}=\alpha_{1}+\alpha_{2}+\cdots+\alpha_{n}+\cdots \tag{4.1.1}
$$

> **注意**　定理 4.1 将复数列 $\{\alpha_n\}$ 的收敛性与求极限问题转化为由它的实部与虚部所构成的实数列$\{a_n\}$ 与 $\{b_n\}$ 的收敛性与求极限问题。因此，可以利用判别实数列的审敛准则和求极限方法讨论复数列的相应问题。

称为复数项级数，其前n项之和

$$
s_{n}=\alpha_{1}+\alpha_{2}+\cdots+\alpha_{n}
$$

称为该级数的部分和.若部分和数列 $\{s_{n}\}$收敛，则称级数 $\sum_{n=1}^{\infty}\alpha_{n}$收敛，并称极限 $\lim_{n\to\infty}s_{n}=s$为该级数的和，记作 $\sum_{n=1}^{\infty}\alpha_{n}=s$.若部分和数列 $\{s_{n}\}$不收敛，则称该级数发散.

由定义 4.2 及定理 4.1，不难得到下列定理和推论.

**定理 4.2**　复数项级数 $\sum_{n=1}^{\infty}\alpha_{n}(\alpha_{n}=a_{n}+\mathrm{i}b_{n})$ 收敛的充要条件为实数项级数 $\sum_{n=1}^{\infty}a_{n}$ 与 $\sum_{n=1}^{\infty}b_{n}$ 均收敛.

**推论 4.1**　若复数项级数 $\sum_{n=1}^{\infty} \alpha_{n}$ 收敛，则 $\lim_{n\to\infty} \alpha_{n}=0$.

**定理 4.3**　若级数 $\sum_{n=1}^{\infty} |\alpha_n|$ 收敛，则级数 $\sum_{n=1}^{\infty} \alpha_n$ 也收敛，并且 $\left|\sum_{n=1}^{\infty} \alpha_n\right| \leqslant \sum_{n=1}^{\infty} |\alpha_n|$.

证 由于 $\sum_{n=1}^{\infty}\left|\alpha_{n}\right|=\sum_{n=1}^{\infty}\sqrt{a_{n}^{2}+b_{n}^{2}}$ 收敛，且 $\left|a_{n}\right|\leqslant\sqrt{a_{n}^{2}+b_{n}^{2}},\left|b_{n}\right|\leqslant\sqrt{a_{n}^{2}+b_{n}^{2}}$

根据实数项级数审敛的比较准则可知，级数

$\sum_{n=1}^{\infty}\left|a_{n}\right|$ 与 $\sum_{n=1}^{\infty}\left|b_{n}\right|$ 都收敛，所以 $\sum_{n=1}^{\infty}a_{n}$ 与 $\sum_{n=1}^{\infty}b_{n}$ 也都收敛，故由定理4.2，复数项级数 $\sum_{n=1}^{\infty}\alpha_{n}$ 也收敛。又因为 $\left|\sum_{k=1}^{n}\alpha_{k}\right| \leqslant \sum_{k=1}^{n}\left|\alpha_{k}\right|$，所以

$$
\mid\sum_{n=1}^{\infty}\alpha_{n}\mid=\lim_{n\to\infty}\mid\sum_{k=1}^{n}\alpha_{k}\mid=\lim_{n\to\infty}\sum_{k=1}^{n}\mid\alpha_{k}\mid=\sum_{n=1}^{\infty}\mid\alpha_{n}\mid.
$$

> **注意**　定理4.2将复数项级数的收敛性问题转化为由它的实部与虚部所构成的实数项级数的收敛性问题，从而求其和也转化为它的实部与虚部构成的实数项级数的求和问题。

> **想一想**　你能证明推论4.1吗？

> **注意**　若复数项级数 $\sum_{n=1}^{\infty}\alpha_{n}$的通项 $\alpha_{n}$容易分离出它的实部与虚部，则可用定理4.2来判别其敛散性。若其通项 $\alpha_{n}$的实部与虚部不易分离，则可根据定理4.3（绝对收敛准则）利用正项级数的审敛准则来判定。

与实数项级数类似，如果 $\sum_{n=1}^{\infty} |\alpha_{n}|$ 收敛，那么也称复数项级数 $\sum_{n=1}^{\infty} \alpha_{n}$ 绝对收敛。如果级数 $\sum_{n=1}^{\infty} \alpha_{n}$ 收敛，但级数 $\sum_{n=1}^{\infty} |\alpha_{n}|$ 发散，那么称级数 $\sum_{n=1}^{\infty} \alpha_{n}$ 条件收敛。定理4.3表明，绝对收敛的复数项级数必定收敛，称之为绝对收敛准则，它将判别复数项级数是实数项级数 $\sum_{n=1}^{\infty} a_{n}$ 与 $\sum_{n=1}^{\infty} b_{n}$ 均绝对收敛。

> **想一想**　试证明：复数项级数 $\sum_{n=1}^{\infty}\alpha_{n}$ ( $\alpha_{n}=a_{n}+ib_{n}$)绝对收敛的充要条件是实数项级数 $\sum_{n=1}^{\infty}a_{n}$与 $\sum_{n=1}^{\infty}b_{n}$均绝对收敛.

$\sum_{n=1}^{\infty}\alpha_{n}$的收敛问题转化为正项级数 $\sum_{n=1}^{\infty}|\alpha_{n}|$的收敛问题.

**例 4.1**　证明复数项等比级数 $\sum_{n=0}^{\infty}\alpha^{n}$ 当 $\left|\alpha\right|<1$ 时绝对收敛，其和为 $\frac{1}{1-\alpha}$; 当 $\left|\alpha\right|\geqslant1$ 时发散.

证 由于当 $\left|\alpha\right|<1$ 时，等比级数 $\sum_{n=0}^{\infty}\left|\alpha\right|^{n}$ 收敛，故级数 $\sum_{n=0}^{\infty}\alpha^{n}$ 绝对收敛，并且其和

$$
s=\lim_{n\to\infty}s_{n}=\lim_{n\to\infty}(1+\alpha+\alpha^{2}+\cdots+\alpha^{n-1})=\lim_{n\to\infty}\frac{1-\alpha^{n}}{1-\alpha}=\frac{1}{1-\alpha}.
$$

当 $\left|\alpha\right|>1$ 时， $\lim_{n\to\infty}\left|\alpha\right|^{n}=+\infty$，故级数 $\sum_{n=0}^{\infty}\alpha^{n}$ 的通项 $\alpha^{n}\xrightarrow{}\theta\left(n\to\infty\right)$，所以该级数发散.

当 $\left|\alpha\right|=1$ 时，对任意的 $n\in\mathbb{N}_{+}$， $\left|\alpha\right|^{n}=1$，所以 $\alpha^{n}\neq0(n\rightarrow\infty)$，故级数 $\sum_{n=1}^{\infty}\alpha^{n}$ 也发散。

**例 4.2**　下列级数是否收敛？若收敛，是绝对收敛还是条件收敛？

(1) $\sum_{n=1}^{\infty}\frac{1}{n}\left(1+\frac{\mathrm{i}}{n}\right)$; (2) $\sum_{n=0}^{\infty}\frac{(2\mathrm{i})^{n}}{n!}$; (3) $\sum_{n=1}^{\infty}\left[\frac{(-1)^{n}}{n}+\frac{\mathrm{i}}{3^{n}}\right]$

解 （1）因为 $\sum_{n=1}^{\infty}a_{n}=\sum_{n=1}^{\infty}\frac{1}{n}$ 发散，而 $\sum_{n=1}^{\infty}b_{n}=\sum_{n=1}^{\infty}\frac{1}{n^{2}}$ 收敛，故由定理4.2知原级数发散.

(2)因为 $\left|\frac{(2i)^{n}}{n!}\right|=\frac{2^{n}}{n!}$，由正项级数的检比审敛准则易知级数 $\sum_{n=0}^{\infty}\frac{2^{n}}{n!}$收敛，所以由定理4.3知原级数收敛，且为绝对收敛.

(3)因为由该级数的实部与虚部分别构成的级数 $\sum_{n=1}^{\infty}\frac{(-1)^{n}}{n}$ 与 $\sum_{n=1}^{\infty}\frac{1}{3^{n}}$ 都收敛，故原级数收敛。但因 $\sum_{n=1}^{\infty}\frac{(-1)^{n}}{n}$ 为条件收敛，故原级数不是绝对收敛，而是条件收敛。

复数项级数敛散性的判定

## 第二节 幂级数

首先给出复变函数项级数及其收敛性的概念.

**定义 4.3**　设 $\{f_n(z)\} (n=1,2,\cdots)$ 为定义在集合 $G \subseteq \mathbb{C}$ 上的复变函数列，称表达式

$$
\sum_{n=1}^{\infty}f_{n}(z)=f_{1}(z)+f_{2}(z)+\cdots+f_{n}(z)+\cdots \tag{4.2.1}
$$

为复变函数项级数，它的前 n 项之和

$$
s_{n}(z)=f_{1}(z)+f_{2}(z)+\cdots+f_{n}(z)
$$

称为该级数的部分和.若对某点 $z_{0} \in G$，极限 $\lim_{n \to \infty} s_{n}(z) = s(z_{0})$ 存在，则称级数 (4.2.1) 在点 $z_{0}$ 处收敛， $s(z_{0})$ 称为它的和.G 中所有使级数 (4.2.1) 收敛的点构成的集合称为它的收敛域.若 D 是级数 (4.2.1) 的收敛域，就是说，该级数在 D 中的每一点都收敛，它的和一定是 $z \in D$ 的函数

$$
s\left(z\right)=\sum_{n=1}^{\infty}f_{n}\left(z\right),\quad z\in D,
$$

称该函数为级数(4.2.1)的和函数.

按照上述定义，级数(4.2.1)在D上收敛于和函数 $s(z)$是指它在D的每一点z处都收敛于 $s(z)$，因而也称它为在D上处处收敛于 $s(z)$。用 $\varepsilon-N$语言来描述，就是：任给 $\varepsilon>0$，对给定的 $z\in D$，都存在 $N=N(\varepsilon,z)\in\mathbb{N}_+$，当 $n>N$时，恒有

$$
\mid s_{n}(z)-s(z)\mid<\varepsilon. \tag{4.2.2}
$$

若在复变函数项级数(4.2.1)中，通项为幂函数，即 $f_{n}(z)=c_{n}(z-a)^{n}$，则该级数变为

$$
\begin{aligned}\sum_{n=0}^{\infty}c_{n}\left(z-a\right)^{n}&=c_{0}+c_{1}\left(z-a\right)+c_{2}\left(z-a\right)^{2}+\cdots\\&\quad+c_{n}\left(z-a\right)^{n}+\cdots, \tag{4.2.3}\end{aligned}
$$

其中 $a, c_n \in \mathbb{C}$，若取 $a = 0$，则该级数变为

$$
\sum_{n=0}^{\infty}c_{n}z^{n}=c_{0}+c_{1}z+c_{2}z^{2}+\cdots+c_{n}z^{n}+\cdots, \tag{4.2.4}
$$

称这种级数为幂级数.

> **注**　在用 $\varepsilon-N$ 语言描述复变函数项级数处处收敛时，其中的 $N=N(\varepsilon,z)$ 不仅与 $\varepsilon$ 有关，而且与 z 有关，即使对于同样的 $\varepsilon$，只要 z 不同，N 也可能不同。若 N 仅与 $\varepsilon$ 有关，而与 z 无关，那么就引申出比处处收敛更强的一致收敛性。这个概念超出了本书的要求，不予详述。

若令 $\zeta = z - a$，则级数（4.2.3）就变成（4.2.4）。为简单起见，今后常就形如（4.2.4）的幂级数来讨论。

### 2.1 幂级数的收敛性

显然，幂级数(4.2.4)在z=0处必定收敛。同实变幂级数类似，复变幂级数的收敛域也具有关于原点的对称性，它可以由下面的阿贝尔(Abel)定理得到。

**定理 4.4**　对于幂级数(4.2.4)，下列命题成立：

(1)若它在 $z_{0}\neq0$处收敛，则当 $\left|z\right|<\left|z_{0}\right|$时，该级数绝对收敛；

(2) 若它在 $\bar{z}_{0} \neq 0$ 处发散，则当 $|z| > |\bar{z}_{0}|$ 时，该级数发散.

证 （1）由已知，复数项级数 $\sum_{n=1}c_n z_0^n$ 收敛。根据推论 4.1， $\lim_{n \to \infty} c_n z_0^n = 0$。因此，存在 $M > 0$，使得对于每个 $n \in \mathbb{N}_+$，恒有 $|c_n z_0^n| \leq M$。从而当 $|z| < |z_0|$ 时，

$$
\mid c_{n}z^{n}\mid=\mid c_{n}z_{0}^{n}\mid\mid\frac{z}{z_{0}}\mid^{n}\leqslant M\mid\frac{z}{z_{0}}\mid^{n}.
$$

由于 $\left|\frac{z}{z_0}\right|<1$，所以等比级数 $\sum_{n=0}^{\infty}M\left|\frac{z}{z_0}\right|^n$收敛。根据正项级数的比较审敛准则，当 $|z|<|z_0|$时，级数(4.2.4)绝对收敛。

(2) 命题(2)是(1)的逆否命题，故由(1)并利用反证法可以证明，留给读者完成.

### 2.2 幂级数的收敛圆与收敛半径

利用阿贝尔定理可以确定幂级数(4.2.4)的收敛域.事实上,从逻辑上看,该幂级数的收敛状况有且仅有以下三种:

第一，在复平面 C 上除 z=0 处收敛外，其余各点处处发散。此时，该级数的收敛域为仅由点 z=0 构成的单点集 $D=\{0\}$；

第二，在复平面 C 上处处收敛.此时，该级数的收敛域D=C；

第三，既存在着使该级数收敛的点 $z_{1} \neq 0$，又存在着使该级数发散的点 $z_{2} \neq 0$。此时，根据阿贝尔定理，该级数在以原点为中心， $\left|z_{1}\right|$ 为半径的圆周 $C_{1} = \left|z\right| \left|z\right| = \left|z_{1}\right|$ 内绝对收敛，而在以原点为中心， $\left|z_{2}\right|$ 为半径的圆周 $C_{2} = \left|z\right| \left|z\right| = \left|z_{2}\right|$ 外发散，并且 $\left|z_{1}\right| < \left|z_{2}\right|$ （否则，由阿贝尔定理，该级数在 $z_{1}$ 处发散，矛盾）。继续考察 $C_{1}$ 与 $C_{2}$ 之间的圆环形区域，不难看到，圆周 $C_{1}$ 的半径会逐渐增大，而 $C_{2}$ 的半径逐渐缩小。可以证明，它们的半径将趋近一个共同的常数 R，使该级数在以原点为中心 R 为半径的圆周 $C_{R} = \left|z\right| \left|z\right| = R$ 的内部绝对收敛，而在 $C_{R}$ 的外部发散。称此 R 为该级数的收敛半径，圆周 $C_{R}$ 为该级数的收敛圆（图 4.1）。

> **注**　复变幂级数的阿贝尔定理、收敛圆与收敛半径概念和计算公式都是实变幂级数相应定理、概念和公式的推广，而且其中定理和公式的证法还利用了实级数中的有关知识，这是数学中常用的用简单研究复杂、由已知研究未知的科学思想方法，读者应认真地学习和体会。

由以上讨论可知，幂级数(4.2.4)的收敛域是以原点为中心的圆域，因而，幂级数(4.2.3)的收敛域是以z=a为中心的圆域。至于在收敛圆的圆周上是否收敛，不能一概而论，可能处处收敛，或者处处发散，或者既有收敛点也有发散点，需要对具体级数进行具体分析。

为统一起见，对幂级数在上述前两种收敛情况下的收敛半径 R 规定如下：对第一种情况，规定 R=0；对第二种情况，规定 $R=+\infty$。

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//ac2e1f4f-eb68-4d71-99b2-643223163863/markdown_2/imgs/img_in_image_box_563_698_801_938.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A40Z%2F-1%2F%2F47ddc278734a0227146f1d53d330c6715fa5120fe772d67fe37dde0ffe3003b5"/></div>

<div style="text-align:center">图4.1</div>

**例4.3**　由例4.1易见，等比级数

$$
\sum_{n=0}^{\infty}z^{n}=1+z+z^{2}+\cdots+z^{n}+\cdots
$$

的收敛半径 R=1 ，收敛圆为单位圆周 $\left|z\right|=1$ 。在此圆内，该级数不但收敛，而且绝对收敛，其和函数为 $\frac{1}{1-z}$，故

$$
\frac{1}{1-z}=1+z+z^{2}+\cdots+z^{n}+\cdots,\quad\mid z\mid<1, \tag{4.2.5}
$$

在收敛圆周 $|z|=1$ 上级数处处发散.

### 2.3 幂级数收敛半径的求法

讨论复变幂级数的收敛性，关键在于求其收敛半径。类似于实变幂级数，求复变幂级数的收敛半径也有下面定理4.5给出的两种方法。

**定理 4.5**　如果幂级数(4.2.3)或(4.2.4)满足下列条件之一：

(1) $\lim_{n \to \infty} \left| \frac{c_{n+1}}{c_n} \right| = \lambda \neq 0$;

(2) $\lim_{n\to\infty}\sqrt[n]{|c_{n}|}=\lambda\neq0$,

那么收敛半径 $R=\frac{1}{\lambda}$.

证 仅就幂级数(4.2.4)满足条件(1)来证明，其余证法类似.根据正项级数的检比准则，由于

$$
\lim_{n\to\infty}\left|\frac{c_{n+1}z^{n+1}}{c_{n}z^{n}}\right|=\lim_{n\to\infty}\left|\frac{c_{n+1}}{c_{n}}\right|\mid z\mid=\lambda\mid z\mid \tag{4.2.6}
$$

所以，当 $|z| < \frac{1}{\lambda}$ 时，级数 $\sum_{n=0}^{\infty} |c_n z^n|$ 收敛。由定理 4.4 知，级数 (4.2.4) 在圆周 $|z| = \frac{1}{\lambda}$ 内绝对收敛。

为了证明该级数的收敛半径 $R=\frac{1}{\lambda}$，根据收敛半径的定义，只要再证明它在圆周 $\left|z\right|=\frac{1}{\lambda}$ 外发散。用反证法。假定在此圆周外有一点 $z_{0}$，使级数 $\sum_{n=0}^{\infty}c_{n}z_{0}^{n}$ 收敛。在此圆周外再取一点 $z_{1}$，使 $\left|z_{1}\right|<\left|z_{0}\right|$，则由阿贝尔定理，级数 $\sum_{n=0}^{\infty}\left|c_{n}z_{1}^{n}\right|$ 必收敛。然注意定理4.5中求收敛半径的两种方法都应满足极限 $\lambda$存在且不为零的条件. 若 $\lambda=0$, 则由(4.2.6)式知级数(4.2.4)处处收敛, 故 $R=+\infty$. 若 $\lambda=+\infty$, 则除z=0外级数 $\sum_{n=0}^{\infty}\left|c_{n}z^{n}\right|$处处发散, 所以级数(4.2.4)也不收敛(否则, 用反证法可知级数 $\sum_{n=0}^{\infty}\left|c_{n}z^{n}\right|$也收敛), 故R=0.

而，因为 $\left|z_{1}\right| > \frac{1}{\lambda}$，所以

$$
\lim_{n\to\infty}\left|\frac{c_{n+1}z_{1}^{n+1}}{c_{n}z_{1}^{n}}\right|=\lambda\mid z_{1}\mid>1,
$$

这与 $\sum_{n=0}^{\infty}\left|c_{n}z_{1}^{n}\right|$ 收敛相矛盾，故级数(4.2.4)在圆周 $\left|z\right|=\frac{1}{\lambda}$ 外发散.

**例 4.4**　求下列幂级数的收敛半径：

(1) $\sum_{n=1}^{\infty}\frac{z^{n}}{n^{\frac{3}{2}}}$，并讨论在收敛圆上的收敛性；

(2) $\sum_{n=1}^{\infty}\frac{(z-1)^{n}}{n}$，并讨论在 z=0,2 处的收敛性；

(3) $\sum_{n=0}^{\infty}n!z^{n};$ (4) $\sum_{n=1}^{\infty}\frac{z^{n}}{n^{n}}.$

> **想一想**　能用定理4.5中求幂级数收敛半径的公式求缺项幂级数$\sum_{n=0}^{\infty}z^{2n}$的收敛半径吗？若不能，应当如何求？

解（1）由于

$$
\lim_{n\to\infty}\left|\frac{c_{n+1}}{c_{n}}\right|=\lim_{n\to\infty}\left(\frac{n}{n+1}\right)^{3/2}=1
$$

所以 R=1. 在收敛圆 $\left|z\right|=1$ 上，级数 $\sum_{n=1}^{\infty}\left|\frac{z^{n}}{n^{3/2}}\right|=\sum_{n=1}^{\infty}\frac{1}{n^{3/2}}$ 是 $p=\frac{3}{2}$ 的 p 级数，故收敛.

所以，原级数在收敛圆上也收敛，而且绝对收敛。

(2)由于

$$
\lim_{n\to\infty}\left|\frac{c_{n+1}}{c_{n}}\right|=\lim_{n\to\infty}\frac{n}{n+1}=1
$$

所以 R=1. 在收敛圆 $\left|z-1\right|=1$ 上的 z=0 处，原级数变为交错级数 $\sum_{n=1}^{\infty}\frac{(-1)^{n}}{n}$，由莱布尼茨（Leibniz）准则，它是收敛的. 在收敛圆上的 z=2 处，原级数变为调和级数 $\sum_{n=1}^{\infty}\frac{1}{n}$，所以发散. 此例表明，幂级数在其收敛圆上既可能有收敛点，也可能有发散点.

(3)因为

$$
\lim_{n\to\infty}\left|\frac{c_{n+1}}{c_{n}}\right|=\lim_{n\to\infty}\frac{(n+1)!}{n!}=+\infty
$$

所以 R=0.

(4)因为

$$
\lim_{n\to\infty}\sqrt[n]{|c_{n}|}=\lim_{n\to\infty}\sqrt[n]{\frac{1}{n^{n}}}=\lim_{n\to\infty}\frac{1}{n}=0,
$$

所以 $R = +\infty$，即该级数在复平面上处处收敛。

### 2.4 幂级数的运算性质

像实变幂级数一样，复变幂级数也能进行有理运算。下面仅以形如(4.2.4)的幂级数为例作简要的说明。

设幂级数 $\sum_{n=0}a_{n}z^{n}$ 与 $\sum_{n=0}b_{n}z^{n}$ 的收敛半径分别为 $r_{1}$ 与 $r_{2}$，并且在各自的收敛圆内分别收敛于 $f(z)$ 与 $g(z)$，即

$$
\sum_{n=0}^{\infty}a_{n}z^{n}=f(z),\quad z\in D_{1}=\left\{z\mid\mid z\mid<r_{1}\right\},
$$

$$
\sum_{n=0}^{\infty}b_{n}z^{n}=g(z),\quad z\in D_{2}=\left\{z\mid\mid z\mid<r_{2}\right\}.
$$

令 $R = \min\{r_1, r_2\}$，则(1)级数 $\alpha \sum_{n=0}^{\infty} a_{n} z^{n} + \beta \sum_{n=0}^{\infty} b_{n} z^{n}$ 在圆域 $D = \{z \mid |z| < R\}$ 内收敛，并且

$$
\alpha f(z)+\beta g(z)=\alpha\sum_{n=0}^{\infty}a_{n}z^{n}+\beta\sum_{n=0}^{\infty}b_{n}z^{n}=\sum_{n=0}^{\infty}\left(\alpha a_{n}+\beta b_{n}\right)z^{n},
$$

其中 $\alpha, \beta \in \mathbb{C}$ 为常数；

(2) 级数 $\left(\sum_{n=0}^{\infty}a_{n}z^{n}\right)\left(\sum_{n=0}^{\infty}b_{n}z^{n}\right)$在D内收敛，并且

$$
f(z)g(z)=\left(\sum_{n=0}^{\infty}a_{n} z^{n}\right)\left(\sum_{n=0}^{\infty}b_{n} z^{n}\right)=\sum_{n=0}^{\infty}c_{n} z^{n},
$$

其中 $c_{n}=a_{n}b_{0}+a_{n-1}b_{1}+a_{n-2}b_{2}+\cdots+a_{0}b_{n}$

应当注意，两个收敛的幂级数经过上述有理运算后所得到的幂级数的收敛半径大于或等于 $r_{1}$ 与 $r_{2}$ 中较小的一个。例如，容易验证，幂级数 $\sum_{n=0}^{\infty} z^{n}$ 与 $\sum_{n=0}^{\infty} \frac{z^{n}}{1+a^{n}} (0 < a < 1)$ 的收敛半径 R=1，而它们的差

$$
\sum_{n=0}^{\infty}z^{n}-\sum_{n=0}^{\infty}\frac{z^{n}}{1+a^{n}}=\sum_{n=0}^{\infty}\frac{a^{n}}{1+a^{n}}z^{n}
$$

的收敛半径为

$$
R=\lim_{n\to\infty}\left|\frac{\dfrac{a^{n}}{1+a^{n}}}{\dfrac{a^{n+1}}{1+a^{n+1}}}\right|=\lim_{n\to\infty}\frac{a^{n}\left(1+a^{n+1}\right)}{a^{n+1}\left(1+a^{n}\right)}=\lim_{n\to\infty}\frac{1+a^{n+1}}{a\left(1+a^{n}\right)}=\frac{1}{a}>1.
$$

然而，使上面减法运算等式成立的收敛圆的半径仍为1，不能扩大！

还有一种常用的所谓变量代换（即复合）运算，就是：如果当 $|\zeta| < r$ 时， $f(\zeta) =$

$\sum_{n=0}^{\infty}a_{n}\zeta^{n}$，而函数 $\zeta=g(z)$在圆域 $\left|z\right|<R$内解析且 $\left|g(z)\right|<r$，则当 $\left|z\right|<R$时， $f[g(z)]=\sum_{n=0}^{\infty}a_{n}[g(z)]^{n}$.

这种代换运算今后在将函数展开为幂级数时，有着重要的应用.

**例 4.5**　试将函数 $\frac{1}{z-b}$ 表示成形如 $\sum_{n=0}^{\infty} c_{n}(z-a)^{n}$ 的幂级数，其中 a 与 b 是不相等的复常数.

解 首先将 $\frac{1}{z-b}$写成如下形式：

$$
\frac{1}{z-b}=\frac{1}{(z-a)-(b-a)}=-\frac{1}{b-a}\cdot\frac{1}{1-\frac{z-a}{b-a}}
$$

令 $\zeta = \frac{z - a}{b - a}$，则由 (4.2.5) 式，当 $|\zeta| = \left| \frac{z - a}{b - a} \right| < 1$ 时，有

$$
\begin{aligned}\frac{1}{z-b}&=-\frac{1}{b-a}\cdot\frac{1}{1-\zeta}\\&=-\frac{1}{b-a}\bigg[1+\frac{z-a}{b-a}+\bigg(\frac{z-a}{b-a}\bigg)^{2}+\cdots+\bigg(\frac{z-a}{b-a}\bigg)^{n}+\cdots\bigg]\\&=-\frac{1}{b-a}-\frac{1}{\left(b-a\right)^{2}}(z-a)-\frac{1}{\left(b-a\right)^{3}}(z-a)^{2}-\cdots\\&\quad-\frac{1}{\left(b-a\right)^{n+1}}(z-a)^{n}-\cdots.\\ \end{aligned} \tag{4.2.7}
$$

设 $\left|b-a\right|=R$，则当 $\left|z-a\right|<R$ 时，上式右端级数收敛于和函数 $\frac{1}{z-b}$，并且不难求得上式右端级数的收敛半径为 R。这样，函数 $\frac{1}{z-b}$ 就被表示成 (4.2.7) 式右端的幂级数，正是符合题意的幂级数。

与实变幂级数类似，复变幂级数在其收敛圆内也有下列分析运算性质（证明从略）。

**定理 4.6**　设幂级数 $\sum_{n=0}^{\infty} c_{n}(z-a)^{n}$ 的收敛半径为 $R (0 < R \leqslant +\infty)$，它的和函数为 $f(z)$，即 $f(z)=\sum_{n=0}^{\infty}c_{n}(z-a)^{n}$，则

(1) $f(z)$ 是收敛圆 $\left|z-a\right|=R$ 内的解析函数；

(2) $f(z)$ 在收敛圆内任意阶可导，并且可以逐项求导：

$$
f^{\left(k\right)}\left(z\right)=\left(\begin{array}{c}{\displaystyle\sum_{n=0}^{\infty}c_{n}\left(z{-}a\right)^{n}}\\ \end{array}\right)^{\left(k\right)}=\begin{array}{c}{\displaystyle\sum_{n=k}^{\infty}n\left(n{-}1\right)\cdots\left(n{-}k{+}1\right)c_{n}\left(z{-}a\right)^{n-k}}\\ \end{array};
$$

(3) $f(z)$ 在收敛圆内可积，并且可以逐项积分：

$$
\int_{\Gamma}f(z)\mathrm{d}z=\sum_{n=0}^{\infty}c_{n}\int_{\Gamma}\left(z-a\right)^{n}\mathrm{d}z\quad(\Gamma \text{为收敛圆内任一光滑曲线} ),
$$

或

$$
\int_{a}^{z}f(\zeta)\mathrm{d}\zeta=\sum_{n=0}^{\infty}\frac{c_{n}}{n+1}(z-a)^{n+1}\quad(z \text{为收敛圆内任意一点} ).
$$

## 第三节 泰勒级数

定理4.6指出，具有非零收敛半径的幂级数的和函数在其收敛圆内是一个解析函数。本节将讨论与此相反的问题：任何一个解析函数能否表示成一个幂级数，也就是说，解析函数能否展开成幂级数。人们发现，实变幂级数中的泰勒（Taylor）展开定理在复变幂级数中也成立。

> **注**　讨论已知命题的逆命题是否成立是数学研究中的重要课题，而且此逆命题在实变幂级数中是很有用的结论，它表示满足该定理条件的实变函数可用高阶多项式逼近，从而可以用于较复杂函数的近似计算，研究该函数的性质。人们自然希望复变幂级数也有类似结论。

### 3.1 解析函数的泰勒展开定理

**定理 4.7**　设函数 $f(z)$ 在圆域 $K = \{z \mid |z - z_0|\}$

<R> 内解析, 则在 K 内 $f(z)$ 能唯一地展开成

$$
f(z)=\sum_{n=0}^{\infty}c_{n}(z{-}z_{0})^{n}, \tag{4.3.1}
$$

其中，

$$
\begin{aligned}&c_{_{n}}=\frac{1}{2\pi\mathrm{i}}\oint_{C_{p}}\frac{f(\zeta)}{\left(\zeta-z_{0}\right)^{n+1}}\mathrm{d}\zeta=\frac{f^{(n)}(z_{0})}{n!}\quad(n=0,1,2,\cdots),\\ &C_{_\rho}=\left\{\zeta\mid\mid\zeta-z_{0}\mid=\rho\right\}.\\ \end{aligned}
$$

下面仅给出定理证明的主要思路与步骤.

第一步 利用柯西积分公式给出解析函数 $f(z)$ 在圆域 K 内的积分表达式.

设z为K内任意一点，总能在K内作一圆周 $C_{\rho}=\left|\zeta\right|\left|\zeta-z_{0}\right|=\rho$使z含于 $C_{\rho}$内部(图4.2).根据柯西积分公式，则有

$$
f(z)=\frac{1}{2\pi\mathrm{i}}\oint_{C_{p}}\frac{f(\zeta)}{\zeta-z}\mathrm{d}\zeta. \tag{4.3.2}
$$

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//78f0eb6a-53c1-464e-8669-2a47a138de90/markdown_2/imgs/img_in_image_box_620_112_791_283.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A48Z%2F-1%2F%2F8f7c9f08540d258012b02f3c314c53772b268ad1296745756c322ea52037a7e1"/></div>

第二步 将(4.3.2)式中的被积式 $\frac{f(\zeta)}{\zeta-z}$表示为含有 $z-z_{0}$的正幂次的级数.

<div style="text-align:center">图4.2</div>

因为 $\left|\frac{z-z_{0}}{\zeta-z_{0}}\right|<1$，类似于例4.5中的(4.2.7)式，我们有

$$
\begin{aligned}\frac{1}{\zeta-z}&=\frac{1}{\left(\zeta-z_{0}\right)-\left(z-z_{0}\right)}=\frac{1}{\zeta-z_{0}}\frac{1}{1-\frac{z-z_{0}}{\zeta-z_{0}}}\\&=\frac{1}{\zeta-z_{0}}\left[1+\frac{z-z_{0}}{\zeta-z_{0}}+\left(\frac{z-z_{0}}{\zeta-z_{0}}\right)^{2}+\cdots+\left(\frac{z-z_{0}}{\zeta-z_{0}}\right)^{n}+\cdots\right]\\&=\sum_{n=0}^{\infty}\frac{\left(z-z_{0}\right)^{n}}{\left(\zeta-z_{0}\right)^{n+1}},\end{aligned}
$$

从而

$$
\frac{f(\zeta)}{\zeta-z}=\sum_{n=0}^{\infty}\frac{f(\zeta)}{(\zeta-z_{0})^{n+1}}(z-z_{0})^{n}. \tag{4.3.3}
$$

第三步 将(4.3.3)式两端沿圆周 $C_{\rho}$ 逐项积分后乘以 $\frac{1}{2\pi i}$，并利用高阶导数公式便得到展开式(4.3.1).

$$
\begin{aligned}f(z)&=\frac{1}{2\pi\mathrm{i}}\oint_{C_{\mathrm{p}}}\frac{f(\zeta)}{\zeta-z}\mathrm{d}\zeta\\&=\sum_{n=0}^{\infty}\left[\frac{1}{2\pi\mathrm{i}}\oint_{C_{\mathrm{p}}}\frac{f(\zeta)}{\left(\zeta-z_{0}\right)^{n+1}}\mathrm{d}\zeta\right]\left(z-z_{0}\right)^{n}\\&=\sum_{n=0}^{\infty}c_{n}\left(z-z_{0}\right)^{n},\end{aligned}
$$

其中，

$$
c_{n}=\frac{1}{2\pi i}\oint_{C_{r}}\frac{f(\zeta)}{\left(\zeta-z_{0}\right)^{n+1}}\mathrm{d}\zeta=\frac{f^{(n)}(z_{0})}{n!}\quad(n=0,1,2,\cdots).
$$

> **注**　第三步是不严格的！因为(4.3.3)式右端含有函数 $f(\zeta)$，不能说明该式是幂级数，故不能用定理4.6中的性质(3)对它逐项积分。严格的证明需要先证明该级数在 $C_{p}$上是一致收敛的，超出了本书的要求，有兴趣的读者可参看本书的第一版。

第四步 用反证法证明展开式(4.3.1)的唯一性.假设 $f(z)$在K内能展开为另一幂级数：

$$
f(z)=\sum_{n=0}^{\infty}\widetilde{c}_{n}(z-z_{0})^{n}
$$

易见 $f(z_{0})=\tilde{c}_{0}$，并且由定理4.6中的(2)， $f^{(n)}(z_{0})=\tilde{c}_{n}n!$，故有 $\tilde{c}_{n}=\frac{1}{n!}f^{(n)}(z_{0})$。这就是说，任何在K内的解析函数 $f(z)$ 展开为幂级数的系数都是 $\frac{1}{n!}f^{(n)}(z_{0})$，因而展开式是唯一的。

公式(4.3.1)称为 $f(z)$在 $z_{0}$处的泰勒展开式，其右端的幂级数称为 $f(z)$在 $z_{0}$处的泰勒级数，系数 $c_{n}=\frac{f^{(n)}(z_{0})}{n!}$称为泰勒系数.

如果 $f(z)$ 在区域 D 内解析， $z_{0}$ 为 D 内的任意一点。那么，使定理 4.7 成立的圆域 K 的半径可以增大，只要 K 仍包含在 D 内。若 d 为 $z_{0}$ 到 D 的边界上各点最短的距离，则在以 $z_{0}$ 为中心 d 为半径的圆域 $K_{d}=\{z\mid|z-z_{0}|<d\}$ 内泰勒展开式仍成立，从而可得泰勒展开定理的一般形式如下。

**定理 4.8**　设 $f(z)$ 为区域 D 内的解析函数, $z_{0} \in D$, d 为 $z_{0}$ 到 D 的边界上各点的最短距离, 则当 $\left|z - z_{0}\right| < d$ 时, $f(z)$ 可唯一地展开为幂级数 (4.3.1).

进而，还可以给出泰勒展开式(4.3.1)成立的圆域的半径（即该级数的收敛半径）R的公式.

> **想一想**　请作一简单小结，说明解析函数展开为复变幂级数与高等数学中实变函数展开为实变幂级数有哪些不同点。

**推论 4.2**　设函数 $f(z)$在区域D内解析, $z_{0}\in D$ $\alpha$为 $f(z)$在D内距 $z_{0}$最近的一个奇点，则使展开式(4.3.1)成立的圆域的半径 $R=\left|\alpha-z_{0}\right|$.

对于这个推论，我们不作严格的论证，仅说明如下.因为 $f(z)$在收敛圆内解析,所以它的奇点不可能在收敛圆内.又因为 $f(z)$的所有奇点也不能在收敛圆外,否则,它的收敛半径还可以扩大.所以 $f(z)$至少有一个奇点在收敛圆上.

推论 4.2 还说明，在收敛圆上，幂级数的收敛性与其和函数的解析性并无必然的关系。即使幂级数在其收敛圆上处处收敛，其和函数在收敛圆上仍然至少有一个奇点.例如，易知展开式

$$
f(z)=\sum_{n=1}^{\infty}\frac{z^{n}}{n^{2}}=z+\frac{z^{2}}{2^{2}}+\frac{z^{3}}{3^{2}}+\cdots+\frac{z^{n}}{n^{2}}+\cdots
$$

右端级数的收敛半径为1，在收敛圆 $\left|z\right|=1$上，该级数处处（绝对）收敛（因为它所对应的绝对值级数 $\sum_{n=1}^{\infty}\left|\frac{z^{n}}{n^{2}}\right|=\sum_{n=1}^{\infty}\frac{1}{n^{2}}$收敛）.但由于解析函数与实变函数泰勒展开定理的比较

$$
f^{\prime}(z)=\sum_{n=1}^{\infty}\frac{z^{n-1}}{n}=1+\frac{z}{2}+\frac{z^{2}}{3}+\cdots+\frac{z^{n-1}}{n}+\cdots,
$$

当z沿实轴从圆周 $\left|z\right|=1$内趋于1时， $f'(z)\to\infty$，所以z=1是 $f(z)$的一个奇点.

综合定理4.6与4.8,我们又得到一个刻画函数解析性的等价条件,即函数 $f(z)$在区域D内解析的充要条件是 $f(z)$在D内任一点 $z_{0}$的邻域内可以展开为幂级数 $\sum_{n=0}^{\infty}c_{n}(z-z_{0})^{n}$.因此,能展开为幂级数是解析函数的本质属性,是实变函数所没有的!

### 3.2 求解析函数泰勒展开式的方法

根据泰勒展开定理和幂级数的运算性质，将解析函数展开为幂级数有两种方法。一种是直接展开法，就是直接算出函数 $f(z)$在 $z_{0}$处的各阶导数及泰勒系数，代入展开式(4.3.1)。另一种方法是根据展开的唯一性，借助于一些已知函数的展开式，利用幂级数的代数运算、变量代换运算和分析运算性质求得函数 $f(z)$的展开式，称为间接展开法。由于直接展开法计算复杂，因此常常采用间接展开法。

首先给出几个常用复变初等函数在 z=0 处的泰勒展开式，在形式上它们与高等数学中熟知的相应实变初等函数的展开式是一样的.

指数函数 $e^{i}$ 由于 $e^{i}$ 在复平面内处处解析，并且

$$
\left(\mathrm{e}^{z}\right)^{(n)}\mid_{z=0}=1\quad(n=0,1,2,\cdots),
$$

所以用直接展开法，易知 $e^{z}$ 在 z=0 处的泰勒展开式为

$$
\mathrm{e}^{z}=1+z+\frac{z^{2}}{2!}+\cdots+\frac{z^{n}}{n!}+\cdots\quad(\mid z\mid<+\infty\mathrm{)}.
$$

正弦函数 $\sin z$ 与余弦函数 $\cos z$ 由于这两个函数在复平面内处处解析，并且

$$
\sin z=\frac{\mathrm{e}^{\mathrm{i}z}-\mathrm{e}^{-\mathrm{i}z}}{2\mathrm{i}},\quad\cos z=\frac{\mathrm{e}^{\mathrm{i}z}+\mathrm{e}^{-\mathrm{i}z}}{2},
$$

所以根据展开的唯一性，利用上述 $e^{z}$的展开式以及幂级数的代数运算性质，易得它们在 z=0 的展开式为：

$$
\begin{aligned}\sin z&=z-\frac{z^{3}}{3!}+\frac{z^{5}}{5!}-\cdots+\left(-1\right)^{n}\frac{z^{2n+1}}{\left(2n+1\right)!\}+\cdots\quad\left(\mid z\mid<+\infty\right),\\\cos z&=1-\frac{z^{2}}{2!}+\frac{z^{4}}{4!}-\cdots+\left(-1\right)^{n}\frac{z^{2n}}{\left(2n\right)!}+\cdots\quad\left(\mid z\mid<+\infty\right).\end{aligned}
$$

对数函数(主值分支) $\ln(1+z)$ 由于 $\ln(1+z)$在从z=-1向左沿负实轴剪开的复平面内解析，z=-1是它的一个奇点，故在 $\left|z\right|<1$内可展开为幂级数.又因为 $\left[\ln(1+z)\right]^{\prime}=\frac{1}{1+z}$，利用(4.2.5)式可得 $\frac{1}{1+z}$的泰勒展开式：

$$
\frac{1}{1+z}=1-z+z^{2}-\cdots+\left(-1\right)^{n}z^{n}+\cdots\quad\left(\mid z\mid<1\right).
$$

再利用幂级数的逐项积分性质，在收敛圆 $\left|z\right|<1$ 中任取一条从 0 到 z 的积分曲线 $\Gamma$，将上式两端沿 $\Gamma$ 逐项积分即得

$$
\begin{aligned}\ln\left(1+z\right)&=\int_{0}^{z}\frac{\mathrm{d}\zeta}{1+\zeta}\\&=\int_{0}^{z}\mathrm{d}\zeta-\int_{0}^{z}\zeta\mathrm{d}\zeta+\int_{0}^{z}\zeta^{2}\mathrm{d}\zeta+\cdots+\left(-1\right)^{n}\int_{0}^{z}\zeta^{n}\mathrm{d}\zeta+\cdots,\end{aligned}
$$

所以

$$
\ln\left(1+z\right)=z-\frac{z^{2}}{2}+\frac{z^{3}}{3}-\frac{z^{4}}{4}+\cdots+\left(-1\right)^{n}\frac{z^{n+1}}{n+1}+\cdots\left(\left|z\right|<1\right).
$$

根据展开式的唯一性，上式就是所求的泰勒展开式.

幂函数 $(1+z)^{\alpha}$ 的主值分支 $f(z)=\mathrm{e}^{\alpha\ln(1+z)}$ ( $\alpha$ 为复数), $f(0)=1$.

根据求对数函数（主值分支） $\ln(1+z)$展开式同样的道理，该函数能在 $\left|z\right|<1$内展开为幂级数.又因为

$$
f^{\prime}(z)=\mathrm{e}^{\alpha\ln(1+z)}\cdot\frac{\alpha}{1+z},
$$

所以 $f(z)$满足微分方程$(1+z)f'(z)=\alpha f(z)$，且 $f(0)=1$.

下面，我们利用待定系数法求 $f(z)$ 的泰勒展开式. 设 $f(z) = \sum_{n=0}^{\infty} a_{n} z^{n}$，代入上面的微分方程即得

$$
\begin{aligned}&\left(1+z\right)\left(a_{1}+2a_{2}z+3a_{3}z^{2}+\cdots+n a_{n}z^{n-1}+\cdots\right)\\ &=\alpha\left(a_{0}+a_{1}z+a_{2}z^{2}+a_{3}z^{3}+\cdots+a_{n}z^{n}+\cdots\right),\\ \end{aligned}
$$

整理（合并等式两边同次幂的系数）又得

$$
\begin{aligned}&a_{1}+\left(a_{1}+2a_{2}\right)z+\left(2a_{2}+3a_{3}\right)z^{2}+\left(3a_{3}+4a_{4}\right)z^{3}+\cdots+\left[\left(n-1\right)a_{n-1}+na_{n}\right]z^{n-1}+\cdots\\ &=\alpha a_{0}+\alpha a_{1}z+\alpha a_{2}z^{2}+\alpha a_{3}z^{3}+\cdots+\alpha a_{n-1}z^{n-1}+\cdots.\\ \end{aligned}
$$

比较上式两端同次幂的系数并注意 $a_{0}=f(0)=1$ , 可得

$$
\begin{cases}a_{1}=\alpha a_{0},\\a_{1}+2a_{2}=\alpha a_{1},\\2a_{2}+3a_{3}=\alpha a_{2},\\\cdots\cdots\cdots\cdots\\(n-1)a_{n-1}+na_{n}=\alpha a_{n-1},\\\cdots\cdots\cdots\cdots\end{cases}\Rightarrow\begin{cases}a_{1}=\alpha,\\a_{2}=\dfrac{\alpha(\alpha-1)}{1\cdot2},\\a_{3}=\dfrac{\alpha(\alpha-1)(\alpha-2)}{1\cdot2\cdot3},\\\cdots\cdots\cdots\cdots\\a_{n}=\dfrac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{1\cdot2\cdot3\cdot\cdots\cdot n},\\\cdots\cdots\cdots\cdots\end{cases}
$$

从而所求幂函数的泰勒展开式为

$$
\begin{aligned}(1+z)^{\alpha}&=1+\alpha z+\frac{\alpha(\alpha-1)}{2!}z^{2}+\frac{\alpha(\alpha-1)(\alpha-2)}{3!}z^{3}+\cdots+\\&\quad\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}z^{n}+\cdots\quad(\mid z\mid<1).\end{aligned}
$$

待定系数法也是一种间接展开法.

**例 4.6**　求下列函数在给定点 $z_{0}$ 处的泰勒展开式，并指出它们的收敛半径：

(1) $f(z)=\frac{1}{1-2z-3z^{2}},z_{0}=0$;

$$
f(z)=\frac{1}{z^{2}},z_{0}=1;
$$

(3) $f(z)=\frac{\mathrm{e}^{z-1}}{2-z}, z_{0}=0$ (写出展开式的前三项).

解（1）由于

$$
f(z)=\frac{1}{(1+z)(1-3z)}=\frac{1}{4}\left(\frac{1}{1+z}+\frac{3}{1-3z}\right)
$$

$$
\frac{1}{1+z}=\sum_{n=0}^{\infty}\left(-1\right)^{n}z^{n}=1-z+z^{2}-z^{3}+\cdots+\left(-1\right)^{n}z^{n}+\cdots\quad\left(\left|z\right|<1\right),
$$

$$
\frac{1}{1-3z}=\sum_{n=0}^{\infty}3^{n}z^{n}=1+3z+3^{2}z^{2}+\cdots+3^{n}z^{n}+\cdots\quad\left(\mid z\mid<\frac{1}{3}\right),
$$

所以

$$
\begin{aligned}f(z)&=\frac{1}{4}\left[\quad\sum_{n=0}^{\infty}\quad(-1)^{n}z^{n}+3\quad\sum_{n=0}^{\infty}\quad3^{n}z^{n}\right]\\&=\sum_{n=0}^{\infty}\frac{(-1)^{n}+3^{n+1}}{4}z^{n}\quad\left(\quad|z|<\frac{1}{3}\right).\end{aligned}
$$

因为从 $z_{0}=0$ 到 $f(z)$ 的绝对值最小的奇点 $z=\frac{1}{3}$ 的距离为 $\frac{1}{3}$，故收敛半径 $R=\frac{1}{3}$.

(2)因为

$$
\frac{1}{z}=\frac{1}{1+(z-1)}=\sum_{n=0}^{\infty}(-1)^{n}(z-1)^{n}\quad(\mid z-1\mid<1),
$$

故将上式两边逐项求导即得所求函数在 z=1 处的泰勒展开式：

$$
\frac{1}{z^{2}}=\sum_{n=1}^{\infty}\left(-1\right)^{n-1}n(z-1)^{n-1}\quad\left(\left|z-1\right|<1\right).
$$

显然，它的收敛半径 R=1.

(3)因为 $f(z)=\frac{\mathrm{e}^{z-1}}{2-z}$在圆域 $\left|z\right|<2$内解析，在圆周 $\left|z\right|=2$上有一奇点z=2，所以它在 $\left|z\right|<2$内能展开为幂级数，收敛半径R=2。又

$$
\mathrm{e}^{z-1}=\frac{1}{\mathrm{e}}\left(1+z+\frac{z^{2}}{2!}+\cdots+\frac{z^{n}}{n!}+\cdots\right)\quad\left(\mid z\mid<+\infty\right),
$$

$$
\frac{1}{2-z}=\frac{1}{2}\frac{1}{1-\frac{z}{2}}=\frac{1}{2}\left(1+\frac{z}{2}+\frac{z^{2}}{2^{2}}+\cdots+\frac{z^{n}}{2^{n}}+\cdots\right)\quad\left(\left.\mid z\right|<2\right),
$$

解析函数展开为泰勒级数的方法小结故在 $|z|<2$ 内将上面两式两端分别相乘，可求得该函数的泰勒展开式（前三项）：

$$
\frac{\mathrm{e}^{z-1}}{2-z}=\frac{1}{2\mathrm{e}}\left[1+\left(\frac{1}{2}+1\right)z+\left(\frac{1}{2}+\frac{1}{2^2}+\frac{1}{2!}\right)z^2+\cdots\right].
$$

## 第四节 洛朗级数

在上一节中我们已经看到，一个在以 $z_{0}$ 为中心的圆域 $\left|z-z_{0}\right|<R$ 内的解析函数 $f(z)$，在该圆域内可以展开成 $z-z_{0}$ 的幂级数，即泰勒级数。但在许多实际问题中经常碰到一些在 $z_{0}$ 处不解析，而在 $z_{0}$ 的某去心邻域内解析的函数，它们在 $z_{0}$ 的邻域内不能用 $z-z_{0}$ 的幂级数来展开。因此，本节将讨论在以 $z_{0}$ 为中心的圆环域内的解析函数能否用某种级数来展开的问题。

### 4.1 解析函数的洛朗展开定理

##### 双边幂级数

圆环域内的解析函数是否一定能展开为级数呢？我们先看下面的例子.

函数 $f(z)=\frac{1}{z(1-z)}$在z=0与z=1都不解析，但它在这两点的去心邻域 $0<|z|<1$与 $0<|z-1|<1$内处处解析.首先考察在圆环域 $0<|z|<1$内的情形.此时，显然有

$$
f(z)=\frac{1}{z}+\frac{1}{1-z}.
$$

当 $\left|z\right|<1$时，则有

$$
f(z)=z^{-1}+1+z+z^{2}+\cdots+z^{n}+\cdots,
$$

因此， $f(z)$ 在 $0<|z|<1$ 内可以展开为级数.

用类似的方法可知，在圆环域 $0<|z-1|<1$ 内 $f(z)$ 也可以展开为级数。事实上，

$$
\begin{aligned}f(z)&=\frac{1}{1-z}\bigg[\frac{1}{1-(1-z)}\bigg]\\&=\frac{1}{1-z}\big[1+(1-z)+(1-z)^{2}+\cdots+(1-z)^{n}+\cdots\big]\\&=\left(1-z\right)^{-1}+1+(1-z)+(1-z)^{2}+\cdots+(1-z)^{n-1}+\cdots.\\ \end{aligned}
$$

由此可见，该函数在两个圆环域内都能展开为级数，只是这两个级数中既含有z（或1-z）的正（整数）幂项，也含有负（整数）幂项罢了。人们发现，还有很多在圆环内的解析函数可以展开为这类级数。受此启发人们猜测，在圆环域 $0\leq R_{1}<|z-z_{0}|<R_{2}$内的任一解析函数都可以展开成形如上述类型的级数：

$$
\begin{aligned}\sum_{n=-\infty}^{+\infty}c_{n}\left(z-z_{0}\right)^{n}&=\cdots+c_{-n}\left(z-z_{0}\right)^{-n}+\cdots+c_{-1}\left(z-z_{0}\right)^{-1}+\\&\quad c_{0}+c_{1}\left(z-z_{0}\right)+\cdots+c_{n}\left(z-z_{0}\right)^{n}+\cdots\\&=\sum_{n=1}^{+\infty}c_{-n}\left(z-z_{0}\right)^{-n}+\sum_{n=0}^{+\infty}c_{n}\left(z-z_{0}\right)^{n}.\end{aligned} \tag{4.4.1}
$$

> **注**　此处采用了所谓“合情推理”的思想方法，就是说，从某些特例出发，分析发掘出某些共性和规律，探索它是否可推广，具有一般性，常用于发现问题，是研究数学的一种重要方法。但这种“合情推理”正确与否，还需要严格论证。

通常称形如(4.4.1)的级数为双边幂级数.

上述猜测是否正确.还需要用严格的逻辑推理来证明.在证明之前,先讨论这类级数的收敛性.

双边幂级数(4.4.1)中的正幂项(含常数项)部分 $\sum_{n=0}^{+\infty} c_n (z - z_0)^n$ 是一个通常的幂级数. 设它的收敛半径为 $R_2$, 则当 $|z - z_0| < R_2$ 时, 该级数收敛, 当 $|z - z_0| > R_2$ 时发散. 负幂项部分 $\sum_{n=1}^{+\infty} c_{-n} (z - z_0)^{-n}$ 虽然是一个新型的级数, 但若令 $\zeta = (z - z_0)^{-1}$, 就变成一个关于 $\zeta$ 的通常幂级数 $\sum_{n=1}^{+\infty} c_{-n} \zeta^n$. 设其收敛半径为 $R$, 则当 $|\zeta| < R$ 时收敛, 当 $|\zeta| > R$ 时发散. 为了判定原来负幂项级数的收敛性, 只要将 $\zeta$ 用 $(z - z_0)^{-1}$ 代回去就可以了. 令 $R_1 = \frac{1}{R}$, 则当 $|z - z_0| > R_1$ 时负幂项级数收敛, 当 $|z - z_0| < R_1$ 时发散.

由于双边幂级数中正幂项与负幂项分别排列在常数项 $c_{0}$ 的两边，各无穷尽，因此这类级数没有首项，也不能像幂级数那样用前 n 项的部分和的极限来定义它的敛散性。对于双边幂级数，我们规定它的敛散性如下：当且仅当正幂项部分和负幂项部分同时收敛时，称该双边幂级数（4.4.1）收敛。显然，当 $R_{1} > R_{2}$ 时，正幂项部分与负幂项部分没有共同的收敛区域（图4.3(a)）。当 $R_{1} < R_{2}$ 时，这两部分才有共同的收敛区域，即圆环域 $R_{1} < |z - z_{0}| < R_{2}$（图4.3(b)），这个圆环域就是该双边幂级数的收敛域（在圆环域的边界 $|z - z_{0}| = R_{1}$ 与 $|z - z_{0}| = R_{2}$ 上既可能有收敛点，也可能有发散点），其中 $R_{1}$ 可以为零， $R_{2}$ 可以为 $+ \infty$。

双边幂级数(4.4.1)在收敛圆环域 $R_{1}<|z-z_{0}|<R_{2}$ 内也具有通常的幂级数在收敛圆域内所具有的类似性质.例如,可以证明, **它在收敛圆环域内的和函数是解析函数**, **而且可以逐项求导、逐项积分等**.

##### 解析函数的洛朗展开定理

我们将上面的“猜测”表述为下面的洛朗展开定理.

**定理 4.9**　设 $f(z)$ 在圆环域 $R_{1} < |z - z_{0}| < R_{2}$ 内解析，则在此圆环域内

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//b2e79c4b-d57d-4294-9555-4f4e3e0cc149/markdown_0/imgs/img_in_image_box_451_984_628_1153.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A47Z%2F-1%2F%2F9a3a410714733fb556aed105dbaf7f94948f9b31854de5d3661183274af83c22"/></div>

<div style="text-align:center">(a)</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//b2e79c4b-d57d-4294-9555-4f4e3e0cc149/markdown_0/imgs/img_in_image_box_672_993_822_1144.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A47Z%2F-1%2F%2F74041090ed168fd478730f364c2d8baef8ae1c44293a3992bcaf0f488476538d"/></div>

<div style="text-align:center">（b）</div>

<div style="text-align:center">图4.3</div>

$f(z)$必能唯一地展开成双边幂级数：

$$
f(z)=\sum_{n=-\infty}^{+\infty}c_{n}(z{-}z_{0})^{n}, \tag{4.4.2}
$$

其中

$$
c_{n}=\frac{1}{2\pi\mathrm{i}}\oint_{C}\frac{f(\zeta)}{\left(\zeta-z_{0}\right)^{n+1}}\mathrm{d}\zeta\quad(n=0,\pm1,\pm2,\cdots), \tag{4.4.3}
$$

C 为该圆环域内绕 $z_{0}$ 的任一正向简单闭曲线.

该定理的证明思路与步骤同泰勒定理大体类似，由于篇幅较长，而且所用的某些知识超出本课的要求，故从略.

公式(4.4.2)称为函数 $f(z)$在点 $z_{0}$处的洛朗展开式，它右端的级数称为 $f(z)$在点 $z_{0}$处的洛朗级数。其中正幂项部分 $\sum_{n=0}^{+\infty}c_{n}(z-z_{0})^{n}$与负幂项部分 $\sum_{n=1}^{+\infty}c_{-n}(z-z_{0})^{-n}$分别称为洛朗级数的解析部分与主要部分。

在下一章中，将要讨论解析函数在孤立奇点邻域内的性质及留数理论，就需要把在某些 $z_{0}$ 处不解析，而在 $z_{0}$ 的去心邻域或以 $z_{0}$ 为中心的圆环域内解析的函数展开成洛朗级数.

### 4.2 求圆环域内解析函数洛朗展开式的方法

定理4.9给出了求圆环域内解析函数洛朗展开式的基本方法，只要利用公式(4.4.3)计算出系数 $c_{n}$就可以了。这个方法也称为直接展开法。但是该系数公式是用积分来表示的，所以计算往往比较麻烦。根据洛朗展开式的唯一性，也可以像求函数的泰勒展开式那样，借助于一些已知的初等函数的泰勒展开式，利用级数的代数运算、变量代换、逐项求导与逐项积分等方法得到所求函数的洛朗展开式，这种方法（也称为间接展开法）会更加简便易行，从下面的例4.7读者可以很清楚地看到这一点。

**例 4.7**　将函数 $f(z)=\frac{\mathrm{e}^{z}-1}{z^{3}}$ 在圆环域 $0<|z|<+\infty$ 内展开为洛朗级数.

解法1 利用直接展开法.设 C 为圆环域 $0 < |z| < +\infty$ 内任意一条正向简单闭曲线,根据(4.4.3)式,洛朗系数

$$
c_{n}=\frac{1}{2\pi i}\oint_{C}\frac{\mathrm{e}^{\zeta}-1}{\zeta^{n+4}}\mathrm{d}\zeta\quad(n=0,\pm1,\pm2,\cdots).
$$

当 $n+4\leq0$（即 $n\leq-4$）时，由于 $\left(\mathrm{e}^{z}-1\right)z^{-n-4}$在该圆环域内解析，故由柯西-古萨基本定理, $c_{n}=0(n\leqslant-4)$.当 $n\geqslant-3$时,由高阶导数公式知

$$
c_{n}=\frac{1}{2\pi i}\oint_{C}\frac{\mathrm{e}^{\zeta}-1}{\zeta^{n+4}}\mathrm{d}\zeta=\frac{1}{(n+3)!}\left(\mathrm{e}^{\zeta}-1\right)^{(n+3)}\bigg|_{\zeta=0}=\left\{\begin{array}{cc}0,&n=-3,\\ \frac{1}{(n+3)!},&n\geqslant-2.\end{array}\right.
$$

所以

$$
\begin{aligned}\frac{\mathrm{e}^{z}-1}{z^{3}}&=\sum_{n=-2}^{+\infty}\frac{z^{n}}{\left(n+3\right)!!}\\&=\frac{1}{z^{2}}+\frac{1}{2!}\cdot\frac{1}{z}+\frac{1}{3!}+\frac{1}{4!}z+\frac{1}{5!}z^{2}+\cdots\quad\left(0<\mid z\mid<+\infty\right).\end{aligned}
$$

解法2 利用间接展开法.由于

$$
\sum_{n=0}^{\infty}\frac{z^{n}}{n!}-1=z+\frac{z^{2}}{2!}+\frac{z^{3}}{3!}+\frac{z^{4}}{4!}+\cdots+\frac{z^{n}}{n!}+\cdots,
$$

所以

$$
\begin{aligned}\frac{\mathrm{e}^{z}-1}{z^{3}}&=\frac{1}{z^{3}}\left(z+\frac{z^{2}}{2!}+\frac{z^{3}}{3!}+\frac{z^{4}}{4!}+\frac{z^{5}}{5!}+\cdots\right)\\&=\frac{1}{z^{2}}+\frac{1}{2!}\cdot\frac{1}{z}+\frac{1}{3!}+\frac{1}{4!}z+\frac{1}{5!}z^{2}+\cdots\quad\left(0<\mid z\mid<+\infty\right).\end{aligned}
$$

上述两种方法相比，前者要复杂得多。因此，在求函数的洛朗展开式时，大多采用间接展开法。

**例 4.8**　将函数 $f(z)=\frac{1}{(z+1)(2-z)}$ 分别在圆环域：

(1) $0 < |z| < 1$; (2) $1 < |z| < 2$; (3) $2 < |z| < +\infty$

内展开为洛朗级数.

解 由于函数 $f(z)$ 在三个给定的圆环域内是处处解析的，所以它在这些区域内都可以展开为洛朗级数.

(1)由于

$$
f(z)=\frac{1}{3}\left(\frac{1}{z+1}+\frac{1}{2-z}\right),
$$

并且在圆环域 $0 < |z| < 1$ (图 4.4(a)) 内， $|z| < 1$， $\left| \frac{z}{2} \right| < 1$，所以

$$
\frac{1}{1+z}=1-z+z^{2}-z^{3}+\cdots+(-1)^{n}z^{n}+\cdots,
$$

$$
\frac{1}{2-z}=\frac{1}{2}\cdot\frac{1}{1-\frac{z}{2}}=\frac{1}{2}\left(1+\frac{z}{2}+\frac{z^{2}}{2^{2}}+\cdots+\frac{z^{n}}{2^{n}}+\cdots\right)
$$

从而可得

$$
\begin{aligned}f(z)&=\frac{1}{3}\Biggl[1-z+z^{2}-z^{3}+\cdots+(-1)^{n} z^{n}+\cdots+\frac{1}{2}\Biggl(1+\frac{z}{2}+\frac{z^{2}}{2^{2}}+\cdots+\frac{z^{n}}{2^{n}}+\cdots\Biggr)\Biggr]\\&=\frac{1}{3}\sum_{n=0}^{\infty}\Biggl[(-1)^{n}+\frac{1}{2^{n+1}}\Biggr]z^{n}.\end{aligned}
$$

(2) 由于在圆环域 $1 < |z| < 2$ (图 4.4(b)) 内， $\left|\frac{1}{z}\right| < 1$，并且 $\left|\frac{z}{2}\right| < 1$，所以

$$
\frac{1}{z+1}=\frac{1}{z}\cdot\frac{1}{1+\frac{1}{z}}=\frac{1}{z}\sum_{n=0}^{\infty}\frac{(-1)^{n}}{z^{n}},
$$

$$
\frac{1}{2-z}=\frac{1}{2}\cdot\frac{1}{1-\frac{z}{2}}=\frac{1}{2}\sum_{n=0}^{\infty}\left(\frac{z}{2}\right)^{n},
$$

从而有

$$
\begin{aligned}f(z)=\frac{1}{3}\left[\frac{1}{z}\sum_{n=0}^{\infty}\frac{(-1)^{n}}{z^{n}}+\frac{1}{2}\sum_{n=0}^{\infty}\left(\frac{z}{2}\right)^{n}\right]\\=\frac{1}{3}\sum_{n=0}^{\infty}\frac{(-1)^{n}}{z^{n+1}}+\frac{1}{3}\sum_{n=0}^{\infty}\frac{z^{n}}{2^{n+1}}.\end{aligned}
$$

(3) 在圆环域 $2<|z|<+\infty$ (图 4.4(c)) 内，由于 $\left|\frac{1}{z}\right|<1, \left|\frac{2}{z}\right|<1$，故

$$
\begin{aligned}f(z)&=\frac{1}{3}\left(\frac{1}{z}\cdot\frac{1}{1+\frac{1}{z}}-\frac{1}{z}\cdot\frac{1}{1-\frac{2}{z}}\right)\\&=\frac{1}{3}\left[\frac{1}{z}\sum_{n=0}^{\infty}\frac{\left(-1\right)^{n}}{z^{n}}-\frac{1}{z}\sum_{n=0}^{\infty}\frac{2^{n}}{z^{n}}\right]\\&=\frac{1}{3}\sum_{n=0}^{\infty}\frac{\left(-1\right)^{n}-2^{n}}{z^{n+1}}.\end{aligned}
$$

> **注意**　函数 $f(z)$ 在以 $z_{0}$ 为中心的圆环域内的洛朗级数尽管含有 $z-z_{0}$ 的负幂项，而且 $z_{0}$ 是这些项的奇点，但 $z_{0}$ 不一定是 $f(z)$ 本身的奇点。例如，例4.8中的 $z_{0}=0$ 是各负幂项的奇点，但不是函数 $f(z)$ 的奇点，而例4.7中的 $z_{0}=0$ 却是 $f(z)$ 本身的奇点。

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//93702a8c-f274-4f90-a9aa-587dc04c994f/markdown_1/imgs/img_in_image_box_121_82_280_247.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A58Z%2F-1%2F%2F80a4cf774436a4c18cc9dffbcd513cd3e1f8a3b91a3ccb286a4deec4c082eac5"/></div>

<div style="text-align:center">(a)</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//93702a8c-f274-4f90-a9aa-587dc04c994f/markdown_1/imgs/img_in_image_box_306_64_497_256.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A58Z%2F-1%2F%2F7d4381a0f95077de113d37a220e88de9d356e030eb5d954ae0d4c29dca516d0d"/></div>

<div style="text-align:center">(b)</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//93702a8c-f274-4f90-a9aa-587dc04c994f/markdown_1/imgs/img_in_image_box_531_63_716_256.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A58Z%2F-1%2F%2F93eb4711e9572299274da03cae78cf4e43ab3a90de8d553f2babd215516e4540"/></div>

<div style="text-align:center">(c)</div>

<div style="text-align:center">图4.4</div>

**例 4.9**　求函数 $f(z)=\frac{1}{z^{2}(z-1)^{2}}$ 在以 z=1 为中心的圆环域内的洛朗展开式.

解 题中所给函数 $f(z)$ 在复平面内有两个奇点 z=0 与 z=1，并且要求该函数在 z=1 处的洛朗展开式. 由于 $f(z)$ 在以 z=1 为中心的圆环域有（由奇点 z=0 分隔开的）两个: (1) $0 < |z-1| < 1$; (2) $1 < |z-1| < +\infty$，所以，它在 z=1 处有两个不同的洛朗展开式，应当分别来求. 求解的关键在于将 $\frac{1}{z^{2}}$ 在这两个圆环域内展开成 z-1 的级数.因为 $\frac{\mathrm{d}}{\mathrm{d}z}\left(\frac{1}{z}\right)=-\frac{1}{z^{2}}$，所以，只要能将 $\frac{1}{z}$展开为z-1 的级数，然后再对该展开式两端逐项求导就可以了.

(1)在 $0 < |z - 1| < 1$ 内，由于

$$
\frac{1}{z}=\frac{1}{1+(z-1)}=\sum_{n=0}^{\infty}(-1)^{n}(z-1)^{n},
$$

所以，

$$
\begin{aligned}f(z)&=\frac{1}{(z-1)^{2}}\frac{\mathrm{d}}{\mathrm{d}z}\bigg(-\frac{1}{z}\bigg)\\&=\frac{1}{(z-1)^{2}}\frac{\mathrm{d}}{\mathrm{d}z}\left[\sum_{n=0}^{\infty}\left(-1\right)^{n+1}(z-1)^{n}\right]\\&=\frac{1}{(z-1)^{2}}\sum_{n=1}^{\infty}\left(-1\right)^{n+1}n(z-1)^{n-1}=\sum_{n=1}^{\infty}\left(-1\right)^{n+1}n(z-1)^{n-3}.\end{aligned}
$$

(2) 在 $1 < |z - 1| < +\infty$ 内，由于 $\left| \frac{1}{z - 1} \right| < 1$，所以

$$
\frac{1}{z}=\frac{1}{1+(z-1)}=\frac{1}{z-1}\cdot\frac{1}{1+\frac{1}{z-1}}=\sum_{n=0}^{\infty}\frac{(-1)^{n}}{(z-1)^{n+1}},
$$

从而得

$$
\begin{aligned}f(z)&=\frac{1}{(z-1)^{2}}\frac{\mathrm{d}}{\mathrm{d}z}\Big(-\frac{1}{z}\Big)=-\frac{1}{(z-1)^{2}}\cdot\frac{\mathrm{d}}{\mathrm{d}z}\Big[\sum_{n=0}^{\infty}\frac{(-1)^{n}}{(z-1)^{n+1}}\Big]\\&=-\frac{1}{(z-1)^{2}}\sum_{n=0}^{\infty}\frac{(-1)^{n+1}(n+1)}{(z-1)^{n+2}}\\&=\sum_{n=0}^{\infty}(-1)^{n}\frac{n+1}{(z-1)^{n+4}}.\end{aligned}
$$

> **想一想**　例4.9中的函数 $f(z)$在z=1 处有两个不同的洛朗展开式，试问这与洛朗展开式的唯一性相矛盾吗？为什么？

在本节最后，我们来说明函数的洛朗级数与泰勒级数的关系。前面已经指出，若函数 $f(z)$在 $z_{0}$的某邻域（以 $z_{0}$为中心，以 $z_{0}$到距 $z_{0}$最近的 $f(z)$的奇点之间的距离为半径的圆域）内解析，则在此邻域内 $f(z)$可以展开为泰勒级数；若 $f(z)$在以 $z_{0}$为中心的圆环域内解析，则 $f(z)$可以展开为洛朗级数。这是两类不同的级数，主要区别是：（1）一般情况下，洛朗级数中含有 $z-z_{0}$的负幂项，而泰勒级数仅泰勒级数与洛朗级数的比较含正幂项；(2) 两类级数的系数公式不同，泰勒系数可以表示为微分形式 $c_{n}=\frac{f^{(n)}(z_{0})}{n!}$，而洛朗级数中的系数公式一般只能表示为积分形式（见(4.4.3)式）。这是因为 $z_{0}$ 可能为 $f(z)$ 的奇点。即使 $z_{0}$ 不是 $f(z)$ 的奇点，在圆环域的内圆周 $\left|z-z_{0}\right|=r$ 内（因而在简单闭曲线 C 内）还可能存在 $f(z)$ 的其他奇点，因而 $f(z)$ 在 C 内不是处处解析的，不能利用高阶导数公式将系数 $c_{n}$ 表示成微分形式。然而，当 $f(z)$ 在内圆周 $\left|z-z_{0}\right|=r$ 内处处解析时，根据柯西-古萨基本定理，

$$
c_{-n}=\frac{1}{2\pi\mathrm{i}}\oint_{c}\left(\zeta-z_{0}\right)^{n-1}f(\zeta)\mathrm{d}\zeta=0\quad(n=1,2,\cdots).
$$

在这种情况下，洛朗级数只含有 $z-z_{0}$的正幂项，其系数公式也与泰勒系数一样，从而洛朗级数就转化为泰勒级数。因此，洛朗级数是泰勒级数的推广，而泰勒级数是洛朗级数的特殊情形。

## 习题

1. 下列数列 $\{\alpha_{n}\}$ 是否收敛？如果收敛，求出它们的极限：

   (1) $\alpha_{n}=\frac{1+ni}{1-ni}$;

   (2) $\alpha_{n}=\left(1+\frac{i}{2}\right)^{-n}$;

   (3) $\alpha_{n}=(-1)^{n}+\frac{i}{n+1};$

   (4) $\alpha_n = e^{-n\pi i/2}$;

   (5) $\alpha_n = \frac{1}{n} e^{-n \pi i/2}$.

2. 证明：

   $$
   \begin{aligned}\lim_{n\to\infty}\alpha^{n}=\left\{\begin{aligned}&0,&|\alpha|<1,\\&\infty,&|\alpha|>1,\\&1,&\alpha=1,\\& \text{不存在} ,&|\alpha|=1,\alpha\end{aligned}\right.\end{aligned}
   $$

3. 判别下列级数的绝对收敛性与收敛性：

   (1) $\sum_{n=1}^{\infty}\frac{i^{n}}{n};$

   (2) $\sum_{n=2}^{\infty}\frac{i^{n}}{\ln n};$

   (3) $\sum_{n=0}^{\infty}\frac{(6+5i)^{n}}{8^{n}}$;

   (4) $\sum_{n=0}^{\infty}\frac{\cos in}{2^{n}}$;

   (5) $\sum_{n=0}^{\infty}\frac{(1+\mathrm{i})^{n}}{2^{\frac{n}{2}}\sin\mathrm{i}n}$

4. 下列命题是否正确？为什么？

   (1)每个幂级数在它的收敛圆周上处处收敛；

   (2)每个幂级数的和函数在收敛圆内可能有奇点；

   (3)每个在 $z_{0}$连续的函数必能在 $z_{0}$的邻域内展开成泰勒级数.

5. 回答下列问题：

   (1)幂级数 $\sum_{n=0}^{\infty}c_{n}(z-2)^{n}$ 能在 z=0 处收敛而在 z=3 处发散吗？为什么？

   (2) 若幂级数 $\sum_{n=1}^{\infty} c_{n} z^{n}$ 在点 z = -3 + 4i 处条件收敛，你能据此得到该级数的收敛半径吗？若能，给出收敛半径的值，否则，说明理由。

6. 求下列幂级数的收敛半径：

   (1) $\sum_{n=1}^{\infty} \frac{z^n}{n^p} (p \in \mathbb{N}_+)$; (2) $\sum_{n=1}^{\infty} \frac{(n!)^2}{n^n} z^n$;

   (3) $\sum_{n=0}^{\infty} (1 + i)^n z^n$; (4) $\sum_{n=1}^{\infty} e^{\frac{z}{1 + n}} z^n$;

   (5) $\sum_{n=1}^{\infty} \mathrm{ch}\left(\frac{\mathrm{i}}{n}\right) (z - 1)^n$; (6) $\sum_{n=1}^{\infty} \left(\frac{z}{\ln \mathrm{in}}\right)^n$.

7. 如果 $\sum_{n=0}^{\infty} c_{n} z^{n}$ 的收敛半径为 R，证明 $\sum_{n=0}^{\infty} (\operatorname{Re} c_{n}) z^{n}$ 的收敛半径 $\geq R$.

   （提示： $|\left(\operatorname{Re} c_{n}\right)z^{n}| \leqslant |c_{n}||z|^{n}$）

8. 证明：如果 $\lim_{n\to\infty}\frac{a_{n+1}}{a_n}$ 存在，那么，下列三个幂级数

   $$
   \sum a_{n}z^{n},\quad\sum\frac{a_{n}}{n+1}z^{n+1},\quad\sum na_{n}z^{n-1},
   $$

   有相同的收敛半径.

9. 设级数 $\sum_{n=0}^{\infty}c_{n}$ 收敛，而 $\sum_{n=0}^{\infty}|c_{n}|$ 发散，证明幂级数 $\sum_{n=0}^{\infty}c_{n}z^{n}$ 的收敛半径为 1.

10. 如果级数 $\sum_{n=0}^{\infty}c_{n}z^{n}$ 在它的收敛圆周上一点 $z_{0}$ 处绝对收敛，证明它在收敛圆所围的闭区域上绝对收敛.

11. 我们知道，函数 $\frac{1}{1+x^{2}}$当x为任何实数时，都有确定的值，但它的泰勒展开式： $\frac{1}{1+x^{2}}=1-x^{2}+x^{4}-\cdots$却仅当 $\left|x\right|<1$时成立，试说明其原因.

12. 把下列各函数展开成 z 的幂级数，并指出它们的收敛半径：

   (1) $\frac{1}{1+z^{3}}$; (2) $\frac{1}{\left(1+z^{2}\right)^{2}}$; (3) $\cos z^{2}$;

   (4) sh z; (5) ch z; (6) $e^{z}\sin z^{2}$;

   (7) $\mathrm{e}^{\frac{z}{2-1}}$; (8) $\sin\frac{1}{1-z}$.

   （提示： $\sin\frac{1}{1-z}=\sin\left(1+\frac{z}{1-z}\right)=\sin1\cos\frac{z}{1-z}+\cos1\sin\frac{z}{1-z}$）

13. 求下列各函数在指定点 $z_{0}$ 处的泰勒展开式，并确定它们的收敛半径(1) $\frac{z-1}{z+1},z_{0}=1$; (2) $\frac{z}{(z+1)(z+2)},z_{0}=2$;

   (3) $\frac{1}{z^{2}},z_{0}=-1;$ (4) $\frac{1}{4-3z},z_{0}=1+i;$

   (5) $\tan z, z_{0} = \frac{\pi}{4};$ (6) $\arctan z, z_{0} = 0.$

14. 证明不等式： $|e^z - 1| \leqslant e^{|z|} - 1 \leqslant |z| e^{|z|}$， $z \in \mathbb{C}$。

   （提示：利用 $e^{i}$在z=0处的泰勒展开式。）

15. 为什么在区域 $\left|z\right|<R$ 内解析且在区间 $(-R,R)$ 取实数值的函数 $f(z)$ 展开成 $z$ 的幂级数时，展开式的系数都是实数？

16. 证明在 $f(z) = \cos\left(z + \frac{1}{z}\right)$ 以 z 的各次幂表示出来的洛朗展开式中的各系数为

   $$
   c_{n}=\frac{1}{2\pi}\int_{0}^{2\pi}\cos(2\cos\theta)\cos n\theta\mathrm{d}\theta,\quad(n=0,\pm1,\pm2,\cdots).
   $$

   （提示：在公式(4.4.3)中，取C为 $\left|z\right|=1$，在此圆上设积分变量 $\zeta=\mathrm{e}^{i\theta}$，然后证明表示 $c_{n}$的积分的虚部等于零。）

17. 下列推理是否正确？并说明理由.

   用长除法得

   $$
   \frac{z}{1-z}=z+z^{2}+z^{3}+z^{4}+\cdots,
   $$

   $$
   \frac{z}{z-1}=1+\frac{1}{z}+\frac{1}{z^{2}}+\frac{1}{z^{3}}+\cdots.
   $$

   因为

   $$
   \begin{aligned}\frac{z}{1-z}+\frac{z}{z-1}&=0,\\ \cdots+\frac{1}{z^{3}}+\frac{1}{z^{2}}+\frac{1}{z}+1+z+z^{2}+z^{3}+z^{4}+\cdots&=0.\end{aligned}
   $$

   斤以

18. 把下列各函数在指定的圆环域内展开成洛朗级数：

   (1) $\frac{1}{(z^2+1)(z-2)}, 1 < |z| < 2$;

   (2) $\frac{1}{z(1-z)^{2}},0<|z|<1,0<|z-1|<1;$

   (3) $\frac{1}{(z-1)(z-2)}$, $0 < |z-1| < 1$, $1 < |z-2| < +\infty$;

   (4) $e^{\frac{1}{1-z}}$, $1 < |z| < +\infty$;

   (5) $\frac{1}{z^{2}(z-i)}$，在以i为中心的圆环域内；

   (6) $\sin\frac{1}{1-z}$，在 z=1 的去心邻域内；

   (7) $\frac{(z-1)(z-2)}{(z-3)(z-4)}$, $3 < |z| < 4$, $4 < |z| < +\infty$.

19. 如果 k 为满足不等式 $k^{2}<1$ 的实数，证明：

   $$
   \sum_{n=0}^{\infty}k^{n}\sin(n+1)\theta=\frac{\sin\theta}{1-2k\cos\theta+k^{2}};
   $$

   $$
   \sum_{n=0}^{\infty}k^{n}\cos\left(n+1\right)\theta=\frac{\cos\theta-k}{1-2k\cos\theta+k^{2}}.
   $$

   （提示：对 $|z| > k$ 展开 $(z-k)^{-1}$ 成洛朗级数，并在展开式的结果中置 $z = e^{i\theta}$，再令两边的实部与实部相等，虚部与虚部相等。）

20. 如果 C 为正向圆周 $|z|=3$，求积分 $\oint_{C} f(z) \, dz$ 的值。设 $f(z)$ 为(1) $\frac{1}{z(z+2)};$ (2) $\frac{z+2}{(z+1)z};$ (3) $\frac{1}{z(z+1)^{2}};$ (4) $\frac{z}{(z+1)(z+2)}.$

21. 试求积分 $\oint_{C}\left(\sum_{n=-2}^{\infty}z^{n}\right)dz$ 的值，其中 C 为单位圆 $\left|z\right|=1$ 内部任何一条不经过原点的简单闭曲线.

22. 设 $\frac{1}{1-z-z^{2}}=\sum_{n=0}^{\infty}c_{n}z^{n}$，证明 $c_{n}=c_{n-1}+c_{n-2}$，求出该展开式的前5项及其收敛圆。(提示：对 $(1-z-z^{2})\sum_{n=0}^{\infty}c_{n}z^{n}=1$ 利用待定系数法，比较同次幂的系数.)

