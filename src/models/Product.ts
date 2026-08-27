import mongoose, { Schema } from "mongoose";

const ReviewSchema = new Schema(
  {
    author: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, required: true },
    comment: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false },
);

const ProductSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number, min: 0 },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    brand: { type: String, required: true, trim: true },
    images: { type: [String], required: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
    stock: { type: Number, required: true, min: 0 },
    featured: { type: Boolean, default: false },
    badge: { type: String },
    specifications: { type: Map, of: String, default: {} },
    reviews: { type: [ReviewSchema], default: [] },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

ProductSchema.index({ name: "text", brand: "text", description: "text" });
ProductSchema.index({ brand: 1, price: 1, rating: -1, featured: -1 });

export const Product =
  mongoose.models.Product || mongoose.model("Product", ProductSchema);
