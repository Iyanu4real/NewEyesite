import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

type ProductRatingProps = {
  rating: number;
  stock: number;
  className?: string;
};

export function ProductRating({ rating, stock, className }: ProductRatingProps) {
  return (
    <p className={cn("mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground", className)}>
      <Star aria-hidden="true" className="h-3.5 w-3.5 shrink-0 fill-current text-primary" />
      <span>
        <span className="font-semibold text-foreground">{rating.toFixed(1)}</span> ({stock} in stock)
      </span>
    </p>
  );
}
