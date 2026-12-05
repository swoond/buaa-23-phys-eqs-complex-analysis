import { add, complex, conj, divide, multiply, subtract, type Complex } from 'mathjs'
import type { Point } from '../experiment/types'

export const operations = ['add', 'subtract', 'multiply', 'divide', 'conjugate'] as const
export type Operation = typeof operations[number]

export function polar({ x, y }: Point) {
  const modulus = Math.hypot(x, y)
  const theta = Math.atan2(y, x)
  return { modulus, angle: modulus === 0 ? null : theta === -Math.PI ? Math.PI : theta }
}

export function calculateComplex(z: Point, w: Point, operation: Operation): Point {
  if (![z.x, z.y, w.x, w.y].every(Number.isFinite)) throw new RangeError('请输入有限的坐标。')
  if (operation === 'divide' && w.x === 0 && w.y === 0) throw new RangeError('除数 w 为 0，商无定义。')
  const a = complex(z.x, z.y)
  const b = complex(w.x, w.y)
  const result = {
    add: () => add(a, b),
    subtract: () => subtract(a, b),
    multiply: () => multiply(a, b),
    divide: () => divide(a, b),
    conjugate: () => conj(a),
  }[operation]() as Complex
  return { x: result.re, y: result.im }
}
