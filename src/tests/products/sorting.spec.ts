/**
 * Product Sorting Tests
 * Test product sorting functionality
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { ProductsPage } from '../../pages/products.page';
import { getStandardUserCredentials } from '../../data/users';
import { PRODUCT_NAMES_AZ, PRODUCT_NAMES_ZA, PRODUCT_PRICES_LOW_TO_HIGH, PRODUCT_PRICES_HIGH_TO_LOW } from '../../utils/constants';
import { SortOption } from '../../types';

test.describe('Products - Sorting', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(getStandardUserCredentials());
    await productsPage.waitForPageLoad();
  });

  test('should display all products on page load', async () => {
    const productCount = await productsPage.getProductCount();
    expect(productCount).toBe(6);
  });

  test('should have default sort as Name (A to Z)', async () => {
    const selectedOption = await productsPage.getSelectedSortOption();
    expect(selectedOption).toBe('az');

    const productNames = await productsPage.getProductNames();
    expect(productNames).toEqual(PRODUCT_NAMES_AZ);
  });

  test('should sort products by Name (A to Z)', async () => {
    await productsPage.sortProducts(SortOption.NAME_AZ);

    const productNames = await productsPage.getProductNames();
    expect(productNames).toEqual(PRODUCT_NAMES_AZ);
  });

  test('should sort products by Name (Z to A)', async () => {
    await productsPage.sortProducts(SortOption.NAME_ZA);

    const productNames = await productsPage.getProductNames();
    expect(productNames).toEqual(PRODUCT_NAMES_ZA);
  });

  test('should sort products by Price (low to high)', async () => {
    await productsPage.sortProducts(SortOption.PRICE_LOW_HIGH);

    const productPrices = await productsPage.getProductPrices();
    expect(productPrices).toEqual(PRODUCT_PRICES_LOW_TO_HIGH);
  });

  test('should sort products by Price (high to low)', async () => {
    await productsPage.sortProducts(SortOption.PRICE_HIGH_LOW);

    const productPrices = await productsPage.getProductPrices();
    expect(productPrices).toEqual(PRODUCT_PRICES_HIGH_TO_LOW);
  });

  test('should maintain sorting after adding item to cart', async () => {
    // Sort by name Z to A
    await productsPage.sortProducts(SortOption.NAME_ZA);
    const namesBefore = await productsPage.getProductNames();

    // Add item to cart
    await productsPage.addProductToCart('Sauce Labs Backpack');

    // Verify sorting is maintained
    const namesAfter = await productsPage.getProductNames();
    expect(namesAfter).toEqual(namesBefore);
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
    expect(names).toEqual(PRODUCT_NAMES_AZ);

    // Switch to Z to A
    await productsPage.sortProducts(SortOption.NAME_ZA);
    names = await productsPage.getProductNames();
    expect(names).toEqual(PRODUCT_NAMES_ZA);

    // Switch back to A to Z
    await productsPage.sortProducts(SortOption.NAME_AZ);
    names = await productsPage.getProductNames();
    expect(names).toEqual(PRODUCT_NAMES_AZ);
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

  test('should show correct product information after sorting', async () => {
    // Get a product's price before sorting
    const backpackPriceBefore = await productsPage.getProductPriceByName('Sauce Labs Backpack');
    expect(backpackPriceBefore).toBe('$29.99');

    // Sort by price
    await productsPage.sortProducts(SortOption.PRICE_LOW_HIGH);

    // Verify price is still correct
    const backpackPriceAfter = await productsPage.getProductPriceByName('Sauce Labs Backpack');
    expect(backpackPriceAfter).toBe('$29.99');
  });

  test('should handle rapid sort changes', async ({ page }) => {
    // Rapidly change sort options
    await productsPage.sortProducts(SortOption.NAME_AZ);
    await productsPage.sortProducts(SortOption.NAME_ZA);
    await productsPage.sortProducts(SortOption.PRICE_LOW_HIGH);
    await productsPage.sortProducts(SortOption.PRICE_HIGH_LOW);

    // Should still work correctly
    const prices = await productsPage.getProductPrices();
    expect(prices).toEqual(PRODUCT_PRICES_HIGH_TO_LOW);
  });
});
