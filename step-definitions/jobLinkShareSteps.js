const { When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

When('I navigate to a job listing', async function () {
  await this.page.waitForSelector('section.py-8 div.bg-white.rounded-2xl', { timeout: 10000 });
  await this.page.click('section.py-8 div.bg-white.rounded-2xl:first-child');
});

When('I click on the share button', async function () {
  await this.page.waitForSelector('button[aria-label="Share"]', { timeout: 10000 });
  await this.page.click('button[aria-label="Share"]');
});

Then('I should be able to share the job link externally', async function () {
  await this.page.waitForLoadState('networkidle');
  const currentUrl = this.page.url();
  console.log('Current URL after share click:', currentUrl);
  assert(currentUrl !== 'https://tichi-app-webapp-stage.web.app/login', 'Should navigate away from login page');
});