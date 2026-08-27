import { seedBrands, seedCategories, seedProducts } from "@/data/seed";
import { connectDB } from "@/lib/mongodb";
import { reviewsForProduct } from "@/lib/reviews";
import { Category } from "@/models/Category";
import { Product } from "@/models/Product";
import type { Brand, Product as ProductDTO, ProductFilters, ProductListData } from "@/types";

function seedCreatedAt(index: number) {
  const date = new Date("2026-08-01T10:00:00.000Z");
  date.setDate(date.getDate() + index);
  return date.toISOString();
}

function fromSeed(): ProductDTO[] {
  return seedProducts.map((product, index) => {
    const category = seedCategories.find((item) => item.slug === product.category)!;
    const dto: ProductDTO = {
      _id: `seed_${product.slug}`,
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice,
      category: { name: category.name, slug: category.slug },
      brand: product.brand,
      images: product.images,
      rating: product.rating,
      reviewCount: product.reviewCount,
      stock: product.stock,
      featured: product.featured,
      badge: product.badge,
      specifications: product.specifications as unknown as Record<string, string>,
      createdAt: seedCreatedAt(index),
    };
    dto.reviews = reviewsForProduct(dto);
    return dto;
  });
}

function specToRecord(value: unknown): Record<string, string> {
  if (!value) return {};
  if (value instanceof Map) return Object.fromEntries(value);
  if (typeof value === "object") return value as Record<string, string>;
  return {};
}

function serializeProduct(doc: {
  _id: unknown;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: { name: string; slug: string } | string;
  brand: string;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  featured: boolean;
  badge?: string;
  specifications?: unknown;
  createdAt: Date | string;
  reviews?: ProductDTO["reviews"];
}): ProductDTO {
  const category =
    typeof doc.category === "object" && doc.category
      ? { name: doc.category.name, slug: doc.category.slug }
      : { name: "Shop", slug: "shop" };

  const dto: ProductDTO = {
    _id: String(doc._id),
    name: doc.name,
    slug: doc.slug,
    description: doc.description,
    price: doc.price,
    originalPrice: doc.originalPrice,
    category,
    brand: doc.brand,
    images: doc.images,
    rating: doc.rating,
    reviewCount: doc.reviewCount,
    stock: doc.stock,
    featured: doc.featured,
    badge: doc.badge,
    specifications: specToRecord(doc.specifications),
    createdAt: new Date(doc.createdAt).toISOString(),
    reviews: doc.reviews,
  };

  if (!dto.reviews?.length) {
    dto.reviews = reviewsForProduct(dto);
  }

  return dto;
}

function applyFilters(products: ProductDTO[], filters: ProductFilters) {
  let result = [...products];
  const query = filters.q?.trim().toLowerCase();

  if (query) {
    result = result.filter((product) => {
      const haystack = `${product.name} ${product.brand} ${product.category.name} ${product.category.slug}`.toLowerCase();
      return haystack.includes(query);
    });
  }

  if (filters.category) {
    result = result.filter((product) => product.category.slug === filters.category);
  }

  if (filters.brand) {
    result = result.filter((product) => product.brand.toLowerCase() === filters.brand?.toLowerCase());
  }

  if (typeof filters.minPrice === "number") {
    result = result.filter((product) => product.price >= filters.minPrice!);
  }

  if (typeof filters.maxPrice === "number") {
    result = result.filter((product) => product.price <= filters.maxPrice!);
  }

  if (filters.rating) {
    result = result.filter((product) => product.rating >= filters.rating!);
  }

  if (filters.featured) {
    result = result.filter((product) => product.featured);
  }

  if (filters.isNew) {
    result = result.filter((product) => product.badge === "New");
  }

  switch (filters.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "newest":
      result.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
      break;
    default:
      result.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);
  }

  const total = result.length;
  if (filters.limit) {
    result = result.slice(0, filters.limit);
  }

  return { products: result, total };
}

async function fromDatabase(): Promise<ProductDTO[] | null> {
  const conn = await connectDB();
  if (!conn) return null;

  const docs = await Product.find().populate("category", "name slug").sort({ createdAt: 1 }).lean();
  if (!docs.length) return null;

  return docs.map((doc) => serializeProduct(doc as never));
}

export async function getCatalogProducts(): Promise<ProductDTO[]> {
  try {
    const dbProducts = await fromDatabase();
    if (dbProducts?.length) return dbProducts;
  } catch {
    // Fall through to seed catalog so the storefront still renders.
  }
  return fromSeed();
}

export async function getProducts(filters: ProductFilters = {}): Promise<ProductListData> {
  const catalog = await getCatalogProducts();
  const { products, total } = applyFilters(catalog, filters);
  const prices = catalog.map((product) => product.price);

  return {
    products,
    total,
    filters: {
      minPrice: Math.min(...prices),
      maxPrice: Math.max(...prices),
      brands: [...new Set(catalog.map((product) => product.brand))].sort(),
      categories: [...new Set(catalog.map((product) => product.category.slug))],
    },
  };
}

export async function getProductBySlug(slug: string) {
  const catalog = await getCatalogProducts();
  return catalog.find((product) => product.slug === slug) ?? null;
}

export async function getRelatedProducts(product: ProductDTO, limit = 4) {
  const catalog = await getCatalogProducts();
  return catalog
    .filter(
      (item) =>
        item.slug !== product.slug &&
        (item.category.slug === product.category.slug || item.brand === product.brand),
    )
    .slice(0, limit);
}

export async function getCategories() {
  try {
    const conn = await connectDB();
    if (conn) {
      const docs = await Category.find().lean();
      if (docs.length) {
        const catalog = await getCatalogProducts();
        return docs.map((doc) => ({
          _id: String(doc._id),
          name: doc.name as string,
          slug: doc.slug as string,
          description: doc.description as string,
          image: doc.image as string,
          createdAt: new Date(doc.createdAt as Date).toISOString(),
          productCount: catalog.filter((product) => product.category.slug === doc.slug).length,
        }));
      }
    }
  } catch {
    // Seed fallback
  }

  const catalog = fromSeed();
  return seedCategories.map((category, index) => ({
    _id: `cat_${category.slug}`,
    ...category,
    createdAt: seedCreatedAt(index),
    productCount: catalog.filter((product) => product.category.slug === category.slug).length,
  }));
}

export async function getBrands(): Promise<Brand[]> {
  const catalog = await getCatalogProducts();
  return seedBrands.map((brand) => ({
    ...brand,
    productCount: catalog.filter((product) => product.brand === brand.name).length,
  }));
}

export async function getSearchSuggestions(query: string) {
  if (!query.trim()) return [];
  const { products } = await getProducts({ q: query, limit: 6 });
  return products;
}

export function parseProductFilters(searchParams: URLSearchParams | Record<string, string | string[] | undefined>): ProductFilters {
  const read = (key: string) => {
    if (searchParams instanceof URLSearchParams) return searchParams.get(key) ?? undefined;
    const value = searchParams[key];
    return Array.isArray(value) ? value[0] : value;
  };

  const minPrice = read("minPrice");
  const maxPrice = read("maxPrice");
  const rating = read("rating");
  const sort = read("sort") as ProductFilters["sort"];

  return {
    q: read("q") || undefined,
    category: read("category") || undefined,
    brand: read("brand") || undefined,
    minPrice: minPrice ? Number(minPrice) : undefined,
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
    rating: rating ? Number(rating) : undefined,
    sort: sort || "featured",
    featured: read("featured") === "true",
    isNew: read("new") === "true",
  };
}
