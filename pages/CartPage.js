const BasePage = require('./BasePage');

/**
 * CartPage models the Shopping Cart review screen (/cart.html),
 * allowing verification of selected items, removal, or proceeding to checkout.
 */
class CartPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    // Cart locators expose the list and each item's name, price, and quantity.
    this.pageTitle = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.cartItemNames = page.locator('[data-test="inventory-item-name"]');
    this.cartItemPrices = page.locator('[data-test="inventory-item-price"]');
    this.cartItemQuantities = page.locator('[data-test="item-quantity"]');

    // Cart navigation controls lead back to the catalog or forward to checkout.
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  /**
   * Remove a specific item from the cart using its slugified product ID.
   * @param {string} productId
   */
  async removeProduct(productId) {
    await this.page.locator(`[data-test="remove-${productId}"]`).click();
  }

  /**
   * Return to the Products catalog screen.
   */
  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  /**
   * Advance from the Cart screen to Checkout Step One (customer information).
   */
  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = CartPage;
