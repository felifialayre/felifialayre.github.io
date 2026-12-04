# Portfolio — Felipe Fialayre

Sitio estático bilingüe (ES/EN) con los proyectos de la carrera. React + Vite + TypeScript + Tailwind + Framer Motion.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de producción a dist/
npm run preview  # sirve el build
npm run lint
```

## Agregar un proyecto

Todo el contenido vive en `src/data/`. Para sumar un proyecto, agregá un objeto a `src/data/projects.ts`:

```ts
{
  id: 'mi-proyecto',
  category: 'distributed',          // ver src/data/categories.ts
  title: 'Nombre del proyecto',
  year: '2026',
  course: { es: '...', en: '...' },
  summary: { es: '...', en: '...' },      // una línea, va en la card
  detail: [{ es: '...', en: '...' }],     // párrafos del modal
  stack: ['Python', 'Docker'],
  repoUrl: 'https://github.com/...',
  images: ['/img/captura.png'],           // archivos en public/img/
}
```

No hace falta tocar ningún componente.

## Deploy

GitHub Actions (`.github/workflows/deploy.yml`) buildea y publica en GitHub Pages en cada push a `main`.

Una sola vez, en el repo: **Settings → Pages → Source: GitHub Actions**.

> Si el sitio se sirve en `usuario.github.io/<repo>/` en vez de en la raíz,
> hay que poner `base: '/<repo>/'` en `vite.config.ts`.
