/**
 * Cart Page Object Model
 */

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { SELECTORS, PAGE_URLS } from '../../config/env';

export interface CartItemInfo {
  name: string;
  description: string;
  price: string;
  quantity: number;
}

export class CartPage extends BasePage {
  readonly cartContainer: Locator;
  readonly cartList: Locator;
  readonly cartItems: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartContainer = page.locator(SELECTORS.CART.CONTAINER);
    this.cartList = page.locator(SELECTORS.CART.CART_LIST);
    this.cartItems = page.locator(SELECTORS.CART.CART_ITEM);
    this.continueShoppingButton = page.locator(SELECTORS.CART.CONTINUE_SHOPPING_BUTTON);
    this.checkoutButton = page.locator(SELECTORS.CART.CHECKOUT_BUTTON);
  }

  /**
   * Navigate to cart page
   */
  async navigateToCart(): Promise<void> {
    await this.navigateToPath(PAGE_URLS.CART);
  }

  /**
   * Get cart item elements
   */
  async getCartItems(): Promise<Locator[]> {
    const items: Locator[] = [];
    const count = await this.cartItems.count();

    for (let i = 0; i < count; i++) {
      items.push(this.cartItems.nth(i));
    }

    return items;
  }

  /**
   * Get cart item count
   */
  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  /**
   * Is cart empty
   */
  async isCartEmpty(): Promise<boolean> {
    const count = await this.getCartItemCount();
    return count === 0;
  }

  /**
   * Get all cart item information
   */
  async getCartItemsInfo(): Promise<CartItemInfo[]> {
    const itemsInfo: CartItemInfo[] = [];
    const items = await this.getCartItems();

    for (const item of items) {
      const name = await item.locator(SELECTORS.CART.CART_ITEM_NAME).textContent();
      const description = await item.locator(SELECTORS.CART.CART_ITEM_DESC).textContent();
      const price = await item.locator(SELECTORS.CART.CART_ITEM_PRICE).textContent();
      const quantityText = await item.locator(SELECTORS.CART.CART_ITEM_QUANTITY).textContent();
      const quantity = quantityText ? parseInt(quantityText) : 0;

      itemsInfo.push({
        name: name || '',
        description: description || '',
        price: price || '',
        quantity,
      });
    }

    return itemsInfo;
  }

  /**
   * Get cart item names
   */
  async getCartItemNames(): Promise<string[]> {
    const names: string[] = [];
    const items = await this.getCartItems();

    for (const item of items) {
      const name = await item.locator(SELECTORS.CART.CART_ITEM_NAME).textContent();
      if (name) {
        names.push(name);
      }
    }

    return names;
  }

  /**
   * Get cart item prices
   */
  async getCartItemPrices(): Promise<string[]> {
    const prices: string[] = [];
    const items = await this.getCartItems();

    for (const item of items) {
      const price = await item.locator(SELECTORS.CART.CART_ITEM_PRICE).textContent();
      if (price) {
        prices.push(price);
      }
    }

    return prices;
  }

  /**
   * Get cart item quantities
   */
  async getCartItemQuantities(): Promise<number[]> {
    const quantities: number[] = [];
    const items = await this.getCartItems();

    for (const item of items) {
      const quantityText = await item.locator(SELECTORS.CART.CART_ITEM_QUANTITY).textContent();
      const quantity = quantityText ? parseInt(quantityText) : 0;
      quantities.push(quantity);
    }

    return quantities;
  }

  /**
   * Get cart item by name
   */
  async getCartItemByName(name: string): Promise<Locator | null> {
    const items = await this.getCartItems();

    for (const item of items) {
      const nameElement = item.locator(SELECTORS.CART.CART_ITEM_NAME);
      const itemName = await nameElement.textContent();

      if (itemName === name) {
        return item;
      }
    }

    return null;
  }

  /**
   * Check if item is in cart
   */
  async isItemInCart(itemName: string): Promise<boolean> {
    const item = await this.getCartItemByName(itemName);
    return item !== null;
  }

  /**
   * Remove item from cart by name
   */
  async removeItemFromCart(itemName: string): Promise<void> {
    const item = await this.getCartItemByName(itemName);

    if (item) {
      const removeButton = item.locator(SELECTORS.CART.REMOVE_BUTTON);
      await removeButton.click();
    }
  }

  /**
   * Remove all items from cart
   */
  async removeAllItemsFromCart(): Promise<void> {
    const items = await this.getCartItems();

    for (const item of items) {
      const removeButton = item.locator(SELECTORS.CART.REMOVE_BUTTON);
      await removeButton.click();
    }
  }

  /**
   * Click continue shopping button
   */
  async clickContinueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  /**
   * Click checkout button
   */
  async clickCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  /**
   * Calculate total price of items in cart
   */
  async calculateTotal(): Promise<number> {
    const prices = await this.getCartItemPrices();
    const quantities = await this.getCartItemQuantities();

    let total = 0;

    for (let i = 0; i < prices.length; i++) {
      const price = parseFloat(prices[i].replace('$', ''));
      const quantity = quantities[i];
      total += price * quantity;
    }

    return total;
  }

  /**
   * Wait for page to load
   */
  async waitForPageLoad(): Promise<void> {
    await this.waitForElement(SELECTORS.CART.CONTAINER);
  }

  /**
   * Verify we are on cart page
   */
  async isOnCartPage(): Promise<boolean> {
    return await this.isElementVisible(SELECTORS.CART.CONTAINER);
  }

  /**
   * Click item name to navigate to product details
   */
  async clickItemByName(itemName: string): Promise<void> {
    const item = await this.getCartItemByName(itemName);

    if (item) {
      const nameLink = item.locator(SELECTORS.CART.CART_ITEM_NAME);
      await nameLink.click();
    }
  }
}
