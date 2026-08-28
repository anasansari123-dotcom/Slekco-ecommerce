import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/ui/container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to the Slekco studio.",
};

export default function ContactPage() {
  return (
    <Container className="grid gap-12 py-14 lg:grid-cols-2">
      <div>
        <p className="eyebrow flex items-center gap-3">
          <span className="h-px w-8 bg-brand-gradient" />
          Studio
        </p>
        <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Contact</h1>
        <p className="mt-4 max-w-md text-muted">
          Orders, press, and partnership notes. We read everything; we reply in order.
        </p>
      </div>
      <ContactForm />
    </Container>
  );
}
