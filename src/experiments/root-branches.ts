import type { ExperimentDefinition } from '../engines/experiment/types'
import { decimal, sample } from '../engines/math/sampling'

function unitPoint(turns: number) {
  const angle = 2 * Math.PI * (turns % 1)
  return { x: Math.cos(angle), y: Math.sin(angle) }
}

export function rootBranchState(degree: number, turns: number) {
  const fraction = turns % 1
  const principal = fraction === 0.5
    ? null
    : unitPoint((fraction > 0.5 ? fraction - 1 : fraction) / degree)
  return {
    input: unitPoint(turns),
    tracked: unitPoint(turns / degree),
    principal,
    otherRoots: Array.from({ length: degree - 1 }, (_, k) => unitPoint((turns + k + 1) / degree)),
  }
}

function arc(turns: number) {
  return sample(0, turns, Math.max(1, Math.ceil(160 * turns)), t => t).map(({ x }) => unitPoint(x))
}

const coordinates = ({ x, y }: { x: number; y: number }) => '(' + decimal(x) + ', ' + decimal(y) + ')'

export const rootBranches: ExperimentDefinition = {
  id: 'root-branches',
  title: '绕支点跟踪复数的根',
  description: '让 z 从 1 出发沿单位圆逆时针转动，在根的平面内从 w = 1 连续跟踪 wⁿ = z 的一根。',
  observation: '将圈数调至 0.49、0.50、0.51，比对连续跟踪的根与主根。再试一整圈和 n 整圈，比较输入与跟踪根各自何时回到 1。',
  offline: true,
  parameters: [
    { kind: 'number', id: 'degree', label: '根的阶数 n', initial: 2, min: 2, max: 5, step: 1 },
    { kind: 'number', id: 'turns', label: '输入圈数（圈）', initial: 0.75, min: 0, max: 5, step: 0.01 },
  ],
  compute(values) {
    const degree = Number(values.degree)
    const turns = Number(values.turns)
    const { input, tracked, principal, otherRoots } = rootBranchState(degree, turns)
    return {
      kind: 'curves',
      panels: [
        { title: '输入平面 · z', xLabel: 'Re z', yLabel: 'Im z', equalAxes: true, yRange: [-1.2, 1.2], curves: [
          { name: '单位圆', points: arc(1), style: 'dashed' },
          { name: '已经过的轨迹', points: arc(Math.min(turns, 1)) },
          { name: '主分支割线', points: [{ x: -1.2, y: 0 }, { x: 0, y: 0 }], style: 'dashed' },
          { name: '当前输入', points: [input], style: 'markers' },
        ] },
        { title: '根的平面 · w', xLabel: 'Re w', yLabel: 'Im w', equalAxes: true, yRange: [-1.2, 1.2], curves: [
          { name: '单位圆', points: arc(1), style: 'dashed' },
          { name: '连续跟踪的轨迹', points: arc(Math.min(turns / degree, 1)) },
          { name: '其他候选根', points: otherRoots, style: 'markers' },
          { name: '当前跟踪根', points: [tracked], style: 'markers' },
        ] },
      ],
      readings: [
        { label: '当前输入 z（实部，虚部）', value: coordinates(input) },
        { label: '连续跟踪的根', value: coordinates(tracked) },
        { label: '主根', value: principal ? coordinates(principal) : '落在负实轴割线上，本节采用的主分支无定义' },
        { label: '跟踪根已转过', value: decimal(turns / degree) + ' 圈' },
      ],
      message: '',
    }
  },
}
