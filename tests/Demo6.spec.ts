import {test, expect}from "@playwright/test";

test('has title',async({page})=>{

await page.goto('https://playwright.dev/');

await expect(page).toHaveTitle(/Playwright/);



});

test('get started lin',async({page})=>{

    await page.goto('https://playwright.dev/');

    await page.getByRole('link',{name:'Get started',exact:true}).click();
   await page.waitForTimeout(6000);

    await expect(page.getByRole('heading',{name:'Installation', exact:true})).toBeVisible();
});