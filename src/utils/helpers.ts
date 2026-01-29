/**
 * Common helper functions for test automation
 */

import { Page, Locator } from '@playwright/test';

/**
 * Wait for element to be visible
 */
export async function waitForVisible(page: Page, selector: string, timeout = 5000): Promise<void> {
  await page.waitForSelector(selector, { state: 'visible', timeout });
}

/**
 * Wait for element to be hidden
 */
export async function waitForHidden(page: Page, selector: string, timeout = 5000): Promise<void> {
  await page.waitForSelector(selector, { state: 'hidden', timeout });
}

/**
 * Wait for element to be attached to DOM
 */
export async function waitForAttached(page: Page, selector: string, timeout = 5000): Promise<void> {
  await page.waitForSelector(selector, { state: 'attached', timeout });
}

/**
 * Clear input field and type text
 */
export async function clearAndType(page: Page, selector: string, text: string): Promise<void> {
  const element = page.locator(selector);
  await element.fill('');
  await element.fill(text);
}

/**
 * Get text content from element
 */
export async function getTextContent(page: Page, selector: string): Promise<string> {
  const element = page.locator(selector);
  return (await element.textContent()) || '';
}

/**
 * Get attribute value from element
 */
export async function getAttribute(page: Page, selector: string, attribute: string): Promise<string | null> {
  const element = page.locator(selector);
  return element.getAttribute(attribute);
}

/**
 * Click element with force option
 */
export async function forceClick(page: Page, selector: string): Promise<void> {
  const element = page.locator(selector);
  await element.click({ force: true });
}

/**
 * Check if element is visible
 */
export async function isElementVisible(page: Page, selector: string): Promise<boolean> {
  try {
    const element = page.locator(selector);
    await element.waitFor({ state: 'visible', timeout: 2000 });
    return true;
  } catch {
    return false;
  }
}

/**
 * Check if element exists in DOM
 */
export async function isElementPresent(page: Page, selector: string): Promise<boolean> {
  try {
    const element = page.locator(selector);
    await element.waitFor({ state: 'attached', timeout: 2000 });
    return true;
  } catch {
    return false;
  }
}

/**
 * Wait for URL to contain specific path
 */
export async function waitForUrl(page: Page, path: string, timeout = 10000): Promise<boolean> {
  try {
    await page.waitForURL(`**/${path}`, { timeout });
    return true;
  } catch {
    return false;
  }
}

/**
 * Get current URL
 */
export function getCurrentUrl(page: Page): string {
  return page.url();
}

/**
 * Navigate to URL
 */
export async function navigateTo(page: Page, url: string): Promise<void> {
  await page.goto(url);
}

/**
 * Refresh the page
 */
export async function refreshPage(page: Page): Promise<void> {
  await page.reload();
}

/**
 * Take screenshot
 */
export async function takeScreenshot(page: Page, filename: string): Promise<Buffer> {
  return await page.screenshot({ path: filename, fullPage: true });
}

/**
 * Get all text content from multiple elements
 */
export async function getAllTextContent(page: Page, selector: string): Promise<string[]> {
  const elements = page.locator(selector);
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
 * Extract price string and convert to number
 */
export function priceStringToNumber(priceString: string): number {
  return parseFloat(priceString.replace('$', ''));
}

/**
 * Format number to price string
 */
export function numberToPriceString(number: number): string {
  return `$${number.toFixed(2)}`;
}

/**
 * Generate random string
 */
export function randomString(length = 8): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Generate random email
 */
export function randomEmail(): string {
  return `${randomString(8).toLowerCase()}@example.com`;
}

/**
 * Delay execution for specified milliseconds
 */
export async function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Retry function with exponential backoff
 */
export async function retry<T>(
  fn: () => Promise<T>,
  maxRetries = 3,
  delayMs = 1000
): Promise<T> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await delay(delayMs * Math.pow(2, i));
    }
  }
  throw new Error('Max retries reached');
}

/**
 * Scroll element into view
 */
export async function scrollIntoView(page: Page, selector: string): Promise<void> {
  const element = page.locator(selector);
  await element.scrollIntoViewIfNeeded();
}

/**
 * Hover over element
 */
export async function hoverElement(page: Page, selector: string): Promise<void> {
  const element = page.locator(selector);
  await element.hover();
}

/**
 * Select dropdown option by value
 */
export async function selectDropdownOption(page: Page, selector: string, value: string): Promise<void> {
  const element = page.locator(selector);
  await element.selectOption(value);
}

/**
 * Get selected option from dropdown
 */
export async function getSelectedOption(page: Page, selector: string): Promise<string> {
  const element = page.locator(selector);
  return await element.inputValue();
}
