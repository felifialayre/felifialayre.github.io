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
  /** Letra del ramal, como en el subte: A, B, C, D, E, H. */
  line: string
  name: Bilingual
  /** Nombre corto, para el mapa de red del hero. */
  short: Bilingual
  blurb: Bilingual
  /** Clase de Tailwind con el color del ramal, ej. 'text-line-a'. */
  color: string
  /** Color crudo, para SVG y estilos inline. */
  hex: string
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
