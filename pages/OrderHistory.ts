import { Page, Locator, expect } from '@playwright/test';

export class orderhistory {

page: Page;
orderNumber: Locator;
orderHistoryPage: Locator;
rowsCount: Locator;
orderID: Locator;


constructor (page:Page){

    this.page=page;
    this.orderNumber=page.locator('.em-spacer-1 .ng-star-inserted');
    this.orderHistoryPage =  page.locator('label').getByText('Orders History Page');
    this.rowsCount= page.locator("//div[@class='container table-responsive py-5']/table/tbody/tr")
    this.orderID=   page.getByRole('columnheader', { name: 'Order Id' })
    

}

async orderHistory(){

    const expectedorderNumber = (await this.orderNumber.textContent())?.replace(/\|/g, '').trim();;
    console.log("Order number for the placed order is " + expectedorderNumber);
    
    
    await this.orderHistoryPage.click();
    await this.orderID.click();
    const rows = await this.rowsCount.count();
    console.log(rows)

    for (let i = 1; i <= rows; i++) {
        console.log('Iteration Number '+ i)
    const orderId = (await this.page
        .locator(`//div[@class='container table-responsive py-5']/table/tbody/tr[${i}]/th`)
        .textContent())?.replace(/\|/g, '').trim();;

if (orderId?.trim() === expectedorderNumber) {
        console.log(orderId + " " + expectedorderNumber)

    if (orderId?.trim() === expectedorderNumber) {
        console.log(`Order found in row ${i}`);

        break;
    }
    else{
        console.log('OrderID is not found');
    }
}

    
}
}}
