import {test,expect} from "@playwright/test"

test('Locators2', async({page}) =>
{

    // Hard Assertions
await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
await page.locator("#name").fill("Test User");
//await page.locator("#email").fill("Test Email");
await expect(page.locator("#name")).toHaveValue("Test User");

await page.locator("#gender").check();
await expect(page.locator("#gender")).toBeChecked();

await page.locator("#hobbies").check();
await expect(page.locator("#hobbies")).toBeChecked();

//nagitive assertions
await expect(page.locator("#email")).not.toHaveValue("Test Email");

// Soft Assertions
await expect.soft(page.locator("#Female")).toBeChecked();
await expect.soft(page.locator("#hobbies")).toBeChecked();

})


test('Locators E2E Updated', async({page}) =>
{
await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php/Engineer-BHello");
console.log("Test case executed successfully test B");
});