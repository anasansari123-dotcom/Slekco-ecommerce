import { InfoPage } from "@/components/layout/info-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Returns" };

export default function ReturnsPage() {
  return (
    <InfoPage eyebrow="Support" title="Returns">
      <p>
        You have 30 days from delivery to return unused items in original packaging. Footwear should be tried on indoor
        surfaces. Refunds are issued to the original payment method once we receive the parcel.
      </p>
    </InfoPage>
  );
}
