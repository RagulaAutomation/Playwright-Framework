import {test, Page} from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage
{


private itemName=".inventory_item_name"

    constructor(page:Page)
    {
        super(page);
    }

    async getProductNameInCart(): Promise<string>
    {
  return(await this.page.locator(this.itemName).textContent())?.trim() || '';
    }
}