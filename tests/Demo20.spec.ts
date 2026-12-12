import { test, expect } from '@playwright/test';

test('Test for Pagination', async ({ page }) => {

    await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html?utm_source=chatgpt.com')

    const pages = page.getByRole('link', { name: /^\d+$/ });

    await page.waitForTimeout(5000);
    await expect(pages.first()).toBeVisible();

    const totalPages = await pages.count();

    console.log('Total Pages : ', totalPages);

    await page.waitForTimeout(5000);

    await page.screenshot({ path: 'screenshot/pages.png', fullPage: true });

    await page.waitForTimeout(5000);


})