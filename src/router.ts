import { useEffect, useState } from 'react'

/**
 * Router mínimo sobre el hash de la URL. Sin dependencias.
 * Cada vista tiene URL propia: se puede compartir el link de un proyecto
 * y el botón "atrás" del navegador funciona.
 *
 *   #/                             -> home
 *   #/linea/<categoryId>           -> recorrido de una línea
 *   #/linea/<categoryId>/<projId>  -> misma línea, con un proyecto abierto abajo
 *   #/sobre-mi                     -> about
 */
export type Route =
  | { view: 'home'; anchor?: string }
  | { view: 'line'; id: string; project?: string }

export function parseHash(hash: string): Route {
  const path = hash.replace(/^#\/?/, '')
  const [section, id, sub] = path.split('/')

  if (section === 'linea' && id) return { view: 'line', id, project: sub || undefined }
  // "Sobre mí" no es otra pantalla: es una sección de la home
  if (section === 'sobre-mi') return { view: 'home', anchor: 'sobre-mi' }
  return { view: 'home' }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

export function scrollToAnchor(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export const go = {
  home: () => { window.location.hash = '#/' },
  line: (id: string) => { window.location.hash = `#/linea/${id}` },
  project: (lineId: string, projectId: string) => {
    window.location.hash = `#/linea/${lineId}/${projectId}`
  },
  about: () => {
    // si ya estamos en la sección, el hash no cambia: hay que scrollear a mano
    if (window.location.hash === '#/sobre-mi') scrollToAnchor('sobre-mi')
    else window.location.hash = '#/sobre-mi'
  },
}
