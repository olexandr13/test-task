/**
 * Base Page Object Model
 * Contains common methods and properties shared across all pages
 */

import { Page, Locator } from '@playwright/test';
import { ENV_CONFIG } from '../../config/env';

export class BasePage {
  readonly page: Page;
  readonly body: Locator;
  readonly title: Locator;

  constructor(page: Page) {
    this.page = page;
    this.body = page.locator('body');
    this.title = page.locator('.title');
  }

  /**
   * Navigate to a specific URL
   */
  async navigate(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Navigate to base URL
   */
  async navigateToBase(): Promise<void> {
    await this.navigate(ENV_CONFIG.BASE_URL);
  }

  /**
   * Navigate to a specific page path
   */
  async navigateToPath(path: string): Promise<void> {
    await this.navigate(`${ENV_CONFIG.BASE_URL}${path}`);
  }

  /**
   * Get current URL
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Wait for URL to contain specific path
   */
  async waitForUrl(path: string, timeout = 10000): Promise<void> {
    await this.page.waitForURL(`**/${path}`, { timeout });
  }

  /**
   * Get page title
   */
  async getPageTitle(): Promise<string> {
    return (await this.title.textContent()) || '';
  }
}
