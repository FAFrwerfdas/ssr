import { test, expect } from '@playwright/test'

test.describe('WorkFlow E2E и Regression-сценарии', () => {
  test('Полный цикл: login -> create request -> assign -> change status -> comment -> logout', async ({ page }) => {
    const uniqueTitle = `E2E Заявка ${Date.now()}`

    await page.goto('/login')
    await page.waitForLoadState('networkidle')
    await page.fill('input[type="email"]', 'operator@workflow.ru')
    await page.fill('input[type="password"]', 'password123')
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/requests')

    await page.reload()
    await expect(page).toHaveURL('/requests')
    await expect(page.locator('h1')).toContainText('Заявки')

    await page.click('text=+ Создать заявку')
    await expect(page).toHaveURL('/requests/new')
    await page.waitForLoadState('networkidle')
    await page.fill('input[type="text"]', uniqueTitle)
    await page.fill('textarea', 'Автоматический E2E-тест создания и обработки заявки')
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL(/\/requests\/\d+/)
    await expect(page.locator('h1')).toContainText(uniqueTitle)

    const selects = page.locator('select.form-control')
    await selects.nth(0).selectOption('in_progress')
    await expect(page.locator('.badge')).toContainText('В работе')
    await selects.nth(1).selectOption({ index: 1 })

    await page.fill('textarea', 'Комментарий из Playwright E2E')
    await page.click('button:has-text("Отправить")')
    await expect(page.locator('text=Комментарий из Playwright E2E')).toHaveCount(1)

    await page.click('button:has-text("Выйти")')
    await expect(page).toHaveURL('/login')

    await page.goto('/requests')
    await expect(page).toHaveURL('/login')
  })

  test('Публичный SSR-портал, SEO и 404 для несуществующей статьи', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/WorkFlow/)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /http:\/\/localhost:3000\//)

    const response = await page.goto('/articles/non-existent-slug')
    expect(response?.status()).toBe(404)
  })
})
