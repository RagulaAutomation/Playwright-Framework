import {Page} from '@playwright/test';


export class BasePage
{
    protected page: Page;
    constructor(page:Page)
    {
        this.page=page;
    }

    async navigate(url: string)
    {
        await this.page.goto(url);
    }
     async waitForLoadState()
    {
        await this.page.waitForLoadState("load");
    }
    async wait()
    {
        await this.page.waitForTimeout(3000);
    }

}