/**
 * Test product data
 */

import { Product, ExpectedProduct } from '../types';

/**
 * Expected products available on SauceDemo
 */
export const PRODUCTS: ExpectedProduct[] = [
  {
    name: 'Sauce Labs Backpack',
    price: '29.99',
    description: 'Carry all the things with the sleek, streamlined Sauce Labs back pack.',
  },
  {
    name: 'Sauce Labs Bike Light',
    price: '9.99',
    description: "A red light isn't the worst thing, when you're dead.",
  },
  {
    name: 'Sauce Labs Bolt T-Shirt',
    price: '15.99',
    description: "Get your testing superhero on with the Sauce Labs bolt T-shirt.",
  },
  {
    name: 'Sauce Labs Fleece Onesie',
    price: '49.99',
    description: "Rib snap infant onesie for the junior in your life",
  },
  {
    name: 'Sauce Labs Onesie',
    price: '7.99',
    description: "Rib snap infant onesie for the junior in your life",
  },
  {
    name: 'Test.allTheThings() T-Shirt (Red)',
    price: '15.99',
    description: "This classic red t-shirt is a developer's dream.",
  },
];

/**
 * Product names sorted alphabetically (A-Z)
 */
export const PRODUCT_NAMES_AZ = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Onesie',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

/**
 * Product names sorted reverse alphabetically (Z-A)
 */
export const PRODUCT_NAMES_ZA = [
  'Test.allTheThings() T-Shirt (Red)',
  'Sauce Labs Onesie',
  'Sauce Labs Fleece Onesie',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Bike Light',
  'Sauce Labs Backpack',
];

/**
 * Product prices sorted low to high
 */
export const PRODUCT_PRICES_LOW_TO_HIGH = ['7.99', '9.99', '15.99', '15.99', '29.99', '49.99'];

/**
 * Product prices sorted high to low
 */
export const PRODUCT_PRICES_HIGH_TO_LOW = ['49.99', '29.99', '15.99', '15.99', '9.99', '7.99'];

/**
 * Get product by name
 */
export function getProductByName(name: string): ExpectedProduct | undefined {
  return PRODUCTS.find((product) => product.name === name);
}

/**
 * Get product price by name
 */
export function getProductPrice(name: string): string | undefined {
  const product = getProductByName(name);
  return product?.price;
}

/**
 * Get product description by name
 */
export function getProductDescription(name: string): string | undefined {
  const product = getProductByName(name);
  return product?.description;
}

/**
 * Expected product count
 */
export const EXPECTED_PRODUCT_COUNT = 6;

/**
 * Sample products for adding to cart tests
 */
export const SAMPLE_PRODUCTS = {
  SINGLE: PRODUCTS[0],
  MULTIPLE: [PRODUCTS[0], PRODUCTS[1], PRODUCTS[2]],
  ALL: PRODUCTS,
  CHEAPEST: PRODUCTS[4], // Sauce Labs Onesie - $7.99
  EXPENSIVE: PRODUCTS[3], // Sauce Labs Fleece Onesie - $49.99
};

/**
 * Product IDs (based on SauceDemo data-test attributes)
 */
export const PRODUCT_IDS = [
  'add-to-cart-sauce-labs-backpack',
  'add-to-cart-sauce-labs-bike-light',
  'add-to-cart-sauce-labs-bolt-t-shirt',
  'add-to-cart-sauce-labs-fleece-onesie',
  'add-to-cart-sauce-labs-onesie',
  'add-to-cart-test.allthethings()-t-shirt-(red)',
];
