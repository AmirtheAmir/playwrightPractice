# Playwright Practice

A Next.js payment checkout app with a form validated against an internal user store, covered by end-to-end Playwright tests.

## Overview

The project simulates a checkout flow where a payment is accepted only if the submitted details match a known user. It serves as a test target for practicing end-to-end testing with Playwright.

Users open a payment form, enter their full name, username, email and card number, and submit it. A server action checks the data against the stored users and returns either field-level errors or a success confirmation.

## Key Features

- **Checkout Flow:** A landing view with a "Make a payment" button that opens the payment form and returns to the start on cancel or completion.
- **Payment Form:** Inputs for full name, username, email and credit card number, with a loading state while the payment is processed.
- **Server-Side Validation:** A server action checks for required fields and verifies that the email and card number match the given username.
- **Inline Error Feedback:** Field-level error messages are displayed per input and cleared when the user edits that field.
- **Success Confirmation:** A modal dialog confirms a successful payment and lets the user go back to the start.
- **End-to-End Tests:** Playwright specs cover the home page, a successful payment, a failed payment and the handling of script input in the form fields.

## Tech Stack

- **Core:** Next.js, React, TypeScript
- **Styling:** Tailwind CSS
- **Testing:** Playwright
- **Tooling:** ESLint, React Compiler, GitHub Actions

## Technical Highlights

- **Server Actions:** Payment validation runs in a Next.js server action, keeping the user data on the server and returning a typed result of success or per-field errors.
- **Atomic Component Structure:** UI is organized into atoms, molecules and organisms, with payment state and submission logic isolated in a `usePayment` hook.
- **Input Safety Testing:** A Playwright test types script, `img onerror` and `svg onload` payloads into every field and verifies that no code executes, no alert fires and no elements are injected.

## Getting Started

### Clone Repository

```bash
git clone https://github.com/AmirtheAmir/playwrightPractice.git
```

### Install Dependencies

```bash
npm install
```
