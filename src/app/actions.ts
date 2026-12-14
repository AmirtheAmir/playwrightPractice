"use server";

import { users } from "@/lib/users";
import type { PaymentData, PaymentErrors, PaymentResult } from "@/lib/payment";

const digitsOnly = (text: string) => text.replace(/[\s-]/g, "");

// Checks the submitted data against the user stored in the db
export async function processPayment(data: PaymentData): Promise<PaymentResult> {
  const errors: PaymentErrors = {};
  const fullName = data.fullName.trim();
  const username = data.username.trim().toLowerCase();
  const email = data.email.trim().toLowerCase();
  const card = digitsOnly(data.cardNumber);

  if (!fullName) errors.fullName = "Full name is required.";
  if (!username) errors.username = "Username is required.";
  if (!email) errors.email = "Email is required.";
  if (!card) errors.cardNumber = "Card number is required.";
  if (Object.keys(errors).length > 0) return { success: false, errors };

  const user = users.find((u) => u.username.toLowerCase() === username);
  if (!user) {
    return { success: false, errors: { username: "This username does not exist." } };
  }

  if (user.email.toLowerCase() !== email) {
    errors.email = "This email does not match the username.";
  }
  if (user.cardNumber !== card) {
    errors.cardNumber = "This card number does not match the username.";
  }

  return Object.keys(errors).length > 0 ? { success: false, errors } : { success: true };
}
