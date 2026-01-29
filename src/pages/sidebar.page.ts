/**
 * Sidebar/Burger Menu Page Object Model
 */

import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { MenuItem } from '../types';

class SidebarSelectors {
  readonly MENU = '.bm-menu';
  readonly MENU_ITEMS = '.bm-menu .nav-item';
  readonly CLOSE_BUTTON = '#react-burger-cross-btn';
  readonly BURGER_MENU = '#react-burger-menu-btn';
  readonly ALL_ITEMS = '#inventory_sidebar_link';
  readonly LOGOUT = '#logout_sidebar_link';
  readonly RESET_APP = '#reset_sidebar_link';
}

export class SidebarPage extends BasePage {
  private readonly selectors = new SidebarSelectors();
  readonly burgerMenuButton: Locator;
  readonly sidebarMenu: Locator;
  readonly closeButton: Locator;
  readonly allItemsLink: Locator;
  readonly aboutLink: Locator;
  readonly logoutLink: Locator;
  readonly resetAppLink: Locator;

  constructor(page: Page) {
    super(page);
    this.burgerMenuButton = page.locator(this.selectors.BURGER_MENU);
    this.sidebarMenu = page.locator(this.selectors.MENU);
    this.closeButton = page.locator(this.selectors.CLOSE_BUTTON);
    this.allItemsLink = page.locator(this.selectors.ALL_ITEMS);
    this.aboutLink = page.locator(`[data-test="${MenuItem.ABOUT}"]`);
    this.logoutLink = page.locator(this.selectors.LOGOUT);
    this.resetAppLink = page.locator(this.selectors.RESET_APP);
  }

  /**
   * Open sidebar menu
   */
  async openMenu(): Promise<void> {
    await this.burgerMenuButton.click();
    await this.sidebarMenu.waitFor();
  }

  /**
   * Close sidebar menu
   */
  async closeMenu(): Promise<void> {
    await this.closeButton.click();
    await this.sidebarMenu.waitFor({ state: 'hidden' });
  }

  /**
   * Check if menu is open
   */
  async isMenuOpen(): Promise<boolean> {
    return await this.sidebarMenu.isVisible();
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
    const menuItems = this.sidebarMenu.locator(this.selectors.MENU_ITEMS);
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
    await this.sidebarMenu.waitFor();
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
    return await this.burgerMenuButton.isVisible();
  }
}
