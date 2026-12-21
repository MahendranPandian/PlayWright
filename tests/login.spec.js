import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test ('Login',async({page}) => { // NOSONAR

    await page.goto('/client');
const lp = new LoginPage(page);
await lp.login('jimmydoe@gmail.com', "Santorini@123");
await expect (page.locator('#toast-container')).toContainText('Login Successfully');


});