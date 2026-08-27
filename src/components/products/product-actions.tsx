"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/components/products/quantity-selector";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@/types";

export function ProductActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const router = useRouter();
  const outOfStock = product.stock < 1;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <QuantitySelector value={quantity} max={Math.max(1, product.stock)} onChange={setQuantity} />
        <p className="text-sm text-muted">
          {outOfStock ? "Currently unavailable" : `${product.stock} in stock`}
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          className="flex-1"
          disabled={outOfStock}
          onClick={() => {
            addItem(product, quantity);
            toast.success("Added to cart");
          }}
        >
          Add to cart
        </Button>
        <Button
          variant="outline"
          className="flex-1"
          disabled={outOfStock}
          onClick={() => {
            addItem(product, quantity);
            router.push("/checkout");
          }}
        >
          Buy now
        </Button>
      </div>
    </div>
  );
}
