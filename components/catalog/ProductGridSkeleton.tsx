export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-gold-500/15 bg-cream-50"
        >
          <div className="aspect-[4/5] animate-shimmer" />
          <div className="space-y-2 p-3.5">
            <div className="h-2.5 w-16 animate-shimmer rounded-full" />
            <div className="h-4 w-full animate-shimmer rounded-full" />
            <div className="h-3 w-2/3 animate-shimmer rounded-full" />
            <div className="h-4 w-24 animate-shimmer rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
