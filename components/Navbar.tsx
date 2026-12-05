"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const enlaces = [
  { href: "/", texto: "Inicio" },
  { href: "/recetas", texto: "Recetas" },
  { href: "/favoritos", texto: "Favoritos" },
  { href: "/acerca", texto: "Acerca" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);

  const activo = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold text-orange-600">
          🍳 Recetario
        </Link>

        <button
          type="button"
          className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm md:hidden"
          onClick={() => setAbierto(!abierto)}
          aria-expanded={abierto}
          aria-label="Abrir menú"
        >
          {abierto ? "✕" : "☰"}
        </button>

        <ul className="hidden gap-6 md:flex">
          {enlaces.map((e) => (
            <li key={e.href}>
              <Link
                href={e.href}
                className={
                  activo(e.href)
                    ? "font-semibold text-orange-600"
                    : "text-stone-600 hover:text-orange-600"
                }
              >
                {e.texto}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {abierto && (
        <ul className="border-t border-stone-200 bg-white px-4 py-2 md:hidden">
          {enlaces.map((e) => (
            <li key={e.href}>
              <Link
                href={e.href}
                onClick={() => setAbierto(false)}
                className={`block py-2 ${
                  activo(e.href) ? "font-semibold text-orange-600" : "text-stone-700"
                }`}
              >
                {e.texto}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
