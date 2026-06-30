const BasePage = require('./BasePage');

class InventoryPage extends BasePage {
    constructor(page) {
        super(page);
        this.productList = '.inventory_list';
        this.productItems = '.inventory_item';
        this.cartIcon = '.shopping_cart_link';
        this.sortDropdown = '.product_sort_container';
        this.openCart = '.shopping_cart_link';
    }

    async getProductsCount() {
        return await this.page.locator(this.productItems).count();
    }

    async isInventoryPage() {
        return this.getUrl().endsWith('inventory.html');
    }

    async addFirstProductToCart() {
        await this.page.locator('.btn_inventory').first().click();
    }

    async addProductByIndex(index) {
        await this.page.locator('.btn_inventory').nth(index).click();
    }

    async navigateToCart() {
        await this.page.locator(this.openCart).click();
    }

    async selectSortOption(optionValue) {
        // optionValue: 'az', 'za', 'lohi', 'hilo'
        await this.page.locator(this.sortDropdown).selectOption(optionValue);
    }

    async getProductNames() {
        const items = this.page.locator('.inventory_item_name');
        const count = await items.count();
        const names = [];
        for (let i = 0; i < count; i++) {
            names.push(await items.nth(i).textContent());
        }
        return names;
    }

    async getProductPrices() {
        const items = this.page.locator('.inventory_item_price');
        const count = await items.count();
        const prices = [];
        for (let i = 0; i < count; i++) {
            const text = await items.nth(i).textContent();
            prices.push(parseFloat(text.replace('$', '')));
        }
        return prices;
    }
}

module.exports = InventoryPage;