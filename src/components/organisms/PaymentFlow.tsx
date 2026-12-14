"use client";

import Heading from "../atoms/Heading";
import Button from "../atoms/Button";
import PaymentForm from "./PaymentForm";
import SuccessModal from "./SuccessModal";
import { usePayment } from "@/hooks/usePayment";

export default function PaymentFlow() {
  const { step, data, errors, loading, change, submit, open, cancel, back } = usePayment();

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      {step === "form" ? (
        <PaymentForm
          data={data}
          errors={errors}
          loading={loading}
          onChange={change}
          onCancel={cancel}
          onProceed={submit}
        />
      ) : (
        <>
          <Heading>Checkout</Heading>
          <Button onClick={open}>Make a payment</Button>
        </>
      )}
      {step === "success" && <SuccessModal onBack={back} />}
    </div>
  );
}
