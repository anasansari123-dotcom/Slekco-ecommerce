import { getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import { fail, ok } from "@/lib/api-response";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;
    const product = await getProductBySlug(slug);
    if (!product) return fail("Product not found.", 404);
    const related = await getRelatedProducts(product);
    return ok({ product, related });
  } catch {
    return fail("Unable to load product.", 500);
  }
}
