import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { HeroDiagram } from '../components/HeroDiagram'
import { Icon } from '../components/Icon'
import {
  chaptersOf, courses, defaultSection, headingId, searchCourse, sectionPath, sectionsOf,
  type Chapter, type Course, type Section,
} from '../engines/content/catalog'
import { MarkdownLesson } from '../features/reader/MarkdownLesson'
import { useLearning } from '../storage/learning'
import { useOffline } from './offline'
import { LearningBackup } from '../features/reader/LearningBackup'
import { CourseImport } from '../features/course/CourseImport'
import { useCourses } from '../storage/courses'

function ImportanceMark() {
  return <span className="importance-mark" aria-hidden="true" title="较为重要内容">*</span>
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { dialog.current?.showModal() }, [])
  return <dialog ref={dialog} className="modal" aria-label={title} onCancel={onClose}>
    <header><h2>{title}</h2><button type="button" className="icon-button" aria-label="关闭" onClick={onClose}><Icon name="close" /></button></header>
    {children}
  </dialog>
}

function Search({ course, onClose }: { course: Course; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const results = searchCourse(course, query)
  return <Modal title="搜索教材" onClose={onClose}>
    <label className="search-field"><Icon name="search" />
      <input autoFocus value={query} onChange={event => setQuery(event.target.value)}
        aria-label="搜索章节、术语或公式" placeholder="例如：欧拉公式、共轭或 1.1" />
    </label>
    <div className="search-results">
      {query.trim() && results.length === 0 && <p>没有找到匹配的小节。</p>}
      {results.map(({ section, excerpt }) => <Link key={section.key} to={sectionPath(section)} onClick={onClose}>
        <span>§ {section.label} {' '}{section.title}</span>
        <small>{section.status === 'planned' ? '计划中' : excerpt || '可阅读'}</small>
      </Link>)}
    </div>
  </Modal>
}

function Note({ section, onClose }: { section: Section; onClose: () => void }) {
  const record = useLearning(state => state.records[section.key])
  const [draft, setDraft] = useState(record?.note ?? '')
  const [saving, setSaving] = useState(false)
  const save = useLearning(state => state.save)
  const error = useLearning(state => state.error)
  return <Modal title={'§ ' + section.label + ' 学习笔记'} onClose={onClose}>
    <label className="note-label">笔记保存在当前浏览器
      <textarea autoFocus rows={7} value={draft} onChange={event => setDraft(event.target.value)} placeholder="记录推导、疑问或实验发现" />
    </label>
    {error && <p role="alert">{error}</p>}
    <button type="button" className="primary-button" disabled={saving} onClick={async () => {
      setSaving(true)
      if (await save(section.key, { note: draft })) onClose()
      else setSaving(false)
    }}>保存笔记</button>
  </Modal>
}

const offlineLabels = {
  ready: '离线可用',
  desktop: '离线可用',
  checking: '正在准备离线资源',
  development: '开发预览',
  unavailable: '离线缓存不可用',
}

function OfflineResources({ onClose }: { onClose: () => void }) {
  const status = useOffline()
  return <Modal title="离线资源" onClose={onClose}>
    <p className="offline-modal-status">{offlineLabels[status]}</p>
    <ul className="resources">{['应用界面与课程目录', '内置教材与交互实验', '数学公式与本地字体'].map(resource =>
      <li key={resource}>{resource}<span>{status === 'desktop' ? '随应用提供' : status === 'ready' ? '已缓存' : '待验证'}</span></li>)}</ul>
    {status === 'development' && <p>在生产预览中检查离线缓存。</p>}
    <p>{status === 'desktop' ? '学习记录保存在本机的应用数据中。' : '清除浏览器站点数据会移除缓存与学习记录。'}</p>
    <LearningBackup />
  </Modal>
}

function CourseNav({ course, activeChapter, visible, close }: { course: Course; activeChapter: string; visible: boolean; close: () => void }) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set([activeChapter || chaptersOf(course)[0].id]))
  const records = useLearning(state => state.records)
  const available = sectionsOf(course).filter(section => section.status === 'available')
  const count = available.filter(section => records[section.key]?.completed).length
  const allCourses = useCourses(state => state.courses)
  const navigate = useNavigate()
  return <nav id="course-nav" className={'course-nav ' + (visible ? 'nav-visible' : '')} aria-label="课程目录">
    <div className="nav-scroll">
      <NavLink to={'/course/' + course.id} onClick={close} className="overview-link"><Icon name="book" />课程总览</NavLink>
      <p className="importance-legend">* 表示较为重要内容</p>
      {allCourses.length > 1 && <label className="course-picker">切换课程
        <select value={course.id} onChange={event => { navigate('/course/' + event.target.value); close() }}>
          {allCourses.map(candidate => <option key={candidate.id} value={candidate.id}>{candidate.title}</option>)}
        </select>
      </label>}
      {course.parts.map((part, index) => <section className="nav-part" key={part.id}>
        <h2><span>第 {index + 1} 篇</span>{part.title}</h2>
        {part.chapters.map(chapter => {
          const open = expanded.has(chapter.id)
          const group = 'nav-' + chapter.id
          return <div className="nav-chapter" key={chapter.id}>
            <button type="button" className={'chapter-button ' + (activeChapter === chapter.id ? 'current-chapter' : '')}
              aria-expanded={open} aria-controls={group}
              onClick={() => setExpanded(current => {
                const next = new Set(current)
                if (next.has(chapter.id)) next.delete(chapter.id)
                else next.add(chapter.id)
                return next
              })}>
              <span className="chapter-number">{String(chapter.number).padStart(2, '0')}</span>
              <span>{chapter.title}{chapter.important && <ImportanceMark />}</span><Icon name="chevron" />
            </button>
            <div className="chapter-sections" id={group} hidden={!open}>
              {chapter.sections.map(section => <NavLink key={section.key} to={sectionPath(section)} onClick={close}>
                <span className="section-number">{section.label}</span><span>{section.title}{section.important && <ImportanceMark />}</span>
                {records[section.key]?.completed && <Icon name="check" />}
              </NavLink>)}
            </div>
          </div>
        })}
      </section>)}
    </div>
    <footer className="nav-progress">
      <span>学习进度 <b>{count} / {available.length}</b></span>
      <progress value={count} max={available.length || 1} aria-label="已完成的开放小节" />
    </footer>
  </nav>
}

function CourseOverview({ course }: { course: Course }) {
  const chapters = chaptersOf(course)
  const sections = sectionsOf(course)
  const available = sections.filter(section => section.status === 'available').length
  return <article className="overview">
    <p className="eyebrow">课程总览</p>
    <h1>{course.title}</h1>
    <p className="overview-summary">{chapters.length} 章 · {sections.length} 节 · {available} 节开放</p>
    <p className="importance-legend">* 表示较为重要内容</p>
    <CourseImport key={course.id} />
    {course.parts.map(part => <section key={part.id} className="overview-part">
      <h2>{part.title}</h2>
      <div className="chapter-grid">
        {part.chapters.map(chapter => <section key={chapter.id} className="overview-chapter">
          <h3><span>{String(chapter.number).padStart(2, '0')}</span>{chapter.title}{chapter.important && <ImportanceMark />}</h3>
          <ul>{chapter.sections.map(section => <li key={section.key}>
            <Link to={sectionPath(section)}><span>{section.label} {' '}{section.title}</span>
              {section.important && <ImportanceMark />}
              <small className={section.status === 'available' ? 'available' : undefined}>{section.status === 'available' ? '可阅读' : '计划中'}</small></Link>
          </li>)}</ul>
        </section>)}
      </div>
    </section>)}
  </article>
}

function Contents({ section, action }: { section: Section; action: () => void }) {
  const [active, setActive] = useState(section.headings[0])
  useEffect(() => {
    const headings = section.headings.map(title => ({ title, element: document.getElementById(headingId(title)) }))
    function update() {
      let current = headings[0]?.title
      for (const heading of headings) {
        if (heading.element && heading.element.getBoundingClientRect().top <= 130) current = heading.title
      }
      if (current) setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [section])
  return <aside className="contents">
    <nav aria-label="本节目录"><h2><Icon name="list" /> 本节目录</h2>
      {section.headings.map(title => <button type="button" key={title} aria-current={active === title ? 'location' : undefined}
        onClick={() => {
          document.getElementById(headingId(title))?.scrollIntoView()
          setActive(title)
        }}>{title}</button>)}
    </nav>
    <button type="button" className="contents-note" onClick={action}><Icon name="note" /> 学习笔记</button>
  </aside>
}

function Reader({ course, chapter, section }: { course: Course; chapter: Chapter; section: Section }) {
  const [notes, setNotes] = useState(false)
  const record = useLearning(state => state.records[section.key])
  const ready = useLearning(state => state.ready)
  const error = useLearning(state => state.error)
  const save = useLearning(state => state.save)
  const available = section.status === 'available'
  const order = sectionsOf(course)
  const next = order[order.indexOf(section) + 1]
  return <div className={'reader-layout ' + (!available ? 'planned-layout' : '')}>
    <article className="lesson">
      <header className={'lesson-hero ' + (section.key === defaultSection.key ? 'with-diagram' : '')}>
        <div>
          <div className="lesson-meta"><span>第 {chapter.number} 章</span><span className="meta-divider" />
            <span>§ {section.label}</span></div>
          <h1>{section.title}{(chapter.important || section.important) && <ImportanceMark />}</h1>
          <div className="lesson-meta details">
            <span className={'status-pill ' + (available ? 'available' : '')}>{available ? '可阅读' : '计划中'}</span>
            {section.estimatedMinutes && <span><Icon name="clock" /> 约 {section.estimatedMinutes} 分钟</span>}
            {available && <button type="button" className="icon-button bookmark" aria-pressed={Boolean(record?.bookmarked)}
              aria-label={record?.bookmarked ? '取消收藏' : '收藏本节'} disabled={!ready}
              onClick={() => { void save(section.key, { bookmarked: !record?.bookmarked }) }}><Icon name="bookmark" /></button>}
          </div>
        </div>
        {section.key === defaultSection.key && <HeroDiagram />}
      </header>
      {available ? <>
        <MarkdownLesson section={section} imported={!courses.some(bundled => bundled.id === course.id)} />
        {error && <p role="alert" className="experiment-error">{error}</p>}
        <footer className="lesson-actions">
          <button type="button" className="primary-button" aria-pressed={Boolean(record?.completed)} disabled={!ready}
            onClick={() => { void save(section.key, { completed: !record?.completed }) }}>
            <Icon name="check" />{record?.completed ? '已完成' : '标记为已学完'}
          </button>
          <button type="button" className="small-button mobile-note" onClick={() => setNotes(true)}><Icon name="note" /> 学习笔记</button>
          {next && <Link className="next-section" to={sectionPath(next)}>下一节 · § {next.label} {next.title}</Link>}
        </footer>
      </> : <section className="planned">
        <h2>本节内容正在规划</h2>
        <p>课程目录已收录本节。已开放的教材和实验可在课程总览查看。</p>
        <Link className="primary-button" to={'/course/' + course.id}>查看课程总览</Link>
      </section>}
    </article>
    {available && <Contents section={section} action={() => setNotes(true)} />}
    {notes && <Note section={section} onClose={() => setNotes(false)} />}
  </div>
}

function Workspace({ isOverview }: { isOverview?: boolean }) {
  const { courseId, chapterId, sectionId } = useParams()
  const { courses: allCourses, ready } = useCourses()
  const course = allCourses.find(candidate => candidate.id === courseId)
  const chapter = course && chaptersOf(course).find(candidate => candidate.id === chapterId)
  const section = chapter?.sections.find(candidate => candidate.id === sectionId)
  const [open, setOpen] = useState(false)
  const [modal, setModal] = useState<'search' | 'offline' | null>(null)
  const offline = useOffline()
  const location = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = (section?.title ?? course?.title ?? '数学物理方法') + ' · MathPhys Lab'
  }, [location.pathname, course, section])
  if (!course && !ready) return <p className="plot-loading" role="status">正在读取本地课程…</p>
  if (!course || (!isOverview && (!chapter || !section))) return <Navigate to={sectionPath(defaultSection)} replace />

  return <>
    <a className="skip-link" href="#main" onClick={event => {
      event.preventDefault()
      document.getElementById('main')?.focus()
    }}>跳到正文</a>
    <header className="masthead">
      <button type="button" className="icon-button nav-toggle" onClick={() => setOpen(!open)}
        aria-label="切换课程目录" aria-controls="course-nav" aria-expanded={open}><Icon name="menu" /></button>
      <Link className="brand" to={'/course/' + course.id}><img src={import.meta.env.BASE_URL + 'mark.svg'} alt="" width="37" height="37" />
        <span><strong>MathPhys Lab</strong><small>数学物理方法</small></span>
      </Link>
      <nav className="crumb" aria-label="当前位置">
        <Link to={'/course/' + course.id}>{course.title}</Link>
        {chapter && <><Icon name="chevron" /><span>{chapter.title}</span></>}
      </nav>
      <div className="mast-actions">
        <button className="search-button" type="button" onClick={() => setModal('search')} aria-label="搜索教材"><Icon name="search" /><span>搜索教材</span></button>
        <button className={'offline-button ' + (offline === 'ready' || offline === 'desktop' ? 'offline-ready' : '')}
          type="button" onClick={() => setModal('offline')} aria-label={'离线资源 · ' + offlineLabels[offline]}>
          <Icon name="download" /><span>{offlineLabels[offline]}</span>
        </button>
      </div>
    </header>
    {open && <button type="button" className="nav-overlay" onClick={() => setOpen(false)} aria-label="关闭课程目录" />}
    <CourseNav course={course} activeChapter={chapter?.id ?? ''} key={course.id + (chapter?.id ?? '')} visible={open} close={() => setOpen(false)} />
    <main id="main" className="main" tabIndex={-1}>
      {isOverview ? <CourseOverview course={course} /> : chapter && section && <Reader key={section.key} course={course} chapter={chapter} section={section} />}
    </main>
    {modal === 'search' && <Search course={course} onClose={() => setModal(null)} />}
    {modal === 'offline' && <OfflineResources onClose={() => setModal(null)} />}
  </>
}

export default function App() {
  useEffect(() => {
    void useLearning.getState().load()
    void useCourses.getState().load()
  }, [])
  return <Routes>
    <Route path="/course/:courseId" element={<Workspace isOverview />} />
    <Route path="/learn/:courseId/:chapterId/:sectionId" element={<Workspace />} />
    <Route path="*" element={<Navigate to={sectionPath(defaultSection)} replace />} />
  </Routes>
}
