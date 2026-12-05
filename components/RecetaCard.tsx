import Image from "next/image";
import Link from "next/link";
import BotonFavorito from "./BotonFavorito";
import type { RecetaResumen } from "@/lib/types";

export default function RecetaCard({ receta }: { receta: RecetaResumen }) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md">
      <Link href={`/recetas/${receta.id}`} className="block">
        <div className="relative aspect-square">
          <Image
            src={receta.imagen}
            alt={receta.nombre}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="p-3">
          <h3 className="line-clamp-1 font-semibold text-stone-900">{receta.nombre}</h3>
          <p className="text-sm text-stone-500">{receta.categoria}</p>
        </div>
      </Link>
      <div className="absolute right-2 top-2">
        <BotonFavorito receta={receta} />
      </div>
    </article>
  );
}
