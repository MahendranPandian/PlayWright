import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import fs from 'node:fs';
import path from 'node:path'
import { parse } from 'csv-parse/sync';


const csvData = (fs.readFileSync(path.resolve(__dirname, '../utils/LoginData.csv'), 'utf-8'));
const loginpagedata = parse(csvData, {
    columns: true,
    skip_empty_lines: true,
    trim: true

});
test.describe('Login Test', async () => {

    loginpagedata.forEach((data: any) => {
        test(`Login with userName: ${data.username} and password: ${data.password}`, async ({ page }) => { // NOSONAR
            const lp = new LoginPage(page);
            await page.goto('/client');
            await lp.login(data.username, data.password);
            await expect(page.locator('#toast-container')).toContainText(data.expectedresult);

        });

    });

});

