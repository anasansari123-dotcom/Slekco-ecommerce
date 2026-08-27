"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/types";

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1) => {
        const existing = get().items.find((item) => item.productId === product._id);
        if (existing) {
          const next = Math.min(existing.quantity + quantity, product.stock);
          set({
            items: get().items.map((item) =>
              item.productId === product._id ? { ...item, quantity: next } : item,
            ),
          });
          return;
        }
        set({
          items: [
            ...get().items,
            {
              productId: product._id,
              slug: product.slug,
              name: product.name,
              brand: product.brand,
              image: product.images[0],
              price: product.price,
              originalPrice: product.originalPrice,
              quantity: Math.min(quantity, product.stock),
              stock: product.stock,
            },
          ],
        });
      },
      removeItem: (productId) =>
        set({ items: get().items.filter((item) => item.productId !== productId) }),
      setQuantity: (productId, quantity) => {
        if (quantity < 1) {
          set({ items: get().items.filter((item) => item.productId !== productId) });
          return;
        }
        set({
          items: get().items.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(quantity, item.stock) }
              : item,
          ),
        });
      },
      clear: () => set({ items: [] }),
    }),
    { name: "slekco-cart", skipHydration: true },
  ),
);
