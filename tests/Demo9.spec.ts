import { test } from '@playwright/test';

test("Calendar Practice", async ({ page }) => {
    test.setTimeout(90000);
    await page.goto("https://www.cleartrip.com/");

    await page.locator("svg[data-testid='closeIcon']").click();
    //locate dropdown element
    await page.locator("div[data-testid='dateSelectOnward']").click();

    while (true) {

        let displayMonthYear = await page.locator("div[class='DayPicker-Caption']").nth(0).innerText();

       // console.log(displayMonthYear);

        if (displayMonthYear == "August 2027") {

            await page.locator(".DayPicker-Month").nth(0).locator(".day-gridContent").filter({ hasText: /^12$/ }).click();
            //await page.waitForTimeout(5000);
            break;
        }
        else {
            await page.locator("svg[data-testid='rightArrow']").click();
        }
    }
    await page.screenshot({ path: './screenshot/pqr.png', fullPage: true });
    await page.waitForTimeout(10000);
});
//await page.locator(".DayPicker-Month").nth(0).locator(".day-gridContent").filter({hasText : '11'}).click();