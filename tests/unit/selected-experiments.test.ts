import { describe, expect, it } from 'vitest'
import { sample, trapezoid } from '../../src/engines/math/sampling'
import { gaussianHeat, gaussianHeatSpectrum } from '../../src/experiments/heat-fourier'
import { diskFlux, imagePotential, planeFluxDensity } from '../../src/experiments/image-source'
import { laurentPartial, laurentRelativeError } from '../../src/experiments/laurent-annulus'
import { rootBranchState } from '../../src/experiments/root-branches'

describe('新增教材实验的解析基准', () => {
  it('连续跟踪的根经 n 圈回到原值，主根在割线两侧切换', () => {
    for (const degree of [2, 3, 4, 5]) {
      const one = rootBranchState(degree, 1)
      expect(one.input).toEqual({ x: 1, y: 0 })
      expect(one.principal).toEqual(one.input)
      expect(one.tracked).not.toEqual(one.input)
      expect(rootBranchState(degree, degree).tracked).toEqual(one.input)
      const state = rootBranchState(degree, 0.75)
      for (const w of [state.tracked, ...state.otherRoots]) {
        const angle = degree * Math.atan2(w.y, w.x)
        expect(Math.cos(angle)).toBeCloseTo(state.input.x, 12)
        expect(Math.sin(angle)).toBeCloseTo(state.input.y, 12)
      }
    }
    const before = rootBranchState(2, 0.49)
    const after = rootBranchState(2, 0.51)
    expect(before.principal?.y).toBeGreaterThan(0.99)
    expect(after.principal?.y).toBeLessThan(-0.99)
    expect(after.tracked.y).toBeGreaterThan(0.99)
    expect(rootBranchState(2, 0.5).principal).toBeNull()
    expect(rootBranchState(3, 2.5).principal).toBeNull()
  })

  it('两种部分和的相对误差符合几何余项并随收敛域切换', () => {
    for (const radius of [0.5, 0.95, 1.05, 2]) {
      const exact = 1 / (1 - radius)
      for (const expansion of ['inner', 'outer'] as const) {
        const approximation = laurentPartial(radius, 6, expansion)
        expect(laurentRelativeError(radius, 6, expansion)).toBeCloseTo(Math.abs(approximation / exact - 1), 12)
      }
      const convergent = radius < 1 ? 'inner' : 'outer'
      const divergent = radius < 1 ? 'outer' : 'inner'
      expect(laurentRelativeError(radius, 12, convergent)).toBeLessThan(laurentRelativeError(radius, 6, convergent)!)
      expect(laurentRelativeError(radius, 12, divergent)).toBeGreaterThan(laurentRelativeError(radius, 6, divergent)!)
    }
    expect(laurentRelativeError(1, 6, 'inner')).toBeNull()
    expect(laurentRelativeError(1, 6, 'outer')).toBeNull()
  })

  it('异号像源抵消边界势，同号像源抵消法向导数', () => {
    const height = 0.75
    const rho = 0.4
    const real = (z: number) => imagePotential(height, rho, z)
    const image = (z: number) => imagePotential(-height, rho, z)
    const step = 1e-5
    const slope = (sign: number) => {
      const potential = (z: number) => real(z) + sign * image(z)
      return (potential(step) - potential(-step)) / (2 * step)
    }
    expect(real(0) - image(0)).toBe(0)
    expect(real(0) + image(0)).toBeGreaterThan(0)
    expect(slope(-1)).toBeCloseTo(2 * planeFluxDensity(height, rho), 9)
    expect(slope(1)).toBeCloseTo(0, 12)
  })

  it('通量密度按径向积分后给出圆盘通量，随圆盘扩大趋于一', () => {
    const height = 0.75
    const radius = 3
    const radial = sample(0, radius, 10_000, rho => 4 * Math.PI * rho * planeFluxDensity(height, rho))
    expect(trapezoid(radial)).toBeCloseTo(diskFlux(height, radius), 7)
    expect(diskFlux(height, 1e5)).toBeCloseTo(1, 4)
    expect(diskFlux(0.25, radius)).toBeGreaterThan(diskFlux(2, radius))
  })

  it('高斯热解保留总积分，傅里叶分量按热乘子衰减', () => {
    expect(gaussianHeat(1.25, 0)).toBeCloseTo(Math.exp(-(1.25 ** 2)), 12)
    for (const diffusionTime of [0, 0.3, 3]) {
      const x = 1.25
      const omega = 1.4
      const u = sample(-20, 20, 4_000, p => gaussianHeat(p, diffusionTime))
      const cosineProjection = trapezoid(u.map(point => ({ ...point, y: point.y * Math.cos(omega * point.x) })))
      expect(trapezoid(u)).toBeCloseTo(gaussianHeatSpectrum(0, diffusionTime), 12)
      expect(cosineProjection).toBeCloseTo(gaussianHeatSpectrum(omega, diffusionTime), 12)
      expect(gaussianHeatSpectrum(omega, diffusionTime) / gaussianHeatSpectrum(omega, 0))
        .toBeCloseTo(Math.exp(-(omega ** 2) * diffusionTime), 12)
      if (diffusionTime > 0) {
        const step = 1e-4
        const dt = (gaussianHeat(x, diffusionTime + step) - gaussianHeat(x, diffusionTime - step)) / (2 * step)
        const dxx = (gaussianHeat(x + step, diffusionTime) - 2 * gaussianHeat(x, diffusionTime)
          + gaussianHeat(x - step, diffusionTime)) / step ** 2
        expect(dt).toBeCloseTo(dxx, 6)
      }
    }
  })
})
