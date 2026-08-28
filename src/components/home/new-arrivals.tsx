import { ProductCard } from "@/components/products/product-card";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Product } from "@/types";

export function NewArrivals({ products }: { products: Product[] }) {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <Reveal>
          <SectionHeading
            className="mb-6 sm:mb-10"
            eyebrow="Fresh drops"
            title="Just landed."
            description="The newest pieces to leave the houses."
            href="/products?sort=newest"
          />
        </Reveal>
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-6 md:gap-y-10">
          {products.slice(0, 8).map((product, index) => (
            <ProductCard key={product._id} product={product} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
