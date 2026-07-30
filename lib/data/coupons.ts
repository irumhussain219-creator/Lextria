import type { Coupon } from "@/types/coupon";

export const COUPONS: Coupon[] = [
  { code: "WELCOME10", description: "10% off your first order", discountType: "percentage", discountValue: 10 },
  { code: "SAVE20", description: "$20 off orders over $100", discountType: "fixed", discountValue: 20, minSubtotal: 100 },
  { code: "FREESHIP", description: "Free standard shipping", discountType: "fixed", discountValue: 5.99 },
];

export function findCoupon(code: string): Coupon | undefined {
  return COUPONS.find((coupon) => coupon.code.toLowerCase() === code.trim().toLowerCase());
}
