import { test, expect } from '@playwright/test';

test.describe('home page', () => {
  test('should render the calculator with a total result', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('#result-total')).toBeVisible();
    await expect(page.locator('#result-total')).not.toBeEmpty();
  });
});
