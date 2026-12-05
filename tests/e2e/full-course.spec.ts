import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { localCourse } from '../fixtures/local-course'

test('断网后逐节渲染 53 节教材和 27 个实验', async ({ context, page }) => {
  test.setTimeout(90_000)
  await page.goto('/')
  await expect(page.getByRole('button', { name: '离线资源 · 离线可用' })).toBeVisible({ timeout: 20_000 })
  await context.setOffline(true)
  await page.getByRole('link', { name: '课程总览' }).click()
  await expect(page.getByText('13 章 · 53 节 · 53 节开放')).toBeVisible()
  const lessons = await page.locator('.overview-chapter li a').evaluateAll(links => links.map(link => ({
    path: link.getAttribute('href')!,
    label: link.querySelector('span')!.textContent!.trim(),
  })))
  expect(lessons).toHaveLength(53)
  let experimentCount = 0
  for (const { path, label } of lessons) {
    await test.step(label, async () => {
      await page.goto(path)
      const separator = label.indexOf(' ')
      await expect(page.getByRole('heading', { level: 1, name: label.slice(separator + 1).trim(), exact: true })).toBeVisible()
      await expect(page.locator('.reading .katex').first()).toBeAttached()
      await expect(page.locator('.reading .katex-error')).toHaveCount(0)
      for (const lab of await page.locator('.reading .experiment').all()) {
        await expect(lab.locator('.cartesianlayer').first()).toBeAttached()
        await expect(lab.getByRole('alert')).toHaveCount(0)
        experimentCount++
      }
    })
  }
  expect(experimentCount).toBe(27)
})

test('断网后可操作新增实验并核对关键读数', async ({ context, page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: '离线资源 · 离线可用' })).toBeVisible({ timeout: 20_000 })
  await context.setOffline(true)

  async function openLab(section: string, panels: number) {
    await page.getByRole('link', { name: '课程总览' }).click()
    await page.locator('.overview-chapter').getByRole('link').filter({
      has: page.getByText(section, { exact: true }),
    }).click()
    await page.getByRole('button', { name: '交互实验', exact: true }).click()
    const lab = page.locator('.reading .experiment')
    await expect(lab.locator('.cartesianlayer')).toHaveCount(panels)
    return lab
  }

  const roots = await openLab('1.6 多值函数', 2)
  await roots.getByRole('slider', { name: /输入圈数/ }).fill('0.5')
  await expect(roots.getByText(/割线上.*无定义/)).toBeVisible()
  await roots.getByRole('slider', { name: /输入圈数/ }).fill('1')
  await expect(roots.getByText('(-1, 0)', { exact: true })).toBeVisible()

  const laurent = await openLab('3.5 洛朗级数展开', 1)
  await laurent.getByRole('slider', { name: /探针半径/ }).fill('1')
  await expect(laurent.getByText('极点 z = 1', { exact: true })).toBeVisible()
  await laurent.getByRole('slider', { name: /探针半径/ }).fill('2')
  await expect(laurent.getByText('外域按负幂展开', { exact: true })).toBeVisible()

  const mirror = await openLab('12.2 用电像法求格林函数', 2)
  const fullFlux = mirror.locator('.curve-readings > div').filter({ hasText: '整个平面的外向通量' }).locator('dd')
  await expect(fullFlux).toHaveText('1')
  await mirror.getByRole('combobox', { name: '平面边界条件' }).selectOption('neumann')
  await expect(fullFlux).toHaveText('0')
  await mirror.getByRole('button', { name: '重置' }).click()
  await expect(fullFlux).toHaveText('1')

  const heat = await openLab('13.1 傅里叶变换法', 2)
  const ratio = heat.locator('.curve-readings > div').filter({ hasText: 'ω = 2 处保留的频谱比例' }).locator('dd')
  await heat.getByRole('slider', { name: /时间 t/ }).fill('0')
  await expect(ratio).toHaveText('100.0%')
  await heat.getByRole('slider', { name: /时间 t/ }).fill('1')
  await expect(ratio).toHaveText('20.19%')
  await expect(heat.getByText('√π ≈ 1.7725', { exact: true })).toBeVisible()
})

test('在离线状态导出并合并学习记录', async ({ context, page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: '离线资源 · 离线可用' })).toBeVisible({ timeout: 20_000 })
  await page.getByRole('button', { name: '收藏本节' }).click()
  await expect(page.getByRole('button', { name: '取消收藏' })).toBeVisible()
  await context.setOffline(true)
  await page.getByRole('button', { name: '离线资源 · 离线可用' }).click()
  const downloading = page.waitForEvent('download')
  await page.getByRole('button', { name: '导出备份' }).click()
  const download = await downloading
  const exported = JSON.parse(await readFile(await download.path(), 'utf8'))
  expect(exported.records[0].bookmarked).toBe(true)
  const file = { ...exported, records: [{ key: exported.records[0].key, completed: true, note: '本地恢复的笔记' }] }
  await page.getByLabel('选择备份文件').setInputFiles({
    name: 'restore.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(file)),
  })
  await page.getByRole('button', { name: '恢复选中备份' }).click()
  await expect(page.getByText('已恢复 1 条学习记录。')).toBeVisible()
  await page.getByRole('button', { name: '关闭', exact: true }).click()
  await page.reload()
  await expect(page.getByRole('button', { name: '取消收藏' })).toBeVisible()
  await expect(page.getByRole('button', { name: '已完成' })).toBeVisible()
  await page.getByRole('button', { name: '学习笔记' }).filter({ visible: true }).click()
  await expect(page.getByRole('textbox')).toHaveValue('本地恢复的笔记')
})

test('导入本地课程，并在断网重载后保留教材', async ({ context, page }) => {
  const external: string[] = []
  page.on('request', request => { if (request.url().startsWith('https://')) external.push(request.url()) })
  await page.goto('/')
  await expect(page.getByRole('button', { name: '离线资源 · 离线可用' })).toBeVisible({ timeout: 20_000 })
  await context.setOffline(true)
  await page.getByRole('link', { name: '课程总览' }).click()
  await page.getByText('导入本地课程', { exact: true }).click()
  await page.getByLabel('课程包 JSON').setInputFiles({
    name: 'course.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(localCourse)),
  })
  await page.getByRole('button', { name: '导入所选课程' }).click()
  await expect(page.getByRole('heading', { name: '本地测试课程', level: 1 })).toBeVisible()
  await page.locator('.overview-chapter').getByRole('link', { name: /本地示例/ }).click()
  await page.reload()
  await expect(page.getByRole('heading', { name: '本地示例', level: 1 })).toBeVisible()
  await expect(page.locator('.reading .katex').first()).toBeAttached()
  await expect(page.getByText('离线图说明')).toBeVisible()
  await expect(page.getByRole('combobox', { name: '切换课程' })).toHaveValue('local-demo')
  expect(external).toEqual([])
})
