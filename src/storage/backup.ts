import { z } from 'zod'

const component = '[a-z0-9]+(?:-[a-z0-9]+)*'
const record = z.strictObject({
  key: z.string().regex(new RegExp('^' + component + '/' + component + '/' + component + '$')),
  completed: z.boolean().optional(),
  bookmarked: z.boolean().optional(),
  note: z.string().optional(),
})
const backup = z.strictObject({
  format: z.literal('mathphys-learning'),
  version: z.literal(1),
  records: z.array(record).refine(records => new Set(records.map(({ key }) => key)).size === records.length),
})

export type LearningRecord = z.infer<typeof record>

export function serializeBackup(records: LearningRecord[]): string {
  return JSON.stringify({ format: 'mathphys-learning', version: 1, records }, null, 2)
}

export function parseBackup(source: string): LearningRecord[] {
  try {
    return backup.parse(JSON.parse(source)).records
  } catch {
    throw new Error('无法读取备份。请选择 MathPhys Lab 导出的有效 JSON 文件。')
  }
}
