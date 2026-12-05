## 为什么给时间信号加上指数权重

研究从 $t=0$ 开始的系统时，指数权重可以帮助控制长时间的增长，并把微分方程的初始条件一起纳入变换。

**前置知识**：广义积分、分部积分、复指数。

学完本节，你可以计算基本函数的拉普拉斯变换，说明收敛半平面与变换的解析性，并使用频移、时移、卷积与积分性质。

:::definition{title="单边拉普拉斯变换"}
对 $t\ge0$ 的函数 $f$，令
$$
F(s)=\mathcal L\{f\}(s)=\int_0^\infty \mathrm e^{-st}f(t)\,dt,\qquad s\in\mathbb C.
$$
若 $f$ 局部分段连续且在充分大 $t$ 时满足 $|f(t)|\le C\mathrm e^{\alpha t}$，则在 $\operatorname{Re}s>\alpha$ 至少绝对收敛。具体函数的收敛域可能更大。
:::

:::theorem{title="拉普拉斯变换与逆变换（配对公式）"}
正变换与逆变换写成一对：
$$
F(s)=\mathcal L\{f\}(s)=\int_0^\infty \mathrm e^{-st}f(t)\,dt,
$$
$$
f(t)=\mathcal L^{-1}\{F\}(t)
=\frac1{2\pi\mathrm i}\int_{\gamma-\mathrm i\infty}^{\gamma+\mathrm i\infty}\mathrm e^{st}F(s)\,ds,
\qquad t>0.
$$
其中实常数 $\gamma$ 取在收敛半平面内（$\gamma>\sigma_c$）。反演积分的收敛条件与留数算法见 §6.2。
:::

与傅里叶变换相比，拉普拉斯变换的逆变换是复平面上的竖直积分，而不是实轴上的积分；正是这一点使它可以用留数定理计算。

:::theorem{title="变换函数的解析性"}
若 $f$ 满足上述指数阶条件，则 $F(s)$ 在半平面 $\operatorname{Re}s>\alpha$ 内解析，并且可以在积分号下对 $s$ 求导：
$$
F'(s)=-\int_0^\infty t\,\mathrm e^{-st}f(t)\,dt=-\mathcal L\{tf\}(s).
$$
:::

这条性质把"乘以 $t$"变成"对 $s$ 求导"，是计算含多项式因子变换的基本工具。

## 常用变换对

| $f(t)$（$t\ge0$） | $F(s)$ | 收敛域 |
| --- | --- | --- |
| $1$ | $1/s$ | $\operatorname{Re}s>0$ |
| $t^n$ | $n!/s^{n+1}$ | $\operatorname{Re}s>0$ |
| $\mathrm e^{at}$ | $1/(s-a)$ | $\operatorname{Re}s>\operatorname{Re}a$ |
| $\sin\omega t$ | $\omega/(s^2+\omega^2)$ | $\operatorname{Re}s>0$ |
| $\cos\omega t$ | $s/(s^2+\omega^2)$ | $\operatorname{Re}s>0$ |
| $H(t-a)$ | $\mathrm e^{-as}/s$ | $\operatorname{Re}s>0$ |
| $\delta(t-a)$ | $\mathrm e^{-as}$ | 全平面 |

## 常用性质

- **线性**：$\mathcal L\{\alpha f+\beta g\}=\alpha F+\beta G$。
- **频移**：$\mathcal L\{\mathrm e^{at}f(t)\}=F(s-a)$。
- **时移**：$\mathcal L\{H(t-a)g(t-a)\}=\mathrm e^{-as}G(s)$，$a\ge0$。
- **积分**：$\mathcal L\left\{\int_0^t f(\tau)\,d\tau\right\}=F(s)/s$。
- **卷积**：若 $(f*g)(t)=\int_0^t f(\tau)g(t-\tau)\,d\tau$，则 $\mathcal L\{f*g\}=FG$。
- **象函数积分**：若 $f(0^+)=0$ 且积分收敛，则
  $$
  \mathcal L\left\{\frac{f(t)}{t}\right\}=\int_s^{\infty}F(p)\,dp .
  $$

## 与傅里叶变换的关系及收敛横坐标

把 $s=\sigma+\mathrm i\omega$ 代入定义，可以把拉普拉斯变换看成"带指数衰减的傅里叶变换"：

$$
F(\sigma+\mathrm i\omega)=\int_{-\infty}^{\infty}\bigl[f(t)H(t)\mathrm e^{-\sigma t}\bigr]\mathrm e^{-\mathrm i\omega t}\,dt.
$$

因此当 $\sigma$ 固定时，$F(\sigma+\mathrm i\omega)$ 就是 $f(t)H(t)\mathrm e^{-\sigma t}$ 的傅里叶变换。这解释了两点：拉普拉斯变换只关心 $t\ge0$ 的因果信号；指数因子 $\mathrm e^{-\sigma t}$ 用来压制长时间的增长，使原本不可积的函数（例如 $t^n$、$\mathrm e^{at}$）也能作变换。

:::definition{title="收敛横坐标"}
使 $\mathcal L\{f\}(s)$ 收敛的最小实数 $\sigma_c$ 称为 $f$ 的**收敛横坐标**，收敛域为半平面 $\operatorname{Re}s>\sigma_c$。若对所有实数都收敛，则记 $\sigma_c=-\infty$；若处处发散，则记 $\sigma_c=+\infty$。
:::

例如 $f(t)=\mathrm e^{at}$ 的收敛横坐标为 $\operatorname{Re}a$，$f(t)=t^n$ 的收敛横坐标为 $0$，$f(t)=\mathrm e^{t^2}$ 的收敛横坐标为 $+\infty$（变换处处发散）。

## 用变换计算广义积分

由于变换本身就是带参数的广义积分，令 $s$ 取特定值或对 $s$ 求导，可以直接算出一批积分：

$$
\int_0^\infty f(t)\,dt=F(0),
\qquad
\int_0^\infty t f(t)\,dt=-F'(0),
\qquad
\int_0^\infty\frac{f(t)}{t}\,dt=\int_0^\infty F(p)\,dp .
$$

物理上，$s$ 可以看作衰减率或阻尼系数，$s=0$ 对应"整个时间历程上的总积累量"，对 $s$ 求导则给出按时间加权的平均。

## 从分部积分得到导数规则

设 $f$ 局部绝对连续，并且 $f,f'$ 都满足足以使变换与边界估计成立的指数阶条件。在共同收敛半平面内，

$$
\mathcal L\{f'\}(s)
=[\mathrm e^{-st}f(t)]_0^\infty+s\mathcal L\{f\}(s)
=sF(s)-f(0^+).
$$

负号来自下限。再次应用得 $\mathcal L\{f''\}=s^2F-sf(0^+)-f'(0^+)$，要求 $f'$ 也足够正则。初值项正是拉普拉斯变换相对于傅里叶变换的优势：它把初始条件直接写进代数式。

## 典型例题

:::example{title="例 1 · 变换指数并记下收敛条件"}
取 $f(t)=\mathrm e^{at}$，$a$ 为实数。积分 $\int_0^\infty \exp(-(s-a)t)\,dt$，当 $\operatorname{Re}s>a$ 时上端指数趋零，结果为 $1/(s-a)$。有理式在其他点可以有值，但原积分仍由收敛条件限制。
:::

:::example{title="例 2 · 用对 s 求导计算含 t 的变换"}
求 $\mathcal L\{t\mathrm e^{at}\}$。由 $F(s)=1/(s-a)$ 及 $F'(s)=-\mathcal L\{tf\}$，
$$
\mathcal L\{t\mathrm e^{at}\}=-F'(s)=\frac1{(s-a)^2},\qquad \operatorname{Re}s>a.
$$
重复求导可得 $\mathcal L\{t^n\mathrm e^{at}\}=n!/(s-a)^{n+1}$。
:::

:::example{title="例 3 · 乘 t 的三角函数"}
求 $\mathcal L\{t\sin\omega t\}$。已知 $F(s)=\omega/(s^2+\omega^2)$，故
$$
\mathcal L\{t\sin\omega t\}=-F'(s)=\frac{2\omega s}{(s^2+\omega^2)^2}.
$$
整个计算只需对已知的变换求导，不必重新积分。
:::

:::example{title="例 4 · 用变换求广义积分"}
求 $\displaystyle\int_0^\infty\mathrm e^{-3t}\cos 2t\,dt$。取 $f(t)=\cos 2t$，则 $F(s)=s/(s^2+4)$，令 $s=3$ 得
$$
\int_0^\infty\mathrm e^{-3t}\cos 2t\,dt=F(3)=\frac{3}{13}.
$$
:::

:::example{title="例 5 · 象函数积分公式"}
求 $\mathcal L\{(1-\cos t)/t\}$。由 $\mathcal L\{1-\cos t\}=1/s-s/(s^2+1)$ 与象函数积分公式，
$$
\mathcal L\left\{\frac{1-\cos t}{t}\right\}
=\int_s^\infty\left(\frac1p-\frac{p}{p^2+1}\right)dp
=\frac12\ln\frac{s^2+1}{s^2}.
$$
令 $s\to0^+$ 可得 $\int_0^\infty(1-\cos t)/t\,dt$ 发散，而 $\int_0^\infty(1-\cos t)/t^2\,dt$ 才是有限值。
:::

## 参数平移与收敛半平面

若 $F(s)=\mathcal L\{f(t)\}$，把时间函数乘上 $\mathrm e^{at}$（$a$ 为实数）便得到 $F(s-a)$，因为两指数合并成 $\mathrm e^{-(s-a)t}$。例如 $\mathcal L\{\sin \omega t\}=\omega/(s^2+\omega^2)$，其中 $\omega>0$，在 $\operatorname{Re}s>0$ 收敛；乘上 $\mathrm e^{-bt}$ 后分母变成 $(s+b)^2+\omega^2$，积分在 $\operatorname{Re}s>-b$ 收敛。这个平移是改变权重，与把信号向后延迟不同。后者需要乘 $\mathrm e^{-bs}$，并在时域带上阶跃函数。

## 练习

1. 求 $f(t)=1$ 的变换及收敛半平面。
2. 用分部积分求 $\mathcal L\{t\}$。
3. 求 $\mathcal L\{t\mathrm e^{2t}\}$ 及收敛半平面。
4. 用卷积定理反演 $\dfrac1{s(s+1)}$。
5. 用变换求 $\displaystyle\int_0^\infty\mathrm e^{-3t}\cos 2t\,dt$。
6. 求 $\mathcal L\{(1-\cos t)/t\}$。

:::solution{title="展开参考解答"}
1. $F(s)=1/s$，$\operatorname{Re}s>0$。
2. 分部积分得到 $\int_0^\infty t\mathrm e^{-st}dt=(1/s)\int_0^\infty\mathrm e^{-st}dt=1/s^2$，同样需要 $\operatorname{Re}s>0$。
3. 由 $\mathcal L\{\mathrm e^{2t}\}=1/(s-2)$ 对 $s$ 求导，得 $\mathcal L\{t\mathrm e^{2t}\}=1/(s-2)^2$，收敛域 $\operatorname{Re}s>2$。
4. 写成 $\dfrac1s\cdot\dfrac1{s+1}$，对应卷积 $\int_0^t 1\cdot\mathrm e^{-(t-\tau)}\,d\tau=1-\mathrm e^{-t}$。
5. $\mathcal L\{\cos 2t\}=s/(s^2+4)$，令 $s=3$ 得 $3/13$。
6. 由象函数积分公式得 $\dfrac12\ln\dfrac{s^2+1}{s^2}$。
:::

## 附录：常用拉普拉斯变换对

下表按单边约定 $F(s)=\int_0^\infty\mathrm e^{-st}f(t)\,dt$ 列出，收敛域一栏给出充分条件（实际收敛域可能更大）。$k>0$。

| $f(t)$（$t\ge0$） | $F(s)$ | 收敛域 |
| --- | --- | --- |
| $1$ | $\dfrac1s$ | $\operatorname{Re}s>0$ |
| $t^n$（$n=0,1,2,\ldots$） | $\dfrac{n!}{s^{n+1}}$ | $\operatorname{Re}s>0$ |
| $\mathrm e^{at}$ | $\dfrac1{s-a}$ | $\operatorname{Re}s>\operatorname{Re}a$ |
| $\sin kt$ | $\dfrac{k}{s^2+k^2}$ | $\operatorname{Re}s>0$ |
| $\cos kt$ | $\dfrac{s}{s^2+k^2}$ | $\operatorname{Re}s>0$ |
| $\sinh kt$ | $\dfrac{k}{s^2-k^2}$ | $\operatorname{Re}s>k$ |
| $\cosh kt$ | $\dfrac{s}{s^2-k^2}$ | $\operatorname{Re}s>k$ |
| $t\,\mathrm e^{at}$ | $\dfrac1{(s-a)^2}$ | $\operatorname{Re}s>\operatorname{Re}a$ |
| $t^n\mathrm e^{at}$ | $\dfrac{n!}{(s-a)^{n+1}}$ | $\operatorname{Re}s>\operatorname{Re}a$ |
| $\mathrm e^{at}\sin kt$ | $\dfrac{k}{(s-a)^2+k^2}$ | $\operatorname{Re}s>\operatorname{Re}a$ |
| $\mathrm e^{at}\cos kt$ | $\dfrac{s-a}{(s-a)^2+k^2}$ | $\operatorname{Re}s>\operatorname{Re}a$ |
| $H(t-a)$，$a\ge0$ | $\dfrac{\mathrm e^{-as}}{s}$ | $\operatorname{Re}s>0$ |
| $\delta(t-a)$，$a\ge0$ | $\mathrm e^{-as}$ | 全平面 |
| $\dfrac{1-\cos kt}{t}$ | $\dfrac12\ln\dfrac{s^2+k^2}{s^2}$ | $\operatorname{Re}s>0$ |

配合本节性质（线性、频移、时移、积分、卷积、象函数积分、导数规则），表中每一行都能派生出许多新结果。例如由 $\mathcal L\{\cos kt\}$ 与频移性质立即得到 $\mathrm e^{at}\cos kt$ 的变换；由 $\mathcal L\{1\}=1/s$ 与时移性质得到 $H(t-a)$ 的变换；由 $\mathcal L\{t^n\}$ 与导数规则可反推 $\mathcal L\{t^{n+1}\}$。

## 参考资料

- [NIST DLMF §1.14(iii) · Laplace Transform](https://dlmf.nist.gov/1.14.iii)，用于核对拉普拉斯变换的定义、收敛域与性质。
