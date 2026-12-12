import{test, expect} from '@playwright/test';

test('Locators css selector id value only', async ({page})=>{
    await page.goto('https://www.saucedemo.com/');

   await  page.locator('#user-name').fill('standard_user');
   await page.locator('#password').fill('secret_sauce');
   await page.locator('#login-button').click();

   await page.waitForTimeout(5000);
})


test('Locators css selector classvalue only',async ({page})=>
{
    await page.goto('https://www.saucedemo.com/')

    await page.locator('input[data-test="username"]').fill('standard_user');
    await page.locator('input[data-test="password"]').fill('secret_sauce');

    await page.locator('.btn_action').click();



});

test('Test On Free CRM', async ({page})=>{

    await page.goto('https://ui.freecrm.com/login');

    await page.locator('input._4gilv_19').fill('prafulp1010@gmail.com');



})