import {Page, Locator} from '@playwright/test';

export class LoginPage
{
    page: Page;

    userName: Locator;
    password: Locator;
    signButton: Locator;

    constructor (page:Page){
        this.page = page;
        this.userName=page.locator('#userEmail');
        this.password=page.getByRole('textbox',{name:'enter your passsword'});
        this.signButton=page.locator('#login');

    }

    async login(userName:string, password: string){
        
        await this.userName.fill(userName);
        await this.password.fill(password);
        await this.signButton.click();
        // await expect (this.page.locator('#toast-container')).toContainText('Login Successfully');
        
    }
}