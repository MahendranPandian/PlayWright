import { test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';


test.describe('Login Test Pack', () => {
let lp: LoginPage;

    test.beforeAll(async()=>{
        console.log("Running before all tests");
        
    });

        test.beforeEach(async({page})=>{
        console.log("Running before each tests");
        await page.goto('/client');
        lp= new LoginPage(page);
    })

    test('should login with valid credentials', async ({ page }) => {
        await lp.login('jimmydoe@gmail.com', 'Santorini@123');
        await expect(page).toHaveTitle(/.*Let's Shop/);
    });

    test ('should not login with invalid credentials', async ({page}) => {
        await lp.login('jimmydoe@gmail.com','Santorini@12');
        await expect(page).toHaveTitle(/.*Let's Shop/);

    });

    test ('Should not login with empty credentials', async ({page})=>{
        await lp.login('','');
        await expect(page).toHaveTitle(/.*Let's Shop/);
    });

    test.afterEach(async({page})=>{
        console.log("Running after each");
    })

    test.afterAll(async () =>{
        console.log('Running after all ');
    });
});