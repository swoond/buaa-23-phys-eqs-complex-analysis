import { describe, expect, it } from 'vitest'
import { calculateComplex, polar } from '../../src/engines/math/complex'
import { complexPlane } from '../../src/experiments/complex-plane'
import { defaultValues } from '../../src/engines/experiment/registry'

describe('复数运算及复平面', () => {
  const z = { x: 2, y: 1 }
  const w = { x: 1, y: 2 }

  it('以正确分量构造加法、减法、乘法与共轭', () => {
    expect(calculateComplex(z, w, 'add')).toEqual({ x: 3, y: 3 })
    expect(calculateComplex(z, w, 'subtract')).toEqual({ x: 1, y: -1 })
    expect(calculateComplex(z, w, 'multiply')).toEqual({ x: 0, y: 5 })
    expect(calculateComplex(z, w, 'conjugate')).toEqual({ x: 2, y: -1 })
  })

  it('用已知分式核对除法及零除数', () => {
    const result = calculateComplex({ x: 3, y: 1 }, { x: 1, y: -2 }, 'divide')
    expect(result.x).toBeCloseTo(1 / 5, 12)
    expect(result.y).toBeCloseTo(7 / 5, 12)
    expect(() => calculateComplex(z, { x: 0, y: 0 }, 'divide')).toThrow('商无定义')
  })

  it('核对第三象限、主幅角区间端点和原点', () => {
    expect(polar({ x: -Math.sqrt(3), y: -1 })).toEqual({
      modulus: expect.closeTo(2, 12), angle: expect.closeTo(-5 * Math.PI / 6, 12),
    })
    expect(polar({ x: -1, y: -0 }).angle).toBe(Math.PI)
    expect(polar({ x: 0, y: 0 })).toEqual({ modulus: 0, angle: null })
  })

  it('乘以 i 时旋转四分之一圈且保持模', () => {
    const rotated = calculateComplex(z, { x: 0, y: 1 }, 'multiply')
    expect(rotated).toEqual({ x: -1, y: 2 })
    expect(polar(rotated).modulus).toBeCloseTo(polar(z).modulus, 12)
    expect(polar(rotated).angle! - polar(z).angle!).toBeCloseTo(Math.PI / 2, 12)
  })

  it('在零除数时保留输入向量但不给出商', () => {
    const output = complexPlane.compute({ ...defaultValues(complexPlane), wx: 0, wy: 0, operation: 'divide' })
    expect(output.error).toContain('商无定义')
    expect(output.metrics.map(row => row.id)).toEqual(['z', 'w'])
    expect(() => complexPlane.compute({ ...defaultValues(complexPlane), zx: 5 })).toThrow('−4 至 4')
  })
})
