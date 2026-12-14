# Playwright E-commerce Capstone

Training project using Playwright with JavaScript against the public SauceDemo practice application: https://www.saucedemo.com/

## Learning outcomes
- Playwright Test and JavaScript
- Page Object Model (POM)
- reusable fixtures
- locators and assertions
- end-to-end checkout
- Git feature branches, pull requests and GitHub Actions

## Setup
Prerequisites: Node.js 20+, Git and VS Code.

```bash
npm install
npx playwright install chromium
```

Copy `.env.example` to `.env`. The public demo training account defaults are `standard_user` / `secret_sauce`. Then run:

```bash
npm test
npm run test:headed
npm run report
```

Run one module at a time with `npm run test:login`, `npm run test:products`, `npm run test:cart`, or `npm run test:checkout`.

## Structure
- `pages/` – page object classes
- `fixtures/` – reusable logged-in fixture
- `tests/` – module test specifications
- `.github/workflows/` – GitHub Actions pipeline

## Branching
```bash
git checkout main
git pull origin main
git checkout -b feature/student-name-module
git add .
git commit -m "Add module automation"
git push -u origin feature/student-name-module
```
Create a Pull Request targeting `main`. Review CI before merging.

## CI
Workflow: `.github/workflows/playwright.yml`. It runs on pushes to `main` and `feature/**`, pull requests to `main`, and manual dispatch. Optional repository secrets are `SAUCE_USERNAME` and `SAUCE_PASSWORD` (Settings → Secrets and variables → Actions). The sample public demo credentials are not personal credentials; never commit private passwords or `.env`.

## Safety and limitations
This is a training exercise against a public demo. It may be reset or unavailable, and its UI may change. Do not perform load testing or destructive security testing against it. The starter tests should be run and verified locally before students submit changes.
