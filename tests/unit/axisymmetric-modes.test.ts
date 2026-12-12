import { describe, expect, it } from 'vitest'
import { latitudeZeros, membraneRings, sphereLatitudes } from '../../src/experiments/axisymmetric-modes'
import { besselJ, legendre } from '../../src/experiments/special-functions'
import { sample, trapezoid } from '../../src/engines/math/sampling'

describe('§9.4–§9.5 带权正交与轴对称模态', () => {
  it('勒让德多项式的次数等于内部零点数，奇次零点含赤道', () => {
    for (let degree = 0; degree <= 6; degree++) {
      const nodes = latitudeZeros(degree)
      expect(nodes).toHaveLength(degree)
      expect(nodes.includes(0)).toBe(degree % 2 === 1)
      for (const x of nodes) expect(legendre(degree, x)).toBeCloseTo(0, 11)
    }
    expect(latitudeZeros(2)[1]).toBeCloseTo(1 / Math.sqrt(3), 12)
    expect(sphereLatitudes.compute({ degree: 2, height: 0 }).modeMap?.probe.y).toBe(-0.5)
  })

  it('第 n 个轴对称圆膜振型有 n−1 个内部节点，外缘为零', () => {
    for (let mode = 1; mode <= 4; mode++) {
      const map = membraneRings.compute({ mode, radius: 1 }).modeMap!
      expect(map.nodes).toHaveLength(mode - 1)
      expect(map.probe.y).toBeCloseTo(0, 9)
      expect(map.profile[0].y).toBe(1)
    }
    const second = membraneRings.compute({ mode: 2, radius: 0.5 }).modeMap!
    expect(second.nodes[0]).toBeCloseTo(2.4048255577 / 5.5200781103, 10)
    expect(second.probe.y).toBeLessThan(0)
  })

  it('圆膜径向正交需要权 r，范数平方与解析式一致', () => {
    const first = (r: number) => besselJ(0, 2.404825557695773 * r)
    const second = (r: number) => besselJ(0, 5.520078110286311 * r)
    const integral = (f: (r: number) => number) => trapezoid(sample(0, 1, 4096, f))
    expect(integral(r => r * first(r) * second(r))).toBeCloseTo(0, 7)
    expect(integral(r => first(r) * second(r))).toBeGreaterThan(0.1)
    expect(integral(r => r * first(r) ** 2)).toBeCloseTo(besselJ(1, 2.404825557695773) ** 2 / 2, 7)
  })

  it('拒绝非整数序号和超出定义域的探针', () => {
    expect(() => sphereLatitudes.compute({ degree: 2.5, height: 0 })).toThrow(RangeError)
    expect(() => sphereLatitudes.compute({ degree: 1, height: 1.01 })).toThrow(RangeError)
    expect(() => membraneRings.compute({ mode: 0, radius: 0 })).toThrow(RangeError)
    expect(() => membraneRings.compute({ mode: 1, radius: NaN })).toThrow(RangeError)
  })
})
