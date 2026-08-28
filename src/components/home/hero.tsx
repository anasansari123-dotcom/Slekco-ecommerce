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
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative overflow-hidden">
      <div className="texture absolute inset-0 opacity-80" />
      <div
        aria-hidden
        className="orb-float pointer-events-none absolute -left-24 top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(46,139,255,0.18),transparent_68%)]"
      />
      <div
        aria-hidden
        className="orb-float-delayed pointer-events-none absolute right-[-6%] top-32 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(123,47,255,0.14),transparent_70%)]"
      />

      <div className="relative mx-auto grid max-w-[1280px] content-start items-start gap-10 px-5 py-10 sm:gap-12 sm:px-8 sm:py-14 lg:min-h-[calc(100vh-132px)] lg:grid-cols-[1.05fr_0.95fr] lg:content-center lg:items-center lg:py-16">
        <div>
          <motion.p className="eyebrow flex items-center gap-3" {...fade(0)}>
            <span className="h-px w-8 bg-brand-gradient" />
            The Atelier Edit · 2026
          </motion.p>

          <motion.h1
            className="mt-6 max-w-[11ch] font-display text-[3.35rem] leading-[0.9] tracking-tight sm:text-7xl lg:text-[5.4rem]"
            {...fade(0.08)}
          >
            Everything Worth{" "}
            <span className="italic text-gradient">Having.</span>
            <span className="mt-2 block text-[0.72em] text-foreground/55">In one quiet place.</span>
          </motion.h1>

          <motion.p className="mt-7 max-w-md text-base leading-relaxed text-muted sm:text-lg" {...fade(0.16)}>
            Independent houses. Considered objects. A marketplace that edits — so you never have to wade through noise.
          </motion.p>

          <motion.div className="mt-9 flex flex-nowrap gap-2 sm:gap-3" {...fade(0.22)}>
            <Link
              href="/products"
              className={cn(
                buttonVariants({ size: "lg" }),
                "min-w-0 flex-1 px-2 text-[10px] sm:flex-none sm:px-7 sm:text-[13px]",
              )}
            >
              Enter the collection
            </Link>
            <Link
              href="/products?sort=newest"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "min-w-0 flex-1 px-2 text-[10px] sm:flex-none sm:px-7 sm:text-[13px]",
              )}
            >
              New arrivals
            </Link>
          </motion.div>
        </div>

        <motion.div className="relative h-[340px] sm:h-[600px] lg:h-[640px]" {...fade(0.12)}>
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
