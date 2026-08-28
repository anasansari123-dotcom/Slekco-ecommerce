import { ProductCatalog } from "@/components/products/product-catalog";
import { Container } from "@/components/ui/container";
import { getBrands, getCategories, getProducts, parseProductFilters } from "@/lib/catalog";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse the Slekco collection — filter by category, brand, price, and rating.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const [initial, categories, brands] = await Promise.all([
    getProducts(parseProductFilters(params)),
    getCategories(),
    getBrands(),
  ]);

  return (
    <Container className="py-10 sm:py-14">
      <p className="eyebrow flex items-center gap-3">
        <span className="h-px w-8 bg-brand-gradient" />
        Catalog
      </p>
      <h1 className="mt-4 font-display text-4xl leading-tight sm:text-6xl">All products</h1>
      <p className="mt-3 max-w-xl text-muted">
        Search, filter, and sort the full Slekco edit. Every result comes from the catalog API.
      </p>
      <div className="mt-10">
        <ProductCatalog initial={initial} categories={categories} brands={brands} />
      </div>
    </Container>
  );
}
