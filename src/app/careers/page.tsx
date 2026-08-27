import { InfoPage } from "@/components/layout/info-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Careers" };

export default function CareersPage() {
  return (
    <InfoPage eyebrow="Company" title="Careers">
      <p>
        We hire slowly. Open roles are posted here when a seat is real. Until then, send a note through Contact if you
        make things we should stock — or software we should run.
      </p>
    </InfoPage>
  );
}
