import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { Container } from "@/components/ui/container";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/products", label: "All Products" },
      { href: "/products?sort=newest", label: "New Arrivals" },
      { href: "/products?sort=rating", label: "Best Sellers" },
      { href: "/categories", label: "Categories" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/careers", label: "Careers" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/help", label: "Help Center" },
      { href: "/shipping", label: "Shipping" },
      { href: "/returns", label: "Returns" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

const social = [
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://facebook.com", label: "Facebook" },
  { href: "https://x.com", label: "Twitter/X" },
  { href: "https://linkedin.com", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-background">
      <Container className="py-10 sm:py-16 lg:py-20">
        <p className="font-display text-4xl leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
          Shop quieter.
        </p>
        <div className="mt-8 grid grid-cols-3 gap-x-3 gap-y-8 border-t border-background/15 pt-8 sm:mt-12 sm:gap-x-6 sm:pt-12 lg:grid-cols-5 lg:gap-10">
          <div className="col-span-3 lg:col-span-2">
            <div className="inline-flex rounded-md bg-background px-3 py-2">
              <Logo size="footer" />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-background/65">
              A house of independent labels — objects chosen for materials, making, and the way they live with you.
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent sm:text-[11px] sm:tracking-[0.22em]">
                {column.title}
              </p>
              <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-background/80 transition-colors hover:text-background sm:text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-background/15 pt-5 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
          <p className="text-xs text-background/50 sm:text-sm">© 2026 Slekco. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 sm:gap-x-5">
            {social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-background/70 transition-colors hover:text-accent sm:text-sm"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
