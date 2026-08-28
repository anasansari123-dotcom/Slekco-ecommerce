import Link from "next/link";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  action = "View all",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  action?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="eyebrow mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-brand-gradient" />
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl">{title}</h2>
        {description ? <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">{description}</p> : null}
      </div>
      {href ? (
        <Link
          href={href}
          className="text-[12px] font-semibold uppercase tracking-[0.18em] text-foreground/70 underline decoration-accent/40 underline-offset-8 transition-colors hover:text-foreground hover:decoration-accent"
        >
          {action}
        </Link>
      ) : null}
    </div>
  );
}
