import type { CurveOutput, ExperimentDefinition } from '../engines/experiment/types'
import { decimal, sample, trapezoid } from '../engines/math/sampling'

export function modeShape(n: number, length: number, x: number): number {
  return x === 0 || x === length ? 0 : Math.sin(n * Math.PI * x / length)
}

export const eigenvalue = (n: number, length: number) => (n * Math.PI / length) ** 2
export const waveMode = (n: number, length: number, speed: number, time: number, x: number) =>
  modeShape(n, length, x) * Math.cos(speed * Math.sqrt(eigenvalue(n, length)) * time)
export const heatMode = (n: number, length: number, diffusivity: number, time: number, x: number) =>
  modeShape(n, length, x) * Math.exp(-diffusivity * eigenvalue(n, length) * time)

const between = (value: number | string, min: number, max: number): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max

export const waveString = {
  id: 'wave-string', title: '一维弦振动',
  description: '沿时间滑块观察固定端弦的一个驻波模态。',
  observation: '改变模态，比较节点数和周期。', offline: true,
  parameters: [
    { kind: 'number', id: 'mode', label: '模态 n', initial: 2, min: 1, max: 6, step: 1 },
    { kind: 'number', id: 'length', label: '弦长 L', initial: 2, min: 1, max: 4, step: 0.25 },
    { kind: 'number', id: 'speed', label: '波速 c', initial: 1, min: 0.5, max: 2, step: 0.25 },
    { kind: 'number', id: 'time', label: '时刻 t', initial: 0.25, min: 0, max: 4, step: 0.05 },
  ],
  compute({ mode, length, speed, time }): CurveOutput {
    if (!between(mode, 1, 6) || !Number.isInteger(mode) || !between(length, 1, 4)
      || !between(speed, 0.5, 2) || !between(time, 0, 4)) throw new RangeError('请在给定范围内设置弦和时刻参数。')
    return {
      kind: 'curves',
      panels: [{ title: '固定端弦的位移截面', xLabel: '位置 x', yLabel: '位移 u(x,t)', yRange: [-1.15, 1.15], curves: [
        { name: '当前位移', points: sample(0, length, 160, x => waveMode(mode, length, speed, time, x)) },
        { name: '内部固定节点', points: Array.from({ length: mode - 1 }, (_, j) => ({ x: (j + 1) * length / mode, y: 0 })), style: 'markers' },
      ] }],
      readings: [
        { label: '振荡周期 2L/(nc)', value: decimal(2 * length / (mode * speed)) },
        { label: '内部节点', value: String(mode - 1) },
      ],
      message: '端点和内部节点始终为零。其它位置共用同一个时间因子 cos(nπct/L)，因此形状只改变比例和符号。',
    }
  },
} satisfies ExperimentDefinition

export const heatRod = {
  id: 'heat-rod', title: '一维热传导',
  description: '比较两种空间模态随时间衰减的速度。',
  observation: '观察二阶模态比一阶模态更快衰减。', offline: true,
  parameters: [
    { kind: 'number', id: 'length', label: '杆长 L', initial: 2, min: 1, max: 4, step: 0.25 },
    { kind: 'number', id: 'alpha', label: '热扩散系数 α', initial: 0.2, min: 0.05, max: 0.6, step: 0.05 },
    { kind: 'number', id: 'time', label: '时刻 t', initial: 0.5, min: 0, max: 3, step: 0.05 },
  ],
  compute({ length, alpha, time }): CurveOutput {
    if (!between(length, 1, 4) || !between(alpha, 0.05, 0.6) || !between(time, 0, 3)) {
      throw new RangeError('请在给定范围内设置杆长、扩散系数与时刻。')
    }
    const first = (x: number) => 0.7 * heatMode(1, length, alpha, time, x)
    const second = (x: number) => 0.3 * heatMode(2, length, alpha, time, x)
    return {
      kind: 'curves',
      panels: [{ title: '两端固定为零的温度偏差', xLabel: '位置 x', yLabel: '温度偏差 u(x,t)', yRange: [-0.4, 1.1], curves: [
        { name: '模态叠加', points: sample(0, length, 160, x => first(x) + second(x)) },
        { name: '第一模态', points: sample(0, length, 160, first), style: 'dashed' },
        { name: '第二模态', points: sample(0, length, 160, second), style: 'dashed' },
      ] }],
      readings: [
        { label: '第一模态幅值', value: decimal(0.7 * Math.exp(-alpha * eigenvalue(1, length) * time), 7) },
        { label: '第二模态幅值', value: decimal(0.3 * Math.exp(-alpha * eigenvalue(2, length) * time), 7) },
        { label: '衰减率比 β₂/β₁', value: '4' },
      ],
      message: '第二模态的空间波数是第一模态的两倍，故衰减率是第一模态的四倍。两端始终保持零温度偏差。',
    }
  },
} satisfies ExperimentDefinition

export const sturmOrthogonality = {
  id: 'sturm-orthogonality', title: '本征函数与正交性',
  description: '比较两个固定端本征函数与乘积的正负积分区域。',
  observation: '先选不同模态，再选相同模态，比较内积。', offline: true,
  parameters: [
    { kind: 'number', id: 'length', label: '区间长度 L', initial: 3.6, min: 1, max: 6, step: 0.1 },
    { kind: 'number', id: 'n', label: '本征函数 n', initial: 2, min: 1, max: 8, step: 1 },
    { kind: 'number', id: 'm', label: '本征函数 m', initial: 3, min: 1, max: 8, step: 1 },
  ],
  compute({ length, n, m }): CurveOutput {
    if (!between(length, 1, 6) || !between(n, 1, 8) || !Number.isInteger(n)
      || !between(m, 1, 8) || !Number.isInteger(m)) throw new RangeError('请设置有效的区间长度和整数模态。')
    const product = sample(0, length, 480, x => modeShape(n, length, x) * modeShape(m, length, x))
    return {
      kind: 'curves',
      panels: [
        { title: '两个固定端本征函数', xLabel: '位置 x', yLabel: 'X(x)', yRange: [-1.15, 1.15], curves: [
          { name: 'Xₙ', points: sample(0, length, 240, x => modeShape(n, length, x)) },
          { name: 'Xₘ', points: sample(0, length, 240, x => modeShape(m, length, x)), style: 'dashed' },
        ] },
        { title: '本征函数乘积的有符号面积', xLabel: '位置 x', yLabel: 'Xₙ(x)Xₘ(x)', yRange: [-1.15, 1.15], curves: [
          { name: '正部分', points: product.map(({ x, y }) => ({ x, y: Math.max(y, 0) })), fillToZero: true },
          { name: '负部分', points: product.map(({ x, y }) => ({ x, y: Math.min(y, 0) })), fillToZero: true },
        ] },
      ],
      readings: [
        { label: 'λₙ=(nπ/L)²', value: decimal(eigenvalue(n, length)) },
        { label: 'λₘ=(mπ/L)²', value: decimal(eigenvalue(m, length)) },
        { label: '解析内积', value: n === m ? decimal(length / 2) : '0' },
        { label: '梯形求积内积', value: decimal(trapezoid(product), 8) },
      ],
      message: n === m ? '同一模态的乘积是平方，非负且内积为 L/2。'
        : '不同本征值的本征函数相互正交，乘积的正负积分精确抵消。',
    }
  },
} satisfies ExperimentDefinition
