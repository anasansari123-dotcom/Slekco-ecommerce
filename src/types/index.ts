export type UserRole = "customer" | "admin";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentStatus = "pending" | "paid" | "failed";

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount?: number;
  createdAt: string;
}

export interface Brand {
  name: string;
  slug: string;
  tagline: string;
  productCount?: number;
}

export interface ProductReview {
  author: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: Pick<Category, "name" | "slug">;
  brand: string;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  featured: boolean;
  badge?: string;
  specifications: Record<string, string>;
  createdAt: string;
  reviews?: ProductReview[];
}

export interface ProductFilters {
  q?: string;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  sort?: "featured" | "price-asc" | "price-desc" | "rating" | "newest";
  featured?: boolean;
  isNew?: boolean;
  limit?: number;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  stock: number;
}

export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiError {
  success: false;
  error: string;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export interface ProductListData {
  products: Product[];
  total: number;
  filters: {
    minPrice: number;
    maxPrice: number;
    brands: string[];
    categories: string[];
  };
}
