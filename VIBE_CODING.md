# Proceso de Vibe Coding — Recetario

Aplicación Next.js 16 (App Router + TypeScript + Tailwind CSS) para explorar, buscar y guardar recetas, desarrollada con IA como copiloto.

## 1. Herramientas usadas

- **Claude (Anthropic):** planificación, generación de código, explicación de conceptos y diagnóstico de errores.
- **Next.js 16, TypeScript, Tailwind CSS 4** y la API gratuita **TheMealDB**.
- **VS Code** (terminal PowerShell en Windows), **GitHub** (repositorio) y **Vercel** (despliegue).

## 2. Prompts principales

### Prompt 1 — Planificación inicial
> Pegué el enunciado completo de la actividad evaluada y pedí ayuda para organizarla.

**Resultado:** propuesta de proyecto con las rutas, el flujo de commits, una guía para promptear y una plantilla de documentación.
**Ajustes que hice:** descarté el tema Pokémon sugerido y elegí **recetas**, porque me interesaba más.

### Prompt 2 — Definir cómo trabajar con la IA
> Expliqué que estoy aprendiendo a programar y pedí que la IA desarrollara la aplicación siguiendo todos los requisitos, pero guiándome paso a paso para entender la lógica y participar en las decisiones.

**Resultado:** un flujo en el que cada etapa incluye el código, una explicación breve y una pregunta de comprensión que yo respondo.

### Prompt 3 — Generación del proyecto completo
> Pedí el proyecto final en un archivo para descomprimir, subirlo a GitHub y que cubriera todos los requisitos del enunciado (4 rutas, API interna, Server y Client Components, useState/useEffect, responsive, loading y error UI, .env).

**Resultado:** el proyecto Recetario completo con README y plantilla de este documento.

### Prompt 5 — Verificación
> Reporté los resultados de las pruebas manuales y del build, y pedí continuar con la subida a GitHub.

## 3. Iteraciones

| # | Qué pedí | Qué salió mal o qué mejoré | Cómo lo corregí |
|---|---|---|---|
| 1 | Plan del proyecto | La temática sugerida no me interesaba | Cambié a recetas |
| 2 | Proyecto completo en un zip | El código generado no estaba probado | Lo probé en local antes de subirlo |
| 3 | Instalar dependencias | `npm install` falló con `ENOENT` | Revisé la ruta con `dir` y entré a la carpeta correcta (sección 5) |
| 4 | Ver la app en el navegador | Entré por la IP de red (`192.168.0.7:3000`) | Usé `http://localhost:3000` |
| 6 | Validar el build | — | Compiló sin errores y listó las rutas esperadas |

## 4. Decisiones técnicas

1. **`.env.local` y `.env.example`:** `.env.local` guarda la configuración real y no se sube a GitHub; `.env.example` es una plantilla pública que indica qué variables hay que definir.
2. **TheMealDB como API externa:** es gratuita y no necesita clave, lo que simplifica el despliegue.
3. **Capa de datos propia (`lib/mealdb.ts`) y Route Handler `/api/recetas`:** la API original usa nombres como `strMeal` o `strIngredient1`; se transforman a un formato propio y tipado (`nombre`, `ingredientes`) para que el resto del código sea más claro.
4. **Server Components para listado y detalle:** los datos se piden en el servidor y llegan al navegador ya listos.
5. **Client Components solo donde hace falta:** el buscador, el navbar móvil, el botón de favoritos y la página de favoritos necesitan reaccionar a lo que hace el usuario (`useState`, `useEffect`, eventos), y eso solo existe en el navegador. La página del listado solo recibe el texto de búsqueda desde la URL, así que se queda en el servidor.
6. **Favoritos en `localStorage`:** evita necesitar base de datos o inicio de sesión para un proyecto de este tamaño.
7. **`params` y `searchParams` como Promesas:** en Next.js 16 hay que usar `await`.
8. **Debounce de 400 ms en el buscador:** en lugar de buscar con cada letra, se espera a que el usuario deje de escribir y entonces se actualiza la URL; si sigue escribiendo, el temporizador anterior se cancela.

## 5. Desafíos encontrados y cómo se resolvieron

**5. Prueba del diseño responsive.**
El atajo de teclado de las herramientas del navegador no me funcionó; probé achicando la ventana y haciendo zoom con `Ctrl +`, y el menú cambió al botón de tres líneas (☰).

## 6. Validación del código generado

Antes de entregar no acepté el código a ciegas. Verifiqué en local que:
- el inicio muestra una receta aleatoria distinta al recargar;
- el buscador filtra resultados (por ejemplo, "pasta");
- el detalle muestra imagen, ingredientes e instrucciones;
- los favoritos se guardan, aparecen en su página y se pueden quitar;
- `/api/recetas?q=pasta` devuelve JSON;
- una receta inexistente muestra la pantalla "no encontrada";
- el diseño se adapta al ancho de la pantalla;
- `npm run build` compila sin errores.

## 7. Reflexión

- **Qué aprendí:** la diferencia entre Server Components (piden datos y muestran) y Client Components (reaccionan a lo que hace el usuario); para qué sirven `.env.local` y `.env.example`; y que un debounce evita peticiones innecesarias.
- **Qué validé de lo que generó la IA:** probé cada función en local y compilé el proyecto antes de subirlo.

