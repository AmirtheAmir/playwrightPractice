import type { InputHTMLAttributes } from "react";
import Input from "../atoms/Input";
import ErrorText from "../atoms/ErrorText";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> & {
  label: string;
  name: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

export default function FormField({ label, name, value, error, onChange, ...rest }: Props) {
  const errorId = `${name}-error`;
  return (
    <div className="flex w-full flex-col gap-1">
      <label htmlFor={name} className="font-medium">
        {label}
      </label>
      <Input
        {...rest}
        id={name}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error && <ErrorText id={errorId}>{error}</ErrorText>}
    </div>
  );
}
