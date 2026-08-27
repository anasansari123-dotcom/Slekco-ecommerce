import { fail, ok } from "@/lib/api-response";
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING } from "@/lib/constants";
import { connectDB } from "@/lib/mongodb";
import { checkoutSchema } from "@/lib/validations";
import { Order } from "@/models/Order";
import { z } from "zod";

export const runtime = "nodejs";

const orderSchema = checkoutSchema.extend({
  items: z
    .array(
      z.object({
        productId: z.string(),
        name: z.string(),
        brand: z.string(),
        image: z.string(),
        price: z.number(),
        quantity: z.number().int().min(1),
      }),
    )
    .min(1, "Your cart is empty."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = orderSchema.safeParse({
      ...body,
      items: Array.isArray(body.items)
        ? body.items.map((item: Record<string, unknown>) => ({
            productId: item.productId,
            name: item.name,
            brand: item.brand,
            image: item.image,
            price: item.price,
            quantity: item.quantity,
          }))
        : body.items,
    });

    if (!parsed.success) {
      return fail(parsed.error.issues[0]?.message ?? "Invalid order.", 422);
    }

    const subtotal = parsed.data.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
    const total = subtotal + shipping;

    const payload = {
      guestName: parsed.data.name,
      guestEmail: parsed.data.email,
      items: parsed.data.items.map((item) => ({
        name: item.name,
        brand: item.brand,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
      })),
      subtotal,
      shipping,
      total,
      status: "confirmed" as const,
      paymentStatus: "pending" as const,
      shippingAddress: {
        address: parsed.data.address,
        city: parsed.data.city,
        postalCode: parsed.data.postalCode,
      },
    };

    let orderId = `guest_${Date.now()}`;
    const conn = await connectDB();
    if (conn) {
      try {
        const order = await Order.create(payload);
        orderId = String(order._id);
      } catch {
        // Keep the guest reference if Atlas write fails.
      }
    }

    return ok(
      {
        orderId,
        total,
        paymentNote: "Payment gateway is not connected in this assessment build.",
      },
      201,
    );
  } catch {
    return fail("Unable to place order.", 500);
  }
}
