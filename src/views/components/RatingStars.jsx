import { Star } from "lucide-react";

export default function RatingStars({ rating, reviews, size = 14 }) {
  return (
    <div className="flex items-center gap-1 text-sm">
      <Star size={size} className="fill-lime text-lime" strokeWidth={1.5} />
      <span className="font-semibold text-ink">{rating.toFixed(1)}</span>
      {reviews !== undefined && (
        <span className="text-graphite">({reviews})</span>
      )}
    </div>
  );
}
