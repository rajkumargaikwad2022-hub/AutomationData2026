import{test, expect} from '@playwright/test';

test('Test on Pagination Table', async ({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

const table= page.locator('table[id="productTable"]');
const pages = page.getByRole('link', { name: /^\d+$/ });
//const pages = page.locator('#pagination a');

const totalPages= await pages.count();

for(let p=0;p< totalPages; p++)
{
    await pages.nth(p).click();

    const row=table.locator('tbody tr').filter({hasText:'Router'});
    if(await row.count()>0)
    {
        const checkbox= row.getByRole('checkbox');
        await checkbox.check();

        expect(checkbox).toBeChecked();
        return;
    }

}
throw new Error('Router Not Found');
await page.waitForTimeout(5000);

});