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
 * Common password for all SauceDemo users
 */
export const SAUCE_DEMO_PASSWORD = 'secret_sauce';

/**
 * SauceDemo usernames
 */
export const SAUCE_DEMO_USERS = {
  STANDARD: 'standard_user',
  LOCKED: 'locked_out_user',
  PROBLEM: 'problem_user',
  PERFORMANCE: 'performance_glitch_user',
} as const;

/**
 * Login test data
 */
export const LOGIN_TEST_DATA = {
  VALID: {
    username: 'standard_user',
    password: SAUCE_DEMO_PASSWORD,
  },
  INVALID_USERNAME: {
    username: 'invalid_user',
    password: SAUCE_DEMO_PASSWORD,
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
    password: SAUCE_DEMO_PASSWORD,
  },
  EMPTY_PASSWORD: {
    username: 'standard_user',
    password: '',
  },
  LOCKED_USER: {
    username: 'locked_out_user',
    password: SAUCE_DEMO_PASSWORD,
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
};

/**
 * Tax rate (8% for SauceDemo calculations)
 */
export const TAX_RATE = 0.08;
