const { test, expect } = require('../fixtures/test-fixtures');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const testData = require('../test-data/testData.json');

test.describe('Checkout module', () => {
  // Put checkout tests in a consistent starting state: one item and Step One displayed.
  test.beforeEach(async ({ loggedInPage }) => {
    const products = new ProductsPage(loggedInPage);
    const cart = new CartPage(loggedInPage);

    await products.addProductToCart(testData.products.backpack.id);
    await products.openCart();
    await cart.proceedToCheckout();
  });

  test('CHK-001: user can complete an order end-to-end', async ({ loggedInPage }) => {
    const checkout = new CheckoutPage(loggedInPage);
    const customer = testData.checkout.validCustomer;

    await checkout.enterCustomerDetails(customer.firstName, customer.lastName, customer.postalCode);
    await checkout.continueToOverview();
    await expect(loggedInPage).toHaveURL(/checkout-step-two\.html/);

    await checkout.finishOrder();
    await expect(loggedInPage).toHaveURL(/checkout-complete\.html/);
    await expect(checkout.completeHeader).toHaveText(testData.checkout.confirmationHeader);
  });

  test('CHK-002: checkout requires a first name', async ({ loggedInPage }) => {
    const checkout = new CheckoutPage(loggedInPage);
    const customer = testData.checkout.validCustomer;

    await checkout.enterCustomerDetails('', customer.lastName, customer.postalCode);
    await checkout.continueToOverview();

    await expect(checkout.errorMessage).toHaveText(testData.errorMessages.firstNameRequired);
  });

  test('CHK-003: checkout requires a last name', async ({ loggedInPage }) => {
    const checkout = new CheckoutPage(loggedInPage);
    const customer = testData.checkout.validCustomer;

    await checkout.enterCustomerDetails(customer.firstName, '', customer.postalCode);
    await checkout.continueToOverview();

    await expect(checkout.errorMessage).toHaveText(testData.errorMessages.lastNameRequired);
  });

  test('CHK-004: checkout requires a postal code', async ({ loggedInPage }) => {
    const checkout = new CheckoutPage(loggedInPage);
    const customer = testData.checkout.validCustomer;

    await checkout.enterCustomerDetails(customer.firstName, customer.lastName, '');
    await checkout.continueToOverview();

    await expect(checkout.errorMessage).toHaveText(testData.errorMessages.postalCodeRequired);
  });

  test('CHK-005: checkout overview calculates subtotal, tax, and grand total accurately', async ({ loggedInPage }) => {
    const checkout = new CheckoutPage(loggedInPage);
    const customer = testData.checkout.validCustomer;

    await checkout.enterCustomerDetails(customer.firstName, customer.lastName, customer.postalCode);
    await checkout.continueToOverview();

    // Parse UI text into numbers so the test can verify the checkout calculation.
    const { subtotal, tax, total } = await checkout.getSummaryTotals();
    expect(subtotal).toBe(testData.products.backpack.price);
    expect(Number((subtotal + tax).toFixed(2))).toBe(total);
  });
});
