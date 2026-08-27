"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { StarRating } from "@/components/ui/star-rating";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  const hydrated = useHydrated();
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const wished = useWishlistStore((state) => state.has(product._id));
  const saved = hydrated && wished;

  return (
    <article className="group">
      <div className="relative overflow-hidden rounded-[14px] border border-border bg-card">
        <Link href={`/products/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 70vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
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
          className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-card/90 text-foreground shadow-sm transition-transform hover:scale-105"
        >
          <Heart className={cn("size-4", saved && "fill-foreground")} />
        </button>
        <button
          type="button"
          onClick={() => {
            addItem(product);
            toast.success("Added to cart");
          }}
          className="absolute inset-x-3 bottom-3 flex h-10 items-center justify-center gap-2 rounded-[8px] bg-foreground text-sm font-medium text-background opacity-100 transition-all sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
        >
          <Plus className="size-4" />
          Quick add
        </button>
      </div>
      <div className="pt-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
          {product.brand}
        </p>
        <Link href={`/products/${product.slug}`} className="mt-1 block text-[15px] font-medium leading-snug hover:underline">
          {product.name}
        </Link>
        <div className="mt-1.5">
          <StarRating rating={product.rating} count={product.reviewCount} />
        </div>
        <div className="mt-2">
          <Price price={product.price} originalPrice={product.originalPrice} />
        </div>
      </div>
    </article>
  );
}
