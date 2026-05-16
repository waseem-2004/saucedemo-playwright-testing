import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('Cart Functionality', () => {
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    await page.goto('https://www.saucedemo.com/inventory.html');
  });

  test('TC02: Add one item and remove it to verify zero', async ({ page }) => {
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await expect(productsPage.cartBadge).toHaveText('1');

    await page.click('.shopping_cart_link');
    await page.click('[data-test="remove-sauce-labs-backpack"]');

    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
  });

  test('TC03: Add multiple items and remove one by one', async ({ page }) => {
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await productsPage.addItemToCart('Sauce Labs Bike Light');
    await expect(productsPage.cartBadge).toHaveText('2');

    await productsPage.removeItem('Sauce Labs Backpack');
    await expect(productsPage.cartBadge).toHaveText('1');
    
    await productsPage.removeItem('Sauce Labs Bike Light');
    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
  });
});