const { Builder, By } = require('selenium-webdriver');
const { expect } = require('chai');

describe('Automation Test Suite Baru dengan Hooks', function () {
    let driver;

    beforeEach(async function () {
        driver = await new Builder().forBrowser('chrome').build();
        await driver.manage().window().maximize();
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it('Visit SauceDemo dan cek page title', async function () {
        await driver.get('https://www.saucedemo.com');
        let title = await driver.getTitle();
        expect(title).to.equal('Swag Labs');
    });

    it('Login dengan valid credential', async function () {
        await driver.get('https://www.saucedemo.com');
        await driver.findElement(By.id('user-name')).sendKeys('standard_user');
        await driver.findElement(By.id('password')).sendKeys('secret_sauce');
        await driver.findElement(By.id('login-button')).click();
        
        let currentUrl = await driver.getCurrentUrl();
        expect(currentUrl).to.include('/inventory.html');
    });
});