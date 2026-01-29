/**
 * Products Display Tests
 * Test products page display and information
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { ProductsPage } from '../../pages/products.page';
import { getStandardUserCredentials } from '../../data/users';
import { EXPECTED_PRODUCT_COUNT, BUTTON_TEXT } from '../../utils/constants';

test.describe('Products - Display', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    await loginPage.navigateToLogin();
    await loginPage.waitForPageLoad();
    await loginPage.login(getStandardUserCredentials());
  });

  test('should display correct page title', async () => {
    const title = await productsPage.getPageTitle();
    expect(title).toBe('Products');
  });

  test('should display expected number of products', async () => {
    const productCount = await productsPage.getProductCount();
    expect(productCount).toBe(EXPECTED_PRODUCT_COUNT);
  });

  test('should display product name for each item', async () => {
    const productNames = await productsPage.getProductNames();

    expect(productNames.length).toBe(EXPECTED_PRODUCT_COUNT);
    productNames.forEach((name) => {
      expect(name).toBeTruthy();
      expect(name.length).toBeGreaterThan(0);
    });
  });

  test('should display product price for each item', async () => {
    const productPrices = await productsPage.getProductPrices();

    expect(productPrices.length).toBe(EXPECTED_PRODUCT_COUNT);
    productPrices.forEach((price) => {
      expect(price).toBeTruthy();
      expect(price).toMatch(/\$\d+\.\d{2}/);
    });
  });

  test('should display product description for each item', async () => {
    const productDescriptions = await productsPage.getProductDescriptions();

    expect(productDescriptions.length).toBe(EXPECTED_PRODUCT_COUNT);
    productDescriptions.forEach((description) => {
      expect(description).toBeTruthy();
      expect(description.length).toBeGreaterThan(0);
    });
  });

  test('should display product image for each item', async ({ page }) => {
    const items = await productsPage.getProductElements();

    for (const item of items) {
      const image = item.locator('.inventory_item_img img');
      await expect(image).toBeVisible();

      const src = await image.getAttribute('src');
      expect(src).toBeTruthy();
      expect(src?.length).toBeGreaterThan(0);
    }
  });

  test('should have add to cart button for each product', async () => {
    const items = await productsPage.getProductElements();

    for (const item of items) {
      const addButton = item.locator('button').filter({ hasText: BUTTON_TEXT.ADD_TO_CART });
      await expect(addButton).toBeVisible();
    }
  });

  test('should show sort dropdown', async () => {
    await expect(productsPage.sortDropdown).toBeVisible();
  });

  test('should show cart icon', async () => {
    await expect(productsPage.cartLink).toBeVisible();
  });

  test('should not show cart badge when cart is empty', async () => {
    const badgeCount = await productsPage.getCartBadgeCount();
    expect(badgeCount).toBe(0);
  });

  test('should display products in grid layout', async ({ page }) => {
    const items = await productsPage.getProductElements();

    // Check that items are visible and positioned
    for (const item of items) {
      await expect(item).toBeVisible();
      const box = await item.boundingBox();
      expect(box).toBeTruthy();
    }
  });

  test('should verify product prices are formatted correctly', async () => {
    const productPrices = await productsPage.getProductPrices();

    productPrices.forEach((price) => {
      expect(price).toMatch(/^\$\d+\.\d{2}$/);
    });
  });

  test('should be able to get product by name', async () => {
    const productNames = await productsPage.getProductNames();
    const firstProductName = productNames[0];

    const product = await productsPage.getProductByName(firstProductName);
    expect(product).toBeTruthy();

    if (product) {
      const nameElement = product.locator('.inventory_item_name');
      await expect(nameElement).toBeVisible();
    }
  });

  test('should display complete product information for each item', async () => {
    const productNames = await productsPage.getProductNames();
    const productPrices = await productsPage.getProductPrices();
    const productDescriptions = await productsPage.getProductDescriptions();

    expect(productNames.length).toBe(productPrices.length);
    expect(productNames.length).toBe(productDescriptions.length);

    for (let i = 0; i < productNames.length; i++) {
      // Verify each product has all required information
      expect(productNames[i]).toBeTruthy();
      expect(productPrices[i]).toMatch(/\$\d+\.\d{2}/);
      expect(productDescriptions[i]).toBeTruthy();
    }
  });

  test('should have consistent product count across different methods', async () => {
    const items = await productsPage.getProductElements();
    const names = await productsPage.getProductNames();
    const prices = await productsPage.getProductPrices();
    const descriptions = await productsPage.getProductDescriptions();

    expect(items.length).toBe(names.length);
    expect(items.length).toBe(prices.length);
    expect(items.length).toBe(descriptions.length);
    expect(items.length).toBe(EXPECTED_PRODUCT_COUNT);
  });
});
