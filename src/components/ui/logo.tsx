import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  size = "nav",
}: {
  className?: string;
  size?: "nav" | "footer";
}) {
  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label="Slekco home"
    >
      <Image
        src="/brand/logo.png"
        alt="Slekco"
        width={542}
        height={208}
        className={cn(
          "w-auto object-contain object-left",
          size === "nav" && "h-9 sm:h-10",
          size === "footer" && "h-12 sm:h-[3.25rem]",
        )}
        priority={size === "nav"}
      />
    </Link>
  );
}
