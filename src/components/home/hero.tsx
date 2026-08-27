"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

export function Hero({ products }: { products: Product[] }) {
  const reduce = useReducedMotion();
  const [primary, featured, polaroid] = products;
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative overflow-hidden">
      <div className="texture absolute inset-0 opacity-70" />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-8%] top-8 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(75,91,255,0.12),transparent_70%)]"
      />

      <div className="relative mx-auto grid max-w-[1280px] content-start items-start gap-8 px-5 py-8 sm:gap-12 sm:px-8 sm:py-12 lg:min-h-[calc(100vh-120px)] lg:grid-cols-[1.02fr_0.98fr] lg:content-center lg:items-center lg:py-16">
        <div>
          <motion.div className="flex items-center gap-3" {...fade(0)}>
            <span className="h-6 w-[3px] rounded-full bg-gradient-to-b from-[#2E8BFF] to-[#7B2FFF]" />
            <p className="eyebrow">The Slekco Edit · 2026</p>
          </motion.div>

          <motion.h1
            className="mt-5 max-w-[13ch] text-5xl font-semibold leading-[0.94] tracking-tight sm:text-6xl lg:text-7xl"
            {...fade(0.08)}
          >
            Everything Worth Having.
            <span className="block text-muted">In One Place.</span>
          </motion.h1>

          <motion.p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg" {...fade(0.16)}>
            Explore thoughtfully selected products from brands you&apos;ll love — objects with restraint, not noise.
          </motion.p>

          <motion.div className="mt-8 flex flex-wrap gap-3" {...fade(0.22)}>
            <Link href="/products" className={buttonVariants({ size: "lg" })}>
              Explore Collection
            </Link>
            <Link href="/products?sort=newest" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Shop New Arrivals
            </Link>
          </motion.div>
        </div>

        <motion.div className="relative h-[340px] sm:h-[600px] lg:h-[640px]" {...fade(0.1)}>
          <div className="absolute right-0 top-10 hidden h-[76%] w-[70%] rounded-[28px] bg-foreground sm:block" />

          {primary ? (
            <Link
              href={`/products/${primary.slug}`}
              className="group absolute left-0 top-0 z-10 h-[74%] w-[80%] overflow-hidden rounded-[24px] border border-border bg-card shadow-[var(--shadow)] sm:w-[76%]"
            >
              <span className="relative block h-full w-full">
                <Image
                  src={primary.images[0]}
                  alt={primary.name}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 90vw, 42vw"
                />
              </span>
            </Link>
          ) : null}

          {featured ? (
            <Link
              href={`/products/${featured.slug}`}
              className="group absolute bottom-2 right-0 z-20 w-[48%] overflow-hidden rounded-[18px] border border-border bg-card shadow-[0_18px_40px_-24px_rgb(20_20_19/0.55)] transition-transform duration-500 hover:-translate-y-1 sm:bottom-20 sm:w-[44%]"
            >
              <div className="relative aspect-square">
                <Image
                  src={featured.images[0]}
                  alt={featured.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="240px"
                />
              </div>
              <div className="p-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted">{featured.brand}</p>
                <p className="truncate text-sm font-medium">{featured.name}</p>
                <p className="mt-1 text-sm font-semibold">{formatPrice(featured.price)}</p>
              </div>
            </Link>
          ) : null}

          {polaroid ? (
            <Link
              href={`/products/${polaroid.slug}`}
              className={cn(
                "group absolute bottom-0 left-[6%] z-30 hidden w-[40%] -rotate-[4deg] overflow-hidden rounded-[18px] border border-border bg-card shadow-[var(--shadow)] transition-transform duration-500 hover:rotate-0 sm:block",
              )}
            >
              <div className="relative aspect-[5/4]">
                <Image
                  src={polaroid.images[0]}
                  alt={polaroid.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="220px"
                />
              </div>
            </Link>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
