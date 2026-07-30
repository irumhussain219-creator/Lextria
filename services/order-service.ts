import type { Order, OrderItem, Address, PaymentMethod, OrderStatus } from "@/types/order";
import type { CartLineWithProduct } from "@/hooks/use-cart";
import { SITE_CONFIG } from "@/constants/site";

function generateOrderNumber(): string {
  const random = Math.floor(100000 + Math.random() * 900000);
  return `LX-${random}`;
}

interface CreateOrderInput {
  email: string;
  lines: CartLineWithProduct[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: PaymentMethod;
}

export function createOrder(input: CreateOrderInput): Order {
  const now = new Date();
  const estimatedDelivery = new Date(now);
  estimatedDelivery.setDate(estimatedDelivery.getDate() + SITE_CONFIG.shipping.estimateDaysMax);

  const items: OrderItem[] = input.lines.map((line) => ({
    productId: line.product.id,
    name: line.product.name,
    image: line.product.images[0],
    price: line.product.price,
    quantity: line.quantity,
  }));

  return {
    id: crypto.randomUUID(),
    orderNumber: generateOrderNumber(),
    email: input.email,
    items,
    subtotal: input.subtotal,
    shipping: input.shipping,
    tax: input.tax,
    discount: input.discount,
    total: input.total,
    shippingAddress: input.shippingAddress,
    billingAddress: input.billingAddress,
    paymentMethod: input.paymentMethod,
    status: "confirmed",
    tracking: [
      { status: "processing", timestamp: now.toISOString(), note: "Order received and payment confirmed." },
      { status: "confirmed", timestamp: now.toISOString(), note: "Order confirmed and being prepared for shipment." },
    ],
    createdAt: now.toISOString(),
    estimatedDelivery: estimatedDelivery.toISOString(),
  };
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  processing: "Processing",
  confirmed: "Confirmed",
  shipped: "Shipped",
  "out-for-delivery": "Out for Delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};
