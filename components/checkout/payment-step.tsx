"use client";

import { useFormContext } from "react-hook-form";
import { CreditCard, Wallet, Smartphone } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { TextField } from "@/components/forms/text-field";
import type { CheckoutValues } from "@/lib/validations/checkout";

const PAYMENT_OPTIONS = [
  { value: "credit-card", label: "Credit / Debit Card", icon: CreditCard },
  { value: "paypal", label: "PayPal", icon: Wallet },
  { value: "apple-pay", label: "Apple Pay", icon: Smartphone },
] as const;

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 19)
    .replace(/(\d{4})(?=\d)/g, "$1 ");
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function PaymentStep() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<CheckoutValues>();

  const paymentMethod = watch("paymentMethod");
  const cardNumberField = register("cardNumber");
  const expiryField = register("cardExpiry");

  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-heading text-xl font-semibold text-foreground">Payment Method</h2>

      <RadioGroup
        value={paymentMethod}
        onValueChange={(value) => value && setValue("paymentMethod", value as CheckoutValues["paymentMethod"], { shouldValidate: true })}
        className="grid gap-3 sm:grid-cols-3"
      >
        {PAYMENT_OPTIONS.map(({ value, label, icon: Icon }) => (
          <Label
            key={value}
            className={
              "flex items-center gap-2.5 rounded-xl border border-border p-4 font-normal transition-colors has-data-checked:border-primary has-data-checked:bg-primary/5"
            }
          >
            <RadioGroupItem value={value} />
            <Icon className="size-4 text-primary" />
            {label}
          </Label>
        ))}
      </RadioGroup>

      {paymentMethod === "credit-card" && (
        <div className="flex flex-col gap-4 border-t border-border pt-4">
          <TextField label="Cardholder Name" registration={register("cardholderName")} error={errors.cardholderName} />
          <TextField
            label="Card Number"
            registration={{
              ...cardNumberField,
              onChange: (e) => {
                e.target.value = formatCardNumber(e.target.value);
                return cardNumberField.onChange(e);
              },
            }}
            error={errors.cardNumber}
            placeholder="1234 5678 9012 3456"
          />
          <div className="grid grid-cols-2 gap-4">
            <TextField
              label="Expiry (MM/YY)"
              registration={{
                ...expiryField,
                onChange: (e) => {
                  e.target.value = formatExpiry(e.target.value);
                  return expiryField.onChange(e);
                },
              }}
              error={errors.cardExpiry}
              placeholder="MM/YY"
            />
            <TextField label="CVV" registration={register("cardCvv")} error={errors.cardCvv} placeholder="123" />
          </div>
        </div>
      )}

      {paymentMethod === "paypal" && (
        <p className="rounded-xl bg-muted p-4 text-sm text-muted-foreground">
          You&apos;ll be redirected to PayPal to complete your payment after placing your order.
        </p>
      )}

      {paymentMethod === "apple-pay" && (
        <p className="rounded-xl bg-muted p-4 text-sm text-muted-foreground">
          Apple Pay will open a secure payment sheet to confirm your purchase after placing your order.
        </p>
      )}
    </div>
  );
}
