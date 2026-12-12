import { expect, test } from '@playwright/test'

test('参考链接在独立标签打开并保留教材位置', async ({ context, page }) => {
  await context.route('https://dlmf.nist.gov/**', route => route.fulfill({
    contentType: 'text/html',
    body: '<h1>Reference page</h1>',
  }))
  await page.goto('/')
  await page.getByRole('button', { name: '参考资料', exact: true }).click()
  const original = page.url()
  const reference = page.getByRole('link', { name: /NIST.*Complex Numbers/i })
  await expect(reference).toHaveAttribute('rel', 'noopener noreferrer')
  const opened = context.waitForEvent('page')
  await reference.click()
  const popup = await opened
  await expect(popup.getByRole('heading', { name: 'Reference page' })).toBeVisible()
  await popup.close()
  await expect(page).toHaveURL(original)
  await expect(reference).toBeInViewport()
})

test('桌面参考链接只提交一次，失败后可复制网址并重试', async ({ page, context }) => {
  const requests: { command: string; url: string }[] = []
  await page.exposeFunction('recordReference', (command: string, { url }: { url: string }) => {
    requests.push({ command, url })
    if (requests.length === 1) throw new Error('系统未能打开浏览器')
  })
  await page.addInitScript(() => {
    Object.assign(window, { __TAURI__: { core: { invoke: Reflect.get(window, 'recordReference') } } })
  })
  await page.goto('/')
  await page.getByRole('button', { name: '参考资料', exact: true }).click()
  const original = page.url()
  const reference = page.getByRole('link', { name: /NIST.*Complex Numbers/i })
  const request = { command: 'open_reference', url: 'https://dlmf.nist.gov/1.9.i' }
  await reference.click()
  await expect(page.getByRole('alert')).toContainText(request.url)
  expect(requests).toEqual([request])
  await reference.press('Enter')
  await expect.poll(() => requests).toEqual([request, request])
  await expect(page.getByRole('alert')).toHaveCount(0)
  await expect(page).toHaveURL(original)
  await expect(reference).toBeInViewport()
  expect(context.pages()).toHaveLength(1)
})

test('导航、数学公式和参考解答', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: '复数与复数运算' })).toBeVisible()
  await expect(page.locator('.reading .katex').first()).toBeVisible()
  await expect(page.locator('.katex-error')).toHaveCount(0)
  await page.getByRole('button', { name: '练习', exact: true }).click()
  await page.getByText('展开参考解答').click()
  await expect(page.getByText('点在第三象限', { exact: false })).toBeVisible()
  await page.getByRole('link', { name: '课程总览' }).click()
  await expect(page.getByText(/13 章 · 54 节 · \d+ 节开放/)).toBeVisible()
  await page.getByRole('link', { name: /13\.2\s+拉普拉斯变换法/ }).click()
  await expect(page.getByRole('heading', { name: '拉普拉斯变换法', exact: true, level: 1 })).toBeVisible()
})

test('学习记录在重载后保留', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: '收藏本节' }).click()
  await page.getByRole('button', { name: '学习笔记' }).filter({ visible: true }).click()
  await page.getByRole('textbox').fill('乘以 i，向量逆时针转四分之一圈。')
  await page.getByRole('button', { name: '保存笔记' }).click()
  await page.getByRole('button', { name: '标记为已学完' }).click()
  await expect(page.getByRole('button', { name: '已完成' })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('button', { name: '取消收藏' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('button', { name: '已完成' })).toBeVisible()
  await page.getByRole('button', { name: '学习笔记' }).filter({ visible: true }).click()
  await expect(page.getByRole('textbox')).toHaveValue('乘以 i，向量逆时针转四分之一圈。')
})

test('生产构建断网后可重载教材和操作图形', async ({ context, page }) => {
  const externalRequests: string[] = []
  page.on('request', request => { if (request.url().startsWith('https://')) externalRequests.push(request.url()) })
  await page.goto('/')
  await expect(page.getByRole('button', { name: '离线资源 · 离线可用' })).toBeVisible({ timeout: 20_000 })
  await context.setOffline(true)
  await page.reload()
  await expect(page.getByRole('heading', { name: '复数与复数运算', level: 1 })).toBeVisible()
  await expect(page.locator('.katex-error')).toHaveCount(0)
  await page.getByRole('button', { name: '交互实验' }).click()
  const plot = page.locator('.vector-plot .cartesianlayer')
  await expect(plot).toBeVisible()
  const operation = page.getByRole('combobox', { name: '运算', exact: true })
  await operation.selectOption('multiply')
  const result = page.getByRole('row', { name: /^z × w/ })
  await expect(result.getByRole('cell').nth(0)).toHaveText('0')
  await expect(result.getByRole('cell').nth(1)).toHaveText('5')
  await operation.selectOption('divide')
  for (const label of ['w 的实部', 'w 的虚部']) {
    await page.getByRole('slider', { name: new RegExp(label) }).fill('0')
  }
  await expect(page.getByRole('alert')).toHaveText('除数 w 为 0，商无定义。')
  await page.getByRole('button', { name: '重置' }).click()
  await expect(page.getByRole('row', { name: /^z \+ w/ })).toBeVisible()
  expect(externalRequests).toEqual([])
})

test('首次断网打开 §1.2 时可加载网格、切换函数与移动探针', async ({ context, page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: '离线资源 · 离线可用' })).toBeVisible({ timeout: 20_000 })
  await context.setOffline(true)
  await page.getByRole('link', { name: '1.2 复变函数', exact: true }).click()
  await page.reload()
  await expect(page.getByRole('heading', { name: '复变函数', level: 1 })).toBeVisible()
  await expect(page.locator('.reading .katex').first()).toBeVisible()
  await expect(page.locator('.katex-error')).toHaveCount(0)
  await page.getByRole('button', { name: '交互实验' }).click()
  for (const title of ['输入平面 z', '像平面 w']) {
    await expect(page.getByRole('img', { name: new RegExp(title) }).locator('.cartesianlayer')).toBeVisible()
  }
  const functionPicker = page.getByRole('combobox', { name: '映射函数' })
  const image = page.getByRole('row', { name: /^像点 w/ }).getByRole('cell')
  await expect(image).toHaveText(['0', '2'])
  await page.getByRole('slider', { name: '探针实部' }).fill('-1')
  await page.getByRole('slider', { name: '探针虚部' }).fill('-1')
  await expect(image).toHaveText(['0', '2'])
  await functionPicker.selectOption('conjugate')
  await expect(image).toHaveText(['-1', '1'])
  await functionPicker.selectOption('exponential')
  await page.getByRole('slider', { name: '探针实部' }).fill('0')
  await page.getByRole('slider', { name: '探针虚部' }).fill('0')
  await expect(image).toHaveText(['1', '0'])
  await page.getByRole('button', { name: '重置' }).click()
  await expect(functionPicker).toHaveValue('square')
  await expect(image).toHaveText(['0', '2'])
  await expect(page.getByRole('alert')).toHaveCount(0)
})
