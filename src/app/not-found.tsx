import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">This page is not in the catalog.</h1>
      <p className="mt-3 text-muted">The link may be old, or the product has left the edit.</p>
      <Link href="/products" className={cn(buttonVariants(), "mt-8 inline-flex")}>
        Back to shop
      </Link>
    </Container>
  );
}
