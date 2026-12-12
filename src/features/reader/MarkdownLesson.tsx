import type { Root } from 'mdast'
import { useState, type MouseEvent, type ReactNode } from 'react'
import Markdown from 'react-markdown'
import remarkMath from 'remark-math'
import remarkGfm from 'remark-gfm'
import remarkDirective from 'remark-directive'
import rehypeKatex from 'rehype-katex'
import { visit } from 'unist-util-visit'
import { Experiment } from '../../engines/experiment/Experiment'
import { headingId, type Section } from '../../engines/content/catalog'

const labels: Record<string, string> = { definition: '定义', theorem: '公式', note: '注意', example: '例题' }

function teachingBlocks() {
  return (tree: Root) => visit(tree, node => {
    if (node.type !== 'containerDirective' && node.type !== 'leafDirective') return
    const kind = node.name
    if (![...Object.keys(labels), 'proof', 'solution', 'experiment'].includes(kind)) return
    node.data = {
      ...node.data,
      hName: 'div',
      hProperties: {
        'data-kind': kind,
        'data-label': node.attributes?.title,
        'data-experiment': node.attributes?.id,
      },
    }
  })
}

function Block({ kind, label, children }: { kind: string; label?: string; children: ReactNode }) {
  if (kind === 'proof' || kind === 'solution') {
    return <details className="fold"><summary>{label}</summary><div className="fold-body">{children}</div></details>
  }
  return <aside className={'teaching-block ' + kind}>
    <header><span>{labels[kind]}</span><h3>{label}</h3></header>
    <div>{children}</div>
  </aside>
}

type ReferenceProps = { href?: string; title?: string; children?: ReactNode }

function ReferenceLink({ href, title, children }: ReferenceProps) {
  const [error, setError] = useState('')
  if (!href || !/^(?:https?:)?\/\//i.test(href)) {
    return <a href={href} title={title}>{children}</a>
  }

  async function openReference(event: MouseEvent<HTMLAnchorElement>) {
    const desktop = (window as Window & {
      __TAURI__?: { core: { invoke(command: string, args: { url: string }): Promise<void> } }
    }).__TAURI__
    if (!desktop) return
    event.preventDefault()
    const url = event.currentTarget.href
    setError('')
    try {
      await desktop.core.invoke('open_reference', { url })
    } catch (reason) {
      setError(`无法打开参考资料（${String(reason)}）。请复制网址到浏览器打开：${url}`)
    }
  }

  return <>
    <a href={href} title={title} target="_blank" rel="noopener noreferrer" onClick={openReference}>{children}</a>
    {error && <span role="alert" className="reference-error">{error}</span>}
  </>
}

export function MarkdownLesson({ section, imported }: { section: Section; imported?: boolean }) {
  const lines = section.markdown.split('\n')
  return <div className="reading">
    <Markdown remarkPlugins={[remarkMath, remarkGfm, remarkDirective, teachingBlocks]} rehypePlugins={[rehypeKatex]}
      components={{
        ...(imported ? { img: ({ alt }: { alt?: string }) => alt ? <span>{alt}</span> : null } : {}),
        a: ReferenceLink,
        h2({ node, children }) {
          const line = lines[(node?.position?.start.line ?? 0) - 1]
          const title = line?.startsWith('## ') ? line.slice(3) : String(children)
          return <h2 id={headingId(title)}>{children}</h2>
        },
        table({ children }) {
          return <div className="reading-table"><table>{children}</table></div>
        },
        div({ node, children, ...props }) {
          const kind = node?.properties['data-kind']
          if (kind === 'experiment') {
            const id = String(node?.properties['data-experiment'])
            return section.experiments.includes(id) ? <Experiment id={id} /> : <p role="alert">实验与教材配置不一致。</p>
          }
          if (typeof kind === 'string') {
            return <Block kind={kind} label={String(node?.properties['data-label'] ?? '')}>{children}</Block>
          }
          return <div {...props}>{children}</div>
        },
      }}>
      {section.markdown}
    </Markdown>
  </div>
}
