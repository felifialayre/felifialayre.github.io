import type { Bilingual } from '../data/types'

/** Textos fijos de la interfaz. Los textos de los proyectos viven en src/data. */
export const ui = {
  navAbout: { es: 'Sobre mí', en: 'About' },
  navProjects: { es: 'Proyectos', en: 'Projects' },
  navContact: { es: 'Contacto', en: 'Contact' },
  heroCta: { es: 'Ver proyectos', en: 'See projects' },
  aboutTitle: { es: 'Sobre mí', en: 'About me' },
  skillsTitle: { es: 'Con qué trabajo', en: 'What I work with' },
  projectsTitle: { es: 'Proyectos', en: 'Projects' },
  projectsIntro: {
    es: 'Elegí una categoría para abrirla y clickeá un proyecto para ver el detalle.',
    en: 'Open a category and click a project to see the full story.',
  },
  builtWith: { es: 'Construido con', en: 'Built with' },
  sourceCode: { es: 'Código fuente', en: 'Source code' },
  viewDemo: { es: 'Ver demo', en: 'View demo' },
  noRepo: { es: 'Repositorio no disponible', en: 'Repository not available' },
  close: { es: 'Cerrar', en: 'Close' },
  projectCount: { es: 'proyectos', en: 'projects' },
  footer: { es: 'Hecho con React, Vite y Tailwind.', en: 'Built with React, Vite and Tailwind.' },
} satisfies Record<string, Bilingual>
