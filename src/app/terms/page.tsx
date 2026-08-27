import { InfoPage } from "@/components/layout/info-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <InfoPage eyebrow="Support" title="Terms">
      <p>
        Slekco is a demonstration marketplace built for a web developer assessment. Product copy is original; photography
        is sourced from Unsplash. Checkout does not process real payments.
      </p>
    </InfoPage>
  );
}
