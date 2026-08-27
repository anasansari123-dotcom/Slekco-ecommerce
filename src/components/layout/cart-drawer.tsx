"use client";

import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { Sheet } from "@/components/ui/sheet";
import { buttonVariants } from "@/components/ui/button";
import { QuantitySelector } from "@/components/products/quantity-selector";
import { getCartTotals } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const items = useCartStore((state) => state.items);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const totals = getCartTotals(items);

  return (
    <Sheet open={open} onClose={onClose} title="Shopping cart">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="text-lg font-semibold">Cart</h2>
        <button type="button" onClick={onClose} className="text-sm text-muted">
          Close
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-5 py-5">
        {items.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-xl font-semibold">Your cart is waiting for something great.</p>
            <p className="mt-2 text-sm text-muted">Explore the collection and add a first piece.</p>
            <Link href="/products" onClick={onClose} className={cn(buttonVariants(), "mt-6 inline-flex")}>
              Start shopping
            </Link>
          </div>
        ) : (
          <ul className="space-y-5">
            {items.map((item) => (
              <li key={item.productId} className="flex gap-4">
                <Link href={`/products/${item.slug}`} onClick={onClose} className="relative size-20 shrink-0 overflow-hidden rounded-[10px] bg-card">
                  <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
                </Link>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-muted">{item.brand}</p>
                  <Link href={`/products/${item.slug}`} onClick={onClose} className="block truncate text-sm font-medium">
                    {item.name}
                  </Link>
                  <p className="mt-1 text-sm font-semibold">{formatPrice(item.price)}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <QuantitySelector
                      value={item.quantity}
                      max={item.stock}
                      onChange={(value) => setQuantity(item.productId, value)}
                    />
                    <button
                      type="button"
                      className="text-xs text-muted underline underline-offset-2"
                      onClick={() => {
                        removeItem(item.productId);
                        toast("Removed from cart");
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      {items.length > 0 ? (
        <div className="border-t border-border px-5 py-4">
          <div className="mb-4 flex justify-between text-sm">
            <span className="text-muted">Subtotal</span>
            <span className="font-semibold">{formatPrice(totals.subtotal)}</span>
          </div>
          <div className="grid gap-2">
            <Link href="/cart" onClick={onClose} className={cn(buttonVariants({ variant: "outline" }), "w-full")}>
              View cart
            </Link>
            <Link href="/checkout" onClick={onClose} className={cn(buttonVariants(), "w-full")}>
              Checkout
            </Link>
          </div>
        </div>
      ) : null}
    </Sheet>
  );
}
