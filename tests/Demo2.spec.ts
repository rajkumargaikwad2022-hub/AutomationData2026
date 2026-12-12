import{test,chromium} from "playwright/test";

test("Google Test Case", async()=>{

    let browser=await chromium.launch({headless:false});

    args: ['--start-maximized']

let page=await browser.newPage();

await page.goto("https://www.amazon.in");

let title=await page.title();

console.log(title);

let url=await page.url();

console.log(url);







});

