// @ts-check
import { test, expect } from '@playwright/test';

/** @typedef {import('@playwright/test').Page} Page */

const BASE_URL = 'https://rahulshettyacademy.com/client/';
const USER = { email: 'jimmydoe@gmail.com', password: 'Santorini@123' };
const CARD_NUMBER = '4542 9931 9292 2293';

/**
 * @param {Page} page
 * @param {{ email: string, password: string }} credentials
 */
async function login(page, { email, password }) {
  await page.goto(`${BASE_URL}#/auth/login`);
  await page.getByRole('textbox', { name: 'email@example.com' }).fill(email);
  await page.getByRole('textbox', { name: 'enter your passsword' }).fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

/** @param {Page} page */
async function addFirstProductToCart(page) {
  await page.getByRole('button', { name: ' Add To Cart' }).first().click();
}

/** @param {Page} page */
async function checkout(page) {
  await page.getByRole('button', { name: '   Cart' }).click();
  await page.getByRole('button', { name: 'Checkout❯' }).click();
}

/**
 * @param {Page} page
 * @param {string} cardNumber
 */
async function fillPaymentDetails(page, cardNumber) {
  await page.getByRole('textbox').first().fill(cardNumber);
}

/**
 * @param {Page} page
 * @param {string} country
 */
async function selectCountry(page, country) {
  const countryInput = page.getByRole('textbox', { name: 'Select Country' });
  await countryInput.click();
  await countryInput.fill(country);
  await page.getByRole('button', { name: ` ${country}` }).click();
}

/** @param {Page} page */
async function placeOrder(page) {
  await page.getByText('Place Order').click();
}

/** @param {Page} page */
async function openOrderHistory(page) {
  await page.getByText('Orders History Page').click();
}

/** @param {Page} page */
async function viewFirstOrder(page) {
  await page.getByRole('button', { name: 'View' }).first().click();
}

test('place order and view it in order history', async ({ page }) => {
  await login(page, USER);
  await addFirstProductToCart(page);
  await checkout(page);
  await fillPaymentDetails(page, CARD_NUMBER);
  await selectCountry(page, 'India');
  await placeOrder(page);
  await openOrderHistory(page);
  await viewFirstOrder(page);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
