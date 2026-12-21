import {Page, Locator, expect} from '@playwright/test'

export class checkoutPage
    {
        page: Page;
        SelectCountry: Locator;
        Country: Locator;
        PlaceOrder: Locator;

        constructor (page: Page){
            this.page=page;
            this.SelectCountry=page.getByRole('textbox',{name:'Select Country'});
            this.PlaceOrder=page.getByText('Place Order');
            this.Country=page.getByRole('button', { name: ' India' });

        }

        async checkOut(){
            await this.SelectCountry.pressSequentially('Indi', {delay:200});  
            await this.Country.click();
            await this.PlaceOrder.click();
            await expect (this.page.locator('#toast-container')).toContainText('Order Placed Successfully');
            
        }
}

