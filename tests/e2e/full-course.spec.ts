import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { localCourse } from '../fixtures/local-course'

test('断网后逐节渲染 53 节教材和 23 个实验', async ({ context, page }) => {
  test.setTimeout(90_000)
  const labSections = new Set(['1.1', '1.2', '1.3', '2.1', '3.3', '4.1', '5.1', '5.2', '5.3', '6.2',
    '7.1', '7.2', '7.3', '7.4', '8.1', '8.2', '8.3', '8.4', '8.5', '9.4', '10.1', '11.2'])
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
  for (const { path, label } of lessons) {
    await test.step(label, async () => {
      await page.goto(path)
      const separator = label.indexOf(' ')
      await expect(page.getByRole('heading', { level: 1, name: label.slice(separator + 1).trim(), exact: true })).toBeVisible()
      await expect(page.locator('.reading .katex').first()).toBeAttached()
      await expect(page.locator('.reading .katex-error')).toHaveCount(0)
      if (labSections.has(label.slice(0, separator))) {
        await expect(page.locator('.experiment .cartesianlayer').first()).toBeAttached()
        await expect(page.locator('.experiment [role=alert]')).toHaveCount(0)
      }
    })
  }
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
