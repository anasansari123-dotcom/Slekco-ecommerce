import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type { Product } from "@/types";

export function PromoBanner({ product }: { product?: Product }) {
  return (
    <section className="py-6 sm:py-10">
      <Reveal y={36}>
        <div className="grid overflow-hidden bg-ink text-background lg:grid-cols-2">
          <div className="relative flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16 lg:py-24">
            <p className="eyebrow text-accent">The everyday edit</p>
            <h2 className="mt-5 max-w-[10ch] font-display text-4xl leading-[0.95] sm:text-6xl">
              Upgrade your <span className="italic text-gradient">everyday.</span>
            </h2>
            <p className="mt-5 max-w-md text-background/70">
              Fewer pieces. Better ones. Curated essentials designed to live with you — not shout at you.
            </p>
            <Link href="/products" className={buttonVariants({ variant: "inverse", size: "lg" }) + " mt-8 w-fit"}>
              Explore collection
            </Link>
          </div>
          <div className="relative min-h-[280px] overflow-hidden lg:min-h-[520px]">
            {product ? (
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="kenburns object-cover opacity-90"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            ) : null}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
