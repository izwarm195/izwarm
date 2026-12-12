---
title: "第二章 解析函数"
slug: "complex/lectures/ch2"
description: "所谓解析函数是指一类具有某种特性的可导(可微)复变函数.由于它在理论和实际问题中的广泛应用,因此成为复变函数研究的主要对象.本章先将实变函数的导数和微分的定义推广到复变函数,着重阐述解析函数的概念以及判定函数解析性的充要条件;然后将常见的实变初等函数推广到复数领域中,讨论它们的解…"
publishDate: "2026-11-27"
createdAt: "2026-11-27T00:00:00Z"
tags: ["math","complex-analysis","textbook","complex"]
series: ["Complex","复变函数"]
---

# 第二章 解析函数

所谓解析函数是指一类具有某种特性的可导(可微)复变函数.由于它在理论和实际问题中的广泛应用,因此成为复变函数研究的主要对象.本章先将实变函数的导数和微分的定义推广到复变函数,着重阐述解析函数的概念以及判定函数解析性的充要条件;然后将常见的实变初等函数推广到复数领域中,讨论它们的解析性以及推广到复数领域以后出现的重要特性.

## 第一节 解析函数的概念及其判定

### 1.1 复变函数的导数与微分

复变函数导数的定义在形式上与高等数学中一元实变函数导数的定义是一致的.

**定义 2.1**　设函数 $w = f(z)$ 定义于区域 $D \subseteq \mathbb{C}$，点 $z_0, z_0 + \Delta z \in D$。若极限

$$
\lim_{\Delta z\to0}\frac{\Delta w}{\Delta z}=\lim_{\Delta z\to0}\frac{f(z_{0}+\Delta z)-f(z_{0})}{\Delta z}
$$

对复变函数导数概念的一个错误理解存在，则称 $f(z)$在 $z_{0}$可导，并称该极限值为 $f(z)$在 $z_{0}$的导数，记作

$$
f^{\prime}\left(z_{0}\right)=\frac{\mathrm{d}w}{\mathrm{d}z}\bigg|_{z=z_{0}}=\lim_{\Delta z\to0}\frac{f\left(z_{0}+\Delta z\right)-f\left(z_{0}\right)}{\Delta z}. \tag{2.1.1}
$$

若函数 $f(z)$ 在区域 D 内处处可导，则称 $f(z)$ 在 D 内可导.

应当注意，同第一章中函数的极限定义一样，

(2.1.1)式中 $z_{0}+\Delta z\to z_{0}$（即 $\Delta z\to0$）的方式是任意的，其中极限存在的要求与 $z_{0}+\Delta z\to z_{0}$的路径与方式无关.就是说,当 $z_{0}+\Delta z$在D内沿任何路径用任何方式趋于 $z_{0}$时,比值 $\frac{\Delta w}{\Delta z}$都趋于同一个常数,才能说 $f(z)$在 $z_{0}$可导.否则,当 $z_{0}+\Delta z$沿两条不同路径趋于 $z_{0}$时,上述比值趋于不同的常数;或者当 $z_{0}+\Delta z$沿某一路径趋于 $z_{0}$时,该比值不能趋于一个确定的常数，那么函数 $f(z)$在 $z_{0}$不可导.因此，对于导数定义的这个限制比对一元实变函数导数的限制要苛刻得多.正因为如此，复变可导函数具有许多独特的性质和应用.

> **想一想**　判断函数 $w=f(z)$在 $z_{0}$处不可导有哪些方法？

复变函数的微分概念在形式上也与一元实变函数微分概念完全一样。设 $w = f(z)$ 在 $z_0 \in D$ 可导，令

$$
\rho\left(\Delta z\right)=\frac{f\left(z_{0}+\Delta z\right)-f\left(z_{0}\right)}{\Delta z}-f^{\prime}\left(z_{0}\right),
$$

则

$$
\Delta w=f(z_{0}+\Delta z)-f(z_{0})=f^{\prime}(z_{0})\Delta z+\rho(\Delta z)\Delta z, \tag{2.1.2}
$$

其中 $\lim_{\Delta z\to0}\rho(\Delta z)=0$，并且当 $\Delta z\to0$时， $\left|\rho(\Delta z)\Delta z\right|$是 $\left|\Delta z\right|$的高阶无穷小量，而 $f^{\prime}(z_{0})\Delta z$是函数改变量 $\Delta w$的线性部分。我们称 $f^{\prime}(z_{0})\Delta z$为函数 $w=f(z)$在 $z_{0}$的微分，记作

$$
\mathrm{d}w=f^{\prime}\left(z_{0}\right)\Delta z.
$$

若 $f(z)$在 $z_{0}$的微分存在，则称 $f(z)$在 $z_{0}$可微。若规定 $\mathrm{d}z=\Delta z$，则有 $\mathrm{d}w=f'(z_{0})\mathrm{d}z$。反之，若 $f(z)$在 $z_{0}$可微，由(2.1.2)式可知，当 $\Delta z\neq0$时，则有

$$
\frac{\Delta w}{\Delta z}=f^{\prime}\left(z_{0}\right)+\rho\left(\Delta z\right),
$$

从而有 $\frac{dw}{dz}=\lim_{\Delta z\to0}\frac{\Delta w}{\Delta z}=f'(z_0)$，所以 $f(z)$在 $z_0$可导。由此可见，与一元实变函数相同，函数 $f(z)$在 $z_0$可导与在 $z_0$可微是等价的。

若函数 $f(z)$ 在区域 D 内处处可微，则称 $f(z)$ 在 D 内可微.

由(2.1.2)式容易得知，若函数 $f(z)$在 $z_{0}$可导（可微），则函数 $f(z)$必在 $z_{0}$连续.反过来不一定成立（参见下面的例2.2）.

**例 2.1**　证明 $f(z) = z^n$ ( $n \in \mathbb{N}_+$) 在复平面内可导（可微），并且 $(z^n)' = nz^{n-1}$.

证 为简单计，仅就 n=2 的情形来证明。任取 $z \in \mathbb{C}$，由于

$$
\lim_{\Delta z\to0}\frac{f(z+\Delta z)-f(z)}{\Delta z}=\lim_{\Delta z\to0}\frac{(z+\Delta z)^{2}-z^{2}}{\Delta z}=\lim_{\Delta z\to0}(2z+\Delta z)=2z,
$$

所以， $f(z)=z^{2}$ 在 C 内可导（可微），并且 $(z^{2})'=2z$。用同样的方法可以证明 $f(z)=z^{n}$ 在 C 内可导（可微），并且

$$
\left(z^{n}\right)^{\prime}=n z^{n-1}. Ⅱ
$$

**例 2.2**　讨论函数 $f(z)=2x-yi$ 在复平面 C 内的连续性与可导性.

解 由于二元函数 $u(x,y)=2x, v(x,y)=-y$ 都在 C 内处处连续，由定理 1.2 知， $f(z)=2x-yi$ 在 C 内连续。下面讨论它的可导性。对于任意的 $z \in \mathbb{C}$，

$$
\begin{aligned}\lim_{\Delta z\to0}\frac{f(z+\Delta z)-f(z)}{\Delta z}&=\lim_{\Delta z\to0}\frac{2(x+\Delta x)-(y+\Delta y)\mathrm{i}-(2x-y\mathrm{i})}{\Delta z}\\&=\lim_{\Delta z\to0}\frac{2\Delta x-\Delta y\mathrm{i}}{\Delta x+\Delta y\mathrm{i}}.\end{aligned}
$$

当 $z + \Delta z$ 沿平行于实轴的直线趋于 z 时（图 2.1），由于 $\Delta y = 0$，故

$$
\lim_{\Delta x\to0}\frac{2\Delta x-\Delta y i}{\Delta x+\Delta y i}=\lim_{\Delta x\to0}\frac{2\Delta x}{\Delta x}=2;
$$

当 $z + \Delta z$ 沿平行于虚轴的直线趋于 z 时，由于 $\Delta x = 0$，故

$$
\lim_{\Delta x\to0}\frac{2\Delta x-\Delta y\mathrm{i}}{\Delta x+\Delta y\mathrm{i}}=\lim_{\Delta y\to0}\frac{-\Delta y\mathrm{i}}{\Delta y\mathrm{i}}=-1.
$$

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//f30c2458-e35e-4d59-8db1-023a81875010/markdown_2/imgs/img_in_image_box_570_356_802_561.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A13Z%2F-1%2F%2F3e4ad96adc6346735230153d6cfa78ec1fcf5b57d691a1082d1a385bf2bc4b14"/></div>

<div style="text-align:center">图2.1</div>

所以，函数 $f(z)=2x-yi$ 在 C 内处处不可导（不可微).

由于复变函数导数与微分的定义形式上与一元实变函数导数与微分的定义完全一样，而且复变函数的极限运算法则也和一元实变函数相同，因此，一元实变函数的求导法则都可不加更改地推广到复变函数中来，而且证法也相同。现将几个常用的法则罗列如下（证明从略）：

(1) $[f(z) \pm g(z)]' = f'(z) \pm g'(z)$;

(2) $[f(z)g(z)]'=f'(z)g(z)+f(z)g'(z)$;

(3) $\left[\frac{f(z)}{g(z)}\right]^{\prime}=\frac{f^{\prime}(z)g(z)-f(z)g^{\prime}(z)}{g^{2}(z)}(g(z)\neq0)$;

(4) $(f[g(z)])'=f'(w)g'(z)$，其中 $w=g(z)$;

(5) 设 $w = f(z)$ 与 $z = g(w)$ 互为反函数, $g'(w) \neq 0$, 则 $f'(z) = \frac{1}{g'(w)}$.

> **想一想**　你能证明复变函数的求导法则(2)和(3)吗？

### 1.2 解析函数的概念及其运算性质

函数的解析性是与其相伴区域密切联系的重要概念，在个别点处解析比个别点处可导要求更强.

**定义 2.2**　若函数 $w = f(z)$ 在点 $z_0 \in \mathbb{C}$ 及其某个邻域内处处可导，则称 $f(z)$ 在点 $z_0$ 解析。若 $f(z)$ 在区域 $D$ 内处处解析，则称 $f(z)$ 在 $D$ 内解析，此时，也称 $f(z)$ 是D 内的一个解析函数（全纯函数或正则函数）.

若 $f(z)$ 在 $z_{0}$ 不解析，则称 $z_{0}$ 为 $f(z)$ 的奇点.

由定义2.2易知，==函数 $w=f(z)$在区域D内解析与在区域D内可导是等价的**.然而，**函数在一点处解析与在一点处可导却是两个不同的概念==.事实上，函数 $w=f(z)$在点 $z_{0}\in\mathbf{C}$解析，则它必在 $z_{0}$处可导；反过来不一定成立.因为 $f(z)$在点 $z_{0}$解析不但要求 $f(z)$在 $z_{0}$可导，而且要求它在 $z_{0}$的某一邻域内可导.所以，函数在一点解析比在该点可导的要求高得多.

**例 2.3**　研究下列函数的解析性：

(1) $f(z) = z^2$; (2) $g(z) = 2x - yi$;

(3) $\varphi(z)=\frac{1}{z};$ (4) $h(z)=\left|z\right|^{2}$

解 由例2.1与例2.2知， $f(z)$在复平面C内处处解析， $g(z)$在C内处处不解析。根据导数的运算法则得知，在除去z=0的复平面内， $\varphi(z)$处处可导，且 $\varphi'(z)=-\frac{1}{z^{2}}$。所以， $\varphi(z)$在除去z=0的复平面内解析，z=0是 $\varphi(z)$的一个奇点。下面研究(4)中函数 $h(z)$的解析性。由于

$$
\begin{aligned}\frac{h\left(z_{0}+\Delta z\right)-h\left(z_{0}\right)}{\Delta z}&=\frac{\left|z_{0}+\Delta z\right|^{2}-\left|z_{0}\right|^{2}}{\Delta z}\\&=\frac{\left(z_{0}+\Delta z\right)\left(\overline{z}_{0}+\overline{\Delta z}\right)-z_{0}\overline{z}_{0}}{\Delta z}\\&=\overline{z}_{0}+\overline{\Delta z}+z_{0}\frac{\overline{\Delta z}}{\Delta z},\end{aligned}
$$

所以，当 $z_{0}=0$ 时， $\lim_{\Delta z\to0}\frac{h(z_{0}+\Delta z)-h(z_{0})}{\Delta z}=0$，故， $h(z)$ 在点 $z_{0}=0$ 处可导；当 $z_{0}\neq0$ 时，令 $z_{0}+\Delta z$ 沿直线 $y-y_{0}=k(x-x_{0})$ 趋于 $z_{0}$，由于 k 的任意性，所以

$$
\frac{\overline{\Delta z}}{\Delta z}=\frac{\Delta x-\Delta y i}{\Delta x+\Delta y i}=\frac{1-k i}{1+k i}
$$

不趋于一个确定的值，从而得知 $h(z)$ 在 $z \neq 0$ 处不可导.

综合上述讨论， $h(z)$ 仅在 z=0 处可导，在其他各点都不可导。因此，它在复平面 C 内处处不解析。

利用前一段介绍的复变函数的求导法则不难证明解析函数的下列运算性质：

(1) **在区域D内两解析函数f(z)与g(z)的和、差、积、商(除去分母为零的点)在D内解析**；

(2) 设函数 $h = g(z)$ 在 z 平面上的区域 D 内解析, $w = f(h)$ 在 h 平面上的区域 G 内解析, 且 $g(z)$ 的值域 $R(g) \subseteq G$, 则复合函数 $w = f[g(z)]$ 在 D 内解析.

由此不难得知，多项式函数 $w = P(z)$ 在复平面内处处解析，有理分式函数 $w = \frac{P(z)}{Q(z)}$ 在除去使分母为零的点的区域内解析，使分母 $Q(z) = 0$ 的点是该函数的奇点.

### 1.3 判定函数解析性的方法

从上一段我们已经看到,根据定义来判定一个函数是否解析往往是比较困难的.本段将从解析函数的定义出发,给出判定函数解析性的一个常用的简洁方法.为此,首先探讨函数在一点可导(可微)应当满足什么条件.

在第一章中我们已经指出，定义在区域 D 内的一个复变函数 $w = f(z) = u(x, y) + iv(x, y)$ 对应着两个二元实变函数 $u(x, y)$ 与 $v(x, y)$，并且当且仅当 $u(x, y)$ 与 $v(x, y)$ 在 $(x_0, y_0)$ 处同时连续时，函数 $w = f(z)$ 在 $z_0 = x_0 + iy_0$ 处连续。我们自然要问，当 $u(x, y)$ 与 $v(x, y)$ 在 x, y 同时可偏导（甚至偏导数连续）时，函数 $w = f(z)$ 是否一定可导（可微）呢？回答是否定的。例如，容易验证例 2.3 中的 $g(z) = 2x - iy$ 是实部与虚部各自处处可偏导，但本身处处不可导的函数。这就是说，若函数 $w = f(z)$ 可导（可微），则其实部 $u(x, y)$ 和虚部 $v(x, y)$ 仅可导是不够的，它们还应当相互联系，满足一定的条件。下面就来探讨这种条件。

设 $f(z)=u(x,y)+\mathrm{i}v(x,y)$在点 $z=x+\mathrm{i}y\in D$可导，则

$$
\lim_{\Delta z\to0}\frac{f(z+\Delta z)-f(z)}{\Delta z}=f^{\prime}(z). \tag{2.1.3}
$$

令 $\Delta z = \Delta x + \mathrm{i} \Delta y, f(z + \Delta z) - f(z) = \Delta u + \mathrm{i} \Delta v$，其中

$$
\begin{aligned}\Delta u&=u(x+\Delta x,y+\Delta y)-u(x,y),\\\Delta v&=v(x+\Delta x,y+\Delta y)-v(x,y),\end{aligned}
$$

从而(2.1.3)式变为

$$
\lim_{\Delta x\to0\atop\Delta y\to0}\frac{\Delta u+\mathrm{i}\Delta v}{\Delta x+\mathrm{i}\Delta y}=f^{\prime}\left(z\right). \tag{2.1.4}
$$

根据可导的定义，无论 $\Delta z = \Delta x + i\Delta y$ 沿什么路径趋于 $0$，(2.1.4) 式总成立。先设 $\Delta z$ 沿平行于实轴的路径趋于 $0$（即 $\Delta y = 0$， $\Delta x \to 0$），则 $z + \Delta z \to z$（图 2.2），(2.1.4) 式变为

$$
\lim_{\Delta x\to0}\frac{\Delta u}{\Delta x}+\lim_{\Delta x\to0}\frac{\Delta v}{\Delta x}=f^{\prime}(z)
$$

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//e141d50a-0f60-4ea2-a6a1-fd1ec8fed312/markdown_2/imgs/img_in_image_box_573_74_804_280.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A13Z%2F-1%2F%2Fe9b7c62253e8983e88f7e184ba51b14f3aa4892238714ab18c22a7f6c98b360c"/></div>

<div style="text-align:center">图2.2</div>

从而可知 $\frac{\partial u}{\partial x}$与 $\frac{\partial v}{\partial x}$都存在，且

$$
\frac{\partial u}{\partial x}+\mathrm{i}\frac{\partial v}{\partial x}=f^{\prime}(z). \tag{2.1.5}
$$

类似地，再设 $\Delta z$ 沿平行于虚轴的路径趋于 $0$（即 $\Delta x = 0, \Delta y \to 0$），则 $z + \Delta z \to z$，(2.1.4)式变为

$$
-i\lim_{\Delta y\to0}\frac{\Delta u}{\Delta y}+\lim_{\Delta y\to0}\frac{\Delta v}{\Delta y}=f^{\prime}(z),
$$

所以知 $\frac{\partial u}{\partial y}$与 $\frac{\partial v}{\partial y}$也存在，且

$$
-i\frac{\partial u}{\partial y}+\frac{\partial v}{\partial y}=f^{\prime}\left(z\right). \tag{2.1.6}
$$

比较(2.1.5)与(2.1.6)两式，得

$$
\frac{\partial u}{\partial x}=\frac{\partial v}{\partial y},~\frac{\partial u}{\partial y}=-\frac{\partial v}{\partial x}, \tag{2.1.7}
$$

称上述方程为柯西-黎曼方程，简称 C-R 方程.

综合上述讨论，得到函数可导的下述必要条件.

**定理 2.1**　设函数 $f(z) = u(x, y) + \mathrm{i}v(x, y)$ 定义在区域 D 内，若它在任意一点 $z = x + \mathrm{i}y \in D$ 可导，则必有(1)偏导数 $\frac{\partial u}{\partial x},\frac{\partial u}{\partial y},\frac{\partial v}{\partial x},\frac{\partial v}{\partial y}$在点 $(x,y)$处存在；

(2) $u(x,y)$ 与 $v(x,y)$ 在点 $(x,y)$ 处满足 C-R 方程.

> **想一想**　试证明 $f(z)=\sqrt{|xy|}$ 在 z=0 处满足定理 2.1 中的条件但却不可导.

然而，人们发现定理2.1中的条件不是充分的。例如，容易证明本章习题1（1）中的函数 $f(z)=\sqrt{|xy|}$在z=0处满足定理2.1中的条件。

件，但它在 $z=0$ 处不可导。也就是说，定理 2.1 中的条件不是 $f(z)$ 可导的充分条件。经过进一步的研究，人们发现，只要将该定理中的条件 (1) 适当加强，就可得到判定函数 $f(z) = u(x, y) + iv(x, y)$ 在 $D$ 内任一点可导的充要条件。

**定理 2.2**　设函数 $f(z) = u(x, y) + iv(x, y)$ 定义在区域 $D$ 内，则 $f(z)$ 在任意一点 $z = x + iy \in D$ 可导的充要条件是：(1) $u(x, y)$ 与 $v(x, y)$ 在点 $(x, y)$ 处可微；(2) $u(x, y)$ 与 $v(x, y)$ 在点 $(x, y)$ 满足 $C - R$ 方程。

复变函数在一点可导的充要条件

证 必要性 设 $f(z)$ 在点 $z = x + \mathrm{i}y \in D$ 可导，则由 (2.1.2) 式知，充要条件当 $\left|\Delta z\right| = \left|\Delta x + \mathrm{i}\Delta y\right|$ 充分小时，我们有

$$
f(z+\Delta z)-f(z)=f^{\prime}(z)\Delta z+\rho(\Delta z)\Delta z,
$$

其中 $\lim_{\Delta z\to0}\rho(\Delta z)=0$.

令 $f(z+\Delta z)-f(z)=\Delta u+\mathrm{i}\Delta v$， $f'(z)=a+\mathrm{i}b$， $\rho(\Delta z)=\rho_{1}+\mathrm{i}\rho_{2}$，则由上式可得

$$
\begin{aligned}\Delta u+\mathrm{i}\Delta v=&\left(a+\mathrm{i}b\right)\left(\Delta x+\mathrm{i}\Delta y\right)+\left(\rho_{1}+\mathrm{i}\rho_{2}\right)\left(\Delta x+\mathrm{i}\Delta y\right)\\=&\left(a\Delta x-b\Delta y+\rho_{1}\Delta x-\rho_{2}\Delta y\right)+\mathrm{i}\left(b\Delta x+a\Delta y+\rho_{2}\Delta x+\rho_{1}\Delta y\right).\end{aligned}
$$

从而有

$$
\Delta u=a\Delta x-b\Delta y+\rho_{1}\Delta x-\rho_{2}\Delta y,
$$

$$
\Delta v=b\Delta x+a\Delta y+\rho_{2}\Delta x+\rho_{1}\Delta y.
$$

由于 $\lim_{\Delta x\to0}\rho(\Delta z)=0$，所以 $\lim_{\Delta x\to0}\rho_{k}=0(k=1,2)$，故 $\rho_{1}\Delta x-\rho_{2}\Delta y$与 $\rho_{2}\Delta x+\rho_{1}\Delta y$都是 $d=\sqrt{(\Delta x)^{2}+(\Delta y)^{2}}$的高阶无穷小。根据二元实变函数可微与全微分的定义， $u(x,y)$与 $v(x,y)$在点 $(x,y)$可微，并且

$$
a=\frac{\partial u}{\partial x}=\frac{\partial v}{\partial y},\quad-b=\frac{\partial u}{\partial y}=-\frac{\partial v}{\partial x},
$$

上式表示 $u(x,y)$ 与 $v(x,y)$ 在点 $(x,y)$ 处也满足 C-R 方程.

充分性 由于 $u(x,y)$ 与 $v(x,y)$ 在点 $(x,y)$ 可微，所以

$$
\Delta u=\frac{\partial u}{\partial x}\Delta x+\frac{\partial u}{\partial y}\Delta y+o_{1}\left(d\right),
$$

$$
\Delta v=\frac{\partial v}{\partial x}\Delta x+\frac{\partial v}{\partial y}\Delta y+o_{2}(d),
$$

中 $d=\sqrt{(\Delta x)^{2}+(\Delta y)^{2}}$, $o_{1}(d)$ 与 $o_{2}(d)$ 都是 d 的高阶无穷小.于是

$$
\begin{aligned}f\big(z+\Delta z\big)-f\big(z\big)&=\Delta u+\mathrm{i}\Delta v\\&=\left(\frac{\partial u}{\partial x}+\mathrm{i}\frac{\partial v}{\partial x}\right)\Delta x+\left(\frac{\partial u}{\partial y}+\mathrm{i}\frac{\partial v}{\partial y}\right)\Delta y+o_{1}\big(\ d\big )+\mathrm{i}o_{2}\big(\ d\big ).\end{aligned}
$$

将 C-R 方程

$$
\frac{\partial u}{\partial y}=-\frac{\partial v}{\partial x}=\mathrm{i}^{2}\frac{\partial v}{\partial x},\quad\frac{\partial v}{\partial y}=\frac{\partial u}{\partial x}
$$

代入上式，则有

$$
f(z+\Delta z)-f(z)=\left(\frac{\partial u}{\partial x}+\mathrm{i}\;\frac{\partial v}{\partial x}\right)\Delta z+o_{1}(d)+\mathrm{i}o_{2}(d),
$$

或

$$
\frac{f(z+\Delta z)-f(z)}{\Delta z}=\frac{\partial u}{\partial x}+\mathrm{i}\frac{\partial v}{\partial x}+\frac{o_{1}(d)+\mathrm{i}o_{2}(d)}{\Delta z}.
$$

由于

$$
\left|\frac{o_{1}(d)+\mathrm{i}o_{2}(d)}{\Delta z}\right|\leqslant\frac{\left|o_{1}(d)\right|}{d}+\frac{\left|o_{2}(d)\right|}{d}\rightarrow0\left(\Delta z\rightarrow0\right),
$$

所以

$$
f^{\prime}(z)=\lim_{\Delta z\to0}\frac{f(z+\Delta z)-f(z)}{\Delta z}=\frac{\partial u}{\partial x}+\mathrm{i}\frac{\partial v}{\partial x},
$$

故 $f(z)$ 在点 z = x + iy 可导.

推论2.1 在定理2.2的条件下， $f(z)$ 在点 $z=x+iy$ 的导数为

$$
f^{\prime}\left(z\right)=\frac{\partial u}{\partial x}+\mathrm{i}\frac{\partial v}{\partial x}=\frac{1}{\mathrm{i}}\frac{\partial u}{\partial y}+\frac{\partial v}{\partial y}. \tag{2.1.8}
$$

利用函数在区域 D 内解析的定义及定理 2.2，立即可得下述判定函数在区域 D 内解析的一个充要条件.

**定理 2.3**　函数 $f(z) = u(x, y) + \mathrm{i}v(x, y)$ 在区域 D 内解析的充要条件为 $u(x, y)$ 与 $v(x, y)$ 在 D 内可微，并且满足 C-R 方程.

在高等数学课程中我们已经知道，利用定义直接验证实变函数的可微性是比较困难的。但是，由于在D内具有一阶连续偏导数的二元函数在D内必可微，并且，该条件容易验证，因此，又得到一个更便于应用的判定函数解析的充分条件，就是下面的推论。

**推论 2.2**　设 $u(x,y)$ 与 $v(x,y)$ 在区域 D 内具有一阶连续偏导数，并且满足 C-R 方程，则函数 $f(z)=u(x,y)+\mathrm{i}v(x,y)$ 在 D 内解析.

上面的两个定理及其推论是本章的主要结论。它们不但提供了判断复变函数 $w = f(z)$ 在某点是否可导，在某区域内是否解析的常用方法，而且还给出了一个简洁的求导公式 (2.1.8)。值得注意的是，与判断复变函数 $f(z) = u(x, y) + iv(x, y)$ 的连续性仅要求其实部与虚部两个二元实变函数连续，而对这两个函数之间的关系没有任何要求不同，判断函数 $f(z)$ 的可导性与解析性的时候，不但要求其实部 $u(x, y)$ 与虚部 $v(x, y)$ 是可微的，而且还要求满足刻画实部与虚部之间联系的 C-R 方程。因此，**是否满足 C-R 方程是判断****函数f(z)是否可导、是否解析的主要条件**.如果不满足C-R方程,则f(z)必不可导,也不解析;如果满足C-R方程,再检验上述定理(或推论)中的其他条件是否成立.

> **注意**　推论2.2不但是判定函数 $f(z) = u(x, y) + iv(x, y)$ 在区域内解析的充分条件，在本书第三章第四节中还将指出它也是判定 $f(z)$ 在D内解析的必要条件。

> **注**　在学习1.3段时，读者既要学习并掌握具体知识，又要通过知识的学习理解其中发现和提出问题、分析和解决问题的思想方法。例如，将判定可导性和解析性与判定连续性比较，举出反例说明它们的区别，适当修改定理2.1中的条件得到定理2.2、2.3以及如何用可导（可微）的定义证明结论等。**发现并提出问题能力与分析解决问题能力同等重要**，是培养创新精神与能力不可或缺的一个方面！

**例 2.4**　判断下列函数的可导性与解析性：

(1) $f(z) = z \mathrm{Re}(z)$; (2) $g(z) = \overline{z} z^{2}$.

解 （1）由于 $f(z)=x^{2}+\mathrm{i}xy$，所以 $u=x^{2}, v=xy$，故

$$
u_{x}=2x,\quad u_{y}=0,\quad v_{x}=y,\quad v_{y}=x.
$$

易见，四个偏导数在复平面上处处连续，但仅当 x=y=0 时，它们才满足 C-R 方程。因此，该函数仅在 z=0 可导，在复平面内处处不解析。

(2)由于 $g(z)=(x^{3}+xy^{2})+\mathrm{i}(x^{2}y+y^{3})$，所以 $u=x^{3}+xy^{2}, v=x^{2}y+y^{3}$，从而得复变函数可导与解析的关系以及解析性的判定

$$
u_{x}=3x^{2}+y^{2},\quad u_{y}=2xy,\quad v_{x}=2xy,\quad v_{y}=x^{2}+3y^{2}.
$$

显然，四个偏导数处处连续.解 C-R 方程

$$
3x^{2}+y^{2}=x^{2}+3y^{2},\quad2xy=-2xy,
$$

易得其解为 x=0 且 y=0. 就是说，函数 $g(z)$ 仅在点 z=0 处才满足 C-R 方程. 因此，

该函数仅在点 z=0 处可导，故在复平面内处处不解析。

也可用下面的方法说明此例中的函数 $g(z) = \overline{z} z^2$ 在复平面内处处不解析。事实上，用反证法不难证明，一个可导（解析）函数 $f(z)$ 与不可导（不解析）函数 $\varphi(z)$ 的乘积 $f(z) \varphi(z)$ 在 $f(z) \neq 0$ 处必不可导（解析）。此例中， $z^2$ 在复平面内处处可导处处解析，而 $z$ 在复平面内处处不可导处处不解析，所以 $g(z)$ 在复平面内除 $z^2 = 0$ 外处处不可导。解方程 $z^2 = 0$，可得 x = 0 与 y = 0，这表明 $g(z)$ 只可能在点 z = 0 处可导，因此，在复平面内处处不解析。

**例2.5**　证明函数 $f(z) = \mathrm{e}^{x} (\cos y + \sin y)$ 在复平面内处处解析，并且 $f'(z) = f(z)$.

证 因为 $u = e^{x} \cos y$， $v = e^{x} \sin y$，所以

$$
u_{x}=\mathrm{e}^{x}\cos y,\quad u_{y}=-\mathrm{e}^{x}\sin y,
$$

$$
v_{x}=\mathrm{e}^{x}\sin y,\qquad\qquad v_{y}=\mathrm{e}^{x}\cos y,
$$

并且满足 C-R 方程. 又因为所有的一阶偏导数处处连续, 所以 $f(z)$ 在复平面内处处解析. 由(2.1.8)式得

$$
f^{\prime}(z)=\mathrm{e}^{x}\cos y+\mathrm{i}\mathrm{e}^{x}\sin y=f(z)\text{．}
$$

**例2.6**　设在区域 $D \subseteq \mathbb{C}$ 内 $f'(z) \equiv 0$，证明 $f(z)$ 在 D 内为一常数.

证 由已知， $\forall z \in D, f'(z) = 0$，故由(2.1.8)式得

$$
u_{x}+\mathrm{i}v_{x}=v_{y}-\mathrm{i}u_{y}=0,\quad\forall(x,y)\in D.
$$

从而 $\forall (x,y) \in D, u_x = u_y = v_x = v_y = 0$，所以在 D 内 u 与 v 均为常数，因而 $f(z)$ 在 D 内为一常数.

**例 2.7**　设函数 $f(z) = u + iv$ 在区域 D 内解析，并且 $\forall z \in D, f'(z) \neq 0$。证明曲线族 $u(x, y) = c_1$ 与 $v(x, y) = c_2 (c_1, c_2$ 为常数）在 D 内每一点处相互正交。

证 由已知， $\forall z \in D, f'(z) = v_y - i u_y \neq 0$，故 $\forall (x, y) \in D, u_y$ 与 $v_y$ 必不全为零.

若在点 $(x, y) \in D$ 处， $u_{y}$ 与 $v_{y}$ 都不为零，则由隐函数求导法，曲线族 $u(x, y) = c_{1}$ 中过该点的曲线的切线斜率为 $k_{1} = -u_{x} / u_{y}$. 同理，曲线族 $u(x, y) = c_{2}$ 中过该点的曲线的切线斜率为 $k_{2} = -v_{x} / v_{y}$. 利用 C-R 方程得

$$
k_{1}k_{2}=\left(-\frac{u_{x}}{u_{y}}\right)\left(-\frac{v_{x}}{v_{y}}\right)=\left(-\frac{v_{y}}{u_{x}}\right)\left(\frac{u_{y}}{v_{y}}\right)=-1
$$

所以两曲线在该点正交.

若在点 $(x,y)$处，u与 $v_{y}$中有一个为零，则另一个必不为零.在这种情况下，

两族曲线过该点的曲线的切线中有一条是水平的，另一条是铅直的（例如， $u_{y}=0$， $v_{y}\neq0$，则因 $v_{x}=-u_{y}=0$，故 $k_{2}=0$， $k_{1}$为无穷大），它们仍然正交。

例如，由解析函数 $w = z^{2} = x^{2} - y^{2} + 2xyi$ 确定的两族曲线 $x^{2} - y^{2} = c_{1}$ 与 xy = c_{2}，由于当 $z \neq 0$ 时， $\frac{dw}{dz} = 2z \neq 0$，故在复平面内除原点 z = 0 外，它们处处互相正交（图 1.14(a)）。

## 第二节 复变初等函数

本节将把常用的实变初等函数推广到复变数的情形,研究复变初等函数保持了实变初等函数的哪些基本性质,产生了哪些新的性质,并讨论它们的解析性.

### 2.1 指数函数

指数函数 $e^{x}$ 是实变初等函数中一类具有良好性质的函数，它在数轴上处处可导，并且 $(e^{x})^{\prime}=e^{x}$. 为了将它推广到复变数情形，我们采用与第一章第一节中指出的将实数运算推广到复数运算类似的基本思想，就是**推广后的复变指数函数当自变量z为实数x时与相应的实变指数函数一致，并保持实变指数函数的某些基本性质**. 遵照这种思想，复变指数函数应定义为在复平面上满足如下三个条件的函数 $f(z)$:

(1)当 $\mathrm{Im}(z)=0$ 时， $f(z)=\mathrm{e}^{x}$，其中 $x=\mathrm{Re}(z)$;

(2) $f(z)$ 在复平面内处处可导，因而处处解析；

(3) $f'(z) = f(z)$.

在本章例2.5中已经知道，函数 $f(z)=\mathrm{e}^{x}(\cos y+\mathrm{i}\sin y)$满足条件(2)与(3)，并且当 $\mathrm{Im}(z)=0$时， $f(z)=\mathrm{e}^{x}$.因此，我们很自然地将复变指数函数定义如下.

**定义 2.3**　对于任何 $z = x + iy \in \mathbb{C}$，称由表达式

$$
f(z)=\mathrm{e}^{x}(\cos y+\mathrm{i}\sin y)
$$

确定的函数为复变数z的指数函数，记作

$$
\exp z=e^{x}(\cos y + \sin y). \tag{2.2.1}
$$

习惯上,我们仍将复变指数函数记成 $e^{z}=e^{x}(\cos y+\sin y)$,但是, **这里的 $e^{z}$ 仅仅作为一个符号,而没有乘幂的意义.**

根据上述定义， $\left|e^{z}\right|=e^{x}$， $\arg(e^{z})=y+2k\pi$（ $k$为整数），并且 $e^{z}\neq0$。复变指数函数有下列性质：

(1)同 $e^{x}$ 一样， $e^{z}$ 满足加法定理： $e^{z_{1}} \cdot e^{z_{2}} = e^{z_{1} + z_{2}}$ 。事实上，设 $z_{1} = x_{1} + iy_{1}$， $z_{2} = x_{2} + iy_{2}$，则

$$
\begin{aligned}\mathrm{e}^{z_{1}}\cdot\mathrm{e}^{z_{2}}&=\mathrm{e}^{x_{i}}(\cos y_{1}+\mathrm{i}\sin y_{1})\cdot\mathrm{e}^{x_{2}}(\cos y_{2}+\mathrm{i}\sin y_{2})\\&=\mathrm{e}^{x_{i}+x_{2}}\left[\left(\cos y_{1}\cos y_{2}-\sin y_{1}\sin y_{2}\right)+\mathrm{i}(\sin y_{1}\cos y_{2}+\cos y_{1}\sin y_{2})\right]\\&=\mathrm{e}^{x_{i}+x_{2}}\left[\cos\left(y_{1}+y_{2}\right)+\mathrm{i}\sin\left(y_{1}+y_{2}\right)\right]=\mathrm{e}^{z_{i}+z_{2}}.\\ \end{aligned}
$$

(2)同 $e^{x}$不同， $e^{x}$是周期为 $2k\pi$（k为整数）的周期函数。事实上，由加法定理，

$$
\mathrm{e}^{z+2k\pi\mathrm{i}}=\mathrm{e}^{z}\cdot\mathrm{e}^{2k\pi\mathrm{i}}=\mathrm{e}^{z}(\cos2k\pi+\mathrm{i}\sin2k\pi)=\mathrm{e}^{z}.
$$

(3)由（1）知， $e^{z}\cdot e^{-z}=e^{0}=1$，从而

$$
\mathrm{e}^{-z}=\frac{1}{\mathrm{e}^{z}},\frac{\mathrm{e}^{z_{1}}}{\mathrm{e}^{z_{1}}}=\mathrm{e}^{z_{1}-z_{2}}.
$$

### 2.2 对数函数

与实变对数函数类似，复变对数函数也定义为复变指数函数的反函数，也就是称满足方程 $e^{w}=z(z\neq0)$ 的函数 $w=f(z)$ 为复变对数函数，记作 $w=\mathrm{Ln}z$.

为求得复变对数函数的表达式，令 $w = u + \mathrm{i}v$, $z = re^{\mathrm{i}\theta}$，则方程 $e^{w} = z$ 变为

$$
\mathrm{e}^{u+i v}=r\mathrm{e}^{i\theta},
$$

从而得 $u = \ln r, v = \theta$。所以 $w = \ln |z| + i\arg z$，即

$$
\ln z=\ln|z|+\mathrm{i}\arg z. \tag{2.2.2}
$$

与实变对数函数不同，由于辐角 $\arg z = \arg z + 2k\pi$ ( $k$ 为整数) 的多值性，所以复变对数函数是多值函数，其中任意两个值相差 $2\pi i$ 的整数倍。若 (2.2.2) 式中 $\arg z$ 取主值 $\arg z$，则 $\ln z$ 为一单值函数，记作 $\ln z$，称为 $\ln z$ 的主值。于是我们有

$$
\ln z=\ln|z|+i\arg z, \tag{2.2.3}
$$

而 $\mathrm{Ln}z$ 的其余各值为

$$
\ln z=\ln z+2k\pi\mathrm{i}\quad(k=\pm1,\pm2,\cdots), \tag{2.2.4}
$$

称它们都是 $\mathrm{Ln}z$ 的一个分支.

由(2.2.3)式易见，当z=x>0时， $\ln z$的主值 $\ln z=\ln x$，就是实变对数函数.

**例2.8**　求 $\mathrm{Ln}2,\mathrm{Ln}(-1),\mathrm{Ln}(-i)$ 的值以及与它们相应的主值.

解 利用对数函数及其主值的表达式可得：

Ln 2 = ln 2 + 2kπi, 主值为 ln 2;

$$
\mathrm{Ln}\left(-1\right)=\ln1+\mathrm{i}\left[\arg\left(-1\right)+2k\pi\right]=\left(2k+1\right)\pi\mathrm{i}, \text{主值为} \ln\left(-1\right)=\pi\mathrm{i}；
$$

$$
\mathrm{Ln}\left(-\mathrm{i}\right)=\ln1+\mathrm{i}\left[\arg\left(-\mathrm{i}\right)+2k\pi\right]=\left(2k-\frac{1}{2}\right)\pi\mathrm{i}, \text{主值为} \ln\left(-\mathrm{i}\right)=-\frac{\pi}{2}\mathrm{i}.
$$

我们知道，在实数范围内，负数无对数。例2.8表明，在复数范围内这个论断不再成立，并且，正实数的对数也有无穷多个值。因此，复变对数函数是实变对数函数的推广。

想一想（1）证明复变对数函数的性质(1)；(2)性质(1)对于其主值分支是否成立？（3）对等式 $e^{z_{1}}=e^{z_{2}}$两边取对数得 $z_{1}=z_{2}+2k\pi i$，对吗？为什么？

复变对数函数有下列性质：

(1)保持了实变对数函数的基本性质：

$$
\ln\left(z_{1}z_{2}\right)=\ln z_{1}+\ln z_{2},\ln\left(\frac{z_{1}}{z_{2}}\right)=\ln z_{1}-\ln z_{2}\quad\left(z_{1},z_{2}\neq0,\infty\right).
$$

这两个等式可以利用第一章中两个复数乘积与商的辐角公式(1.1.6)与(1.1.7)来证明，由读者完成.与第一章中的辐角公式一样，上述等式也应理解为两端可能取的函数值的全体是相同的.

(2) **与实变对数函数不同，Ln z 的各个分支在除去原点与负实轴的复平面内处处连续、处处解析，**并且

$$
(\ln z)^{\prime}=\frac{1}{z}.
$$

复变对数函数的两个错误等式为证明性质(2)成立, 只要说明 $\ln z$ 的主值 $\ln z = \ln |z| + \mathrm{i}\arg z$

具有该性质就可以了.事实上,由于 $\ln|z|$除z=0处不连续外,在其余各点都是连续的.并且,若设 $z=x+iy$,则当x<0时,

$$
\lim_{y\to0^{-}}\arg z=-\pi,\quad\lim_{y\to0^{+}}\arg z=\pi,
$$

所以 $\arg z$ 在原点 z=0 与负实轴上不连续。因此， $\ln z$ 在除去原点和负实轴的复平面内处处连续。从而， $z=e^w$ 在区域 $-\pi < \arg z < \pi$ 内的反函数 $w = \ln z$ 是单值的。利用反函数的求导法则可得

$$
\frac{\mathrm{d}\ln z}{\mathrm{d}z}=\frac{1}{\mathrm{d}e^{w}}=\frac{1}{z},
$$

故 $\ln z$ 在除去原点与负实轴的复平面内解析. 由(2.2.4)式易知, $\ln z$ 的各个分支也具有与 $\ln z$同样的解析性质,它们的导数值都等于 $\frac{1}{z}$.

今后,我们应用对数函数 $\ln z$ 时,都是指它在除去原点与负实轴的复平面内的某一单值分支.

### 2.3 乘幂与幂函数

在第一章第一节中已经介绍了复数 $z$ 的 $n$ 次乘幂 $z^n$ 与 $n$ 次方根 $\sqrt[n]{z} = z^{\frac{1}{n}}$ 的概念。当 $z$ 为复变数时，它们就分别是幂函数 $w = z^n$ 与根式函数 $w = \sqrt[n]{z} = z^{\frac{1}{n}} (n \in \mathbb{N}_+)$。下面我们将它推广为更一般的乘幂与幂函数。

复指数函数$e^{z}$ 能看成 e

的 z 次幂吗？

在实数范围内，若 a 为正实数，b 为实数，则乘幂 $a^{b}$ 可以表示为 $a^{b} = e^{b \ln a}$。现若 a 为非零复数，b 为任一复数，仿照实数的情形，定义乘幂为

$$
a^{b}=\mathrm{e}^{b\mathrm{L}n\mathrm{~a~}}. \tag{2.2.5}
$$

由于 $\ln a = \ln |a| + i (\arg a + 2k\pi)$（$k$ 为整数）是多值的，因而$ a^b $也是多值的。事实上，当$ b $ 为整数时，

$$
\begin{aligned}a^{b}&=\mathrm{e}^{b\mathrm{Ln}a}=\mathrm{e}^{b\left[\ln|a|+\mathrm{i}\left(\arg a+2k\pi\right)\right]}\\&=\mathrm{e}^{b\left(\ln|a|+\mathrm{i}\arg a\right)+2kb\pi\mathrm{i}}=\mathrm{e}^{b\ln a},\end{aligned}
$$

所以， $a^{b}$ 是单值的；当 b 为有理数 $\frac{p}{q}$ (p 与 q 为互素整数，q>0) 时，

$$
\begin{aligned}a^{b}&=\mathrm{e}^{\frac{p}{q}\ln(a)+\mathrm{i}\frac{p}{q}(\arg a+2k\pi)}\\&=\mathrm{e}^{\frac{p}{q}\ln(a)}\left[\cos\frac{p}{q}(\arg a+2k\pi)+\mathrm{i}\sin\frac{p}{q}(\arg a+2k\pi)\right],\end{aligned} \tag{2.2.6}
$$

所以， $a^{b}$ 有 q 个值，即当 k=0,1,\cdots,q-1 时相应的值；而当 b 为其他数（无理数或复数）时， $a^{b}$ 具有无穷多个值.

**例2.9**　求乘幂 $1^{\sqrt{2}}$与 $i^{i}$的值.

解由(2.2.5)式得

$$
\begin{array}{c}{{\mathrm{1\quad\sqrt{2}}=\mathrm{e}^{\sqrt{2}\mathrm{L n~1}}=\mathrm{e}^{2\sqrt{2}k\pi\mathrm{i}}=\cos\left(2\sqrt{2}k\pi\right)+\mathrm{i}\sin\left(2\sqrt{2}k\pi\right),}}\\ {{\mathrm{i\quad\mathrm{i}}=\mathrm{e}^{\mathrm{i}\mathrm{L n~i}}=\mathrm{e}^{-\left(\frac{\pi}{2}+2k\pi\right)}\quad,}}\end{array}
$$

其中 $k=0,\pm1,\pm2,\cdots$ 。由此可见， $\Gamma^{\sqrt{2}}$ 是复数，其主值为 1；而 $i^{1}$ 是正实数，其主值为 $e^{-\frac{\pi}{2}}$ 。

由乘幂的定义(2.2.5)式易见，当 $b=n$ 和 $\frac{1}{n}(n\in\mathbb{N}_{+})$ 时，它与第一章中的 n 次乘幂 $z^{n}$ 和 n 次方根 $\sqrt[n]{z}$ 的含义是一致的。事实上，当 b=n 时，

$$
\begin{aligned}a^{n}&=e^{n\ln a}=e^{\ln a+\ln a+\cdots+\ln a}\\&=e^{\ln a}\cdot e^{\ln a}\cdot\cdots\cdot e^{\ln a}=a\cdot a\cdot\cdots\cdot a\quad(n \text{个因子} a)；\end{aligned}
$$

当 $b=\frac{1}{n}$ 时，

$$
\begin{aligned}a^{\frac{1}{n}}&=e^{\frac{1}{n}\mathrm{L n}a}=e^{\frac{1}{n}\mathrm{l n}\left|a\right|}\left(\cos\frac{\arg a+2k\pi}{n}+\mathrm{i}\mathrm{s i n}\frac{\arg a+2k\pi}{n}\right)\\&=\left|a\right|^{\frac{1}{n}}\left(\cos\frac{\arg a+2k\pi}{n}+\mathrm{i}\mathrm{s i n}\frac{\arg a+2k\pi}{n}\right)=\sqrt[n]{a},\end{aligned}
$$

其中 k=0,1,2,\cdots,n-1.

根据复数乘幂的定义，当 a=z 为一非零的复变数时，我们就称

$$
z^{b}=\mathrm{e}^{b\mathrm{L}n\cdot z}
$$

为一般的复变幂函数，其中 b 为复常数.

由上面的讨论可知，当 $b=n$ 与 $\frac{1}{n}$ 时，就分别得到幂函数 $w=z^{n}$ 与 $w=\sqrt[n]{z}=z^{\frac{1}{n}}$。由本章的例2.1， $w=z^{n}$ 是复平面内的单值解析函数，并且 $(z^{n})^{\prime}=nz^{n-1}$。 $w=z^{\frac{1}{n}}$ 是具有n个分支的多值函数，由于对数函数 $\ln z$ 的各分支在除去原点和负实轴的复平面内解析，所以该函数的各分支在除去原点和负实轴的复平面内也是解析的，并且

$$
\left(z^{\frac{1}{n}}\right)^{\prime}=\left(\mathrm{e}^{\frac{1}{n}\mathrm{L n}z}\right)^{\prime}=\frac{1}{n}z^{\frac{1}{n}-1}.
$$

一般的复变幂函数 $w = z^{b} \left( b \neq n, \frac{1}{n} \right)$ 也是多值函数，当 b 为无理数或复数时，是无穷多值的。根据同样的理由，它的各分支在除去原点和负实轴的复平面内也是解析的，并且 $(z^{b})^{\prime} = bz^{b-1}$。

### 2.4 三角函数与双曲函数

根据复指数函数的定义，我们有

$$
\mathrm{e}^{iy}=\cos y+\mathrm{i}\sin y,\quad\mathrm{e}^{-iy}=\cos y-\mathrm{i}\sin y,
$$

从而得

$$
\cos y=\frac{\mathrm{e}^{iy}+\mathrm{e}^{-iy}}{2},\quad\sin y=\frac{\mathrm{e}^{iy}-\mathrm{e}^{-iy}}{2\mathrm{i}}. \tag{2.2.7}
$$

利用三角函数与指数函数的这种关系，我们首先将实变数的三角余弦函数与正弦函数推广到复变数的情形.定义

$$
\cos z=\frac{\mathrm{e}^{\mathrm{i}z}+\mathrm{e}^{-\mathrm{i}z}}{2},\quad\sin z=\frac{\mathrm{e}^{\mathrm{i}z}-\mathrm{e}^{-\mathrm{i}z}}{2\mathrm{i}}, \tag{2.2.8}
$$

并分别称为复变数 z 的余弦函数和正弦函数. 易见, 当 z 为实变数时, 它们与 (2.2.7) 式所表示的实变数余弦函数与正弦函数完全一致.

这样定义的复变余弦函数与正弦函数保持了实变余弦函数与正弦函数的一些基本性质：

(1) $\sin z$ 与 $\cos z$ 都是以 $2\pi$ 为周期的周期函数.事实上，

$$
\cos\left(z+2\pi\right)=\frac{\mathrm{e}^{\mathrm{i}\left(z+2\pi\right)}+\mathrm{e}^{-\mathrm{i}\left(z+2\pi\right)}}{2}=\frac{\mathrm{e}^{\mathrm{i}z}+\mathrm{e}^{-\mathrm{i}z}}{2}=\cos z
$$

同理可证 $\sin(z+2\pi)=\sin z$.

(2) **cos z 是偶函数**, **sin z 是奇函数**.事实上,由(2.2.8)式显然有 $\cos(-z)=\cos z,\sin(-z)=-\sin z$.

(3) **关于余弦和正弦的一些三角恒等式仍成立**.例如：

$$
\begin{aligned}&\sin(z_{1}+z_{2})=\sin z_{1}\cos z_{2}+\cos z_{1}\sin z_{2},\\&\cos(z_{1}+z_{2})=\cos z_{1}\cos z_{2}-\sin z_{1}\sin z_{2},\\&\cos^{2}z+\sin^{2}z=1.\\ \end{aligned}
$$

上述恒等式都可以利用复指数函数的定义及加法定理来证明.例如,我们仅证第一个恒等式如下：

$$
\begin{aligned}\sin(z_{1}+z_{2})&=\frac{\mathrm{e}^{\mathrm{i}(z_{1}+z_{2})}-\mathrm{e}^{-\mathrm{i}(z_{1}+z_{2})}}{2\mathrm{i}}=\frac{\mathrm{e}^{\mathrm{i}z_{1}}\mathrm{e}^{\mathrm{i}z_{2}}-\mathrm{e}^{-\mathrm{i}z_{1}}\mathrm{e}^{-\mathrm{i}z_{2}}}{2\mathrm{i}}\\&=\frac{\mathrm{e}^{\mathrm{i}z_{1}}-\mathrm{e}^{-\mathrm{i}z_{1}}}{2\mathrm{i}}\cdot\frac{\mathrm{e}^{\mathrm{i}z_{1}}+\mathrm{e}^{-\mathrm{i}z_{2}}}{2}+\frac{\mathrm{e}^{\mathrm{i}z_{1}}+\mathrm{e}^{-\mathrm{i}z_{1}}}{2}\cdot\frac{\mathrm{e}^{\mathrm{i}z_{2}}-\mathrm{e}^{-\mathrm{i}z_{2}}}{2\mathrm{i}}\\&=\sin z_{1}\cos z_{2}+\cos z_{1}\sin z_{2}.\end{aligned}
$$

(4) **sin z,cos z 都是复平面内的解析函数**，==并且(sin z)'=cos z**，**(cos z)'=-sin z==。事实上，

$$
\left(\sin z\right)^{\prime}=\left(\frac{\mathrm{e}^{\mathrm{i}z}-\mathrm{e}^{-\mathrm{i}z}}{2\mathrm{i}}\right)^{\prime}=\frac{\mathrm{e}^{\mathrm{i}z}+\mathrm{e}^{-\mathrm{i}z}}{2}=\cos z,
$$

同样可证另一个导数公式.

(5) 复数形式的欧拉公式成立: $e^{i\pi} = \cos z + i \sin z$. 事实上, 将定义式 (2.2.8) 的后一等式乘 i 再与前式相加立即可得.

(6) $\sin z$ 的零点为 $z = k\pi$, $\cos z$ 的零点为 $z = k\pi + \pi/2$, 其中 $k = 0, \pm 1, \pm 2, \cdots$.

事实上, 设 $\sin z = 0$, 则由定义易得 $e^{2iz} = 1$. 令 $z = x + iy$, 该式变为

$$
\mathrm{e}^{-2y}\cdot\mathrm{e}^{2\mathrm{i}x}=1=\mathrm{e}^{2k\pi\mathrm{i}},
$$

从而有 $y=0, x=k\pi$. 所以 $z=k\pi$ 是方程 $\sin z=0$ 的根（即 $\sin z$ 的零点）. 同理可得另一结论.

其他复变三角函数可仿照相应的实变三角函数定义如下：

$$
\tan z=\frac{\sin z}{\cos z},\quad\cot z=\frac{\cos z}{\sin z},
$$

$$
\sec z=\frac{1}{\cos z},\quad\csc z=\frac{1}{\sin z},
$$

$$
\cos i y = \frac { e ^ { - y } + e ^ { y } } { 2 } , \sin i y = \frac { e ^ { - y } - e ^ { y } } { 2 i }.
$$

> **注意**　在复数范围内，正弦与余弦函数的有界性，即 $\left|\sin z\right| \leqslant 1$， $\left|\cos z\right| \leqslant 1$ 不再成立。事实上，设 $z = i\gamma$，则由 (2.2.8) 式得

令 $y \to +\infty$，则 $|\sin i y| \to +\infty$，$|\cos i y| \to +\infty$。

分别称为复变数z的正切函数、余切函数、正割函数与余割函数。它们的周期性、奇偶性与解析性等可以利用 $\sin z$和 $\cos z$的相应性质得到。

例如，由于

$$
\begin{aligned}\sin(z+\pi)&=\frac{\mathrm{e}^{i(z+\pi)}-\mathrm{e}^{-i(z+\pi)}}{2i}=\frac{\mathrm{e}^{iz}(\cos\pi+\mathrm{i}\sin\pi)-\mathrm{e}^{-iz}(\cos\pi+\mathrm{i}\sin\pi)}{2i}\\&=-\frac{\mathrm{e}^{iz}-\mathrm{e}^{-iz}}{2i}=-\sin z,\end{aligned}
$$

同理 $\cos(z+\pi)=-\cos z$，所以，

$$
\tan\left(z+\pi\right)=\frac{\sin\left(z+\pi\right)}{\cos\left(z+\pi\right)}=\frac{-\sin z}{-\cos z}=\tan z.
$$

这就是说 $\tan z$ 的周期为 $\pi$. 其他性质留给读者推证.

与三角函数密切相关的是双曲函数.我们定义

$$
\mathrm{sh}z=\frac{\mathrm{e}^{z}-\mathrm{e}^{-z}}{2},\quad\mathrm{ch}z=\frac{\mathrm{e}^{z}+\mathrm{e}^{-z}}{2},\quad\mathrm{th}z=\frac{\mathrm{sh}z}{\mathrm{ch}z},
$$

分别称为复变数z的双曲正弦函数、双曲余弦函数、双曲正切函数。由此定义易知，$\mathrm{sh}z,\mathrm{ch}z$ 与 $\mathrm{th}z$ 都是以 $2\pi i$ 为周期的周期函数；$\mathrm{ch}z$ 是偶函数，$\mathrm{sh}z$ 与 $\mathrm{th}z$ 为奇函数；$\mathrm{sh}z$ 与 $\mathrm{ch}z$ 都是复平面内的解析函数，并且

$$
\left(\mathrm{~c h~z~}\right)^{\prime}=\mathrm{s h~z},\quad\left(\mathrm{~s h~z~}\right)^{\prime}=\mathrm{c h~z}.
$$

由（2.2.8）式易得

$$
\cos i y=ch y,\quad\sin i y=ish y. \tag{2.2.9}
$$

> **注**　按照第一章中将实数运算推广到复数运算的思路，本节首先将满足三个条件的函数定义为复指数函数(2.2.1)式，然后利用幂函数，正弦、余弦函数，双曲函数与实变指数函数的关系将它们分别推广到复变数情形，这也是数学中引入新概念的一种重要思想方法，值得读者重视。

由此，再利用 $\sin z$ 与 $\cos z$ 的基本性质(3)，又有

$$
\left.\begin{array}{l}\cos(x+\mathrm{i}y)=\cos x\operatorname{ch}y-\mathrm{i}\sin x\operatorname{sh}y,\\ \sin(x+\mathrm{i}y)=\sin x\operatorname{ch}y+\mathrm{i}\cos x\operatorname{sh}y.\end{array}\right\} \tag{2.2.10}
$$

类似地，我们还有

$$
\left.\begin{array}{l}\operatorname{ch}\ \mathrm{i}y=\cos y,\quad\operatorname{sh}\ \mathrm{i}y=\mathrm{i}\sin y,\\ \operatorname{ch}\left(x+\mathrm{i}y\right)=\operatorname{ch}\ x\cos y+\mathrm{i}\operatorname{sh} x\sin y,\\ \operatorname{sh}\left(x+\mathrm{i}y\right)=\operatorname{sh}\ x\cos y+\mathrm{i}\operatorname{ch} x\sin y.\end{array}\right\} \tag{2.2.11}
$$

### 2.5 反三角函数与反双曲函数

上面已经看到，复变三角函数与复变双曲函数都可以用复变指数函数来表示，因此，作为三角与双曲函数反函数的复变反三角函数与复变反双曲函数都可以用复变指数函数的反函数——复变对数函数来表示。

称方程

$$
z=\cos w \tag{2.2.12}
$$

的所有根 w 为 z 的复变反余弦函数，记作 $w = \arccos z$。为了求得该函数的表达式，将(2.2.12)式改写成

$$
z=\frac{1}{2}(\mathrm{e}^{\mathrm{i}w}+\mathrm{e}^{-\mathrm{i}w}),
$$

从而可得关于 $e^{ix}$ 的一个二次方程

$$
\mathrm{e}^{2\mathrm{i}w}-2z\mathrm{e}^{\mathrm{i}w}+1=0.
$$

解此方程不难得到它的根为 $e^{iw}=z+\sqrt{z^{2}-1}$，其中 $\sqrt{z^{2}-1}$ 应理解为双值函数（下同）。将上式两端取对数即得复变反余弦函数的表达式为

$$
w=\mathrm{Arccos}z=-\mathrm{i}\mathrm{Ln}(z+\sqrt{z^{2}-1}). \tag{2.2.13}
$$

显然，它是一个多值函数，它的多值性正是 $z = \cos w$ 的偶性与周期性的反映。

复变反正弦与反正切函数可用同样的方法来定义，并且重复上述步骤可以得到它们的表达式：

$$
\begin{array}{l}\mathrm{Arcsin}z=-\mathrm{i}\mathrm{Ln}(\mathrm{i}z+\sqrt{1-z^{2}}),\\\mathrm{arctan}z=-\frac{\mathrm{i}}{2}\mathrm{Ln}\frac{1+\mathrm{i}z}{1-\mathrm{i}z}.\end{array}
$$

用类似的方法和推导步骤可以定义复变反双曲函数，并得到相应的表达式：

反双曲正弦 $\operatorname{Arsh} z = \ln(z + \sqrt{z^{2} + 1})$,

反双曲余弦 $\operatorname{Arch} z = \ln(z + \sqrt{z^{2} - 1})$,

反双曲正切 $\operatorname{Arth} z = \frac{1}{2} \ln \frac{1 + z}{1 - z}$,

它们都是多值函数.

## 习题

1. 利用导数定义讨论下列函数在给定点处的可导性，若可导，试求出导数：

   (1) $f(z) = \sqrt{|xy|}$, z = 0;

   (2) $f(z)=\frac{1}{z}$, $z\neq0$;

   (3) $f(z) = \frac{\mathrm{Re}(z)}{1 + |z|}$, z = 0;

   (4) $f(z)=\left\{\begin{array}{ll}\frac{x(x^{2}+y^{2})(y-x\mathrm{i})}{x^{4}+y^{2}}, & z\neq0, \\ 0, & z=0,\end{array}\right.$ $z=0$.

2. 下列函数何处可导？何处解析？

   (1) $f(z) = x^2 - \mathrm{i}y$; (2) $f(z) = 2x^3 + 3y^3\mathrm{i}$;

   (3) $f(z) = xy^{2} + ix^{2}y$; (4) $f(z) = \sin x \cdot \cos y + i \cos x \sin y$.

3. 指出下列函数 $f(z)$ 的解析性区域，并求出其导数：

   (1) $(z-1)^{5}$; (2) $z^{3}+2iz$;

   (3) $\frac{1}{z^{2}-1}$; (4) $\frac{az+b}{cz+d}$ (c,d 中至少有一个不为 0).

4. 求下列函数的奇点：

   (1) $f(z)=\frac{z+1}{z(z^{2}+1)};$ (2) $f(z)=\frac{z-2}{(z+1)^{2}(z^{2}+1)}.$

5. 复变函数的可导性与解析性有什么不同？判断函数的解析性有哪些方法？

6. 判断下列命题的真假.若真,请给予证明;若假,请举例说明.

   (1)如果 $f(z)$ 在 $z_{0}$ 连续，那么 $f'(z_{0})$ 存在；

   (2) 如果 $f'(z_{0})$ 存在，那么 $f(z)$ 在 $z_{0}$ 解析；

   (3)如果 $z_{0}$是 $f(z)$的奇点，那么 $f(z)$在 $z_{0}$不可导；

   (4)如果 $z_{0}$ 是 $f(z)$ 和 $g(z)$ 的一个奇点，那么 $z_{0}$ 也是 $f(z) + g(z)$ 和 $f(z)/g(z)$ 的奇点；

   (5)如果 $u(x,y)$ 和 $v(x,y)$ 的偏导数存在，那么 $f(z)=u+iv$ 可导；

   (6)设 $f(z)=u+\mathrm{i}v$在区域D内是解析的.如果u是实常数,那么 $f(z)$在整个D内是常数;如果v是实常数,那么 $f(z)$在D内也是常数.

7. 设 $f(z) = u + iv$ 是 z 的解析函数，证明：

   $$
   \left(\frac{\partial}{\partial x}\left|f(z)\right|\right)^{2}+\left(\frac{\partial}{\partial y}\left|f(z)\right|\right)^{2}=\left|f^{\prime}(z)\right|^{2}.
   $$

8. 已知 $f(z) = u(x, y) + \mathrm{i}(2xy + y)$ 是解析函数，试求 $f'(z)$.

9. 设 $f(z) = my^{3} + nx^{2}y + i(x^{3} + lxy^{2})$ 为解析函数，试确定 l, m, n 的值.

10. 证明柯西-黎曼方程的极坐标形式是：

   $$
   \frac{\partial u}{\partial r}=-\frac{1}{r}\frac{\partial v}{\partial\theta},\quad\frac{\partial v}{\partial r}=-\frac{1}{r}\frac{\partial u}{\partial\theta}.
   $$

11. 证明：如果函数 $f(z) = u + iv$ 在区域 D 内解析，并满足下列条件之一，那么 $f(z)$ 是常数.

   (1) $f(z)$ 在 D 内恒取实值；

   (2) $\overline{f(z)}$ 在 D 内解析；

   (3) $|f(z)|$在D内是一个常数；

   (4) $\arg f(z)$ 在 D 内是一个常数；

   (5) $au + bv = c$，其中 a, b 与 c 为不全为零的实常数.

12. 设 $f(z) = u(x, y) + \mathrm{i}v(x, y)$ 在区域 D 内解析，且 $u = v^{3}$，证明 $f(z)$ 在 D 内是常数.

13. 下列关系是否正确？

   (1) $\overline{e}^{z} = e^{\overline{z}}$; (2) $\overline{\cos z} = \cos \overline{z}$; (3) $\overline{\sin z} = \sin \overline{z}$.

14. 找出下列方程的全部解：

   (1) $\sin z = 0$; (2) $\cos z = 0$; (3) $1 + e^{z} = 0$; (4) $\sin z + \cos z = 0$.

15. 证明：

   (1) $\cos(z_{1}+z_{2})=\cos z_{1}\cos z_{2}-\sin z_{1}\sin z_{2};$

   (2) $\sin^{2}z+\cos^{2}z=1$;

   (3) $\sin 2z = 2\sin z\cos z$;

   (4) $\tan 2z = \frac{2\tan z}{1 - \tan^{2}z}$;

   (5) $\sin\left(\frac{\pi}{2}-z\right)=\cos z,\cos(z+\pi)=-\cos z;$

   (6) $\left|\cos z\right|^{2}=\cos^{2}x+\sin^{2}y,\left|\sin z\right|^{2}=\sin^{2}x+\sin^{2}y.$

16. 说明：

   (1)当 $y \to \infty$ 时， $\left|\sin(x + iy)\right|$ 和 $\left|\cos(x + iy)\right|$ 趋于无穷大；

   (2) 当 t 为复数时， $\left|\sin t\right|\leq1$ 和 $\left|\cos t\right|\leq1$ 不成立.

17. 求 $\mathrm{Ln}(-i)$, $\mathrm{Ln}(-3+4i)$ 和它们的主值.

18. 证明对数的下列性质：

   (1) $\mathrm{Ln}(z_1z_2) = \mathrm{Ln}z_1 + \mathrm{Ln}z_2$; (2) $\mathrm{Ln}\left(\frac{z_1}{z_2}\right) = \mathrm{Ln}z_1 - \mathrm{Ln}z_2$.

19. 说明下列等式是否正确：

   (1) $\ln z^{2}=2\ln z$; (2) $\ln\sqrt{z}=\frac{1}{2}\ln z$.

20. 求 $\mathrm{e}^{1-\mathrm{i}\frac{\pi}{2}}$, $\mathrm{e}^{\frac{1+\mathrm{i}\pi}{4}}$, $3^{\mathrm{i}}$ 和 $(1+\mathrm{i})^{\mathrm{i}}$ 的值.

21. 证明 $(z^{a})'=az^{a-1}$，其中a为实数.

22. 证明：

   (1) $\mathrm{ch}^{2}z-\mathrm{sh}^{2}z=1$;

   (2) $\mathrm{sh}^{2}z + \mathrm{ch}^{2}z = \mathrm{ch}2z$;

   (3) $\mathrm{sh}(z_{1}+z_{2})=\mathrm{sh}z_{1}\mathrm{ch}z_{2}+\mathrm{ch}z_{1}\mathrm{sh}z_{2}$, $\mathrm{ch}(z_{1}+z_{2})=\mathrm{ch}z_{1}\mathrm{ch}z_{2}+\mathrm{sh}z_{1}\mathrm{sh}z_{2}$

23. 解下列方程：

   (1) sh z=0; (2) ch z=0; (3) sh z=i.

24. 证明: sh z 的反函数 $\operatorname{Arsh} z = \ln(z + \sqrt{z^{2} + 1})$.

