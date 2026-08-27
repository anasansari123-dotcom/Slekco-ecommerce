export const SITE_NAME = "Slekco";
export const SITE_TAGLINE = "Discover Brands. Shop Better.";
export const SITE_DESCRIPTION =
  "Slekco is a premium multipurpose marketplace for thoughtfully selected products from brands you'll love.";

export const FREE_SHIPPING_THRESHOLD = 4999;
export const STANDARD_SHIPPING = 99;

export const NAV_LINKS = [
  { href: "/products", label: "Shop" },
  { href: "/categories", label: "Categories" },
  { href: "/brands", label: "Brands" },
  { href: "/products?sort=newest", label: "New Arrivals" },
] as const;

export const MOODS = [
  {
    slug: "quiet-luxury",
    label: "Quiet Luxury",
    query: "mono aura",
    line: "Restrained palettes. Better materials.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.1.0&auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "weekend-reset",
    label: "Weekend Reset",
    query: "lifestyle sports",
    line: "Slow mornings. Easy layers.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.1.0&auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "work-from-home",
    label: "Work From Home",
    query: "home electronics",
    line: "Desk objects that earn their place.",
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?ixlib=rb-4.1.0&auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "city-edit",
    label: "City Edit",
    query: "fashion footwear",
    line: "Sharp lines for the commute.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.1.0&auto=format&fit=crop&w=1200&q=80",
  },
] as const;
