const { test, expect } = require('../fixtures/test-fixtures');
const testData = require('../test-data/testData.json');

/**
 * Full end-to-end integration journey verifying the complete customer flow:
 * Login -> Sort & Select Multiple Products -> Cart Verification -> Checkout -> Confirmation -> Logout
 */
test.describe('End-to-End Integration Journey', () => {
  test('E2E-001: complete purchase lifecycle from login to order confirmation and logout', async ({
    loginPage,
    productsPage,
    cartPage,
    checkoutPage,
    page
  }) => {
    const { standard } = testData.users;
    const { backpack, bikeLight } = testData.products;
    const { validCustomer, confirmationHeader } = testData.checkout;

    // Step 1: Authenticate explicitly because this scenario does not use the loggedInPage fixture.
    await loginPage.openLoginPage();
    await loginPage.login(standard.username, standard.password);
    await expect(productsPage.pageTitle).toHaveText('Products');

    // Step 2: Sort products by price low-to-high and add two items to cart
    await productsPage.sortBy(testData.sortOptions.priceLowHigh);
    await productsPage.addMultipleProductsToCart([backpack.id, bikeLight.id]);
    await expect(productsPage.cartBadge).toHaveText('2');

    // Step 3: Open Cart, verify both products appear, and proceed to Checkout
    await productsPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(2);
    await expect(cartPage.cartItemNames).toHaveText([backpack.name, bikeLight.name]);
    await cartPage.proceedToCheckout();

    // Step 4: Enter shipping details and validate Order Overview math
    await checkoutPage.enterCustomerDetails(
      validCustomer.firstName,
      validCustomer.lastName,
      validCustomer.postalCode
    );
    await checkoutPage.continueToOverview();

    const expectedSubtotal = Number((backpack.price + bikeLight.price).toFixed(2));
    const { subtotal, tax, total } = await checkoutPage.getSummaryTotals();
    expect(subtotal).toBe(expectedSubtotal);
    expect(Number((subtotal + tax).toFixed(2))).toBe(total);

    // Step 5: Finish order, verify confirmation banner, return home, and log out
    await checkoutPage.finishOrder();
    await expect(checkoutPage.completeHeader).toHaveText(confirmationHeader);

    await checkoutPage.backHomeButton.click();
    await expect(page).toHaveURL(/inventory\.html/);

    await loginPage.logout();
    await expect(loginPage.loginButton).toBeVisible();
  });
});
