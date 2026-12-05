import { NextRequest, NextResponse } from "next/server";
import { buscarRecetas } from "@/lib/mealdb";

// GET /api/recetas?q=pasta
export async function GET(request: NextRequest) {
  try {
    const q = request.nextUrl.searchParams.get("q") ?? "";
    const recetas = await buscarRecetas(q);
    return NextResponse.json(recetas);
  } catch {
    return NextResponse.json(
      { error: "No se pudieron obtener las recetas" },
      { status: 500 }
    );
  }
}
