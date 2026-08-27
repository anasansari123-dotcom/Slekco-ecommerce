import { fail, ok } from "@/lib/api-response";
import { connectDB } from "@/lib/mongodb";
import { contactSchema } from "@/lib/validations";
import { Contact } from "@/models/Contact";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return fail(parsed.error.issues[0]?.message ?? "Invalid message.", 422);
    }

    const conn = await connectDB();
    if (conn) {
      await Contact.create(parsed.data);
    }

    return ok({ received: true }, 201);
  } catch {
    return fail("Unable to send your message.", 500);
  }
}
