import type { InputHTMLAttributes } from "react";

export default function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`min-w-0 flex-1 rounded-xl border-2 px-3 py-2 ${
        props["aria-invalid"] ? "border-red-500" : "border-gray-300 dark:border-gray-700"
      }`}
    />
  );
}
