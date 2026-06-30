const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const MenuPage = require('../pages/MenuPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');

test.describe('Menu Tests - SauceDemo', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(process.env.SAUCE_USERNAME, process.env.SAUCE_PASSWORD);
    });

    test('menu closed by default', async ({ page }) => {
        const menu = new MenuPage(page);
        expect(await menu.isMenuOpen()).toBe(false);
    });

    test('menu opens', async ({ page }) => {
        const menu = new MenuPage(page);
        await menu.openMenu();
        expect(await menu.isMenuOpen()).toBe(true);
    });

    test('menu closes', async ({ page }) => {
        const menu = new MenuPage(page);
        await menu.openMenu();
        expect(await menu.isMenuOpen()).toBe(true);

        await menu.closeMenu();
        expect(await menu.isMenuOpen()).toBe(false);
    });

    test('logout redirects to login page', async ({ page }) => {
        const menu = new MenuPage(page);
        await menu.openMenu();
        await menu.clickLogout();

        expect(page.url()).toBe('https://www.saucedemo.com/');
    });

    test('reset app state clears cart', async ({ page }) => {
        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);
        const menu = new MenuPage(page);

        await inventory.addFirstProductToCart();
        expect(await cart.getCartBadgeCount()).toBe('1');

        await menu.openMenu();
        await menu.clickResetAppState();
        await menu.closeMenu();

        const badgeVisible = await page.locator("[data-test='shopping-cart-badge']").isVisible();
        expect(badgeVisible).toBe(false);
    });

});