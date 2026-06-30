class BasePage {
    constructor(page) {
        this.page = page;
    }

    async navigate(path = '') {
        await this.page.goto(path);
    }

    async getTitle() {
        return await this.page.title();
    }

    async waitForSelector(selector) {
        await this.page.waitForSelector(selector);
    }
    getUrl() {
        return this.page.url();
    }

    async waitForUrl(urlPart) {
        await this.page.waitForURL(`**/${urlPart}`);
    }
}

module.exports = BasePage;