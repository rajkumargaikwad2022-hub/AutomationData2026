import {  test} from "@playWright/test";
test("calendar", async ({page}) => {
test.setTimeout(100000);
    await page.goto("https://www.irctc.co.in/nget/train-search");
    await page.waitForTimeout(6000);

    await page.getByRole('button',{name:'English'});

 await   page.locator("[id='jDate']").click();

    while(true){
await page.waitForTimeout(3000);
        let actualmonth=await page.locator("span[class='ui-datepicker-month ng-tns-c69-9 ng-star-inserted']").innerText();
        let actualyear = await page.locator("span[class='ui-datepicker-year ng-tns-c69-9 ng-star-inserted']").innerText();

        if(actualmonth== "January" && actualyear=="2027"){
    //capture alldates

    await page.locator("td[class='ng-tns-c69-9 ng-star-inserted']").filter({hasText:'20'}).click();
    break;
}
  else{await page.locator("span[class='ui-datepicker-next-icon pi pi-chevron-right ng-tns-c69-9']").click();
}}  
await page.waitForTimeout(3000);

await page.screenshot({path:"./screenshot/calendar1.png", fullPage:true});
});