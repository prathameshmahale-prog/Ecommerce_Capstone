const { test, expect } = require('../fixtures/test-fixtures');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');
const testData = require('../test-data/testData.json');

test.describe('Cart module', () => {
  // Each test receives a separate authenticated browser page through loggedInPage.
  test('CART-001: added product displays accurate name, price, and quantity in cart', async ({ loggedInPage }) => {
    // Initialize page objects once; they share the same browser page supplied by loggedInPage.
    const products = new ProductsPage(loggedInPage);
    const cart = new CartPage(loggedInPage);

    // Arrange the cart with one known test item, then navigate to the cart view.
    await products.addProductToCart(testData.products.backpack.id);
    await products.openCart();

    // Verify both item presence and the cart's displayed product details.
    await expect(cart.cartItems).toHaveCount(1);
    await expect(cart.cartItemNames).toHaveText(testData.products.backpack.name);
    await expect(cart.cartItemPrices).toHaveText(testData.products.backpack.priceText);
    await expect(cart.cartItemQuantities).toHaveText('1');
  });

  test('CART-002: user can remove product from cart', async ({ loggedInPage }) => {
    // Reuse the same page objects so setup and actions remain isolated to this test.
    const products = new ProductsPage(loggedInPage);
    const cart = new CartPage(loggedInPage);

    // Create a non-empty cart, which is required to test the removal behavior.
    await products.addProductToCart(testData.products.backpack.id);
    await products.openCart();

    // A successful removal should clear the item list and hide the badge with item count.
    await cart.removeProduct(testData.products.backpack.id);
    await expect(cart.cartItems).toHaveCount(0);
    await expect(products.cartBadge).toBeHidden();
  });

  test('CART-003: user can return to products catalog via Continue Shopping', async ({ loggedInPage }) => {
    // Starting with an empty cart also verifies that Continue Shopping works from this state.
    const products = new ProductsPage(loggedInPage);
    const cart = new CartPage(loggedInPage);

    await products.openCart();
    await expect(cart.pageTitle).toHaveText('Your Cart');

    // Confirm both the route and the destination page after the navigation action.
    await cart.continueShopping();
    await expect(loggedInPage).toHaveURL(/inventory\.html/);
    await expect(products.pageTitle).toHaveText('Products');
  });

  test('CART-004: user can proceed from cart to checkout step one', async ({ loggedInPage }) => {
    // Checkout is only available after at least one product is in the cart.
    const products = new ProductsPage(loggedInPage);
    const cart = new CartPage(loggedInPage);

    // Add and open a valid cart state before entering the checkout flow.
    await products.addProductToCart(testData.products.backpack.id);
    await products.openCart();
    await cart.proceedToCheckout();

    // The URL check confirms navigation reached the customer-information step.
    await expect(loggedInPage).toHaveURL(/checkout-step-one\.html/);
  });
});
