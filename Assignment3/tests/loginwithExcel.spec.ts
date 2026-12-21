import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import fs from 'node:fs';
import path from 'node:path'
import* as XLSX from 'xlsx';



const filepath = path.resolve(__dirname, '../utils/LoginData.xlsx');
const workbook = XLSX.readFile(filepath);
const sheetname = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetname];
const logindata=XLSX.utils.sheet_to_json(sheet);

test.describe('Login Test', async () => {

    logindata.forEach((data: any) => {
        test(`Login with userName: ${data.username} and password: ${data.password}`, async ({ page }) => { // NOSONAR
            const lp = new LoginPage(page);
            await page.goto('/client');
            await lp.login(data.username, data.password);
            await expect(page.locator('#toast-container')).toContainText(data.expectedresult);

        });

    });

});

