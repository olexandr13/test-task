/**
 * Base Page Object Model
 * Contains common methods and properties shared across all pages
 */

import { Page, Locator, expect } from '@playwright/test';
import { ENV_CONFIG, PAGE_URLS } from '../../config/env';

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
   * Refresh the page
   */
  async refresh(): Promise<void> {
    await this.page.reload();
  }

  /**
   * Go back in browser history
   */
  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  /**
   * Go forward in browser history
   */
  async goForward(): Promise<void> {
    await this.page.goForward();
  }

  /**
   * Get page title text
   */
  async getPageTitle(): Promise<string> {
    return (await this.title.textContent()) || '';
  }

  /**
   * Get page title from browser
   */
  async getBrowserTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(selector: string, timeout = 5000): Promise<Locator> {
    const element = this.page.locator(selector);
    await element.waitFor({ state: 'visible', timeout });
    return element;
  }

  /**
   * Wait for element to be hidden
   */
  async waitForElementHidden(selector: string, timeout = 5000): Promise<void> {
    const element = this.page.locator(selector);
    await element.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Wait for element to be attached to DOM
   */
  async waitForElementAttached(selector: string, timeout = 5000): Promise<void> {
    const element = this.page.locator(selector);
    await element.waitFor({ state: 'attached', timeout });
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(selector: string): Promise<boolean> {
    try {
      const element = this.page.locator(selector);
      await element.waitFor({ state: 'visible', timeout: 2000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Check if element exists in DOM
   */
  async isElementPresent(selector: string): Promise<boolean> {
    try {
      const element = this.page.locator(selector);
      await element.waitFor({ state: 'attached', timeout: 2000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Click on element
   */
  async click(selector: string): Promise<void> {
    await this.page.locator(selector).click();
  }

  /**
   * Click on element with force option
   */
  async forceClick(selector: string): Promise<void> {
    await this.page.locator(selector).click({ force: true });
  }

  /**
   * Fill input field
   */
  async fill(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).fill(value);
  }

  /**
   * Clear and fill input field
   */
  async clearAndFill(selector: string, value: string): Promise<void> {
    const element = this.page.locator(selector);
    await element.fill('');
    await element.fill(value);
  }

  /**
   * Get text content from element
   */
  async getText(selector: string): Promise<string> {
    return (await this.page.locator(selector).textContent()) || '';
  }

  /**
   * Get text content from all matching elements
   */
  async getAllText(selector: string): Promise<string[]> {
    const elements = this.page.locator(selector);
    const count = await elements.count();
    const texts: string[] = [];

    for (let i = 0; i < count; i++) {
      const text = await elements.nth(i).textContent();
      if (text) {
        texts.push(text);
      }
    }

    return texts;
  }

  /**
   * Get attribute value from element
   */
  async getAttribute(selector: string, attribute: string): Promise<string | null> {
    return await this.page.locator(selector).getAttribute(attribute);
  }

  /**
   * Get inner HTML from element
   */
  async getInnerHTML(selector: string): Promise<string> {
    return (await this.page.locator(selector).innerHTML()) || '';
  }

  /**
   * Select dropdown option by value
   */
  async selectOption(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).selectOption(value);
  }

  /**
   * Select dropdown option by label
   */
  async selectOptionByLabel(selector: string, label: string): Promise<void> {
    await this.page.locator(selector).selectOption({ label });
  }

  /**
   * Get selected option value
   */
  async getSelectedOption(selector: string): Promise<string> {
    return await this.page.locator(selector).inputValue();
  }

  /**
   * Check checkbox
   */
  async checkCheckbox(selector: string): Promise<void> {
    await this.page.locator(selector).check();
  }

  /**
   * Uncheck checkbox
   */
  async uncheckCheckbox(selector: string): Promise<void> {
    await this.page.locator(selector).uncheck();
  }

  /**
   * Hover over element
   */
  async hover(selector: string): Promise<void> {
    await this.page.locator(selector).hover();
  }

  /**
   * Scroll to element
   */
  async scrollToElement(selector: string): Promise<void> {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(path: string, fullPage = true): Promise<Buffer> {
    return await this.page.screenshot({ path, fullPage });
  }

  /**
   * Wait for specified time
   */
  async waitFor(timeout: number): Promise<void> {
    await this.page.waitForTimeout(timeout);
  }

  /**
   * Execute JavaScript code
   */
  async evaluate(script: string): Promise<any> {
    return await this.page.evaluate(script);
  }

  /**
   * Get element count
   */
  async getElementCount(selector: string): Promise<number> {
    return await this.page.locator(selector).count();
  }

  /**
   * Get element by index
   */
  async getElementByIndex(selector: string, index: number): Promise<Locator> {
    return this.page.locator(selector).nth(index);
  }
}
