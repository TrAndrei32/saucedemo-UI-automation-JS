const BasePage = require('./BasePage');

class MenuPage extends BasePage {
    constructor(page) {
        super(page);
        this.openMenuButton = '#react-burger-menu-btn';
        this.closeMenuButton = '#react-burger-cross-btn';
        this.logoutLink = "[data-test='logout-sidebar-link']";
        this.aboutLink = "[data-test='about-sidebar-link']";
        this.resetLink = "[data-test='reset-sidebar-link']";
        this.menuWrap = '.bm-menu-wrap';
    }

    async openMenu() {
        await this.page.locator(this.openMenuButton).click();
    }

    async closeMenu() {
        await this.page.locator(this.closeMenuButton).click();
    }

    async clickLogout() {
        await this.page.locator(this.logoutLink).click();
    }

    async clickAbout() {
        await this.page.locator(this.aboutLink).click();
    }

    async clickResetAppState() {
        await this.page.locator(this.resetLink).click();
    }

    async isMenuOpen() {
        await this.page.waitForTimeout(300);
        const ariaHidden = await this.page.locator(this.menuWrap).getAttribute('aria-hidden');
        return ariaHidden === 'false';
    }
}

module.exports = MenuPage;