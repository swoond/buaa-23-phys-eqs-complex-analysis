import Dexie, { type Table } from 'dexie'
import { create } from 'zustand'
import { courses, type Course } from '../engines/content/catalog'
import { validateCoursePack, type CoursePack } from '../engines/content/course-pack'

const db = new Dexie('MathPhysCourses') as Dexie & { packs: Table<CoursePack, string> }
db.version(1).stores({ packs: '&id' })

interface SavedCourses {
  courses: Course[]
  ready: boolean
  load: () => Promise<void>
  add: (pack: CoursePack) => Promise<Course>
}

export const useCourses = create<SavedCourses>(set => ({
  courses,
  ready: false,
  async load() {
    try {
      const saved = await db.packs.toArray()
      const imported = saved.map(pack => validateCoursePack(pack).course)
      set({ courses: [...courses, ...imported], ready: true })
    } catch {
      set({ ready: true })
    }
  },
  async add(input) {
    const { pack, course } = validateCoursePack(input)
    await db.transaction('rw', db.packs, async () => {
      if (courses.some(candidate => candidate.id === pack.id) || await db.packs.get(pack.id)) {
        throw new Error('这个课程 ID 已存在。')
      }
      await db.packs.add(pack)
    })
    set(state => ({ courses: [...state.courses, course] }))
    return course
  },
}))
