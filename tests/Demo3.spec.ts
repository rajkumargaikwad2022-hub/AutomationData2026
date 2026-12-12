import{test,chromium} from"@playwright/test";

test("Register new student" ,async()=>{

    let browser=await chromium.launch({headless:false});

    //complete browser

  

    let page=await browser.newPage();

    await page.goto("https://demoqa.com/automation-practice-form");

    await page.locator("#firstName").fill("John");
    await page.locator("#lastName").fill("kenley");




});