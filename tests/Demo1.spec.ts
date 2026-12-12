import { test, expect } from '@playwright/test';

test("Google test case", async ({ page }) => {



    await page.goto("https://www.google.com");

    let pageTitle = await page.title();

    console.log(pageTitle);

    let pageUrl = page.url();
    console.log(pageUrl);


});

test('dropdoen', async ({ page }) => {

    await page.goto('https://demo.guru99.com/test/newtours/register.php')

    await page.locator('input[name="firstName"]').fill('Rajkumar');
    await page.locator('input[name="lastName"]').fill('Gaikwad');
    await page.locator('input[name="phone"]').fill('123456789');
    await page.locator('input[name="userName"]').fill('raj@gmail.com')
    await page.locator('input[name="address1"]').fill('Mumbai')
    await page.locator('input[name="city"]').fill('Kharghar')
    await page.locator('input[name="state"]').fill('Maharashtra')
    await page.locator('input[name="postalCode"]').fill('410206')
    await page.locator('select[name="country"]').selectOption({ label: 'ANGOLA' })

    await page.waitForTimeout(6000)

    await page.locator('select[name="country"]').selectOption({ label: 'AUSTRALIA' })
    await page.waitForTimeout(5000);

    await page.locator('input[name="email"]').fill('rajkumar')
    await page.locator('input[name="password"]').fill('raj@123')

    await page.locator('input[name="confirmPassword"]').fill('raj@123')

    await page.locator('input[name="submit"]').click()

    await page.waitForTimeout(3000);

    await page.screenshot({ path: './screenshot/sauce.png' })

    await page.waitForTimeout(3000);

})

test('Sauce Demo', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator('input[id="user-name"]').fill('standard_user')
    await page.locator('input[id="password"]').fill('secret_sauce')
    await page.locator('input[name="login-button"]').click()

    await page.locator('select[data-test="product-sort-container"]').selectOption({ label: 'Price (high to low)' })


    await page.waitForTimeout(3000);

    await page.screenshot({ path: './scr/inventory_scr5.png' })
    await page.waitForTimeout(3000);



})

test('Demoqa', async ({ page }) => {

    await page.goto('https://demoqa.com/automation-practice-form')


    await page.locator('input[id="firstName"]').fill('Rajkumar')
    await page.locator('input[id="lastName"]').fill('Gaikwad')
    await page.locator('input[id="userEmail"]').fill('raj@gmail.com')
    await page.locator('input[id="gender-radio-1"]').click()
    await page.locator('input[id="userNumber"]').fill('1234567894')
    //await page.locator('div[class="subjects-auto-complete__input-container css-19bb58m"]').fill('Playwright')
    await page.locator('input[id="hobbies-checkbox-1"]').click()
    await page.locator('textarea[placeholder="Current Address"]').fill('Mumabi')

    await page.waitForTimeout(3000);
    
    await page.locator('textarea[placeholder="Current Address"]').fill('Mumbai')

    await page.locator('div[class="css-19bb58m"]').click()

    page.locator('div[role="option"]').filter({ hasText: 'Haryana' }).click()



    await page.locator('button[id="submit"]').click();
    await page.waitForTimeout(3000);
    await page.screenshot({ path: './screenshot2/scr6.png' })
    await page.waitForTimeout(3000);



})














