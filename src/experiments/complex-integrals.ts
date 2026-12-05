import { calculateComplex } from '../engines/math/complex'
import { decimal } from '../engines/math/sampling'
import type { CurveOutput, ExperimentDefinition, Point } from '../engines/experiment/types'

const origin = { x: 0, y: 0 }
const end = { x: 1, y: 1 }
const paths = [
  { name: '直线', points: [origin, end] },
  { name: '先横后竖', points: [origin, { x: 1, y: 0 }, end] },
  { name: '先竖后横', points: [origin, { x: 0, y: 1 }, end] },
]

export function integrateLinearPath(points: Point[], conjugated: boolean): Point {
  return points.slice(1).reduce((sum, endpoint, i) => {
    const start = points[i]
    const middle = { x: (start.x + endpoint.x) / 2, y: (start.y + endpoint.y) / 2 * (conjugated ? -1 : 1) }
    const dz = { x: endpoint.x - start.x, y: endpoint.y - start.y }
    const term = calculateComplex(middle, dz, 'multiply')
    return { x: sum.x + term.x, y: sum.y + term.y }
  }, origin)
}

const complexValue = ({ x, y }: Point) => decimal(x) + (y < 0 ? ' − ' : ' + ') + decimal(Math.abs(y)) + 'i'

export const complexPaths = {
  id: 'complex-paths', title: '复积分路径实验',
  description: '从 0 到 1 + i，比较三条路径的积分。',
  observation: '切换被积函数，比较端点相同时的积分值。', offline: true,
  parameters: [{ kind: 'choice', id: 'integrand', label: '被积函数', initial: 'identity', choices: [
    { value: 'identity', label: 'f(z) = z' },
    { value: 'conjugate', label: 'f(z) = z̄' },
  ] }],
  compute({ integrand }): CurveOutput {
    if (integrand !== 'identity' && integrand !== 'conjugate') throw new RangeError('请选择有效的被积函数。')
    const conjugated = integrand === 'conjugate'
    const curves = paths.map(({ name, points }, index) => ({ name, points, style: index === 2 ? 'dashed' : 'line' } as const))
    return {
      kind: 'curves',
      panels: [{ title: '三条积分路径', xLabel: '实部', yLabel: '虚部', equalAxes: true, curves }],
      readings: paths.map(({ name, points }) => ({ label: name + '积分', value: complexValue(integrateLinearPath(points, conjugated)) })),
      message: conjugated ? '三条路径的虚部积分不同。沿每条线段的被积函数对参数呈一次变化，因此中点公式在此恰好给出准确值。'
        : 'z 的原函数是 z²/2。三条路径的积分都等于原函数在终点与起点的差。',
    }
  },
} satisfies ExperimentDefinition

export function circleIntegral(radius: number, pole: number, orientation: 1 | -1): number | null {
  if (radius === pole) return null
  return radius > pole ? orientation * 2 * Math.PI : 0
}

export const residueContour = {
  id: 'residue-contour', title: '围道积分与留数',
  description: '移动实轴上的极点 a，观察圆周积分怎样跳变。',
  observation: '比较极点在圆内、圆外和圆上的三种情况。', offline: true,
  parameters: [
    { kind: 'number', id: 'radius', label: '圆半径 R', initial: 1, min: 0.5, max: 2.5, step: 0.25 },
    { kind: 'number', id: 'pole', label: '极点位置 a', initial: 0.5, min: 0, max: 3, step: 0.25 },
    { kind: 'choice', id: 'direction', label: '围道方向', initial: 'positive', choices: [
      { value: 'positive', label: '逆时针' }, { value: 'negative', label: '顺时针' },
    ] },
  ],
  compute({ radius, pole, direction }): CurveOutput {
    if (typeof radius !== 'number' || radius < 0.5 || radius > 2.5 || !Number.isFinite(radius)
      || typeof pole !== 'number' || pole < 0 || pole > 3 || !Number.isFinite(pole)
      || (direction !== 'positive' && direction !== 'negative')) throw new RangeError('请在给定范围内设置围道、极点和方向。')
    const sign = direction === 'positive' ? 1 : -1
    const points = Array.from({ length: 129 }, (_, i) => {
      const angle = sign * 2 * Math.PI * i / 128
      return { x: radius * Math.cos(angle), y: radius * Math.sin(angle) }
    })
    const value = circleIntegral(radius, pole, sign)
    const position = pole < radius ? '圆内' : pole > radius ? '圆外' : '圆上'
    return {
      kind: 'curves',
      panels: [{ title: '围道与极点', xLabel: '实部', yLabel: '虚部', equalAxes: true, curves: [
        { name: '圆周 C', points }, { name: '极点 a', points: [{ x: pole, y: 0 }], style: 'markers' },
      ] }],
      readings: [
        { label: '极点位置', value: position },
        { label: '积分 ∮ dz/(z−a)', value: value === null ? '沿此路径未定义' : value === 0 ? '0' : (sign < 0 ? '−' : '') + '2πi' },
      ],
      error: value === null ? '极点在围道上，标准围道积分与留数定理均不适用。' : undefined,
      message: '积分由围道绕极点的圈数决定。半径连续改变时，只要极点没有穿过围道，积分保持不变。',
    }
  },
} satisfies ExperimentDefinition
