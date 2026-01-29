/**
 * TypeScript type definitions for the test automation framework
 */

/**
 * User credentials type
 */
export interface UserCredentials {
  username: string;
  password: string;
}

/**
 * User types available in SauceDemo
 */
export enum UserType {
  STANDARD = 'standard_user',
  LOCKED = 'locked_out_user',
  PROBLEM = 'problem_user',
  PERFORMANCE = 'performance_glitch_user',
}

/**
 * Product information type
 */
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

/**
 * Cart item type
 */
export interface CartItem extends Product {
  quantity: number;
}

/**
 * Checkout information type
 */
export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

/**
 * Order summary type
 */
export interface OrderSummary {
  subtotal: number;
  tax: number;
  total: number;
}

/**
 * Sort options for products
 */
export enum SortOption {
  NAME_AZ = 'az',
  NAME_ZA = 'za',
  PRICE_LOW_HIGH = 'lohi',
  PRICE_HIGH_LOW = 'hilo',
}

/**
 * Menu items in the sidebar
 */
export enum MenuItem {
  ALL_ITEMS = 'inventory_sidebar_link',
  ABOUT = 'about_sidebar_link',
  LOGOUT = 'logout_sidebar_link',
  RESET_APP = 'reset_sidebar_link',
}

/**
 * Test result type
 */
export interface TestResult {
  status: 'passed' | 'failed' | 'skipped';
  duration: number;
  error?: string;
}

/**
 * Page object base type
 */
export interface PageObject {
  page: any;
  url: string;
  isLoaded(): Promise<boolean>;
}

/**
 * Test user configuration
 */
export interface TestUser {
  type: UserType;
  credentials: UserCredentials;
  description: string;
}

/**
 * Expected product data
 */
export interface ExpectedProduct {
  name: string;
  price: string;
  description: string;
}

/**
 * Login error messages
 */
export enum LoginErrorMessage {
  USERNAME_REQUIRED = 'Epic sadface: Username is required',
  PASSWORD_REQUIRED = 'Epic sadface: Password is required',
  INVALID_CREDENTIALS = 'Epic sadface: Username and password do not match any user in this service',
  LOCKED_OUT = 'Epic sadface: Sorry, this user has been locked out.',
}

/**
 * Checkout error messages
 */
export enum CheckoutErrorMessage {
  FIRST_NAME_REQUIRED = 'Error: First Name is required',
  LAST_NAME_REQUIRED = 'Error: Last Name is required',
  POSTAL_CODE_REQUIRED = 'Error: Postal Code is required',
}

/**
 * Navigation paths
 */
export interface NavigationPaths {
  LOGIN: string;
  INVENTORY: string;
  CART: string;
  CHECKOUT_STEP_ONE: string;
  CHECKOUT_STEP_TWO: string;
  CHECKOUT_COMPLETE: string;
}
