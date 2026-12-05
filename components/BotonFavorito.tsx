"use client";

import { useFavoritos } from "@/lib/favoritos";
import type { RecetaResumen } from "@/lib/types";

type Props = { receta: RecetaResumen; conTexto?: boolean };

export default function BotonFavorito({ receta, conTexto = false }: Props) {
  const { esFavorito, alternar, cargado } = useFavoritos();
  const activo = cargado && esFavorito(receta.id);

  return (
    <button
      type="button"
      onClick={() => alternar(receta)}
      aria-pressed={activo}
      aria-label={activo ? "Quitar de favoritos" : "Agregar a favoritos"}
      className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-lg shadow transition ${
        activo ? "bg-red-500 text-white" : "bg-white/90 text-stone-700 hover:bg-white"
      }`}
    >
      <span>{activo ? "♥" : "♡"}</span>
      {conTexto && (
        <span className="text-sm font-medium">
          {activo ? "En favoritos" : "Guardar en favoritos"}
        </span>
      )}
    </button>
  );
}
