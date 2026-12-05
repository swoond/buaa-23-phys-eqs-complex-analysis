import { parse } from 'yaml'
import { z } from 'zod'

const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
const title = z.string().trim().min(1)
const number = z.number().int().positive()
const courseSchema = z.object({
  id, title, language: z.literal('zh-CN'),
  parts: z.array(z.object({ id, title, chapters: z.array(id).min(1) })).min(1),
})
const chapterSchema = z.object({ id, title, number, important: z.boolean().optional(), sections: z.array(id).min(1) })
const sectionSchema = z.object({
  id, title, number,
  important: z.boolean().optional(),
  status: z.enum(['planned', 'available']),
  estimatedMinutes: number.optional(),
  keywords: z.array(title).default([]),
  experiments: z.array(id).default([]),
})

export type Section = z.infer<typeof sectionSchema> & {
  key: string
  label: string
  markdown: string
  headings: string[]
}
export type Chapter = Omit<z.infer<typeof chapterSchema>, 'sections'> & { sections: Section[] }
export type Part = { id: string; title: string; chapters: Chapter[] }
export type Course = Omit<z.infer<typeof courseSchema>, 'parts'> & { parts: Part[] }

const source = import.meta.glob<string>('../../../content/courses/**/*.{yaml,md}', {
  eager: true, query: '?raw', import: 'default',
})

function read<T>(source: Record<string, string>, path: string, schema: z.ZodType<T>): T {
  const raw = source[path]
  if (!raw) throw new Error('缺少课程文件 ' + path)
  const result = schema.safeParse(parse(raw))
  if (!result.success) throw new Error(path + '\n' + result.error.message)
  return result.data
}

function unique(values: string[], context: string) {
  if (new Set(values).size !== values.length) throw new Error('重复的课程条目 ' + context)
}

export function loadCourse(source: Record<string, string>, path: string): Course {
  const base = path.slice(0, -'/course.yaml'.length)
  const course = read(source, path, courseSchema)
  if (!base.endsWith('/' + course.id)) throw new Error('课程 ID 与目录不一致 ' + path)
  unique(course.parts.map(part => part.id), path)
  unique(course.parts.flatMap(part => part.chapters), path)
  const parts = course.parts.map(part => ({
    ...part,
    chapters: part.chapters.map(chapterId => {
      const chapterPath = base + '/' + chapterId
      const chapter = read(source, chapterPath + '/chapter.yaml', chapterSchema)
      if (chapter.id !== chapterId) throw new Error('章节 ID 与目录不一致 ' + chapterPath)
      unique(chapter.sections, chapterPath)
      return {
        ...chapter,
        sections: chapter.sections.map(sectionId => {
          const sectionPath = chapterPath + '/' + sectionId
          const section = read(source, sectionPath + '/metadata.yaml', sectionSchema)
          if (section.id !== sectionId) throw new Error('小节 ID 与目录不一致 ' + sectionPath)
          const markdown = source[sectionPath + '/lesson.md'] ?? ''
          const headings = Array.from(markdown.matchAll(/^## (.+)$/gm), match => match[1].trim())
          unique(headings.map(headingId), sectionPath)
          if (section.status === 'available' && (!markdown.trim() || headings.length === 0)) {
            throw new Error('可阅读小节缺少正文或标题 ' + sectionPath)
          }
          return {
            ...section,
            key: [course.id, chapter.id, sectionId].join('/'),
            label: chapter.number + '.' + section.number,
            markdown,
            headings,
          }
        }),
      }
    }),
  }))
  return { ...course, parts }
}

export const courses = Object.keys(source).filter(path => path.endsWith('/course.yaml')).map(path => loadCourse(source, path))
export const defaultCourse = courses[0]
export const chaptersOf = (course: Course) => course.parts.flatMap(part => part.chapters)
export const sectionsOf = (course: Course) => chaptersOf(course).flatMap(chapter => chapter.sections)
export const defaultSection = sectionsOf(defaultCourse).find(section => section.status === 'available')!
export const sectionPath = (section: Section) => '/learn/' + section.key
export function headingId(heading: string): string {
  return 'topic-' + heading.trim().replace(/\s+/g, '-')
}

const searchIndex = new WeakMap<Course, { section: Section; lines: string[]; haystack: string }[]>()
const normalize = (value: string) => value.normalize('NFKC').toLowerCase()

export function searchCourse(course: Course, query: string) {
  const tokens = normalize(query).trim().split(/\s+/).filter(Boolean)
  if (tokens.length === 0) return []
  let entries = searchIndex.get(course)
  if (!entries) {
    entries = sectionsOf(course).map(section => {
      const lines = section.markdown.split('\n').filter(line => line.trim().length > 3)
      return { section, lines, haystack: normalize([section.label, section.title, ...section.keywords, ...lines].join(' ')) }
    })
    searchIndex.set(course, entries)
  }
  return entries.flatMap(({ section, lines, haystack }) => {
    if (!tokens.every(token => haystack.includes(token))) return []
    const line = lines.find(value => tokens.some(token => normalize(value).includes(token)))
    return [{ section, excerpt: line?.replace(/^#+\s*/, '').slice(0, 90) ?? '' }]
  })
}
