import type { CurveOutput, ExperimentDefinition } from '../engines/experiment/types'
import { decimal, sample } from '../engines/math/sampling'
import { besselJ, legendre, positiveBesselZeros } from './special-functions'

// 仅供 0 至 6 次的 Pℓ 使用。这些简单根互相分离，网格能隔开每个根。
export function latitudeZeros(degree: number): number[] {
  const roots: number[] = []
  let left = -1
  for (let i = 1; i <= 128; i++) {
    const right = i / 64 - 1
    const sign = legendre(degree, left)
    const end = legendre(degree, right)
    if (end === 0) roots.push(right)
    if (sign * end < 0) {
      let a = left
      let b = right
      for (let step = 0; step < 40; step++) {
        const mid = (a + b) / 2
        if (sign * legendre(degree, mid) > 0) a = mid
        else b = mid
      }
      roots.push((a + b) / 2)
    }
    left = right
  }
  return roots
}

function profilePlot(geometry: 'sphere' | 'disk', shape: (x: number) => number,
  nodes: number[], position: number): Pick<CurveOutput, 'modeMap' | 'panels'> {
  const sphere = geometry === 'sphere'
  const profile = sample(sphere ? -1 : 0, 1, 320, shape)
  const probe = { x: position, y: shape(position) }
  return {
    modeMap: { geometry, profile, nodes, probe },
    panels: [{
      title: sphere ? '沿南极到北极读球面函数' : '沿膜心到外缘读位移',
      xLabel: sphere ? '相对高度 x = cos θ' : '相对半径 ρ = r/a',
      yLabel: sphere ? 'Pℓ(x)' : 'J₀(j₀,ₙ ρ)',
      yRange: [-1.1, 1.1],
      curves: [
        { name: sphere ? '勒让德多项式' : '径向形状', points: profile },
        { name: '内部零点', points: nodes.map(x => ({ x, y: 0 })), style: 'markers' },
        { name: '探针', points: [probe], style: 'markers' },
      ],
    }],
  }
}

const coordinates = (values: number[]) => values.map(x => decimal(x, 5)).join('，') || '无'

export const sphereLatitudes = {
  id: 'sphere-latitudes', title: '球面纬圈与勒让德多项式',
  description: '从赤道方向看单位球。每条水平线代表一个纬圈，颜色表示该圈上的函数值。',
  observation: '从二次改为三次，观察赤道是否成为零值纬圈。', offline: true,
  parameters: [
    { kind: 'number', id: 'degree', label: '多项式次数 ℓ', initial: 2, min: 0, max: 6, step: 1 },
    { kind: 'number', id: 'height', label: '探针高度 x = cos θ', initial: 0, min: -1, max: 1, step: 0.05 },
  ],
  compute({ degree, height }): CurveOutput {
    if (typeof degree !== 'number' || !Number.isInteger(degree) || degree < 0 || degree > 6
      || typeof height !== 'number' || !(height >= -1 && height <= 1)) {
      throw new RangeError('请选择 0 至 6 的整数次数和 −1 至 1 的高度。')
    }
    const nodes = latitudeZeros(degree)
    const shape = (x: number) => legendre(degree, x)
    return {
      kind: 'curves', ...profilePlot('sphere', shape, nodes, height),
      readings: [
        { label: '角向本征值 ℓ(ℓ+1)', value: String(degree * (degree + 1)) },
        { label: '零值纬圈高度', value: coordinates(nodes) },
        { label: '极角 θ（从北极量起）', value: decimal(Math.acos(height) * 180 / Math.PI, 2) + '°' },
        { label: '探针处 Pℓ(x)', value: decimal(shape(height), 6) },
      ],
      message: degree === 0 ? 'P₀ = 1，球面各处相同，角向本征值为零。'
        : degree % 2 ? '奇次多项式在赤道取零，南北对称位置的函数值互为相反数。'
          : '偶次多项式关于赤道对称。到赤道距离相同的南北两个纬圈，函数值相同。',
    }
  },
} satisfies ExperimentDefinition

// 前四个正零点都在 (0, 12) 内，沿用 §11.2 的级数求值和二分法。
const roots = positiveBesselZeros(0, 12)

export const membraneRings = {
  id: 'membrane-rings', title: '圆膜节点圆与贝塞尔零点',
  description: '俯视边缘固定的圆膜。角阶 m = 0，膜心位移取 1，虚线标出内部静止的圆。',
  observation: '比较前四个径向模态，数出外缘以内的节点圆。', offline: true,
  parameters: [
    { kind: 'number', id: 'mode', label: '径向序号 n', initial: 2, min: 1, max: 4, step: 1 },
    { kind: 'number', id: 'radius', label: '探针半径 ρ = r/a', initial: 0.6, min: 0, max: 1, step: 0.01 },
  ],
  compute({ mode, radius }): CurveOutput {
    if (typeof mode !== 'number' || !Number.isInteger(mode) || mode < 1 || mode > 4
      || typeof radius !== 'number' || !(radius >= 0 && radius <= 1)) {
      throw new RangeError('请选择 1 至 4 的整数序号和 0 至 1 的相对半径。')
    }
    const root = roots[mode - 1]
    const nodes = roots.slice(0, mode - 1).map(x => x / root)
    const shape = (x: number) => besselJ(0, root * x)
    return {
      kind: 'curves', ...profilePlot('disk', shape, nodes, radius),
      readings: [
        { label: '无量纲波数 ka', value: decimal(root, 6) },
        { label: '内部节点圆数', value: String(nodes.length) },
        { label: '节点圆相对半径', value: coordinates(nodes) },
        { label: '探针处相对位移', value: decimal(shape(radius), 6) },
      ],
      message: '外缘取第 ' + mode + ' 个正零点。每个更小的正零点对应一条内部节点圆，圈两侧在同一时刻向相反方向偏移。',
    }
  },
} satisfies ExperimentDefinition
