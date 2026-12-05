## 在 s 域一起处理初值与边值

单边拉普拉斯变换把时间导数和初值合成代数关系，方程仍保留空间导数。因此原偏微分方程在 $s$ 域变成空间常微分方程。

## 半无限杆的变换方程

设 $u_t=\alpha u_{xx}$，$x>0,t>0$，初温为零，端点在 $t>0$ 保持 $T_0$，远处温度趋零。对时间变换，得到
$$
\alpha U_{xx}-sU=0,\qquad U(0,s)=T_0/s .
$$
对 $\operatorname{Re}s>0$，取实部为正的平方根 $\sqrt{s/\alpha}$。远处衰减排除增长的指数，留下
$$
U(x,s)=\frac{T_0}{s}\exp(-x\sqrt{s/\alpha}).
$$

## 如何读出反演并检查

对 $a\ge0$，有变换对 $\operatorname{erfc}(a/(2\sqrt t))\leftrightarrow\exp(-a\sqrt s)/s$，其中 $\operatorname{erfc}(\eta)=(2/\sqrt\pi)\int_\eta^\infty \mathrm e^{-z^2}\,dz$。取 $a=x/\sqrt\alpha$，得
$$
u(x,t)=T_0\operatorname{erfc}\left(\frac{x}{2\sqrt{\alpha t}}\right).
$$
核对：令 $\eta=x/(2\sqrt{\alpha t})$，则 $\eta_t=-\eta/(2t)$，$\alpha\eta_x^2=1/(4t)$，而 $\operatorname{erfc}''=-2\eta\operatorname{erfc}'$，所以 $u_t=\alpha u_{xx}$。当 $x>0$ 固定且 $t\downarrow0$，$\eta\to\infty$，温度趋零；在 $x=0,t>0$，$\operatorname{erfc}(0)=1$。初边值在角点有跃变，解在该角点不要求连续。

## 时间依赖边界如何用移位性质处理
若半无限杆左端在 $t=T>0$ 才从零改为 $U_b$，转换后的边值是 $U(0,s)=U_b\mathrm e^{-Ts}/s$。空间衰减因子仍为 $\exp(-x\sqrt{s/\alpha})$。由单边拉普拉斯变换的时移性质，对 $t>T$ 解为 $U_b\operatorname{erfc}(x/[2\sqrt{\alpha(t-T)}])$，而 $t<T$ 解为零。
如果端点加热在 $T_2>T$ 又关闭，可以减去一份延迟到 $T_2$ 的同型响应。分段叠加后检查边界在开启期间给出 $U_b$、关闭后为零，同时内部热量仍继续扩散。

## 例题与练习

:::example{title="边界何时影响到同一相对温度"}
固定 $0<u/T_0<1$，对应固定 $\eta>0$，位置随时间按 $x=2\eta\sqrt{\alpha t}$ 增长。比起无界波动的特征线 $x\propto t$，热扩散等温点的尺度是 $\sqrt t$。
:::

1. 等温点距离加倍需要多长时间比例？
2. 若初始温度 $f(x)$ 非零，变换方程右端是什么？

:::solution{title="展开参考解答"}
1. 时间变为四倍。
2. 变换 $u_t$ 得 $sU-f$，所以以 $\alpha U_{xx}-sU$ 为左端时，右端为 $-f(x)$。
:::

参考 [NIST DLMF §1.14](https://dlmf.nist.gov/1.14) 与 [MIT OCW · The heat equation](https://ocw.mit.edu/courses/18-152-introduction-to-partial-differential-equations-fall-2011/pages/lecture-notes/)。
