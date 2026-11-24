import { ProductGridSkeleton } from "@/components/catalog/ProductGridSkeleton";

export default function SiteLoading() {
  return (
    <div className="container-lux py-10">
      <div className="mb-6 space-y-3">
        <div className="h-3 w-28 animate-shimmer rounded-full" />
        <div className="h-9 w-72 max-w-full animate-shimmer rounded-xl" />
        <div className="h-4 w-full max-w-xl animate-shimmer rounded-full" />
      </div>
      <ProductGridSkeleton />
    </div>
  );
}
