import { RefreshCcw, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { formatPrice } from "@/lib/format";

const features = [
  {
    icon: Sparkles,
    title: "Curated Brands",
    text: "We stock fewer labels, chosen for materials and making.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Shopping",
    text: "Protected checkout and encrypted personal details.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    text: `Tracked shipping, complimentary over ${formatPrice(FREE_SHIPPING_THRESHOLD)}.`,
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    text: "30 days. No theatre. Send it back if it is not right.",
  },
];

export function WhySlekco() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <p className="eyebrow">Why Slekco</p>
        <h2 className="mt-3 max-w-lg text-3xl font-semibold tracking-tight sm:text-4xl">
          A quieter way to shop.
        </h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded-[16px] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="bg-card p-6">
              <feature.icon className="size-5" />
              <h3 className="mt-5 text-base font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{feature.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
