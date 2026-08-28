import type { Brand } from "@/types";

export function BrandMarquee({ brands }: { brands: Brand[] }) {
  const row = [...brands, ...brands, ...brands, ...brands];

  return (
    <div className="marquee-fade overflow-hidden border-y border-border bg-card">
      <div className="marquee-track flex items-center gap-12 py-5 pr-12">
        {row.map((brand, index) => (
          <span key={`${brand.slug}-${index}`} className="flex shrink-0 items-center gap-12">
            <span className="font-display text-3xl italic tracking-tight text-foreground/80 transition-colors duration-300 hover:text-accent sm:text-4xl">
              {brand.name}
            </span>
            <span className="text-accent">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
