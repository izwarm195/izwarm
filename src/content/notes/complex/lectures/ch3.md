---
title: "第三章 复变函数的积分"
slug: "complex/lectures/ch3"
description: "正如实变函数的积分是研究实变函数的工具一样,复变函数的积分也是揭示解析函数许多重要特性的有力工具."
publishDate: "2026-11-27"
createdAt: "2026-11-27T00:00:00Z"
updatedDate: "2026-11-27T19:17:44"
tags: ["math","complex-analysis","textbook","complex"]
series: ["Complex","复变函数"]
---

# 第三章 复变函数的积分

正如实变函数的积分是研究实变函数的工具一样,复变函数的积分也是揭示解析函数许多重要特性的有力工具.

本章首先介绍复变函数积分的概念、基本性质以及计算法，然后重点讲解柯西-古萨基本定理及其推广——复合闭路定理，接着，我们还基于解析函数的积分与路径无关这一重要性质，引入解析函数的原函数以及不定积分等概念，并由此导出类似于实变函数积分学的牛顿-莱布尼茨公式。在此基础上，利用柯西-古萨基本定理建立复变函数的基本公式——柯西积分公式，证明解析函数的导数仍是解析函数和高阶导数公式。最后，简要讨论解析函数与调和函数的关系。

## 第一节 复变函数积分的概念、性质及计算

### 1.1 积分的定义

为了定义复变函数的积分,首先介绍复平面上有向曲线的概念.

设 C 为复平面上给定的一条光滑（或分段光滑）曲线。如果沿曲线 C 规定一个走向，那么称 C 为有向曲线，其中规定的走向称为有向曲线 C 的正方向（或正向），而与规定走向相反的方向称为负方向（或负向）。当 C 是以 A 与 B 为端点的曲线时，如果规定的走向是从 A 到 B 的，那么称 A 为有向曲线 C 的起点，B 为终点。对于有向曲线 C，通常用 $C^{-}$表示曲线 C 被赋予负方向时的有向曲线。有向曲线可以看成两个端点重合的曲线。易见，若 C 是简单曲线，则沿 C 只有两种走向。我们规定简单曲线的正方向是指从起点到终点的方向；当 C 是简单闭曲线时，我们则将这样的走向规定为 C 的正方向：当曲线上的点 P 顺此走向沿曲线 C 前进时，该曲线邻近 P 点的内部始终位于 P 点的左方。

**定义 3.1**　设 $C$ 为复平面内起点为 $A$ 终点为 $B$ 的一条简单光滑（或分段光滑）的有向曲线，函数 $w = f(z)$ 在 $C$ 上有定义。把 $C$ 任意划分为 $n$ ( $n \in \mathbb{N}_+$) 个弧段，分点记为

$$
A=z_{0},z_{1},z_{2},\cdots,z_{k-1},z_{k},\cdots,z_{n}=B,
$$

在每个弧段 $\widehat{z_{k-1}z_k}$ (k=1,2,\cdots,n) 上任意取一点 $\zeta_k$ (如图 3.1)，并作和式

$$
\begin{aligned}S_{n}&=\sum_{k=1}^{n}f(\zeta_{k})\left(z_{k}-z_{k-1}\right)\\&=\sum_{k=1}^{n}f(\zeta_{k})\Delta z_{k},\end{aligned}
$$

其中 $\Delta z_k = z_k - z_{k-1}$. 记 $\Delta s_k$ 为弧段 $\tilde{z}_{k-1} z_k$ 的长度, $\delta = \max_{1 \leq k \leq n} |\Delta s_k|$. 如果当 $n$ 无限增大且 $\delta$ 趋于零时, 不论 $C$ 的分法如何, 也不论 $\zeta_k$ 如何选取, $S_n$ 都趋于同一个复常数, 那么称函数 $w = f(z)$ 沿曲线 $C$ 可积, 并称该常数为 $f(z)$ 沿曲线 $C$ 的积分.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//e6715ce4-c0cb-4c7c-a966-152dc26ed004/markdown_1/imgs/img_in_image_box_524_128_805_368.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A22Z%2F-1%2F%2F0477ae6761b60075f6ace6a0a841aecb0254ba7f589343d71e447691d93f42a8"/></div>

<div style="text-align:center">图3.1</div>

并称该常数为 $f(z)$ 沿曲线 C 的积分，记作

$$
\int_{C}f(z)\mathrm{d}z=\lim_{\delta\to0}\sum_{k=1}^{n}f(\zeta_{k})\Delta z_{k}, \tag{3.1.1}
$$

其中 C 称为积分路径. 特别地, 若 C 为闭曲线, 则沿此曲线的积分记作 $\oint_{C} f(z) dz$.

容易看出，当 C 是实轴上的区间 $a \leq x \leq b$，且 $f(z) = u(x)$ 为实变函数时，如上定义的积分就是一元实变函数的定积分.

### 1.2 积分的存在性条件与计算方法

设函数 $f(z) = u(x, y) + \mathrm{i}v(x, y)$ 在区域 D 内连续, $z = x + \mathrm{i}y$, 那么二元函数 $u(x, y)$ 及 $v(x, y)$ 均在 C 上连续. 把曲线 C 任意划分为 n 个弧段, 其分点为 $z_k = x_k + \mathrm{i}y_k$, $k = 1, 2, \cdots, n$, 任取 $\zeta_k = \xi_k + \mathrm{i}\eta_k \in \widehat{z_{k-1}z_k}$. 由于

$$
\begin{aligned}\Delta z_{k}&=z_{k}-z_{k-1}=x_{k}+\mathrm{i}y_{k}-(\ x_{k-1}+\mathrm{i}y_{k-1})\\&=(\ x_{k}-x_{k-1})+\mathrm{i}(\ y_{k}-y_{k-1})=\Delta x_{k}+\mathrm{i}\Delta y_{k},\end{aligned}
$$

所以

$$
\begin{aligned}S_{n}=&\sum_{k=1}^{n}f(\zeta_{k})\Delta z_{k}=\sum_{k=1}^{n}\left[u(\xi_{k},\eta_{k})+\mathrm{i}v(\xi_{k},\eta_{k})\right](\Delta x_{k}+\mathrm{i}\Delta y_{k})\\=&\sum_{k=1}^{n}\left[u(\xi_{k},\eta_{k})\Delta x_{k}-v(\xi_{k},\eta_{k})\Delta y_{k}\right]+\\&\mathrm{i}\sum_{k=1}^{n}\left[v(\xi_{k},\eta_{k})\Delta x_{k}+u(\xi_{k},\eta_{k})\Delta y_{k}\right].\end{aligned}
$$

因为二元函数 $u = u(x, y)$, $v = v(x, y)$ 都连续，故由高等数学中第二型线积分的存在性定理知，当 $n$ 无限增大且弧段长度的最大值 $\delta = \max_{1 \leq k \leq n} | \Delta s_k |$ 趋于零时，不论对 $C$

的分法如何,也不论点 $\left(\xi_{k},\eta_{k}\right)$的取法如何,上式右端两个和式的极限都是存在的,而且

$$
\int_{c}f(z)~\mathrm{d}z=\int_{c}u\mathrm{d}x~-v\mathrm{d}y~+\iint_{c}v\mathrm{d}x~+u\mathrm{d}y. \tag{3.1.2}
$$

> **注意**　公式(3.1.2)在形式上可以看成是由 $f(z)=u+iv$与 $dz=dx+idy$相乘后得到的，即

$$
\begin{aligned}\int_{C}f\left(z\right)\mathrm{d}z=&\int_{C}\left(u+\mathrm{i}v\right)(\mathrm{d}x+\mathrm{i}\mathrm{d}y)\\=&\int_{C}u\mathrm{d}x-v\mathrm{d}y+\mathrm{i}\int_{C}v\mathrm{d}x+u\mathrm{d}y.\end{aligned}
$$

> **注意**　复变函数积分的定义在形式上虽然与第二型线积分类似，而且由定理3.1可知，只要 $f(z)$的实部和虚部在D内连续，那么 $f(z)$的积分也存在。但是由于复积分积分和式的结构与第二型线积分和式结构不同，因此复积分计算公式(3.1.2)中含实部和虚部两个第二型线积分，它们与第二型线积分的计算公式有很大不同。

这样看，便于记忆。

由以上推导，我们便得到复变函数积分的存在定理.

**定理 3.1**　设 $f(z)$ 是区域 D 内的连续函数，则复变函数 $f(z)$ 沿 D 内简单光滑有向曲线 C 的积分一定存在，并且公式 (3.1.2) 成立.

定理3.1不仅给出了复变函数积分的存在条件,而且还提供了计算复变函数积分的方法,即积分 $\int_{C}f(z)dz$可以通过两个二元实变函数的第二型线积分来计算.实际上,若积分路径C可以用参数方程表示,它还可以进一步化为定积分来计算.下面来说明这个问题.

设光滑曲线 C 可以由参数方程

$$
z=z\left(t\right)=x\left(t\right)+\mathrm{i}y\left(t\right),\quad\alpha\leqslant t\leqslant\beta \tag{3.1.3}
$$

表示，其中 $z'(t)\neq0,\alpha<t<\beta$。规定C的正方向为参数增加的方向，起点 A 在 $z(\alpha)$，终点 B 在 $z(\beta)$，则根据公式 (3.1.2) 与线积分的计算方法，我们有

$$
\begin{aligned}\int_{C}f(z)\mathrm{d}z&=\int_{\alpha}^{\beta}\big\{u\big[x(t),y(t)\big]x^{\prime}(t)-v\big[x(t),y(t)\big]y^{\prime}(t)\big\}\mathrm{d}t\\&\quad+\mathrm{i}\int_{\alpha}^{\beta}\big\{v\big[x(t),y(t)\big]x^{\prime}(t)+u\big[x(t),y(t)\big]y^{\prime}(t)\big\}\mathrm{d}t.\end{aligned} \tag{3.1.4}
$$

又上式右端可以写成

$$
\begin{aligned}&\int_{\alpha}^{\beta}\left\{u\left[x\left(t\right),y\left(t\right)\right]+\mathrm{i}v\left[x\left(t\right),y\left(t\right)\right]\right\}\left\{x^{\prime}\left(t\right)+\mathrm{i}y^{\prime}\left(t\right)\right\}\mathrm{d}t\\=&\int_{\alpha}^{\beta}f\left[z\left(t\right)\right]z^{\prime}\left(t\right)\mathrm{d}t,\end{aligned}
$$

因此

$$
\int_{C}f(z)\mathrm{d}z=\int_{a}^{b}f[z(t)]z^{\prime}(t)\mathrm{d}t. \tag{3.1.5}
$$

这样复变函数的积分就化为实变函数的定积分。这种通过积分曲线参数化求积分的方法称为参数方程法。这种方法类似于实积分中的变量代换，因此也可称为复积分的变量代换法。

**例 3.1**　计算 $\int_{C} z \, dz$，其中 C 为从原点到点 $a + ib$ 的直线段 $(a, b$ 皆为实数且 $ab \neq 0)$.

解 易见，C 可用参数方程

$$
x=a t,\quad y=b t,\quad0\leqslant t\leqslant1,
$$

或

$$
z=at+ibt\ ,\quad0\leq t\leq1
$$

表示，且 $z'(t) = a + i b \neq 0$。因为被积函数 $z = (a + i b)t$ 连续，且 $\mathrm{d}z = (a + i b)\mathrm{d}t$，所以由公式 (3.1.5) 得

$$
\begin{aligned}\int_{C}z\mathrm{d}z=&\int_{0}^{1}(a+\mathrm{i}b)^{2}t\mathrm{d}t=(a+\mathrm{i}b)^{2}\int_{0}^{1}t\mathrm{d}t\\ =&\frac{1}{2}(a+\mathrm{i}b)^{2}.\end{aligned}
$$

**例 3.2**　计算 $\oint_{C}\frac{dz}{\left(z-z_{0}\right)^{n+1}}$，其中 C 是以 $z_{0}$ 为中心、r 为半径的圆周，方向为逆时针（图 3.2），n 为整数.

解 选择 C 的参数方程为

$$
z=z_{0}+r\mathrm{e}^{\mathrm{i}\theta},0\leqslant\theta\leqslant2\pi.
$$

易见， $z'(\theta) = i\mathrm{re}^{i\theta} \neq 0$。于是由公式(3.1.5)得

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//5f1bbb96-39b9-46a4-9a07-9f63c65df4d3/markdown_0/imgs/img_in_image_box_533_611_795_870.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A21Z%2F-1%2F%2F89ac82d67ddf42fed53c63743077158d42788dc1996f64ce77948d4d989a9de6"/></div>

<div style="text-align:center">图3.2</div>

> **注意**　例3.1中的积分由公式(3.1.2)，可化为 $\int_{C} zdz = \int_{C} xdx - ydy + i\int_{C} ydx + xdy$，由于右边的两个线积分都与路径C无关，因此，对连接原点与$a + ib$的任意曲线C，该积分的值都等于 $\frac{1}{2}(a + ib)^2$。

$$
\begin{aligned}\oint_{C}\frac{\mathrm{d}z}{\left(z-z_{0}\right)^{n+1}}&=\int_{0}^{2\pi}\frac{\mathrm{i}r\mathrm{e}^{\mathrm{i}\theta}}{r^{n+1}\mathrm{e}^{\mathrm{i}(n+1)\theta}}\mathrm{d}\theta\\&=\int_{0}^{2\pi}\frac{\mathrm{i}}{r^{n}\mathrm{e}^{\mathrm{i}n\theta}}\mathrm{d}\theta=\frac{\mathrm{i}}{r^{n}}\int_{0}^{2\pi}\mathrm{e}^{-\mathrm{i}n\theta}\mathrm{d}\theta.\end{aligned}
$$

因为当 n=0 时，上式右端变为

$$
\mathrm{i}\int_{0}^{2\pi}\mathrm{d}\theta=2\pi\mathrm{i}；
$$

当 $n\neq0$时，右端为

$$
\frac{\mathrm{i}}{r^{n}}\int_{0}^{2\pi}\left(\cos n\theta-\mathrm{i}\sin n\theta\right)\mathrm{d}\theta=0,
$$

所以

$$
\oint_{|z-z_{0}|=r}\frac{\mathrm{d}z}{(z-z_{0})^{n+1}}=\left\{\begin{array}{ll}2\pi\mathrm{i},&n=0,\\ 0,&n\neq0.\end{array}\right.
$$

> **注意**　该积分有一个显著的特点：它的值与积分路径圆周的中心和半径都无关，在后面的章节中我们经常要用到它，希望读者记住这个结果.

### 1.3 积分的基本性质

由定义我们不难证明复变函数的积分具有与实变函数定积分相类似的性质（其中 $f(z)$与 $g(z)$都是区域D内的连续函数）：

(1)

$$
\int_{c}f(z)\mathrm{d}z=-\int_{c^{-}}f(z)\mathrm{d}z; \tag{3.1.6}
$$

(2) $\int_{c}k f(z)d z=k\int_{c}f(z)d z\quad(k \text{为常数} )； \tag{3.1.7}$

(3)

$$
\int_{c}\left[f(z)\pm g(z)\right]\mathrm{d}z=\int_{c}f(z)\mathrm{d}z\pm\int_{c}g(z)\mathrm{d}z; \tag{3.1.8}
$$

(4)如果 C 是由若干段光滑曲线段 $C_{1}, C_{2}, \cdots, C_{k}$ 依次相互连接所组成的分段光滑曲线，则

$$
\int_{C}f(z)\mathrm{d}z=\int_{C_{1}}f(z)\mathrm{d}z+\int_{C_{2}}f(z)\mathrm{d}z+\cdots+\int_{C_{n}}f(z)\mathrm{d}z; \tag{3.1.9}
$$

(5)设曲线 C 的长度为 L，函数 $f(z)$ 在 C 上满足 $\left|f(z)\right| \leqslant M$，则积分估值不等式

$$
\boxed{\left|\int_{C}f(z)\mathrm{d}z\right|\leqslant\int_{C}\left|f(z)\right|\mathrm{d}s\leqslant M L} \tag{3.1.10}
$$

成立,其中 $\int_{C}\left|f(z)\right|\mathrm{d}s$表示连续函数 $\left|f(z)\right|$沿C的曲线积分.

性质(1)~(4)可以由积分的定义直接导出.下面简要给出性质(5)的证明.记 $\Delta s_{k}$为曲线C上两个分点 $z_{k}$与 $z_{k-1}$之间弧段的长度,则有

$$
\left|\sum_{k=1}^{n}f(\zeta_{k})\Delta z_{k}\right|\leqslant\sum_{k=1}^{n}\left|f(\zeta_{k})\Delta z_{k}\right|\leqslant\sum_{k=1}^{n}\left|f(\zeta_{k})\right|\Delta s_{k}.
$$

于是，两端取极限，得

$$
\left|\int_{c}f(z)d z\right|\leqslant\int_{c}\left|f(z)\right|d s.
$$

又因为

$$
\sum_{k=1}^{n}\left|f(\zeta_{k})\right|\Delta s_{k}\leqslant M\sum_{k=1}^{n}\Delta s_{k}=M L,
$$

所以

$$
\int_{c}\left|f(z)\right|\mathrm{d}s\leqslant M L.
$$

在今后的讨论中，如无特别说明，我们总假定被积函数 $f(z)$ 是连续的，曲线 C 是光滑或分段光滑的.

**例 3.3**　计算 $\int_{C}\overline{z}dz$ 的值，其中 C（见图 3.3）分别为：

(1)沿从原点到点 $z_{0}=1+i$ 的直线段 $C_{1}:z=(1+i)t,0\leq t\leq1$;

(2)沿从原点到点 $z_{1}=1$ 的直线段 $C_{2}:z=t$， $0 \leq t \leq 1$，与从 $z_{1}$ 到 $z_{0}$ 的直线段 $C_{3}:z=1+it, 0 \leq t \leq 1$ 所连接成的折线.

解（1）

$$
\begin{aligned}\int_{C}\overline{z}\mathrm{d}z&=\int_{0}^{1}(t-\mathrm{i}t)\left(1+\mathrm{i}\right)\mathrm{d}t\\&=\int_{0}^{1}2t\mathrm{d}t=1；\end{aligned}
$$

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//5f1bbb96-39b9-46a4-9a07-9f63c65df4d3/markdown_2/imgs/img_in_image_box_556_299_785_506.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A22Z%2F-1%2F%2F749bdecb80f983d346993cac1c5d6986ba41bc356cb7998918ad394aa4fba95f"/></div>

<div style="text-align:center">图3.3</div>

(2)由性质（4）得，

$$
\begin{aligned}\int_{C}\overline{z}\mathrm{d}z&=\int_{C_{2}}\overline{z}\mathrm{d}z+\int_{C_{3}}\overline{z}\mathrm{d}z=\int_{0}^{1}t\mathrm{d}t+\int_{0}^{1}(1-\mathrm{i}t)\mathrm{d}t\\&=\frac{1}{2}+\left(\frac{1}{2}+\mathrm{i}\right)=1+\mathrm{i}.\end{aligned}
$$

**例3.4**　设 C 为从原点到点 $3+4i$ 的直线段，试给出积分 $\int_{c}\frac{1}{z-i}dz$ 绝对值的一个上界估计.

解 C 的参数方程为 $z=(3+4i)t,0 \leqslant t \leqslant 1$. 由估值不等式 (3.1.10) 知

$$
\left|\int_{c}\frac{1}{z-\mathrm{i}}\mathrm{d}z\right|\leqslant\int_{c}\left|\frac{1}{z-\mathrm{i}}\right|\mathrm{d}s.
$$

而在 C 上，

$$
\left|\frac{1}{z-i}\right|=\frac{1}{\left|3t+\left(4t-1\right)i\right|}=\frac{1}{\sqrt{25\left(t-\frac{4}{25}\right)^{2}+\frac{9}{25}}}\leq\frac{5}{3},
$$

所以有

$$
\left|\int_{c}\frac{1}{z-i}\mathrm{d}z\right|\leqslant\frac{5}{3}\int_{c}\mathrm{d}s.
$$

又因为 $\int_{C}ds=5$，于是，

$$
\int_{c}\frac{1}{z-i}\mathrm{d}z\leq\frac{25}{3}.
$$

## 第二节 柯西-古萨基本定理及其推广

### 2.1 柯西-古萨基本定理

从积分的定义不难看到，对于复平面上给定的两点，复变函数 $w = f(z)$ 沿着从其中一点到另一点的不同曲线的积分值是不同的。譬如，在例3.3中，同样是从原点到点 $z_{0} = 1 + i$，函数 $f(z) = \bar{z}$ 沿直线段 $C_{1}$ 的积分值就不同于沿由直线段 $C_{2}$ 和 $C_{3}$ 构成的折线的积分值。然而，对于某些函数，其积分值却与两点间的连接曲线无关。例如，在例3.1中，函数 $f(z) = z$ 在复平面上沿从原点到点 $a + i\bar{b}$ 的任意曲线的积分值都相等，或者说积分与积分路径无关。我们自然要问，对于给定的两点，满足怎样条件的复变函数其积分与积分路径无关呢？这是一个在理论研究和实际应用中很有意义的问题，在实变函数的第二型线积分中就曾遇到过。下面我们来讨论这个问题。

公式(3.1.2)表明，一个复变函数的积分由两个二元实变函数的第二型线积分确定。因此，为了寻求复变函数从A到B的积分 $\int_{A}^{B}f(z)dz$与路径无关的条件，只要研究相应的两个第二型线积分

$$
\int_{A}^{B}u\mathrm{d}x-v\mathrm{d}y\quad\textrm{与}\quad\int_{A}^{B}v\mathrm{d}x+u\mathrm{d}y
$$

与路径无关的条件.在高等数学中我们已经知道，第二型线积分与路径无关和沿任意闭曲线积分等于零是等价的，并且利用格林公式证明了：若D为一平面单连通域， $P, Q, \frac{\partial P}{\partial y}, \frac{\partial Q}{\partial x}$ 在 D 内连续，则线积分 $\int_{A}^{B} P(x, y) \, dx + Q(x, y) \, dy$ 在 D 内与路径无关的充要条件是 $\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x}$。因此，若 $u, v, u_x, u_y, v_x, v_y$ 在复平面上由简单闭曲线 C 围成的单连通域 D 内连续，

并且

$$
u_{y}=-v_{x},\quad v_{y}=u_{x},
$$

则上述两个线积分均与路径无关（或沿 D 内任一闭曲线积分等于零），从而复变函数的积分 $\int_{A}^{B} f(z) dz$ 与路径无关（或沿 D 内任一闭曲线积分等于零）。易见，上述条件可以归结为： $f(z)$ 的实部和虚部具有一阶连续偏导数，并且满足 C-R 方程， $f'(z) = u_x + iv_x = v_y - i u_y$ 在 D 内连续。因此，根据第二章定理 2.3，如果 $f(z)$ 是 D 内的解析函数，并且 $f'(z)$ 在 D 内连续，那么 $f(z)$ 沿 D 内任何一条闭曲线的积分等于零。事实上，早在 1825 年，柯西就证明了这个结论。后来，经过进一步研究，人们发现“ $f'(z)$ 在 D 内连续”这个条件是可以去掉的，直到 1900 年古萨（Goursat）采用全新的方法证明了如下关于解析函数的基本定理。

> **注**　本段的阐述中体现了分析研究问题的一种重要的思想方法，就是将研究复积分与路径无关问题（未知）逐步归结为两个实积分与路径无关问题（已知），从而用已知的知识（例如格林公式）来研究解决未知的问题。

**定理 3.2(柯西-古萨基本定理)**　如果函数 $f(z)$ 在简单闭曲线 C 上以及由它围成的区域 D 内处处解析，那么 $f(z)$ 沿 C 的积分为零，即

$$
\oint_{c}f(z)\mathrm{d}z=0. \tag{3.2.1}
$$

这个定理又称柯西积分定理，由于证明比较复杂，因此从略。

值得注意的是，定理中要求闭曲线 C 是简单的，因此它围成的区域 D 是单连通的。如果我们将有关 C 的这个假设直接转加于区域 D，则有较为一般形式的结论：

**定理 3.3**　如果函数 $f(z)$ 在单连通域 B 内处处解析，那么 $f(z)$ 沿 B 内任何一条闭曲线 C（图 3.4，C 不必是简单的）的积分等于零.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//b6ef6af2-53a8-48ea-b15e-308beab5d04f/markdown_1/imgs/img_in_image_box_605_727_806_906.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A29Z%2F-1%2F%2F0019d1bc78d1586e4eb3d7c4cf44e4bf8f224168dff663c8fbe3248d39bb1c6c"/></div>

柯西-古萨基本定理中的另一个要求是，函数 $f(z)$在曲线C上处处解析。其实，这个解析性假设可以用较弱的连续性取代，即有如下结论：

<div style="text-align:center">图3.4</div>

**定理 3.4**　如果 $f(z)$ 在简单闭曲线 C 上连续，在由 C 围成的区域 B 内解析，则 $f(z)$ 沿 C 的积分为零.

### 2.2 基本定理的推广——复合闭路定理

今后我们会看到，柯西-古萨基本定理是解析函数理论中非常重要的基本定理。然而，定理对区域的单连通要求限制了它的应用范围，因此有必要把它推广到多连通的情况。

使用柯西-

古萨基本定理应注意的问题设 D 为复平面内的多连通域，函数 $f(z)$ 在 D 内解析，C 为 D 内的任意一条简单闭曲线。如果 C 的内部完全含于 D，从而 $f(z)$ 在 C 上及其内部解析，故由柯西-古萨基本定理知

$$
\oint_{c}f(z)\mathrm{d}z=0.
$$

但是，当 C 的内部不完全含于 D 时，上面的等式就不一定成立，例 3.2 就说明了这一点.

为了把基本定理推广到多连通域的情形，我们假设 C 及 $C_{1}$ 为 D 内的任意两条（正向如第一节中规定）简单闭曲线， $C_{1}$ 在 C 的内部，而且以 C 及 $C_{1}$ 为边界的区域 $D_{1}$ 全含于 D。作两条不相交的弧段 $\widehat{AA'}$ 与 $\widehat{BB'}$，它们依次连接 C 上某一点 A 到 $C_{1}$ 上的一点 $A'$，以及 $C_{1}$ 上某一点 $B'$（异于 $A'$）到 C 上的一点 B，而且此两弧段除去它们的端点外全包含于 $D_{1}$。这样，AEBB'E'A'A 和 AA'F'B'BFA 分别形成两条含在 D 内的简单闭曲线，它们的内部全含于 D（图 3.5）。于是，由柯西-古萨基本定理知。

$$
\oint_{AEBB^{\prime}E^{\prime}A^{\prime}A}f(z)\mathrm{d}z=0,\quad\oint_{AA^{\prime}F^{\prime}B^{\prime}BFA}f(z)\mathrm{d}z=0.
$$

将上面两等式相加，并运用积分的基本性质，得

$$
\oint_{C}f(z)\mathrm{d}z+\oint_{C_{1}}f(z)\mathrm{d}z+\oint_{\widehat{A A^{\prime}}}f(z)\mathrm{d}z+
$$

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//b6ef6af2-53a8-48ea-b15e-308beab5d04f/markdown_2/imgs/img_in_image_box_558_614_819_793.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A30Z%2F-1%2F%2F8ffd3381747c00dc411306fc7456338e20b98be3aee5407d2f0dfab8d3466549"/></div>

$$
\oint_{A^{\prime}A}f(z)\mathrm{d}z+\oint_{B^{\prime}B}f(z)\mathrm{d}z+\oint_{\widehat{BB^{\prime}}}f(z)\mathrm{d}z=0,
$$

<div style="text-align:center">图3.5</div>

即

$$
\oint_{C}f(z)\mathrm{d}z+\oint_{C_{1}}f(z)\mathrm{d}z=0, \tag{3.2.2}
$$

等价地有

$$
\oint_{C}f(z)\mathrm{d}z=\oint_{C_{1}}f(z)\mathrm{d}z. \tag{3.2.3}
$$

等式(3.2.2)表明，如果我们把两条简单闭曲线C与 $C_{1}^{-}$看成一条复合闭路径，而且它的正向规定为：闭曲线C按图3.5中逆时针进行，而闭曲线 $C_{1}$按顺时针进行（因此，沿 $\Gamma$的正向前进时， $\Gamma$的内部总是在 $\Gamma$的左手边），那么，等式(3.2.2)等价于

$$
\oint_{r}f(z)\mathrm{d}z=0.
$$

用同样的方法,我们可以将上述结果推广到 $\Gamma$为由C及C内多条简单闭曲线所组成的所谓复合闭路的情形,进一步证明:

**定理 3.5(复合闭路定理)**　设 C 为多连通域 D 内的一条简单闭曲线, $C_{1}$, $C_{2}$, $\cdots$, $C_{n}$ 是在 C 内部的 n 条简单闭曲线，它们互不包含也互不相交，并且以 C, $C_{1}$, $C_{2}$, $\cdots$, $C_{n}$ 为边界的区域全含于 D(图3.6).如果 $f(z)$ 在 D 内解析，那么(1) $\oint_{C} f(z) dz = \sum_{k=1}^{n} \oint_{C_k} f(z) dz$，其中 C 及 $C_k$ 均取正方向；

(2) $\oint_{r} f(z) dz = 0$,

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//64da16a2-96b2-4fd6-8624-43d8fe972a2e/markdown_0/imgs/img_in_image_box_529_272_796_439.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A29Z%2F-1%2F%2Fd1adc23400d7a5f560c5997de1917f3f3a055c132bc0610775b5a596676a80cb"/></div>

这里 $\Gamma$ 是由 C 及 $C_{k}(k=1,2,\cdots,n)$ 所组成的复合闭路，其中 C 取正向，而 $C_{k}$ 取负向，记作 $\Gamma = C + C_{1}^{-} + C_{2}^{-} + \cdots + C_{n}^{-}$.

<div style="text-align:center">图3.6</div>

值得注意的是，如果将等式(3.2.3)中的 $C_{1}$看成是由C经过连续形变而得到的曲线，那么我们可以将该等式表述为解析函数积分的又一个重要结论：

定理 3.6 (闭路变形原理) 在给定区域内的一个解析函数 $f(z)$ 沿闭曲线的积分，不因闭曲线在区域内作连续变形而改变它的值，只要在变形过程中曲线不经过函数 $f(z)$ 不解析的点.

将该闭路变形原理应用于本章的例3.2，便得较该例更一般的公式：对于包含 $z_{0}$的任何一条正向简单闭曲线C，都有

$$
\oint_{c}\frac{\mathrm{d}z}{\left(z-z_{0}\right)^{n+1}}=\left\{\begin{aligned}&2\pi\mathrm{i},&&n=0,\\ &0,&&n\neq0,n\text{为整数}.\end{aligned}\right.
$$

事实上，在 C 内任作一以 $z_{0}$ 为中心的正向圆周 $C_{1}$，则由定理 3.6，有

$$
\oint_{C}\frac{\mathrm{d}z}{\left(z-z_{0}\right)^{n+1}}=\oint_{C_{1}}\frac{\mathrm{d}z}{\left(z-z_{0}\right)^{n+1}}=\left\{\begin{aligned}&2\pi\mathrm{i},&n&=0,\\ &0,&n&\neq0.\end{aligned}\right.
$$

**例 3.5**　计算 $\oint_{\Gamma} \frac{2z - 1}{z^{2} - z} dz$ 的值，其中 $\Gamma$ 为包含圆周 $|z| = 1$ 在其内部的任意一条正向简单闭曲线.

解 易见，函数 $\frac{2z-1}{z^{2}-z}$在复平面内除z=0和z=1两个奇点外是处处解析的.由于 $\Gamma$ 是包含圆周 $|z|=1$ 在其内部的任意一条正向简单闭曲线，因此，它也包含这两个奇点。在 $\Gamma$ 内作两个互不包含也互不相交的正向圆周 $C_{1}$ 与 $C_{2}$，使得 $C_{1}$ 只包含奇点 z=0， $C_{2}$ 只包含奇点 z=1（图 3.7），那么根据复合闭路定理，得

$$
\begin{aligned}\oint_{F}\frac{2z-1}{z^{2}-z}\mathrm{d}z&=\oint_{c_{1}}\frac{2z-1}{z^{2}-z}\mathrm{d}z+\oint_{c_{2}}\frac{2z-1}{z^{2}-z}\mathrm{d}z\\&=\oint_{c_{1}}\frac{1}{z-1}\mathrm{d}z+\oint_{c_{1}}\frac{1}{z}\mathrm{d}z+\\&\quad\oint_{c_{2}}\frac{1}{z-1}\mathrm{d}z+\oint_{c_{2}}\frac{1}{z}\mathrm{d}z\\&=0+2\pi\mathrm{i}+2\pi\mathrm{i}+0=4\pi\mathrm{i}.\end{aligned}
$$

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//64da16a2-96b2-4fd6-8624-43d8fe972a2e/markdown_1/imgs/img_in_image_box_555_87_810_332.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A29Z%2F-1%2F%2Fa7e82a604dcb371303a427a28b43cb9f9d9d0e805cb7ee4e99a18f269cb9b1df"/></div>

<div style="text-align:center">图3.7</div>

> **注意**　从例 3.5 可以看到: 借助于复合闭路定理, 某些复杂函数的积分可以化为比较简单的函数的积分来计算, 这正是复合闭路定理的重要作用.

## 第三节 原函数与不定积分

由上一节的讨论我们知道，函数沿闭曲线的积分值为零跟积分与路径无关是等价的。所以，由柯西-古萨基本定理可以导出如下定理。

**定理 3.7**　如果函数 $f(z)$在单连通域B内处处解析， $z_{0}$与 $z_{1}$是B内给定的两点，那么积分 $\int_{C}f(z)\,\mathrm{d}z$的值与连接起点 $z_{0}$及终点 $z_{1}$的路径C无关.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//64da16a2-96b2-4fd6-8624-43d8fe972a2e/markdown_1/imgs/img_in_image_box_192_882_417_1040.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A29Z%2F-1%2F%2Fb1330748a99645807ce72b23483a43c246ea5046aa5a5a106fd8dedc114d274e"/></div>

<div style="text-align:center">(a)</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//64da16a2-96b2-4fd6-8624-43d8fe972a2e/markdown_1/imgs/img_in_image_box_424_884_641_1041.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A30Z%2F-1%2F%2Fd5aceb3359780c92def80b0c394efffd3caf054469ac128c1221eec8edc5b236"/></div>

<div style="text-align:center">（b）</div>

<div style="text-align:center">图3.8</div>

该定理表明，解析函数在串连通域内的积分值只与起点 $z_{0}$ 及终点 $z_{1}$ 有关。如图3.8所示，我们有

$$
\int f(z)d z=\int f(z)d z.
$$

它们的共同值记为 $\int_{z_{0}}^{z_{1}}f(z)dz$。现固定 $z_{0}$，让 $z_{1}$在B内变动，并将 $z_{1}$记成z，于是变上限积分 $\int_{z_{0}}^{z}f(\zeta)d\zeta$在B内确定了一个单值函数 $F(z)$，即

$$
F(z)=\int_{z_{0}}^{z}f(\zeta)\mathrm{d}\zeta. \tag{3.3.1}
$$

对这个函数，同实变函数的变上限积分类似，利用导数的定义可证明下面的定理.

**定理 3.8**　如果函数 $f(z)$ 在单连通域 $B$ 内处处解析，那么函数 $F(z)$ 必为 $B$ 内的一个解析函数，并且 $F'(z) = f(z)$.

证 只要证 $F(z)$ 在任一点 $z \in B$ 处可导，且$F'(z) = f(z)$ 即可.为此，以 $z$ 为中心作一含于 $B$ 内的小圆域 $K$.取 $|\Delta z|$ 充分小，使 $z + \Delta z$ 仍在 $K$ 内 (图3.9).于是由(3.3.1)式得

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//64da16a2-96b2-4fd6-8624-43d8fe972a2e/markdown_2/imgs/img_in_image_box_541_359_816_555.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A30Z%2F-1%2F%2F93813ebc4f0a349fdf4ee6bb29ecc40f423d76b51064232d7647de0ad118a3f9"/></div>

$$
F\left(z+\Delta z\right)-F\left(z\right)=\int_{z_{0}}^{z+\Delta z}f(\zeta)\mathrm{d}\zeta-\int_{z_{0}}^{z}f(\zeta)\mathrm{d}\zeta.
$$

<div style="text-align:center">图3.9</div>

由于积分与路径无关，因此，上式右端第一项积分的积分路径可取为先从 $z_{0}$到z，然后再从z沿直线段到 $z+\Delta z$，其中路径从 $z_{0}$到z的积分与右端第二项积分的积分路径相同.因此，由积分的基本性质(4)得

$$
F(z+\Delta z)-F(z)=\int_{z}^{z+\Delta z}f(\zeta)\mathrm{d}\zeta.
$$

又因为

$$
\int_{z}^{z+\Delta z}f(z)\mathrm{d}\zeta=f(z)\int_{z}^{z+\Delta z}\mathrm{d}\zeta=f(z)\Delta z,
$$

故有

$$
\begin{aligned}\frac{F\big(z+\Delta z\big)-F\big(z\big)}{\Delta z}-f\big(z\big)&=\frac{1}{\Delta z}\int_{z}^{z+\Delta z}f\big(\zeta\big)\mathrm{d}\zeta-f\big(z\big)\\&=\frac{1}{\Delta z}\int_{z}^{z+\Delta z}\big[f\big(\zeta\big)-f\big(z\big)\big]\mathrm{d}\zeta.\end{aligned}
$$

因为 $f(z)$在 $B$内解析，从而在 $B$内连续，所以，对任意给定的 $\varepsilon>0$，总可找到一个 $\delta>0$，使得满足不等式 $|\zeta-z|<\delta$的一切 $\zeta$都含在 $K$内，且对满足此不等式的 $\zeta$，恒有

$$
|f(\zeta)-f(z)|<\varepsilon.
$$

于是，根据积分估值不等式(3.1.10)，当 $\left|\Delta z\right|<\delta$时，我们有

$$
\begin{aligned}\left|\frac{F(z+\Delta z)-F(z)}{\Delta z}-f(z)\right|&=\frac{1}{\left|\Delta z\right|}\left|\int_{z}^{z+\Delta z}[f(\zeta)-f(z)]\mathrm{d}\zeta\right|\\&\leqslant\frac{1}{\left|\Delta z\right|}\int_{z}^{z+\Delta z}\left|f(\zeta)-f(z)\right|\mathrm{d}s\\&\leqslant\frac{1}{\left|\Delta z\right|}\cdot\varepsilon\cdot\left|\Delta z\right|=\varepsilon.\end{aligned}
$$

这就是说, $\lim_{\Delta z \to 0} \left| \frac{F(z + \Delta z) - F(z)}{\Delta z} - f(z) \right| = 0$.因此,函数 $F(z)$在z点处可导,且

$$
F^{\prime}\left(z\right)=f\left(z\right).
$$

由于定理3.8非常类似于实变函数中的变上限积分的求导定理(微积分第一基本定理)，所以，还可以进一步得到与实变函数中的另一个微积分基本定理和牛顿-莱布尼茨公式类似的结论.为此，先引入原函数的概念.

**定义 3.2**　设 $f(z)$ 在区域 D 内连续，如果函数 $\varphi(z)$ 在 D 内的导数等于 $f(z)$，即 $\varphi'(z) = f(z)$，那么称 $\varphi(z)$ 为 $f(z)$ 在区域 D 内的一个原函数.

定理3.8表明,若 $f(z)$在单连通域B内解析,则 $F(z)=\int_{z_{0}}^{z}f(\zeta)\mathrm{d}\zeta$是 $f(z)$在单连通域B内的一个原函数.下面证明, $f(z)$ 的任何两个原函数只相差一个复常数.事实上,设 $G(z)$和 $H(z)$是 $f(z)$的任意两个原函数,那么

$$
\left[G(z)-H(z)\right]^{\prime}=G^{\prime}(z)-H^{\prime}(z)=f(z)-f(z)=0.
$$

于是，由第二章的例2.6知

$$
G(z)-H(z)=c,
$$

其中 c 是某个复常数.

由此可知，如果函数 $f(z)$ 在区域 D 内有一个原函数 $F(z)$，那么它就有无穷多个原函数，并且这些原函数具有一般的表达式 $F(z)+c, c$ 为任意复常数。

同实变函数一样,我们也把 $f(z)$的所有原函数的一般表达式定义为 $f(z)$的不定积分,记作

$$
\int f(z)d z=F(z)+c.
$$

利用任意两个原函数只差一个常数这一性质，可以推得与实变函数中的牛顿-莱布尼茨公式类似的积分公式.

**定理 3.9**　如果 $f(z)$ 在单连通域 B 内处处解析, $G(z)$ 为 $f(z)$ 在 B 内的任一原函数，那么

$$
\int_{z_{0}}^{z_{1}}f(z)\mathrm{d}z=G(z_{1})-G(z_{0}), \tag{3.3.2}
$$

这里 $z_{0}, z_{1}$为B内任意给定的两点.

证 因为 $\int_{z_{0}}^{z} f(z) dz$ 也是 $f(z)$ 在 B 内的原函数，所以，对任意的 $z \in B$ 皆有

$$
\int_{z_{0}}^{z}f(z)\mathrm{d}z=G(z)+c.
$$

当 $z=z_{0}$时，根据柯西-古萨基本定理，得 $c=-G(z_{0})$。因此，对任意的 $z\in B$，我们有

$$
\int_{z_{0}}^{z}f(z)\mathrm{d}z=G(z)-G(z_{0}),
$$

特别地，取 $z=z_{1}$，即得

$$
\int_{z_{0}}^{z_{1}}f(z)\mathrm{d}z=G(z_{1})-G(z_{0}).
$$

有了原函数、不定积分以及积分公式(3.3.2)，就可以运用与高等数学中类似的方法去计算复变函数的积分.

**例 3.6**　求积分 $\int_{0}^{1} z\cos zdz$ 的值.

解 因为函数 $f(z) = z \cos z$ 在全平面内解析，而且利用分部积分法容易求得它有一个原函数为 $G(z) = z \sin z + \cos z$ ①. 所以，由公式 (3.3.2) 得

$$
\begin{aligned}\int_{0}^{i}z\cos z\mathrm{d}z&=G(\mathrm{i})-G(0)=z\sin z+\cos z\left|\begin{matrix}\mathrm{i}\\0\end{matrix}\right.\\&=\mathrm{i}\sin\mathrm{i}+\cos\mathrm{i}-1=\mathrm{i}\frac{\mathrm{e}^{-1}-\mathrm{e}}{2\mathrm{i}}+\frac{\mathrm{e}^{-1}+\mathrm{e}}{2}-1=\mathrm{e}^{-1}-1.\end{aligned}
$$

**例 3.7**　试沿区域 $\mathrm{Im}(z) \geqslant 0, \mathrm{Re}(z) \geqslant 0$ 内的圆弧 $\left|z\right| = 1$，计算积分 $\int_{1}^{z} \frac{\ln(z+1)}{z+1} dz$ 的值.

解 函数 $\frac{\ln(z+1)}{z+1}$在所给区域内解析，由换元积分法易知， $G(z)=\frac{1}{2}\ln^{2}(z+1)$是它的一个原函数.所以，由公式(3.3.2)得

$$
\begin{aligned}\int_{1}^{i}\frac{\ln(z+1)}{z+1}\mathrm{d}z&=\frac{1}{2}\ln^{2}(z+1)\bigg|_{1}^{i}=\frac{1}{2}\big[\ln^{2}(1+\mathrm{i})-\ln^{2}2\big]\\&=\frac{1}{2}\bigg[\left(\frac{1}{2}\ln2+\frac{\pi}{4}\mathrm{i}\right)^{2}-\ln^{2}2\bigg]\\&=-\frac{\pi^{2}}{32}-\frac{3}{8}\ln^{2}2+\frac{\pi\ln2}{8}\mathrm{i}.\end{aligned}
$$

## 第四节 柯西积分公式与高阶导数公式

本节利用由柯西-古萨基本定理推得的闭路变形原理建立一个用函数在区域D的边界值表示该函数在D内部值的复变函数的基本公式——柯西积分公式，并由此证明解析函数的导数仍然是解析函数，导出高阶导数公式.

### 4.1 柯西积分公式

设 B 为一单连通域， $z_{0}$ 为 B 中给定的一点，函数 $f(z)$ 在 B 内解析。令 $g(z)=\frac{f(z)}{z-z_{0}}$，易见，函数 $g(z)$ 在 $z_{0}$ 可能不解析，因而沿 B 内围绕 $z_{0}$ 的一条简单闭曲线 C 的积分 $s=\oint_{C}\frac{f(z)}{z-z_{0}}dz$ 不一定为零。但根据闭路变形原理，只要 C 是 B 内围绕 $z_{0}$ 的简单闭曲线，该积分值 s 就不会随积分曲线 C 在 B 内连续变形而改变。既然如此，我们取积分曲线 C 为以 $z_{0}$ 为中心、半径为 $\delta$ 的正向圆周 $|z-z_{0}|=\delta$。由于 $f(z)$ 的连续性，故当 $\delta$ 逐渐缩小时（此时曲线 C 逐渐向圆心 $z_{0}$ 收缩），函数 $f(z)$ 在 C 上的值将逐渐接近于它在圆心 $z_{0}$ 处的值 $f(z_{0})$。又由本章例 3.2 我们知道，对任意大小的 $\delta$ 皆有 $\oint_{C}\frac{1}{z-z_{0}}dz=2\pi i$。因此，我们自然想到，当 $\delta\to0$

$$
f(z_{0})
$$

$$
s=\lim_{\delta\to0}\oint_{C}\frac{f(z)}{z-z_{0}}\mathrm{d}z=f(z_{0})\lim_{\delta\to0}\oint_{C}\frac{1}{z-z_{0}}\mathrm{d}z=2\pi\mathrm{i}f(z_{0}).
$$

> **注**　本段从闭路变形原理等已知知识出发，对积分 $\oint_{C}\frac{f(z)}{z-z_{0}}dz$的值进行了一系列合乎情理的分析和推测，得到一个重要的柯西积分公式，这种综合利用已有知识探索新问题的方法是很重要的，但是，由此得到的结论是否正确，还需要用逻辑推理进行严格的论证.

**定理 3.10(柯西积分公式)**　如果 $f(z)$ 在区域 D 内处处解析，C 为 D 内的任何一条正向简单闭曲线，它的内部完全含于D, $z_{0}$为C内部的任一点，那么

$$
f(z_{0})=\frac{1}{2\pi\mathrm{i}}\oint_{c}\frac{f(z)}{z-z_{0}}\mathrm{d}z. \tag{3.4.1}
$$

证 任意给定 $\varepsilon > 0$。由于 $f(z)$ 在 $z_0$ 连续，所以存在一个 $\delta(\varepsilon) > 0$，使得当 $|z - z_0| < \delta(\varepsilon)$ 时， $z$ 在 $D$ 内且 $|f(z) - f(z_0)| < \varepsilon$。选取充分小的 $R < \delta$，使得以 $z_0$ 为中心、 $R$ 为半径的圆周 $K_R = \{z \mid |z - z_0| = R\}$ 完全含在 $C$ 的内部（图 3.10）。于是，利用闭路变形原理我们有

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//af58abea-b03d-409b-af9c-452384e2ac04/markdown_0/imgs/img_in_image_box_507_200_820_357.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A29Z%2F-1%2F%2F32de4aa2b7a498e7a6854ec8c96d6acc54fd9784fa4a761433aa1615c5c90db0"/></div>

<div style="text-align:center">图3.10</div>

$$
\begin{aligned}\oint_{C}\frac{f(z)}{z-z_{0}}\mathrm{d}z&=\oint_{K_{R}}\frac{f(z)}{z-z_{0}}\mathrm{d}z\\&=\oint_{K_{R}}\frac{f(z_{0})}{z-z_{0}}\mathrm{d}z+\oint_{K_{R}}\frac{f(z)-f(z_{0})}{z-z_{0}}\mathrm{d}z\\&=2\pi\mathrm{i}f(z_{0})+\oint_{K_{R}}\frac{f(z)-f(z_{0})}{z-z_{0}}\mathrm{d}z.\end{aligned} \tag{3.4.2}
$$

再由积分估值不等式(3.1.10)，我们又有

$$
\begin{aligned}\left|\oint_{C}\frac{f(z)}{z-z_{0}}\mathrm{d}z-2\pi\mathrm{i}f(z_{0})\right|&=\left|\oint_{K_{R}}\frac{f(z)-f(z_{0})}{z-z_{0}}\mathrm{d}z\right|\\&\leqslant\oint_{K_{R}}\frac{\left|f(z)-f(z_{0})\right|}{\left|z-z_{0}\right|}\mathrm{d}s<\frac{\varepsilon}{R}\oint_{K_{R}}\mathrm{d}s=2\pi\varepsilon.\end{aligned}
$$

因此，由 $\varepsilon$的任意性知，

$$
\oint_{C}\frac{f(z)}{z-z_{0}}\mathrm{d}z=2\pi\mathrm{i}f(z_{0})
$$

即公式(3.4.1)成立.

注意，如果 $f(z)$在简单闭曲线C所围成的区域内及C上解析，那么公式(3.4.1)仍然成立.

柯西积分公式表明：**一个解析函数在曲线 C 内部的值可以用它沿该曲线上的积分值来表示**.换句话说，如果解析函数 $f(z)$ 在区域边界上的值一经确定，那么它在区域内部任一点处的值也就注意柯西积分公式不但提供了计算某些复变函数沿闭曲线积分的一种方法，而且给出了解析函数的一个积分表达式，为研究解析函数的性质提供了有力的工具.

随即被确定.这反映了解析函数在区域内部的值与其在区域边界上的值之间的密切联系, **是解析函数的又一个重要特性**.

如果柯西积分公式中的C是圆周 $z=z_{0}+Re^{i\theta}$,那么该公式可写成如下形式：

柯西积分公式的重要意

$$
f(z_{0})=\frac{1}{2\pi}\int_{0}^{2\pi}f(z_{0}+R\mathrm{e}^{\mathrm{i}\theta})\mathrm{d}\theta. \tag{3.4.3}
$$

义这就是说，一个解析函数在圆心处的值等于它在圆周上的平均值，称它为解析函数的平均值公式.

**例 3.8**　求下列积分（沿圆周正向）的值：

(1) $\frac{1}{2\pi i}\oint_{|z|=4}\frac{\sin z}{z}\mathrm{d}z$;

(2) $\oint_{|z|=4}\frac{3z-1}{(z+1)(z-3)}\mathrm{d}z$.

解（1）由公式(3.4.1)立即可得

$$
\frac{1}{2\pi\mathrm{i}}\oint_{|z|=4}\frac{\sin z}{z}\mathrm{d}z=\frac{1}{2\pi\mathrm{i}}\oint_{|z|=4}\frac{\sin z}{z-0}\mathrm{d}z=\left.\sin z\right|_{z=0}=0;
$$

(2)为了利用柯西积分公式，先将被积函数分解为

$$
\frac{3z-1}{\left(z+1\right)\left(z-3\right)}=\frac{1}{z+1}+\frac{2}{z-3},
$$

从而有

$$
\begin{aligned}\oint_{|z|=4}\frac{3z-1}{(z+1)(z-3)}\mathrm{~d}z&=\oint_{|z|=4}\left(\frac{1}{z+1}+\frac{2}{z-3}\right)\mathrm{d}z\\&=\oint_{|z|=4}\frac{1}{z-(-1)}\mathrm{d}z+\oint_{|z|=4}\frac{2}{z-3}\mathrm{d}z\\&=2\pi\mathrm{i}\times1+2\pi\mathrm{i}\times2=6\pi\mathrm{i}.\end{aligned}
$$

### 4.2 高阶导数公式与解析函数的无限可微性

我们知道，一个实变函数在某一区间上可导，其导函数在该区间上是否连续也不一定，更不要说存在高阶导数了。但运用柯西积分公式可以证明，一个解析函数不仅有各阶导数，各阶导数仍为解析函数，而且各阶导数在区域内部的值可以用该解析函数在边界上的积分来表示。

**定理 3.11(高阶导数公式)**　解析函数 $f(z)$ 的导数仍为解析函数，它的 n 阶导数可表示为

$$
f^{(n)}(z)=\frac{n!}{2\pi\mathrm{i}}\oint_{c}\frac{f(\zeta)}{\left(\zeta-z\right)^{n+1}}\mathrm{d}\zeta\quad(n=1,2,\cdots), \tag{3.4.4}
$$

其中 C 是在函数 $f(z)$ 的解析区域 D 内围绕点 z 的任何一条正向简单闭曲线，而且它的内部全含于 D.

证 设 z 为 D 内任意一点，我们先证 n=1 的情形：

$$
f^{\prime}(z)=\frac{1}{2\pi\mathrm{i}}\oint_{c}\frac{f(\zeta)}{\left(\zeta-z\right)^{2}}\mathrm{d}\zeta.
$$

根据导数的定义，

$$
f^{\prime}\left(z\right)=\lim_{\Delta z\to0}\frac{f\left(z+\Delta z\right)-f(z)}{\Delta z},
$$

而由柯西积分公式得

$$
f(z)=\frac{1}{2\pi\mathrm{i}}\oint_{c}\frac{f(\zeta)}{\zeta-z}\mathrm{d}\zeta,
$$

$$
f(z+\Delta z)=\frac{1}{2\pi\mathrm{i}}\oint_{c}\frac{f(\zeta)}{\zeta-z-\Delta z}\mathrm{d}\zeta,
$$

从而有

$$
\begin{aligned}\frac{f(z+\Delta z)-f(z)}{\Delta z}&=\frac{1}{2\pi\mathrm{i}\Delta z}\left[\oint_{c}\frac{f(\zeta)}{\zeta-z-\Delta z}\mathrm{d}\zeta-\oint_{c}\frac{f(\zeta)}{\zeta-z}\mathrm{d}\zeta\right]\\&=\frac{1}{2\pi\mathrm{i}}\oint_{c}\frac{f(\zeta)}{\left(\zeta-z\right)\left(\zeta-z-\Delta z\right)}\mathrm{d}\zeta\\&=\frac{1}{2\pi\mathrm{i}}\oint_{c}\frac{f(\zeta)}{\left(\zeta-z\right)^{2}}\mathrm{d}\zeta+\frac{1}{2\pi\mathrm{i}}\oint_{c}\frac{\Delta z f(\zeta)}{\left(\zeta-z\right)^{2}\left(\zeta-z-\Delta z\right)}\mathrm{d}\zeta.\end{aligned}
$$

记上式右端的后一个积分为 I，则

$$
\left|I\right|=\frac{1}{2\pi}\left|\oint_{c}\frac{\Delta z f(\zeta)}{(\zeta-z)^{2}(\zeta-z-\Delta z)}\mathrm{d}\zeta\right|\leq\frac{1}{2\pi}\oint_{c}\frac{\left|\Delta z\right|\left|f(\zeta)\right|}{\left|\zeta-z\right|^{2}\left|\zeta-z-\Delta z\right|}\mathrm{d}s. \tag{3.4.5}
$$

因为 $f(z)$在 $D$上是解析的，所以在 $C$上连续。于是，由第一章第二节知， $f(z)$在 $C$上是有界的，即存在一个正数 $M$，使得在 $C$上有 $|f(z)| \leq M$。设 $d$为从 $z$到曲线 $C$上各点的最短距离（图3.11），并取 $|\Delta z|$适当地小，使其满足 $|\Delta z| < \frac{1}{2}d$，那么，对曲线 $C$上任意点 $\zeta$，我们都有

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//af58abea-b03d-409b-af9c-452384e2ac04/markdown_2/imgs/img_in_image_box_603_996_840_1171.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A30Z%2F-1%2F%2Fa2f1b431a0fe91d31d1e9f46746d429a0970e6a8b22bce63938ed4593ebd198a"/></div>

<div style="text-align:center">图3.11</div>

$$
\left|\zeta-z\right|\geqslant d,\quad\left|\zeta-z-\Delta z\right|\geqslant\left|\zeta-z\right|-\left|\Delta z\right|>\frac{d}{2},
$$

等价地，

$$
\frac{1}{\left|\zeta-z\right|}\leqslant\frac{1}{d},\quad\frac{1}{\left|\zeta-z-\Delta z\right|}<\frac{2}{d}.
$$

于是，代入(3.4.5)式我们有

$$
|I|<|\Delta z|\frac{ML}{\pi d^{3}},
$$

其中 L 为 C 的长度. 令 $\left|\Delta z\right| \to 0$, 则 $I \to 0$, 从而得

$$
f^{\prime}(z)=\lim_{\Delta z\to0}\frac{f(z+\Delta z)-f(z)}{\Delta z}=\frac{1}{2\pi i}\oint_{C}\frac{f(\zeta)}{\left(\zeta-z\right)^{2}}\mathrm{d}\zeta. \tag{3.4.6}
$$

进一步地，再利用等式(3.4.6)以及推出(3.4.6)的方法去研究 $f(z)$的二阶导数

$$
f^{\prime \prime}(z)=\lim_{\Delta z\to0}\frac{f^{\prime}(z+\Delta z)-f^{\prime}(z)}{\Delta z}, \tag{3.4.7}
$$

便可得到

$$
f^{\prime \prime}(z)=\frac{2!}{2\pi\mathrm{i}}\oint_{c}\frac{f(\zeta)}{\left(\zeta-z\right)^{3}}\mathrm{d}\zeta.
$$

> **注意**　若将公式（3.4.1）中的 $z_{0}$ 改记成z，而z改记成 $\xi$，则高阶导数公式（3.4.4）在形式上可看成将（3.4.1）式在积分号下对z求导得到的，而柯西积分公式可看作（3.4.4）式当n=0时的特例.

用数学归纳法可以证明:对任意 $n \in \mathbb{N}_+$

$$
f^{(n)}(z)=\frac{n!}{2\pi\mathrm{i}}\oint_{C}\frac{f(\zeta)}{\left(\zeta-z\right)^{n+1}}\mathrm{d}\zeta.
$$

定理3.11表明，**区域D内的解析函数在D内**

**具有任意阶导数,而且各阶导数仍为解析函数.换句话说,D内的解析函数具有无限可微性**.因此,只要f(z)是D内的解析函数(实际上只要其各阶导数在D内存在),就可推出其各阶导数在D内均存在且连续.解析函数的这个性质是区别于实变函数的本质属性.

> **想一想**　试用区域D内解析函数的无限可微性证明第二章中推论2.2的条件也是判定函数 $f(z)$在D内解析的必要条件.因此,该推论也是刻画函数 $f(z)$在D内解析的等价定理.

高阶导数公式(3.4.4)可用以求由沿闭曲线积分表示的函数的导数,然而, **它主要的用途是通过求导来求沿闭曲线的积分**,下面我们举例说明之.

**例 3.9**　设 $F(z) = \oint_{\zeta} \frac{3\zeta^{3} + 7\zeta^{2} + 1}{\left(\zeta - z\right)^{2}} \, \mathrm{d}\zeta$，求$F'(1 + i)$.

解 设 $f(z) = 3z^3 + 7z^2 + 1$，则 $f(z)$ 在 $z$ 平面上解析。根据高阶导数公式，当 $|\zeta| < 3$ 时，

$$
f^{\prime}\left(z\right)=\frac{1}{2\pi\mathrm{i}}\oint_{\mid\zeta\mid^{1}=3}\frac{3\zeta^{3}+7\zeta^{2}+1}{\left(\zeta-z\right)^{2}}\mathrm{d}\zeta=\frac{1}{2\pi\mathrm{i}}F\left(z\right).
$$

所以，

$$
F\left(z\right)=2\pi\mathrm{i}f^{\prime}\left(z\right)=2\pi\mathrm{i}\left(9z^{2}+14z\right),
$$

高阶导数公式的重要意义与作用从而得

$$
F^{\prime}(1+i)=2\pi i(18z+14)\mid_{z=1+i}=4\pi(-9+16i).
$$

**例 3.10**　求下列积分的值, 其中 C 为正向圆周 $\left|z\right|=r>1$:

(1) $\oint_{C}\frac{\cos\pi z}{(z-1)^{5}}\mathrm{d}z;$

$$
\oint_{C}\frac{\mathrm{e}^{z}}{\left(z^{2}+1\right)^{2}}\mathrm{d}z.
$$

解 （1）函数 $\cos\pi z$ 在 C 的内部处处解析，而且点 z=1 含在 C 的内部.于是，根据公式(3.4.4)有

$$
\oint_{c}\frac{\cos\pi z}{(z-1)^{5}}\mathrm{d}z=\frac{2\pi\mathrm{i}}{(5-1)!}(\cos\pi z)^{(4)}\bigg|_{z=1}=-\frac{\pi^{5}\mathrm{i}}{12}.
$$

(2) 函数 $\frac{\mathrm{e}^{z}}{\left(z^{2}+1\right)^{2}}$ 在 $z=\pm i$ 处不解析，且 $z=\pm i$ 含于 C 的内部。为了利用高阶导数公式 (3.4.4)，首先在 C 内以 i 为中心作一个正向圆周 $C_{1}$，以 -i 为中心作一个正向圆周 $C_{2}$ (图 3.12)，那么函数 $\frac{\mathrm{e}^{z}}{\left(z^{2}+1\right)^{2}}$ 在由 C, $C_{1}$ 和 $C_{2}$ 所围成的区域内是解析的。根据复合闭路定理，我们有

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//c0481d61-bff1-4473-9756-3cbee6cef0dd/markdown_1/imgs/img_in_image_box_575_676_799_912.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A40Z%2F-1%2F%2F06c79809488a09aa0ee4ef48481ec70e8637f559dd6c911273a3ad038154939f"/></div>

<div style="text-align:center">图3.12</div>

$$
\begin{aligned}\oint_{C}\frac{\mathrm{e}^{z}}{\left(z^{2}+1\right)^{2}}\mathrm{d}z&=\oint_{C_{1}}\frac{\mathrm{e}^{z}}{\left(z^{2}+1\right)^{2}}\mathrm{d}z+\oint_{C_{2}}\frac{\mathrm{e}^{z}}{\left(z^{2}+1\right)^{2}}\mathrm{d}z\\&=\oint_{C_{1}}\frac{\mathrm{e}^{z}}{\left(z+\mathrm{i}\right)^{2}\left(z-\mathrm{i}\right)^{2}}\mathrm{d}z+\\&\quad\oint_{C_{2}}\frac{\mathrm{e}^{z}}{\left(z-\mathrm{i}\right)^{2}\left(z+\mathrm{i}\right)^{2}}\mathrm{d}z.\end{aligned}
$$

> **注意**　由例 3.10 易见，若被积函数在 C 内有几个奇点，就不能直接利用高阶导数公式来计算沿闭曲线 C 的积分，常需在 C 内作几个互不相交的小圆周将它们分离，应用复合闭路定理将沿 C 的积分转化为沿各小圆周的积分之和，再利用高阶导数公式分别计算.

易见，函数 $\frac{e^{z}}{(z+i)^{2}}$和 $\frac{e^{z}}{(z-i)^{2}}$分别在 $C_{1}$和 $C_{2}$的内部解析，故由公式(3.4.4)我们有

$$
\begin{aligned}\oint_{C_{1}}\frac{\mathrm{e}^{z}}{\left(z+\mathrm{i}\right)^{2}\left(z-\mathrm{i}\right)^{2}}\mathrm{d}z&=\oint_{C_{1}}\frac{\frac{\mathrm{e}^{z}}{\left(z+\mathrm{i}\right)^{2}}}{\left(z-\mathrm{i}\right)^{2}}\mathrm{d}z\\&=\frac{2\pi\mathrm{i}}{\left(2-1\right)!\left[\frac{\mathrm{e}^{z}}{\left(z+\mathrm{i}\right)^{2}}\right]}_{z=\mathrm{i}}^{^{\prime}}=\frac{\left(1-\mathrm{i}\right)\mathrm{e}^{\mathrm{i}}}{2}\pi,\end{aligned}
$$

与

$$
\oint_{C_{2}}\frac{e^{z}}{\left(z-i\right)^{2}\left(z+i\right)^{2}}dz=\frac{2\pi i}{\left(2-1\right)!}\left[\frac{e^{z}}{\left(z-i\right)^{2}}\right]^{\prime}_{z=-1}=\frac{-\left(1+i\right)e^{-i}}{2}\pi.
$$

于是，

$$
\begin{aligned}\oint_{C}\frac{\mathrm{e}^{z}}{\left(z^{2}+1\right)^{2}}\mathrm{d}z=&\frac{\pi}{2}(1-\mathrm{i})(e^{\mathrm{i}}-\mathrm{ie}^{-1})\\=&\frac{\pi}{2}(1-\mathrm{i})^{2}(\cos1-\sin1)=i\pi\sqrt{2}\sin\left(1-\frac{\pi}{4}\right).\end{aligned}
$$

高阶导数公式除了可以用来计算某些复变函数沿闭曲线的积分外，在理论上还有许多应用。下面利用它证明在复变函数理论中很有用的柯西不等式、刘维尔（Liouville）定理以及莫雷拉（Morera）定理。

复变函数积分的计算方法小结定理 3.12(柯西不等式) 设函数 $f(z)$ 在区域 D 内解析, $z_0 \in D$, 圆周 $K_R = \{z \mid |z - z_0| = R\}$ 及其内部均含于 D, 则

$$
\left|f^{\left(n\right)}\left(z_{0}\right)\right|\leqslant\frac{n!M\left(R\right)}{R^{n}}
$$

其中 $M(R) = \max_{|z - z_n| = R} |f(z)|$.

证 应用高阶导数公式和积分估值不等式，容易推得

$$
\begin{aligned}\left|f^{\left(n\right)}\left(z_{0}\right)\right|&=\left|\frac{n!}{2\pi\mathrm{i}}\oint_{K_{R}}\frac{f(z)}{\left(z-z_{0}\right)^{n+1}}\mathrm{d}z\right|\leqslant\frac{n!}{2\pi}\oint_{K_{R}}\frac{\left|f(z)\right|}{\left|z-z_{0}\right|^{n+1}}\mathrm{d}s\\&\leqslant\frac{n!}{2\pi}\frac{M(R)}{R^{n+1}}\oint_{K_{R}}\mathrm{d}s=\frac{n!M(R)}{R^{n}}.\end{aligned}
$$

**定理 3.13(刘维尔定理)**　设 $f(z)$ 在整个复平面上解析且有界，则 $f(z)$ 在复平面上恒为常数.

证 设在复平面上 $\left|f(z)\right| \leqslant M$，由柯西不等式易知，对于复平面上的任何点 $z_{0}$

及任何圆周 $K_{R}$，都有 $M(R) \leq M$。取 n=1，则有

$$
\left|f^{\prime}(z_{0})\right|\leqslant\frac{M}{R}.
$$

令 $R \to +\infty$，即得 $f'(z_0) = 0$。由于 $z_0$ 的任意性，所以在复平面上恒有 $f'(z) = 0$，由第二章例2.6得知 $f(z)$ 在复平面上恒为常数。

**定理 3.14（莫雷拉定理）**　设函数 $f(z)$ 在单连通域 $B$ 内连续，并且对 $B$ 内任一简单闭曲线 $C$ 均有 $\oint_C f(z) \, dz = 0$，则 $f(z)$ 在 $B$ 内解析。

证 任意取定一点 $z_{0} \in B$，由已知条件，积分 $\int_{z_{0}}^{z} f(\zeta) \, \mathrm{d}s$ 的值与连接 $z_{0}$ 与 $z$（$z$ 为 $B$ 内任意一点）的路径无关，从而定义了$ z $ 的单值函数柯西-古萨基本定理的逆定理成立吗？

$$
F(z)=\int_{z_{0}}^{z}f(\zeta)\mathrm{d}s,\quad z\in B.
$$

利用证明定理3.8的同样方法，可以证明 $F'(z)=f(z)$，所以 $F(z)$是B内的一个解析函数。再根据定理3.11，得知 $f(z)$也是B内的解析函数。

由莫雷拉定理与柯西-古萨基本定理容易得到**刻画解析函数特征的另一个等价定理：函数f(z)在单连通域B内解析的充要条件是f(z)在B内连续，并且对B内任一闭曲线C都有**

$$
\oint_{c}f(z)\mathrm{d}z=0.
$$

## 第五节 解析函数与调和函数的关系

在前一节,我们证明了一个解析函数的导数仍为解析函数,因而它具有任意的导数.本节利用这个重要结论研究解析函数与调和函数之间的关系.

区域 D 内的调和函数是指这样一个二元实变函数 $\varphi(x,y)$，它在 D 内具有二阶连续偏导数，并且满足拉普拉斯(Laplace)方程

$$
\frac{\partial^{2}\varphi}{\partial x^{2}}+\frac{\partial^{2}\varphi}{\partial y^{2}}=0.
$$

调和函数在诸如流体力学和电磁场理论等问题中都有重要的应用。下面的定理刻画了调和函数与解析函数之间的关系。

**定理 3.15**　区域 D 内的解析函数的实部和虚部都是 D 内的调和函数.

证 设 $w = f(z) = u + iv$ 为 D 内的一个解析函数，那么

$$
\frac{\partial u}{\partial x}=\frac{\partial v}{\partial y},\quad\frac{\partial u}{\partial y}=-\frac{\partial v}{\partial x}.
$$

又因为 $f'(z)$也在D内解析，故有

$$
\frac{\partial^{2}u}{\partial x^{2}}=\frac{\partial^{2}v}{\partial y\partial x},\quad\frac{\partial^{2}u}{\partial y^{2}}=-\frac{\partial^{2}v}{\partial x\partial y}.
$$

由定理3.11知，u与v在D内具有任意阶的连续偏导数，所以

$$
\frac{\partial^{2}v}{\partial y\partial x}=\frac{\partial^{2}v}{\partial x\partial y},
$$

从而

$$
\frac{\partial^{2}u}{\partial x^{2}}+\frac{\partial^{2}u}{\partial y^{2}}=0.
$$

同理可得 $\frac{\partial^{2}v}{\partial x^{2}}+\frac{\partial^{2}v}{\partial y^{2}}=0$.因此，u与v都是D内的调和函数.

设 $u(x,y)$ 为区域 D 内给定的调和函数，如果区域 D 内的另一个函数 $v(x,y)$ 使 $u+iv$ 在 D 内构成解析函数，则称 $v(x,y)$ 为 $\bar{u}(x,y)$ 的共轭调和函数。因此，若调和函数 v 与 u 在 D 内满足柯西-黎曼方程

$$
\frac{\partial u}{\partial x}=\frac{\partial v}{\partial y},\quad\frac{\partial u}{\partial y}=-\frac{\partial v}{\partial x}, \tag{3.5.1}
$$

则 v 为 u 的共轭调和函数. **定理3.15 说明**: **区域D内的解析函数的虚部为实部的共轭调和函数**.值得注意的是,该定理的逆命题不一定成立,也就是说,即使一个复变函数的实部和虚部都是调和函数,这个函数也不一定解析.

解析函数与调和函数的上述关系使我们可以借助于解析函数的理论解决有关调和函数的许多问题。事实上，如果已知一个调和函数u，那么就可以利用柯西-黎曼方程(3.5.1)求得它的共轭调和函数v，从而构成一个解析函数 $u+iv$。利用柯西-黎曼方程求调和函数的共轭调和函数的方法很多，下面举例说明两种最常见的方法：偏积分法和不定积分法。

**例 3.11**　证明 $u(x,y)=y^{3}-3x^{2}y$ 为调和函数，并求它的共轭调和函数 $v(x,y)$ 和由它们构成的解析函数.

解 因为 $\frac{\partial u}{\partial x} = -6xy, \frac{\partial^{2}u}{\partial x^{2}} = -6y$，且 $\frac{\partial u}{\partial y} = 3y^{2} - 3x^{2}, \frac{\partial^{2}u}{\partial y^{2}} = 6y$，所以

$$
\frac{\partial^{2}u}{\partial x^{2}}+\frac{\partial^{2}u}{\partial y^{2}}=0,
$$

即 $u(x,y)$ 是调和函数。由 $\frac{\partial v}{\partial y} = \frac{\partial u}{\partial x} = -6xy$，得

$$
v=\int-6x y\mathrm{d}y=-3x y^{2}+g\left(x\right),
$$

$$
\frac{\partial v}{\partial x}=-3y^{2}+g^{\prime}(x).
$$

再由 $\frac{\partial v}{\partial x}=-\frac{\partial u}{\partial y}$，得

$$
-3y^{2}+g^{\prime}(x)=-3y^{2}+3x^{2},
$$

故

$$
g(x)=\int3x^{2}\mathrm{d}x=x^{3}+c,
$$

因此， $v(x,y)=x^{3}-3xy^{2}+c$。从而得到一个解析函数

$$
w=y^{3}-3x^{2}y+\mathrm{i}(x^{3}-3xy^{2}+c),
$$

即

$$
w=f(z)=\mathrm{i}\left(z^{3}+c\right).
$$

此例说明：只要已知解析函数的实部，就可以确定它的虚部（至多相差一个任意常数）。下面的例子说明，我们同样可以由解析函数的虚部确定它的实部（可能相差一个常数）。

例 3.12 已知调和函数 $v = e^{x}(y \cos y + x \sin y) + x + y$，试求一解析函数 $f(z) = u + iv$，使 $f(0) = 0$.

解 因为

$$
\frac{\partial v}{\partial x}=\mathrm{e}^{x}(y\cos y+x\sin y+\sin y)+1,
$$

$$
\frac{\partial v}{\partial y}=\mathrm{e}^{x}\left(\cos y-y\sin y+x\cos y\right)+1,
$$

由 $\frac{\partial u}{\partial x}=\frac{\partial v}{\partial y}=\mathrm{e}^{x}(\cos y-y\sin y+x\cos y)+1$，得

$$
u=\int\left[\mathrm{e}^{x}(\cos y-y\sin y+x\cos y)+1\right]\mathrm{d}x
$$

$$
=e^{x}(x\cos y-y\sin y)+x+g(y).
$$

再由 $\frac{\partial v}{\partial x}=-\frac{\partial u}{\partial y}$，得

$$
\begin{aligned}&\mathrm{e}^{x}(y\cos y+x\sin y+\sin y)+1\\=&\mathrm{e}^{x}(y\cos y+x\sin y+\sin y)-g^{\prime}(y),\end{aligned}
$$

故 $g(y) = -y + c$. 因此, $u = e^{x} (x \cos y - y \sin y) + x - y + c$, 而

$$
\begin{aligned}f(z)&=\mathrm{e}^{x}(x\cos y-y\sin y)+x-y+c+\mathrm{i}\left[\mathrm{e}^{x}(y\cos y+x\sin y)+x+y\right]\\&=x\mathrm{e}^{x}\mathrm{e}^{\mathrm{i}y}+\mathrm{i}y\mathrm{e}^{x}\mathrm{e}^{\mathrm{i}y}+x(1+\mathrm{i})+\mathrm{i}y(1+\mathrm{i})+c\\&=z\mathrm{e}^{z}+(1+\mathrm{i})z+c.\\ \end{aligned}
$$

由 $f(0)=0$ , 得 c=0. 于是，所求的解析函数为

$$
f(z)=z\mathrm{e}^{z}+(1+\mathrm{i})z.
$$

在上面两个例子中我们是通过柯西-黎曼方程这个偏导数等式的积分来求解析函数的，所以，这种方法通常称为偏积分法。下面介绍另一种已知调和函数 $u(x, y)$ 或 $v(x, y)$ 求解析函数 $f(z) = u + iv$ 的方法，称之为不定积分法。

我们已经知道，解析函数 $f(z)=u+iv$ 的导数 $f'(z)$ 仍为解析函数，且由第二章 (2.1.8) 式知

$$
f^{\prime}\left(z\right)=u_{x}+\mathrm{i}v_{x}=u_{x}-\mathrm{i}u_{y}=v_{y}+\mathrm{i}v_{x}.
$$

如果把 $u_{x}-iu_{y}$ 与 $v_{y}+iv_{x}$ 还原成 z 的函数（即用 z 来表示它们），则有

$$
f^{\prime}(z)=u_{x}-\mathrm{i}u_{y}=U(z),\quad f^{\prime}(z)=v_{y}+\mathrm{i}v_{x}=V(z).
$$

将它们积分，即得

$$
f(z)=\int U(z)\mathrm{d}z+c, \tag{3.5.2}
$$

$$
f(z)=\int V(z)\mathrm{d}z+c. \tag{3.5.3}
$$

因此，已知实部 u 求 $f(z)$ 时可用 (3.5.2) 式，已知虚部 v 求 $f(z)$ 时可用 (3.5.3) 式.

例如，在例3.11中，因 $u=y^{3}-3x^{2}y$，故 $u_{x}=-6xy$， $u_{y}=3y^{2}-3x^{2}$，因而

$$
f^{\prime}(z)=-6xy-\mathrm{i}(3y^{2}-3x^{2})=3\mathrm{i}(x^{2}+2xy\mathrm{i}-y^{2})=3\mathrm{i}z^{2},
$$

故

$$
f(z)=\int3\mathrm{i}z^{2}\mathrm{d}z=\mathrm{i}z^{3}+c_{1}.
$$

因为 $f(z)$ 的实部为已知函数，不可能包含任意实常数，所以上式中常数 $c_{1}$ 为任意纯虚数，故

$$
f(z)=\mathrm{i}(z^{3}+c),
$$

其中 c 为任意实常数.

又如在例3.12中，因 $v=e^{x}(y\cos y+x\sin y)+x+y$，故

$$
v_{x}=\mathrm{e}^{x}(y\cos y+x\sin y+\sin y)+1,
$$

$$
v_{y}=\mathrm{e}^{x}\left(\cos y-y\sin y+x\cos y\right)+1,
$$

从而

$$
\begin{aligned}f^{\prime}(z)&=\mathrm{e}^{x}(\cos y-y\sin y+x\cos y)+1+\mathrm{i}\left[\mathrm{e}^{x}(y\cos y+x\sin y+\sin y)+1\right]\\&=\mathrm{e}^{x}(\cos y+\mathrm{i}\sin y)+\mathrm{i}(x+\mathrm{i}y)\mathrm{e}^{x}\sin y+(x+\mathrm{i}y)\mathrm{e}^{x}\cos y+1+\mathrm{i}\\&=\mathrm{e}^{x+\mathrm{i}y}+(x+\mathrm{i}y)\mathrm{e}^{x+\mathrm{i}y}+1+\mathrm{i}.\end{aligned}
$$

两边同时积分，得

$$
f(z)=\int\left(\mathrm{e}^{z}+z\mathrm{e}^{z}+1+\mathrm{i}\right)\mathrm{d}z=z\mathrm{e}^{z}+(1+\mathrm{i})z+c,
$$

其中c为实常数.

## 习题

1. 沿下列路径计算积分 $\int_{0}^{3+i} z^{2} dz$:

   (1)自原点至 $3+i$ 的直线段；

   (2)自原点沿实轴至3，再由3沿铅直方向向上至 $3+i$；

   (3)自原点沿虚轴至i，再由i沿水平方向向右至 $3+i$.

2. 分别沿 y=x 与 $y=x^{2}$ 算出积分 $\int_{0}^{1+i}(x^{2}+iy)\,\mathrm{d}z$ 的值.

3. 设 $f(z)$ 在单连通域 B 内处处解析，C 为 B 内任何一条正向简单闭曲线。问

   $$
   \oint_{c}\mathrm{Re}\left[f(z)\right]\mathrm{d}z=0,\quad\oint_{c}\mathrm{Im}\left[f(z)\right]\mathrm{d}z=0
   $$

   是否成立？如果成立，给出证明；如果不成立，举例说明。

4. 设 C 为正向圆周 $|z| = 2$ 在第一象限的部分，证明： $\left|\int_{C}\frac{\mathrm{d}z}{z^{2}+1}\right| \leqslant \frac{\pi}{3}$.

5. 计算积分 $\oint_{C} \frac{\overline{z}}{|z|} dz$ 的值，其中 C 为正向圆周：

   (1) $\left| z \right| = 2$;

   $$
   \left|z\right|=4.
   $$

6. 试用观察法得出下列积分的值，并说明观察时所依据的是什么？C 是正向的圆周 $\left| z \right| = 1$：

   (1) $\oint_{C}\frac{dz}{z-2};$ (2) $\oint_{C}\frac{dz}{z^{2}+2z+4};$ (3) $\oint_{C}\frac{dz}{\cos z};$

   (4) $\oint_{C}\frac{dz}{z-\frac{1}{2}};$ (5) $\oint_{C}ze^{z}dz;$ (6) $\oint_{C}\frac{dz}{\left(z-\frac{\mathrm{i}}{2}\right)(z+2)}.$

7. 沿指定曲线的正向计算下列各积分：

   (1) $\oint_{C}\frac{e^{z}}{z-2}dz,C:|z-2|=1;$

   (2) $\oint_{C}\frac{dz}{z^{2}-a^{2}}, C:|z-a|=a(a>0)$;

   (3) $\oint_{C}\frac{e^{iz}dz}{z^{2}+1},C:\mid z-2i\mid=\frac{3}{2};$

   (4) $\oint_{C}\frac{z\mathrm{d}z}{z-3}, C: |z| = 2;$

   (5) $\oint_{C} \frac{\mathrm{d}z}{\left(z^{2}-1\right)\left(z^{3}-1\right)}, C: |z| = r < 1$;

   (6) $\oint_{C} z^{3} \cos z \, dz$, C 为包围 z=0 的闭曲线；

   (7) $\oint_{C}\frac{\mathrm{d}z}{\left(z^{2}+1\right)\left(z^{2}+4\right)}$, C: $\left|z\right|=\frac{3}{2}$;

   (8) $\oint_{C} \frac{\sin z \, dz}{z}$, $C: |z| = 1$;

   (9) $\oint_{C} \frac{\sin z \, dz}{\left(z - \frac{\pi}{2}\right)^{2}}, C: |z| = 2$;

   (10) $\oint_{C} \frac{\mathrm{e}^{z} \mathrm{d}z}{z^{5}}, C: |z| = 1.$

8. 计算下列各积分：

   (1) $\int_{-\pi i}^{3\pi i} e^{2z} dz$; (2) $\int_{\frac{\pi}{e^{i}}}^{0} ch\,3z dz$; (3) $\int_{-\pi i}^{\pi i} \sin^{2} z dz$;

   (4) $\int_{0}^{1} z \sin z \, dz$; (5) $\int_{0}^{1} (z - 1) e^{-z} \, dz$;

   (6) $\int_{1}^{i}\frac{1+\tan z}{\cos^{2}z}dz$ (沿1到i的直线段).

9. 计算下列积分：

   (1) $\oint_{C}\left(\frac{4}{z+1}+\frac{3}{z+2\mathrm{i}}\right)\mathrm{d}z$，其中 $C:\left|z\right|=4$ 为正向；

   (2) $\oint_{C}\frac{2\mathrm{i}}{z^{2}+1}\mathrm{d}z$，其中 $C:|z-1|=6$ 为正向；

   (3) $\oint_{C=C_{1}+C_{2}}\frac{\cos z}{z^{3}}dz$，其中 $C_{1}:\left|z\right|=2$ 为正向， $C_{2}:\left|z\right|=3$ 为负向；

   (4) $\oint_{C}\frac{dz}{z-i}$，其中 $C$ 为以 $\pm\frac{1}{2}$， $\pm\frac{6}{5}i$ 为顶点的正向菱形；

   (5) $\oint_{C} \frac{e^{z}}{(z - a)^{3}} dz$，其中 $a$ 为 $|a| \neq 1$ 的任何复数， $C$： $|z| = 1$ 为正向.

10. 证明：若 C 为任何不通过点 z=a (a 为复常数) 的简单闭曲线，则

   $$
   \oint_{c}\frac{\mathrm{d}z}{\left(z-a\right)^{2}}=0.
   $$

11. 设 $C$ 为正向圆周 $|z| = \sqrt{3}$, $F(z) = \oint_C \frac{3\zeta^2 + 7\zeta + 1}{\zeta - z} \, \mathrm{d}\zeta$, 试求 $F'(1 + i)$ 的值.

12. 设 $C_{1}$ 与 $C_{2}$ 为相交于 M, N 两点的正向简单闭曲线，它们所围的区域分别为 $B_{1}$ 与 $B_{2}$. $B_{1}$ 与 $B_{2}$ 的公共部分为 B. 若 $f(z)$ 在 $B_{1} \backslash B$ 与 $B_{2} \backslash B$ 内解析，在 $C_{1}$ 与 $C_{2}$ 上也解析，证明：

   $$
   \oint_{C_{1}}f(z)\mathrm{d}z=\oint_{C_{2}}f(z)\mathrm{d}z.
   $$

13. 设 C 为不经过 a 与 -a 的正向简单闭曲线，a 为不等于零的任何复数。试就 a 与 -a 跟 C 的各种不同位置，计算积分

   $$
   \oint_{C}\frac{z}{z^{2}-a^{2}}\mathrm{d}z
   $$

   的值.

14. 设 $C_{1}$ 与 $C_{2}$ 为两条互不包含、也不相交的正向简单闭曲线，证明：

   $$
   \frac{1}{2\pi\mathrm{i}}\left[\oint_{c_{1}}\frac{z^{2}\mathrm{d}z}{z-z_{0}}+\oint_{c_{2}}\frac{\sin z\mathrm{d}z}{z-z_{0}}\right]=\left\{\begin{aligned}&z_{0}^{2},& \text{当} z_{0} \text{在} C_{1} \text{内时} ,\\&\sin z_{0},& \text{当} z_{0} \text{在} C_{2} \text{内时} .\end{aligned}\right.
   $$

15. 设函数 $f(z)$ 在 $0 < |z| < 1$ 内解析，且沿任何圆周 $C: |z| = r (0 < r < 1)$ 的积分等于零，问 $f(z)$ 是否必须在 z = 0 处解析？试举例说明之。

16. 设 $f(z)$ 与 $g(z)$ 在区域 D 内处处解析，C 为 D 内的任何一条简单闭曲线，它的内部全含于 D. 如果 $f(z) = g(z)$ 在 C 上所有的点处成立，试证在 C 内所有的点处 $f(z) = g(z)$ 也成立.

17. 设区域 D 是圆环域, $f(z)$ 在 D 内解析, 以圆环的中心为中心作正向圆周 $K_{1}$ 与 $K_{2}$, $K_{2}$ 包含 $K_{1}, z_{0}$ 为 $K_{1}$ 与 $K_{2}$ 之间任一点. 试证公式 (3.4.1) 仍成立, 但 C 要换成 $K_{1}^{-} + K_{2}$ (见图).

18. 设 $f(z)$ 在单连通域 B 内处处解析，且不为零，C 为 B 内任何一条简单闭曲线。问积分

   <div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//f239a4ef-f46d-4e80-9258-e7c2da4f161e/markdown_1/imgs/img_in_image_box_591_427_811_632.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A38Z%2F-1%2F%2F612d982bb53e39a5e5bba45e9c800d46138760d78669e6fe3cce55e5edd5330d"/></div>

   <div style="text-align:center">第17题图</div>

   $$
   \oint_{c}\frac{f^{\prime}(z)}{f(z)}\mathrm{d}z
   $$

   是否等于零？为什么？

19. 试说明柯西-古萨基本定理中的 C 为什么可以不是简单闭曲线？

20. 设 $f(z)$ 在区域 D 内解析，C 为 D 内的任意一条正向简单闭曲线，并且其内部全部含于 D 内。证明：对在 D 内但不在 C 上的任意一点 $z_{0}$，等式

   $$
   \oint_{C}\frac{f^{\prime}(z)}{z-z_{0}}\mathrm{d}z=\oint_{C}\frac{f(z)}{\left(z-z_{0}\right)^{2}}\mathrm{d}z
   $$

   都成立.

21. 如果 $\varphi(x,y)$ 和 $\psi(x,y)$ 都具有二阶连续偏导数，且适合拉普拉斯方程，而 $s=\varphi_{y}-\psi_{x}, t=\varphi_{x}+\psi_{y}$，那么 s+it 是 x+iy 的解析函数.

22. 设 u 为区域 D 内的调和函数, $f = \frac{\partial u}{\partial x} - i \frac{\partial u}{\partial y}$, 问 f 是不是 D 内的解析函数? 为什么?

23. 函数 $v = x + y$ 是 $u = x + y$ 的共轭调和函数吗？为什么？

24. 设 u 和 v 都是调和函数，如果 v 是 u 的共轭调和函数，那么 u 也是 v 的共轭调和函数。这句话对吗？为什么？

25. 设 $f(z) = u + iv$ 在区域 D 内解析，证明乘积 uv 也是 D 内的调和函数.

26. 如果 $f(z) = u + iv$ 是一解析函数，试证：

   (1) $\overline{i f(z)}$ 也是解析函数；

   (2) -u 是 v 的共轭调和函数；

   (3) $\frac{\partial^{2}\left|f(z)\right|^{2}}{\partial x^{2}}+\frac{\partial^{2}\left|f(z)\right|^{2}}{\partial y^{2}}=4(u_{x}^{2}+v_{x}^{2})=4|f'(z)|^{2}$

27. 证明： $u = x^{2} - y^{2}$ 和 $v = \frac{y}{x^{2} + y^{2}}$ 都是调和函数，但是 $u + iv$ 不是解析函数.

28. 求具有下列形式的所有调和函数 u:

   (1) $u = f(ax + by)$, a 与 b 均为常数；

   (2) $u = f\left(\frac{y}{x}\right)$.

   提示：(1) 令 $t = ax + by$; (2) 令 $t = \frac{y}{x}$.

29. 由下列各已知调和函数求解析函数 $f(z) = u + iv$;

   (1) $u = (x - y)(x^{2} + 4xy + y^{2})$;

   (2) $v = \frac{y}{x^{2} + y^{2}}$, $f(2) = 0$;

   (3) $u = 2(x - 1)y, f(2) = -i$;

   (4) $v = \arctan \frac{y}{x}, x > 0.$

30. 设 $v = e^{px} \sin y$，求 p 的值使 v 为调和函数，并求出相应的解析函数 $f(z) = u + iv$.

