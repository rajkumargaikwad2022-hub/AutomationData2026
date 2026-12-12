
import { test, expect } from '@playwright/test';

test('Calender Handle', async ({ page }) => {

    test.setTimeout(90000);

    await page.goto('https://www.cleartrip.com/', { waitUntil: 'domcontentloaded' });

    await page.locator('svg[data-testid="closeIcon"]').click();
    await page.locator('div[class="sc-bdnzMm bHGYbg mr-2 mt-1"]').click();

    while (true) {

        let displaymonthandyear = await page.locator('div[class="DayPicker-Caption"]').nth(0).textContent();

        displaymonthandyear = displaymonthandyear?.trim() || '';

        console.log(displaymonthandyear);

        if (displaymonthandyear === 'January 2027') {

            await expect(page.locator('div[class="DayPicker-Caption"]').nth(0))
                .toHaveText('January 2027');

            console.log('Verified Month and Year: ' + displaymonthandyear);

            break;

        }
        else {

            await page.locator('svg[data-testid="rightArrow"]').click();

        }
    }

});
