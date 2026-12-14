import { GRID_CLASS } from "./AnimeGrid.jsx";

// A card-shaped placeholder shown while anime load
export function CardSkeleton() {
  return (
    <div aria-hidden>
      <div className="nj-shimmer aspect-[2/3] rounded-lg" />
      <div className="nj-shimmer mt-2 h-3.5 w-4/5 rounded" />
      <div className="nj-shimmer mt-1.5 h-3 w-2/5 rounded" />
    </div>
  );
}

export function GridSkeleton({ count = 12 }) {
  return (
    <div className={GRID_CLASS} role="status" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => <CardSkeleton key={i} />)}
    </div>
  );
}
