import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <p className="text-6xl">🔍</p>
      <h1 className="mt-4 text-2xl font-bold">Página no encontrada</h1>
      <p className="mt-2 text-stone-600">La página que buscas no existe.</p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-orange-600 px-5 py-2 text-white hover:bg-orange-700">
        Volver al inicio
      </Link>
    </div>
  );
}
