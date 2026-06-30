const BasePage = require('./BasePage');

class CartPage extends BasePage {
    constructor(page) {
        super(page);
        this.cartItems = "[data-test='inventory-item']";
        this.removeButton = "[data-test^='remove-']";
        this.cartBadge = "[data-test='shopping-cart-badge']";
    }

    async getCartItemsCount() {
        return await this.page.locator(this.cartItems).count();
    }

    async removeFirstItem() {
        await this.page.locator(this.removeButton).first().click();
    }

    async getCartBadgeCount() {
        return await this.page.locator(this.cartBadge).textContent();
    }

    async isCartEmpty() {
        const count = await this.page.locator(this.cartItems).count();
        return count === 0;
    }
}

module.exports = CartPage;