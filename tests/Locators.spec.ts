import {test,expect} from '@playwright/test';

test.only('Locators', async({page}) =>
{
 await page.goto("https://www.amazon.in/");
 await page.getByRole('button',{name: "Continue shopping"}).click();
//  await page.getByRole('searchbox',{name: "Search Amazon.in"}).fill("Laptop");
//  await page.getByRole('button',{name: "Go", exact: true}).click();
//  await page.waitForTimeout(5000);

 // class atribute 1/2 Matching
 await page.locator(".nav-input.nav-progressive-attribute").nth(0).fill("book");
 await page.waitForTimeout(5000);

})

test('Locators2', async({page}) =>
{
await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
const label=await page.getByLabel("Name:");
await expect(label).toBeVisible();
await page.getByPlaceholder("First Name").fill("Enter Name");
 await page.waitForTimeout(5000);
 await page.getByTitle("back to Selenium Tutorial").click();
 //await page.waitForTimeout(5000);
 await page.getByTitle("X").click();

})

// css selector , xpath 

test('Locator css3', async({page}) =>
{
   await page.goto("https://www.saucedemo.com/"); 
   await page.locator("#user-name").fill("standard_user");
   await page.locator("#password").fill("secret_sauce");
   await page.locator(".btn_action").click();
   await page.waitForTimeout(5000);

});