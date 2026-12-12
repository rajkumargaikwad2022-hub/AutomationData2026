import { test, expect } from '@playwright/test';

test('Pagination Testing', async ({ page }) => {

    await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html');

    const table = page.locator('#example');
    const columns = table.locator('thead tr th');

    console.log('Total Columns:', await columns.count());
    console.log('Column Names:', await columns.allTextContents());

    const pages = page.getByRole('link', { name: /^\d+$/ });
    await expect(pages.first()).toBeVisible();

    const totalPages = await pages.count();
    console.log('Total Pages:', totalPages);

    const rows = table.locator('tbody tr');

    // Iterate through pages
    for (let p = 0; p < totalPages; p++) {

        await pages.nth(p).click();

        const totalRows = await rows.count();

        // Iterate through rows
        for (let i = 0; i < totalRows; i++) {

            const cells = rows.nth(i).locator('td');
            const totalCells = await cells.count();

            // Iterate through cells
            for (let j = 0; j < totalCells; j++) {

                console.log(await cells.nth(j).textContent());
            }
        }
    }
});