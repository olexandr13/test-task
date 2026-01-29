/**
 * Test constants used across the framework
 */

import { Product, ExpectedProduct } from '../types';

/**
 * Page titles
 */
export const PAGE_TITLES = {
  PRODUCTS: 'Products',
  YOUR_CART: 'Your Cart',
  CHECKOUT_YOUR_INFORMATION: 'Checkout: Your Information',
  CHECKOUT_OVERVIEW: 'Checkout: Overview',
  CHECKOUT_COMPLETE: 'Checkout: Complete!',
} as const;

/**
 * Expected products list from SauceDemo
 */
export const EXPECTED_PRODUCTS: ExpectedProduct[] = [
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
] as const;

/**
 * Product names in alphabetical order (A-Z)
 */
export const PRODUCTS_NAME_AZ = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Onesie',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
] as const;

/**
 * Product names in reverse alphabetical order (Z-A)
 */
export const PRODUCTS_NAME_ZA = [
  'Test.allTheThings() T-Shirt (Red)',
  'Sauce Labs Onesie',
  'Sauce Labs Fleece Onesie',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Bike Light',
  'Sauce Labs Backpack',
] as const;

/**
 * Product prices sorted low to high
 */
export const PRODUCTS_PRICE_LOW_TO_HIGH = [
  '7.99',
  '9.99',
  '15.99',
  '15.99',
  '29.99',
  '49.99',
] as const;

/**
 * Product prices sorted high to low
 */
export const PRODUCTS_PRICE_HIGH_TO_LOW = [
  '49.99',
  '29.99',
  '15.99',
  '15.99',
  '9.99',
  '7.99',
] as const;

/**
 * Sort options display text
 */
export const SORT_OPTIONS = {
  NAME_AZ: 'Name (A to Z)',
  NAME_ZA: 'Name (Z to A)',
  PRICE_LOHI: 'Price (low to high)',
  PRICE_HILO: 'Price (high to low)',
} as const;

/**
 * Error messages
 */
export const ERROR_MESSAGES = {
  USERNAME_REQUIRED: 'Epic sadface: Username is required',
  PASSWORD_REQUIRED: 'Epic sadface: Password is required',
  INVALID_CREDENTIALS: 'Epic sadface: Username and password do not match any user in this service',
  LOCKED_OUT: 'Epic sadface: Sorry, this user has been locked out.',
  FIRST_NAME_REQUIRED: 'Error: First Name is required',
  LAST_NAME_REQUIRED: 'Error: Last Name is required',
  POSTAL_CODE_REQUIRED: 'Error: Postal Code is required',
} as const;

/**
 * Success messages
 */
export const SUCCESS_MESSAGES = {
  ORDER_COMPLETE: 'Thank you for your order!',
  ORDER_DISPATCHED: 'Your order has been dispatched, and will arrive just as fast as you can imagine',
} as const;

/**
 * Menu items
 */
export const MENU_ITEMS = {
  ALL_ITEMS: 'All Items',
  ABOUT: 'About',
  LOGOUT: 'Logout',
  RESET_APP: 'Reset App State',
} as const;

/**
 * Button text
 */
export const BUTTON_TEXT = {
  ADD_TO_CART: 'Add to cart',
  REMOVE: 'Remove',
  CHECKOUT: 'Checkout',
  CONTINUE: 'Continue',
  CANCEL: 'Cancel',
  FINISH: 'Finish',
  BACK_HOME: 'Back Home',
  CONTINUE_SHOPPING: 'Continue Shopping',
} as const;

/**
 * Default timeout values in milliseconds
 */
export const TIMEOUTS = {
  VERY_SHORT: 1000,
  SHORT: 5000,
  MEDIUM: 10000,
  LONG: 30000,
  VERY_LONG: 60000,
} as const;

/**
 * Tax rate (8% for SauceDemo)
 */
export const TAX_RATE = 0.08;

/**
 * Expected product count
 */
export const EXPECTED_PRODUCT_COUNT = 6;

/**
 * User types and their descriptions
 */
export const USER_DESCRIPTIONS = {
  STANDARD: 'Standard user with full access',
  LOCKED: 'Locked out user cannot login',
  PROBLEM: 'Problem user with image issues',
  PERFORMANCE: 'Performance glitch user with delays',
} as const;

/**
 * Cookie names
 */
export const COOKIES = {
  SESSION_TOKEN: 'session-username',
} as const;
