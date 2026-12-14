import Heading from "../atoms/Heading";
import Button from "../atoms/Button";

export default function SuccessModal({ onBack }: { onBack: () => void }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="success-title"
        className="flex w-full max-w-sm flex-col items-center gap-4 rounded-xl border-2 border-gray-300 bg-background p-6 text-center dark:border-gray-700"
      >
        <div id="success-title">
          <Heading>Payment successful</Heading>
        </div>
        <p>Your payment was processed successfully.</p>
        <Button onClick={onBack}>Back</Button>
      </div>
    </div>
  );
}
