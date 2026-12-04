import type { Category } from './types'

/** Cada categoría es un ramal del subte, con su letra y su color real. */
export const categories: Category[] = [
  {
    id: 'distributed',
    line: 'A',
    hex: '#00a5df',
    color: 'text-line-a',
    name: { es: 'Sistemas distribuidos y concurrencia', en: 'Distributed systems & concurrency' },
    short: { es: 'Distribuidos', en: 'Distributed' },
    blurb: {
      es: 'Coordinación entre procesos, middleware de mensajería y tolerancia a fallas.',
      en: 'Process coordination, messaging middleware and fault tolerance.',
    },
  },
  {
    id: 'systems',
    line: 'B',
    hex: '#e2241a',
    color: 'text-line-b',
    name: { es: 'Sistemas y bajo nivel', en: 'Systems & low level' },
    short: { es: 'Sistemas', en: 'Systems' },
    blurb: {
      es: 'Kernel, filesystems, memoria y C/C++ sin red de contención.',
      en: 'Kernel, filesystems, memory and C/C++ without a safety net.',
    },
  },
  {
    id: 'networks',
    line: 'C',
    hex: '#1f6fc4',
    color: 'text-line-c',
    name: { es: 'Redes y protocolos', en: 'Networks & protocols' },
    short: { es: 'Redes', en: 'Networks' },
    blurb: {
      es: 'Protocolos sobre UDP, NAT y mediciones de red.',
      en: 'Protocols over UDP, NAT and network measurement.',
    },
  },
  {
    id: 'web',
    line: 'D',
    hex: '#009c44',
    color: 'text-line-d',
    name: { es: 'Web y aplicaciones', en: 'Web & applications' },
    short: { es: 'Web', en: 'Web' },
    blurb: {
      es: 'Aplicaciones end-to-end, APIs y trabajo en equipo con metodologías ágiles.',
      en: 'End-to-end apps, APIs and agile teamwork.',
    },
  },
  {
    id: 'data',
    line: 'E',
    hex: '#8b3fb0',
    color: 'text-line-e',
    name: { es: 'Datos, algoritmos y ML', en: 'Data, algorithms & ML' },
    short: { es: 'Datos', en: 'Data' },
    blurb: {
      es: 'Estructuras de datos, bases de datos y análisis sobre datasets reales.',
      en: 'Data structures, databases and analysis over real datasets.',
    },
  },
  {
    id: 'games',
    line: 'H',
    hex: '#ffd400',
    color: 'text-line-h',
    name: { es: 'Juegos y gráficos', en: 'Games & graphics' },
    short: { es: 'Juegos', en: 'Games' },
    blurb: {
      es: 'Motores, render y lógica de juego.',
      en: 'Engines, rendering and game logic.',
    },
  },
]
