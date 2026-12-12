---
title: "第一章 复数与复变函数"
slug: "complex/lectures/ch1"
description: "自变量为复数的函数就是复变函数，它是本课程的研究对象。本章首先简要介绍复数的概念及其运算；然后引入平面上的区域和复变函数等有关概念；最后，将极限与连续性等概念推广到复变函数，为进一步学习解析函数理论与方法奠定必要的基础。"
publishDate: "2026-11-27"
createdAt: "2026-11-27T00:00:00Z"
updatedDate: "2026-11-27T19:17:44"
tags: ["math","complex-analysis","textbook","complex"]
series: ["Complex","复变函数"]
---

# 第一章 复数与复变函数

自变量为复数的函数就是复变函数，它是本课程的研究对象。本章首先简要介绍复数的概念及其运算；然后引入平面上的区域和复变函数等有关概念；最后，将极限与连续性等概念推广到复变函数，为进一步学习解析函数理论与方法奠定必要的基础。

## 第一节 复数的概念与运算

### 1.1 复数及其代数运算

复数的概念 引言中已经指出，复数是由于解代数方程的需要而引进的。例如，方程 $x^{2} = -1$ 在实数范围内无解。为了使该方程有解，人们引进了一个新的数 $\mathrm{i} = \sqrt{-1}$，称之为虚数单位，并规定 $\mathrm{i}^{2} = -1$，从而 i 就是该方程的一个根。在电工学习中，习惯上用 j 表示虚数单位。

对于任意实数 x 与 y，称形如 $z = x + iy$ 或 $z = x + yi$ 的数为复数，其中 x 与 y 分别称为复数 z 的实部与虚部，记作

$$
x=\mathrm{Re}\left(z\right),\quad y=\mathrm{Im}\left(z\right).
$$

当 x=0 而 $y\neq0$ 时，z=iy 称为纯虚数；当 y=0 时， $z=x+0i$，就把它看作是实数 x。因此，实数集是复数集（全体复数构成的集合）的一个子集，复数集是实数集的扩充。

两个复数相等，是指它们的实部和虚部分别相等。特别地，一个复数 z=0，必须且只需它的实部和虚部同时为 0。但与实数不同，任意两个复数不能比较大小。

复数的代数运算 既然复数是实数的扩充，那么，在规定复数的运算时应满足两个要求：一是将该运算应用于实数时，其结果应与按实数运算的结果一致；二是复数运算也要满足实数运算的基本规律，即交换律、结合律与分配律等.为此，两个复数 $z_{1}=x_{1}+iy_{1}, z_{2}=x_{2}+iy_{2}$ 的加法、减法与乘法定义如下：

$$
\begin{aligned}z_{1}\pm z_{2}&=(x_{1}+\mathrm{i}y_{1})\pm(x_{2}+\mathrm{i}y_{2})\\&=(x_{1}\pm x_{2})+\mathrm{i}(y_{1}\pm y_{2}),\end{aligned} \tag{1.1.1}
$$

$$
\begin{aligned}z_{1}z_{2}&=\left(x_{1}+\mathrm{i}y_{1}\right)\left(x_{2}+\mathrm{i}y_{2}\right)\\&=\left(x_{1}x_{2}-y_{1}y_{2}\right)+\mathrm{i}\left(x_{2}y_{1}+x_{1}y_{2}\right),\end{aligned} \tag{1.1.2}
$$

并分别称两式右端的复数为复数 $z_{1}$ 与 $z_{2}$ 的和、差与积.

显然，当 $z_{1}$ 与 $z_{2}$ 都为实数时，按以上两式运算与实数的相应运算结果一致，并且不难验证，与实数一样，复数的运算也满足：

交换律 $z_{1}+z_{2}=z_{2}+z_{1}, z_{1}z_{2}=z_{2}z_{1}$;

结合律 $z_{1}+(z_{2}+z_{3})=(z_{1}+z_{2})+z_{3}, z_{1}(z_{2}z_{3})=(z_{1}z_{2})z_{3};$

**分配律** $z_{1}(z_{2}+z_{3})=z_{1}z_{2}+z_{1}z_{3}.$

复数的除法也定义为乘法的逆运算.称满足等式

$$
z_{2}z=z_{1}\quad(z_{2}\neq0)
$$

的复数 $z = x + iy$ 为 $z_{1}$ 除以 $z_{2}$ 的商，记作 $z = \frac{z_{1}}{z_{2}}$。由除法的定义与(1.1.2)式，不难推得

$$
z=\frac{z_{1}}{z_{2}}=\frac{x_{1}x_{2}+y_{1}y_{2}}{x_{2}^{2}+y_{2}^{2}}+i\frac{x_{2}y_{1}-x_{1}y_{2}}{x_{2}^{2}+y_{2}^{2}}. \tag{1.1.3}
$$

> **想一想**　你能推得商的表达式(1.1.3)吗?

共轭复数及其性质 实部相同而虚部绝对值相等、符号相反的两个复数称为共轭复数，记 $z = x + iy$ 的共轭复数为 $\overline{z} = x - iy$。不难验证，共轭复数有下列简单性质：

$$
(1)\overline{z_{1}\pm z_{2}}=\overline{z}_{1}\pm\overline{z}_{2},\quad\overline{z_{1}z_{2}}=\overline{z}_{1}\overline{z}_{2},\quad\left(\frac{z_{1}}{z_{2}}\right)=\frac{\overline{z}_{1}}{\overline{z}_{2}}\quad(z_{2}\neq0);
$$

(2) $\overline{(\overline{z})}=z$;

(3) $z\overline{z} = [\mathrm{Re}(z)]^2 + [\mathrm{Im}(z)]^2 = x^2 + y^2$;

(4) $z + \overline{z} = 2\mathrm{Re}(z)$, $z - \overline{z} = 2i\mathrm{Im}(z)$.

熟练运用上述性质，可以简化复数的运算。例如，在计算 $\frac{z_{1}}{z_{2}}$时，就可利用共轭复数的性质(3)，将分子与分母同乘以 $\overline{z}_{2}$，便可求得商，即(1.1.3)式，而不必记忆和套用该式！

**例 1.1**　设 $z_{1}=5-5\mathrm{i}, z_{2}=-3+4\mathrm{i}$，求 $\frac{z_{1}}{z_{2}}, \left(\frac{z_{1}}{z_{2}}\right)$，并验证 $\left(\frac{z_{1}}{z_{2}}\right)=\frac{z_{1}}{z_{2}}$.

解 为求 $\frac{z_{1}}{z_{2}}$，我们直接利用共轭复数的性质(3).

$$
\begin{aligned}\frac{z_{1}}{z_{2}}&=\frac{5-5\mathrm{i}}{-3+4\mathrm{i}}=\frac{(5-5\mathrm{i})(-3-4\mathrm{i})}{(-3+4\mathrm{i})(-3-4\mathrm{i})}\\&=\frac{(-15-20)+(15-20)\mathrm{i}}{25}=-\frac{7}{5}-\frac{1}{5}\mathrm{i},\end{aligned}
$$

所以， $\left(\frac{z_1}{z_2}\right) = -\frac{7}{5} + \frac{1}{5}$i. 类似地，因为$\frac{\overline{z}_{1}}{\overline{z}_{2}} = \frac{5 + 5\mathrm{i}}{-3 - 4\mathrm{i}} = \frac{(5 + 5\mathrm{i})(-3 + 4\mathrm{i})}{(-3 - 4\mathrm{i})(-3 + 4\mathrm{i})} = \frac{(-15 - 20) + (-15 + 20)\mathrm{i}}{25} = -\frac{7}{5} + \frac{1}{5}\mathrm{i}$，

故 $\left(\frac{\overline{z}_{1}}{z_{2}}\right) = \frac{\overline{z}_{1}}{\overline{z}_{2}}$。

**例 1.2**　设 $z_{1}=x_{1}+\mathrm{i}y_{1}, z_{2}=x_{2}+\mathrm{i}y_{2}$ 为两个任意复数，证明： $\mathrm{Re}(z_{1}\overline{z}_{2})=\frac{1}{2}(z_{1}\overline{z}_{2}+\overline{z}_{1}z_{2})$， $\mathrm{Im}(z_{1}\overline{z}_{2})=\frac{1}{2\mathrm{i}}(z_{1}\overline{z}_{2}-\overline{z}_{1}z_{2})$。

证 由共轭复数的性质(1)、(2)与(4)立即可得

$$
z_{1}\overline{z}_{2}+\overline{z}_{1}z_{2}=z_{1}\overline{z}_{2}+\left(\overline{z_{1}}\overline{z_{2}}\right)=2\mathrm{Re}\left(z_{1}\overline{z}_{2}\right),
$$

所以

$$
\mathrm{Re}(z_{1}\overline{z}_{2})=\frac{1}{2}(z_{1}\overline{z}_{2}+\overline{z}_{1}z_{2}).
$$

类似可证另一等式.

### 1.2 复数的几何表示

复平面 成为一个复数 $z = x + iy$ 在本质上可由一对有序实数 $(x, y)$ 唯一确定，所以对于给定直角坐标系的平面 xOy，复数的全体与该平面上点的全体构成一一对应关系，从而复数 $z = x + iy$ 可以用该平面上坐标为 $(x, y)$ 的点来表示。此时，x 轴称为实轴，y 轴称为虚轴，该平面称为复平面或 z 平面。这样，复数集中的所有数就与复平面上的所有点一一对应，并把“点 z”作为“数 z”的同义词，使我们能借助于几何语言和方法来研究复变函数的问题，也为复变函数研究平面几何问题奠定了基础。今后常用 C 表示复数集或复平面。

有了复平面，复数 $z = x + iy$ 就与从原点指向点 z 的平面向量一一对应，从而复数 z 也能用向量 $\overrightarrow{OP}$ 来表示（图 1.1）. 这样，我们就能用复数来表示那些能用平面向量表示的物理量，使复变函数成为研究科学技术中许多平面问题的有效工具。例如，为了研究河面上某时刻水的流动情况，在河面上任意取定一个直角坐标系xOy，那么河面上任一点P处水流的速度向量 $v=v_{x}i+v_{y}j$ 就可以用复数 $v=v_{x}+iv_{y}$ 来表示（图1.2）。类似地，平面静电场在某点的电场强度向量 $E=E_{x}i+E_{y}j$ 也可以用复数 $E=E_{x}+iE_{y}$ 来表示。这样的例子不胜枚举。

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//edac2a5b-e853-451b-8f54-b1012af17b94/markdown_1/imgs/img_in_image_box_107_296_363_473.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A19%3A57Z%2F-1%2F%2F6a69f46f8634d0d86d87152112a3f798e8a6c773838de821c1d71a62d59c4a84"/></div>

<div style="text-align:center">图1.1</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//edac2a5b-e853-451b-8f54-b1012af17b94/markdown_1/imgs/img_in_image_box_523_263_751_472.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A19%3A57Z%2F-1%2F%2F41f594946c8653d66fa579103ed5da71433b12c99c93ad84e0f9ebf8ec4f1e24"/></div>

<div style="text-align:center">图1.2</div>

> **注意**　从图1.3 易见两复数 $z_{1}$与 $z_{2}$相加之和 $z_{1}+z_{2}=(x_{1}+x_{2})+i(y_{1}+y_{2})$所对应的向量就是 $z_{1}$与 $z_{2}$分别对应向量的和向量，而它们相减所对应的向量就是 $z_{1}$与 $(-z_{2})$分别对应向量的和向量.

复数与向量之间的对应关系，使两个复数 $z_{1}=x_{1}+iy_{1}$与 $z_{2}=x_{2}+iy_{2}$的加、减法运算与对应向量的加、减法运算一致（图1.3）.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//edac2a5b-e853-451b-8f54-b1012af17b94/markdown_1/imgs/img_in_image_box_153_783_701_950.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A19%3A57Z%2F-1%2F%2F759b0e5e633af6976dd6c715ed9020148300854536cee31aef2106ebb54b2f1b"/></div>

<div style="text-align:center">图1.3</div>

复数的模与辐角 根据复数的向量表示，复数 z 在复平面上的位置也可以借助于它的极坐标 r 与 $\theta$ 来确定。在图 1.1 中，原点与直角坐标系的原点重合，极轴与正实轴重合，向量 $\overrightarrow{OP}$ 表示复数 z，其长度称为 z 的模（或绝对值），记作

$$
\left|z\right|=r=\sqrt{x^{2}+y^{2}}.
$$

显然， $\left|z\right|=0$ 的充要条件是 z=0，并且

$$
\mid x\mid\leqslant\mid z\mid,\quad\mid y\mid\leqslant\mid z\mid,\quad\mid z\mid\leqslant\mid x\mid+\mid y\mid,\quad z\overline{z}=\mid z\mid^{2}=\mid z^{2}\mid.
$$

由图1.3易见， $\left|z_{1}-z_{2}\right|$ 表示点 $z_{1}$与点 $z_{2}$之间的距离，并且

$$
\left|z_{1}+z_{2}\right|\leqslant\left|z_{1}\right|+\left|z_{2}\right|\left( \text{三角不等式} \right),
$$

$$
\mid z_{1}-z_{2}\mid\geqslant\mid\mid z_{1}\mid-\mid z_{2}\mid\mid.
$$

若 $z \neq 0$，则称以正实轴为始边，以表示 z 的向量 $\overrightarrow{OP}$ 为终边的角 $\theta$ 的弧度数为 z 的辐角，记作 $\arg z = \theta$。显然， $\tan(\arg z) = \frac{y}{x}$。我们知道，任一非零复数 z 都有无穷多个辐角。如果 $\theta_{1}$ 是其中的一个，那么

$$
\arg z=\theta_{1}+2k\pi\quad(k \text{为任意整数} ) \tag{1.1.4}
$$

就给出 $z$ 的全部辐角，并称满足不等式 $-\pi < \theta_0 \leq \pi$ 的 $\theta_0$ 为 $\arg z$ 的主值，记作 $\theta_0 = \arg z$。当 $z=0$ 时， $z$ 的辐角不确定。

辐角的主值 $\arg z(z \neq 0)$ 可由反正切 $\arctan \frac{y}{x}$ 的主值 $\arctan \frac{y}{x}$ 按下列关系确定：

$\arg z = \begin{cases} \arctan \frac{y}{x}, & \text{当 } x > 0; \\ \pm \frac{\pi}{2}, & \text{当 } x = 0, y \neq 0; \end{cases}$

$(z \neq 0)$

$\arctan \frac{y}{x} + \pi$, 当 $x < 0, y > 0$;

$\arctan \frac{y}{x} - \pi$, 当 $x < 0, y < 0$;

$\pi$, 当 $x < 0, y = 0$,

其中 $\arctan\frac{y}{x}\in\left(-\frac{\pi}{2},\frac{\pi}{2}\right)$

在复平面 C 上，共轭复数 z 与 $\overline{z}$ 的位置关于实轴对称，因而 $|z| = |\overline{z}|$。若 z 不在负实轴上且 $z \neq 0$，还有 $\arg z = -\arg \overline{z}$。

> **注意**　(1.1.4) 式中两等式：当 x < 0，y > 0 时， $\arg z = \arctan \frac{y}{x} + \pi$；当 x < 0，y < 0 时， $\arg z = \arctan \frac{y}{x} - \pi$ 可借助于下面两图来理解：

利用直角坐标与极坐标的关系

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//edac2a5b-e853-451b-8f54-b1012af17b94/markdown_2/imgs/img_in_image_box_554_867_824_1057.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A19%3A58Z%2F-1%2F%2F5307e976564b369d403e37d82ecc966b8967161a8742426515ebc86046e4bd82"/></div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//edac2a5b-e853-451b-8f54-b1012af17b94/markdown_2/imgs/img_in_image_box_554_666_822_862.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A19%3A58Z%2F-1%2F%2F6ce985f40cca2fba8e2e84b257e4e5e4da1024af27e2176cc208e184b0c88dd4"/></div>

在上(下)图中, 把 $\arctan\frac{y}{x}$ 逆(顺)时针旋转 $\pi$, 它的终边即与 $\arg z$ 的终边重合.

$$
x=r\cos\theta,\quad y=r\sin\theta,
$$

非零复数 z 还可以用它的模和辐角表示成 $z = r (\cos \theta + \mathrm{i} \sin \theta)$，称之为复数的三角表示式。利用欧拉公式 $e^{i\theta} = \cos \theta + \mathrm{i} \sin \theta$，又可得知 $z = re^{i\theta}$，称之为复数的指数表示式。

复数的各种表示形式可以互相转换，以适应讨论不同问题时的需要。

**例 1.3**　将下列复数化为三角表示式和指数表示式：

(1) $z = -2\sqrt{3} - 2i$; (2) $z = \sin\frac{\pi}{5} + i\cos\frac{\pi}{5}$.

解 (1) 显然, $r = |z| = \sqrt{12 + 4} = 4$, 并且由于 z 的实部和虚部都是负数, 所以由 (1.1.4) 式知 z 的辐角主值为

$$
\theta=\arctan\left(\frac{-2}{-2\sqrt{3}}\right)-\pi=\arctan\frac{\sqrt{3}}{3}-\pi=-\frac{5}{6}\pi.
$$

从而得z的三角表示式为

$$
z=4\left[\cos\left(-\frac{5}{6}\pi\right)+\mathrm{i}\sin\left(-\frac{5}{6}\pi\right)\right],
$$

z 的指数表示式为 $z = 4e^{-\frac{5}{6}\pi i}$.

(2)由于题中所给复数 z 的实部为正弦，虚部为余弦，所以不是它的三角表示式，为将它化为三角表示式，由于 $\left|z\right|=1$，并且

$$
\sin\frac{\pi}{5}=\cos\left(\frac{\pi}{2}-\frac{\pi}{5}\right)=\cos\frac{3}{10}\pi,\quad\cos\frac{\pi}{5}=\sin\frac{3}{10}\pi,
$$

所以它的三角表示式为 $z = \cos \frac{3}{10}\pi + i \sin \frac{3}{10}\pi$，指数表示式为 $z = e^{\frac{3}{10}\pi i}$。

**例 1.4**　证明 $\left|z_{1}+z_{2}\right|^{2}=\left|z_{1}\right|^{2}+\left|z_{2}\right|^{2}+2\mathrm{Re}\left(z_{1}z_{2}\right)$，并由此证明三角不等式 $\left|z_{1}+z_{2}\right|\leqslant\left|z_{1}\right|+\left|z_{2}\right|$。

证 因为

$$
\begin{aligned}\mid z_{1}+z_{2}\mid^{2}&=\left(z_{1}+z_{2}\right)\overline{\left(z_{1}+z_{2}\right)}=\left(z_{1}+z_{2}\right)\left(\overline{z}_{1}+\overline{z}_{2}\right)\\&=z_{1}\overline{z}_{1}+z_{2}\overline{z}_{2}+z_{1}\overline{z}_{2}+z_{2}\overline{z}_{1}=\mid z_{1}\mid^{2}+\mid z_{2}\mid^{2}+z_{1}\overline{z}_{2}+\overline{z}_{1}z_{2},\end{aligned}
$$

由例 1.2, $z_{1}\overline{z}_{2}+\overline{z}_{1}\overline{z}_{2}=2Re(\overline{z}_{1}\overline{z}_{2})$，所以

$$
\left|z_{1}+z_{2}\right|^{2}=\left|z_{1}\right|^{2}+\left|z_{2}\right|^{2}+2\mathrm{Re}\left(z_{1}\overline{z}_{2}\right).
$$

又因为

$$
\mathrm{Re}(z_{1}\overline{z}_{2})\leqslant\mid z_{1}\overline{z}_{2}\mid=\mid z_{1}\mid\mid\overline{z}_{2}\mid=\mid z_{1}\mid\mid z_{2}\mid,
$$

故

$$
\left|z_{1}+z_{2}\right|^{2}\leqslant\left|z_{1}\right|^{2}+\left|z_{2}\right|^{2}+2\left|z_{1}\right|\left|z_{2}\right|=(\left|z_{1}\right|+\left|z_{2}\right|)^{2},
$$

将上式两边开方即得所要证明的三角不等式.

例 1.5 已知河面上某点水流的速度 v=2-3i，求速度的大小和方向.

解 速度的大小为复数 v=2-3i 的模

$$
|v|=\sqrt{2^{2}+(-3)^{2}}=\sqrt{13},
$$

方向由辐角 $\arg v$ 确定. 由于复数 v 的实部为正, 虚部为负, 所以

$$
\arg v=\arctan\frac{-3}{2}=-\arctan\frac{3}{2},
$$

即速度指向与正实轴夹角为 $-\arctan\frac{3}{2}$的方向.

复数乘积和商的模与辐角 利用欧拉公式和三角函数的加法定理容易证明下列等式：

$$
\mathrm{e}^{\mathrm{i}\theta_{1}}\mathrm{e}^{\mathrm{i}\theta_{2}}=\mathrm{e}^{\mathrm{i}(\theta_{1}+\theta_{2})},\quad\frac{\mathrm{e}^{\mathrm{i}\theta_{1}}}{\mathrm{e}^{\mathrm{i}\theta_{2}}}=\mathrm{e}^{\mathrm{i}(\theta_{1}-\theta_{2})}. \tag{1.1.5}
$$

> **想一想**　试证明等式(1.1.5)

由等式(1.1.5)及复数的指数表示式，立即可得复数 $z_{1}=r_{1}\mathrm{e}^{\mathrm{i}\theta_{1}}$ 与 $z_{2}=r_{2}\mathrm{e}^{\mathrm{i}\theta_{2}}$ 的乘积与商的指数表示式：

$$
\begin{aligned}z_{1}z_{2}&=r_{1}r_{2}\mathrm{e}^{\mathrm{i}\theta_{1}}\mathrm{e}^{\mathrm{i}\theta_{2}}=r_{1}r_{2}\mathrm{e}^{\mathrm{i}(\theta_{1}+\theta_{2})},\\\frac{z_{1}}{z_{2}}&=\frac{r_{1}\mathrm{e}^{\mathrm{i}\theta_{1}}}{r_{2}\mathrm{e}^{\mathrm{i}\theta_{2}}}=\frac{r_{1}}{r_{2}}\mathrm{e}^{\mathrm{i}(\theta_{1}-\theta_{2})}.\end{aligned}
$$

于是有

$$
\mid z_{1}z_{2}\mid=\mid z_{1}\mid\mid z_{2}\mid,\quad\operatorname{Arg}(z_{1}z_{2})=\operatorname{Arg}z_{1}+\operatorname{Arg}z_{2} \tag{1.1.6}
$$

$$
\left|\frac{z_{1}}{z_{2}}\right|=\frac{\mid z_{1}\mid}{\mid z_{2}\mid},\quad\operatorname{Arg}\left(\frac{z_{1}}{z_{2}}\right)=\operatorname{Arg}z_{1}-\operatorname{Arg}z_{2} \tag{1.1.7}
$$

(1.1.6)式表示，两个复数乘积的模等于它们模的乘积，辐角等于它们的辐角之和；(1.1.7)式表示，两个复数商的模等于它们模的商，辐角等于被除数与除数的辐角之差。它们分别被称为复数乘积和商的模与辐角公式。对于这两个公式有两点值得注意：

(1)要正确理解关于辐角的两个等式。由于辐角的多值性，两等式的两端都是由无穷多个数构成的数集，因此都属于集合等式。就是说，等式两端可能取值的全体是相同的，对于左端的任一值，右端必有一值与它相等，并且反过来也成立。例如，设 $z_{1} = -1$， $z_{2} = i$，则 $z_{1}z_{2} = -i$，并且 $\arg z_{1} = \pi + 2n\pi$， $\arg z_{2} = \frac{\pi}{2} + 2m\pi$（ $n, m = 0, \pm1, \pm2, \cdots$）， $\arg z_{1}z_{2} = -\frac{\pi}{2} + 2k\pi$（ $k = 0, \pm1, \pm2, \cdots$）。按等式（1.1.6）则有$\frac{3}{2}\pi+2(m+n)\pi=-\frac{\pi}{2}+2k\pi$

因此，使该式成立的充要条件是 k=m+n+1. 这就是说，对于 m 和 n 的一组确定的值，总可以选取 k 的值，使 k=m+n+1，反过来也成立.譬如，若取 m=n=0，可取 k=1；若取 k=-1，可取 m=0, n=-2 或 m=-2, n=0 等.

(2) **乘积的模与辐角公式**(1.1.6)的几何意义.它说明, **表示乘积 $z_{1}z_{2}$的向量**

是由表示 $z_1$ 的向量旋转一个角度 $\arg z_2$ 并伸长（或缩短）到 $|z_2|$ 倍得到的（图1.4）.特别，当 $|z_2| = 1$ 时，乘法变成了单纯的旋转；当 $\arg z_2 = 0$ 时，乘法变成了单纯的伸长（或缩短）.例如， $iz$ 相当于将 $z$ 逆时针旋转 $\frac{\pi}{2}$， $-z$ 相当于将 $z$ 顺时针旋转 $\pi$.因此，若在具体问题中需要对向量进行旋转，则可利用复数乘积的模与辐角公式的几何意义来实现.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//10ab97b5-ae7f-4e1c-b145-44d5bbc309a7/markdown_2/imgs/img_in_image_box_567_562_801_761.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A19%3A58Z%2F-1%2F%2F5b96045e02504fdc56fae57bbe8f85256cffc485966b8169b77d911a6d6c9dca"/></div>

<div style="text-align:center">图1.4</div>

### 1.3 复数的乘幂与方根

利用数学归纳法不难将(1.1.5)式中两个复数的乘积公式推广到 n 个复数 $z_{k}=r_{k}\mathrm{e}^{\mathrm{i}\theta_{k}}(k=1,2,\cdots,n)$ 的乘积：

$$
\begin{aligned}z_{1}z_{2}\cdots z_{n}&=r_{1}r_{2}\cdots r_{n}\left[\cos\left(\theta_{1}+\theta_{2}+\cdots+\theta_{n}\right)+\mathrm{i}\sin\left(\theta_{1}+\theta_{2}+\cdots+\theta_{n}\right)\right]\\&=r_{1}r_{2}\cdots r_{n}\mathrm{e}^{\mathrm{i}\left(\theta_{1}+\theta_{2}+\cdots+\theta_{n}\right)}.\end{aligned}
$$

在上式中，取 $z_k = z = re^{i\theta}$ ( $k=1,2,\cdots,n$)，即得 $z$ 的 $n$ 次乘幂（即 $n$ 个相同非零复数 $z$ 的乘积） $z^n$ 的指数表示式和三角表示式：

$$
z^{n}=\underbrace{z z\cdots z}_{n \text{个} }=r^{n}\mathrm{e}^{\mathrm{i}n\theta}=r^{n}(\cos n\theta+\mathrm{i}\sin n\theta). \tag{1.1.8}
$$

特别，当 $\left|z\right|=r=1$ (即 $z=\cos\theta+\sin\theta$) 时，就得到棣莫弗 (De Moivre) 公式

$$
\left(\cos\theta+\mathrm{i}\sin\theta\right)^{n}=\cos n\theta+\mathrm{i}\sin n\theta.
$$

对于给定的非零复数 z, n 次方程 $w^{n}=z$ ( $n \geqslant 2$, 整数) 的根 w 称为 z 的 n 次方根, 记作 $w=\sqrt[n]{z}$. 为求根 w, 令

$$
z=r\left(\begin{array}{c}\cos\theta+\mathrm{i}\sin\theta\\ \end{array}\right),\quad w=\rho\left(\begin{array}{c}\cos\varphi+\mathrm{i}\sin\varphi\\ \end{array}\right),
$$

则由棣莫弗公式，

$$
\rho^{n}(\cos n\varphi+\mathrm{i}\sin n\varphi)=r(\cos\theta+\mathrm{i}\sin\theta),
$$

从而有

$$
\rho^{^{n}}=r\;,\quad\cos n\varphi=\cos\theta\;,\quad\sin n\varphi=\sin\theta.
$$

由此易得

$$
\rho=\sqrt[n]{r},\quad n\varphi=\theta+2k\pi\quad(k=0,\pm1,\pm2,\cdots),
$$

解上列两个方程得

$$
\rho=\sqrt[n]{r}\left( \text{取算术根} \right),\quad\varphi=\frac{\theta+2k\pi}{n}.
$$

因此,z 的 n 次方根为

$$
w=\sqrt[n]{z}=\sqrt[n]{r}\left(\cos\frac{\theta+2k\pi}{n}+\mathrm{i}\sin\frac{\theta+2k\pi}{n}\right). \tag{1.1.9}
$$

当 k=0,1,2,\cdots,n-1 时，得到 n 个不同的根：

$$
\begin{aligned}&w_{0}=\sqrt[n]{r}\left(\cos\frac{\theta}{n}+\mathrm{i}\sin\frac{\theta}{n}\right),\\&w_{1}=\sqrt[n]{r}\left(\cos\frac{\theta+2\pi}{n}+\mathrm{i}\sin\frac{\theta+2\pi}{n}\right),\\ \end{aligned}
$$

$$
w_{n-1}=\sqrt[n]{r}\left[\cos\frac{\theta+2(n-1)\pi}{n}+\sin\frac{\theta+2(n-1)\pi}{n}\right]
$$

当 k 取其他整数时，这些根又重复出现。读者不难验证， $w_{n}=w_{0}, w_{n+1}=w_{1}$ 等。故非零复数 z 的 n 次方根只有 n 个不同值，它们在几何上就是以原点为中心 $\sqrt[n]{r}$ 为半径的圆的内接正 n 边形的 n 个顶点（图 1.5）。

**例1.6**　求 $\sqrt[3]{-8}$，并说明-8的三次方根的几何意义.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//26dd9d82-25fc-4f69-aeaa-33a3d820e97b/markdown_0/imgs/img_in_image_box_563_973_809_1177.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A04Z%2F-1%2F%2F534157c45511e1baef4c0425fe88e5dd2f020429b05fcfa7575a216831a971ef"/></div>

<div style="text-align:center">图1.5</div>

解 因为 $-8 = 8 (\cos \pi + i \sin \pi)$，故

$$
\sqrt[3]{-8}=\sqrt[3]{8}\left(\cos\frac{\pi+2k\pi}{3}+\sin\frac{\pi+2k\pi}{3}\right)\quad(k=0,1,2).
$$

从而-8的三个三次方根为

$$
w_{0}=2\left(\cos\frac{\pi}{3}+\mathrm{i}\sin\frac{\pi}{3}\right)=1+\sqrt{3}\mathrm{i},
$$

$$
w_{1}=2(\cos\pi+\mathrm{i}\sin\pi)=-2,
$$

$$
w_{2}=2\left(\cos\frac{5\pi}{3}+\mathrm{i}\sin\frac{5\pi}{3}\right)=1-\sqrt{3}\mathrm{i}.
$$

它们就是内接于中心在原点，半径为2的圆的正三角形的三个顶点.

### 1.4 复数在几何上的应用举例

利用复数及其运算的几何意义，一方面很多平面图形能用适当的复数形式的方程（或不等式）来表示；另一方面，也能由给定的复数形式的方程（或不等式）来确定它所表示的平面图形。从而，可以利用复数研究某些平面几何问题。

**例 1.7**　用复数形式的方程来表示通过两点 $z_{1}=x_{1}+iy_{1}$ 与 $z_{2}=x_{2}+iy_{2}$ 的直线与直线段.

解 我们知道，通过点 $(x_{1},y_{1})$与点 $(x_{2},y_{2})$的平面直线可以用参数方程表示为

$$
\left\{\begin{aligned}x&=x_{1}+t\left(x_{2}-x_{1}\right),\\ y&=y_{1}+t\left(y_{2}-y_{1}\right),\end{aligned}\quad t\in\left(-\infty,+\infty\right).\right.
$$

因此，只要令 $z = x + iy$，就可以得到该直线的复数形式的参数方程 $z = z_1 + t(z_2 - z_1)$， $t \in (-\infty, +\infty)$。由此得知连接点 $z_1$ 与 $z_2$ 的直线段的复数形式的参数方程为 $z = z_1 + t(z_2 - z_1)$， $t \in [0,1]$。特别，取 $t = \frac{1}{2}$，得知该直线段的中点为 $z = \frac{z_1 + z_2}{2}$。

> **想一想**　你能将三点 $z_{1}, z_{2}, z_{3}$共线的充要条件的证明步骤写出来吗？

利用此例中通过点 $z_{1}$ 与 $z_{2}$ 的直线的复数形式的参数方程易知，平面上三点 $z_{1}, z_{2}, z_{3}$ 共线的充要条件为

$$
\frac{z_{3}-z_{1}}{z_{2}-z_{1}}=t\quad(t \text{为非零实数} ).
$$

例 1.8 说明下列方程所表示的平面图形：

(1) $\left|z+i\right|=2$; (2) $\left|z-2i\right|=\left|z+2\right|$; (3) $\left|z\right|>1$, 且 $\mathrm{Im}(z)>0$.

解 （1）根据复数模的几何意义易见，方程 $\left|z+i\right|=2$ 表示复平面上与点 -i 距离为 2 的所有点的轨迹，它就是中心在 -i，半径为 2 的一个圆周。令 $z=x+iy$，易得该方程的直角坐标形式为

$$
x^{2}+(y+1)^{2}=4.
$$

(2)该方程表示到点2i与-2距离相等的所有点的轨迹，所以，它就是连接点2i与-2的线段的中垂线。令 $z=x+iy$，利用复数模的定义容易求得中垂线的方程为y=-x。

(3)不等式 $\left|z\right|>1$ 表示位于单位圆周 $\left|z\right|=1$ 之外所有点的集合，而 $\mathrm{Im}(z)>0$ 表示上半复平面，因此，它们的联立式表示上述两个集合的交集，也就是单位圆外部包含在上半复平面的部分（图1.6中阴影部分）.

例 1.9 已知正三角形的两个顶点为 $z_{1}=1, z_{2}=2+i$，求它的另一个顶点.

解 正三角形的另一个顶点是将表示 $z_{2}-z_{1}$ 的向量绕 $z_{1}$ 旋转 $\frac{\pi}{3}$ (或 $-\frac{\pi}{3}$) 所得到的向量的终点 $z_{2}$ (或 $z_{2}'$)。如图 1:7 所示。根据复数乘积的几何意义我们有

$$
\begin{aligned}z_{3}-z_{1}&=e^{\frac{\pi}{3}i}(z_{2}-z_{1})=\left(\frac{1}{2}+\frac{\sqrt{3}}{2}i\right)(1+i)\\&=\left(\frac{1}{2}-\frac{\sqrt{3}}{2}\right)+\left(\frac{1}{2}+\frac{\sqrt{3}}{2}\right)i,\end{aligned}
$$

所以

$$
z_{3}=\frac{3-\sqrt{3}}{2}+\frac{1+\sqrt{3}}{2}i
$$

类似可得 $z_{3}^{\prime}=\frac{3+\sqrt{3}}{2}+\frac{1-\sqrt{3}}{2}\mathrm{i}$.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//26dd9d82-25fc-4f69-aeaa-33a3d820e97b/markdown_2/imgs/img_in_image_box_96_1002_367_1166.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A06Z%2F-1%2F%2F396c1f9f0a6752a5e8885b97c4622e99ce07c7503b50b7593e26df14413e841d"/></div>

<div style="text-align:center">图1.6</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//26dd9d82-25fc-4f69-aeaa-33a3d820e97b/markdown_2/imgs/img_in_image_box_536_992_763_1167.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A06Z%2F-1%2F%2Fe0be6ebf48b30bb293767ba12e72f5ecd1a8f8e6daf3cd2135d94de300f093eb"/></div>

<div style="text-align:center">图1.7</div>

### 1.5 复球面与无穷远点

复数除了可以用平面上的点或向量表示外，还可以用球面上的点来表示.这种方法是借用地图制图学中将地球投影到平面上的测地投影法，建立复平面与球面上的点之间的一一对应，并引入所谓无穷远点。

取一个与复平面切于原点 z=0 的球面，球面上的点 S 与原点重合（图 1.8）。过 S 作垂直于复平面的直线与球面相交于点 N，称 N 为北极，S 为南极。

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//d7bbbe08-98e8-4b6f-820f-19c780f791b8/markdown_0/imgs/img_in_image_box_543_198_806_381.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A04Z%2F-1%2F%2Ff72e915bfe4e30c628ffe4451d5bc57aacb10f07d4eb0dc7706198c38a67a690"/></div>

<div style="text-align:center">图1.8</div>

对于复平面上的任一点 z，如果用一直线段将点z 与北极 N 连接起来，那么该直线段必与球面相交于异于 N 的点 P. 反之，对于球面上任一异于 N 的点 P，用一直线段将 P 与 N 连接起来，该直线段的延长线就与复平面相交于一点 z. 这样，球面上的点，除去北极 N 外，与复平面上的点之间就建立了一一对应关系，从而也与复数集中的数之间建立了一一对应. 所以可以用球面上的点来表示复数.

但是，还没有复平面上的一个点（一个复数）与球面上的北极 N 相对应。从图1.8易见，当点 z 在复平面上无限远离原点时，或者说，当复数 z 的模 $\left|z\right|$ 无限变大时，点 P 就无限地接近于 N。为了使复平面上的点与球面上的所有点都能一一对应起来，我们在复平面上引入唯一的一个模为无穷大的假想点，称之为无穷远点，使它与球面上点 N 相对应。相应地，在复数集中引入唯一的一个复数无穷大，

记作 $\infty$，使它与复平面上的无穷远点相对应。因而球面上的北极 N 就是复数 $\infty$ 的几何表示。这样一来，球面上的每个点就有唯一的一个复数与它对应，称这样的球面为复球面。

> **注意**　实变函数中的 $+ \infty$ 与 $- \infty$ 同复变函数中 $\infty$ 的含义是有区别的，而且在复变函数中，复数 $\infty$ 是没有正负之分的，它可以看成是无穷远点的记号.

对于复数 $\infty$，实部、虚部与辐角的概念均无意义，但它的模则规定为正无穷大，即 $\left|\infty\right|=+\infty$。

我们把包括无穷远点的复平面称为扩充复平面，常记作 $C^* = C \cup \{\infty\}$。不包括无穷远点的复平面称为有限平面，或称复平面。

为了今后的需要，对于复数 $\infty$的四则运算作如下规定：

加、减法： $\alpha \pm \infty = \infty \pm \alpha = \infty$ ( $\alpha \neq \infty$);

乘法： $\alpha \cdot \infty = \infty \cdot \alpha = \infty (\alpha \neq 0)$；

除法： $\frac{\alpha}{\infty}=0,\frac{\infty}{\alpha}=\infty$ ( $\alpha\neq\infty$), $\frac{\alpha}{0}=\infty$ ( $\alpha\neq0$,但 $\alpha$可为 $\infty$).

其他运算： $\infty \pm \infty, 0 \cdot \infty, \frac{\infty}{\infty}, \frac{0}{0}$ 等均无意义.

今后如无特殊声明，所谓“平面”一般仍指有限平面，“点”仍指有限平面上的点。

## 第二节 复变函数及其极限与连续性

本节简要介绍复变函数的概念，着重阐述复变函数的几何意义——从复平面上的点集到点集的映射，然后将极限与连续性概念推广到复变函数.

### 2.1 复平面上的区域

区域的概念 复平面 C 上以 $z_{0}$ 为中心, $\delta > 0$ 为半径的圆 $\left|z - z_{0}\right| < \delta$ 内的点所构成的点集称为 $z_{0}$ 的邻域（图 1.9）, 记作 $\partial D$

$$
U(z_{0},\delta)=\left\{z\in\mathbf{C}\mid\mid z-z_{0}\mid<\delta\right\}.
$$

不包含 $z_0$ 自身的 $z_0$ 的邻域称为 $z_0$ 的去心邻域，记作 $\mathring{U}(z_0, \delta) = \{z \in \mathbf{C} \mid 0 < |z - z_0| < \delta\} = U(z_0, \delta) \setminus \{z_0\}$.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//d7bbbe08-98e8-4b6f-820f-19c780f791b8/markdown_1/imgs/img_in_image_box_576_561_811_728.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A05Z%2F-1%2F%2Fb515a14ad50f730a82a5a2455f9f13b7d7a8f51c92c6240a01407e3875e37fa6"/></div>

<div style="text-align:center">图1.9</div>

类似地，无穷远点 $\infty$的邻域定义为 $U(\infty,M)=\{z\in\mathbf{C}^{*}\mid|z|>M\},\infty$的去心邻域定义为 $\mathring{U}(\infty,M)=U$

$(\infty, M) \setminus \{\infty\}$，其中 M>0 为实数.

设 $G \subseteq C$ 为一点集， $z_0 \in G$。若存在 $z_0$ 的一个邻域 $U(z_0, \delta) \subseteq G$，则称 $z_0$ 为 $G$ 的内点；若 $G$ 中的每个点都是它的内点，则称 $G$ 为开集。

点集 $D \subseteq C$ 称为一个区域，若它满足下列两个条件：

(1)D 是一个开集；

(2)D 是一个连通集，就是说，D 内任何两点都能用完全属于 D 的一条折线连接起来（图 1.9）

设 D 为一区域. 若某点 $z_{0}$ 的任一邻域内既含有 D 中的点又含有不属于 D 中的点, 则称 $z_{0}$ 为 D 的边界点. 由 D 的所有边界点构成的集合称为 D 的边界, 记作 $\partial D$.

注意，区域不包含它的边界点.区域D与它的边界所构成的点集称为闭区域或闭域，记作 $\overline{D}$. 一个区域的边界可能由几条曲线和一些离散的点构成.

如果一个区域 D 能被包含在以原点为中心的某一圆内，即存在一个正数 M，使得 D 中的每个点 z 都满足 $|z| \leq M$，那么称 D 为有界区域，否则称 D 为无界区域.

例如，设 $D = \{z \in \mathbb{C} \mid r_1 < |z - z_0| < r_2\}$，易见 $D$ 是一个有界区域，其边界由圆周 $|z - z_0| = r_1$ 和 $|z - z_0| = r_2$ 组成（图 1.10(a)），称为圆环域。如果在其中挖去一条（或几条）曲线和一个（或几个）点，它仍然构成一个有界区域，只是该区域的边界由上述两个圆周、一条（或几条）曲线以及一个（或几个）点组成（图 1.10(b)）。圆的外部 $|z - z_0| > R$、上半平面 $\mathrm{Im}(z) > 0$、角形域 $0 < \arg z < \varphi$ 和带形域 $a < \mathrm{Im}(z) < b$ 等都是无界区域。

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//d7bbbe08-98e8-4b6f-820f-19c780f791b8/markdown_2/imgs/img_in_image_box_178_483_383_650.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A06Z%2F-1%2F%2F96fefe0790fffab84cdb63ea160521360a111130c997fca0093f65b0e5ded29a"/></div>

<div style="text-align:center">(a)</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//d7bbbe08-98e8-4b6f-820f-19c780f791b8/markdown_2/imgs/img_in_image_box_440_485_665_649.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A06Z%2F-1%2F%2Fb19fb02ae6c3a4f11475f9d38f37988a3596097c1140a3ab50a3342ce083651a"/></div>

<div style="text-align:center">(b)</div>

<div style="text-align:center">图1.10</div>

简单曲线及单连通和多连通域 我们知道，一条平面连续曲线 C 可以用参数方程

$$
x=x(t),\quad y=y(t),\quad t\in[a,b]
$$

来表示，其中 $x(t)$, $y(t)$ 都是 $[a,b]$ 上的连续实变函数。如果令 $z(t)=x(t)+iy(t)$，那么该曲线也可以用复数形式的参数方程 $z=z(t)(t\in[a,b])$ 来表示， $z(a)$ 与 $z(b)$ 分别称为曲线 C 的起点和终点。若 $x(t)$, $y(t)$ 在 $[a,b]$ 上连续，则称 C 是连续曲线。若 $x'(t)$ 与 $y'(t)$ 在 $[a,b]$ 上连续，并且 $\forall t\in[a,b]$，都有 $[x'(t)]^2 + [y'(t)]^2 \neq 0$，则称 C 是光滑曲线。由几条光滑曲线连接而成的曲线称为分段光滑曲线。

设 $C: z = z(t) (t \in [a, b])$ 是一条连续曲线，对于满足 $a < t_1 < b$ 和 $a \leq t_2 \leq b$ 的 $t_1$ 与 $t_2$，当 $t_1 \neq t_2$ 时而有 $z(t_1) = z(t_2)$，称点 $z(t_1)$ 为 C 的重点。没有重点的连续曲线称为简单曲线或若尔当（Jordan）曲线，起点与终点重合（即 $z(a) = z(b)$）的简单曲线称为简单闭曲线。由此可见，简单曲线自身不会相交，而简单闭曲线也只有起点与终点重合（图 1.11）。

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//ab2651ff-b1d3-47a9-9fa9-b96f652109ce/markdown_0/imgs/img_in_image_box_62_63_222_182.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A04Z%2F-1%2F%2Faf9b1c9c75be1a14be382fc2c1bcb4812609fc8556919736df8896f6820bc60f"/></div>

<div style="text-align:center">(a) 简单曲线</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//ab2651ff-b1d3-47a9-9fa9-b96f652109ce/markdown_0/imgs/img_in_image_box_263_73_398_194.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A04Z%2F-1%2F%2Fdf8cdc98495841ebe3b4899f63e96810c2c5331c2732ede687b7fe3b8f2df02c"/></div>

<div style="text-align:center">（b）简单闭曲线</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//ab2651ff-b1d3-47a9-9fa9-b96f652109ce/markdown_0/imgs/img_in_image_box_453_83_596_203.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A04Z%2F-1%2F%2F799b56707af91a7520bfc300ed439d5b69bb08ff2f0a346e09da8e7c898bafbd"/></div>

<div style="text-align:center">(c) 非简单曲线</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//ab2651ff-b1d3-47a9-9fa9-b96f652109ce/markdown_0/imgs/img_in_image_box_628_89_777_195.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A04Z%2F-1%2F%2F38c041d9490fa4244a1c234ef78ad6ea6702ddb00ffbb3be8cbe9aa9f97fff22"/></div>

<div style="text-align:center">图1.11</div>

<div style="text-align:center">(d) 非简单闭曲线</div>

简单闭曲线有一个直观上很容易理解的重要性质，就是下面的所谓若尔当定理：任一简单闭曲线C把复平面唯一地分成三个互不相交的点集：一个是有界区域，称为C的内部；一个是无界区域，称为C的外部；另一个就是C，它是两个区域的公共边界。（证明从略）

复平面上的区域也有单连通与多连通之分.若在区域 D 内任意作一条简单闭曲线,其内部总属于 D,则称 D 为单连通域;不是单连通域的区域称为多连通域.

一条简单闭曲线的内部是单连通域。单连通域 $D$ 有这样的特征：属于 $D$ 的任一简单闭曲线可以在 $D$ 内经过连续变形而收缩成 $D$ 内的一点，而多连通域不具有这样的特征。例如，圆周 $|z-z_0|=R$ 的内部、上半平面 $\mathrm{Im}(z)>0$、角形域 $0<\arg(z)<\varphi$、带形域 $a<\mathrm{Im}(z)<b$ 等都是单连通域，而圆周 $|z-z_0|=R$ 的外部，圆环域 $r<|z-z_0|<R$ ( $r\geqslant0,R<+\infty$) 等都是多连通的。

### 2.2 复变函数的概念

复变函数的定义 复变函数的定义是一元实变函数定义的直接推广，只要将定义中的“实数”改为复数就可以了.

**定义 1.1**　设 $G \subseteq C$ 是一复数集。如果存在一个确定的法则 $f$，使得对于每个 $z \in G$，按此法则就有唯一的复数 $w$ 与它相对应，那么称 $f$ 为定义在 $G$ 上的一个单值复变函数，记作 $w = f(z) (z \in G)$。其中集合 $G$ 称为函数 $f$ 的定义域，记作 $D(f) = G$。对应于 $G$ 中所有 $z$ 的一切 $w$ 值的集合 $G^*$，称为函数 $f$ 的值域，记作 $R(f) = G^*$。如果每个 $z \in G$ 对应于多个或无穷多个 $w$ 的值，那么称 $f$ 是一个多值复变函数。

函数的定义域通常是复平面上的一个区域。今后如无特别说明，所讨论的函数均指单值函数。

例如， $w = az + b$（ $a, b$ 为复常数）， $w = z^2$， $w = \overline{z}$ 等都是定义在复平面 $\mathbb{C}$ 上的单值函数；而 $w = \frac{1}{\sqrt{z}}$， $w = \sqrt[n]{z}$（ $z \neq 0$， $n$ 为大于 1 的正整数）， $w = \arg z$（ $z \neq 0$）等都是定义在区域$G = \mathbb{C} \setminus \{0\}$ 上的多值函数.

设 $w = f(z)$ 是定义在 G 上的一个复变函数. 令 $z = x + \mathrm{i}y$, $w = u + \mathrm{i}v$, 那么 u 与 v 都随 x, y 而变, 从而该函数就确定了 G 上的两个二元实变函数

$$
u=u\left(x,y\right),\quad v=v\left(x,y\right).
$$

如果给定两个定义在 $G$ 上的二元实变函数 $u = u(x, y)$, $v = v(x, y)$, 那么也能确定一个 $G$ 上的复变函数 $w = u(x, y) + iv(x, y) = f(z)$, 其中 $z = x + iy$. 因此, 一个复变函数就对应于两个二元实变函数. 例如, 考察函数 $w = z^2 (z \in \mathbb{C})$. 令 $z = x + iy$, $w = u + iv$, 则由 $u + iv = (x + iy)^2 = x^2 - y^2 + 2xyi$ 易知该函数对应于两个二元实变函数 $u = x^2 - y^2$, $v = 2xy$.

一个复变函数与两个二元实变函数的对应关系不但可以使我们利用实变函数的方法研究复变函数(例如, 即将介绍的复变函数的极限与连续性等)问题, 而且也可以利用复变函数的理论研究实变函数的某些问题.

复变函数的几何表示——映射的概念 在高等数学课程中，常常把函数用几何图形表示出来。这些几何图形既可以直观地帮助我们理解并研究函数的性态，又可以用微积分的方法研究一些相关的几何问题。我们自然要问，能否用几何图形来表示复变函数呢？上面已经指出，复变函数实际上反映了两对实变量 x, y 与 u, v 之间的对应关系，涉及四个变量，因此，不能用同一个平面或者三维空间中的几何图形来表示，必须将它看成两个复平面上点集之间的对应关系。如果取 z 平面上的点表示自变量 z 的值，w 平面上的点表示函数值 w，那么一个复变函数 $w = f(z) (z \in G)$ 就可以看成是从 z 平面上的点集 G（定义域）到 w 平面上的点集 $G^*$（值域）的一个映射（或变换）。称 $w \in G^*$ 是 $z \in G$ 在该映射下的像，而 z 称为 w 在该映射下的原像（图 1.12）。

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//ab2651ff-b1d3-47a9-9fa9-b96f652109ce/markdown_1/imgs/img_in_image_box_159_889_680_1079.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A05Z%2F-1%2F%2Fb255c4d3f81eeaa99ad76e1df37e526e73ba3e1d86479e5a1361421867c3dc3f"/></div>

<div style="text-align:center">图1.12</div>

例如，函数 $w = \overline{z}$ 将点 $z_{1} = 2 + 3i$ 映射成点 $w_{1} = 2 - 3i$；将点 $z_{2} = 1 - 2i$ 映射成点 $w_{2} = 1 + 2i$（图 1.13(a)）。由于它将 z 平面上的任意一点 $z = x + iy$ 映射成 w 平面上的点 w=x-iy，所以，如果将 z 平面与 w 平面重叠起来，那么该函数就是一个关于实轴的对称映射。因此，通过该映射，z 平面上的任一图形的像就是关于实轴对称的一个全同图形（图 1.13(b)）。

<div style="text-align:center">(2)</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//ab2651ff-b1d3-47a9-9fa9-b96f652109ce/markdown_2/imgs/img_in_image_box_82_193_516_418.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A06Z%2F-1%2F%2F92b5a52ef99331340c1bd24fd9c527bc5e6f9d034fedaf6506c6331c763c0253"/></div>

<div style="text-align:center">(a)</div>

<div style="text-align:center">(20)</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//ab2651ff-b1d3-47a9-9fa9-b96f652109ce/markdown_2/imgs/img_in_image_box_567_201_745_419.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A06Z%2F-1%2F%2F1c17e3d581e3b48da1177a73da5d665402bec973c393e97773540e384516226e"/></div>

<div style="text-align:center">图1.13</div>

<div style="text-align:center">(b)</div>

再来考察函数 $w = z^2$ 所构成的映射。不难验证，它把 $z$ 平面上的点 $i, 1+2i, -1$ 分别映射成 $w$ 平面上的点 $-1, -3+4i, 1$。根据乘积的辐角公式（1.1.6），它将 $z$ 的辐角增大一倍。因此， $z$ 平面的角形域 $0 < \arg z < \alpha$ 映射成 $w$ 平面上的角形域 $0 < \arg w < 2\alpha$。

由于 $w = z^{2}$ 对应于两个二元实变函数

$$
u=x^{2}-y^{2},\quad v=2xy, \tag{1.2.1}
$$

因此不难得知，它将z平面上的两族等轴双曲线 $x^{2}-y^{2}=c_{1}$与2xy=c_{2}分别映射成w平面上的两族平行直线 $u=c_{1}$与 $v=c_{2}$（图1.14），把图1.14（a）中的两块阴影部分映成w平面上的同一长方形（图1.14（b）中的阴影部分）.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//ab2651ff-b1d3-47a9-9fa9-b96f652109ce/markdown_2/imgs/img_in_image_box_126_881_430_1192.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A06Z%2F-1%2F%2F006b2b6b18edd7419b252409f4b6a9d41c154e6283773deda01bd0e127041798"/></div>

<div style="text-align:center">(a)</div>

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//ab2651ff-b1d3-47a9-9fa9-b96f652109ce/markdown_2/imgs/img_in_image_box_472_915_697_1156.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A06Z%2F-1%2F%2F4854cd18948cd32a384ab9cb259b5e7305177513f317d8fd6330bcf179af308c"/></div>

<div style="text-align:center">(b)</div>

<div style="text-align:center">图1.14</div>

> **想一想**　你能写出两个复变函数的复合函数的定义吗？

复变函数的复合函数与反函数 复合函数与反函数的概念也可以推广到复变函数，而且它们的定义在形式上也与实变函数相同。例如，反函数可以定义如下：设函数 $w = f(z)$ 的定义域为 z 平面上的点集 G，值域为 w 平面上的点集 $G^*$。那么，对于每个点 $w \in G^*$ 必对应着 G 中的一个（或几个）点，从而确定了 $G^*$ 上的一个单值（或多值）函数 $z = g(w)$，称它为函数 $w = f(z)$ 的反函数（或映射 $w = f(z)$ 的逆映射），记作 $z = f^{-1}(w) = g(w)$。由此，对于任意的 $w \in G^*$，恒有 $w = f[f^{-1}(w)]$。当反函数是单值函数时，还有

$$
z=f^{-1}\left[f(z)\right],\quad z\in G.
$$

如果 $f$ 为定义在 $G$ 上值域为 $G^{*}$ 的一个函数，并且它与它的反函数 $z=f^{-1}(w)$ 都是单值的，那么就称函数 $w=f(z)$ 是从定义域 $G$ 到值域 $G^{*}$ 的一一映射，此时还称集合 $G$ 与 $G^{*}$ 是一一对应的。设 $w=f(z)$ 是定义在区域 $G$ 上的函数，若对 $G$ 的任意两个不同点 $z_{1}$ 与 $z_{2}$，都有 $f(z_{1}) \neq f(z_{2})$，则称 $w=f(z)$ 是 $G$ 上的单叶函数。易见，$f$ 是 $G$ 上（值域为 $G^{*}$）单叶函数的充要条件为 $f$ 是 $G$ 到 $G^{*}$ 的一一映射。例如，$w=z^{2}$ 就是将上半 $z$ 平面映射到沿正实轴剪开的 $w$ 平面，因而该函数在上半 $z$ 平面是单叶的。

本段最后我们说明复变函数具有明确的物理意义，就是能用复变函数表示平面向量场。前面已经指出，z平面上的任一向量 $A=A_{x}i+A_{y}j$ 可用复数 $A=A_{x}+iA_{y}$ 来表示，所以平面向量场 $A=A_{x}(x,y)i+A_{y}(x,y)j$ 便可用复变函数 $A=A(z)=A_{x}(x,y)+iA_{y}(x,y)$ 来表示。反之，任一复变函数 $w=u(x,y)+iv(x,y)$ 也可对应一个平面向量场 $A=u(x,y)i+v(x,y)j$。例如，一个定常的（即与时间无关的）平面流速场

$$
v=v_{x}(x,y)i+v_{y}(x,y)j
$$

可用复变函数 $v = v(z) = v_x(x, y) + iv_y(x, y)$ 来表示. 一个平面静电场的电场强度向量

$$
E(x,y)=E_{x}(x,y)i+E_{y}(x,y)j
$$

也可以用一个复变函数表示为

$$
E=E(z)=E_{x}(x,y)+\mathrm{i}E_{y}(x,y).
$$

因此，我们能用复变函数来研究平面向量场的有关问题。

### 2.3 复变函数的极限与连续性

复变函数的极限 首先,我们将实变函数的极限概念移植到复变函数中来.

**定义 1.2**　设函数 $w = f(z)$ 定义在 $z_0$ 的某一去心邻域 $\mathring{U}(z_0, \rho)$ 中。若存在一个确定的复数 $A$，使对任意给定的 $\varepsilon > 0$，都有一个 $\delta > 0 (\delta \leq \rho)$，当 $z \in \mathring{U}(z_0, \delta)$ （或 $0 < |z - z_0| < \delta$）时，恒有

$$
\mid f(z)-A\mid<\varepsilon,
$$

则称当 $z \to z_{0}$ 时函数 $f(z)$ 的极限存在，且 A 为当 $z \to z_{0}$ 时 $f(z)$ 的极限，记作

$$
\lim_{z\to z_{0}}f(z)=A, \text{或当} z\to z_{0} \text{时} ,f(z)\to A.
$$

上述定义可以用 $\varepsilon-\delta$语言简单表述为：

$\forall \varepsilon>0, \exists \delta>0$，当 $0<|z-z_0|<\delta$ 时，恒有 $|f(z)-A|<\varepsilon$，

则称 A 为当 $z \to z_{0}$ 时 $f(z)$ 的极限.

与一元实变函数极限类似，定义1.2的几何意义是：当自变量z一旦进入 $z_{0}$的充分小的去心邻域 $\mathring{U}(z_{0},\delta)$时，它的像 $f(z)$就落入A的一个给定的 $\varepsilon$邻域中（图1.15）.

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//df472f2e-7da0-433a-a3bb-fa53d10aae5a/markdown_1/imgs/img_in_image_box_166_586_666_779.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A05Z%2F-1%2F%2Fd77ec8b3230a8b194e394e3221690e9787b4a3835e6cd962dc70baaea399f2db"/></div>

<div style="text-align:center">图 1.15</div>

应当指出的是，虽然从定义的表述形式与几何意义上看，复变函数的极限与一元实变函数的极限十分相似。但是，由于复变函数的自变量 z 在复平面上的一个区域（或集合）中变化，因此，该定义要求当 z 在 $z_{0}$ 的去心邻域中从 $z_{0}$ 的四面八方沿注意这段话指出了当极限概念从一元实变函数推广到复变函数后出现的新情况和新要求，正是导致复变函数理论与实变函数理论不同的根本原因。希望读者在以后的学习中多加注意。

任何路径用任何方式趋于 $z_{0}$时， $f(z)$都要趋于同一个常数A。这比对一元实变函数极限定义的要求（在数轴上x从 $x_{0}$的左、右两侧趋于 $x_{0}$时 $f(x)$都趋于同一常数A）苛刻得多！正因为如此，复变函数中的许多概念与理论比实变函数微积分中相应的概念与理论复杂得多。

利用本节2.2段中介绍的一个复变函数与两个二元实变函数的对应关系，可以将复变函数极限的理论与计算转化为二元实变函数极限的相应问题，这就是下面的定理.

> **注意**　定理1.1是复变函数极限理论中的基本定理. 当给定的复变函数的实部与虚部容易分离时, 它可将求复变函数的极限转化为求两个二元实变函数的极限, 而且还能利用它来证明复变函数极限的许多性质.

**定理 1.1**　设函数 $f(z) = u(x, y) + \mathrm{i}v(x, y)$ 定义于 $z_{0} = x_{0} + \mathrm{i}y_{0}$ 的去心邻域内， $A = u_{0} + \mathrm{i}v_{0}$，则 $\lim_{z \to z_{0}} f(z) = A$ 的充要条件是

$$
\lim_{(x,y)\to(x_{o},y_{o})}u(x,y)=u_{0},\quad\lim_{(x,y)\to(x_{o},y_{o})}v(x,y)=v_{0}. \tag{1.2.2}
$$

证 必要性 设 $\lim_{z\to z}f(z)=A$，由定义 1.2 我们有$\forall \varepsilon>0, \exists \delta>0$, 当 $0<|z-z_0|<\delta$ 时, 恒有 $|f(z)-A|<\varepsilon$.

这就是说，当 $0 < \sqrt{(x - x_0)^2 + (y - y_0)^2} < \delta$ 时，恒有 $|(u + iv) - (u_0 + iv_0)| < \varepsilon$，从而有 $|u - u_0| < \varepsilon$， $|v - v_0| < \varepsilon$，所以 (1.2.2) 式成立。

充分性 设 (1.2.2) 式成立，则 $\forall \varepsilon > 0, \exists \delta > 0$，当 $0 < \sqrt{(x - x_0)^2 + (y - y_0)^2} < \delta$ 时，恒有 $\left| u - u_0 \right| < \frac{\varepsilon}{2}, \left| v - v_0 \right| < \frac{\varepsilon}{2}$。从而有

$$
\left|f(z)-A\right|=\left|\left(u-u_{0}\right)+\mathrm{i}(v-v_{0})\right|\leqslant\left|u-u_{0}\right|+\left|v-v_{0}\right|<\varepsilon,
$$

故 $\lim_{z\to z_{0}}f(z)=A$

根据定理1.1及二元实变函数极限的相应性质，下列性质对于复变函数也成立：

(1)（极限的唯一性）若当 $z\to z_{0}$时 $f(z)$的极限存在，则必定唯一；

(2) (局部有界性) 若 $w = f(z)$ 在 $z \to z_0$ 时的极限存在，则 $f(z)$ 必在 $z_0$ 的某去心邻域内有界；

(3)（有理运算法则）若 $\lim_{z\to z_{0}}f(z)=A,\lim_{z\to z_{0}}g(z)=B$ ，则

$$
\lim_{z\to z_{0}}\left[f(z)\pm g(z)\right]=A\pm B,\lim_{z\to z_{0}}f(z)g(z)=AB,
$$

$$
\lim_{z\to z_{*}}\frac{f(z)}{g(z)}=\frac{A}{B}\quad(B\neq0).
$$

> **想一想**　试证明复变函数极限的性质(2).

**例 1.10**　证明: 当 $z \to 0$ 时, 函数 $f(z) = \frac{\mathrm{Re}(z)}{|z|}$ 的极限不存在.

证法1 令 $z = x + \mathrm{i}y$，则 $f(z) = \frac{x}{\sqrt{x^{2} + y^{2}}}$，从而得

$$
u\left(x,y\right)=\frac{x}{\sqrt{x^{2}+y^{2}}},\quad v\left(x,y\right)=0.
$$

虽然 $\lim_{(x,y)\to(0,0)}v(x,y)=0$，但因当 z 沿直线 y=kx (k 为实常数) 趋于零时，

$$
\lim_{x\to0\atop(y=kx)}u(x,y)=\lim_{x\to0\atop(y=kx)}\frac{x}{\sqrt{x^{2}+y^{2}}}=\lim_{x\to0}\frac{x}{\sqrt{1+k^{2}}\mid x\mid}=\pm\frac{1}{\sqrt{1+k^{2}}}
$$

它随 k 的不同而不同，故 $\lim_{(x,y)\to(0,0)}u(x,y)$ 不存在. 所以由定理 1.1，当 $z\to0$ 时， $f(z)$ 的极限不存在.

证法2 令 $z=r(\cos\theta+\mathrm{i}\sin\theta)$，则

$$
f(z)=\frac{r\cos\ \theta}{r}=\cos\ \theta.
$$

当 $z$ 沿不同的射线 $\arg z = \theta$ 趋于 0 时，$f(z)$ 趋于不同值。例如，当 $z$ 沿正实轴 $\arg z = 0$ 趋于 0 时，$f(z) \to 1$；当 $z$ 沿正虚轴 $\arg z = \frac{\pi}{2}$ 趋于零时，$f(z) \to 0$，所以当 $z \to 0$ 时 $f(z)$ 的极限不存在。

复变函数的连续性 利用极限定义，就可以像实变函数连续性定义一样引入复变函数的连续性.

**定义 1.3**　设函数 $w = f(z)$ 定义在 $z_{0}$ 的一个邻域 $U(z_{0}, \rho)$ 中，若 $\lim_{z \to z_{0}} f(z) = f(z_{0})$，则称 $f(z)$ 在 $z_{0}$ 处连续。若 $f(z)$ 在区域 D 内处处连续，则称 $f(z)$ 在 D 内连续。

由于例1.10中的函数 $f(z)$当 $z\to0$时的极限不存在，所以该函数在原点不连续.

利用定义1.3、定理1.1以及二元实变连续函数的定义，容易证明下面的定理1.2，它将复变函数的连续性也转化为两个二元实变函数的连续性.

**定理 1.2**　函数 $f(z)=u(x,y)+\mathrm{i}v(x,y)$ 在 $z_{0}=x_{0}+\mathrm{i}y_{0}$ 连续的充要条件是： $u(x,y)$ 与 $v(x,y)$ 在 $(x_{0},y_{0})$ 处同时连续.

例如，设函数 $f(z)=\ln(x^{2}+y^{2})+\mathrm{i}(x^{2}-y^{2})$，由于 $u=\ln(x^{2}+y^{2})$在复平面上除原点外处处连续， $v=x^{2}-y^{2}$在复平面上处处连续，所以函数 $w=f(z)$在复平面上除原点外处处连续.

根据定理1.2与复变函数极限的运算法则，还可证明下述结论：

(1) 在 $z_{0}$ 连续的两个复变函数 $f(z)$ 与 $g(z)$ 的和、差、积、商（分母在 $z_{0}$ 不为零）在 $z_{0}$ 处仍连续；

(2) 设函数 $h = g(z)$ 在 $z_{0}$ 连续，函数 $w = f(h)$ 在 $h_{0} = g(z_{0})$ 连续，则复合函数 $w = f[g(z)]$ 在 $z_{0}$ 连续.

由以上结论易知有理整式函数（多项式）

$$
w=P(z)=a_{0}+a_{1}z+a_{2}z^{2}+\cdots+a_{n}z^{n}
$$

（其中 $a_{k}$为复常数）在复平面C上处处连续，而有理分式函数

$$
w=R\left(z\right)=\frac{P\left(z\right)}{Q\left(z\right)}
$$

（其中 $P(z)$ 与 $Q(z)$ 都是多项式）在 C 上除使分母为零的点外处处连续.

> **想一想**　你能给出例1.11中结论的另一种证法吗？

**例 1.11**　证明函数 $f(z)$ 在 $z_{0}=x_{0}+iy_{0}$ 处连续的充要条件是 $\overline{f(z)}$ 在 $z_{0}$ 连续.

证 利用连续的定义.已知 $f(z)$在 $z_0$连续,由定义1.3, $\lim_{z\to z_0}f(z)=f(z_0)$.所以, $\forall\varepsilon>0,\exists\delta>0$,当 $|z-z_0|<\delta$时,恒有 $|f(z)-f(z_0)|<\varepsilon$.又因为

$$
\mid\overline{{f(z)}}-f(\overline{{z_{0}}})\mid=\mid\overline{{f(z)-f(z_{0})}}\mid=\mid f(z)-f(z_{0})\mid,
$$

所以，当 $\left|z-z_{0}\right|<\delta$ 时，恒有 $\left|\overline{f(z)}-\overline{f(z_{0})}\right|<\varepsilon$，故 $\overline{f(z)}$ 在 $z_{0}$ 连续。显然，逆向推理也成立，故结论得证。

在本书第三章中，要用到函数 $f(z)$ 在曲线 $\Gamma$ 上 $z_{0}$ 点处的连续性，它是指当 z 沿曲线 $\Gamma$ 趋于 $z_{0}$ 时 $f(z)$ 的极限为 $f(z_{0})$，即

$$
\lim_{z\to z_{0}}f(z)=f(z_{0}),\quad z\in\Gamma.
$$

可以证明，若函数 $f(z)$在闭曲线或包括端点的曲线段 $\Gamma$上连续，则 $f(z)$在该曲线 $\Gamma$上是有界的，即存在一正实数M，在曲线 $\Gamma$上恒有

$$
\left|f(z)\right|\leq M,\quad z\in\Gamma.
$$

## 习题

1. 求下列复数 z 的实部与虚部、共轭复数、模与辐角：

   (1) $\frac{1}{3+2\mathrm{i}}$；

   (2) $\frac{1}{i}-\frac{3i}{1-i}$;

   (3) $\frac{(3+4\mathrm{i})(2-5\mathrm{i})}{2\mathrm{i}}$;

   (4) $i^{8}-4i^{21}+i$.

2. 当 x, y 等于什么实数时，等式 $\frac{x+1+\mathrm{i}(y-3)}{5+3\mathrm{i}}=1+\mathrm{i}$ 成立？

3. 证明虚单位 i 有这样的性质: $-i = i^{-1} = \overline{i}$.

4. 证明：

   (1) $\left| z \right|^2 = z\overline{z}$; (2) $\overline{z_1 \pm z_2} = \overline{z}_1 \pm \overline{z}_2$;

   (3) $\overline{z_{1}z_{2}} = \overline{z}_{1}\overline{z}_{2}$;

   $$
   \left(\frac{z_{1}}{z_{2}}\right)=\frac{\overline{z}_{1}}{\overline{z}_{2}},z_{2}\neq0;
   $$

   (5) $\overline{z}=z$;

   (6) $\mathrm{Re}(z)=\frac{1}{2}(\bar{z}+z)$, $\mathrm{Im}(z)=\frac{1}{2\mathrm{i}}(z-\bar{z})$.

5. 对任何 $z, z^{2} = |z|^{2}$ 是否成立？如果是，请给出证明；如果不是，对哪些 z 值才成立？

6. 当 $|z| \leq 1$ 时，求 $|z^n + a|$ 的最大值，其中 n 为正整数，a 为复数。

7. 判定下列命题的真假：

   (1)若 c 为实常数，则 $c = \overline{c}$;

   (2) 若 z 为纯虚数，则 $z \neq \overline{z}$;

   (3) i<2i;

   (4)零的辐角是零；

   (5) 仅存在一个数 z，使得 $\frac{1}{z} = -z$;

   (6) $\left|z_{1}+z_{2}\right|=\left|z_{1}\right|+\left|z_{2}\right|$;

   (7) $\frac{1}{\mathrm{i}}\overline{z}=\overline{\mathrm{iz}}$.

8. 将下列复数化为三角表示式和指数表示式：

   (1) i; (2) -1;

   (3) $1 + \mathrm{i}\sqrt{3}$; (4) $1 - \cos\varphi + \mathrm{i}\sin\varphi$ (0≤φ≤π);

   (5) $\frac{2\mathrm{i}}{-1+\mathrm{i}}$; (6) $\frac{(\cos5\varphi+\mathrm{i}\sin5\varphi)^2}{(\cos3\varphi-\mathrm{i}\sin3\varphi)^3}$.

9. 将下列坐标变换公式写成复数的形式：

   (1)平移公式： $\left\{\begin{aligned}x&=x_{1}+a_{1},\\ y&=y_{1}+b_{1};\end{aligned}\right.$

   (2) 旋转公式: $\left\{\begin{aligned}x&=x_{1}\cos\alpha-y_{1}\sin\alpha,\\ y&=x_{1}\sin\alpha+y_{1}\cos\alpha.\end{aligned}\right.$

10. 一个复数乘 -i，它的模与辐角有何改变？

11. 证明： $\left|z_{1}+z_{2}\right|^{2}+\left|z_{1}-z_{2}\right|^{2}=2\left(\left|z_{1}\right|^{2}+\left|z_{2}\right|^{2}\right)$，并说明其几何意义.

12. 设 $z = a + ib$ 是实系数方程 $a_{0}z^{n} + a_{1}z^{n-1} + \cdots + a_{n-1}z + a_{n} = 0$ 的根，证明 $\overline{z}$ 也是它的根.

13. 设 $z = e^{iz}$，证明：

   (1) $z^{n} + \frac{1}{z^{n}} = 2\cos nt$; (2) $z^{n} - \frac{1}{z^{n}} = 2\sin nt$.

14. 求下列各复数的值：

   (1) $\left(\sqrt{3} - i\right)^{5}$; (2) $(1 + i)^{6}$;

   (3) $\sqrt[6]{-1}$; (4) $(1-\mathrm{i})^{1/3}$.

15. 若 $(1+i)^{n}=(1-i)^{n}$，试求 n 的值.

16. (1) 求方程 $z^{3} + 8 = 0$ 的所有根；(2) 求微分方程 $y'' + 8y = 0$ 的通解.

17. 在平面上任意选一点 z，然后在复平面上画出下列各点的位置：

   $$
   -z,\overline{z},-\overline{z},\frac{1}{z},\frac{1}{\overline{z}},-\frac{1}{\overline{z}}.
   $$

18. 已知三点 $z_{1}, z_{2}$ 与 $z_{3}$，问下列各点 z 位于何处？

   (1) $z = \frac{1}{2}(z_1 + z_2)$;

   (2) $z=\lambda z_{1}+(1-\lambda)z_{2}$，其中 $\lambda$为实数；

   (3) $z = \frac{1}{3}(z_1 + z_2 + z_3)$.

19. 设 $z_1, z_2, z_3$ 三点适合条件: $z_1 + z_2 + z_3 = 0$, $\left|z_1\right| = \left|z_2\right| = \left|z_3\right| = 1$. 证明: $z_1, z_2, z_3$ 是内接于单位圆 $\left|z\right| = 1$ 的一个正三角形的顶点.

20. 如果复数 $z_{1}, z_{2}, z_{3}$ 满足等式

   $$
   \frac{z_{2}-z_{1}}{z_{3}-z_{1}}=\frac{z_{1}-z_{3}}{z_{2}-z_{3}},
   $$

   证明：

   $$
   \mid z_{2}-z_{1}\mid=\mid z_{3}-z_{1}\mid=\mid z_{2}-z_{3}\mid,
   $$

   并说明上述等式的几何意义.

21. 指出下列各题中点 z 的轨迹或所在范围，并作图：

   (1) $|z-5|=6$; (2) $|z+2i| \geqslant 1$;

   (3) $\mathrm{Re}(z+2)=-1$; (4) $\mathrm{Re}(\mathrm{i}\overline{z})=3$;

   (5) $|z+i| = |z-i|$; (6) $|z+3| + |z+1| = 4$;

   (7) $\mathrm{Im}(z) \leq 2$; (8) $\left| \frac{z-3}{z-2} \right| \geq 1$;

   (9) $0 < \arg z < \pi$; (10) $\arg(z - i) = \frac{\pi}{4}$.

22. 描出下列不等式所确定的区域与闭区域，并指明它们是有界的还是无界的，单连通的还是多连通的：

   (1) $\operatorname{Im}(z)>0$;

   (2) $|z-1|>4$;

   (3) $0<\operatorname{Re}(z)<1$;

   (4) $2\leq|z|\leq3$;

   (5) $|z-1|<|z+3|$;

   (6) $-1<\arg z<-1+\pi$;

   (7) $|z-1|<4|z+1|$;

   (8) $|z-2|+|z+2|\leq6$;

   (9) $|z-2|-|z+2|>1$;

   (10) $z\overline{z}-(2+i)z-(2-i)\overline{z}\leq4$.

23. 证明复平面上的直线方程可写成$\alpha\overline{z}+\alpha\overline{z}=c$ （其中 $\alpha\neq0$ 为复常数，c 为实常数）.

24. 证明复平面上的圆周的方程可写成$z\overline{z}\alpha+\alpha\overline{z}+\overline{\alpha}z+c=0$ （其中 $\alpha$ 为复常数，c 为实常数）.

25. 将下列方程 (t 为实参数) 给出的曲线用直角坐标方程来表示，其中 a 与 b 为实常数：

   (1) $z = t (1 + i)$;

   (2) $z = a \cos t + i b \sin t$;

   (3) $z = t + \frac{i}{t}$;

   (4) $z = t^{2} + \frac{i}{t^{2}}$;

   (5) $z = a \sin t + i b \sin t$;

   (6) $z = a e^{i t} + b e^{-i t}$;

   (7) $z = e^{\alpha t}$ ( $\alpha = a + bi$ 为复数).

26. 函数 $w=\frac{1}{z}$ 把下列 z 平面上的曲线映射成 w 平面上怎样的曲线？

   (1) $x^{2}+y^{2}=4$; (2) y=x;

   (3) x=1; (4) $(x-1)^{2}+y^{2}=1$.

27. 已知映射 $w = z^{3}$，求：

   (1)点 $z_{1}=i, z_{2}=1+i, z_{3}=\sqrt{3}+i$ 在 w 平面上的像；

   (2) 区域 $0 < \arg z < \frac{\pi}{3}$ 在 w 平面上的像.

28. 设 $\lim_{z \to z_0} f(z) = \alpha$，证明 $\lim_{z \to z_0} |f(z)| = |\alpha|$.

29. 设函数 $f(z)$ 在 $z_{0}$ 连续，且 $f(z_{0}) \neq 0$，证明必存在 $z_{0}$ 的一个邻域，在这邻域内 $f(z) \neq 0$.

30. 设 $\lim_{z\to z_{0}}f(z)=A$，证明 $f(z)$ 在 $z_{0}$ 的某一去心邻域内有界，即存在一个实常数 M>0，使得对于该邻域内的任何 z，都有 $\left|f(z)\right|\leq M$.

31. 设

   $$
   f(z)=\frac{1}{2\mathrm{i}}\bigg(\frac{z}{\bar{z}}-\frac{\bar{z}}{z}\bigg)\quad(z\neq0),
   $$

   试证当 $z \to 0$ 时 $f(z)$ 的极限不存在.

32. 试证 $\arg z$ 在原点与负实轴上不连续.

