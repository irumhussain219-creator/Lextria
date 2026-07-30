"use client";

import { useFormContext } from "react-hook-form";
import { TextField } from "@/components/forms/text-field";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { US_STATES } from "@/constants/us-states";
import type { CheckoutValues } from "@/lib/validations/checkout";

export function BillingStep() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<CheckoutValues>();

  const sameAsShipping = watch("billingSameAsShipping");
  const state = watch("billingState");

  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-heading text-xl font-semibold text-foreground">Billing Address</h2>

      <Label className="flex items-center gap-2 font-normal">
        <Checkbox
          checked={sameAsShipping}
          onCheckedChange={(checked) => setValue("billingSameAsShipping", !!checked, { shouldValidate: true })}
        />
        Same as shipping address
      </Label>

      {!sameAsShipping && (
        <div className="flex flex-col gap-4 border-t border-border pt-4">
          <TextField label="Full Name" registration={register("billingFullName")} error={errors.billingFullName} />
          <TextField label="Address Line 1" registration={register("billingLine1")} error={errors.billingLine1} />
          <TextField
            label="Address Line 2 (optional)"
            registration={register("billingLine2")}
            error={errors.billingLine2}
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <TextField label="City" registration={register("billingCity")} error={errors.billingCity} />
            <Field>
              <FieldLabel htmlFor="billingState">State</FieldLabel>
              <Select
                value={state}
                onValueChange={(value) => value && setValue("billingState", value, { shouldValidate: true })}
              >
                <SelectTrigger id="billingState" className="w-full">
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
              <FieldError errors={errors.billingState ? [errors.billingState] : undefined} />
            </Field>
            <TextField label="ZIP Code" registration={register("billingZip")} error={errors.billingZip} />
          </div>
          <TextField label="Phone" registration={register("billingPhone")} error={errors.billingPhone} type="tel" />
        </div>
      )}
    </div>
  );
}
