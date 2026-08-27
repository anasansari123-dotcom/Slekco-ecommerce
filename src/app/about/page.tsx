import { Container } from "@/components/ui/container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Slekco is a premium multipurpose marketplace for brands worth discovering.",
};

export default function AboutPage() {
  return (
    <Container className="py-14">
      <p className="eyebrow">Company</p>
      <h1 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">
        A marketplace with an editor.
      </h1>
      <div className="mt-8 max-w-2xl space-y-4 text-[17px] leading-relaxed text-muted">
        <p>
          Slekco exists because most stores ask you to wade through everything. We would rather stock less, photograph
          it properly, and tell you what it is made of.
        </p>
        <p>
          The catalog spans electronics, fashion, home, beauty, and the objects in between — always from brands we would
          use ourselves. Discover brands. Shop better.
        </p>
      </div>
    </Container>
  );
}
