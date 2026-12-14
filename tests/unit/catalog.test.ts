import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { chaptersOf, defaultCourse, defaultSection, searchCourse, sectionsOf } from '../../src/engines/content/catalog'
import { MarkdownLesson } from '../../src/features/reader/MarkdownLesson'
import { experiments } from '../../src/engines/experiment/registry'

describe('首期教材', () => {
  it('按 13 章、54 节加载教材，第九章补充节衔接球函数和柱函数', () => {
    expect(defaultCourse.parts).toHaveLength(2)
    expect(chaptersOf(defaultCourse).map(chapter => chapter.number)).toEqual(Array.from({ length: 13 }, (_, i) => i + 1))
    const sections = sectionsOf(defaultCourse)
    expect(sections).toHaveLength(54)
    expect(sections.filter(section => section.status === 'available')).toHaveLength(54)
    const index = sections.findIndex(section => section.label === '9.5')
    expect(sections.slice(index - 1, index + 2).map(section => section.label)).toEqual(['9.4', '9.5', '10.1'])
    for (const section of sections.filter(item => ['9.4', '9.5', '12.1', '12.2'].includes(item.label))) {
      for (const link of section.markdown.matchAll(/\(#\/learn\/([^)]+)\)/g)) {
        expect(sections.some(target => target.key === link[1])).toBe(true)
      }
    }
    expect(new Set(sections.flatMap(section => section.experiments))).toEqual(new Set(experiments.keys()))
    expect(experiments.size).toBe(30)
  })

  it('在介绍运算后给出已注册的实验、例题和练习', () => {
    const headings = defaultSection.headings
    expect(headings.indexOf('四则运算与几何意义')).toBeLessThan(headings.indexOf('交互实验'))
    expect(headings).toContain('典型例题')
    expect(headings).toContain('练习')
    const available = sectionsOf(defaultCourse).filter(section => section.status === 'available')
    for (const section of available) {
      expect(section.headings.some(heading => heading.includes('练习'))).toBe(true)
      expect(section.markdown).toContain(':::example')
      const embedded = [...section.markdown.matchAll(/^::experiment\{#([^}]+)\}$/gm)].map(match => match[1])
      expect(embedded).toEqual(section.experiments)
      expect(embedded.every(id => experiments.get(id)?.offline)).toBe(true)
      if (embedded.length > 0) expect(section.headings.indexOf('交互实验')).toBeGreaterThan(0)
    }
  })

  it('把含绝对值公式的 GFM 表格渲染为正确的单元格', () => {
    const markdown = [
      '| 时域运算 | 频域结果 |',
      '| --- | --- |',
      '| $f(at)$ | $\\dfrac1{\\lvert a\\rvert}F(\\omega/a)$ |',
    ].join('\n')
    const section = { ...defaultSection, markdown, experiments: [] }
    const html = renderToStaticMarkup(createElement(MarkdownLesson, { section }))
    expect(html).toContain('<table>')
    expect(html.match(/<th>/g)).toHaveLength(2)
    expect(html.match(/<td>/g)).toHaveLength(2)
    expect(html).toContain('reading-table')
  })

  it('搜索课程名、全文和公式命令', () => {
    expect(searchCourse(defaultCourse, '傅里叶级数').map(result => result.section.label)).toContain('5.1')
    expect(searchCourse(defaultCourse, '欧拉公式').map(result => result.section.label)).toContain('1.1')
    expect(searchCourse(defaultCourse, 'frac').map(result => result.section.label)).toEqual(expect.arrayContaining(['1.1', '1.2']))
    expect(searchCourse(defaultCourse, '网格映射').map(result => result.section.label)).toContain('1.2')
  })
})
