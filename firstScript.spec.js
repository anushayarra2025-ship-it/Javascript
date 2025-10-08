const { test, expect } = require('@playwright/test');

test('Playwright homepage loads and has correct title', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await expect(page).toHaveTitle(/Playwright/);
  await page.screenshot({ path: 'playwright.png' });
});
