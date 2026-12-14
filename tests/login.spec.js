const { test, expect } = require('../fixtures/test-fixtures');
const testData = require('../test-data/testData.json');

test.describe('Login module', () => {
  // Start every login scenario from a clean login page, independent of the previous test.
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.openLoginPage();
  });

  test('LOGIN-001: valid user can log in', async ({ loginPage, productsPage, page }) => {
    // Environment values allow CI credentials to override the reusable local test data.
    const username = process.env.SAUCE_USERNAME || testData.users.standard.username;
    const password = process.env.SAUCE_PASSWORD || testData.users.standard.password;

    await loginPage.login(username, password);

    // A successful login must both change the route and display the inventory heading.
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(productsPage.pageTitle).toHaveText('Products');
  });

  test('LOGIN-002: invalid password displays an error', async ({ loginPage }) => {
    await loginPage.login(testData.users.invalid.username, testData.users.invalid.password);

    // The form should remain visible and return the application-specific credential error.
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(testData.errorMessages.invalidCredentials);
  });

  test('LOGIN-003: locked out user cannot log in', async ({ loginPage }) => {
    await loginPage.login(testData.users.lockedOut.username, testData.users.lockedOut.password);

    // Verify the user-facing result rather than depending only on the absence of a redirect.
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(testData.errorMessages.lockedOutUser);
  });

  test('LOGIN-004: blank username and password display required validation', async ({ loginPage }) => {
    // With both fields empty, the application validates the username field first.
    await loginPage.login('', '');
    await expect(loginPage.errorMessage).toHaveText(testData.errorMessages.usernameRequired);

    // Supplying a username isolates password validation for the next submission.
    await loginPage.login(testData.users.standard.username, '');
    await expect(loginPage.errorMessage).toHaveText(testData.errorMessages.passwordRequired);
  });

  test('LOGIN-005: authenticated user can log out cleanly', async ({ loginPage, page }) => {
    await loginPage.login(testData.users.standard.username, testData.users.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);

    // Exercise the navigation drawer and verify that the session returns to login.
    await loginPage.logout();
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
    await expect(loginPage.loginButton).toBeVisible();
  });
});
