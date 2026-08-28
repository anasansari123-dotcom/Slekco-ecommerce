"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Category } from "@/types";

function CategoryCard({
  category,
  isClone = false,
  index,
}: {
  category: Category;
  isClone?: boolean;
  index?: number;
}) {
  return (
    <Link
      href={`/products?category=${category.slug}`}
      aria-hidden={isClone || undefined}
      tabIndex={isClone ? -1 : undefined}
      className="group flex w-[7.25rem] shrink-0 flex-col items-center transition-transform duration-500 hover:-translate-y-1.5 sm:w-[8rem] lg:w-auto lg:max-w-[8.75rem] lg:flex-1"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full bg-[#E8EEFF] ring-1 ring-transparent transition-[box-shadow,ring-color] duration-300 group-hover:ring-accent shine">
        <Image
          src={category.image}
          alt={isClone ? "" : category.name}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          sizes="140px"
        />
      </div>
      {typeof index === "number" ? (
        <span className="mt-3 font-display text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>
      ) : null}
      <span className="mt-1 text-center text-[13px] font-medium tracking-wide text-foreground/75 transition-colors group-hover:text-foreground sm:text-sm">
        {category.name}
      </span>
    </Link>
  );
}

export function CategoryShowcase({ categories }: { categories: Category[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedUntil = useRef(0);

  const pause = useCallback((ms = 4000) => {
    pausedUntil.current = Date.now() + ms;
  }, []);

  const wrapLoop = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const half = track.scrollWidth / 2;
    if (half <= 0) return;
    if (track.scrollLeft >= half) track.scrollLeft -= half;
    else if (track.scrollLeft < 0) track.scrollLeft += half;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || categories.length === 0) return;

    const mobile = window.matchMedia("(max-width: 1023px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const tick = () => {
      if (mobile.matches && !motion.matches && Date.now() >= pausedUntil.current) {
        track.scrollLeft += 0.55;
        wrapLoop();
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);

    const stopWhileTouching = () => pause(6000);
    track.addEventListener("pointerdown", stopWhileTouching, { passive: true });
    track.addEventListener("wheel", stopWhileTouching, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      track.removeEventListener("pointerdown", stopWhileTouching);
      track.removeEventListener("wheel", stopWhileTouching);
    };
  }, [categories.length, pause, wrapLoop]);

  return (
    <section className="pb-16 pt-6 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            className="mb-6 sm:mb-10"
            eyebrow="Departments"
            title="Shop by category"
            description="Eight rooms. One standard."
            href="/categories"
          />
        </Reveal>

        <div className="lg:hidden">
          <div
            ref={trackRef}
            className="hide-scrollbar -mx-5 flex gap-5 overflow-x-auto px-5 pb-3"
          >
            {categories.map((category, index) => (
              <CategoryCard key={category.slug} category={category} index={index} />
            ))}
            {categories.map((category, index) => (
              <CategoryCard key={`loop-${category.slug}`} category={category} index={index} isClone />
            ))}
          </div>
        </div>

        <div className="hidden gap-6 lg:flex lg:justify-between">
          {categories.map((category, index) => (
            <CategoryCard key={category.slug} category={category} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
