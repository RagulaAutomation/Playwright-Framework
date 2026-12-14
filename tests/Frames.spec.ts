import {test,expect, errors} from "@playwright/test";

test('Frames', async({page})=>
{
await page.goto("https://testpages.eviltester.com/pages/embedded-pages/frames/");
const noOfFrames=await page.frames();
console.log(`no of frames : ${noOfFrames.length}`);

const frame1=page.frame({name : 'Left'});

//frame1.waitForSelector("h1"); compile time error
if(frame1)
{
const ele=await frame1.waitForSelector("h1",{state : "visible"});
const text=frame1.locator("h1");
await expect(text).toHaveText("Left");
}
else
{
    console.error("the left frame is not present on the page")
}

});

test.only('Frames By Using URL', async({page})=>
{
await page.goto("https://testpages.eviltester.com/pages/embedded-pages/frames/");
const noOfFrames=await page.frames();
console.log(`no of frames : ${noOfFrames.length}`);
noOfFrames.forEach(frame=>
{
    console.log(frame.url());
}
)
 // partial url
 //full url https://testpages.eviltester.com/frame-includes/middle.html
const frame2=page.frame({url : /Leftframe-includes middle.html/});


if(frame2)
{
const ele=await frame2.waitForSelector("h1",{state : "visible"});
const text=frame2.locator("h1");
await expect(text).toHaveText("Middle");
}
else
{
    console.error("the middle frame is not present on the page")
}

});



test.only('Frames By Using Index', async({page})=>
{
await page.goto("https://testpages.eviltester.com/pages/embedded-pages/frames/");
const noOfFrames=await page.frames(); //returns Array

const frameRight= noOfFrames[4];
await expect(frameRight.locator("h1")).toHaveText("Right");
});


test.only('Nasted Frame', async ({ page }) => 
        {
  
    await page.goto('https://play1.automationcamp.ir/frames.html');
    const parentFrame= page.frameLocator("#frame1"); // page.frame({name : 'nameofframe'})
    const childframe=parentFrame.frameLocator("#frame2");
    await childframe.locator("#click_me_2").click();

    await expect(childframe.locator("#click_me_2")).toHaveText("Clicked");
});