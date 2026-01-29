/**
 * Burger Menu Tests
 * Test sidebar/burger menu functionality
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { ProductsPage } from '../../pages/products.page';
import { SidebarPage } from '../../pages/sidebar.page';
import { getStandardUserCredentials } from '../../data/users';
import { URL_PATTERNS } from '../../utils/constants';

test.describe('Burger Menu', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;
  let sidebarPage: SidebarPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    sidebarPage = new SidebarPage(page);

    await loginPage.navigateToLogin();
    await loginPage.waitForPageLoad();
    await loginPage.login(getStandardUserCredentials());
  });

  test('should open menu when clicking burger menu button', async () => {
    await sidebarPage.openMenu();

    const isOpen = await sidebarPage.isMenuOpen();
    expect(isOpen).toBeTruthy();
  });

  test('should close menu when clicking close button', async () => {
    await sidebarPage.openMenu();
    expect(await sidebarPage.isMenuOpen()).toBeTruthy();

    await sidebarPage.closeMenu();

    const isOpen = await sidebarPage.isMenuOpen();
    expect(isOpen).toBeFalsy();
  });

  test('should display all menu items', async () => {
    await sidebarPage.openMenu();

    const menuItems = await sidebarPage.getMenuItemTexts();
    expect(menuItems).toContain('All Items');
    expect(menuItems).toContain('About');
    expect(menuItems).toContain('Logout');
    expect(menuItems).toContain('Reset App State');
  });

  test('should navigate to All Items', async ({ page }) => {
    await sidebarPage.openMenu();
    await sidebarPage.navigateToAllItems();

    await expect(page).toHaveURL(/.*inventory.html/);

    const isProductsPage = await productsPage.isOnProductsPage();
    expect(isProductsPage).toBeTruthy();
  });

  test('should logout when clicking logout', async ({ page }) => {
    await sidebarPage.openMenu();
    await sidebarPage.logout();

    await expect(page).toHaveURL(URL_PATTERNS.LOGIN);
  });

  test('should reset app state when clicking reset', async () => {
    // Add items to cart
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.addProductToCart('Sauce Labs Bike Light');
    expect(await productsPage.getCartBadgeCount()).toBe(2);

    // Reset app state
    await sidebarPage.openMenu();
    await sidebarPage.resetAppState();

    // Cart should be empty
    expect(await productsPage.getCartBadgeCount()).toBe(0);
  });

  test('should close menu after navigation', async () => {
    await sidebarPage.openMenu();
    await sidebarPage.navigateToAllItems();

    const isOpen = await sidebarPage.isMenuOpen();
    expect(isOpen).toBeFalsy();
  });

  test('should toggle menu open and closed', async () => {
    // Open
    await sidebarPage.toggleMenu();
    expect(await sidebarPage.isMenuOpen()).toBeTruthy();

    // Close
    await sidebarPage.toggleMenu();
    expect(await sidebarPage.isMenuOpen()).toBeFalsy();

    // Open again
    await sidebarPage.toggleMenu();
    expect(await sidebarPage.isMenuOpen()).toBeTruthy();
  });

  test('should close menu when clicking outside', async ({ page }) => {
    await sidebarPage.openMenu();
    expect(await sidebarPage.isMenuOpen()).toBeTruthy();

    // Click on the page overlay (outside the menu)
    await page.click('.bm-overlay');

    // Wait a bit for menu to close
    await page.waitForTimeout(500);

    const isOpen = await sidebarPage.isMenuOpen();
    expect(isOpen).toBeFalsy();
  });

  test('should be able to open menu multiple times', async () => {
    for (let i = 0; i < 3; i++) {
      await sidebarPage.openMenu();
      expect(await sidebarPage.isMenuOpen()).toBeTruthy();

      await sidebarPage.closeMenu();
      expect(await sidebarPage.isMenuOpen()).toBeFalsy();
    }
  });

  test('should show burger menu button on products page', async () => {
    const isVisible = await sidebarPage.isBurgerMenuVisible();
    expect(isVisible).toBeTruthy();
  });

  test('should verify all expected menu items are present', async () => {
    await sidebarPage.openMenu();

    const allPresent = await sidebarPage.verifyAllMenuItemsPresent();
    expect(allPresent).toBeTruthy();
  });

  test('should handle rapid menu open/close', async () => {
    await sidebarPage.openMenu();
    await sidebarPage.closeMenu();
    await sidebarPage.openMenu();
    await sidebarPage.closeMenu();

    const isOpen = await sidebarPage.isMenuOpen();
    expect(isOpen).toBeFalsy();
  });

  test('should maintain state when opening and closing menu', async ({ page }) => {
    // Add item to cart
    await productsPage.addProductToCart('Sauce Labs Backpack');
    const cartCountBefore = await productsPage.getCartBadgeCount();

    // Open and close menu
    await sidebarPage.openMenu();
    await sidebarPage.closeMenu();

    // Cart count should be the same
    const cartCountAfter = await productsPage.getCartBadgeCount();
    expect(cartCountAfter).toBe(cartCountBefore);
  });
});
