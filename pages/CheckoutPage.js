const BasePage = require('./BasePage');

class CheckoutPage extends BasePage {
    constructor(page) {
        super(page);
        this.checkoutButton = "[data-test='checkout']";
        this.firstnameInput = "[data-test='firstName']";
        this.lastnameInput = "[data-test='lastName']";
        this.postalCodeInput = "[data-test='postalCode']";
        this.errorMessage = "[data-test='error']";
        this.continueButton = '.submit-button';
        this.finishButton = '#finish';
        this.completeOrderMessage = '.complete-header';
    }

    async goToCheckout() {
        await this.page.locator(this.checkoutButton).click();
        await this.waitForUrl('checkout-step-one.html');
    }

    async fillCheckoutInfo(firstname, lastname, postal) {
        await this.page.locator(this.firstnameInput).fill(firstname);
        await this.page.locator(this.lastnameInput).fill(lastname);
        await this.page.locator(this.postalCodeInput).fill(postal);
    }

    async continueToOverview() {
        await this.page.locator(this.continueButton).click();
    }

    async finishOrder() {
        await this.page.locator(this.finishButton).click();
    }

    async getConfirmationMessage() {
        return await this.page.locator(this.completeOrderMessage).textContent();
    }

    async getErrorMessage() {
        return await this.page.locator(this.errorMessage).textContent();
    }
}

module.exports = CheckoutPage;