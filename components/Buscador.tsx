"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// Client Component: guarda lo que escribes con useState y, tras 400 ms sin teclear
// (debounce con useEffect), actualiza la URL para que el servidor busque.
export default function Buscador({ inicial }: { inicial: string }) {
  const [texto, setTexto] = useState(inicial);
  const router = useRouter();

  useEffect(() => {
    const q = texto.trim();
    if (q === inicial.trim()) return;
    const temporizador = setTimeout(() => {
      router.replace(q ? `/recetas?q=${encodeURIComponent(q)}` : "/recetas");
    }, 400);
    return () => clearTimeout(temporizador);
  }, [texto, inicial, router]);

  return (
    <input
      type="search"
      value={texto}
      onChange={(e) => setTexto(e.target.value)}
      placeholder="Busca una receta: pasta, chicken, cake..."
      className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
    />
  );
}
