import mongoose, { Schema } from "mongoose";

const CategorySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export const Category =
  mongoose.models.Category || mongoose.model("Category", CategorySchema);
