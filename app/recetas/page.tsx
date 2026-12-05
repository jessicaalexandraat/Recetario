import Buscador from "@/components/Buscador";
import RecetaCard from "@/components/RecetaCard";
import { buscarRecetas } from "@/lib/mealdb";

export const metadata = { title: "Recetas | Recetario" };

type Props = { searchParams: Promise<{ q?: string }> };

// Server Component: en Next.js 16 searchParams es una Promesa
export default async function Recetas({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const recetas = await buscarRecetas(q);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Recetas</h1>
        <p className="mt-1 text-stone-600">
          {q ? `Resultados para “${q}”` : "Explora nuestra colección"}
        </p>
      </div>

      <Buscador inicial={q} />

      {recetas.length === 0 ? (
        <p className="py-10 text-center text-stone-500">
          No encontramos recetas con ese nombre. Prueba con otra palabra (en inglés funciona mejor).
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {recetas.map((r) => (
            <RecetaCard
              key={r.id}
              receta={{ id: r.id, nombre: r.nombre, imagen: r.imagen, categoria: r.categoria }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
