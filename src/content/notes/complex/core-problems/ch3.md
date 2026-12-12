---
title: "第三章 复变函数的积分 核心题型"
slug: "complex/core-problems/ch3"
description: "题 1 displaystyle int_C z^2 mathrm{d}z ， C ： 0 to1+2 mathrm{i} 直线段。"
publishDate: "2026-11-05"
createdAt: "2026-11-05T00:00:00Z"
tags: ["complex","complex-problem"]
series: ["Complex","复变函数核心题型汇总"]
---

# 第三章 复变函数的积分 核心题型

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**说明**
> - 每型 2 题，仿教材例 3.1 – 例 3.12
> - 解答先交代所用公式成立的条件，再列式计算

## 题型 1 ｜参数方程法（例 3.1）

**题 1** $\displaystyle\int_C z^2\mathrm{d}z$，$C$：$0\to1+2\mathrm{i}$ 直线段。

解：$C$ 的参数方程为 $z=(1+2\mathrm{i})t$，$0\leqslant t\leqslant1$，且 $z'=1+2\mathrm{i}\neq0$。由
$$
\int_C f\,\mathrm{d}z=\int_\alpha^\beta f[z(t)]z'(t)\,\mathrm{d}t
$$
得
$$
\int_C z^2\mathrm{d}z=\int_0^1(1+2\mathrm{i})^3t^2\mathrm{d}t=\frac{(1+2\mathrm{i})^3}{3}=\frac{-11-2\mathrm{i}}{3}.
$$

**题 2** $\displaystyle\int_C(z^2+\bar z)\mathrm{d}z$，$C$：$0\to1+\mathrm{i}$ 直线段。

解：被积函数含 $\bar z$，不解析，不能用柯西定理，只能用参数法。取 $z=(1+\mathrm{i})t$，则 $\bar z=(1-\mathrm{i})t$，$\mathrm{d}z=(1+\mathrm{i})\mathrm{d}t$，故
$$
\int_C(z^2+\bar z)\mathrm{d}z=\int_0^1\left[2\mathrm{i}(1+\mathrm{i})t^2+2t\right]\mathrm{d}t=\frac13+\frac23\mathrm{i}.
$$

## 题型 2 ｜基本积分公式（例 3.2）

$$
\oint_{\left|z-z_0\right|=r}\frac{\mathrm{d}z}{(z-z_0)^{n+1}}=\begin{cases}2\pi\mathrm{i},&n=0\\0,&n\neq0\end{cases}
$$

**题 1** $\displaystyle\oint_{\left|z-2\right|=1}\frac{\mathrm{d}z}{(z-2)^4}$（$n=3$）

解：$z_0=2$ 在圆周上被积函数的奇点，且 $n=3\neq0$，由基本积分公式
$$
\oint_{\left|z-2\right|=1}\frac{\mathrm{d}z}{(z-2)^4}=0.
$$

**题 2** $\displaystyle\oint_{\left|z\right|=2}\Big[\frac{1}{(z-1)^3}+\frac{1}{z+1}\Big]\mathrm{d}z$

解：$z=\pm1$ 均在 $|z|=2$ 内部。由线性性与闭路变形原理，可把积分拆成两个以奇点为心的小圆，
$$
\oint_{|z|=2}\frac{\mathrm{d}z}{(z-1)^3}=0\ (n=2),\qquad \oint_{|z|=2}\frac{\mathrm{d}z}{z+1}=2\pi\mathrm{i},
$$
故原积分为 $2\pi\mathrm{i}$。

## 题型 3 ｜积分与路径相关（例 3.3）

**题 1** $\displaystyle\int_C\bar z\,\mathrm{d}z$，$0\to2+2\mathrm{i}$。

解：$\bar z$ 不解析，积分一般与路径有关。沿直线 $z=(2+2\mathrm{i})t$，
$$
\bar z\,\mathrm{d}z=(2-2\mathrm{i})(2+2\mathrm{i})t\,\mathrm{d}t=8t\,\mathrm{d}t,\qquad \int_0^18t\,\mathrm{d}t=4.
$$
沿折线 $0\to2\to2+2\mathrm{i}$，
$$
\int_0^2t\,\mathrm{d}t+\int_0^2(2-\mathrm{i}t)\mathrm{i}\,\mathrm{d}t=2+(2+4\mathrm{i})=4+4\mathrm{i}.
$$
两者不等，故积分与路径有关。

**题 2** $\displaystyle\int_C\operatorname{Re}z\,\mathrm{d}z$，$0\to1+\mathrm{i}$。

解：$\operatorname{Re}z$ 不解析。沿直线 $z=(1+\mathrm{i})t$，
$$
\int_0^1t(1+\mathrm{i})\mathrm{d}t=\frac{1+\mathrm{i}}{2};
$$
沿折线 $0\to1\to1+\mathrm{i}$，
$$
\int_0^1t\,\mathrm{d}t+\int_0^1\mathrm{i}\,\mathrm{d}t=\frac12+\mathrm{i}.
$$
两者不等。

## 题型 4 ｜估值不等式（例 3.4）

**题 1** $C$：$0\to2+2\mathrm{i}$，估 $\left|\displaystyle\int_C\dfrac{\mathrm{d}z}{z^2+4}\right|$。

解：$z^2+4=4+8\mathrm{i}t^2$，故
$$
\left|z^2+4\right|=4\sqrt{1+4t^4}\geqslant4,
$$
可取 $M=\dfrac14$；又 $L=\left|2+2\mathrm{i}\right|=2\sqrt2$。由估值不等式
$$
\left|\int_C\frac{\mathrm{d}z}{z^2+4}\right|\leqslant ML=\frac{\sqrt2}{2}.
$$

**题 2** $C$：$\left|z\right|=2$ 上半圆 $2\to-2$，估 $\left|\displaystyle\int_C\dfrac{z+1}{z^3-1}\mathrm{d}z\right|$。

解：在 $|z|=2$ 上 $z^3\neq1$，被积函数连续。由
$$
\left|z+1\right|\leqslant3,\qquad \left|z^3-1\right|\geqslant\left|z\right|^3-1=7
$$
可取 $M=\dfrac37$；又 $L=2\pi$。故
$$
\left|\int_C\frac{z+1}{z^3-1}\mathrm{d}z\right|\leqslant ML=\frac{6\pi}{7}.
$$

## 题型 5 ｜复合闭路定理（例 3.5）

**题 1** $\Gamma$ 为包含 $-1,-2$ 的正向闭曲线，求 $\displaystyle\oint_\Gamma\frac{2z+3}{z^2+3z+2}\mathrm{d}z$。

解：$z=-1,-2$ 均在 $\Gamma$ 内。由部分分式
$$
\frac{2z+3}{z^2+3z+2}=\frac{1}{z+1}+\frac{1}{z+2},
$$
逐项用基本积分公式，得
$$
\oint_\Gamma\frac{2z+3}{z^2+3z+2}\mathrm{d}z=2\pi\mathrm{i}+2\pi\mathrm{i}=4\pi\mathrm{i}.
$$

**题 2** $\displaystyle\oint_{\left|z\right|=2}\frac{3z^2+1}{z(z^2-1)}\mathrm{d}z$（奇点 $-1,0,1$ 均在内部）

解：三个奇点全在 $|z|=2$ 内。由部分分式
$$
\frac{3z^2+1}{z(z-1)(z+1)}=-\frac1z+\frac{2}{z-1}+\frac{2}{z+1},
$$
逐项积分得
$$
\oint_{|z|=2}\frac{3z^2+1}{z(z^2-1)}\mathrm{d}z=2\pi\mathrm{i}(-1+2+2)=6\pi\mathrm{i}.
$$

## 题型 6 ｜牛顿–莱布尼茨公式（例 3.6）

**题 1** $\displaystyle\int_0^{\pi\mathrm{i}}z\mathrm{e}^z\mathrm{d}z$

解：$z\mathrm{e}^z$ 为整函数，$\mathbb{C}$ 单连通，故积分与路径无关，可用原函数 $\mathrm{e}^z(z-1)$：
$$
\int_0^{\pi\mathrm{i}}z\mathrm{e}^z\mathrm{d}z=\left[\mathrm{e}^z(z-1)\right]_0^{\pi\mathrm{i}}=\mathrm{e}^{\pi\mathrm{i}}(\pi\mathrm{i}-1)+1=2-\pi\mathrm{i}.
$$

**题 2** $\displaystyle\int_0^{\mathrm{i}}z\sin z\,\mathrm{d}z$

解：$z\sin z$ 为整函数，原函数为 $-z\cos z+\sin z$，故
$$
\int_0^{\mathrm{i}}z\sin z\,\mathrm{d}z=\left[-z\cos z+\sin z\right]_0^{\mathrm{i}}=-\mathrm{i}\cosh1+\mathrm{i}\sinh1=-\frac{\mathrm{i}}{\mathrm{e}}.
$$

## 题型 7 ｜N–L 公式 + 多值函数选支（例 3.7）

**题 1** 沿 $\left|z\right|=1$ 第一象限弧 $1\to\mathrm{i}$，求 $\displaystyle\int\frac{\ln z}{z}\mathrm{d}z$。

解：取 $\ln z$ 的主值支，它在 $\mathbb{C}\setminus(-\infty,0]$ 内解析，而第一象限弧含于该单连通域，故可用原函数 $\dfrac12\ln^2z$。由 $\ln\mathrm{i}=\dfrac{\pi}{2}\mathrm{i}$，$\ln1=0$，
$$
\int\frac{\ln z}{z}\mathrm{d}z=\left[\frac12\ln^2z\right]_1^{\mathrm{i}}=\frac12\left(\frac{\pi}{2}\mathrm{i}\right)^2=-\frac{\pi^2}{8}.
$$

**题 2** 沿 $\left|z\right|=1$ 右半弧 $-\mathrm{i}\to\mathrm{i}$，求 $\displaystyle\int\frac{\mathrm{d}z}{z}$。

解：右半弧位于 $\operatorname{Re}z>0$，$\ln z$ 的主值支在此解析，可取作原函数，故
$$
\int\frac{\mathrm{d}z}{z}=\ln\mathrm{i}-\ln(-\mathrm{i})=\frac{\pi}{2}\mathrm{i}+\frac{\pi}{2}\mathrm{i}=\pi\mathrm{i}.
$$

## 题型 8 ｜柯西积分公式（例 3.8）

**题 1** $\displaystyle\frac{1}{2\pi\mathrm{i}}\oint_{\left|z\right|=4}\frac{\cos z}{z-\pi}\mathrm{d}z$

解：$\cos z$ 在 $|z|\leqslant4$ 上解析，$z=\pi$ 在 $|z|=4$ 内部，故由柯西积分公式
$$
\frac{1}{2\pi\mathrm{i}}\oint_{\left|z\right|=4}\frac{\cos z}{z-\pi}\mathrm{d}z=\cos z\Big|_{z=\pi}=-1.
$$

**题 2** $\displaystyle\oint_{\left|z-1\right|=1}\frac{\sin\frac{\pi z}{2}}{z^2-1}\mathrm{d}z$（仅 $z=1$ 在内部）

解：令 $f(z)=\dfrac{\sin\frac{\pi z}{2}}{z+1}$。$z=-1$ 在 $|z-1|=1$ 外，故 $f$ 在 $|z-1|\leqslant1$ 上解析，而 $z=1$ 在圆内。由柯西积分公式
$$
\oint_{\left|z-1\right|=1}\frac{\sin\frac{\pi z}{2}}{z^2-1}\mathrm{d}z=2\pi\mathrm{i}\,f(1)=2\pi\mathrm{i}\cdot\frac12=\pi\mathrm{i}.
$$

## 题型 9 ｜高阶导数公式求导函数（例 3.9）

**题 1** $F(z)=\displaystyle\oint_{\left|\zeta\right|=4}\frac{\zeta^3-2\zeta+5}{(\zeta-z)^2}\mathrm{d}\zeta$，求 $F'(2\mathrm{i})$。

解：$\zeta^3-2\zeta+5$ 为整函数，且 $\left|z\right|=2<4$，即 $z$ 在 $|\zeta|=4$ 内部。由高阶导数公式（$n=1$）
$$
F(z)=2\pi\mathrm{i}\left(\zeta^3-2\zeta+5\right)'_{\zeta=z}=2\pi\mathrm{i}\left(3z^2-2\right),
$$
故 $F'(z)=12\pi\mathrm{i}z$，$F'(2\mathrm{i})=12\pi\mathrm{i}\cdot2\mathrm{i}=-24\pi$。

**题 2** $F(z)=\displaystyle\oint_{\left|\zeta\right|=3}\frac{\mathrm{e}^\zeta+\zeta^2}{(\zeta-z)^3}\mathrm{d}\zeta$，求 $F(z)$、$F'(0)$。

解：$\mathrm{e}^\zeta+\zeta^2$ 为整函数，$\left|z\right|<3$。由高阶导数公式（$n=2$）
$$
F(z)=\frac{2\pi\mathrm{i}}{2!}\left(\mathrm{e}^\zeta+\zeta^2\right)''_{\zeta=z}=\pi\mathrm{i}\left(\mathrm{e}^z+2\right),
$$
故 $F'(z)=\pi\mathrm{i}\,\mathrm{e}^z$，$F'(0)=\pi\mathrm{i}$。

## 题型 10 ｜高阶导数公式算积分（例 3.10）

**题 1** $\displaystyle\oint_{\left|z\right|=2}\frac{\mathrm{e}^{2z}}{(z-1)^3}\mathrm{d}z$

解：$\mathrm{e}^{2z}$ 为整函数，$z=1$ 在 $|z|=2$ 内部。由高阶导数公式（$n=2$）
$$
\oint_{\left|z\right|=2}\frac{\mathrm{e}^{2z}}{(z-1)^3}\mathrm{d}z=\frac{2\pi\mathrm{i}}{2!}\left(\mathrm{e}^{2z}\right)''_{z=1}=\pi\mathrm{i}\cdot4\mathrm{e}^2=4\pi\mathrm{i}\,\mathrm{e}^2.
$$

**题 2** $\displaystyle\oint_{\left|z\right|=3}\frac{\mathrm{e}^z}{(z-1)^2(z+2)}\mathrm{d}z$

解：奇点 $z=1,-2$ 均在 $|z|=3$ 内，由复合闭路定理拆为两个小圆。

在 $z=1$ 处，$f_1(z)=\dfrac{\mathrm{e}^z}{z+2}$ 在 $z=1$ 邻域解析，由高阶导数公式（$n=1$）
$$
\left[\frac{\mathrm{e}^z}{z+2}\right]'=\frac{\mathrm{e}^z(z+1)}{(z+2)^2},\qquad \left[\frac{\mathrm{e}^z(z+1)}{(z+2)^2}\right]_{z=1}=\frac{2\mathrm{e}}{9},
$$
贡献 $2\pi\mathrm{i}\cdot\dfrac{2\mathrm{e}}{9}=\dfrac{4\pi\mathrm{i}\,\mathrm{e}}{9}$。

在 $z=-2$ 处，$f_2(z)=\dfrac{\mathrm{e}^z}{(z-1)^2}$ 在 $z=-2$ 邻域解析，由柯西积分公式，贡献
$$
2\pi\mathrm{i}\,f_2(-2)=2\pi\mathrm{i}\cdot\frac{\mathrm{e}^{-2}}{9}.
$$
故原积分为
$$
\frac{2\pi\mathrm{i}}{9}\left(2\mathrm{e}+\mathrm{e}^{-2}\right).
$$

## 题型 11 ｜由实部求解析函数（例 3.11）

**题 1** $u=x^2-y^2+2x$，求 $v$ 与 $f$。

解：$u_{xx}+u_{yy}=2-2=0$，故 $u$ 为调和函数，存在解析函数 $f=u+\mathrm{i}v$。由 C-R 方程
$$
v_y=u_x=2x+2\ \Longrightarrow\ v=2xy+2y+g(x).
$$
再由
$$
v_x=2y+g'(x)=-u_y=2y
$$
得 $g'(x)=0$，即 $g\equiv c$。于是
$$
v=2xy+2y+c,\qquad f=z^2+2z+\mathrm{i}c.
$$
检验：$f'=2z+2$，而 $u_x-\mathrm{i}u_y=2x+2-2y\mathrm{i}=2z+2$，一致。

**题 2** $u=2x-2xy$，求 $v$ 与 $f$。

解：$u_{xx}+u_{yy}=0$，$u$ 为调和函数。由 $v_y=u_x=2-2y$ 得
$$
v=2y-y^2+g(x);
$$
再由 $v_x=g'(x)=-u_y=2x$ 得 $g=x^2$。故
$$
v=x^2-y^2+2y+c,\qquad f=\mathrm{i}z^2+2z+\mathrm{i}c.
$$

## 题型 12 ｜由虚部求解析函数（例 3.12）

**题 1** $v=x^2-y^2$，求 $f$。

解：$v_{xx}+v_{yy}=2-2=0$，$v$ 为调和函数。由 $u_x=v_y=-2y$ 得
$$
u=-2xy+g(y);
$$
再由 $u_y=-2x+g'(y)=-v_x=-2x$ 得 $g'\equiv0$。故
$$
f=-2xy+\mathrm{i}\left(x^2-y^2\right)+c=\mathrm{i}z^2+c.
$$

**题 2** $v=\cos x\cosh y$，且 $f(0)=0$，求 $f$。

解：$v_{xx}+v_{yy}=-\cos x\cosh y+\cos x\cosh y=0$，$v$ 为调和函数。由 $u_x=v_y=\cos x\sinh y$ 得
$$
u=\sin x\sinh y+g(y);
$$
再由 $u_y=\sin x\cosh y+g'(y)=-v_x=\sin x\cosh y$ 得 $g'\equiv0$。故
$$
f=\sin x\sinh y+\mathrm{i}\cos x\cosh y+c=\mathrm{i}\cos z+c.
$$
由 $f(0)=\mathrm{i}+c=0$ 得 $c=-\mathrm{i}$，即
$$
f=\mathrm{i}\left(\cos z-1\right).
$$

