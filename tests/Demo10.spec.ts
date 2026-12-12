import { test, expect } from '@playwright/test';

test('Calender Handle', async ({ page }) => {


    test.setTimeout(90000);

    await page.goto('https://www.cleartrip.com/', { waitUntil: 'domcontentloaded' });

    await page.locator('svg[data-testid="closeIcon"]').click();
    await page.locator('div[class="sc-bdnzMm bHGYbg mr-2 mt-1"]').click();

    while (true) {

        let displaymonthandyear = page.locator('div[class="DayPicker-Caption"]"]');

        console.log(displaymonthandyear);

        if (displaymonthandyear == 'January 2027') {
            page.locator('div[class="DayPicker-Month"]').nth(0).click();

            break;
            await page.waitForTimeout(5000);

        }
        else {
            await page.locator('svg[data-testid="rightArrow"]').click();


        }
    }

});