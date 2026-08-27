import { BrandDirectory } from "@/components/brands/brand-directory";
import { getBrands, getProducts } from "@/lib/catalog";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Brands",
  description: "Discover independent house brands stocked by Slekco — Nova, Urban Lab, Aura, Vertex, Mono, and Terra.",
};

export default async function BrandsPage() {
  const [brands, catalog] = await Promise.all([getBrands(), getProducts()]);

  return <BrandDirectory brands={brands} products={catalog.products} />;
}
