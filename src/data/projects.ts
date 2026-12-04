import type { Project } from './types'

/**
 * ÚNICA fuente de verdad del portfolio.
 * Para agregar un proyecto: copiá un objeto, cambiá los campos. Nada más.
 * Los componentes no saben de proyectos concretos.
 *
 * TODO: faltan ~25 proyectos de ~/facu. Ver inventario en ../../CLAUDE.md (PARTE 1).
 */
export const projects: Project[] = [
  {
    id: 'tp-coordinacion',
    category: 'distributed',
    title: 'Control de stock distribuido',
    year: '2026',
    course: { es: 'Sistemas Distribuidos — FIUBA', en: 'Distributed Systems — FIUBA' },
    summary: {
      es: 'Pipeline de filtros sobre RabbitMQ con terminación distribuida por conteo.',
      en: 'Filter pipeline over RabbitMQ with count-based distributed termination.',
    },
    detail: [
      {
        es: 'Sistema de control de stock de una verdulería: el cliente envía pares (fruta, cantidad) por TCP y el sistema devuelve el top N de frutas por cantidad total. El pipeline atraviesa un gateway, una etapa de suma, una de agregación y un join, comunicados por colas y exchanges de RabbitMQ.',
        en: 'Grocery stock control system: the client sends (fruit, amount) pairs over TCP and the system returns the top N fruits by total amount. The pipeline goes through a gateway, a sum stage, an aggregation stage and a join, all communicating over RabbitMQ queues and exchanges.',
      },
      {
        es: 'El problema central es la coordinación del fin de stream entre réplicas: con N sumadores repartiéndose la ingesta, el EOF de un cliente lo lee un solo proceso. La solución final descarta los enfoques que dependían del orden de entrega del middleware y usa una barrera por conteo distribuido: cada réplica difunde cuántos mensajes consumió y recién descarga su partición cuando la suma iguala el total anunciado por el gateway. El predicado es monótono, así que es correcto en cualquier orden de llegada.',
        en: 'The core problem is coordinating end-of-stream across replicas: with N summers splitting the ingest, a single process reads each client EOF. The final solution drops every approach that relied on middleware delivery order and uses a distributed counting barrier: each replica broadcasts how many messages it consumed and only flushes its partition once the sum matches the total announced by the gateway. The predicate is monotonic, so it is correct under any arrival order.',
      },
      {
        es: 'Escala en tres ejes independientes —cantidad de clientes, volumen de datos y cantidad de réplicas de cada etapa— validado con cinco escenarios de docker-compose, incluido uno con nombres de contenedor ofuscados para verificar que nada esté hardcodeado.',
        en: 'It scales on three independent axes —number of clients, data volume and replica count per stage— validated with five docker-compose scenarios, including one with obfuscated container names to verify nothing is hardcoded.',
      },
    ],
    stack: ['Python', 'RabbitMQ', 'Docker', 'Docker Compose'],
    repoUrl: 'https://github.com/felifialayre/tp-coordinacion',
    images: [],
  },
  {
    id: 'tp-mom',
    category: 'distributed',
    title: 'Middleware orientado a mensajes',
    year: '2026',
    course: { es: 'Sistemas Distribuidos — FIUBA', en: 'Distributed Systems — FIUBA' },
    summary: {
      es: 'Implementación de una capa de mensajería sobre RabbitMQ con interfaz propia.',
      en: 'A messaging layer built on RabbitMQ behind a custom interface.',
    },
    detail: [
      {
        es: 'TODO: completar con la descripción real del trabajo.',
        en: 'TODO: fill in with the real project description.',
      },
    ],
    stack: ['Python', 'RabbitMQ', 'Docker'],
    repoUrl: 'https://github.com/felifialayre/tp-mom',
    images: [],
  },
  {
    id: 'lujan',
    category: 'web',
    title: 'Luján',
    year: '2026',
    course: { es: 'Ingeniería de Software II — FIUBA', en: 'Software Engineering II — FIUBA' },
    summary: {
      es: 'Aplicación web desarrollada con BDD, CI y despliegue containerizado.',
      en: 'Web application built with BDD, CI and containerized deployment.',
    },
    detail: [
      {
        es: 'TODO: completar con la descripción real del trabajo.',
        en: 'TODO: fill in with the real project description.',
      },
    ],
    stack: ['Ruby', 'Sinatra', 'Cucumber', 'Docker', 'GitLab CI'],
    images: [],
  },
]
