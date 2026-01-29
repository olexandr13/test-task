/**
 * Login Tests
 * Test authentication functionality
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { ProductsPage } from '../../pages/products.page';
import { getStandardUserCredentials, INVALID_USERS } from '../../data/users';
import { SAUCE_DEMO_PASSWORD, SAUCE_DEMO_USERS } from '../../data/test-data';
import { ERROR_MESSAGES } from '../../utils/constants';
import { ENV_CONFIG } from '../../../config/env';

test.describe('Authentication - Login', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    await loginPage.navigateToLogin();
    await loginPage.waitForPageLoad();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    const credentials = getStandardUserCredentials();

    await loginPage.login(credentials);

    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(loginPage.title).toContainText('Products');
  });

  test('should display error with empty username', async () => {
    await loginPage.loginWithUsernameAndPassword('', SAUCE_DEMO_PASSWORD);

    await loginPage.verifyErrorMessage(ERROR_MESSAGES.USERNAME_REQUIRED);
  });

  test('should display error with empty password', async () => {
    await loginPage.loginWithUsernameAndPassword(SAUCE_DEMO_USERS.STANDARD, '');

    await loginPage.verifyErrorMessage(ERROR_MESSAGES.PASSWORD_REQUIRED);
  });

  test('should display error with empty credentials', async () => {
    await loginPage.loginWithUsernameAndPassword('', '');

    await loginPage.verifyErrorMessage(ERROR_MESSAGES.USERNAME_REQUIRED);
  });

  test('should display error with invalid username', async () => {
    await loginPage.login(INVALID_USERS.WRONG_USERNAME);

    await loginPage.verifyErrorMessage(ERROR_MESSAGES.INVALID_CREDENTIALS);
  });

  test('should display error with invalid password', async () => {
    await loginPage.login(INVALID_USERS.WRONG_PASSWORD);

    await loginPage.verifyErrorMessage(ERROR_MESSAGES.INVALID_CREDENTIALS);
  });

  test('should display locked out error for locked user', async () => {
    await loginPage.login({
      username: SAUCE_DEMO_USERS.LOCKED,
      password: SAUCE_DEMO_PASSWORD,
    });

    await loginPage.verifyErrorMessage(ERROR_MESSAGES.LOCKED_OUT);
  });

  test('should show error message button when error occurs', async ({page}) => {
    await loginPage.loginWithUsernameAndPassword('', SAUCE_DEMO_PASSWORD);

    const errorMessage = await loginPage.isErrorMessageDisplayed();
    expect(errorMessage).toBeTruthy();

    const errorButton = page.locator('.error-button');
    await expect(errorButton).toBeVisible();
  });

  test('should be able to close error message', async () => {
    await loginPage.loginWithUsernameAndPassword('', SAUCE_DEMO_PASSWORD);

    await loginPage.closeErrorMessage();

    const isDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isDisplayed).toBeFalsy();
  });

  test('should retain username after login failure with empty password', async () => {
    await loginPage.loginWithUsernameAndPassword(SAUCE_DEMO_USERS.STANDARD, '');

    const username = await loginPage.getUsername();
    expect(username).toBe(SAUCE_DEMO_USERS.STANDARD);
  });

  test('should redirect to products page after successful login', async () => {
    const credentials = getStandardUserCredentials();

    await loginPage.login(credentials);

    const isProductsPage = await productsPage.isOnProductsPage();
    expect(isProductsPage).toBeTruthy();
  });

  test('should not be able to access products page without login', async ({ page }) => {
    await page.goto('/inventory.html');

    await expect(page).toHaveURL(new RegExp(`^${ENV_CONFIG.BASE_URL}/?$`));
  });

  test('should not be able to access cart page without login', async ({ page }) => {
    await page.goto('/cart.html');

    await expect(page).toHaveURL(new RegExp(`^${ENV_CONFIG.BASE_URL}/?$`));
  });

  test('should not be able to access checkout page without login', async ({ page }) => {
    await page.goto('/checkout-step-one.html');

    await expect(page).toHaveURL(new RegExp(`^${ENV_CONFIG.BASE_URL}/?$`));
  });
});
