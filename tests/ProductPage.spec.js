import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';

test('addToCart', async ({ page }) => {
  await page.goto('/client');

  const loginPage = new LoginPage(page);
  await loginPage.login('jimmydoe@gmail.com', "Santorini@123");

  const productPage = new ProductPage(page);
  await productPage.addCart();
});