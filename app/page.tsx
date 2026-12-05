import Image from "next/image";
import Link from "next/link";
import { recetaAleatoria } from "@/lib/mealdb";

// Cada visita muestra una receta distinta
export const dynamic = "force-dynamic";

export default async function Inicio() {
  const receta = await recetaAleatoria();

  return (
    <div className="space-y-10">
      <section className="rounded-3xl bg-orange-50 px-6 py-12 text-center">
        <h1 className="text-3xl font-bold text-stone-900 sm:text-5xl">¿Qué cocinamos hoy?</h1>
        <p className="mx-auto mt-4 max-w-xl text-stone-600">
          Busca entre cientos de recetas, mira sus ingredientes y guarda tus favoritas.
        </p>
        <Link
          href="/recetas"
          className="mt-6 inline-block rounded-lg bg-orange-600 px-6 py-3 font-medium text-white hover:bg-orange-700"
        >
          Explorar recetas
        </Link>
      </section>

      {receta && (
        <section>
          <h2 className="mb-4 text-xl font-semibold">Receta sorpresa del momento</h2>
          <Link
            href={`/recetas/${receta.id}`}
            className="grid overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md sm:grid-cols-2"
          >
            <div className="relative aspect-square sm:aspect-auto sm:min-h-72">
              <Image
                src={receta.imagen}
                alt={receta.nombre}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col justify-center p-6">
              <p className="text-sm uppercase tracking-wide text-orange-600">
                {receta.categoria} · {receta.area}
              </p>
              <h3 className="mt-2 text-2xl font-bold">{receta.nombre}</h3>
              <p className="mt-3 line-clamp-3 text-stone-600">{receta.instrucciones}</p>
              <span className="mt-4 font-medium text-orange-600">Ver receta →</span>
            </div>
          </Link>
        </section>
      )}
    </div>
  );
}
