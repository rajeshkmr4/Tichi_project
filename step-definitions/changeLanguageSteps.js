const { When, Then, After, setWorldConstructor } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const assert = require('assert');

class CustomWorld {
  async initBrowser() {
    if (!this.browser) {
      this.browser = await chromium.launch({ headless: false });
      this.context = await this.browser.newContext({
        permissions: ['clipboard-read', 'clipboard-write']
      });
      this.page = await this.context.newPage();
      
      // Grant clipboard permissions
      await this.context.grantPermissions(['clipboard-read', 'clipboard-write']);
    }
  }
  async closeBrowser() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
      this.context = null;
    }
  }
}
setWorldConstructor(CustomWorld);

After(async function () {
  await this.closeBrowser();
});

When('I open the language dropdown', async function () {
  await this.initBrowser();
  await this.page.waitForSelector('header.w-full.bg-white');
  await this.page.click('div.relative button.flex.items-center.gap-2.bg-white');
});

Then('I should see only English and Tamil as language options', async function () {
  await this.page.click('div.relative button.flex.items-center.gap-2.bg-white');
  await this.page.waitForSelector('div.absolute.right-0.top-full.mt-1');
  const buttons = await this.page.$$(
    'div.absolute.right-0.top-full.mt-1 button'
  );
  const texts = [];
  for (const btn of buttons) {
    texts.push((await btn.textContent()).trim());
  }
  assert.deepStrictEqual(
    texts.sort(),
    ['English', 'தமிழ்'].sort(),
    `Languages found: ${texts.join(', ')}`
  );
});

When('I select {string} from the language dropdown', async function (lang) {
  const langText = lang === 'Tamil' ? 'தமிழ்' : lang;
  await this.page.click(
    `div.absolute.right-0.top-full.mt-1 button:has-text("${langText}")`
  );
});

Then('all page texts should change to Tamil', async function () {
  await this.page.waitForTimeout(1000);
  const tamilHeader = await this.page.textContent('h2.text-2xl.font-medium');
  assert(
    /[\u0B80-\u0BFF]+/.test(tamilHeader),
    'Header text is not in Tamil after language switch'
  );
});
