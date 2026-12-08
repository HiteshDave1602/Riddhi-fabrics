import type { Rating } from "@/data/fabrics";

const LEVEL: Record<Rating, number> = { Excellent: 4, Good: 3, Fair: 2, Poor: 1 };
const TONE: Record<Rating, string> = {
  Excellent: "bg-leaf",
  Good: "bg-leaf/75",
  Fair: "bg-[#C9A227]",
  Poor: "bg-[#C2593F]",
};

/** Resistance rating: the word (always shown) plus 4 dots for quick scanning. */
export function RatingBadge({ rating }: { rating: Rating }) {
  const level = LEVEL[rating];
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="inline-flex gap-1" aria-hidden="true">
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className={`size-2 rounded-full ${i <= level ? TONE[rating] : "bg-line"}`} />
        ))}
      </span>
      <span className="font-medium text-charcoal">{rating}</span>
    </span>
  );
}
