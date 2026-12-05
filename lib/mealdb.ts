import type { Receta } from "./types";

const BASE_URL = process.env.THEMEALDB_BASE_URL;

type MealRaw = Record<string, string | null>;

// Convierte la respuesta de la API (campos strIngredient1..20) a nuestro tipo limpio
function mapearReceta(meal: MealRaw): Receta {
  const ingredientes = [];
  for (let i = 1; i <= 20; i++) {
    const nombre = meal[`strIngredient${i}`]?.trim();
    const medida = meal[`strMeasure${i}`]?.trim() ?? "";
    if (nombre) ingredientes.push({ nombre, medida });
  }
  return {
    id: meal.idMeal ?? "",
    nombre: meal.strMeal ?? "",
    categoria: meal.strCategory ?? "",
    area: meal.strArea ?? "",
    imagen: meal.strMealThumb ?? "",
    instrucciones: meal.strInstructions ?? "",
    ingredientes,
  };
}

async function pedir(endpoint: string, fresco = false): Promise<Receta[]> {
  if (!BASE_URL) throw new Error("Falta THEMEALDB_BASE_URL en .env.local");
  const res = await fetch(
    `${BASE_URL}/${endpoint}`,
    fresco ? { cache: "no-store" } : { next: { revalidate: 3600 } }
  );
  if (!res.ok) throw new Error(`Error de la API: ${res.status}`);
  const data = await res.json();
  return (data.meals ?? []).map(mapearReceta);
}

export function buscarRecetas(texto: string) {
  return pedir(`search.php?s=${encodeURIComponent(texto || "a")}`);
}

export async function obtenerReceta(id: string) {
  const recetas = await pedir(`lookup.php?i=${encodeURIComponent(id)}`);
  return recetas[0] ?? null;
}

export async function recetaAleatoria() {
  const recetas = await pedir("random.php", true);
  return recetas[0] ?? null;
}
