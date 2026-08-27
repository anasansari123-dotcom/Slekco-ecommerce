import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[4px] bg-foreground px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-background",
        className,
      )}
    >
      {children}
    </span>
  );
}
