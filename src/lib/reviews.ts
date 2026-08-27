import type { Product, ProductReview } from "@/types";

const pool: Omit<ProductReview, "createdAt">[] = [
  {
    author: "Amelia K.",
    rating: 5,
    title: "Better than expected",
    comment:
      "Materials feel considered, packing was careful, and it looks exactly like the photographs. I would buy it again.",
  },
  {
    author: "James R.",
    rating: 5,
    title: "Quiet quality",
    comment:
      "Nothing gimmicky. It just works, looks right in the room, and has held up through daily use.",
  },
  {
    author: "Priya S.",
    rating: 4,
    title: "Would recommend",
    comment:
      "Fit and finish are strong. Shipping was prompt. I knocked one star for the wait on restock — worth it.",
  },
  {
    author: "Noah L.",
    rating: 5,
    title: "A keeper",
    comment:
      "I compared a few options and this was the one that felt finished. Details are right.",
  },
  {
    author: "Sofia M.",
    rating: 4,
    title: "Thoughtfully made",
    comment:
      "The design is restrained in the best way. Customer note with the order was a nice touch.",
  },
];

function hashSlug(slug: string) {
  return slug.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

export function reviewsForProduct(product: Pick<Product, "slug" | "rating" | "reviewCount">): ProductReview[] {
  const count = Math.min(4, Math.max(2, Math.round(product.reviewCount / 60) || 2));
  const start = hashSlug(product.slug) % pool.length;

  return Array.from({ length: count }, (_, index) => {
    const item = pool[(start + index) % pool.length];
    const date = new Date(2026, 2 + ((start + index) % 6), 4 + index * 5);
    return {
      ...item,
      rating: index === 0 ? Math.round(product.rating) : item.rating,
      createdAt: date.toISOString(),
    };
  });
}
