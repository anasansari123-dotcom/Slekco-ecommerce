"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types";

type SavedProduct = Pick<
  Product,
  "_id" | "slug" | "name" | "brand" | "price" | "originalPrice" | "images" | "badge"
>;

interface WishlistState {
  items: SavedProduct[];
  toggle: (product: Product) => void;
  has: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      has: (productId) => get().items.some((item) => item._id === productId),
      toggle: (product) => {
        const exists = get().items.some((item) => item._id === product._id);
        set({
          items: exists
            ? get().items.filter((item) => item._id !== product._id)
            : [
                ...get().items,
                {
                  _id: product._id,
                  slug: product.slug,
                  name: product.name,
                  brand: product.brand,
                  price: product.price,
                  originalPrice: product.originalPrice,
                  images: product.images,
                  badge: product.badge,
                },
              ],
        });
      },
    }),
    { name: "slekco-wishlist", skipHydration: true },
  ),
);
