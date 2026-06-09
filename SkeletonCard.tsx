export function SkeletonCard() {
  return (
    <div className="bg-white rounded border border-gray-200 p-3 flex flex-col gap-2">
      <div className="skeleton-shimmer rounded h-48 w-full" />
      <div className="skeleton-shimmer rounded h-3 w-3/4" />
      <div className="skeleton-shimmer rounded h-3 w-1/2" />
      <div className="skeleton-shimmer rounded h-4 w-1/3" />
      <div className="skeleton-shimmer rounded h-8 w-full mt-auto" />
    </div>
  );
}

export function SkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
      {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} />)}
    </div>
  );
}
