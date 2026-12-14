import {test,expect} from "@playwright/test"

test.only('Handling Web Table', async ({ page }) => 
        {
    await page.goto('https://letcode.in/table');
    await expect(page.locator("#shopping")).toBeVisible();

    const row=await page.locator("#shopping tbody tr").count();
    console.log(`the number of rows available in the table: ${row}`);
     expect(row).toBe(4);

    const col=await page.locator("#shopping thead tr th").count();
    console.log(`the number of rows available in the table: ${col}`);
    expect(col).toBe(2);
    
    const itemName= await page.locator("#shopping tbody tr:nth-child(2) td:nth-child(1)").textContent();
    console.log(`item name is: ${itemName}`);
    await expect(itemName).toBe('Apple');

    
    const itemPrice= await page.locator("#shopping tbody tr:nth-child(2) td:nth-child(2)").textContent();
    console.log(`item itemPrice is: ${itemPrice}`);
    await expect(itemPrice).toBe('180');


    const colmNames=["Items","Price"];
    const colmTextNames=await page.locator("#shopping thead tr th").allTextContents();
    console.log(`colmTextNames : ${colmTextNames}`);
    await expect(colmTextNames).toEqual(colmNames);

});


test.only('WebTable CheckBoxes', async({page})=>
{
    await page.goto('https://letcode.in/table');
    await expect(page.locator("#simpletable")).toBeVisible();
    // const name="Yashwanth";
    // const row=await page.locator("#simpletable tbody tr").filter({hasText:name});
    // await row.locator("input[type='checkbox']").check();
    // await expect(row.locator("input[type='checkbox']")).toBeChecked();

    const names=['Yashwanth','Koushik','Iron'];
    for(const name of names)
    {
      const row=await page.locator("#simpletable tbody tr").filter({hasText:name}); 
      await row.locator("input[type='checkbox']").check(); 
      await expect(row.locator("input[type='checkbox']")).toBeChecked();
    
    }

});

test.only('WebTable sorting', async({page})=>
{
    await page.goto('https://letcode.in/table');
    await expect(page.locator("//h2[text()='Sortable Tables']//following::div/table")).toBeVisible();
    const calories= await page.locator("//h2[text()='Sortable Tables']//following::div/table//tr//td[2]").allTextContents();
    console.log(calories);

    //sorting
    const isSorted=calories.join()===[...calories].sort().join();
    console.log(isSorted);
    await expect(isSorted).toBe(true);

})