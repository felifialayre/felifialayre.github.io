import type { Category } from './types'

export const categories: Category[] = [
  {
    id: 'distributed',
    glyph: '⇄',
    name: { es: 'Sistemas distribuidos y concurrencia', en: 'Distributed systems & concurrency' },
    blurb: {
      es: 'Coordinación entre procesos, middleware de mensajería y tolerancia a fallas.',
      en: 'Process coordination, messaging middleware and fault tolerance.',
    },
  },
  {
    id: 'systems',
    glyph: '⌘',
    name: { es: 'Sistemas y bajo nivel', en: 'Systems & low level' },
    blurb: {
      es: 'Kernel, filesystems, memoria y C/C++ sin red de contención.',
      en: 'Kernel, filesystems, memory and C/C++ without a safety net.',
    },
  },
  {
    id: 'networks',
    glyph: '◉',
    name: { es: 'Redes y protocolos', en: 'Networks & protocols' },
    blurb: {
      es: 'Protocolos sobre UDP, NAT y mediciones de red.',
      en: 'Protocols over UDP, NAT and network measurement.',
    },
  },
  {
    id: 'web',
    glyph: '◻',
    name: { es: 'Web y aplicaciones', en: 'Web & applications' },
    blurb: {
      es: 'Aplicaciones end-to-end, APIs y trabajo en equipo con metodologías ágiles.',
      en: 'End-to-end apps, APIs and agile teamwork.',
    },
  },
  {
    id: 'data',
    glyph: '∑',
    name: { es: 'Datos, algoritmos y ML', en: 'Data, algorithms & ML' },
    blurb: {
      es: 'Estructuras de datos, bases de datos y análisis sobre datasets reales.',
      en: 'Data structures, databases and analysis over real datasets.',
    },
  },
  {
    id: 'games',
    glyph: '◆',
    name: { es: 'Juegos y gráficos', en: 'Games & graphics' },
    blurb: {
      es: 'Motores, render y lógica de juego.',
      en: 'Engines, rendering and game logic.',
    },
  },
]
