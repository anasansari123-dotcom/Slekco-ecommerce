import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { getCategories } from "@/lib/catalog";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Categories",
  description: "Shop Slekco by department — electronics, fashion, home, beauty, and more.",
};

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <Container className="py-10 sm:py-14">
      <p className="eyebrow">Departments</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Categories</h1>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/products?category=${category.slug}`}
            className="group overflow-hidden rounded-[16px] border border-border bg-card"
          >
            <div className="relative aspect-[5/4]">
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="25vw"
              />
            </div>
            <div className="p-4">
              <h2 className="font-semibold">{category.name}</h2>
              <p className="mt-1 text-sm text-muted">{category.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
