export type Ingrediente = {
  nombre: string;
  medida: string;
};

export type Receta = {
  id: string;
  nombre: string;
  categoria: string;
  area: string;
  imagen: string;
  instrucciones: string;
  ingredientes: Ingrediente[];
};

// Versión reducida que usamos en tarjetas y favoritos
export type RecetaResumen = Pick<Receta, "id" | "nombre" | "imagen" | "categoria">;
