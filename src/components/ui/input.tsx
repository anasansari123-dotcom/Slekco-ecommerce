import { cn } from "@/lib/utils";

export const Input = ({
  className,
  ref,
  ...props
}: React.ComponentProps<"input">) => {
  return (
    <input
      ref={ref}
      className={cn(
        "h-11 w-full rounded-[2px] border border-border bg-card px-3.5 text-sm text-foreground placeholder:text-muted/80",
        "focus:border-foreground/30",
        className,
      )}
      {...props}
    />
  );
};
