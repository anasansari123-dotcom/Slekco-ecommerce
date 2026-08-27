import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-foreground text-background hover:bg-foreground/90",
        accent: "bg-accent text-white hover:bg-accent/90",
        outline:
          "border border-foreground/15 bg-transparent hover:bg-foreground/5",
        ghost: "hover:bg-foreground/5",
        inverse: "bg-background text-foreground hover:bg-background/90",
      },
      size: {
        sm: "h-9 px-3.5 text-sm rounded-[6px]",
        md: "h-11 px-5 text-sm rounded-[8px]",
        lg: "h-12 px-6 text-[15px] rounded-[8px]",
        icon: "size-10 rounded-[8px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}

export { buttonVariants };
