import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import testdata from '../utils/testdata.json'
import { env } from '../config/env';


test.describe("Login Test",async (page) => {

    test.beforeEach(async({page})=>{
        console.log("Beofre Each is running")

    });
    test ('Valid login',async({page}) => { // NOSONAR
        const lp = new LoginPage(page);
        await test.step('Navigating to URL', async()=>{
            await page.goto('/client');

        });
         await test.step('Entering Credentials', async()=>{
            await lp.login(env.username, env.password);
        });
    
    await expect (page.locator('#toast-container')).toContainText('Login Successfully');

});

    test.fail ('Invalid Login',async ({page}) => {
        const lp = new LoginPage(page);
    await page.goto('/client');
    await lp.login(env.username, env.password);
    await expect (page.locator('#toast-container')).toContainText('Incorrect email or password.');
});
});
