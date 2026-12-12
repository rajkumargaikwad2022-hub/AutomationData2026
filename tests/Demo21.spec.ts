import { test, expect } from '@playwright/test';

test('test on Pagination', async ({ page }) => {

    await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html?utm_source=chatgpt.com');

    const table = page.locator('table[id="example"]');

    const columns = table.locator('thead tr th');
    // count totol number of columns
    const totalColumns = await columns.count();
   expect(totalColumns).toBeGreaterThan(0);

    console.log('Total number of columns: ', totalColumns);
    const columnames = await columns.allTextContents();
    console.log('Columns names: ', columnames);
    // locate pagination buttons that contains 1,2,3 include , previous < and next > excude

    const pages = page.getByRole('link', { name: /^\d+$/ });

   expect(pages.first()).toBeVisible();
    // count total pages
    const totalPages = await pages.count();
    console.log('Total pages: ', totalPages);

    expect(totalPages).toBeGreaterThan(0);

    const rows = table.locator('tbody tr');

    for (let p = 0; p < totalPages; p++) {
        await pages.nth(p).click();
        
        const totalrows = await rows.count();
     
        // use forloop to iterate pages
        for (let i = 0; i < totalrows; i++) {
            const row = rows.nth(i);
               // now we will locate rows
            const cells = row.locator('td');

            for (let j = 0; j < await cells.count(); j++) {
                console.log(await cells.nth(j).textContent());

            }

            console.log('--------------------------------------------')
        }
    }

});