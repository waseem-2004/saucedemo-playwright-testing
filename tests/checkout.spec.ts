import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Full Checkout Flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.navigate();
  await loginPage.login(process.env.STANDARD_USER!, process.env.PASSWORD!);

  await productsPage.addItemToCart('Sauce Labs Backpack');
  await page.click('.shopping_cart_link');

  await page.click('[data-test="checkout"]');
  await checkoutPage.fillInformation('Waseem', 'Salahat', '12345');
  await checkoutPage.finishCheckout();

  await expect(checkoutPage.successMessage).toHaveText('Thank you for your order!');
});