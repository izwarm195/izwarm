---
title: "第五章 留数及其应用"
slug: "complex/lectures/ch5"
description: "留数理论是复变函数积分理论的继续和发展。我们将会看到，柯西 古萨基本定理，柯西积分公式和高阶导数公式都是留数定理的特殊情况。应用留数定理，不但可以将沿封闭曲线的复积分的计算统一地归结为计算它在孤立奇点处的留数，而且还可以计算某些实积分问题，所以，留数理论在理论研究和应用中都具有重…"
publishDate: "2026-11-27"
createdAt: "2026-11-27T00:00:00Z"
tags: ["math","complex-analysis","textbook","complex"]
series: ["Complex","复变函数"]
---

# 第五章 留数及其应用

留数理论是复变函数积分理论的继续和发展。我们将会看到，柯西-古萨基本定理，柯西积分公式和高阶导数公式都是留数定理的特殊情况。应用留数定理，不但可以将沿封闭曲线的复积分的计算统一地归结为计算它在孤立奇点处的留数，而且还可以计算某些实积分问题，所以，留数理论在理论研究和应用中都具有重要的意义。

本章首先以洛朗级数为工具，对解析函数的孤立奇点进行分类，讨论解析函数在孤立奇点（包括无穷远点）邻域内的性质，为引入留数概念及其计算打好基础；然后重点讲解留数概念、留数定理和留数的计算方法；最后讨论留数定理在计算复变函数沿闭曲线的积分和计算实变函数积分（含反常积分）中的应用。

## 第一节 解析函数的孤立奇点

### 1.1 孤立奇点及其分类

第二章中已经指出，使函数不解析的点称为它的奇点，现在，我们讨论解析函数奇点中最简单最重要的一种类型——孤立奇点.

**定义 5.1**　如果函数 $f(z)$ 在点 $z_{0}$ 处不解析，但在 $z_{0}$ 的某一去心邻域 $0 < |z - z_{0}| < \delta$ 内处处解析，则称 $z_{0}$ 为 $f(z)$ 的孤立奇点.

**例 5.1**　z=0 是 $\frac{1}{z}$， $\mathrm{e}^{\frac{1}{z}}$ 和 $\frac{\sin z}{z}$ 的孤立奇点.

**例 5.2**　z=0 及 z= $\pm i$ 都是 $\frac{z+1}{z^{3}(z^{2}+1)}$的孤立奇点.

例 5.3 指出函数 $f(z)=\frac{1}{\sin\frac{\pi}{z}}$ 所有的奇点，并说明 z=0 不是该函数的孤立奇点.

解 为求出 $f(z)$ 的所有奇点，令 $\sin\frac{\pi}{z}=0$，则 $\frac{\pi}{z}=k\pi, z=\frac{1}{k}(k=\pm1,\pm2,\cdots)$，故函数 $f(z)$的所有奇点为z=0与 $z_{k}=\frac{1}{k}$（k为整数）.

由于 $\lim_{k\to\infty}\frac{1}{k}=0$，所以，对任何 $\delta>0$，在z=0的去心邻域 $0<|z|< \delta$内有无穷多个形如 $z_{k}=\frac{1}{k}$的奇点. 这就是说，在 z=0 的无论怎样小的去心邻域内都有函数 $f(z)$ 的其他奇点，因此，z=0 不是函数 $f(z)$ 的孤立奇点.

> **注意**　并非复变函数的所有奇点都是孤立奇点，例5.3表明函数还存在着非孤立奇点，但孤立奇点是我们今后研究的主要类型.

若点 $z_{0}$ 为函数 $f(z)$ 的孤立奇点，第四章中已经指出在 $z_{0}$ 的去心邻域 $0 < |z - z_{0}| < \delta$ 内，函数 $f(z)$ 可以展开为洛朗级数

$$
f(z)=\sum_{n=0}^{+\infty}c_{n}(z-z_{0})^{n}+\sum_{n=1}^{+\infty}c_{-n}(z-z_{0})^{-n}
$$

该级数中所含的 $z-z_{0}$ 负幂项部分反映了 $f(z)$ 在 $z_{0}$ 点的奇异性质，因此，人们利用洛朗级数中所含负幂项个数的多少来研究 $f(z)$ 在 $z_{0}$ 附近的奇异性，并将孤立奇点分为如下三种类型.

#### 1. 可去奇点

**定义 5.2**　如果函数 $f(z)$ 在 $z_{0}$ 处的洛朗级数中不含 $z-z_{0}$ 的负幂项，那么称孤立奇点 $z_{0}$ 为 $f(z)$ 的可去奇点.

由定义 5.2 可知，若 $z_0$ 为 $f(z)$ 的可去奇点，则 $f(z)$ 在 $z_0$ 的去心邻域 $0 < |z - z_0| < \delta$ 内的洛朗级数实际上就是一个普通的幂级数：

$$
c_{0}+c_{1}(z-z_{0})+c_{2}(z-z_{0})^{2}+\cdots+c_{n}(z-z_{0})^{n}+\cdots.
$$

因此，此级数在 $z_{0}$ 的邻域（即圆域 $\left|z-z_{0}\right|<\delta$）内收敛于一个解析函数 $F(z)$，并且当 $z\neq z_{0}$ 时， $F(z)=f(z)$；当 $z=z_{0}$ 时， $F(z_{0})=c_{0}$。由于

$$
\lim_{z\to z_{0}}f(z)=\lim_{z\to z_{0}}F(z)=F(z_{0})=c_{0},
$$

所以，无论 $f(z)$ 原来在 $z_{0}$ 处是否有定义，只要重新定义 $f(z_{0}) = c_{0}$，那么在圆域 $\left|z - z_{0}\right| < \delta$ 内就有

$$
f(z)=c_{0}+c_{1}(z-z_{0})+c_{2}(z-z_{0})^{2}+\cdots+c_{n}(z-z_{0})^{n}+\cdots,
$$

从而 $f(z)$ 就在 $z_{0}$ 处解析了.正因为如此,所以称 $z_{0}$ 为 $f(z)$ 的可去奇点.

**例 5.4**　证明 z=0 是函数 $f(z)=\frac{\mathrm{e}^{z}-1}{z}$ 的可去奇点.

证 该函数在 z=0 的去心邻域内的洛朗展开式为

$$
\begin{aligned}-\frac{\mathrm{e}^{z}-1}{z}&=\frac{1}{z}\bigg(z+\frac{z^{2}}{2!}+\frac{z^{3}}{3!}+\cdots+\frac{z^{n}}{n!}+\cdots\bigg)\\&=1+\frac{z}{2!}+\frac{z^{2}}{3!}+\cdots+\frac{z^{n-1}}{n!}+\cdots,\end{aligned}
$$

其中不含 z 的负幂项，故 z=0 是该函数的可去奇点.

> **注意**　本段中的讨论表明，若 $z_{0}$为函数 $f(z)$的可去奇点，则该函数在 $z_{0}$的去心邻域内必有如下性质： $\lim_{z\to z_{0}}f(z)=a$（a为有限复常数）。后面即将说明该性质之逆也成立，即若 $\lim_{z\to z_{0}}f(z)$存在且为有限复常数，则 $z_{0}$是 $f(z)$的可去奇点。

由于 $\lim_{z\to0}\frac{e^{z}-1}{z}=1$ (即洛朗级数中的 $c_{0}$)，所以，只要我们重新定义 $\frac{e^{z}-1}{z}$ 在 z=0 处的值为 1，

则函数 $f(z)$ 在 z=0 处就解析了.

#### 2. 极点

**定义 5.3**　如果函数 $f(z)$ 在 $z_{0}$ 的洛朗级数中只有有限多个 $z-z_{0}$ 的负幂项，即只有有限个（至少一个）整数 m>0，使得 $z-z_{0}$ 的负幂项的系数 $c_{-m} \neq 0$，那么称孤立奇点 $z_{0}$ 为 $f(z)$ 的极点.

如果存在正整数 m，使得 $c_{-m} \neq 0$，且对于整数 n < -m，都有 $c_{n} = 0$，那么称孤立奇点 $z_{0}$ 为 $f(z)$ 的 m 级（或阶）极点。此时，函数 $f(z)$ 在 $z_{0}$ 处的洛朗级数为

$$
f(z)=\frac{c_{-m}}{\left(z-z_{0}\right)^{m}}+\cdots+\frac{c_{-2}}{\left(z-z_{0}\right)^{2}}+\frac{c_{-1}}{z-z_{0}}+c_{0}+c_{1}\left(z-z_{0}\right)+\cdots.
$$

若记 $g(z)=c_{-m}+c_{-m+1}(z-z_{0})+c_{-m+2}(z-z_{0})^{2}+\cdots$，则上式也可写成

$$
f(z)=\frac{1}{\left(z-z_{0}\right)^{m}}g(z), \tag{5.1.1}
$$

其中 $g(z)$ 在 $\left|z-z_{0}\right|<\delta$ 内显然是解析函数，且 $g(z_{0})\neq0$。反过来，如果函数 $f(z)$ 能表示成 (5.1.1) 式的形式，且 $g(z)$ 在 $\left|z-z_{0}\right|<\delta$ 内解析， $g(z_{0})\neq0$，那么 $z_{0}$ 必定是 $f(z)$ 的 m 级极点。这样我们就证明了：**z_{0}**是 $f(z)$ 的 m 级极点的充要条件是 (5.1.1) 式成立，其中 $g(z)$ 在 $z_{0}$ 的邻域内解析，且 $g(z_{0})\neq0$。

> **注意**　后面即将证明, $\lim_{z\to z_0}f(z)=\infty$也是 $z_0$为 $f(z)$极点的充分条件.

根据上述充要条件可知，设 $f(z)$在 $0<|z-z_0|<\delta$内解析，若 $z_0$是 $f(z)$的极点，则必有 $\lim_{z\to z_0}f(z)=\infty$.

**例 5.5**　设函数 $f(z)=\frac{z\sin z}{(z^{2}+1)(z-1)^{3}}$，求出它的所有孤立奇点，并判断它们的类型.

解 易见 $z=\pm\mathrm{i}$, z=1 是 $f(z)$ 的所有孤立奇点，根据 $z_{0}$ 是 m 级极点的充要条件 (5.1.1) 式，可知， $z=\pm\mathrm{i}$ 是 $f(z)$ 的一级极点，z=1 是 $f(z)$ 的三级极点.

#### 3. 本性奇点

**定义 5.4**　如果函数 $f(z)$ 在 $z_{0}$ 处的洛朗级数中含有无穷多个 $z-z_{0}$ 的负幂项，那么称孤立奇点 $z_{0}$ 为 $f(z)$ 的本性奇点.

**例 5.6**　证明 z=0 为函数 $f(z)=\mathrm{e}^{\frac{1}{z}}$ 的本性奇点.

证 由于 $f(z)$ 在 z=0 处的洛朗展开式

$$
\mathrm{e}^{\frac{1}{z}}=1+\frac{1}{z}+\frac{1}{2!}z^{-2}+\frac{1}{n!}z^{-n}+\cdots
$$

中含有无穷多个z的负幂项，故z=0是它的本性奇点.

关于解析函数在本性奇点邻域内的特性，魏尔斯特拉斯于1876年得到如下重要的结论.

**定理 5.1**　设函数 $f(z)$ 在 $0 < |z - z_0| < \delta$ 内解析，如果点 $z_0$ 是 $f(z)$ 的本性奇点，则对任何复常数 a，不管它是有限数还是无穷，都有一个收敛于 $z_0$ 的复数列 $\{z_n\}$，使得 $\lim_{z_n \to z_0} f(z_n) = a$。

由此可得(证明从略)，**设f(z)在0<|z-z_{0}|<\delta内解析，若z_{0}是f(z)的本性奇点，则limf(z)不存在且不为∞。**

例 5.6 中的函数 $f(z) = e^{\frac{1}{z}}$，若取定理 5.1 中的 a=i，并把它写成 $i = e^{\left(\frac{\pi}{2} + 2n\pi\right)}i$，则由 $e^{\frac{1}{z}} = i$，可得 $z_n = \frac{1}{\left(\frac{\pi}{2} + 2n\pi\right)i}$。显然，当 $n \to \infty$ 时， $z_n \to 0$，而 $e^{\frac{1}{z_n}} = i$，故当 z 沿数列 $\{z_{n}\}$ 趋于 0 时， $f(z)\to i$。类似可知，若取 a=-i，则由 $-i=e^{(-\frac{\pi}{2}+2n\pi)}i$，可得一数列 $\bar{z}_{n}=\frac{1}{\left(-\frac{\pi}{2}+2n\pi\right)i}$，当 z 沿 $\{\bar{z}_{n}\}$ 趋于 0 时， $f(z)\to -i$。此例验证了定理5.1 的正确性.

综合上面对三类孤立奇点的讨论得知：若 $z_0$ 为 $f(z)$ 的可去奇点，则 $\lim_{z \to z_0} f(z)$ 存在且为有限复数 $a$；若 $z_0$ 为 $f(z)$ 的极点，则 $\lim_{z \to z_0} f(z) = \infty$；若 $z_0$ 为 $f(z)$ 的本性奇点，则 $\lim_{z \to z_0} f(z)$ 不存在且不为 $\infty$。因为已经讨论了孤立奇点的所有类型以及当 $z \to z_0$ 时 $f(z)$ 极限的所有可能情况，所以上述命题的逆命题也成立。这就是说， $\lim_{z \to z_0} f(z)$ 存在。

且为有限复数、 $\lim_{z\to z_0}f(z)=\infty$ 和 $\lim_{z\to z_0}f(z)$ 不存在且不为 $\infty$ 分别是 $z_0$ 为 $f(z)$ 的可去奇点、极点和本性奇点的特征性质（充要条件）。事实上，由于前面已给出了必要性，现在只需证明充分性。例如，我们来证明：若 $\lim_{z\to z_0}f(z)$ 存在且为有限复数，则 $z_0$ 为 $f(z)$ 的可去奇点。若 $z_0$ 不是 $f(z)$ 的可去奇点，则 $z_0$ 要么为 $f(z)$ 的极点，要么为 $f(z)$ 的本性奇点。若为极点，则必有 $\lim_{z\to z_0}f(z)=\infty$，这与已知条件 $\lim_{z\to z_0}f(z)$ 存在且有限矛盾，说明 $z_0$ 不是极点；若为本性奇点，则 $z\to z_0$ 时， $f(z)$ 的极限不存在且不为 $\infty$，也与上述已知条件矛盾，故 $z_0$ 也不是本性奇点。同理可证另外两命题的充分性。

因此，可以利用三类孤立奇点的上述特征性质来判别孤立奇点的类型。但是，利用极点的特征性质来判定极点时，不能确定极点的级数，这是利用函数的极限性态来判定极点的缺陷。

### 1.2 函数的零点与极点的关系

下面我们来讨论函数的零点与极点的关系，为判定函数的极点提供一个较为简便的方法。

> **想一想**　试证：一个不恒等于零的解析函数的零点是孤立的.

**定义 5.5**　设 $f(z)$ 为一不恒等于零的解析函数，如果它能表示成

$$
f(z)=\left(z{-}z_{0}\right)^{m}\varphi(z), \tag{5.1.2}
$$

其中 $\varphi(z)$ 在 $z_0$ 处解析，并且 $\varphi(z_0) \neq 0, m \in \mathbb{N}_+$，那么称 $z_0$ 为 $f(z)$ 的一个 $m$ 级零点。

例如，z=0 与 z=1 分别是函数 $f(z)=z(z-1)^{3}$ 的一级与三级零点。根据上述定义，可以得到一个利用导数判定 $f(z)$ 零点的方法。

**定理 5.2**　若 $f(z)$ 在 $z_{0}$ 解析，则 $z_{0}$ 为 $f(z)$ 的 m 级零点的充要条件是

$$
f^{(n)}(z_{0})=0(n=0,1,2,\cdots,m-1),\quad f^{(m)}(z_{0})\neq0. \tag{5.1.3}
$$

证 必要性 设 $z_{0}$ 是 $f(z)$ 的 m 级零点，则 $f(z)$ 可以表示成 (5.1.2) 式的形式。由于 $\varphi(z)$ 在 $z_{0}$ 处解析，所以 $\varphi(z)$ 在 $z_{0}$ 的泰勒展开式为

$$
\varphi\left(z\right)=c_{0}+c_{1}\left(z-z_{0}\right)+c_{2}\left(z-z_{0}\right)^{2}+\cdots,
$$

其中 $c_{0}=\varphi(z_{0})\neq0$ ，从而 $f(z)$ 在 $z_{0}$ 的泰勒展开式为

$$
f(z)=c_{0}(z-z_{0})^{m}+c_{1}(z-z_{0})^{m+1}+c_{2}(z-z_{0})^{m+2}+\cdots.
$$

这就说明， $f(z)$ 在 $z_{0}$ 的泰勒展开式的前 m 项系数都为零，因此， $f^{(n)}(z_{0})=0$ (n=0, 1, 2, $\cdots$, m-1)，而 $f^{(m)}(z_{0})=m!c_{0} \neq 0$.

充分性留给读者自己证明。

**例 5.7**　证明 z=0 是函数 $f(z)=z-\sin z$ 的三级零点.

证 z=0 显然是 $f(z)$ 的一个零点. 由于

$$
f^{\prime}(z)=1-\cos z,\quad f^{\prime}(0)=1-1=0;
$$

$$
f^{\prime \prime}(z)=\sin z,\qquad f^{\prime \prime}(0)=0;
$$

$$
f^{\prime \prime \prime}(z)=\cos z,\qquad f^{\prime \prime \prime}(0)=1\neq0,
$$

根据定理 5.2, z=0 为该函数的三级零点.

下述定理刻画了解析函数零点与极点的简单关系.

**定理 5.3**　$z_{0}$ 是解析函数 $f(z)$ 的 m 级极点的充要条件为 $z_{0}$ 是 $\frac{1}{f(z)}$ 的 m 级零点.

证 必要性 若 $z_{0}$ 为 $f(z)$ 的 m 级极点，则由(5.1.1)式，

$$
f(z)=\frac{1}{\left(z-z_{0}\right)^{m}}g(z),
$$

其中 $g(z)$ 在 $z_{0}$ 处解析，并且 $g(z_{0}) \neq 0$。所以，当 $z \neq z_{0}$ 时，

$$
\frac{1}{f(z)}=\left(z-z_{0}\right)^{m}\frac{1}{g(z)}=\left(z-z_{0}\right)^{m}h(z) \tag{5.1.4}
$$

这里 $h(z)=\frac{1}{g(z)}$ 也在 $z_{0}$ 解析，并且 $h(z_{0})\neq0$。由于 $\lim_{z\to z_{0}}\frac{1}{f(z)}=0$，因此，只要定义 $\frac{1}{f(z_{0})}=0$，由(5.1.4)式便知 $z_{0}$ 是 $\frac{1}{f(z)}$ 的 m 级零点。

充分性 若 $z_{0}$ 是 $\frac{1}{f(z)}$ 的 m 级零点，则由(5.1.2)式，

$$
\frac{1}{f(z)}=\left(z-z_{0}\right)^{m}\varphi(z),
$$

其中 $\varphi(z)$ 在 $z_{0}$ 处解析，并且 $\varphi(z_{0})\neq0$。所以，当 $z\neq z_{0}$ 时，

$$
f(z)=\frac{1}{\left(z-z_{0}\right)^{m}}\psi(z),
$$

这里 $\psi(z)=\frac{1}{\varphi(z)}$ 在 $z_{0}$ 解析，并且 $\psi(z_{0})\neq0$，因此， $z_{0}$ 是 $f(z)$ 的 m 级极点.

定理 5.3 将判断解析函数 $f(z)$ 的极点问题转化为判断解析函数 $\frac{1}{f(z)}$ 的零点问题，为判断极点提供了一个比较简洁的方法。例如，由例 5.7 和定理 5.3 立即便知 z=0 是 $f(z)=\frac{1}{z-\sin z}$ 的三级极点.

**例 5.8**　求函数 $f(z)=\frac{1}{\sin z}$ 的所有孤立奇点. 如果是极点, 指出它们的级数.

解 由于函数 $f(z)$ 的奇点是使 $\sin z = 0$ 的点，所以解方程 $\sin z = \frac{e^{iz} - e^{-iz}}{2i} = 0$ 容易得知 $f(z)$ 的所有孤立奇点是 $z = k\pi$ ( $k = 0, \pm 1, \pm 2, \cdots$). 又因为

$$
\left(\sin z\right)^{\prime}\left|_{z=k\pi}=\cos k\pi=(-1)^{k}\neq0,\right.
$$

所以 $z=k\pi$ 都是 $\sin z$ 的一级零点，从而就是 $f(z)=\frac{1}{\sin z}$ 的一级极点.

> **想一想**　若 $z=z_{0}$ 分别是函数 $\varphi(z)$ 与 $\psi(z)$ 的 m 级与 n 级零点，则 $z_{0}$ 是 $\varphi(z)+\psi(z)$， $\varphi(z)\cdot\psi(z)$， $\varphi(z)/\psi(z)$ 的零点还是极点？若是，指出其级数。

值得注意的是，在判别函数的孤立奇点类型时，不能简单地从函数的表面表达形式就仓促作出结论.例如,从表面上看,z=0似乎是 $f(z)=\frac{\mathrm{e}^{z}-1}{z^{2}}$与 $g(z)=\frac{1-\cos z}{z^{2}}$的二级极点,其实不然!因为有限孤立奇点类型的判定及应注意的问题

$$
\frac{\mathrm{e}^{z}-1}{z^{2}}=\frac{1}{z^{2}}\left(\sum_{n=0}^{\infty}\frac{z^{n}}{n!}-1\right)=\frac{1}{z}+\frac{1}{2!}+\frac{z}{3!}+\cdots=\frac{1}{z}\varphi\left(z\right),
$$

$$
\frac{1-\cos z}{z^{2}}=\frac{1}{z^{2}}\left[1-\sum_{n=0}^{\infty}\left(-1\right)^{n}\frac{z^{2n}}{\left(2n\right)!}\right]=\frac{1}{2!}-\frac{z^{2}}{4!}+\cdots=\psi\left(z\right)
$$

其中 $\varphi(z)$ 在 z=0 解析， $\varphi(0)\neq0$，而 $\psi(z)$ 在 z=0 解析，且 $\psi(0)\neq0$，所以 z=0 是 f(z) 的一级极点、g(z) 的可去奇点.

### 1.3 函数在无穷远点的性态

前面所讨论的函数 $f(z)$的解析性与孤立奇点，都是在复平面C内的有限点，下面我们在扩充复平面 $C^{*}$上讨论函数在无穷远点的性态.由于函数 $f(z)$在无穷远点 $\infty$是没有定义的，所以 $\infty$总是 $f(z)$的一个奇点.

**定义 5.6**　若函数 $f(z)$ 在无穷远点 $z = \infty$ 的去心邻域

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//47b8963d-2646-41a5-978c-d7b91a4348f6/markdown_1/imgs/img_in_image_box_56_1051_148_1148.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A57Z%2F-1%2F%2Fcd066ba836bf8144b7edee6b5b3c1df8a2bbc14bc4729b8609f1c2d138104e02"/></div>

$$
\stackrel{\circ}{U}(\infty)=\left|z\right|0<R<\left|z\right|<+\infty
$$

判定孤立奇点类型的一个典型错误内解析，则称 $\infty$为 $f(z)$的孤立奇点.

设 $z=\infty$ 为 $f(z)$ 的孤立奇点，为了研究 $f(z)$ 在 $\infty$ 的性态，我们采用下面的方法。作变换 $t=\frac{1}{z}$，则

$$
f(z)=f\left(\frac{1}{t}\right)\stackrel{\mathrm{d e f}}{=}\varphi(t),
$$

同时该变换将扩充 $z$ 平面上的无穷远点 $\infty$ 映射成扩充 $t$ 平面上的原点 $t=0$，将扩充 $z$ 平面上 $\infty$ 的去心邻域 $\mathring{U}(\infty) = \{z \mid 0 < R < |z| < +\infty\}$ 映射成扩充 $t$ 平面上原点 $t=0$ 的去心邻域 $\mathring{U}(0) = \left\{t \mid 0 < |t| < \frac{1}{R}\right\}$.

由此可见：(1) 扩充 z 平面上 z 无限趋于 $\infty$ 对应于扩充 t 平面上 t 无限趋于 0，并且在对应的点 z 与 t，函数 $f(z)$ 与 $\varphi(t)$ 的值相等；(2) $\lim_{z\to\infty}f(z)=\lim_{t\to0}\varphi(t)$，除非这两个极限都不存在。这样，我们就可以将在去心邻域 $\mathring{U}(\infty)$ 内对函数 $f(z)$ 性态的研究转化为在去心邻域 $\mathring{U}(0)$ 内对函数 $\varphi(t)$ 性态的研究。前面已经讨论过函数在有限点处的性态，因此，自然可根据 $\varphi(t)$ 在原点 t=0 的状态来规定 $f(z)$ 在点 $z=\infty$ 的状态。

显然, $\varphi(t)$在 $\mathring{U}(0)$内是解析的,所以t=0是 $\varphi(t)$的孤立奇点.

**定义 5.7**　若点 t=0 是 $\varphi(t)$ 的可去奇点、m 级极点或本性奇点，则称点 $z=\infty$ 是 $f(z)$ 的可去奇点、m 级极点或本性奇点.

根据这个定义，我们就可以像利用函数在有限孤立奇点的去心邻域内的洛朗级数中所含负幂项个数的多少与极限的状况来刻画奇点的类型那样，利用函数在 $\infty$的去心邻域内的洛朗级数中所含正幂项个数的多少与极限状况来刻画孤立奇点的类型。事实上，由于 $f(z)$在去心邻域 $\mathring{U}(\infty)$内解析，所以它在此圆环域内可以展开为洛朗级数

$$
\begin{aligned}f(z)&=\sum_{n=1}^{\infty}c_{-n}z^{-n}+c_{0}+\sum_{n=1}^{\infty}c_{n} z^{n},\\&c_{n}=\frac{1}{2\pi\mathrm{i}}\oint_{C}\frac{f(\zeta)}{\zeta^{n+1}}\mathrm{d}\zeta\quad(n=0,\ \pm1,\ \pm2,\cdots),\end{aligned} \tag{5.1.5}
$$

其中 C 为此圆环域内绕原点的任一正向简单闭曲线。因此，若在级数 (5.1.5) 中：

(1) 不含 z 的正幂项；(2) 含有有限多个 z 的正幂项，且 $z^{m}$ 为最高正幂；(3) 含有无穷多个 z 的正幂项，则 $z = \infty$ 分别是 $f(z)$ 的 (1) 可去奇点；(2) m 级极点；(3) 本性奇点.

进一步，根据有限孤立奇点的特征性质，为了要确定 $z=\infty$ 是否为 $f(z)$ 的可去奇点、极点或本性奇点，也只要讨论极限 $\lim_{z\to\infty}f(z)$ 是否存在（有限值）、为无穷大或者既不存在又不为无穷大就可以了.

当 $z = \infty$ 是 $f(z)$ 的可去奇点时，只要定义 $f(\infty) = \lim_{z \to \infty} f(z)$，我们就可以认为 $f(z)$ 在 $z = \infty$ 处是解析的。例如，函数 $f(z) = \frac{z}{z+1}$ 在圆环域 $\mathring{U}(\infty) = \{z \mid 1 < |z| < +\infty\}$ 内可以展开成

$$
f(z)=\frac{1}{1+\frac{1}{z}}=1-\frac{1}{z}+\frac{1}{z^{2}}-\frac{1}{z^{3}}+\cdots+(-1)^{n}\frac{1}{z^{n}}+\cdots,
$$

由于其中不含z的正幂项，所以 $\infty$是 $f(z)$的可去奇点。如果定义 $f(\infty)=1$，那么 $f(z)$就在 $\infty$解析。

又如，函数 $f(z)=z+\frac{1}{z}$中含有z的正幂项，并且z为最高正幂项，所以 $\infty$是它的一级极点。而函数 $\sin z$的展开式

$$
\sin z=z-\frac{z^{3}}{3!}+\frac{z^{5}}{5!}-\cdots+(-1)^{n}\frac{z^{2n+1}}{(2n+1)!}+\cdots
$$

中含有无穷多个z的正幂项，所以 $\infty$是它的本性奇点.

**例 5.9**　求函数

$$
f(z)=\frac{(z^{2}-1)(z-2)^{3}}{(\sin\pi z)^{3}}
$$

在扩充复平面内的所有孤立奇点并判别它们的类型.如果是极点,指出它的级数.

解 由于函数 $f(z)$在扩充复平面内除使分母为零的点及无穷远点外处处解析，所以 $z=0,\pm1,\pm2,\cdots,\pm n,\cdots$以及 $z=\infty$是它的所有奇点，并且除 $\infty$外都是孤立的。下面先判别孤立奇点的类型。

因为 $\left(\sin\pi z\right)^{\prime}=\pi\cos\pi z$在 $z=0,\pm1,\pm2,\cdots,\pm n,\cdots$处均不为零，所以这些点都是 $\sin\pi z$的一级零点，从而是 $\left(\sin\pi z\right)^{3}$的三级零点。因此，除 $z=\pm1$与z=2外，它们都是 $f(z)$的三级极点。

又因为 $z = \pm 1$ 为 $z^{2} - 1$ 的一级零点，故 $z = \pm 1$ 都是 $f(z)$ 的二级极点。至于 z = 2，因为

$$
\begin{aligned}\lim_{z\to2}f(z)&=\lim_{z\to2}(z^{2}-1)\left(\frac{z-2}{\sin\pi z}\right)^{3}=3\lim_{z\to2}\frac{(z-2)^{3}}{\sin\left[2\pi+\pi(z-2)\right]^{3}}\\&=3\lim_{z\to2}\left[\frac{z-2}{\sin\pi(z-2)}\right]^{3}=\frac{3}{\pi^{3}},\end{aligned}
$$

所以它是 $f(z)$的可去奇点.

注意到当 $n \to +\infty$ 时， $z_{n} = \pm n \to \infty$，故在无穷远点 $\infty$ 的任何去心邻域内都存在 $f(z)$ 的其他有限奇点 $z_{n}$，所以 $z = \infty$ 不是 $f(z)$ 的孤立奇点。

## 第二节 留数与留数定理

### 2.1 留数的定义及留数定理

我们知道，若函数 $f(z)$ 在有限点 $z_{0}$ 的邻域内解析，C 为 $z_{0}$ 邻域内任一简单闭曲线，则由柯西-古萨基本定理

$$
\oint_{c}f(z)\mathrm{d}z=0.
$$

但是，若 $z_{0}$ 为 $f(z)$ 的一个有限孤立奇点，C 为 $z_{0}$ 的某去心邻域 $\mathring{U}(z_{0})=\left\{z\left|0<\left|z-z_{0}\right|<R\right|\right\}$ 内包含 $z_{0}$ 的任一正向简单闭曲线，则积分

$$
\oint_{C}f(z)\mathrm{d}z
$$

的值一般就不再等于零.事实上，将 $f(z)$在此邻域内展开成洛朗级数

$$
f(z)=\cdots+c_{_{-n}}(z-z_{_{0}})^{-n}+\cdots+c_{_{-1}}(z-z_{_{0}})^{-1}+c_{_{0}}+c_{_{1}}(z-z_{_{0}})+\cdots+c_{_{n}}(z-z_{_{0}})^{-n}+\cdots,
$$

并对此展开式两端沿 C 逐项积分.根据第三章例 3.2 和闭路变形原理可知,右端各项积分除留下 $c_{-1}(z-z_{0})^{-1}$ 的一项积分等于 $2\pi i c_{-1}$ 外,其余各项的积分都等于零,所以

$$
\oint_{c}f(z)\mathrm{d}z=2\pi\mathrm{i}c_{-1}.
$$

由此，人们提出了留数的概念。

**定义 5.8**　设 $z_{0}$ 为 $f(z)$ 的有限孤立奇点，我们把 $f(z)$ 在 $z_{0}$ 的去心邻域内洛朗展开式两端沿 C 逐项积分留下的积分值除以 $2\pi i$ 后得到的数称为 $f(z)$ 在 $z_{0}$ 的留数，记作 $\mathrm{Res}[f(z), z_{0}]$，即

$$
\mathrm{R e s}\left[f(z),z_{0}\right]=\frac{1}{2\pi\mathrm{i}}\oint_{c}f(z)\mathrm{d}z=c_{-1}. \tag{5.2.1}
$$

定义表明， $f(z)$ 在 $z_{0}$ 的留数就是 $f(z)$ 在以 $z_{0}$ 为中心的圆环域 $\mathring{U}(z_{0})$ 内洛朗展开式中 $(z-z_{0})^{-1}$ 的系数.

如果函数 $f(z)$在某区域D内除有限个有限孤立奇点外处处解析，那么利用复合闭路定理容易得到关于留数的一个基本定理.

**定理 5.4(留数定理)**　设函数 $f(z)$ 在区域 D 内除有限个有限孤立奇点 $z_{1}$, $z_{2}$, $\cdots$, $z_{n}$ 外处处解析，C 是 D 内包含所有奇点的任一正向简单闭曲线，则

$$
\oint_{C}f(z)\mathrm{d}z=2\pi\mathrm{i}\sum_{k=1}^{n}\operatorname{R e s}[f(z),z_{k}]. \tag{5.2.2}
$$

证 由于 C 内包含 n 个孤立奇点 $z_{k}(k=1,2,\cdots,n)$，所以，只要在 C 内作 n 条互不相交互不包含的正向简单闭曲线 $C_{k}$ 将这些奇点分别包围起来（图 5.1），根据复合闭路定理， $f(z)$ 沿闭曲线 C 的积分就等于该函数分别沿 n 条闭曲线 $C_{k}$ 的积分之和，即

$$
\oint_{C}f(z)\mathrm{d}z=\oint_{C_{1}}f(z)\mathrm{d}z+\oint_{C_{2}}f(z)\mathrm{d}z+\cdots+\oint_{C_{n}}f(z)\mathrm{d}z.
$$

用 $2\pi i$ 除等式两边，立即可得

$$
\frac{1}{2\pi\mathrm{i}}\oint_{C}f(z)\mathrm{d}z=\mathrm{Res}\left[f(z),z_{1}\right]+\mathrm{Res}\left[f(z),z_{2}\right]+\cdots+\mathrm{Res}\left[f(z),z_{n}\right],
$$

从而有

$$
\oint_{C}f(z)\mathrm{d}z=2\pi\mathrm{i}\sum_{k=1}^{n}\operatorname{Res}\left[f(z),z_{k}\right].
$$

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//0a864caf-8552-4903-bb2d-f0c1f42c1e65/markdown_2/imgs/img_in_image_box_285_766_570_946.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A20%3A58Z%2F-1%2F%2F70bb5a60e1a9ee6cd34ff29d69e2b2d291e046c8016c16e4908552bd7b1cbae8"/></div>

<div style="text-align:center">图5.1</div>

> **注意**　留数定理将求沿封闭曲线C积分的整体问题，转化为求被积函数 $f(z)$在C内的各孤立奇点处留数的局部问题.因此，留数定理的效能取决于能否简便快捷地求出 $f(z)$在所有孤立奇点处的留数.

### 2.2 计算留数的方法

根据留数的定义,为了求函数 $f(z)$ 在其有限孤立奇点 $z_{0}$ 处的留数,只要求出它在以 $z_{0}$ 为中心的圆环区域内的洛朗展开式中 $c_{-1}(z-z_{0})^{-1}$ 项的系数 $c_{-1}$ 就可以了,这是计算留数的一般方法.如果能判别奇点 $z_{0}$ 的类型,那么,可根据奇点的类型,采用留数计算的更为方便的方法.

例如，如果 $z_{0}$ 是 $f(z)$ 的可去奇点，那么 $\mathrm{Res}[f(z), z_{0}] = 0$ （因为展开式中不含负幂项 $c_{-1}(z - z_{0})^{-1}$）。如果 $z_{0}$ 是 $f(z)$ 的本性奇点，那么通常只能采用将 $f(z)$ 在 $z_{0}$ 展开为洛朗级数的方法来求 $c_{-1}$。当 $z_{0}$ 是 $f(z)$ 的极点时，除用一般方法外，采用下面几个规则常常是方便的。

规则一 设 $z_{0}$ 为 $f(z)$ 的 m 级极点，则

$$
\operatorname{Res}\left[f(z),z_{0}\right]=\frac{1}{(m-1)!}\lim_{z\to z_{0}}\frac{\mathrm{d}^{m-1}}{\mathrm{d}z^{m-1}}\left\{(z-z_{0})^{m}f(z)\right\}. \tag{5.2.3}
$$

特别地，当 m=1 时，

$$
\mathrm{Res}\left[f(z),z_{0}\right]=\lim_{z\to z_{0}}\left(z-z_{0}\right)f(z). \tag{5.2.4}
$$

事实上，由于 $z_{0}$为 $f(z)$的m级极点，所以

$$
f(z)=\frac{g(z)}{\left(z-z_{0}\right)^{m}},
$$

其中 $g(z)$ 在 $\left|z-z_{0}\right|<\delta$ 内解析， $g(z_{0})\neq0$。根据留数的定义和高阶导数公式立即可得

$$
\mathrm{Res}\left[f(z),z_{0}\right]=\frac{1}{2\pi\mathrm{i}}\oint_{C}\frac{g(z)}{\left(z-z_{0}\right)^{m}}\mathrm{d}z=\frac{1}{\left(m-1\right)!}g^{\left(m-1\right)}\left(z_{0}\right)
$$

> **注意**　读者不难利用留数定理及规则一证明高阶导数公式与柯西积分公式（本章习题第10题）。因此，留数定理是这些公式的推广，留数理论是复变函数积分理论的继续和发展，它为复变函数理论奠定了基础。

当 m=1 时它就是(5.2.4)式.

规则二 设 $\varphi(z)$ 与 $\psi(z)$ 在 $z_{0}$ 解析，并且 $\varphi(z_{0})\neq0,\psi(z_{0})=0,\psi'(z_{0})\neq0$ ，则 $z_{0}$ 为 $f(z)=\frac{\varphi(z)}{\psi(z)}$ 的一级极点，而且

$$
\mathrm{R e s}\left[f(z),z_{0}\right]=\frac{\varphi\left(z_{0}\right)}{\psi^{\prime}\left(z_{0}\right)}. \tag{5.2.5}
$$

事实上，由于 $\psi(z_{0})=0,\psi'(z_{0})\neq0$，所以 $z_{0}$ 为 $\psi(z)$ 的一级零点，从而 $z_{0}$ 为 $\frac{1}{\psi(z)}$ 的一级极点，故

$$
\frac{1}{\psi\left(z\right)}=\frac{1}{z-z_{0}}g\left(z\right),
$$

其中 $g(z)$ 在 $z_{0}$ 解析，且 $g(z_{0}) \neq 0$。由此得

$$
f(z)=\frac{1}{z-z_{0}}\varphi(z)g(z),
$$

其中 $\varphi(z)g(z)$ 在 $z_{0}$ 解析，且 $\varphi(z_{0})g(z_{0})\neq0$，从而 $z_{0}$ 为 $f(z)$ 的一级极点。

根据规则一，

$$
\mathrm{Res}\left[f(z),z_{0}\right]=\lim_{z\to z_{0}}\left(z-z_{0}\right)f(z)=\lim_{z\to z_{0}}\frac{\varphi(z)}{\psi(z)-\psi(z_{0})}=\frac{\varphi(z_{0})}{\psi^{\prime}(z_{0})}.
$$

**例 5.10**　计算积分 $\oint_{C}\frac{ze^{z}}{z^{2}-1}dz$，C 为正向圆周 $|z|=2$。

解 由于 $f(z)=\frac{ze^{z}}{z^{2}-1}$ 有两个一级极点 $z=\pm1$，而且它们都在圆周 $\left|z\right|=2$ 内，所以，根据留数定理，

$$
\oint_{C}\frac{z\mathrm{e}^{z}}{z^{2}-1}\mathrm{d}z=2\pi\mathrm{i}\left\{\operatorname{Res}\left[f(z),1\right]\right.+\left.\operatorname{Res}\left[f(z),-1\right]\right\}.
$$

由规则二，

$$
\mathrm{Res}\left[f(z),1\right]=\frac{z\mathrm{e}^{z}}{2z}\bigg|_{z=1}=\frac{\mathrm{e}}{2},
$$

$$
\mathrm{Res}\left[f(z),-1\right]=\frac{z\mathrm{e}^{z}}{2z}\bigg|_{z=-1}=\frac{\mathrm{e}^{-1}}{2}.
$$

因此，

$$
\oint_{C}\frac{z\mathrm{e}^{z}}{z^{2}-1}\mathrm{d}z=2\pi\mathrm{i}\left(\frac{\mathrm{e}}{2}+\frac{\mathrm{e}^{-1}}{2}\right)=2\pi\mathrm{i}\mathrm{e}\mathrm{ch}1.
$$

**例 5.11**　计算积分 $\oint_{C}\frac{z}{\sin^{3}z}dz$，C 为正向圆周 $\left|z\right|=1$.

解 显然，z=0 为 $f(z)=\frac{z}{\sin^{3}z}$ 在 C 内的一个二级极点。根据规则一，便知

$$
\begin{aligned}\operatorname{Res}\left[f(z),0\right]&=\lim_{z\to0}\frac{\mathrm{d}}{\mathrm{d}z}\left[z^{2}\cdot\frac{z}{\sin^{3}z}\right]=\lim_{z\to0}\frac{\mathrm{d}}{\mathrm{d}z}\left(\frac{z}{\sin z}\right)^{3}\\&=3\lim_{z\to0}\left(\frac{z}{\sin z}\right)^{2}\frac{\sin z-z\cos z}{\sin^{2}z}\\&=3\lim_{z\to0}\frac{\sin z-z\cos z}{\sin^{2}z}=3\lim_{z\to0}\frac{\cos z-\cos z+z\sin z}{2\sin z\cos z}=0,\end{aligned}
$$

其中第五个等号应用了洛必达法则，从而

$$
\oint_{C}\frac{z}{\sin^{3}z}\mathrm{d}z=2\pi\mathrm{i}\mathrm{Res}\left[f(z),0\right]=0.
$$

> **注意**　洛必达法则对解析函数也成立，见本章习题第5题.

应当指出，上面所介绍的求 m 级极点处留数计算的规则一对于许多情况是方便的，因为它避免了每求一个极点处的留数，都要求一次洛朗展开式。但当极点的级数过高（三级或三级以上）时，计算未必都很简单。因为在这种情况下，既要求函数的高阶导数，又要对求导的结果求极限，计算可能相当复杂。因此，读者在求极点处留数时，应当根据具体问题灵活选择方法。例如，求函数 $f(z)=\frac{1-\cos z}{z^{6}}$ 在 z=0 处的留数时，由于 z=0 是分子的二级零点，分母的六级零点，所以它是 $f(z)$ 的四级极点。若应用规则一，则有

$$
\operatorname{Res}\left[f(z),0\right]=\lim_{z\to0}\frac{1}{3!}\frac{\mathrm{d}^{3}}{\mathrm{d}z^{3}}\left(z^{4}\cdot\frac{1-\cos z}{z^{6}}\right)=\lim_{z\to0}\frac{1}{3!}\frac{\mathrm{d}^{3}}{\mathrm{d}z^{3}}\left(\frac{1-\cos z}{z^{2}}\right).
$$

按照这种方法做下去，读者不难发现，计算十分繁杂。但是利用洛朗展开式求 $c_{-1}$ 就简便得多。事实上，由于

$$
\begin{aligned}\frac{1-\cos z}{z^{6}}=&\frac{1}{z^{6}}\bigg(\frac{z^{2}}{2!}-\frac{\bar{z}^{4}}{4!}+\frac{z^{6}}{6!}-\frac{z^{8}}{8!}+\cdots\bigg)\\=&\frac{1}{2!}\cdot\frac{1}{z^{4}}-\frac{1}{4!}\cdot\frac{1}{z^{2}}+\frac{1}{6!}-\frac{z^{2}}{8!}+\cdots,\end{aligned}
$$

所以 $\mathrm{Res}[f(z),0]=c_{-1}=0$.

最后指出，在计算函数在孤立奇点处的留数时，最好能首先判定孤立奇点的类型，以便选择适当的方法去求留数。但是，如果某些函数孤立奇点的类型不易判定，而且问题也不要求判断孤立奇点的类型，那么，就不必判断奇点的类型（以免产生错误），可以直接利用将该函数在孤立奇点的某去心邻域内展开为洛朗级数确定 $c_{-1}$的方法求出留数。因为这是对三类奇点普遍适用的基本方法，而且也是判定奇点类型的有效方法。例如，为求函数 $f(z)=ze^{-\frac{1}{z}}$在z=0处的留数，因为奇点z=0的类型不易判定，我们直接将 $f(z)$在z=0的去心邻域 $0<|z|<1$内展开为洛朗级数：

求有限孤立奇点处留数的方法

$$
f(z)=z\left(1-\frac{1}{z}+\frac{1}{2!}\cdot\frac{1}{z^{2}}-\frac{1}{3!}\cdot\frac{1}{z^{3}}+\cdots\right),
$$

从而得 $\mathrm{Res}[f(z),0]=c_{-1}=\frac{1}{2}$. 但是有人由于对复指数函数的性质不熟悉，误认为当 $z\to0$ 时， $\frac{1}{z}\to\infty$，从而 $f(z)=ze^{-\frac{1}{z}}\to0$，将 z=0 看成是 $f(z)$ 的可去奇点，所以求得 $\mathrm{Res}[f(z),0]=0$，这显然是一个错误结论，因为由洛朗展开式易见 z=0 是 $f(z)$ 的本性奇点.

### 2.3 函数在无穷远点处的留数

留数概念和留数定理都可以推广到无穷远点∞的情形.

**定义 5.9**　设 $\infty$ 为函数 $f(z)$ 的孤立奇点，C 为圆环域 $0<R<|z|<+\infty$ ( $f(z)$ 在其中解析) 内绕原点的任一正向简单闭曲线，则称积分

$$
\frac{1}{2\pi\mathrm{i}}\oint_{c}f(z)\mathrm{d}z
$$

为 $f(z)$在 $\infty$点的留数，记作

$$
\mathrm{Res}\left[f(z),\infty\right]=\frac{1}{2\pi\mathrm{i}}\oint_{c}f(z)\mathrm{d}z. \tag{5.2.6}
$$

值得注意的是，此处积分路径 $C^{-}$ 是绕原点的负向，自然也可看作是绕 $\infty$ 的正向。由(5.2.1)式易见

$$
\operatorname{Res}[f(z),\infty]=-c_{-1}.
$$

就是说， $f(z)$ 在 $\infty$ 点处的留数等于它在 $\infty$ 的去心邻域 $\mathring{U}(\infty)=\left|z\right|0<R<\left|z\right|+\infty$ 内洛朗展开式中 $z^{-1}$ 系数的反号.

如果函数 $f(z)$在扩充复平面上只有包括无穷远点 $\infty$在内的有限个奇点，设为 $z_{1}, z_{2}, \cdots, z_{n}, \infty$，任意作一条绕原点的正向简单闭曲线C，使 $z_{k}(k=1,2,\cdots,n)$包含在C的内部，那么，由定义5.9与留数定理就有

$$
\begin{aligned}&\mathrm{Res}[f(z),\infty]+\sum_{k=1}^{n}\mathrm{Res}[f(z),z_{k}]\\ &=\frac{1}{2\pi\mathrm{i}}\oint_{c}f(z)\mathrm{d}z+\frac{1}{2\pi\mathrm{i}}\oint_{c}f(z)\mathrm{d}z=0.\\ \end{aligned}
$$

于是，我们得到了下面的定理.

**定理 5.5**　设 $f(z)$ 在扩充复平面上只有包括无穷远点在内的有限个孤立奇点，则 $f(z)$ 在所有各奇点处的留数的总和为零.

正如在本章第一节利用变换 $z=\frac{1}{t}$ 将对函数 $f(z)$ 在无穷远点 $\infty$ 处的性态的研究转化为对函数 $\varphi(t)=f\left(\frac{1}{t}\right)$ 在 t=0 处性态的研究一样，我们也可以利用该变换将 $f(z)$ 在 $\infty$ 处留数的计算转化为另一函数在原点的留数的计算。事实上，在无穷远点留数的定义中，取 C 为半径充分大的圆周 $|z|=\rho$。令 $z=\frac{1}{t}$，并设 $z=\rho\mathrm{e}^{\mathrm{i}\theta}$， $t=r\mathrm{e}^{\mathrm{i}\varphi}$，则 $\rho=\frac{1}{r}$， $\theta=-\varphi$。从而有

$$
\begin{aligned}\mathrm{Res}[f(z),\infty]=&\frac{1}{2\pi\mathrm{i}}\oint_{c}f(z)\mathrm{d}z=\frac{1}{2\pi\mathrm{i}}\int_{0}^{-2\pi}f(\rho\mathrm{e}^{\mathrm{i}\theta})\rho\mathrm{i}\mathrm{e}^{\mathrm{i}\theta}\mathrm{d}\theta\\=&-\frac{1}{2\pi\mathrm{i}}\int_{0}^{2\pi}f\bigg(\frac{1}{r\mathrm{e}^{\mathrm{i}\varphi}}\bigg)\frac{\mathrm{i}}{r\mathrm{e}^{\mathrm{i}\varphi}}\mathrm{d}\varphi=-\frac{1}{2\pi\mathrm{i}}\int_{0}^{2\pi}f\bigg(\frac{1}{r\mathrm{e}^{\mathrm{i}\varphi}}\bigg)\frac{1}{\left(r\mathrm{e}^{\mathrm{i}\varphi}\right)^{2}}\mathrm{d}\left(r\mathrm{e}^{\mathrm{i}\varphi}\right)\\=&-\frac{1}{2\pi\mathrm{i}}\oint_{|t|=\frac{1}{r}}f\bigg(\frac{1}{t}\bigg)\frac{1}{t^{2}}\mathrm{d}t,\end{aligned}
$$

其中圆周 $|t| = \frac{1}{\rho}$ 为正向. 由于 $f(z)$ 在 $\rho < |z| < +\infty$ 内解析，所以 $f\left(\frac{1}{t}\right)$ 在 $0 < |t| < \frac{1}{\rho}$ 内解析，故 $f\left(\frac{1}{t}\right)\frac{1}{t^2}$ 在 $|t| < \frac{1}{\rho}$ 内除 t=0 外没有其他奇点. 根据留数定理，便得

$$
\frac{1}{2\pi\mathrm{i}}\oint_{|t|=\frac{1}{\rho}}f\left(\frac{1}{t}\right)\frac{1}{t^{2}}\mathrm{d}t=\operatorname{Res}\left[f\left(\frac{1}{t}\right)\frac{1}{t^{2}},0\right].
$$

从而我们得到计算函数在无穷远点处留数的一个简便公式：

$$
\operatorname{Res}\left[f(z),\infty\right]=-\operatorname{Res}\left[f\left(\frac{1}{z}\right)\frac{1}{z^{2}},0\right].
$$

5.5 和规则三为我们计算函数沿封闭路径 C 的积分提供了一个新方法特别是当 C 内的孤立奇点个数较多，或者其中含有级数较高的极点，或者某些奇点处的留数很难求得时，利用定理 5.5 可以将求 C 内各奇点的留数转化为求 C 外的有限奇点（个数很少）和 $\infty$ 处的留数，从而使计算更为简便.

**例 5.12**　计算积分 $I=\oint_{C}\frac{z^{10}}{\left(z^{4}+2\right)^{2}\left(z-2\right)^{3}}\mathrm{d}z$，其中 C 为正向圆留数定理在计算围线积分中的应用举例周 $\left|z\right|=3$

解 被积函数 $f(z)=\frac{z^{10}}{(z^{4}+2)^{2}(z-2)^{3}}$ 在 C 内有五个孤立奇点: z=2 与 $z_{k}=\sqrt[4]{2}e^{\frac{2k+1}{4}\pi^{1}}(k=0,1,2,3)$，其中 z=2 为三级极点，虽然 $z_{k}$ 都是二级极点，但 $f(z)$ 在这些点处的留数非常难求。因此，我们利用定理 5.5 及规则三，

$$
\begin{aligned}I&=\oint_{C}f(z)\mathrm{d}z=-2\pi\mathrm{i}\mathrm{Res}[f(z),\infty]\\&=2\pi\mathrm{i}\mathrm{Res}\left[f\left(\frac{1}{z}\right)\frac{1}{z^{2}},0\right]\\&=2\pi\mathrm{i}\mathrm{Res}\left[\frac{1}{z(1+2z^{4})^{2}(1-2z)^{3}},0\right]\\&=2\pi\mathrm{i}\lim_{z\to0}\frac{z}{z(1+2z^{4})^{2}(1-2z)^{3}}=2\pi\mathrm{i}.\end{aligned}
$$

> **注意**　若 $\infty$ 为 $f(z)$ 的可去奇点，则 $f(z)$ 在 $\infty$ 处的留数不一定为零。例如， $z = \infty$ 为函数 $f(z) = 1 + \frac{1}{z}$ 的可去奇点，但是， $\text{Res}[f(z), \infty] = -1 \neq 0$。这与 $z_0$ 为 $f(z)$ 的有限可去奇点时留数必定为零不同。

## 第三节 留数定理在计算实积分中的应用

留数定理是计算实变函数的积分(简称实积分)一个有效的方法,特别是对被积函数的原函数不易求得(甚至不能用初等函数表示)的定积分和某些反常积分显得更为方便.用**留数定理计算实积分的基本思路是:设法将所求实积分化为一个复变函数沿某封闭路径的积分,通过计算这个复变函数在该闭曲线内所包含的孤立奇点处的留数求得积分值**.本节介绍利用留数定理计算几类特殊形式实积分的方法.

### 3.1 形如 $\int_{0}^{2\pi}R(\cos\theta,\sin\theta)\mathrm{d}\theta$ 的积分

这类积分的被积函数 $R(\cos\theta, \sin\theta)$ 是 $\cos\theta$， $\sin\theta$ 的有理函数，并且在 $[0, 2\pi]$ 上连续。根据欧拉公式，作变量代换 $z = e^{i\theta}$，则 $dz = i e^{i\theta} d\theta = izd\theta$，

$$
\sin\theta=\frac{1}{2\mathrm{i}}\left(\mathrm{e}^{\mathrm{i}\theta}-\mathrm{e}^{-\mathrm{i}\theta}\right)=\frac{z^{2}-1}{2\mathrm{i}z},\quad\cos\theta=\frac{1}{2}\left(\mathrm{e}^{\mathrm{i}\theta}+\mathrm{e}^{-\mathrm{i}\theta}\right)=\frac{z^{2}+1}{2z},
$$

并且当 $\theta$ 从 0 变到 $2\pi$ 时，z 沿单位圆周 $\left|z\right|=1$ 正向绕行一周。从而有

$$
\int_{0}^{2\pi}R\left(\cos\theta,\sin\theta\right)\mathrm{d}\theta=\oint_{\left|z\right|=1}R\left(\frac{z^{2}+1}{2z},\frac{z^{2}-1}{2\mathrm{i}z}\right)\frac{\mathrm{d}z}{\mathrm{i}z}=\oint_{\left|z\right|=1}f(z)\mathrm{d}z,
$$

其中 $f(z)$为z的有理函数，并且其分母在积分路径 $\left|z\right|=1$上不为零（即 $f(z)$在 $\left|z\right|=1$上无奇点）。因此，根据留数定理，

$$
\int_{0}^{2\pi}R\left(\cos\theta,\sin\theta\right)\mathrm{d}\theta=2\pi\mathrm{i}\sum_{k=1}^{n}\operatorname{R e s}\left[f(z),z_{k}\right],
$$

其中 $z_{k}(k=1,2,\cdots,n)$ 为单位圆周 $\left|z\right|=1$ 内 $f(z)$ 的所有孤立奇点.

> **注意**　作变量代换 $z = e^{i\theta}$ 是将此类实积分化为沿简单闭曲线复积分的关键.

应当指出，在具体计算此类积分时，不必先验证被积函数 $R(\cos\theta,\sin\theta)$在 $[0,2\pi]$上的连续性，只要在作变量代换 $z=e^{i\theta}$后，被积函数在 $\left|z\right|=1$上没有奇点就可以了.

**例 5.13**　计算积分 $I=\int_{0}^{2\pi}\frac{\cos\theta}{1-2p\cos\theta+p^{2}}\mathrm{d}\theta$ （ $0<p<1$）.

解 令 $z = e^{i\theta}$，则 $\cos\theta = \frac{z^2 + 1}{2z}$， $\mathrm{d}\theta = \frac{\mathrm{d}z}{\mathrm{i}z}$，

$$
1-2p\cos\theta+p^{2}=1-p\left(z+\frac{1}{z}\right)+p^{2}=\frac{(z-p)(1-p z)}{z}.
$$

从而有

$$
\begin{aligned}I&=\oint_{|z|=1}\frac{z^{2}+1}{2z}\frac{z}{(z-p)(1-p z)}\frac{\mathrm{d}z}{\mathrm{i}z}\\&=\oint_{|z|=1}\frac{z^{2}+1}{2\mathrm{i}z(z-p)(1-p z)}\mathrm{d}z=\frac{1}{2\mathrm{i}}\oint_{|z|=1}f(z)\mathrm{d}z.\end{aligned}
$$

显然，当 $0<p<1$ 时，在 $|z|=1$ 上 $f(z)$ 没有奇点，在 $|z|=1$ 内 $f(z)$ 有两个奇点 $z=0$ 与 $z=p$，它们都是一级极点。而

$$
\operatorname{Res}\left[f(z),0\right]=\lim_{z\to0}z f(z)=\lim_{z\to0}\frac{z^{2}+1}{(z-p)(1-p z)}=-\frac{1}{p}
$$

$$
\mathrm{Res}\left[f(z),p\right]=\lim_{z\to p}(z-p)f(z)=\lim_{z\to p}\frac{z^{2}+1}{z(1-p z)}=\frac{p^{2}+1}{p(1-p^{2})}
$$

所以

$$
I=\frac{1}{2\mathrm{i}}2\pi\mathrm{i}\left[-\frac{1}{p}+\frac{p^{2}+1}{p\left(1-p^{2}\right)}\right]=\frac{2\pi p}{1-p^{2}}.
$$

读者可尝试用高等数学中的半角代换计算此积分，不难发现，用留数定理来计算要简便得多.

如果 $R(\cos\theta, \sin\theta)$ 为 $\theta$ 的偶函数，由于

$$
\int_{0}^{\pi}R(\cos\theta,\sin\theta)\mathrm{d}\theta=\frac{1}{2}\int_{-\pi}^{\pi}R(\cos\theta,\sin\theta)\mathrm{d}\theta,
$$

所以也可以用代换 $z = e^{i\theta}$ 来计算积分 $\int_{0}^{\pi} R (\cos \theta, \sin \theta) \, \mathrm{d}\theta$ 的值.

**例 5.14**　计算 $I=\int_{0}^{\pi}\frac{\cos3x}{5-4\cos x}dx$ 的值.

解 由于被积函数为偶函数，故 $I = \frac{1}{2}\int_{-\pi}^{\pi} \frac{\cos 3x}{5 - 4\cos x} \mathrm{d}x$。又因为 $\int_{-\pi}^{\pi} \frac{\sin 3x}{5 - 4\cos x} \mathrm{d}x = 0$（被积函数为奇函数），所以

$$
\begin{aligned}I&=\frac{1}{2}\Biggl[\int_{-\pi}^{\pi}\frac{\cos3x}{5-4\cos x}\mathrm{d}x+\mathrm{i}\int_{-\pi}^{\pi}\frac{\sin3x}{5-4\cos x}\mathrm{d}x\Biggr]\\&=\frac{1}{2}\int_{-\pi}^{\pi}\frac{\mathrm{e}^{3\mathrm{i}x}}{5-4\cos x}\mathrm{d}x.\end{aligned}
$$

令 $z = e^{ix}$，则

$$
\begin{aligned}I&=\frac{1}{2\mathrm{i}}\oint_{\left|z\right|=1}\frac{z^{3}}{5z-2\left(z^{2}+1\right)}\mathrm{d}z\\&=\frac{\mathrm{i}}{4}\oint_{\left|z\right|=1}\frac{z^{3}}{\left(z-\frac{1}{2}\right)(z-2)}\mathrm{d}z=\frac{\mathrm{i}}{4}\oint_{\left|z\right|=1}f(z)\mathrm{d}z.\end{aligned}
$$

在 $\left|z\right|=1$内仅有 $f(z)$的一个一级极点 $z=\frac{1}{2}$，并且

$$
\mathrm{Res}\left[f(z),\frac{1}{2}\right]=\lim_{z\to\frac{1}{2}}\left(z-\frac{1}{2}\right)f(z)=\lim_{z\to\frac{1}{2}}\frac{z^{3}}{z-2}=-\frac{1}{12},
$$

所以

$$
I=\frac{\mathrm{i}}{4}\cdot2\pi\mathrm{i}\mathrm{Res}\left[f(z),\frac{1}{2}\right]=\frac{\pi}{24}.
$$

在理论研究和实际应用中还会遇到比上述类型更为复杂的反常积分。对这些积分采用高等数学中的方法来计算非常麻烦，现在许多高等数学的教材中都不讲或很少讲这些实积分的计算，但用留数定理来计算就简捷得多。根据本节开头介绍的用留数定理计算实积分的基本思路，用这种方法计算收敛的实积分 $\int_{-\infty}^{+\infty}f(x)\mathrm{d}x$，大体可归结为如下三个步骤：

第一，作一（辅助）函数 $F(z)$，使得当 $z \in [a, b]$ 时， $F(z) = f(x)$，或者 $F(z)$ 的实部与虚部之一等于 $f(x)$;

第二，作一条或几条按段光滑的辅助曲线 $\Gamma$，使它与区间 $[a,b]$ 组成一条闭曲线并围成一个区域 D， $F(z)$ 在上半平面除在 D 内有有限多个孤立奇点 $z_{k}(k=1,2,\cdots,n)$ 外处处解析（图 5.2）；

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//8bd72df1-7a55-49fe-8be3-4d38989f70ff/markdown_2/imgs/img_in_image_box_557_81_792_246.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A05Z%2F-1%2F%2F6fd44d350fff3e17f2c8bd872ee9e8880cc369d2c541944ac942294da36def37"/></div>

<div style="text-align:center">图5.2</div>

第三，根据留数定理，

$$
\int_{a}^{b}F(x)\mathrm{d}x+\int_{\Gamma}F(z)\mathrm{d}z=2\pi\mathrm{i}\sum_{k=1}^{n}\operatorname{Res}\left[f(z),z_{k}\right]. \tag{5.3.1}
$$

如果积分 $\int_{\Gamma} F(z) \, \mathrm{d}z$ 能够算出，那么实积分 $\int_{a}^{b} f(x) \, \mathrm{d}x = \int_{a}^{b} F(x) \, \mathrm{d}x$ 就能求得。如果 $a$ 与 $b$ 不是有限数，令 $a \to -\infty$， $b \to +\infty$，对 (5.3.1) 式两端取极限，并求得 $\int_{\Gamma} F(z) \, \mathrm{d}z$ 的极限值，就能得到所求实积分的值。

下面利用上述思路和步骤再讨论两类反常积分的计算.

### 3.2 形如 $\int_{-\infty}^{+\infty} R(x) \, dx$ 的积分

设该积分的被积函数 $R(x)=\frac{P(x)}{Q(x)}$ 是 x 的有理函数，其中 $P(x)$ 与 $Q(x)$ 为互质多项式，并且 $Q(x)$ 的次数至少比 $P(x)$ 的次数高二次，在实轴上 $Q(x)$ 没有零点，因此所求无穷积分收敛.

为了用留数定理计算该积分，不失一般性，取

$$
R\left(z\right)=\frac{z^{n}+a_{1}z^{n-1}+\cdots+a_{n}}{z^{m}+b_{1}z^{m-1}+\cdots+b_{m}},\quad m-n\geqslant2
$$

为辅助函数，上半圆周 $\Gamma_{R}: z = Re^{i\theta} (0 \leq \theta \leq \pi)$ 为辅助曲线（图 5.3），让 R 充分大，使 $\Gamma_{R}$ 与 $[-R, R]$ 围成的区域 D 内包含了 $R(z)$ 在上半平面的所有极点 $z_{k} (k=1,2, \cdots, n)$。由留数定理得

$$
\int_{-R}^{R}R(x)\mathrm{d}x+\int_{\Gamma_{z}}R(z)\mathrm{d}z=2\pi\mathrm{i}\sum_{k=1}^{n}\operatorname{Res}\left[R(z),z_{k}\right].
$$

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//8bd72df1-7a55-49fe-8be3-4d38989f70ff/markdown_2/imgs/img_in_image_box_559_948_798_1101.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A05Z%2F-1%2F%2Fb6aadc2d9e924b867e8c860c627109e345e4da108e9f69c9f145d1f012f2dc22"/></div>

<div style="text-align:center">图5.3</div>

下面，我们来求 $\lim_{R\to+\infty}\int_{\Gamma_{x}}R(z)dz$ 的值.由于

$$
\left|R(z)\right|=\frac{1}{\left|z\right|^{m-n}}\frac{\left|1+a_{1}z^{-1}+\cdots+a_{n}z^{-n}\right|}{\left|1+b_{1}z^{-1}+\cdots+b_{m}z^{-m}\right|}\leqslant\frac{1}{\left|z\right|^{m-n}}\frac{1+\left|a_{1}z^{-1}+\cdots+a_{n}z^{-n}\right|}{1-\left|b_{1}z^{-1}+\cdots+b_{m}z^{-m}\right|},
$$

并且当 $\left|z\right|$充分大时，总有

$$
\left|a_{1}z^{-1}+\cdots+a_{n}z^{-n}\right|<\frac{1}{10},\quad\left|b_{1}z^{-1}+\cdots+b_{m}z^{-m}\right|<\frac{1}{10}.
$$

又因为 $m-n \geqslant 2$ ，所以

$$
\left|R\left(z\right)\right|<\frac{1}{\left|z\right|^{m-n}}\frac{1+\frac{1}{10}}{1-\frac{1}{10}}<\frac{2}{\left|z\right|^{2}}
$$

因此，当 R 充分大时，

$$
\left|\int_{\Gamma_{s}}R(z)\mathrm{d}z\right|\leqslant\int_{\Gamma_{s}}\left|R(z)\right|\mathrm{d}s\leqslant\frac{2}{R^{2}}\cdot\pi R=\frac{2\pi}{R},
$$

从而 $\lim_{R\to\infty}\int_{\Gamma_{z}}R(z)\mathrm{d}z=0$. 故

$$
\int_{-\infty}^{+\infty}R(x)\mathrm{d}x=2\pi\mathrm{i}\sum_{k=1}^{n}\operatorname{Res}\left[R(z),z_{k}\right]. \tag{5.3.2}
$$

若 $R(x)$ 为偶函数，则

$$
\int_{0}^{+\infty}R(x)\mathrm{d}x=\pi\mathrm{i}\sum_{k=1}^{n}\mathrm{Res}\left[R(z),z_{k}\right].
$$

**例 5.15**　计算积分 $I=\int_{-\infty}^{+\infty}\frac{\mathrm{d}x}{\left(x^{2}+a^{2}\right)\left(x^{2}+b^{2}\right)}$ （ $a>0,b>0,a\neq b$）的值.

解 由于被积函数中 m-n=4，并且在实轴上分母无零点，故该积分是收敛的无穷积分。又函数 $R(z)=\frac{1}{(z^{2}+a^{2})(z^{2}+b^{2})}$ 在上半平面仅有两个一级极点 ai 与 bi，并且① 此处求得的，实际上是无穷积分 $\int_{-\infty}^{+\infty}R(x)\mathrm{d}x$ 的主值，即对称极限 $\lim_{a\to+\infty}\int_{-a}^{a}R(x)\mathrm{d}x$ 存在时的值。但是，按照高等数学中无穷积分的定义，

$$
\int_{-\infty}^{+\infty}R(x)\mathrm{d}x=\lim_{a\to-\infty}\int_{a}^{c}R(x)\mathrm{d}x+\lim_{b\to+\infty}\int_{c}^{b}R(x)\mathrm{d}x,
$$

其中 a 与 b 各自独立地分别趋向于 $-\infty$ 与 $+\infty$, $c \in (a, b)$. 若右端两个极限都存在，则称该无穷积分收敛. 易见，当该无穷积分收敛时，上述对称极限也存在，并且这个对称极限的值（主值）就等于收敛无穷积分的值. 在 3.3 段中还会遇到同样的问题，我们不再重述.

$$
\mathrm{Res}\left[R(z),a\mathrm{i}\right]=\lim_{z\to a\mathrm{i}}\left(z-a\mathrm{i}\right)R(z)=\frac{1}{2a\mathrm{i}\left(b^{2}-a^{2}\right)},
$$

$$
\mathrm{Res}\left[R(z),bi\right]=\lim_{z\to bi}(z-bi)R(z)=-\frac{1}{2bi\left(b^{2}-a^{2}\right)}
$$

所以由(5.3.2)式得

$$
I=2\pi\mathrm{i}\left[\frac{1}{2a\mathrm{i}\left(b^{2}-a^{2}\right)}-\frac{1}{2b\mathrm{i}\left(b^{2}-a^{2}\right)}\right]=\frac{\pi}{ab\left(a+b\right)}.
$$

### 3.3 形如 $\int_{-\infty}^{+\infty} R(x) e^{ax} dx (a > 0)$ 的积分

设 $R(x)=\frac{P(x)}{Q(x)}$ 是 x 的有理函数，其中 $P(x)$ 与 $Q(x)$ 为互质多项式， $Q(x)$ 的次数至少比 $P(x)$ 的次数高一次，并且在实轴上 $Q(x)\neq0$，该无穷积分收敛.

与3.2段中的方法类似，取

$$
R\left(z\right)=\frac{z^{n}+a_{1}z^{n-1}+\cdots+a_{n}}{z^{m}+b_{1}z^{m-1}+\cdots+b_{m}},\quad m-n\geqslant1
$$

为辅助函数，上半圆周 $\Gamma_{R}$ 为辅助曲线，让 R 充分大，使 $\Gamma_{R}$ 与 $[-R, R]$ 围成的区域内包含了 $R(z)$ 在上半平面的所有极点 $z_{k}(k=1,2, \cdots, n)$. 从而有

$$
\int_{-R}^{R}R(x)\mathrm{e}^{a\mathrm{i}x}\mathrm{d}x+\int_{r_{s}}R(z)\mathrm{e}^{a\mathrm{i}z}\mathrm{d}z=2\pi\mathrm{i}\sum_{k=1}^{n}\operatorname{Res}\left[R(z)\mathrm{e}^{a\mathrm{i}z},z_{k}\right].
$$

由于 $m-n \geqslant 1$，故当 $\left|z\right|$ 充分大时，有 $\left|R(z)\right| < \frac{2}{\left|z\right|}$。因此，在半径 R 充分大的 $\Gamma_{R}$ 上，

$$
\begin{aligned}\bigg|\int_{\Gamma_{s}}R\big(z\big)\mathrm{e}^{a\mathrm{i}z}\mathrm{d}z\bigg|&\leqslant\int_{\Gamma_{s}}\big|R\big(z\big)\big|\big|\mathrm{e}^{a\mathrm{i}z}\big|\mathrm{d}s<\frac{2}{R}\int_{\Gamma_{s}}\mathrm{e}^{-a y}\mathrm{d}s\\&=2\int_{0}^{\pi}\mathrm{e}^{-a R\sin\theta}\mathrm{d}\theta=4\int_{0}^{\frac{\pi}{2}}\mathrm{e}^{-a R\sin\theta}\mathrm{d}\theta.\end{aligned}
$$

由图5.4易见，当 $0\leq\theta\leq\frac{\pi}{2}$时， $\sin\theta\geq\frac{2\theta}{\pi}$，故

$$
\begin{aligned}\left|\ \int_{\varGamma_{x}}R(z)\mathrm{e}^{a\mathrm{i}z}\mathrm{d}z\right|&\leqslant4\int_{0}^{\frac{\pi}{2}}\mathrm{e}^{-a R\frac{1\mathrm{i}z}{\pi}}\mathrm{d}\theta\\&=\frac{2\pi}{a R}(1-\mathrm{e}^{-a R}),\end{aligned}
$$

从而有 $\lim_{R\to+\infty}\int_{\Gamma_{z}}R(z)\mathrm{e}^{a\mathrm{i}z}\mathrm{d}z=0$.所以

<div style="text-align:center"><img src="https://pplines-online.bj.bcebos.com/deploy/official/paddleocr/pp-ocr-vl-16-online//8bc11d72-622d-44aa-8ebe-ad5f4a5d005a/markdown_1/imgs/img_in_image_box_562_970_823_1163.jpg?authorization=bce-auth-v1%2FALTAKDN8mY5KlNI7zaRpLmOqrw%2F2026-10-17T11%3A21%3A05Z%2F-1%2F%2F547359d4a408f8f6b2de990c74b7f8dcc01db5fda6da1f3485fcbecd0017bef1"/></div>

<div style="text-align:center">图5.4</div>

$$
\int_{-\infty}^{+\infty}R(x)\mathrm{e}^{aix}\mathrm{d}x=2\pi\mathrm{i}\sum_{k=1}^{n}\operatorname{Res}\left[R(z)\mathrm{e}^{aiz},z_{k}\right], \tag{5.3.3}
$$

或

$$
\int_{-\infty}^{+\infty}R(x)\cos ax\mathrm{d}x+\mathrm{i}\int_{-\infty}^{+\infty}R(x)\sin ax\mathrm{d}x=2\pi\mathrm{i}\sum_{k=1}^{n}\operatorname{Res}\left[R(z)\mathrm{e}^{a\mathrm{i}z},z_{k}\right].
$$

这就是说，由(5.3.3)式还可以计算形如 $\int_{-\infty}^{+\infty}R(x)\cos axdx$与 $\int_{-\infty}^{+\infty}R(x)\sin axdx$的无穷积分.

**例 5.16**　计算积分 $I=\int_{0}^{+\infty}\frac{\cos2x}{1+x^{2}}dx$.

解 由于被积函数为偶函数，所以

$$
\frac{1}{2}\int_{-\infty}^{+\infty}\frac{\cos2x}{1+x^{2}}\mathrm{d}x=\frac{1}{2}\mathrm{Re}\left(\int_{-\infty}^{+\infty}\frac{1}{1+x^{2}}\mathrm{e}^{2\mathrm{i}x}\mathrm{d}x\right)
$$

并且显然它属于本段所讨论的无穷积分 $(m-n=2,R(x)$的分母在实轴上无零点).又因为 $R(z)$在上半平面只有一个一级极点i,故由(5.3.3)式得

$$
\begin{aligned}\int_{-\infty}^{+\infty}\frac{1}{1+x^{2}}\mathrm{e}^{2\mathrm{i}x}\mathrm{d}x&=2\pi\mathrm{i}\mathrm{Res}\left[R\left(z\right)\mathrm{e}^{2\mathrm{i}z},\mathrm{i}\right]\\&=2\pi\mathrm{i}\frac{\mathrm{e}^{-2}}{2\mathrm{i}}=\pi\mathrm{e}^{-2}.\end{aligned}
$$

因此, $I=\frac{\pi}{2}\mathrm{e}^{-2}$

运用留数定理来计算实积分的关键和难点在于如何选择适当的辅助函数和适当的辅助曲线 $\Gamma$，特别是辅助曲线，对此，没有统一的方法可以遵循。例如，在研究阻尼振动时，会遇到狄利克雷（Dirichlet）积分 $\int_{0}^{+\infty} \frac{\sin x}{x} dx$；在研究光的折射时，会遇到菲涅耳（Fresnel）积分 $\int_{0}^{+\infty} \sin x^{2} dx$ 和 $\int_{0}^{+\infty} \cos x^{2} dx$；在研究热传导问题时，会遇到形如 $\int_{0}^{+\infty} e^{-ax^{2}} \cos bx dx (a > 0)$ 的积分等。

用留数定理计算实积分的思路与步骤读者应从上面例子解法的学习中,不断总结经验,开阔思路,培养自己的分析和解决问题的能力.

## 习题

1. 下列函数有些什么奇点？如果是极点，指出它的级数：

   (1) $\frac{1}{z(z^2+1)^2}$; (2) $\frac{\sin z}{z^3}$;

   (3) $\frac{1}{z^3 - z^2 - z + 1}$; (4) $\frac{\ln(z+1)}{z}$;

   (5) $\frac{z}{(1+z^2)(1+\mathrm{e}^{\pi z})}$; (6) $\frac{1}{\mathrm{e}^{z-1}}$;

   (7) $\frac{1}{z^2(\mathrm{e}^z - 1)}$; (8) $\frac{z^{2n}}{1 + z^n}$ (n 为正整数);

   (9) $\frac{1}{\sin z^2}$.

2. 求证：如果 $z_{0}$ 是 $f(z)$ 的 $m(m>1)$ 级零点，那么 $z_{0}$ 是 $f'(z)$ 的 m-1 级零点.

3. 验证: $z = \frac{\pi i}{2}$ 是 ch z 的一级零点.

4. z=0 是函数 $(\sin z+\mathrm{sh}z-2z)^{-2}$ 的几级极点？

5. 如果 $f(z)$ 和 $g(z)$ 是以 $z_{0}$ 为零点的两个不恒等于零的解析函数，那么 $\lim_{z \to z_{0}} \frac{f(z)}{g(z)} = \lim_{z \to z_{0}} \frac{f'(z)}{g'(z)}$ （或两端均为 $\infty$）.

6. 设函数 $\varphi(z)$ 与 $\psi(z)$ 分别以 z=a 为 m 级与 n 级极点，试讨论下列三个函数：

   (1) $\varphi(z)\psi(z)$; (2) $\frac{\varphi(z)}{\psi(z)}$; (3) $\varphi(z)+\psi(z)$

   在 z=a 处各有什么性质？

7. 试判定 z=0 是下列函数的什么奇点？如果是极点，指出它的级数：

   (1) $\frac{z\sin z}{\left(\mathrm{e}^{z}-z-1\right)^{2}}$; (2) $\frac{z}{\left(1+z^{2}\right)\mathrm{e}^{\frac{1}{z}}}$.

8. 函数 $f(z)=\frac{1}{z(z-1)^{2}}$ 在 z=1 处有一个二级极点，这个函数又有下列洛朗展开式：

   $$
   \frac{1}{z(z-1)^{2}}=\cdots+\frac{1}{(z-1)^{5}}-\frac{1}{(z-1)^{4}}+\frac{1}{(z-1)^{3}},|z-1|>1,
   $$

   所以 z=1 又是 $f(z)$ 的本性奇点；又其中不含 $(z-1)^{-1}$ 幂，因此 $\mathrm{Res}[f(z),1]=0$。这些说法对吗？

9. 求下列各函数 $f(z)$ 在有限奇点处的留数：

   (1) $\frac{z+1}{z^{2}-2z}$; (2) $\frac{1-e^{2z}}{z^{4}}$; (3) $\frac{1+z^{4}}{\left(z^{2}+1\right)^{3}}$; (4) $\frac{z}{\cos z}$;

   (5) $\cos\frac{1}{1-z}$; (6) $z^{2}\sin\frac{1}{z}$; (7) $\frac{1}{z\sin z}$; (8) $\frac{\sin z}{\operatorname{ch}z}$.

10. 试用留数定理证明柯西积分公式和高阶导数公式.

11. 设 $\varphi(z)$ 在 $z_{0}$ 处解析, $\varphi(z_{0}) \neq 0$. 证明：

   (1)若 $f(z)$在 $z_{0}$的邻域内解析，且以 $z_{0}$为n级零点，则

   $$
   \operatorname{Res}\left[\varphi(z)\frac{f^{\prime}(z)}{f(z)},z_{0}\right]=n\varphi(z_{0});
   $$

   (2) 若 $f(z)$ 在 $z_{0}$ 的邻域内除以 $z_{0}$ 为 n 级极点外处处解析，则

   $$
   \operatorname{Res}\left[\varphi(z)\frac{f^{\prime}(z)}{f(z)},z_{0}\right]=-n\varphi(z_{0}).
   $$

12. 利用留数计算下列各积分，题中各圆周均取正向：

   (1) $\oint_{|z|=\frac{3}{2}}\frac{\sin z}{z}dz$; (2) $\oint_{|z|=2}\frac{e^{2z}}{(z-1)^2}dz$;

   (3) $\oint_{|z|=\frac{3}{2}}\frac{1-\cos z}{z^m}dz$ (其中 $m$ 为整数); (4) $\oint_{|z-2|=1}th~z dz$;

   (5) $\oint_{|z|=3} \tan \pi z dz$;

   (6) $\oint_{|z|=1}\frac{1}{(z-a)^{n}(z-b)^{n}}\mathrm{d}z$（其中 n 为正整数，且 $|a|\neq1,|b|\neq1,|a|<1$）

   $|b|$.（提示：试就 $|a|$， $|b|$与1的大小关系分别进行讨论。）

13. 设 $f(z)$ 为解析的偶函数，即 $f(-z) = f(z)$，z = 0 是它的一个孤立奇点，证明：

   $$
   Res[f(z),0]=0.
   $$

14. 判定 $z = \infty$ 是下列各函数的什么奇点？并求出在 $\infty$ 的函数：

   (1) $e^{\frac{1}{2}}$; (2) $\cos z - \sin z$; (3) $\frac{2z}{3 + z^{2}}$.

15. 求 $\mathrm{Res}[f(z), \infty]$ 的值，如果(1) $f(z) = \frac{e^z}{z^2 - 1}$; (2) $f(z) = \frac{1}{z(z+1)^4(z-4)}$.

16. 计算下列各积分，其中 C 为正向圆周：

   (1) $\oint_{C}\frac{z^{15}}{(z^{2}+1)^{2}(z^{4}+2)^{3}}\mathrm{d}z,C:|z|=3;$

   (2) $\oint_{C}\frac{z^{3}}{1+z}\mathrm{e}^{\frac{1}{z}}\mathrm{d}z,C:|z|=2;$

   (3) $\oint_{C}\frac{z^{2n}}{1+z^{n}}dz$ (n为一正整数), $C:|z|=r>1$.

17. 计算下列积分：

   (1) $\int_{0}^{2\pi}\frac{1}{5+3\sin\theta}\mathrm{d}\theta;$

   (2) $\int_{0}^{2\pi}\frac{\sin^{2}\theta}{a+b\cos\theta}\mathrm{d}\theta$ (a > b > 0);

   (3) $\int_{-\infty}^{+\infty}\frac{1}{\left(1+x^{2}\right)^{2}}\mathrm{d}x;$ (4) $\int_{0}^{+\infty}\frac{x^{2}}{1+x^{4}}\mathrm{d}x;$

   (5) $\int_{-\infty}^{+\infty}\frac{\cos x}{x^{2}+4x+5}dx$; (6) $\int_{-\infty}^{+\infty}\frac{x\sin x}{1+x^{2}}dx$.

