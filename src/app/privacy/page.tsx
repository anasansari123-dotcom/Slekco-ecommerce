import { InfoPage } from "@/components/layout/info-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <InfoPage eyebrow="Support" title="Privacy">
      <p>
        We store guest checkout details and newsletter emails only to fulfil an order or send the list you joined.
        MongoDB credentials never ship to the browser. Cart and wishlist state live in your local storage.
      </p>
    </InfoPage>
  );
}
