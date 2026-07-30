import type { UseFormRegisterReturn } from "react-hook-form";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

interface TextFieldProps {
  label: string;
  registration: UseFormRegisterReturn;
  error?: { message?: string };
  placeholder?: string;
  type?: string;
  className?: string;
}

export function TextField({ label, registration, error, placeholder, type = "text", className }: TextFieldProps) {
  return (
    <Field className={className}>
      <FieldLabel htmlFor={registration.name}>{label}</FieldLabel>
      <Input id={registration.name} type={type} placeholder={placeholder} aria-invalid={!!error} {...registration} />
      <FieldError errors={error ? [error] : undefined} />
    </Field>
  );
}
