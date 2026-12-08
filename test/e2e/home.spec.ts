import { test, expect } from '@playwright/test';

const DEFAULT_TOTAL = '144';

test.describe('home page', () => {
  test('should render the calculator with the default total result', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('#result-total')).toHaveText(DEFAULT_TOTAL);
  });

  test('should show a zero total when every input is zero', async ({ page }) => {
    await page.goto('/');

    await page.locator('[data-input="meatCooked"]').fill('0');
    await page.locator('[data-input="quinoaCooked"]').fill('0');
    await page.locator('[data-input="veggieRaw"]').fill('0');

    await expect(page.locator('#result-total')).toHaveText('0');
  });

  test('should ignore an invalid input and recalculate after a valid value', async ({ page }) => {
    await page.goto('/');
    const meat = page.locator('[data-input="meatCooked"]');

    await meat.fill('-5');
    await expect(page.locator('#result-total')).toHaveText(DEFAULT_TOTAL);

    await meat.fill('0');
    await expect(page.locator('#result-total')).toHaveText('46');
  });
});
