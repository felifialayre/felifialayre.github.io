# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> Interacción en **español**. El usuario está aprendiendo: explicar el *por qué*, ofrecer opciones con recomendación. En ESTE proyecto el modo de trabajo acordado es **mixto**: Claude hace el andamiaje (config, deploy, estructura, componentes) y el usuario mete mano en **diseño y contenido**. (En el resto de `~/facu` la regla es más estricta: no editar sin pedir permiso.)

## Qué es

Portfolio web personal de **Felipe Fialayre** (estudiante de Ingeniería en Informática, FIUBA), bilingüe ES/EN, con estética **8-bit**, concepto **subte de Buenos Aires**. Deploy automático a GitHub Pages.

- **Repo**: `github.com/felifialayre/felifialayre.github.io` (público)
- **URL**: https://felifialayre.github.io/
- **Deploy**: push a `main` → GitHub Actions (`.github/workflows/deploy.yml`) buildea y publica. Pages ya está configurado con source = GitHub Actions.

## Comandos

```bash
npm run dev       # http://localhost:5173
npm run build     # tsc -b && vite build -> dist/
npm run preview   # sirve el build
npm run lint      # oxlint
```

## Arquitectura

**Stack**: Vite + React 19 + TypeScript + Tailwind v4 (plugin `@tailwindcss/vite`, sin archivo de config) + Framer Motion. Sin react-router.

### Las tres decisiones que hay que entender antes de tocar nada

1. **El contenido es data, no markup.** Todo vive en `src/data/`:
   - `types.ts` — `Bilingual = {es, en}`, `Project`, `Category`.
   - `categories.ts` — las 6 líneas, cada una con `line` (A/B/C/D/E/H), `hex`, nombre y nombre corto.
   - `projects.ts` — **única fuente de verdad** de los proyectos. Agregar uno = agregar un objeto. Los componentes nunca nombran un proyecto concreto.
   - `profile.ts` — bio, skills, links.

2. **Router propio sobre el hash** (`src/router.ts`, ~45 líneas). Rutas:
   - `#/` home · `#/linea/<categoryId>` recorrido · `#/linea/<cat>/<projectId>` con la ficha abierta abajo · `#/sobre-mi` (es una **sección de la home**, no otra vista: el router devuelve `{view:'home', anchor:'sobre-mi'}` y `App` scrollea).
   - Se eligió hash sobre `react-router` para evitar rewrites en Pages y porque son 4 vistas.

3. **El mapa NO está dibujado a mano.** El contorno de CABA sale del límite administrativo de OpenStreetMap (relación 3082668) y los recorridos de las líneas son estaciones reales del subte, todo proyectado con la misma función. El generador está en `scripts/gen-caba-map.py`: se corre a mano y su salida se pega en `CabaMap.tsx`. **Si hay que retocar el mapa, se ajusta el generador, no los números a ojo** — ese fue el error de las primeras tres iteraciones.

4. **Mapa SVG + pastillas HTML alineados por aspect-ratio.** En `CabaMap.tsx` el contenedor tiene exactamente la relación de aspecto del `viewBox`, y las pastillas se posicionan en **porcentaje de las coordenadas del viewBox**. Así nunca se desalinean. Si se cambia `VB`, las pastillas siguen solas.

### Temas y colores

- **Todos los colores son variables CSS** definidas en `@theme` (`src/index.css`) y **sobreescritas** en `:root[data-theme='light']`. `src/theme.tsx` pone `data-theme` en el `<html>` y lo persiste.
- Por eso **nunca hardcodear un color** en un componente, y **nunca usar `bg-night` como fondo**: en tema claro `--color-night` es tinta oscura (sirve para texto sobre amarillo). Para fondos usar `bg-platform`, `bg-sky-top`, `bg-sky-bot`.
- La paleta de ramales sigue los colores del subte porteño, con una variante más oscura para el tema claro.

### Fondo animado

`PixelBackground.tsx` es todo SVG con `shape-rendering: crispEdges`. Noche: estrellas, luna, **bichitos de luz**. Día: sol, nubes, **pajaritos**. Dos capas de skyline con parallax + un tren que cruza. Los edificios se generan con un **PRNG sembrado** (`makeRandom`) para que el skyline sea idéntico entre recargas. Todas las animaciones se apagan con `prefers-reduced-motion`.

### Tipografía

**Departure Mono** (Helena Zhang, SIL OFL 1.1) **auto-hosteada** en `public/fonts/` — NO está en Google Fonts. Viene en un solo grosor, por eso hay un `font-weight: 400` forzado: la negrita sintética en una pixel font se ve sucia. **Inter** desde Google Fonts para los párrafos. La licencia de Departure Mono se sirve en `public/fonts/DepartureMono-LICENSE.txt` (requisito de la OFL).

## PENDIENTE

### Contenido (lo próximo, y lo más importante)
1. **Descripciones reales de los proyectos.** Hoy 15 de 17 tienen `detail: [{ es: 'TODO...' }]`. Los `summary`, `stack` y `year` fueron **inferidos de nombres de carpeta y repos, NO verificados contra el código** — hay que revisarlos uno por uno. El único verificado es `tp-coordinacion`.
2. **`profile.ts`**: bio real (hoy es un TODO), LinkedIn y email (hoy vacíos, por eso no aparecen en Contacto).
3. **Capturas de pantalla** de los proyectos → `public/img/`, referenciadas en `images: []`. Hoy todas las tarjetas muestran el degradé de fallback con la letra del ramal.
4. **Decidir qué proyectos entran y cuáles no.** Quedó pendiente descartar mini-proyectos viejos. Falta revisar el inventario completo de `~/facu`.
5. **Repos faltantes**: `algo2-go`, `cdd` y `sistema-turnos` no tienen `repoUrl` (no existen o están en GitLab privado). Varios proyectos apuntan a **repos de orgs de cátedra o de compañeros**, que pueden volverse privados o desaparecer → conviene forkear a `felifialayre` y actualizar los links.

### Diseño / técnico
6. **Responsive en celular**: el mapa de CABA queda apretado y las pastillas se superponen. Falta una versión apilada o un mapa simplificado para pantallas angostas.
7. **Tema claro**: funciona pero falta pasada de contraste, sobre todo en las tarjetas y el skyline.
9. **SEO / compartir**: falta `og:image`, favicon propio (hoy el default de Vite) y `lang` dinámico según el idioma elegido.
10. **Accesibilidad**: revisar foco visible en las pastillas y tarjetas, y el contraste del texto atenuado (`text-cream/45`).

## Historial de decisiones (para no repetir discusiones)

- **Concepto**: se eligió subte sobre terminal retro, red de nodos y viaje espacial. Motivo: el menos repetido y el mapa funciona como navegación.
- **Navegación**: se pasó de scroll único a **tres vistas** (home → línea → proyecto). El proyecto NO abre en pantalla aparte ni en modal: se despliega **debajo del recorrido**, dejando las estaciones visibles.
- **Estética**: se descartó foto de fondo (riesgo de "muy AI") a favor de pixel art generado por código.
- **Paleta**: se descartó violeta/rosa. Hoy es azul profundo + amarillo de seguridad + verde agua de acento.
- **Tipografía**: se probaron Pixelify Sans y Silkscreen antes de Departure Mono.
- **Header**: centrado, sin logo ni nombre a la izquierda (decisión del usuario).
