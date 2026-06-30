const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');

test.describe('Cart Tests - SauceDemo', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(process.env.SAUCE_USERNAME, process.env.SAUCE_PASSWORD);
    });

    test('remove item from cart', async ({ page }) => {
        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);

        await inventory.addFirstProductToCart();
        await inventory.navigateToCart();
        expect(await cart.getCartItemsCount()).toBe(1);

        await cart.removeFirstItem();
        expect(await cart.isCartEmpty()).toBe(true);
    });

    test('cart badge updates after remove', async ({ page }) => {
        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);

        await inventory.addFirstProductToCart();
        await inventory.navigateToCart();
        expect(await cart.getCartItemsCount()).toBe(1);

        await cart.removeFirstItem();
        const badgeVisible = await page.locator("[data-test='shopping-cart-badge']").isVisible();
        expect(badgeVisible).toBe(false);
    });

});

test.describe('Multiple Products Tests - SauceDemo', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(process.env.SAUCE_USERNAME, process.env.SAUCE_PASSWORD);
    });

    test('add three products badge', async ({ page }) => {
        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);

        await inventory.addProductByIndex(0);
        await inventory.addProductByIndex(1);
        await inventory.addProductByIndex(2);

        expect(await cart.getCartBadgeCount()).toBe('3');
    });

    test('add three products cart count', async ({ page }) => {
        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);

        await inventory.addProductByIndex(0);
        await inventory.addProductByIndex(1);
        await inventory.addProductByIndex(2);

        await page.locator('.shopping_cart_link').click();
        expect(await cart.getCartItemsCount()).toBe(3);
    });

});