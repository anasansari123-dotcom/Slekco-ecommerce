"use client";

import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { QuantitySelector } from "@/components/products/quantity-selector";
import { EmptyState } from "@/components/ui/empty-state";
import { buttonVariants } from "@/components/ui/button";
import { getCartTotals } from "@/lib/cart";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { ShoppingBag } from "lucide-react";

export function CartView() {
  const items = useCartStore((state) => state.items);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clear = useCartStore((state) => state.clear);
  const totals = getCartTotals(items);

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingBag className="size-10" />}
        title="Your cart is waiting for something great."
        description="The edit is ready whenever you are."
        actionHref="/products"
        actionLabel="Explore collection"
      />
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
      <div>
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-muted">{totals.count} items</p>
          <button type="button" className="text-sm underline underline-offset-4" onClick={clear}>
            Clear cart
          </button>
        </div>
        <ul className="space-y-6">
          {items.map((item) => (
            <li key={item.productId} className="flex gap-4 border-b border-border pb-6">
              <Link href={`/products/${item.slug}`} className="relative size-28 shrink-0 overflow-hidden rounded-[12px]">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="112px" />
              </Link>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted">{item.brand}</p>
                <Link href={`/products/${item.slug}`} className="mt-1 block font-medium">
                  {item.name}
                </Link>
                <p className="mt-2 font-semibold">{formatPrice(item.price)}</p>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <QuantitySelector
                    value={item.quantity}
                    max={item.stock}
                    onChange={(value) => setQuantity(item.productId, value)}
                  />
                  <button
                    type="button"
                    className="text-sm text-muted underline"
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
      </div>
      <aside className="h-fit rounded-[16px] border border-border bg-card p-6">
        <h2 className="text-lg font-semibold">Summary</h2>
        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Subtotal</dt>
            <dd>{formatPrice(totals.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Shipping</dt>
            <dd>{totals.shipping === 0 ? "Complimentary" : formatPrice(totals.shipping)}</dd>
          </div>
          {totals.discount > 0 ? (
            <div className="flex justify-between">
              <dt className="text-muted">Discount</dt>
              <dd className="text-accent">−{formatPrice(totals.discount)}</dd>
            </div>
          ) : null}
          <div className="flex justify-between border-t border-border pt-3 text-base font-semibold">
            <dt>Total</dt>
            <dd>{formatPrice(totals.total)}</dd>
          </div>
        </dl>
        {totals.subtotal < FREE_SHIPPING_THRESHOLD ? (
          <p className="mt-4 text-xs text-muted">
            You are {formatPrice(FREE_SHIPPING_THRESHOLD - totals.subtotal)} away from complimentary shipping.
          </p>
        ) : null}
        <Link href="/checkout" className={cn(buttonVariants(), "mt-6 flex w-full")}>
          Proceed to Checkout
        </Link>
      </aside>
    </div>
  );
}
