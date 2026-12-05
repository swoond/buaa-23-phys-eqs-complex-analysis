## 从离散频率走向连续频率

周期信号允许的频率间隔等于 $2\pi/T$。当重复周期 $T$ 趋于无穷大，频率间隔缩到零，离散频率求和逐步变成频率积分。一次脉冲更适合用这样的连续频谱描述。

**前置知识**：傅里叶级数、复指数、广义积分。

学完本节，你可以使用本课程的角频率约定完成正反变换，熟练运用平移、缩放、微分与卷积性质，并解释变换与反演成立的条件。

:::definition{title="本课程的角频率约定"}
对全实轴可积的 $f(t)$，采用
$$
F(\omega)=\int_{-\infty}^{\infty}f(t)\mathrm e^{-\mathrm i\omega t}\,dt.
$$
当 $f,F$ 均可积，且在 $t$ 处 $f$ 连续时，可用 $f(t)=(2\pi)^{-1}\int_{\mathbb R}F(\omega)\mathrm e^{\mathrm i\omega t}\,d\omega$ 反演。更一般的反演条件需另外说明。
:::

:::theorem{title="傅里叶变换与逆变换（配对公式）"}
在本课程的约定下，正变换与逆变换写成一对：
$$
F(\omega)=\mathcal F\{f\}(\omega)
=\int_{-\infty}^{\infty}f(t)\,\mathrm e^{-\mathrm i\omega t}\,dt,
$$
$$
f(t)=\mathcal F^{-1}\{F\}(t)
=\frac1{2\pi}\int_{-\infty}^{\infty}F(\omega)\,\mathrm e^{\mathrm i\omega t}\,d\omega .
$$
:::

**对称形式。** 有些教材把系数 $1/\sqrt{2\pi}$ 平均分配到两个积分中：

$$
F(\omega)=\frac1{\sqrt{2\pi}}\int_{-\infty}^{\infty}f(t)\mathrm e^{-\mathrm i\omega t}\,dt,
\qquad
f(t)=\frac1{\sqrt{2\pi}}\int_{-\infty}^{\infty}F(\omega)\mathrm e^{\mathrm i\omega t}\,d\omega .
$$

两种约定只差 $2\pi$ 的归属，物理内容完全相同。使用任何公式前都要先确认约定，本课程统一采用前一种（变换无系数、逆变换带 $1/2\pi$）。

:::theorem{title="傅里叶积分定理"}
设 $f$ 定义在 $(-\infty,\infty)$ 上，满足：
$$
\text{（1）在任一有限区间上满足狄利克雷条件；}\qquad
\text{（2）在全实轴上绝对可积，即 }\int_{\mathbb R}|f(t)|\,dt<\infty,
$$
则
$$
f(t)=\frac1{2\pi}\int_{-\infty}^{\infty}
\left(\int_{-\infty}^{\infty}f(\tau)\mathrm e^{-\mathrm i\omega\tau}\,d\tau\right)
\mathrm e^{\mathrm i\omega t}\,d\omega .
$$
在连续点右端等于 $f(t)$，在第一类间断点等于左右极限的平均。
:::

内层积分就是频谱 $F(\omega)$，它刻画了频率为 $\omega$ 的分量的振幅与相位。变换与反演中的 $2\pi$ 系数必须与约定配套：若把 $1/\sqrt{2\pi}$ 分配到正反两个积分中，公式形式会变，但物理内容不变。绝对可积还保证 $F(\omega)$ 对每个 $\omega$ 存在且有界，$|F(\omega)|\le\int|f|$。

## 三角形式与奇偶简化

把欧拉公式代入反演公式，可以写成实三角形式

$$
f(t)=\int_0^\infty A(\omega)\cos\omega t\,d\omega
+\int_0^\infty B(\omega)\sin\omega t\,d\omega,
$$

其中

$$
A(\omega)=\frac1\pi\int_{-\infty}^{\infty}f(\tau)\cos\omega\tau\,d\tau,
\qquad
B(\omega)=\frac1\pi\int_{-\infty}^{\infty}f(\tau)\sin\omega\tau\,d\tau.
$$

若 $f$ 是偶函数，则 $B(\omega)=0$，只剩余弦积分；若 $f$ 是奇函数，则 $A(\omega)=0$，只剩正弦积分。这一简化与傅里叶级数中的余弦级数、正弦级数完全对应，也常用来计算经典广义积分。

## 常用性质

设 $F=\widehat f$、$G=\widehat g$，则

| 时域运算 | 频域结果 |
| --- | --- |
| $\alpha f+\beta g$ | $\alpha F+\beta G$ |
| $f(t-t_0)$ | $\mathrm e^{-\mathrm i\omega t_0}F(\omega)$ |
| $\mathrm e^{\mathrm i\omega_0t}f(t)$ | $F(\omega-\omega_0)$ |
| $f(at)$，$a\ne0$ | $\dfrac1{\lvert a\rvert}F(\omega/a)$ |
| $f'(t)$ | $\mathrm i\omega F(\omega)$ |
| $t f(t)$ | $\mathrm i F'(\omega)$ |
| $(f*g)(t)$ | $F(\omega)G(\omega)$ |

其中卷积定义为 $(f*g)(t)=\int_{\mathbb R}f(\tau)g(t-\tau)\,d\tau$。微分性质要求 $f$ 在无穷远处趋于零，否则分部积分会留下边界项。

**积分性质。** 若 $f$ 绝对可积且 $g(x)=\int_{-\infty}^{x}f(\xi)\,d\xi$，则

$$
\widehat g(\omega)=\frac{F(\omega)}{\mathrm i\omega}.
$$

**对偶形式。** 由卷积定理与反演公式可得

$$
\widehat{f_1f_2}(\omega)=\frac1{2\pi}\bigl(F_1*F_2\bigr)(\omega),
$$

即函数乘积的变换等于各自像函数的卷积（差一个 $1/2\pi$）。它与卷积定理互为对偶。

**像函数的导数。** 若 $t^nf(t)$ 绝对可积，则可以在积分号下对 $\omega$ 求导，得到

$$
\frac{d^n}{d\omega^n}F(\omega)=\widehat{(-\mathrm i t)^nf(t)}(\omega),
\qquad\text{即}\qquad
\widehat{t^nf(t)}=\mathrm i^n\frac{d^n}{d\omega^n}F(\omega).
$$

:::theorem{title="帕塞瓦尔等式（Plancherel）"}
若 $f$ 平方可积，则
$$
\int_{\mathbb R}|f(t)|^2\,dt=\frac1{2\pi}\int_{\mathbb R}|F(\omega)|^2\,d\omega.
$$
:::

它说明傅里叶变换在 $L^2$ 意义下保持能量，是把时域能量与频域能量互相换算的基础。

## 典型例题

:::example{title="例 1 · 宽度 T 的矩形脉冲"}
$f(t)=1$ 于 $|t|<T/2$，其余为零，$T>0$。$\omega\ne0$ 时直接积分得到
$$
F(\omega)=\frac{\mathrm e^{-\mathrm i\omega T/2}-\mathrm e^{\mathrm i\omega T/2}}{-\mathrm i\omega}
=\frac{2\sin(\omega T/2)}{\omega}.
$$
令 $\omega\to0$，或直接积分常数，得 $F(0)=T$。这是实且偶的有符号频谱。这个 $F$ 一般不绝对可积，不能直接套用上面的绝对可积反演条件。
:::

:::example{title="例 2 · 高斯函数的变换"}
求 $f(t)=\mathrm e^{-at^2}$（$a>0$）的傅里叶变换。配方或对 $\omega$ 求导可得
$$
F(\omega)=\sqrt{\frac{\pi}{a}}\,\mathrm e^{-\omega^2/(4a)}.
$$
高斯函数在两种变换下都是高斯函数，宽度互为倒数关系：时域越窄（$a$ 越大），频域越宽。这正是"不确定性"的原型。
:::

:::example{title="例 3 · 导数性质与 δ 修正"}
求 $f(t)=\mathrm e^{-at}H(t)$（$a>0$）的变换，并验证导数规则。由定义
$$
F(\omega)=\int_0^\infty\mathrm e^{-(a+\mathrm i\omega)t}\,dt=\frac1{a+\mathrm i\omega}.
$$
$f$ 在 $t=0$ 由 $0$ 跳到 $1$，所以 $f'=-a\mathrm e^{-at}H(t)+\delta(t)$。于是 $\widehat{f'}=-aF+1=\mathrm i\omega/(a+\mathrm i\omega)=\mathrm i\omega F$，与微分性质一致。若忽略 $\delta$ 项，等式就会差一个常数。
:::

:::example{title="例 4 · 由变换反求经典广义积分"}
用矩形脉冲的变换求 $\displaystyle\int_0^\infty\frac{\sin(a\omega)}{\omega}\,d\omega$（$a>0$）。取 $f(t)=1$（$|t|\le a$）、其余为零，则
$$
F(\omega)=\frac{2\sin(a\omega)}{\omega}.
$$
在 $t=0$ 处 $f$ 连续且 $f(0)=1$，由傅里叶积分定理
$$
1=\frac1{2\pi}\int_{-\infty}^{\infty}\frac{2\sin(a\omega)}{\omega}\,d\omega
=\frac{2}{\pi}\int_0^\infty\frac{\sin(a\omega)}{\omega}\,d\omega,
$$
故积分为 $\pi/2$。同一方法对 $f(t)=\mathrm e^{-a|t|}$ 给出 $\int_0^\infty d\omega/(a^2+\omega^2)=\pi/(2a)$。
:::

## 宽度对偶与多重傅里叶变换

缩放性质 $f(at)\leftrightarrow |a|^{-1}F(\omega/a)$ 说明：时域图象变窄，频域图象变宽变矮；时域变宽，频域变高变窄。这是**测不准原理的数学雏形**，也是 §5.3 中"冲激的频谱为常数"的根源。

在多维问题中，傅里叶变换逐维进行。以三维为例，

$$
F(\mathbf k)=\iiint f(\mathbf r)\mathrm e^{-\mathrm i\mathbf k\cdot\mathbf r}\,d^3r,
\qquad
f(\mathbf r)=\frac1{(2\pi)^3}\iiint F(\mathbf k)\mathrm e^{\mathrm i\mathbf k\cdot\mathbf r}\,d^3k .
$$

缩放、位移、微分与卷积性质都逐维成立，例如 $\nabla f\leftrightarrow \mathrm i\mathbf k F$，这使傅里叶变换成为求解无界区域上偏微分方程的标准工具（§13.1）。若函数可以分离变量，多重变换就是各维变换的乘积。

## 交互实验

改变宽度 $T$，根据首对零点 $\omega=\pm2\pi/T$ 检查主瓣宽度，同时观察峰值 $F(0)=T$。图描绘 $F$ 本身，负值来自正弦函数，和只显示模的图有不同含义。

::experiment{#fourier-pulse}

## 从一个简单变换理解微分性质

若 $f$ 与 $f'$ 可积且 $f(t)\to0$ 于无穷远，分部积分给出 $\widehat{f'}(\omega)=\mathrm i\omega\widehat f(\omega)$。例如取 $f(t)=\mathrm e^{-a|t|}$，$a>0$，在 $0$ 两侧分别积分，得

$$
\widehat f(\omega)=\frac1{a+\mathrm i\omega}+\frac1{a-\mathrm i\omega}=\frac{2a}{a^2+\omega^2}.
$$

它在原点连续，所以分段分部积分的内边界项互相抵消，仍可用导数规则。若原函数本身有跳跃，分段计算时内边界不会消失，分布导数里要补上对应冲量。

## 小结与练习

变换约定中的角频率、符号和 $2\pi$ 系数必须配套。对脉冲换元 $u=t-t_0$ 得出平移规则 $f(t-t_0)\leftrightarrow\mathrm e^{-\mathrm i\omega t_0}F(\omega)$。遇到含跳跃或点源的问题，要同时考虑 $\delta$ 项。

1. 宽度 $T=4$ 时，频谱首个正零点在哪里？
2. 将脉冲右移 $1$，频谱的模是否变化？
3. 求 $f(t)=\mathrm e^{-at^2}$（$a>0$）的傅里叶变换。
4. 求 $f(t)=\mathrm e^{-at}H(t)$ 的变换，并验证 $\widehat{f'}=\mathrm i\omega F$ 时必须补上 $\delta$ 项。
5. 用矩形脉冲的变换求 $\displaystyle\int_0^\infty\frac{\sin(a\omega)}{\omega}\,d\omega$（$a>0$）。
6. 说明 $\widehat{f_1f_2}$ 与 $F_1*F_2$ 的关系，并写出对应的 $2\pi$ 系数。

:::solution{title="展开参考解答"}
1. 首零点为 $\pi/2$。
2. 频谱乘上 $\mathrm e^{-\mathrm i\omega}$，其模为 $1$，所以模保持。
3. $F(\omega)=\sqrt{\pi/a}\,\mathrm e^{-\omega^2/(4a)}$。
4. $F(\omega)=1/(a+\mathrm i\omega)$。因 $f'=-a\mathrm e^{-at}H(t)+\delta(t)$，有 $\widehat{f'}=-aF+1=\mathrm i\omega F$；去掉 $\delta$ 项则等式不成立。
5. 在 $t=0$ 处应用傅里叶积分定理，得 $\int_0^\infty\sin(a\omega)/\omega\,d\omega=\pi/2$。
6. $\widehat{f_1f_2}=(2\pi)^{-1}(F_1*F_2)$，系数来自反演公式中的 $1/2\pi$。
:::

## 附录：常用傅里叶变换对

下表按本课程的约定 $F(\omega)=\int f(t)\mathrm e^{-\mathrm i\omega t}dt$、$f(t)=(2\pi)^{-1}\int F(\omega)\mathrm e^{\mathrm i\omega t}d\omega$ 列出。含 $\delta$ 或 $1/(\mathrm i\omega)$ 的条目应在分布意义或柯西主值意义下理解。

| $f(t)$ | $F(\omega)$ | 备注 |
| --- | --- | --- |
| $\delta(t-a)$ | $\mathrm e^{-\mathrm i\omega a}$ | 筛选性质 |
| $1$ | $2\pi\delta(\omega)$ | 与 $\delta$ 互为对偶 |
| $\mathrm e^{\mathrm i\omega_0t}$ | $2\pi\delta(\omega-\omega_0)$ | 位移定理 |
| $\cos\omega_0t$ | $\pi\bigl[\delta(\omega-\omega_0)+\delta(\omega+\omega_0)\bigr]$ | 欧拉公式 |
| $\sin\omega_0t$ | $\dfrac{\pi}{\mathrm i}\bigl[\delta(\omega-\omega_0)-\delta(\omega+\omega_0)\bigr]$ | 欧拉公式 |
| $1$（$\lvert t\rvert\le T/2$），其余为 $0$ | $\dfrac{2\sin(\omega T/2)}{\omega}$ | $F(0)=T$ |
| $\mathrm e^{-a\lvert t\rvert}$，$a>0$ | $\dfrac{2a}{a^2+\omega^2}$ | 偶函数，只含余弦积分 |
| $\mathrm e^{-at}H(t)$，$a>0$ | $\dfrac1{a+\mathrm i\omega}$ | 单边指数 |
| $\mathrm e^{-at^2}$，$a>0$ | $\sqrt{\dfrac{\pi}{a}}\,\mathrm e^{-\omega^2/(4a)}$ | 高斯自对偶 |
| $\dfrac1{t^2+a^2}$，$a>0$ | $\dfrac{\pi}{a}\mathrm e^{-a\lvert\omega\rvert}$ | 与 $\mathrm e^{-a\lvert t\rvert}$ 对偶 |
| $H(t)$ | $\pi\delta(\omega)+\dfrac1{\mathrm i\omega}$ | 主值意义 |
| $\operatorname{sgn}t$ | $\dfrac{2}{\mathrm i\omega}$ | 主值意义 |

配合本节的性质表（线性、平移、调制、缩放、微分、乘 $t$、卷积、对偶），可以由表中少数几行推出大量变换。例如 $\mathrm e^{-a|t|}\cos\omega_0t$ 的变换就是 $\dfrac{2a}{a^2+(\omega-\omega_0)^2}$ 与 $\dfrac{2a}{a^2+(\omega+\omega_0)^2}$ 的平均。

## 参考资料

- [NIST DLMF §1.14 · Fourier Transform](https://dlmf.nist.gov/1.14)；本节采用上面声明的归一化。
