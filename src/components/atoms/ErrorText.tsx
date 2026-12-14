import type { ReactNode } from "react";

export default function ErrorText({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="text-sm text-red-500">
      {children}
    </p>
  );
}
