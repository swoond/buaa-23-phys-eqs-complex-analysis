## 为什么有源项还要加边界贡献

格林函数常选为齐次边界。方程如果实际给出非零边界值，源响应单独不能满足数据。格林第二公式把这一部分写成边界积分。

## 用第二公式完成表示

对足够光滑的 $u,v$ 和有分段光滑边界的区域，散度定理用于 $u\nabla v-v\nabla u$ 给出
$$
\int_\Omega(u\Delta v-v\Delta u)\,dV
=\int_{\partial\Omega}(u\partial_n v-v\partial_n u)\,dS.
$$
取 $v(\xi)=G(\xi,x)$、$-\Delta_\xi v=\delta(\xi-x)$，且 $-\Delta u=f$。左端变成 $-u(x)+\int_\Omega Gf$。如果 $G$ 是 Dirichlet 格林函数，边界上的 $G$ 为零，得到
$$
u(x)=\int_\Omega G(\xi,x)f(\xi)\,dV_\xi
-\int_{\partial\Omega}u(\xi)\,\partial_{n_\xi}G(\xi,x)\,dS_\xi .
$$
含奇点的使用可由去掉源点附近小球并取极限来解释。对具有自伴系数的算子，类似的交换公式可证明 $G(x,\xi)=G(\xi,x)$，前提是两核满足相同的自伴边界条件。

## 带权自伴问题如何保留边界项
令 $L[u]=-(pu')'+qu$，对 $vL[u]-uL[v]$ 积分，$q$ 项抵消，相减得到 $[p(uv'-vu')]_a^b$。若两函数都满足相同的齐次 Robin 条件，例如端点 $pu'+\gamma u=0$，代入后两项同值，边界项为零。
如果原解满足非齐次 Robin 条件 $pu'+\gamma u=g$，而格林函数满足相同系数的齐次条件，该端点项变成 $-vg$。这就是为何非零边界数据会进入整体表示。上下限分别贡献正负号，不能只记住一个局部符号。

## 典型例题与练习

:::example{title="在区间上找回线性插值"}
取区间格林函数与 $f=0$，两端边值 $u(0)=a,u(L)=b$。固定观察点 $x$ 时，左侧外法向导数为 $-(L-x)/L$，右侧是 $-x/L$。代入负号开头的边界项得到 $u(x)=a(1-x/L)+bx/L$。
:::

1. 若源和边值皆为零，Dirichlet 表示给出的解是什么？
2. 区间格林函数为何对 $x,\xi$ 对称？

:::solution{title="展开参考解答"}
1. 两个积分都为零，$u=0$。
2. 其表达式只含两变量的最小值和最大值，交换不会改变。
:::

参考 [MIT OCW · Linear Partial Differential Equations, Green’s Functions](https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/pages/lecture-notes/)。
