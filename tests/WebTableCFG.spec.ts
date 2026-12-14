import {test,expect} from '@playwright/test';

test('WebTable Check', async ({ page }) => {
  await page.goto('https://qavbox.github.io/demo/webtable/');
  const table = page.locator('#table01');
  await expect(table).toBeVisible();
  let rowCount = await table.locator('#table01 tbody tr').count();
  console.log(`Number of rows in the table: ${rowCount}`);
     //await expect(rowCount).toBe(3);

    await page.locator("#table01 tbody tr:nth-child(2) td:nth-child(3)").click();
     await page.waitForTimeout(10000);
  for (let i = 0; i < rowCount; i++) 
    {
    const row = table.locator(`#table01 tbody tr:nth-child(${i + 1})`);
    const CodeUI_Text= await table.getByText('Coded UI').textContent();
    if(CodeUI_Text === 'Coded UI')
    {
     await table.locator('#table01 tbody tr:nth-child(3) td:nth-child(1)').check();
    await page.waitForTimeout(10000);
        }
  
      else {
        console.log(`Row ${i + 1} does not contain 'Coded UI'`);
      }    
    
  }
   
});



test.only('WebTable Selenium', async ({ page }) => {
  await page.goto('https://qavbox.github.io/demo/webtable/');
  const table = page.locator('#table01');
 const sel=await page.locator("#table01 tbody tr:nth-child(2) td:nth-child(3)").textContent();
 await page.locator('#table01 tbody tr:nth-child(2) td:nth-child(1)').click();
 if(sel==='Selenium')
 {
  await page.locator('#table01 tbody tr:nth-child(2) td:nth-child(1)').check();
 }
    await page.waitForTimeout(10000);  
});

















