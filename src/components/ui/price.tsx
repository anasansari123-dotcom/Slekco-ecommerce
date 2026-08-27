import { formatPrice } from "@/lib/format";
import { discountPercent } from "@/lib/utils";

export function Price({
  price,
  originalPrice,
}: {
  price: number;
  originalPrice?: number;
}) {
  const discount = discountPercent(price, originalPrice);

  return (
    <div className="flex flex-wrap items-baseline gap-2">
      <span className="text-base font-semibold">{formatPrice(price)}</span>
      {originalPrice && originalPrice > price ? (
        <span className="text-sm text-muted line-through">{formatPrice(originalPrice)}</span>
      ) : null}
      {discount ? <span className="text-xs font-semibold text-accent">{discount}% off</span> : null}
    </div>
  );
}
