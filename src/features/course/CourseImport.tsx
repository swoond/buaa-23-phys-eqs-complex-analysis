import { useState, type ChangeEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { parseCoursePack, type CoursePack } from '../../engines/content/course-pack'
import { sectionsOf } from '../../engines/content/catalog'
import { useCourses } from '../../storage/courses'

export function CourseImport() {
  const { ready, add } = useCourses()
  const [file, setFile] = useState<{ title: string; count: number; pack: CoursePack } | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  async function read(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0]
    event.target.value = ''
    if (!selected) return
    setBusy(true)
    setError('')
    setFile(null)
    try {
      const { pack, course } = parseCoursePack(await selected.text())
      setFile({ title: course.title, count: sectionsOf(course).length, pack })
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : '无法读取课程包。')
    } finally {
      setBusy(false)
    }
  }

  async function apply() {
    if (!file) return
    setBusy(true)
    setError('')
    try {
      const course = await add(file.pack)
      setFile(null)
      navigate('/course/' + course.id)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : '本机无法保存该课程。')
    } finally {
      setBusy(false)
    }
  }

  return <details className="course-import">
    <summary>导入本地课程</summary>
    <div className="course-import-body">
      <label className="backup-file">课程包 JSON
        <input type="file" accept=".json,application/json" disabled={!ready || busy} onChange={event => void read(event)} />
      </label>
      {file && <div className="backup-review">
        <p>课程《{file.title}》，共 {file.count} 节。</p>
        <button type="button" className="small-button" disabled={busy} onClick={() => void apply()}>导入所选课程</button>
      </div>}
      {error && <p role="alert" className="experiment-error">{error}</p>}
    </div>
  </details>
}
