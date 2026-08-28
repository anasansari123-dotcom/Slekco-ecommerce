import { RefreshCcw, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { formatPrice } from "@/lib/format";

const features = [
  {
    n: "01",
    icon: Sparkles,
    title: "Curated houses",
    text: "Fewer labels, chosen for materials and making.",
  },
  {
    n: "02",
    icon: ShieldCheck,
    title: "Secure checkout",
    text: "Protected payments and encrypted personal details.",
  },
  {
    n: "03",
    icon: Truck,
    title: "Tracked delivery",
    text: `Complimentary shipping over ${formatPrice(FREE_SHIPPING_THRESHOLD)}.`,
  },
  {
    n: "04",
    icon: RefreshCcw,
    title: "Easy returns",
    text: "Thirty days. No theatre. Send it back if it is not right.",
  },
];

export function WhySlekco() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-brand-gradient" />
            Why Slekco
          </p>
          <h2 className="mt-4 max-w-xl font-display text-4xl leading-[1.05] sm:text-6xl">
            A quieter way to <span className="italic text-gradient">shop.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <RevealItem key={feature.title} delay={index * 0.08}>
              <div className="group bg-card p-7 transition-colors duration-300 hover:bg-background">
                <div className="flex items-center justify-between">
                  <feature.icon className="size-5 text-accent transition-transform duration-300 group-hover:scale-110" />
                  <span className="font-display text-2xl text-foreground/20">{feature.n}</span>
                </div>
                <h3 className="mt-8 font-display text-2xl leading-tight">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{feature.text}</p>
              </div>
            </RevealItem>
          ))}
        </div>
      </Container>
    </section>
  );
}
