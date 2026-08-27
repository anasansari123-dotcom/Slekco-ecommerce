"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-3 md:grid-cols-[76px_1fr]">
      <div className="order-2 flex gap-2 overflow-x-auto md:order-1 md:flex-col">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            aria-label={`View image ${index + 1}`}
            onClick={() => setActive(index)}
            className={cn(
              "relative size-[72px] shrink-0 overflow-hidden rounded-[8px] border",
              active === index ? "border-foreground" : "border-border",
            )}
          >
            <Image src={image} alt="" fill className="object-cover" sizes="72px" />
          </button>
        ))}
      </div>
      <div className="order-1 overflow-hidden rounded-[16px] border border-border bg-card md:order-2">
        <div className="group relative aspect-[4/5] cursor-zoom-in">
          <Image
            src={images[active]}
            alt={name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      </div>
    </div>
  );
}
