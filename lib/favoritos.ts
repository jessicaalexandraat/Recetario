"use client";

import { useEffect, useState } from "react";
import type { RecetaResumen } from "./types";

const KEY = "recetario:favoritos";
const EVENTO = "recetario:favoritos-cambio";

function leer(): RecetaResumen[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as RecetaResumen[]) : [];
  } catch {
    return [];
  }
}

// Hook que guarda los favoritos en localStorage y mantiene sincronizados
// a todos los componentes que lo usan (tarjetas, detalle y página de favoritos).
export function useFavoritos() {
  const [favoritos, setFavoritos] = useState<RecetaResumen[]>([]);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    const actualizar = () => {
      setFavoritos(leer());
      setCargado(true);
    };
    actualizar();
    window.addEventListener(EVENTO, actualizar);
    window.addEventListener("storage", actualizar);
    return () => {
      window.removeEventListener(EVENTO, actualizar);
      window.removeEventListener("storage", actualizar);
    };
  }, []);

  const esFavorito = (id: string) => favoritos.some((f) => f.id === id);

  const alternar = (receta: RecetaResumen) => {
    const actuales = leer();
    const nuevos = actuales.some((f) => f.id === receta.id)
      ? actuales.filter((f) => f.id !== receta.id)
      : [...actuales, receta];
    localStorage.setItem(KEY, JSON.stringify(nuevos));
    window.dispatchEvent(new Event(EVENTO));
  };

  return { favoritos, cargado, esFavorito, alternar };
}
