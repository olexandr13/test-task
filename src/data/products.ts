/**
 * Test product data
 *
 * Note: Products and prices are dynamic and should be fetched from the website.
 * This file only contains helper functions, not hardcoded data.
 */

/**
 * Get product name by ID (data-test attribute)
 */
export function getProductId(productName: string): string {
  const nameToIdMap: Record<string, string> = {
    'Sauce Labs Backpack': 'add-to-cart-sauce-labs-backpack',
    'Sauce Labs Bike Light': 'add-to-cart-sauce-labs-bike-light',
    'Sauce Labs Bolt T-Shirt': 'add-to-cart-sauce-labs-bolt-t-shirt',
    'Sauce Labs Fleece Onesie': 'add-to-cart-sauce-labs-fleece-onesie',
    'Sauce Labs Onesie': 'add-to-cart-sauce-labs-onesie',
    'Test.allTheThings() T-Shirt (Red)': 'add-to-cart-test.allthethings()-t-shirt-(red)',
  };
  return nameToIdMap[productName] || '';
}

/**
 * Get add to cart selector for a product
 */
export function getAddToCartSelector(productName: string): string {
  const id = getProductId(productName);
  return `[data-test="${id}"]`;
}

/**
 * Get remove from cart selector for a product
 */
export function getRemoveSelector(productName: string): string {
  const id = getProductId(productName).replace('add-to-cart', 'remove');
  return `[data-test="${id}"]`;
}
