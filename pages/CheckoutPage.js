const BasePage = require('./BasePage');

/**
 * CheckoutPage models the multi-step checkout flow:
 * 1. Step One (/checkout-step-one.html): Customer shipping information
 * 2. Step Two (/checkout-step-two.html): Order overview, item subtotal, tax, and total
 * 3. Complete (/checkout-complete.html): Order confirmation screen
 */
class CheckoutPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    // Step One locators: collect shipping details and expose form validation.
    this.pageTitle = page.locator('[data-test="title"]');
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');

    // Step Two locators: display order totals and submit the purchase.
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');

    // Step Three locators: confirm success and provide a route back to products.
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.completeText = page.locator('[data-test="complete-text"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  /**
   * Populate customer shipping fields on Checkout Step One.
   * @param {string} first
   * @param {string} last
   * @param {string} postal
   */
  async enterCustomerDetails(first, last, postal) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(postal);
  }

  /**
   * Submit Step One customer details to reach the Order Overview screen.
   */
  async continueToOverview() {
    await this.continueButton.click();
  }

  /**
   * Parse numeric dollar amounts from Step Two summary labels
   * (e.g., "Item total: $29.99" -> 29.99).
   * @returns {Promise<{ subtotal: number, tax: number, total: number }>}
   */
  async getSummaryTotals() {
    const subtotalText = await this.subtotalLabel.textContent();
    const taxText = await this.taxLabel.textContent();
    const totalText = await this.totalLabel.textContent();

    const extractAmount = (text) => parseFloat(text.replace(/[^0-9.]/g, ''));

    return {
      subtotal: extractAmount(subtotalText),
      tax: extractAmount(taxText),
      total: extractAmount(totalText)
    };
  }

  /**
   * Confirm the order on Step Two to complete checkout.
   */
  async finishOrder() {
    await this.finishButton.click();
  }
}

module.exports = CheckoutPage;
