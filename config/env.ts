/**
 * Environment configuration
 * Centralizes all environment-specific settings
 */

export const ENV_CONFIG = {
  BASE_URL: process.env.BASE_URL || 'https://www.saucedemo.com',
  TIMEOUT: {
    SHORT: 5000,
    MEDIUM: 10000,
    LONG: 30000,
    XLONG: 60000,
  },
  RETRY_COUNT: process.env.CI ? 2 : 0,
  HEADLESS: process.env.HEADLESS !== 'false',
  BROWSER: (process.env.BROWSER || 'chromium') as 'chromium' | 'firefox' | 'webkit',
  SCREENSHOT_ON_FAILURE: process.env.SCREENSHOT_ON_FAILURE !== 'false',
  VIDEO_ON_FAILURE: process.env.VIDEO_ON_FAILURE !== 'false',
  // User credentials (can be overridden via environment variables)
  USERNAME: process.env.SAUCE_USERNAME || 'standard_user',
  PASSWORD: process.env.SAUCE_PASSWORD || 'secret_sauce',
};

export const PAGE_URLS = {
  LOGIN: '',
  INVENTORY: '/inventory.html',
  CART: '/cart.html',
  CHECKOUT_STEP_ONE: '/checkout-step-one.html',
  CHECKOUT_STEP_TWO: '/checkout-step-two.html',
  CHECKOUT_COMPLETE: '/checkout-complete.html',
};
