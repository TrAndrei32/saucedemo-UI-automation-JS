const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');

test.describe('Inventory Tests - SauceDemo', () => {

    // echivalentul fixture-ului logged_in_page din conftest.py
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(process.env.SAUCE_USERNAME, process.env.SAUCE_PASSWORD);
    });

    test('inventory page loaded @smoke', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        expect(await inventoryPage.isInventoryPage()).toBe(true);
    });

    test('product count > 0', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const count = await inventoryPage.getProductsCount();
        expect(count).toBeGreaterThan(0);
    });

    test('add first product to cart @smoke', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.addFirstProductToCart();
        const badgeText = await page.locator('.shopping_cart_badge').textContent();
        expect(badgeText).toBe('1');
    });

});

test.describe('Sorting Tests - SauceDemo', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(process.env.SAUCE_USERNAME, process.env.SAUCE_PASSWORD);
    });

    test('sort A->Z', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.selectSortOption('az');
        const names = await inventoryPage.getProductNames();
        const sorted = [...names].sort();
        expect(names).toEqual(sorted);
    });

    test('sort Z->A', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.selectSortOption('za');
        const names = await inventoryPage.getProductNames();
        const sortedDesc = [...names].sort().reverse();
        expect(names).toEqual(sortedDesc);
    });

    test('sort price low to high', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.selectSortOption('lohi');
        const prices = await inventoryPage.getProductPrices();
        const sortedAsc = [...prices].sort((a, b) => a - b);
        expect(prices).toEqual(sortedAsc);
    });

    test('sort price high to low', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.selectSortOption('hilo');
        const prices = await inventoryPage.getProductPrices();
        const sortedDesc = [...prices].sort((a, b) => b - a);
        expect(prices).toEqual(sortedDesc);
    });

});