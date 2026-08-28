import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import type { Brand, Product } from "@/types";

const tints: Record<string, string> = {
  nova: "bg-[#E8EEFF]",
  "urban-lab": "bg-[#EEE8FF]",
  aura: "bg-[#F3E9FF]",
  vertex: "bg-[#E6F2FF]",
  mono: "bg-[#ECEEF4]",
  terra: "bg-[#E8ECF8]",
};

export function BrandShowcase({
  brands,
  products,
}: {
  brands: Brand[];
  products: Product[];
}) {
  const cover = (name: string) => products.find((product) => product.brand === name)?.images[0];
  const [featured, ...rest] = brands;
  if (!featured) return null;

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="House brands"
            title="Brands Worth Discovering"
            description="Independent labels we stock because they last — not because they shout."
            href="/brands"
          />
        </Reveal>
        <div className="grid gap-3 lg:grid-cols-12 lg:grid-rows-[minmax(220px,1fr)_minmax(220px,1fr)_auto]">
          <FeaturedBrand brand={featured} image={cover(featured.name)} className="lg:col-span-7 lg:row-span-2" />
          {rest.slice(0, 2).map((brand) => (
            <BrandTile
              key={brand.slug}
              brand={brand}
              image={cover(brand.name)}
              className="lg:col-span-5"
            />
          ))}
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {rest.slice(2).map((brand) => (
            <BrandTile key={brand.slug} brand={brand} image={cover(brand.name)} compact />
          ))}
        </div>
      </Container>
    </section>
  );
}

function FeaturedBrand({
  brand,
  image,
  className,
}: {
  brand: Brand;
  image?: string;
  className?: string;
}) {
  return (
    <Link
      href={`/products?brand=${encodeURIComponent(brand.name)}`}
      className={cn(
        "shine group relative min-h-[320px] overflow-hidden bg-ink text-background transition-transform duration-500 hover:-translate-y-1 lg:min-h-full",
        className,
      )}
    >
      {image ? (
        <Image
          src={image}
          alt=""
          fill
          className="object-cover opacity-70 transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 1024px) 100vw, 55vw"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/35 to-foreground/10" />
      <div className="relative flex h-full min-h-[320px] flex-col justify-end p-7 sm:p-9">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-background/60">House edit</p>
        <h3 className="mt-3 font-display text-5xl tracking-tight sm:text-7xl">{brand.name}</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-background/75">{brand.tagline}</p>
        <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium">
          Shop {brand.name}
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}

function BrandTile({
  brand,
  image,
  compact = false,
  className,
}: {
  brand: Brand;
  image?: string;
  compact?: boolean;
  className?: string;
}) {
  const initial = brand.name.charAt(0);

  return (
    <Link
      href={`/products?brand=${encodeURIComponent(brand.name)}`}
      className={cn(
        "shine group relative overflow-hidden px-6 py-6 transition-transform duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow)]",
        tints[brand.slug] ?? "bg-card",
        compact ? "min-h-[200px]" : "min-h-[220px]",
        className,
      )}
    >
      {image ? (
        <Image
          src={image}
          alt=""
          fill
          className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-20"
          sizes="400px"
        />
      ) : null}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[132px] leading-none text-foreground/[0.08] transition-colors group-hover:text-accent/20"
      >
        {initial}
      </span>
      <div className="relative flex h-full min-h-[168px] flex-col justify-between">
        <div>
          <h3 className="font-display text-3xl tracking-tight">{brand.name}</h3>
          <p className="mt-2 max-w-[18ch] text-sm leading-relaxed text-muted">{brand.tagline}</p>
        </div>
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          {brand.productCount ?? 0} products
        </p>
      </div>
    </Link>
  );
}
