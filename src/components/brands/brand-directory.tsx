import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Brand, Product } from "@/types";

const tints: Record<string, string> = {
  nova: "bg-[#EDE8F6]",
  "urban-lab": "bg-[#E6EEE8]",
  aura: "bg-[#F5E8ED]",
  vertex: "bg-[#E5EDF3]",
  mono: "bg-[#EBEBEB]",
  terra: "bg-[#F1E9DE]",
};

export function BrandDirectory({
  brands,
  products,
}: {
  brands: Brand[];
  products: Product[];
}) {
  return (
    <div>
      <header className="border-b border-border">
        <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
          <p className="eyebrow">House brands</p>
          <h1 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Brands Worth Discovering
          </h1>
          <p className="mt-4 max-w-lg text-muted">
            Six independent labels. One standard. Scroll the houses, or jump straight to a name.
          </p>
          <nav className="mt-8 flex flex-wrap gap-2" aria-label="Brand index">
            {brands.map((brand, index) => (
              <a
                key={brand.slug}
                href={`#${brand.slug}`}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <span className="mr-2 text-[11px] text-muted">0{index + 1}</span>
                {brand.name}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {brands.map((brand, index) => {
          const house = products.filter((product) => product.brand === brand.name);
          return (
            <article
              key={brand.slug}
              id={brand.slug}
              className="scroll-mt-28 border-b border-border py-12 last:border-b-0 sm:py-16"
            >
              <div
                className={cn(
                  "grid items-center gap-8 lg:grid-cols-2 lg:gap-14",
                  index % 2 === 1 && "lg:[&>*:first-child]:order-2",
                )}
              >
                <div className="relative">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -left-2 -top-10 select-none text-[140px] font-semibold leading-none text-foreground/[0.06] sm:text-[180px]"
                  >
                    {brand.name.charAt(0)}
                  </span>
                  <p className="relative text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
                    0{index + 1} / 0{brands.length}
                  </p>
                  <h2 className="relative mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{brand.name}</h2>
                  <p className="relative mt-4 max-w-md text-lg leading-relaxed text-muted">{brand.tagline}</p>
                  <p className="relative mt-6 text-xs uppercase tracking-[0.18em] text-muted">
                    {house.length} products in the house
                  </p>
                  <Link
                    href={`/products?brand=${encodeURIComponent(brand.name)}`}
                    className={cn(buttonVariants(), "relative mt-8")}
                  >
                    Shop {brand.name}
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>

                <div className={cn("grid grid-cols-2 gap-3 rounded-[22px] p-3 sm:p-4", tints[brand.slug] ?? "bg-card")}>
                  {house.slice(0, 3).map((product, productIndex) => (
                    <Link
                      key={product._id}
                      href={`/products/${product.slug}`}
                      className={cn(
                        "group overflow-hidden rounded-[16px] bg-card",
                        productIndex === 0 && "col-span-2",
                      )}
                    >
                      <div className={cn("relative", productIndex === 0 ? "aspect-[16/9]" : "aspect-square")}>
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes={productIndex === 0 ? "50vw" : "25vw"}
                        />
                      </div>
                      <div className="flex items-start justify-between gap-3 p-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">{product.name}</p>
                          <p className="mt-0.5 text-sm text-muted">{formatPrice(product.price)}</p>
                        </div>
                        <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
