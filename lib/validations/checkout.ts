import { z } from "zod";

const zipRegex = /^\d{5}(-\d{4})?$/;
const phoneRegex = /^[\d\s()+-]{7,20}$/;

const addressFields = {
  fullName: z.string().min(2, "Full name is required"),
  line1: z.string().min(3, "Street address is required"),
  line2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(2, "State is required"),
  zip: z.string().regex(zipRegex, "Enter a valid ZIP code"),
  phone: z.string().regex(phoneRegex, "Enter a valid phone number"),
};

export const checkoutSchema = z
  .object({
    shippingEmail: z.string().min(1, "Email is required").email("Enter a valid email address"),
    shippingFullName: addressFields.fullName,
    shippingLine1: addressFields.line1,
    shippingLine2: addressFields.line2,
    shippingCity: addressFields.city,
    shippingState: addressFields.state,
    shippingZip: addressFields.zip,
    shippingPhone: addressFields.phone,

    billingSameAsShipping: z.boolean(),
    billingFullName: z.string().optional(),
    billingLine1: z.string().optional(),
    billingLine2: z.string().optional(),
    billingCity: z.string().optional(),
    billingState: z.string().optional(),
    billingZip: z.string().optional(),
    billingPhone: z.string().optional(),

    paymentMethod: z.enum(["credit-card", "paypal", "apple-pay"]),
    cardholderName: z.string().optional(),
    cardNumber: z.string().optional(),
    cardExpiry: z.string().optional(),
    cardCvv: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (!data.billingSameAsShipping) {
      if (!data.billingFullName || data.billingFullName.length < 2) {
        ctx.addIssue({ code: "custom", message: "Full name is required", path: ["billingFullName"] });
      }
      if (!data.billingLine1 || data.billingLine1.length < 3) {
        ctx.addIssue({ code: "custom", message: "Street address is required", path: ["billingLine1"] });
      }
      if (!data.billingCity) {
        ctx.addIssue({ code: "custom", message: "City is required", path: ["billingCity"] });
      }
      if (!data.billingState || data.billingState.length < 2) {
        ctx.addIssue({ code: "custom", message: "State is required", path: ["billingState"] });
      }
      if (!data.billingZip || !zipRegex.test(data.billingZip)) {
        ctx.addIssue({ code: "custom", message: "Enter a valid ZIP code", path: ["billingZip"] });
      }
      if (!data.billingPhone || !phoneRegex.test(data.billingPhone)) {
        ctx.addIssue({ code: "custom", message: "Enter a valid phone number", path: ["billingPhone"] });
      }
    }

    if (data.paymentMethod === "credit-card") {
      if (!data.cardholderName || data.cardholderName.length < 2) {
        ctx.addIssue({ code: "custom", message: "Cardholder name is required", path: ["cardholderName"] });
      }
      const digitsOnly = (data.cardNumber ?? "").replace(/\s+/g, "");
      if (!/^\d{13,19}$/.test(digitsOnly)) {
        ctx.addIssue({ code: "custom", message: "Enter a valid card number", path: ["cardNumber"] });
      }
      if (!data.cardExpiry || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(data.cardExpiry)) {
        ctx.addIssue({ code: "custom", message: "Use MM/YY format", path: ["cardExpiry"] });
      } else {
        const [month, year] = data.cardExpiry.split("/").map(Number);
        const expiry = new Date(2000 + year, month);
        if (expiry < new Date()) {
          ctx.addIssue({ code: "custom", message: "Card has expired", path: ["cardExpiry"] });
        }
      }
      if (!data.cardCvv || !/^\d{3,4}$/.test(data.cardCvv)) {
        ctx.addIssue({ code: "custom", message: "Enter a valid CVV", path: ["cardCvv"] });
      }
    }
  });

export type CheckoutValues = z.infer<typeof checkoutSchema>;

export const STEP_FIELDS: Record<number, (keyof CheckoutValues)[]> = {
  0: [
    "shippingEmail",
    "shippingFullName",
    "shippingLine1",
    "shippingCity",
    "shippingState",
    "shippingZip",
    "shippingPhone",
  ],
  1: [
    "billingSameAsShipping",
    "billingFullName",
    "billingLine1",
    "billingCity",
    "billingState",
    "billingZip",
    "billingPhone",
  ],
  2: ["paymentMethod", "cardholderName", "cardNumber", "cardExpiry", "cardCvv"],
  3: [],
};
