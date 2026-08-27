"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductGrid } from "@/components/products/product-grid";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ProductCardSkeleton } from "@/components/ui/skeleton";
import { Sheet } from "@/components/ui/sheet";
import type { Brand, Category, ProductListData } from "@/types";

const sorts = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Rating" },
  { value: "newest", label: "Newest" },
];

export function ProductCatalog({
  initial,
  categories,
  brands,
}: {
  initial: ProductListData;
  categories: Category[];
  brands: Brand[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [data, setData] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const skipFirstFetch = useRef(true);

  const queryKey = searchParams.toString();

  useEffect(() => {
    if (skipFirstFetch.current) {
      skipFirstFetch.current = false;
      return;
    }
    let cancelled = false;
    const handle = window.setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`/api/products${queryKey ? `?${queryKey}` : ""}`);
        const json = await response.json();
        if (cancelled) return;
        if (!json.success) {
          setError(json.error);
          return;
        }
        setData(json.data);
      } catch {
        if (!cancelled) setError("Unable to load products.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(handle);
    };
  }, [queryKey]);

  function setParam(key: string, value?: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value) params.delete(key);
    else params.set(key, value);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  const activeCount = useMemo(() => {
    return ["q", "category", "brand", "minPrice", "maxPrice", "rating"].filter((key) =>
      searchParams.get(key),
    ).length;
  }, [searchParams]);

  const filterProps = {
    categories,
    brands,
    searchParams,
    setParam,
    range: data.filters,
    onReset: () => router.replace(pathname, { scroll: false }),
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block">
        <Filters {...filterProps} />
      </aside>
      <div>
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            {data.total} {data.total === 1 ? "piece" : "pieces"}
          </p>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="lg:hidden" onClick={() => setOpen(true)}>
              <SlidersHorizontal className="size-4" />
              Filters {activeCount ? `(${activeCount})` : ""}
            </Button>
            <label className="flex items-center gap-2 text-sm">
              <span className="text-muted">Sort</span>
              <select
                className="h-10 rounded-[8px] border border-border bg-card px-3"
                value={searchParams.get("sort") ?? "featured"}
                onChange={(event) => setParam("sort", event.target.value)}
                aria-label="Sort products"
              >
                {sorts.map((sort) => (
                  <option key={sort.value} value={sort.value}>
                    {sort.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        {error ? (
          <EmptyState title="Something went wrong" description={error} />
        ) : loading ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}
          </div>
        ) : data.products.length === 0 ? (
          <EmptyState
            title="Nothing matched your search."
            description="Try another brand, category, or a broader price range."
            actionHref="/products"
            actionLabel="Clear filters"
          />
        ) : (
          <ProductGrid products={data.products} className="md:grid-cols-3" />
        )}
      </div>
      <Sheet open={open} onClose={() => setOpen(false)} side="left" title="Filters">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-lg font-semibold">Filters</h2>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close filters">
            <X className="size-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-5">
          <Filters {...filterProps} />
        </div>
      </Sheet>
    </div>
  );
}

function Filters({
  categories,
  brands,
  searchParams,
  setParam,
  range,
  onReset,
}: {
  categories: Category[];
  brands: Brand[];
  searchParams: URLSearchParams;
  setParam: (key: string, value?: string) => void;
  range: ProductListData["filters"];
  onReset: () => void;
}) {
  return (
    <div className="space-y-8">
      <label className="block">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Search</span>
        <input
          defaultValue={searchParams.get("q") ?? ""}
          key={searchParams.get("q") ?? "q"}
          placeholder="Name, brand, category"
          className="mt-2 h-11 w-full rounded-[8px] border border-border bg-card px-3 text-sm"
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              setParam("q", event.currentTarget.value || undefined);
            }
          }}
        />
      </label>
      <fieldset>
        <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Category</legend>
        <div className="mt-3 space-y-2">
          <FilterOption
            checked={!searchParams.get("category")}
            onChange={() => setParam("category")}
            label="All"
          />
          {categories.map((category) => (
            <FilterOption
              key={category.slug}
              checked={searchParams.get("category") === category.slug}
              onChange={() => setParam("category", category.slug)}
              label={category.name}
            />
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Brand</legend>
        <div className="mt-3 space-y-2">
          <FilterOption checked={!searchParams.get("brand")} onChange={() => setParam("brand")} label="All" />
          {brands.map((brand) => (
            <FilterOption
              key={brand.slug}
              checked={searchParams.get("brand") === brand.name}
              onChange={() => setParam("brand", brand.name)}
              label={brand.name}
            />
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Price</legend>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <input
            type="number"
            min={range.minPrice}
            placeholder="Min"
            defaultValue={searchParams.get("minPrice") ?? ""}
            className="h-10 rounded-[8px] border border-border bg-card px-3 text-sm"
            onBlur={(event) => setParam("minPrice", event.target.value || undefined)}
            aria-label="Minimum price"
          />
          <input
            type="number"
            max={range.maxPrice}
            placeholder="Max"
            defaultValue={searchParams.get("maxPrice") ?? ""}
            className="h-10 rounded-[8px] border border-border bg-card px-3 text-sm"
            onBlur={(event) => setParam("maxPrice", event.target.value || undefined)}
            aria-label="Maximum price"
          />
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Rating</legend>
        <div className="mt-3 space-y-2">
          <FilterOption checked={!searchParams.get("rating")} onChange={() => setParam("rating")} label="Any" />
          {[4, 3].map((rating) => (
            <FilterOption
              key={rating}
              checked={searchParams.get("rating") === String(rating)}
              onChange={() => setParam("rating", String(rating))}
              label={`${rating} stars & up`}
            />
          ))}
        </div>
      </fieldset>
      <button
        type="button"
        className="text-sm underline underline-offset-4"
        onClick={onReset}
      >
        Reset all
      </button>
    </div>
  );
}

function FilterOption({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm">
      <input type="radio" checked={checked} onChange={onChange} className="accent-foreground" />
      {label}
    </label>
  );
}
