/**
 * Login Page Object Model
 */

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { SELECTORS, PAGE_URLS } from '../../config/env';
import { UserCredentials } from '../types';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly errorButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator(SELECTORS.LOGIN.USERNAME_INPUT);
    this.passwordInput = page.locator(SELECTORS.LOGIN.PASSWORD_INPUT);
    this.loginButton = page.locator(SELECTORS.LOGIN.LOGIN_BUTTON);
    this.errorMessage = page.locator(SELECTORS.LOGIN.ERROR_MESSAGE);
    this.errorButton = page.locator(SELECTORS.LOGIN.ERROR_BUTTON);
  }

  /**
   * Navigate to login page
   */
  async navigateToLogin(): Promise<void> {
    await this.navigateToPath(PAGE_URLS.LOGIN);
  }

  /**
   * Login with credentials
   */
  async login(credentials: UserCredentials): Promise<void> {
    await this.usernameInput.fill(credentials.username);
    await this.passwordInput.fill(credentials.password);
    await this.loginButton.click();
  }

  /**
   * Login with username and password
   */
  async loginWithUsernameAndPassword(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    return await this.errorMessage.textContent();
  }

  /**
   * Check if error message is displayed
   */
  async isErrorMessageDisplayed(): Promise<boolean> {
    return await this.isElementVisible(SELECTORS.LOGIN.ERROR_MESSAGE);
  }

  /**
   * Verify error message contains expected text
   */
  async verifyErrorMessage(expectedMessage: string): Promise<void> {
    await expect(this.errorMessage).toContainText(expectedMessage);
  }

  /**
   * Close error message by clicking X button
   */
  async closeErrorMessage(): Promise<void> {
    await this.errorButton.click();
  }

  /**
   * Get username input value
   */
  async getUsername(): Promise<string> {
    return await this.usernameInput.inputValue();
  }

  /**
   * Get password input value
   */
  async getPassword(): Promise<string> {
    return await this.passwordInput.inputValue();
  }

  /**
   * Clear username field
   */
  async clearUsername(): Promise<void> {
    await this.usernameInput.fill('');
  }

  /**
   * Clear password field
   */
  async clearPassword(): Promise<void> {
    await this.passwordInput.fill('');
  }

  /**
   * Clear all fields
   */
  async clearAllFields(): Promise<void> {
    await this.clearUsername();
    await this.clearPassword();
  }

  /**
   * Check if login button is enabled
   */
  async isLoginButtonEnabled(): Promise<boolean> {
    const isEnabled = await this.loginButton.isEnabled();
    return isEnabled;
  }

  /**
   * Wait for page to load
   */
  async waitForPageLoad(): Promise<void> {
    await this.waitForElement(SELECTORS.LOGIN.USERNAME_INPUT);
    await this.waitForElement(SELECTORS.LOGIN.PASSWORD_INPUT);
    await this.waitForElement(SELECTORS.LOGIN.LOGIN_BUTTON);
  }

  /**
   * Verify we are on login page
   */
  async isOnLoginPage(): Promise<boolean> {
    return await this.isElementVisible(SELECTORS.LOGIN.USERNAME_INPUT);
  }
}
