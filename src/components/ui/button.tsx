import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "btn-shine inline-flex items-center justify-center gap-2 font-medium tracking-[0.04em] transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-foreground text-background hover:bg-brand-gradient hover:text-white",
        accent: "bg-brand-gradient text-white hover:opacity-90",
        outline:
          "border border-foreground/20 bg-transparent hover:border-foreground hover:bg-foreground hover:text-background",
        ghost: "hover:bg-foreground/5",
        inverse: "bg-background text-foreground hover:bg-brand-gradient hover:text-white",
      },
      size: {
        sm: "h-9 px-4 text-sm rounded-[2px]",
        md: "h-11 px-5 text-sm rounded-[2px]",
        lg: "h-12 px-7 text-[13px] uppercase rounded-[2px]",
        icon: "size-10 rounded-full",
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
