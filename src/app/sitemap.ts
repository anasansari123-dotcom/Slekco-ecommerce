import { getCatalogProducts } from "@/lib/catalog";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const products = await getCatalogProducts();
  const staticRoutes = [
    "",
    "/products",
    "/categories",
    "/brands",
    "/about",
    "/contact",
    "/cart",
  ].map((path) => ({
    url: `${site}${path}`,
    lastModified: new Date(),
  }));

  return [
    ...staticRoutes,
    ...products.map((product) => ({
      url: `${site}/products/${product.slug}`,
      lastModified: new Date(product.createdAt),
    })),
  ];
}
