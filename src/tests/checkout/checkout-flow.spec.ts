/**
 * Checkout Flow Tests
 * Test complete checkout process
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { ProductsPage } from '../../pages/products.page';
import { CartPage } from '../../pages/cart.page';
import { CheckoutPage } from '../../pages/checkout.page';
import { getStandardUserCredentials } from '../../data/users';
import { VALID_CHECKOUT_INFO, TAX_RATE } from '../../data/test-data';

test.describe('Checkout - Flow', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.navigateToLogin();
    await loginPage.waitForPageLoad();
    await loginPage.login(getStandardUserCredentials());

    // Add item to cart
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
    await productsPage.clickCart();
    await cartPage.waitForPageLoad();
  });

  test('should navigate to checkout from cart', async ({ page }) => {
    await cartPage.clickCheckout();

    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    await checkoutPage.waitForCheckoutStepOne();
  });

  test('should complete checkout with valid information', async ({ page }) => {
    await cartPage.clickCheckout();

    await checkoutPage.fillCheckoutInfo(VALID_CHECKOUT_INFO);
    await checkoutPage.clickContinue();

    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    await checkoutPage.clickFinish();

    await expect(page).toHaveURL(/.*checkout-complete.html/);

    const isComplete = await checkoutPage.verifyOrderCompletion();
    expect(isComplete).toBeTruthy();
  });

  test('should display order summary in step two', async () => {
    await cartPage.clickCheckout();

    await checkoutPage.fillCheckoutInfo(VALID_CHECKOUT_INFO);
    await checkoutPage.clickContinue();

    const summary = await checkoutPage.getOrderSummary();
    expect(summary.subtotal).toBeGreaterThan(0);
    expect(summary.tax).toBeGreaterThanOrEqual(0);
    expect(summary.total).toBeGreaterThan(0);
  });

  test('should calculate total correctly', async () => {
    await cartPage.clickCheckout();

    await checkoutPage.fillCheckoutInfo(VALID_CHECKOUT_INFO);
    await checkoutPage.clickContinue();

    const isCorrect = await checkoutPage.verifyTotalCalculation();
    expect(isCorrect).toBeTruthy();
  });

  test('should apply correct tax rate', async () => {
    await cartPage.clickCheckout();

    await checkoutPage.fillCheckoutInfo(VALID_CHECKOUT_INFO);
    await checkoutPage.clickContinue();

    const summary = await checkoutPage.getOrderSummary();
    const expectedTax = summary.subtotal * TAX_RATE;

    expect(summary.tax).toBeCloseTo(expectedTax, 2);
  });

  test('should display order confirmation message', async () => {
    await cartPage.clickCheckout();

    await checkoutPage.completeCheckout(VALID_CHECKOUT_INFO);

    const header = await checkoutPage.getCompleteHeader();
    expect(header).toContain('Thank you');

    const text = await checkoutPage.getCompleteText();
    expect(text).toBeTruthy();
    expect(text.length).toBeGreaterThan(0);
  });

  test('should navigate back to products after order completion', async ({ page }) => {
    await cartPage.clickCheckout();

    await checkoutPage.completeCheckout(VALID_CHECKOUT_INFO);
    await checkoutPage.clickBackHome();

    await expect(page).toHaveURL(/.*inventory.html/);

    const isProductsPage = await productsPage.isOnProductsPage();
    expect(isProductsPage).toBeTruthy();
  });

  test('should clear cart after successful order', async () => {
    await cartPage.clickCheckout();

    await checkoutPage.completeCheckout(VALID_CHECKOUT_INFO);
    await checkoutPage.clickBackHome();

    const cartCount = await productsPage.getCartBadgeCount();
    expect(cartCount).toBe(0);
  });

  test('should cancel checkout from step one and return to cart', async ({ page }) => {
    await cartPage.clickCheckout();

    await checkoutPage.fillFirstName(VALID_CHECKOUT_INFO.firstName);
    await checkoutPage.clickCancel();

    await expect(page).toHaveURL(/.*cart.html/);

    const isCartPage = await cartPage.isOnCartPage();
    expect(isCartPage).toBeTruthy();
  });

  test('should cancel checkout from step two and return to cart', async ({ page }) => {
    await cartPage.clickCheckout();

    await checkoutPage.fillCheckoutInfo(VALID_CHECKOUT_INFO);
    await checkoutPage.clickContinue();
    await checkoutPage.clickCancelOverview();

    await expect(page).toHaveURL(/.*cart.html/);
  });

  test('should display correct item count in checkout overview', async () => {
    // Add one more item
    await cartPage.clickContinueShopping();
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[1]);
    await productsPage.clickCart();

    await cartPage.clickCheckout();
    await checkoutPage.fillCheckoutInfo(VALID_CHECKOUT_INFO);
    await checkoutPage.clickContinue();

    const itemCount = await checkoutPage.getOverviewItemCount();
    expect(itemCount).toBe(2);
  });

  test('should display all items in checkout overview', async () => {
    await cartPage.clickCheckout();

    await checkoutPage.fillCheckoutInfo(VALID_CHECKOUT_INFO);
    await checkoutPage.clickContinue();

    const itemNames = await checkoutPage.getOverviewItemNames();
    expect(itemNames.length).toBeGreaterThan(0);

    const cartItems = await cartPage.getCartItemNames();
    itemNames.forEach(name => {
      expect(cartItems).toContain(name);
    });
  });

  test('should complete checkout with multiple items', async ({ page }) => {
    // Add more items
    await cartPage.clickContinueShopping();
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[1]);
    await productsPage.addProductToCart(products[2]);
    await productsPage.clickCart();

    await cartPage.clickCheckout();

    await checkoutPage.completeCheckout(VALID_CHECKOUT_INFO);

    const isComplete = await checkoutPage.verifyOrderCompletion();
    expect(isComplete).toBeTruthy();
  });

  test('should verify item details match between cart and overview', async () => {
    const cartItems = await cartPage.getCartItemNames();

    await cartPage.clickCheckout();
    await checkoutPage.fillCheckoutInfo(VALID_CHECKOUT_INFO);
    await checkoutPage.clickContinue();

    const overviewItems = await checkoutPage.getOverviewItemNames();

    // Same items should be present
    expect(overviewItems.length).toBe(cartItems.length);
    cartItems.forEach(item => {
      expect(overviewItems).toContain(item);
    });
  });
});
