import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Container } from "@/components/ui/container";
import { MOODS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function ShopByMood() {
  const [lead, ...rest] = MOODS;

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-brand-gradient" />
            Explore your style
          </p>
          <h2 className="mt-4 max-w-lg font-display text-4xl leading-[1.05] sm:text-6xl">
            Shop by <span className="italic text-gradient">mood</span>
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
            Four ways in. Same standard. Pick the feeling, we&apos;ll show the pieces.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-3 lg:grid-cols-12">
          <MoodCard mood={lead} index={0} className="min-h-[380px] lg:col-span-7 lg:row-span-2 lg:min-h-[540px]" />
          {rest.slice(0, 2).map((mood, index) => (
            <MoodCard
              key={mood.slug}
              mood={mood}
              index={index + 1}
              className="min-h-[240px] lg:col-span-5"
            />
          ))}
        </div>
        <div className="mt-3">
          <MoodCard mood={rest[2]} index={3} className="min-h-[200px] lg:min-h-[240px]" wide />
        </div>
      </Container>
    </section>
  );
}

function MoodCard({
  mood,
  index,
  className,
  wide = false,
}: {
  mood: (typeof MOODS)[number];
  index: number;
  className?: string;
  wide?: boolean;
}) {
  return (
    <Link
      href={`/products?q=${encodeURIComponent(mood.query)}`}
      className={cn("shine group relative isolate overflow-hidden bg-ink text-background transition-transform duration-500 hover:-translate-y-1", className)}
    >
      <Image
        src={mood.image}
        alt=""
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
        sizes={wide ? "100vw" : "(max-width: 1024px) 100vw, 55vw"}
      />
      <span className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-foreground/85 via-foreground/25 to-foreground/10" />
      <div className={cn("relative z-[2] flex h-full flex-col justify-between p-6 sm:p-7", wide && "sm:flex-row sm:items-end")}>
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-background/70">
          0{index + 1}
        </span>
        <div className={cn(wide && "sm:text-right")}>
          <p className="font-display text-3xl tracking-tight sm:text-4xl">{mood.label}</p>
          <p className="mt-2 max-w-xs text-sm text-background/75">{mood.line}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium">
            Enter the edit
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
