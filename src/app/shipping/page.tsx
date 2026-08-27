import { InfoPage } from "@/components/layout/info-page";
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Shipping" };

export default function ShippingPage() {
  return (
    <InfoPage eyebrow="Support" title="Shipping">
      <p>
        Complimentary tracked shipping on orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}. Standard delivery is{" "}
        {formatPrice(STANDARD_SHIPPING)} below that threshold and usually arrives in 3–6 business days. We do not offer
        same-day in this assessment build.
      </p>
    </InfoPage>
  );
}
