/**
 * Cart Management Tests
 * Test cart page functionality
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { ProductsPage } from '../../pages/products.page';
import { CartPage } from '../../pages/cart.page';
import { getStandardUserCredentials } from '../../data/users';

test.describe('Cart - Management', () => {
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

  test('should display cart page correctly', async ({ page }) => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.clickCart();

    await expect(page).toHaveURL(/.*cart.html/);

    const title = await cartPage.getPageTitle();
    expect(title).toBe('Your Cart');
  });

  test('should display added items in cart', async () => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.addProductToCart('Sauce Labs Bike Light');
    await productsPage.clickCart();

    const cartItems = await cartPage.getCartItemNames();
    expect(cartItems.length).toBe(2);
    expect(cartItems).toContain('Sauce Labs Backpack');
    expect(cartItems).toContain('Sauce Labs Bike Light');
  });

  test('should display item details correctly', async () => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.clickCart();

    const itemsInfo = await cartPage.getCartItemsInfo();
    expect(itemsInfo.length).toBe(1);

    const item = itemsInfo[0];
    expect(item.name).toBe('Sauce Labs Backpack');
    expect(item.price).toBe('$29.99');
    expect(item.quantity).toBe(1);
  });

  test('should remove item from cart page', async () => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.addProductToCart('Sauce Labs Bike Light');
    await productsPage.clickCart();

    let cartCount = await cartPage.getCartItemCount();
    expect(cartCount).toBe(2);

    await cartPage.removeItemFromCart('Sauce Labs Backpack');

    cartCount = await cartPage.getCartItemCount();
    expect(cartCount).toBe(1);

    const remainingItems = await cartPage.getCartItemNames();
    expect(remainingItems).not.toContain('Sauce Labs Backpack');
    expect(remainingItems).toContain('Sauce Labs Bike Light');
  });

  test('should remove all items from cart', async () => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.addProductToCart('Sauce Labs Bike Light');
    await productsPage.clickCart();

    await cartPage.removeAllItemsFromCart();

    const cartCount = await cartPage.getCartItemCount();
    expect(cartCount).toBe(0);
  });

  test('should continue shopping button return to products page', async ({ page }) => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.clickCart();

    await cartPage.clickContinueShopping();

    await expect(page).toHaveURL(/.*inventory.html/);
    const isProductsPage = await productsPage.isOnProductsPage();
    expect(isProductsPage).toBeTruthy();
  });

  test('should have checkout button enabled', async () => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.clickCart();

    await expect(cartPage.checkoutButton).toBeEnabled();
  });

  test('should navigate to checkout when clicking checkout button', async ({ page }) => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.clickCart();

    await cartPage.clickCheckout();

    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });

  test('should show empty cart when no items added', async () => {
    await productsPage.clickCart();

    const cartCount = await cartPage.getCartItemCount();
    expect(cartCount).toBe(0);

    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBeTruthy();
  });

  test('should calculate total correctly', async () => {
    await productsPage.addProductToCart('Sauce Labs Backpack'); // $29.99
    await productsPage.addProductToCart('Sauce Labs Bike Light'); // $9.99
    await productsPage.clickCart();

    const total = await cartPage.calculateTotal();
    expect(total).toBeCloseTo(39.98, 2);
  });

  test('should display item quantity', async () => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.clickCart();

    const quantities = await cartPage.getCartItemQuantities();
    expect(quantities.length).toBe(1);
    expect(quantities[0]).toBe(1);
  });

  test('should persist cart items after navigating away and back', async ({ page }) => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.addProductToCart('Sauce Labs Bike Light');
    await productsPage.clickCart();

    let cartCount = await cartPage.getCartItemCount();
    expect(cartCount).toBe(2);

    await cartPage.clickContinueShopping();
    await productsPage.waitForPageLoad();

    await productsPage.clickCart();
    await cartPage.waitForPageLoad();

    cartCount = await cartPage.getCartItemCount();
    expect(cartCount).toBe(2);
  });

  test('should display item description in cart', async () => {
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.clickCart();

    const itemsInfo = await cartPage.getCartItemsInfo();
    expect(itemsInfo[0].description).toBeTruthy();
    expect(itemsInfo[0].description.length).toBeGreaterThan(0);
  });
});
