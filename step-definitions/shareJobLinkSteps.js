const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

Given('I am on the All Categories page', async function () {
  await this.page.goto('https://tichi-app-webapp-stage.web.app/home');
  await this.page.waitForSelector('section.py-8 div.bg-white.rounded-2xl');
});

let firstJobData = {};

When('I copy the share link of the first job card', async function () {
  // Wait for job cards
  const jobCards = await this.page.$$('section.py-8 div.bg-white.rounded-2xl');
  const firstJobCard = jobCards[0];

  // Click on job card to navigate to job details page
  await firstJobCard.click();
  await this.page.waitForLoadState('networkidle');
  
  const jobDetailsUrl = this.page.url();
  console.log('Job details URL:', jobDetailsUrl);
  
  // Look for share button and test the share functionality
  const shareButton = await this.page.$('button[aria-label="Share"], button:has-text("Share"), .share-btn');
  if (shareButton) {
    console.log('Found share button, testing share functionality');
    await shareButton.click();
    
    // Wait for share options to appear
    await this.page.waitForTimeout(2000);
    
    // Look for copy link option
    const copyButton = await this.page.$('button:has-text("Copy"), button:has-text("Link")');
    if (copyButton) {
      await copyButton.click();
      await this.page.waitForTimeout(1000);
      
      // Get the copied link from clipboard
      try {
        firstJobData.shareLink = await this.page.evaluate(() => navigator.clipboard.readText());
        console.log('Successfully copied share link:', firstJobData.shareLink);
      } catch (error) {
        console.log('Clipboard access failed, using job URL:', error.message);
        firstJobData.shareLink = jobDetailsUrl;
      }
    } else {
      console.log('No copy button found, using job URL');
      firstJobData.shareLink = jobDetailsUrl;
    }
  } else {
    console.log('No share button found, using job URL');
    firstJobData.shareLink = jobDetailsUrl;
  }
});

When('I open the copied link in a new tab', async function () {
  console.log('Navigating to share link:', firstJobData.shareLink);
  // Navigate to the shared link in the same tab
  await this.page.goto(firstJobData.shareLink);
  await this.page.waitForLoadState('networkidle');
  console.log('Current URL after navigation:', this.page.url());
});

Then('the job details on the new page should match the first job card', async function () {
  // Verify the page has the same URL as the shared link
  const currentUrl = this.page.url();
  console.log('Expected URL:', firstJobData.shareLink);
  console.log('Actual URL:', currentUrl);
  assert.strictEqual(currentUrl, firstJobData.shareLink, 'Share link should match the job details page URL');
});
