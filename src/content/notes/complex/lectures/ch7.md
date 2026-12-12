---
title: "第七章 解析函数在科技中的应用选讲"
slug: "complex/lectures/ch7"
description: "在本书的引言中已经指出，复变函数在自然科学和工程技术中有广泛的应用。本章，我们选择几个比较简单但很重要的应用例子（包括：解析函数在平面向量场中的应用，辐角原理及其在判断函数方程根的分布与现代控制理论中的应用，共形映射在航空动力学中的应用），供有关院校和专业选学，以满足学习某些后继…"
publishDate: "2026-11-27"
createdAt: "2026-11-27T00:00:00Z"
tags: ["math","complex-analysis","textbook","complex"]
series: ["Complex","复变函数"]
---

# 第七章 解析函数在科技中的应用选讲

在本书的引言中已经指出，复变函数在自然科学和工程技术中有广泛的应用。本章，我们选择几个比较简单但很重要的应用例子（包括：解析函数在平面向量场中的应用，辐角原理及其在判断函数方程根的分布与现代控制理论中的应用，共形映射在航空动力学中的应用），供有关院校和专业选学，以满足学习某些后继课程的需要，培养学生分析解决实际问题的能力。

## 第一节 解析函数在平面向量场中的应用

由于解析函数的发展与流体力学有密切的联系，而且流体力学中的许多概念、术语比较直观，所以本节中多从流体力学出发来讲解，然后再将它推广到具有其他物理背景的向量场，例如静电场等。下面首先说明平面向量场的概念。

在第一章中，我们曾经指出，能用复变函数表示平面向量场。今后所讨论的平面向量场是指定常的或稳定的平面向量场。就是说，一方面，该向量场中的所有向量都与时间无关，不随时间而变；另一方面，该向量场中的所有向量都平行于某一个平面S，并且在垂直于S的任一直线上的所有点处的向量都是相等的。显然，这种向量场在所有平行于S的平面内的分布情况是完全相同的。因此，它可以用一个位于平行于S的平面 $S_{0}$中的向量场来表示（图7.1）。

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//19517035-1f42-4a10-8f07-81338d281522/markdown_1/imgs/img_in_image_box_555_710_817_940.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A22Z%2F-1%2F%2Ff2c1363be4f180f415a356759e0e86a790d9fdca36f01f064a31019c81e7b6a4"/></div>

<div style="text-align:center">图7.1</div>

> **注意**　今后若说到平面向量场 $S_{0}$ 中的一点，应理解为该向量场中过此点且与 $S_{0}$ 垂直的一条无限长的直线；说到 $S_{0}$ 中的一条曲线 C，应理解为一个以 C 为准线且垂直于 $S_{0}$ 的柱面；说到 $S_{0}$ 中的一个区域 D，应理解为以 D 为底面且垂直于 $S_{0}$ 的一个柱体。

我们将平面 $S_{0}$

取作z平面，于是该向量场中的每个向量便可用复数来表示，而平面向量场

$$
A=A_{x}(x,y)i+A_{y}(x,y)j,(x,y)\in D
$$

便可用复变函数

$$
A=A(z)=A_{x}(x,y)+\mathrm{i}A_{y}(x,y),z=x+\mathrm{i}y\in D
$$

来表示.反之,任一已知复变函数 $w = u(x, y) + iv(x, y)$ 也可对应于一个平面向量场 $A = u(x, y)i + v(x, y)j$.

平面向量场与复变函数的这种密切关系不但说明了复变函数具有明确的物理意义，而且使我们可以利用复变函数的方法来解决平面向量场的某些问题。

### 1.1 平面流速场的流量和环量

考察由不可压缩的(即流体的密度是一个常数,不妨设为1)定常的理想流体形成的一个平面流速场

$$
v(z)=v_{x}(x,y)i+v_{y}(x,y)j,(x,y)\in D,
$$

其中 $v_{x}(x,y)$ 和 $v_{y}(x,y)$ 分别是 $v(z)$ 的水平和铅垂分速度，并且假定它们都是连续函数，而 D 为复平面上的一个区域.

设 C 为 D 内以 A 为起点、B 为终点的一条光滑有向曲线。在流体力学中，经常需要计算流体通过曲线 C 的一侧流向另一侧的流量，即单位时间内通过曲线 C 的流体的质量。按照上面的约定，通过曲线 C 的流体质量实际上等于以 C 为准线的柱面夹于 z 平面和与 z 平面距离为 1 的另一平行平面间的流体层，即柱体的质量。为求流量 $N_{c}$，先求通过弧微元（弧微分）ds 的流量微元 $\mathrm{d}N_{c}$。设 n 为 ds 的单位法向量，指向 C 的右侧，则

$$
\mathrm{d}N_{c}=v_{n}\mathrm{d}s,
$$

其中 $v_{n}$ 为 v 沿 n 的分量，即 v 在 n 上的投影（图 7.2），ds 为切向量 $\mathrm{d}z = \mathrm{d}x + \mathrm{d}y$ 的长 $^{①}$. 当 v 与 n 的夹角为锐角时，流量为正；夹角为钝角时，流量为负.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//19517035-1f42-4a10-8f07-81338d281522/markdown_2/imgs/img_in_image_box_550_642_801_844.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A22Z%2F-1%2F%2Fc8b6a142be5d2cc8c5459236a75d0bf9ee21eb7a72298322d2c0903507860905"/></div>

<div style="text-align:center">图7.2</div>

令

$$
\tau=\frac{\mathrm{d}x}{\mathrm{d}s}+\mathrm{i}\frac{\mathrm{d}y}{\mathrm{d}s},
$$

由于 $\left|\tau\right|^{2}=\left(\frac{\mathrm{d}x}{\mathrm{d}s}\right)^{2}+\left(\frac{\mathrm{d}y}{\mathrm{d}s}\right)^{2}=1$，所以它表示C沿正向的单位切向量。从而n可由 $\tau$顺时针旋转 $\frac{\pi}{2}$得到，即

$$
n=\mathrm{e}^{-\frac{x}{2i}}\tau=-\mathrm{i}\tau=\frac{\mathrm{d}y}{\mathrm{d}s}-\mathrm{i}\frac{\mathrm{d}x}{\mathrm{d}s}.
$$

故流量微元为

$$
\mathrm{d}N_{c}=v\cdot n\mathrm{d}s=\left[v_{x}(x,y)\frac{\mathrm{d}y}{\mathrm{d}s}-v_{y}(x,y)\frac{\mathrm{d}x}{\mathrm{d}s}\right]\mathrm{d}s,
$$

通过曲线 C 的流量为

$$
\begin{aligned}N_{C}&=\int_{C}\left(v_{x}(x,y)\frac{\mathrm{d}y}{\mathrm{d}s}-v_{y}(x,y)\frac{\mathrm{d}x}{\mathrm{d}s}\right)\mathrm{d}s\\&=\int_{C}-v_{y}(x,y)\mathrm{d}x+v_{x}(x,y)\mathrm{d}y.\end{aligned}
$$

在流体力学中的另一个重要概念是流速的环量，即流体在单位时间内沿曲线C流动的流量，它刻画了流速场 $v(z)$绕C旋转趋势的大小。设 $v_{\tau}$表示流体沿C的切线方向的分速度，则 $v_{\tau}=v(z)\cdot\tau$。用与求流量类似的方法可得，流体沿曲线C的环量为

$$
\begin{aligned}\varGamma_{C}&=\int_{C}\left[v_{x}(x,y)\frac{\mathrm{d}x}{\mathrm{d}s}+v_{y}(x,y)\frac{\mathrm{d}y}{\mathrm{d}s}\right]\mathrm{d}s\\&=\int_{C}v_{x}(x,y)\mathrm{d}x+v_{y}(x,y)\mathrm{d}y.\end{aligned}
$$

这样，我们就可以利用复变函数的积分统一表示环量和流量如下：

$$
\begin{aligned}\varGamma_{c}+\mathrm{i}N_{c}&=\int_{C}v_{x}(x,y)\mathrm{d}x+v_{y}(x,y)\mathrm{d}y+\\&\quad\mathrm{i}\int_{C}-v_{y}(x,y)\mathrm{d}x+v_{x}(x,y)\mathrm{d}y\\&=\int_{C}\left[v_{x}(x,y)-\mathrm{i}v_{y}(x,y)\right](\mathrm{d}x+\mathrm{i}\mathrm{d}y),\end{aligned}
$$

即

$$
\Gamma_{c}+\mathrm{i}N_{c}=\int_{c}\overline{{v(z)}}\mathrm{d}z, \tag{7.1.1}
$$

称之为流速场 $v(z)$沿曲线C的环流量，其中 $v(z)$称为该向量场的复速度。这样，就将求流量和环量的问题统一地归结为求复速度沿曲线C的积分问题，比在高等数学中分别用两个第二型线积分来计算要简单得多。

### 1.2 平面流速场的复势函数

设 $v(z)=v_{x}(x,y)+\mathrm{i}v_{y}(x,y)$ 是由不可压缩理想流体在单连通域 B 内形成的一个流速场, $v_{x}(x,y)$与 $v_{y}(x,y)$在B内连续，C为B内的任一光滑有向的简单闭曲线.如果该场是无源场，就是说，穿过C流入C内的流体流量恰好等于穿过C流出C的流体流量，即

$$
\begin{aligned}N_{c}=\oint_{C}-v_{y}(x,y)\mathrm{d}x+v_{x}(x,y)\mathrm{d}y=0.\end{aligned}
$$

如果该场又是无旋场，就是说，对于 B 内任一光滑有向的简单闭曲线 C，刻画该流速场绕 C 旋转趋势的环量也为零，即

$$
\Gamma_{c}=\oint_{C}v_{x}(x,y)\mathrm{d}x+v_{y}(x,y)\mathrm{d}y=0.
$$

从而易见，若该流速场在 B 内是无源无旋的，则必有 $\oint_{C}\overline{v(z)}\,\mathrm{d}z=0$，反之亦成立。因此，流体在 B 内作无源无旋流动的充分必要条件是：对于 B 内的任一光滑有向的简单闭曲线 C，均有 $\oint_{C}\overline{v(z)}\,\mathrm{d}z=0$。

根据莫雷拉定理(第三章定理3.14)，我们得到下面一个重要结论：

复速度 $v(z)$在单连通域B内解析是刻画流速场 $v(z)$无源无旋的特征性质.

**定义 7.1**　若函数 $f(z)$ 在单连通域 B 内满足条件 $f'(z) = \overline{v(z)}$，则称 $f(z)$ 为该平面流速场的复势函数，简称复势.

由上述讨论可知，对于无源无旋的平面流速场，复速度 $v(z)$必为解析函数，且其复势总是存在的，并可由下式唯一确定：

$$
f(z)=\int_{z_{0}}^{z}\overline{v(z)}\mathrm{d}z,
$$

其中 $z_{0}, z \in B$. 当 B 为单连通域时, $f(z)$ 为单值解析函数.

若 $f(z)=\varphi(x,y)+\mathrm{i}\psi(x,y)$ 为某一平面流速场的复势，则称其实部 $\varphi(x,y)$ 为该流速场的势函数（或位函数），称等值线 $\varphi(x,y)=c_{1}$ 为该流速场的等势线（或等位线）；称其虚部 $\psi(x,y)$ 为该流速场的流函数，称等值线 $\psi(x,y)=c_{2}$ 为该流速场的流线。

由于

$$
\varphi_{x}(x,y)+\mathrm{i}\psi_{x}(x,y)=f^{\prime}(z)=\overline{v(z)}=v_{x}(x,y)-\mathrm{i}v_{y}(x,y)
$$

并且 $f(z)$是解析函数，满足C-R方程，所以 $v_{x}=\varphi_{x}=\psi_{y}, v_{y}=-\psi_{x}=\varphi_{y}$。又因为在等值线 $\psi(x,y)=c_{2}$上，我们有 $\mathrm{d}\psi(x,y)=-v_{y}\mathrm{d}x+v_{x}\mathrm{d}y=0$，从而有 $\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{v_{y}}{v_{x}}$。此式说明，在该等值线上每一点处流体的速度方向恰好与该点处等值线的切线方向相同，这正是流线的物理意义，因此称等值线 $\psi(x,y)=c_{2}$ 为流线。用类似的推理可知，等值线 $\varphi(x,y)=c_{1}$ 上每点处流体的速度方向与该点处等值线的法线方向相同，因此称等值线 $\varphi(x,y)=c_{1}$ 为等势线（或等位线）。

根据第二章的例2.7，流速场的流线与等势线在流速不为零的点处是互为正交的.

上面我们已经指出，对于单连通域 B 内的一个无源无旋的平面流速场，总存在一个解析函数——该场的复势 $f(z) = \varphi(x, y) + \mathrm{i}\psi(x, y)$——与它相对应。反之，如果在某一区域（不管是否单连通）内给定一个解析函数 $w = f(z)$，那么就有一个以它为复势的平面流速场 $v = f'(z)$ 与它相对应。由此，立即可以写出该场的流函数和势函数，得到流线和等势线方程，画出流线与等势线，描绘出该场的流动图像。并且，在流速不为零的点处，流线与等势线构成正交曲线网。

因此，利用解析函数（复势）可以统一研究平面流速场的流函数和势函数，求出流线和等势线，了解流速场的流动概况，克服了在高等数学中利用实变（向量）函数对流函数与势函数孤立地进行研究的缺点，而且计算也比较简便。

**例 7.1**　设一平面流速场的复势为 $f(z)=az$ (a>0 为实常数)，试求该场的速度、流函数和势函数，并画出流动图像.

解 场中任一点的速度 $v = f'(z) = a > 0$，方向指向实轴正向；流函数 $\psi(x, y) = ay$，流线是水平直线族 $y = c_1$；势函数 $\varphi(x, y) = ax$，等势线是铅垂直线族 $x = c_2$。该场的流动图像如图7.3所示（其中实线表示流线，虚线表示等势线），它刻画了流体以等速度 $a$ 从左向右流动的情况。

**例 7.2**　设一平面流速场的复势为 $f(z) = z^{c}$，试求该场的流线、等势线和速度，并画出流动图像.

解 该场的势函数与流函数分别为

$$
\varphi\left(x,y\right)=x^{2}-y^{2},\quad\psi\left(x,y\right)=2xy,
$$

所以流线 $xy = c_1$ 与等势线 $x^2 - y^2 = c_2$ 为相互正交的等轴双曲线（图 7.4）. 它的速度函数为 $v(z) = \overline{f'(z)} = 2\overline{z}$.

**例 7.3**　设一平面定常流速场中仅有单个孤立的源点（即通过以该点为中心任意小的圆周 C 的流量 $N_{c} \neq 0$ 的点），试求该流速场的复势，并画出该场的流动图像.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//ed4826cd-be4d-482d-8d5d-1bbbec0cfcbf/markdown_0/imgs/img_in_image_box_110_89_347_306.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A20Z%2F-1%2F%2F5f081f6565be8b01f948e39d5bbd30b660f668de9ed5ab611e3f7bf7655b5ed3"/></div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//ed4826cd-be4d-482d-8d5d-1bbbec0cfcbf/markdown_0/imgs/img_in_image_box_464_34_741_306.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A21Z%2F-1%2F%2F3266508d2244864f902181d5be3a37caf70825801bce19f3f1c9bc1cf63d27f2"/></div>

<div style="text-align:center">图7.3</div>

<div style="text-align:center">图 7.4</div>

解 不妨设流速场 v 内只有一个位于坐标原点的源点，其余各点既无源又无旋，并在无穷远处流体保持静止状态。由该场的对称性容易看出，场内某点 $z \neq 0$ 处的流速向量 v 具有如下形式：

$$
v=g(r)r^{\circ},
$$

其中 $r=|z|$ 是 z 到原点的距离， $r^{\circ}$ 是指向点 z 的向径上的单位向量，可用复数表示为 $\frac{z}{|z|}$， $g(r)$ 是一个待定函数.

由于流体是不可压缩的，所以流经任一以原点为中心的圆环域 $r_{1}<|z|<r_{2}$ 内流体不可能积蓄，从而通过圆周 $|z|=r_{1}$ 与 $|z|=r_{2}$ 的流量应当相等。因为流过圆周 $|z|=r$ 的流量为

$$
\begin{array}{r}{N_{c}=\oint_{\vert z\vert=r}v\cdot r^{\circ}\mathrm{d}s=\oint_{\vert z\vert=r}g(r)r^{\circ}\cdot r^{\circ}\mathrm{d}s=2\pi\vert z\vert g(\vert z\vert),}\end{array}
$$

所以，它是一个与 r 无关的常数（称为源点的强度）。从而得

$$
g(\left|z\right|)=\frac{N_{c}}{2\pi\left|z\right|},
$$

故流速可表示为

$$
v=\frac{N_{c}}{2\pi\left|z\right|}\cdot\frac{z}{\left|z\right|}=\frac{N_{c}}{2\pi}\cdot\frac{1}{\overline{z}}. \tag{7.1.2}
$$

显然，它符合“在无穷远处流体保持静止状态”的要求。由上式可知，复势函数 $f(z)$的导数（复速度）为

$$
f^{\prime}(z)=\overline{v(z)}=\frac{N_{c}}{2\pi z},
$$

根据对数函数的导数公式可知，所求复势函数为

$$
f(z)=\frac{N_{c}}{2\pi}\mathrm{Ln}z+c, \tag{7.1.3}
$$

其中 $c=c_{1}+ic_{2}$ 为复常数。将实部与虚部分开，就分别得到势函数和流函数为

$$
\varphi(x,y)=\frac{N_{c}}{2\pi}\mathrm{Ln}\left|z\right|+c_{1},\quad\psi(x,y)=\frac{N_{c}}{2\pi}\mathrm{Arg}z+c_{2}.
$$

该场的流动图像如图7.5所示，其中实线表示流线，虚线表示等势线。易见，z=0为复速度的一级极点。

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//ed4826cd-be4d-482d-8d5d-1bbbec0cfcbf/markdown_1/imgs/img_in_image_box_165_376_406_627.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A21Z%2F-1%2F%2Fafd1194c97359a19b3c22fe8b270ed040f13dd54116575c3d2a3e5a4eb586187"/></div>

<div style="text-align:center">(a)</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//ed4826cd-be4d-482d-8d5d-1bbbec0cfcbf/markdown_1/imgs/img_in_image_box_425_377_696_630.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A21Z%2F-1%2F%2F68ba8f67bc9e76573d48e0665fda973bdbf07aa215734f4495461c5fbaededda"/></div>

<div style="text-align:center">（b）</div>

<div style="text-align:center">图7.5</div>

**例 7.4**　设一平面流速场的复势 $f(z)=\frac{1}{z}$，试讨论该场的流动情况.

解 显然，该场的势函数与流函数分别为：

$$
\varphi\left(x,y\right)=\frac{x}{x^{2}+y^{2}},\quad\psi\left(x,y\right)=\frac{-y}{x^{2}+y^{2}},
$$

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//ed4826cd-be4d-482d-8d5d-1bbbec0cfcbf/markdown_1/imgs/img_in_image_box_554_716_814_948.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A21Z%2F-1%2F%2Feb3ae593decd82f0e1854b740ffde7482ebe92cb88c42d6c47a9b5bba93b89d7"/></div>

<div style="text-align:center">图7.6</div>

所以等势线和流线都是经过原点且互相正交的圆周（图7.6）.

设 C 为不经过原点但包围原点的任一光滑有向的简单闭曲线，则环流量

$$
\Gamma_{c}+\mathrm{i}N_{c}=\oint_{C}f^{\prime}(z)\mathrm{d}z=-\oint_{C}\frac{1}{z^{2}}\mathrm{d}z=0,
$$

这就表明该平面流速场在 $0 < |z| < +\infty$ 内是无源无旋的，且 z=0 是 $f(z) = \frac{1}{z}$ 的一级极点。对于这种流动，可以想象为在原点 z=0 处有足够多的流体以无穷大的速度流出，

同时又以无穷大的速度流入（被漏掉），通常称该点为偶极子或重源，它是强度相同的一个源（或正源）与一个汇（或负源）无限接近时的极限情形。

### 1.3 平面静电场的复势函数

设 B 为复平面内的一个单连通域，考察 B 内没有其他带电体的平面静电场

$$
E=E_{x}(x,y)i+E_{y}(x,y)j,\quad(x,y)\in B,
$$

其中电场强度 E 的两个分量 $E_{x}, E_{y}$ 在 B 中连续.

在大学物理中已经讲过，若 C 为 B 内一条有向的光滑曲线，n 为它在点 $(x,y)$ 处的单位法向量， $\tau$ 为单位切向量，则通过 C 的电通量为

$$
\int_{C}E\cdot n\mathrm{d}s=\int_{C}-E_{y}(x,y)\mathrm{d}x+E_{x}(x,y)\mathrm{d}y.
$$

而通过 C 的电流环量（其物理意义是单位正电荷沿曲线 C 移动时电场力所作的功）为

$$
\int_{C}E\cdot \tau\mathrm{d}s=\int_{C}E_{x}(x,y)\mathrm{d}x+E_{y}(x,y)\mathrm{d}y.
$$

若对 B 内的任一光滑有向的简单闭曲线 C，电通量为零，即

$$
\oint_{C}\mathrm{~-~}E_{_{y}}(x,y)\mathrm{d}x\mathrm{~+~}E_{_{x}}(x,y)\mathrm{d}y=0,
$$

则称该场为无源场，类似地，若对 B 内任一光滑有向的简单闭曲线 C 的电流环量为零，即

$$
\oint_{C}E_{x}(x,y)\mathrm{d}x+E_{y}(x,y)\mathrm{d}y=0,
$$

则称该场为无旋场。如果将由上述平面静电场 $E$ 的向量形式改写成复变函数形式 $E(z) = E_x(x, y) + \mathrm{i}E_y(x, y)$，那么类似于平面流速场，不难证明：该场是无源无旋的充要条件为 $\oint_C \overline{E(z)} \, \mathrm{d}z = 0$。

根据莫雷拉定理易知，平面电场 $E(z)$ 是无源无旋的充要条件为函数 $E(z)$ 在单连通域 B 内解析。同平面流速场类似，若函数 $f(z)$ 在 B 内满足 $f'(z) = \overline{E(z)}$，则称 $f(z)$ 为平面电场的复势或复电位。因此，对于无源无旋的平面静电场， $\overline{E(z)}$ 在 B 内是解析函数，该场的复势 $f(z)$ 由

$$
f(z)=\int_{z_{0}}^{z}\overline{E(z)}\mathrm{d}z
$$

唯一确定，其中 $z_{0}, z \in B$.

若假设复势 $f(z) = \varphi(x, y) + i\psi(x, y)$，则用与平面流速场类似的方法可以说明 $f(z)$ 的实部 $\varphi(x, y)$ 为电位函数（相当于流速场的势函数），而虚部为 $\psi(x, y)$ 为电通量函数（相当于流速场的流函数），但**在电场中通常将电通量函数 $\psi(x, y)$ 和电位函数 $\varphi(x, y)$ 分别作为解析函数 f(z) 的实部和虚部来进行研究，并称它为电场的复势（或复电位）**. 这样，电场强度可用复势表示为 $E = -i f'(z)$，可见静电场的复势与流速场的复势相差一个因子 -i，这是电工学中的习惯用法，务请读者注意.

如果知道一个电场的复势，那么就可以利用解析函数通过对其实部和虚部的统一研究，求得电场的电通量和电位函数，并将它们联系起来，画出电力线和等位线所构成的正交曲线网，了解电场的分布情况，避免了对电通量和电位分别孤立研究，手续复杂、无规律可循的缺点。但是，要找出这样的解析函数（复电位）是很困难的。因此在工程科学中，一般不是先根据电场求这样的解析函数，而是反过来，先讨论一些比较简单的解析函数所表示的电场的分布图形，再由这些图形推出带电导体的大体（近似）形状。通过对电场图形和解析函数间关系的逐步积累，推出新电场的复电位函数（实际上，在工程流体力学中类似）。

**例 7.5**　求由解析函数 $f(z) = z^{\frac{1}{2}}$ 所表示的电场.

解 设 $f(z) = \varphi + \mathrm{i}\psi$，则

$$
\left(\varphi+\mathrm{i}\psi\right)^{2}=z=x+\mathrm{i}y,
$$

从而有 $\varphi^{2}-\psi^{2}=x,2\varphi\psi=y$. 由这两个等式不难解得

$$
y^{2}=4\varphi^{2}(\varphi^{2}-x)\quad \text{或} \quad y^{2}=4\psi^{2}(\psi^{2}+x).
$$

令 $\varphi = c_{1}(c_{1}$ 为实常数 $)$ ，得该电场的电力线方程为

$$
y^{2}=4c_{1}^{2}(c_{1}^{2}-x),
$$

记 $a=c_{1}^{2}, p=2c_{1}^{2}$，则电力线方程为 $y^{2}=2p(a-x)$，它是一族抛物线.

再令 $\psi = c_{2}(c_{2}$ 为实常数 $)$ ，得等位线方程为

$$
y^{2}=4c_{2}^{2}(c_{2}^{2}+x),
$$

它也是一族抛物线 $y^{2}=2q(x+b)(b=c_{2}^{2},q=2c_{2}^{2})$.

所以，该电场的图形为电力线与等位线所构成的正交曲线网（图7.7），是由图中所示的带电细棒产生的.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//5ee33e6e-2ace-4ab3-b6df-2771a3eedd1c/markdown_0/imgs/img_in_image_box_552_931_807_1133.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A30Z%2F-1%2F%2F8d56c75d5799c0ee5dc2f9a239495fad3e439bead23e3fcf990ade07e96e90ca"/></div>

<div style="text-align:center">图 7.7</div>

## 第二节 辐角原理及其应用

在第五章中我们已经看到，留数理论不但给出了计算沿封闭曲线积分的统一方法，而且也为计算实积分（包括某些反常积分）提供了一种有效方法。本节讨论留数理论的另一个应用，就是用辐角原理去判断函数方程 $f(z)=0$的根的个数与分布。这不但是一个重要的数学问题，而且在现代控制理论中，研究被控系统的稳定性有重要的应用价值。

### 2.1 对数留数

设 C 为复平面上一条分段光滑的正向简单闭曲线, $f(z)$ 在 C 的内部除有限多个极点外处处解析, 在 C 上解析且不为零, 则称形如

$$
\frac{1}{2\pi\mathrm{i}}\oint_{c}\frac{f^{\prime}(z)}{f(z)}\mathrm{d}z
$$

的积分为 $f(z)$关于曲线C的对数函数.之所以称为 $f(z)$的对数函数,是因为按照留数定理,该积分的值等于函数 $f(z)$对数的导数 $\frac{f'(z)}{f(z)}$在位于C内孤立奇点处留数的代数和.

显然，函数 $f(z)$的零点与孤立奇点都可能是 $\frac{f'(z)}{f(z)}$的孤立奇点。事实上，设a为 $f(z)$的n级零点，则在a的邻域 $\left|z-a\right|<\delta$内，有

$$
f(z)=\left(z-a\right)^{n}\varphi(z),
$$

其中 $\varphi(z)$ 在该邻域内解析，且 $\varphi(a) \neq 0$。从而，在该邻域内 $\varphi(z) \neq 0$（因为解析函数的零点是孤立的），且

$$
f^{\prime}(z)=n(z-a)^{n-1}\varphi(z)+(z-a)^{n}\varphi^{\prime}(z).
$$

故在 $a$ 的去心邻域 $0 < |z - a| < \delta$ 内有

$$
\frac{f^{\prime}(z)}{f(z)}=\frac{n}{z-a}+\frac{\varphi^{\prime}(z)}{\varphi(z)}.
$$

由于在 $\left|z-a\right|<\delta$ 内 $\varphi(z)$ 解析，因而 $\varphi'(z)$ 也解析，并且 $\varphi(z)\neq0$，所以 $\frac{\varphi'(z)}{\varphi(z)}$ 在该邻域内解析。从而 z=a 是 $\frac{f'(z)}{f(z)}$ 的一级极点，且 $\mathrm{Res}\left[\frac{f'(z)}{f(z)},a\right]=n$。

类似地，若 b 为 $f(z)$ 的 m 级极点，则在 b 的去心邻域 $0<|z-b|<\delta$ 内，有

$$
f(z)=\frac{1}{\left(z-b\right)^{m}}\psi\left(z\right),
$$

其中 $\psi(z)$ 在 $\left|z-b\right|<\delta$ 内解析，且 $\psi(b)\neq0$，从而在该邻域内 $\psi(z)\neq0$。由此易得

$$
f^{\prime}\left(z\right)=-m\left(z-b\right)^{-m-1}\psi\left(z\right)+\left(z-b\right)^{-m}\psi^{\prime}\left(z\right),
$$

所以在 $0 < |z - b| < \delta$ 内，有

$$
\frac{f^{\prime}(z)}{f(z)}=\frac{-m}{z-b}+\frac{\psi^{\prime}(z)}{\psi(z)}.
$$

由于在 $\left|z-b\right|<\tilde{\delta}$内 $\psi(z)$解析，因而 $\psi'(z)$也解析，且 $\psi(z)\neq0$，故 $\frac{\psi'(z)}{\psi(z)}$是该邻域内的解析函数。从而知z=b是 $\frac{f'(z)}{f(z)}$的一级极点，并且 $\mathrm{Res}\left[\frac{f'(z)}{f(z)},b\right]=-m$。

综上所述可得下述引理：

引理 若 a 与 b 分别是 $f(z)$ 的 n 级零点和 m 级极点，则 a 与 b 都是 $\frac{f'(z)}{f(z)}$ 的一级极点，并且

$$
\mathrm{R e s}\left[\frac{f^{\prime}(z)}{f(z)},a\right]=n,\quad\mathrm{R e s}\left[\frac{f^{\prime}(z)}{f(z)},b\right]=-m.
$$

利用这个引理，不难证明关于对数留数的一个重要定理.

**定理 7.1**　设 C 是一条分段光滑的正向简单闭曲线，若 $f(z)$ 在 C 的内部除有限多个极点外处处解析，在 C 上解析且不为零，则

$$
\frac{1}{2\pi\mathrm{i}}\oint_{c}\frac{f^{\prime}(z)}{f(z)}\mathrm{d}z=N-P, \tag{7.2.1}
$$

其中 N 与 P 分别表示 $f(z)$ 在 C 内部零点与极点的总数，并且一个 n 级零点算作 n 个零点，一个 m 级极点算作 m 个极点.

证 设 $a_{k}(k=1,2,\cdots,p)$ 为 $f(z)$ 在 C 内部的 p 个不同的零点，其级数分别为 $n_{1}, n_{2}, \cdots, n_{p}$，而 $b_{j}(j=1,2,\cdots,q)$ 为 $f(z)$ 在 C 内部 q 个不同的极点，其级数分别为 $m_{1}, m_{2}, \cdots, m_{q}$，则由上述引理知， $\frac{f'(z)}{f(z)}$ 在 C 的内部和 C 上除一级极点 $a_{k}(k=1,2,\cdots,p)$ 与 $b_{j}(j=1,2,\cdots,q)$ 外均解析.

再由留数定理得

$$
\begin{aligned}\frac{1}{2\pi\mathrm{i}}\oint_{c}\frac{f^{\prime}(z)}{f(z)}\mathrm{d}z&=\sum_{k=1}^{p}\operatorname{Res}\biggl[\frac{f^{\prime}(z)}{f(z)},a_{k}\biggr]+\sum_{j=1}^{q}\operatorname{Res}\biggl[\frac{f^{\prime}(z)}{f(z)},b_{j}\biggr]\\&=\sum_{k=1}^{p}n_{k}+\sum_{j=1}^{q}\left(-m_{j}\right)=N-P.\end{aligned}
$$

**例 7.6**　求函数 $f(z)=\frac{1+z^2}{1-\cos 2\pi z}$ 关于圆周 $|z|=\pi$ 的对数函数.

解 解方程 $1+z^{2}=0$，得 $f(z)$ 的两个一级零点 $z=\pm i$，它们都在圆周 $|z|=\pi$ 的内部。令 $\varphi(z)=1-\cos 2\pi z$，解方程 $1-\cos 2\pi z=0$，不难得到 $\varphi(z)$ 的无穷多个零点 $z_{n}=n(n=0, \pm1, \pm2, \cdots)$。由于 $\varphi'(z)=2\pi\sin 2\pi z$， $\varphi''(z)=4\pi^{2}\cos 2\pi z$，所以 $\varphi'(n)=0$， $\varphi''(n)\neq0$。故这些零点都是 $\varphi(z)$ 的二级零点，从而是 $f(z)$ 的二级极点，其中 $z=0, \pm1, \pm2, \pm3$ 都在圆周 $|z|=\pi$ 的内部。由 (7.2.1) 式得知， $f(z)$ 关于圆周 $|z|=\pi$ 的对数函数

$$
\frac{1}{2\pi\mathrm{i}}\oint_{|z|=\pi}\frac{f^{\prime}(z)}{f(z)}\mathrm{d}z=2-7\times2=-\ 12.
$$

### 2.2 辐角原理与函数方程根的分布问题

对数留数(公式(7.2.1)的左端)有重要的几何意义.为了说明这一点,我们先考察函数 $w=f(z)$.作为映射,当点z沿C的正向在z平面上绕行一周时,对应的点w在w平面内就画出一条连续的封闭曲线 $\Gamma(C$的像曲线 $)$,它不一定是简单闭曲线,既可能包含原点w=0,也可能不包含该原点;既可能按正向绕行若干圈,也可能按负向绕行若干圈.由于 $f(z)$在C上不为零,故 $\Gamma$不经过原点(图7.8).

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//0d87112b-cd1f-4045-8a4e-63d7e1d4e9bb/markdown_0/imgs/img_in_image_box_185_804_394_995.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A30Z%2F-1%2F%2Fa6e08d1b11d967c5e5d6c61ab318e24ef1693fb5e0ece77e9247bf2da4119317"/></div>

<div style="text-align:center">(a)</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//0d87112b-cd1f-4045-8a4e-63d7e1d4e9bb/markdown_0/imgs/img_in_image_box_425_805_642_995.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A30Z%2F-1%2F%2F29f1f15a39625e4096108f78631d4bfe9b1da62217b4ddc04b82a18f9ec33817"/></div>

<div style="text-align:center">(b)</div>

<div style="text-align:center">图7.8</div>

日为

$$
\mathrm{d}L\mathrm{n}_{f}(z)=\frac{f^{\prime}(z)}{f(z)}\mathrm{d}z,
$$

$$
\begin{aligned}\frac{1}{2\pi\mathrm{i}}\oint_{c}\frac{f^{\prime}(z)}{f(z)}\mathrm{d}z&=\frac{1}{2\pi\mathrm{i}}\oint_{c}\mathrm{d}\mathrm{Ln}\;f(z)\\&=\frac{1}{2\pi\mathrm{i}}\Big[\oint_{c}\mathrm{d}\mathrm{ln}\left|f(z)\right|+\mathrm{i}\oint_{c}\mathrm{d}Arg f(z)\Big]\\&=\frac{1}{2\pi\mathrm{i}}\quad[ \text{当} z \text{沿} C \text{的正向绕行一周时} ,\mathrm{ln}\left|f(z)\right| \text{的} \end{aligned}
$$

改变量+iArg f(z)的改变量].

由于 $\ln|f(z)|$ 是单值函数，因此当 z 从 C 上某点 $z_0$ 出发沿 C 的正向绕行一周回到 $z_0$ 时， $\ln|f(z)|$ 的对应值也回到原来的值 $\ln|f(z_0)|$，所以上式右端方括号中第一项为零，但第二项（即 $\mathrm{iArg}f(z)$ 的改变量）的值可能不为零。当 z 从 $z_0$ 出发沿 C 的正向绕行一周回到 $z_0$ 时，若 z 的对应点 $w = f(z)$ 从 $w_0 = f(z_0)$ 出发沿不包含原点的 $\Gamma$ 回到 $w_0$，则此项的值也为零；当 $\Gamma$ 包含原点时，此项的值等于 $\pm2k\pi i$，其中 k 为 w 沿 $\Gamma$ 绕原点的圈数，而“ $\pm$”号的取法是沿 $\Gamma$ 的正向绕行取“+”号，沿负向绕行取“-”号。

由此可见，对数留数在几何上表示 C 在映射 $w = f(z)$ 下的像曲线 $\Gamma$ 绕原点的回转次数 k，它总是一个整数.

如果把z沿C的正向绕行一周对应的 $f(z)$辐角的改变量记作 $\Delta_{c}\operatorname{Arg}f(z)$，那么(7.2.1)式可以改写成

$$
N-P=\frac{1}{2\pi}\Delta_{c}\operatorname{Arg}f(z). \tag{7.2.2}
$$

当 $f(z)$在C的内部解析时，P=0，上式变为

$$
N=\frac{1}{2\pi}\Delta_{c}\operatorname{Arg}f(z). \tag{7.2.3}
$$

> **注**　若将定理7.1中的条件“f(z)在C上解析且不等于0”减弱为“f(z)在C上连续且不等于0”，则等式(7.2.2)与(7.2.3)均成立.事实上，取简单光滑闭曲线 $\widetilde{C}$含于C内，使 $\widetilde{C}$的内部包含C内部的所有零点与极点，则对 $\widetilde{C}$应用定理7.1，必有(7.2.1)式成立.取极限 $\widetilde{C}\to C$，由f(z)的连续性可知结论成立.

上述结果称为辐角原理，总结如下.

定理7.2(辐角原理) 在定理7.1的条件下， $f(z)$在C内部的零点个数与极点个数之差，等于当z沿C的正向绕行一周后 $f(z)$的辐角的改变量 $\Delta_{c}$. $\arg f(z)$除以 $2\pi$.

特别当 $f(z)$在C上及其内部解析，且在C上不为零时， $f(z)$在C内部的零点个数等于改变量$\Delta_{C}\operatorname{Arg}f(z)$ 除以 $2\pi$

因此，辐角原理为我们提供了计算解析函数 $f(z)$在C内部零点个数的公式(7.2.3).由此可用于讨论函数方程 $f(z)=0$的根在复平面上的分布问题.

**例 7.7**　设 n 次多项式

$$
P(z)=a_{0}z^{n}+a_{1}z^{n-1}+\cdots+a_{n-1}z+a_{n}\quad(a_{0}\neq0)
$$

在虚轴上没有零点，试证它的零点全部在左半平面 $\mathrm{Re} z < 0$ 内的充要条件为

$$
\Delta_{y\tau^{\infty}}\ne상한\arg P(iy)=n\pi,
$$

即当z沿虚轴自下而上从无穷远点趋向无穷远点时, $P(z)$绕原点转 $\frac{n}{2}$圈.

证 令 $C_{R}$ 是由 z 平面上右半圆周

$$
\Gamma_{_{R}}\colon z=R\mathrm{e}^{\mathrm{i}\theta}\left(-\frac{\pi}{2}\leqslant\theta\leqslant\frac{\pi}{2}\right)
$$

和虚轴上从Ri到-Ri的有向线段所构成的(图7.9).

易见， $P(z)$ 的零点全在左半平面的充要条件为：对于任意的 R 均有

$$
N=\frac{1}{2\pi}\Delta_{c_{*}^{*}}\arg P(z)=0,
$$

即

$$
\begin{aligned}0&=\lim_{R\to+\infty}\Delta_{C_{s}^{+}}\mathrm{Arg}P(z)\\&=\lim_{R\to+\infty}\Delta_{F_{s}^{+}}\mathrm{Arg}P(z)-\lim_{R\to+\infty}\Delta_{y_{1}-R\to R}\mathrm{Arg}P(\mathrm{i}y)\end{aligned} \tag{7.2.4}
$$

由于

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//0d87112b-cd1f-4045-8a4e-63d7e1d4e9bb/markdown_2/imgs/img_in_image_box_637_589_809_807.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A31Z%2F-1%2F%2F554740e315797f4d13cd94e8e8f5bf5ce684af181a0e29206d846e5d9fcbac5d"/></div>

$$
P(z)=a_{0}z^{n}\left[1+\varphi(z)\right],
$$

<div style="text-align:center">图7.9</div>

所以

$$
\begin{aligned}\Delta_{\Gamma_{x}^{-}}\mathrm{Arg}P(z)&=\Delta_{\Gamma_{x}^{-}}\mathrm{Arg}a_{0}z^{n}\left[1+\varphi(z)\right]\\&=\Delta_{\Gamma_{x}^{-}}\mathrm{Arg}a_{0}z^{n}+\Delta_{\Gamma_{x}^{-}}\mathrm{Arg}\left[1+\varphi(z)\right],\end{aligned}
$$

而其中

$$
\varphi(z)=\left|\frac{a_{1}z^{n-1}+\cdots+a_{n}}{a_{0}z^{n}}\right|\leqslant\left|\frac{a_{1}}{a_{0}}\right|\frac{1}{R}+\cdots+\left|\frac{a_{n}}{a_{0}}\right|\frac{1}{R^{n}}.
$$

当 $R \to +\infty$ 时，在 $\Gamma_{R}$ 上 $\varphi(z) \to 0$，从而得

$$
\lim_{R\to+\infty}\Delta_{r_{s}^{c}}\mathrm{Arg}\left[1+\varphi\left(z\right)\right]=0.
$$

又因为

$$
\Delta_{\Gamma_{s}^{*}}\mathrm{A r g}a_{0}z^{n}=\Delta_{\theta_{1}-\frac{\pi}{2}}\mathrm{Ar s}+\frac{\pi}{2}\mathrm{A r g}a_{0}R^{n}\mathrm{e}^{\mathrm{i}n\theta}=n\pi,
$$

由（7.2.4）式就得到我们所要证明的结论

$$
\Delta_{y,-\infty,\pi+\infty}\operatorname{A r g}P(\operatorname{i}y)=n\pi.
$$

例 7.7 中给出了一个有重要应用价值的结论。在现代控制理论中，为了研究某些被控系统或物理和技术装置的稳定性，常常归结为常系数线性微分方程

$$
a_{0}\frac{\mathrm{d}^{n}y}{\mathrm{d}t^{n}}+a_{1}\frac{\mathrm{d}^{n-1}y}{\mathrm{d}t^{n-1}}+\cdots+a_{n-1}\frac{\mathrm{d}y}{\mathrm{d}t}+a_{n}y=f(t)
$$

解的稳定性.在高等数学中已经讲过,为讨论这类微分方程的解是否稳定,只要求出其特征方程的特征根(也就是求出其特征多项式 $P(z)=a_{0}z^{n}+a_{1}z^{n-1}+\cdots+a_{n-1}z+a_{n}$ 的根),研究它们是否具有负实部(即是否全在左半平面),例7.7给出了便于判断的充分必要条件.

### 2.3 儒歇定理

利用辐角原理还可以得到一个便于判断函数零点分布的推论——儒歇(Rouché)定理,就是下面的定理 7.3 设 $f(z)$ 与 $g(z)$ 在分段光滑的简单闭曲线 C 上及其内部解析，并且在 C 上满足条件 $\left|f(z)\right| > \left|g(z)\right|$，则 $f(z)$ 与 $f(z) + g(z)$ 在 C 的内部零点的个数相同.

证 由于 $f(z)$ 与 $g(z)$ 在 C 上及其内部解析，所以 $f(z)$ 与 $f(z) + g(z)$ 在 C 的内部都没有极点。又因为在 C 上 $\left|f(z)\right| > 0$， $\left|f(z)\right| > \left|g(z)\right|$，故在 C 上， $\left|f(z) + g(z)\right| \geqslant \left|f(z)\right| - \left|g(z)\right| > 0$。这就表明， $f(z)$ 与 $f(z) + g(z)$ 在 C 上都不为零，从而根据辐角原理（公式（7.2.3））易见，只要证明

$$
\Delta_{c}.\mathrm{Arg}f(z)=\Delta_{c}.\mathrm{Arg}\left[f(z)+g(z)\right]
$$

即可.

由等式

$$
f(z)+g(z)=f(z)\left[1+\frac{g(z)}{f(z)}\right]
$$

得知

$$
\Delta_{c}.\mathrm{A r g}\left[f(z)+g(z)\right]=\Delta_{c}.\mathrm{A r g}f(z)+\Delta_{c}.\mathrm{A r g}\left[1+\frac{g(z)}{f(z)}\right],
$$

因此，下面只需证明 $\Delta_{C}\operatorname{Arg}\left[1+\frac{g(z)}{f(z)}\right]=0$。事实上，当 $z$ 沿 $C$ 的正向绕行一周时，函数 $w=1+\frac{g(z)}{f(z)}$ 将 $C$ 映射成闭曲线 $\Gamma$，并且 $|w-1| = \left|\frac{g(z)}{f(z)}\right| < 1$。这就是说， $\Gamma$ 全部落在以 1 为中心的单位圆周 $|w-1| = 1$ 的内部，所以 $\Gamma$ 不会围着原点绕行(图7.10)，从而有 $\Delta_{C}\mathrm{Arg}\left[1+\frac{g(z)}{f(z)}\right]=0$，定理得证.

**例 7.8**　证明代数学的基本定理：任一 n 次方程

$$
a_{0}z^{n}+a_{1}z^{n-1}+\cdots+a_{n-1}z+a_{n}=0\quad\left(a_{0}\neq0\right) \tag{7.2.5}
$$

有且仅有 n 个根（根的重数算作根的个数）.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//85837743-ba57-493f-ae70-b608e06a5e0e/markdown_1/imgs/img_in_image_box_587_71_807_260.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A30Z%2F-1%2F%2Fff639c2597ae46cef940f47df6cfbe1b930939b564345c01de5815fb16f9e4a3"/></div>

证 为了利用儒歇定理证明 n 次方程 (7.2.5) 有 n 个根，令 $f(z) = a_{0} z^{n}$， $g(z) = a_{1} z^{n-1} + \cdots + a_{n-1} z + a_{n}$，则

<div style="text-align:center">图7.10</div>

$$
\begin{aligned}\left|\frac{g(z)}{f(z)}\right|&=\left|\frac{a_{1}z^{n-1}+a_{2}z^{n-2}+\cdots+a_{n-1}z+a_{n}}{a_{0}z^{n}}\right|\\&\leq\left|\frac{a_{1}}{a_{0}}\right|\frac{1}{|z|}+\left|\frac{a_{2}}{a_{0}}\right|\frac{1}{|z|^{2}}+\cdots+\left|\frac{a_{n}}{a_{0}}\right|\frac{1}{|z|^{n}}.\end{aligned}
$$

取充分大的 $R$，则当 $|z| \geq R$ 时，可使 $\left|\frac{g(z)}{f(z)}\right| < 1$。因此，在圆周 $|z| = R$ 上和它的外部，不等式 $|f(z)| > |g(z)|$ 成立。又 $f(z)$ 与 $g(z)$ 在圆周 $|z| = R$ 上及其内部都是解析函数。根据儒歇定理 $f(z) + g(z) = a_0 z^n + a_1 z^{n-1} + \cdots + a_{n-1} z + a_n$ 与 $f(z) = a_0 z^n$ 在圆周 $|z| = R$ 的内部零点的个数相同。而 $f(z)$ 在该圆周内部有 $n$ 个零点（即一个 $n$ 级零点 $z = 0$），故 $f(z) + g(z)$ 在此圆周内部也有 $n$ 个零点，即 $n$ 次方程（7.2.5）在此圆周内部有 $n$ 个根。

又因为在圆周 $|z|=R$ 上及其外部， $\left|f(z)\right|>\left|g(z)\right|$，所以 $f(z)+g(z)=0$ 不可能有根（否则，必存在 $z_{0}$，使 $\left|f(z_{0})\right|=\left|g(z_{0})\right|$，这与上述不等式矛盾），故方程（7.2.5）仅有 n 个根。

**例 7.9**　设 n 次方程 (7.2.5) 中 $z^{n-k}$ 的系数 $a_k$ 满足条件：

$$
|a_{k}|>|a_{0}|+|a_{1}|+\cdots+|a_{k-1}|+|a_{k+1}|+\cdots+|a_{n}|, \tag{7.2.6}
$$

证明该方程在单位圆周 $|z|=1$ 的内部有 n-k 个根.

证 取 $f(z) = a_k z^{n-k}$, $g(z) = a_0 z^n + \cdots + a_{k-1} z^{n-k+1} + a_{k+1} z^{n-k-1} + \cdots + a_n$, 则由条件 (7.2.6) 知，在 $|z| = 1$ 上显然有 $|f(z)| > |g(z)|$。又因为 $f(z)$ 与 $g(z)$ 在 $|z| = 1$ 上及其内部解析，故由儒歇定理知 $f(z) + g(z)$ 与 $f(z)$ 在 $|z| = 1$ 内部的零点个数一样多，都是 $n-k$ 个。因此方程 (7.2.5) 在 $|z| = 1$ 的内部有 $n-k$ 个根。

根据此例的结论，读者不难验证：方程 $z^{7}-5z^{5}+2z^{2}-1=0$ 在单位圆周内有五个根，方程 $z^{5}-6z+3=0$ 在单位圆周内有一个根，而方程 $z^{6}+4z+7=0$ 在单位圆周内无根.

**例 7.10**　试证方程 $z^{6}+4z+7=0$ 的根全部在圆环域 $1<|z|<2$ 内.

证 上面已证，该方程在 $|z|=1$ 内部无根。取 $f(z)=z^6$， $g(z)=4z+7$，则在圆周 $|z|=2$ 上， $|f(z)|=64$， $|g(z)|\leq 4|z|+7=15$，故在 $|z|=2$ 上， $|f(z)|>|g(z)|$。又 $f(z)=z^6$ 在 $|z|=2$ 的内部有 6 个零点（即一个六级零点 $z=0$），由儒歇定理知方程 $f(z)+g(z)=0$（即原方程）在该圆周内部也有 6 个根，故原方程的 6 个根都在 $1 \leq |z|<2$ 上。最后说明在 $|z|=1$ 上原方程也没有根。事实上，当 $|z|=1$ 时，

$$
\left|z^{6}+4z\right|\leqslant\left|z\right|\left|z^{5}+4\right|\leqslant5,
$$

而

$$
z^{6}+4z+7\mid\geqslant7-\mid z^{6}+4z\mid\geqslant7-5=2>0,
$$

所以原方程在 $\left|z\right|=1$ 上无根，于是题中的结论得证.

## 第三节 共形映射在航空动力学中的应用

共形映射的理论和方法不但在数学本身，而且在解决诸如流体力学、弹性力学以及电磁学等许多理论和应用问题中都是一种化繁为简的重要思想方法。在本节中，我们仅就它在航空动力学中研究飞机机翼剖面的绕流问题中的应用作一些简单的介绍。

### 3.1 机翼剖面绕流问题

研究飞机在飞行过程中气流对机翼所产生的阻力和升力是航空动力学中的一个重要问题，它与机翼的形状有密切的关系。为了计算机翼所受到的阻力和产生的升力，就要研究机翼外部的流速场的流动情况。在一定条件下，气流围绕机翼流动的情况可以看作不可压缩的理想气体的平面流动问题。我们把垂直于飞机机翼的平面与机翼的截面称为机翼剖面。由于在它们所在的平面上气流流动情况可以看成是相同的，因此，可把气流围绕机翼的流动问题转化成机翼剖面的绕流问题。由于机翼剖面的边界是一条很复杂的曲线（如图7.11中阴影部分的边界），直接求解非常困难，通常我们将机翼剖面的外部区域共形映射成圆的外部区域，从而将机翼剖面的绕流问题变成比较简便的便于处理的圆柱面的绕流问题。在实现这种转换的

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//85837743-ba57-493f-ae70-b608e06a5e0e/markdown_2/imgs/img_in_image_box_552_1067_814_1202.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A31Z%2F-1%2F%2Fcf3c6422cc68bfc55051071762215eeec4fb8fbae3ac9470ca97fca1ddd05cbd"/></div>

<div style="text-align:center">图 7.11</div>

过程中，为什么需要寻求的映射 $w = f(z)$ 是共形的呢？这是因为它应满足两方面的要求：（1）为了使求得的圆柱面绕流的解还原为原问题的解，该映射的逆映射必须存在，这就要求该映射是一一的，或 $w = f(z)$ 是单叶函数；（2）在机翼剖面外部的流速场中流线和等位线是相互正交的，自然要求映为圆外部区域后的流速场中流线与等位线的正交性能得以保持，这就要求映射具有保角性。由此可见，由单叶解析函数构成的共形映射就成为解决这个问题的有力工具。俄罗斯著名科学家茹科夫斯基在研究将机翼剖面的绕流问题转化为圆柱面的绕流问题时，首先提出了函数

$$
w=\frac{1}{2}\bigg(z+\frac{a^{2}}{z}\bigg)\quad(a>0), \tag{7.2.7}
$$

证明了该函数是单叶解析的，它所构成的映射是共形映射，圆满地解决了机翼剖面的绕流问题。因此，人们称该函数为茹科夫斯基函数。

### 3.2 茹科夫斯基函数与机翼剖面绕流问题

本段简要介绍由茹科夫斯基函数所构成的映射的特性及其在机翼剖面绕流中的应用.

(1)茹科夫斯基函数的共形映射性质由(7.2.7)式易见，除点 $z=0,\infty$外，茹科夫斯基函数在扩充复平面上处处解析，且z=0与 $z=\infty$都是它的一级极点.由于

$$
\frac{\mathrm{d}w}{\mathrm{d}z}=\frac{1}{2}\left(1-\frac{a^{2}}{z^{2}}\right),
$$

因此，由该函数所构成的映射，除 $z=\pm a$外在z平面上是处处保角的。

下面我们再求出它的单叶性区域.根据单叶函数的定义,若 $z_{1}\neq z_{2}$被该函数映成w平面上的同一个点,即 $z_{1}+\frac{a^{2}}{z_{1}}=z_{2}+\frac{a^{2}}{z_{2}}$,则有

$$
\left(z_{1}-z_{2}\right)\left(1-\frac{a^{2}}{z_{1}z_{2}}\right)=0,
$$

从上式容易解得 $z_1 z_2 = a^2$。因此，该函数具有单叶性的区域不能包含使 $z_1 z_2 = a^2$ 的两个点 $z_1$ 与 $z_2$，因为满足该等式的两个点都在圆周 $|z| = a$ 上，所以圆周 $|z| = a$ 的内部和外部都是它的单叶性区域。

由以上讨论可知，**茹科夫斯基函数在扩充z平面上圆周** $|z|=a$ 的内部与外部都构成共形映射.

#### 2. 茹科夫斯基函数将机翼剖面绕流问题转换为圆柱面的绕流问题

为了说明该函数能实现将机翼剖面的绕流问题转化为圆柱面的绕流问题，下面讨论它将圆周 $|z|=a$ 的内部或外部共形映射成扩充 w 平面上的什么样区域.

由(7.2.7)式可得

$$
\begin{aligned}&w-a=\frac{z^{2}-2az+a^{2}}{2z}=\frac{\left(z-a\right)^{2}}{2z},\\ &w+a=\frac{z^{2}+2az+a^{2}}{2z}=\frac{\left(z+a\right)^{2}}{2z},\\ \end{aligned}
$$

所以

$$
\frac{w-a}{w+a}=\frac{\left(z-a\right)^{2}}{\left(z+a\right)^{2}}. \tag{7.2.8}
$$

显然，上式可看成是由函数

$$
z_{1}=\frac{z-a}{z+a},\quad z_{2}=z_{1}^{2},\quad\frac{w-a}{w+a}=z_{2}
$$

复合而成的.

首先考察分式线性函数 $z_{1}=\frac{z-a}{z+a}$ 所构成的映射。由于它将 z=a 与 z=-a 分别映射成 $z_{1}=0$ 与 $z_{1}=\infty$，从而将 z 平面上通过 $z=\pm a$ 的圆周 C 映射成 $z_{1}$ 平面上过点 $z_{1}=0$ 的直线（图 7.12）。又由于当 z 为实数时， $z_{1}$ 也为实数，并且 $\frac{\mathrm{d}z_{1}}{\mathrm{d}z}=\frac{2a}{(z+a)^{2}}>0$，所以当 z 沿正实轴由 z=a 向右移动时，点 $z_{1}$ 也在 $z_{1}$ 平面上沿实轴由 $z_{1}=0$ 向右移动。因此，该映射将 C 的外部共形映射成 $z_{1}$ 平面上含正实轴的半平面。根据保角性，这个半平面的边界直线的倾角等于圆周 C 在 z=a 处切线的倾角 $\alpha$。

其次，幂函数 $z_{2}=z_{1}^{2}$ 构成的映射将上述 $z_{1}$ 平面上的半平面映射成沿射线 $\arg z_{2}=2\alpha$ 剪开的 $z_{2}$ 平面.

最后，根据保圆性，分式线性映射

$$
\frac{w-a}{w+a}=z_{2}\quad \text{或} \quad w=a\frac{1+z_{2}}{1-z_{2}}
$$

将射线 $\arg z_{2}=2\alpha$ 映射成连接点 w=a 与 w=-a 的圆弧 $\delta$. 因此，它将上述沿射线 $\arg z_{2}=2\alpha$ 剪开的 $z_{2}$ 平面映射成沿 $\delta$ 割开的 w 平面.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//5f781e53-48a1-49f9-8056-4547234a7d0a/markdown_2/imgs/img_in_image_box_143_86_664_519.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A30Z%2F-1%2F%2Faa447cd7d90214d8e5755a2cd96f9234b14068cba1460c99cdb8da8a03bd19d9"/></div>

<div style="text-align:center">图 7.12</div>

综合上面的讨论，我们便得到如下结论：茹科夫斯基函数(7.2.7)将扩充z平面上通过点z=a与z=-a的圆周C的外部共形映射为沿连接点w=a与w=-a的圆弧δ割开的扩充w平面。当C为圆周 $\left|z\right|=a$时，圆弧δ退化为实轴上的线段： $-a \leq \mathrm{Re}(w) \leq a, \mathrm{Im}(w)=0$。

特别当 a=1 时，(7.2.7) 变为

$$
w=\frac{1}{2}\left(z+\frac{1}{z}\right), \tag{7.2.9}
$$

它将单位圆周 $|z| = 1$ 的外部共形映射成具有在实轴上割痕 $-1 \leq \mathrm{Re}(w) \leq 1$ 的扩充 $w$ 平面。若令 $z = \frac{1}{\zeta}$，则 (7.2.9) 式就变为 $w = \frac{1}{2} \left( \zeta + \frac{1}{\zeta} \right)$。由于 $z = \frac{1}{\zeta}$ 将 $|z| = 1$ 的外部映为 $|\zeta| = 1$ 的内部，所以映射 (7.2.9) 也将单位圆周 $|z| = 1$ 的内部共形映射为扩充 $w$ 平面上具有割痕 $[-1, 1]$ 的同样区域。

为了要进一步看清映射(7.2.9)的性质，我们对它将单位圆内部 $|z|<1$ 映射成具有割痕 $[-1,1]$ 的扩充平面的详细情况进行讨论，为此，令 $w=u+iv$, $z=re^{i\theta}$，这里 r<1，那么(7.2.9)式就成为

$$
u+\mathrm{i}v=\frac{1}{2}\Biggl(r\mathrm{e}^{\mathrm{i}\theta}+\frac{1}{r\mathrm{e}^{\mathrm{i}\theta}}\Biggr)
$$

$$
=\frac{1}{2}\left(r+\frac{1}{r}\right)\cos\theta+\mathrm{i}\frac{1}{2}\left(r-\frac{1}{r}\right)\sin\theta,
$$

从而有

$$
u=\frac{1}{2}\bigg(r+\frac{1}{r}\bigg)\cos\theta,\quad v=\frac{1}{2}\bigg(r-\frac{1}{r}\bigg)\sin\theta. \tag{7.2.10}
$$

如果从这两式中消去 $\theta$，那么得到椭圆族方程

$$
\frac{u^{2}}{\frac{1}{4}\left(r+\frac{1}{r}\right)^{2}}+\frac{v^{2}}{\frac{1}{4}\left(r-\frac{1}{r}\right)^{2}}=1, \tag{7.2.11}
$$

它们的长半轴与短半轴分别为

$$
a=\frac{1}{2}\left(r+\frac{1}{r}\right),\quad b=\frac{1}{2}\left(r-\frac{1}{r}\right).
$$

由于不论 r 的值如何，焦点坐标 $(±c,0)$ 中的 c 满足

$$
c^{2}=a^{2}-b^{2}=\frac{1}{4}\left(r+\frac{1}{r}\right)^{2}-\frac{1}{4}\left(r-\frac{1}{r}\right)^{2}=1
$$

所以(7.2.11)表示映射(7.2.9)将圆族 $|z|=r(r<1)$映射成共焦点的椭圆族.

由(7.2.10)可知，当z沿圆周 $|z|=r$的正向绕行一周，且在上半圆周，即 $0\leq\theta<\pi$时，由于 $r<1$， $r-\frac{1}{r}<0$，因此v<0；当z沿下半圆周，即 $\pi\leq\theta\leq2\pi$时，v>0，而同时u先从 $\frac{1}{2}\left(r+\frac{1}{r}\right)$减小到 $-\frac{1}{2}\left(r+\frac{1}{r}\right)$，再从 $-\frac{1}{2}\left(r+\frac{1}{r}\right)$增大到 $\frac{1}{2}\left(r+\frac{1}{r}\right)$。所以w沿椭圆负向绕行一周。

又，当 $r \to 1^-$ 时， $u \to \cos \theta$， $v \to 0$， $a \to 1$， $b \to 0$。这就是说，椭圆随着圆周 $|z| = r$ 趋向单位圆周 $|z| = 1$ 而越来越扁，它的极限是割痕 $[-1, 1]$。对应于上半圆周： $|z| = 1$， $\mathrm{Im}(z) > 0$ 是割痕从 1 到 -1 的下岸；对应于下半圆周： $|z| = 1$， $\mathrm{Im}(z) < 0$ 是割痕从 -1 到 1 的上岸。上半圆 $|z| < 1$， $\mathrm{Im}(z) > 0$ 映射成下半平面 $\mathrm{Im}(w) < 0$；下半圆 $|z| < 1$， $\mathrm{Im}(z) < 0$ 映射成上半平面 $\mathrm{Im}(w) > 0$（图 7.13）。

设 $C_{1}$ 为在 A 点（即 z=a）与 C 相切的圆周，如图 7.14 所示。茹科夫斯基函数 (7.2.7) 将 C 共形映射成圆弧 $\widehat{AB}$， $C_{1}$ 映射成闭曲线 $C_{1}^{\prime}$（它可以用描点法画出），并且 $C_{1}^{\prime}$ 包含 $\widehat{AB}$，在 A 点也与 $\widehat{AB}$ 相切。 $C_{1}^{\prime}$ 的形状很像飞机机翼剖面的边界曲线，最早被茹科夫斯基用作机翼剖面的边界（即翼型曲线），所以也被称为茹科夫斯基型线。如此，茹

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//3721e702-e1ed-47da-a152-745e24b13f03/markdown_1/imgs/img_in_image_box_111_66_726_325.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A30Z%2F-1%2F%2F3be14ba9545061f0961719c3ae5fcc1d5866a2a8d84fc14e3b1a6e91469db206"/></div>

<div style="text-align:center">图 7.13</div>

科夫斯基函数(7.2.7)将圆周 $C_{1}$ 的外部共形映射为茹科夫斯基型线 $C_{1}^{\prime}$ 的外部，而该函数的反函数 $z = w + \sqrt{w^{2} - a^{2}}$ (单值分支) 就将 $C_{1}^{\prime}$ 的外部共形映射为 $C_{1}$ 的外部，从而可将机翼剖面的绕流问题转化为圆柱面的绕流问题.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//3721e702-e1ed-47da-a152-745e24b13f03/markdown_1/imgs/img_in_image_box_155_522_669_707.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A30Z%2F-1%2F%2F25e8a38798fc5dc0bde74e28f17fa1c99efab3b3cd76bbc07595bf73c09a1407"/></div>

<div style="text-align:center">图7.14</div>

在图7.14中，三个参数a, h和d分别反映了机翼剖面的宽度、弯度和厚度（其中d是圆周 $C_{1}$的中心 $z_{0}$到圆周C中心hi的距离），茹科夫斯基型线主要是由它们来描述的。在流体力学中气流对飞机机翼产生的升力计算公式与它们有密切关系，因此它们在机翼的选择和设计中是非常重要的。关于这些具体问题的讨论，已超出了本书的要求，有兴趣的读者可参看工程流体力学方面的书。

## 习题

1. 设流体流动的水平与垂直分速度为 ky, kx (k > 0 为常数), 试求该流速场的复势, 并画出等势线与流线.

2. 某流速场的复势 $f(z)=\frac{1}{z^{2}-1}$，试分别求出沿该场内下列圆周的流量与不量：

   (1) $C_{1}$: $|z-1|=\frac{1}{2}$; (2) $C_{2}$: $|z+1|=\frac{1}{2}$; (3) $C_{3}$: $|z|=3$.

3. 已知某平面流速场的复势 $f(z)$ 为(1) $(z+i)^2$, (2) $z^3$, (3) $\frac{1}{z^2+1}$,

   该流速场流动的速度、流线与等势线.

4. 已知一电场的电力线方程为$\arctan\frac{y}{x+b}-\arctan\frac{y}{x-b}=c_{1}(c_{1}$ 为实常数 $)$

   试求该电场的等位线方程和复电位(复势).

5. 利用公式(7.2.1)计算下列积分：

   (1) $\oint_{|z|=3}\frac{1}{z}\mathrm{d}z$; (2) $\oint_{|z|=3}\frac{z}{z^{2}-1}\mathrm{d}z$;

   (3) $\oint_{|z|=3}\tan z\mathrm{d}z$; (4) $\oint_{|z|=3}\frac{1}{z(z+1)}\mathrm{d}z$.

6. 设 C 为区域 D 内的一条正向简单闭曲线， $z_{0}$ 为 C 内一点。若 $f(z)$ 在 D 内解析， $f(z_{0})=0$， $f'(z_{0})\neq0$，且 $f(z)$ 在 C 内无其他零点，试证：

   $$
   \frac{1}{2\pi\mathrm{i}}\oint_{c}\frac{z f^{\prime}(z)}{f(z)}\mathrm{d}z=z_{0}.
   $$

7. 设 $\varphi(z)$ 在 $C: |z| = 1$ 上及其内部解析，且在 C 上 $|\varphi(z)| < 1$。证明在 C 内只有一点 $z_{0}$ 使 $\varphi(z_{0}) = z_{0}$。

8. 证明：当 $|a| > e$ 时，方程 $e^{z} - az^{n} = 0$ 在单位圆 $|z| = 1$ 内有 n 个根.

9. 证明方程 $z^{7}-z^{3}+12=0$ 的根都在圆环域 $1\leq|z|\leq2$ 内.

