"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types";

export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const focus = window.setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focus);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) return;

    const handle = window.setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/products?q=${encodeURIComponent(trimmed)}&limit=6`);
        const json = await response.json();
        if (json.success) setResults(json.data.products);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => window.clearTimeout(handle);
  }, [query]);

  const shown = query.trim() ? results : [];

  return (
    <div className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-2xl flex-col px-5 pt-8 sm:px-8">
        <div className="flex items-center gap-3">
          <Search className="size-5 text-muted" />
          <Input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products, brands, categories"
            aria-label="Search products"
            className="h-12 border-0 bg-transparent px-0 text-lg shadow-none focus:outline-none"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="size-10">
            <X className="size-5" />
          </button>
        </div>
        <div className="mt-2 h-px bg-border" />
        <div className="mt-6 space-y-2">
          {loading ? <p className="text-sm text-muted">Searching…</p> : null}
          {!loading && query.trim() && shown.length === 0 ? (
            <p className="text-sm text-muted">Nothing matched your search.</p>
          ) : null}
          {shown.map((product) => (
            <Link
              key={product._id}
              href={`/products/${product.slug}`}
              onClick={onClose}
              className="flex items-center gap-4 rounded-[12px] p-2 hover:bg-card"
            >
              <div className="relative size-14 overflow-hidden rounded-[8px] bg-card">
                <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="56px" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.14em] text-muted">{product.brand}</p>
                <p className="truncate font-medium">{product.name}</p>
                <p className="text-sm">{formatPrice(product.price)}</p>
              </div>
            </Link>
          ))}
          {query.trim() && shown.length > 0 ? (
            <Link
              href={`/products?q=${encodeURIComponent(query.trim())}`}
              onClick={onClose}
              className="mt-4 inline-block text-sm font-medium underline underline-offset-4"
            >
              View all results
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
