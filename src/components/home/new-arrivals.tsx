import { ProductCard } from "@/components/products/product-card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Product } from "@/types";

export function NewArrivals({ products }: { products: Product[] }) {
  return (
    <section className="py-8 sm:py-12">
      <Container>
        <SectionHeading
          className="mb-6 sm:mb-10"
          eyebrow="Fresh Drops"
          title="Just landed."
          href="/products?sort=newest"
        />
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6 md:gap-y-10">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
