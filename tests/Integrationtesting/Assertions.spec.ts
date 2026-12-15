import {test,expect} from '@playwright/test';

test('Assertions', async({page}) =>
{
   await page.goto("https://www.saucedemo.com/"); 
   await expect(page).toHaveTitle("Swag Labs")
   await expect(page).toHaveURL("https://www.saucedemo.com/");
   const logo= await page.locator(".login_logo");
   await expect(logo).toBeVisible();

   //parent to child xpath
   const userNames= await page.locator("#login_credentials h4");
   await expect(userNames).toHaveText("Accepted usernames are:")

   //some text   parent to child xpath
   const partialtext= await page.locator(".login_password h4");
   await expect(partialtext).toContainText("all"); //Password for all users:

   const attributevalue= await page.locator("#user-name");
   await expect(attributevalue).toHaveAttribute("placeholder","Username");
   await expect(attributevalue).toHaveClass("input_error form_input")
   await expect(page.locator("#user-name")).toHaveAttribute("placeholder","Username");

})

test('Assertions E2E UpdatedS', async({page}) =>
{
   await page.goto("https://www.saucedemo.com/"); 
   await expect(page).toHaveTitle("Swag Labs")
});
