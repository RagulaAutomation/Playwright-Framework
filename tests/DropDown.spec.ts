import {test,expect} from "@playwright/test";

test('DropDown', async({page})=>
{
await page.goto("https://www.amazon.in/");
await page.getByRole('button',{name: "Continue shopping"}).click();
await page.locator("#searchDropdownBox").selectOption("Alexa Skills");
await page.locator("#searchDropdownBox").selectOption({label: 'Amazon Devices'});
await page.locator("#searchDropdownBox").selectOption({index:2});

await page.selectOption("#searchDropdownBox", {label: 'Amazon Devices'});

const optionValue= await page.locator("#searchDropdownBox").inputValue();
await expect(optionValue).toBe("search-alias=amazon-devices"); // inner value

const selectedOption= await page.locator("#searchDropdownBox option:checked").textContent();
expect(selectedOption).toBe("Amazon Devices");

//const allOptions= await page.locator("#searchDropdownBox option").textContent();
const countOfElements= await page.locator("#searchDropdownBox option").count();
console.log(countOfElements);
expect(countOfElements).toBe(46);
await page.waitForTimeout(5000);

});

    test.only('Custom Drop down', async ({ page }) => 
        {
    // Login
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.locator("button[type='submit']").click();
    await expect(page.locator('.oxd-topbar-header-title')).toBeVisible();

    // Click user dropdown
    await page.locator('.oxd-userdropdown-tab').click();

    // Select Support
    await page.locator("[role='menuitem']",{ hasText: 'Support' }).click();

    await expect(page.locator('.orangehrm-sub-title')).toHaveText('Customer Support');

    // Navigate to Leave
    await page.locator('.oxd-main-menu-item--name',{hasText: 'Leave'}).click();

    // Handle custom dropdown
    await page.waitForSelector('.oxd-multiselect-wrapper .oxd-select-text');

    await page.locator('.oxd-multiselect-wrapper .oxd-select-text').click();

});
