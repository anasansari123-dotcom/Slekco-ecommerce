import { readFileSync } from "fs";
import { resolve } from "path";

function loadLocalEnv() {
  try {
    const text = readFileSync(resolve(process.cwd(), ".env.local"), "utf8");
    for (const line of text.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const separator = trimmed.indexOf("=");
      if (separator === -1) continue;
      const key = trimmed.slice(0, separator).trim();
      const value = trimmed.slice(separator + 1).trim();
      if (!process.env[key]) process.env[key] = value;
    }
  } catch {
    // .env.local is optional for environments that inject variables.
  }
}

loadLocalEnv();

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri === "YOUR_MONGODB_CONNECTION_STRING") {
    throw new Error("Set MONGODB_URI in .env.local before seeding.");
  }

  const mongoose = (await import("mongoose")).default;
  await mongoose.connect(uri);

  const { Category } = await import("../src/models/Category");
  const { Product } = await import("../src/models/Product");
  const { seedCategories, seedProducts } = await import("../src/data/seed");
  const { reviewsForProduct } = await import("../src/lib/reviews");

  await Category.deleteMany({});
  await Product.deleteMany({});

  const categories = await Category.insertMany(seedCategories);
  const categoryBySlug = new Map(categories.map((category) => [category.slug, category._id]));

  const products = seedProducts.map((product, index) => {
    const createdAt = new Date("2026-08-01T10:00:00.000Z");
    createdAt.setDate(createdAt.getDate() + index);

    const reviews = reviewsForProduct({
      slug: product.slug,
      rating: product.rating,
      reviewCount: product.reviewCount,
    });

    return {
      ...product,
      category: categoryBySlug.get(product.category),
      reviews,
      createdAt,
    };
  });

  await Product.insertMany(products);

  console.log(`Seeded ${categories.length} categories and ${products.length} products.`);
  await mongoose.disconnect();
}

seed().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
