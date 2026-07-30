import { findCoupon } from "@/lib/data/coupons";

export interface CouponResult {
  valid: boolean;
  message: string;
  discountAmount: number;
  code?: string;
}

export function applyCoupon(code: string, subtotal: number): CouponResult {
  const coupon = findCoupon(code);
  if (!coupon) {
    return { valid: false, message: "This promo code isn't valid.", discountAmount: 0 };
  }
  if (coupon.minSubtotal && subtotal < coupon.minSubtotal) {
    return {
      valid: false,
      message: `Spend $${coupon.minSubtotal.toFixed(2)} or more to use this code.`,
      discountAmount: 0,
    };
  }
  const discountAmount =
    coupon.discountType === "percentage" ? Math.round(subtotal * (coupon.discountValue / 100) * 100) / 100 : coupon.discountValue;

  return {
    valid: true,
    message: coupon.description,
    discountAmount: Math.min(discountAmount, subtotal),
    code: coupon.code,
  };
}
