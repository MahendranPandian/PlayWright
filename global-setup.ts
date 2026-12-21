import {chromium, FullConfig} from '@playwright/test'
import { LoginPage } from './pages/LoginPage';

async function globalSetup(config:FullConfig){
    console.log("***********Global Setup************")

    const browser = await chromium.launch();

    const page = await browser.newPage();
    await page.goto('https://rahulshettyacademy.com/client')

    const lp = new LoginPage(page);
    await lp.login('jimmydoe@gmail.com', "Santorini@123");
    await page.context().storageState({path: 'storagestate.json'});
    console.log("Global Setup is created")
    }

    export default globalSetup;