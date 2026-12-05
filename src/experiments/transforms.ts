import type { CurveOutput, ExperimentDefinition, Point } from '../engines/experiment/types'
import { decimal, sample, trapezoid } from '../engines/math/sampling'

export function squareWavePartial(x: number, count: number): number {
  let sum = 0
  for (let k = 0; k < count; k++) {
    const n = 2 * k + 1
    sum += Math.sin(n * x) / n
  }
  return 4 * sum / Math.PI
}

export function pulseSpectrum(width: number, omega: number): number {
  const angle = omega * width / 2
  return angle === 0 ? width : width * Math.sin(angle) / angle
}

export function gaussianPulse(sigma: number, x: number): number {
  return Math.exp(-0.5 * (x / sigma) ** 2) / (sigma * Math.sqrt(2 * Math.PI))
}

export const fourierSeries = {
  id: 'fourier-series', title: '傅里叶谐波合成',
  description: '将奇数次正弦谐波叠加，比较部分和与周期方波。',
  observation: '增加谐波数，观察跳变两边的过冲。', offline: true,
  parameters: [{ kind: 'number', id: 'count', label: '奇次谐波数', initial: 3, min: 1, max: 24, step: 1 }],
  compute({ count }): CurveOutput {
    if (typeof count !== 'number' || !Number.isInteger(count) || count < 1 || count > 24) {
      throw new RangeError('谐波数须为 1 至 24 的整数。')
    }
    const exact: (Point | null)[] = [
      { x: -Math.PI, y: -1 }, { x: 0, y: -1 }, null,
      { x: 0, y: 1 }, { x: Math.PI, y: 1 },
    ]
    return {
      kind: 'curves',
      panels: [{ title: '一个周期内的方波和部分和', xLabel: '相位 x（弧度）', yLabel: '幅值', curves: [
        { name: '方波左右极限', points: exact, style: 'dashed' },
        { name: '傅里叶部分和', points: sample(-Math.PI, Math.PI, 1000, x => squareWavePartial(x, count)) },
      ] }],
      readings: [
        { label: '最高谐波次数', value: String(2 * count - 1) },
        { label: '跳点 x=0 处的和', value: '0（两侧极限的平均）' },
        { label: '首个正侧峰值（约）', value: decimal(squareWavePartial(Math.PI / (2 * count), count)) },
      ],
      message: '增加谐波数会缩窄跳变附近的振铃区域；最大过冲不会消失，这称为吉布斯现象。',
    }
  },
} satisfies ExperimentDefinition

export const fourierPulse = {
  id: 'fourier-pulse', title: '时域与频域转换',
  description: '观察居中的单位高度矩形脉冲及其有符号频谱。',
  observation: '改变脉冲宽度，查看频谱首零点。', offline: true,
  parameters: [{ kind: 'number', id: 'width', label: '脉冲宽度 T', initial: 2, min: 0.5, max: 4, step: 0.25 }],
  compute({ width }): CurveOutput {
    if (typeof width !== 'number' || !Number.isFinite(width) || width < 0.5 || width > 4) {
      throw new RangeError('脉冲宽度须在 0.5 至 4 之间。')
    }
    const half = width / 2
    return {
      kind: 'curves',
      panels: [
        { title: '时间域：矩形脉冲', xLabel: '时间 t', yLabel: 'f(t)', curves: [{
          name: '单位高度脉冲', points: [
            { x: -2.5, y: 0 }, { x: -half, y: 0 }, null,
            { x: -half, y: 1 }, { x: half, y: 1 }, null, { x: half, y: 0 }, { x: 2.5, y: 0 },
          ],
        }] },
        { title: '频率域：矩形脉冲的傅里叶变换', xLabel: '角频率 ω', yLabel: 'F(ω)', curves: [
          { name: '有符号实频谱', points: sample(-24, 24, 480, omega => pulseSpectrum(width, omega)) },
          { name: '首对零点', points: [{ x: -2 * Math.PI / width, y: 0 }, { x: 2 * Math.PI / width, y: 0 }], style: 'markers' },
        ] },
      ],
      readings: [
        { label: '直流分量 F(0)', value: decimal(width) },
        { label: '首个正零点 2π/T', value: decimal(2 * Math.PI / width) },
      ],
      message: '时间脉冲越窄，频谱主瓣越宽。脉冲高度保持为 1，因此缩窄也会减小面积和 F(0)。',
    }
  },
} satisfies ExperimentDefinition

export const deltaPulse = {
  id: 'delta-pulse', title: 'δ 函数逼近',
  description: '缩小归一化高斯的标准差，比较峰高、面积和加权积分。',
  observation: '变窄时，峰值升高，而积分质量保持为 1。', offline: true,
  parameters: [{ kind: 'number', id: 'sigma', label: '标准差 σ', initial: 0.5, min: 0.1, max: 1.2, step: 0.05 }],
  compute({ sigma }): CurveOutput {
    if (typeof sigma !== 'number' || !Number.isFinite(sigma) || sigma < 0.1 || sigma > 1.2) {
      throw new RangeError('标准差须在 0.1 至 1.2 之间。')
    }
    const points = sample(-8, 8, 1600, x => gaussianPulse(sigma, x))
    const product = points.map(({ x, y }) => ({ x, y: y * Math.cos(x) }))
    return {
      kind: 'curves',
      panels: [{ title: '归一化高斯及测试函数乘积', xLabel: 'x', yLabel: '函数值', curves: [
        { name: 'ρσ(x)', points }, { name: 'ρσ(x) cos(x)', points: product, style: 'dashed' },
      ] }],
      readings: [
        { label: '峰高 ρσ(0)', value: decimal(gaussianPulse(sigma, 0)) },
        { label: '有限窗口数值面积', value: decimal(trapezoid(points), 8) },
        { label: '与 cos(x) 的数值配对', value: decimal(trapezoid(product), 8) },
      ],
      message: '全轴面积恒为 1。有限窗口用梯形求积；与 cos(x) 的配对随 σ 缩小趋于 cos(0)=1。',
    }
  },
} satisfies ExperimentDefinition

export function poleResponse(a: number, omega: number, t: number): number {
  return Math.exp(-a * t) * Math.sin(omega * t) / omega
}

export const laplacePoles = {
  id: 'laplace-poles', title: '拉普拉斯极点与响应',
  description: '调整共轭极点 −a ± iω，比较因果冲激响应的振荡和包络。',
  observation: '极点从左半平面跨到右半平面时，包络从衰减变为增长。', offline: true,
  parameters: [
    { kind: 'number', id: 'a', label: '衰减参数 a', initial: 0.5, min: -0.5, max: 2, step: 0.25 },
    { kind: 'number', id: 'frequency', label: '振荡角频率 ω', initial: 2, min: 0.5, max: 4, step: 0.25 },
  ],
  compute({ a, frequency }): CurveOutput {
    if (typeof a !== 'number' || !Number.isFinite(a) || a < -0.5 || a > 2
      || typeof frequency !== 'number' || !Number.isFinite(frequency) || frequency < 0.5 || frequency > 4) {
      throw new RangeError('请选择范围内的衰减参数和正频率。')
    }
    const envelope = (t: number) => Math.exp(-a * t) / frequency
    const poles = [{ x: -a, y: -frequency }, { x: -a, y: frequency }]
    return {
      kind: 'curves',
      panels: [
        { title: 's 平面中的极点', xLabel: 'Re(s)', yLabel: 'Im(s)', equalAxes: true, curves: [
          { name: '虚轴', points: [{ x: 0, y: -4.5 }, { x: 0, y: 4.5 }], style: 'dashed' },
          { name: '共轭极点', points: poles, style: 'markers' },
        ] },
        { title: 't ≥ 0 的冲激响应', xLabel: '时间 t', yLabel: '响应 h(t)', curves: [
          { name: 'h(t)', points: sample(0, 8, 400, t => poleResponse(a, frequency, t)) },
          { name: '上包络', points: sample(0, 8, 160, envelope), style: 'dashed' },
          { name: '下包络', points: sample(0, 8, 160, t => -envelope(t)), style: 'dashed' },
        ] },
      ],
      readings: [
        { label: '极点实部 −a', value: decimal(-a) },
        { label: '振荡周期 2π/ω', value: decimal(2 * Math.PI / frequency) },
      ],
      message: a > 0 ? '极点在左半平面，包络衰减。' : a < 0 ? '极点在右半平面，包络增长。' : '极点在虚轴上，包络为常数。',
    }
  },
} satisfies ExperimentDefinition
