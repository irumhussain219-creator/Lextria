import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Order } from "@/types/order";

interface OrderState {
  orders: Record<string, Order>;
  lastOrderNumber: string | null;
  saveOrder: (order: Order) => void;
  getOrder: (orderNumber: string) => Order | undefined;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: {},
      lastOrderNumber: null,
      saveOrder: (order) =>
        set((state) => ({
          orders: { ...state.orders, [order.orderNumber]: order },
          lastOrderNumber: order.orderNumber,
        })),
      getOrder: (orderNumber) => get().orders[orderNumber.trim().toUpperCase()],
    }),
    { name: "lextria-orders", skipHydration: true }
  )
);
