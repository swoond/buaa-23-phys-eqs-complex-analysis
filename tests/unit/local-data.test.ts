import { describe, expect, it } from 'vitest'
import { parseBackup, serializeBackup } from '../../src/storage/backup'
import { parseCoursePack } from '../../src/engines/content/course-pack'
import { sectionsOf } from '../../src/engines/content/catalog'
import { localCourse } from '../fixtures/local-course'

describe('学习数据文件', () => {
  it('无损保留汉字、空笔记和未完成标记', () => {
    const records = [
      { key: 'mathphys/chapter-one/lesson-one', completed: false, bookmarked: true, note: '相位差 π' },
      { key: 'mathphys/chapter-one/lesson-two', note: '' },
    ]
    expect(parseBackup(serializeBackup(records))).toEqual(records)
  })
  it('拒绝错误版本、重复键和损坏数据', () => {
    const record = { key: 'mathphys/chapter-one/lesson-one' }
    expect(() => parseBackup(serializeBackup([record, record]))).toThrow('无法读取备份')
    expect(() => parseBackup(serializeBackup([record]).replace('"version": 1', '"version": 2'))).toThrow('无法读取备份')
    expect(() => parseBackup('{')).toThrow('无法读取备份')
  })
  it('从可移植文件构建独立课程，并拒绝越界路径及未注册实验', () => {
    const { course } = parseCoursePack(JSON.stringify(localCourse))
    expect(course.title).toBe('本地测试课程')
    expect(sectionsOf(course)[0].key).toBe('local-demo/first/lesson')
    expect(() => parseCoursePack(JSON.stringify({ ...localCourse, files: { ...localCourse.files, '../escape.md': 'test' } })))
      .toThrow('文件路径无效')
    expect(() => parseCoursePack(JSON.stringify({
      ...localCourse, files: { ...localCourse.files, 'first/lesson/lesson.md': '## 课程内容\n\n::experiment{#unknown}\n' },
    }))).toThrow('本机不支持的实验')
  })
})
