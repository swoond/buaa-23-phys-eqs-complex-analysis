import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { localCourse } from '../fixtures/local-course'

test('断网后逐节渲染 54 节教材和 29 个实验', async ({ context, page }) => {
  test.setTimeout(90_000)
  await page.goto('/')
  await expect(page.getByRole('button', { name: '离线资源 · 离线可用' })).toBeVisible({ timeout: 20_000 })
  await context.setOffline(true)
  await page.getByRole('link', { name: '课程总览' }).click()
  await expect(page.getByText('13 章 · 54 节 · 54 节开放')).toBeVisible()
  const lessons = await page.locator('.overview-chapter li a').evaluateAll(links => links.map(link => ({
    path: link.getAttribute('href')!,
    label: link.querySelector('span')!.textContent!.trim(),
  })))
  expect(lessons).toHaveLength(54)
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
  expect(experimentCount).toBe(29)
})

test('第九章断网核对正交、球面纬圈、圆膜节点与后续两章链接', async ({ context, page }) => {
  await page.goto('/#/learn/mathematical-physics/chapter-09/section-04')
  await expect(page.getByRole('button', { name: '离线资源 · 离线可用' })).toBeVisible({ timeout: 20_000 })
  await context.setOffline(true)
  await page.reload()
  const reading = (label: string) => page.locator('.curve-readings > div').filter({ hasText: label }).locator('dd')
  await expect(reading('解析内积')).toHaveText('0')
  await page.getByRole('slider', { name: /本征函数 m/ }).fill('2')
  await expect(reading('解析内积')).toHaveText('1.8')
  await page.locator('.reading').getByRole('link', { name: '§9.5' }).click()
  await expect(page.locator('.mode-map svg')).toHaveCount(2)
  await expect(page.locator('.reading .cartesianlayer')).toHaveCount(2)
  await expect(page.locator('.reading')).not.toContainText('$$')
  await expect(page.locator('.reading .katex-error')).toHaveCount(0)
  await expect(reading('零值纬圈高度')).toHaveText('-0.57735，0.57735')
  await expect(reading('探针处 Pℓ')).toHaveText('-0.5')
  await page.getByRole('slider', { name: /多项式次数/ }).fill('3')
  await expect(reading('角向本征值')).toHaveText('12')
  await expect(reading('探针处 Pℓ')).toHaveText('0')
  await page.getByRole('slider', { name: /探针高度/ }).fill('1')
  await expect(reading('探针处 Pℓ')).toHaveText('1')
  await expect(reading('节点圆相对半径')).toHaveText('0.43565')
  await page.getByRole('slider', { name: /径向序号/ }).fill('3')
  await expect(reading('内部节点圆数')).toHaveText('2')
  await page.getByRole('slider', { name: /探针半径/ }).fill('1')
  await expect(reading('探针处相对位移')).toHaveText('0')
  await page.locator('.reading').getByRole('link', { name: /§10.1 轴对称球函数/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('轴对称球函数')
  await page.goBack()
  await page.locator('.reading').getByRole('link', { name: /§11.5 球贝塞尔方程/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('球贝塞尔方程')
})

test('断网后按第七、八章讲义核对十组实验读数', async ({ context, page }) => {
  test.setTimeout(60_000)
  await page.goto('/')
  await expect(page.getByRole('button', { name: '离线资源 · 离线可用' })).toBeVisible({ timeout: 20_000 })
  await context.setOffline(true)
  await page.reload()

  const lab = page.locator('.reading .experiment')
  const slider = (name: RegExp) => lab.getByRole('slider', { name })
  const reading = (label: string) => lab.locator('.curve-readings > div').filter({ hasText: label }).locator('dd')
  async function openSection(title: string) {
    await page.getByRole('link', { name: '课程总览' }).click()
    await page.locator('.overview-chapter').getByText(title, { exact: true }).click()
    await page.getByRole('button', { name: '交互实验', exact: true }).click()
    await expect(lab.locator('.cartesianlayer').first()).toBeAttached()
    await expect(page.locator('.reading .katex-error')).toHaveCount(0)
    await expect(page.locator('.reading')).not.toContainText('$$')
    await expect(page.locator('.reading summary').last()).toHaveText('展开参考解答')
  }

  await openSection('7.1 数学物理方程的导出')
  await slider(/波速/).fill('2')
  await expect(reading('振荡周期')).toHaveText('1')

  await openSection('7.2 定解条件')
  const right = lab.getByRole('combobox', { name: '右端边界' })
  await expect(reading('右端 · 第三类')).toHaveText('u(L) = 0.3333')
  await expect(reading('左端外法向热流')).toHaveText('-0.3333')
  await expect(reading('右端外法向热流')).toHaveText('0.3333')
  await right.selectOption('dirichlet')
  await expect(reading('右端 · 第一类')).toHaveText('u(L) = 0')
  await right.selectOption('neumann')
  await expect(reading('右端 · 第二类')).toHaveText('u(L) = 1')
  await lab.getByRole('combobox', { name: '左端边界' }).selectOption('neumann')
  await expect(lab.getByRole('alert')).toContainText('稳态解不存在')
  await slider(/右端给定值/).fill('-1')
  await expect(lab.getByRole('alert')).toHaveCount(0)
  await expect(lab.getByText(/稳态解不唯一/)).toBeVisible()
  await expect(reading('系数行列式')).toHaveText('0')

  const boundary = lab.getByRole('combobox', { name: '边界类型' })
  await boundary.selectOption('dirichlet')
  await expect(reading('内部节点数')).toHaveText('1')
  await expect(reading('本征值 λₙ')).toHaveText((Math.PI ** 2).toFixed(6))
  await boundary.selectOption('neumann')
  await expect(reading('内部节点数')).toHaveText('2')
  await expect(reading('本征值 λₙ')).toHaveText((Math.PI ** 2).toFixed(6))
  await boundary.selectOption('robin')
  await slider(/弹性系数/).fill('4')
  await expect(reading('右端边界残差')).toHaveText('0')

  await openSection('7.3 数学物理方程的分类')
  await slider(/系数 C/).fill('0')
  await expect(reading('类型')).toHaveText('抛物型')
  await slider(/系数 C/).fill('1')
  await expect(reading('类型')).toHaveText('椭圆型')
  await openSection('7.4 达朗贝尔公式与定解问题')
  await expect(reading('反射系数')).toHaveText('−1（反相）')
  await lab.getByRole('combobox').selectOption('even')
  await expect(reading('反射系数')).toHaveText('+1（同相）')

  await openSection('8.1 齐次方程的分离变数法')
  await slider(/时刻/).fill('0')
  await expect(reading('第一模态幅值')).toHaveText('0.7')
  await expect(reading('第二模态幅值')).toHaveText('0.3')
  await slider(/时刻/).fill('1')
  await expect(reading('第一模态幅值')).toHaveText('0.4273486')
  await expect(reading('第二模态幅值')).toHaveText('0.0416733')
  await expect(reading('衰减率比')).toHaveText('4')

  await openSection('8.2 非齐次振动方程和输运方程')
  await slider(/阻尼系数/).fill('0.25')
  await expect(reading('稳态振幅')).toHaveText('2')
  await openSection('8.3 非齐次边界条件的处理')
  await slider(/左端升温/).fill('1')
  await expect(reading('源项系数 −(b_t)₂')).toHaveText('-0.3183')
  await slider(/右端升温/).fill('1')
  await expect(reading('源项系数 −(b_t)₂')).toHaveText('0')
  await openSection('8.4 泊松方程')
  await slider(/截断项数/).fill('1')
  await expect(reading('截断解在中心点')).toHaveText((8 / Math.PI ** 4).toFixed(6))
  await slider(/截断项数/).fill('20')
  await expect(reading('非零模态个数')).toHaveText('400')
  await lab.getByRole('combobox').selectOption('laplace')
  await expect(reading('非零模态个数')).toHaveText('20')
  await openSection('8.5 分离变数法小结')
  await slider(/模态序号/).fill('1')
  await expect(reading('波动周期')).toHaveText('4')
  await slider(/模态序号/).fill('2')
  await expect(reading('波动周期')).toHaveText('2')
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
