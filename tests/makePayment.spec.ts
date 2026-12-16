import { test, expect } from '@playwright/test';
import { users } from '../src/lib/users';

test('makePayment', async ({ page }) => {
  const user = users[0];
  const checkoutHeading = page.getByRole('heading', { name: 'Checkout' });
  const paymentButton = page.getByRole('button', { name: 'Make a payment' });
  const paymentHeading = page.getByRole('heading', { name: 'Payment', exact: true });
  const successModal = page.getByRole('dialog', { name: 'Payment successful' });

  // Initial page
  await page.goto('http://localhost:3000');
  await expect(checkoutHeading).toBeVisible();
  await expect(paymentButton).toBeVisible();

  // Open the form
  await paymentButton.click();
  await expect(paymentHeading).toBeVisible();

  // Fill it with a user from the database, so the payment succeeds
  await page.getByLabel('Full name').fill(user.fullName);
  await page.getByLabel('Username').fill(user.username);
  await page.getByLabel('Email').fill(user.email);
  await page.getByLabel('Credit card number').fill(user.cardNumber);
  await page.getByRole('button', { name: 'Proceed' }).click();

  // Success modal
  await expect(successModal).toBeVisible();
  await successModal.getByRole('button', { name: 'Back' }).click();

  // Back to the initial page
  await expect(successModal).toBeHidden();
  await expect(paymentHeading).toBeHidden();
  await expect(checkoutHeading).toBeVisible();
  await expect(paymentButton).toBeVisible();
});
