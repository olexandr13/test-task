import { test, expect } from '@playwright/test';

test('debug test', async ({ page }) => {
  console.log('BASE_URL from config:', process.env.BASE_URL);
  console.log('Test base URL:', test.info().project.use.baseURL);

  await page.goto('/index.html');
  console.log('Navigated to:', page.url());
  console.log('Page title:', await page.title());

  const screenshot = await page.screenshot();
  console.log('Screenshot taken, size:', screenshot.length);
});
