import { test , expect} from "@playwright/test";

test("Free CRM Application Test Cases", async ({ page }) => {
  await page.goto("https://ui.freecrm.com/login");

  await page.locator("input#email").fill("prafulp1010@gmail.com");

  await page.locator("input._withTrailing_4gilv_63").fill("Pr@ful0812");

  await page.locator("button._primary_wj1zv_33").click();

  //ul._navList_3as89_80 > li > a[href='/contacts']
  await page.locator("ul._navList_3as89_80 a[href='/contacts']").click();

  await page.locator("button._primary_wj1zv_33").click();

  await page.locator("input#first-name").fill("Mohit");

  await page.locator("#last-name").fill("Kadam");

  await page.locator("input._checkbox_1hcox_27").nth(1).click();

  await page
    .locator(
      "//span[text()='Do not Email']/following-sibling::label/child::input",
    )
    .click();

  await page.locator("._primary_wj1zv_33").click();
});