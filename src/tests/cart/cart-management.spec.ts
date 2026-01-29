/**
 * Cart Management Tests
 * Test cart page functionality
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { ProductsPage } from '../../pages/products.page';
import { CartPage } from '../../pages/cart.page';
import { getStandardUserCredentials } from '../../data/users';
import { BUTTON_TEXT } from '../../utils/constants';

test.describe('Cart - Management', () => {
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

  test('should display cart page correctly', async ({ page }) => {
    // Add an item to cart first
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
    await productsPage.clickCart();

    await expect(page).toHaveURL(/.*cart.html/);

    const title = await cartPage.getPageTitle();
    expect(title).toBe('Your Cart');
  });

  test('should display added items in cart', async () => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
    await productsPage.addProductToCart(products[1]);
    await productsPage.clickCart();

    const cartCount = await cartPage.getCartItemCount();
    expect(cartCount).toBe(2);

    const cartItems = await cartPage.getCartItemNames();
    expect(cartItems).toContain(products[0]);
    expect(cartItems).toContain(products[1]);
  });

  test('should display item details correctly', async () => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
    await productsPage.clickCart();

    const itemsInfo = await cartPage.getCartItemsInfo();
    expect(itemsInfo.length).toBe(1);

    const item = itemsInfo[0];
    expect(item.name).toBeTruthy();
    expect(item.price).toMatch(/\$\d+\.\d{2}/);
    expect(item.quantity).toBe(1);
  });

  test('should remove item from cart page', async () => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
    await productsPage.addProductToCart(products[1]);
    await productsPage.clickCart();

    let cartCount = await cartPage.getCartItemCount();
    expect(cartCount).toBe(2);

    await cartPage.removeItemFromCart(products[0]);

    cartCount = await cartPage.getCartItemCount();
    expect(cartCount).toBe(1);

    const remainingItems = await cartPage.getCartItemNames();
    expect(remainingItems).not.toContain(products[0]);
    expect(remainingItems).toContain(products[1]);
  });

  test('should remove all items from cart', async () => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
    await productsPage.addProductToCart(products[1]);
    await productsPage.clickCart();

    await cartPage.removeAllItemsFromCart();

    const cartCount = await cartPage.getCartItemCount();
    expect(cartCount).toBe(0);
  });

  test('should continue shopping button return to products page', async ({ page }) => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
    await productsPage.clickCart();

    await cartPage.clickContinueShopping();

    await expect(page).toHaveURL(/.*inventory.html/);

    const isProductsPage = await productsPage.isOnProductsPage();
    expect(isProductsPage).toBeTruthy();
  });

  test('should have checkout button enabled', async () => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
    await productsPage.clickCart();

    await expect(cartPage.checkoutButton).toBeEnabled();
  });

  test('should navigate to checkout when clicking checkout button', async ({ page }) => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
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
    const products = await productsPage.getProductNames();
    const prices = await productsPage.getProductPrices();

    // Add two items
    await productsPage.addProductToCart(products[0]);
    await productsPage.addProductToCart(products[1]);
    await productsPage.clickCart();

    const total = await cartPage.calculateTotal();
    const expectedTotal = parseFloat(prices[0].replace('$', '')) + parseFloat(prices[1].replace('$', ''));

    expect(total).toBeCloseTo(expectedTotal, 2);
  });

  test('should display item quantity', async () => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
    await productsPage.clickCart();

    const quantities = await cartPage.getCartItemQuantities();
    expect(quantities.length).toBe(1);
    expect(quantities[0]).toBe(1);
  });

  test('should persist cart items after navigating away and back', async ({ page }) => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
    await productsPage.addProductToCart(products[1]);
    await productsPage.clickCart();

    let cartCount = await cartPage.getCartItemCount();
    expect(cartCount).toBe(2);

    await cartPage.clickContinueShopping();

    await productsPage.clickCart();
    await cartPage.waitForPageLoad();

    cartCount = await cartPage.getCartItemCount();
    expect(cartCount).toBe(2);
  });

  test('should display item description in cart', async () => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
    await productsPage.clickCart();

    const itemsInfo = await cartPage.getCartItemsInfo();
    expect(itemsInfo[0].description).toBeTruthy();
    expect(itemsInfo[0].description.length).toBeGreaterThan(0);
  });

  test('should update cart badge when adding items', async () => {
    const products = await productsPage.getProductNames();

    // Add first item
    await productsPage.addProductToCart(products[0]);
    let cartCount = await productsPage.getCartBadgeCount();
    expect(cartCount).toBe(1);

    // Add second item
    await productsPage.addProductToCart(products[1]);
    cartCount = await productsPage.getCartBadgeCount();
    expect(cartCount).toBe(2);

    // Verify in cart page
    await productsPage.clickCart();
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(2);
  });

  test('should show remove button instead of add to cart in cart', async () => {
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
    await productsPage.clickCart();

    // Check that remove button is present
    const cartItems = await cartPage.getCartItems();
    const removeButton = cartItems[0].locator(`button`).filter({ hasText: BUTTON_TEXT.REMOVE });
    await expect(removeButton).toBeVisible();

    // Check that add to cart button is NOT present
    const addButton = cartItems[0].locator(`button`).filter({ hasText: BUTTON_TEXT.ADD_TO_CART });
    await expect(addButton).not.toBeVisible();
  });
});
