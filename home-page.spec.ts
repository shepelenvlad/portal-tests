import { test, expect } from '@playwright/test';

test('Home page visual test', async ({ page }) => {
  // Navigate to the website you want to test
  await page.goto('https://google.com');
  
  // Capture a screenshot and compare with the baseline image
  await expect(page).toHaveScreenshot();
});