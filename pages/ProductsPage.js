const BasePage = require('./BasePage');

/**
 * ProductsPage models the Inventory/Catalog screen (/inventory.html),
 * including product cards, sorting controls, and the shopping cart badge.
 */
class ProductsPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    // Catalog locators used to verify page state and extract inventory details.
    this.pageTitle = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
    this.itemPrices = page.locator('[data-test="inventory-item-price"]');

    // Reusable sort and cart controls shared across Products module scenarios.
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  /**
   * Add a single product to the cart using its slugified data-test ID
   * (e.g., 'sauce-labs-backpack').
   * @param {string} productId
   */
  async addProductToCart(productId) {
    await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click();
  }

  /**
   * Add multiple products sequentially from an array of product slug IDs.
   * @param {string[]} productIds
   */
  async addMultipleProductsToCart(productIds) {
    for (const id of productIds) {
      await this.addProductToCart(id);
    }
  }

  /**
   * Navigate to the Shopping Cart page.
   */
  async openCart() {
    await this.cartLink.click();
  }

  /**
   * Select a sort option from the dropdown ('az', 'za', 'lohi', 'hilo').
   * @param {string} value
   */
  async sortBy(value) {
    await this.sortDropdown.selectOption(value);
  }

  /**
   * Return all displayed product titles in their current DOM order.
   * @returns {Promise<string[]>}
   */
  async getProductNames() {
    return this.itemNames.allTextContents();
  }

  /**
   * Extract all displayed product prices, strip the '$' symbol,
   * and convert them to numeric floats for mathematical sort verification.
   * @returns {Promise<number[]>}
   */
  async getProductPrices() {
    const rawPrices = await this.itemPrices.allTextContents();
    return rawPrices.map((price) => parseFloat(price.replace('$', '')));
  }
}

module.exports = ProductsPage;
