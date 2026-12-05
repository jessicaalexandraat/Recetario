# 🍳 Recetario

Aplicación web para explorar, buscar y guardar recetas, construida con **Next.js 16 (App Router)**, **TypeScript** y **Tailwind CSS** siguiendo la metodología de **Vibe Coding** (IA como copiloto de desarrollo).

🔗 **Demo en producción:** [COMPLETAR: https://tu-app.vercel.app]

## Funcionalidades

- Inicio con una receta sorpresa distinta en cada visita.
- Listado de recetas con buscador (con debounce).
- Detalle de cada receta: ingredientes e instrucciones.
- Favoritos guardados en el navegador (`localStorage`).
- Diseño responsive (menú móvil y grillas adaptables).
- Estados de carga (`loading.tsx`), de error (`error.tsx`) y de "no encontrado" (`not-found.tsx`).

## Rutas

| Ruta | Descripción | Tipo |
|---|---|---|
| `/` | Inicio con receta aleatoria | Server Component |
| `/recetas` | Listado y búsqueda | Server + Client (buscador) |
| `/recetas/[id]` | Detalle de receta | Server + Client (botón favorito) |
| `/favoritos` | Recetas guardadas | Client Component |
| `/acerca` | Información del proyecto | Server Component |
| `/api/recetas?q=` | Route Handler (API interna) | Route Handler |

## Tecnologías

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · API de [TheMealDB](https://www.themealdb.com/api.php)

## Instalación y uso

# 1. Clonar el repositorio
git clone [COMPLETAR: URL de tu repo]
cd recetario

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env.local        # en Windows: copy .env.example .env.local

# 4. Ejecutar en desarrollo
npm run dev

Abre <http://localhost:3000>.

Otros comandos: `npm run build` (compilar para producción), `npm start` (servir el build), `npm run lint`.

## Variables de entorno

| Variable | Descripción |
|---|---|
| `THEMEALDB_BASE_URL` | URL base de TheMealDB. Valor por defecto en `.env.example`. |

`.env.local` no se sube al repositorio (está en `.gitignore`); `.env.example` sirve de plantilla.

## Estructura

```
app/            Rutas (App Router), layouts, loading/error/not-found y Route Handler
components/     Navbar, RecetaCard, Buscador, BotonFavorito
lib/            Tipos, cliente de TheMealDB y hook de favoritos
```

## Proceso de desarrollo

El registro de prompts, iteraciones, decisiones técnicas y desafíos está en [VIBE_CODING.md](./VIBE_CODING.md).
