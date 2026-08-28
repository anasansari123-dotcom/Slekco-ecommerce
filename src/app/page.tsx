import { BrandMarquee } from "@/components/home/brand-marquee";
import { BrandShowcase } from "@/components/home/brand-showcase";
import { CategoryShowcase } from "@/components/home/category-showcase";
import { FeaturedProducts } from "@/components/home/featured-products";
import { Hero } from "@/components/home/hero";
import { NewArrivals } from "@/components/home/new-arrivals";
import { Newsletter } from "@/components/home/newsletter";
import { PromoBanner } from "@/components/home/promo-banner";
import { ShopByMood } from "@/components/home/shop-by-mood";
import { WhySlekco } from "@/components/home/why-slekco";
import { getBrands, getCategories, getProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [featured, newest, categories, brands, catalog] = await Promise.all([
    getProducts({ featured: true, limit: 8 }),
    getProducts({ sort: "newest", limit: 8 }),
    getCategories(),
    getBrands(),
    getProducts(),
  ]);

  return (
    <>
      <Hero products={featured.products} />
      <BrandMarquee brands={brands} />
      <CategoryShowcase categories={categories} />
      <FeaturedProducts products={featured.products} />
      <PromoBanner product={featured.products[1] ?? featured.products[0]} />
      <BrandShowcase brands={brands} products={catalog.products} />
      <NewArrivals products={newest.products} />
      <ShopByMood />
      <WhySlekco />
      <Newsletter />
    </>
  );
}
