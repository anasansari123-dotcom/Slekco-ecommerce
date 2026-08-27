import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductActions } from "@/components/products/product-actions";
import { ProductGallery } from "@/components/products/product-gallery";
import { ProductGrid } from "@/components/products/product-grid";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Price } from "@/components/ui/price";
import { StarRating } from "@/components/ui/star-rating";
import { getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { formatDate, formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images.slice(0, 1),
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const related = await getRelatedProducts(product);

  return (
    <Container className="py-10 sm:py-14">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} name={product.name} />
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">{product.brand}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{product.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <StarRating rating={product.rating} count={product.reviewCount} size="md" />
            {product.badge ? <Badge>{product.badge}</Badge> : null}
          </div>
          <div className="mt-5">
            <Price price={product.price} originalPrice={product.originalPrice} />
          </div>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">{product.description}</p>
          <p className="mt-4 text-sm">
            {product.stock > 0 ? (
              <span className="font-medium text-accent">In stock</span>
            ) : (
              <span className="font-medium">Out of stock</span>
            )}
            <span className="text-muted"> · {product.category.name}</span>
          </p>
          <div className="mt-8">
            <ProductActions product={product} />
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-2">
        <section>
          <h2 className="text-xl font-semibold">Specifications</h2>
          <dl className="mt-4 divide-y divide-border border-y border-border">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="flex justify-between gap-6 py-3 text-sm">
                <dt className="text-muted">{key}</dt>
                <dd className="text-right font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold">Delivery</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Dispatched within 2 business days. Complimentary tracked shipping on orders over{" "}
              {formatPrice(FREE_SHIPPING_THRESHOLD)}. Standard delivery 3–6 days.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Returns</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              30-day returns on unused items in original condition. Footwear must be tried on carpets. Start a return from
              your order confirmation.
            </p>
          </div>
        </section>
      </div>

      <section className="mt-16">
        <h2 className="text-xl font-semibold">Reviews</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {product.reviews?.map((review) => (
            <article key={review.title + review.author} className="rounded-[14px] border border-border bg-card p-5">
              <StarRating rating={review.rating} />
              <h3 className="mt-3 font-semibold">{review.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{review.comment}</p>
              <p className="mt-3 text-xs text-muted">
                {review.author} · {formatDate(review.createdAt)}
              </p>
            </article>
          ))}
        </div>
      </section>

      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">You may also like</h2>
          <div className="mt-8">
            <ProductGrid products={related} />
          </div>
        </section>
      ) : null}
    </Container>
  );
}
