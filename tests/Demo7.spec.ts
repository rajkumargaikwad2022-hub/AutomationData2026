import{test,expect}from '@playwright/test';

test.describe('navigation',()=>{

test.beforeEach(async({page})=>{
//go to the starting url before each test

await page.goto('https://playwright.dev/');

});

test('main navigation',async({page})=>{

    //assertion use the expect api

    await expect(page).toHaveURL('https://playwright.dev/');
});

});

test('main navigation',async({page})=>{

    const pageTitle=await page.title();
    console.log("PageTitle :"+pageTitle);

    

   
});


