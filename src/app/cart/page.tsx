import { CartView } from "@/components/cart/cart-view";
import { Container } from "@/components/ui/container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your Slekco bag before checkout.",
};

export default function CartPage() {
  return (
    <Container className="py-10 sm:py-14">
      <p className="eyebrow">Bag</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Your cart</h1>
      <div className="mt-10">
        <CartView />
      </div>
    </Container>
  );
}
