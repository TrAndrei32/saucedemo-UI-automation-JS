const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CheckoutPage = require('../pages/CheckoutPage');

test.describe('Checkout Tests - SauceDemo', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(process.env.SAUCE_USERNAME, process.env.SAUCE_PASSWORD);
    });

    test('checkout happy path @smoke', async ({ page }) => {
        const inventory = new InventoryPage(page);
        const checkout = new CheckoutPage(page);

        await inventory.addFirstProductToCart();
        await page.locator('.shopping_cart_link').click();
        await checkout.goToCheckout();
        await checkout.fillCheckoutInfo(
            process.env.FIRST_NAME,
            process.env.LAST_NAME,
            process.env.POSTAL_CODE
        );
        await checkout.continueToOverview();
        await checkout.finishOrder();

        const message = await checkout.getConfirmationMessage();
        expect(message).toBe('Thank you for your order!');
    });

});

test.describe('Checkout Invalid Data Tests - SauceDemo', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(process.env.SAUCE_USERNAME, process.env.SAUCE_PASSWORD);
    });

    test('checkout missing firstname', async ({ page }) => {
        const inventory = new InventoryPage(page);
        const checkout = new CheckoutPage(page);

        await inventory.addFirstProductToCart();
        await page.locator('.shopping_cart_link').click();
        await checkout.goToCheckout();
        await checkout.fillCheckoutInfo('', process.env.LAST_NAME, process.env.POSTAL_CODE);
        await checkout.continueToOverview();

        const error = await checkout.getErrorMessage();
        expect(error).toContain('First Name is required');
    });

    test('checkout empty zipcode', async ({ page }) => {
        const inventory = new InventoryPage(page);
        const checkout = new CheckoutPage(page);

        await inventory.addFirstProductToCart();
        await page.locator('.shopping_cart_link').click();
        await checkout.goToCheckout();
        await checkout.fillCheckoutInfo(process.env.FIRST_NAME, process.env.LAST_NAME, '');
        await checkout.continueToOverview();

        const error = await checkout.getErrorMessage();
        expect(error).toContain('Postal Code is required');
    });

    test('checkout empty lastname', async ({ page }) => {
        const inventory = new InventoryPage(page);
        const checkout = new CheckoutPage(page);

        await inventory.addFirstProductToCart();
        await page.locator('.shopping_cart_link').click();
        await checkout.goToCheckout();
        await checkout.fillCheckoutInfo(process.env.FIRST_NAME, '', process.env.POSTAL_CODE);
        await checkout.continueToOverview();

        const error = await checkout.getErrorMessage();
        expect(error).toContain('Last Name is required');
    });

});