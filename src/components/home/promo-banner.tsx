import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { Product } from "@/types";

export function PromoBanner({ product }: { product?: Product }) {
  return (
    <section className="py-10 sm:py-16">
      <Container>
        <div className="grid overflow-hidden rounded-[22px] bg-foreground text-background lg:grid-cols-2">
          <div className="flex flex-col justify-center px-8 py-12 sm:px-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-background/55">
              The everyday edit
            </p>
            <h2 className="mt-4 max-w-[12ch] text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              Upgrade Your Everyday
            </h2>
            <p className="mt-4 max-w-md text-background/70">
              Curated essentials designed for modern living — fewer pieces, better ones.
            </p>
            <Link href="/products" className={buttonVariants({ variant: "inverse", size: "lg" }) + " mt-8 w-fit"}>
              Explore Collection
            </Link>
          </div>
          <div className="relative min-h-[320px]">
            {product ? (
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
