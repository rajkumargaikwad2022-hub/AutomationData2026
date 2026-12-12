import { test, expect } from '@playwright/test';

test('Test case for login functionality', async ({ page }) => {

    await page.goto('https://ui.freecrm.com/login');

    await page.locator('input[id="email"]').fill('prafulp1010@gmail.com');

    await page.locator('input[id="password"]').fill("Pr@ful0812");


    // Click Login button
    await page.getByRole('button', { name: 'Login' }).click();


    // Handle alert popup on dashboard
    page.once('dialog', async (dialog) => {

        console.log(dialog.message());

        await dialog.accept();

    });



    await page.getByText('Contacts').click();

    await page.getByText('Create').click();


    await page.locator('input[id="first-name"]').fill('Rajkumar');
    await page.locator('input[id="last-name"]').fill('Gaikwad');
    await page.locator('input[id="middle-name(s)"]').fill('abc')

    await page.getByPlaceholder('Email').fill('raj@gmail.com');
    await page.waitForTimeout(2000);

    await page.locator('select[id="category"]').selectOption({ label: 'Customer' });
    // await page.locator('id="category"').getByRole('option').filter({hasText:'Customer'}).click();
    await page.waitForTimeout(2000);
    await page.locator('select[id="status"]').selectOption({ label: 'New' });
   
    

    const textarea = page.locator('textarea[class="_textarea_1hcox_39 "]').fill('customer interested')

  
page.locator('select[aria-label="Network"]').filter({hasText:'Linkedin'});




});
