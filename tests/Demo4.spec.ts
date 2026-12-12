import { test, expect } from '@playwright/test';

test('Select remaining and deselect checked checkboxes', async ({ page }) => {

    test.setTimeout(6000)
    await page.goto('https://www.techlistic.com/p/selenium-practice-form.html',{waitUntil:'domcontentloaded'});

    const checkboxes = page.locator('input[name="tool"]');

    const count = await checkboxes.count();

    for (let i = 0; i < count; i++) {

        const checkbox = checkboxes.nth(i);

        if (await checkbox.isChecked()) {
            await checkbox.uncheck();
        } else {
            await checkbox.check();
        }

    }

    
});



test('using helper function', async ({ page }) => {

   
    await page.goto('https://www.techlistic.com/p/selenium-practice-form.html',{waitUntil:'domcontentloaded'});

const allcheckbox= await page.locator('//input[@type="checkbox"]').all();


for(const checkbox of allcheckbox)
{
    await checkbox.check();
}



//await checkbox .first().check();

//await checkbox.last().check();

//await checkbox.nth(3).check()



await page.waitForTimeout(6000);

});