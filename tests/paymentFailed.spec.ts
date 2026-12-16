import { test, expect } from '@playwright/test';
import { users } from '../src/lib/users';

test('paymentFailed', async ({ page }) => {
  const user = users[0];
  const wrongCardNumber = '1234567812345678';

  await page.goto('http://localhost:3000');
  await page.getByRole('button', { name: 'Make a payment' }).click();

  // Everything is correct except the card number
  await page.getByLabel('Full name').fill(user.fullName);
  await page.getByLabel('Username').fill(user.username);
  await page.getByLabel('Email').fill(user.email);
  await page.getByLabel('Credit card number').fill(wrongCardNumber);
  await page.getByRole('button', { name: 'Proceed' }).click();

  // The error shows, the form stays open and there is no success modal
  await expect(page.getByText('This card number does not match the username.')).toBeVisible();
  await expect(page.getByLabel('Credit card number')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByRole('heading', { name: 'Payment', exact: true })).toBeVisible();
  await expect(page.getByRole('dialog', { name: 'Payment successful' })).toBeHidden();
});
