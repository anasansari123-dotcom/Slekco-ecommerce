import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;

  return (
    <Container className="py-20 text-center">
      <p className="eyebrow">Confirmed</p>
      <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Order received.</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">
        Payment is not processed in this assessment. Your order reference is ready for the warehouse mock.
      </p>
      {order ? <p className="mt-4 text-sm font-medium">Reference {order}</p> : null}
      <Link href="/products" className={cn(buttonVariants(), "mt-8 inline-flex")}>
        Continue shopping
      </Link>
    </Container>
  );
}
