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
      <div className="max-w-xl">
        {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        {description ? <p className="mt-3 text-[15px] leading-relaxed text-muted">{description}</p> : null}
      </div>
      {href ? (
        <Link
          href={href}
          className="text-sm font-medium underline decoration-foreground/20 underline-offset-4 hover:decoration-foreground"
        >
          {action}
        </Link>
      ) : null}
    </div>
  );
}
