"use client";

export default function ErrorDetalle({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="py-16 text-center">
      <p className="text-5xl">😕</p>
      <h2 className="mt-4 text-2xl font-bold">No pudimos cargar esta receta</h2>
      <p className="mt-2 text-stone-600">{error.message}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-lg bg-orange-600 px-5 py-2 text-white hover:bg-orange-700"
      >
        Intentar de nuevo
      </button>
    </div>
  );
}
