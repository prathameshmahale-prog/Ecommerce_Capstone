const { test, expect } = require('../fixtures/test-fixtures');
const ProductsPage = require('../pages/ProductsPage');
const testData = require('../test-data/testData.json');

test.describe('Products module', () => {
  test('PROD-001: products page displays six inventory items', async ({ loggedInPage }) => {
    const products = new ProductsPage(loggedInPage);

    // Verify the authenticated landing state and catalog count from shared test data.
    await expect(products.pageTitle).toHaveText('Products');
    await expect(products.inventoryItems).toHaveCount(testData.products.expectedTotalCount);
  });

  test('PROD-002: user can sort products by name A to Z', async ({ loggedInPage }) => {
    const products = new ProductsPage(loggedInPage);

    await products.sortBy(testData.sortOptions.nameAsc);
    const names = await products.getProductNames();

    // Keep a copy of the UI names and derive the expected ascending order locally.
    const expectedOrder = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(expectedOrder);
  });

  test('PROD-003: user can sort products by name Z to A', async ({ loggedInPage }) => {
    const products = new ProductsPage(loggedInPage);

    await products.sortBy(testData.sortOptions.nameDesc);
    const names = await products.getProductNames();

    // Derive the expected descending order from the same captured UI values.
    const expectedOrder = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(expectedOrder);
  });

  test('PROD-004: user can sort products by price low-to-high and high-to-low', async ({ loggedInPage }) => {
    const products = new ProductsPage(loggedInPage);

    // First verify ascending price order (low to high).
    await products.sortBy(testData.sortOptions.priceLowHigh);
    const ascPrices = await products.getProductPrices();
    expect(ascPrices).toEqual([...ascPrices].sort((a, b) => a - b));

    // Then apply the opposite sort and verify descending price order.
    await products.sortBy(testData.sortOptions.priceHighLow);
    const descPrices = await products.getProductPrices();
    expect(descPrices).toEqual([...descPrices].sort((a, b) => b - a));
  });

  test('PROD-005: user can add a single product to cart', async ({ loggedInPage }) => {
    const products = new ProductsPage(loggedInPage);

    await products.addProductToCart(testData.products.backpack.id);
    // The badge is the visible cart count and should update after one add action.
    await expect(products.cartBadge).toHaveText('1');
  });

  test('PROD-006: user can add multiple products to cart and badge matches count', async ({ loggedInPage }) => {
    const products = new ProductsPage(loggedInPage);
    const itemsToAdd = [
      testData.products.backpack.id,
      testData.products.bikeLight.id,
      testData.products.boltTShirt.id
    ];

    // A helper loop adds each known product; the badge must equal the input count.
    await products.addMultipleProductsToCart(itemsToAdd);
    await expect(products.cartBadge).toHaveText(String(itemsToAdd.length));
  });
});
