import {expect, Page} from '@playwright/test';
import { BasePage } from './BasePage';

export class Login extends BasePage
{
    constructor(page:Page)
    {
        super(page);
    }

    private userName="#user-name";
     private passWord="#password";
      private login="#login-button";


      async loginToSauceDemo(userName:string, password:string)
      {
        await this.page.fill(this.userName, userName);
        await this.page.fill(this.passWord,password);
        await this.page.click(this.login);
    
      }
}