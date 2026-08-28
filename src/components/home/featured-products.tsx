import { ProductCard } from "@/components/products/product-card";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Product } from "@/types";

export function FeaturedProducts({ products }: { products: Product[] }) {
  const [lead, ...rest] = products.slice(0, 8);

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Trending now"
            title="Pieces people keep."
            description="The ones that leave the studio and stay in rotation."
            href="/products"
          />
        </Reveal>
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
          {lead ? (
            <div className="col-span-2 row-span-2">
              <ProductCard product={lead} featured index={0} />
            </div>
          ) : null}
          {rest.map((product, index) => (
            <ProductCard key={product._id} product={product} index={index + 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}
