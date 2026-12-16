import { test, expect } from '@playwright/test';

test('home page shows Checkout title and Make a payment button', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Make a payment' })).toBeVisible();

});
