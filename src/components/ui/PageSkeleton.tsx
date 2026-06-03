export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-2 min-[400px]:gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-xl border border-[var(--border)] bg-white">
          <div className="aspect-square animate-pulse bg-slate-200" />
          <div className="space-y-2 p-3">
            <div className="h-3 w-2/3 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
            <div className="h-8 w-full animate-pulse rounded-lg bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CatalogPageSkeleton() {
  return (
    <div className="page-container min-w-0 animate-pulse py-5 sm:py-8">
      <div className="mb-4 h-4 w-48 rounded bg-slate-200" />
      <div className="h-8 w-64 max-w-full rounded bg-slate-200" />
      <div className="mt-6 h-10 w-full rounded-lg bg-slate-200 lg:hidden" />
      <div className="mt-6 grid gap-6 lg:grid-cols-[240px_1fr]">
        <div className="hidden h-96 rounded-xl bg-slate-200 lg:block" />
        <ProductGridSkeleton />
      </div>
    </div>
  );
}

export function ProductPageSkeleton() {
  return (
    <div className="page-container min-w-0 animate-pulse py-5 sm:py-8">
      <div className="mb-4 h-4 w-56 rounded bg-slate-200" />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="aspect-square rounded-xl bg-slate-200" />
        <div className="space-y-4">
          <div className="h-8 w-3/4 rounded bg-slate-200" />
          <div className="h-6 w-1/3 rounded bg-slate-200" />
          <div className="h-24 w-full rounded bg-slate-200" />
          <div className="h-12 w-full rounded-lg bg-slate-200" />
        </div>
      </div>
    </div>
  );
}
