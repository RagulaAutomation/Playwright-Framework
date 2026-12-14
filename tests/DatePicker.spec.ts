import {test,expect} from "@playwright/test";

test('Handling Date picker', async({page})=>
{
  await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
  
  //await page.locator(".form-control.valid").fill("11/18/2026");
  await page.getByLabel("Date of Birth:").fill("2026-11-18");
  await expect(page.getByLabel("Date of Birth:")).toHaveValue("2026-11-18");
  
  await page.waitForTimeout(5000);
});

test('Handling Date pickers', async({page})=>
{
  await page.goto("https://www.globalsqa.com/demo-site/datepicker/#google_vignette");
  
  const frame=await page.frameLocator("(//iframe[@class='demo-frame'])[1]");
  await frame.locator("(//input[@id='datepicker'])[1]").click();
//   await frame.locator("text='12");
//   await expect(frame.locator("(//input[@id='datepicker'])[1]")).toHaveValue("11/12/2026")
 
const date=new Date();
console.log(date);
const currentDate=date.getDate();
console.log(`currentDate:" ${currentDate}"`);

//11/18/2026  month/date/year
const today=new Date();
const currentDay=today.getDate();
console.log(currentDay);
const currentMonth=today.getMonth()+1;
console.log(currentMonth);
const currentfullyear=today.getFullYear();
console.log(currentfullyear);

const formatDate=`${currentMonth}/${currentDay}/${currentfullyear}`;
console.log(formatDate);

const datePickerValue= await frame.locator("(//input[@class='hasDatepicker'])[1]").inputValue();
console.log("Date picker Value :",datePickerValue);

const actualDate=new Date(datePickerValue);
const expectedDate=new Date(formatDate);

await expect(actualDate.getTime()).toBe(expectedDate.getTime());

  await page.waitForTimeout(3000);
});

test.only('Handling custom Date picker', async({page})=>
{  
 await page.goto("https://www.globalsqa.com/demo-site/datepicker/#google_vignette");
  
  const frame=await page.frameLocator("(//iframe[@class='demo-frame'])[1]");
  await frame.locator("(//input[@id='datepicker'])[1]").click();

  const targetyear=2027;
  const targetMonth="March";
  const targetDate="2";

  while(true)
  {
    const displayerText=await frame.locator(".ui-datepicker-year").textContent()||'0';
    console.log(displayerText);
    const displayYear=parseInt(displayerText);
    console.log(displayYear);

     if(displayYear===targetyear)
  {
    break;
  }
  if (displayYear < targetyear) // 2025 < 2026
    {
    await frame.locator(".ui-icon.ui-icon-circle-triangle-e").click();
    }

    else{
        await frame.locator(".ui-icon.ui-icon-circle-triangle-w").click();
    }
  }

while(true)
{
    const displayMonth=await frame.locator(".ui-datepicker-month").textContent();
    console.log(displayMonth);

    if(displayMonth===targetMonth)
    {
        break;
    }
    else{
        await frame.locator(".ui-icon.ui-icon-circle-triangle-e").click();
    }
}

 await frame.locator(`text="${targetDate}"`).click();
  await page.waitForTimeout(5000);
});