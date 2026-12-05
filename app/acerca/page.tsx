export const metadata = { title: "Acerca | Recetario" };

export default function Acerca() {
  return (
    <article className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-3xl font-bold">Acerca de Recetario</h1>
      <p className="text-stone-700">
        Recetario es una aplicación web hecha con Next.js (App Router), TypeScript y Tailwind CSS
        como proyecto de aprendizaje, usando la metodología de Vibe Coding con IA como copiloto.
      </p>
      <h2 className="pt-2 text-xl font-semibold">Qué incluye</h2>
      <ul className="list-disc space-y-1 pl-6 text-stone-700">
        <li>Buscador de recetas con datos de TheMealDB.</li>
        <li>Detalle con ingredientes e instrucciones.</li>
        <li>Favoritos guardados en tu navegador.</li>
        <li>Diseño adaptable a móvil y escritorio.</li>
      </ul>
    </article>
  );
}
