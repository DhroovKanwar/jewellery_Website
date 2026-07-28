import { Star } from "lucide-react";

export default function Stars({ rating = 0, size = 14, showValue = false, className = "" }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <div className={`inline-flex items-center gap-0.5 ${className}`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < full || (i === full && half);
        return (
          <Star
            key={i}
            size={size}
            className={filled ? "fill-[#c9a24a] text-[#c9a24a]" : "text-neutral-300"}
            strokeWidth={1.5}
          />
        );
      })}
      {showValue ? <span className="ml-1 text-xs text-neutral-600">{rating.toFixed(1)}</span> : null}
    </div>
  );
}
