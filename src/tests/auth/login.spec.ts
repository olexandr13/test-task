/**
 * Login Tests
 * Test authentication functionality
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { ProductsPage } from '../../pages/products.page';
import { getStandardUserCredentials } from '../../data/users';
import { INVALID_USERS } from '../../data/users';
import { ERROR_MESSAGES } from '../../utils/constants';

test.describe('Authentication - Login', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    await loginPage.navigateToLogin();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    const credentials = getStandardUserCredentials();

    await loginPage.login(credentials);
    await productsPage.waitForPageLoad();

    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(loginPage.title).toContainText('Products');
  });

  test('should display error with empty username', async ({ page }) => {
    await loginPage.loginWithUsernameAndPassword('', 'secret_sauce');

    await loginPage.verifyErrorMessage(ERROR_MESSAGES.USERNAME_REQUIRED);
    await expect(page).toHaveURL(/.*index.html/);
  });

  test('should display error with empty password', async ({ page }) => {
    await loginPage.loginWithUsernameAndPassword('standard_user', '');

    await loginPage.verifyErrorMessage(ERROR_MESSAGES.PASSWORD_REQUIRED);
    await expect(page).toHaveURL(/.*index.html/);
  });

  test('should display error with empty credentials', async ({ page }) => {
    await loginPage.loginWithUsernameAndPassword('', '');

    await loginPage.verifyErrorMessage(ERROR_MESSAGES.USERNAME_REQUIRED);
    await expect(page).toHaveURL(/.*index.html/);
  });

  test('should display error with invalid username', async ({ page }) => {
    await loginPage.login(INVALID_USERS.WRONG_USERNAME);

    await loginPage.verifyErrorMessage(ERROR_MESSAGES.INVALID_CREDENTIALS);
    await expect(page).toHaveURL(/.*index.html/);
  });

  test('should display error with invalid password', async ({ page }) => {
    await loginPage.login(INVALID_USERS.WRONG_PASSWORD);

    await loginPage.verifyErrorMessage(ERROR_MESSAGES.INVALID_CREDENTIALS);
    await expect(page).toHaveURL(/.*index.html/);
  });

  test('should display locked out error for locked user', async ({ page }) => {
    await loginPage.login({
      username: 'locked_out_user',
      password: 'secret_sauce',
    });

    await loginPage.verifyErrorMessage(ERROR_MESSAGES.LOCKED_OUT);
    await expect(page).toHaveURL(/.*index.html/);
  });

  test('should show error message button when error occurs', async ({ page }) => {
    await loginPage.loginWithUsernameAndPassword('', 'secret_sauce');

    const errorMessage = await loginPage.isErrorMessageDisplayed();
    expect(errorMessage).toBeTruthy();

    const errorButton = page.locator('.error-button');
    await expect(errorButton).toBeVisible();
  });

  test('should be able to close error message', async ({ page }) => {
    await loginPage.loginWithUsernameAndPassword('', 'secret_sauce');

    await loginPage.closeErrorMessage();

    const isDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isDisplayed).toBeFalsy();
  });

  test('should retain username after login failure with empty password', async ({ page }) => {
    await loginPage.loginWithUsernameAndPassword('standard_user', '');

    const username = await loginPage.getUsername();
    expect(username).toBe('standard_user');
  });

  test('should redirect to products page after successful login', async ({ page }) => {
    const credentials = getStandardUserCredentials();

    await loginPage.login(credentials);
    await productsPage.waitForPageLoad();

    const isProductsPage = await productsPage.isOnProductsPage();
    expect(isProductsPage).toBeTruthy();
  });

  test('should not be able to access products page without login', async ({ page }) => {
    await page.goto('/inventory.html');

    await expect(page).toHaveURL(/.*index.html/);
  });

  test('should not be able to access cart page without login', async ({ page }) => {
    await page.goto('/cart.html');

    await expect(page).toHaveURL(/.*index.html/);
  });

  test('should not be able to access checkout page without login', async ({ page }) => {
    await page.goto('/checkout-step-one.html');

    await expect(page).toHaveURL(/.*index.html/);
  });

  test('should clear password field after failed login', async ({ page }) => {
    await loginPage.loginWithUsernameAndPassword('standard_user', 'wrong_password');

    const password = await loginPage.getPassword();
    expect(password).toBe('');
  });
});
