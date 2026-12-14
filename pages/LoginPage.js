const BasePage = require('./BasePage');

/**
 * LoginPage models the SauceDemo authentication screen and global logout menu.
 * Uses stable `data-test` attributes provided by the application DOM.
 */
class LoginPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    // Authentication form: keep selectors here instead of repeating data-test values in tests.
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');

    // Shared navigation drawer: logout is available from authenticated application pages.
    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
    this.logoutSidebarLink = page.locator('[data-test="logout-sidebar-link"]');
  }

  /**
   * Open the root login screen.
   */
  async openLoginPage() {
    await this.open('/');
  }

  /**
   * Fill credentials and submit the login form.
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Open the side navigation drawer and click Logout to end the user session.
   */
  async logout() {
    await this.burgerMenuButton.click();
    await this.logoutSidebarLink.click();
  }
}

module.exports = LoginPage;
