export default function Loading() {
  return (
    <div className="grid gap-8 md:grid-cols-2" aria-busy="true">
      <div className="aspect-square animate-pulse rounded-2xl bg-stone-200" />
      <div className="space-y-4">
        <div className="h-4 w-32 animate-pulse rounded bg-stone-200" />
        <div className="h-9 w-3/4 animate-pulse rounded bg-stone-200" />
        <div className="h-32 animate-pulse rounded bg-stone-200" />
      </div>
    </div>
  );
}
