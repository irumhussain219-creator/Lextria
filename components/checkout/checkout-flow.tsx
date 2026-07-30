"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CheckoutStepper } from "@/components/checkout/checkout-stepper";
import { ShippingStep } from "@/components/checkout/shipping-step";
import { BillingStep } from "@/components/checkout/billing-step";
import { PaymentStep } from "@/components/checkout/payment-step";
import { ReviewStep } from "@/components/checkout/review-step";
import { CheckoutSummary } from "@/components/checkout/checkout-summary";
import { useCart } from "@/hooks/use-cart";
import { useStoreHydrated } from "@/hooks/use-store-hydrated";
import { useOrderStore } from "@/store/order-store";
import { useCartStore } from "@/store/cart-store";
import { createOrder } from "@/services/order-service";
import { checkoutSchema, STEP_FIELDS, type CheckoutValues } from "@/lib/validations/checkout";
import type { Address } from "@/types/order";

const STEP_COMPONENTS = [ShippingStep, BillingStep, PaymentStep];

export function CheckoutFlow() {
  const router = useRouter();
  const cart = useCart();
  const saveOrder = useOrderStore((state) => state.saveOrder);
  const hasHydrated = useStoreHydrated(useCartStore.persist);
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const methods = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      shippingEmail: "",
      shippingFullName: "",
      shippingLine1: "",
      shippingLine2: "",
      shippingCity: "",
      shippingState: "",
      shippingZip: "",
      shippingPhone: "",
      billingSameAsShipping: true,
      billingFullName: "",
      billingLine1: "",
      billingLine2: "",
      billingCity: "",
      billingState: "",
      billingZip: "",
      billingPhone: "",
      paymentMethod: "credit-card",
      cardholderName: "",
      cardNumber: "",
      cardExpiry: "",
      cardCvv: "",
    },
    mode: "onBlur",
  });

  useEffect(() => {
    if (hasHydrated && cart.itemCount === 0 && !submitting) {
      router.replace("/cart");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasHydrated, cart.itemCount]);

  async function handleNext() {
    const isValid = await methods.trigger(STEP_FIELDS[step]);
    if (isValid) setStep((s) => Math.min(s + 1, 3));
  }

  function handleBack() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function handlePlaceOrder() {
    const isValid = await methods.trigger();
    if (!isValid) {
      toast.error("Please check the highlighted fields.");
      return;
    }
    setSubmitting(true);
    const values = methods.getValues();

    const shippingAddress: Address = {
      fullName: values.shippingFullName,
      line1: values.shippingLine1,
      line2: values.shippingLine2,
      city: values.shippingCity,
      state: values.shippingState,
      zip: values.shippingZip,
      country: "United States",
      phone: values.shippingPhone,
    };

    const billingAddress: Address = values.billingSameAsShipping
      ? shippingAddress
      : {
          fullName: values.billingFullName ?? "",
          line1: values.billingLine1 ?? "",
          line2: values.billingLine2,
          city: values.billingCity ?? "",
          state: values.billingState ?? "",
          zip: values.billingZip ?? "",
          country: "United States",
          phone: values.billingPhone ?? "",
        };

    const order = createOrder({
      email: values.shippingEmail,
      lines: cart.lines,
      subtotal: cart.subtotal,
      discount: cart.discount,
      shipping: cart.shipping,
      tax: cart.tax,
      total: cart.total,
      shippingAddress,
      billingAddress,
      paymentMethod: {
        type: values.paymentMethod,
        cardholderName: values.paymentMethod === "credit-card" ? values.cardholderName : undefined,
        last4:
          values.paymentMethod === "credit-card" && values.cardNumber
            ? values.cardNumber.replace(/\s+/g, "").slice(-4)
            : undefined,
      },
    });

    saveOrder(order);
    cart.clear();
    router.push(`/order-success?order=${order.orderNumber}`);
  }

  if (!hasHydrated || cart.itemCount === 0) return null;

  const StepComponent = STEP_COMPONENTS[step];

  return (
    <FormProvider {...methods}>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-6">
          <CheckoutStepper currentStep={step} />

          <div className="rounded-2xl border border-border bg-card p-6">
            {step < 3 ? <StepComponent /> : <ReviewStep lines={cart.lines} />}
          </div>

          <div className="flex items-center justify-between">
            {step > 0 ? (
              <Button type="button" variant="outline" onClick={handleBack} className="gap-1.5">
                <ArrowLeft className="size-4" />
                Back
              </Button>
            ) : (
              <Button type="button" variant="outline" nativeButton={false} render={<Link href="/cart" />} className="gap-1.5">
                <ArrowLeft className="size-4" />
                Back to Cart
              </Button>
            )}

            {step < 3 ? (
              <Button type="button" onClick={handleNext} className="gap-1.5">
                Continue
                <ArrowRight className="size-4" />
              </Button>
            ) : (
              <Button type="button" onClick={handlePlaceOrder} disabled={submitting} className="gap-1.5">
                <Lock className="size-4" />
                {submitting ? "Placing Order..." : "Place Order"}
              </Button>
            )}
          </div>
        </div>

        <div>
          <CheckoutSummary cart={cart} />
        </div>
      </div>
    </FormProvider>
  );
}
