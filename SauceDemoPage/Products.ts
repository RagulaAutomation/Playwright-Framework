import { Page } from "@playwright/test";
import { BasePage } from "./BasePage";      


export class Products extends BasePage
{
    constructor(page:Page)
    {
        super(page);
    }

    private productstext=".title";
    private logo=".app_logo";
    private productsList=".inventory_item";
    private productTitle=".inventory_item_name ";
    private productDescription=".inventory_item_desc";
    private productPrice=".inventory_item_price";

   private AddToCart=".btn_primary.btn_small.btn_inventory";
   private checkoutButton=".shopping_cart_badge";

   async clickOnCheckoutButton()
   {
    await this.page.locator(this.checkoutButton).click();
   }

    async addtoCartByName(targetProductName: string)
    {
     const productNameCount=await this.page.locator(this.productsList).count();
     console.log(productNameCount);
     for(let i=0; i<productNameCount; i++)
     {
      const product=await this.page.locator(this.productsList).nth(i);
      const name=await product.locator(this.productTitle).textContent();
      console.log("Product Name",name);
      if((name?? '').trim()===targetProductName)
      {

      await product.locator(this.AddToCart).click();
      console.log(`product ${targetProductName} is add to the cart`);
      return;
      }
     }
     throw new Error(`product ${targetProductName}is not found on the page`);
    }
    async isProductFieldVisible(): Promise<boolean>
    {
        return this.page.locator(this.productstext).isVisible();
    }
    
   async islogoPresent(): Promise<boolean>
   {
    return this.page.locator(this.logo).isVisible();
   }


    async validateProductDetails()
   {
    const products= await this.page.locator(this.productsList).count();
    console.log(`Total products : ${products}`);

    for(let i=0; i<products; i++)
    {
      const title= await this.page.locator(this.productsList).nth(i).locator(this.productTitle).innerText();
      console.log(`product ${i+1} Title : ${title}`);

      if(!title)
      {
        throw new Error(` product ${i+1} is missing title`);
      }

       const decription= await this.page.locator(this.productsList).nth(i).locator(this.productDescription).innerText();
      console.log(`product ${i+1} decription : ${decription}`);

      if(!decription)
      {
        throw new Error(` product ${i+1} is missing decription`);
      }

       const price= await this.page.locator(this.productsList).nth(i).locator(this.productPrice).innerText();
      console.log(`product ${i+1} price : ${price}`);

      if(!price)
      {
        throw new Error(` product ${i+1} is missing price`);
      }
    }
   }

}