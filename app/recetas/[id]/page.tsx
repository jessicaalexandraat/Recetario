import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BotonFavorito from "@/components/BotonFavorito";
import { obtenerReceta } from "@/lib/mealdb";

type Props = { params: Promise<{ id: string }> };

// En Next.js 16 params es una Promesa, por eso se usa await
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const receta = await obtenerReceta(id);
  return { title: receta ? `${receta.nombre} | Recetario` : "Receta no encontrada" };
}

export default async function DetalleReceta({ params }: Props) {
  const { id } = await params;
  const receta = await obtenerReceta(id);
  if (!receta) notFound();

  const pasos = receta.instrucciones.split(/\r?\n/).filter((p) => p.trim().length > 0);

  return (
    <article className="space-y-8">
      <Link href="/recetas" className="text-sm text-orange-600 hover:underline">
        ← Volver a recetas
      </Link>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl">
          <Image
            src={receta.imagen}
            alt={receta.nombre}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-4">
          <p className="text-sm uppercase tracking-wide text-orange-600">
            {receta.categoria} · {receta.area}
          </p>
          <h1 className="text-3xl font-bold">{receta.nombre}</h1>
          <BotonFavorito
            conTexto
            receta={{
              id: receta.id,
              nombre: receta.nombre,
              imagen: receta.imagen,
              categoria: receta.categoria,
            }}
          />
          <h2 className="pt-2 text-xl font-semibold">Ingredientes</h2>
          <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {receta.ingredientes.map((ing) => (
              <li key={ing.nombre} className="rounded-lg bg-stone-100 px-3 py-1.5 text-sm">
                <span className="font-medium">{ing.nombre}</span>
                {ing.medida && <span className="text-stone-500"> · {ing.medida}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Instrucciones</h2>
        <div className="space-y-3 leading-relaxed text-stone-700">
          {pasos.map((paso, i) => (
            <p key={i}>{paso}</p>
          ))}
        </div>
      </section>
    </article>
  );
}
