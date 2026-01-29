/**
 * Header Component
 * Represents the header with logo, menu, and cart
 */

import { Page, Locator } from '@playwright/test';

class HeaderSelectors {
  readonly CONTAINER = '#header_container';
  readonly BURGER_MENU = '#react-burger-menu-btn';
  readonly SHOPPING_CART = '.shopping_cart_container';
  readonly CART_BADGE = '.shopping_cart_badge';
  readonly CART_LINK = '.shopping_cart_link';
  readonly APP_LOGO = '.app_logo';
}

export class HeaderComponent {
  private readonly selectors = new HeaderSelectors();
  readonly container: Locator;
  readonly burgerMenuButton: Locator;
  readonly shoppingCartContainer: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly appLogo: Locator;

  constructor(page: Page) {
    this.container = page.locator(this.selectors.CONTAINER);
    this.burgerMenuButton = page.locator(this.selectors.BURGER_MENU);
    this.shoppingCartContainer = page.locator(this.selectors.SHOPPING_CART);
    this.cartLink = page.locator(this.selectors.CART_LINK);
    this.cartBadge = page.locator(this.selectors.CART_BADGE);
    this.appLogo = page.locator(this.selectors.APP_LOGO);
  }

  /**
   * Click burger menu button
   */
  async clickBurgerMenu(): Promise<void> {
    await this.burgerMenuButton.click();
  }

  /**
   * Click cart link
   */
  async clickCart(): Promise<void> {
    await this.cartLink.click();
  }

  /**
   * Get cart badge count
   */
  async getCartBadgeCount(): Promise<number> {
    const count = await this.cartBadge.count();

    if (count === 0) {
      return 0;
    }

    const badgeText = await this.cartBadge.textContent();
    return badgeText ? parseInt(badgeText) : 0;
  }

  /**
   * Is cart badge visible
   */
  async isCartBadgeVisible(): Promise<boolean> {
    const count = await this.cartBadge.count();
    return count > 0;
  }

  /**
   * Is burger menu button visible
   */
  async isBurgerMenuVisible(): Promise<boolean> {
    const count = await this.burgerMenuButton.count();
    return count > 0;
  }

  /**
   * Get app logo text
   */
  async getLogoText(): Promise<string> {
    return (await this.appLogo.textContent()) || '';
  }

  /**
   * Get app logo source
   */
  async getLogoSrc(): Promise<string | null> {
    return await this.appLogo.getAttribute('src');
  }

  /**
   * Is header visible
   */
  async isHeaderVisible(): Promise<boolean> {
    return await this.container.isVisible();
  }

  /**
   * Hover over cart
   */
  async hoverCart(): Promise<void> {
    await this.cartLink.hover();
  }

  /**
   * Hover over burger menu
   */
  async hoverBurgerMenu(): Promise<void> {
    await this.burgerMenuButton.hover();
  }

  /**
   * Wait for cart badge to appear
   */
  async waitForCartBadge(timeout = 5000): Promise<void> {
    await this.cartBadge.waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for cart badge to disappear
   */
  async waitForCartBadgeToDisappear(timeout = 5000): Promise<void> {
    await this.cartBadge.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Verify cart badge count
   */
  async verifyCartBadgeCount(expectedCount: number): Promise<boolean> {
    const actualCount = await this.getCartBadgeCount();
    return actualCount === expectedCount;
  }

  /**
   * Get cart container bounding box
   */
  async getCartBoundingBox() {
    return await this.shoppingCartContainer.boundingBox();
  }

  /**
   * Get burger menu button bounding box
   */
  async getBurgerMenuBoundingBox() {
    return await this.burgerMenuButton.boundingBox();
  }
}
