import Dexie, { type Table } from 'dexie'
import { create } from 'zustand'
import { serializeBackup, type LearningRecord } from './backup'

const db = new Dexie('MathPhysLab') as Dexie & { lessons: Table<LearningRecord, string> }
db.version(1).stores({ lessons: '&key' })

interface LearningState {
  records: Record<string, LearningRecord>
  ready: boolean
  error: string | null
  load: () => Promise<void>
  save: (key: string, changes: Omit<Partial<LearningRecord>, 'key'>) => Promise<boolean>
  exportBackup: () => Promise<string>
  restore: (records: LearningRecord[]) => Promise<void>
}

export const useLearning = create<LearningState>((set, get) => ({
  records: {},
  ready: false,
  error: null,
  async load() {
    if (get().ready) return
    try {
      const records = await db.lessons.toArray()
      set({ records: Object.fromEntries(records.map(record => [record.key, record])), ready: true })
    } catch {
      set({ error: '这个浏览器无法打开本地学习记录。' })
    }
  },
  async save(key, changes) {
    try {
      const record = await db.transaction('rw', db.lessons, async () => {
        const next = { ...await db.lessons.get(key), ...changes, key }
        await db.lessons.put(next)
        return next
      })
      set(state => ({ records: { ...state.records, [key]: record }, error: null }))
      return true
    } catch {
      set({ error: '本地记录保存失败，请检查浏览器的存储设置。' })
      return false
    }
  },
  async exportBackup() {
    return serializeBackup(await db.lessons.toArray())
  },
  async restore(incoming) {
    const updates = await db.transaction('rw', db.lessons, async () => {
      const existing = await db.lessons.bulkGet(incoming.map(record => record.key))
      const merged = incoming.map((record, index) => ({ ...existing[index], ...record }))
      await db.lessons.bulkPut(merged)
      return merged
    })
    set(state => ({
      records: { ...state.records, ...Object.fromEntries(updates.map(record => [record.key, record])) },
      error: null,
    }))
  },
}))
