import { getProducts, parseProductFilters } from "@/lib/catalog";
import { fail, ok } from "@/lib/api-response";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const filters = parseProductFilters(new URL(request.url).searchParams);
    const data = await getProducts(filters);
    return ok(data);
  } catch {
    return fail("Unable to load products.", 500);
  }
}
