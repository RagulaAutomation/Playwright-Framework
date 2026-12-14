import {test,expect} from "@playwright/test"

test('CheckBox Validation', async({page}) =>
{
await page.goto("https://www.tutorialspoint.com/selenium/practice/check-box.php");
await page.waitForTimeout(5000);
await page.locator("#bs_1 .plus").first().click();
await expect(page.locator("#c_bf_1")).not.toBeChecked();

await page.locator("#c_bf_1").check();
await expect(page.locator("#c_bf_1")).toBeChecked();

await page.locator("#c_bf_1").uncheck();
await expect(page.locator("#c_bf_1")).not.toBeChecked();
});

test.only('Amazon', async({page}) =>
{
 await page.goto("https://www.amazon.in/");
 await page.getByRole('button',{name: "Continue shopping"}).click();
  await page.getByRole('searchbox',{name: "Search Amazon.in"}).fill("book");
  await page.getByRole('button',{name: "Go", exact: true}).click();
  await page.waitForSelector("h2.a-size-base span.a-text-bold");

  // i means regular expression(Book, book like that---makes the search case-insensitive)
  //all means retrives all matching elements and returns them as an array of Locator objects
  await expect(page.locator("h2.a-size-base span.a-text-bold")).toContainText(/book/i);
  await page.locator("//span[text()='Stitched']").click();

  // all() means like findelements
  const elements=await page.locator("div[data-cy='price-recipe'] a.a-text-bold").all();

  for(const element of elements)
  {
    await expect(element).toContainText("Staple Bound");
  }

})

