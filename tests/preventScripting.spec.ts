import { test, expect } from "@playwright/test";

const fields = ["Full name", "Username", "Email", "Credit card number"];

declare global {
  interface Window {
    __xss?: boolean;
  }
}
const payloads = [
  `<script>window.__xss = true; alert('xss')</script>`,
  `<img src=x onerror="window.__xss = true; alert('xss')">`,
  `"><svg onload="window.__xss = true; alert('xss')">`,
  `javascript:window.__xss = true`,
];

test("code typed into the form inputs is not executed", async ({ page }) => {
  const dialogs: string[] = [];
  page.on("dialog", async (dialog) => {
    dialogs.push(dialog.message());
    await dialog.dismiss();
  });

  await page.goto("http://localhost:3000");
  await page.getByRole("button", { name: "Make a payment" }).click();
  await expect(
    page.getByRole("heading", { name: "Payment", exact: true }),
  ).toBeVisible();

  for (const payload of payloads) {
    for (const label of fields) {
      await page.getByLabel(label).fill(payload);
    }

    // Submitting makes the app re-render the values / validation errors, which is where injected code would run
    await page.getByRole("button", { name: "Proceed" }).click();
    await page.waitForTimeout(300);

    // The input must keep the text as plain text
    for (const label of fields) {
      await expect(page.getByLabel(label)).toHaveValue(payload);
    }

    // No injected elements were created in the DOM
    await expect(
      page.locator('form script, form img[src="x"], form svg[onload]'),
    ).toHaveCount(0);

    // Nothing executed
    expect(dialogs).toEqual([]);
  }
});
