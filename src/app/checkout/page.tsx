import { CheckoutForm } from "@/components/cart/checkout-form";
import { Container } from "@/components/ui/container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your Slekco order.",
};

export default function CheckoutPage() {
  return (
    <Container className="py-10 sm:py-14">
      <p className="eyebrow">Checkout</p>
      <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Delivery details</h1>
      <div className="mt-10">
        <CheckoutForm />
      </div>
    </Container>
  );
}
