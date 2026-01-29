/**
 * Sidebar/Burger Menu Page Object Model
 */

import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { SELECTORS } from '../../config/env';
import { MenuItem } from '../types';

export class SidebarPage extends BasePage {
  readonly burgerMenuButton: Locator;
  readonly sidebarMenu: Locator;
  readonly closeButton: Locator;
  readonly allItemsLink: Locator;
  readonly aboutLink: Locator;
  readonly logoutLink: Locator;
  readonly resetAppLink: Locator;

  constructor(page: Page) {
    super(page);
    this.burgerMenuButton = page.locator(SELECTORS.HEADER.BURGER_MENU);
    this.sidebarMenu = page.locator(SELECTORS.SIDEBAR.MENU);
    this.closeButton = page.locator(SELECTORS.SIDEBAR.CLOSE_BUTTON);
    this.allItemsLink = page.locator(SELECTORS.SIDEBAR.ALL_ITEMS);
    this.aboutLink = page.locator(`[data-test="${MenuItem.ABOUT}"]`);
    this.logoutLink = page.locator(SELECTORS.SIDEBAR.LOGOUT);
    this.resetAppLink = page.locator(SELECTORS.SIDEBAR.RESET_APP);
  }

  /**
   * Open sidebar menu
   */
  async openMenu(): Promise<void> {
    await this.burgerMenuButton.click();
    await this.waitForElement(SELECTORS.SIDEBAR.MENU);
  }

  /**
   * Close sidebar menu
   */
  async closeMenu(): Promise<void> {
    await this.closeButton.click();
    await this.waitForElementHidden(SELECTORS.SIDEBAR.MENU);
  }

  /**
   * Check if menu is open
   */
  async isMenuOpen(): Promise<boolean> {
    return await this.isElementVisible(SELECTORS.SIDEBAR.MENU);
  }

  /**
   * Navigate to All Items
   */
  async navigateToAllItems(): Promise<void> {
    await this.allItemsLink.click();
  }

  /**
   * Navigate to About page
   */
  async navigateToAbout(): Promise<void> {
    await this.aboutLink.click();
  }

  /**
   * Logout
   */
  async logout(): Promise<void> {
    await this.logoutLink.click();
  }

  /**
   * Reset app state
   */
  async resetAppState(): Promise<void> {
    await this.resetAppLink.click();
  }

  /**
   * Click menu item by text
   */
  async clickMenuItem(itemText: string): Promise<void> {
    const menuItem = this.sidebarMenu.locator(`.nav-item:has-text("${itemText}")`);
    await menuItem.click();
  }

  /**
   * Get all menu items
   */
  async getMenuItems(): Promise<Locator[]> {
    const items: Locator[] = [];
    const menuItems = this.sidebarMenu.locator(SELECTORS.SIDEBAR.MENU_ITEMS);
    const count = await menuItems.count();

    for (let i = 0; i < count; i++) {
      items.push(menuItems.nth(i));
    }

    return items;
  }

  /**
   * Get menu item texts
   */
  async getMenuItemTexts(): Promise<string[]> {
    const items = await this.getMenuItems();
    const texts: string[] = [];

    for (const item of items) {
      const text = await item.textContent();
      if (text) {
        texts.push(text);
      }
    }

    return texts;
  }

  /**
   * Check if menu item exists
   */
  async menuItemExists(itemText: string): Promise<boolean> {
    const menuItem = this.sidebarMenu.locator(`.nav-item:has-text("${itemText}")`);
    const count = await menuItem.count();
    return count > 0;
  }

  /**
   * Wait for menu to be visible
   */
  async waitForMenu(): Promise<void> {
    await this.waitForElement(SELECTORS.SIDEBAR.MENU);
  }

  /**
   * Toggle menu (opens if closed, closes if open)
   */
  async toggleMenu(): Promise<void> {
    const isOpen = await this.isMenuOpen();

    if (isOpen) {
      await this.closeMenu();
    } else {
      await this.openMenu();
    }
  }

  /**
   * Open menu and navigate to item
   */
  async openAndNavigateTo(itemText: string): Promise<void> {
    await this.openMenu();
    await this.clickMenuItem(itemText);
  }

  /**
   * Verify all expected menu items are present
   */
  async verifyAllMenuItemsPresent(): Promise<boolean> {
    const items = await this.getMenuItemTexts();
    const expectedItems = ['All Items', 'About', 'Logout', 'Reset App State'];

    return expectedItems.every((expected) => items.includes(expected));
  }

  /**
   * Get menu width (for responsive testing)
   */
  async getMenuWidth(): Promise<number> {
    const boundingBox = await this.sidebarMenu.boundingBox();
    return boundingBox ? boundingBox.width : 0;
  }

  /**
   * Is burger menu button visible
   */
  async isBurgerMenuVisible(): Promise<boolean> {
    return await this.isElementVisible(SELECTORS.HEADER.BURGER_MENU);
  }
}
