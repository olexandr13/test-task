/**
 * Test constants used across the framework
 */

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

/**
 * Tax rate (8% for SauceDemo)
 */
export const TAX_RATE = 0.08;

/**
 * URL patterns for page navigation
 */
export const URL_PATTERNS = {
  LOGIN: /https:\/\/www\.saucedemo\.com\/?$/, // Base URL or base URL with trailing slash
  INVENTORY: /.*inventory\.html/,
  CART: /.*cart\.html/,
  CHECKOUT_STEP_ONE: /.*checkout-step-one\.html/,
  CHECKOUT_STEP_TWO: /.*checkout-step-two\.html/,
  CHECKOUT_COMPLETE: /.*checkout-complete\.html/,
} as const;
