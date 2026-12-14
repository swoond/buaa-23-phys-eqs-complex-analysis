import type { ExperimentDefinition } from '../engines/experiment/types'
import { decimal, sample } from '../engines/math/sampling'

export function greenKernel(x: number, source: number) {
  return Math.min(x, source) * (1 - Math.max(x, source))
}

export function greenSeries(x: number, source: number, terms: number) {
  let sum = 0
  for (let n = 1; n <= terms; n++) {
    const k = n * Math.PI
    sum += 2 * Math.sin(k * source) * Math.sin(k * x) / (k * k)
  }
  return sum
}

// 两个方向的截面都是折线。显式给出顶点，避免网格采样削低峰值。
function triangle(position: number) {
  return [{ x: 0, y: 0 }, { x: position, y: greenKernel(position, position) }, { x: 1, y: 0 }]
}

const maxTerms = 40
export const intervalGreen: ExperimentDefinition = {
  id: 'interval-green',
  title: '同一个格林函数的两种读法',
  description: '单位杆两端零温。上图看一只加热器怎样影响整根杆，下图看各处加热对同一支温度计的影响。',
  observation: '比较两幅图的标记高度。阴影面积对应 f = 1，移动单个点源不会改变这个面积。',
  offline: true,
  parameters: [
    { kind: 'number', id: 'source', label: '源点 ξ（杆长比）', initial: 0.5, min: 0.05, max: 0.95, step: 0.01 },
    { kind: 'number', id: 'probe', label: '测温点 x（杆长比）', initial: 0.5, min: 0.05, max: 0.95, step: 0.01 },
    { kind: 'number', id: 'terms', label: '正弦级数项数 N', initial: 1, min: 1, max: maxTerms, step: 1 },
  ],
  compute(values) {
    const source = Number(values.source)
    const x = Number(values.probe)
    const terms = Number(values.terms)
    if (![source, x].every(p => p >= 0.05 && p <= 0.95) || !Number.isInteger(terms) || terms < 1 || terms > maxTerms) {
      throw new RangeError('位置应在 0.05 到 0.95 之间，项数应为 1 到 40 的整数。')
    }
    const exact = greenKernel(x, source)
    const partial = greenSeries(x, source, terms)
    return {
      kind: 'curves',
      panels: [
        { title: '固定源点 ξ，沿杆观察温度', xLabel: '测温点 x', yLabel: '温升', yRange: [-0.01, 0.27], curves: [
          { name: '分段解', points: triangle(source) },
          { name: '前 N 项', points: sample(0, 1, 400, p => greenSeries(p, source, terms)), style: 'dashed' },
          { name: '测温点', points: [{ x, y: exact }], style: 'markers' },
        ] },
        { title: '固定测温点 x，比较不同源点的贡献', xLabel: '源点 ξ', yLabel: '单位源温升', yRange: [-0.01, 0.27], curves: [
          { name: '各处的响应权重', points: triangle(x), fillToZero: true },
          { name: '当前源点', points: [{ x: source, y: exact }], style: 'markers' },
        ] },
      ],
      readings: [
        { label: '点源温升 G(x, ξ)', value: decimal(exact, 6) },
        { label: '前 N 项的温升', value: decimal(partial, 6) },
        { label: '测温点绝对误差', value: decimal(Math.abs(exact - partial), 6) },
        { label: '左右斜率（分段解）', value: decimal(1 - source) + '，' + decimal(-source) },
        { label: '均匀源温升（阴影面积）', value: decimal(x * (1 - x) / 2, 6) },
      ],
      message: source === 0.5 && terms % 2 === 0
        ? '中点是所有偶数模态的节点。当前最后一项处处为零，减掉这一项也不会改变结果。'
        : '',
    }
  },
}
