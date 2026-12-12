import { test , chromium } from "@playWright/test";
test("dropdown testcases", async () => {
test.setTimeout(100000);

let browser= await chromium.launch({headless:false});
let page =await browser.newPage();
    await page.goto("https://ui.freecrm.com/login");
    await page.waitForTimeout(5000);

    await page.locator("input[id='email']").fill("prafulp1010@gmail.com");
    await page.locator("input[id='password']").fill("Pr@ful0812");
    await page.locator("._submitBtn_15460_48").click();
        await page.waitForTimeout(5000);


//click on contact link
await page.locator("//a[@href='/contacts']/span[text()='Contacts']").click();

await page.locator("//button[@class='_button_wj1zv_1 _primary_wj1zv_33 _sm_wj1zv_28']").click();
    await page.waitForTimeout(5000);


//enterfirstname lastname
await page.locator("input[id='first-name']").fill("Pratibha");
await page.locator("input[id='last-name']").fill("shelke");
// //select lead category by visible text
await page.locator("select[id='category']").selectOption({label:'Lead'});



// //select active status by value
await page.locator("select[id='status']").selectOption({value: 'Active'});
    await page.waitForTimeout(5000);

//Select any one time zone

    await page.waitForTimeout(3000);

await page.locator("//span[@class='_ddTriggerLabel_9l9pn_132']").click();
await page.getByText("Africa/Abidjan (GMT+0)").click();


//select Google source index position
//await page.locator("select[aria-label='Network']").selectOption({index :'2'}).click();
    await page.waitForTimeout(3000);

await page.screenshot({path:"./screenshot/abc.png" , fullPage:true});


});