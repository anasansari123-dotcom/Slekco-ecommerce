import { getBrands } from "@/lib/catalog";
import { fail, ok } from "@/lib/api-response";

export const runtime = "nodejs";

export async function GET() {
  try {
    const brands = await getBrands();
    return ok(brands);
  } catch {
    return fail("Unable to load brands.", 500);
  }
}
