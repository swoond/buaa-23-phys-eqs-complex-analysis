## 等值线如何读出场的几何

温度、电势和静态位移可以在平面每一点指定一个实值。用 $u(x,y)=c$ 表示值为 $c$ 的等值线。沿一条光滑等值线 $\gamma(t)$ 对 $u(\gamma(t))=c$ 求导，得 $\nabla u\cdot\gamma'=0$，所以当 $\nabla u\ne0$ 时，梯度垂直等值线。

**前置知识**：二元实函数的梯度与方向导数、柯西–黎曼方程、解析函数的定义。

学完本节，你可以说明解析函数的实虚部为什么是一对正交的调和场，求一个给定势函数的调和共轭，并用复势写出无源无旋流动的速度场。

:::definition{title="平面标量场与梯度"}
若对区域 $D$ 中每一点 $(x,y)$ 指定一个实数 $u(x,y)$，称 $u$ 为 $D$ 上的平面标量场。梯度 $\nabla u=(u_x,u_y)$ 指向 $u$ 增长最快的方向，其模 $|\nabla u|$ 等于沿该方向的方向导数。等值线 $u=c$ 上每一点的切向都与 $\nabla u$ 垂直。
:::

梯度为零的点称为驻点或临界点。在驻点处等值线可能相交、分叉或退化成孤立点，因此"等值线互相正交"这类结论都要加上梯度非零的条件。

:::definition{title="调和函数和调和共轭"}
设 $u$ 是区域上的二阶连续可微实函数。若 $\Delta u=u_{xx}+u_{yy}=0$，称 $u$ 调和。若存在实函数 $v$ 使 $u+\mathrm i v$ 解析，称 $v$ 为 $u$ 的调和共轭。
:::

## 为什么解析函数给出一对调和场

假设 $f=u+\mathrm i v$ 解析且 $u,v$ 的二阶偏导连续。由柯西–黎曼方程，$u_{xx}=v_{yx}$、$u_{yy}=-v_{xy}$，交换混合偏导便得到 $\Delta u=0$。对 $v$ 同样有 $\Delta v=0$。此外

$$
\nabla v=(-u_y,u_x),\qquad \nabla u\cdot\nabla v=0.
$$

两条等值线在梯度非零的交点正交。实部确定共轭的梯度。局部可解方程 $v_x=-u_y,\ v_y=u_x$；若要在一个带孔区域上得到单值的全局共轭，还须核对闭路积分条件。

反过来，若 $u$ 在**单连通**区域上调和，则可以构造出单值的调和共轭 $v$。§2.3 会用"路径无关的原函数"严格说明这一点；在多连通区域上，共轭可能差一个多值项，最典型的例子是 $u=\ln r$，其共轭是幅角 $\theta$。

## 典型例题

:::example{title="例 1 · 从场 u 求出共轭场"}
取 $u=x^2-y^2$。有 $v_y=2x$，沿 $y$ 积分得 $v=2xy+A(x)$。代入 $v_x=-u_y=2y$，得 $A'(x)=0$，于是 $v=2xy+C$。对应的解析函数是 $z^2+\mathrm i C$。
:::

:::example{title="例 2 · 用极坐标方程求共轭"}
在去掉非正实轴的区域内取 $u=\ln r$，$r=\sqrt{x^2+y^2}$。极坐标形式的柯西–黎曼方程为 $u_r=v_\theta/r$ 与 $u_\theta=-r v_r$。由 $u_r=1/r$ 得 $v_\theta=1$，故 $v=\theta+B(r)$；由 $u_\theta=0$ 得 $v_r=0$，即 $B$ 为常数。于是复势为 $\ln r+\mathrm i\theta=\operatorname{Log}z$。若把定义域换成整个去心平面，$\theta$ 无法单值连续选取，也就没有单值共轭。
:::

:::example{title="例 3 · 由复势读出速度场"}
设复势 $f(z)=z^2$。由 $f'(z)=2z$，速度为
$$
V_x+\mathrm i V_y=\overline{f'(z)}=2x-2\mathrm i y,
$$
即 $\mathbf V=(2x,-2y)$。流函数是 $v=2xy$，流线为 $2xy=C$，是一族以坐标轴为渐近线的双曲线。驻点满足 $f'(z)=0$，只有原点，原点处速度为零，流线在那里分叉。
:::

## 平面矢量场与复势

二维定常流动中，若速度场 $\mathbf V=(V_x,V_y)$ 处处**无源**（$\nabla\cdot\mathbf V=0$）且**无旋**（$\partial V_y/\partial x-\partial V_x/\partial y=0$），则同时存在速度势 $\varphi$ 与流函数 $\psi$：

$$
\mathbf V=\nabla\varphi,\qquad V_x=\psi_y,\quad V_y=-\psi_x.
$$

这两组关系正好是柯西–黎曼方程，所以 $f=\varphi+\mathrm i\psi$ 解析，称为该流动的**复势**。把 $f'$ 用 $\varphi,\psi$ 写出并使用柯西–黎曼方程，得到

$$
f'(z)=\varphi_x+\mathrm i\psi_x=V_x-\mathrm i V_y,
\qquad\text{即}\qquad V_x+\mathrm i V_y=\overline{f'(z)}.
$$

于是复势的导数直接给出速度场，模 $|f'(z)|$ 是速率，$f'(z)=0$ 的点是驻点。等值线 $\psi=C$ 是流线，因为沿流线 $\mathbf V\cdot\nabla\psi=0$。同理，在静电场中取 $\mathbf E=-\nabla\varphi$，$\varphi$ 的等值线是等势线，$\psi$ 的等值线是电力线。

**几个基本复势。**

- 源或汇：$f(z)=\dfrac{Q}{2\pi}\operatorname{Log}z$。此时 $\overline{f'}=Q/(2\pi\bar z)$，速度沿径向，大小为 $|Q|/(2\pi r)$；$Q>0$ 为源，$Q<0$ 为汇。穿过半径为 $r$ 的圆的流量为 $2\pi r\cdot Q/(2\pi r)=Q$，与半径无关，这正是"强度"的含义。
- 涡旋：$f(z)=\dfrac{\Gamma}{2\pi\mathrm i}\operatorname{Log}z$。速度沿切向，大小为 $|\Gamma|/(2\pi r)$，绕原点的环量为 $\Gamma$。
- 偶极子：$f(z)=\dfrac{p}{2\pi z}$。速度大小为 $|p|/(2\pi r^2)$，按 $2\theta$ 变化方向，远处衰减比源快一个幂次。

多个源、汇、涡旋叠加时复势直接相加，因为速度场是线性叠加的。

## 把调和场解释为势与流线

在二维无源流动的一个局部区域，令速度场为 $\mathbf V=\nabla u=(u_x,u_y)$。若 $u$ 调和，则 $\nabla\cdot\mathbf V=\Delta u=0$。取调和共轭 $v$，有 $\mathbf V\cdot\nabla v=0$，沿流动方向 $v$ 不变，因此 $v$ 的等值线就是流线。

用 $u=x^2-y^2$ 检查，$\mathbf V=(2x,-2y)$，共轭为 $v=2xy$。沿粒子轨迹满足 $\dot x=2x,\ \dot y=-2y$，于是 $\frac d{dt}(xy)=2xy-2xy=0$。同一个结论既可用解析函数，也可用常微分方程得到。原点速度为零，此处没有由一个非零速度向量确定的流线切向。

## 小结与练习

全局求共轭时保留定义域。忽略区域中的孔洞，可能把局部的角度函数误当作全局单值函数。复势把"势函数"和"流函数"合成一个解析函数，是后续处理平面场与格林函数的基础。

1. 验证 $u=\mathrm e^x\cos y$ 调和，并求一个共轭。
2. 说明为何 $x^2+y^2$ 不能成为解析函数的实部。
3. 设复势为 $f(z)=z^2$，写出速度场、驻点和流线方程。
4. 设 $f(z)=\dfrac{Q}{2\pi}\operatorname{Log}z$，求穿过半径为 $r$ 的圆的流量，并说明 $Q$ 的含义。

:::solution{title="展开参考解答"}
1. 二阶导数为 $u_{xx}=\mathrm e^x\cos y=-u_{yy}$。$v=\mathrm e^x\sin y$ 满足两条柯西–黎曼方程。
2. $\Delta u=2+2=4$；若存在共轭，方程给出 $v_y=2x,\ v_x=-2y$，于是连续混合偏导会分别等于 $2$ 与 $-2$，矛盾。
3. $\overline{f'(z)}=2x-2\mathrm i y$，故 $\mathbf V=(2x,-2y)$。驻点为原点。流线为 $\psi=2xy=C$。
4. 速度大小为 $|Q|/(2\pi r)$ 且沿径向，流量为 $2\pi r\cdot|Q|/(2\pi r)=|Q|$，符号表示流出还是流入，所以 $Q$ 就是源的强度（总流量）。
:::

## 参考资料

- [NIST DLMF §1.9(iii) · Harmonic Functions](https://dlmf.nist.gov/1.9.iii)，用于核对调和函数与共轭的关系。
