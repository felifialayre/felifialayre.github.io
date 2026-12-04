/** Texto que existe en los dos idiomas. */
export type Bilingual = { es: string; en: string }

export type CategoryId =
  | 'distributed'
  | 'systems'
  | 'networks'
  | 'web'
  | 'data'
  | 'games'

export type Category = {
  id: CategoryId
  name: Bilingual
  blurb: Bilingual
  /** Emoji o inicial que se muestra en la cabecera de la categoría. */
  glyph: string
}

export type Project = {
  id: string
  category: CategoryId
  title: string
  /** Una línea para la card. */
  summary: Bilingual
  /** Párrafos para el modal de detalle. */
  detail: Bilingual[]
  stack: string[]
  year: string
  /** Materia / contexto académico. */
  course: Bilingual
  repoUrl?: string
  demoUrl?: string
  /** Rutas dentro de /public, ej: '/img/tp-coordinacion.png' */
  images?: string[]
}
