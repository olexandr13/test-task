/**
 * Checkout Page Object Model
 * Handles both checkout step one (information) and step two (overview)
 */

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { SELECTORS, PAGE_URLS } from '../../config/env';
import { CheckoutInfo } from '../types';

export class CheckoutPage extends BasePage {
  // Checkout Step One
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;

  // Checkout Step Two
  readonly summaryInfo: Locator;
  readonly summarySubtotal: Locator;
  readonly summaryTax: Locator;
  readonly summaryTotal: Locator;
  readonly finishButton: Locator;
  readonly cartItems: Locator;

  // Checkout Complete
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    // Step One
    this.firstNameInput = page.locator(SELECTORS.CHECKOUT.FIRST_NAME);
    this.lastNameInput = page.locator(SELECTORS.CHECKOUT.LAST_NAME);
    this.postalCodeInput = page.locator(SELECTORS.CHECKOUT.POSTAL_CODE);
    this.continueButton = page.locator(SELECTORS.CHECKOUT.CONTINUE_BUTTON);
    this.cancelButton = page.locator(SELECTORS.CHECKOUT.CANCEL_BUTTON);
    this.errorMessage = page.locator(SELECTORS.CHECKOUT.ERROR_MESSAGE);

    // Step Two
    this.summaryInfo = page.locator(SELECTORS.CHECKOUT.SUMMARY_INFO);
    this.summarySubtotal = page.locator(SELECTORS.CHECKOUT.SUMMARY_SUBTOTAL);
    this.summaryTax = page.locator(SELECTORS.CHECKOUT.SUMMARY_TAX);
    this.summaryTotal = page.locator(SELECTORS.CHECKOUT.SUMMARY_TOTAL);
    this.finishButton = page.locator(SELECTORS.CHECKOUT.FINISH_BUTTON);
    this.cartItems = page.locator(SELECTORS.CHECKOUT.CART_ITEM);

    // Complete
    this.completeHeader = page.locator(SELECTORS.CHECKOUT.COMPLETE_HEADER);
    this.completeText = page.locator(SELECTORS.CHECKOUT.COMPLETE_TEXT);
    this.backHomeButton = page.locator(SELECTORS.CHECKOUT.BACK_HOME_BUTTON);
  }

  /**
   * Navigate to checkout step one
   */
  async navigateToCheckout(): Promise<void> {
    await this.navigateToPath(PAGE_URLS.CHECKOUT_STEP_ONE);
  }

  // ========== Step One Methods ==========

  /**
   * Fill checkout information
   */
  async fillCheckoutInfo(info: CheckoutInfo): Promise<void> {
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.postalCodeInput.fill(info.postalCode);
  }

  /**
   * Fill first name
   */
  async fillFirstName(firstName: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
  }

  /**
   * Fill last name
   */
  async fillLastName(lastName: string): Promise<void> {
    await this.lastNameInput.fill(lastName);
  }

  /**
   * Fill postal code
   */
  async fillPostalCode(postalCode: string): Promise<void> {
    await this.postalCodeInput.fill(postalCode);
  }

  /**
   * Click continue button
   */
  async clickContinue(): Promise<void> {
    await this.continueButton.click();
  }

  /**
   * Click cancel button
   */
  async clickCancel(): Promise<void> {
    await this.cancelButton.click();
  }

  /**
   * Get error message
   */
  async getErrorMessage(): Promise<string> {
    return (await this.errorMessage.textContent()) || '';
  }

  /**
   * Is error message displayed
   */
  async isErrorMessageDisplayed(): Promise<boolean> {
    return await this.isElementVisible(SELECTORS.CHECKOUT.ERROR_MESSAGE);
  }

  /**
   * Verify error message
   */
  async verifyErrorMessage(expectedMessage: string): Promise<void> {
    await expect(this.errorMessage).toContainText(expectedMessage);
  }

  /**
   * Clear form fields
   */
  async clearForm(): Promise<void> {
    await this.firstNameInput.fill('');
    await this.lastNameInput.fill('');
    await this.postalCodeInput.fill('');
  }

  // ========== Step Two Methods ==========

  /**
   * Get subtotal value
   */
  async getSubtotal(): Promise<number> {
    const text = await this.summarySubtotal.textContent();
    return text ? parseFloat(text.replace('Item total: $', '')) : 0;
  }

  /**
   * Get tax value
   */
  async getTax(): Promise<number> {
    const text = await this.summaryTax.textContent();
    return text ? parseFloat(text.replace('Tax: $', '')) : 0;
  }

  /**
   * Get total value
   */
  async getTotal(): Promise<number> {
    const text = await this.summaryTotal.textContent();
    return text ? parseFloat(text.replace('Total: $', '')) : 0;
  }

  /**
   * Get order summary
   */
  async getOrderSummary(): Promise<{ subtotal: number; tax: number; total: number }> {
    const subtotal = await this.getSubtotal();
    const tax = await this.getTax();
    const total = await this.getTotal();

    return { subtotal, tax, total };
  }

  /**
   * Verify total calculation
   */
  async verifyTotalCalculation(): Promise<boolean> {
    const subtotal = await this.getSubtotal();
    const tax = await this.getTax();
    const total = await this.getTotal();

    const expectedTotal = subtotal + tax;
    return Math.abs(total - expectedTotal) < 0.01; // Allow for small floating point differences
  }

  /**
   * Get cart item count in overview
   */
  async getOverviewItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  /**
   * Get overview item names
   */
  async getOverviewItemNames(): Promise<string[]> {
    const names: string[] = [];
    const count = await this.cartItems.count();

    for (let i = 0; i < count; i++) {
      const name = await this.cartItems.nth(i).locator('.inventory_item_name').textContent();
      if (name) {
        names.push(name);
      }
    }

    return names;
  }

  /**
   * Click finish button
   */
  async clickFinish(): Promise<void> {
    await this.finishButton.click();
  }

  /**
   * Click cancel in overview
   */
  async clickCancelOverview(): Promise<void> {
    await this.cancelButton.click();
  }

  // ========== Complete Page Methods ==========

  /**
   * Get complete header text
   */
  async getCompleteHeader(): Promise<string> {
    return (await this.completeHeader.textContent()) || '';
  }

  /**
   * Get complete text
   */
  async getCompleteText(): Promise<string> {
    return (await this.completeText.textContent()) || '';
  }

  /**
   * Click back home button
   */
  async clickBackHome(): Promise<void> {
    await this.backHomeButton.click();
  }

  /**
   * Verify order completion
   */
  async verifyOrderCompletion(): Promise<boolean> {
    const header = await this.getCompleteHeader();
    return header.includes('Thank you');
  }

  // ========== Navigation Methods ==========

  /**
   * Complete checkout flow with information
   */
  async completeCheckout(info: CheckoutInfo): Promise<void> {
    // Fill info and continue
    await this.fillCheckoutInfo(info);
    await this.clickContinue();

    // Wait for overview page
    await this.waitForElement(SELECTORS.CHECKOUT.SUMMARY_INFO);

    // Finish order
    await this.clickFinish();

    // Wait for completion page
    await this.waitForElement(SELECTORS.CHECKOUT.COMPLETE_HEADER);
  }

  /**
   * Wait for checkout step one to load
   */
  async waitForCheckoutStepOne(): Promise<void> {
    await this.waitForElement(SELECTORS.CHECKOUT.FIRST_NAME);
    await this.waitForElement(SELECTORS.CHECKOUT.LAST_NAME);
    await this.waitForElement(SELECTORS.CHECKOUT.POSTAL_CODE);
  }

  /**
   * Wait for checkout step two to load
   */
  async waitForCheckoutStepTwo(): Promise<void> {
    await this.waitForElement(SELECTORS.CHECKOUT.SUMMARY_INFO);
    await this.waitForElement(SELECTORS.CHECKOUT.FINISH_BUTTON);
  }

  /**
   * Wait for checkout complete page to load
   */
  async waitForCheckoutComplete(): Promise<void> {
    await this.waitForElement(SELECTORS.CHECKOUT.COMPLETE_HEADER);
    await this.waitForElement(SELECTORS.CHECKOUT.BACK_HOME_BUTTON);
  }

  /**
   * Check if on checkout step one
   */
  async isOnCheckoutStepOne(): Promise<boolean> {
    return await this.isElementVisible(SELECTORS.CHECKOUT.FIRST_NAME);
  }

  /**
   * Check if on checkout step two
   */
  async isOnCheckoutStepTwo(): Promise<boolean> {
    return await this.isElementVisible(SELECTORS.CHECKOUT.SUMMARY_INFO);
  }

  /**
   * Check if on checkout complete page
   */
  async isOnCheckoutComplete(): Promise<boolean> {
    return await this.isElementVisible(SELECTORS.CHECKOUT.COMPLETE_HEADER);
  }
}
