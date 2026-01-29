/**
 * Logout Tests
 * Test logout functionality
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { ProductsPage } from '../../pages/products.page';
import { SidebarPage } from '../../pages/sidebar.page';
import { getStandardUserCredentials } from '../../data/users';

test.describe('Authentication - Logout', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;
  let sidebarPage: SidebarPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    sidebarPage = new SidebarPage(page);

    // Login first
    await loginPage.navigateToLogin();
    await loginPage.login(getStandardUserCredentials());
    await productsPage.waitForPageLoad();
  });

  test('should logout successfully from sidebar menu', async ({ page }) => {
    await sidebarPage.openMenu();
    await sidebarPage.logout();

    await expect(page).toHaveURL(/.*index.html/);
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('should redirect to login page after logout', async ({ page }) => {
    await sidebarPage.openMenu();
    await sidebarPage.logout();

    await expect(page).toHaveURL(/.*index.html/);

    const isLoginPage = await loginPage.isOnLoginPage();
    expect(isLoginPage).toBeTruthy();
  });

  test('should not be able to access products page after logout', async ({ page }) => {
    await sidebarPage.openMenu();
    await sidebarPage.logout();

    await page.goto('/inventory.html');

    await expect(page).toHaveURL(/.*index.html/);
  });

  test('should not be able to access cart page after logout', async ({ page }) => {
    await sidebarPage.openMenu();
    await sidebarPage.logout();

    await page.goto('/cart.html');

    await expect(page).toHaveURL(/.*index.html/);
  });

  test('should clear session after logout', async ({ page }) => {
    // Add items to cart
    await productsPage.addProductToCart('Sauce Labs Backpack');
    expect(await productsPage.getCartBadgeCount()).toBe(1);

    // Logout
    await sidebarPage.openMenu();
    await sidebarPage.logout();

    // Login again
    await loginPage.login(getStandardUserCredentials());
    await productsPage.waitForPageLoad();

    // Cart should be empty
    expect(await productsPage.getCartBadgeCount()).toBe(0);
  });

  test('should close sidebar menu after logout', async ({ page }) => {
    await sidebarPage.openMenu();
    expect(await sidebarPage.isMenuOpen()).toBeTruthy();

    await sidebarPage.logout();

    // After logout, menu should not be accessible
    const isMenuOpen = await sidebarPage.isMenuOpen();
    expect(isMenuOpen).toBeFalsy();
  });

  test('should require re-authentication after logout', async ({ page }) => {
    await sidebarPage.openMenu();
    await sidebarPage.logout();

    // Try to access protected page
    await page.goto('/inventory.html');

    // Should be redirected to login
    await expect(page).toHaveURL(/.*index.html/);

    // Should not see products page elements
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(page.locator('.inventory_list')).not.toBeVisible();
  });
});
