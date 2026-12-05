## 怎样把实积分放进复围道

将实轴区间 $[-R,R]$ 与复半圆接起来。闭路积分可用留数计算。要得到整个实轴上的积分，还必须证明辅助半圆弧贡献趋于零。

**前置知识**：留数定理、ML 估计、简单极点的留数公式。

学完本节，你可以把三类常见实积分化为围道积分，使用半圆估计与约当引理控制大弧贡献，并处理实轴上有极点的柯西主值。

## 一个可直接复用的半圆估计

若 $F$ 沿上半圆 $C_R$ 满足 $|F(z)|\le K/R^{1+\varepsilon}$（$K$ 与 $\varepsilon>0$ 不随 $R$ 变化），弧长是 $\pi R$，所以

$$
\left|\int_{C_R}F(z)\,dz\right|\le \pi K/R^\varepsilon\longrightarrow0.
$$

闭路上的极点必须避开路径。对实轴有极点的情形，普通反常积分和柯西主值需要分别定义，不能直接照搬无极点公式。

:::theorem{title="实轴上有理积分的围道公式"}
设 $f$ 在实轴上解析，在上半平面除有限个孤立奇点外解析，并且当 $z$ 在上半平面或实轴上趋于无穷时 $zf(z)$ 一致趋于零。则
$$
\int_{-\infty}^{\infty}f(x)\,dx
=2\pi\mathrm i\sum_{\operatorname{Im}a>0}\operatorname{Res}(f,a).
$$
:::

证明要点：在大圆弧 $C_R$ 上，

$$
\left|\int_{C_R}f(z)\,dz\right|
=\left|\int_{C_R}\frac{zf(z)}{z}\,dz\right|
\le \pi\max_{C_R}|zf(z)|\longrightarrow0,
$$

因为弧长为 $\pi R$ 而 $|z|=R$。若改用下半平面，被积函数须满足同样的衰减条件，此时围道顺时针，公式前要加负号：

$$
\int_{-\infty}^{\infty}f(x)\,dx
=-2\pi\mathrm i\sum_{\operatorname{Im}a<0}\operatorname{Res}(f,a).
$$

对有理函数 $f=\varphi/\psi$，条件 $zf(z)\to0$ 等价于"分母次数比分子次数至少高两次"。

## 约当引理

:::theorem{title="约当引理"}
设 $b>0$，$F(z)$ 在上半平面 $|z|\ge R_0$ 内解析，并且当 $|z|\to\infty$ 时 $F(z)$ 在该区域上一致趋于零。则沿上半圆 $C_R$ 有
$$
\int_{C_R}\mathrm e^{\mathrm i b z}F(z)\,dz\longrightarrow0\qquad(R\to\infty).
$$
:::

证明思路：$|\mathrm e^{\mathrm i b z}|=\mathrm e^{-b\operatorname{Im}z}$，在靠近实轴的两端衰减较慢，因此不能只用 ML 估计；把圆弧按 $\operatorname{Im}z$ 的大小分段，或使用 $\sin\theta\ge 2\theta/\pi$（$0\le\theta\le\pi/2$）把指数因子积分出来，即可得到收敛于零的界。约当引理是计算傅里叶型积分的标准工具。

## 三类常见积分的做法

- **有理函数在实轴上的积分**：$\int_{-\infty}^{\infty}R(x)\,dx$，其中 $R$ 的分母次数至少比分子高 $2$。取上半圆，大弧由半圆估计消去，只留上半平面极点。
- **傅里叶型积分**：$\int_{-\infty}^{\infty}\mathrm e^{\mathrm i b x}R(x)\,dx$。用约当引理；$b>0$ 取上半平面，$b<0$ 取下半平面（注意下半圆是顺时针，留数前取负号）。
- **三角有理函数在 $[0,2\pi]$ 上的积分**：用单位圆代换 $z=\mathrm e^{\mathrm i\theta}$，化为有理函数在单位圆上的围道积分，不需要估计大弧。

## 典型例题

:::example{title="例 1 · 计算洛伦兹型积分"}
求 $I=\int_{-\infty}^{\infty}(x^2+a^2)^{-1}\,dx$，其中 $a>0$。选上半圆正向闭合，唯一内部极点在 $\mathrm ia$，留数是 $1/(2\mathrm ia)$。弧上 $|z^2+a^2|\ge R^2-a^2$，故弧积分的模至多 $\pi R/(R^2-a^2)\to0$。因此 $I=2\pi\mathrm i/(2\mathrm ia)=\pi/a$。
:::

:::example{title="例 2 · 四次分母的有理积分"}
求 $I=\int_{-\infty}^{\infty}\dfrac{x^2}{x^4+1}\,dx$。取 $f(z)=z^2/(z^4+1)$，上半平面的极点为 $z_0=\mathrm e^{\mathrm i\pi/4}$ 与 $z_1=\mathrm e^{3\mathrm i\pi/4}$。由于 $f=p/q$ 且 $q'(z)=4z^3$，
$$
\operatorname{Res}(f,z_k)=\frac{z_k^2}{4z_k^3}=\frac1{4z_k}.
$$
留数之和为 $\tfrac14(\mathrm e^{-\mathrm i\pi/4}+\mathrm e^{-3\mathrm i\pi/4})=-\mathrm i\sqrt2/4$。大弧上 $|f|\le R^2/(R^4-1)$，半圆估计给出弧积分趋于零。故
$$
I=2\pi\mathrm i\left(-\frac{\mathrm i\sqrt2}{4}\right)=\frac{\pi}{\sqrt2}.
$$
:::

:::example{title="例 3 · 狄利克雷积分与主值"}
求 $I=\int_0^{\infty}\dfrac{\sin x}{x}\,dx$。考虑 $F(z)=\mathrm e^{\mathrm iz}/z$，它在实轴上的 $z=0$ 有简单极点。以小半圆从上方绕过原点，大弧由约当引理（$b=1$）消去。小半圆顺时针，贡献为 $-\mathrm i\pi\operatorname{Res}(F,0)=-\mathrm i\pi$。围道内部没有其他极点，故
$$
\operatorname{PV}\int_{-\infty}^{\infty}\frac{\mathrm e^{\mathrm i x}}{x}\,dx=\mathrm i\pi.
$$
取虚部并利用 $\sin x/x$ 是偶函数，得 $2I=\pi$，即 $I=\pi/2$。
:::

:::example{title="例 4 · 半轴上的余弦积分"}
求 $I=\int_0^\infty\dfrac{\cos px}{x^2+a^2}\,dx$，其中 $a>0,\ p>0$。被积函数是偶函数，故 $I=\tfrac12\int_{-\infty}^{\infty}\cos(px)/(x^2+a^2)\,dx$。取 $f(z)=\mathrm e^{\mathrm ipz}/(z^2+a^2)$，上半平面唯一极点为 $z=a\mathrm i$，留数为 $\mathrm e^{-pa}/(2a\mathrm i)$。因此
$$
\int_{-\infty}^{\infty}\frac{\mathrm e^{\mathrm ipx}}{x^2+a^2}\,dx
=2\pi\mathrm i\cdot\frac{\mathrm e^{-pa}}{2a\mathrm i}
=\frac{\pi}{a}\mathrm e^{-pa},
$$
取实部并折半，得 $I=\dfrac{\pi}{2a}\mathrm e^{-pa}$。
:::

:::example{title="例 5 · 二阶极点的正弦积分"}
求 $I=\int_0^\infty\dfrac{x\sin mx}{(x^2+a^2)^2}\,dx$，$m>0,\ a>0$。被积函数为偶函数，取
$$
f(z)=\frac{z\mathrm e^{\mathrm imz}}{(z^2+a^2)^2},
$$
上半平面只有二阶极点 $z=a\mathrm i$。令 $g(z)=z\mathrm e^{\mathrm imz}/(z+\mathrm ia)^2$，则
$$
\operatorname{Res}(f,a\mathrm i)=g'(a\mathrm i)=\frac{m}{4a}\mathrm e^{-ma}.
$$
全轴积分为 $2\pi\mathrm i\cdot \dfrac{m}{4a}\mathrm e^{-ma}$，取虚部并折半，得
$$
I=\frac{m\pi}{4a}\mathrm e^{-ma}.
$$
:::

:::example{title="例 6 · 菲涅耳积分（扇形围道）"}
证明 $\displaystyle\int_0^\infty\cos x^2\,dx=\int_0^\infty\sin x^2\,dx=\frac12\sqrt{\frac{\pi}{2}}$。考虑 $F(z)=\mathrm e^{\mathrm iz^2}$，取扇形围道：$OA$ 为实轴上从 $0$ 到 $R$ 的线段，$AB$ 为半径 $R$、张角 $\pi/4$ 的圆弧，$BO$ 为沿射线 $\arg z=\pi/4$ 回到原点的线段。因 $F$ 是整函数，围道积分为零。圆弧上 $|\mathrm e^{\mathrm iz^2}|=\mathrm e^{-R^2\sin2\theta}$，由 $\sin2\theta\ge4\theta/\pi$（$0\le\theta\le\pi/4$）得
$$
\left|\int_{AB}F\,dz\right|\le R\int_0^{\pi/4}\mathrm e^{-4R^2\theta/\pi}\,d\theta
=\frac{\pi}{4R}\bigl(1-\mathrm e^{-R^2}\bigr)\longrightarrow0.
$$
在 $BO$ 上令 $z=r\mathrm e^{\mathrm i\pi/4}$，则 $z^2=\mathrm i r^2$，$\mathrm e^{\mathrm iz^2}=\mathrm e^{-r^2}$，于是
$$
\int_{BO}F\,dz=-\mathrm e^{\mathrm i\pi/4}\int_0^R\mathrm e^{-r^2}\,dr .
$$
令 $R\to\infty$，得 $\int_0^\infty\mathrm e^{\mathrm ix^2}\,dx=\mathrm e^{\mathrm i\pi/4}\sqrt{\pi}/2$。比较实部与虚部即得结论。
:::

## 含指数因子的闭合方向

若额外乘 $\exp(\mathrm ibz)$，其实模为 $\exp(-b\operatorname{Im}z)$。因此 $b>0$ 时上半平面便于控制增长，$b<0$ 时下半平面便于控制增长。下半圆从实段右端返回左端时构成顺时针围道，留数和前的符号为负。

:::theorem{title="含指数因子的有理积分"}
设 $R(x)$ 是有理函数，分母次数至少比分子高一次，且在实轴上没有极点。则对 $a>0$，
$$
\int_{-\infty}^{\infty}R(x)\mathrm e^{\mathrm iax}\,dx
=2\pi\mathrm i\sum_{\operatorname{Im}z_k>0}\operatorname{Res}\bigl(R(z)\mathrm e^{\mathrm iaz},z_k\bigr).
$$
:::

证明的关键是大弧估计。设 $|R(z)|\le M/|z|$（$|z|$ 充分大），在大弧上令 $z=R\mathrm e^{\mathrm i\theta}$，则

$$
\left|\int_{C_R}R(z)\mathrm e^{\mathrm iaz}\,dz\right|
\le\frac{M}{R}\int_0^\pi \mathrm e^{-aR\sin\theta}R\,d\theta
=2M\int_0^{\pi/2}\mathrm e^{-aR\sin\theta}\,d\theta .
$$

利用**约当不等式** $\sin\theta\ge 2\theta/\pi$（$0\le\theta\le\pi/2$），得

$$
2M\int_0^{\pi/2}\mathrm e^{-aR\sin\theta}\,d\theta
\le 2M\int_0^{\pi/2}\mathrm e^{-2aR\theta/\pi}\,d\theta
=\frac{M\pi}{aR}\bigl(1-\mathrm e^{-aR}\bigr)\longrightarrow0.
$$

这比单纯的 ML 估计更精细：ML 估计只能给出与 $R$ 无关的常数，而指数因子在弧的中段提供了必要的衰减。最后用欧拉公式把结果拆成实部与虚部，就分别得到含 $\cos ax$ 与 $\sin ax$ 的积分。

## 半轴上的余弦与正弦积分

物理中经常遇到只在 $(0,\infty)$ 上积分的情形。若 $f$ 是偶函数，则 $f(x)\cos px$ 是偶函数、$f(x)\sin px$ 是奇函数，于是

$$
\int_0^\infty f(x)\cos px\,dx=\frac12\int_{-\infty}^{\infty}f(x)\cos px\,dx,
$$

而 $f$ 为奇函数时，正弦积分同理。因此只要把半轴积分化成全轴积分，再套用上面的公式即可。若 $f$ 在实轴上还有单极点，则全轴积分取主值，并加上实轴极点留数的一半贡献（$\pi\mathrm i$ 乘以留数）。

## 实轴极点与柯西主值

若 $f$ 在实轴上有有限个简单极点 $a_j$，普通反常积分在两侧都发散，但可以定义柯西主值

$$
\operatorname{PV}\int_{-\infty}^{\infty}f(x)\,dx
=\lim_{R\to\infty}\lim_{\varepsilon\to0}
\left(\int_{-R}^{a_1-\varepsilon}+\int_{a_1+\varepsilon}^{R}\right)f(x)\,dx+\cdots.
$$

用小半圆从上方绕过每个实轴极点时，小半圆顺时针，贡献为 $-\mathrm i\pi\operatorname{Res}(f,a_j)$。结合留数定理得到常用公式

$$
\operatorname{PV}\int_{-\infty}^{\infty}f(x)\,dx
=2\pi\mathrm i\sum_{\operatorname{Im}a>0}\operatorname{Res}(f,a)
+\mathrm i\pi\sum_{a\in\mathbb R}\operatorname{Res}(f,a).
$$

若被积函数在实轴上的极点是二阶或更高阶，主值一般不存在，需要改用其他处理方式。

## 用单位圆计算周期积分

求 $I=\int_0^{2\pi}(2+\cos\theta)^{-1}d\theta$ 时，可以用单位圆代换 $z=\mathrm e^{\mathrm i\theta}$，此时 $d\theta=dz/(\mathrm iz)$、$\cos\theta=(z+z^{-1})/2$，故

$$
I=\frac{2}{\mathrm i}\oint_{|z|=1}\frac{dz}{z^2+4z+1}.
$$

根 $-2+\sqrt3$ 在圆内，$-2-\sqrt3$ 在外。圆内留数为 $1/(2\sqrt3)$，借留数定理得到 $I=2\pi/\sqrt3$。这里使用的是精确的闭合参数化，不需要额外证明大圆弧项消失。核算时注意代换中的 $1/z$ 已被分母通分抵消，不应再把原点当作极点。

## 练习

1. 求 $\int_{-\infty}^{\infty}(x^2+4)^{-1}\,dx$。
2. 对 $b>0$，用同样围道求 $\int_{-\infty}^{\infty}\cos(bx)/(x^2+a^2)\,dx$。
3. 求 $\int_{-\infty}^{\infty}\dfrac{x^2}{x^4+1}\,dx$。
4. 用主值方法求 $\int_0^{\infty}\dfrac{\sin x}{x}\,dx$。
5. 求 $\int_0^\infty\dfrac{\cos(px)}{x^2+a^2}\,dx$（$a>0,\ p>0$）。
6. 用扇形围道证明 $\int_0^\infty\cos x^2\,dx=\tfrac12\sqrt{\pi/2}$。

:::solution{title="展开参考解答"}
1. 取 $a=2$，结果为 $\pi/2$。
2. 域内极点为 $\mathrm ia$，其留数乘因子 $\mathrm e^{-ab}$。上弧的指数模不超过 $1$，原弧估计仍成立。取闭合结果实部，得 $\pi\mathrm e^{-ab}/a$。
3. 上半平面留数之和为 $-\mathrm i\sqrt2/4$，故积分为 $\pi/\sqrt2$。
4. 由 $\operatorname{PV}\int\mathrm e^{\mathrm ix}/x\,dx=\mathrm i\pi$ 取虚部得 $\int_{-\infty}^{\infty}\sin x/x\,dx=\pi$；被积函数为偶函数，故积分为 $\pi/2$。
5. 被积函数为偶函数，全轴积分为 $\pi\mathrm e^{-pa}/a$，折半得 $\pi\mathrm e^{-pa}/(2a)$。
6. 取 $F(z)=\mathrm e^{\mathrm iz^2}$ 与张角 $\pi/4$ 的扇形围道，大弧积分趋于零，射线段给出 $-\mathrm e^{\mathrm i\pi/4}\int_0^R\mathrm e^{-r^2}dr$。令 $R\to\infty$ 并取实部即得结论。
:::

## 参考资料

- [NIST DLMF §1.10(iv) · Residues](https://dlmf.nist.gov/1.10.iv)，用于核对留数定理在实积分中的应用。
