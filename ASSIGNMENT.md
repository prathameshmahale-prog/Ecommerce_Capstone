# Student Assignment – E-commerce Automation Capstone

## Objective
Build a maintainable SauceDemo UI automation suite using Playwright, JavaScript and Page Object Model.

## Suggested allocation
| Student | Module | Deliverables |
|---|---|---|
| 1 | Login | LoginPage and login.spec.js |
| 2 | Products | ProductsPage and products.spec.js |
| 3 | Cart | CartPage and cart.spec.js |
| 4 | Checkout | CheckoutPage and checkout.spec.js |
| 5 | Integration / CI | End-to-end review, workflow and README |

## Required scenarios

### Login
1. Valid login.
2. Invalid password.
3. Locked-out user.
4. Blank username/password validation.
5. Logout.

### Products
1. Verify products page and item count.
2. Sort A–Z and Z–A.
3. Sort price low-to-high and high-to-low.
4. Add one and multiple products to cart.

### Cart
1. Verify selected product name, price and quantity.
2. Remove a product.
3. Continue shopping.
4. Proceed to checkout.

### Checkout
1. Complete checkout.
2. Validate missing first name, last name and postal code.
3. Verify order overview and total.
4. Verify order confirmation.

### Integration / CI
1. Automate login → products → cart → checkout.
2. Run all tests from command line.
3. Review GitHub Actions result.
4. Download and inspect HTML report artifact.

## Technical requirements
- Use `@playwright/test`.
- Follow this starter's CommonJS convention (`require`, `module.exports`).
- Keep page locators/actions in page objects.
- Reuse the logged-in fixture for authenticated tests.
- Use meaningful assertions; avoid fixed `waitForTimeout` sleeps.
- Do not commit `.env`, credentials or reports.
- Work on a feature branch and submit a Pull Request to `main`.

## Submission checklist
- [ ] Page object exported correctly.
- [ ] Spec imports match exports.
- [ ] Positive and negative scenarios included.
- [ ] Tests pass locally.
- [ ] Changes committed and pushed to feature branch.
- [ ] Pull Request targets main.
- [ ] GitHub Actions run reviewed.
- [ ] README updated.

## Extension tasks
- Add sorting tests for all sort options.
- Add test-data module.
- Add logout and session tests.
- Run in Chromium and Firefox.
- Add `@smoke` and `@regression` tags.
- Inspect a trace from a deliberately failing test.
