/**
 * Checkout Form Validation Tests
 * Test checkout form validation
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { ProductsPage } from '../../pages/products.page';
import { CartPage } from '../../pages/cart.page';
import { CheckoutPage } from '../../pages/checkout.page';
import { getStandardUserCredentials } from '../../data/users';
import { INVALID_CHECKOUT_INFO, VALID_CHECKOUT_INFO, ERROR_MESSAGES } from '../../data/test-data';

test.describe('Checkout - Validation', () => {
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

    // Add item to cart and navigate to checkout
    const products = await productsPage.getProductNames();
    await productsPage.addProductToCart(products[0]);
    await productsPage.clickCart();
    await cartPage.waitForPageLoad();
    await cartPage.clickCheckout();
    await checkoutPage.waitForCheckoutStepOne();
  });

  test('should require first name', async () => {
    await checkoutPage.fillCheckoutInfo(INVALID_CHECKOUT_INFO.EMPTY_FIRST_NAME);
    await checkoutPage.clickContinue();

    await checkoutPage.verifyErrorMessage(ERROR_MESSAGES.CHECKOUT.FIRST_NAME_REQUIRED);

    const url = checkoutPage.getCurrentUrl();
    expect(url).toContain('checkout-step-one.html');
  });

  test('should require last name', async () => {
    await checkoutPage.fillCheckoutInfo(INVALID_CHECKOUT_INFO.EMPTY_LAST_NAME);
    await checkoutPage.clickContinue();

    await checkoutPage.verifyErrorMessage(ERROR_MESSAGES.CHECKOUT.LAST_NAME_REQUIRED);
  });

  test('should require postal code', async () => {
    await checkoutPage.fillCheckoutInfo(INVALID_CHECKOUT_INFO.EMPTY_POSTAL_CODE);
    await checkoutPage.clickContinue();

    await checkoutPage.verifyErrorMessage(ERROR_MESSAGES.CHECKOUT.POSTAL_CODE_REQUIRED);
  });

  test('should require all fields when all are empty', async () => {
    await checkoutPage.fillCheckoutInfo(INVALID_CHECKOUT_INFO.ALL_EMPTY);
    await checkoutPage.clickContinue();

    await checkoutPage.verifyErrorMessage(ERROR_MESSAGES.CHECKOUT.FIRST_NAME_REQUIRED);
  });

  test('should not accept whitespace-only values', async () => {
    await checkoutPage.fillFirstName('   ');
    await checkoutPage.fillLastName('   ');
    await checkoutPage.fillPostalCode('   ');
    await checkoutPage.clickContinue();

    const isErrorMessageDisplayed = await checkoutPage.isErrorMessageDisplayed();
    expect(isErrorMessageDisplayed).toBeTruthy();
  });

  test('should accept valid checkout information', async ({ page }) => {
    await checkoutPage.fillCheckoutInfo(VALID_CHECKOUT_INFO);
    await checkoutPage.clickContinue();

    await expect(page).toHaveURL(/.*checkout-step-two.html/);

    const isOnStepTwo = await checkoutPage.isOnCheckoutStepTwo();
    expect(isOnStepTwo).toBeTruthy();
  });

  test('should allow minimal valid input', async ({ page }) => {
    await checkoutPage.fillCheckoutInfo({
      firstName: 'A',
      lastName: 'B',
      postalCode: '1',
    });
    await checkoutPage.clickContinue();

    await expect(page).toHaveURL(/.*checkout-step-two.html/);
  });

  test('should accept special characters in name fields', async ({ page }) => {
    await checkoutPage.fillCheckoutInfo({
      firstName: "John O'Brien",
      lastName: 'Doe-Smith',
      postalCode: '12345',
    });
    await checkoutPage.clickContinue();

    await expect(page).toHaveURL(/.*checkout-step-two.html/);
  });

  test('should clear error after fixing validation', async ({ page }) => {
    await checkoutPage.fillCheckoutInfo(INVALID_CHECKOUT_INFO.EMPTY_FIRST_NAME);
    await checkoutPage.clickContinue();

    await checkoutPage.verifyErrorMessage(ERROR_MESSAGES.CHECKOUT.FIRST_NAME_REQUIRED);

    await checkoutPage.fillCheckoutInfo(VALID_CHECKOUT_INFO);
    await checkoutPage.clickContinue();

    await expect(page).toHaveURL(/.*checkout-step-two.html/);

    const isErrorMessageDisplayed = await checkoutPage.isErrorMessageDisplayed();
    expect(isErrorMessageDisplayed).toBeFalsy();
  });

  test('should persist valid values after validation error', async () => {
    await checkoutPage.fillFirstName('John');
    await checkoutPage.fillLastName('');
    await checkoutPage.fillPostalCode('12345');
    await checkoutPage.clickContinue();

    await checkoutPage.verifyErrorMessage(ERROR_MESSAGES.CHECKOUT.LAST_NAME_REQUIRED);

    const firstName = await checkoutPage.firstNameInput.inputValue();
    const postalCode = await checkoutPage.postalCodeInput.inputValue();

    expect(firstName).toBe('John');
    expect(postalCode).toBe('12345');
  });

  test('should display error icon', async () => {
    await checkoutPage.fillCheckoutInfo(INVALID_CHECKOUT_INFO.EMPTY_FIRST_NAME);
    await checkoutPage.clickContinue();

    const errorButton = checkoutPage.page.locator('.error-button');
    await expect(errorButton).toBeVisible();
  });

  test('should be able to close error message', async () => {
    await checkoutPage.fillCheckoutInfo(INVALID_CHECKOUT_INFO.EMPTY_FIRST_NAME);
    await checkoutPage.clickContinue();

    let isDisplayed = await checkoutPage.isErrorMessageDisplayed();
    expect(isDisplayed).toBeTruthy();

    const errorButton = checkoutPage.page.locator('.error-button');
    await errorButton.click();

    isDisplayed = await checkoutPage.isErrorMessageDisplayed();
    expect(isDisplayed).toBeFalsy();
  });

  test('should not proceed to step two with invalid data', async ({ page }) => {
    await checkoutPage.fillCheckoutInfo(INVALID_CHECKOUT_INFO.EMPTY_POSTAL_CODE);
    await checkoutPage.clickContinue();

    await expect(page).not.toHaveURL(/.*checkout-step-two.html/);
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });

  test('should validate all fields independently', async () => {
    // Test first name validation
    await checkoutPage.fillFirstName('');
    await checkoutPage.fillLastName('Doe');
    await checkoutPage.fillPostalCode('12345');
    await checkoutPage.clickContinue();
    await checkoutPage.verifyErrorMessage(ERROR_MESSAGES.CHECKOUT.FIRST_NAME_REQUIRED);

    // Test last name validation
    await checkoutPage.fillFirstName('John');
    await checkoutPage.fillLastName('');
    await checkoutPage.clickContinue();
    await checkoutPage.verifyErrorMessage(ERROR_MESSAGES.CHECKOUT.LAST_NAME_REQUIRED);

    // Test postal code validation
    await checkoutPage.fillLastName('Doe');
    await checkoutPage.fillPostalCode('');
    await checkoutPage.clickContinue();
    await checkoutPage.verifyErrorMessage(ERROR_MESSAGES.CHECKOUT.POSTAL_CODE_REQUIRED);
  });
});
