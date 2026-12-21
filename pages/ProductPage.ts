import {Page, Locator, expect} from '@playwright/test';

export class ProductPage
{
    page: Page;

    Cart: Locator;
    addToCart: Locator;
    successMessage: Locator;

    constructor (page:Page){
        this.page = page;
        this.addToCart=page.getByRole('button', { name: ' Add To Cart' }).first();
        this.Cart=page.getByRole('button',{name:'Cart'});
        this.successMessage=page.getByRole('status');

    }

    async addCart(){
        
        await this.addToCart.click();
        await expect (this.page.locator('#toast-container')).toContainText('Product Added To Cart');
        

    }
}