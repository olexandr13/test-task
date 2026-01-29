/**
 * Add to Cart Tests
 * Test adding products to cart functionality
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { ProductsPage } from '../../pages/products.page';
import { CartPage } from '../../pages/cart.page';
import { getStandardUserCredentials } from '../../data/users';

test.describe('Cart - Add to Cart', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(getStandardUserCredentials());
    await productsPage.waitForPageLoad();
  });

  test('should add single product to cart', async () => {
    await productsPage.addProductToCart('Sauce Labs Backpack');

    const cartCount = await productsPage.getCartBadgeCount();
    expect(cartCount).toBe(1);

    const isInCart = await productsPage.isProductInCart('Sauce Labs Backpack');
    expect(isInCart).toBeTruthy();
  });

  test('should add multiple products to cart', async () => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.addProductToCart('Sauce Labs Bike Light');
    await productsPage.addProductToCart('Sauce Labs Bolt T-Shirt');

    const cartCount = await productsPage.getCartBadgeCount();
    expect(cartCount).toBe(3);
  });

  test('should update cart badge when adding product', async ({ page }) => {
    const initialCount = await productsPage.getCartBadgeCount();
    expect(initialCount).toBe(0);

    await productsPage.addProductToCart('Sauce Labs Backpack');

    const updatedCount = await productsPage.getCartBadgeCount();
    expect(updatedCount).toBe(1);
  });

  test('should change button to remove after adding to cart', async () => {
    const product = await productsPage.getProductByName('Sauce Labs Backpack');

    if (product) {
      const addButton = product.locator('button').filter({ hasText: 'Add to cart' });
      await expect(addButton).toBeVisible();

      await productsPage.addProductToCart('Sauce Labs Backpack');

      const removeButton = product.locator('button').filter({ hasText: 'Remove' });
      await expect(removeButton).toBeVisible();
    }
  });

  test('should not increment cart badge when adding same product twice', async () => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    expect(await productsPage.getCartBadgeCount()).toBe(1);

    await productsPage.addProductToCart('Sauce Labs Backpack');
    expect(await productsPage.getCartBadgeCount()).toBe(1);
  });

  test('should add all products to cart', async () => {
    await productsPage.addAllProductsToCart();

    const cartCount = await productsPage.getCartBadgeCount();
    expect(cartCount).toBe(6);

    const inCartProducts = await productsPage.getProductsInCart();
    expect(inCartProducts.length).toBe(6);
  });

  test('should navigate to cart when clicking cart icon', async ({ page }) => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.clickCart();

    await expect(page).toHaveURL(/.*cart.html/);

    const isCartPage = await cartPage.isOnCartPage();
    expect(isCartPage).toBeTruthy();
  });

  test('should show correct item count in cart badge', async () => {
    const productsToAdd = [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Onesie',
    ];

    for (const product of productsToAdd) {
      await productsPage.addProductToCart(product);
    }

    const cartCount = await productsPage.getCartBadgeCount();
    expect(cartCount).toBe(productsToAdd.length);
  });

  test('should persist cart items when navigating to cart page', async ({ page }) => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.addProductToCart('Sauce Labs Bike Light');

    await productsPage.clickCart();
    await cartPage.waitForPageLoad();

    const cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(2);
  });

  test('should display cart badge with correct number', async ({ page }) => {
    await productsPage.addProductToCart('Sauce Labs Backpack');

    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toContainText('1');
  });

  test('should be able to add product after removing it', async () => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    expect(await productsPage.getCartBadgeCount()).toBe(1);

    await productsPage.removeProductFromCart('Sauce Labs Backpack');
    expect(await productsPage.getCartBadgeCount()).toBe(0);

    await productsPage.addProductToCart('Sauce Labs Backpack');
    expect(await productsPage.getCartBadgeCount()).toBe(1);
  });
});
