import Link from "next/link";

export default function RecetaNoEncontrada() {
  return (
    <div className="py-16 text-center">
      <p className="text-5xl">🍽️</p>
      <h2 className="mt-4 text-2xl font-bold">Receta no encontrada</h2>
      <p className="mt-2 text-stone-600">Esa receta no existe o fue eliminada.</p>
      <Link href="/recetas" className="mt-6 inline-block rounded-lg bg-orange-600 px-5 py-2 text-white hover:bg-orange-700">
        Ver todas las recetas
      </Link>
    </div>
  );
}
