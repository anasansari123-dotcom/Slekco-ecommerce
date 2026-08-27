"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { Price } from "@/components/ui/price";
import { useWishlistStore } from "@/store/wishlist-store";

export function WishlistView() {
  const items = useWishlistStore((state) => state.items);
  const toggle = useWishlistStore((state) => state.toggle);

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<Heart className="size-10" />}
        title="Nothing saved yet."
        description="Tap the heart on a product to keep it here."
        actionHref="/products"
        actionLabel="Browse the edit"
      />
    );
  }

  return (
    <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
      {items.map((item) => (
        <article key={item._id}>
          <Link href={`/products/${item.slug}`} className="relative block aspect-[4/5] overflow-hidden rounded-[14px] border border-border">
            <Image src={item.images[0]} alt={item.name} fill className="object-cover" sizes="25vw" />
          </Link>
          <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-muted">{item.brand}</p>
          <Link href={`/products/${item.slug}`} className="mt-1 block font-medium">
            {item.name}
          </Link>
          <div className="mt-2">
            <Price price={item.price} originalPrice={item.originalPrice} />
          </div>
          <button
            type="button"
            className="mt-2 text-xs underline"
            onClick={() =>
              toggle({
                ...item,
                description: "",
                category: { name: "", slug: "" },
                rating: 0,
                reviewCount: 0,
                stock: 1,
                featured: false,
                specifications: {},
                createdAt: new Date().toISOString(),
              })
            }
          >
            Remove
          </button>
        </article>
      ))}
    </div>
  );
}
