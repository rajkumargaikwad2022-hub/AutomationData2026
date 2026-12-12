import { test, expect } from '@playwright/test';

test('Select multiple products', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const table = page.locator('#productTable');
    const pages = page.getByRole('link', { name: /^\d+$/ });

    const totalPages = await pages.count();

    const products = ['Router', 'Desktop Computer'];
    let selected = 0;

    for (let p = 0; p < totalPages; p++) {

        await pages.nth(p).click();

        for (const product of products) {

            const row = table.locator('tbody tr').filter({ hasText: product });

            if (await row.count() > 0) {

                const checkbox = row.getByRole('checkbox');

                await checkbox.check();
                await expect(checkbox).toBeChecked();

                selected++;
            }
        }

        if (selected === products.length)
            return;
    }

    throw new Error('All products were not found');
});