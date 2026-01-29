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
};

export const PAGE_URLS = {
  LOGIN: '/index.html',
  INVENTORY: '/inventory.html',
  CART: '/cart.html',
  CHECKOUT_STEP_ONE: '/checkout-step-one.html',
  CHECKOUT_STEP_TWO: '/checkout-step-two.html',
  CHECKOUT_COMPLETE: '/checkout-complete.html',
};

export const SELECTORS = {
  COMMON: {
    BODY: 'body',
    TITLE: '.title',
  },
  HEADER: {
    CONTAINER: '#header_container',
    BURGER_MENU: '#react-burger-menu-btn',
    SHOPPING_CART: '.shopping_cart_container',
    CART_BADGE: '.shopping_cart_badge',
    CART_LINK: '.shopping_cart_link',
  },
  SIDEBAR: {
    MENU: '.bm-menu',
    MENU_ITEMS: '.bm-menu .nav-item',
    CLOSE_BUTTON: '#react-burger-cross-btn',
    ALL_ITEMS: '#inventory_sidebar_link',
    ABOUT: 'about_sidebar_link',
    LOGOUT: '#logout_sidebar_link',
    RESET_APP: '#reset_sidebar_link',
  },
  LOGIN: {
    USERNAME_INPUT: '#user-name',
    PASSWORD_INPUT: '#password',
    LOGIN_BUTTON: '#login-button',
    ERROR_MESSAGE: '[data-test="error"]',
    ERROR_BUTTON: '.error-button',
  },
  INVENTORY: {
    CONTAINER: '#inventory_container',
    ITEM_LIST: '.inventory_list',
    ITEM: '.inventory_item',
    ITEM_NAME: '.inventory_item_name',
    ITEM_DESC: '.inventory_item_desc',
    ITEM_PRICE: '.inventory_item_price',
    ITEM_IMAGE: '.inventory_item_img',
    ADD_TO_CART_BTN: 'button[data-test^="add-to-cart"]',
    REMOVE_BTN: 'button[data-test^="remove"]',
    SORT_SELECT: '.product_sort_container',
    SORT_OPTION_AZ: 'az',
    SORT_OPTION_ZA: 'za',
    SORT_OPTION_LOHI: 'lohi',
    SORT_OPTION_HILO: 'hilo',
  },
  CART: {
    CONTAINER: '#cart_contents_container',
    CART_LIST: '.cart_list',
    CART_ITEM: '.cart_item',
    CART_ITEM_NAME: '.inventory_item_name',
    CART_ITEM_DESC: '.inventory_item_desc',
    CART_ITEM_PRICE: '.inventory_item_price',
    CART_ITEM_QUANTITY: '.cart_quantity',
    CONTINUE_SHOPPING_BUTTON: '#continue-shopping',
    CHECKOUT_BUTTON: '#checkout',
    REMOVE_BUTTON: '.cart_button',
  },
  CHECKOUT: {
    FIRST_NAME: '#first-name',
    LAST_NAME: '#last-name',
    POSTAL_CODE: '#postal-code',
    CONTINUE_BUTTON: '#continue',
    CANCEL_BUTTON: '#cancel',
    ERROR_MESSAGE: '[data-test="error"]',
    SUMMARY_INFO: '.summary_info',
    SUMMARY_SUBTOTAL: '.summary_subtotal_label',
    SUMMARY_TAX: '.summary_tax_label',
    SUMMARY_TOTAL: '.summary_total_label',
    CART_LIST: '.cart_list',
    CART_ITEM: '.cart_item',
    FINISH_BUTTON: '#finish',
    COMPLETE_HEADER: '.complete-header',
    COMPLETE_TEXT: '.complete-text',
    BACK_HOME_BUTTON: '#back-to-products',
  },
};

export const TEST_DATA = {
  USERS: {
    STANDARD: 'standard_user',
    LOCKED: 'locked_out_user',
    PROBLEM: 'problem_user',
    PERFORMANCE: 'performance_glitch_user',
    PASSWORD: 'secret_sauce',
  },
  CHECKOUT: {
    VALID: {
      FIRST_NAME: 'John',
      LAST_NAME: 'Doe',
      POSTAL_CODE: '12345',
    },
    INVALID: {
      EMPTY_FIRST_NAME: '',
      EMPTY_LAST_NAME: 'Doe',
      EMPTY_POSTAL_CODE: '12345',
    },
  },
};
