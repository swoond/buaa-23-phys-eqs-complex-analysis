## 如何从 s 域找回时间响应

对有理变换，最实用的反演方法之一是部分分式。不同的极点产生时间域中的不同指数成分，重极点还会产生多项式因子。

**前置知识**：拉普拉斯变换的基本性质、部分分式、留数定理。

学完本节，你可以使用反演积分与部分分式两种方法反演有理变换，用留数处理指数因子，并借助初值、终值定理检验结果。

:::theorem{title="反演线与标准变换对"}
在适当反演条件下，连续点 $t>0$ 有
$$
f(t)=\frac1{2\pi\mathrm i}\int_{\gamma-\mathrm i\infty}^{\gamma+\mathrm i\infty}\mathrm e^{st}F(s)\,ds .
$$
实常数 $\gamma$ 选在收敛半平面内。对整数 $m\ge1$，$\mathcal L\{t^{m-1}\mathrm e^{at}/(m-1)!\}=(s-a)^{-m}$，在 $\operatorname{Re}s>\operatorname{Re}a$ 成立，可由分部积分递推出。
:::

## 用留数计算反演积分

:::theorem{title="原函数存在定理（反演的留数形式）"}
设 $p_1,\ldots,p_n$ 是 $F(p)$ 的全部奇点，取 $\sigma$ 使 $\operatorname{Re}p_k<\sigma$，并且当 $p\to\infty$ 时 $F(p)\to0$。则对 $t>0$，
$$
f(t)=\frac1{2\pi\mathrm i}\int_{\sigma-\mathrm i\infty}^{\sigma+\mathrm i\infty}\mathrm e^{pt}F(p)\,dp
=\sum_{k=1}^{n}\operatorname{Res}\bigl(\mathrm e^{pt}F(p),p_k\bigr).
$$
:::

证明思路：取闭合围道 $C=L+C_R$，其中 $L$ 是竖直线段 $[\sigma-\mathrm iR,\sigma+\mathrm iR]$，$C_R$ 是位于 $\operatorname{Re}p<\sigma$ 一侧的大圆弧。取 $R$ 足够大，使全部奇点落在围道内部。由于 $\mathrm e^{pt}$ 处处解析，$\mathrm e^{pt}F(p)$ 的奇点就是 $F$ 的奇点，由留数定理得

$$
\frac1{2\pi\mathrm i}\int_{\sigma-\mathrm iR}^{\sigma+\mathrm iR}\mathrm e^{pt}F(p)\,dp
+\frac1{2\pi\mathrm i}\int_{C_R}\mathrm e^{pt}F(p)\,dp
=\sum_{k}\operatorname{Res}\bigl(\mathrm e^{pt}F(p),p_k\bigr).
$$

当 $t>0$ 且 $F(p)\to0$ 时，由推广的约当引理，大弧积分趋于零，于是得到结论。这与部分分式完全等价：简单极点 $p_k$ 贡献 $\mathrm e^{p_kt}$ 乘以留数，$m$ 重极点贡献 $t^{m-1}\mathrm e^{p_kt}$ 乘以相应系数。

:::theorem{title="初值与终值定理"}
若 $f$ 与 $F$ 满足相应条件，则
$$
f(0^+)=\lim_{s\to\infty}sF(s).
$$
若 $f(t)$ 在 $t\to\infty$ 时有有限极限，且 $sF(s)$ 的所有极点都在左半平面（或至多在原点有简单极点），则
$$
f(\infty)=\lim_{s\to0}sF(s).
$$
:::

初值、终值定理既是计算工具，也是检验工具：若部分分式得到的 $f$ 与两式矛盾，说明分解或反演有误。

## 一对共轭极点对应什么

若 $a$ 为实数且 $\omega>0$，则

$$
\frac1{(s+a)^2+\omega^2}=\frac1{2\mathrm i\omega}
\left(\frac1{s+a-\mathrm i\omega}-\frac1{s+a+\mathrm i\omega}\right).
$$

逐项反演，得到 $h(t)=\mathrm e^{-at}\sin(\omega t)/\omega$。极点的实部为 $-a$，虚部的绝对值为 $\omega$，分别控制包络和振荡速率。

## 交互实验

试让 $a$ 由正变负，观察一对极点穿过虚轴时，时间响应从衰减变为增长。保持 $a$ 不变，改变 $\omega$，核对振荡周期 $2\pi/\omega$。

::experiment{#laplace-poles}

## 遇到重极点怎样反演

以 $F(s)=1/[s(s+1)^2]$ 为例。设 $F=A/s+B/(s+1)+C/(s+1)^2$，通分后分别在 $s=0,-1$ 代值，得 $A=1,C=-1$，再比较二次项系数得 $B=-1$。因而

$$
f(t)=1-\mathrm e^{-t}-t\mathrm e^{-t},\qquad t\ge0.
$$

重复的 $(s+1)$ 因子贡献了 $t\mathrm e^{-t}$。可以回验 $f(0^+)=0$、$f(\infty)=1$，并直接对三项变换以核对符号。若只写两个普通指数，无法在频域重建二阶极点。

## 典型例题

:::example{title="例 1 · 用部分分式拆两个实极点"}
$1/((s+1)(s+2))=1/(s+1)-1/(s+2)$，所以对应 $\mathrm e^{-t}-\mathrm e^{-2t}$，$t\ge0$。
:::

:::example{title="例 2 · 用留数反演"}
反演 $F(s)=1/(s^2+1)$。极点在 $s=\pm\mathrm i$，由留数公式
$$
f(t)=\operatorname{Res}\left(\frac{\mathrm e^{st}}{s^2+1},\mathrm i\right)
+\operatorname{Res}\left(\frac{\mathrm e^{st}}{s^2+1},-\mathrm i\right)
=\frac{\mathrm e^{\mathrm it}}{2\mathrm i}-\frac{\mathrm e^{-\mathrm it}}{2\mathrm i}
=\sin t.
$$
这与变换表一致，说明留数法可以自动处理共轭极点对。
:::

:::example{title="例 3 · 初值与终值检验"}
对 $F(s)=1/[s(s+1)]$，部分分式给出 $f(t)=1-\mathrm e^{-t}$。用两个定理检验：
$$
f(0^+)=\lim_{s\to\infty}\frac{s}{s(s+1)}=0,\qquad
f(\infty)=\lim_{s\to0}\frac{s}{s(s+1)}=1.
$$
两者都与 $1-\mathrm e^{-t}$ 相符。若分解时把符号写错，终值检验往往能立刻发现。
:::

:::example{title="例 4 · 重极点与卷积两种做法"}
反演 $F(p)=\dfrac1{p^2(p+1)}$。部分分式给出
$$
\frac1{p^2(p+1)}=-\frac1p+\frac1{p^2}+\frac1{p+1},
$$
故 $f(t)=-1+t+\mathrm e^{-t}$。用卷积定理同样可得：$1/p^2$ 与 $1/(p+1)$ 分别对应 $t$ 与 $\mathrm e^{-t}$，卷积为
$$
\int_0^t\tau\,\mathrm e^{-(t-\tau)}\,d\tau=t-1+\mathrm e^{-t}.
$$
两种方法结果一致，而卷积法在因子不易分解时更方便。
:::

## 练习

1. 反演 $2/(s+3)^3$。
2. 反演 $(s+1)/((s+1)^2+4)$。
3. 用留数方法反演 $1/(s^2+1)$。
4. 用初值与终值定理检验 $1/[s(s+1)]$ 的反演结果。
5. 反演 $\dfrac1{p^2(p+1)}$，并用卷积定理核对。
6. 用原函数存在定理反演 $\dfrac{p}{p^2+1}$。

:::solution{title="展开参考解答"}
1. 得 $t^2\mathrm e^{-3t}$。
2. 写成一对共轭的简单分式之和的一半，得 $\mathrm e^{-t}\cos(2t)$。
3. 留数之和为 $\sin t$。
4. $f(0^+)=\lim_{s\to\infty}sF(s)=0$，$f(\infty)=\lim_{s\to0}sF(s)=1$，与 $1-\mathrm e^{-t}$ 一致。
5. 部分分式 $-\dfrac1p+\dfrac1{p^2}+\dfrac1{p+1}$ 给出 $t-1+\mathrm e^{-t}$；卷积 $\int_0^t\tau\mathrm e^{-(t-\tau)}d\tau$ 给出同一结果。
6. 极点 $p=\pm\mathrm i$，留数之和为 $\tfrac12(\mathrm e^{\mathrm it}+\mathrm e^{-\mathrm it})=\cos t$。
:::

## 参考资料

- [NIST DLMF §1.14(iii) · Laplace Transform](https://dlmf.nist.gov/1.14.iii)，用于核对反演公式与标准变换对。
