import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { Cart } from '../pages/Cart';
import { checkoutPage } from '../pages/CheckoutPage';

test('checkOut', async ({ page }) => {
  await page.goto('/client');

  const loginPage = new LoginPage(page);
  await loginPage.login('jimmydoe@gmail.com', "Santorini@123");

  const productPage = new ProductPage(page);
  await productPage.addCart();

  const cartPage = new Cart(page);
  await cartPage.CartPage();

  const Checkout = new checkoutPage(page);
  await Checkout.checkOut();
});