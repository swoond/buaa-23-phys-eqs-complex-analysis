import type { ExperimentDefinition } from '../engines/experiment/types'
import { sample } from '../engines/math/sampling'

type Expansion = 'inner' | 'outer'

export function laurentPartial(radius: number, terms: number, expansion: Expansion) {
  const ratio = expansion === 'inner' ? radius : 1 / radius
  let term = expansion === 'inner' ? 1 : -ratio
  let sum = 0
  for (let n = 0; n < terms; n++) {
    sum += term
    term *= ratio
  }
  return sum
}

export function laurentRelativeError(radius: number, terms: number, expansion: Expansion) {
  if (radius === 1) return null
  return (expansion === 'inner' ? radius : 1 / radius) ** terms
}

const minRadius = 0.2
const maxRadius = 2.5

export const laurentAnnulus: ExperimentDefinition = {
  id: 'laurent-annulus',
  title: '极点两侧的洛朗展开',
  description: '比较 1/(1−z) 的两种展开。探针取 z = r，图上显示同一半径圆周上的相对截断误差。',
  observation: '先在 r = 0.50 或 2.00 增加项数，再试 r = 0.95 或 1.05。越靠近极点所在圆周，有效展开所需的项数越多。',
  offline: true,
  parameters: [
    { kind: 'number', id: 'radius', label: '探针半径 r', initial: 0.8, min: minRadius, max: maxRadius, step: 0.05 },
    { kind: 'number', id: 'terms', label: '保留项数 N', initial: 6, min: 1, max: 24, step: 1 },
  ],
  compute(values) {
    const radius = Number(values.radius)
    const terms = Number(values.terms)
    // 用几何余项的对数直接作图，避免从近似相等的数值相减。
    const logError = (r: number) => terms * Math.log10(r)
    const errorCurve = (sign: number) => [
      ...sample(minRadius, 1, 80, r => sign * logError(r)).slice(0, -1),
      null,
      ...sample(1, maxRadius, 150, r => sign * logError(r)).slice(1),
    ]
    const pole = radius === 1
    const displayError = (expansion: Expansion) => laurentRelativeError(radius, terms, expansion)?.toExponential(2) ?? '无定义'
    return {
      kind: 'curves',
      panels: [
        { title: '两种截断公式的相对误差', xLabel: '半径 r', yLabel: 'log₁₀（相对误差）', curves: [
          { name: '非负幂展开（收敛于 r < 1）', points: errorCurve(1) },
          { name: '负幂展开（收敛于 r > 1）', points: errorCurve(-1) },
          { name: '收敛边界 r = 1', style: 'dashed', points: [
            { x: 1, y: logError(minRadius) }, { x: 1, y: -logError(minRadius) },
          ] },
          { name: '探针误差', style: 'markers', points: pole ? [] : [
            { x: radius, y: logError(radius) }, { x: radius, y: -logError(radius) },
          ] },
        ] },
      ],
      readings: [
        { label: '探针所在位置', value: pole ? '极点 z = 1' : radius < 1 ? '内域按非负幂展开' : '外域按负幂展开' },
        { label: '函数值 f(r)', value: pole ? '无定义' : (1 / (1 - radius)).toPrecision(5) },
        { label: '非负幂部分和', value: laurentPartial(radius, terms, 'inner').toPrecision(5) },
        { label: '负幂部分和', value: laurentPartial(radius, terms, 'outer').toPrecision(5) },
        { label: '非负幂相对误差', value: displayError('inner') },
        { label: '负幂相对误差', value: displayError('outer') },
      ],
      message: pole
        ? '探针在 z = 1，函数有极点，两种展开也都在 r = 1 的圆周上发散。有限项部分和仍可计算。'
        : '',
    }
  },
}
