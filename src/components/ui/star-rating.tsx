import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({
  rating,
  count,
  size = "sm",
}: {
  rating: number;
  count?: number;
  size?: "sm" | "md";
}) {
  return (
    <div className="flex items-center gap-1.5 text-muted">
      <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className={cn(
              size === "sm" ? "size-3.5" : "size-4",
              index < Math.round(rating) ? "fill-foreground text-foreground" : "text-border",
            )}
          />
        ))}
      </div>
      <span className="text-xs">
        {rating.toFixed(1)}
        {typeof count === "number" ? ` · ${count}` : null}
      </span>
    </div>
  );
}
