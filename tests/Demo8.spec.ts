import { test, expect } from '@playwright/test';

test('Handle Multiple Dropdown using values', async ({ page }) => {

    await page.goto('https://testpages.eviltester.com/pages/forms/html-form/');
    const multiselect= page.locator('//select[@name="multipleselect[]"]');

    await multiselect.selectOption([{value:'ms1'},{value:'ms2'}]);


});

test('Handle Multiple Dropdown using labels', async ({ page }) => {

    await page.goto('https://testpages.eviltester.com/pages/forms/html-form/');

    const multipselect=page.locator('//select[@name="multipleselect[]"]');

    await multipselect.selectOption([{label:'Selection Item 1'},{label:'Selection Item 4'}]);

    await expect(multipselect.locator('option:checked')).toContainText(['Selection Item 1','Selection Item 4']);

    await page.waitForTimeout(5000);
});