"use client";

import { useState } from "react";
import { processPayment } from "@/app/actions";
import { emptyPayment, type PaymentData, type PaymentErrors, type PaymentField } from "@/lib/payment";

export type Step = "idle" | "form" | "success";

export function usePayment() {
  const [step, setStep] = useState<Step>("idle");
  const [data, setData] = useState<PaymentData>(emptyPayment);
  const [errors, setErrors] = useState<PaymentErrors>({});
  const [loading, setLoading] = useState(false);

  function change(field: PaymentField, value: string) {
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function reset() {
    setData(emptyPayment);
    setErrors({});
    setStep("idle");
  }

  async function submit() {
    setLoading(true);
    const result = await processPayment(data);
    setLoading(false);
    if (result.success) {
      setErrors({});
      setStep("success");
    } else {
      setErrors(result.errors);
    }
  }

  return {
    step,
    data,
    errors,
    loading,
    change,
    submit,
    open: () => setStep("form"),
    cancel: reset,
    back: reset,
  };
}
