# SauceDemo UI Automation – JavaScript & Playwright

[![Playwright Tests](https://github.com/TrAndrei32/saucedemo-UI-automation-JS/actions/workflows/tests.yml/badge.svg)](https://github.com/TrAndrei32/saucedemo-UI-automation-JS/actions/workflows/tests.yml)

End-to-end UI test automation for [SauceDemo](https://www.saucedemo.com), built with **Playwright Test** and **JavaScript**, using the **Page Object Model** architecture.

## Tech Stack

- **Playwright Test** – browser automation & test runner
- **JavaScript (Node.js)** – language
- **Page Object Model (POM)** – architecture pattern
- **dotenv** – environment variable / credentials management
- **Docker** – containerized test execution
- **GitHub Actions** – CI/CD pipeline

## Project Structure

```
saucedemo-js/
├── pages/                  # Page Object classes
│   ├── BasePage.js
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   └── MenuPage.js
├── tests/                  # Test specs
│   ├── login.test.js
│   ├── inventory.test.js
│   ├── cart.test.js
│   ├── checkout.test.js
│   └── menu.test.js
├── .github/workflows/      # CI/CD pipeline
│   └── tests.yml
├── Dockerfile
├── .dockerignore
├── playwright.config.js
└── .env                    # local credentials (not committed)
```

## Test Coverage

- **Login** – valid/invalid credentials, locked out user, empty fields
- **Inventory** – page load, product count, add to cart, sorting (A-Z, Z-A, price asc/desc)
- **Cart** – add/remove items, badge count updates
- **Checkout** – happy path, validation errors (missing first name, last name, postal code)
- **Menu** – open/close, logout, reset app state

## Running Locally

```bash
npm install
npx playwright install chromium
npx playwright test
```

Run with UI mode:
```bash
npx playwright test --ui
```

View the HTML report:
```bash
npx playwright show-report
```

## Running with Docker

```bash
docker build -t saucedemo-js .
docker run --rm --env-file .env -v "${PWD}/playwright-report:/app/playwright-report" saucedemo-js
```

## Environment Variables

Create a `.env` file in the project root:

```
SAUCE_USERNAME=standard_user
SAUCE_PASSWORD=secret_sauce
FIRST_NAME=Your_First_Name
LAST_NAME=Your_Last_Name
POSTAL_CODE=000000
```

## CI/CD

Every push and pull request to `main` and `develop` triggers the GitHub Actions pipeline, which:

1. Builds the Docker image
2. Runs the full test suite inside the container
3. Uploads the Playwright HTML report as a workflow artifact
