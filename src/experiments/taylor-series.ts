import { decimal, sample } from '../engines/math/sampling'
import type { CurveOutput, ExperimentDefinition } from '../engines/experiment/types'

export function exponentialPartial(x: number, order: number): number {
  let term = 1
  let sum = term
  for (let k = 1; k <= order; k++) {
    term *= x / k
    sum += term
  }
  return sum
}

export const taylorSeries = {
  id: 'taylor-series', title: '泰勒级数逼近',
  description: '比较指数函数与在原点展开的有限阶多项式，查阅探针处的实际误差。',
  observation: '提高阶数，比较两条曲线的偏差。', offline: true,
  parameters: [
    { kind: 'number', id: 'order', label: '最高次数 N', initial: 2, min: 0, max: 12, step: 1 },
    { kind: 'number', id: 'probe', label: '探针 x', initial: 1.5, min: -3, max: 3, step: 0.25 },
  ],
  compute({ order, probe }): CurveOutput {
    if (typeof order !== 'number' || !Number.isInteger(order) || order < 0 || order > 12
      || typeof probe !== 'number' || !Number.isFinite(probe) || Math.abs(probe) > 3) {
      throw new RangeError('请选择整数次数 0–12，探针范围为 −3 至 3。')
    }
    const exact = Math.exp(probe)
    const approximation = exponentialPartial(probe, order)
    const bound = Math.exp(Math.max(0, probe)) * Math.abs(probe) ** (order + 1)
      / Array.from({ length: order + 1 }, (_, k) => k + 1).reduce((product, k) => product * k, 1)
    return {
      kind: 'curves',
      panels: [{ title: '指数函数与泰勒多项式', xLabel: 'x', yLabel: '函数值', curves: [
        { name: 'exp(x)', points: sample(-3, 3, 120, Math.exp) },
        { name: 'N 阶部分和', points: sample(-3, 3, 120, x => exponentialPartial(x, order)), style: 'dashed' },
        { name: '探针', points: [{ x: probe, y: approximation }], style: 'markers' },
      ] }],
      readings: [
        { label: '函数值', value: decimal(exact, 8) }, { label: '部分和', value: decimal(approximation, 8) },
        { label: '绝对误差', value: Math.abs(exact - approximation).toExponential(3) },
        { label: '泰勒余项上界', value: bound.toExponential(3) },
      ],
      message: '实验取复指数在实轴上的截面。曲线在展开点相交，高阶部分和在整个固定区间上收敛到指数函数。',
    }
  },
} satisfies ExperimentDefinition
