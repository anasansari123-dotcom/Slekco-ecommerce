"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { StarRating } from "@/components/ui/star-rating";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import type { Product } from "@/types";

export function ProductCard({
  product,
  featured = false,
  index = 0,
}: {
  product: Product;
  featured?: boolean;
  index?: number;
}) {
  const hydrated = useHydrated();
  const reduce = useReducedMotion();
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const wished = useWishlistStore((state) => state.has(product._id));
  const saved = hydrated && wished;

  return (
    <motion.article
      className={cn("group", featured && "h-full")}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.07, 0.36),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reduce ? undefined : { y: -6 }}
    >
      <div className="relative overflow-hidden border border-border bg-card p-1.5 transition-shadow duration-500 group-hover:shadow-[var(--shadow)]">
        <Link
          href={`/products/${product.slug}`}
          className={cn(
            "shine relative block overflow-hidden",
            featured ? "aspect-[4/5] min-h-[280px] lg:min-h-[520px]" : "aspect-[4/5]",
          )}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </Link>
        {product.badge ? (
          <Badge className="absolute left-3 top-3">{product.badge}</Badge>
        ) : null}
        <button
          type="button"
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => {
            toggleWishlist(product);
            toast(saved ? "Removed from wishlist" : "Saved to wishlist");
          }}
          className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-card/95 text-foreground transition-transform hover:scale-110 active:scale-95"
        >
          <Heart className={cn("size-4 transition-colors", saved && "fill-accent text-accent")} />
        </button>
        <button
          type="button"
          onClick={() => {
            addItem(product);
            toast.success("Added to cart");
          }}
          className="absolute inset-x-3 bottom-3 flex h-10 items-center justify-center gap-2 bg-foreground text-[12px] font-semibold uppercase tracking-[0.14em] text-background opacity-100 transition-all hover:bg-brand-gradient sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
        >
          <Plus className="size-3.5" />
          Quick add
        </button>
      </div>
      <div className={cn("pt-3", featured && "pt-4")}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">{product.brand}</p>
        <Link
          href={`/products/${product.slug}`}
          className={cn(
            "mt-1 block leading-snug transition-colors hover:text-accent",
            featured ? "font-display text-2xl sm:text-3xl" : "text-[15px] font-medium",
          )}
        >
          {product.name}
        </Link>
        <div className="mt-1.5">
          <StarRating rating={product.rating} count={product.reviewCount} />
        </div>
        <div className="mt-2">
          <Price price={product.price} originalPrice={product.originalPrice} />
        </div>
      </div>
    </motion.article>
  );
}
