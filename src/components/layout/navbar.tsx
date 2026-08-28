"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { SearchOverlay } from "@/components/layout/search-overlay";
import { Sheet } from "@/components/ui/sheet";
import { FREE_SHIPPING_THRESHOLD, NAV_LINKS } from "@/lib/constants";
import { getCartTotals } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/hooks/use-hydrated";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const hydrated = useHydrated();
  const items = useCartStore((state) => state.items);
  const saved = useWishlistStore((state) => state.items);
  const count = hydrated ? getCartTotals(items).count : 0;
  const wishCount = hydrated ? saved.length : 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="overflow-hidden bg-ink text-background">
        <div className="marquee-fade">
          <div className="marquee-track flex items-center gap-10 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em]">
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} className="flex shrink-0 items-center gap-10">
                <span>Complimentary shipping over {formatPrice(FREE_SHIPPING_THRESHOLD)}</span>
                <span className="text-accent">◆</span>
                <span>30-day considered returns</span>
                <span className="text-accent">◆</span>
                <span>Six houses. One standard.</span>
                <span className="text-accent">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-shadow",
          scrolled
            ? "border-border/80 bg-background/85 shadow-[0_12px_40px_-24px_rgb(17_16_14/0.45)] backdrop-blur-md"
            : "border-transparent bg-background/70 backdrop-blur-sm",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:h-[72px] sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="lg:hidden"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="size-5" />
            </button>
            <Logo />
          </div>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link text-[13px] font-medium tracking-wide text-foreground/70 transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              aria-label="Search"
              className="flex size-10 items-center justify-center transition-transform hover:scale-110 active:scale-95"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="size-[18px]" />
            </button>
            <Link href="/account" aria-label="Account" className="hidden size-10 items-center justify-center transition-transform hover:scale-110 sm:flex">
              <User className="size-[18px]" />
            </Link>
            <Link href="/wishlist" aria-label="Wishlist" className="relative hidden size-10 items-center justify-center transition-transform hover:scale-110 sm:flex">
              <Heart className="size-[18px]" />
              {wishCount > 0 ? (
                <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-foreground text-[10px] text-background">
                  {wishCount}
                </span>
              ) : null}
            </Link>
            <button
              type="button"
              aria-label="Open cart"
              className="relative flex size-10 items-center justify-center transition-transform hover:scale-110 active:scale-95"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag className="size-[18px]" />
              {count > 0 ? (
                <span
                  key={count}
                  className="badge-pop absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-brand-gradient text-[10px] text-white"
                >
                  {count}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </header>
      {searchOpen ? <SearchOverlay onClose={() => setSearchOpen(false)} /> : null}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <Sheet open={menuOpen} onClose={() => setMenuOpen(false)} side="left" title="Menu">
        <div className="flex items-center justify-between px-5 py-4">
          <Logo />
          <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
            <X className="size-5" />
          </button>
        </div>
        <nav className="flex flex-col gap-1 px-3" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-[10px] px-3 py-3 text-lg font-medium hover:bg-card"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/account" onClick={() => setMenuOpen(false)} className="rounded-[10px] px-3 py-3 text-lg font-medium hover:bg-card">
            Account
          </Link>
          <Link href="/wishlist" onClick={() => setMenuOpen(false)} className="rounded-[10px] px-3 py-3 text-lg font-medium hover:bg-card">
            Wishlist
          </Link>
        </nav>
      </Sheet>
    </>
  );
}
