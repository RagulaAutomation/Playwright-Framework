import {test, expect} from '@playwright/test';
import  * as path from 'path';

test('file uploads', async({page})=>
{
 await page.goto("https://testpages.eviltester.com/pages/files/file-upload/")
 const filePath= path.join(__dirname, 'Uploads', 'one.txt');
 await page.setInputFiles("#fileinput", filePath); 
 await page.waitForTimeout(5000);
});

test.only('Multiple file uploads', async({page})=>
{
 await page.goto("https://uitestingplayground.com/upload")
 const file1= path.join(__dirname, 'Uploads', 'one.txt');
 const file2= path.join(__dirname, 'Uploads', 'two.txt');

 const frame=page.frameLocator("iframe[src='/static/upload.html']");
 await frame.locator("#browse").waitFor({state : 'attached'})

 await frame.locator("#browse").setInputFiles([file1,file2]); 
 await page.waitForTimeout(5000);
 
});