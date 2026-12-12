---
title: "第六章 共形映射"
slug: "complex/lectures/ch6"
description: "前面几章已经通过导数、积分和级数等方法研究了解析函数的许多分析性质，本章将讨论解析函数的几何特性."
publishDate: "2026-11-27"
createdAt: "2026-11-27T00:00:00Z"
tags: ["math","complex-analysis","textbook","complex"]
series: ["Complex","复变函数"]
---

# 第六章 共形映射

前面几章已经通过导数、积分和级数等方法研究了解析函数的许多分析性质，本章将讨论解析函数的几何特性.

在第一章中就已指出，一个复变函数 $w = f(z)$ 在几何上可以看作从 z 平面上的点集 G（定义域）到 w 平面上的点集 $G^{*}$（值域）的一个映射。本章进一步说明解析函数所构成的映射具有共形性，特别是它能将许多比较复杂区域上的问题共形映射到比较简单区域上去讨论，重点阐述共形映射的概念和分式线性映射的性质，介绍几个初等函数所构成的共形映射的功能。

## 第一节 共形映射的概念

大家知道，一元实变函数 $y = f(x)$ 表示一条平面曲线，它的导数 $\frac{dy}{dx} = f'(x)$ 在几何上表示该曲线上点 $(x, y)$ 处的切线斜率。然而，复变函数 $w = f(z)$ 表示两个复平面上点集之间的映射。由于它的导数 $\frac{dw}{dz} = f'(z)$ 仍然是一个复变函数，因此，要讨论解析函数导数的几何意义，就要分别讨论导数的模 $\left|f'(z)\right|$ 与辐角 $\arg f'(z)$ 的几何意义。

### 1.1 解析函数导数的几何意义

(1)复平面上有向曲线的切向量 为了讨论解析函数导数的几何意义，我们先简要说明，复平面上的有向曲线 C 的切向量也可以用它的复数形式的参数方程

$$
z=z(t),\quad t\in[\alpha,\beta]
$$

的导数来表示.

事实上，若规定参数 t 增大的方向为 C 的正向，则 C 上过两点 $P_{0}(z(t_{0}))$ 与 $P(z(t_{0}+\Delta t))$ 的割线 $P_{0}P$ 的正向对应于 t 增大的方向，从而割线 $P_{0}P$ 的方向与向量

$$
z(t_{0}+\Delta t)-z(t_{0})\over\Delta t
$$

同向.因此,当 $P\rightarrow P_{0}$（沿C）时, $P_{0}P$的极限（若存在）位置 $P_{0}T$就是C在 $P_{0}$处的切线.所以导数

$$
z^{\prime}\left(t_{0}\right)=\lim_{\Delta t\to0}\frac{z\left(t_{0}+\Delta t\right)-z\left(t_{0}\right)}{\Delta t}
$$

就表示 C 在 $z(t_{0})$ 处的切线向量 $\overrightarrow{P_{0}T}$，简称切向量，并且与 C 的正向一致（图 6.1）.

由此可知:1) 若 $z'(t_0) \neq 0$, 则 $\arg z'(t_0)$ 就是曲线 C 在 $z_0$ 处切向量的倾角;2) 两条相交于一点的曲线 $C_1$ 与 $C_2$ 正向之间的夹角就是它们在交点处的两条切线向量之间的夹角.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//5b987a9c-4d13-467e-848a-f9ceca89d596/markdown_1/imgs/img_in_image_box_583_218_809_396.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A05Z%2F-1%2F%2F443d17a007c374fd5923d5b6c9397288805073561da0724310d0b430f3c8db35"/></div>

<div style="text-align:center">图6.1</div>

(2) 导数辐角 $\arg f'(z_0)$ 的几何意义 设 $w = f(z)$

为区域 D 内的解析函数， $z_{0}\in D$，并且 $f^{\prime}(z_{0})\neq0$。如果 C 为 D 内过 $z_{0}$ 的一条有向光滑曲线，它的方程为

$$
z=z(t),\quad t\in[\alpha,\beta],
$$

$z_{0}=z(t_{0}),z'(t_{0})\neq0,t_{0}\in(\alpha,\beta)$.那么，通过映射 $w=f(z)$，C的像就是w平面内通过点 $w_{0}=f(z_{0})$的一条有向光滑曲线 $\Gamma$（图6.2），它的方程是

$$
w=f\left[\;z(t)\;\right],\quad t\in\left[\;\alpha,\beta\right].
$$

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//5b987a9c-4d13-467e-848a-f9ceca89d596/markdown_1/imgs/img_in_image_box_140_724_684_901.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A05Z%2F-1%2F%2F6dc7ad860eec4aa07310f2d039eb025fe6e8e216c56c83088907459b832e7c64"/></div>

<div style="text-align:center">图 6.2</div>

根据复合函数求导法则，

$$
w^{\prime}\left(t_{0}\right)=f^{\prime}\left(z_{0}\right)z^{\prime}\left(t_{0}\right)\neq0.
$$

因此，像曲线 $\Gamma$ 在 $w_{0}$ 处的切线也存在，并且 $w^{\prime}(t_{0})$ 就是它在 $w_{0}$ 处的切向量，由上一段中的结论1)知其倾角为从而得

$$
\begin{aligned}&\mathrm{Arg}w^{\prime}(t_{0})=\mathrm{Arg}f^{\prime}(z_{0})+\mathrm{Arg}z^{\prime}(t_{0}),\\ &\\ &\boxed{\mathrm{Arg}w^{\prime}(t_{0})-\mathrm{Arg}z^{\prime}(t_{0})=\mathrm{Arg}f^{\prime}(z_{0})}.\\ \end{aligned} \tag{6.1.1}
$$

如果假定图6.2中的x轴与u轴、y轴与v轴的正向相同，并将原曲线C的切线正向与其像曲线Γ的切线正向之间的夹角理解为曲线C经过 $w=f(z)$映射后在 $z_{0}$处的转动角，那么(6.1.1)式表明：==辐角Arg $f'(z_0)$在几何上表示曲线C经过 $w=f(z)$映射后在 $z_0$处的转动角==，而且该转动角的大小与方向仅与 $z_0$有关，而与C的形状与方向无关，所以说这种映射具有转动角的不变性。

由以上讨论容易得知，若曲线 $C_{1}: z = z_{1}(t)$ 与 $C_{2}: z = z_{2}(t) (t \in [\alpha, \beta])$ 相交于点 $z_{0}$，且 $z_{0} = z_{1}(t_{0}) = z_{2}(\bar{t}_{0})$， $z_{1}'(t_{0}) \neq 0$， $z_{2}'(\bar{t}_{0}) \neq 0$，其中 $t_{0}, \bar{t}_{0} \in (\alpha, \beta)$，函数 $w = f(z)$ 将它们分别映射成相交于 $w_{0} = f(z_{0})$ 的曲线 $\Gamma_{1}: w = w_{1}(t)$ 与 $\Gamma_{2}: w = w_{2}(t) (t \in [\alpha, \beta])$，则由(6.1.1)式我们有或

$$
\begin{aligned}&\mathrm{Arg}w_{1}^{\prime}(t_{0})-\mathrm{Arg}z_{1}^{\prime}(t_{0})=\mathrm{Arg}w_{2}^{\prime}(\bar{t}_{0})-\mathrm{Arg}z_{2}^{\prime}(\bar{t}_{0}),\\ &\\ &\boxed{\mathrm{Arg}w_{2}^{\prime}(\bar{t}_{0})-\mathrm{Arg}w_{1}^{\prime}(t_{0})=\mathrm{Arg}z_{2}^{\prime}(\bar{t}_{0})-\mathrm{Arg}z_{1}^{\prime}(t_{0})}.\\ \end{aligned} \tag{6.1.2}
$$

由于上式两端分别是 $\Gamma_{1}$ 与 $\Gamma_{2}$ 以及 $C_{1}$ 与 $C_{2}$ 的夹角，所以该式在几何上表示，若 $w=f(z)$ 是 D 内的解析函数，且 $f^{\prime}(z_{0})\neq0$，则 D 内任何两条相交曲线 $C_{1}$ 与 $C_{2}$ 间的夹角跟它们经过 $w=f(z)$ 映射后的像曲线 $\Gamma_{1}$ 与 $\Gamma_{2}$ 间的夹角大小相等，方向相同（图6.3）。就是说，**这种映射具有保持两曲线间夹角的大小与方向不变的性质**，称之为保角性。

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//5b987a9c-4d13-467e-848a-f9ceca89d596/markdown_2/imgs/img_in_image_box_215_738_625_895.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A06Z%2F-1%2F%2F76f5c179d7023b9a6a1574eaadf7a0950affd047f1c2c36e7e28ecea33266eed"/></div>

<div style="text-align:center">图6.3</div>

(3)导数模 $\left|f'(z)\right|$ 的几何意义 设 $z - z_0 = re^{i\theta}$, $w - w_0 = \rho e^{i\varphi}$, $\Delta s$ 表示弧段 $\widehat{P_0P}$ 的长, $\Delta\sigma$ 表示 $\Gamma$ 上对应的弧段 $\widehat{Q_0Q}$ 的长（图 6.2）. 由于

$$
\frac{w-w_{0}}{z-z_{0}}=\frac{f(z)-f(z_{0})}{z-z_{0}}=\frac{\rho\mathrm{e}^{\mathrm{i}\varphi}}{r\mathrm{e}^{\mathrm{i}\theta}}=\frac{\Delta\sigma}{\Delta s}\cdot\frac{\rho}{\Delta\sigma}\cdot\frac{\Delta s}{r}\mathrm{e}^{\mathrm{i}(\varphi-\theta)}
$$

所以

$$
\left|f^{\prime}(z_{0})\right|=\lim_{z\rightarrow z_{0}}\left|\frac{w-w_{0}}{z-z_{0}}\right|=\lim_{z\rightarrow z_{0}}\frac{\Delta\sigma}{\Delta s}, \tag{6.1.3}
$$

其中后一等式是应用 $\lim_{z\to z_0}\frac{\rho}{\Delta\sigma}=1,\lim_{z\to z_0}\frac{\Delta s}{r}=1$得到的.注意到(6.1.3)式右端表示像曲线Γ上两点间的弧长与原曲线C上对应的两点间弧长之比的极限，刻画了在 $w=f(z)$的映射下曲线C在点 $z_0$处弧长的伸长（或缩短）的程度，因此，称为曲线C在 $z_0$处的伸缩率.从而可知，(6.1.3)式表明： $\left|f'(z_0)\right|$是经过映射 $w=f(z)$后过 $z_0$的任何曲线 C 在 $z_{0}$ 处的伸缩率，它与曲线 C 的形状和方向无关，所以说，这种映射具有伸缩率的不变性.

> **想一想**　映射 $w = f(z) = \ln(z-1)$ 在点 z = -1 + 2i 处的转动角为多少？进一步，该映射将 z 平面哪一部分放大？哪一部分缩小？

综合上述讨论，我们得到下述重要定理。

**定理 6.1**　设 $w = f(z)$ 是区域 D 内的解析函数， $z_{0} \in D$，并且 $f'(z_{0}) \neq 0$，则该映射在点 $z_{0}$ 处具有保角性和伸缩率的不变性.

### 1.2 共形映射的概念与单叶解析函数的共形性

**定义 6.1**　设函数 $w = f(z)$ 在 $z_{0}$ 的邻域内有定义，并且在 $z_{0}$ 处具有保角性和伸缩率的不变性，则称映射 $w = f(z)$ 在 $z_{0}$ 处是保角的。若 $w = f(z)$ 在区域 D 内每一点处都是保角的，则称 $w = f(z)$ 是区域 D 内的保角映射。若 $w = f(z)$ 在 D 内是单叶且保角的，则称 $w = f(z)$ 是 D 内的共形（或保形）映射。

根据上述定义，定理 6.1 可以改写成下面的形式：

**定理 6.1**　设 $w = f(z)$ 为区域 D 内的解析函数， $z_{0} \in D$，若 $f'(z_{0}) \neq 0$，则 $w = f(z)$ 在 $z_{0}$ 处是保角的。若对任何 $z \in D$ 都有 $f'(z) \neq 0$，则 $w = f(z)$ 是区域 D 内的保角映射。

> **想一想**　保角映射和共形映射有什么区别与联系？

下面，我们不加证明地给出一个在区域 D 内的单叶解析函数所具有的共形映射性质的重要定理.

**定理 6.2**　设 $w = f(z)$ 在区域 D 内单叶解析，则它将 z 平面上的区域 D 共形映射为 w 平面上的区域 $G = f(D) = \{w \mid w = f(z), z \in D\}$，它的反函数 $z = f^{-1}(w)$ 在区域 G 内单叶解析，且

$$
\left[f^{-1}(w)\right]^{\prime}=\frac{1}{f^{\prime}(z)}\quad(z\in D,w=f(z)\in G).
$$

> **注意**　由于 $f'(z)$在 $z_{0}$处连续，因而必存在 $z_{0}$的一个邻域，在该邻域内恒有 $f'(z_{0})\neq0$，从而 $w=f(z)$在该邻域内是保角的。这表明解析函数在一点保角，必在该点的某邻域内保角。

根据定理6.2，在区域D内的单叶解析函数 $w=f(z)$不但能将z平面上的区域D 共形映射为 w 平面上的区域 $G = f(D)$，而且它的反函数 $z = f^{-1}(w)$ 还将区域 G 共形映射为区域 D。从而，区域 D 内的一个任意小的曲边三角形 $\delta$ 被映射为区域 G 内的小曲边三角形 $\Delta$。根据共形映射的保角性，它们的对应角大小相等（且方向不变）；根据伸缩率的不变性，对应边也（近似）成比例（比例系数为 $\left|f'(z_0)\right|$）。因此， $\delta$ 与 $\Delta$ 是（近似）相似三角形（图 6.4）。正因如此，人们称这种映射为共形（或保形）映射。

共形映射的概念

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//dcdd42ab-d032-485a-ac1c-6c402f3ed376/markdown_1/imgs/img_in_image_box_131_318_708_536.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A15Z%2F-1%2F%2F160ac4b8e9413a4f036d5147aabb8e5b79277671628cacc183f5453a8bece5ed"/></div>

<div style="text-align:center">图 6.4</div>

**例6.1**　讨论幂函数 $w = z^{2}$ 构成的映射的保角性与共形性.

解 由于 $w=z^{2}$ 是解析函数，并且当 $z\neq0$ 时，

$$
\frac{\mathrm{d}w}{\mathrm{d}z}=2z\neq0,
$$

所以 $w = z^2$ 在除去 $z = 0$ 的 $z$ 平面上处处是保角的。在第一章第二节中我们曾经指出过， $w = z^2$ 在上半平面 $0 < \arg z < \pi$ 是单叶函数，因此，它在上半平面构成一个共形映射。

在第一章中还曾指出， $w=z^{2}$ 将 z 平面上的等轴双曲线族 $x^{2}-y^{2}=c_{1}$ 映射成 w 平面上的直线族 $u=c_{1}$，将 z 平面上的另一族等轴双曲线 $xy=c_{2}$ 映射成 w 平面上的直线族 $v=c_{2}$。由于 z 平面上的这两族双曲线是正交的，根据映射的保角性，它们的像曲线（两族平行直线）也必相互正交。另外，z 平面中的小曲线四边形被映射为 w 平面中的小长方形，它们是近似相似形（图 1.14 中的阴影部分），这也是映射 $w=z^{2}$ 的共形性的反映。

==共形映射理论的基本任务是:对分别位于z平面和w平面的两个给定的区域D和G,求一函数w=f(z),将D共形映射为G.==关于这种映射的存在性、唯一性和区域边界对应原理等理论问题本书不作讨论,下面着重研究共形映射的求法问题.

我们已经知道，两个单叶解析函数的复合仍是一个单叶解析函数，它们所构成共形映射的复合仍是一个共形映射。所以，只要能熟练掌握一些常用的初等函数所具有的映射性质和功能，就可以利用这些基本的映射通过复合构成比较复杂的共形映射，从而解决所遇到的一些具体的共形映射问题，就好像为了设计一部性能良好的比较复杂的机器，必须充分了解和掌握各种零部件的性能并且具有巧妙的构思一样。在第二和第三节中将讨论由分式线性函数和几个常见初等函数所构成的映射性质和功能，它们都是构建所求较复杂共形映射的基本“零部件”，希望读者很好地掌握使用。

## 第二节 分式线性映射

分式线性映射是最常用的一类共形映射，本节讨论它的性质和主要功能。

### 2.1 分式线性映射及其构成

(1)分式线性映射的概念 由分式线性函数

$$
w=\frac{az+b}{cz+d}\quad(ad-bc\neq0) \tag{6.2.1}
$$

所构成的映射称为分式线性映射，其中 $a,b,c,d$都是复常数.

值得注意的是，(6.2.1)式中条件 $ad-bc\neq0$的限制是必要的。否则，由于

$$
\frac{\mathrm{d}w}{\mathrm{d}z}=\frac{ad-bc}{\left(cz+d\right)^{2}},
$$

从而在z平面上恒有 $\frac{dw}{dz}=0$，所以 $w\equiv$常数，它就将整个z平面映为w平面上的一点.

容易求得分式线性映射（6.2.1）的逆映射为

$$
z=\frac{-d w+b}{c w-a}, \tag{6.2.2}
$$

并且 $(-a)(-d)-bc\neq0$，所以它也是一个分式线性映射。由此可知，分式线性映射将z平面一一地映射为w平面。如果我们对(6.2.1)式在扩充z平面上补充定义如下：

当 $c\neq0$时，定义

$$
w=\left\{\begin{aligned}&\infty\quad,\quad z=-\frac{d}{c},\\&\frac{a}{c},\quad z=\infty\quad;\end{aligned}\right.
$$

> **想一想**　你能证明两个分式线性映射的复合仍然是一个分式线性映射吗？

当 c=0 时，在 $z=\infty$ 处，定义 $w=\infty$

并对于逆映射(6.2.2)作类似的补充定义，那么，分式线性映射(6.2.1)就将扩充的z平面一一因而单叶地映射为扩充w平面.

(2)分式线性映射的构成 为了进一步研究分式线性映射的映射性质，可将一般形式的分式线性映射(6.2.1)分解为一些简单映射的复合.事实上，当c=0时，(6.2.1)式就变成

$$
w=\frac{a}{d}z+\frac{b}{d}=A_{1}z+B_{1}\quad(A_{1},B_{1} \text{为常数} )；
$$

当 $c\neq0$时，(6.2.1)式可化为

$$
w=\left(b-\frac{ad}{c}\right)\frac{1}{cz+d}+\frac{a}{c}.
$$

令 $\zeta_{1}=cz+d$, $\zeta_{2}=\frac{1}{\zeta_{1}}$, 则 $w=A\zeta_{2}+B$（$A,B$ 为常数） 因此, (6.2.1) 式可看成是由下列三种简单的映射复合而成的：

$$
1)\ w=z+b;\quad 2)\ w=az\ (a\neq0);\quad 3)\ w=\frac{1}{z}.
$$

下面先考察这三种映射的几何性质.为方便起见,我们将 w 平面看成是与 z 平面相重合的.

1）显然，w=z+b 是一个平移映射（图 6.5）.

2) $w = az (a \neq 0)$ 是一个由旋转和伸缩构成的映射。事实上，设 $z = r e^{i\theta}$， $a = \lambda e^{i\alpha}$，则 $w = r \lambda e^{i(\theta + \alpha)}$。因此， $w$ 是先将 $z$ 旋转一个角度 $\alpha$ 再将 $|z|$ 伸长（或缩短）到 $|a| = \lambda$ 倍后得到的（图 6.6）。

   <div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//a1eacb31-c24c-44a8-80b5-1ef22c37627f/markdown_0/imgs/img_in_image_box_154_910_391_1104.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A13Z%2F-1%2F%2F4610b2fabd2529de0bcb833945371d9eedacfda23f3f0b627ff6b6b7e9e23258"/></div>

   <div style="text-align:center">(z) $\equiv(w)$</div>

   <div style="text-align:center">图6.5</div>

   <div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//a1eacb31-c24c-44a8-80b5-1ef22c37627f/markdown_0/imgs/img_in_image_box_504_918_720_1105.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A14Z%2F-1%2F%2F85d5079f26020854f810a6c6d2e667553ae95ba1a779248deed3182c4f971d23"/></div>

   <div style="text-align:center">图6.6</div>

3) $w = \frac{1}{z}$ 可看成是由

   $$
   w_{1}=\frac{1}{\overline{z}}\quad \text{与} \quad w=\overline{w_{1}}
   $$

   复合而成的映射.显然, $w=\overline{w_{1}}$是关于实轴的对称映射,下面说明 $w_{1}=\frac{1}{\overline{z}}$是关于单位圆周 $|z|=1$的对称映射.

   设 C 是以原点为中心 r 为半径的圆周，若在以圆心为起点的射线上，点 P 与 P' 满足等式

   $$
   OP\cdot OP^{\prime}=r^{2},
   $$

   则称 $P$ 与 $P'$ 为关于圆周 $C$ 的对称点. 可用几何方法作出关于圆周 $C$ 的两个对称点. 设点 $P$ 在 $C$ 外, 过 $P$ 作 $C$ 的切线 $PT$, 由 $T$ 作 $OP$ 的垂线交 $OP$ 于 $P'$。由于 $\triangle OP'T\sim\triangle OPT$（“~”表示相似）, 所以 $OP\cdot OP'=OT^{2}=r^{2}$。从而, $P$ 与 $P'$ 关于 $C$ 互为对称点（图 6.7）。另外, 我们规定, 圆心 $O$ 与无穷远点是关于单位圆周的对称点。

   为说明 $w_{1}=\frac{1}{\bar{z}}$ 是关于单位圆周 $|z|=1$ 的对称映射，设 $z=r\mathrm{e}^{i\theta}$，则 $w_{1}=\frac{1}{r}\mathrm{e}^{i\theta}$，从而 $|w_{1}|\mid z|=1$，所以 z 与 $w_{1}$ 是关于 $|z|=1$ 的对称点。

   综上所述，映射 $w=\frac{1}{z}$是关于单位圆周 $|z|=1$的对称映射与关于实轴的对称映射的复合，称它为反演映射（俗称倒镜映射）。为了从z得到它的像 $w=\frac{1}{z}$，只要先作出z关于圆周 $|z|=1$的对称点 $w_{1}$，再作出 $w_{1}$关于实轴的对称点w（图6.8）。

   <div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//a1eacb31-c24c-44a8-80b5-1ef22c37627f/markdown_1/imgs/img_in_image_box_118_911_331_1056.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A14Z%2F-1%2F%2F6e50331c82b15b0926bfc380ba10ca639dbf196f87c1900e023012c3d2d36bb1"/></div>

   <div style="text-align:center">图6.7</div>

   <div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//a1eacb31-c24c-44a8-80b5-1ef22c37627f/markdown_1/imgs/img_in_image_box_448_804_706_1062.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A14Z%2F-1%2F%2F84efced31b44a4af349bcd327976cfc6216a82fbbe69fe7a79e8a8169e2d3818"/></div>

   <div style="text-align:center">图 6.8</div>

### 2.2 分式线性映射的性质

**性质 1（共形性）**　分式线性映射在扩充复平面上是共形的.

上面已经指出，分式线性映射(6.2.1)在扩充复平面上是单叶的。所以，为了说明它在扩充复平面上是共形的，只要说明构成它的三类映射都是保角的就行了。

先说明反演映射 $w=\frac{1}{z}$ 在扩充复平面上的保角性.由于

$$
\frac{\mathrm{d}w}{\mathrm{d}z}=\left(\frac{1}{z}\right)^{\prime}=-\frac{1}{z^{2}},
$$

所以当 $z \neq 0, z \neq \infty$ 时， $\frac{dw}{dz} \neq 0$，根据定理 6.1， $w = \frac{1}{z}$ 在 z 平面上除去 z = 0， $\infty$ 外处处保角。至于在 z = 0 与 $z = \infty$ 处是否保角，涉及如何理解两条曲线在无穷远点 $\infty$ 处夹角的含义。

第五章中曾经通过变换 $t=\frac{1}{z}$ 将点 $\infty$ 映射为原点 t=0，用函数 $f(z)$ 在点 $\infty$ 处奇点的分类来定义函数 $\varphi(t)$ 在原点 t=0 处奇点的分类。受此启发，我们也**定义两条**曲线在无穷远点 $\infty$ 处的夹角就等于它们在反演映射 $\zeta=\frac{1}{z}$ 下的像曲线在原点处的夹角。于是，讨论 $w=\frac{1}{z}$ 在 $z=\infty$ 处的保角性就转化为讨论映射 $w=\zeta$ 在 $\zeta=0$ 处的保角性。由于 $w=\zeta$ 在 $\zeta=0$ 处解析，并且 $w'(\zeta)\mid_{\zeta=0}=1\neq0$，故 $w=\zeta$ 在 $\zeta=0$ 处是保角的，从而 $w=\frac{1}{z}$ 在 $z=\infty$ 处也是保角的。再由 $z=\frac{1}{w}$ 知，在 $w=\infty$ 处， $z=\frac{1}{w}$ 是保角的，所以 $w=\frac{1}{z}$ 在 z=0 处也是保角的。于是， $w=\frac{1}{z}$ 在扩充复平面上处处保角。

下面再说明映射1)与2)的复合映射 $w=az+b(a\neq0)$在扩充复平面上的保角性.因为 $\frac{dw}{dz}=a\neq0$，所以当 $z\neq\infty$时，该映射是保角的.为了阐明它在 $z=\infty$处也是保角的，令 $\zeta=\frac{1}{z},\eta=\frac{1}{w}$，则 $w=az+b$就变成 $\eta=\frac{\zeta}{a+b\zeta}$.显然，它在 $\zeta=0$处解析，且

$$
\frac{\mathrm{d}\eta}{\mathrm{d}\zeta}\bigg|_{\zeta=0}=\frac{a}{\left(a+b\zeta\right)^{2}}\bigg|_{\zeta=0}=\frac{1}{a}\neq0,
$$

故 $\eta = \frac{\zeta}{a + b\zeta}$ 在 $\zeta = 0$ 处是保角的，从而 $w = az + b$ 在 $z = \infty$ 处是保角的。所以 $w = az + b$

$(a\neq0)$在扩充复平面上是保角的.

综上所述，分式线性映射在扩充复平面上是单叶的、保角的，因而是共形的。

**性质 2(保圆性)**　分式线性映射将扩充z平面上的圆周(或直线)映射成扩充w平面上的圆周(或直线).

同性质1的证明方式类似，只要说明映射 $w=az+b(a\neq0)$与 $w=\frac{1}{z}$都有这个性质.

根据2.1段中的讨论，映射w=az+b是将z平面内的一点z经过平移、旋转和伸缩得到像点w的，所以z平面内的一个圆周或一条直线在该映射下的像曲线显然仍是一个圆周或一条直线。如果把直线看成半径为无穷大的圆周（即经过无穷远点 $\infty$的圆周），那么该映射就将扩充z平面上的圆周（或直线）映射成扩充w平面上的圆周（或直线），因而具有保圆性。

为了说明映射 $w = \frac{1}{z}$ 的保圆性，令 $z = x + \mathrm{i}y$, $w = u + \mathrm{i}v$，代入 $w = \frac{1}{z}$，则有

$$
u=\frac{x}{x^{2}+y^{2}},\quad v=-\frac{y}{x^{2}+y^{2}},
$$

或有

$$
x=\frac{u}{u^{2}+v^{2}},\quad y=-\frac{v}{u^{2}+v^{2}}.
$$

因此当 $a \neq 0, d \neq 0$ 时， $w = \frac{1}{z}$ 将 z 平面上的圆周方程

$$
a\left(x^{2}+y^{2}\right)+bx+cy+d=0 \tag{6.2.3}
$$

变为

$$
d\left(u^{2}+v^{2}\right)+b u-c v+a=0. \tag{6.2.4}
$$

它将圆周(6.2.3)映射为圆周(6.2.4)；当 $a\neq0,d=0$时，它将圆周(6.2.3)映射成直线 $bu-cv+a=0$；当 $a=0,d\neq0$时，它将直线 $bx+cy+d=0$映射为圆周(6.2.4)；当 $a=d=0$时，它将直线 $bx+cy=0$映射成直线 $bu-cv=0$。这就是说，映射 $w=\frac{1}{z}$具有保圆性。

根据保圆性易知，在分式线性映射下，若给定的圆周或直线上没有点映射成无穷远点，则它的像曲线就是半径为有限的圆周；若有一点映射成无穷远点，则它的像曲线就是直线.

**性质 3(保对称性)**　分式线性映射将扩充z平面上关于圆周C的对称点 $z_{1}$与 $z_{2}$映射成扩充w平面上关于C的像曲线 $\Gamma$的对称点 $w_{1}$与 $w_{2}$(证明从略).

**性质 4**　设分式线性映射将扩充z平面上的三个相异点 $z_{1},z_{2},z_{3}$依次映射为w平面上给定的三个相异点 $w_{1},w_{2},w_{3}$，则该分式线性映射由表达式

$$
\frac{w-w_{1}}{w-w_{2}}:\frac{w_{3}-w_{1}}{w_{3}-w_{2}}=\frac{z-z_{1}}{z-z_{2}}:\frac{z_{3}-z_{1}}{z_{3}-z_{2}} \tag{6.2.5}
$$

唯一确定.

证 设 $w=\frac{az+b}{cz+d}$ (ad-bc≠0) 将 $z_{k}$ 依次映射为 $w_{k}$ (k=1,2,3)，则

$$
w_{k}=\frac{az_{k}+b}{cz_{k}+d}\quad(k=1,2,3).
$$

由此不难得到

$$
w-w_{k}=\frac{\left(z-z_{k}\right)\left(ad-bc\right)}{\left(cz+d\right)\left(\overline{cz}_{k}+d\right)}\quad(k=1,2),
$$

$$
w_{3}-w_{k}=\frac{\left(z_{3}-z_{k}\right)(ad-bc)}{\left(cz_{3}+d\right)\left(cz_{k}+d\right)}\quad(k=1,2).
$$

从而可得由已给三对对应点所确定的分式线性映射(6.2.5).下面证明它的唯一性.若还存在着另一个分式线性映射 $w=\frac{a'z+b'}{c'z+d'}$ ( $a'd'-b'-c' \neq 0$),依次将 $z_{k}$ 映射成 $w_{k}$ (k=1,2,3),重复上述步骤，并消去$a', b', c', d'$ 后，仍然得到由(6.2.5)式确定的分式线性映射，所以这种分式线性映射是唯一确定的.

> **注意**　分式线性映射中含有四个常数 $a, b, c, d$，为什么能由三个条件（三对对应点）唯一确定呢？因为由条件 $ad - bc \neq 0$ 可知四个常数中至少有一个不为零，用它同除分子和分母，就可化为三个独立的常数。

顺便指出，(6.2.5)式的等号左边(或右边)的量称为四个相异点 $w_{1}, w_{2}, w_{3}, w$（或 $z_{1}, z_{2}, z_{3}, z$）的交比，因此性质4又称为分式线性映射的保交比性.四点中若有一个为 $\infty$，则应将包含此点的分子或分母用1代替.例如，若 $z_{1}=\infty$，则对应的交比为 $\frac{1}{z-z_{2}}:\frac{1}{z_{3}-z_{2}}$.

下面讨论如何确定分式线性映射下两个复平面上区域的对应问题.根据保圆性和保交比性,在两个已知圆周 $C(z$ 平面上 $)$ 和 $C'(w$ 平面上 $)$ 分别取定三对不同的对应点，必能找到一个分式线性映射将C映为 $C'$.由于C与 $C'$分别将扩充z平面和扩充w平面分割为内部和外部两个区域，那么该映射将C的内部（或外部）映射成w平面上的什么区域呢？怎样确定对应的区域呢？

首先指出，该映射或者将C的内部全部映为 $C'$的内部，或者全部映为 $C'$的外部，不可能将C内部的一部分映为 $C'$的内部，另一部分映为 $C'$的外部。事实上，设 $z_{1}, z_{2}$为C内部的任意两点，其像点为 $w_{1}, w_{2}$，并且 $w_{1}$在 $C'$之外， $w_{2}$在 $C'$之内（图6.9）。则连接 $z_{1}$与 $z_{2}$的直线段 $z_{1}z_{2}$的像为圆弧（或直线段） $\widehat{w_{1}w_{2}}$，且该圆弧（或直线段）必与 $C'$交于一点Q。这样，Q既应是C上某点的像，也应是线段 $z_{1}z_{2}$上某点的像。根据分式线性映射的一一性，这是不可能的。

根据上述论断,我们可以得到确定对应区域的两种方法:第一,在C的内部任取一点 $z_{0}$,若 $z_{0}$的像在 $C'$的内部(外部),则C的内部映射成 $C'$的内部(外部);第二,任取C上三点 $z_{1},z_{2},z_{3}$,它们在 $C'$上的

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//51d16dc9-6f80-4970-b289-2efc0ef38f72/markdown_2/imgs/img_in_image_box_554_378_805_551.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A15Z%2F-1%2F%2Fa86bd29854ea422dd861f47b7379ce09494581341bcdb4e08e7c8562408c0733"/></div>

<div style="text-align:center">图 6.9</div>

像分别为 $w_{1}, w_{2}, w_{3}$. 若在 C 上沿 $z_{1} \rightarrow z_{2} \rightarrow z_{3}$ 的绕向与 $C'$ 上沿 $w_{1} \rightarrow w_{2} \rightarrow w_{3}$ 的绕向相同（相反），则 C 的内部映射为 $C'$ 的内部（外部）. 这是因为，若在圆周 C 的过 $z_{1}$ 且位于 C 内的半径上任取一点 z，由保角性，线段 $z_{1}z$ 的像必为正交于 $C'$ 的圆弧 $\widehat{w_{1}w}$，其中 w 为 z 的像. 若绕向相同，则 w 在 $C'$ 内；否则在 $C'$ 外（图 6.10）. 由第一种方法知结论正确.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//51d16dc9-6f80-4970-b289-2efc0ef38f72/markdown_2/imgs/img_in_image_box_0_860_175_1028.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A15Z%2F-1%2F%2F71924750e89f1f819de7318d0987226f96c172a46ccda902b8e4b6fb705c0b9d"/></div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//51d16dc9-6f80-4970-b289-2efc0ef38f72/markdown_2/imgs/img_in_image_box_191_861_471_1017.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A15Z%2F-1%2F%2Fdf061b0a63203dcce567da04e876ac53ce537bb2e8a40b70b0b73e9cace9e03d"/></div>

<div style="text-align:center">图6.10</div>

> **注意**　若 C 与 $C'$ 中有一个是或者两个都是直线，则 C 与 $C'$ 的内部应改为它们某一侧的半平面，究竟是哪一侧，也可用上述两种方法确定.

综合上面的讨论,不难得知,在分式线性映射下:

(1)当二圆周上没有点映射成无穷远点时，由这二圆周上的弧段所围成的区域映射成由二圆弧所围成的区域；

(2) 当二圆周上有一点映射成无穷远点时，由这二圆周上的弧段所围成的区域映射成由一圆弧与一直线所围成的区域；

(3)当二圆周的两交点之一映射成无穷远点时，由这二圆周上的弧段所围成的区域映射成由二直线所围成的角形区域.

### 2.3 分式线性映射应用举例

由于分式线性映射具有保圆性、保对称性和保交比性，因此，用以**处理边界为圆弧（含圆周）或直线段（含直线）的区域间的共形映射**问题是它的主要功能。下面三类典型区域间的共形映射都是由分式线性映射来实现的，读者应当很好地理解具体构造这些分式线性映射的思路和方法，并能熟练地掌握它们。

#### 1. 将上半平面共形映射成单位圆内部的分式线性映射

因为上半平面可以看成半径为无穷大的圆周的内部，实轴就相当于该圆域的边界圆周，所以分式线性映射能将上半平面 $\mathrm{Im}(z)>0$共形映射为单位圆 $|w|=1$的内部。由于上半平面总存在一点 $z=\lambda\left(\mathrm{Im}(\lambda)>0\right)$映射成单位圆 $|w|=1$的圆心 $w=0$（图6.11），根据分式线性映射的保对称性，故点 $z=\lambda$关于实轴的对称点 $z=\lambda$必映射成圆心 $w=0$关于圆周 $|w|=1$的对称点 $w=\infty$，从而所求分式线性映射应具有如下形式：

$$
w=k\frac{z-\lambda}{-\underline{\quad}},\\ z-\lambda
$$

其中 k 为常数.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//954e07b9-fc27-44d8-a17a-a1322caee943/markdown_0/imgs/img_in_image_box_205_798_674_995.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A13Z%2F-1%2F%2F6fe5d7abcb4ccbda7d669ef5dd8dd10b0d5beb43614f07ad68935c693d33edc9"/></div>

<div style="text-align:center">图6.11</div>

为了确定常数 k，在实轴上任取一点 z，其像点 w 必在圆周 $|w|=1$ 上，从而必满足等式

$$
\mid k\mid\left|\frac{z-\lambda}{z-\underline{\lambda}}\right|=\mid w\mid=1.
$$

因为 $\left|\frac{z-\lambda}{z-\overline{\lambda}}\right|=1$，所以 $\left|k\right|=1$，即 $k=e^{i\theta}(\theta$为实数 $)$。于是所求分式线性映射具有如下形式：

$$
w=\mathrm{e}^{\mathrm{i}\theta}\frac{z-\lambda}{z-\overline{\lambda}}\quad(\mathrm{Im}\left(\lambda\right)>0). \tag{6.2.6}
$$

反之，形如(6.2.6)式的分式线性映射必将上半平面共形映射成单位圆内部。事实上，当z取实数时，必有

$$
\mid w\mid=\left|\mathrm{e}^{\mathrm{i}\theta}\frac{z-\lambda}{z-\overline{\lambda}}\right|=\mid\mathrm{e}^{\mathrm{i}\theta}\mid\left|\frac{z-\lambda}{z-\overline{\lambda}}\right|=1,
$$

从而将实轴 $\mathrm{Im}(z)=0$ 映为单位圆 $|w|=1$，并且将上半平面中的点 $z=\lambda$ 映为圆心 $w=0$，所以它将 $\mathrm{Im}(z)>0$ 映射成 $|w|<1$。

综上所述，将上半平面共形映射成单位圆内部的分式线性映射必定具有(6.2.6)式的形式，其中 $\lambda$为上半平面中的任意一点，而 $\theta$为任意实数.因此，即使给定了 $\lambda$，映射也不是唯一的.为使映射被唯一确定，还需要另外给出一个附加条件(例如，映射在 $z=\lambda$处的转动角)来确定其中的参数 $\theta$.

**例 6.2**　求将上半平面 $\mathrm{Im}(z)>0$ 共形映射为单位圆 $|w|=1$ 内部的分式线性映射，使点 $z=i$ 映为 $w=0$， $\arg w'(i)=-\frac{\pi}{2}$.

解 根据(6.2.6)式，所求分式线性映射应为

$$
w=\mathrm{e}^{\mathrm{i}\theta}\frac{z-\mathrm{i}}{z+\mathrm{i}}.
$$

因为

$$
\frac{\mathrm{d}w}{\mathrm{d}z}\bigg|_{z=\mathrm{i}}=\mathrm{e}^{\mathrm{i}\theta}\frac{2\mathrm{i}}{\left(z+\mathrm{i}\right)^{2}}\bigg|_{z=\mathrm{i}}=\frac{1}{2\mathrm{i}}\mathrm{e}^{\mathrm{i}\theta}=\frac{1}{2}\mathrm{e}^{\mathrm{i}\left(\theta-\frac{\pi}{2}\right)}\ ,
$$

利用题中给定的条件 $\arg w'(i) = -\frac{\pi}{2}$，得 $\theta - \frac{\pi}{2} = -\frac{\pi}{2}$，所以 $\theta = 0$。从而所求分式线性映射为

$$
w=\frac{z-i}{z+i}. \tag{6.2.7}
$$

(2)将单位圆内部共形映射为单位圆内部的分式线性映射为使单位圆内部共形映射为单位圆内部，任取单位圆 $\left|z\right|=1$内部的一点z=

$\alpha(|\alpha|<1)$，使它映为单位圆 $|w|=1$的圆心w=0。根据保对称性，点 $z=\alpha$关于圆周 $|z|=1$的对称点 $z=\frac{1}{\alpha}$应被映成w=0关于圆周 $|w|=1$的对称点 $w=\infty$（图6.12），从而所求映射应具有如下形式：

$$
w=k\frac{z-\alpha}{1-z-\frac{1}{\overline{\alpha}}}=k\overline{\alpha}\frac{z-\alpha}{\overline{\alpha}z-1}=k^{\prime}\frac{z-\alpha}{1-\overline{\alpha}z},
$$

其中 $k' = -k\bar{\alpha}$ 为常数.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//954e07b9-fc27-44d8-a17a-a1322caee943/markdown_2/imgs/img_in_image_box_218_377_633_565.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A14Z%2F-1%2F%2F3d6a30af6591ddab3ea91624b19e27a91c3cfbe08da6619d8183ff7a0be288e3"/></div>

<div style="text-align:center">图6.12</div>

由于单位圆周 $|z|=1$ 被映射为单位圆周 $|w|=1$，所以当 z=1 时，必有

$$
\mid w\mid=\mid k^{\prime}\mid\left|\frac{1-\alpha}{1-\overline{\alpha}}\right|=1.
$$

注意到 $\left|1-\alpha\right|=\left|1-\bar{\alpha}\right|$，所以 $\left|k'\right|=1$，即 $k'=e^{i\varphi}$，其中 $\varphi$ 为任意实数。于是所求的分式线性映射的形式为

$$
w=\mathrm{e}^{\mathrm{i}\varphi}\frac{z-\alpha}{1-\bar{\alpha}z}\quad(\ \mid\alpha\mid<1). \tag{6.2.8}
$$

反之，不难验证，形如(6.2.8)式的分式线性映射必将单位圆 $\left|z\right|=1$的内部共形映射为单位圆 $|w|=1$的内部，并且将点 $z=\alpha(\left|\alpha\right|<1)$映为w=0.

同(1)中的情形一样，这种映射也不是唯一的，需要另外给定一个附加条件求出其中的参数 $\varphi$后，才能唯一确定.

**例 6.3**　求将单位圆 $\left|z\right|=1$ 的内部共形映射为单位圆 $\left|w\right|=1$ 内部的分式线性映射 $w=f(z)$，使它满足条件 $f\left(\frac{1}{2}\right)=0, f'\left(\frac{1}{2}\right)>0$.

解 由条件 $f\left(\frac{1}{2}\right)=0$ 知，所求映射可以写成如下形式：

$$
w=\mathrm{e}^{\mathrm{i}\varphi}\frac{z-\frac{1}{2}}{1-\frac{1}{2}z}.
$$

从而

$$
\frac{\mathrm{d}w}{\mathrm{d}z}\bigg|_{z=\frac{1}{z}}=\mathrm{e}^{\mathrm{i}\varphi}\frac{\frac{3}{4}}{\left(1-\frac{1}{2}z\right)^{2}}\bigg|_{z=\frac{1}{z}}=\frac{4}{3}\mathrm{e}^{\mathrm{i}\varphi},
$$

故 $\arg f''\left(\frac{1}{2}\right)=\varphi$。由条件 $f''\left(\frac{1}{2}\right)>0$，故知 $f''\left(\frac{1}{2}\right)$ 为实数，从而 $\arg f''\left(\frac{1}{2}\right)=0$，即 $\varphi=0$。因此，所求分式线性映射为

$$
w=\frac{z-\frac{1}{2}}{1-\frac{1}{2}z}=\frac{2z-1}{2-z}.
$$

**例 6.4**　求一分式线性映射将上半平面 $\mathrm{Im}(z)>0$ 共形映射为圆 $|w-2i|=2$ 的内部，并且满足 $w(2i)=2i$， $\arg w'(2i)=-\frac{\pi}{2}$.

解 为求得本题所要求的共形映射，可分如下三步.第一，先将上半平面 $\mathrm{Im}(z)>0$ 共形映射为单位圆 $\left|\zeta\right|=1$ 的内部，并使 $\zeta(2\mathrm{i})=0$；第二，将单位圆 $\left|\zeta\right|=1$ 的内部共形映射为圆 $\left|w-2\mathrm{i}\right|=2$ 的内部，并使 $w(0)=2\mathrm{i}$；最后将前两步求得的映射复合，且满足 $\arg w'(2\mathrm{i})=-\frac{\pi}{2}$，从而得到所求的映射（图 6.13）.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//d796854e-417f-4181-834d-66f8d028239d/markdown_0/imgs/img_in_image_box_159_902_675_1206.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A13Z%2F-1%2F%2F97ad27c58380903bfda2c199cb8742c2bf5410969617609376d5a4982334954a"/></div>

<div style="text-align:center">图1-12</div>

我们已经知道，将 $\mathrm{Im}(z)>0$ 映为 $\left|\zeta\right|<1$ 且 $\zeta(2\mathrm{i})=0$ 的分式线性映射为

$$
\zeta=e^{i\theta}\frac{z-2i}{z+2i}\quad(\theta \text{为任意实数} )；
$$

而将 $|\zeta|<1$ 映为 $|w-2i|<2$ 只要利用平移和伸缩两类映射的复合映射 $w=2(\zeta+i)$；最后，将上述两步得到的映射复合起来即为将 $\operatorname{Im}(z)>0$ 映为 $|w-2i|<2$ 的共形映射

$$
w=2\left(\mathrm{e}^{\mathrm{i}\theta}\frac{z-2\mathrm{i}}{z+2\mathrm{i}}+\mathrm{i}\right),
$$

并且满足 $w(2\mathrm{i})=2\mathrm{i}$. 只要使它再满足条件 $\arg w'(2\mathrm{i})=-\frac{\pi}{2}$，确定其中的 $\theta$ 就可得到所求的映射. 由于

$$
w^{\prime}(2\mathrm{i})=2\mathrm{e}^{\mathrm{i}\theta}\frac{4\mathrm{i}}{\left(z+2\mathrm{i}\right)^{2}}\bigg|_{z=2\mathrm{i}}=-\frac{1}{2}\mathrm{i}\mathrm{e}^{\mathrm{i}\theta}=\frac{1}{2}\mathrm{e}^{\mathrm{i}\left(\theta-\frac{\pi}{2}\right)}
$$

所以 $\arg w'(2\mathrm{i}) = \theta - \frac{\pi}{2}$，由上述条件得 $\theta = 0$。于是所求分式线性映射为 $w = 2\left(\frac{z - 2\mathrm{i}}{z + 2\mathrm{i}} + \mathrm{i}\right)$。

#### 3. 将上半平面共形映射为上半平面的分式线性映射

将上半平面映为上半平面的分式线性映射

$$
w=\frac{az+b}{cz+d}\quad(ad-bc\neq0)
$$

必将实轴 $\mathrm{Im}(z)=0$ 映成实轴 $\mathrm{Im}(w)=0$，所以 a, b, c, d 都是实常数，并且将实轴 $\mathrm{Im}(z)=0$ 上的三点 $x_{1}, x_{2}, x_{3} (x_{1}<x_{2}<x_{3})$ 顺次映为 $\mathrm{Im}(w)=0$ 上的三点 $u_{1}, u_{2}, u_{3} (u_{1}<u_{2}<u_{3})$，即保持正实轴的方向不变。因此，当 z 为实数时， $\frac{\mathrm{d}w}{\mathrm{d}z}=\frac{ad-bc}{(cz+d)^{2}}>0$，所以 ad-bc>0。显然，上述推理过程反过来也成立。

从而得知，分式线性映射将上半平面共形映射为上半平面的充要条件是 a, b, c, d 为实常数，且 ad - bc > 0.

由上述充要条件确定的分式线性映射也不是唯一的,需要另外给定两个附加条件,才能唯一确定.

**例 6.5**　求将上半平面 $\mathrm{Im}(z)>0$ 共形映射成上半平面 $\mathrm{Im}(w)>0$ 的分式线性映射，并将 z=0 与 z=i 分别映为 w=0 与 w=1+i.

解 设所求分式线性映射为 $w=\frac{az+b}{cz+d}$，其中 a,b,c,d 为实常数，ad-bc>0。由 z=0 映为 w=0 立即可得 b=0，从而 $w=\frac{az}{cz+d}$。再由 z=i 映为 w=1+i，得

$$
1+i=\frac{a i}{c i+d}\quad \text{或} \quad(c+d)i+d-c=a i.
$$

比较上式中实部与虚部的系数得

$$
c+d=a\;,\quad d-c=0\;,
$$

从而有 $c=d=\frac{1}{2}a$ 。因此所求分式线性映射为 $w=\frac{2z}{z+1}$ 。又由于 ad-bc=2 $\cdot$ 1-0>0 ，所以它就是所求的将上半平面共形映射为上半平面的分式线性映射。

分式线性映射是一类应用广泛的共形映射，正如前面所说，它还可用于: (1) 将两个圆弧（其中一个可以是直线段）所围成的区域共形映射为以原点为顶点的角形域，包括将上半圆域映为第一象限；(2) 将两个相切的圆周所围成的区域共形映射为带形域。

分式线性映射的功能

## 第三节 几个初等函数所构成的共形映射

本节讨论几个初等函数所构成的共形映射,它们在实现比较复杂区域间的共形映射中是很有用处的.

### 3.1 幂函数与根式函数

由于幂函数 $w = z^{n} (n \geq 2$ 为自然数) 在 z 平面内是处处可导的，并且

$$
\frac{\mathrm{d}w}{\mathrm{d}z}=nz^{n-1},
$$

故当 $z \neq 0$ 时， $\frac{dw}{dz} \neq 0$，所以在 z 平面内除去原点外，它所构成的映射是处处保角的.

为了讨论该映射在原点 z=0 处的性质，令

$$
z=r\mathrm{e}^{\mathrm{i}\theta},\quad w=\rho\mathrm{e}^{\mathrm{i}\varphi},
$$

则 $\rho = r^{n}, \varphi = n\theta$. 由此易见：

(1)该映射将 $z$ 平面上的圆周 $|z|=r$ 映射成 $w$ 平面上的圆周 $|w|=r^n$。特别地，将单位圆 $|z|=1$ 映射成单位圆 $|w|=1$；

(2)将z平面上的射线 $\theta=\theta_{0}$映射成w平面上的射线 $\varphi=n\theta_{0}$。特别地，将z平面的正实轴 $\theta=0$映射成w平面的正实轴 $\varphi=0$，从而将z平面上的角形域 $0<\theta<\theta_{0}\left(\theta_{0}\leqslant\frac{2\pi}{n}\right)$映射成w平面上的角形域 $0<\varphi<n\theta$（图6.14（a））。这就是说，在该映射下顶点在原点的角形域张角放大到原来张角的n倍，因此，当 $n\geqslant2$时，映射 $w=z^{n}$在z=0处没有保角性；

(3)将 z 平面上的角形域 $0 < \theta < \frac{2\pi}{n}$ 一一地映射成沿正实轴剪开的 w 平面 $0 < \varphi < 2\pi$，它的一边 $\theta = 0$ 映射成 w 平面正实轴的上岸 $\varphi = 0$，另一边 $\theta = \frac{2\pi}{n}$ 映射成 w 平面正实轴的下岸（图 6.14(b)）。也就是说， $w = z^{n}$ 在角形域 $0 < \theta < \frac{2\pi}{n}$ 内是单叶的、保角的，因而它将 z 平面上的角形域 $0 < \theta < \frac{2\pi}{n}$ 共形映射成沿正实轴剪开（有割痕）的 w 平面 $0 < \varphi < 2\pi$。

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//aac6cfdd-6809-4d34-b9bf-a9753ffd936f/markdown_0/imgs/img_in_image_box_154_786_332_931.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A13Z%2F-1%2F%2F2253dedab7a844710c055b4a9bc3bbf3a5dc283b94860e1a8ac4cac52fcee137"/></div>

<div style="text-align:center">(2)</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//aac6cfdd-6809-4d34-b9bf-a9753ffd936f/markdown_0/imgs/img_in_image_box_362_797_436_926.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A13Z%2F-1%2F%2Ffd57332059f9658e1f484d7050be9bf37324b0925dd5c03244128ddf91996b33"/></div>

<div style="text-align:center">(2)</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//aac6cfdd-6809-4d34-b9bf-a9753ffd936f/markdown_0/imgs/img_in_image_box_444_791_701_938.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A13Z%2F-1%2F%2F2f54520d35d04d84690f7facb8adf5f666128d7bba13ff94a76f1c9bc0da1105"/></div>

<div style="text-align:center">(a)</div>

<div style="text-align:center">(2)</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//aac6cfdd-6809-4d34-b9bf-a9753ffd936f/markdown_0/imgs/img_in_image_box_153_969_335_1134.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A13Z%2F-1%2F%2F6826b12d9f188b39624b44a6c6848eff8c7bed74edc80036645121c3885637be"/></div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//aac6cfdd-6809-4d34-b9bf-a9753ffd936f/markdown_0/imgs/img_in_image_box_359_978_435_1139.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A13Z%2F-1%2F%2F6c72f82a864679735d1fa6bd1ac8236ea102a890b820a04657d6b27da6eb170b"/></div>

<div style="text-align:center">(20)</div>

<div style="text-align:center">（b）</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//aac6cfdd-6809-4d34-b9bf-a9753ffd936f/markdown_0/imgs/img_in_image_box_497_976_699_1178.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A13Z%2F-1%2F%2F681370a213ec83cdcf0d54f09c995be0a91a33185cc7557f233c33bf86c6dfa0"/></div>

<div style="text-align:center">图 6.14</div>

由以上讨论可以看到，幂函数 $w = z^{n}$ 所构成的共形映射的主要功能是：把以原点为顶点的角形域 $0 < \theta < \theta_{0}\left(\theta_{0} \leq \frac{2\pi}{n}\right)$ 映射成以原点为顶点的角形域，张角放大成原来的 $n$ 倍。

根式函数 $z=\sqrt[n]{w}$（一个单值分支）是幂函数 $w=z^{n}$ 的反函数，它所构成的共形映射的功能与幂函数相反，将 w 平面上的角形域 $0<\varphi<n\theta_{0}\left(\theta_{0}\leq\frac{2\pi}{n}\right)$ 共形映射成 z 平面上的角形域 $0<\theta<\theta_{0}$，并且张角缩小成原来的 $\frac{1}{n}$ 倍.

**例 6.6**　求一映射 $w = f(z)$，将角形域 $0 < \arg z < \frac{\pi}{4}$ 共形映射为单位圆 $|w| = 1$ 的内部.

解 根据幂函数的性质，映射 $\zeta = z^4$ 可以将所给的角形域 $0 < \arg z < \frac{\pi}{4}$ 映射成上半平面 $\mathrm{Im}(\zeta) > 0$；再由例 6.2 可知，映射 $w = \frac{\zeta - \mathrm{i}}{\zeta + \mathrm{i}}$ 能将上半平面 $\mathrm{Im}(\zeta) > 0$ 映射为单位圆 $|w| = 1$ 的内部（图 6.15）。因此，上述两个映射的复合就得到所求的共形映射，即 $w = \frac{z^4 - \mathrm{i}}{z^4 + \mathrm{i}}$。

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//aac6cfdd-6809-4d34-b9bf-a9753ffd936f/markdown_1/imgs/img_in_image_box_156_790_667_1084.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A14Z%2F-1%2F%2F92088edad21d317e4e6c3bb21ef7a0369b57f7ff17d2f0351ea352310aa034b9"/></div>

<div style="text-align:center">图 6.15</div>

**例6.7**　求将图6.16中由圆弧 $C_{1}$与 $C_{2}$围成的交角为 $\frac{\pi}{6}$的月牙形区域共形映射为单位圆 $\left|w\right|=1$的内部的映射.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//aac6cfdd-6809-4d34-b9bf-a9753ffd936f/markdown_2/imgs/img_in_image_box_146_45_737_548.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A15Z%2F-1%2F%2Fcaca69bd696de159cb83028e07c3e4e5097af348f09d80664476d5f1b40df673"/></div>

<div style="text-align:center">图6.16</div>

解 在本章第二节末我们已经指出，由两个圆弧围成的区域可以通过分式线性映射共形映射为以原点为顶点的角形域。而角形域可以利用幂函数共形映射为上半平面，最后再通过分式线性映射将上半平面共形映射为单位圆内部，从而可实现题中所要求的映射。

为了将所给的月牙形区域映为角形域，先将 $C_{1}$ 与 $C_{2}$ 的交点 z=i 和 z=-i 分别映射成 $z_{1}=0$ 和 $z_{1}=\infty$，并取分式线性映射具有如下的形式：

$$
z_{1}=k\frac{z-\mathrm{i}}{z+\mathrm{i}},
$$

其中 k 为待定的复常数。再使 $C_{1}$ 上的点 z=1 映射成 $z_{1}=1$，代入上式则有

$$
k\frac{1-\mathrm{i}}{1+\mathrm{i}}=1,
$$

解之易得 $k = i$。从而映射 $z_1 = i\frac{z - i}{z + i}$ 将 $C_1$ 映为 $z_1$ 平面上的正实轴。根据保角性，它将已知的月牙形区域映射成 $z_1$ 平面上的角形域 $0 < \arg z_1 < \frac{\pi}{6}$。再利用幂函数 $z_2 = z_1^6$，此角形域就映射成上半平面 $\mathrm{Im}(z_2) > 0$。由例 6.2，分式线性映射 $w = \frac{z_2 - i}{z_2 + i}$ 可将此上半平面映射成单位圆 $|w| = 1$ 的内部。因此，所求的共形映射为

$$
w=\frac{\left(\mathrm{i}\frac{z-\mathrm{i}}{z+\mathrm{i}}\right)^{6}-\mathrm{i}}{\left(\mathrm{i}\frac{z-\mathrm{i}}{z+\mathrm{i}}\right)^{6}+\mathrm{i}}=\frac{\left(z-\mathrm{i}\right)^{6}+\mathrm{i}\left(z+\mathrm{i}\right)^{6}}{\left(z-\mathrm{i}\right)^{6}-\mathrm{i}\left(z+\mathrm{i}\right)^{6}}.
$$

### 3.2 指数函数与对数函数

由于指数函数 $w = e^{z}$ 在 z 平面内处处解析，并且

$$
\frac{\mathrm{d}w}{\mathrm{d}z}=(\mathrm{e}^{z})^{\prime}=\mathrm{e}^{z}\neq0,
$$

所以，它在 z 平面内所构成的映射是处处保角的.

为了进一步研究该函数所构成的映射性质，令

$$
z=x+\mathrm{i}y,\quad w=\rho\mathrm{e}^{i\varphi},
$$

则 $\rho = e^{x}$, $\varphi = y$. 从而不难得知：

(1) z 平面上平行于虚轴的直线 $\mathrm{Re}(z)=x=$ 常数被映射成 w 平面上的圆周 $\rho=$ 常数，平行于实轴的直线 $\mathrm{Im}(z)=y=$ 常数被映射成 w 平面上的射线 $\varphi=$ 常数。特别地，z 平面上的虚轴 x=0 被映成 w 平面上的单位圆周 $|w|=\rho=1$，右半平面 $\mathrm{Re}(z)=x>0$ 映射成此单位圆周的外部，左半平面 x<0 映射成单位圆周的内部；

(2)由于 $z$ 平面的实轴 $\mathrm{Im}(z) = y = 0$ 映射成 $w$ 平面的正实轴 $\arg w = \varphi = 0$，并且当实轴 $y = 0$ 平移至直线 $y = a$（ $0 < a \leq 2\pi$）时， $w$ 平面的正实轴 $\varphi = 0$ 逆时针转动至射线 $\varphi = a$，所以水平带形域 $0 < \mathrm{Im}(z) < a$ 映射成角形域 $0 < \arg w < a$。特别地，水平带形域 $0 < \mathrm{Im}(z) < 2\pi$ 被一一地映射成沿正实轴剪开的 $w$ 平面 $0 < \arg w < 2\pi$（图 6.17），因此， $w = e^z$ 在水平带形域 $0 < \mathrm{Im}(z) < 2\pi$ 内是单叶的、保角的。

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//8c5260e1-dca8-483b-8cfe-5d2cf9dfe713/markdown_0/imgs/img_in_image_box_115_850_705_1184.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A21Z%2F-1%2F%2Ff0768b713adb22df425aadbe389b457fe9e542abc0a44aed88d3bef185e1a705"/></div>

<div style="text-align:center">图 6.17</div>

田上面的讨论可知，指数函数 $w = e^{z}$ 所构成的映射的特点是将水平带形域 $0 < \mathrm{Im}(z) < a$ ( $a \leq 2\pi$) 共形映射成角形域 $0 < \arg w < a$。换句话说，将宽度不超过 $2\pi$ 的水平带形域共形映射为以原点为顶点张角不超过 $2\pi$ 的角形域是指数函数所构成的映射的主要功能。

作为指数函数 $w = e^x$ 的反函数，对数函数（主值分支） $z = \ln w$ 所构成的映射与指数函数的映射功能相反，将角形域 $0 < \arg w < a$ ( $a \leq 2\pi$) 共形映射为带形域 $0 < \ln(z) < a$（图 6.17）。

**例 6.8**　求一映射，将带形域 $0 < \mathrm{Im}(z) < \pi$ 共形映射为单位圆 $|w| = 1$ 的内部.

解 根据映射 $\zeta = e^z$ 的功能可知，它将宽为 $\pi$ 的水平带形域 $0 < \mathrm{Im}(z) < \pi$ 共形映射为 $\zeta$ 平面的上半平面 $\mathrm{Im}(\zeta) > 0$，而分式线性映射 $w = \frac{\zeta - i}{\zeta + i}$ 将上半平面 $\mathrm{Im}(\zeta) > 0$ 共形映射为单位圆周 $|w| = 1$ 的内部。因此所求的映射为

$$
w=\frac{\mathrm{e}^{z}-\mathrm{i}}{\mathrm{e}^{z}+\mathrm{i}}.
$$

**例 6.9**　求一映射 $w = f(z)$，将由两个相切的圆周 $\left|z\right| = 1$ 与 $\left|z - \frac{\mathrm{i}}{2}\right| = \frac{1}{2}$ 所围成的区域共形映射为上半平面 $\mathrm{Im}(w) > 0$.

解 在本章第二节末已经指出，分式线性映射能将两个相切的圆周所围成的区域共形映射成一个带形区域；而指数映射 $w=e^{z}$可将一个宽为 $\pi$的水平带形域共形映射为上半平面。因此，只要先利用某分式线性映射将题中所给区域映射成带形域，再通过旋转和伸缩映射将此带形域映射成宽为 $\pi$的水平带形域，最后将这些映射复合就可以得到所求的映射。具体映射步骤如下（图6.18）：

首先，作分式线性映射 $z_{1}=k\frac{z}{z-i}$（其中 k 为待定常数），它将 z=0 映射为 $z_{1}=0$，将 z=i 映射为 $z_{1}=\infty$。为了确定常数 k，在圆周 $|z|=1$ 上取点 z=-i，使它映为 $z_{1}=\frac{1}{2}$，容易解得 k=1。这样，由保角性不难得知， $z_{1}=\frac{z}{z-i}$ 就将所给的区域共形映射成宽为 $\frac{1}{2}$ 的竖直带形域 $0<\mathrm{Re}(z_{1})<\frac{1}{2}$。

其次，利用映射 $z_{2}=2\pi iz_{1}$ 显然可将此竖直带形域共形映射为宽为 $\pi$ 的水平带形域.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//8c5260e1-dca8-483b-8cfe-5d2cf9dfe713/markdown_2/imgs/img_in_image_box_151_64_684_568.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A23Z%2F-1%2F%2F3d50a0c76b3ede6a938c93d474386a50b5a7df4c608eec193f50dec87464f111"/></div>

<div style="text-align:center">图6.18</div>

最后,利用指数函数 $w = e^{z}$ 将宽为 $\pi$ 的水平带形域共形映射为 w 平面的上半平面.

将上面三个映射复合起来，便得到所求的映射为

$$
w=\mathrm{e}^{\frac{2\pi\mathrm{i}z}{z-\mathrm{i}}}.
$$

**例 6.10**　求一将右半水平带形域： $0 < \mathrm{Im}(z) < \pi$， $\mathrm{Re}(z) > 0$ 共形映射为上半平面 $\mathrm{Im}(w) > 0$ 的映射.

解 由于指数函数能将宽为 $a(a \leq 2\pi)$ 的水平带形域共形映射为张角为 $a$ 的角形域，而且能将右半平面映射为单位圆周的外部，因此，能将宽为 $\pi$ 的右半水平带形域共形映射为上述角形域位于单位圆周外部的那一部分，也就是单位圆周外部位于上半平面的部分。为了将题中所给的右半水平带形域： $0 < \mathrm{Im}(z) < \pi$， $\mathrm{Re}(z) > 0$ 映为上半平面，只要将它映射成第一象限就可以了。为此，先将它通过反演映射 $w = \frac{1}{z}$ 映为单位圆内部的下半部分，再利用分式线性映射就可以映为第一象限。上述过程可分为以下四步来完成（图 6.19）：

第一步 利用映射 $z_1 = e^z$ 将给定的 $z$ 平面上的右半水平带形域: $0 < \mathrm{Im}(z) < \pi$， $\mathrm{Re}(z) > 0$ 共形映射为区域: $|z_1| > 1$， $\mathrm{Im}(z_1) > 0$；

将复杂区域共形映射为简单区域的思路

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//9163a1c6-fb7f-4dea-ba51-13d2306b4f71/markdown_0/imgs/img_in_image_box_24_51_805_448.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A21Z%2F-1%2F%2F7b2f804d5d53534de7a5e2a802701cdb75388c5aed650b7f6ec7859ae4d27a30"/></div>

<div style="text-align:center">图 6.19</div>

第二步 利用反演映射 $z_{2}=\frac{1}{z_{1}}$ 将 $z_{1}$ 平面中的上述区域共形映射为 $z_{2}$ 平面中的区域： $\left|z_{2}\right|<1, \mathrm{Im}(z_{2})<0$;

第三步 不难验证，分式线性映射 $z_{3}=-\frac{z_{2}-1}{z_{2}+1}$ 将 $z_{2}$ 平面中位于下半平面的单位圆周的内部共形映射为 $z_{3}$ 平面的第一象限；

第四步 利用幂函数 $w = z_{3}^{2}$ 将 $z_{3}$ 平面的第一象限共形映射为 w 平面的上半平面.

将上述四个映射复合起来便得所求的映射

$$
w=\left(\frac{\mathrm{e}^{-z}-1}{\mathrm{e}^{-z}+1}\right)^{2}.▊▌▊
$$

## 习题

1. 求 $w = z^{2}$ 在 z=i 处的伸缩率和转动角. 问: $w = z^{2}$ 将经过点 z=i 且平行于实轴正向的曲线的切线方向映射成 w 平面上哪一个方向? 并作图.

2. 一个解析函数所构成的映射在什么条件下具有伸缩率和转动角的不变性？映射 $w = z^{2}$ 在 z 平面上每一点都具有这个性质吗？

3. 设 $w = f(z)$ 在 $z_{0}$ 解析，且 $f'(z_{0}) \neq 0$。为什么说曲线 C 经过映射 $w = f(z)$ 后在 $z_{0}$ 的转动角与伸缩率跟曲线 C 的形状和方向无关？

4. 在映射 w=iz 下，下列图形映射成什么图形？

   (1)以 $z_{1}=i,z_{2}=-1,z_{3}=1$为顶点的三角形；

   (2) 圆域 $\left|z-1\right|\leq1$.

5. 证明：映射 $w = z + \frac{1}{z}$ 把圆周 $|z| = c$ 映射成椭圆

   $$
   u=\left(c+\frac{1}{c}\right)\cos\theta,\quad v=\left(c-\frac{1}{c}\right)\sin\theta.
   $$

6. 证明：在映射 $w = e^{iz}$ 下，互相正交的直线族 $\mathrm{Re}(z) = c_{1}$ 与 $\mathrm{Im}(z) = c_{2}$ 依次映射成互相正交的直线族 $v = u \tan c_{1}$ 与圆族 $u^{2} + v^{2} = e^{-2c_{1}}$.

7. 映射 $w = z^2$ 把上半个圆域 $|z| < R$, $\mathrm{Im}(z) > 0$ 映射成什么区域？

8. 下列区域在指定的映射下共形映射成什么区域？

   (1) $\mathrm{Re}(z)>0$, $w=\mathrm{iz}+\mathrm{i}$;

   (2) $\mathrm{Im}(z)>0, w=(1+\mathrm{i})z$;

   (3) $0 < \mathrm{Im}(z) < \frac{1}{2}, w = \frac{1}{z};$

   (4) $\mathrm{Re}(z)>1$, $\mathrm{Im}(z)>0$, $w=\frac{1}{z}$;

   (5) $\mathrm{Re}(z)>0,0<\mathrm{Im}(z)<1,w=\frac{\mathrm{i}}{z}$

9. 如果分式线性映射 $w = \frac{az + b}{cz + d}$ 将上半平面 $\mathrm{Im}(z) > 0$ 共形映射成下半平面 $\mathrm{Im}(w) < 0$，那么它的系数应满足什么条件？

10. 如果分式线性映射 $w=\frac{az+b}{cz+d}$ 将 z 平面上的直线共形映射成 w 平面上的单位圆周，那么它的系数应满足什么条件？

11. 试求将 $|z|<1$ 共形映射成 $|w-1|<1$ 的分式线性映射.

12. 设 $w = e^{i\varphi} \frac{z - \alpha}{1 - \bar{\alpha}z}$，试证： $\varphi = \arg w'(\alpha)$.

13. 求把上半平面 $\mathrm{Im}(z)>0$ 共形映射成单位圆域 $|w|<1$ 的分式线性映射 $w=f(z)$，并满足条件：

   (1) $f(i) = 0, f(-1) = 1;$

   (2) $f(i) = 0$, $\arg f'(i) = 0$;

   (3) $f(1) = 1, f(i) = \frac{1}{\sqrt{5}}$.

14. 求把单位圆内部共形映射成单位圆内部的分式线性映射，并满足条件：

   (1) $f\left(\frac{1}{2}\right)=0, f(-1)=1;$

   (2) $f\left(\frac{1}{2}\right)=0, \arg f'\left(\frac{1}{2}\right)=0;$

   (3) $f\left(\frac{1}{2}\right)=0, \arg f'\left(\frac{1}{2}\right)=\frac{\pi}{2};$

   (4) $f(a)=a, \arg f'(a)=\varphi.$

15. 把点 $z=1, i, -i$ 分别映射成点 w=1,0,-1 的分式线性映射把单位圆域 $\left|z\right|<1$ 共形映射成什么区域？并求出这个映射.

16. 求出一个把右半平面 $\mathrm{Re}(z)>0$ 共形映射成单位圆域 $|w|<1$ 的映射.

17. 将交角为 $\frac{\pi}{n}$ (n>1 为正整数)、交点为 a 与 b 的两个圆弧所构成的区域映为上半平面的共形映射应具有怎样的形式？

18. 证明: 分式线性映射 $w = -\frac{z+1}{z-1}$ 能将上半单位圆周 $|z| = 1$, $\mathrm{Im}(z) > 0$ 共形映射为 w 平面上的第一象限.

19. 证明：指数函数 $w = e^z$ 能将 $z$ 平面上宽度为 $a$ 的左半水平带形域共形映射为 $w$ 平面上中心角为 $a$ 的圆扇形域： $|w| < 1$， $0 < \arg w < a$，右半水平带形域共形映射为区域： $|w| > 1$， $0 < \arg w < a$。

20. 把下列各图中阴影部分所示（边界为直线段或圆弧）的区域共形映射成上半平面，求出实现各映射的任一个函数：

   (1)

   (2)

   <div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//9163a1c6-fb7f-4dea-ba51-13d2306b4f71/markdown_2/imgs/img_in_image_box_35_1002_252_1172.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A23Z%2F-1%2F%2Fc7e7770c788717f74b41d7ff8e1991011d49129a7a641199b6bfc80440dc2e58"/></div>

   $$
   Im(z)>1,\mid z\mid<2
   $$

   <div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//9163a1c6-fb7f-4dea-ba51-13d2306b4f71/markdown_2/imgs/img_in_image_box_440_974_658_1174.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A23Z%2F-1%2F%2F1c2fdcba0ed47aa9d412b91ba9f4383ffb72036e86c53f6bd18e8b04689806c1"/></div>

   $$
   z\mid>2,|z-\sqrt{2}|<\sqrt{2}
   $$

   (3)

   (4)

   <div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//19517035-1f42-4a10-8f07-81338d281522/markdown_0/imgs/img_in_image_box_64_207_236_377.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A21Z%2F-1%2F%2Fc207fe0dfef1ae4416c64e96e70f2f809516e322820041371998939fef4e890b"/></div>

   $$
   \left|z\right|<2,0<\arg z<\frac{\pi}{4}
   $$

   <div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//19517035-1f42-4a10-8f07-81338d281522/markdown_0/imgs/img_in_image_box_413_121_653_373.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A21Z%2F-1%2F%2F26125a3cd3b6e6d55570aef9195a1b26f409cc5aa606a82b59e5920522935f46"/></div>

   (5) $z\mid>2,0<\arg z<\frac{3\pi}{2}$

   <div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//19517035-1f42-4a10-8f07-81338d281522/markdown_0/imgs/img_in_image_box_62_550_272_721.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A21Z%2F-1%2F%2Fb4a6be23712333b51347fa6a2e7687338c747d8a0f091204c4ea62573140f293"/></div>

   沿连接点 z=0 和 z=ai 的线段有割痕的上半平面

   <div style="text-align:center">(6)</div>

   <div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//19517035-1f42-4a10-8f07-81338d281522/markdown_0/imgs/img_in_image_box_498_521_703_722.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A21Z%2F-1%2F%2Fb707e6de9518210f693610f536b22807fb8272b1124182443832341134ff5671"/></div>

   <div style="text-align:center">|z|<2, |z-1|>1</div>

   (7)

   <div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//19517035-1f42-4a10-8f07-81338d281522/markdown_0/imgs/img_in_image_box_68_889_251_1044.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A21Z%2F-1%2F%2F431b5468376755b680d46ffb3f2754568ba3aebd3f17d07a0cbc366671341343"/></div>

   <div style="text-align:center"> $a < \mathrm{Re}(z) < b$</div>

   <div style="text-align:center">(8)</div>

   <div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//19517035-1f42-4a10-8f07-81338d281522/markdown_0/imgs/img_in_image_box_508_905_731_1052.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A21Z%2F-1%2F%2F55c4db5ac27d5916f0063c70c0493bd76852e5fcc25256095c5ce5f4db1e0ee2"/></div>

   <div style="text-align:center">Re(z) > 0, 0 < Im(z) < a</div>

