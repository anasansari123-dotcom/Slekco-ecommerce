import { InfoPage } from "@/components/layout/info-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Help Center" };

export default function HelpPage() {
  return (
    <InfoPage eyebrow="Support" title="Help Center">
      <p>
        Most orders ship within two business days. Tracked links arrive by email. For size, stock, or a damaged parcel,
        use the contact form and include your order reference.
      </p>
    </InfoPage>
  );
}
