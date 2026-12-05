"use client";

import Link from "next/link";
import RecetaCard from "@/components/RecetaCard";
import { useFavoritos } from "@/lib/favoritos";

// Client Component: los favoritos viven en localStorage, que solo existe en el navegador
export default function Favoritos() {
  const { favoritos, cargado } = useFavoritos();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Mis favoritos</h1>

      {!cargado ? (
        <p className="text-stone-500">Cargando tus favoritos...</p>
      ) : favoritos.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-5xl">♡</p>
          <p className="mt-4 text-stone-600">Aún no has guardado ninguna receta.</p>
          <Link
            href="/recetas"
            className="mt-6 inline-block rounded-lg bg-orange-600 px-5 py-2 text-white hover:bg-orange-700"
          >
            Explorar recetas
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {favoritos.map((r) => (
            <RecetaCard key={r.id} receta={r} />
          ))}
        </div>
      )}
    </div>
  );
}
