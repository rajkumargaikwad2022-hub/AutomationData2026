import{test, expect} from '@playwright/test';

test('handle frame', async ({page})=>{
//await page.goto('https://demoqa.com/frames?utm_source=chatgpt.com');
await page.goto('https://the-internet.herokuapp.com/iframe?utm_source=chatgpt.com');

// count frames
let allFrames= page.frames();



console.log('Total Number of Frames :',allFrames.length)

await page.screenshot({path:'./screenshot.png',fullPage:true});


await page.waitForTimeout(6000);


})