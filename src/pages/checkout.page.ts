/**
 * Checkout Page Object Model
 * Handles both checkout step one (information) and step two (overview)
 */

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { PAGE_URLS } from '../../config/env';
import { CheckoutInfo } from '../types';

class CheckoutStepOneSelectors {
  readonly FIRST_NAME = '#first-name';
  readonly LAST_NAME = '#last-name';
  readonly POSTAL_CODE = '#postal-code';
  readonly CONTINUE = '#continue';
  readonly CANCEL = '#cancel';
  readonly ERROR_MESSAGE = '[data-test="error"]';
}

class CheckoutStepTwoSelectors {
  readonly SUMMARY_INFO = '.summary_info';
  readonly SUMMARY_SUBTOTAL = '.summary_subtotal_label';
  readonly SUMMARY_TAX = '.summary_tax_label';
  readonly SUMMARY_TOTAL = '.summary_total_label';
  readonly CART_LIST = '.cart_list';
  readonly CART_ITEM = '.cart_item';
  readonly FINISH = '#finish';
  readonly CANCEL = '#cancel';
}

class CheckoutCompleteSelectors {
  readonly COMPLETE_HEADER = '.complete-header';
  readonly COMPLETE_TEXT = '.complete-text';
  readonly BACK_HOME = '#back-to-products';
}

export class CheckoutPage extends BasePage {
  private stepOne = new CheckoutStepOneSelectors();
  private stepTwo = new CheckoutStepTwoSelectors();
  private complete = new CheckoutCompleteSelectors();

  // Step One
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;

  // Step Two
  readonly summaryInfo: Locator;
  readonly summarySubtotal: Locator;
  readonly summaryTax: Locator;
  readonly summaryTotal: Locator;
  readonly finishButton: Locator;
  readonly cartItems: Locator;

  // Complete
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    // Step One
    this.firstNameInput = page.locator(this.stepOne.FIRST_NAME);
    this.lastNameInput = page.locator(this.stepOne.LAST_NAME);
    this.postalCodeInput = page.locator(this.stepOne.POSTAL_CODE);
    this.continueButton = page.locator(this.stepOne.CONTINUE);
    this.cancelButton = page.locator(this.stepOne.CANCEL);
    this.errorMessage = page.locator(this.stepOne.ERROR_MESSAGE);

    // Step Two
    this.summaryInfo = page.locator(this.stepTwo.SUMMARY_INFO);
    this.summarySubtotal = page.locator(this.stepTwo.SUMMARY_SUBTOTAL);
    this.summaryTax = page.locator(this.stepTwo.SUMMARY_TAX);
    this.summaryTotal = page.locator(this.stepTwo.SUMMARY_TOTAL);
    this.finishButton = page.locator(this.stepTwo.FINISH);
    this.cartItems = page.locator(this.stepTwo.CART_ITEM);

    // Complete
    this.completeHeader = page.locator(this.complete.COMPLETE_HEADER);
    this.completeText = page.locator(this.complete.COMPLETE_TEXT);
    this.backHomeButton = page.locator(this.complete.BACK_HOME);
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
    return await this.errorMessage.isVisible();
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
    await this.summaryInfo.waitFor();

    // Finish order
    await this.clickFinish();

    // Wait for completion page
    await this.completeHeader.waitFor();
  }

  /**
   * Wait for checkout step one to load
   */
  async waitForCheckoutStepOne(): Promise<void> {
    await this.firstNameInput.waitFor();
    await this.lastNameInput.waitFor();
    await this.postalCodeInput.waitFor();
  }

  /**
   * Wait for checkout step two to load
   */
  async waitForCheckoutStepTwo(): Promise<void> {
    await this.summaryInfo.waitFor();
    await this.finishButton.waitFor();
  }

  /**
   * Wait for checkout complete page to load
   */
  async waitForCheckoutComplete(): Promise<void> {
    await this.completeHeader.waitFor();
    await this.backHomeButton.waitFor();
  }

  /**
   * Check if on checkout step one
   */
  async isOnCheckoutStepOne(): Promise<boolean> {
    return await this.firstNameInput.isVisible();
  }

  /**
   * Check if on checkout step two
   */
  async isOnCheckoutStepTwo(): Promise<boolean> {
    return await this.summaryInfo.isVisible();
  }

  /**
   * Check if on checkout complete page
   */
  async isOnCheckoutComplete(): Promise<boolean> {
    return await this.completeHeader.isVisible();
  }
}
