/**
 * BasePage encapsulates shared browser navigation and helper utilities
 * inherited by all Page Object classes in the framework.
 */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page - The Playwright page owned by the current test.
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a path relative to baseURL configured in playwright.config.js.
   * @param {string} path - Relative route (defaults to '/')
   */
  async open(path = '/') {
    await this.page.goto(path);
  }
}

module.exports = BasePage;
