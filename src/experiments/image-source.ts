import type { ExperimentDefinition } from '../engines/experiment/types'
import { decimal, sample } from '../engines/math/sampling'

export function imagePotential(height: number, rho: number, z: number) {
  return 1 / (4 * Math.PI * Math.hypot(rho, z - height))
}

export function planeFluxDensity(height: number, rho: number) {
  return height / (4 * Math.PI * Math.hypot(rho, height) ** 3)
}

export function diskFlux(height: number, radius: number) {
  return 1 - height / Math.hypot(radius, height)
}

const diskRadius = 3

export const imageSource: ExperimentDefinition = {
  id: 'image-source',
  title: '镜像源怎样满足平面边界',
  description: '比较同号与异号镜像。势图沿固定横向距离 ρ 观察，通量图沿平面上距源点投影的距离 ρ 观察。',
  observation: '切换边界类型，比较在 z = 0 相消的量。再降低源高 h，观察接地平面的通量怎样向源点投影集中。',
  offline: true,
  parameters: [
    { kind: 'choice', id: 'boundary', label: '平面边界条件', initial: 'dirichlet', choices: [
      { value: 'dirichlet', label: 'Dirichlet · 异号像源' },
      { value: 'neumann', label: 'Neumann · 同号像源' },
    ] },
    { kind: 'number', id: 'height', label: '源高 h（长度单位）', initial: 1, min: 0.25, max: 2, step: 0.05 },
    { kind: 'number', id: 'rho', label: '横向探针 ρ（长度单位）', initial: 0.75, min: 0.25, max: diskRadius, step: 0.05 },
  ],
  compute(values) {
    const height = Number(values.height)
    const rho = Number(values.rho)
    const sign = values.boundary === 'dirichlet' ? -1 : 1
    const real = (z: number) => imagePotential(height, rho, z)
    const image = (z: number) => sign * imagePotential(-height, rho, z)
    const flux = (distance: number) => planeFluxDensity(height, distance)
    const totalFlux = (distance: number) => (1 - sign) * flux(distance)
    return {
      kind: 'curves',
      panels: [
        { title: '垂直于边界的势剖面', xLabel: '高度 z', yLabel: '势 G', curves: [
          { name: '真实源贡献', points: sample(0, 4, 200, real), style: 'dashed' },
          { name: '镜像源贡献', points: sample(0, 4, 200, image), style: 'dashed' },
          { name: '合成势', points: sample(0, 4, 200, z => real(z) + image(z)) },
        ] },
        { title: '平面上的通量相加', xLabel: '横向距离 ρ', yLabel: '外向通量密度 −∂ₙG', curves: [
          { name: '真实源贡献', points: sample(0, diskRadius, 150, flux), style: 'dashed' },
          { name: '镜像源贡献', points: sample(0, diskRadius, 150, r => -sign * flux(r)), style: 'dashed' },
          { name: '合成通量密度', points: sample(0, diskRadius, 150, totalFlux) },
          { name: '边界探针', points: [{ x: rho, y: totalFlux(rho) }], style: 'markers' },
        ] },
      ],
      readings: [
        { label: '探针处边界势 G(ρ, 0)', value: decimal(real(0) + image(0)) },
        { label: '探针处外法向导数 ∂ₙG', value: decimal(-totalFlux(rho)) },
        { label: '半径 3 的圆盘外向通量', value: decimal(sign < 0 ? diskFlux(height, diskRadius) : 0) },
        { label: '整个平面的外向通量', value: sign < 0 ? '1' : '0' },
      ],
      message: '',
    }
  },
}
