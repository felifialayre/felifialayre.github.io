import type { Bilingual } from '../data/types'

/** Textos fijos de la interfaz. Los textos de los proyectos viven en src/data. */
export const ui = {
  navHome: { es: 'Inicio', en: 'Start' },
  navAbout: { es: 'Sobre mí', en: 'About' },
  navProjects: { es: 'Proyectos', en: 'Projects' },
  navContact: { es: 'Contacto', en: 'Contact' },

  heroCta: { es: 'Subir al tren', en: 'Board the train' },
  nextStation: { es: 'Próxima estación:', en: 'Next station:' },

  aboutTitle: { es: 'Sobre mí', en: 'About me' },
  skillsTitle: { es: 'Con qué trabajo', en: 'What I work with' },

  projectsTitle: { es: 'Proyectos', en: 'Projects' },
  projectsIntro: {
    es: 'Cada categoría es un ramal. Abrí uno y clickeá una estación para ver el proyecto completo.',
    en: 'Each category is a subway line. Open one and click a station to read the full project.',
  },
  lineLabel: { es: 'Ramal', en: 'Line' },
  stationCount: { es: 'estaciones', en: 'stations' },

  builtWith: { es: 'Construido con', en: 'Built with' },
  sourceCode: { es: 'Código fuente', en: 'Source code' },
  viewDemo: { es: 'Ver demo', en: 'View demo' },
  noRepo: { es: 'Repositorio no disponible', en: 'Repository not available' },
  close: { es: 'Cerrar', en: 'Close' },

  contactTitle: { es: 'Fin del recorrido', en: 'End of the line' },
  contactIntro: {
    es: 'Si llegaste hasta acá, escribime.',
    en: 'If you made it this far, get in touch.',
  },

  safetyWarning: {
    es: 'Por favor, permanezca detrás de la línea amarilla.',
    en: 'Please stand behind the yellow line.',
  },
  discoverProjects: { es: 'Descubrí mis proyectos', en: 'Discover my projects' },
  aboutCta: { es: 'Conocé más sobre mí', en: 'More about me' },
  back: { es: 'Volver', en: 'Back' },
  backHome: { es: 'Volver al inicio', en: 'Back to start' },
  backToLine: { es: 'Volver a la línea', en: 'Back to line' },
  notFound: { es: 'No encontramos esa estación.', en: 'We could not find that station.' },
  emptyLine: { es: 'Todavía no hay proyectos en esta línea.', en: 'No projects on this line yet.' },
  noImage: { es: 'Sin captura todavía', en: 'No screenshot yet' },
  pickALine: { es: 'Empezá por el mapa', en: 'Start with the map' },
  mapTitle: { es: 'Mis proyectos, en 6 líneas', en: 'My projects, on 6 lines' },
  mapHint: {
    es: 'Cada línea es una categoría. Clickeala para recorrer sus estaciones: cada estación es un proyecto.',
    en: 'Each line is a category. Click one to ride its stations: every station is a project.',
  },
  mapCaption: { es: 'Red de proyectos · Ciudad de Buenos Aires', en: 'Project network · City of Buenos Aires' },
} satisfies Record<string, Bilingual>
