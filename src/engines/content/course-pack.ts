import { z } from 'zod'
import { experiments } from '../experiment/registry'
import { loadCourse, sectionsOf, type Course } from './catalog'

const slug = '[a-z0-9]+(?:-[a-z0-9]+)*'
const filePath = new RegExp('^(?:course\\.yaml|' + slug + '/(?:chapter\\.yaml|' + slug + '/(?:metadata\\.yaml|lesson\\.md)))$')
const schema = z.strictObject({
  format: z.literal('mathphys-course'),
  version: z.literal(1),
  id: z.string().regex(new RegExp('^' + slug + '$')),
  files: z.record(z.string().regex(filePath), z.string()),
})

export type CoursePack = z.infer<typeof schema>

export function validateCoursePack(input: unknown): { pack: CoursePack; course: Course } {
  const result = schema.safeParse(input)
  if (!result.success) throw new Error('课程包格式、版本或文件路径无效。')
  const pack = result.data
  const prefix = 'local/' + pack.id + '/'
  const files = Object.fromEntries(Object.entries(pack.files).map(([name, value]) => [prefix + name, value]))
  const course = loadCourse(files, prefix + 'course.yaml')
  for (const section of sectionsOf(course)) {
    const embedded = Array.from(section.markdown.matchAll(/^::experiment\{#([^}]+)\}$/gm), match => match[1])
    if (embedded.some(id => !section.experiments.includes(id) || !experiments.has(id))
      || section.experiments.some(id => !experiments.has(id))) {
      throw new Error('课程包引用了未声明或本机不支持的实验。')
    }
  }
  return { pack, course }
}

export function parseCoursePack(text: string) {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('无法读取课程包 JSON。')
  }
  return validateCoursePack(data)
}
