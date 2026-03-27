import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

type RatingPillProps = {
  rating: number;
  label?: string;
  className?: string;
};

export function RatingPill({
  rating,
  label = "Редакционный рейтинг",
  className
}: RatingPillProps) {
  return (
    <span
      aria-label={`${label}: ${rating.toFixed(1)}`}
      title={label}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 ring-1 ring-amber-200",
        className
      )}
    >
      <Star className="h-3.5 w-3.5 fill-current" />
      <span>{rating.toFixed(1)}</span>
    </span>
  );
}
