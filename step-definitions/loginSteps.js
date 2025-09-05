const { Given, setDefaultTimeout } = require('@cucumber/cucumber');

setDefaultTimeout(30000);

Given('I login to the Tichi application', async function () {
  await this.initBrowser();
  await this.page.goto('https://tichi-app-webapp-stage.web.app/login', { waitUntil: 'networkidle' });
  await this.page.waitForSelector('form.space-y-4', { timeout: 10000 });
  await this.page.waitForSelector('input[type="email"]', { timeout: 10000 });
  await this.page.fill('input[type="email"]', 'rrr.rajeshece@gmail.com');
  await this.page.click('button.inline-flex.items-center');
  await this.page.waitForSelector('input[type="password"]', { timeout: 10000 });
  await this.page.fill('input[type="password"]', 'Rajesh@123');
  await this.page.click('button[type="submit"]');
  await this.page.waitForLoadState('networkidle');
  await this.page.waitForTimeout(2000);
});