import type { ButtonHTMLAttributes } from "react";

export default function Button(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className="rounded-xl border-2 border-gray-300 bg-background px-4 py-2 text-foreground hover:bg-foreground hover:text-background disabled:opacity-50 dark:border-gray-700"
    />
  );
}
