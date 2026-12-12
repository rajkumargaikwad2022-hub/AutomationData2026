import { test, expect } from '@playwright/test';

test("Calendar Practice", async ({ page }) => {

    test.setTimeout(90000);

    await page.goto("https://www.cleartrip.com/");

    await page.locator("svg[data-testid='closeIcon']").click();

    //locate calender element
    await page.locator("div[data-testid='dateSelectOnward']").click();

    while (true) {

        let displaymonthandyear = await page.locator('div[class="DayPicker-Caption"]').nth(0).textContent();

        displaymonthandyear = displaymonthandyear?.trim() || '';

      //  console.log(displaymonthandyear);

        if (displaymonthandyear === 'January 2027') {

            await expect(page.locator('div[class="DayPicker-Caption"]').nth(0))
                .toHaveText('January 2027');

            console.log('Verified Month and Year: ' + displaymonthandyear);

            break;

        }
        else {

            await page.locator('svg[data-testid="rightArrow"]').click();


        }

        if (!displaymonthandyear) {
            throw new Error('January 2027 was not found in the calendar');

        }
    }
});