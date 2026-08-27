import { Container } from "@/components/ui/container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account",
  description: "Slekco guest shopping — full accounts are not part of this assessment.",
};

export default function AccountPage() {
  return (
    <Container className="py-14">
      <p className="eyebrow">Account</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Shop as a guest.</h1>
      <p className="mt-4 max-w-xl text-muted">
        Full authentication is intentionally omitted from this assessment. Your cart and wishlist persist in this
        browser. Checkout records a guest order without a payment gateway.
      </p>
    </Container>
  );
}
