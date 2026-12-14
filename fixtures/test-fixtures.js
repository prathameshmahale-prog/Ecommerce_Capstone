const { test: base, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const testData = require('../test-data/testData.json');

/**
 * Custom Playwright fixtures inject pre-initialized Page Objects and an
 * authenticated `loggedInPage` state so individual test files avoid
 * repeating login boilerplate before every scenario.
 */
const test = base.extend({
  // Reusable authenticated setup: log in before the test and keep the page open until use() completes.
  loggedInPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    const products = new ProductsPage(page);

    const username = process.env.SAUCE_USERNAME || testData.users.standard.username;
    const password = process.env.SAUCE_PASSWORD || testData.users.standard.password;

    await login.openLoginPage();
    await login.login(username, password);

    // Guard assertion ensures login succeeded before handing control to the test
    await expect(products.pageTitle).toHaveText('Products');
    await use(page);
  },

  // Pre-instantiated Page Object fixtures bound to the active page
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  }
});

module.exports = { test, expect };
