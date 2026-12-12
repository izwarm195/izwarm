---
title: "复变函数 - 第5次作业"
slug: "complex/assignment-5"
description: "如果 varphi(x,y) 和 psi(x,y) 都具有二阶连续偏导数, 且适合拉普拉斯方程, 而 s varphi_y psi_x, t varphi_x+ psi_y , 那么 s+ mathrm{i}t 是 x+ mathrm{i}y 的解析函数."
publishDate: "2026-11-28"
createdAt: "2026-11-28T00:00:00Z"
tags: ["complex","homework","math"]
series: ["Complex"]
---

# 第五次作业

## 一. 证明题（共5题，26分）

### 1.
如果 $\varphi(x,y)$ 和 $\psi(x,y)$ 都具有二阶连续偏导数, 且适合拉普拉斯方程, 而 $s=\varphi_y-\psi_x, t=\varphi_x+\psi_y$ , 那么 $s+\mathrm{i}t$ 是 $x+\mathrm{i}y$ 的解析函数.

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

由 $\varphi,\psi$ 调和，$\varphi_{xx}+\varphi_{yy}=0,\ \psi_{xx}+\psi_{yy}=0$

$$
s_x=\varphi_{yx}-\psi_{xx},\qquad t_y=\varphi_{xy}+\psi_{yy}=\varphi_{xy}-\psi_{xx}=s_x
$$

$$
s_y=\varphi_{yy}-\psi_{xy},\qquad -t_x=-\varphi_{xx}-\psi_{yx}=\varphi_{yy}-\psi_{xy}=s_y
$$

柯西-黎曼方程成立，且偏导数连续，故 $s+\mathrm{i}t$ 是 $x+\mathrm{i}y$ 的解析函数。

</details>

### 2.
设 $f(z)=u+\mathrm{i}v$ 在区域 $D$ 内解析，证明乘积 $uv$ 也是 $D$ 内的调和函数.

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\Delta(uv)=u\Delta v+v\Delta u+2(u_xv_x+u_yv_y)
$$

因 $u,v$ 调和，前两项为零；又由 CR 条件 $u_x=v_y,\ u_y=-v_x$

$$
u_xv_x+u_yv_y=v_yv_x-v_xv_y=0
$$

故 $\Delta(uv)=0$，即 $uv$ 为调和函数。

</details>

### 3.
如果 $f(z)=u+\mathrm{i}v$ 是一解析函数，试证: $\overline{\mathrm{i}f(z)}$ 也是解析函数.

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

题面按字面理解一般不成立：取 $f(z)=z$，则 $\overline{\mathrm{i}z}=-y-\mathrm{i}x$，其 $u_y=-1,\ -v_x=1$，不满足 CR 条件。

若原题意为 $\overline{\mathrm{i}}\,f(z)$，则

$$
\overline{\mathrm{i}}\,f(z)=-\mathrm{i}f(z)
$$

解析函数的乘积仍解析，结论成立。

若原题意为 $\overline{\mathrm{i}f(\bar z)}$，令 $g(z)=\overline{f(\bar z)}$，可验证 $g$ 满足 CR 条件，故 $g$ 解析，从而 $-\mathrm{i}g$ 也解析。

</details>

### 4.
如果 $ f(z)=u+\mathrm{i} v $ 是一解析函数，试证: $-u$ 是 $v$ 的共轭调和函数.

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
v+\mathrm{i}(-u)=v-\mathrm{i}u=-\mathrm{i}(u+\mathrm{i}v)=-\mathrm{i}f(z)
$$

解析函数乘常数 $-\mathrm{i}$ 仍解析，故 $-u$ 是 $v$ 的共轭调和函数。

</details>

### 5.
如果 $f(z)=u+\mathrm{i}v$ 是一解析函数，试证: $\frac{\partial^2 |f(z)|^2}{\partial x^2} + \frac{\partial^2 |f(z)|^2}{\partial y^2} = 4\left(u_x^2 + v_x^2\right) = 4\left|f'(z)\right|^2.$

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
|f|^2=u^2+v^2
$$

$$
\Delta|f|^2=2(u_x^2+u_y^2+v_x^2+v_y^2)+2u\Delta u+2v\Delta v
$$

因 $u,v$ 调和，且 $u_x=v_y,\ u_y=-v_x$

$$
u_x^2+u_y^2+v_x^2+v_y^2=2(u_x^2+v_x^2)
$$

故

$$
\Delta|f|^2=4(u_x^2+v_x^2)=4|f'(z)|^2
$$

</details>

## 二. 计算题（共7题，36.9分）

### 6.
由下列各已知调和函数求解析函数 $f(z)=u+\mathrm{i}v$ : (1) $u=(x-y)\left(x^2+4xy+y^2\right)$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
u=x^3+3x^2y-3xy^2-y^3=\operatorname{Re}\left[(1-\mathrm{i})z^3\right]
$$

故

$$
f(z)=(1-\mathrm{i})z^3+C
$$

即 $v=-x^3+3x^2y+3xy^2-y^3+C$。

</details>

### 7.
由下列各已知调和函数求解析函数 $f(z)=u+\mathrm{i}v$ : (2) $v=\dfrac{y}{x^2+y^2}, f(2)=0$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
v=\operatorname{Im}\left(-\frac{1}{z}\right)
$$

故

$$
f(z)=-\frac{1}{z}+C
$$

由 $f(2)=-\dfrac{1}{2}+C=0$ 得 $C=\dfrac{1}{2}$

$$
f(z)=\frac{1}{2}-\frac{1}{z}
$$

</details>

### 8.
由下列各已知调和函数求解析函数 $f(z)=u+\mathrm{i}v$ : (3) $u=2(x-1)y, f(2)=-\mathrm{i}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
v_y=u_x=2y\ \Rightarrow\ v=y^2+g(x)
$$

$$
v_x=g'(x)=-u_y=2-2x\ \Rightarrow\ g(x)=2x-x^2+C
$$

$$
f(z)=2(x-1)y+\mathrm{i}\left(y^2+2x-x^2+C\right)
$$

由 $f(2)=-\mathrm{i}$ 得 $C=-1$，故

$$
f(z)=-\mathrm{i}z^2+2\mathrm{i}z-\mathrm{i}
$$

</details>

### 9.
由下列各已知调和函数求解析函数 $f(z)=u+\mathrm{i}v$ : (4) $v=\arctan\dfrac{y}{x}, x>0$ .

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$x>0$ 时 $v=\arg z$，故

$$
f(z)=\operatorname{Log} z+C=\ln|z|+\mathrm{i}\arctan\frac{y}{x}+C
$$

其中 $C$ 为实常数。

</details>

### 10.
判别下列级数的绝对收敛性与收敛性: (1) $\sum\limits_{n=1}^{\infty} \dfrac{\mathrm{i}^n}{n}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$\left|\dfrac{\mathrm{i}^n}{n}\right|=\dfrac{1}{n}$，调和级数发散，故不绝对收敛。

又 $\sum\limits_{n=1}^{\infty}\dfrac{z^n}{n}=-\ln(1-z)$，令 $z=\mathrm{i}$ 得

$$
\sum_{n=1}^{\infty}\frac{\mathrm{i}^n}{n}=-\ln(1-\mathrm{i})=-\frac{1}{2}\ln 2+\frac{\pi}{4}\mathrm{i}
$$

故原级数条件收敛。

</details>

### 11.
判别下列级数的绝对收敛性与收敛性: (2) $\sum\limits_{n=2}^{\infty} \dfrac{\mathrm{i}^n}{\ln n}$

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\left|\frac{\mathrm{i}^n}{\ln n}\right|=\frac{1}{\ln n}>\frac{1}{n}
$$

故绝对值级数发散，不绝对收敛。

又 $\sum\mathrm{i}^n$ 的部分和有界，$\dfrac{1}{\ln n}$ 单调递减趋于零，由 Dirichlet 判别法，原级数收敛。

故原级数条件收敛。

</details>

### 12.
判别下列级数的绝对收敛性与收敛性: (3) $\sum\limits_{n=0}^{\infty} \dfrac{(6+5\mathrm{i})^n}{8^n}$ .

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

公比 $q=\dfrac{6+5\mathrm{i}}{8}$，且

$$
|q|=\frac{\sqrt{61}}{8}<1
$$

故级数绝对收敛，且

$$
\sum_{n=0}^{\infty}q^n=\frac{1}{1-q}=\frac{8}{2-5\mathrm{i}}=\frac{16+40\mathrm{i}}{29}
$$

</details>

## 三. 简答题（共7题，37.1分）

### 13.
下列数列 是否收敛?如果收敛，求出它们的极限: (1) $\alpha_n = \dfrac{1+n\mathrm{i}}{1-n\mathrm{i}}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\alpha_n=\frac{1/n+\mathrm{i}}{1/n-\mathrm{i}}\ \longrightarrow\ \frac{\mathrm{i}}{-\mathrm{i}}=-1
$$

故收敛，极限为 $-1$。

</details>

### 14.
下列数列 是否收敛?如果收敛，求出它们的极限: (3) $\alpha_n = (-1)^n + \dfrac{\mathrm{i}}{n+1}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

实部 $(-1)^n$ 在 $1$ 与 $-1$ 间跳动，故数列发散。

</details>

### 15.
下列数列 是否收敛?如果收敛，求出它们的极限: (2) $\alpha_n = \left(1+\dfrac{\mathrm{i}}{2}\right)^{-n}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\left|1+\frac{\mathrm{i}}{2}\right|=\frac{\sqrt5}{2}>1
$$

故 $\left(1+\dfrac{\mathrm{i}}{2}\right)^n\to\infty$，从而 $\alpha_n\to0$。

</details>

### 16.
下列数列 是否收敛?如果收敛，求出它们的极限: (4) $\alpha_n = \mathrm{e}^{-n\pi\mathrm{i}/2}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\alpha_n=1,-\mathrm{i},-1,\mathrm{i},\cdots
$$

四项循环，故发散。

</details>

### 17.
下列数列 是否收敛?如果收敛，求出它们的极限: (5) $\alpha_n = \dfrac{1}{n}\mathrm{e}^{-n\pi\mathrm{i}/2}$ .

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
|\alpha_n|=\frac{1}{n}\to0
$$

故收敛，极限为 $0$。

</details>

### 18.
判别下列级数的绝对收敛性与收敛性: (4) $\sum\limits_{n=0}^{\infty} \dfrac{\cos \mathrm{i}n}{2^n}$ ;

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
\cos(\mathrm{i}n)=\cosh n=\frac{\mathrm{e}^n+\mathrm{e}^{-n}}{2}
$$

故通项

$$
\frac{\cosh n}{2^n}\sim\frac{1}{2}\left(\frac{\mathrm{e}}{2}\right)^n\to\infty
$$

通项不趋于零，级数发散。

</details>

### 19.
判别下列级数的绝对收敛性与收敛性: (5) $\sum\limits_{n=0}^{\infty} \dfrac{(1+\mathrm{i})^n}{2^{\frac{n}{2}} \sin \mathrm{i}n}$ .

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
(1+\mathrm{i})^n=2^{n/2}\mathrm{e}^{\mathrm{i}n\pi/4},\qquad \sin(\mathrm{i}n)=\mathrm{i}\sinh n
$$

$$
\left|\frac{(1+\mathrm{i})^n}{2^{n/2}\sin(\mathrm{i}n)}\right|=\frac{1}{\sinh n}
$$

而 $\sum\dfrac{1}{\sinh n}$ 收敛，故原级数绝对收敛。

</details>

