import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('Sort Feature Tests', () => {
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    await page.goto('https://www.saucedemo.com/inventory.html');
  });

  test('TC04: Sort products from A to Z', async ({ page }) => {
    await productsPage.sortProducts('az');
    
    const firstItemName = await page.locator('.inventory_item_name').first().innerText();
    expect(firstItemName).toBe('Sauce Labs Backpack');
  });

  test('TC05: Sort products by price (High to Low)', async ({ page }) => {
    await productsPage.sortProducts('hilo');
    
    const firstPrice = await page.locator('.inventory_item_price').first().innerText();
    expect(firstPrice).toBe('$49.99');
  });
});