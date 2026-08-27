import { fail, ok } from "@/lib/api-response";
import { connectDB } from "@/lib/mongodb";
import { newsletterSchema } from "@/lib/validations";
import { Newsletter } from "@/models/Newsletter";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return fail(parsed.error.issues[0]?.message ?? "Invalid email.", 422);
    }

    const conn = await connectDB();
    if (conn) {
      await Newsletter.findOneAndUpdate(
        { email: parsed.data.email },
        { email: parsed.data.email },
        { upsert: true, new: true },
      );
    }

    return ok({ subscribed: true });
  } catch {
    return fail("Unable to subscribe right now.", 500);
  }
}
