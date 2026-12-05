## 把任意角向图样拆成球谐模态

周期信号可用傅里叶谐波分解，球面上的角函数可用球谐函数分解。每个模态通过两个整数刻画：次数 $\ell$ 决定球面拉普拉斯本征值，阶 $m$ 决定方位方向的变化。

给定 $\ell=0,1,2,\ldots$，方位阶可以取 $-\ell,\ldots,\ell$，所以同一个本征值 $\ell(\ell+1)$ 对应 $2\ell+1$ 个独立角模态。这是 §9.4 所说的重本征值的一例。轴对称问题只用其中的 $m=0$ 模态。

## 归一化与径向方程

对 $0\le m\le\ell$，沿用上一节的相位，定义
$$
Y_\ell^m(\theta,\varphi)=
\sqrt{\frac{2\ell+1}{4\pi}\frac{(\ell-m)!}{(\ell+m)!}}\,
P_\ell^m(\cos\theta)\,\mathrm e^{\mathrm i m\varphi}.
$$
负阶用 $Y_\ell^{-m}=(-1)^m\overline{Y_\ell^m}$（$m>0$）。在单位球面面积元 $d\Omega=\sin\theta\,d\theta\,d\varphi$ 下，两模态的内积 $\int Y_\ell^m\overline{Y_{\ell'}^{m'}}\,d\Omega$ 同指标时等于 $1$，否则为 $0$。原因是 $m\ne m'$ 时，$\mathrm e^{\mathrm i(m-m')\varphi}$ 积一整圈为零。若 $m=m'$，方位积分为 $2\pi$，再乘 §10.2 的极角积分和归一化因子即可。

若 $\Delta u=0$ 且 $u=R(r)Y_\ell^m$，球面算子作用在 $Y_\ell^m$ 上给出 $-\ell(\ell+1)Y_\ell^m$。代入球坐标拉普拉斯方程，并乘以 $r^2$，径向方程为 $(r^2R')'-\ell(\ell+1)R=0$。代入 $R=r^s$，有 $(r^2R')'=s(s+1)r^s$，所以 $s=\ell$ 或 $s=-\ell-1$。求球内解时保留在原点有界的 $r^\ell$。求在无穷远趋零的球外解时保留 $r^{-\ell-1}$。

## 怎样用球面边值求球内解

对于球面边值 $g(\theta,\varphi)$，球谐展开的第 $(\ell,m)$ 个系数是

$$
g_{\ell m}=\int_{S^2}g(\theta,\varphi)\overline{Y_\ell^m(\theta,\varphi)}\,d\Omega .
$$

这里 $S^2$ 表示单位球面。即使边界球半径为 $a$，也可以先只把它的边值当作角度函数来投影。球内每项取径向因子 $(r/a)^\ell$，在 $r=a$ 恰好等于 $1$，所以

$$
u(r,\theta,\varphi)=\sum_{\ell=0}^\infty\sum_{m=-\ell}^{\ell}
g_{\ell m}\left(\frac{r}{a}\right)^\ell Y_\ell^m(\theta,\varphi).
$$

检查这一解时，先看每项是否在原点有界，再令 $r=a$ 核对是否恢复边值。对在无穷远趋零的球外解，将径向因子换成 $(a/r)^{\ell+1}$。

## 由复球谐构造实值角图样
对实场，把 $m$ 和 $-m$ 成对组合。根据 $Y_\ell^{-m}=(-1)^m\overline{Y_\ell^m}$，适当相加或相减后可得到实部和虚部，对应 $\cos(m\varphi)$ 与 $\sin(m\varphi)$。这两项具有同一个球面本征值，也具有相同的径向方程。
例如 $\ell=1,m=1$ 时 $P_1^1=-\sin\theta$，因此三个实一阶模式分别与 $\cos\theta$、$\sin\theta\cos\varphi$、$\sin\theta\sin\varphi$ 成比例。乘上正则径向因子 $r$ 后正好对应 $z$、$x$、$y$ 三个调和坐标。

## 典型例题与练习

:::example{title="球内的第一阶轴对称势"}
半径 $a$ 的球面给边值 $\cos\theta$。它与 $Y_1^0$ 成比例，使用在原点有界的径向因子 $r$，得到 $u=(r/a)\cos\theta$。它等于笛卡尔坐标的 $z/a$，直接代入拉普拉斯方程也成立。
:::

1. $\ell=0$ 时，归一化的常数模态是多少？
2. 对球外区域要求 $\ell=2$ 模态在无穷远消失，应选哪种径向幂？
3. 半径为 $a$ 的球面给边值 $\sin\theta\cos\varphi$。写出球内解，并换成笛卡尔坐标表示。

:::solution{title="展开参考解答"}
1. $Y_0^0=1/\sqrt{4\pi}$，平方乘球面面积 $4\pi$ 等于 $1$。
2. 选 $r^{-3}$，因为另一项 $r^2$ 会发散。
3. 这是 $\ell=1$ 的实模式，乘上 $r/a$ 得到 $u=(r/a)\sin\theta\cos\varphi=x/a$。
:::

参考 [NIST DLMF §14.30](https://dlmf.nist.gov/14.30)。
