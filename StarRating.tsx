interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
}

export function StarRating({ rating, reviewCount, size = "sm" }: StarRatingProps) {
  const stars = Array.from({ length: 5 }, (_, i) => {
    const filled = i < Math.floor(rating);
    const half = !filled && i < rating;
    return { filled, half };
  });

  const starSize = size === "sm" ? "text-xs" : "text-sm";

  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {stars.map((s, i) => (
          <span key={i} className={`${starSize} star-filled`}>
            {s.filled ? "★" : s.half ? "★" : <span className="star-empty">★</span>}
          </span>
        ))}
      </div>
      <span className={`${starSize} text-[#007185] hover:text-[#c7511f]`}>
        {rating.toFixed(1)}
        {reviewCount != null && <span className="text-muted-foreground ml-1">({reviewCount.toLocaleString()})</span>}
      </span>
    </div>
  );
}
