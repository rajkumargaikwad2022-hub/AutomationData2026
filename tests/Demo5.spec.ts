import{test, expect} from '@playwright/test';

test('Handle Dropdown with Belgium', async ({page})=>{
//test.setTimeout(5000);
await page.goto('https://practice.expandtesting.com/dropdown');

const countrydropdown= page.locator('//select[@id="country"]');

await countrydropdown.selectOption({label:'Belgium'});

await expect(countrydropdown).toHaveValue('BE');

await page.screenshot({path:'./Screenshot5/Belgium.png',fullPage:true})


});

test('Handle drop_down without select tag',async ({page})=>{

    await page.goto('https://demoqa.com/automation-practice-form');

	
			//Locate State dropdown and click on it

			await page.locator("#react-select-3-placeholder").click();
		
			//locate all dropdown value, then use filter() method with hasText condition and click on it

			await page.locator("div[role='option']").filter({hasText : 'Haryana'}).click();


})