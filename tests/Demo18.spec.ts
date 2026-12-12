import{test, expect} from '@playwright/test';

test('Alert handle',async ({page})=>{

    await page.goto('https://testpages.eviltester.com/pages/basics/alerts-javascript/');

    page.once('dialog', async dialog =>{

        // check what type of dialogue is it

        expect(dialog.type()).toBe('alert');

        expect(dialog.message()).toContain('Show alert box')

        await dialog.accept();

        // verify that dialog box is handled successfully or not

        expect(page.getByText('You triggered and handled the alert dialog'));

        await page.waitForTimeout(6000)
    }

)});
