export default function Loading() {
  return (
    <div className="space-y-6" aria-busy="true">
      <div className="h-9 w-40 animate-pulse rounded bg-stone-200" />
      <div className="h-12 animate-pulse rounded-xl bg-stone-200" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="aspect-[4/5] animate-pulse rounded-2xl bg-stone-200" />
        ))}
      </div>
    </div>
  );
}
