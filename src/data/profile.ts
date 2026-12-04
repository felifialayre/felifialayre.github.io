import type { Bilingual } from './types'

export const profile = {
  name: 'Felipe Fialayre',
  /** TODO: ajustar a gusto. */
  role: {
    es: 'Estudiante de Ingeniería en Informática — FIUBA',
    en: 'Computer Engineering student — FIUBA',
  } satisfies Bilingual,
  tagline: {
    es: 'Construyo sistemas distribuidos, trabajo cerca del sistema operativo y me divierto rompiendo cosas para entender cómo funcionan.',
    en: 'I build distributed systems, work close to the operating system, and enjoy breaking things to understand how they work.',
  } satisfies Bilingual,
  bio: [
    {
      es: 'TODO: dos o tres párrafos contando quién sos, qué te interesa y qué buscás.',
      en: 'TODO: two or three paragraphs about who you are, what interests you and what you are looking for.',
    },
  ] satisfies Bilingual[],
  skills: [
    { group: { es: 'Lenguajes', en: 'Languages' }, items: ['Python', 'C', 'C++', 'Go', 'Rust', 'TypeScript', 'Ruby', 'SQL'] },
    { group: { es: 'Infraestructura', en: 'Infrastructure' }, items: ['Docker', 'Docker Compose', 'RabbitMQ', 'Linux', 'Git', 'CI/CD'] },
    { group: { es: 'Datos', en: 'Data' }, items: ['PostgreSQL', 'MongoDB', 'Pandas', 'NumPy'] },
  ],
  links: {
    github: 'https://github.com/felifialayre',
    /** TODO: completar o borrar. */
    linkedin: '',
    email: '',
  },
}
