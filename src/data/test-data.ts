/**
 * Generic test data for various scenarios
 */

import { CheckoutInfo } from '../types';

/**
 * Valid checkout information
 */
export const VALID_CHECKOUT_INFO: CheckoutInfo = {
  firstName: 'John',
  lastName: 'Doe',
  postalCode: '12345',
};

/**
 * Additional valid checkout data variations
 */
export const CHECKOUT_VARIATIONS = {
  STANDARD: VALID_CHECKOUT_INFO,
  MINIMAL: {
    firstName: 'A',
    lastName: 'B',
    postalCode: '1',
  },
  WITH_SPECIAL_CHARS: {
    firstName: "John O'Brien",
    lastName: 'Doe-Smith',
    postalCode: '12345-6789',
  },
  LONG_VALUES: {
    firstName: 'Johnathan',
    lastName: 'Doeington-Smithington',
    postalCode: '1234567890',
  },
};

/**
 * Invalid checkout information for negative testing
 */
export const INVALID_CHECKOUT_INFO = {
  EMPTY_FIRST_NAME: {
    firstName: '',
    lastName: 'Doe',
    postalCode: '12345',
  },
  EMPTY_LAST_NAME: {
    firstName: 'John',
    lastName: '',
    postalCode: '12345',
  },
  EMPTY_POSTAL_CODE: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '',
  },
  ALL_EMPTY: {
    firstName: '',
    lastName: '',
    postalCode: '',
  },
  ONLY_SPACES: {
    firstName: '   ',
    lastName: '  ',
    postalCode: '   ',
  },
};

/**
 * Edge case data for testing
 */
export const EDGE_CASES = {
  UNICODE: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345',
  },
  NUMBERS_IN_NAME: {
    firstName: 'John123',
    lastName: 'Doe456',
    postalCode: '12345',
  },
};

/**
 * Login test data
 */
export const LOGIN_TEST_DATA = {
  VALID: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  INVALID_USERNAME: {
    username: 'invalid_user',
    password: 'secret_sauce',
  },
  INVALID_PASSWORD: {
    username: 'standard_user',
    password: 'invalid_password',
  },
  EMPTY_CREDENTIALS: {
    username: '',
    password: '',
  },
  EMPTY_USERNAME: {
    username: '',
    password: 'secret_sauce',
  },
  EMPTY_PASSWORD: {
    username: 'standard_user',
    password: '',
  },
  LOCKED_USER: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
};

/**
 * Sort test data
 */
export const SORT_TEST_DATA = {
  NAME_AZ: 'az',
  NAME_ZA: 'za',
  PRICE_LO_HI: 'lohi',
  PRICE_HI_LO: 'hilo',
};

/**
 * Expected error messages
 */
export const ERROR_MESSAGES = {
  LOGIN: {
    USERNAME_REQUIRED: 'Epic sadface: Username is required',
    PASSWORD_REQUIRED: 'Epic sadface: Password is required',
    INVALID_CREDENTIALS: 'Epic sadface: Username and password do not match any user in this service',
    LOCKED_OUT: 'Epic sadface: Sorry, this user has been locked out.',
  },
  CHECKOUT: {
    FIRST_NAME_REQUIRED: 'Error: First Name is required',
    LAST_NAME_REQUIRED: 'Error: Last Name is required',
    POSTAL_CODE_REQUIRED: 'Error: Postal Code is required',
  },
};

/**
 * Expected success messages
 */
export const SUCCESS_MESSAGES = {
  CHECKOUT_COMPLETE: 'Thank you for your order!',
  ORDER_DISPATCHED: 'Your order has been dispatched, and will arrive just as fast as you can imagine',
};

/**
 * Tax rate (8% for SauceDemo calculations)
 */
export const TAX_RATE = 0.08;

/**
 * Sample order calculations
 */
export const ORDER_CALCULATIONS = {
  SINGLE_ITEM: {
    itemPrice: 29.99,
    expectedTax: 2.4,
    expectedTotal: 32.39,
  },
  MULTIPLE_ITEMS: {
    item1Price: 29.99,
    item2Price: 9.99,
    item3Price: 15.99,
    expectedSubtotal: 55.97,
    expectedTax: 4.48,
    expectedTotal: 60.45,
  },
};

/**
 * Test timeout values
 */
export const TIMEOUTS = {
  SHORT: 3000,
  MEDIUM: 5000,
  LONG: 10000,
  EXTRA_LONG: 30000,
};

/**
 * Retry configuration
 */
export const RETRY_CONFIG = {
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000,
};

/**
 * Browser viewport sizes for responsive testing
 */
export const VIEWPORTS = {
  DESKTOP: { width: 1920, height: 1080 },
  LAPTOP: { width: 1366, height: 768 },
  TABLET: { width: 768, height: 1024 },
  MOBILE: { width: 375, height: 667 },
};
