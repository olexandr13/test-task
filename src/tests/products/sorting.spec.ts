/**
 * Product Sorting Tests
 * Test product sorting functionality
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { ProductsPage } from '../../pages/products.page';
import { getStandardUserCredentials } from '../../data/users';
import { EXPECTED_PRODUCT_COUNT } from '../../utils/constants';
import { SortOption } from '../../types';

test.describe('Products - Sorting', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    await loginPage.navigateToLogin();
    await loginPage.waitForPageLoad();
    await loginPage.login(getStandardUserCredentials());
  });

  test('should display all products on page load', async () => {
    const productCount = await productsPage.getProductCount();
    expect(productCount).toBe(EXPECTED_PRODUCT_COUNT);
  });

  test('should have default sort as Name (A to Z)', async () => {
    const selectedOption = await productsPage.getSelectedSortOption();
    expect(selectedOption).toBe('az');
  });

  test('should sort products by Name (A to Z)', async () => {
    await productsPage.sortProducts(SortOption.NAME_AZ);

    const productNames = await productsPage.getProductNames();

    // Verify sorting by checking each consecutive pair
    for (let i = 0; i < productNames.length - 1; i++) {
      expect(productNames[i].localeCompare(productNames[i + 1])).toBeLessThanOrEqual(0);
    }
  });

  test('should sort products by Name (Z to A)', async () => {
    await productsPage.sortProducts(SortOption.NAME_ZA);

    const productNames = await productsPage.getProductNames();

    // Verify sorting by checking each consecutive pair
    for (let i = 0; i < productNames.length - 1; i++) {
      expect(productNames[i].localeCompare(productNames[i + 1])).toBeGreaterThanOrEqual(0);
    }
  });

  test('should sort products by Price (low to high)', async () => {
    await productsPage.sortProducts(SortOption.PRICE_LOW_HIGH);

    const productPrices = await productsPage.getProductPrices();
    const numericPrices = productPrices.map(p => parseFloat(p.replace('$', '')));

    // Verify sorting by checking each consecutive pair
    for (let i = 0; i < numericPrices.length - 1; i++) {
      expect(numericPrices[i]).toBeLessThanOrEqual(numericPrices[i + 1]);
    }
  });

  test('should sort products by Price (high to low)', async () => {
    await productsPage.sortProducts(SortOption.PRICE_HIGH_LOW);

    const productPrices = await productsPage.getProductPrices();
    const numericPrices = productPrices.map(p => parseFloat(p.replace('$', '')));

    // Verify sorting by checking each consecutive pair
    for (let i = 0; i < numericPrices.length - 1; i++) {
      expect(numericPrices[i]).toBeGreaterThanOrEqual(numericPrices[i + 1]);
    }
  });

  test('should maintain sorting after adding item to cart', async () => {
    // Get first product name before sorting
    const productsBefore = await productsPage.getProductNames();
    const firstProduct = productsBefore[0];

    // Sort by name Z to A
    await productsPage.sortProducts(SortOption.NAME_ZA);

    // Add item to cart
    await productsPage.addProductToCart(firstProduct);

    // Verify sorting is maintained
    const productsAfter = await productsPage.getProductNames();
    expect(productsAfter).toEqual(productsBefore.sort((a, b) => b.localeCompare(a)));
  });

  test('should update sort option in dropdown', async () => {
    await productsPage.sortProducts(SortOption.NAME_ZA);

    const selectedOption = await productsPage.getSelectedSortOption();
    expect(selectedOption).toBe('za');
  });

  test('should sort correctly when switching between sort options', async () => {
    // Start with A to Z
    await productsPage.sortProducts(SortOption.NAME_AZ);
    let names = await productsPage.getProductNames();
    // Verify ascending
    for (let i = 0; i < names.length - 1; i++) {
      expect(names[i].localeCompare(names[i + 1])).toBeLessThanOrEqual(0);
    }

    // Switch to Z to A
    await productsPage.sortProducts(SortOption.NAME_ZA);
    names = await productsPage.getProductNames();
    // Verify descending
    for (let i = 0; i < names.length - 1; i++) {
      expect(names[i].localeCompare(names[i + 1])).toBeGreaterThanOrEqual(0);
    }

    // Switch back to A to Z
    await productsPage.sortProducts(SortOption.NAME_AZ);
    names = await productsPage.getProductNames();
    // Verify ascending again
    for (let i = 0; i < names.length - 1; i++) {
      expect(names[i].localeCompare(names[i + 1])).toBeLessThanOrEqual(0);
    }
  });

  test('should display all products after sorting', async () => {
    const originalCount = await productsPage.getProductCount();

    await productsPage.sortProducts(SortOption.NAME_ZA);
    let count = await productsPage.getProductCount();
    expect(count).toBe(originalCount);

    await productsPage.sortProducts(SortOption.PRICE_LOW_HIGH);
    count = await productsPage.getProductCount();
    expect(count).toBe(originalCount);

    await productsPage.sortProducts(SortOption.PRICE_HIGH_LOW);
    count = await productsPage.getProductCount();
    expect(count).toBe(originalCount);
  });

  test('should show correct product information after sorting', async ({ page }) => {
    // Get a product's price before sorting
    const productsBefore = await productsPage.getProductNames();
    const firstProduct = productsBefore[0];
    const priceBefore = await productsPage.getProductPriceByName(firstProduct);

    expect(priceBefore).toBeTruthy();
    expect(priceBefore).toMatch(/\$\d+\.\d{2}/);

    // Sort by price
    await productsPage.sortProducts(SortOption.PRICE_LOW_HIGH);

    // Verify product still exists and price format is correct
    const priceAfter = await productsPage.getProductPriceByName(firstProduct);
    expect(priceAfter).toBe(priceBefore);
  });

  test('should handle rapid sort changes', async ({ page }) => {
    // Rapidly change sort options
    await productsPage.sortProducts(SortOption.NAME_AZ);
    await productsPage.sortProducts(SortOption.NAME_ZA);
    await productsPage.sortProducts(SortOption.PRICE_LOW_HIGH);
    await productsPage.sortProducts(SortOption.PRICE_HIGH_LOW);

    // Should still work correctly
    const prices = await productsPage.getProductPrices();
    const numericPrices = prices.map(p => parseFloat(p.replace('$', '')));

    // Should be sorted high to low (last sort operation)
    for (let i = 0; i < numericPrices.length - 1; i++) {
      expect(numericPrices[i]).toBeGreaterThanOrEqual(numericPrices[i + 1]);
    }
  });
});
