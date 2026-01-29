/**
 * Products Page Object Model
 */

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { SELECTORS, PAGE_URLS } from '../../config/env';
import { Product, SortOption } from '../types';

export class ProductsPage extends BasePage {
  readonly inventoryContainer: Locator;
  readonly inventoryList: Locator;
  readonly inventoryItems: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryContainer = page.locator(SELECTORS.INVENTORY.CONTAINER);
    this.inventoryList = page.locator(SELECTORS.INVENTORY.ITEM_LIST);
    this.inventoryItems = page.locator(SELECTORS.INVENTORY.ITEM);
    this.sortDropdown = page.locator(SELECTORS.INVENTORY.SORT_SELECT);
    this.cartBadge = page.locator(SELECTORS.SHOPPING_CART.BADGE);
    this.cartLink = page.locator(SELECTORS.HEADER.CART_LINK);
  }

  /**
   * Navigate to products page
   */
  async navigateToProducts(): Promise<void> {
    await this.navigateToPath(PAGE_URLS.INVENTORY);
  }

  /**
   * Get all product elements
   */
  async getProductElements(): Promise<Locator[]> {
    const items: Locator[] = [];
    const count = await this.inventoryItems.count();

    for (let i = 0; i < count; i++) {
      items.push(this.inventoryItems.nth(i));
    }

    return items;
  }

  /**
   * Get all product names
   */
  async getProductNames(): Promise<string[]> {
    const names: string[] = [];
    const items = await this.getProductElements();

    for (const item of items) {
      const nameElement = item.locator(SELECTORS.INVENTORY.ITEM_NAME);
      const name = await nameElement.textContent();
      if (name) {
        names.push(name);
      }
    }

    return names;
  }

  /**
   * Get all product prices
   */
  async getProductPrices(): Promise<string[]> {
    const prices: string[] = [];
    const items = await this.getProductElements();

    for (const item of items) {
      const priceElement = item.locator(SELECTORS.INVENTORY.ITEM_PRICE);
      const price = await priceElement.textContent();
      if (price) {
        prices.push(price);
      }
    }

    return prices;
  }

  /**
   * Get all product descriptions
   */
  async getProductDescriptions(): Promise<string[]> {
    const descriptions: string[] = [];
    const items = await this.getProductElements();

    for (const item of items) {
      const descElement = item.locator(SELECTORS.INVENTORY.ITEM_DESC);
      const desc = await descElement.textContent();
      if (desc) {
        descriptions.push(desc);
      }
    }

    return descriptions;
  }

  /**
   * Get product count
   */
  async getProductCount(): Promise<number> {
    return await this.inventoryItems.count();
  }

  /**
   * Get product by name
   */
  async getProductByName(name: string): Promise<Locator | null> {
    const items = await this.getProductElements();

    for (const item of items) {
      const nameElement = item.locator(SELECTORS.INVENTORY.ITEM_NAME);
      const itemName = await nameElement.textContent();

      if (itemName === name) {
        return item;
      }
    }

    return null;
  }

  /**
   * Get product price by name
   */
  async getProductPriceByName(name: string): Promise<string | null> {
    const product = await this.getProductByName(name);

    if (product) {
      const priceElement = product.locator(SELECTORS.INVENTORY.ITEM_PRICE);
      return await priceElement.textContent();
    }

    return null;
  }

  /**
   * Add product to cart by name
   */
  async addProductToCart(productName: string): Promise<void> {
    const product = await this.getProductByName(productName);

    if (product) {
      const addButton = product.locator(SELECTORS.INVENTORY.ADD_TO_CART_BTN).filter({ hasText: 'Add to cart' });
      await addButton.click();
    }
  }

  /**
   * Remove product from cart by name
   */
  async removeProductFromCart(productName: string): Promise<void> {
    const product = await this.getProductByName(productName);

    if (product) {
      const removeButton = product.locator(SELECTORS.INVENTORY.REMOVE_BTN);
      await removeButton.click();
    }
  }

  /**
   * Add all products to cart
   */
  async addAllProductsToCart(): Promise<void> {
    const items = await this.getProductElements();

    for (const item of items) {
      const addButton = item.locator(SELECTORS.INVENTORY.ADD_TO_CART_BTN).filter({ hasText: 'Add to cart' });
      await addButton.click();
    }
  }

  /**
   * Sort products by option
   */
  async sortProducts(sortOption: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(sortOption);
    await this.page.waitForTimeout(500); // Wait for sorting to complete
  }

  /**
   * Get selected sort option
   */
  async getSelectedSortOption(): Promise<string> {
    return await this.sortDropdown.inputValue();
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
   * Click cart icon
   */
  async clickCart(): Promise<void> {
    await this.cartLink.click();
  }

  /**
   * Check if product is in cart (button shows "Remove")
   */
  async isProductInCart(productName: string): Promise<boolean> {
    const product = await this.getProductByName(productName);

    if (product) {
      const removeButton = product.locator(SELECTORS.INVENTORY.REMOVE_BTN);
      return await removeButton.count() > 0;
    }

    return false;
  }

  /**
   * Get all products that are in cart
   */
  async getProductsInCart(): Promise<string[]> {
    const inCart: string[] = [];
    const names = await this.getProductNames();

    for (const name of names) {
      if (await this.isProductInCart(name)) {
        inCart.push(name);
      }
    }

    return inCart;
  }

  /**
   * Click product name to go to product details
   */
  async clickProductByName(productName: string): Promise<void> {
    const product = await this.getProductByName(productName);

    if (product) {
      const nameLink = product.locator(SELECTORS.INVENTORY.ITEM_NAME);
      await nameLink.click();
    }
  }

  /**
   * Verify product is displayed
   */
  async isProductDisplayed(productName: string): Promise<boolean> {
    const product = await this.getProductByName(productName);
    return product !== null;
  }

  /**
   * Verify all products are displayed
   */
  async areAllProductsDisplayed(expectedCount: number): Promise<boolean> {
    const count = await this.getProductCount();
    return count === expectedCount;
  }

  /**
   * Wait for page to load
   */
  async waitForPageLoad(): Promise<void> {
    await this.waitForElement(SELECTORS.INVENTORY.CONTAINER);
    await this.waitForElement(SELECTORS.INVENTORY.SORT_SELECT);
  }

  /**
   * Verify we are on products page
   */
  async isOnProductsPage(): Promise<boolean> {
    return await this.isElementVisible(SELECTORS.INVENTORY.CONTAINER);
  }
}
