import type { CurveOutput, ExperimentDefinition, Point } from '../engines/experiment/types'
import { decimal } from '../engines/math/sampling'

/**
 * §7.3 二阶线性方程的分类与特征线。
 * 主部 A u_xx + 2B u_xy + C u_yy，判别式 D = B² − AC。
 * 特征方程 A m² − 2B m + C = 0，m = dy/dx；D>0 两族实特征线，D=0 一族，D<0 无实特征线。
 */
export type EquationType = 'hyperbolic' | 'parabolic' | 'elliptic'
export interface Classification { discriminant: number; type: EquationType }

export function classify(A: number, B: number, C: number): Classification {
  const discriminant = B * B - A * C
  const tolerance = 1e-9
  return {
    discriminant,
    type: discriminant > tolerance ? 'hyperbolic' : discriminant < -tolerance ? 'elliptic' : 'parabolic',
  }
}

export function characteristicSlopes(A: number, B: number, C: number): number[] {
  const { discriminant, type } = classify(A, B, C)
  if (type === 'elliptic') return []
  const root = Math.sqrt(Math.max(discriminant, 0))
  const first = (B + root) / A
  const second = (B - root) / A
  return type === 'parabolic' ? [first] : [first, second]
}

const typeLabels: Record<EquationType, string> = { hyperbolic: '双曲型', parabolic: '抛物型', elliptic: '椭圆型' }
const window = 3

function segment(slope: number, intercept: number): Point[] {
  return [{ x: -window, y: -slope * window + intercept }, { x: window, y: slope * window + intercept }]
}

function lineFamily(slope: number, intercepts: number[]): (Point | null)[] {
  const points: (Point | null)[] = []
  for (const intercept of intercepts) points.push(...segment(slope, intercept), null)
  return points
}

/** Tricomi 方程 y u_xx + u_yy = 0 在 y<0 内的特征线：x = C ± (2/3)(−y)^{3/2}。 */
function tricomiFamily(sign: 1 | -1, constants: number[], steps = 60): (Point | null)[] {
  const points: (Point | null)[] = []
  for (const constant of constants) {
    for (let i = 0; i <= steps; i++) {
      const y = -window * (1 - i / steps)
      points.push({ x: constant + sign * (2 / 3) * Math.pow(-y, 1.5), y })
    }
    points.push(null)
  }
  return points
}

const presets: Record<string, { A: number; B: number; C: number; name: string }> = {
  wave: { A: -1, B: 0, C: 1, name: '波动方程 u_tt − u_xx = 0（c = 1）' },
  heat: { A: -1, B: 0, C: 0, name: '热方程 u_t − u_xx = 0' },
  laplace: { A: 1, B: 0, C: 1, name: '拉普拉斯方程 u_xx + u_yy = 0' },
  hyperbolic: { A: 1, B: 2, C: 1, name: 'u_xx + 4u_xy + u_yy = 0' },
}

const between = (value: number | string, min: number, max: number): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max

export const characteristicLines = {
  id: 'characteristic-lines', title: '特征线与方程分类',
  description: '改变主部系数或选择典型方程，观察判别式、类型和两族特征线的变化。',
  observation: '把 C 从负值调到正值，观察两族实特征线合并为一族再消失。', offline: true,
  parameters: [
    { kind: 'choice', id: 'equation', label: '方程', initial: 'custom', choices: [
      { value: 'custom', label: '自定义系数' },
      { value: 'wave', label: '波动方程' },
      { value: 'heat', label: '热方程' },
      { value: 'laplace', label: '拉普拉斯方程' },
      { value: 'hyperbolic', label: '双曲型示例' },
      { value: 'tricomi', label: 'Tricomi 混合型' },
    ] },
    { kind: 'number', id: 'A', label: '系数 A', initial: 1, min: 0.25, max: 2, step: 0.25,
      disabled: values => values.equation !== 'custom' },
    { kind: 'number', id: 'B', label: '系数 B', initial: 0, min: -2, max: 2, step: 0.25,
      disabled: values => values.equation !== 'custom' },
    { kind: 'number', id: 'C', label: '系数 C', initial: -1, min: -2, max: 2, step: 0.25,
      disabled: values => values.equation !== 'custom' },
    { kind: 'number', id: 'probeX', label: '探针 x₀', initial: 0.5, min: -2, max: 2, step: 0.25 },
    { kind: 'number', id: 'probeY', label: '探针 y₀', initial: 0.5, min: -2, max: 2, step: 0.25 },
  ],
  compute({ equation, A, B, C, probeX, probeY }): CurveOutput {
    if (!between(A, 0.25, 2) || !between(B, -2, 2) || !between(C, -2, 2)
      || !between(probeX, -2, 2) || !between(probeY, -2, 2)) {
      throw new RangeError('请在给定范围内设置系数和探针位置。')
    }
    const probe: Point = { x: probeX, y: probeY }
    if (equation === 'tricomi') {
      const { discriminant, type } = classify(probeY, 0, 1)
      const offset = (2 / 3) * Math.pow(Math.max(-probeY, 0), 1.5)
      const throughProbe = probeY < 0
        ? [...tricomiFamily(1, [probeX - offset]), null, ...tricomiFamily(-1, [probeX + offset])]
        : []
      return {
        kind: 'curves',
        panels: [{ title: 'Tricomi 方程 y u_xx + u_yy = 0 的特征线（两族曲线在 y = 0 相切）', xLabel: 'x', yLabel: 'y', yRange: [-window, window], curves: [
          { name: '第一族 x = C + (2/3)(−y)^{3/2}', points: tricomiFamily(1, [-2, -1, 0, 1, 2]) },
          { name: '第二族 x = C − (2/3)(−y)^{3/2}', points: tricomiFamily(-1, [-2, -1, 0, 1, 2]) },
          { name: '过探针的特征线', points: throughProbe, style: 'dashed' },
          { name: '探针', points: [probe], style: 'markers' },
        ] }],
        readings: [
          { label: '探针处主部系数 (A, B, C)', value: `(${decimal(probeY)}, 0, 1)` },
          { label: '判别式 D = B² − AC = −y₀', value: decimal(discriminant) },
          { label: '探针处类型', value: typeLabels[type] },
          { label: '过探针的两条特征线常数 C', value: probeY < 0 ? `${decimal(probeX - offset)}, ${decimal(probeX + offset)}` : probeY === 0 ? '转换线上两族共用竖直切向' : '探针在 y > 0，无实特征线' },
        ],
        message: 'y > 0 时 D = −y < 0，方程为椭圆型，没有实特征线；y < 0 时为双曲型，特征线是半立方抛物线；y = 0 是类型转换线。跨声速流动中亚声速区对应椭圆型，超声速区对应双曲型。',
      }
    }
    const preset = equation === 'custom' ? null : presets[equation]
    if (equation !== 'custom' && !preset) throw new RangeError('请选择有效的方程。')
    const a = preset ? preset.A : A
    const b = preset ? preset.B : B
    const c = preset ? preset.C : C
    const { discriminant, type } = classify(a, b, c)
    const slopes = characteristicSlopes(a, b, c)
    const intercepts = [-2, -1, 0, 1, 2]
    const families = slopes.map(slope => lineFamily(slope, intercepts))
    const throughProbe: (Point | null)[] = []
    for (const slope of slopes) throughProbe.push(...segment(slope, probeY - slope * probeX), null)
    return {
      kind: 'curves',
      panels: [{ title: (preset ? preset.name : '自定义主部') + ' 的特征线族', xLabel: 'x', yLabel: 'y（波动、热方程中为 t）', yRange: [-window, window], curves: [
        { name: '第一族特征线', points: families[0] ?? [] },
        { name: '第二族特征线', points: families[1] ?? [] },
        { name: '过探针的特征线', points: throughProbe, style: 'dashed' },
        { name: '探针', points: [probe], style: 'markers' },
      ] }],
      readings: [
        { label: '主部系数 (A, B, C)', value: `(${decimal(a)}, ${decimal(b)}, ${decimal(c)})` },
        { label: '判别式 D = B² − AC', value: decimal(discriminant) },
        { label: '类型', value: typeLabels[type] },
        { label: '特征斜率 m₊, m₋', value: slopes.length === 0 ? '无实根' : slopes.map(slope => decimal(slope)).join(', ') },
        { label: '过探针的特征线', value: slopes.length === 0 ? '不存在' : slopes.map(slope => `y − ${decimal(probeY)} = ${decimal(slope)}(x − ${decimal(probeX)})`).join('；') },
      ],
      message: type === 'hyperbolic'
        ? '双曲型有两族实特征线，信息沿特征线传播，解在一点的值只依赖特征三角形内的初始数据。'
        : type === 'parabolic'
          ? '抛物型只有一族特征线。热方程的特征线是 t = 常数，恰好是给初值的直线，因此不能在 t = 0 上同时任意指定 u 与 u_t。'
          : '椭圆型没有实特征线。例如在有界区域内求调和函数，可以给出整个边界上的函数值。',
    }
  },
} satisfies ExperimentDefinition
