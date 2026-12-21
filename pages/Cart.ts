import {Page, Locator} from '@playwright/test'

export class Cart{

    page: Page;
    Cart: Locator;
    Checkout: Locator;

    constructor (page: Page){
        this.page = page;
        this.Checkout=page.getByRole('button', { name: 'Checkout❯' });
        this.Cart=page.getByRole('button', { name: '   Cart' });

    }

    async CartPage(){

        await this.Cart.click();
        await this.Checkout.click();

    }
}
