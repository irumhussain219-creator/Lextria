"use client";

import { useFormContext } from "react-hook-form";
import { TextField } from "@/components/forms/text-field";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { US_STATES } from "@/constants/us-states";
import type { CheckoutValues } from "@/lib/validations/checkout";

export function ShippingStep() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<CheckoutValues>();

  const state = watch("shippingState");

  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-heading text-xl font-semibold text-foreground">Shipping Address</h2>
      <TextField label="Email" registration={register("shippingEmail")} error={errors.shippingEmail} type="email" />
      <TextField label="Full Name" registration={register("shippingFullName")} error={errors.shippingFullName} />
      <TextField label="Address Line 1" registration={register("shippingLine1")} error={errors.shippingLine1} />
      <TextField
        label="Address Line 2 (optional)"
        registration={register("shippingLine2")}
        error={errors.shippingLine2}
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <TextField label="City" registration={register("shippingCity")} error={errors.shippingCity} />
        <Field>
          <FieldLabel htmlFor="shippingState">State</FieldLabel>
          <Select value={state} onValueChange={(value) => value && setValue("shippingState", value, { shouldValidate: true })}>
            <SelectTrigger id="shippingState" className="w-full">
              <SelectValue placeholder="Select">
                {(value: string | null) => US_STATES.find((s) => s.value === value)?.label ?? "Select"}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {US_STATES.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError errors={errors.shippingState ? [errors.shippingState] : undefined} />
        </Field>
        <TextField label="ZIP Code" registration={register("shippingZip")} error={errors.shippingZip} />
      </div>
      <TextField label="Phone" registration={register("shippingPhone")} error={errors.shippingPhone} type="tel" />
      <Field>
        <FieldLabel>Country</FieldLabel>
        <Input value="United States" disabled />
      </Field>
    </div>
  );
}
