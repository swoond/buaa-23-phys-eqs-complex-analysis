import { useState, type ChangeEvent } from 'react'
import { parseBackup, type LearningRecord } from '../../storage/backup'
import { useLearning } from '../../storage/learning'

export function LearningBackup() {
  const { ready, exportBackup, restore } = useLearning()
  const [selected, setSelected] = useState<LearningRecord[] | null>(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function download() {
    setBusy(true)
    setError('')
    setMessage('')
    try {
      const url = URL.createObjectURL(new Blob([await exportBackup()], { type: 'application/json' }))
      const link = document.createElement('a')
      link.href = url
      link.download = 'mathphys-learning.json'
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    } catch {
      setError('导出失败。请核对本地存储权限。')
    } finally {
      setBusy(false)
    }
  }

  async function read(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setBusy(true)
    setError('')
    setMessage('')
    setSelected(null)
    try {
      setSelected(parseBackup(await file.text()))
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : '无法读取所选备份。')
    } finally {
      setBusy(false)
    }
  }

  async function apply() {
    if (!selected) return
    setBusy(true)
    setError('')
    try {
      await restore(selected)
      setMessage('已恢复 ' + selected.length + ' 条学习记录。')
      setSelected(null)
    } catch {
      setError('恢复失败，原有记录未更改。')
    } finally {
      setBusy(false)
    }
  }

  return <section className="learning-backup" aria-label="学习记录备份">
    <h3>学习记录备份</h3>
    <p>在本机导出或恢复学习进度、笔记和收藏。</p>
    <div className="backup-actions">
      <button className="small-button" type="button" disabled={!ready || busy} onClick={() => void download()}>导出备份</button>
      <label className="backup-file">选择备份文件
        <input type="file" accept=".json,application/json" disabled={!ready || busy} onChange={event => void read(event)} />
      </label>
    </div>
    {selected && (selected.length > 0 ? <div className="backup-review">
      <p>待导入 {selected.length} 条。文件中的字段会覆盖相同小节的对应字段。</p>
      <button type="button" className="small-button" disabled={busy} onClick={() => void apply()}>恢复选中备份</button>
      <button type="button" className="small-button" disabled={busy} onClick={() => setSelected(null)}>取消恢复</button>
    </div> : <p role="status">所选备份没有学习记录。</p>)}
    {message && <p role="status">{message}</p>}
    {error && <p role="alert">{error}</p>}
  </section>
}
