"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { getCartTotals } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { checkoutSchema, type CheckoutInput } from "@/lib/validations";
import { useHydrated } from "@/hooks/use-hydrated";
import { useCartStore } from "@/store/cart-store";

type Confirmation = {
  orderId: string;
  total: number;
  count: number;
};

export function CheckoutForm() {
  const items = useCartStore((state) => state.items);
  const clear = useCartStore((state) => state.clear);
  const totals = getCartTotals(items);
  const router = useRouter();
  const hydrated = useHydrated();
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
  });

  useEffect(() => {
    if (!hydrated || confirmation) return;
    if (items.length === 0) router.replace("/cart");
  }, [hydrated, items.length, confirmation, router]);

  function finish() {
    clear();
    setConfirmation(null);
    router.push("/products");
  }

  if (!hydrated) {
    return <p className="text-sm text-muted">Loading checkout…</p>;
  }

  if (items.length === 0 && !confirmation) {
    return null;
  }

  return (
    <>
      {items.length > 0 && !confirmation ? (
        <form
          className="grid gap-10 lg:grid-cols-[1fr_340px]"
          onSubmit={handleSubmit(async (values) => {
            setError("");
            try {
              const response = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  ...values,
                  items: items.map((item) => ({
                    productId: item.productId,
                    name: item.name,
                    brand: item.brand,
                    image: item.image,
                    price: item.price,
                    quantity: item.quantity,
                  })),
                }),
              });
              const json = await response.json();
              if (!json.success) {
                setError(json.error);
                return;
              }
              setConfirmation({
                orderId: json.data.orderId,
                total: totals.total,
                count: totals.count,
              });
            } catch {
              setError("Unable to place this order.");
            }
          })}
        >
          <div className="space-y-4">
            <Field label="Full name" error={errors.name?.message}>
              <Input {...register("name")} />
            </Field>
            <Field label="Email" error={errors.email?.message}>
              <Input type="email" {...register("email")} />
            </Field>
            <Field label="Address" error={errors.address?.message}>
              <Input {...register("address")} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="City" error={errors.city?.message}>
                <Input {...register("city")} />
              </Field>
              <Field label="Postal code" error={errors.postalCode?.message}>
                <Input {...register("postalCode")} />
              </Field>
            </div>
            {error ? <p className="text-sm text-red-700">{error}</p> : null}
          </div>
          <aside className="h-fit rounded-[16px] border border-border bg-card p-6">
            <h2 className="font-semibold">Order total</h2>
            <p className="mt-4 text-3xl font-semibold">{formatPrice(totals.total)}</p>
            <p className="mt-2 text-sm text-muted">
              {totals.count} items · shipping {totals.shipping === 0 ? "included" : formatPrice(totals.shipping)}
            </p>
            <Button type="submit" className="mt-6 w-full" disabled={isSubmitting}>
              {isSubmitting ? "Placing…" : "Place order"}
            </Button>
          </aside>
        </form>
      ) : null}

      <Dialog
        open={Boolean(confirmation)}
        title="Order confirmed"
        onClose={finish}
        className="max-w-sm overflow-hidden border-0 bg-black p-0"
      >
        <div className="flex flex-col items-center bg-black px-6 py-10 text-center">
          <div className="flex size-36 items-center justify-center rounded-full bg-[#39E75F]">
            <svg viewBox="0 0 64 64" className="size-[4.5rem]" aria-hidden="true">
              <path
                d="M12 34.5 25.5 48 52 16"
                fill="none"
                stroke="#111111"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <p className="mt-8 text-[22px] font-bold uppercase leading-[1.15] tracking-[0.18em] text-[#8A8A8A]">
            Order
            <br />
            Confirmed
          </p>
          {confirmation ? (
            <p className="mt-4 max-w-[220px] truncate text-[11px] tracking-[0.08em] text-white/40">
              {confirmation.orderId}
            </p>
          ) : null}
          <button
            type="button"
            onClick={finish}
            className="mt-8 text-sm font-medium text-white/80 underline underline-offset-4 hover:text-white"
          >
            Continue shopping
          </button>
        </div>
      </Dialog>
    </>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-xs text-red-700">{error}</span> : null}
    </label>
  );
}
