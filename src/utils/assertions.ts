/**
 * Custom assertion utilities for test automation
 */

import { Page, Locator, expect } from '@playwright/test';
import { priceStringToNumber } from './helpers';

/**
 * Assert that element is visible
 */
export async function assertElementVisible(page: Page, selector: string, timeout = 5000): Promise<void> {
  const element = page.locator(selector);
  await expect(element, `Element "${selector}" should be visible`).toBeVisible({ timeout });
}

/**
 * Assert that element is hidden
 */
export async function assertElementHidden(page: Page, selector: string, timeout = 5000): Promise<void> {
  const element = page.locator(selector);
  await expect(element, `Element "${selector}" should be hidden`).toBeHidden({ timeout });
}

/**
 * Assert that element contains text
 */
export async function assertElementContainsText(
  page: Page,
  selector: string,
  expectedText: string,
  timeout = 5000
): Promise<void> {
  const element = page.locator(selector);
  await expect(element, `Element "${selector}" should contain "${expectedText}"`).toContainText(
    expectedText,
    { timeout }
  );
}

/**
 * Assert that element has exact text
 */
export async function assertElementHasText(
  page: Page,
  selector: string,
  expectedText: string,
  timeout = 5000
): Promise<void> {
  const element = page.locator(selector);
  await expect(element, `Element "${selector}" should have text "${expectedText}"`).toHaveText(
    expectedText,
    { timeout }
  );
}

/**
 * Assert that element has attribute value
 */
export async function assertElementHasAttribute(
  page: Page,
  selector: string,
  attribute: string,
  expectedValue: string
): Promise<void> {
  const element = page.locator(selector);
  await expect(element, `Element "${selector}" should have ${attribute}="${expectedValue}"`).toHaveAttribute(
    attribute,
    expectedValue
  );
}

/**
 * Assert that input field has value
 */
export async function assertInputHasValue(
  page: Page,
  selector: string,
  expectedValue: string
): Promise<void> {
  const element = page.locator(selector);
  await expect(element, `Input "${selector}" should have value "${expectedValue}"`).toHaveValue(
    expectedValue
  );
}

/**
 * Assert that element is enabled
 */
export async function assertElementEnabled(page: Page, selector: string): Promise<void> {
  const element = page.locator(selector);
  await expect(element, `Element "${selector}" should be enabled`).toBeEnabled();
}

/**
 * Assert that element is disabled
 */
export async function assertElementDisabled(page: Page, selector: string): Promise<void> {
  const element = page.locator(selector);
  await expect(element, `Element "${selector}" should be disabled`).toBeDisabled();
}

/**
 * Assert that checkbox is checked
 */
export async function assertCheckboxChecked(page: Page, selector: string): Promise<void> {
  const element = page.locator(selector);
  await expect(element, `Checkbox "${selector}" should be checked`).toBeChecked();
}

/**
 * Assert that element count matches expected
 */
export async function assertElementCount(
  page: Page,
  selector: string,
  expectedCount: number
): Promise<void> {
  const elements = page.locator(selector);
  const count = await elements.count();
  expect(count, `Expected ${expectedCount} elements matching "${selector}", but found ${count}`).toBe(
    expectedCount
  );
}

/**
 * Assert URL contains specific path
 */
export async function assertUrlContains(page: Page, expectedPath: string): Promise<void> {
  await expect(page, `URL should contain "${expectedPath}"`).toHaveURL(new RegExp(expectedPath));
}

/**
 * Assert URL equals exact path
 */
export async function assertUrlEquals(page: Page, expectedPath: string): Promise<void> {
  await expect(page, `URL should equal "${expectedPath}"`).toHaveURL(new RegExp(`/${expectedPath}$`));
}

/**
 * Assert page title equals expected title
 */
export async function assertPageTitle(page: Page, expectedTitle: string): Promise<void> {
  await expect(page, `Page title should be "${expectedTitle}"`).toHaveTitle(new RegExp(expectedTitle));
}

/**
 * Assert array contains value
 */
export function assertArrayContains(array: string[], expectedValue: string): void {
  expect(
    array.includes(expectedValue),
    `Array should contain "${expectedValue}". Actual: [${array.join(', ')}]`
  ).toBeTruthy();
}

/**
 * Assert array length
 */
export function assertArrayLength(array: unknown[], expectedLength: number): void {
  expect(array.length, `Array length should be ${expectedLength}, but is ${array.length}`).toBe(
    expectedLength
  );
}

/**
 * Assert arrays are equal (order matters)
 */
export function assertArraysEqual(actual: string[], expected: string[]): void {
  expect(actual, `Arrays should be equal`).toEqual(expected);
}

/**
 * Assert arrays are equal (order doesn't matter)
 */
export function assertArraysMatch(actual: string[], expected: string[]): void {
  expect(actual.sort(), `Arrays should match (ignoring order)`).toEqual(expected.sort());
}

/**
 * Assert price values are equal (within small epsilon for floating point)
 */
export function assertPriceEquals(actualPrice: string, expectedPrice: string): void {
  const actual = priceStringToNumber(actualPrice);
  const expected = priceStringToNumber(expectedPrice);
  expect(actual, `Price ${actualPrice} should equal ${expectedPrice}`).toBeCloseTo(expected, 2);
}

/**
 * Assert total calculation is correct (subtotal + tax = total)
 */
export function assertTotalCorrect(subtotal: number, tax: number, total: number): void {
  const expectedTotal = subtotal + tax;
  expect(total, `Total should equal subtotal (${subtotal}) + tax (${tax})`).toBeCloseTo(
    expectedTotal,
    2
  );
}

/**
 * Assert number is in range
 */
export function assertNumberInRange(value: number, min: number, max: number): void {
  expect(value, `Value ${value} should be between ${min} and ${max}`).toBeGreaterThanOrEqual(min);
  expect(value, `Value ${value} should be between ${min} and ${max}`).toBeLessThanOrEqual(max);
}

/**
 * Assert string is not empty
 */
export function assertStringNotEmpty(value: string, fieldName = 'value'): void {
  expect(value.trim(), `${fieldName} should not be empty`).toBeTruthy();
  expect(value.length, `${fieldName} should not be empty`).toBeGreaterThan(0);
}

/**
 * Assert element is focused
 */
export async function assertElementFocused(page: Page, selector: string): Promise<void> {
  const element = page.locator(selector);
  await expect(element, `Element "${selector}" should be focused`).toBeFocused();
}

/**
 * Assert element is visible and enabled
 */
export async function assertElementVisibleAndEnabled(page: Page, selector: string): Promise<void> {
  await assertElementVisible(page, selector);
  await assertElementEnabled(page, selector);
}

/**
 * Assert cart badge count matches expected
 */
export async function assertCartBadgeCount(page: Page, expectedCount: number): Promise<void> {
  const badge = page.locator('.shopping_cart_badge');
  if (expectedCount === 0) {
    await expect(badge, 'Cart badge should not be visible when count is 0').not.toBeVisible();
  } else {
    await expect(badge, `Cart badge should show count of ${expectedCount}`).toBeVisible();
    const badgeText = await badge.textContent();
    expect(parseInt(badgeText || '0'), `Cart badge should show ${expectedCount}`).toBe(expectedCount);
  }
}

/**
 * Assert products are sorted alphabetically
 */
export function assertProductsSortedAlphabetically(products: string[]): void {
  const sorted = [...products].sort((a, b) => a.localeCompare(b));
  expect(products, 'Products should be sorted alphabetically').toEqual(sorted);
}

/**
 * Assert products are sorted by price
 */
export function assertProductsSortedByPrice(prices: string[], ascending = true): void {
  const numericPrices = prices.map(priceStringToNumber);
  const sorted = [...numericPrices].sort((a, b) => (ascending ? a - b : b - a));
  expect(numericPrices, `Prices should be sorted ${ascending ? 'ascending' : 'descending'}`).toEqual(
    sorted
  );
}

/**
 * Assert all expected products are present
 */
export function assertAllProductsPresent(actualProducts: string[], expectedProducts: string[]): void {
  expectedProducts.forEach((product) => {
    expect(
      actualProducts.includes(product),
      `Expected product "${product}" should be in the list`
    ).toBeTruthy();
  });
}
