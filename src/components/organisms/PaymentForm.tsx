import FormField from "../molecules/FormField";
import ButtonGroup from "../molecules/ButtonGroup";
import Button from "../atoms/Button";
import Heading from "../atoms/Heading";
import type { PaymentData, PaymentErrors, PaymentField } from "@/lib/payment";

type Props = {
  data: PaymentData;
  errors: PaymentErrors;
  loading: boolean;
  onChange: (field: PaymentField, value: string) => void;
  onCancel: () => void;
  onProceed: () => void;
};

export default function PaymentForm({ data, errors, loading, onChange, onCancel, onProceed }: Props) {
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onProceed();
      }}
      className="flex w-full flex-col gap-4 rounded-xl border-2 border-gray-300 p-4 dark:border-gray-700"
    >
      <div className="text-center">
        <Heading>Payment</Heading>
      </div>
      <FormField label="Full name" name="fullName" value={data.fullName} error={errors.fullName} autoComplete="off" onChange={(v) => onChange("fullName", v)} />
      <FormField label="Username" name="username" value={data.username} error={errors.username} autoComplete="off" onChange={(v) => onChange("username", v)} />
      <FormField label="Email" name="email" type="email" value={data.email} error={errors.email} autoComplete="off" onChange={(v) => onChange("email", v)} />
      <FormField label="Credit card number" name="cardNumber" inputMode="numeric" value={data.cardNumber} error={errors.cardNumber} autoComplete="off" onChange={(v) => onChange("cardNumber", v)} />
      <ButtonGroup>
        <Button type="button" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Processing..." : "Proceed"}
        </Button>
      </ButtonGroup>
    </form>
  );
}
