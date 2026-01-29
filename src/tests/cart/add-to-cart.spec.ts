/**
 * Add to Cart Tests
 * Test adding products to cart functionality
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { ProductsPage } from '../../pages/products.page';
import { CartPage } from '../../pages/cart.page';
import { getStandardUserCredentials } from '../../data/users';
import { BUTTON_TEXT } from '../../utils/constants';

test.describe('Cart - Add to Cart', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);

    await loginPage.navigateToLogin();
    await loginPage.waitForPageLoad();
    await loginPage.login(getStandardUserCredentials());
  });

  test('should add single product to cart', async () => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);

    const cartCount = await productsPage.getCartBadgeCount();
    expect(cartCount).toBe(1);

    const isInCart = await productsPage.isProductInCart(products[0]);
    expect(isInCart).toBeTruthy();
  });

  test('should add multiple products to cart', async () => {
    const products = await productsPage.getProductNames();

    await productsPage.addProductToCart(products[0]);
    await productsPage.addProductToCart(products[1]);
    await productsPage.addProductToCart(products[2]);

    const cartCount = await productsPage.getCartBadgeCount();
    expect(cartCount).toBe(3);
  });

  test('should update cart badge when adding product', async () => {
    const initialCount = await productsPage.getCartBadgeCount();
    expect(initialCount).toBe(0);

    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);

    const updatedCount = await productsPage.getCartBadgeCount();
    expect(updatedCount).toBe(1);
  });

  test('should change button to remove after adding to cart', async () => {
    const products = await productsPage.getProductNames();
    const product = await productsPage.getProductByName(products[0]);

    if (product) {
      const addButton = product.locator('button').filter({ hasText: BUTTON_TEXT.ADD_TO_CART });
      await expect(addButton).toBeVisible();

      await productsPage.addProductToCart(products[0]);

      const removeButton = product.locator('button').filter({ hasText: BUTTON_TEXT.REMOVE });
      await expect(removeButton).toBeVisible();
    }
  });

  // not sure it should work this way
  // should be clarified with stakeholder/PO if cart badge should represent number of products or total quantity of items
  // also how test want to add the same product twice?) this functionality does not work
  test('should not increment cart badge when adding same product twice', async () => {
    const products = await productsPage.getProductNames();

    await productsPage.addProductToCart(products[0]);
    expect(await productsPage.getCartBadgeCount()).toBe(1);

    await productsPage.addProductToCart(products[0]);
    expect(await productsPage.getCartBadgeCount()).toBe(1);
  });

  // impossible, removed
  // test('should add all products to cart', async () => {

  test('should navigate to cart when clicking cart icon', async ({ page }) => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
    await productsPage.clickCart();

    await expect(page).toHaveURL(/.*cart.html/);

    const isCartPage = await cartPage.isOnCartPage();
    expect(isCartPage).toBeTruthy();
  });

  test('should show correct item count in cart badge', async () => {
    const products = await productsPage.getProductNames();

    // Add 3 products
    await productsPage.addProductToCart(products[0]);
    await productsPage.addProductToCart(products[1]);
    await productsPage.addProductToCart(products[2]);

    const cartCount = await productsPage.getCartBadgeCount();
    expect(cartCount).toBe(3);
  });

  test('should persist cart items when navigating to cart page', async () => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
    await productsPage.clickCart();

    const cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(1);
  });

  test('should display cart badge with correct number', async ({ page }) => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);

    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toContainText('1');
  });

  test('should be able to add product after removing it', async () => {
    const products = await productsPage.getProductNames();

    await productsPage.addProductToCart(products[0]);
    expect(await productsPage.getCartBadgeCount()).toBe(1);

    await productsPage.removeProductFromCart(products[0]);
    expect(await productsPage.getCartBadgeCount()).toBe(0);

    await productsPage.addProductToCart(products[0]);
    expect(await productsPage.getCartBadgeCount()).toBe(1);
  });

  test('should verify button text changes correctly', async () => {
    const products = await productsPage.getProductNames();
    const product = await productsPage.getProductByName(products[0]);

    if (product) {
      // Initially should have "Add to cart" button
      const addButton = product.locator('button').filter({ hasText: BUTTON_TEXT.ADD_TO_CART });
      await expect(addButton).toBeVisible();

      // Add to cart
      await productsPage.addProductToCart(products[0]);

      // Now should have "Remove" button
      const removeButton = product.locator('button').filter({ hasText: BUTTON_TEXT.REMOVE });
      await expect(removeButton).toBeVisible();

      // Add to cart again should not create duplicate
      await productsPage.addProductToCart(products[0]);
      await expect(removeButton).toBeVisible();

      // Remove from cart
      await productsPage.removeProductFromCart(products[0]);

      // Should have "Add to cart" button again
      await expect(addButton).toBeVisible();
      await expect(removeButton).not.toBeVisible();
    }
  });

  test('should handle adding products in different orders', async () => {
    const products = await productsPage.getProductNames();

    // Add products in reverse order
    await productsPage.addProductToCart(products[2]);
    await productsPage.addProductToCart(products[0]);
    await productsPage.addProductToCart(products[1]);

    const cartCount = await productsPage.getCartBadgeCount();
    expect(cartCount).toBe(3);

    // Verify all are in cart
    const inCart = await productsPage.getProductsInCart();
    expect(inCart).toContain(products[0]);
    expect(inCart).toContain(products[1]);
    expect(inCart).toContain(products[2]);
  });

  test('should maintain cart state across page navigations', async () => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);

    // Navigate to cart and back
    await productsPage.clickCart();
    await cartPage.waitForPageLoad();
    await cartPage.clickContinueShopping();

    // Cart badge should still show count
    const cartCount = await productsPage.getCartBadgeCount();
    expect(cartCount).toBe(1);

    // Product should still be in cart
    const inCart = await productsPage.isProductInCart(products[0]);
    expect(inCart).toBeTruthy();
  });
});
