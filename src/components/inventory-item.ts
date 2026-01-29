/**
 * Inventory Item Component
 * Represents a single product item on the products page
 */

import { Page, Locator } from '@playwright/test';

class InventoryItemSelectors {
  readonly ITEM = '.inventory_item';
  readonly ITEM_NAME = '.inventory_item_name';
  readonly IMAGE = '.inventory_item_img';
  readonly DESCRIPTION = '.inventory_item_desc';
  readonly PRICE = '.inventory_item_price';
  readonly ADD_TO_CART = 'button[data-test^="add-to-cart"]';
  readonly REMOVE = 'button[data-test^="remove"]';
}

export class InventoryItemComponent {
  private readonly selectors = new InventoryItemSelectors();
  readonly container: Locator;
  readonly nameLink: Locator;
  readonly image: Locator;
  readonly description: Locator;
  readonly price: Locator;
  readonly addToCartButton: Locator;
  readonly removeButton: Locator;

  constructor(page: Page, rootLocator?: Locator) {
    if (rootLocator) {
      this.container = rootLocator;
    } else {
      this.container = page.locator(this.selectors.ITEM);
    }

    this.nameLink = this.container.locator(this.selectors.ITEM_NAME);
    this.image = this.container.locator(this.selectors.IMAGE);
    this.description = this.container.locator(this.selectors.DESCRIPTION);
    this.price = this.container.locator(this.selectors.PRICE);
    this.addToCartButton = this.container.locator('button').filter({ hasText: 'Add to cart' });
    this.removeButton = this.container.locator('button').filter({ hasText: 'Remove' });
  }

  /**
   * Get product name
   */
  async getName(): Promise<string> {
    return (await this.nameLink.textContent()) || '';
  }

  /**
   * Get product description
   */
  async getDescription(): Promise<string> {
    return (await this.description.textContent()) || '';
  }

  /**
   * Get product price
   */
  async getPrice(): Promise<string> {
    return (await this.price.textContent()) || '';
  }

  /**
   * Get price as number
   */
  async getPriceAsNumber(): Promise<number> {
    const priceString = await this.getPrice();
    return parseFloat(priceString.replace('$', ''));
  }

  /**
   * Click on product name
   */
  async clickName(): Promise<void> {
    await this.nameLink.click();
  }

  /**
   * Click on product image
   */
  async clickImage(): Promise<void> {
    await this.image.click();
  }

  /**
   * Add to cart
   */
  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  /**
   * Remove from cart
   */
  async removeFromCart(): Promise<void> {
    await this.removeButton.click();
  }

  /**
   * Check if add to cart button is visible
   */
  async isAddToCartButtonVisible(): Promise<boolean> {
    const count = await this.addToCartButton.count();
    return count > 0;
  }

  /**
   * Check if remove button is visible
   */
  async isRemoveButtonVisible(): Promise<boolean> {
    const count = await this.removeButton.count();
    return count > 0;
  }

  /**
   * Check if product is in cart
   */
  async isInCart(): Promise<boolean> {
    return await this.isRemoveButtonVisible();
  }

  /**
   * Get image source
   */
  async getImageSrc(): Promise<string | null> {
    return await this.image.getAttribute('src');
  }

  /**
   * Get image alt text
   */
  async getImageAlt(): Promise<string | null> {
    return await this.image.getAttribute('alt');
  }

  /**
   * Hover over the item
   */
  async hover(): Promise<void> {
    await this.container.hover();
  }

  /**
   * Scroll item into view
   */
  async scrollIntoView(): Promise<void> {
    await this.container.scrollIntoViewIfNeeded();
  }

  /**
   * Check if item is visible
   */
  async isVisible(): Promise<boolean> {
    const count = await this.container.count();
    return count > 0;
  }

  /**
   * Get item data as object
   */
  async getItemData(): Promise<{
    name: string;
    description: string;
    price: string;
    priceAsNumber: number;
    inCart: boolean;
  }> {
    return {
      name: await this.getName(),
      description: await this.getDescription(),
      price: await this.getPrice(),
      priceAsNumber: await this.getPriceAsNumber(),
      inCart: await this.isInCart(),
    };
  }
}
