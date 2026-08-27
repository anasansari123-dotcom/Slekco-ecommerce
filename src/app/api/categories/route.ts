import { getCategories } from "@/lib/catalog";
import { fail, ok } from "@/lib/api-response";

export const runtime = "nodejs";

export async function GET() {
  try {
    const categories = await getCategories();
    return ok(categories);
  } catch {
    return fail("Unable to load categories.", 500);
  }
}
