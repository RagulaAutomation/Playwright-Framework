import {test,expect} from "@playwright/test"

test.skip('InputBox', async({page}) =>
{
await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
await page.locator("#headingOne .accordion-button.collapsed").click();
await page.getByText("Text Box").click();
await expect(page).toHaveTitle("Selenium Practice - Text Box");
await expect(page.locator("#TextForm h1")).toHaveText("Text Box");
await page.getByPlaceholder("Full Name").fill(" Test User");
await page.getByPlaceholder("name@example.com").fill("TestUser@test.com");
await page.getByPlaceholder("Currend Address").fill("Currend Address: test area, test buzar");
await page.getByPlaceholder("Password").fill("Password");
await page.locator(".btn.btn-primary").click();

});

test('InputBox Error Message', async({page}) =>
{
await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
await page.locator("#headingOne .accordion-button.collapsed").click();
await page.getByText("Text Box").click();
await expect(page).toHaveTitle("Selenium Practice - Text Box");
await expect(page.locator("#TextForm h1")).toHaveText("Text Box");

//with out enter the deails click on login button in ui there is no error so how to validate
await page.locator(".btn.btn-primary").click();
//await expect(page.getByLabel("This field is required.")).toBeAttached();
//strict mode violation: getByLabel('This field is required.') resolved to 4 elements:

await expect(page.locator("#fullname-error")).toBeAttached();
const errorLabel= await page.locator("#fullname-error");
const errorMsg=await errorLabel.textContent();
console.log(errorMsg);
expect(errorMsg).toContain("This field is required.");
console.log("Done");
});

test.only('Radio Button', async({page}) =>
{
await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
await page.locator("#headingOne .accordion-button.collapsed").click();
await page.getByText("Radio Button").click();
await expect(page).toHaveTitle("Selenium Practice - Radio Button");
await expect(page.locator("form h1")).toHaveText("Radio Button");

await expect(page.locator("input[value='igottwo']")).not.toBeChecked();
await expect(page.locator("input[value='igotthree']")).not.toBeChecked();
await expect(page.locator("input[value='option3']")).toBeDisabled();

await page.locator("input[value='igottwo']").check();
await expect(page.locator("input[value='igottwo']")).toBeChecked();
await expect(page.locator("#check")).toHaveText("You have checked Yes");

await page.locator("input[value='igotthree']").check();
await expect(page.locator("#check1")).toHaveText("You have checked Impressive");
await expect(page.locator("#check")).not.toBeVisible();
});